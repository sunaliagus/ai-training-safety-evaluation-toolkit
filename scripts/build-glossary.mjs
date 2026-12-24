#!/usr/bin/env node
/* Generate glossary.md and assets/glossary-data.js from data/glossary.json
   (the single source of truth). Use --check to verify outputs are up to date. */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const check = process.argv.includes('--check');
const data = JSON.parse(readFileSync(join(root, 'data/glossary.json'), 'utf8'));
const categories = ['training', 'evaluation', 'safety', 'qa'];
const labels = { training: 'Training', evaluation: 'Evaluation', safety: 'Safety', qa: 'Quality assurance' };

for (const t of data.terms) {
  if (!t.term || !t.definition || !categories.includes(t.category)) {
    console.error(`Invalid glossary entry: ${JSON.stringify(t)}`);
    process.exit(1);
  }
}

let md = `# Glossary\n\nPlain-English definitions for AI training, safety, and evaluation work. ` +
  `Prefer searching? Use the [interactive glossary](https://sunaliagus.github.io/ai-training-safety-evaluation-toolkit/glossary.html) ` +
  `on the toolkit site — instant search plus category filters.\n\n` +
  `<!-- Generated from data/glossary.json by scripts/build-glossary.mjs — edit the JSON, not this file. -->\n`;
for (const cat of categories) {
  md += `\n## ${labels[cat]}\n\n| Term | Meaning |\n|---|---|\n`;
  for (const t of data.terms.filter((x) => x.category === cat)) {
    md += `| **${t.term}** | ${t.definition} |\n`;
  }
}

const js = `/* Generated from data/glossary.json by scripts/build-glossary.mjs — do not edit by hand. */\n` +
  `window.GLOSSARY_DATA = ${JSON.stringify(data.terms, null, 2)};\n`;

const outputs = [
  ['glossary.md', md],
  ['assets/glossary-data.js', js],
];
let stale = 0;
for (const [rel, content] of outputs) {
  const path = join(root, rel);
  if (check) {
    if (!existsSync(path) || readFileSync(path, 'utf8') !== content) {
      console.error(`${rel} is out of date — run: node scripts/build-glossary.mjs`);
      stale += 1;
    }
  } else {
    writeFileSync(path, content);
    console.log(`Wrote ${rel}`);
  }
}
if (check) {
  if (stale) process.exit(1);
  console.log(`Glossary outputs up to date (${data.terms.length} terms).`);
}
