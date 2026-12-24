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
