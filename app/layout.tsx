import type { Metadata } from "next";
import localFont from "next/font/local";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { BackgroundField } from "@/components/background-field";
import structuredData from "@/lib/structured-data.json";
import "./globals.css";

const orbitron = localFont({
  src: [
    { path: "./fonts/orbitron-latin.woff2", weight: "700", style: "normal" },
    { path: "./fonts/orbitron-latin.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-orbitron",
  display: "swap",
  fallback: ["Arial"],
});

const inter = localFont({
  src: [
    { path: "./fonts/inter-latin.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/inter-latin-ext.woff2", weight: "100 900", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

const description =
  "PadelXtreme in Heerhugowaard: acht indoor dubbelbanen, 90 minuten speeltijd, tot wel 10 meter lobhoogte en padellessen voor elk niveau. Huur een baan of word lid.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.padelxtreme.nl"),
  title: { default: "PadelXtreme | Een nieuwe standaard voor indoor padel", template: "%s | PadelXtreme" },
  description,
  // De huidige site staat (nog) op noindex. Haal dit weg bij livegang.
  robots: { index: false, follow: false, nocache: true },
  openGraph: {
    title: "PadelXtreme | Een nieuwe standaard voor indoor padel",
    description,
    url: "https://www.padelxtreme.nl",
    siteName: "PadelXtreme",
    locale: "nl_NL",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${orbitron.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-ink text-foreground">
        <a
          href="#inhoud"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-[var(--radius-pill)] focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
        >
          Naar de inhoud
        </a>
        <BackgroundField />
        <Navbar />
        <main id="inhoud">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </body>
    </html>
  );
}
