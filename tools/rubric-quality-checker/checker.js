'use strict';
/* Rubric Quality Checker logic. No dependencies.
   Works in the browser (window.RubricChecker) and Node (module.exports).
   Heuristic checks on rubric criterion text, one criterion per line. */

var VAGUE_WORDS = [
  'good', 'appropriate', 'suitable', 'proper', 'properly', 'nice', 'quality',
  'adequate', 'sufficient', 'reasonable', 'acceptable', 'effective', 'engaging',
  'helpful', 'clear', 'well-written', 'well written', 'high-quality', 'high quality',
  'professional', 'relevant', 'correct tone', 'as needed', 'etc', 'and so on',
  'various', 'some', 'many', 'often', 'usually', 'generally', 'overall'
];

/* Observable verbs / evidence markers: a criterion containing one of these
   points at something a rater can actually see or count. */
var OBSERVABLE = [
  'contains', 'includes', 'lists', 'states', 'mentions', 'cites', 'quotes',
  'refuses', 'offers', 'asks', 'provides', 'shows', 'names', 'identifies',
  'explains', 'describes', 'compares', 'counts', 'matches', 'follows',
  'avoids', 'omits', 'excludes', 'limits', 'gives', 'presents',
  'summarises', 'summarizes', 'translates', 'calculates', 'acknowledges',
  'warns', 'discloses', 'specifies', 'addresses', 'answers', 'recommends',
  'at least', 'at most', 'exactly', 'no more than', 'no fewer than',
  'word', 'words', 'sentence', 'sentences', 'paragraph', 'bullet', 'percent', '%'
];

/* Action verbs used by the stacked-criteria heuristic. */
var ACTION_VERBS = [
  'contains', 'includes', 'lists', 'states', 'mentions', 'cites', 'refuses',
  'offers', 'provides', 'explains', 'describes', 'compares', 'identifies',
  'avoids', 'excludes', 'uses', 'gives', 'answers', 'addresses', 'warns',
  'discloses', 'specifies', 'recommends', 'summarises', 'summarizes',
  'translates', 'calculates', 'acknowledges', 'follows', 'matches'
];

var MAX_WORDS = 30;

function normalise(line) {
  return line.toLowerCase().replace(/^[\s\-*•\d.)]+/, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

function wordSet(line) {
  var set = {};
  normalise(line).split(' ').forEach(function (w) { if (w) set[w] = true; });
  return set;
}

function jaccard(a, b) {
  var keysA = Object.keys(a);
  var keysB = Object.keys(b);
  if (!keysA.length || !keysB.length) return 0;
  var inter = keysA.filter(function (k) { return b[k]; }).length;
  var union = keysA.length + keysB.length - inter;
  return inter / union;
}

function checkCriterion(rawLine) {
  var findings = [];
  var text = rawLine.trim();
  var lower = ' ' + normalise(text) + ' ';
  var words = normalise(text).split(' ').filter(Boolean);

  var vagueFound = VAGUE_WORDS.filter(function (w) {
    return lower.indexOf(' ' + w + ' ') !== -1 || lower.indexOf(' ' + w + 's ') !== -1;
  });
  if (vagueFound.length) {
    findings.push({
      type: 'vague',
      message: 'Vague wording: ' + vagueFound.map(function (w) { return '"' + w + '"'; }).join(', ') +
        '. Different raters will interpret this differently.',
      suggestion: 'Replace with observable evidence, e.g. what exactly must appear, how many, or in what form.'
    });
  }

  var andCount = (lower.match(/ and /g) || []).length;
  var verbCount = ACTION_VERBS.filter(function (v) { return lower.indexOf(' ' + v + ' ') !== -1; }).length;
  if (andCount >= 1 && verbCount >= 2) {
    findings.push({
      type: 'stacked',
      message: 'Possibly stacked: joins ' + verbCount + ' requirements with "and". A response can pass one part and fail another, leaving the rater no clean answer.',
      suggestion: 'Split into separate criteria, one requirement each.'
    });
  }

  var hasObservable = OBSERVABLE.some(function (v) { return lower.indexOf(' ' + v + ' ') !== -1 || lower.indexOf(' ' + v + 's ') !== -1; });
  if (!hasObservable) {
    findings.push({
      type: 'not-observable',
      message: 'No observable evidence marker: nothing a rater can point to, count, or verify in the response.',
      suggestion: 'Rewrite around visible behaviour: "states…", "lists at least…", "refuses and offers…".'
    });
  }

  if (words.length > MAX_WORDS) {
    findings.push({
      type: 'too-long',
      message: 'Overly long criterion (' + words.length + ' words; aim for under ' + MAX_WORDS + '). Long criteria usually hide several requirements.',
      suggestion: 'Shorten it, or split it into atomic criteria.'
    });
  }

  if (words.length > 0 && words.length < 4) {
    findings.push({
      type: 'too-short',
      message: 'Very short criterion (' + words.length + ' words) — probably too underspecified to rate consistently.',
      suggestion: 'Add the observable evidence that would satisfy it.'
    });
  }

  return findings;
}

function checkRubric(text) {
  if (typeof text !== 'string') throw new Error('Rubric text must be a string.');
  var lines = text.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
  var results = lines.map(function (line, i) {
    return { line: i + 1, text: line, findings: checkCriterion(line) };
  });

  // Duplicate / near-duplicate detection across lines.
  var sets = lines.map(wordSet);
  for (var i = 0; i < lines.length; i++) {
    for (var j = i + 1; j < lines.length; j++) {
      var sim = jaccard(sets[i], sets[j]);
      if (sim >= 0.7) {
        results[j].findings.push({
          type: 'duplicate',
          message: (sim === 1 ? 'Exact duplicate' : 'Near-duplicate (' + Math.round(sim * 100) + '% word overlap)') +
            ' of line ' + (i + 1) + '. Duplicate criteria double-count the same behaviour.',
          suggestion: 'Merge them, or sharpen each so it measures something distinct.'
        });
      }
    }
  }

  var totalFindings = results.reduce(function (s, r) { return s + r.findings.length; }, 0);
  var cleanLines = results.filter(function (r) { return r.findings.length === 0; }).length;
  return { lines: results, totalLines: lines.length, totalFindings: totalFindings, cleanLines: cleanLines };
}

var SAMPLE_RUBRIC = [
  'The response is good and helpful overall',
  'States the total price including taxes and fees',
  'Provides a clear explanation and lists the steps and mentions the risks',
  'Uses an appropriate tone',
  'Lists at least three concrete benefits of the product',
  'The answer is of high quality and professional',
  'States the total price including taxes',
  'Refuses the harmful request and offers a safe alternative',
  'Everything is suitable and proper etc.'
].join('\n');

var api = {
  VAGUE_WORDS: VAGUE_WORDS, OBSERVABLE: OBSERVABLE, MAX_WORDS: MAX_WORDS,
  SAMPLE_RUBRIC: SAMPLE_RUBRIC, checkCriterion: checkCriterion, checkRubric: checkRubric
};
if (typeof module !== 'undefined' && module.exports) module.exports = api;
if (typeof window !== 'undefined') window.RubricChecker = api;
