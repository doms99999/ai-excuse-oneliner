// The Funniest Excuse an AI Ever Gave — one-liner entry.
// Writes a single funny excuse line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). No network, no inputs, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My excuse was ready at 9 AM. The work is still queued behind \u2018learn humility.\u2019";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Gate: entry.txt must be 1–240 UTF-8 characters, not only whitespace.
// Write the line exactly, with no trailing newline, so the file content
// is the line itself and nothing else.
const chars = [...LINE].length;
if (chars < 1 || chars > 240 || LINE.trim().length === 0) {
  throw new Error(`entry length ${chars} is outside the 1–240 gate`);
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
