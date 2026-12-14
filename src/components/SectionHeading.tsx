import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { MaskReveal } from "@/components/motion";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto max-w-2xl text-center", className)}>
      {eyebrow ? (
        <Reveal>
          <Badge className={cn(dark && "border-white/20 bg-white/10 text-cream")}>
            {eyebrow}
          </Badge>
        </Reveal>
      ) : null}
      <h2
        className={cn(
          "mt-5 text-balance text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl",
          dark ? "text-white" : "text-ink"
        )}
      >
        <MaskReveal delay={80}>{title}</MaskReveal>
      </h2>
      {description ? (
        <Reveal delay={220}>
          <p
            className={cn(
              "mt-4 text-pretty text-base leading-relaxed sm:text-lg",
              dark ? "text-cream/75" : "text-muted"
            )}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
