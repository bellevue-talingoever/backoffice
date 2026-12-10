import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Briefcase, ChevronRight, Star, Trophy, Users, Zap } from "lucide-react";
import { Parallax, Reveal, Spotlight } from "@/components/motion";
import { ContactForm } from "@/components/contact-form";
import type { Metadata } from "next";
import { withBase } from "@/lib/base-path";

export const metadata: Metadata = {
  title: "Zakelijk",
  description: "Bedrijfsuitjes, clinics, vergaderen en partnerships bij PadelXtreme in Heerhugowaard.",
};

export default function PartnersPage() {
  return (
    <>
      <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
        <nav aria-label="Kruimelpad" className="pt-24 lg:pt-28">
          <ol
            className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] text-muted-2 uppercase"
          >
            <li>
              <Link href="/" className="transition-colors hover:text-accent">
                Home
              </Link>
            </li>
            <li className="flex items-center gap-1.5">
              <ChevronRight className="size-3 text-faint" aria-hidden="true" />
              <span aria-current="page" className="text-foreground">
                Zakelijk
              </span>
            </li>
          </ol>
        </nav>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://www.padelxtreme.nl\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Zakelijk\",\"item\":\"https://www.padelxtreme.nl/partners\"}]}"
        }}
      />
      <section className="pt-6">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
          <Reveal
            variant="scale"
            className="relative flex min-h-[340px] items-end overflow-hidden rounded-(--radius-xl) border border-line sm:min-h-[460px]"
          >
            <Parallax speed={0.06} className="absolute inset-0 scale-110">
              <Image
                src="/images/render-overview-parknight.jpg"
                alt="De hal van PadelXtreme van buiten, in de avond"
                fill
                priority
                sizes="(max-width: 1480px) 100vw, 1480px"
                className="object-cover"
              />
            </Parallax>
            <span aria-hidden="true" className="image-scrim absolute inset-0" />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-r from-ink/80 via-transparent to-transparent"
            />
            <div className="relative z-10 flex max-w-2xl flex-col gap-4 p-6 sm:p-12">
              <span className="eyebrow text-accent">
                Zakelijk
              </span>
              <h1 className="title-page">
                Partner van{" "}
                <span className="accent-slant">
                  PadelXtreme.
                </span>
              </h1>
              <p className="text-sm leading-relaxed text-soft sm:text-base">
                Bedrijfsclinics, vergaderen met een baan erbij en zichtbaarheid in de hal. We stellen elk partnerschap samen op maat, van een eenmalige clinic tot een partnership voor het hele seizoen.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
      <section id="pakketten" className="relative scroll-mt-32 py-(--section-gap)">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
          <Reveal className="flex flex-col gap-3">
            <span className="eyebrow text-accent">
              Pakketten
            </span>
            <h2 className="title-section max-w-4xl">
              Drie manieren{" "}
              <span className="accent-slant">
                om aan te haken.
              </span>
            </h2>
            <p className="mt-1 max-w-2xl text-base text-muted sm:text-lg">
              {"Elk pakket stellen we samen op jouw doel. Een clinic met collega's vraagt iets anders dan zichtbaarheid bij toernooien."}
            </p>
          </Reveal>
          <ul className="mt-14 grid gap-5 lg:grid-cols-3">
            <Reveal as="li" delay={0} className="h-full">
              <Spotlight
                className="flex h-full flex-col rounded-(--radius-lg) border border-line bg-surface p-7 transition-[border-color,transform,translate,scale] duration-(--duration-base) hover:-translate-y-1 hover:border-accent-line sm:p-9"
              >
                <span className="relative z-10 flex h-full flex-col">
                  <span
                    className="flex size-16 shrink-0 items-center justify-center rounded-[var(--radius-input)] border border-accent-line bg-accent-soft text-accent "
                  >
                    <Trophy className="size-8" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="title-card mt-7 block">
                    Bedrijfsclinic
                  </span>
                  <span className="mt-3 block flex-grow text-sm leading-relaxed text-muted-2">
                    Een clinic voor je team of relaties, begeleid door Guido. Van kennismaking met padel tot een competitieve toernooivorm, inclusief horeca op het terras.
                  </span>
                  <span
                    className="mt-7 block text-[11px] font-black tracking-[0.16em] text-accent uppercase"
                  >
                    Vanaf 8 personen
                  </span>
                </span>
              </Spotlight>
            </Reveal>
            <Reveal as="li" delay={0.08} className="h-full">
              <Spotlight
                className="flex h-full flex-col rounded-(--radius-lg) border border-line bg-surface p-7 transition-[border-color,transform,translate,scale] duration-(--duration-base) hover:-translate-y-1 hover:border-accent-line sm:p-9"
              >
                <span className="relative z-10 flex h-full flex-col">
                  <span
                    className="flex size-16 shrink-0 items-center justify-center rounded-[var(--radius-input)] border border-accent-line bg-accent-soft text-accent "
                  >
                    <Briefcase className="size-8" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="title-card mt-7 block">
                    {"Boardroom & baan"}
                  </span>
                  <span className="mt-3 block flex-grow text-sm leading-relaxed text-muted-2">
                    Vergaderen en sporten in één sessie. Boek de boardroom samen met een baan en sluit af met een borrel in de lounge.
                  </span>
                  <a
                    href={withBase("/contact?onderwerp=partner")}
                    className="mt-7 inline-flex items-center gap-1.5 text-[11px] font-black tracking-[0.16em] text-accent uppercase transition-colors hover:text-accent-2"
                  >
                    Beschikbaarheid opvragen →
                  </a>
                </span>
              </Spotlight>
            </Reveal>
            <Reveal as="li" delay={0.16} className="h-full">
              <Spotlight
                className="flex h-full flex-col rounded-(--radius-lg) border border-line bg-surface p-7 transition-[border-color,transform,translate,scale] duration-(--duration-base) hover:-translate-y-1 hover:border-accent-line sm:p-9"
              >
                <span className="relative z-10 flex h-full flex-col">
                  <span
                    className="flex size-16 shrink-0 items-center justify-center rounded-[var(--radius-input)] border border-accent-line bg-accent-soft text-accent "
                  >
                    <Star className="size-8" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="title-card mt-7 block">
                    Partnerships
                  </span>
                  <span className="mt-3 block flex-grow text-sm leading-relaxed text-muted-2">
                    Zichtbaarheid in de hal en bij toernooien, onder andere op ons LED-scherm. De partnerpakketten werken we op dit moment uit.
                  </span>
                  <span
                    className="mt-7 block text-[11px] font-black tracking-[0.16em] text-accent uppercase"
                  >
                    Pakketten op maat
                  </span>
                </span>
              </Spotlight>
            </Reveal>
          </ul>
        </div>
      </section>
      <section className="relative scroll-mt-32 py-(--section-gap) surface-band border-y border-line">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
          <Reveal className="flex flex-col gap-3">
            <span className="eyebrow text-accent">
              Waarom hier
            </span>
            <h2 className="title-section max-w-4xl">
              Alles onder{" "}
              <span className="accent-slant">
                één dak.
              </span>
            </h2>
            <p className="mt-1 max-w-2xl text-base text-muted sm:text-lg">
              Geen losse leveranciers en geen gedoe met planning: banen, trainers, boardroom en horeca zitten in hetzelfde gebouw.
            </p>
          </Reveal>
          <div className="mt-12">
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <Reveal as="li" delay={0} className="h-full">
                <Spotlight
                  className="flex h-full rounded-(--radius-card) border border-line bg-surface p-6 transition-colors duration-(--duration-base) hover:border-accent-line flex-col"
                >
                  <span
                    className="flex size-12 shrink-0 items-center justify-center rounded-[var(--radius-input)] border border-accent-line bg-accent-soft text-accent mb-6"
                  >
                    <Zap className="size-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="relative z-10 block">
                    <span className="subhead block text-base">
                      Alles onder één dak
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-muted-2">
                      Banen, trainers, boardroom en horeca in hetzelfde gebouw. Eén aanspreekpunt, geen losse leveranciers.
                    </span>
                  </span>
                </Spotlight>
              </Reveal>
              <Reveal as="li" delay={0.06} className="h-full">
                <Spotlight
                  className="flex h-full rounded-(--radius-card) border border-line bg-surface p-6 transition-colors duration-(--duration-base) hover:border-accent-line flex-col"
                >
                  <span
                    className="flex size-12 shrink-0 items-center justify-center rounded-[var(--radius-input)] border border-accent-line bg-accent-soft text-accent mb-6"
                  >
                    <Users className="size-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="relative z-10 block">
                    <span className="subhead block text-base">
                      Werkt voor elk niveau
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-muted-2">
                      Padel is binnen een uur speelbaar. Ook wie nooit een racket vasthield doet volwaardig mee.
                    </span>
                  </span>
                </Spotlight>
              </Reveal>
              <Reveal as="li" delay={0.12} className="h-full">
                <Spotlight
                  className="flex h-full rounded-(--radius-card) border border-line bg-surface p-6 transition-colors duration-(--duration-base) hover:border-accent-line flex-col"
                >
                  <span
                    className="flex size-12 shrink-0 items-center justify-center rounded-[var(--radius-input)] border border-accent-line bg-accent-soft text-accent mb-6"
                  >
                    <Briefcase className="size-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="relative z-10 block">
                    <span className="subhead block text-base">
                      Vergaderen en sporten
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-muted-2">
                      Boardroom met scherm en wifi, daarna de baan op en afsluiten met een borrel in de lounge.
                    </span>
                  </span>
                </Spotlight>
              </Reveal>
              <Reveal as="li" delay={0.18} className="h-full">
                <Spotlight
                  className="flex h-full rounded-(--radius-card) border border-line bg-surface p-6 transition-colors duration-(--duration-base) hover:border-accent-line flex-col"
                >
                  <span
                    className="flex size-12 shrink-0 items-center justify-center rounded-[var(--radius-input)] border border-accent-line bg-accent-soft text-accent mb-6"
                  >
                    <Star className="size-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="relative z-10 block">
                    <span className="subhead block text-base">
                      Zichtbaar in de hal
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-muted-2">
                      Zichtbaarheid in de hal, op het LED-scherm en bij toernooien. We maken het passend bij je merk.
                    </span>
                  </span>
                </Spotlight>
              </Reveal>
            </ul>
          </div>
        </div>
      </section>
      <section className="relative scroll-mt-32 py-(--section-gap-sm)">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
          <Reveal className="flex flex-col gap-3">
            <span className="eyebrow text-accent">
              Zo werkt het
            </span>
            <h2 className="title-section max-w-4xl">
              Van idee{" "}
              <span className="accent-slant">
                naar dag.
              </span>
            </h2>
          </Reveal>
          <div className="mt-12">
            <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <Reveal as="li" delay={0} className="group relative pt-7">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-line transition-colors duration-(--duration-base) group-hover:bg-accent"
                />
                <span className="eyebrow text-accent">
                  01
                </span>
                <h3 className="subhead mt-3 text-lg">
                  Je laat weten wat je zoekt
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  Aantal personen, datum en wat je wilt bereiken. Een korte omschrijving is genoeg.
                </p>
              </Reveal>
              <Reveal as="li" delay={0.08} className="group relative pt-7">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-line transition-colors duration-(--duration-base) group-hover:bg-accent"
                />
                <span className="eyebrow text-accent">
                  02
                </span>
                <h3 className="subhead mt-3 text-lg">
                  Wij komen met een voorstel
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  Reza belt je persoonlijk en stuurt een programma met banen, trainers en catering.
                </p>
              </Reveal>
              <Reveal as="li" delay={0.16} className="group relative pt-7">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-line transition-colors duration-(--duration-base) group-hover:bg-accent"
                />
                <span className="eyebrow text-accent">
                  03
                </span>
                <h3 className="subhead mt-3 text-lg">
                  Wij regelen de dag
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  Op de dag zelf staat alles klaar. Jij ontvangt je gasten, wij doen de rest.
                </p>
              </Reveal>
            </ol>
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
                  Samen iets opzetten?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Vertel ons waar je aan denkt. Reza neemt persoonlijk contact op om de mogelijkheden door te nemen.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact?onderwerp=partner"
                  className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] font-black uppercase tracking-[0.1em] transition-[transform,translate,scale,box-shadow,background-color,border-color,color] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] active:translate-y-px disabled:pointer-events-none disabled:opacity-50 accent-gradient text-on-accent shadow-[0_0_25px_rgba(255,69,0,0.35)] hover:shadow-[0_0_35px_rgba(255,69,0,0.5)] h-14 px-8 text-sm"
                >
                  Neem contact op
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/faciliteiten"
                  className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] font-black uppercase tracking-[0.1em] transition-[transform,translate,scale,box-shadow,background-color,border-color,color] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] active:translate-y-px disabled:pointer-events-none disabled:opacity-50 border border-line-strong bg-white/5 text-foreground backdrop-blur-sm hover:border-accent hover:text-accent h-14 px-8 text-sm"
                >
                  Bekijk de hal
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <section
        id="aanvraag"
        className="relative scroll-mt-32 py-(--section-gap) surface-band border-y border-line"
      >
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-narrow)">
          <Reveal className="flex flex-col gap-3 items-center text-center">
            <span className="eyebrow text-accent">
              Aanvraag
            </span>
            <h2 className="title-section max-w-4xl">
              Vertel wat je{" "}
              <span className="accent-slant">
                in gedachten hebt.
              </span>
            </h2>
            <p className="mt-1 max-w-2xl text-base text-muted sm:text-lg mx-auto">
              Laat je gegevens achter met een korte omschrijving, dan komen we met een voorstel op maat.
            </p>
          </Reveal>
          <ContactForm type="partner" className="mt-12" />
        </div>
      </section>
    </>
  );
}
