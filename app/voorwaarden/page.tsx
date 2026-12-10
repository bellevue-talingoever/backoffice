import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Algemene voorwaarden",
  description: "De algemene voorwaarden van PadelXtreme Heerhugowaard.",
};

export default function VoorwaardenPage() {
  return (
    <>
      <section className="pt-6 pb-2">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
          <div className="grid gap-10">
            <Reveal className="flex flex-col gap-4">
              <span className="eyebrow text-accent">
                Voorwaarden
              </span>
              <h1 className="title-page">
                Algemene{" "}
                <span className="accent-slant">
                  voorwaarden.
                </span>
              </h1>
              <p className="max-w-2xl text-base text-muted sm:text-lg">
                Onze voorwaarden voor baanhuur, lidmaatschappen, lessen en events publiceren we hier.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="relative scroll-mt-32 py-(--section-gap-sm)">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-narrow)">
          <p className="text-sm leading-relaxed text-muted">
            De volledige voorwaarden voor reserveren, annuleren, lidmaatschappen en events worden hier binnenkort gepubliceerd. Heb je nu al een vraag over de spelregels? Bel ons op{" "}
            <a href="tel:+31639738369" className="text-accent hover:underline">
              06 39738369
            </a>
            {" "}of stuur een bericht.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] font-black uppercase tracking-[0.1em] transition-[transform,translate,scale,box-shadow,background-color,border-color,color] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] active:translate-y-px disabled:pointer-events-none disabled:opacity-50 accent-gradient text-on-accent shadow-[0_0_25px_rgba(255,69,0,0.35)] hover:shadow-[0_0_35px_rgba(255,69,0,0.5)] h-12 px-6 text-xs mt-8"
          >
            Neem contact op
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
