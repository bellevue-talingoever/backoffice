import { Reveal } from "@/components/motion";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacybeleid",
  description: "Hoe PadelXtreme omgaat met je persoonsgegevens.",
};

export default function PrivacyPage() {
  return (
    <>
      <section className="pt-6 pb-2">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-content)">
          <div className="grid gap-10">
            <Reveal className="flex flex-col gap-4">
              <span className="eyebrow text-accent">
                Privacy
              </span>
              <h1 className="title-page">
                Privacy
                <span className="accent-slant">
                  beleid.
                </span>
              </h1>
              <p className="max-w-2xl text-base text-muted sm:text-lg">
                Wij verwerken zo min mogelijk gegevens, en alleen wat nodig is om je te helpen.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="relative scroll-mt-32 py-(--section-gap-sm)">
        <div className="mx-auto w-full px-(--gutter) max-w-(--width-narrow)">
          <div className="flex flex-col gap-8 text-muted">
            <p className="rounded-[var(--radius-card)] border border-line bg-surface p-5 text-sm">
              Deze tekst is een concept en wordt vóór livegang definitief gemaakt.
            </p>
            <section className="flex flex-col gap-3">
              <h2 className="title-card text-foreground">
                Welke gegevens we verwerken
              </h2>
              <p className="text-sm leading-relaxed">
                Vul je een formulier in op deze site, dan verwerken we je naam, e-mailadres, eventueel je telefoonnummer en de inhoud van je bericht of lesaanvraag. Meer vragen we niet.
              </p>
            </section>
            <section className="flex flex-col gap-3">
              <h2 className="title-card text-foreground">
                Waarvoor we ze gebruiken
              </h2>
              <p className="text-sm leading-relaxed">
                Uitsluitend om te reageren op je vraag, je lesaanvraag te beoordelen of je aanvraag voor een bedrijfsclinic te behandelen. We verkopen je gegevens niet en gebruiken ze niet voor ongevraagde reclame.
              </p>
            </section>
            <section className="flex flex-col gap-3">
              <h2 className="title-card text-foreground">
                Reserveren en lidmaatschap
              </h2>
              <p className="text-sm leading-relaxed">
                Reserveringen en lidmaatschappen lopen via externe platformen. Zodra je daarheen gaat, gelden de privacyvoorwaarden van dat platform naast die van ons.
              </p>
            </section>
            <section className="flex flex-col gap-3">
              <h2 className="title-card text-foreground">
                Hoe lang we ze bewaren
              </h2>
              <p className="text-sm leading-relaxed">
                Niet langer dan nodig. Vragen via het contactformulier bewaren we maximaal twee jaar.
              </p>
            </section>
            <section className="flex flex-col gap-3">
              <h2 className="title-card text-foreground">
                Cookies
              </h2>
              <p className="text-sm leading-relaxed">
                Deze website plaatst geen tracking-cookies. Gebruiken we statistieken, dan doen we dat met een cookievrije, privacyvriendelijke oplossing.
              </p>
            </section>
            <section className="flex flex-col gap-3">
              <h2 className="title-card text-foreground">
                Je rechten
              </h2>
              <p className="text-sm leading-relaxed">
                Je mag altijd opvragen welke gegevens we van je hebben, ze laten corrigeren of laten verwijderen. Stuur een bericht naar info@padelxtreme.nl en we regelen het.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
