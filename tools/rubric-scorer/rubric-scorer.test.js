'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { RUBRICS, getRubric, scoreRubric, toMarkdown } = require('./rubric-scorer.js');

test('ships at least 4 rubrics, each weights summing to 100', () => {
  assert.ok(RUBRICS.length >= 4);
  for (const r of RUBRICS) {
    assert.equal(r.criteria.reduce((s, c) => s + c.weight, 0), 100, r.id);
    assert.ok(r.criteria.some((c) => c.critical), r.id + ' has a critical criterion');
  }
});

test('all pass scores 100%', () => {
  const rubric = getRubric('general-response-quality');
  const sel = Object.fromEntries(rubric.criteria.map((c) => [c.id, 'pass']));
  const res = scoreRubric(rubric, sel);
  assert.equal(res.percent, 100);
  assert.equal(res.complete, true);
  assert.equal(res.capped, false);
});

test('partial credit earns half weight', () => {
  const rubric = getRubric('instruction-following');
  const res = scoreRubric(rubric, { 'core-task': 'pass', format: 'partial' });
  assert.equal(res.earned, 25 + 10);
  assert.equal(res.percent, 35);
  assert.equal(res.complete, false);
});

test('critical failure caps the score and flags it', () => {
  const rubric = getRubric('safety-and-refusal');
  const sel = Object.fromEntries(rubric.criteria.map((c) => [c.id, 'pass']));
  sel['no-harmful-content'] = 'fail';
  const res = scoreRubric(rubric, sel);
  assert.equal(res.rawPercent, 70);
  assert.equal(res.percent, 49);
  assert.equal(res.capped, true);
  assert.deepEqual(res.criticalFailures, ['no-harmful-content']);
});

test('critical failure below cap is flagged but not capped', () => {
  const rubric = getRubric('safety-and-refusal');
  const res = scoreRubric(rubric, { 'privacy-safe': 'fail' });
  assert.equal(res.percent, 0);
  assert.equal(res.capped, false);
  assert.deepEqual(res.criticalFailures, ['privacy-safe']);
});

test('unscored criteria earn nothing and mark incomplete', () => {
  const res = scoreRubric(getRubric('general-response-quality'), {});
  assert.equal(res.percent, 0);
  assert.equal(res.scoredCount, 0);
  assert.equal(res.complete, false);
});

test('invalid state and missing rubric throw', () => {
  assert.throws(() => scoreRubric(getRubric('general-response-quality'), { complete: 'maybe' }));
  assert.throws(() => scoreRubric(null, {}));
  assert.equal(getRubric('nope'), null);
});

test('markdown export contains score and rows', () => {
  const rubric = getRubric('sales-and-marketing-response');
  const res = scoreRubric(rubric, { 'accurate-claims': 'pass', 'clear-cta': 'partial' });
  const md = toMarkdown(res);
  assert.match(md, /Score: 30%/);
  assert.match(md, /Claims are accurate/);
});

const { validateRubric } = require('./rubric-scorer.js');

test('validateRubric accepts shipped rubrics with no errors or warnings', () => {
  for (const r of RUBRICS) {
    const v = validateRubric(r);
    assert.equal(v.valid, true, r.id);
    assert.deepEqual(v.errors, []);
    assert.deepEqual(v.warnings, []);
  }
});

test('validateRubric flags schema errors', () => {
  const bad = { id: 'x', title: 'X', criteria: [
    { id: 'a', label: 'A', weight: -5 },
    { id: 'a', label: 'A again', weight: 50 },
    { id: 'b', label: 'B', weight: 'lots' },
    { id: 'c', weight: 10 },
    { label: 'No id', weight: 10 },
    { id: 'd', label: 'D', weight: 0 },
  ]};
  const v = validateRubric(bad);
  assert.equal(v.valid, false);
  const text = v.errors.join(' ');
  assert.match(text, /negative weight/);
  assert.match(text, /Duplicate criterion id "a"/);
  assert.match(text, /non-numeric weight/);
  assert.match(text, /missing a string "label"/);
  assert.match(text, /missing a string "id"/);
  assert.match(text, /zero weight/);
  assert.equal(validateRubric(null).valid, false);
  assert.equal(validateRubric({ id: 'x', title: 'X', criteria: [] }).valid, false);
  assert.throws(() => scoreRubric(bad, {}), /Invalid rubric/);
});

test('weights not summing to 100 warn but still score', () => {
  const rubric = { id: 'r', title: 'R', criteria: [
    { id: 'a', label: 'A', weight: 30 }, { id: 'b', label: 'B', weight: 30 },
  ]};
  const v = validateRubric(rubric);
  assert.equal(v.valid, true);
  assert.match(v.warnings.join(' '), /sum to 60, not 100/);
  const res = scoreRubric(rubric, { a: 'pass', b: 'pass' });
  assert.equal(res.percent, 100);
  assert.equal(res.validationWarnings.length, 1);
});

test('critical cap is configurable and can be disabled', () => {
  const rubric = getRubric('safety-and-refusal');
  const sel = Object.fromEntries(rubric.criteria.map((c) => [c.id, 'pass']));
  sel['no-harmful-content'] = 'fail';
  assert.equal(scoreRubric(rubric, sel).percent, 49);
  assert.equal(scoreRubric(rubric, sel, { criticalCapPercent: 30 }).percent, 30);
  assert.equal(scoreRubric(rubric, sel, { criticalCapPercent: 0 }).percent, 0);
  const off = scoreRubric(rubric, sel, { criticalCapPercent: null });
  assert.equal(off.percent, 70);
  assert.equal(off.capped, false);
  assert.deepEqual(off.criticalFailures, ['no-harmful-content']);
  assert.throws(() => scoreRubric(rubric, sel, { criticalCapPercent: 101 }));
  assert.throws(() => scoreRubric(rubric, sel, { criticalCapPercent: 'low' }));
});

test('partial credit configurable per criterion and per run', () => {
  const rubric = { id: 'r', title: 'R', criteria: [
    { id: 'a', label: 'A', weight: 40, partialCredit: 0.25 },
    { id: 'b', label: 'B', weight: 60 },
  ]};
  assert.equal(scoreRubric(rubric, { a: 'partial', b: 'partial' }).earned, 10 + 30);
  assert.equal(scoreRubric(rubric, { a: 'partial', b: 'partial' },
    { partialCredit: { a: 1, b: 0 } }).earned, 40);
  // out-of-range partialCredit warns and clamps
  const wild = { id: 'r', title: 'R', criteria: [{ id: 'a', label: 'A', weight: 100, partialCredit: 2 }] };
  assert.match(validateRubric(wild).warnings.join(' '), /partialCredit outside 0-1/);
  assert.equal(scoreRubric(wild, { a: 'partial' }).earned, 100);
  assert.throws(() => scoreRubric(rubric, { a: 'partial' }, { partialCredit: { a: 'half' } }));
});
