/**
 * Central site configuration.
 *
 * TODO (owner): connect real contact details before launch.
 * - `demoFormEndpoint`: POST target for the demo-request form. Leave empty
 *   to keep the placeholder behaviour (the form confirms locally and tells
 *   the visitor it is a placeholder).
 * - No email address, phone number or physical address is invented here.
 */
export const SITE = {
  name: "tiggy voice",
  demoFormEndpoint: "" as string,
  // Bangalore demo line / callback URL for Tiggy Voice demos, once available.
  voiceDemoUrl: "" as string,
} as const;

/**
 * Clinic dashboard ("Clinic Login" in the nav).
 *
 * Set `NEXT_PUBLIC_CLINIC_DASHBOARD_URL` (in `.env.local` locally, or in
 * Vercel → Settings → Environment Variables in production) to your Render
 * service URL, e.g. `https://your-render-url.onrender.com` — the `/clinic`
 * path is appended automatically. A full `.../clinic` URL also works.
 * Falls back to a localhost placeholder until configured.
 */
const dashboardBase = process.env.NEXT_PUBLIC_CLINIC_DASHBOARD_URL?.trim().replace(/\/+$/, "");

export const CLINIC_DASHBOARD_URL = dashboardBase
  ? dashboardBase.endsWith("/clinic")
    ? dashboardBase
    : `${dashboardBase}/clinic`
  : "http://localhost:4000/clinic";

export const NAV_LINKS = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Who it's for", href: "#who-its-for" },
  { label: "Demo", href: "#demo" },
  { label: "Contact", href: "#contact" },
] as const;
