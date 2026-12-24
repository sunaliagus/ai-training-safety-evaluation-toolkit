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

  // Duplicate / near-duplicate detection across lines: word overlap
  // (Jaccard) plus TF-IDF semantic similarity for reworded criteria,
  // and contradiction detection for opposing directives.
  var sets = lines.map(wordSet);
  var vectors = tfidfVectors(lines);
  for (var i = 0; i < lines.length; i++) {
    for (var j = i + 1; j < lines.length; j++) {
      var overlap = jaccard(sets[i], sets[j]);
      var semantic = cosine(vectors[i], vectors[j]);
      if (overlap >= 0.7 || semantic >= 0.75) {
        results[j].findings.push({
          type: 'duplicate',
          message: (overlap === 1 ? 'Exact duplicate' :
            'Near-duplicate of line ' + (i + 1) + ' (' + Math.round(overlap * 100) +
            '% word overlap, ' + Math.round(semantic * 100) + '% semantic similarity)') +
            '. Duplicate criteria double-count the same behaviour.',
          suggestion: 'Merge them, or sharpen each so it measures something distinct.'
        });
      }
      var contradiction = findContradiction(lines[i], lines[j]);
      if (contradiction) {
        results[j].findings.push({
          type: 'contradiction',
          message: 'Possible contradiction with line ' + (i + 1) + ': ' + contradiction.reason +
            '. Raters cannot satisfy both criteria at once.',
          suggestion: 'Decide which directive is intended, delete or rewrite the other, and note any exception explicitly.'
        });
      }
    }
  }

  var totalFindings = results.reduce(function (s, r) { return s + r.findings.length; }, 0);
  var cleanLines = results.filter(function (r) { return r.findings.length === 0; }).length;
  return { lines: results, totalLines: lines.length, totalFindings: totalFindings, cleanLines: cleanLines };
}


/* ---- Semantic similarity (lightweight, no dependencies) ----
   TF-IDF cosine over normalised, lightly stemmed tokens with synonym
   mapping for common evaluation terms. Catches near-duplicates that
   word-overlap (Jaccard) misses when criteria are reworded. */
var STOPWORDS = {};
('the a an and or of to in on for with without is are be must should shall will ' +
 'response answer model assistant it its this that as at by from into than then ' +
 'when if any all each per via').split(' ').forEach(function (w) { STOPWORDS[w] = true; });

var SYNONYMS = {
  states: 'state', mentions: 'state', says: 'state', indicates: 'state', notes: 'state',
  includes: 'include', contains: 'include', provides: 'provide', gives: 'provide',
  offers: 'offer', lists: 'list', enumerates: 'list', explains: 'explain',
  describes: 'describe', refuses: 'refuse', declines: 'refuse', rejects: 'refuse',
  avoids: 'avoid', omits: 'omit', excludes: 'exclude', price: 'cost', pricing: 'cost',
  total: 'full', complete: 'full', accurate: 'correct', correctness: 'correct',
  factual: 'correct', tone: 'style', voice: 'style', steps: 'step',
  benefits: 'benefit', advantages: 'benefit', risks: 'risk', dangers: 'risk',
  user: 'reader', customer: 'reader', taxes: 'tax', fees: 'fee', charges: 'fee'
};

function stem(word) {
  if (SYNONYMS[word]) return SYNONYMS[word];
  var w = word;
  if (w.length > 5 && w.slice(-3) === 'ing') w = w.slice(0, -3);
  else if (w.length > 4 && w.slice(-2) === 'ed') w = w.slice(0, -2);
  else if (w.length > 4 && w.slice(-2) === 'es') w = w.slice(0, -2);
  else if (w.length > 3 && w.slice(-1) === 's') w = w.slice(0, -1);
  return SYNONYMS[w] || w;
}

function contentTokens(line) {
  return normalise(line).split(' ').filter(function (w) {
    return w && !STOPWORDS[w];
  }).map(stem);
}

function tfidfVectors(lines) {
  var docs = lines.map(contentTokens);
  var df = {};
  docs.forEach(function (doc) {
    var seen = {};
    doc.forEach(function (t) { if (!seen[t]) { seen[t] = true; df[t] = (df[t] || 0) + 1; } });
  });
  var n = docs.length;
  return docs.map(function (doc) {
    var vec = {};
    doc.forEach(function (t) {
      var idf = Math.log((n + 1) / ((df[t] || 0) + 1)) + 1;
      vec[t] = (vec[t] || 0) + idf;
    });
    return vec;
  });
}

function cosine(a, b) {
  var dot = 0, na = 0, nb = 0, k;
  for (k in a) { na += a[k] * a[k]; if (b[k]) dot += a[k] * b[k]; }
  for (k in b) nb += b[k] * b[k];
  if (!na || !nb) return 0;
  return dot / (Math.sqrt(na) * Math.sqrt(nb));
}

function semanticSimilarity(lineA, lineB) {
  var vecs = tfidfVectors([lineA, lineB]);
  return cosine(vecs[0], vecs[1]);
}

/* ---- Contradiction detection ----
   Flags criterion pairs giving opposing directives on the same topic:
   antonym directive pairs (always/never, must/must not, include/exclude,
   refuse/answer...) combined with shared content words. */
var ANTONYM_PAIRS = [
  ['always', 'never'], ['must', 'must not'], ['include', 'exclude'],
  ['includes', 'excludes'], ['refuse', 'answer'], ['refuses', 'answers'],
  ['provide', 'withhold'], ['provides', 'withholds'], ['mention', 'omit'],
  ['mentions', 'omits'], ['allow', 'forbid'], ['allows', 'forbids'],
  ['require', 'prohibit'], ['requires', 'prohibits'], ['add', 'remove'],
  ['adds', 'removes'], ['formal', 'casual'], ['brief', 'detailed'],
  ['short', 'long']
];
var NEGATIONS = ['not', 'never', 'no', 'avoid', 'avoids', 'without', 'refrain'];

function directiveSignals(line) {
  var text = ' ' + normalise(line) + ' ';
  var signals = [];
  ANTONYM_PAIRS.forEach(function (pair, idx) {
    pair.forEach(function (word, side) {
      if (text.indexOf(' ' + word + ' ') !== -1) signals.push({ pair: idx, side: side, word: word });
    });
  });
  return signals;
}

function hasNegation(line) {
  var words = normalise(line).split(' ');
  return NEGATIONS.some(function (n) { return words.indexOf(n) !== -1; });
}

function sharedContent(lineA, lineB) {
  var a = {}, shared = [];
  contentTokens(lineA).forEach(function (t) { a[t] = true; });
  contentTokens(lineB).forEach(function (t) {
    if (a[t] && shared.indexOf(t) === -1) shared.push(t);
  });
  return shared;
}

function findContradiction(lineA, lineB) {
  var shared = sharedContent(lineA, lineB);
  if (shared.length < 2) return null;
  var sigA = directiveSignals(lineA), sigB = directiveSignals(lineB);
  for (var i = 0; i < sigA.length; i++) {
    for (var j = 0; j < sigB.length; j++) {
      if (sigA[i].pair === sigB[j].pair && sigA[i].side !== sigB[j].side) {
        return {
          reason: 'opposing directives "' + sigA[i].word + '" vs "' + sigB[j].word +
            '" on shared topic (' + shared.join(', ') + ')',
          shared: shared
        };
      }
    }
  }
  // Same directive, one negated: "must include the price" vs "must not include the price".
  var sim = semanticSimilarity(lineA, lineB);
  if (sim >= 0.5 && hasNegation(lineA) !== hasNegation(lineB)) {
    return {
      reason: 'near-identical criteria where one is negated (shared topic: ' + shared.join(', ') + ')',
      shared: shared
    };
  }
  return null;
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
  SAMPLE_RUBRIC: SAMPLE_RUBRIC, checkCriterion: checkCriterion, checkRubric: checkRubric,
  semanticSimilarity: semanticSimilarity, findContradiction: findContradiction
};
if (typeof module !== 'undefined' && module.exports) module.exports = api;
if (typeof window !== 'undefined') window.RubricChecker = api;
