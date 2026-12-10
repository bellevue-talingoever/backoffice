import Link from "next/link";
import { ArrowRight, CalendarDays, Check, ChevronRight, Minus, Plus, Star, Sun, Users } from "lucide-react";
import { Reveal, Spotlight } from "@/components/motion";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lidmaatschappen",
  description: "Vaker padellen bij PadelXtreme in Heerhugowaard? Kies Daluren voor € 35 of Fulltime voor € 55 per maand, maandelijks opzegbaar.",
};

export default function LidmaatschappenPage() {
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
                Lidmaatschappen
              </span>
            </li>
          </ol>
        </nav>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://www.padelxtreme.nl\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Lidmaatschappen\",\"item\":\"https://www.padelxtreme.nl/lidmaatschappen\"}]}"
        }}
      />
      <section className="pt-6 pb-2">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
          <div className="grid gap-10">
            <Reveal className="flex flex-col gap-4">
              <span className="eyebrow text-accent">
                Lidmaatschappen
              </span>
              <h1 className="title-page">
                Vaker padellen{" "}
                <span className="accent-slant">
                  bij PadelXtreme?
                </span>
              </h1>
              <p className="max-w-2xl text-base text-muted sm:text-lg">
                Speel je graag regelmatig padel, het liefst onder de beste omstandigheden? Bij PadelXtreme speel je het hele jaar door binnen, zonder last van wind of regen. Met onze lidmaatschappen kies je de speelmomenten die bij jou passen en kun je regelmatig de baan op.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="relative scroll-mt-32 py-(--section-gap-sm)">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
          <ul className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
            <Reveal as="li" delay={0} className="h-full">
              <Spotlight
                className="h-full rounded-(--radius-card) border border-line bg-surface transition-colors duration-(--duration-base) hover:border-accent-line"
              >
                <div
                  className="rounded-[var(--radius-card)] border-line relative z-10 flex h-full flex-col border-0 bg-transparent p-7 sm:p-9"
                >
                  <Sun className="size-8 text-accent" strokeWidth={1.5} aria-hidden="true" />
                  <h2 className="title-section mt-8">
                    Daluren
                  </h2>
                  <p className="mt-3">
                    <span className="numeral text-5xl">
                      € 35
                    </span>
                    <span className="ml-2 text-sm text-muted-2">
                      per maand
                    </span>
                  </p>
                  <p className="mt-6 font-semibold leading-relaxed">
                    Spelen tijdens doordeweekse daluren en gedurende het weekend.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-2">
                    Voor spelers die graag overdag of in het weekend padellen.
                  </p>
                </div>
              </Spotlight>
            </Reveal>
            <Reveal as="li" delay={0.09} className="h-full">
              <Spotlight
                className="h-full rounded-(--radius-card) border-2 border-accent bg-surface-2 shadow-[0_0_60px_rgba(255,107,0,0.14)]"
              >
                <div
                  className="rounded-[var(--radius-card)] border-line relative z-10 flex h-full flex-col border-0 bg-transparent p-7 sm:p-9"
                >
                  <Star className="size-8 text-accent" strokeWidth={1.5} aria-hidden="true" />
                  <h2 className="title-section mt-8">
                    Fulltime
                  </h2>
                  <p className="mt-3">
                    <span className="numeral text-5xl">
                      € 55
                    </span>
                    <span className="ml-2 text-sm text-muted-2">
                      per maand
                    </span>
                  </p>
                  <p className="mt-6 font-semibold leading-relaxed">
                    Spelen tijdens doordeweekse daluren, piekuren en gedurende het weekend.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-2">
                    Voor spelers die ook op doordeweekse avonden willen kunnen padellen.
                  </p>
                </div>
              </Spotlight>
            </Reveal>
          </ul>
        </div>
      </section>
      <section className="relative scroll-mt-32 py-(--section-gap) surface-band border-y border-line">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
            <Reveal className="flex flex-col gap-3">
              <span className="eyebrow text-accent">
                Speeltijden
              </span>
              <h2 className="title-section max-w-4xl">
                Wanneer kun je{" "}
                <span className="accent-slant">
                  spelen?
                </span>
              </h2>
              <p className="mt-1 max-w-2xl text-base text-muted sm:text-lg">
                Met een Daluren-lidmaatschap speel je doordeweeks overdag en in het weekend. Met een Fulltime-lidmaatschap kun je daarnaast ook tijdens de piekuren op doordeweekse avonden reserveren.
              </p>
            </Reveal>
            <div>
              <Reveal>
                <table className="w-full border-collapse text-left">
                  <caption className="sr-only">
                    Vergelijking van de lidmaatschappen Daluren en Fulltime
                  </caption>
                  <thead>
                    <tr className="border-b border-line-strong">
                      <th scope="col" className="label-caps py-4 pr-4 text-muted-2">
                        Periode
                      </th>
                      <th scope="col" className="label-caps px-3 py-4 text-center">
                        Daluren
                      </th>
                      <th scope="col" className="label-caps px-3 py-4 text-center text-accent">
                        Fulltime
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-line last:border-0">
                      <th scope="row" className="py-4 pr-4 text-sm font-normal text-muted">
                        Ma-vr: 09:00 - 16:30
                      </th>
                      <td className="px-3 py-4 text-center">
                        <Check className="mx-auto size-4 text-accent" aria-label="Ja" />
                      </td>
                      <td className="px-3 py-4 text-center">
                        <Check className="mx-auto size-4 text-accent" aria-label="Ja" />
                      </td>
                    </tr>
                    <tr className="border-b border-line last:border-0">
                      <th scope="row" className="py-4 pr-4 text-sm font-normal text-muted">
                        Ma-do: 16:30 - 22:30
                      </th>
                      <td className="px-3 py-4 text-center">
                        <Minus className="mx-auto size-4 text-faint" aria-label="Nee" />
                      </td>
                      <td className="px-3 py-4 text-center">
                        <Check className="mx-auto size-4 text-accent" aria-label="Ja" />
                      </td>
                    </tr>
                    <tr className="border-b border-line last:border-0">
                      <th scope="row" className="py-4 pr-4 text-sm font-normal text-muted">
                        Vrijdag: 16:30 - 21:00
                      </th>
                      <td className="px-3 py-4 text-center">
                        <Minus className="mx-auto size-4 text-faint" aria-label="Nee" />
                      </td>
                      <td className="px-3 py-4 text-center">
                        <Check className="mx-auto size-4 text-accent" aria-label="Ja" />
                      </td>
                    </tr>
                    <tr className="border-b border-line last:border-0">
                      <th scope="row" className="py-4 pr-4 text-sm font-normal text-muted">
                        Za-zo: 09:00 - 19:30
                      </th>
                      <td className="px-3 py-4 text-center">
                        <Check className="mx-auto size-4 text-accent" aria-label="Ja" />
                      </td>
                      <td className="px-3 py-4 text-center">
                        <Check className="mx-auto size-4 text-accent" aria-label="Ja" />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-sm leading-relaxed text-muted-2">
                  Het eerste slot start iedere dag om 09:00. De laatste slots: maandag t/m donderdag 21:00 - 22:30, vrijdag 19:30 - 21:00 en in het weekend 18:00 - 19:30.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
      <section className="relative scroll-mt-32 py-(--section-gap)">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
          <Reveal className="flex flex-col gap-3">
            <span className="eyebrow text-accent">
              Reserveren
            </span>
            <h2 className="title-section max-w-4xl">
              Hoe werkt{" "}
              <span className="accent-slant">
                reserveren?
              </span>
            </h2>
            <p className="mt-1 max-w-2xl text-base text-muted sm:text-lg">
              Als lid van PadelXtreme speel je altijd 90 minuten per reservering. Zo heb je alle tijd voor een goede pot padel. Je kunt maximaal drie actieve reserveringen tegelijk hebben staan en tot tien dagen vooruit boeken op de vier ledenbanen.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-10 max-w-2xl leading-relaxed text-muted">
              Als je drie toekomstige reserveringen hebt staan, kun je pas een nieuwe maken zodra een van die reserveringen is gespeeld. Dan komt er automatisch weer één plek vrij.
            </p>
          </Reveal>
          <div className="mt-8">
            <ol className="grid gap-4 sm:grid-cols-3">
              <Reveal
                as="li"
                variant="tile"
                delay={0}
                className="rounded-(--radius-card) border border-line bg-surface p-5"
              >
                <span className="eyebrow text-accent">
                  01
                </span>
                <p className="subhead mt-2 text-base">
                  Drie reserveringen staan
                </p>
                <ul className="mt-5 flex flex-col gap-2">
                  <li
                    className="flex items-center gap-2.5 rounded-(--radius-input) border px-3 py-2.5 text-xs font-bold tracking-[0.08em] uppercase border-accent-line bg-accent-soft text-foreground"
                  >
                    <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
                    Gereserveerd
                  </li>
                  <li
                    className="flex items-center gap-2.5 rounded-(--radius-input) border px-3 py-2.5 text-xs font-bold tracking-[0.08em] uppercase border-accent-line bg-accent-soft text-foreground"
                  >
                    <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
                    Gereserveerd
                  </li>
                  <li
                    className="flex items-center gap-2.5 rounded-(--radius-input) border px-3 py-2.5 text-xs font-bold tracking-[0.08em] uppercase border-accent-line bg-accent-soft text-foreground"
                  >
                    <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
                    Gereserveerd
                  </li>
                </ul>
              </Reveal>
              <Reveal
                as="li"
                variant="tile"
                delay={0.08}
                className="rounded-(--radius-card) border border-line bg-surface p-5"
              >
                <span className="eyebrow text-accent">
                  02
                </span>
                <p className="subhead mt-2 text-base">
                  Je hebt er één gespeeld
                </p>
                <ul className="mt-5 flex flex-col gap-2">
                  <li
                    className="flex items-center gap-2.5 rounded-(--radius-input) border px-3 py-2.5 text-xs font-bold tracking-[0.08em] uppercase border-line text-faint line-through"
                  >
                    <Check className="size-3.5" aria-hidden="true" />
                    Gespeeld
                  </li>
                  <li
                    className="flex items-center gap-2.5 rounded-(--radius-input) border px-3 py-2.5 text-xs font-bold tracking-[0.08em] uppercase border-accent-line bg-accent-soft text-foreground"
                  >
                    <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
                    Gereserveerd
                  </li>
                  <li
                    className="flex items-center gap-2.5 rounded-(--radius-input) border px-3 py-2.5 text-xs font-bold tracking-[0.08em] uppercase border-accent-line bg-accent-soft text-foreground"
                  >
                    <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
                    Gereserveerd
                  </li>
                </ul>
              </Reveal>
              <Reveal
                as="li"
                variant="tile"
                delay={0.16}
                className="rounded-(--radius-card) border border-line bg-surface p-5"
              >
                <span className="eyebrow text-accent">
                  03
                </span>
                <p className="subhead mt-2 text-base">
                  Er is weer plek voor een nieuwe
                </p>
                <ul className="mt-5 flex flex-col gap-2">
                  <li
                    className="flex items-center gap-2.5 rounded-(--radius-input) border px-3 py-2.5 text-xs font-bold tracking-[0.08em] uppercase accent-gradient border-transparent text-on-accent"
                  >
                    <Plus className="size-3.5" aria-hidden="true" />
                    Nieuw
                  </li>
                  <li
                    className="flex items-center gap-2.5 rounded-(--radius-input) border px-3 py-2.5 text-xs font-bold tracking-[0.08em] uppercase border-accent-line bg-accent-soft text-foreground"
                  >
                    <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
                    Gereserveerd
                  </li>
                  <li
                    className="flex items-center gap-2.5 rounded-(--radius-input) border px-3 py-2.5 text-xs font-bold tracking-[0.08em] uppercase border-accent-line bg-accent-soft text-foreground"
                  >
                    <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
                    Gereserveerd
                  </li>
                </ul>
              </Reveal>
            </ol>
          </div>
          <div className="mt-12">
            <ul className="grid gap-5 sm:grid-cols-2">
              <Reveal as="li" delay={0} className="h-full">
                <Spotlight
                  className="flex h-full rounded-(--radius-card) border border-line bg-surface p-6 transition-colors duration-(--duration-base) hover:border-accent-line items-start gap-5"
                >
                  <span
                    className="flex size-12 shrink-0 items-center justify-center rounded-[var(--radius-input)] border border-accent-line bg-accent-soft text-accent "
                  >
                    <Users className="size-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="relative z-10 block">
                    <span className="subhead block text-base">
                      Samen boeken
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-muted-2">
                      Als lid reserveer je in principe samen met drie andere PadelXtreme-leden een baan. Tijdens doordeweekse piekuren boeken uitsluitend Fulltime-leden samen. Tijdens daluren en in het weekend kunnen Daluren- en Fulltime-leden samen spelen.
                    </span>
                  </span>
                </Spotlight>
              </Reveal>
              <Reveal as="li" delay={0.06} className="h-full">
                <Spotlight
                  className="flex h-full rounded-(--radius-card) border border-line bg-surface p-6 transition-colors duration-(--duration-base) hover:border-accent-line items-start gap-5"
                >
                  <span
                    className="flex size-12 shrink-0 items-center justify-center rounded-[var(--radius-input)] border border-accent-line bg-accent-soft text-accent "
                  >
                    <CalendarDays className="size-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="relative z-10 block">
                    <span className="subhead block text-base">
                      Opzeggen
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-muted-2">
                      Beide lidmaatschappen zijn maandelijks opzegbaar met een opzegtermijn van één maand. Je zit dus niet vast aan een jaarcontract.
                    </span>
                  </span>
                </Spotlight>
              </Reveal>
            </ul>
          </div>
        </div>
      </section>
      <section
        id="interesse"
        className="relative scroll-mt-32 py-(--section-gap) surface-band border-y border-line"
      >
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-narrow)">
          <Reveal className="flex flex-col gap-3 items-center text-center">
            <h2 className="title-section max-w-4xl">
              Interesse in een{" "}
              <span className="accent-slant">
                lidmaatschap?
              </span>
            </h2>
            <p className="mt-1 max-w-2xl text-base text-muted sm:text-lg mx-auto">
              De inschrijvingen voor onze lidmaatschappen openen binnenkort. Wil je weten wanneer je je kunt aanmelden? Schrijf je in voor onze nieuwsbrief en ontvang bericht zodra de inschrijvingen van start gaan.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-10 flex justify-center">
            <Link
              href="/contact?onderwerp=nieuwsbrief"
              className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] font-black uppercase tracking-[0.1em] transition-[transform,translate,scale,box-shadow,background-color,border-color,color] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] active:translate-y-px disabled:pointer-events-none disabled:opacity-50 accent-gradient text-on-accent shadow-[0_0_25px_rgba(255,69,0,0.35)] hover:shadow-[0_0_35px_rgba(255,69,0,0.5)] h-14 px-8 text-sm"
            >
              Houd me op de hoogte
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: "{\"@context\":\"https://schema.org\",\"@type\":\"OfferCatalog\",\"name\":\"Lidmaatschappen PadelXtreme\",\"itemListElement\":[{\"@type\":\"Offer\",\"name\":\"Daluren\",\"description\":\"Spelen tijdens doordeweekse daluren en gedurende het weekend.\",\"url\":\"https://www.padelxtreme.nl/lidmaatschappen\",\"price\":35,\"priceCurrency\":\"EUR\",\"availability\":\"https://schema.org/InStock\",\"priceSpecification\":{\"@type\":\"UnitPriceSpecification\",\"price\":35,\"priceCurrency\":\"EUR\",\"billingIncrement\":1,\"unitCode\":\"MON\"}},{\"@type\":\"Offer\",\"name\":\"Fulltime\",\"description\":\"Spelen tijdens doordeweekse daluren, piekuren en gedurende het weekend.\",\"url\":\"https://www.padelxtreme.nl/lidmaatschappen\",\"price\":55,\"priceCurrency\":\"EUR\",\"availability\":\"https://schema.org/InStock\",\"priceSpecification\":{\"@type\":\"UnitPriceSpecification\",\"price\":55,\"priceCurrency\":\"EUR\",\"billingIncrement\":1,\"unitCode\":\"MON\"}}]}"
        }}
      />
    </>
  );
}
