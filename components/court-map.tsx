"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

type Kind = "leden" | "verhuur" | "les";

const courts: {
  kind: Kind;
  label: string;
  numbers: number[];
  description: string;
  hotspots: { top: number; left: number; width: number; height: number }[];
  cta: { label: string; href: string; external?: boolean };
}[] = [
  {
    kind: "leden",
    label: "Ledenbanen",
    numbers: [1, 2, 3, 8],
    description: "Vier banen voor leden. Met een lidmaatschap boek je tot tien dagen vooruit, steeds voor 90 minuten.",
    hotspots: [
      { top: 9.92, left: 6.17, width: 28.59, height: 19.39 },
      { top: 42.75, left: 6.17, width: 27.88, height: 19.69 },
      { top: 73.28, left: 6.17, width: 27.88, height: 19.39 },
      { top: 9.92, left: 59.91, width: 29.18, height: 19.39 },
    ],
    cta: { label: "Bekijk lidmaatschappen", href: "/lidmaatschappen" },
  },
  {
    kind: "verhuur",
    label: "Vrij te huren",
    numbers: [5, 6, 7],
    description: "Drie banen die iedereen kan huren, ook zonder lidmaatschap. Je reserveert via Meet & Play.",
    hotspots: [
      { top: 56.34, left: 39.98, width: 14, height: 38.17 },
      { top: 56.34, left: 60.02, width: 13.29, height: 38.17 },
      { top: 56.34, left: 79.48, width: 13.4, height: 38.17 },
    ],
    cta: { label: "Huur een baan", href: site.bookingHref, external: true },
  },
  {
    kind: "les",
    label: "Lesbaan",
    numbers: [4],
    description: "Een speciaal gereserveerde lesbaan voor de trainingen van de padelschool van Guido Potma.",
    hotspots: [{ top: 9.47, left: 39.86, width: 14.12, height: 36.79 }],
    cta: { label: "Padellessen", href: "/lessen" },
  },
];

const styles: Record<Kind, { border: string; glow: string; dot: string; text: string }> = {
  leden: { border: "border-court-member", glow: "shadow-[0_0_24px_rgba(255,69,0,0.5)]", dot: "bg-court-member", text: "text-court-member" },
  verhuur: { border: "border-court-rental", glow: "shadow-[0_0_24px_rgba(255,255,255,0.35)]", dot: "bg-court-rental", text: "text-court-rental" },
  les: { border: "border-court-lesson", glow: "shadow-[0_0_24px_rgba(56,189,248,0.5)]", dot: "bg-court-lesson", text: "text-court-lesson" },
};

const ctaClass = "mt-6 inline-flex items-center gap-2 text-[11px] font-black tracking-[0.16em] text-accent uppercase transition-colors hover:text-accent-2";

export function CourtMap() {
  const [active, setActive] = useState<Kind | null>(null);
  const current = courts.find((c) => c.kind === active);
  const handlers = (kind: Kind) => ({
    onMouseEnter: () => setActive(kind),
    onMouseLeave: () => setActive(null),
    onFocus: () => setActive(kind),
    onBlur: () => setActive(null),
    onClick: () => setActive(active === kind ? null : kind),
  });

  return (
    <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-start lg:gap-14">
      <div className="relative aspect-[843/655] w-full overflow-hidden rounded-(--radius-lg) border border-line bg-black">
        <Image
          src="/images/plattegrond-banen.jpg"
          alt="Plattegrond van de acht banen van PadelXtreme, van bovenaf gezien"
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          className={cn("object-cover transition-[filter,opacity] duration-(--duration-slow)", active ? "opacity-70 saturate-[0.85]" : "opacity-100")}
        />
        {courts.map((court) =>
          court.hotspots.map((h, i) => {
            const dimmed = active !== null && active !== court.kind;
            return (
              <button
                key={`${court.kind}-${i}`}
                type="button"
                {...handlers(court.kind)}
                aria-label={`${court.label}: baan ${court.numbers.join(", ")}`}
                className={cn(
                  "absolute rounded-lg border-2 transition-[opacity,transform,translate,scale,box-shadow] duration-(--duration-base) ease-(--ease-out-soft)",
                  styles[court.kind].border,
                  dimmed ? "opacity-25" : styles[court.kind].glow,
                  active === court.kind && "scale-[1.03]",
                )}
                style={{ top: `${h.top}%`, left: `${h.left}%`, width: `${h.width}%`, height: `${h.height}%` }}
              >
                <span
                  className={cn(
                    "numeral absolute inset-0 flex items-center justify-center text-sm transition-opacity duration-(--duration-base) sm:text-lg",
                    active === court.kind ? "opacity-100" : "opacity-0",
                  )}
                >
                  {court.numbers[i]}
                </span>
              </button>
            );
          }),
        )}
      </div>
      <div className="lg:sticky lg:top-32">
        <ul className="flex flex-wrap gap-2">
          {courts.map((court) => (
            <li key={court.kind}>
              <button
                type="button"
                {...handlers(court.kind)}
                aria-pressed={active === court.kind}
                className={cn(
                  "flex items-center gap-2 rounded-full border px-4 py-2 text-[11px] font-black tracking-[0.14em] uppercase transition-colors",
                  active === court.kind ? "border-line-strong bg-white/8" : "border-line text-muted hover:text-foreground",
                  styles[court.kind].text,
                )}
              >
                <span aria-hidden="true" className={cn("size-2 rounded-full", styles[court.kind].dot)} />
                {court.label}
                <span className="text-faint">{court.numbers.join(", ")}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-6 min-h-56 rounded-(--radius-card) border border-line bg-surface p-7">
          {current ? (
            <>
              <span className={cn("eyebrow", styles[current.kind].text)}>Banen {current.numbers.join(", ")}</span>
              <h3 className="title-card mt-3">{current.label}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{current.description}</p>
              {current.cta.external ? (
                <a href={current.cta.href} target="_blank" rel="noopener noreferrer" className={ctaClass}>
                  {current.cta.label}
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </a>
              ) : (
                <Link href={current.cta.href} className={ctaClass}>
                  {current.cta.label}
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              )}
            </>
          ) : (
            <>
              <span className="eyebrow text-muted-2">Plattegrond</span>
              <h3 className="title-card mt-3">Kies een baantype</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Beweeg over de plattegrond of tik op een kleur hierboven. We laten dan zien welke banen daarbij horen en hoe je ze boekt.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
