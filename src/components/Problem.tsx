import { CalendarX, MessagesSquare, PhoneMissed } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const PROBLEMS = [
  {
    icon: PhoneMissed,
    title: "Missed calls during peak hours",
    description:
      "Calls ringing out while your front desk handles walk-ins, billing, and doctors.",
  },
  {
    icon: MessagesSquare,
    title: "Same questions, 40 times a day",
    description:
      "Timings, consultation fees, and directions answered repeatedly by hand.",
  },
  {
    icon: CalendarX,
    title: "Lost patients after 8 PM & Sundays",
    description:
      "Evening callers don’t leave voicemails—they book elsewhere.",
  },
];

export function Problem() {
  return (
    <section className="bg-charcoal-deep py-24 sm:py-28" aria-labelledby="problem-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          dark
          eyebrow="The problem"
          title={
            <span id="problem-heading">
              Your clinic can&apos;t always pick up on the first ring.
            </span>
          }
          description="Patients call when your receptionist is with a walk-in, on lunch break, or after 8 PM — and if nobody answers, they call the next clinic on Google."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {PROBLEMS.map((problem, i) => (
            <Reveal key={problem.title} delay={i * 100}>
              <Card className="group h-full border-white/10 bg-white/[0.045] text-cream shadow-none transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/60 hover:bg-white/[0.07] hover:shadow-lift">
                <CardHeader>
                  <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-brand-500/15 text-brand-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:bg-brand-500/30">
                    <problem.icon className="size-6" aria-hidden="true" />
                  </span>
                  <CardTitle>{problem.title}</CardTitle>
                </CardHeader>
                <p className="px-6 pb-6 text-[15px] leading-relaxed text-cream/70">
                  {problem.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
