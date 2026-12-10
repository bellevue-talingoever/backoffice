import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ExternalLink, Grid3x3, MapPin, Phone, Timer, Trophy, UserCheck, Users, Zap } from "lucide-react";
import { CountUp, Parallax, Reveal, Spotlight, Stagger } from "@/components/motion";
import type { Metadata } from "next";
import { withBase } from "@/lib/base-path";

export const metadata: Metadata = {
  title: "Over PadelXtreme",
  description: "Het verhaal achter PadelXtreme: een indoor padelhal met acht dubbelbanen in Heerhugowaard, waar de sport centraal staat.",
};

export default function OverOnsPage() {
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
                Over PadelXtreme
              </span>
            </li>
          </ol>
        </nav>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://www.padelxtreme.nl\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Over PadelXtreme\",\"item\":\"https://www.padelxtreme.nl/over-ons\"}]}"
        }}
      />
      <section className="pt-6 pb-2">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
          <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
            <Reveal className="flex flex-col gap-4">
              <span className="eyebrow text-accent">
                Over PadelXtreme
              </span>
              <h1 className="title-page">
                Een nieuwe standaard voor{" "}
                <span className="accent-slant">
                  indoor padel.
                </span>
              </h1>
              <p className="max-w-2xl text-base text-muted sm:text-lg">
                Bij PadelXtreme draait alles om de beste omstandigheden om te padellen: acht indoor dubbelbanen in Heerhugowaard, met volop ruimte en aandacht voor ieder detail.
              </p>
            </Reveal>
            <Reveal variant="right" delay={0.12}>
              <dl
                className="divide-y divide-line rounded-(--radius-card) border border-line bg-surface px-6"
              >
                <div className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="text-sm text-muted-2">
                    Banen
                  </dt>
                  <dd className="text-right font-bold">
                    8 indoor
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="text-sm text-muted-2">
                    Speelduur
                  </dt>
                  <dd className="text-right font-bold">
                    90 minuten
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="text-sm text-muted-2">
                    Trainers
                  </dt>
                  <dd className="text-right font-bold">
                    {"Reza & Guido"}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="text-sm text-muted-2">
                    Locatie
                  </dt>
                  <dd className="text-right font-bold">
                    Heerhugowaard
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="relative scroll-mt-32 py-(--section-gap-sm)">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <Reveal variant="left" className="order-2 lg:order-1">
              <ol className="flex flex-col divide-y divide-line border-y border-line">
                <li className="py-7">
                  <span className="eyebrow text-accent">
                    01
                  </span>
                  <h2 className="title-card mt-2.5">
                    Het begon met te weinig banen
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    Wie in Heerhugowaard wilde padellen, was afhankelijk van een handjevol banen die weken vooruit volgeboekt zaten. Dat kon beter, en het kon dichterbij.
                  </p>
                </li>
                <li className="py-7">
                  <span className="eyebrow text-accent">
                    02
                  </span>
                  <h2 className="title-card mt-2.5">
                    Gebouwd rondom de speler
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    Elke keuze in de hal is een keuze: de verlichting, de akoestiek, de looplijnen naar de kleedkamers en het zicht vanaf de lounge op de banen.
                  </p>
                </li>
                <li className="py-7">
                  <span className="eyebrow text-accent">
                    03
                  </span>
                  <h2 className="title-card mt-2.5">
                    Een club, geen zaal
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    Toernooien, clubavonden en trainers die je naam kennen. Je komt voor een baan en blijft voor de mensen.
                  </p>
                </li>
              </ol>
            </Reveal>
            <Reveal variant="scale" className="order-1 lg:order-2">
              <div
                className="relative aspect-square overflow-hidden rounded-(--radius-lg) border border-line"
              >
                <Parallax speed={0.08} className="absolute inset-0 scale-110">
                  <Image
                    src="/images/render-inside-view-pxt.jpg"
                    alt="Binnenkijken in de hal van PadelXtreme"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </Parallax>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-ink to-transparent"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="relative scroll-mt-32 py-(--section-gap) surface-band border-y border-line">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
          <Reveal className="flex flex-col gap-3">
            <span className="eyebrow text-accent">
              Waarom PadelXtreme
            </span>
            <h2 className="title-section max-w-4xl">
              Cijfers die{" "}
              <span className="accent-slant">
                voor zich spreken.
              </span>
            </h2>
          </Reveal>
          <div className="mt-14">
            <Stagger as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Reveal as="li" on="group" variant="tile" delay={0} className="h-full">
                <Spotlight
                  className="h-full rounded-(--radius-card) border border-line bg-surface p-7 transition-colors duration-(--duration-base) hover:border-accent-line"
                >
                  <span className="relative z-10 block">
                    <Grid3x3 className="lucide-grid-3x3 size-7 text-accent" strokeWidth={1.5} aria-hidden="true" />
                    <span className="numeral mt-7 block text-5xl">
                      <CountUp value={8} suffix="" />
                    </span>
                    <span className="label-caps mt-2.5 block">
                      Indoor dubbelbanen
                    </span>
                    <span className="mt-3 block text-sm leading-relaxed text-muted-2">
                      Vier ledenbanen, drie vrij te huren banen en één lesbaan.
                    </span>
                  </span>
                </Spotlight>
              </Reveal>
              <Reveal as="li" on="group" variant="tile" delay={0.07} className="h-full">
                <Spotlight
                  className="h-full rounded-(--radius-card) border border-line bg-surface p-7 transition-colors duration-(--duration-base) hover:border-accent-line"
                >
                  <span className="relative z-10 block">
                    <Timer className="size-7 text-accent" strokeWidth={1.5} aria-hidden="true" />
                    <span className="numeral mt-7 block text-5xl">
                      <CountUp value={90} suffix="" />
                    </span>
                    <span className="label-caps mt-2.5 block">
                      Minuten speeltijd
                    </span>
                    <span className="mt-3 block text-sm leading-relaxed text-muted-2">
                      Ruim de tijd voor een volledige wedstrijd.
                    </span>
                  </span>
                </Spotlight>
              </Reveal>
              <Reveal as="li" on="group" variant="tile" delay={0.14} className="h-full">
                <Spotlight
                  className="h-full rounded-(--radius-card) border border-line bg-surface p-7 transition-colors duration-(--duration-base) hover:border-accent-line"
                >
                  <span className="relative z-10 block">
                    <UserCheck className="size-7 text-accent" strokeWidth={1.5} aria-hidden="true" />
                    <span className="numeral mt-7 block text-5xl">
                      <CountUp value={2} suffix="" />
                    </span>
                    <span className="label-caps mt-2.5 block">
                      Pro trainers
                    </span>
                    <span className="mt-3 block text-sm leading-relaxed text-muted-2">
                      Reza en Guido begeleiden lessen op elk niveau, van beginner tot gevorderd.
                    </span>
                  </span>
                </Spotlight>
              </Reveal>
              <Reveal as="li" on="group" variant="tile" delay={0.21000000000000002} className="h-full">
                <Spotlight
                  className="h-full rounded-(--radius-card) border border-line bg-surface p-7 transition-colors duration-(--duration-base) hover:border-accent-line"
                >
                  <span className="relative z-10 block">
                    <Users className="size-7 text-accent" strokeWidth={1.5} aria-hidden="true" />
                    <span className="numeral mt-7 block text-5xl">
                      <CountUp value={500} suffix="+" />
                    </span>
                    <span className="label-caps mt-2.5 block">
                      Community leden
                    </span>
                    <span className="mt-3 block text-sm leading-relaxed text-muted-2">
                      Een groeiende club fanatieke spelers in en rond Heerhugowaard.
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
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <Reveal className="flex flex-col gap-3">
              <span className="eyebrow text-accent">
                Wat we beloven
              </span>
              <h2 className="title-section max-w-4xl">
                Drie dingen die{" "}
                <span className="accent-slant">
                  altijd kloppen.
                </span>
              </h2>
              <p className="mt-1 max-w-2xl text-base text-muted sm:text-lg">
                Geen grote woorden, wel de basis, elke dag opnieuw.
              </p>
            </Reveal>
            <ul className="flex flex-col divide-y divide-line border-y border-line">
              <Reveal as="li" delay={0} className="py-6">
                <h3 className="title-card">
                  Altijd een schone kleedkamer
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  We ruimen de hele dag door op. Zo simpel, en zo vaak waar het misgaat.
                </p>
              </Reveal>
              <Reveal as="li" delay={0.07} className="py-6">
                <h3 className="title-card">
                  Je speelt op tijd
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  90-minuten slots met genoeg lucht ertussen, zodat je nooit hoeft te wachten op de baan.
                </p>
              </Reveal>
              <Reveal as="li" delay={0.14} className="py-6">
                <h3 className="title-card">
                  Iemand die je herkent
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Vast team achter de bar. Na twee bezoeken weten we wat je drinkt.
                </p>
              </Reveal>
            </ul>
          </div>
        </div>
      </section>
      <section
        id="team"
        className="relative scroll-mt-32 py-(--section-gap) surface-band border-y border-line"
      >
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
          <Reveal className="flex flex-col gap-3 items-center text-center">
            <span className="eyebrow text-accent">
              Het team
            </span>
            <h2 className="title-section max-w-4xl">
              De mensen{" "}
              <span className="accent-slant">
                in de hal.
              </span>
            </h2>
          </Reveal>
          <div className="mt-14">
            <Stagger as="ul" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <Reveal
                as="li"
                on="group"
                variant="tile"
                delay={0}
                className="flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-surface p-7"
              >
                <span
                  aria-hidden="true"
                  className="numeral flex size-20 items-center justify-center rounded-(--radius-input) border border-accent-line bg-accent-soft text-2xl text-accent"
                >
                  R
                </span>
                <span className="eyebrow mt-6 text-accent">
                  {"Founder & owner"}
                </span>
                <h3 className="title-card mt-2">
                  Reza
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-2">
                  De drijvende kracht achter PadelXtreme. Reza combineert zijn passie voor sport met een visie voor hoogwaardige faciliteiten in Heerhugowaard.
                </p>
              </Reveal>
              <Reveal
                as="li"
                on="group"
                variant="tile"
                delay={0.06}
                className="flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-surface p-7"
              >
                <span
                  aria-hidden="true"
                  className="numeral flex size-20 items-center justify-center rounded-(--radius-input) border border-accent-line bg-accent-soft text-2xl text-accent"
                >
                  G
                </span>
                <span className="eyebrow mt-6 text-accent">
                  {"Trainer & clinicmaster"}
                </span>
                <h3 className="title-card mt-2">
                  Guido
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-2">
                  Gespecialiseerd in lessen, masterclasses en high-end bedrijfsclinics. Guido vertaalt topsportmentaliteit naar uitdagende sessies voor elk niveau.
                </p>
              </Reveal>
              <Reveal
                as="li"
                on="group"
                variant="tile"
                delay={0.12}
                className="flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-surface p-7"
              >
                <span
                  aria-hidden="true"
                  className="numeral flex size-20 items-center justify-center rounded-(--radius-input) border border-accent-line bg-accent-soft text-2xl text-accent"
                >
                  D
                </span>
                <span className="eyebrow mt-6 text-accent">
                  Clubmanager
                </span>
                <h3 className="title-card mt-2">
                  Didier
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-2">
                  Onderdeel van het PadelXtreme-team en dagelijks te vinden in de hal om er voor spelers en leden het beste van te maken.
                </p>
              </Reveal>
            </Stagger>
          </div>
        </div>
      </section>
      <section className="relative scroll-mt-32 py-(--section-gap-sm)">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
          <Reveal className="flex flex-col gap-3">
            <span className="eyebrow text-accent">
              Waar we voor staan
            </span>
            <h2 className="title-section max-w-4xl">
              Onze{" "}
              <span className="accent-slant">
                aanpak.
              </span>
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-8 sm:grid-cols-3">
            <Reveal as="li" delay={0}>
              <Zap className="size-7 text-accent" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="title-card mt-5">
                {"Snel & modern"}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-2">
                Online boeken en direct duidelijkheid over welke baan wanneer vrij is.
              </p>
            </Reveal>
            <Reveal as="li" delay={0.07}>
              <Users className="size-7 text-accent" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="title-card mt-5">
                Pro coaching
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-2">
                Gespecialiseerde lessen en masterclasses door Reza en Guido.
              </p>
            </Reveal>
            <Reveal as="li" delay={0.14}>
              <Trophy className="size-7 text-accent" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="title-card mt-5">
                Events op maat
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-2">
                Complete bedrijfsclinics en toernooien die indruk maken op je relaties.
              </p>
            </Reveal>
          </ul>
        </div>
      </section>
      <section className="relative scroll-mt-32 py-(--section-gap-sm)">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-wide)">
          <Reveal
            variant="scale"
            className="relative overflow-hidden rounded-(--radius-xl) border border-line"
          >
            <Image
              src="/images/terrace.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover opacity-25"
            />
            <span aria-hidden="true" className="image-scrim absolute inset-0" />
            <dl className="relative z-10 grid gap-10 p-8 sm:grid-cols-3 sm:p-14">
              <div>
                <MapPin className="size-6 text-accent" strokeWidth={2} aria-hidden="true" />
                <dt className="label-caps mt-4">
                  Locatie
                </dt>
                <dd className="mt-2 text-sm text-muted">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Van+Veenweg+100+1701HH+Heerhugowaard"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent"
                  >
                    Van Veenweg 100, 1701 HH Heerhugowaard
                  </a>
                </dd>
              </div>
              <div>
                <Zap className="size-6 text-accent" strokeWidth={2} aria-hidden="true" />
                <dt className="label-caps mt-4">
                  Faciliteiten
                </dt>
                <dd className="mt-2 text-sm text-muted">
                  8 indoor dubbelbanen, een kijkplein, vergaderruimte en kleedkamers met douches in het clubgebouw.
                </dd>
              </div>
              <div>
                <Phone className="size-6 text-accent" strokeWidth={2} aria-hidden="true" />
                <dt className="label-caps mt-4">
                  Contact
                </dt>
                <dd className="mt-2 flex flex-col gap-1 text-sm text-muted">
                  <a href="tel:+31639738369" className="hover:text-accent">
                    06 39738369
                  </a>
                  <a href="mailto:info@padelxtreme.nl" className="hover:text-accent">
                    info@padelxtreme.nl
                  </a>
                  <span>
                    Ma t/m do: 09:00 - 22:30
                  </span>
                  <span>
                    Vrijdag: 09:00 - 21:00
                  </span>
                  <span>
                    Za en zo: 09:00 - 19:30
                  </span>
                </dd>
              </div>
            </dl>
          </Reveal>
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
                  Kom een keer langs
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Huur een baan wanneer het jou uitkomt, of neem contact met ons op.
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
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] font-black uppercase tracking-[0.1em] transition-[transform,translate,scale,box-shadow,background-color,border-color,color] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] active:translate-y-px disabled:pointer-events-none disabled:opacity-50 border border-line-strong bg-white/5 text-foreground backdrop-blur-sm hover:border-accent hover:text-accent h-14 px-8 text-sm"
                >
                  Neem contact op
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
