import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, ArrowUpToLine, CalendarDays, ExternalLink, Grid3x3, Timer } from "lucide-react";
import { Parallax, Reveal, Spotlight, Stagger } from "@/components/motion";
import { Countdown } from "@/components/countdown";
import type { Metadata } from "next";
import { withBase } from "@/lib/base-path";

export const metadata: Metadata = {
  description: "PadelXtreme in Heerhugowaard: acht indoor dubbelbanen, 90 minuten speeltijd, tot wel 10 meter lobhoogte en padellessen voor elk niveau. Huur een baan of word lid.",
};

export default function HomePage() {
  return (
    <>
      <section
        className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pt-36 pb-16 lg:pt-40"
      >
        <Parallax speed={0.12} className="absolute inset-0 -z-10 scale-110">
          <Image
            src="/images/render-inside-view-pxt.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </Parallax>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/25" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/60 to-ink/10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-linear-to-b from-transparent to-ink"
        />
        <Parallax
          speed={-0.05}
          className="pointer-events-none absolute top-1/2 left-1/2 -z-10 w-full max-w-4xl -translate-x-1/2 -translate-y-1/2 opacity-[0.05]"
        >
          <Image src="/images/logo.png" alt="" width={1200} height={1200} className="w-full" />
        </Parallax>
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content) relative z-10">
          <div className="flex max-w-4xl flex-col gap-7">
            <Reveal variant="left" on="load">
              <p className="eyebrow flex items-center gap-3 text-accent">
                <span aria-hidden="true" className="h-px w-10 bg-accent" />
                Indoor padel in Heerhugowaard
              </p>
            </Reveal>
            <h1 className="title-hero">
              <Reveal variant="mask" on="load" delay={0.06} className="block">
                Een nieuwe{" "}
              </Reveal>
              <Reveal variant="mask" on="load" delay={0.14} className="block">
                standaard voor{" "}
              </Reveal>
              <Reveal variant="mask" on="load" delay={0.22} className="accent-slant block">
                indoor padel.
              </Reveal>
            </h1>
            <Reveal on="load" delay={0.32}>
              <p
                className="max-w-2xl border-l-2 border-accent pl-5 text-base leading-relaxed text-soft sm:text-lg"
              >
                Bij PadelXtreme draait alles om de beste omstandigheden om te padellen. Met acht indoor dubbelbanen, volop ruimte en aandacht voor ieder detail vind je in Heerhugowaard een indoor padelhal waar de sport centraal staat.
              </p>
            </Reveal>
            <Reveal on="load" delay={0.4} className="flex flex-wrap gap-3">
              <a
                href={withBase("/baan-huren")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] font-black uppercase tracking-[0.1em] transition-[transform,translate,scale,box-shadow,background-color,border-color,color] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] active:translate-y-px disabled:pointer-events-none disabled:opacity-50 accent-gradient text-on-accent shadow-[0_0_25px_rgba(255,69,0,0.35)] hover:shadow-[0_0_35px_rgba(255,69,0,0.5)] h-14 px-8 text-sm"
              >
                Huur een baan
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
              <Link
                href="/onze-hal"
                className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] font-black uppercase tracking-[0.1em] transition-[transform,translate,scale,box-shadow,background-color,border-color,color] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] active:translate-y-px disabled:pointer-events-none disabled:opacity-50 border border-line-strong bg-white/5 text-foreground backdrop-blur-sm hover:border-accent hover:text-accent h-14 px-8 text-sm"
              >
                Ontdek onze hal
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Reveal>
            <Reveal on="load" delay={0.48}>
              <Countdown
                date="2027-03-01T00:00:00+01:00"
                eyebrow="Opening"
                dateLabel="1 maart 2027"
                openLabel="We zijn open. Tot op de baan!"
                units={{
                  days: "Dagen",
                  hours: "Uren",
                  minutes: "Min",
                  seconds: "Sec"
                }}
                className="mt-2"
              />
            </Reveal>
          </div>
        </div>
        <span
          className="absolute right-(--gutter) bottom-10 z-10 hidden items-center gap-3 text-[10px] font-black tracking-[0.3em] text-muted-2 uppercase lg:flex"
        >
          Scroll
          <ArrowDown className="animate-scroll-hint size-4 text-accent" aria-hidden="true" />
        </span>
      </section>
      <div
        className="relative flex overflow-hidden border-y border-line py-6 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      >
        <div
          className="animate-marquee flex"
          style={{"--marquee-duration":"38s"} as React.CSSProperties}
        >
          <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden="true">
            <li className="flex items-center gap-10">
              <span className="title-section whitespace-nowrap text-foreground/20 italic">
                8 dubbelbanen
              </span>
              <span className="size-1.5 shrink-0 rotate-45 bg-accent" />
            </li>
            <li className="flex items-center gap-10">
              <span className="title-section whitespace-nowrap text-foreground/20 italic">
                90 minuten speeltijd
              </span>
              <span className="size-1.5 shrink-0 rotate-45 bg-accent" />
            </li>
            <li className="flex items-center gap-10">
              <span className="title-section whitespace-nowrap text-foreground/20 italic">
                Tot wel 10 meter lobhoogte
              </span>
              <span className="size-1.5 shrink-0 rotate-45 bg-accent" />
            </li>
            <li className="flex items-center gap-10">
              <span className="title-section whitespace-nowrap text-foreground/20 italic">
                {"Padellessen & clinics"}
              </span>
              <span className="size-1.5 shrink-0 rotate-45 bg-accent" />
            </li>
            <li className="flex items-center gap-10">
              <span className="title-section whitespace-nowrap text-foreground/20 italic">
                Heerhugowaard
              </span>
              <span className="size-1.5 shrink-0 rotate-45 bg-accent" />
            </li>
            <li className="flex items-center gap-10">
              <span className="title-section whitespace-nowrap text-foreground/20 italic">
                Bedrijfsuitjes
              </span>
              <span className="size-1.5 shrink-0 rotate-45 bg-accent" />
            </li>
          </ul>
          $18:props:children:0:props:children:0
        </div>
        <span className="sr-only">
          {"8 dubbelbanen · 90 minuten speeltijd · Tot wel 10 meter lobhoogte · Padellessen & clinics · Heerhugowaard · Bedrijfsuitjes"}
        </span>
      </div>
      <section
        id="ontdek"
        className="relative scroll-mt-32 py-(--section-gap) surface-band border-y border-line"
      >
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
          <Reveal className="flex flex-col gap-3">
            <span className="eyebrow text-accent">
              Ontdek
            </span>
            <h2 className="title-section max-w-4xl">
              Waar wil je{" "}
              <span className="accent-slant">
                heen?
              </span>
            </h2>
          </Reveal>
          <div className="mt-10">
            <Stagger
              className="grid auto-rows-[190px] grid-cols-2 gap-4 sm:gap-5 lg:auto-rows-[220px] lg:grid-cols-4"
            >
              <Reveal on="group" variant="tile" delay={0} className="col-span-2 row-span-2">
                <Spotlight
                  className="group relative block overflow-hidden rounded-(--radius-lg) border transition-[border-color,transform,translate,scale] duration-(--duration-base) ease-(--ease-out-soft) border-line bg-surface hover:-translate-y-1 hover:border-accent-line h-full"
                  as="div"
                >
                  <Link
                    href="/onze-hal"
                    className="absolute inset-0 z-20"
                    aria-label="Onze faciliteiten"
                  />
                  <Image
                    src="/images/court-detail.jpg"
                    alt=""
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                    priority={false}
                    className="object-cover opacity-55 transition-[transform,translate,scale,opacity] duration-[900ms] ease-(--ease-out-expo) group-hover:scale-[1.06] group-hover:opacity-70"
                  />
                  <span aria-hidden="true" className="image-scrim absolute inset-0" />
                  <span className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8">
                    <span className="block title-page">
                      Onze faciliteiten
                    </span>
                    <span className="mt-2.5 block text-sm leading-relaxed text-muted">
                      Ontdek onze hal en wat deze bijzonder maakt.
                    </span>
                    <span
                      className="mt-5 inline-flex items-center gap-1.5 text-[10px] font-black tracking-[0.16em] uppercase text-accent"
                    >
                      Bekijk
                      <ArrowUpRight className="size-3.5 transition-transform duration-(--duration-base) ease-(--ease-spring) group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </span>
                </Spotlight>
              </Reveal>
              <Reveal
                on="group"
                variant="tile"
                delay={0.07}
                className="col-span-2 row-span-1 sm:col-span-1 sm:row-span-2"
              >
                <Spotlight
                  className="group relative block overflow-hidden rounded-(--radius-lg) border transition-[border-color,transform,translate,scale] duration-(--duration-base) ease-(--ease-out-soft) border-line bg-surface hover:-translate-y-1 hover:border-accent-line h-full"
                  as="div"
                >
                  <a
                    href={withBase("/baan-huren")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 z-20"
                    aria-label="Baan huren (opent in een nieuw tabblad)"
                  />
                  <Image
                    src="/images/padelxtreme-baan-render.jpg"
                    alt=""
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                    priority={false}
                    className="object-cover opacity-55 transition-[transform,translate,scale,opacity] duration-[900ms] ease-(--ease-out-expo) group-hover:scale-[1.06] group-hover:opacity-70"
                  />
                  <span aria-hidden="true" className="image-scrim absolute inset-0" />
                  <span className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8">
                    <span className="block title-section">
                      Baan huren
                    </span>
                    <span className="mt-2.5 block text-sm leading-relaxed text-muted">
                      Reserveer een baan en kom padellen.
                    </span>
                    <span
                      className="mt-5 inline-flex items-center gap-1.5 text-[10px] font-black tracking-[0.16em] uppercase text-accent"
                    >
                      Bekijk
                      <ArrowUpRight className="size-3.5 transition-transform duration-(--duration-base) ease-(--ease-spring) group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </span>
                </Spotlight>
              </Reveal>
              <Reveal on="group" variant="tile" delay={0.14} className="col-span-1 row-span-1">
                <Spotlight
                  className="group relative block overflow-hidden rounded-(--radius-lg) border transition-[border-color,transform,translate,scale] duration-(--duration-base) ease-(--ease-out-soft) accent-gradient border-transparent hover:-translate-y-1 h-full"
                  as="div"
                >
                  <Link
                    href="/lidmaatschappen"
                    className="absolute inset-0 z-20"
                    aria-label="Lidmaatschappen"
                  />
                  <span
                    className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8 text-on-accent"
                  >
                    <span className="block title-card">
                      Lidmaatschappen
                    </span>
                    <span className="mt-2.5 block text-sm leading-relaxed text-on-accent/75">
                      Speel regelmatig met een lidmaatschap dat bij je past.
                    </span>
                    <span
                      className="mt-5 inline-flex items-center gap-1.5 text-[10px] font-black tracking-[0.16em] uppercase text-on-accent/85"
                    >
                      Bekijk
                      <ArrowUpRight className="size-3.5 transition-transform duration-(--duration-base) ease-(--ease-spring) group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </span>
                </Spotlight>
              </Reveal>
              <Reveal
                on="group"
                variant="tile"
                delay={0.21000000000000002}
                className="col-span-1 row-span-1"
              >
                <Spotlight
                  className="group relative block overflow-hidden rounded-(--radius-lg) border transition-[border-color,transform,translate,scale] duration-(--duration-base) ease-(--ease-out-soft) border-line bg-surface hover:-translate-y-1 hover:border-accent-line h-full"
                  as="div"
                >
                  <Link href="/lessen" className="absolute inset-0 z-20" aria-label="Padellessen" />
                  <Image
                    src="/images/render-inside-view-pxt.jpg"
                    alt=""
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                    priority={false}
                    className="object-cover opacity-55 transition-[transform,translate,scale,opacity] duration-[900ms] ease-(--ease-out-expo) group-hover:scale-[1.06] group-hover:opacity-70"
                  />
                  <span aria-hidden="true" className="image-scrim absolute inset-0" />
                  <span className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8">
                    <span className="block title-card">
                      Padellessen
                    </span>
                    <span className="mt-2.5 block text-sm leading-relaxed text-muted">
                      Voor beginners en ervaren spelers.
                    </span>
                    <span
                      className="mt-5 inline-flex items-center gap-1.5 text-[10px] font-black tracking-[0.16em] uppercase text-accent"
                    >
                      Bekijk
                      <ArrowUpRight className="size-3.5 transition-transform duration-(--duration-base) ease-(--ease-spring) group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </span>
                </Spotlight>
              </Reveal>
              <Reveal
                on="group"
                variant="tile"
                delay={0.28}
                className="col-span-2 row-span-1 lg:col-span-4"
              >
                <Spotlight
                  className="group relative block overflow-hidden rounded-(--radius-lg) border transition-[border-color,transform,translate,scale] duration-(--duration-base) ease-(--ease-out-soft) border-line bg-surface hover:-translate-y-1 hover:border-accent-line h-full"
                  as="div"
                >
                  <Link href="/partners" className="absolute inset-0 z-20" aria-label="Zakelijk" />
                  <Image
                    src="/images/boardroom.jpg"
                    alt=""
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                    priority={false}
                    className="object-cover opacity-55 transition-[transform,translate,scale,opacity] duration-[900ms] ease-(--ease-out-expo) group-hover:scale-[1.06] group-hover:opacity-70"
                  />
                  <span aria-hidden="true" className="image-scrim absolute inset-0" />
                  <span className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8">
                    <span className="block title-section">
                      Zakelijk
                    </span>
                    <span className="mt-2.5 block text-sm leading-relaxed text-muted">
                      Bedrijfsuitjes, clinics en partnerships.
                    </span>
                    <span
                      className="mt-5 inline-flex items-center gap-1.5 text-[10px] font-black tracking-[0.16em] uppercase text-accent"
                    >
                      Bekijk
                      <ArrowUpRight className="size-3.5 transition-transform duration-(--duration-base) ease-(--ease-spring) group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </span>
                </Spotlight>
              </Reveal>
            </Stagger>
          </div>
        </div>
      </section>
      <section id="waarom" className="relative scroll-mt-32 py-(--section-gap)">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
          <Reveal className="flex flex-col gap-3">
            <h2 className="title-section max-w-4xl">
              Alles voor een{" "}
              <span className="accent-slant">
                goede pot padel.
              </span>
            </h2>
            <p className="mt-1 max-w-2xl text-base text-muted sm:text-lg">
              Bij PadelXtreme staat het spel centraal. Daarom is onze hal van begin tot eind ingericht met aandacht voor alles wat een goede pot padel nóg leuker maakt.
            </p>
          </Reveal>
          <div className="mt-12">
            <Stagger as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Reveal as="li" on="group" variant="tile" delay={0} className="h-full">
                <Spotlight
                  className="flex h-full flex-col rounded-(--radius-card) border border-line bg-surface p-7 transition-[border-color,transform,translate,scale] duration-(--duration-base) hover:-translate-y-1 hover:border-accent-line"
                >
                  <span className="relative z-10 flex h-full flex-col">
                    <Grid3x3 className="lucide-grid-3x3 size-7 text-accent" strokeWidth={1.5} aria-hidden="true" />
                    <span className="numeral mt-8 flex items-baseline gap-2 text-6xl text-accent">
                      $undefined8$undefined
                    </span>
                    <span className="title-card mt-3 block">
                      Indoor dubbelbanen
                    </span>
                    <span className="mt-3 block text-sm leading-relaxed text-muted">
                      Hoogwaardige indoor padelbanen.
                    </span>
                  </span>
                </Spotlight>
              </Reveal>
              <Reveal as="li" on="group" variant="tile" delay={0.07} className="h-full">
                <Spotlight
                  className="flex h-full flex-col rounded-(--radius-card) border border-line bg-surface p-7 transition-[border-color,transform,translate,scale] duration-(--duration-base) hover:-translate-y-1 hover:border-accent-line"
                >
                  <span className="relative z-10 flex h-full flex-col">
                    <Timer className="size-7 text-accent" strokeWidth={1.5} aria-hidden="true" />
                    <span className="numeral mt-8 flex items-baseline gap-2 text-6xl text-accent">
                      $undefined90$undefined
                    </span>
                    <span className="title-card mt-3 block">
                      Minuten speeltijd
                    </span>
                    <span className="mt-3 block text-sm leading-relaxed text-muted">
                      Ruim de tijd voor een volledige wedstrijd.
                    </span>
                  </span>
                </Spotlight>
              </Reveal>
              <Reveal as="li" on="group" variant="tile" delay={0.14} className="h-full">
                <Spotlight
                  className="flex h-full flex-col rounded-(--radius-card) border border-line bg-surface p-7 transition-[border-color,transform,translate,scale] duration-(--duration-base) hover:-translate-y-1 hover:border-accent-line"
                >
                  <span className="relative z-10 flex h-full flex-col">
                    <CalendarDays className="size-7 text-accent" strokeWidth={1.5} aria-hidden="true" />
                    <span className="numeral mt-8 flex items-baseline gap-2 text-6xl text-accent">
                      $undefined7$undefined
                    </span>
                    <span className="title-card mt-3 block">
                      Dagen per week geopend
                    </span>
                    <span className="mt-3 block text-sm leading-relaxed text-muted">
                      Iedere dag de mogelijkheid om te padellen.
                    </span>
                  </span>
                </Spotlight>
              </Reveal>
              <Reveal as="li" on="group" variant="tile" delay={0.21000000000000002} className="h-full">
                <Spotlight
                  className="flex h-full flex-col rounded-(--radius-card) border border-line bg-surface p-7 transition-[border-color,transform,translate,scale] duration-(--duration-base) hover:-translate-y-1 hover:border-accent-line"
                >
                  <span className="relative z-10 flex h-full flex-col">
                    <ArrowUpToLine className="size-7 text-accent" strokeWidth={1.5} aria-hidden="true" />
                    <span className="numeral mt-8 flex items-baseline gap-2 text-6xl text-accent">
                      <span className="text-2xl">
                        Tot
                      </span>
                      10
                      <span className="text-3xl">
                        m
                      </span>
                    </span>
                    <span className="title-card mt-3 block">
                      Lobhoogte
                    </span>
                    <span className="mt-3 block text-sm leading-relaxed text-muted">
                      Alle ruimte om je spel te spelen; maximale hoogte op het hoogste punt.
                    </span>
                  </span>
                </Spotlight>
              </Reveal>
            </Stagger>
          </div>
        </div>
      </section>
      <section className="relative scroll-mt-32 py-(--section-gap-sm)">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
          <Reveal
            className="relative overflow-hidden rounded-[var(--radius-card)] border border-accent-line bg-surface p-1"
          >
            <div aria-hidden="true" className="accent-gradient absolute inset-0 opacity-[0.05]" />
            <div
              className="relative z-10 flex flex-col gap-6 p-7 sm:p-12 lg:flex-row lg:items-center lg:justify-between"
            >
              <div className="max-w-xl">
                <h2 className="title-section">
                  Klaar om de baan op te gaan?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Huur een baan wanneer het jou uitkomt of ontdek de voordelen van onze lidmaatschappen.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={withBase("/baan-huren")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] font-black uppercase tracking-[0.1em] transition-[transform,translate,scale,box-shadow,background-color,border-color,color] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] active:translate-y-px disabled:pointer-events-none disabled:opacity-50 accent-gradient text-on-accent shadow-[0_0_25px_rgba(255,69,0,0.35)] hover:shadow-[0_0_35px_rgba(255,69,0,0.5)] h-14 px-8 text-sm"
                >
                  Huur een baan
                  <ExternalLink className="size-4" aria-hidden="true" />
                </a>
                <Link
                  href="/lidmaatschappen"
                  className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] font-black uppercase tracking-[0.1em] transition-[transform,translate,scale,box-shadow,background-color,border-color,color] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] active:translate-y-px disabled:pointer-events-none disabled:opacity-50 border border-line-strong bg-white/5 text-foreground backdrop-blur-sm hover:border-accent hover:text-accent h-14 px-8 text-sm"
                >
                  Bekijk lidmaatschappen
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
