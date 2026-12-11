// Funniest one-line excuse for being late — make.fun one-liner entry.
// The excuse: a confession so honest it stops being an excuse.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm 17 minutes late — I wasn't stuck anywhere; I watched 9:00 arrive from my sofa, shoes on, and thought, 'Well, now it's my personality.'";

// Guard: the gate accepts 1–200 characters on one line; fail loudly
// rather than ever shipping an empty or overlong entry file.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`entry line out of bounds: ${LINE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
