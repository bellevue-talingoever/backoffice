import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { Parallax, Reveal } from "@/components/motion";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Padellessen",
  description: "Padellessen bij PadelXtreme in Heerhugowaard, in samenwerking met de padelschool van Guido Potma. Voor beginners, gevorderden en jeugd.",
};

export default function LessenPage() {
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
                Lessen
              </span>
            </li>
          </ol>
        </nav>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://www.padelxtreme.nl\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Lessen\",\"item\":\"https://www.padelxtreme.nl/lessen\"}]}"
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
                src="/images/render-inside-view-pxt.jpg"
                alt="Een padelbaan in de hal van PadelXtreme"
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
                Lessen
              </span>
              <h1 className="title-page">
                Padellessen bij{" "}
                <span className="accent-slant">
                  PadelXtreme
                </span>
              </h1>
              <p className="text-sm leading-relaxed text-soft sm:text-base">
                Of je nu voor het eerst op de padelbaan staat of je spel verder wilt verbeteren: bij PadelXtreme kun je terecht voor padellessen op verschillende niveaus.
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
                In samenwerking met de padelschool van Guido Potma bieden we trainingen aan op een speciaal gereserveerde lesbaan. Van jeugdtrainingen tot lessen voor beginners en gevorderde spelers, individueel of in groepsverband.
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                We werken hard aan een gevarieerd lesaanbod, waarbij je ook de mogelijkheid krijgt om je bij een lesgroep aan te sluiten.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                Binnenkort volgt meer informatie over het lesaanbod en de inschrijfmogelijkheden.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
