import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpToLine, AudioLines, ChevronRight, Lightbulb, PanelsTopLeft, Ruler } from "lucide-react";
import { Parallax, Reveal, Spotlight } from "@/components/motion";
import { CourtMap } from "@/components/court-map";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Onze hal",
  description: "De hal van PadelXtreme in Heerhugowaard: acht indoor dubbelbanen, tot wel 10 meter lobhoogte, een kijkplein, LED-scherm en vergaderruimte. Bekijk de indeling.",
};

export default function OnzeHalPage() {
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
                Onze hal
              </span>
            </li>
          </ol>
        </nav>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://www.padelxtreme.nl\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Onze hal\",\"item\":\"https://www.padelxtreme.nl/onze-hal\"}]}"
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
                src="/images/court-detail.jpg"
                alt="De banen in de hal van PadelXtreme"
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
                Ontdek onze hal
              </span>
              <h1 className="title-page">
                Waar alles draait{" "}
                <span className="accent-slant">
                  om padel.
                </span>
              </h1>
              <p className="text-sm leading-relaxed text-soft sm:text-base">
                Bij het ontwerpen van onze hal hebben we één ding vooropgesteld: zo goed mogelijk kunnen padellen. Daarom hebben we bij iedere keuze gekeken hoe we de speelomstandigheden kunnen verbeteren. Van de ruimte rondom de banen tot de hoogte van de hal, de verlichting en de akoestiek.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
      <section id="indeling" className="relative scroll-mt-32 py-(--section-gap)">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
          <Reveal className="flex flex-col gap-3">
            <span className="eyebrow text-accent">
              Indeling
            </span>
            <h2 className="title-section max-w-4xl">
              Zo is onze hal{" "}
              <span className="accent-slant">
                ingedeeld.
              </span>
            </h2>
            <p className="mt-1 max-w-2xl text-base text-muted sm:text-lg">
              PadelXtreme beschikt over acht indoor dubbelbanen. Daarvan zijn vier banen bestemd voor leden, drie banen voor vrije verhuur en één baan gereserveerd als lesbaan. Daarnaast vind je in de hal een kijkplein van circa 100 m² op 3 meter hoogte, een groot LED-scherm aan de kopgevel en een vergaderruimte voor acht personen.
            </p>
          </Reveal>
          <div className="mt-14">
            <CourtMap />
          </div>
        </div>
      </section>
      <section
        id="details"
        className="relative scroll-mt-32 py-(--section-gap) surface-band border-y border-line"
      >
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
          <Reveal className="flex flex-col gap-3">
            <h2 className="title-section max-w-4xl">
              Aandacht voor{" "}
              <span className="accent-slant">
                ieder detail.
              </span>
            </h2>
          </Reveal>
          <div className="mt-12">
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              <Reveal as="li" delay={0} className="h-full">
                <Spotlight
                  className="flex h-full rounded-(--radius-card) border border-line bg-surface p-6 transition-colors duration-(--duration-base) hover:border-accent-line flex-col"
                >
                  <span
                    className="flex size-12 shrink-0 items-center justify-center rounded-[var(--radius-input)] border border-accent-line bg-accent-soft text-accent mb-6"
                  >
                    <Ruler className="size-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="relative z-10 block">
                    <span className="subhead block text-base">
                      Ruimte rondom de banen
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-muted-2">
                      Rondom alle banen is volop ruimte, zodat je ook buiten de kooi voldoende bewegingsvrijheid hebt en comfortabel kunt blijven spelen.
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
                    <ArrowUpToLine className="size-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="relative z-10 block">
                    <span className="subhead block text-base">
                      Tot wel 10 meter lobhoogte
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-muted-2">
                      Dankzij de hoge dakconstructie heb je op het hoogste punt tot wel 10 meter lobhoogte, met alle ruimte om je spel te spelen.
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
                    <Lightbulb className="size-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="relative z-10 block">
                    <span className="subhead block text-base">
                      Goede verlichting
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-muted-2">
                      De verlichting is afgestemd op de banen, zodat je goed zicht hebt tijdens het spelen.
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
                    <AudioLines className="size-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="relative z-10 block">
                    <span className="subhead block text-base">
                      Aandacht voor akoestiek
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-muted-2">
                      Met akoestische gordijnen beperken we de galm in de hal en zorgen we voor een aangenamere omgeving.
                    </span>
                  </span>
                </Spotlight>
              </Reveal>
              <Reveal as="li" delay={0.24} className="h-full">
                <Spotlight
                  className="flex h-full rounded-(--radius-card) border border-line bg-surface p-6 transition-colors duration-(--duration-base) hover:border-accent-line flex-col"
                >
                  <span
                    className="flex size-12 shrink-0 items-center justify-center rounded-[var(--radius-input)] border border-accent-line bg-accent-soft text-accent mb-6"
                  >
                    <PanelsTopLeft className="size-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="relative z-10 block">
                    <span className="subhead block text-base">
                      Panorama Pro-banen
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-muted-2">
                      Onze acht dubbelbanen hebben een panoramische glazen achterwand en glazen hoeken, waardoor je vrij zicht hebt op het spel.
                    </span>
                  </span>
                </Spotlight>
              </Reveal>
            </ul>
          </div>
        </div>
      </section>
      <section id="voorzieningen" className="relative scroll-mt-32 py-(--section-gap)">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
          <Reveal className="flex flex-col gap-3">
            <h2 className="title-section max-w-4xl">
              Meer dan alleen{" "}
              <span className="accent-slant">
                padelbanen.
              </span>
            </h2>
          </Reveal>
          <div className="mt-16">
            <div className="flex flex-col gap-16 sm:gap-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <Reveal variant="left" className="order-2 lg:order-1">
                  <span className="eyebrow text-accent">
                    01
                  </span>
                  <h3 className="title-section mt-3">
                    Het kijkplein
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                    Op 3 meter hoogte vind je ons kijkplein van circa 100 m², met zitplekken en uitzicht over de banen. Ook onder het kijkplein zijn loungeplekken ingericht waar je kunt zitten, wedstrijden kunt volgen of gezellig kunt napraten.
                  </p>
                </Reveal>
                <Reveal variant="scale" className="order-1 lg:order-2">
                  <div
                    className="relative aspect-[4/3] overflow-hidden rounded-(--radius-lg) border border-line"
                  >
                    <Parallax speed={0.08} className="absolute inset-0 scale-110">
                      <Image
                        src="/images/impressie-padelxtreme.jpg"
                        alt=""
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </Parallax>
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-linear-to-t from-ink/60 to-transparent"
                    />
                  </div>
                </Reveal>
              </div>
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <Reveal variant="right" className="order-2 lg:order-2">
                  <span className="eyebrow text-accent">
                    02
                  </span>
                  <h3 className="title-section mt-3">
                    LED-scherm
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                    Aan de kopgevel hangt een groot LED-scherm waarop je onder andere de tijd en uitingen van onze partners ziet. Het scherm wordt daarnaast ingezet bij evenementen en biedt bedrijven de mogelijkheid om te adverteren.
                  </p>
                  <Link
                    href="/partners"
                    className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] font-black uppercase tracking-[0.1em] transition-[transform,translate,scale,box-shadow,background-color,border-color,color] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] active:translate-y-px disabled:pointer-events-none disabled:opacity-50 border border-line-strong bg-white/5 text-foreground backdrop-blur-sm hover:border-accent hover:text-accent h-12 px-6 text-xs mt-7"
                  >
                    Adverteren bij PadelXtreme
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Reveal>
                <Reveal variant="scale" className="order-1 lg:order-1">
                  <div
                    className="relative aspect-[4/3] overflow-hidden rounded-(--radius-lg) border border-line"
                  >
                    <Parallax speed={0.08} className="absolute inset-0 scale-110">
                      <Image
                        src="/images/akoesticlight.jpg"
                        alt=""
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </Parallax>
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-linear-to-t from-ink/60 to-transparent"
                    />
                  </div>
                </Reveal>
              </div>
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <Reveal variant="left" className="order-2 lg:order-1">
                  <span className="eyebrow text-accent">
                    03
                  </span>
                  <h3 className="title-section mt-3">
                    Vergaderruimte
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                    Onze vergaderruimte biedt plaats aan acht personen en is op aanvraag te reserveren, eventueel gecombineerd met padel en catering.
                  </p>
                  <Link
                    href="/partners"
                    className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] font-black uppercase tracking-[0.1em] transition-[transform,translate,scale,box-shadow,background-color,border-color,color] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] active:translate-y-px disabled:pointer-events-none disabled:opacity-50 border border-line-strong bg-white/5 text-foreground backdrop-blur-sm hover:border-accent hover:text-accent h-12 px-6 text-xs mt-7"
                  >
                    Bekijk de mogelijkheden
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Reveal>
                <Reveal variant="scale" className="order-1 lg:order-2">
                  <div
                    className="relative aspect-[4/3] overflow-hidden rounded-(--radius-lg) border border-line"
                  >
                    <Parallax speed={0.08} className="absolute inset-0 scale-110">
                      <Image
                        src="/images/boardroom.jpg"
                        alt=""
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </Parallax>
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-linear-to-t from-ink/60 to-transparent"
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="model-3d" className="relative scroll-mt-32 py-(--section-gap-sm)">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-wide)">
          <Reveal
            className="relative flex min-h-[320px] items-center overflow-hidden rounded-[var(--radius-xl)] border border-line"
          >
            <Image
              src="/images/render-overview-parknight.jpg"
              alt="Overzicht van de hal van PadelXtreme"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
            />
            <div aria-hidden="true" className="image-scrim absolute inset-0" />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-r from-black/75 via-black/20 to-transparent"
            />
            <div className="relative z-10 max-w-lg p-6 sm:p-12">
              <h2 className="title-section mt-3">
                Bekijk onze hal{" "}
                <span className="accent-slant">
                  in 3D
                </span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-soft">
                Benieuwd hoe onze hal er van binnen uitziet? Bekijk het interactieve 3D-model en ontdek zelf de indeling, de banen, het kijkplein en de andere voorzieningen. Het 3D-model is binnenkort hier te bekijken.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
