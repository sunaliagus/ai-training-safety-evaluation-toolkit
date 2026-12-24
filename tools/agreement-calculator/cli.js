#!/usr/bin/env node
'use strict';
/* Usage: node cli.js rater1.csv rater2.csv [rater3.csv ...]
   Each file: CSV "id,score" lines, one score per line, or a JSON array. */
const fs = require('node:fs');
const { parseRatings, analyze } = require('./agreement.js');

function main(argv) {
  const files = argv.slice(2);
  if (files.length < 2) {
    console.error('Usage: node cli.js <rater1 file> <rater2 file> [more raters...]');
    process.exitCode = 1;
    return;
  }
  const sets = files.map((f) => parseRatings(fs.readFileSync(f, 'utf8')));
  const r = analyze(sets);
  console.log(`Items compared: ${r.items}`);
  console.log(`Raters: ${r.raters}`);
  console.log(`Percent agreement (all raters identical): ${(r.percentAgreement * 100).toFixed(1)}%`);
  if (r.cohensKappa !== undefined) console.log(`Cohen's kappa: ${r.cohensKappa.toFixed(3)} (${r.kappaInterpretation})`);
  if (r.fleissKappa !== undefined) console.log(`Fleiss' kappa: ${r.fleissKappa.toFixed(3)} (${r.kappaInterpretation})`);
  r.distributions.forEach((d, i) => {
    console.log(`Rater ${i + 1} distribution: ${JSON.stringify(d.counts)} mean=${d.mean.toFixed(2)}`);
    d.flags.forEach((f) => console.log(`  ⚠ ${f}`));
  });
  if (r.disagreements.length) {
    console.log('Disagreement items (largest spread first):');
    r.disagreements.forEach((d) => console.log(`  ${d.id}: scores=${d.scores.join(', ')} spread=${d.spread}`));
  } else {
    console.log('No disagreements.');
  }
}

if (require.main === module) {
  try { main(process.argv); } catch (err) { console.error(`Error: ${err.message}`); process.exitCode = 1; }
}
