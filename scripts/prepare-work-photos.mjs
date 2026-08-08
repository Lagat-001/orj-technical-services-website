// scripts/prepare-work-photos.mjs
// Run: npm run gen:work
//
// Drop new photos into scripts/incoming/<set-id>/ then run this. Each photo is
// rotated upright, resized, converted to WebP and written to
// public/work/<set-id>/. The script then prints a ready-to-paste entry for
// src/data/work.ts, with the real width and height filled in.
//
// It never writes to src/data/work.ts — captions and alt text are yours to
// write, and the privacy check is yours to make. Nothing goes live until you
// paste the entry in.

import { readdirSync, statSync, mkdirSync, existsSync } from "fs";
import { join, dirname, extname, basename } from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const INCOMING = join(__dirname, "incoming");
const OUT_ROOT = join(ROOT, "public", "work");

const MAX_EDGE = 1400;
const QUALITY = 78;
const SIZE_BUDGET_KB = 300;
const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".heic"]);

const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "photo";

if (!existsSync(INCOMING)) {
  console.log(`Nothing to do. Create ${INCOMING}/<set-id>/ and drop photos in.`);
  process.exit(0);
}

const sets = readdirSync(INCOMING, { withFileTypes: true }).filter((e) => e.isDirectory());
if (sets.length === 0) {
  console.log(`No set folders in ${INCOMING}. Create one per job, e.g. incoming/apartment-fit-out/.`);
  process.exit(0);
}

let total = 0;
let overBudget = 0;

for (const set of sets) {
  const srcDir = join(INCOMING, set.name);
  const outDir = join(OUT_ROOT, set.name);
  const files = readdirSync(srcDir).filter((f) => IMAGE_EXT.has(extname(f).toLowerCase()));
  if (files.length === 0) continue;

  mkdirSync(outDir, { recursive: true });
  console.log(`\n// ---- ${set.name} — paste into the matching set in src/data/work.ts ----`);

  for (const file of files.sort()) {
    const name = slugify(basename(file, extname(file)));
    const outPath = join(outDir, `${name}.webp`);
    const info = await sharp(join(srcDir, file))
      .rotate()
      .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: "inside", withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(outPath);

    const kb = Math.round(statSync(outPath).size / 1024);
    total += 1;
    if (kb > SIZE_BUDGET_KB) {
      overBudget += 1;
      console.log(`// !! ${name}.webp is ${kb} KB — over the ${SIZE_BUDGET_KB} KB budget.`);
    }

    console.log(
      [
        "      {",
        `        src: "/work/${set.name}/${name}.webp",`,
        `        alt: "TODO — describe the work, not the client or the place",`,
        `        caption: "TODO — one plain sentence about what was done",`,
        `        width: ${info.width},`,
        `        height: ${info.height},`,
        "      },",
      ].join("\n")
    );
  }
}

console.log(`\n// ${total} photo(s) written to public/work/.`);
if (overBudget > 0) console.log(`// ${overBudget} over the size budget — re-shoot or crop tighter.`);
console.log("// Before pasting: check no photo shows a house number, a document or a client's things.");
