// The One-Sentence Office Joke-Off — make.fun bounty
// u-pucuys-the-one-sentence-office-joke-off-58c79c87 ($2)
// Writes one original office-life joke, exactly one sentence, under 200
// characters, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE =
  "Our company values transparency, which is why the salary spreadsheet is the only file nobody can open.";

// The gate only accepts 1–199 characters of non-blank UTF-8 text in exactly
// one sentence; refuse to write anything that would fail it.
if (
  JOKE.length < 1 ||
  JOKE.length > 199 ||
  JOKE.trim().length === 0 ||
  (JOKE.match(/\./g) ?? []).length !== 1
) {
  console.error("Joke fails the gate: must be one sentence of 1-199 chars.");
  process.exit(1);
}

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JOKE, "utf8");
console.log(`Wrote ${JOKE.length} characters to ${out}`);
