import { CalendarX, Clock, MessagesSquare } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const PROBLEMS = [
  {
    icon: Clock,
    title: "Enquiries waiting for a response",
    description:
      "Messages that arrive during busy periods can sit unanswered until someone has a moment to reply.",
  },
  {
    icon: MessagesSquare,
    title: "Repeated questions, every day",
    description:
      "Services, timings and fees are asked again and again — the same answers, typed out each time.",
  },
  {
    icon: CalendarX,
    title: "Appointment requests lost in busy chats",
    description:
      "Patient preferences can get buried in long message threads and become hard to follow up.",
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
              Your clinic can&apos;t always be available to answer every message.
            </span>
          }
          description="Patient enquiries don't always arrive when your staff are available — and the longer they wait, the harder they are to pick up."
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
