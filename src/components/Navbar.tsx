"use client";

import * as React from "react";
import { ArrowRight, LogIn, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { BackToTop, ScrollProgress } from "@/components/motion";
import { CLINIC_DASHBOARD_URL, NAV_LINKS } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <ScrollProgress />
      <BackToTop />
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        scrolled || open
          ? "border-line bg-cream/90 shadow-soft backdrop-blur-md"
          : "border-transparent bg-cream/60 backdrop-blur-sm"
      )}
    >
      <nav
        className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5 sm:px-8"
        aria-label="Main navigation"
      >
        <a href="#top" aria-label="Tiggy — back to top" className="rounded-lg">
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-4 py-2 text-[15px] font-medium text-ink/80 transition-colors hover:bg-brand-50 hover:text-brand-800"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={CLINIC_DASHBOARD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-brand-50 hover:text-ink sm:inline-flex"
          >
            <LogIn className="size-4" aria-hidden="true" />
            Clinic Login
          </a>
          <Button asChild className="hidden sm:inline-flex">
            <a href="#contact">
              Request a Demo
              <ArrowRight aria-hidden="true" />
            </a>
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center rounded-full text-ink transition-colors hover:bg-brand-50 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="animate-fade-in border-t border-line bg-cream px-5 pb-6 pt-2 lg:hidden">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 text-base font-medium text-ink transition-colors hover:bg-brand-50 hover:text-brand-800"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={CLINIC_DASHBOARD_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-1 flex items-center gap-2 rounded-xl px-3 py-3 text-base font-medium text-muted transition-colors hover:bg-brand-50 hover:text-ink"
          >
            <LogIn className="size-5" aria-hidden="true" />
            Clinic Login
          </a>
          <Button asChild className="mt-2 w-full" size="lg">
            <a href="#contact" onClick={() => setOpen(false)}>
              Request a Demo
              <ArrowRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      ) : null}
    </header>
    </>
  );
}
