"use client";

import * as React from "react";
import { ArrowUp, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export function DemoSection() {
  const [pressed, setPressed] = React.useState(false);

  return (
    <section
      id="demo"
      className="scroll-mt-20 bg-charcoal-deep py-24 sm:py-28"
      aria-labelledby="demo-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          dark
          eyebrow="Demo"
          title={<span id="demo-heading">See Tiggy in action.</span>}
          description="A short walkthrough of a patient call, from first ring to a confirmed booking in your sheet."
        />

        <Reveal delay={120}>
          {/* TODO: replace this placeholder with the product demo video (16:9). */}
          <div className="relative mx-auto mt-14 aspect-video w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-charcoal shadow-lift">
            <div
              aria-hidden="true"
              className="absolute -left-16 -top-16 size-64 rounded-full border border-white/10"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -right-10 size-80 rounded-full border border-white/10"
            />
            <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cream">
              Video placeholder · 16:9
            </span>

            <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 text-center">
              {pressed ? (
                <>
                  <p className="max-w-md text-balance text-lg font-medium text-white">
                    The demo video is on its way.
                  </p>
                  <p className="max-w-md text-pretty text-sm leading-relaxed text-cream/75">
                    In the meantime, try the interactive sample call at the top
                    of this page — press &ldquo;Start Sample Call&rdquo; to see a
                    patient booking happen by voice.
                  </p>
                  <Button asChild variant="mint" size="sm">
                    <a href="#top">
                      <ArrowUp aria-hidden="true" />
                      Try the interactive demo
                    </a>
                  </Button>
                </>
              ) : (
                <>
                  <span className="relative inline-flex">
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 animate-ping rounded-full bg-brand-500/40"
                      style={{ animationDuration: "2.2s" }}
                    />
                    <button
                      type="button"
                      onClick={() => setPressed(true)}
                      aria-label="Play demo video (placeholder — video coming soon)"
                      className="relative grid size-20 place-items-center rounded-full bg-brand-500 text-charcoal-deep shadow-lift transition-transform duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
                    >
                      <Play className="ml-1 size-8 fill-current" aria-hidden="true" />
                    </button>
                  </span>
                  <p className="max-w-md text-sm text-cream/75">
                    Live voice call walkthrough — coming soon (or dial our
                    Bangalore demo line)
                  </p>
                </>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
