// One-Line Office Joke Laugh-Off — one original joke about office life,
// a single line of at most 200 characters.
// Writes the joke to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Voice: deadpan cubicle espionage — the wall is thin, the knowledge is
// unwanted, and the fish on Fridays is the final straw.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My cubicle wall is so thin I know my neighbour's passwords, his divorce timeline, and that he microwaves fish on Fridays.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");
// Read back and confirm the file holds exactly the line we meant to submit.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the line");
}
console.log(`wrote ${LINE.length} characters to ${outPath}`);
