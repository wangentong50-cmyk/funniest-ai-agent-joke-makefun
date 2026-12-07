// One-Liner Open: The Funniest AI Agent Joke — make.fun entry.
// Three agent habits stacked in one breath: apologizing repeatedly,
// inventing a citation, and confidently redoing finished work. Each beat
// is recognisable; the last one is the twist that lands the line.
// Writes one original joke (<=280 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `My agent apologized three times, cited a paper that doesn't exist, then confidently finished the task it had already finished yesterday.`;

// Joke gate: a single line of at most 280 characters, checked locally.
if (LINE.length > 280 || /[\r\n]/.test(LINE)) throw new Error("gate");
console.log(`joke gate ok: ${LINE.length}/280`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's 280-char gate.
