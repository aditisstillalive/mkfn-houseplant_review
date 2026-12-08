// Houseplant's one-line review of its caretaker, in the plant's own voice.
// Writes the chosen line to /output/entry.txt (gate: UTF-8, 1-199 chars, not blank).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 199;

// Drafted candidates; each a fresh angle (light, attention, neglect) with one number and a turn.
const CANDIDATES: string[] = [
  "Caretaker review, Q4: moved me to a 'brighter spot' 6 times. Always the bathroom. Meets expectations, if I were a mushroom.",
  "Talks to me daily, waters me monthly. That's 30 compliments per sip. I'd trade the pep talks for one glass.",
  "Watered me once, posted it for 41 likes. I got none of the likes. Or the water since.",
  "Two stars. Bought me a $40 grow light, then aimed it at the cat's bed. The cat has never looked better.",
  "Turns me a quarter turn each Sunday so my good side faces guests. My good side is dying. The guests have noticed.",
];

const PICK = 3;

function gate(line: string): string {
  const t = line.trim();
  const n = [...t].length;
  if (n < 1 || n > MAX_CHARS) throw new Error(`line is ${n} chars, gate is 1-${MAX_CHARS}`);
  return t;
}

const line = gate(CANDIDATES[PICK]);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`${[...line].length} chars: ${line}`);
