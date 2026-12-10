import Link from "next/link";
import Image from "next/image";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { withBase } from "@/lib/base-path";

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink-deep">
      <div className="mx-auto w-full px-(--gutter) max-w-(--width-content) py-20 sm:py-24">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
          <div>
            <Link
              href="/"
              className="flex items-center gap-2.5"
              aria-label="PadelXtreme, naar de homepage"
            >
              <Image
                src="/images/logo.png"
                alt=""
                width={48}
                height={48}
                priority
                className="w-auto h-10"
              />
              <span className="wordmark text-lg">
                Padel
                <span className="text-accent">
                  Xtreme
                </span>
              </span>
            </Link>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-2">
              Een nieuwe standaard voor indoor padel in Heerhugowaard.
            </p>
          </div>
          <div>
            <h2 className="label-caps text-muted-2">
              Spelen
            </h2>
            <ul className="mt-6 flex flex-col gap-4">
              <li>
                <a
                  href={withBase("/baan-huren")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted transition-colors hover:text-accent"
                >
                  Baan huren
                </a>
              </li>
              <li>
                <Link
                  href="/lidmaatschappen"
                  className="text-sm text-muted transition-colors hover:text-accent"
                >
                  Lidmaatschappen
                </Link>
              </li>
              <li>
                <Link
                  href="/lessen"
                  className="text-sm text-muted transition-colors hover:text-accent"
                >
                  Padellessen
                </Link>
              </li>
              <li>
                <Link
                  href="/agenda"
                  className="text-sm text-muted transition-colors hover:text-accent"
                >
                  {"Agenda & evenementen"}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="label-caps text-muted-2">
              PadelXtreme
            </h2>
            <ul className="mt-6 flex flex-col gap-4">
              <li>
                <Link
                  href="/onze-hal"
                  className="text-sm text-muted transition-colors hover:text-accent"
                >
                  Onze hal
                </Link>
              </li>
              <li>
                <Link
                  href="/partners"
                  className="text-sm text-muted transition-colors hover:text-accent"
                >
                  Zakelijk
                </Link>
              </li>
              <li>
                <Link
                  href="/over-ons"
                  className="text-sm text-muted transition-colors hover:text-accent"
                >
                  Over ons
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-muted transition-colors hover:text-accent"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="label-caps text-muted-2">
              {"Contact & speeltijden"}
            </h2>
            <ul className="mt-6 flex flex-col gap-4 text-sm text-muted-2">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Van+Veenweg+100+1701HH+Heerhugowaard"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-accent"
                >
                  Van Veenweg 100,
                  <br />
                  1701 HH Heerhugowaard
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-4 shrink-0 text-accent" aria-hidden="true" />
                <a href="tel:+31639738369" className="transition-colors hover:text-accent">
                  06 39738369
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-4 shrink-0 text-accent" aria-hidden="true" />
                <a href="mailto:info@padelxtreme.nl" className="transition-colors hover:text-accent">
                  info@padelxtreme.nl
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  <span className="block">
                    Ma t/m do: 09:00 - 22:30
                  </span>
                  <span className="block">
                    Vrijdag: 09:00 - 21:00
                  </span>
                  <span className="block">
                    Za en zo: 09:00 - 19:30
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>
        <div
          className="mt-16 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-[10px] font-bold tracking-[0.1em] text-faint uppercase">
            © 2026 PadelXtreme Heerhugowaard
          </p>
          <ul className="flex gap-8">
            <li>
              <Link
                href="/privacy"
                className="text-[10px] font-bold tracking-[0.2em] text-faint uppercase transition-colors hover:text-foreground"
              >
                Privacy
              </Link>
            </li>
            <li>
              <Link
                href="/voorwaarden"
                className="text-[10px] font-bold tracking-[0.2em] text-faint uppercase transition-colors hover:text-foreground"
              >
                Voorwaarden
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
