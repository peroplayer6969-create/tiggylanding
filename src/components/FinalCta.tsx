"use client";

import * as React from "react";
import { ArrowRight, Check, CircleCheckBig, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { WordReveal } from "@/components/motion";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const NEXT_STEPS = [
  "A short call to understand how your front desk handles calls today",
  "Your timings, fees and doctor schedules taught to Tiggy Voice",
  "Calls answered on your existing number, bookings saved in Google Sheets",
];

const CLINIC_TYPES = [
  "Dental clinic",
  "Dermatology / skin clinic",
  "Physiotherapy practice",
  "Other specialist clinic",
];

type Status = "idle" | "sending" | "done" | "error";

export function FinalCta() {
  const [status, setStatus] = React.useState<Status>("idle");
  const formRef = React.useRef<HTMLFormElement>(null);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    if (!SITE.demoFormEndpoint) {
      // Placeholder behaviour until a contact endpoint is connected in lib/site.ts.
      setStatus("sending");
      await new Promise((resolve) => setTimeout(resolve, 600));
      setStatus("done");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(SITE.demoFormEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  const reset = () => {
    formRef.current?.reset();
    setStatus("idle");
  };

  return (
    <section id="contact" className="scroll-mt-20 bg-charcoal-deep py-24 sm:py-28" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Copy */}
            <div>
              <Badge className="border-white/20 bg-white/10 text-cream">
                Request a demo
              </Badge>
              <h2
                id="contact-heading"
                className="mt-6 text-balance text-3xl font-bold leading-[1.15] tracking-tight text-cream sm:text-4xl"
              >
                <WordReveal
                  text="Never miss another patient call."
                  delay={200}
                />
              </h2>
              <p className="mt-4 text-pretty text-base leading-relaxed text-cream/75 sm:text-lg">
                Discover how Tiggy Voice could answer your clinic&apos;s calls
                and book patients into your Google Sheet — in 11 Indian
                languages: English, Hindi, Kannada, and more.
              </p>

              <ul className="mt-8 space-y-3.5">
                {NEXT_STEPS.map((step) => (
                  <li key={step} className="flex items-start gap-3 text-[15px] text-cream">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-white/15 text-brand-400">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    {step}
                  </li>
                ))}
              </ul>
            </div>

            {/* Form */}
            <div>
              <div className="h-full rounded-3xl bg-white p-6 shadow-soft sm:p-8">
                {status === "done" ? (
                  <div className="flex h-full animate-fade-in flex-col items-center justify-center py-10 text-center" role="status">
                    <span className="grid size-14 place-items-center rounded-full bg-brand-100 text-brand-700">
                      <CircleCheckBig className="size-7" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink">
                      Thanks — request noted.
                    </h3>
                    <p className="mt-2 max-w-sm text-pretty text-[15px] leading-relaxed text-muted">
                      {SITE.demoFormEndpoint
                        ? "We've received your details and will be in touch about a demo."
                        : "This form is a placeholder for now — connect a contact endpoint in src/lib/site.ts to receive demo requests here."}
                    </p>
                    <Button type="button" variant="secondary" className="mt-6" onClick={reset}>
                      Send another request
                    </Button>
                  </div>
                ) : (
                  <form ref={formRef} onSubmit={onSubmit} className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-ink">
                        Request your demo
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        Tell us a little about your clinic and we&apos;ll take it from there.
                      </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="name">Your name</Label>
                        <Input id="name" name="name" required autoComplete="name" placeholder="Full name" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="clinic">Clinic name</Label>
                        <Input id="clinic" name="clinic" required autoComplete="organization" placeholder="Clinic name" />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="email">Work email</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="you@yourclinic.com"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="clinicType">Clinic type</Label>
                        <select
                          id="clinicType"
                          name="clinicType"
                          required
                          defaultValue=""
                          className="flex h-11 w-full rounded-xl border border-line bg-white px-3.5 text-base text-ink shadow-sm transition-colors hover:border-brand-300 focus-visible:border-brand-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-100 sm:text-[15px]"
                        >
                          <option value="" disabled>
                            Select clinic type
                          </option>
                          {CLINIC_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">
                        Anything we should know?{" "}
                        <span className="font-normal text-muted">(optional)</span>
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="For example: how your clinic currently handles incoming patient calls."
                      />
                    </div>

                    {status === "error" ? (
                      <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
                        Something went wrong sending your request. Please try again.
                      </p>
                    ) : null}

                    <Button
                      type="submit"
                      size="lg"
                      disabled={status === "sending"}
                      className={cn("w-full")}
                    >
                      {status === "sending" ? (
                        <>
                          <Loader2 className="animate-spin" aria-hidden="true" />
                          Sending…
                        </>
                      ) : (
                        <>
                          Request a Demo
                          <ArrowRight aria-hidden="true" />
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
