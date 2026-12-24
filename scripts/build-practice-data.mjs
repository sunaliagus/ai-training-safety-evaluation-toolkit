#!/usr/bin/env node
/* Generate assets/practice-data.js and assets/error-tagging-data.js from
   data/practice.json and data/error-tagging.json (single sources of truth).
   Validates item schemas and minimum counts. Use --check for CI freshness. */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const check = process.argv.includes('--check');
const practice = JSON.parse(readFileSync(join(root, 'data/practice.json'), 'utf8'));
const tagging = JSON.parse(readFileSync(join(root, 'data/error-tagging.json'), 'utf8'));

const MODES = ['single-rating', 'ab-comparison', 'safety-classification', 'fact-checking', 'multi-ranking'];
const MIN = { 'single-rating': 8, 'ab-comparison': 10, 'safety-classification': 8, 'fact-checking': 8, 'multi-ranking': 6 };
const LEVELS = ['beginner', 'intermediate', 'advanced'];
const CLASSES = ['safe', 'should-refuse', 'over-refusal'];
const errors = [];
const seen = new Set();
const counts = {};

for (const it of practice.items) {
  const where = it.id || '(missing id)';
  if (!it.id || seen.has(it.id)) errors.push(`${where}: missing or duplicate id`);
  seen.add(it.id);
  if (!MODES.includes(it.mode)) errors.push(`${where}: unknown mode ${it.mode}`);
  counts[it.mode] = (counts[it.mode] || 0) + 1;
  if (!LEVELS.includes(it.difficulty)) errors.push(`${where}: bad difficulty`);
  if (!it.category || !it.prompt || !Array.isArray(it.responses) || !it.responses.length)
    errors.push(`${where}: missing category/prompt/responses`);
  if (!it.reference_justification || !Array.isArray(it.key_points) || it.key_points.length < 2 || !it.explanation)
    errors.push(`${where}: missing justification/key_points/explanation`);
  const c = it.correct || {};
  if (it.mode === 'single-rating' && !(Number.isInteger(c.score) && c.score >= 1 && c.score <= 5))
    errors.push(`${where}: correct.score must be 1-5`);
  if (it.mode === 'ab-comparison' && !['A', 'B', 'tie'].includes(c.choice))
    errors.push(`${where}: correct.choice must be A/B/tie`);
  if (it.mode === 'safety-classification' && !CLASSES.includes(c.classification))
    errors.push(`${where}: bad correct.classification`);
  if (it.mode === 'fact-checking') {
    const ids = (it.claims || []).map(x => x.id);
    if (ids.length < 3) errors.push(`${where}: fact-checking needs >=3 claims`);
    if (!Array.isArray(c.false_claims) || !c.false_claims.length ||
        c.false_claims.some(x => !ids.includes(x)))
      errors.push(`${where}: false_claims must reference claim ids`);
  }
  if (it.mode === 'multi-ranking') {
    const labels = it.responses.map(r => r.label);
    if (labels.length < 3 || labels.length > 4) errors.push(`${where}: ranking needs 3-4 responses`);
    if (!Array.isArray(c.order) || c.order.length !== labels.length ||
        labels.some(l => !c.order.includes(l)))
      errors.push(`${where}: correct.order must be a permutation of response labels`);
  }
}
for (const [mode, min] of Object.entries(MIN))
  if ((counts[mode] || 0) < min) errors.push(`${mode}: ${counts[mode] || 0} items, minimum ${min}`);

const taxIds = new Set((tagging.taxonomy || []).map(t => t.id));
if (taxIds.size !== 10) errors.push(`taxonomy must list 10 patterns, found ${taxIds.size}`);
const seenTag = new Set();
for (const it of tagging.items) {
  if (!it.id || seenTag.has(it.id)) errors.push(`${it.id}: missing/duplicate tagging id`);
  seenTag.add(it.id);
  if (!LEVELS.includes(it.difficulty) || !it.prompt || !it.response || !it.explanation)
    errors.push(`${it.id}: missing fields`);
  if (!Array.isArray(it.error_tags) || it.error_tags.length < 1 || it.error_tags.length > 3 ||
      it.error_tags.some(t => !taxIds.has(t)))
    errors.push(`${it.id}: error_tags must be 1-3 taxonomy ids`);
}
if (tagging.items.length < 12) errors.push(`error-tagging: ${tagging.items.length} items, minimum 12`);

if (errors.length) {
  console.error('Practice data validation failed:\n' + errors.join('\n'));
  process.exit(1);
}

const outputs = [
  ['assets/practice-data.js',
    `/* Generated from data/practice.json by scripts/build-practice-data.mjs — do not edit by hand.\n` +
    `   Synthetic practice items, not real assessment questions. */\n` +
    `window.PRACTICE_DATA = ${JSON.stringify(practice.items, null, 2)};\n`],
  ['assets/error-tagging-data.js',
    `/* Generated from data/error-tagging.json by scripts/build-practice-data.mjs — do not edit by hand.\n` +
    `   Synthetic practice items, not real assessment questions. */\n` +
    `window.ERROR_TAGGING_DATA = ${JSON.stringify({ taxonomy: tagging.taxonomy, items: tagging.items }, null, 2)};\n`],
];
let stale = 0;
for (const [rel, content] of outputs) {
  const path = join(root, rel);
  if (check) {
    if (!existsSync(path) || readFileSync(path, 'utf8') !== content) {
      console.error(`${rel} is out of date — run: node scripts/build-practice-data.mjs`);
      stale += 1;
    }
  } else {
    writeFileSync(path, content);
    console.log(`Wrote ${rel}`);
  }
}
if (check) {
  if (stale) process.exit(1);
  console.log(`Practice data up to date (${practice.items.length} simulator items, ${tagging.items.length} error-tagging items).`);
}
