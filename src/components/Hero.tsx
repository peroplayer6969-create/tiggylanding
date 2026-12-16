"use client";

import * as React from "react";
import { ArrowDown, ArrowRight, Check, Clock3, Sheet } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedWord, WordReveal } from "@/components/motion";
import { PhoneMockup } from "@/components/PhoneMockup";
import { VortexGrid } from "@/components/VortexGrid";
import { Reveal } from "@/components/Reveal";

const TRUST_POINTS = [
  "Natural voice calls in 11 Indian languages",
  "Works on your existing number",
  "Bookings saved in Google Sheets",
  "Zero missed after-hours calls",
];

function FloatingCard({
  className,
  icon,
  title,
  subtitle,
}: {
  className?: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`absolute z-30 hidden items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 shadow-lift md:flex lg:hidden xl:flex ${className ?? ""}`}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700">
        {icon}
      </span>
      <span className="leading-tight">
        <span className="block text-sm font-semibold text-ink">{title}</span>
        <span className="block text-xs text-muted">{subtitle}</span>
      </span>
    </div>
  );
}

export function Hero() {
  const [scrollY, setScrollY] = React.useState(0);

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      setScrollY(window.scrollY);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const y = Math.min(scrollY, 900);

  return (
    <section id="top" className="relative overflow-hidden pt-[68px]">
      {/* Warped vortex grid background (canvas, sits behind all hero content) */}
      <VortexGrid />
      {/* Soft colour decorations layered above the grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-24 size-[480px] rounded-full bg-brand-100/50 blur-3xl will-change-transform"
        style={{ transform: `translateY(${y * -0.1}px)` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-52 bottom-0 size-[420px] rounded-full bg-brand-50 blur-3xl will-change-transform"
        style={{ transform: `translateY(${y * 0.08}px)` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-16 hidden size-72 rounded-full border border-brand-200/70 lg:block"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-24">
        {/* Copy */}
        <div
          className="lg:col-span-6 will-change-transform"
          style={{
            transform: `translateY(${y * -0.05}px)`,
            opacity: Math.max(0.3, 1 - y / 1100),
          }}
        >
          <Reveal>
            <Badge>
              <span className="size-1.5 rounded-full bg-brand-600" aria-hidden="true" />
              For independent clinics &amp; specialist practices
            </Badge>
          </Reveal>

          <h1 className="mt-6 text-balance text-[2.75rem] font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-[4.35rem]">
            <WordReveal text="Every missed patient call deserves an" delay={150} stagger={70} />{" "}
            <AnimatedWord
              delay={150 + 5 * 70}
              className="font-serif font-normal italic tracking-normal text-brand-600"
            >
              answer.
            </AnimatedWord>
          </h1>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted sm:text-xl">
              Tiggy Voice answers your clinic&apos;s incoming phone calls 24/7
              in 11 Indian languages (English, Hindi, Kannada, and more),
              handling routine questions and
              booking appointments straight into your Google Sheet, even when
              your front desk is busy or closed.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <a href="#contact" className="group w-full sm:w-auto">
                  Request a Demo
                  <ArrowRight
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <a href="#how-it-works" className="group w-full sm:w-auto">
                  See How It Works
                  <ArrowDown
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-y-0.5"
                  />
                </a>
              </Button>
            </div>
            <p className="mt-4 text-sm text-muted">
              Works on your existing number — no change for patients.
            </p>
          </Reveal>

          <Reveal delay={320}>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-line pt-6">
              {TRUST_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2 text-sm font-medium text-ink/80"
                >
                  <span className="grid size-5 place-items-center rounded-full bg-brand-100 text-brand-700">
                    <Check className="size-3" aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Product mockup */}
        <div className="relative lg:col-span-6">
          <Reveal delay={150} className="relative">
            <div
              className="relative will-change-transform"
              style={{ transform: `translateY(${y * 0.07}px)` }}
            >
              <FloatingCard
                className="-left-16 top-32 animate-float-slow xl:-left-28"
                icon={<Clock3 className="size-5" />}
                title="After-hours calls answered"
                subtitle="Even when your clinic is closed"
              />
              <FloatingCard
                className="-right-2 top-10 animate-float-slower xl:-right-6"
                icon={<Sheet className="size-5" />}
                title="Booking confirmed"
                subtitle="Added to your Google Sheet"
              />
              <PhoneMockup />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
