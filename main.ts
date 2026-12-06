// One Line, 2027: The Bold Bitcoin and AI Call — make.fun entry.
// Writes one line (<=180 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Deterministic, no network, no model call.
//
// Draft: from ~$43,200 post-crash, a 4x+ recovery needs a new marginal
// buyer; autonomous AI agents accumulating BTC is that buyer.
// First draft: "By Dec 2027, AI agents will hold 100,000+ BTC in
// autonomous wallets and Bitcoin will close above $180,000 — machines,
// not ETFs, set the marginal bid." (149 chars, tested OK.)
//
// Revision: "set the marginal bid" is not checkable, and "Dec 2027" is
// loose. Replaced it with a third falsifiable threshold — one agent in
// Bitcoin's 100 largest holders — pinned the date to 31 Dec 2027, and
// ended on the concrete image that makes the call memorable: the first
// non-human whale. Three numbers a reader on 31 Dec 2027 can verify:
// 100,000+ BTC held by agents, a top-100 holder that is an AI, and a
// BTC close above $180,000 (4x+ from the ~$43,200 crash low).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "By 31 Dec 2027, AI agents will own 100,000+ BTC, one will rank among Bitcoin's 100 largest holders, and BTC will close above $180,000: the first non-human whale.";

function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`gate: entry must be 1-180 characters, got ${chars}`);
  }
  if (!text.trim()) throw new Error("gate: entry must not be only white space");
  if (text.includes("\n")) throw new Error("gate: entry must be a single line");
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("gate: entry is not valid UTF-8 text");
  }
  for (const term of ["Bitcoin", "AI", "2027"]) {
    if (!text.includes(term)) throw new Error(`gate: entry must name ${term}`);
  }
}

assertGate(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${[...ENTRY].length} chars) to ${outDir}`);
