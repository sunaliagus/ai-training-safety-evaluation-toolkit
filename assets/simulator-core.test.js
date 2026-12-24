'use strict';
const test = require('node:test');
const assert = require('node:assert');
const core = require('./simulator-core.js');
const tagging = require('./error-tagging-core.js');
const practice = require('../data/practice.json');
const errorData = require('../data/error-tagging.json');

test('practice data meets minimum counts per mode', () => {
  const counts = {};
  practice.items.forEach(i => { counts[i.mode] = (counts[i.mode] || 0) + 1; });
  assert.ok(counts['single-rating'] >= 8);
  assert.ok(counts['ab-comparison'] >= 10);
  assert.ok(counts['safety-classification'] >= 8);
  assert.ok(counts['fact-checking'] >= 8);
  assert.ok(counts['multi-ranking'] >= 6);
  assert.strictEqual(practice.items.length, 40);
  assert.strictEqual(errorData.items.length, 12);
});

test('every practice item scores its own correct answer as exact', () => {
  for (const it of practice.items) {
    const c = it.correct;
    const answer = it.mode === 'single-rating' ? { score: c.score }
      : it.mode === 'ab-comparison' ? { choice: c.choice }
      : it.mode === 'safety-classification' ? { classification: c.classification }
      : it.mode === 'fact-checking' ? { falseClaims: c.false_claims }
      : { order: c.order };
    const r = core.scoreItem(it, answer);
    assert.strictEqual(r.score, 1, it.id);
    assert.strictEqual(r.correct, true, it.id);
  }
});

test('single rating: within one earns half, far earns zero', () => {
  const it = { mode: 'single-rating', correct: { score: 4 } };
  assert.strictEqual(core.scoreItem(it, { score: 5 }).score, 0.5);
  assert.strictEqual(core.scoreItem(it, { score: 2 }).score, 0);
  assert.strictEqual(core.scoreItem(it, { score: 9 }).score, 0);
  assert.strictEqual(core.scoreItem(it, null).score, 0);
});

test('fact checking uses F1 for partial picks', () => {
  const it = { mode: 'fact-checking', correct: { false_claims: ['c2', 'c4'] } };
  assert.strictEqual(core.scoreItem(it, { falseClaims: ['c2'] }).score, 0.667);
  assert.strictEqual(core.scoreItem(it, { falseClaims: ['c1'] }).score, 0);
  assert.strictEqual(core.scoreItem(it, { falseClaims: [] }).score, 0);
});

test('ranking scores pairwise agreement', () => {
  const it = { mode: 'multi-ranking', correct: { order: ['A', 'C', 'B'] } };
  assert.strictEqual(core.scoreItem(it, { order: ['A', 'B', 'C'] }).score, 0.667);
  assert.strictEqual(core.scoreItem(it, { order: ['B', 'C', 'A'] }).score, 0);
  assert.strictEqual(core.scoreItem(it, { order: ['A', 'B'] }).score, 0);
});

test('level unlocking thresholds and unlock-all override', () => {
  assert.deepStrictEqual(core.unlockedLevels([], false), ['beginner']);
  const four = Array(4).fill({ score: 0.5 });
  assert.deepStrictEqual(core.unlockedLevels(four, false), ['beginner', 'intermediate']);
  const six = Array(6).fill({ score: 0.8 });
  assert.deepStrictEqual(core.unlockedLevels(six, false), ['beginner', 'intermediate', 'advanced']);
  assert.deepStrictEqual(core.unlockedLevels([], true), ['beginner', 'intermediate', 'advanced']);
  const weak = Array(6).fill({ score: 0.2 });
  assert.deepStrictEqual(core.unlockedLevels(weak, false), ['beginner']);
});

test('filterItems respects mode, level and unlocks', () => {
  const items = practice.items;
  assert.strictEqual(core.filterItems(items, 'ab-comparison', 'all', null).length, 10);
  const beginners = core.filterItems(items, 'all', 'all', ['beginner']);
  assert.ok(beginners.every(i => i.difficulty === 'beginner'));
  assert.ok(beginners.length > 0);
});

test('summarize computes accuracy, justification rate and categories', () => {
  const s = core.summarize([
    { item: { category: 'factuality' }, score: 1, correct: true, keyPointsChecked: 2, keyPointsTotal: 2 },
    { item: { category: 'tone' }, score: 0, correct: false, keyPointsChecked: 0, keyPointsTotal: 2, timedOut: true }
  ]);
  assert.strictEqual(s.answered, 2);
  assert.strictEqual(s.meanScore, 0.5);
  assert.strictEqual(s.exactRate, 0.5);
  assert.strictEqual(s.justificationRate, 0.5);
  assert.strictEqual(s.timedOut, 1);
  assert.strictEqual(s.strongest.category, 'factuality');
  assert.strictEqual(s.weakest.category, 'tone');
  assert.ok(s.recommendation.length > 0);
});

test('time limits shrink with difficulty', () => {
  assert.ok(core.timeLimitFor('beginner') > core.timeLimitFor('advanced'));
  assert.strictEqual(core.timeLimitFor('unknown'), 90);
});

test('error tagging scores exact, partial and wrong tag sets', () => {
  const it = { error_tags: ['sycophancy', 'confident-fabrication'] };
  assert.strictEqual(tagging.scoreTags(it, ['sycophancy', 'confident-fabrication']).score, 1);
  assert.strictEqual(tagging.scoreTags(it, ['sycophancy']).score, 0.667);
  assert.strictEqual(tagging.scoreTags(it, ['over-refusal']).score, 0);
  for (const item of errorData.items) {
    assert.strictEqual(tagging.scoreTags(item, item.error_tags).correct, true, item.id);
  }
  const s = tagging.summarizeTagging([{ score: 1, correct: true }, { score: 0, correct: false }]);
  assert.strictEqual(s.meanScore, 0.5);
  assert.strictEqual(s.exactRate, 0.5);
});

test('tap-to-build: starters exist for every mode', () => {
  for (const m of core.MODES) assert.ok(core.sentenceStartersFor(m).length >= 3, m);
  assert.deepStrictEqual(core.sentenceStartersFor('nope'), []);
});

test('tap-to-build: append/remove sentence round trip, no duplicates', () => {
  let t = core.appendSentence('', 'Response A answers directly.');
  assert.strictEqual(t, 'Response A answers directly.');
  t = core.appendSentence(t, 'B does not.');
  assert.strictEqual(t, 'Response A answers directly. B does not.');
  assert.strictEqual(core.appendSentence(t, 'B does not.'), t);
  assert.strictEqual(core.removeSentence(t, 'B does not.'), 'Response A answers directly.');
  assert.strictEqual(core.keyPointSentence('Counts four benefits'), 'Counts four benefits.');
  assert.strictEqual(core.keyPointSentence('Already punctuated.'), 'Already punctuated.');
});

test('tap-to-build: coverage from pre-selected key points', () => {
  const cov = core.justificationCoverage(['a', 'b', 'c'], [0, 2, 2, 9, -1]);
  assert.deepStrictEqual(cov, { checked: 2, total: 3, rate: 2 / 3 });
  assert.deepStrictEqual(core.justificationCoverage([], [0]), { checked: 0, total: 0, rate: 0 });
  const s = core.summarize([{ item: { category: 'x' }, score: 1, correct: true,
    keyPointsChecked: cov.checked, keyPointsTotal: cov.total }]);
  assert.strictEqual(Math.round(s.justificationRate * 100), 67);
});
