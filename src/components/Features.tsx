import { AudioLines, CalendarCheck, Info, Sheet, ShieldCheck } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const FEATURES = [
  {
    icon: AudioLines,
    title: "Natural Indian-language calls",
    description:
      "Speaks naturally in 11 Indian languages—English, Hindi, Kannada, and more—switching mid-call when your patient does.",
  },
  {
    icon: ShieldCheck,
    title: "Clinic-specific accuracy",
    description:
      "Shares only your approved timings, fees, and doctor schedules—never guesses medical advice.",
  },
  {
    icon: CalendarCheck,
    title: "Live slot booking",
    description:
      "Checks doctor availability and books, reschedules, or cancels appointments right on the call.",
  },
  {
    icon: Sheet,
    title: "Synced to Google Sheets",
    description:
      "Every call transcript and confirmed booking appears instantly in your Google Sheet—no new CRM to learn.",
  },
];

export function Features() {
  return (
    <section id="features" className="scroll-mt-20 py-24 sm:py-28" aria-labelledby="features-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Features"
          title={<span id="features-heading">Meet your clinic&apos;s 24/7 AI voice receptionist.</span>}
          description="Tiggy works alongside your existing receptionist—taking overflow, lunch-hour, and after-hours calls so your team focuses on patients in front of them."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 100}>
              <Card className="group h-full transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-lift">
                <CardHeader>
                  <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-charcoal text-cream transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:bg-brand-500 group-hover:text-charcoal-deep">
                    <feature.icon className="size-6" aria-hidden="true" />
                  </span>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <p className="px-6 pb-6 text-[15px] leading-relaxed text-muted">
                  {feature.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <p className="mx-auto mt-10 flex max-w-2xl items-start justify-center gap-2 text-center text-sm leading-relaxed text-muted">
            <Info className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden="true" />
            Tiggy Voice assists your receptionist, never replaces them — it
            answers when they can&apos;t and leaves your team a tidy summary afterwards.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
