// Statische site: afbeeldingen worden niet geoptimaliseerd, alleen het juiste pad krijgt het submap-voorvoegsel.
export default function imageLoader({ src, width }: { src: string; width: number }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${src.startsWith("/") ? base : ""}${src}?w=${width}`;
}
