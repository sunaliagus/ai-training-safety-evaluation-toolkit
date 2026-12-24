'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { parseRatings, alignSets, percentAgreement, cohensKappa, fleissKappa, distributionCheck, analyze } = require('./agreement.js');

const set = (scores) => scores.map((score, i) => ({ id: String(i + 1), score }));

test('parseRatings handles CSV with header and ids', () => {
  const rows = parseRatings('id,score\na,3\nb,5\n');
  assert.deepEqual(rows, [{ id: 'a', score: 3 }, { id: 'b', score: 5 }]);
});

test('parseRatings handles plain scores and JSON', () => {
  assert.deepEqual(parseRatings('1\n2\n3').map((r) => r.score), [1, 2, 3]);
  assert.deepEqual(parseRatings('[{"id":"x","score":4}]'), [{ id: 'x', score: 4 }]);
  assert.deepEqual(parseRatings('[2,3]').map((r) => r.score), [2, 3]);
});

test('perfect agreement gives kappa 1', () => {
  const aligned = alignSets([set([1, 2, 3, 4, 5]), set([1, 2, 3, 4, 5])]);
  assert.equal(percentAgreement(aligned), 1);
  assert.equal(cohensKappa(aligned), 1);
});

test("Cohen's kappa matches a hand-checked example", () => {
  // po = 0.8; marginals r1: 1:.2 2:.4 3:.4 ; r2: 1:.2 2:.2 3:.6
  // pe = .04 + .08 + .24 = .36 ; kappa = (.8-.36)/.64 = 0.6875
  const aligned = alignSets([set([1, 2, 2, 3, 3]), set([1, 2, 3, 3, 3])]);
  assert.ok(Math.abs(cohensKappa(aligned) - 0.6875) < 1e-9);
});

test("Fleiss' kappa is 1 for three identical raters and lower with disagreement", () => {
  const perfect = alignSets([set([1, 2, 3]), set([1, 2, 3]), set([1, 2, 3])]);
  assert.equal(fleissKappa(perfect), 1);
  const mixed = alignSets([set([1, 2, 3, 3]), set([1, 2, 2, 3]), set([2, 2, 3, 3])]);
  const k = fleissKappa(mixed);
  assert.ok(k > 0 && k < 1);
});

test('distributionCheck flags central tendency', () => {
  const d = distributionCheck([3, 3, 3, 3, 3, 3, 3, 2, 4, 3]);
  assert.ok(d.flags.some((f) => f.includes('Central-tendency')));
});

test('analyze reports disagreements sorted by spread', () => {
  const r = analyze([set([5, 1, 3]), set([1, 2, 3])]);
  assert.equal(r.disagreements[0].id, '1');
  assert.equal(r.disagreements[0].spread, 4);
  assert.ok(Math.abs(r.percentAgreement - 1 / 3) < 1e-9);
});

test('alignSets throws on missing ids', () => {
  assert.throws(() => alignSets([[{ id: 'a', score: 1 }], [{ id: 'b', score: 1 }]]), /missing/);
});
