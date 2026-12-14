"use client";

import * as React from "react";

/**
 * Warped perspective vortex grid for the hero background.
 *
 * A fine wireframe grid is drawn on a canvas, then each point is rotated
 * around an off-centre focal point (strongest near the centre, fading out),
 * pulled slightly inward, and vertically squashed for perspective — giving
 * a subtle whirlpool / dimensional-tunnel feel.
 *
 * Motion is deliberately ambient: a very slow phase drift plus a gentle
 * undulation. With `prefers-reduced-motion`, a single static frame is drawn.
 * Density is reduced on small screens, and rendering pauses off-screen.
 */
export function VortexGrid() {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let inView = true;
    let phase = 0.4;
    let lastTime = performance.now();

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, width < 640 ? 1.5 : 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      if (reducedMotion) draw(phase, 0);
    };

    const draw = (ph: number, t: number) => {
      if (width === 0 || height === 0) return;
      const W = width;
      const H = height;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const small = W < 640;
      const fx = W * (small ? 0.68 : 0.72);
      const fy = H * (small ? 0.3 : 0.38);
      const horizon = H * 0.44;
      const R = Math.max(W, H) * 0.55;

      // Subtle burnt-orange glow around the focal point.
      const glow = ctx.createRadialGradient(fx, fy, 0, fx, fy, R * 0.55);
      glow.addColorStop(0, "rgba(229, 138, 69, 0.13)");
      glow.addColorStop(1, "rgba(229, 138, 69, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      const warp = (x0: number, y0: number, u: number, v: number): [number, number] => {
        const dx = x0 - fx;
        const dy = y0 - fy;
        const d = Math.hypot(dx, dy);
        const dn = d / R;
        const fallNarrow = Math.exp(-dn * dn * 2.2);
        const fallWide = Math.exp(-dn * dn * 0.55);
        const theta =
          ph * 0.6 * fallWide + 0.55 * fallNarrow * (1 + 0.07 * Math.sin(t * 0.25));
        const cos = Math.cos(theta);
        const sin = Math.sin(theta);
        const pull = 1 - 0.16 * fallNarrow;
        let x = fx + (dx * cos - dy * sin) * pull;
        let y = fy + (dx * sin + dy * cos) * pull;
        // Gentle ambient undulation.
        x += Math.cos(v * 5 - t * 0.25) * 2 * fallWide;
        y += Math.sin(u * 6 + t * 0.35) * 3 * fallWide;
        // Perspective: squash vertically around the horizon, widen slightly below it.
        const below = (y - horizon) / H;
        const y2 = horizon + (y - horizon) * 0.68;
        const x2 = fx + (x - fx) * (1 + 0.06 * below);
        return [x2, y2];
      };

      const nx = small ? 20 : 32;
      const ny = small ? 13 : 21;
      const samples = small ? 30 : 44;
      const xMin = -0.18 * W;
      const xMax = 1.18 * W;
      const yMin = -0.15 * H;
      const yMax = 1.18 * H;

      ctx.lineWidth = 1;

      // Vertical lines (constant x).
      ctx.strokeStyle = "rgba(166, 155, 141, 0.16)";
      for (let i = 0; i <= nx; i++) {
        const u = i / nx;
        const x0 = xMin + u * (xMax - xMin);
        ctx.beginPath();
        for (let s = 0; s <= samples; s++) {
          const v = s / samples;
          const y0 = yMin + v * (yMax - yMin);
          const [x, y] = warp(x0, y0, u, v);
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Horizontal lines (constant y).
      ctx.strokeStyle = "rgba(166, 155, 141, 0.115)";
      for (let j = 0; j <= ny; j++) {
        const v = j / ny;
        const y0 = yMin + v * (yMax - yMin);
        ctx.beginPath();
        for (let s = 0; s <= samples; s++) {
          const u = s / samples;
          const x0 = xMin + u * (xMax - xMin);
          const [x, y] = warp(x0, y0, u, v);
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      phase += dt * 0.02; // extremely slow rotation drift
      draw(phase, now / 1000);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (reducedMotion || raf) return;
      lastTime = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(parent);

    const visibility = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView) start();
        else stop();
      },
      { threshold: 0 }
    );
    visibility.observe(canvas);

    if (!reducedMotion) start();

    return () => {
      stop();
      resizeObserver.disconnect();
      visibility.disconnect();
    };
    // draw is stable within this effect; re-running on resize is handled by ResizeObserver.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-60 sm:opacity-100 [mask-image:radial-gradient(115%_90%_at_62%_38%,black_42%,transparent_78%)]"
    />
  );
}
