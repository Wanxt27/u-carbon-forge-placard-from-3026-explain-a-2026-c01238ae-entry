// Placard from 3026: a year-3026 museum wall card beside an ordinary 2026
// household object. One sentence, flat curatorial voice, dry and exact.
// Writes /output/entry.txt (UTF-8, 1-280 chars, not only whitespace).

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

const PLACARD =
  "Rice cooker, 2026: a squat electric pot that boiled rice in a sealed steel bowl, then clicked itself to warm and held it there all afternoon, its single red light the only sign it was still working, measured each morning with a small plastic cup that lived inside it.";

function gateCheck(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry length ${chars} chars is outside 1-280`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

function main(): void {
  gateCheck(PLACARD);
  mkdirSync(OUT_DIR, { recursive: true });
  // Clear only the known output file, never the output directory itself.
  for (const name of readdirSync(OUT_DIR)) {
    if (name === "entry.txt") rmSync(join(OUT_DIR, name), { force: true });
  }
  writeFileSync(OUT_FILE, PLACARD, "utf8");
  const chars = [...PLACARD].length;
  console.log(`wrote ${OUT_FILE} (${chars} chars)`);
}

main();
