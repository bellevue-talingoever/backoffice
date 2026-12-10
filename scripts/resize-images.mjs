// Maakt lichte WebP-versies van de foto's in public/images (voor de statische site zonder beeldserver).
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

export const WIDTHS = [384, 640, 1080, 1920];
const dir = "public/images";
const out = path.join(dir, "_w");
fs.mkdirSync(out, { recursive: true });

for (const file of fs.readdirSync(dir)) {
  if (!/\.(jpe?g|png)$/i.test(file)) continue;
  const name = file.replace(/\.[^.]+$/, "");
  const src = sharp(path.join(dir, file));
  const { width } = await src.metadata();
  for (const w of WIDTHS) {
    const target = path.join(out, `${name}-${w}.webp`);
    if (fs.existsSync(target)) continue;
    await sharp(path.join(dir, file))
      .resize({ width: Math.min(w, width ?? w), withoutEnlargement: true })
      .webp({ quality: 74 })
      .toFile(target);
  }
}
console.log("Afbeeldingen verkleind:", fs.readdirSync(out).length, "bestanden");
