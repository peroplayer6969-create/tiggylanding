# Tiggy Voice — landing page

A single-page marketing site for **Tiggy Voice**, a 24/7 AI voice receptionist
for independent Indian clinics — answering calls in 11 Indian languages
(English, Hindi, Kannada, and more) on the clinic's existing number and
booking straight into Google
Sheets. Built with Next.js (App Router), TypeScript,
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
- `src/components/PhoneMockup.tsx` — interactive live voice-call demo
  (fictional SmileCare Dental Clinic; animated waveform + transcript playback,
  not a live phone line)
- `src/components/Problem.tsx`, `Features.tsx`, `HowItWorks.tsx`,
  `WhoItsFor.tsx`, `DemoSection.tsx`, `FinalCta.tsx`, `Footer.tsx`
- `src/components/ui/` — shadcn-style primitives
- `src/lib/site.ts` — site configuration and placeholders

## Placeholders to fill in before launch

Everything is in `src/lib/site.ts`:

- `demoFormEndpoint` — POST endpoint for the demo-request form. While empty,
  the form confirms locally and tells the visitor it is a placeholder.
- `NEXT_PUBLIC_CLINIC_DASHBOARD_URL` (env var, see `.env.example`) — base URL
  of the clinic dashboard service (e.g. your Render URL); the nav's
  "Clinic Login" link opens `<url>/clinic` in a new tab. Falls back to
  `http://localhost:4000/clinic`. In Vercel, set it under Settings →
  Environment Variables and redeploy after changing it.
- `voiceDemoUrl` — optional Bangalore demo-line / callback URL once available.
- Contact email in the footer ("to be added") and the Privacy Policy in the
  footer are placeholders — no contact details are invented.
- The demo video area in `src/components/DemoSection.tsx` is a 16:9
  placeholder marked with a TODO — swap it for a real `<video>`/embed.

## Notes on positioning

Copy describes Tiggy Voice as an AI phone receptionist that assists — never
replaces — the clinic's receptionist: it answers overflow/after-hours calls
via forwarding on the existing number, shares only clinic-approved
information (never medical advice), and books into Google Sheets. No
testimonials, statistics or client logos are claimed.
