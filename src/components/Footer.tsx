import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/Logo";
import { NAV_LINKS } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-charcoal-deep text-cream">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <Logo dark />
            <p className="mt-5 max-w-sm text-pretty text-[15px] leading-relaxed text-cream/65">
              Tiggy Voice is an AI phone receptionist for independent Indian
              clinics—answering calls in 11 Indian languages (English, Hindi,
              Kannada, and more) and booking straight into Google Sheets, 24/7.
            </p>
          </div>

          {/* Navigation */}
          <nav className="md:col-span-3" aria-label="Footer navigation">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[15px] text-cream/70 transition-colors hover:text-brand-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Get in touch
            </h3>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-cream/65">
              Interested in seeing Tiggy for your clinic? Request a demo and
              tell us a little about your practice.
            </p>
            <a
              href="#contact"
              className="group mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-white transition-colors hover:text-brand-400"
            >
              Request a Demo
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <p className="mt-4 text-sm text-cream/45">
              Contact email: to be added
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-sm text-cream/45 sm:flex-row sm:items-center">
          <p>© {year} Tiggy. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span aria-label="Privacy Policy (placeholder)">Privacy Policy</span>
            <span className="hidden sm:inline">Demo content shown is illustrative.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
