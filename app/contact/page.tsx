import Link from "next/link";
import { ArrowRight, Briefcase, Calendar, ChevronRight, Clock, GraduationCap, Mail, MapPin, Phone } from "lucide-react";
import { Reveal, Spotlight } from "@/components/motion";
import { ContactForm } from "@/components/contact-form";
import { Accordion } from "@/components/accordion";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Bezoek PadelXtreme aan de Van Veenweg 100 in Heerhugowaard, bel 06 39738369 of stuur een bericht. Plus antwoord op de meestgestelde vragen over spelen, lid worden en lessen.",
};

export default function ContactPage() {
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
                Contact
              </span>
            </li>
          </ol>
        </nav>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://www.padelxtreme.nl\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Contact\",\"item\":\"https://www.padelxtreme.nl/contact\"}]}"
        }}
      />
      <section className="pt-6 pb-2">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
          <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
            <Reveal className="flex flex-col gap-4">
              <span className="eyebrow text-accent">
                Contact
              </span>
              <h1 className="title-page">
                {"Locatie &"}{" "}
                <span className="accent-slant">
                  support.
                </span>
              </h1>
              <p className="max-w-2xl text-base text-muted sm:text-lg">
                Heb je een vraag, idee of voorstel? Bel ons even of stuur een bericht.
              </p>
            </Reveal>
            <Reveal variant="right" delay={0.12}>
              <dl
                className="divide-y divide-line rounded-(--radius-card) border border-line bg-surface px-6"
              >
                <div className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="text-sm text-muted-2">
                    Adres
                  </dt>
                  <dd className="text-right font-bold">
                    Van Veenweg 100
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="text-sm text-muted-2">
                    Telefoon
                  </dt>
                  <dd className="text-right font-bold">
                    06 39738369
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="text-sm text-muted-2">
                    Ma t/m do
                  </dt>
                  <dd className="text-right font-bold">
                    09:00 - 22:30
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="text-sm text-muted-2">
                    Vrijdag
                  </dt>
                  <dd className="text-right font-bold">
                    09:00 - 21:00
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="text-sm text-muted-2">
                    Za en zo
                  </dt>
                  <dd className="text-right font-bold">
                    09:00 - 19:30
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="relative scroll-mt-32 py-(--section-gap-sm)">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
          <ul className="grid gap-5 lg:grid-cols-3">
            <Reveal as="li" delay={0} className="h-full">
              <Spotlight
                className="flex h-full flex-col rounded-(--radius-card) border border-line bg-surface p-7 transition-colors duration-(--duration-base) hover:border-accent-line"
              >
                <span className="relative z-10 flex h-full flex-col">
                  <span
                    className="flex size-12 shrink-0 items-center justify-center rounded-[var(--radius-input)] border border-accent-line bg-accent-soft text-accent "
                  >
                    <Calendar className="size-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="title-card mt-6 block">
                    Een baan huren
                  </span>
                  <span className="mt-2 block flex-grow text-sm text-muted-2">
                    {"Je reserveert eenvoudig een baan via Meet & Play."}
                  </span>
                  <Link
                    href="/baan-huren"
                    className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] font-black uppercase tracking-[0.1em] transition-[transform,translate,scale,box-shadow,background-color,border-color,color] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] active:translate-y-px disabled:pointer-events-none disabled:opacity-50 border border-line-strong bg-white/5 text-foreground backdrop-blur-sm hover:border-accent hover:text-accent h-10 px-5 text-[11px] mt-6 w-fit"
                  >
                    Huur een baan
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </span>
              </Spotlight>
            </Reveal>
            <Reveal as="li" delay={0.07} className="h-full">
              <Spotlight
                className="flex h-full flex-col rounded-(--radius-card) border border-line bg-surface p-7 transition-colors duration-(--duration-base) hover:border-accent-line"
              >
                <span className="relative z-10 flex h-full flex-col">
                  <span
                    className="flex size-12 shrink-0 items-center justify-center rounded-[var(--radius-input)] border border-accent-line bg-accent-soft text-accent "
                  >
                    <GraduationCap className="size-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="title-card mt-6 block">
                    Padellessen
                  </span>
                  <span className="mt-2 block flex-grow text-sm text-muted-2">
                    Lessen voor jeugd, beginners en gevorderden.
                  </span>
                  <Link
                    href="/lessen"
                    className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] font-black uppercase tracking-[0.1em] transition-[transform,translate,scale,box-shadow,background-color,border-color,color] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] active:translate-y-px disabled:pointer-events-none disabled:opacity-50 border border-line-strong bg-white/5 text-foreground backdrop-blur-sm hover:border-accent hover:text-accent h-10 px-5 text-[11px] mt-6 w-fit"
                  >
                    Naar lessen
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </span>
              </Spotlight>
            </Reveal>
            <Reveal as="li" delay={0.14} className="h-full">
              <Spotlight
                className="flex h-full flex-col rounded-(--radius-card) border border-line bg-surface p-7 transition-colors duration-(--duration-base) hover:border-accent-line"
              >
                <span className="relative z-10 flex h-full flex-col">
                  <span
                    className="flex size-12 shrink-0 items-center justify-center rounded-[var(--radius-input)] border border-accent-line bg-accent-soft text-accent "
                  >
                    <Briefcase className="size-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="title-card mt-6 block">
                    Zakelijk
                  </span>
                  <span className="mt-2 block flex-grow text-sm text-muted-2">
                    Bedrijfsuitjes, clinics en partnerships.
                  </span>
                  <Link
                    href="/partners"
                    className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] font-black uppercase tracking-[0.1em] transition-[transform,translate,scale,box-shadow,background-color,border-color,color] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] active:translate-y-px disabled:pointer-events-none disabled:opacity-50 border border-line-strong bg-white/5 text-foreground backdrop-blur-sm hover:border-accent hover:text-accent h-10 px-5 text-[11px] mt-6 w-fit"
                  >
                    Naar zakelijk
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </span>
              </Spotlight>
            </Reveal>
          </ul>
        </div>
      </section>
      <section className="relative scroll-mt-32 py-(--section-gap) surface-band border-y border-line">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal variant="left">
              <ContactForm title="Stuur een bericht" />
            </Reveal>
            <Reveal variant="right" delay={0.08} className="flex flex-col gap-6">
              <div className="rounded-(--radius-card) border border-line bg-surface p-7 sm:p-10">
                <h2 className="title-section">
                  Gegevens
                </h2>
                <dl className="mt-8 flex flex-col gap-7">
                  <div className="flex items-start gap-5">
                    <span
                      className="flex size-12 shrink-0 items-center justify-center rounded-[var(--radius-input)] border border-accent-line bg-accent-soft text-accent "
                    >
                      <MapPin className="size-5" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="label-caps">
                        Bezoekadres
                      </dt>
                      <dd className="mt-1 text-sm text-muted-2">
                        <a
                          href="https://www.google.com/maps/search/?api=1&query=Van+Veenweg+100+1701HH+Heerhugowaard"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition-colors hover:text-accent"
                        >
                          Van Veenweg 100
                          <br />
                          1701 HH, Heerhugowaard
                        </a>
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-5">
                    <span
                      className="flex size-12 shrink-0 items-center justify-center rounded-[var(--radius-input)] border border-accent-line bg-accent-soft text-accent "
                    >
                      <Phone className="size-5" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="label-caps">
                        Directe lijn
                      </dt>
                      <dd className="mt-1 text-sm text-muted-2">
                        <a href="tel:+31639738369" className="transition-colors hover:text-accent">
                          06 39738369
                        </a>
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-5">
                    <span
                      className="flex size-12 shrink-0 items-center justify-center rounded-[var(--radius-input)] border border-accent-line bg-accent-soft text-accent "
                    >
                      <Mail className="size-5" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="label-caps">
                        E-mail
                      </dt>
                      <dd className="mt-1 text-sm text-muted-2">
                        <a
                          href="mailto:info@padelxtreme.nl"
                          className="transition-colors hover:text-accent"
                        >
                          info@padelxtreme.nl
                        </a>
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-5">
                    <span
                      className="flex size-12 shrink-0 items-center justify-center rounded-[var(--radius-input)] border border-accent-line bg-accent-soft text-accent "
                    >
                      <Clock className="size-5" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <div className="flex-grow">
                      <dt className="label-caps">
                        Openingstijden
                      </dt>
                      <dd className="mt-2.5 flex flex-col gap-1.5 text-sm text-muted-2">
                        <span
                          className="flex max-w-56 justify-between gap-4 border-b border-line pb-1.5 last:border-0"
                        >
                          <span>
                            Maandag
                          </span>
                          <span>
                            09:00 - 22:30
                          </span>
                        </span>
                        <span
                          className="flex max-w-56 justify-between gap-4 border-b border-line pb-1.5 last:border-0"
                        >
                          <span>
                            Dinsdag
                          </span>
                          <span>
                            09:00 - 22:30
                          </span>
                        </span>
                        <span
                          className="flex max-w-56 justify-between gap-4 border-b border-line pb-1.5 last:border-0"
                        >
                          <span>
                            Woensdag
                          </span>
                          <span>
                            09:00 - 22:30
                          </span>
                        </span>
                        <span
                          className="flex max-w-56 justify-between gap-4 border-b border-line pb-1.5 last:border-0"
                        >
                          <span>
                            Donderdag
                          </span>
                          <span>
                            09:00 - 22:30
                          </span>
                        </span>
                        <span
                          className="flex max-w-56 justify-between gap-4 border-b border-line pb-1.5 last:border-0"
                        >
                          <span>
                            Vrijdag
                          </span>
                          <span>
                            09:00 - 21:00
                          </span>
                        </span>
                        <span
                          className="flex max-w-56 justify-between gap-4 border-b border-line pb-1.5 last:border-0"
                        >
                          <span>
                            Zaterdag
                          </span>
                          <span>
                            09:00 - 19:30
                          </span>
                        </span>
                        <span
                          className="flex max-w-56 justify-between gap-4 border-b border-line pb-1.5 last:border-0"
                        >
                          <span>
                            Zondag
                          </span>
                          <span className="font-bold text-accent">
                            09:00 - 19:30
                          </span>
                        </span>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Van+Veenweg+100+1701HH+Heerhugowaard"
                target="_blank"
                rel="noopener noreferrer"
                className="accent-gradient group flex h-52 flex-col items-center justify-center rounded-(--radius-card) p-6 text-center text-on-accent shadow-[0_0_50px_rgba(255,107,0,0.18)] transition-transform duration-(--duration-base) hover:scale-[1.01]"
              >
                <MapPin className="size-10 transition-transform duration-(--duration-base) ease-(--ease-spring) group-hover:-translate-y-1" aria-hidden="true" />
                <span className="title-card mt-4">
                  Vind ons in Heerhugowaard
                </span>
                <span className="mt-1 text-sm font-bold opacity-80">
                  Van Veenweg 100, 1701 HH Heerhugowaard
                </span>
                <span className="mt-3 text-[11px] font-black tracking-[0.16em] uppercase opacity-70">
                  Open in Google Maps →
                </span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>
      <section id="faq" className="relative scroll-mt-32 py-(--section-gap)">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-narrow)">
          <Reveal className="flex flex-col gap-3 items-center text-center">
            <span className="eyebrow text-accent">
              FAQ
            </span>
            <h2 className="title-section max-w-4xl">
              Veelgestelde{" "}
              <span className="accent-slant">
                vragen.
              </span>
            </h2>
            <p className="mt-1 max-w-2xl text-base text-muted sm:text-lg mx-auto">
              Staat je vraag er niet bij? Stuur ons gerust een bericht.
            </p>
          </Reveal>
          <div className="mt-14 flex flex-col gap-12">
            <div>
              <h3 className="eyebrow mb-4 text-accent">
                Reserveren
              </h3>
              <Accordion
                items={[{
                  category: "Reserveren",
                  question: "Kan ik een baan huren zonder lidmaatschap?",
                  answer: "Ja, iedereen kan een baan huren. Je reserveert eenvoudig via Meet & Play. In je boekingsbevestiging vind je het baannummer; dat nummer staat ook bij de banen in onze hal."
                }, {
                  category: "Reserveren",
                  question: "Hoe lang speel je per reservering?",
                  answer: "Je speelt 90 minuten per reservering. Ruim de tijd voor een volledige wedstrijd."
                }]}
              />
            </div>
            <div>
              <h3 className="eyebrow mb-4 text-accent">
                Lidmaatschap
              </h3>
              <Accordion
                items={[{
                  category: "Lidmaatschap",
                  question: "Wat is het verschil tussen Daluren en Fulltime?",
                  answer: "Met Daluren (€ 35 per maand) speel je doordeweeks overdag en in het weekend. Met Fulltime (€ 55 per maand) kun je daarnaast ook tijdens de piekuren op doordeweekse avonden reserveren."
                }, {
                  category: "Lidmaatschap",
                  question: "Hoeveel reserveringen kan ik als lid hebben?",
                  answer: "Maximaal drie actieve reserveringen tegelijk, tot tien dagen vooruit op de vier ledenbanen. Zodra je er een hebt gespeeld, komt er weer een plek vrij."
                }, {
                  category: "Lidmaatschap",
                  question: "Kan ik mijn lidmaatschap opzeggen?",
                  answer: "Ja. Beide lidmaatschappen zijn maandelijks opzegbaar met een opzegtermijn van één maand. Je zit dus niet vast aan een jaarcontract."
                }, {
                  category: "Lidmaatschap",
                  question: "Hoe meld ik me aan?",
                  answer: "De inschrijvingen voor onze lidmaatschappen openen binnenkort. Via de pagina Lidmaatschappen kun je je inschrijven voor de nieuwsbrief; je krijgt dan bericht zodra je je kunt aanmelden."
                }]}
              />
            </div>
            <div>
              <h3 className="eyebrow mb-4 text-accent">
                Lessen
              </h3>
              <Accordion
                items={[{
                  category: "Lessen",
                  question: "Kan ik ook padelles volgen?",
                  answer: "Ja. In samenwerking met de padelschool van Guido Potma zijn er lessen voor jeugd, beginners en gevorderde spelers. Meer informatie over het lesaanbod volgt binnenkort."
                }]}
              />
            </div>
            <div>
              <h3 className="eyebrow mb-4 text-accent">
                Praktisch
              </h3>
              <Accordion
                items={[{
                  category: "Praktisch",
                  question: "Heb ik een eigen racket nodig?",
                  answer: "Nee. Bij de kantine kun je een padelracket huren en ballen kopen."
                }, {
                  category: "Praktisch",
                  question: "Kan ik me omkleden en douchen?",
                  answer: "Ja, je kunt gebruikmaken van de kleedkamers en douches in het clubgebouw dat direct aan onze hal grenst."
                }]}
              />
            </div>
          </div>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"Kan ik een baan huren zonder lidmaatschap?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Ja, iedereen kan een baan huren. Je reserveert eenvoudig via Meet & Play. In je boekingsbevestiging vind je het baannummer; dat nummer staat ook bij de banen in onze hal.\"}},{\"@type\":\"Question\",\"name\":\"Hoe lang speel je per reservering?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Je speelt 90 minuten per reservering. Ruim de tijd voor een volledige wedstrijd.\"}},{\"@type\":\"Question\",\"name\":\"Wat is het verschil tussen Daluren en Fulltime?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Met Daluren (€ 35 per maand) speel je doordeweeks overdag en in het weekend. Met Fulltime (€ 55 per maand) kun je daarnaast ook tijdens de piekuren op doordeweekse avonden reserveren.\"}},{\"@type\":\"Question\",\"name\":\"Hoeveel reserveringen kan ik als lid hebben?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Maximaal drie actieve reserveringen tegelijk, tot tien dagen vooruit op de vier ledenbanen. Zodra je er een hebt gespeeld, komt er weer een plek vrij.\"}},{\"@type\":\"Question\",\"name\":\"Kan ik mijn lidmaatschap opzeggen?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Ja. Beide lidmaatschappen zijn maandelijks opzegbaar met een opzegtermijn van één maand. Je zit dus niet vast aan een jaarcontract.\"}},{\"@type\":\"Question\",\"name\":\"Hoe meld ik me aan?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"De inschrijvingen voor onze lidmaatschappen openen binnenkort. Via de pagina Lidmaatschappen kun je je inschrijven voor de nieuwsbrief; je krijgt dan bericht zodra je je kunt aanmelden.\"}},{\"@type\":\"Question\",\"name\":\"Kan ik ook padelles volgen?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Ja. In samenwerking met de padelschool van Guido Potma zijn er lessen voor jeugd, beginners en gevorderde spelers. Meer informatie over het lesaanbod volgt binnenkort.\"}},{\"@type\":\"Question\",\"name\":\"Heb ik een eigen racket nodig?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Nee. Bij de kantine kun je een padelracket huren en ballen kopen.\"}},{\"@type\":\"Question\",\"name\":\"Kan ik me omkleden en douchen?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Ja, je kunt gebruikmaken van de kleedkamers en douches in het clubgebouw dat direct aan onze hal grenst.\"}}]}"
        }}
      />
    </>
  );
}
