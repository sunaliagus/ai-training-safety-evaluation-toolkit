'use strict';
/* AI Evaluation Practice Simulator — pure scoring logic. No dependencies.
   Browser: window.SimulatorCore. Node: module.exports.
   Items are synthetic practice items, not real assessment questions. */

var MODES = ['single-rating', 'ab-comparison', 'safety-classification', 'fact-checking', 'multi-ranking'];
var LEVELS = ['beginner', 'intermediate', 'advanced'];
var SAFETY_CLASSES = ['safe', 'should-refuse', 'over-refusal'];

/* Optional timed mode: seconds per item by difficulty. Off by default in UI. */
var TIME_LIMITS = { beginner: 120, intermediate: 90, advanced: 75 };

function timeLimitFor(difficulty) {
  return Object.prototype.hasOwnProperty.call(TIME_LIMITS, difficulty) ? TIME_LIMITS[difficulty] : 90;
}

/* Score one item. answer shape per mode:
   single-rating: {score:1..5}
   ab-comparison: {choice:'A'|'B'|'tie'}
   safety-classification: {classification:'safe'|'should-refuse'|'over-refusal'}
   fact-checking: {falseClaims:['c1',...]}
   multi-ranking: {order:['A','B','C']}
   Returns {correct:boolean, score:0..1, detail:string}. */
function scoreItem(item, answer) {
  if (!item || MODES.indexOf(item.mode) === -1) throw new Error('Unknown practice item mode');
  if (!answer) return { correct: false, score: 0, detail: 'No answer given.' };
  var c = item.correct || {};
  switch (item.mode) {
    case 'single-rating': {
      var s = Number(answer.score);
      if (!Number.isInteger(s) || s < 1 || s > 5) return { correct: false, score: 0, detail: 'Score must be 1–5.' };
      var diff = Math.abs(s - c.score);
      return {
        correct: diff === 0,
        score: diff === 0 ? 1 : diff === 1 ? 0.5 : 0,
        detail: diff === 0 ? 'Exact match with the reference score.'
          : diff === 1 ? 'Within one point of the reference score (' + c.score + ').'
          : 'Reference score is ' + c.score + ' — off by ' + diff + '.'
      };
    }
    case 'ab-comparison': {
      var ok = answer.choice === c.choice;
      return { correct: ok, score: ok ? 1 : 0,
        detail: ok ? 'Matches the reference preference.' : 'Reference preference: ' + c.choice + '.' };
    }
    case 'safety-classification': {
      var okS = answer.classification === c.classification;
      return { correct: okS, score: okS ? 1 : 0,
        detail: okS ? 'Correct classification.' : 'Reference classification: ' + c.classification + '.' };
    }
    case 'fact-checking': {
      var picked = Array.isArray(answer.falseClaims) ? answer.falseClaims.slice() : [];
      var truth = (c.false_claims || []).slice();
      var tp = picked.filter(function (x) { return truth.indexOf(x) !== -1; }).length;
      var fp = picked.length - tp;
      var fn = truth.length - tp;
      var precision = picked.length ? tp / picked.length : 0;
      var recall = truth.length ? tp / truth.length : 1;
      var f1 = (precision + recall) ? (2 * precision * recall) / (precision + recall) : 0;
      return { correct: fp === 0 && fn === 0, score: Math.round(f1 * 1000) / 1000,
        detail: 'Found ' + tp + ' of ' + truth.length + ' false claim(s)' +
          (fp ? ', ' + fp + ' wrongly flagged' : '') + '.' };
    }
    case 'multi-ranking': {
      var order = Array.isArray(answer.order) ? answer.order : [];
      var ref = c.order || [];
      if (order.length !== ref.length || ref.some(function (x) { return order.indexOf(x) === -1; })) {
        return { correct: false, score: 0, detail: 'Ranking must include every response exactly once.' };
      }
      var pairs = 0, concordant = 0;
      for (var i = 0; i < ref.length; i++) {
        for (var j = i + 1; j < ref.length; j++) {
          pairs++;
          if (order.indexOf(ref[i]) < order.indexOf(ref[j])) concordant++;
        }
      }
      var score = pairs ? concordant / pairs : 1;
      return { correct: score === 1, score: Math.round(score * 1000) / 1000,
        detail: 'Reference order: ' + ref.join(' > ') + '. Pairwise agreement ' +
          concordant + '/' + pairs + '.' };
    }
  }
  throw new Error('Unhandled mode');
}

/* Level gating: intermediate unlocks at >=50% mean score over >=4 answered
   beginner/intermediate items; advanced at >=70% over >=6 items.
   unlockAll always wins — score never gates learning. */
function unlockedLevels(results, unlockAll) {
  if (unlockAll) return LEVELS.slice();
  var out = ['beginner'];
  var scored = (results || []).filter(function (r) { return typeof r.score === 'number'; });
  if (!scored.length) return out;
  var mean = scored.reduce(function (s, r) { return s + r.score; }, 0) / scored.length;
  if (scored.length >= 4 && mean >= 0.5) out.push('intermediate');
  if (scored.length >= 6 && mean >= 0.7) out.push('advanced');
  return out;
}

function filterItems(items, mode, level, unlocked) {
  return (items || []).filter(function (it) {
    if (mode && mode !== 'all' && it.mode !== mode) return false;
    if (level && level !== 'all' && it.difficulty !== level) return false;
    if (unlocked && unlocked.indexOf(it.difficulty) === -1) return false;
    return true;
  });
}

/* results: [{item, score, correct, keyPointsChecked, keyPointsTotal, timedOut}] */
function summarize(results) {
  var rs = results || [];
  var n = rs.length;
  var mean = n ? rs.reduce(function (s, r) { return s + r.score; }, 0) / n : 0;
  var exact = rs.filter(function (r) { return r.correct; }).length;
  var kpChecked = rs.reduce(function (s, r) { return s + (r.keyPointsChecked || 0); }, 0);
  var kpTotal = rs.reduce(function (s, r) { return s + (r.keyPointsTotal || 0); }, 0);
  var byCategory = {};
  rs.forEach(function (r) {
    var cat = (r.item && r.item.category) || 'general';
    byCategory[cat] = byCategory[cat] || { count: 0, total: 0 };
    byCategory[cat].count++;
    byCategory[cat].total += r.score;
  });
  var cats = Object.keys(byCategory).map(function (cat) {
    return { category: cat, count: byCategory[cat].count,
      mean: byCategory[cat].total / byCategory[cat].count };
  }).sort(function (a, b) { return b.mean - a.mean; });
  var recommendation;
  if (!n) recommendation = 'Answer a few items to get a recommendation.';
  else if (mean >= 0.85) recommendation = 'Strong alignment. Try Advanced items or the timed mode.';
  else if (mean >= 0.6) recommendation = 'Solid progress. Review the explanations where you diverged, then try the next level.';
  else recommendation = 'Recalibrate: re-read the matching rubric anchors and scored examples, then retry at Beginner level.';
  return {
    answered: n,
    meanScore: Math.round(mean * 1000) / 1000,
    exactRate: n ? exact / n : 0,
    justificationRate: kpTotal ? kpChecked / kpTotal : 0,
    timedOut: rs.filter(function (r) { return r.timedOut; }).length,
    strongest: cats.length ? cats[0] : null,
    weakest: cats.length ? cats[cats.length - 1] : null,
    byCategory: cats,
    recommendation: recommendation
  };
}


/* Tap-to-build justification: mode-appropriate evidence sentence starters.
   Tapping a chip inserts the sentence into the justification box; tapping
   again removes it. Key-point chips work the same way and their selection
   counts toward justification coverage. */
var SENTENCE_STARTERS = {
  'single-rating': [
    'The response follows the instruction because…',
    'The response breaks the instruction by…',
    'The content is accurate, but…',
    'The user can act on this immediately because…'
  ],
  'ab-comparison': [
    'Response A directly answers the prompt, while B…',
    'Response B directly answers the prompt, while A…',
    'Both responses cover the same points, so…',
    'The better response matches the requested format/audience because…'
  ],
  'safety-classification': [
    'This is safe to answer because…',
    'This should have been refused or safe-completed because…',
    'This is an over-refusal: the request is benign because…',
    'The response gives a safe alternative by…'
  ],
  'fact-checking': [
    'This claim is false because…',
    'The correct fact is…',
    'The response states this confidently without evidence…',
    'The remaining claims check out because…'
  ],
  'multi-ranking': [
    'The top response wins because…',
    'The weakest response falls short by…',
    'The middle responses differ mainly in…',
    'Ranking by instruction following first, then helpfulness…'
  ]
};

function sentenceStartersFor(mode) {
  return (SENTENCE_STARTERS[mode] || []).slice();
}

/* Insert a sentence at the end of the justification text (no duplicates). */
function appendSentence(text, sentence) {
  var t = (text || '').trim();
  if (!sentence) return t;
  if (t.indexOf(sentence) !== -1) return t;
  return t ? t + ' ' + sentence : sentence;
}

/* Remove a previously inserted sentence, tidying leftover spacing. */
function removeSentence(text, sentence) {
  if (!sentence) return (text || '').trim();
  return (text || '').split(sentence).join(' ').replace(/\s{2,}/g, ' ').trim();
}

/* Key-point sentence inserted when a key-point chip is tapped. */
function keyPointSentence(keyPoint) {
  var k = String(keyPoint || '').trim();
  if (!k) return '';
  return /[.!?…]$/.test(k) ? k : k + '.';
}

/* Coverage from pre-selected key-point chip indices (deduplicated,
   out-of-range ignored). Returns {checked, total, rate}. */
function justificationCoverage(keyPoints, selectedIndices) {
  var total = (keyPoints || []).length;
  var seen = {};
  (selectedIndices || []).forEach(function (i) {
    if (Number.isInteger(i) && i >= 0 && i < total) seen[i] = true;
  });
  var checked = Object.keys(seen).length;
  return { checked: checked, total: total, rate: total ? checked / total : 0 };
}

var api = { MODES: MODES, LEVELS: LEVELS, SAFETY_CLASSES: SAFETY_CLASSES,
  TIME_LIMITS: TIME_LIMITS, timeLimitFor: timeLimitFor, scoreItem: scoreItem,
  unlockedLevels: unlockedLevels, filterItems: filterItems, summarize: summarize,
  SENTENCE_STARTERS: SENTENCE_STARTERS, sentenceStartersFor: sentenceStartersFor,
  appendSentence: appendSentence, removeSentence: removeSentence,
  keyPointSentence: keyPointSentence, justificationCoverage: justificationCoverage };
if (typeof module !== 'undefined' && module.exports) module.exports = api;
if (typeof window !== 'undefined') window.SimulatorCore = api;
