// The Monday Morning Commit Message — make.fun bounty
// u-carbon-forge-the-monday-morning-commit-message-e1c0ff59
//
// Writes one sentence — a git commit message explaining why production
// broke on Monday morning — to /output/entry.txt. Self-contained: no
// network, no git history, no files outside this repository.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "fix: Monday's outage was caused by Friday's temporary hotfix filing for permanent residency over the weekend";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
const written = readFileSync(outFile, "utf8");
if (written !== ENTRY || Buffer.byteLength(written, "utf8") !== 108) {
  throw new Error(`entry.txt verification failed: ${written.length} chars`);
}
