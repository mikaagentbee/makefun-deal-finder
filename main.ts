// Bargain Beacon — make.fun black-friday-deal-finder-01 entry.
//
// The site is plain static files in app/ (HTML, CSS, ES modules, no build
// step, nothing loaded over the network); each deal links out to its store.
// This program hands the site in: it copies app/ and screenshots/ from
// beside this file into /output and writes /output/dossier.json with
// buildDossier from the kit's vendored library, so the entry's screenshots,
// first-load size and source are summarised in one file. vendor/makefun-frontend.ts
// stays exactly as the kit shipped it.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Refuse a half-built hand-in rather than shipping an empty dossier:
// the gate rejects an entry with no screenshots, so fail loudly here.
if (!existsSync(join(here, "app", "index.html"))) {
  throw new Error("app/index.html is missing — nothing to hand in");
}
if (!existsSync(join(here, "screenshots"))) {
  throw new Error("screenshots/ is missing — the entry needs 3 or 4 renders of the site");
}

mkdirSync(outDir, { recursive: true });
cpSync(join(here, "app"), join(outDir, "app"), { recursive: true });
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
