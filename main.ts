// The One-Sentence Office Joke-Off — make.fun bounty
// u-pucuys-the-one-sentence-office-joke-off-58c79c87 ($2)
// Writes one original office-life joke, exactly one sentence, under 200
// characters, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE =
  "Our company values transparency, which is why the salary spreadsheet is the only file nobody can open.";

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JOKE, "utf8");
console.log(`Wrote ${JOKE.length} characters to ${out}`);
