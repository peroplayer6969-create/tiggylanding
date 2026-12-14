import { BookOpen, CalendarCheck, Info, ListChecks, Sheet } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const FEATURES = [
  {
    icon: ListChecks,
    title: "Structured conversations",
    description:
      "Guide patients through clear, predefined options so every enquiry follows a consistent path.",
  },
  {
    icon: BookOpen,
    title: "Clinic-specific information",
    description:
      "Share the details you configure — your services, timings, fees guidance and common questions.",
  },
  {
    icon: CalendarCheck,
    title: "Appointment requests",
    description:
      "Capture appointment requests and book customers directly on WhatsApp — patient details and preferences collected step by step, straight into your Google Sheet.",
  },
  {
    icon: Sheet,
    title: "Organised enquiries",
    description:
      "Captured details are recorded in a Google Sheet your team can review and follow up.",
  },
];

export function Features() {
  return (
    <section id="features" className="scroll-mt-20 py-24 sm:py-28" aria-labelledby="features-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Features"
          title={<span id="features-heading">Meet your clinic&apos;s WhatsApp assistant.</span>}
          description="Tiggy handles the routine parts of patient enquiries on WhatsApp, so your team can focus on the conversations that need a person."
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
            Tiggy uses predefined interactive flows configured for your clinic — clear
            options for patients, organised details for your team.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
