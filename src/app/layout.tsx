import type { Metadata } from "next";
// Tiggy Voice — AI voice receptionist landing page
import { Inter, Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tiggy Voice — AI Voice Receptionist for Independent Indian Clinics",
  description:
    "Tiggy Voice answers your clinic's incoming phone calls 24/7 in 11 Indian languages — English, Hindi, Kannada, and more — handling routine questions and booking appointments straight into your Google Sheet, even when your front desk is busy or closed.",
  keywords: [
    "AI voice receptionist for clinics",
    "clinic phone answering service",
    "AI receptionist India",
    "missed call appointment booking",
    "Tiggy Voice",
  ],
  openGraph: {
    title: "Tiggy Voice — AI Voice Receptionist for Independent Indian Clinics",
    description:
      "A 24/7 AI voice receptionist that answers patient calls in 11 Indian languages and books appointments straight into Google Sheets — on your existing number.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
