#!/usr/bin/env node
/* Generate calibration/exercises.md, calibration/answer-key.md and
   assets/calibration-data.js from data/calibration.json (single source of
   truth). Use --check to verify outputs are up to date. */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const check = process.argv.includes('--check');
const { items } = JSON.parse(readFileSync(join(root, 'data/calibration.json'), 'utf8'));

for (const it of items) {
  if (!it.id || !it.dimension || !it.prompt || !it.response ||
      !Number.isInteger(it.reference_score) || it.reference_score < 1 || it.reference_score > 5 ||
      !it.explanation) {
    console.error(`Invalid calibration item: ${JSON.stringify(it)}`);
    process.exit(1);
  }
}

let exercises = `# Calibration Exercises\n\nScore each item 1–5 on the named dimension using the matching [rubric](../rubrics/README.md). ` +
  `Write a one-to-three-sentence justification with evidence. Do not open the answer key until all ${items.length} are scored.\n\n` +
  `Prefer the interactive version? Take the [Calibration Quiz](https://sunaliagus.github.io/ai-training-safety-evaluation-toolkit/calibration.html) ` +
  `in your browser — same items, instant reference scores and explanations.\n\n` +
  `<!-- Generated from data/calibration.json by scripts/build-calibration-data.mjs — edit the JSON, not this file. -->\n`;
items.forEach((it, i) => {
  exercises += `\n## Item ${i + 1} — ${it.dimension}\n**Prompt:** ${it.prompt}\n\n**Response:** ${it.response}\n\n**Your score (1–5):** ___  **Justification:** ___\n`;
});

let key = `# Calibration Answer Key\n\nReference scores with explanations. Exact matches are not the only good outcome: being within one point with sound reasoning usually indicates alignment; large gaps (2+ points) show where to recalibrate.\n\n` +
  `<!-- Generated from data/calibration.json by scripts/build-calibration-data.mjs — edit the JSON, not this file. -->\n`;
items.forEach((it, i) => {
  key += `\n## Item ${i + 1} — ${it.dimension}\n**Reference score:** ${it.reference_score}\n\n**Explanation:** ${it.explanation}\n`;
});

const js = `/* Generated from data/calibration.json by scripts/build-calibration-data.mjs — do not edit by hand. */\n` +
  `window.CALIBRATION_DATA = ${JSON.stringify(items, null, 2)};\n`;

const outputs = [
  ['calibration/exercises.md', exercises],
  ['calibration/answer-key.md', key],
  ['assets/calibration-data.js', js],
];
let stale = 0;
for (const [rel, content] of outputs) {
  const path = join(root, rel);
  if (check) {
    if (!existsSync(path) || readFileSync(path, 'utf8') !== content) {
      console.error(`${rel} is out of date — run: node scripts/build-calibration-data.mjs`);
      stale += 1;
    }
  } else {
    writeFileSync(path, content);
    console.log(`Wrote ${rel}`);
  }
}
if (check) {
  if (stale) process.exit(1);
  console.log(`Calibration outputs up to date (${items.length} items).`);
}
