import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { Parallax, Reveal } from "@/components/motion";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agenda & evenementen",
  description: "Toernooien, toss-ochtenden, demo’s en clinics bij PadelXtreme in Heerhugowaard. Binnenkort ook alles over de openingsdag en het openingsfeest.",
};

export default function AgendaPage() {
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
                {"Agenda & evenementen"}
              </span>
            </li>
          </ol>
        </nav>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://www.padelxtreme.nl\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Agenda & evenementen\",\"item\":\"https://www.padelxtreme.nl/agenda\"}]}"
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
                src="/images/impressie-padelxtreme.jpg"
                alt="Padellen bij PadelXtreme"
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
                {"Agenda & evenementen"}
              </span>
              <h1 className="title-page">
                Wat staat er{" "}
                <span className="accent-slant">
                  op de planning?
                </span>
              </h1>
              <p className="text-sm leading-relaxed text-soft sm:text-base">
                Bij PadelXtreme organiseren we verschillende activiteiten voor spelers van ieder niveau. Van toernooien en toss-ochtenden tot demo’s, clinics en andere leuke evenementen.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="relative scroll-mt-32 py-(--section-gap)">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-narrow)">
          <div className="flex flex-col gap-6">
            <Reveal delay={0}>
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                Ook vind je hier binnenkort alle informatie over onze officiële openingsdag en het openingsfeest. Een mooi moment om samen de start van PadelXtreme te vieren!
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                Op deze pagina verschijnt straks een overzicht van alle geplande activiteiten, inclusief de data en mogelijkheden om je aan te melden.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                Houd deze pagina in de gaten, binnenkort volgt meer informatie!
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
