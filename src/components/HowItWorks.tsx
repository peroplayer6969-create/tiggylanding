import { Mic, PhoneCall, PhoneForwarded, Sheet } from "lucide-react";
import { ScrollLine } from "@/components/motion";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const STEPS = [
  {
    icon: PhoneCall,
    title: "Patient calls your regular number",
    description:
      "They dial the exact clinic number on Google Maps—no number change needed.",
  },
  {
    icon: PhoneForwarded,
    title: "Call forwards when you're busy or closed",
    description:
      "If your receptionist doesn’t pick up (or after 8 PM), Tiggy answers in under 2 seconds.",
  },
  {
    icon: Mic,
    title: "Tiggy answers & books",
    description:
      "Answers fee/timing questions and confirms an open doctor slot naturally by voice.",
  },
  {
    icon: Sheet,
    title: "Saved to your Google Sheet",
    description:
      "Your team sees the booking, patient phone number, and call summary ready in the morning.",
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
              Simple for patients. Zero setup stress for your clinic.
            </span>
          }
          description="From the first ring to a confirmed booking in your sheet — in four straightforward steps."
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
