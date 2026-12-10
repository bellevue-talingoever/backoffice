import { withBase } from "@/lib/base-path";

/** Centrale gegevens van de site. Pas hier links en contactgegevens aan. */
export const site = {
  name: "PadelXtreme",
  url: "https://www.padelxtreme.nl",
  /** Link naar het reserveringssysteem (Meet & Play). Nu nog een doorverwijzing naar /spelen. */
  bookingHref: withBase("/baan-huren"),
  membershipHref: "/lidmaatschappen",
  nav: [
    { href: "/spelen", label: "Spelen" },
    { href: "/onze-hal", label: "Onze hal" },
    { href: "/lessen", label: "Lessen" },
    { href: "/agenda", label: "Agenda & evenementen" },
    { href: "/partners", label: "Zakelijk" },
  ],
} as const;
