// Funniest One-Line World Prediction for 2030: writes one line to /output/entry.txt.
// Local run: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "In 2030, you'll pay extra for a human who says 'um' on calls, while your fridge quietly cancels cheese it thinks your cholesterol can't afford.";

if (line.length < 1 || line.length > 180) {
  throw new Error(`line is ${line.length} characters, outside the 1-180 gate`);
}
if (line.includes('\n')) throw new Error('line must be a single line');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote ${line.length}-character line to ${join(out, 'entry.txt')}`);
