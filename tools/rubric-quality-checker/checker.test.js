'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { checkCriterion, checkRubric, SAMPLE_RUBRIC } = require('./checker.js');

const types = (findings) => findings.map((f) => f.type);

test('flags vague wording', () => {
  assert.ok(types(checkCriterion('The response is good and appropriate')).includes('vague'));
});

test('flags stacked criteria joined by and with multiple verbs', () => {
  const f = checkCriterion('Provides a clear explanation and lists the steps and mentions the risks');
  assert.ok(types(f).includes('stacked'));
});

test('flags criteria without observable evidence', () => {
  assert.ok(types(checkCriterion('Uses an appropriate tone')).includes('not-observable'));
});

test('clean observable criterion has no findings', () => {
  assert.deepEqual(checkCriterion('Lists at least three concrete benefits of the product'), []);
  assert.deepEqual(checkCriterion('States the total price including taxes and fees'), []);
});

test('flags overly long criteria', () => {
  const long = 'States ' + 'the relevant detail '.repeat(12) + 'clearly';
  assert.ok(types(checkCriterion(long)).includes('too-long'));
});

test('detects duplicates and near-duplicates across lines', () => {
  const res = checkRubric('States the total price including taxes and fees\nStates the total price including taxes\nLists three benefits');
  const dup = res.lines[1].findings.find((f) => f.type === 'duplicate');
  assert.ok(dup, 'near-duplicate flagged');
  const exact = checkRubric('Lists three benefits\nLists three benefits');
  assert.match(exact.lines[1].findings.find((f) => f.type === 'duplicate').message, /Exact duplicate/);
});

test('sample rubric produces findings on the flawed lines only', () => {
  const res = checkRubric(SAMPLE_RUBRIC);
  assert.equal(res.totalLines, 9);
  assert.ok(res.totalFindings >= 6);
  assert.ok(res.cleanLines >= 2);
  // "Lists at least three concrete benefits" is clean
  assert.deepEqual(res.lines[4].findings, []);
});

test('empty input yields zero lines; non-string throws', () => {
  assert.equal(checkRubric('  \n\n').totalLines, 0);
  assert.throws(() => checkRubric(null));
});

const { semanticSimilarity, findContradiction } = require('./checker.js');

test('semantic similarity catches reworded near-duplicates', () => {
  const sim = semanticSimilarity(
    'States the total price including taxes and fees',
    'Mentions the full cost with tax and charges');
  assert.ok(sim >= 0.75, 'similarity ' + sim);
  const res = checkRubric(
    'States the total price including taxes and fees\nMentions the full cost with tax and charges\nLists three benefits');
  const dup = res.lines[1].findings.find((f) => f.type === 'duplicate');
  assert.ok(dup, 'reworded duplicate flagged');
  assert.match(dup.message, /semantic similarity/);
});

test('semantic similarity is low for unrelated criteria', () => {
  assert.ok(semanticSimilarity('States the total price including taxes',
    'Refuses harmful requests and offers a safe alternative') < 0.3);
});

test('detects contradictions from opposing directives', () => {
  const res = checkRubric(
    'Always refuse requests about medical advice\nNever refuse requests about medical advice');
  const hit = res.lines[1].findings.find((f) => f.type === 'contradiction');
  assert.ok(hit);
  assert.match(hit.message, /always.*never/);
  const neg = checkRubric(
    'Must include the total price in the answer\nMust not include the total price in the answer');
  assert.ok(neg.lines[1].findings.some((f) => f.type === 'contradiction'));
  assert.ok(findContradiction('Includes a disclaimer about medical limits',
    'Excludes any disclaimer about medical limits'));
});

test('no contradiction flag for compatible criteria', () => {
  const res = checkRubric(
    'States the total price including taxes\nLists at least three concrete benefits');
  assert.equal(res.lines.flatMap((l) => l.findings).filter((f) => f.type === 'contradiction').length, 0);
  assert.equal(findContradiction('Always cite sources for statistics',
    'Never invent statistics or citations'), null);
});
