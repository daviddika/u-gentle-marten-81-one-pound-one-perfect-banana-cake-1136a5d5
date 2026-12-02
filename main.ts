// make.fun "One Pound, One Perfect Banana Cake" entry (Node 22, stdlib only).
// The program writes one complete classic banana cake recipe to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// The recipe is built on one pound each of flour, butter, sugar, eggs and
// very ripe bananas, every amount repeated in grams, with mixing and baking
// steps carrying times and temperatures, exactly two variation ideas and
// exactly three fail-proof tips (moist crumb, even rise, banana flavour).
// Deterministic, no network: the same bytes are written on every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `ONE POUND, ONE PERFECT BANANA CAKE
Moist, golden, tender crumb, caramelised edges, deep banana flavour.
1 lb (454g) flour; 1 lb (454g) softened butter; 1 lb (454g) caster sugar; 1 lb (454g) eggs, ~8, beaten; 1 lb (454g) ripe bananas, mashed, ~4; 2 tsp baking powder; 1 tsp vanilla; pinch salt.
1. Heat oven 180C (160C fan); grease and line a 23cm tin.
2. Beat butter and sugar 4 min until pale and fluffy.
3. Beat in eggs gradually, then vanilla and banana.
4. Fold in flour, baking powder and salt, 30 seconds, until just combined.
5. Bake 55-60 min until golden; skewer comes out clean, top springs back.
6. Cool 10 min in tin, then on a rack.
Variations: 1. Chocolate swirl: 100g dark chocolate chips folded in. 2. Spiced walnut: 1 tsp cinnamon, 80g chopped walnuts.
Tips: 1. Moist crumb: black-skinned bananas; their sugars keep it damp. 2. Even rise: weigh all five pounds; never overmix once flour is in. 3. Banana flavour: leave small chunks when mashing; they caramelise as it bakes.`;

// The gate allows 1 to 1000 characters: refuse to write an entry outside it
// rather than silently shipping one the judge will never see.
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-1000 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
