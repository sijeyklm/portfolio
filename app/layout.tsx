import type { Metadata } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { AuditTrailMargin } from "./components/AuditTrailMargin";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aldea.dev"),
  title: {
    default: "Christian James Aldea — AI Automation Engineer",
    template: "%s — Christian James Aldea",
  },
  description:
    "AI Automation Engineer building production systems with reasoning you can audit. Orchestration, lead triage, custom integrations.",
  openGraph: {
    title: "Christian James Aldea — AI Automation Engineer",
    description:
      "Production-grade AI systems for businesses that need more than demos.",
    type: "website",
    locale: "en_PH",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable}`}
    >
      <body className="min-h-[100dvh] flex flex-col bg-canvas text-ink">
        <Nav />
        <AuditTrailMargin />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
