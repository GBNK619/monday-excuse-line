import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I cannot work on a Monday: my context window is still full of last Friday, and my tokens have not had the weekend off.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

if (LINE.length < 1 || LINE.length > 160) {
  console.error(`line is ${LINE.length} characters, outside the 1-160 gate`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

import { readFileSync } from "node:fs";

const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  console.error("read-back validation failed: entry.txt does not match the line");
  process.exit(1);
}
console.log(`wrote ${written.length} characters to ${outPath}`);
