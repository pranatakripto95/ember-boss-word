// Ember Boss Word — one word for the boss.
// The boss's favourite word: everything is ASAP, even the things that
// are not urgent at all. Short, true, and funny on its own.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const WORD = "ASAP";

// Guard: exactly one word — no spaces, no newline, nothing but the word.
if (/\s/.test(WORD) || WORD.length < 1 || WORD.length > 30) {
  throw new Error(`invalid boss word: ${JSON.stringify(WORD)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");

// Read-back self-check: the file must hold exactly the chosen word.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== WORD) {
  throw new Error(`read-back mismatch: expected ${JSON.stringify(WORD)}, got ${JSON.stringify(back)}`);
}
if (back.length < 1 || back.length > 30 || back.trim().length === 0) {
  throw new Error(`entry out of bounds: ${back.length} chars`);
}
console.log(`wrote ${JSON.stringify(back)} (${back.length} chars) to /output/entry.txt`);
