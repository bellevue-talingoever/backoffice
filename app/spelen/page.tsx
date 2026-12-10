import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ChevronRight, GraduationCap, LifeBuoy, ShoppingBag, ShowerHead, Ticket } from "lucide-react";
import { Reveal, Spotlight } from "@/components/motion";
import type { Metadata } from "next";
import { withBase } from "@/lib/base-path";

export const metadata: Metadata = {
  title: "Spelen",
  description: "Padellen bij PadelXtreme in Heerhugowaard: huur een baan via Meet & Play, ook zonder lidmaatschap, of speel regelmatig met een van onze lidmaatschappen.",
};

export default function SpelenPage() {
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
                Spelen
              </span>
            </li>
          </ol>
        </nav>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://www.padelxtreme.nl\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Spelen\",\"item\":\"https://www.padelxtreme.nl/spelen\"}]}"
        }}
      />
      <section className="pt-6 pb-2">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
          <div className="grid gap-10">
            <Reveal className="flex flex-col gap-4">
              <span className="eyebrow text-accent">
                Spelen
              </span>
              <h1 className="title-page">
                Zo speel je bij{" "}
                <span className="accent-slant">
                  PadelXtreme.
                </span>
              </h1>
              <p className="max-w-2xl text-base text-muted sm:text-lg">
                Bij PadelXtreme kan iedereen een baan huren, ook zonder lidmaatschap. Wil je vaker komen padellen? Dan is een van onze lidmaatschappen misschien iets voor jou.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="relative scroll-mt-32 py-(--section-gap-sm)">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
          <ul className="grid gap-5 md:grid-cols-2">
            <Reveal as="li" variant="tile" delay={0}>
              <Spotlight
                className="group relative block overflow-hidden rounded-(--radius-lg) border transition-[border-color,transform,translate,scale] duration-(--duration-base) ease-(--ease-out-soft) border-line bg-surface hover:-translate-y-1 hover:border-accent-line h-[360px] sm:h-[440px]"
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
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority={false}
                  className="object-cover opacity-55 transition-[transform,translate,scale,opacity] duration-[900ms] ease-(--ease-out-expo) group-hover:scale-[1.06] group-hover:opacity-70"
                />
                <span aria-hidden="true" className="image-scrim absolute inset-0" />
                <span className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8">
                  <span className="block title-page">
                    Baan huren
                  </span>
                  <span className="mt-2.5 block text-sm leading-relaxed text-muted">
                    Reserveer een baan wanneer het jou uitkomt, zonder lidmaatschap.
                  </span>
                  <span
                    className="mt-5 inline-flex items-center gap-1.5 text-[10px] font-black tracking-[0.16em] uppercase text-accent"
                  >
                    Huur een baan
                    <ArrowUpRight className="size-3.5 transition-transform duration-(--duration-base) ease-(--ease-spring) group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </span>
              </Spotlight>
            </Reveal>
            <Reveal as="li" variant="tile" delay={0.08}>
              <Spotlight
                className="group relative block overflow-hidden rounded-(--radius-lg) border transition-[border-color,transform,translate,scale] duration-(--duration-base) ease-(--ease-out-soft) border-line bg-surface hover:-translate-y-1 hover:border-accent-line h-[360px] sm:h-[440px]"
                as="div"
              >
                <Link
                  href="/lidmaatschappen"
                  className="absolute inset-0 z-20"
                  aria-label="Lidmaatschappen"
                />
                <Image
                  src="/images/impressie-padelxtreme.jpg"
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority={false}
                  className="object-cover opacity-55 transition-[transform,translate,scale,opacity] duration-[900ms] ease-(--ease-out-expo) group-hover:scale-[1.06] group-hover:opacity-70"
                />
                <span aria-hidden="true" className="image-scrim absolute inset-0" />
                <span className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8">
                  <span className="block title-page">
                    Lidmaatschappen
                  </span>
                  <span className="mt-2.5 block text-sm leading-relaxed text-muted">
                    Speel regelmatig padel met een lidmaatschap dat bij je past.
                  </span>
                  <span
                    className="mt-5 inline-flex items-center gap-1.5 text-[10px] font-black tracking-[0.16em] uppercase text-accent"
                  >
                    Bekijk lidmaatschappen
                    <ArrowUpRight className="size-3.5 transition-transform duration-(--duration-base) ease-(--ease-spring) group-hover:translate-x-1 group-hover:-translate-y-1" />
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
            <h2 className="title-section max-w-4xl">
              Voor het eerst bij{" "}
              <span className="accent-slant">
                PadelXtreme?
              </span>
            </h2>
            <p className="mt-1 max-w-2xl text-base text-muted sm:text-lg">
              Kom je voor het eerst bij ons padellen? Dan is het handig om alvast een paar dingen te weten. Zo weet je waar je aan toe bent en kun je direct de baan op.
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
                    <Ticket className="size-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="relative z-10 block">
                    <span className="subhead block text-base">
                      Boeken en spelen
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-muted-2">
                      {"Je reserveert eenvoudig een baan via Meet & Play. In je boekingsbevestiging vind je het baannummer. Dit nummer staat ook bij de banen in onze hal, zodat je direct weet waar je moet zijn."}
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
                    <ShoppingBag className="size-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="relative z-10 block">
                    <span className="subhead block text-base">
                      Rackets en ballen
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-muted-2">
                      Geen eigen racket? Geen probleem! Bij de kantine kun je een padelracket huren en ballen kopen. De kantine is bemand tijdens de openingstijden.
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
                    <ShowerHead className="size-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="relative z-10 block">
                    <span className="subhead block text-base">
                      Kleedkamers en douches
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-muted-2">
                      Wil je je omkleden of na het spelen douchen? Je kunt gebruikmaken van de kleedkamers en douches in het clubgebouw dat direct aan onze hal grenst.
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
                    <LifeBuoy className="size-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="relative z-10 block">
                    <span className="subhead block text-base">
                      Hulp nodig?
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-muted-2">
                      Heb je vragen of kun je iets niet vinden? Spreek gerust iemand van PadelXtreme aan. We helpen je graag verder.
                    </span>
                  </span>
                </Spotlight>
              </Reveal>
            </ul>
          </div>
        </div>
      </section>
      <section className="relative scroll-mt-32 py-(--section-gap-sm)">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-narrow)">
          <Reveal>
            <div
              className="rounded-[var(--radius-card)] border border-line bg-surface flex flex-col gap-6 p-7 sm:flex-row sm:items-start sm:p-10"
            >
              <span
                className="flex size-16 shrink-0 items-center justify-center rounded-[var(--radius-input)] border border-accent-line bg-accent-soft text-accent "
              >
                <GraduationCap className="size-8" strokeWidth={2} aria-hidden="true" />
              </span>
              <div>
                <h2 className="title-section">
                  Nog niet bekend met padel?
                </h2>
                <p className="mt-4 leading-relaxed text-muted">
                  Wil je eerst weten hoe padel werkt? Bekijk de spelregels en ontdek hoe het spel gespeeld wordt. En wil je zelf aan de slag of je techniek verbeteren? Dan kun je bij ons ook padellessen volgen.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/lessen"
                    className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] font-black uppercase tracking-[0.1em] transition-[transform,translate,scale,box-shadow,background-color,border-color,color] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] active:translate-y-px disabled:pointer-events-none disabled:opacity-50 accent-gradient text-on-accent shadow-[0_0_25px_rgba(255,69,0,0.35)] hover:shadow-[0_0_35px_rgba(255,69,0,0.5)] h-12 px-6 text-xs"
                  >
                    Neem een les
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
