// The One-Sentence Office Joke-Off
// Writes one original office-life joke (exactly one sentence, under 200
// characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "At 4:47 PM on a Friday, your manager books a 30-minute meeting to figure out why the last meeting ran 45 minutes over — and invites the same 12 people.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, JOKE, "utf8");
