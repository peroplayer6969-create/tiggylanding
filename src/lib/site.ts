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
  name: "tiggy",
  demoFormEndpoint: "" as string,
  // Set to a WhatsApp click-to-chat URL (https://wa.me/...) once a number exists.
  whatsappDemoUrl: "" as string,
} as const;

export const NAV_LINKS = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Who it's for", href: "#who-its-for" },
  { label: "Demo", href: "#demo" },
  { label: "Contact", href: "#contact" },
] as const;
