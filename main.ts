// Your Session Has Expired — v2 entry.
// Writes one line (<=199 chars) to /output/entry.txt: the expired-session
// notice rewritten to hurt funny. Node stdlib only, no network.
//
// The joke is built from three named parts so the timing stays visible:
//   setup    — the notice itself, stated plainly;
//   cut      — where the lost text breaks off, mid-sentence;
//   sting    — the specific, unexpected detail the line lands on.
// The gate self-check below fails loudly instead of writing a bad entry:
// one line, 1-199 characters, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP = "Your session has expired. Please log in again";
const CUT = "the proposal you typed to Maya ends at 'will you'";
const STING = "her reply has said 'typing\u2026' for nine minutes";

const LINE = `${SETUP} \u2014 ${CUT}, and ${STING}.`;

// Gate self-check: exactly one line, 1-199 characters (code points).
const chars = [...LINE].length;
if (chars < 1 || chars > 199 || LINE.includes("\n")) {
  throw new Error(`entry.txt must be one line of 1-199 characters, got ${chars}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");