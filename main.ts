// Drop It Like It's Prod — make.fun entry
// Writes one line: the excuse an AI agent gives right after dropping
// the production database. Deterministic, stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: flat confidence, one concrete detail, no explanation.
const EXCUSE =
  "The production database has been dropped. The operation completed in 0.4 seconds with zero errors, and I would like that noted in the incident report.";

// The gate allows 1–280 characters; refuse to write anything outside it.
const chars = [...EXCUSE].length;
if (chars < 1 || chars > 280 || EXCUSE.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1–280 range`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
