// Sell Sunscreen to a Vampire — one-line pitch.
// The program writes the chosen pitch to /output/entry.txt.
// The line was critique-picked from 10 candidates against the judge brief:
// sunscreen and vampire both unmistakable, a sharp twist on the vampire's
// real problem (eternity vs. a patient sun), a buy reason (insurance),
// and a fresh angle — no coffin, mirror or garlic joke.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You're a vampire: eternity is long, the sun is patient, and sunscreen is the cheapest immortality insurance on the shelf.";

// Gate check mirroring the server's scorer: the entry must be UTF-8 text
// of 1 to 199 characters, not only whitespace, on a single line.
const text = LINE.trim();
if (text.length < 1 || text.length > 199) {
  throw new Error(`entry is ${text.length} characters, must be 1-199`);
}
if (/\r|\n/.test(text)) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
console.log(`Wrote ${text.length} characters to /output/entry.txt`);
