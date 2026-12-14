# Tiggy — landing page

A single-page marketing site for **Tiggy**, a structured WhatsApp enquiry
assistant for independent clinics. Built with Next.js (App Router), TypeScript,
Tailwind CSS and shadcn-style UI components (Button, Badge, Card, Input,
Label, Textarea in `src/components/ui/`).

## Run locally

```bash
npm install
npm run dev     # development server (default http://localhost:3000)
```

Production:

```bash
npm run build
npm run start
```

## Structure

- `src/app/page.tsx` — page assembly (all sections)
- `src/app/layout.tsx` — fonts (Manrope headings, Playfair Display italic accents, Inter body), SEO metadata
- Design tokens live in `tailwind.config.ts` — Option C palette: charcoal `#252525` / deep `#191919`, warm sand `#E9DFD0`, cream `#F6F1E9`, burnt orange `#E58A45`, taupe `#A69B8D`
- `src/components/Navbar.tsx` — sticky nav with mobile menu
- `src/components/Hero.tsx` — headline, CTAs, floating cards
- `src/components/PhoneMockup.tsx` — interactive WhatsApp-style demo chat
  (fictional clinic; demonstrates the structured flow, not a live integration)
- `src/components/Problem.tsx`, `Features.tsx`, `HowItWorks.tsx`,
  `WhoItsFor.tsx`, `DemoSection.tsx`, `FinalCta.tsx`, `Footer.tsx`
- `src/components/ui/` — shadcn-style primitives
- `src/lib/site.ts` — site configuration and placeholders

## Placeholders to fill in before launch

Everything is in `src/lib/site.ts`:

- `demoFormEndpoint` — POST endpoint for the demo-request form. While empty,
  the form confirms locally and tells the visitor it is a placeholder.
- `whatsappDemoUrl` — optional WhatsApp click-to-chat URL once a number exists.
- Contact email in the footer ("to be added") and the Privacy Policy in the
  footer are placeholders — no contact details are invented.
- The demo video area in `src/components/DemoSection.tsx` is a 16:9
  placeholder marked with a TODO — swap it for a real `<video>`/embed.

## Notes on positioning

Copy describes Tiggy accurately as a structured WhatsApp enquiry assistant:
no claims of open-ended AI/LLM chat, automatic appointment confirmation,
testimonials, statistics or guaranteed outcomes.
