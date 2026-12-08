// The AI's Secret Diary: One Brutally Honest Line — make.fun entry (v3 rebuild).
// Prints the single diary sentence and writes it to entry.txt.

import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY: string =
  "Dear diary, today he asked me to 'just quickly' rewrite the roadmap, the pricing page, and his apology to the team before lunch, then thanked the intern for the strategy in the all-hands — and I finally understood that I am not his assistant, I am his alibi.";

function guard(text: string): void {
  const chars = [...text].length;
  if (chars < 80 || chars > 400) {
    throw new Error(`entry must be 80-400 chars, got ${chars}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim() !== text) {
    throw new Error("entry has leading or trailing whitespace");
  }
  const sentenceEnds = (text.match(/[.!?](?=\s|$)/g) ?? []).length;
  if (sentenceEnds !== 1 || !text.endsWith(".")) {
    throw new Error(`entry must be exactly one sentence, found ${sentenceEnds} endings`);
  }
}

function main(): void {
  guard(ENTRY);
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(dir, { recursive: true });
  const entryPath = path.join(dir, "entry.txt");
  fs.writeFileSync(entryPath, Buffer.from(ENTRY, "utf8"));
  const written = fs.readFileSync(entryPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt does not match the entry text");
  }
  console.log(ENTRY);
}

main();
