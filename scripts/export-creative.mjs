#!/usr/bin/env node
/**
 * Exports everything in the creative library at its real size.
 *
 *   node scripts/export-creative.mjs                 everything
 *   node scripts/export-creative.mjs apply-          only adverts whose file starts "apply-"
 *   CREATIVE_URL=http://localhost:3200 node scripts/export-creative.mjs
 *
 * A static advert becomes a PNG in each of the four shapes (1080 x 1080,
 * 1080 x 1350, 1080 x 1920, 1200 x 628). A carousel, in square and 4:5,
 * becomes a PDF with one card a page (how LinkedIn takes a carousel), each
 * card as a JPEG, and a zip of those JPEGs.
 *
 * It needs the site running (use a production build: `npm run build`, then
 * `npm run start -- -p 3200`) and Google Chrome installed. It asks
 * `/api/creative` what there is, opens each advert's own page in a headless
 * Chrome window of exactly the export size, and saves what it sees to
 * `public/assets/creative/`. Then it writes the list of files it holds to
 * `src/data/content/creative-exports.json`, which is how `/creative` knows
 * which downloads to offer. Build again afterwards so the page picks it up.
 *
 * No dependency is added: it drives the Chrome already on the machine, and
 * macOS's own `sips` (PNG to JPEG) and `zip`. Set CHROME to Chrome's path
 * if it is somewhere unusual.
 */
import { execFile } from "node:child_process";
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const run = promisify(execFile);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "public/assets/creative");
const manifest = path.join(root, "src/data/content/creative-exports.json");
const base = process.env.CREATIVE_URL ?? "http://localhost:3200";
const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const only = process.argv[2] ?? "";
const AT_ONCE = 3;
const JPEG_QUALITY = "92";
const at = (file) => path.join(out, file);

const res = await fetch(`${base}/api/creative`);
if (!res.ok) throw new Error(`${base}/api/creative answered ${res.status}. Is the site running?`);
const { data } = await res.json();
const shots = data.shots.filter((s) => s.file.startsWith(only));
const decks = data.decks.filter((d) => d.pdf.startsWith(only));
await mkdir(out, { recursive: true });

/* Chrome now and then dies on launch when several start together, so each
   call gets a few goes before the export gives up. */
const TRIES = 4;
const headless = async (args, url) => {
  for (let go = 1; ; go += 1) {
    try {
      return await run(chrome, ["--headless=new", "--hide-scrollbars", "--force-device-scale-factor=1", "--virtual-time-budget=6000", ...args, `${base}${url}`]);
    } catch (error) {
      if (go === TRIES) throw error;
    }
  }
};
const shoot = (file, url, width, height) => headless([`--window-size=${width},${height}`, `--screenshot=${at(file)}`], url);

/** Runs the jobs a few at a time, saying how far it has got. */
const all = async (label, jobs) => {
  console.log(`${label}: ${jobs.length}`);
  let done = 0;
  const queue = [...jobs];
  await Promise.all(
    Array.from({ length: AT_ONCE }, async () => {
      for (let job = queue.shift(); job; job = queue.shift()) {
        await job();
        done += 1;
        if (done % 20 === 0 || done === jobs.length) console.log(`  ${done} / ${jobs.length}`);
      }
    }),
  );
};

await all(
  "Static adverts",
  shots.map((s) => () => shoot(s.file, s.path, s.width, s.height)),
);

await all(
  "Carousel cards",
  decks.flatMap((d) =>
    d.cards.map((card) => async () => {
      const png = card.file.replace(/\.jpg$/, ".png");
      await shoot(png, card.path, d.width, d.height);
      await run("sips", ["-s", "format", "jpeg", "-s", "formatOptions", JPEG_QUALITY, at(png), "--out", at(card.file)]);
      await rm(at(png));
    }),
  ),
);

await all(
  "Carousel PDFs and zips",
  decks.map((d) => async () => {
    await headless(["--no-pdf-header-footer", `--print-to-pdf=${at(d.pdf)}`], d.print);
    await rm(at(d.zip), { force: true });
    await run("zip", ["-j", "-q", at(d.zip), ...d.cards.map((card) => at(card.file))]);
  }),
);

/* Only files the library still lists are kept in the manifest: an advert
   that has been renamed or removed leaves its old file behind, unlisted. */
const wanted = new Set([
  ...data.shots.map((s) => s.file),
  ...data.decks.flatMap((d) => [d.pdf, d.zip, ...d.cards.map((c) => c.file)]),
  /* Films are made by `export-video.mjs`; keep the ones already there. */
  ...data.videos.map((v) => v.file),
]);
const files = (await readdir(out)).filter((f) => wanted.has(f)).sort();
await writeFile(manifest, `${JSON.stringify({ files }, null, 2)}\n`);
console.log(`Done. ${files.length} files listed in ${path.relative(root, manifest)}`);
