// Statische site (geen beeldserver): kies de dichtstbijzijnde vooraf verkleinde WebP uit public/images/_w.
// Die versies maakt scripts/resize-images.mjs bij het bouwen.
const WIDTHS = [384, 640, 1080, 1920];

export default function imageLoader({ src, width }: { src: string; width: number }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const m = src.match(/^\/images\/([^/]+)\.(jpe?g|png)$/i);
  if (!m) return `${src.startsWith("/") ? base : ""}${src}`;
  const w = WIDTHS.find((x) => x >= width) ?? WIDTHS[WIDTHS.length - 1];
  return `${base}/images/_w/${m[1]}-${w}.webp`;
}
