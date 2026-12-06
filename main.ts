import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Nightshift counts every x402 agent payment on-chain — and prints its own corrections.";

function validate(text: string): void {
  if (!text.trim()) throw new Error("tagline must not be empty");
  if (text.includes("\n")) throw new Error("tagline must be a single line");
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length >= 15)
    throw new Error(`tagline is ${words.length} words, must be under 15`);
}

const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
validate(LINE);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n");
