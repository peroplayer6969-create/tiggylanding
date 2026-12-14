import type { Metadata } from "next";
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
  title: "Tiggy — WhatsApp Enquiry Assistant for Independent Clinics",
  description:
    "Tiggy helps independent clinics manage incoming WhatsApp enquiries through structured, automated conversations — sharing clinic information and capturing appointment requests, even outside clinic hours.",
  keywords: [
    "WhatsApp assistant for clinics",
    "clinic enquiry assistant",
    "dental clinic WhatsApp",
    "appointment requests",
    "patient enquiries",
  ],
  openGraph: {
    title: "Tiggy — WhatsApp Enquiry Assistant for Independent Clinics",
    description:
      "Structured WhatsApp conversations that share your clinic's information and capture appointment requests — organised in Google Sheets.",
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
