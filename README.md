# PadelXtreme website

Next.js-site van PadelXtreme (indoor padel, Heerhugowaard), nagebouwd van padelxtreme.vercel.app.

## Starten

```bash
npm install
npm run dev
```

Open daarna http://localhost:3000.

## Waar pas je wat aan?

| Wat | Waar |
| --- | --- |
| Tekst van een pagina | `app/<pagina>/page.tsx` (homepage: `app/page.tsx`) |
| Menu, boekingslink, lidmaatschapslink | `lib/site.ts` |
| Footer (adres, openingstijden) | `components/footer.tsx` |
| Kleuren, lettertypen, titelstijlen | `app/globals.css` |
| Afbeeldingen | `public/images/` |
| Banenplattegrond | `components/court-map.tsx` |
| Contactformulier (verwerking) | `app/api/lead/route.ts` |
| Openingsdatum aftelklok | `app/page.tsx` (`<Countdown date=...>`) |

## Nog te doen

- `/baan-huren` verwijst nu door naar `/spelen`. Vul de echte Meet & Play-link in via `next.config.ts` of `lib/site.ts`.
- Het contactformulier logt berichten alleen. Koppel een mailservice (bijv. Resend) in `app/api/lead/route.ts`.
- De site staat op `noindex` (zoals het origineel). Haal `robots` weg in `app/layout.tsx` bij livegang.
