// Bargain Beacon — the hand-in program for black-friday-deal-finder-01.
//
// This repository holds a plain static site in app/ (index.html plus its own
// scripts, styles and deal data — no build step, nothing loaded over the
// network) and four real screenshots of that site in screenshots/.
//
// This program hands the entry in. It copies app/ and screenshots/ from
// beside this file into the output directory and writes dossier.json there
// with buildDossier from the vendored make.fun library, which is the summary
// the judge reads: the screenshots, the first load's files and bytes, and
// the site's source. vendor/makefun-frontend.ts is the kit's copy, unchanged.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR set:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Inside the grader the output directory is /output. The program writes the
// same bytes on every run: it copies files as they are and the dossier is
// built deterministically from them.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate's caps for this competition, kept in one named place so the
// dossier call below cannot drift from them: at most 4 screenshots of
// 256 KiB each, at most 993 files and 16 MiB in app/, and a 160 KiB text.
const DOSSIER_LIMITS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, "app"), join(outputDir, "app"), { recursive: true });
mkdirSync(join(outputDir, "screenshots"), { recursive: true });
if (existsSync(join(repoRoot, "screenshots"))) {
  cpSync(join(repoRoot, "screenshots"), join(outputDir, "screenshots"), {
    recursive: true,
  });
}

writeFileSync(
  join(outputDir, "dossier.json"),
  buildDossier(outputDir, DOSSIER_LIMITS),
);
