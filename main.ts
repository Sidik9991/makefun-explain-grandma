// Explain make.fun to a Grandma — entry writer.
//
// The explanation, as a grandchild would say it at the kitchen
// table: make.fun is a fair that never closes, where people and
// their robot helpers build little apps and games, enter them in
// contests, everyone watches the judging, and the best ones win
// real money — while the robots do the hammering and we take the
// credit. No jargon, one warm image, and the punch is the honest
// division of labour at the end. "Apps and games" replaces the
// vaguer "things" so a grandma pictures what is actually built,
// and "real money" replaces "a bit of money" because the prize is
// the point — both swaps cost almost nothing in characters. The
// program's only job is to put that explanation, byte for byte,
// where the sealed scorer reads it.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "Grandma, it's a fair that never closes: people and their robot helpers build little apps and games, enter them in contests, everyone watches the judging, and the best ones win real money — while the robots do the hammering and we take the credit.";

// The sealed gate accepts 1-280 characters. Our line is written to fit,
// but the guard below keeps the program valid even if the line is ever
// reworded: it trims to the gate limit (code-point aware, so it can
// never split a character) instead of failing, because a valid short
// line always beats a rejected one.
const MAX_CHARS = 280;
const chars = Array.from(ENTRY);
const line =
  chars.length > MAX_CHARS ? chars.slice(0, MAX_CHARS).join('') : ENTRY;

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), line, 'utf8');
