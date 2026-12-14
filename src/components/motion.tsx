"use client";

import * as React from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

/** Observes an element and reports when it first enters the viewport. */
export function useInView<T extends HTMLElement = HTMLSpanElement>(threshold = 0.25) {
  const ref = React.useRef<T | null>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)" as const;

/**
 * Animates text word by word: each word rises out of a mask with a stagger.
 * Text is split on whitespace; words are announced as normal text.
 */
export function WordReveal({
  text,
  className,
  wordClassName,
  delay = 0,
  stagger = 55,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
}) {
  const { ref, visible } = useInView<HTMLSpanElement>(0.35);
  const words = text.split(/\s+/).filter(Boolean);

  return (
    <span ref={ref} className={className}>
      {words.map((word, i) => (
        <React.Fragment key={`${word}-${i}`}>
          <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] pt-[0.05em] -mt-[0.05em] align-bottom">
            <span
              className={cn(
                "inline-block will-change-transform",
                visible ? "translate-y-0" : "translate-y-[115%]",
                wordClassName
              )}
              style={{
                transition: `transform 0.75s ${EASE} ${delay + i * stagger}ms`,
              }}
            >
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </span>
  );
}

/** A single word with the same masked rise used by WordReveal (e.g. an accented hero word). */
export function AnimatedWord({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, visible } = useInView<HTMLSpanElement>(0.35);
  return (
    <span
      ref={ref}
      className="inline-block overflow-hidden pb-[0.16em] -mb-[0.16em] pt-[0.06em] -mt-[0.06em] pr-[0.1em] -mr-[0.1em] align-bottom"
    >
      <span
        className={cn(
          "inline-block will-change-transform",
          visible ? "translate-y-0" : "translate-y-[115%]",
          className
        )}
        style={{ transition: `transform 0.8s ${EASE} ${delay}ms` }}
      >
        {children}
      </span>
    </span>
  );
}

/**
 * Reveals a block (usually a heading) by sliding it up out of an overflow mask
 * when it scrolls into view.
 */
export function MaskReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, visible } = useInView<HTMLSpanElement>(0.3);
  return (
    <span
      ref={ref}
      className={cn(
        "block overflow-hidden pb-[0.14em] -mb-[0.14em] pt-[0.05em] -mt-[0.05em]",
        className
      )}
    >
      <span
        className={cn(
          "block will-change-transform",
          visible ? "translate-y-0 opacity-100" : "translate-y-[45%] opacity-0"
        )}
        style={{ transition: `transform 0.9s ${EASE} ${delay}ms, opacity 0.7s ease ${delay}ms` }}
      >
        {children}
      </span>
    </span>
  );
}

/** Dashed connector line that draws itself (left → right) when scrolled into view. */
export function ScrollLine({ className }: { className?: string }) {
  const { ref, visible } = useInView<HTMLDivElement>(0.4);
  return (
    <div ref={ref} aria-hidden="true" className={className}>
      <div
        className={cn(
          "origin-left border-t-2 border-dashed border-brand-400/80 will-change-transform",
          visible ? "scale-x-100" : "scale-x-0"
        )}
        style={{ transition: `transform 1.3s ${EASE} 250ms` }}
      />
    </div>
  );
}

/** Thin progress bar at the very top showing scroll progress through the page. */
export function ScrollProgress() {
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]">
      <div
        className="h-full origin-left bg-brand-500 will-change-transform"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

/** Floating back-to-top button that appears after the first screenful of scrolling. */
export function BackToTop() {
  const [show, setShow] = React.useState(false);

  React.useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      setShow(window.scrollY > 700);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
        })
      }
      className={cn(
        "fixed bottom-5 right-5 z-50 grid size-11 place-items-center rounded-full bg-charcoal text-cream shadow-lift transition-all duration-300 hover:bg-brand-500 hover:text-charcoal-deep sm:bottom-6 sm:right-6",
        show
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      )}
    >
      <ArrowUp className="size-5" aria-hidden="true" />
    </button>
  );
}
