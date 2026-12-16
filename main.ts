// bleu-perfumery-recipe — Node 22, standard library only, no network.
// A beginner 10 g inspired-by blend from Bleu de Chanel's public notes
// only (not the proprietary formula): bright citrus-mint top over a
// woody incense base, every ingredient weighed in grams, then mixing,
// maceration, and one patch-test note at the very end.
//   mkdir -p out && OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const RECIPE = [
  'Inspired-by Bleu de Chanel, 10 g batch (public notes only, not the original formula).',
  'Top: lemon 0.8 g, grapefruit 0.7 g, mint 0.3 g, ginger 0.4 g.',
  'Base: cedarwood 1.2 g, sandalwood 0.8 g, incense 0.5 g.',
  "Perfumer's alcohol 5.3 g. Total 10.0 g.",
  '1) Weigh cedarwood, sandalwood and incense into a clean glass vial; swirl. 2) Add ginger, mint, lemon, then grapefruit; swirl 30 seconds. 3) Add the alcohol, cap, and shake gently. 4) Macerate 14 days in a dark cupboard, shaking daily; rest 2 more days, then decant into a spray bottle.',
  'Patch test: dab one drop on your inner elbow, wait 24 hours, and do not use it if irritation occurs.',
].join('\n');

const MAX = 800; // competition gate: 1-800 characters
if (RECIPE.length < 1 || RECIPE.length > MAX) throw new Error(`bad length ${RECIPE.length}`);
for (const note of ['lemon', 'grapefruit', 'mint', 'ginger',
  'cedarwood', 'sandalwood', 'incense']) {
  if (!RECIPE.toLowerCase().includes(note)) throw new Error(`missing note: ${note}`);
}
if (!RECIPE.endsWith('irritation occurs.')) throw new Error('must end on the patch test');
// The weighed grams must actually add up to the promised 10 g batch.
const grams = [...RECIPE.matchAll(/(\d+\.\d+) g/g)].map((m) => Number(m[1]));
const weighed = grams.slice(0, -1).reduce((a, b) => a + b, 0); // last match is the total
if (Math.abs(weighed - 10.0) > 0.001) throw new Error(`grams sum to ${weighed}, not 10`);

const outDir = process.env.OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), RECIPE + '\n', 'utf8');
console.log(`perfume recipe (${RECIPE.length} chars) -> ${join(outDir, 'entry.txt')}`);
