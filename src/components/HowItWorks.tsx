import { ClipboardList, ListChecks, MessageCircle, Sheet } from "lucide-react";
import { ScrollLine } from "@/components/motion";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const STEPS = [
  {
    icon: MessageCircle,
    title: "A patient messages your clinic",
    description:
      "They start a conversation on your clinic's WhatsApp number — during the day, in the evening, whenever it suits them.",
  },
  {
    icon: ListChecks,
    title: "Tiggy offers clear options",
    description:
      "Patients choose from the options your clinic has configured: appointments, treatment information, timings and more.",
  },
  {
    icon: ClipboardList,
    title: "They share their enquiry",
    description:
      "Tiggy guides them through the questions and collects the details and appointment preferences you need.",
  },
  {
    icon: Sheet,
    title: "Your clinic stays organised",
    description:
      "The captured details are recorded in your Google Sheet, ready for your team to review and follow up.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-y border-line bg-white py-24 sm:py-28"
      aria-labelledby="how-it-works-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="How it works"
          title={
            <span id="how-it-works-heading">
              Simple for patients. Organised for your clinic.
            </span>
          }
          description="From first message to a tidy enquiry record — in four straightforward steps."
        />

        <div className="relative mt-16">
          {/* Connector line (desktop) — draws itself when scrolled into view */}
          <ScrollLine className="absolute left-[12%] right-[12%] top-7 hidden lg:block" />
          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 120}>
                <li className="group relative flex flex-col items-center text-center">
                  <span className="relative z-10 grid size-14 place-items-center rounded-2xl bg-charcoal text-cream shadow-soft transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-105 group-hover:bg-brand-500 group-hover:text-charcoal-deep">
                    <step.icon className="size-6" aria-hidden="true" />
                  </span>
                  <span className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-brand-600">
                    Step {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-muted">
                    {step.description}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
