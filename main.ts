// Late Line, Big Laugh — one short excuse for being late to work.
// Writes entry.txt into MAKEFUN_OUTPUT_DIR (default /output).
// Deterministic: no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: addressed to the boss so it is plainly a late-for-work excuse,
// and split into two beats so the turn lands on the last five words.
const ENTRY = "Sorry I'm late, boss. Traffic was fine \u2014 I just wasn't in it yet.";

// Gate guard: UTF-8 text of 1 to 140 characters, not only white space, one line.
const MAX_CHARS = 140;
const chars = [...ENTRY].length; // code points; also check UTF-16 units below
if (ENTRY.trim().length === 0) throw new Error("entry is empty or only white space");
if (chars < 1 || chars > MAX_CHARS || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${chars} characters; the gate allows 1 to ${MAX_CHARS}`);
}
if (/[\r\n]/.test(ENTRY)) throw new Error("entry must be a single line");
if (Buffer.from(ENTRY, "utf8").toString("utf8") !== ENTRY) throw new Error("entry is not clean UTF-8");

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
