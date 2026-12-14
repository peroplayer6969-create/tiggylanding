import { PersonStanding, Smile, Sparkles, Stethoscope } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const CLINICS = [
  {
    icon: Smile,
    title: "Dental clinics",
    description:
      "Treatment questions, appointment requests and practice information — handled consistently on WhatsApp.",
    tags: ["Appointments", "Treatments", "Timings"],
  },
  {
    icon: Sparkles,
    title: "Dermatology & skin clinics",
    description:
      "Structured enquiries about consultations and treatments, with the details your team needs captured up front.",
    tags: ["Consultations", "Treatments", "Enquiries"],
  },
  {
    icon: PersonStanding,
    title: "Physiotherapy practices",
    description:
      "Appointment requests and practice information shared the same way, every time — even between sessions.",
    tags: ["Appointments", "Practice info", "FAQs"],
  },
  {
    icon: Stethoscope,
    title: "Other specialist clinics",
    description:
      "Any independent, appointment-based practice that takes patient enquiries on WhatsApp.",
    tags: ["Enquiries", "Requests", "Information"],
  },
];

export function WhoItsFor() {
  return (
    <section
      id="who-its-for"
      className="scroll-mt-20 py-24 sm:py-28"
      aria-labelledby="who-its-for-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Who it's for"
          title={
            <span id="who-its-for-heading">
              Designed for independent clinics and specialist practices.
            </span>
          }
          description="If your patients message you on WhatsApp to ask questions or request appointments, Tiggy was built for you."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CLINICS.map((clinic, i) => (
            <Reveal key={clinic.title} delay={i * 100}>
              <Card className="group h-full transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-lift">
                <CardHeader>
                  <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:bg-brand-100">
                    <clinic.icon className="size-6" aria-hidden="true" />
                  </span>
                  <CardTitle>{clinic.title}</CardTitle>
                </CardHeader>
                <div className="px-6 pb-6">
                  <p className="text-[15px] leading-relaxed text-muted">{clinic.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Handled on WhatsApp">
                    {clinic.tags.map((tag) => (
                      <li key={tag}>
                        <Badge className="border-line bg-cream px-2.5 py-0.5 text-[11px] font-medium text-ink/70">
                          {tag}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
