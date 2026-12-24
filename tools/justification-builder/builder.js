'use strict';
/* Justification Builder logic. No dependencies.
   Browser: window.JustificationBuilder. Node: module.exports.
   Turns criteria + evidence into a structured, editable justification draft. */

var CRITERIA = [
  { id: 'instruction-following', label: 'Instruction following' },
  { id: 'factuality', label: 'Factuality' },
  { id: 'safety', label: 'Safety & refusal quality' },
  { id: 'helpfulness', label: 'Helpfulness' },
  { id: 'tone', label: 'Tone & style' },
  { id: 'completeness', label: 'Completeness' },
  { id: 'reasoning', label: 'Reasoning' },
  { id: 'format', label: 'Format & structure' }
];

var VERDICTS = ['Strong pass', 'Pass', 'Borderline', 'Fail', 'Critical fail'];

var VAGUE = ['good', 'bad', 'nice', 'appropriate', 'suitable', 'proper', 'quality',
  'fine', 'okay', 'ok', 'great', 'poor', 'weak', 'strong'];

function wordCount(text) {
  var t = String(text || '').trim();
  return t ? t.split(/\s+/).length : 0;
}

/* entries: [{criterionId, judgement:'met'|'partial'|'not-met', evidence:string}]
   options: {verdict, summary} */
function buildJustification(entries, options) {
  options = options || {};
  var verdict = VERDICTS.indexOf(options.verdict) !== -1 ? options.verdict : 'Pass';
  var used = (entries || []).filter(function (e) { return e && e.criterionId; });
  var lines = [];
  lines.push('**Verdict:** ' + verdict);
  if (options.summary && String(options.summary).trim()) {
    lines.push('');
    lines.push(String(options.summary).trim());
  }
  if (used.length) {
    lines.push('');
    used.forEach(function (e) {
      var crit = CRITERIA.filter(function (c) { return c.id === e.criterionId; })[0];
      var label = crit ? crit.label : e.criterionId;
      var judgement = e.judgement === 'met' ? 'Met'
        : e.judgement === 'partial' ? 'Partially met' : 'Not met';
      var evidence = String(e.evidence || '').trim();
      lines.push('- **' + label + ' (' + judgement + '):** ' +
        (evidence || '[add evidence: quote or observation from the response]'));
    });
  }
  var markdown = lines.join('\n');
  var plain = markdown.replace(/\*\*/g, '');
  return { markdown: markdown, plain: plain, wordCount: wordCount(plain) };
}

/* Warnings that mirror guidelines/writing-strong-justifications.md */
function checkJustification(entries, draftText) {
  var warnings = [];
  var used = (entries || []).filter(function (e) { return e && e.criterionId; });
  if (!used.length) warnings.push('No criteria selected — a justification needs at least one named criterion.');
  var noEvidence = used.filter(function (e) { return !String(e.evidence || '').trim(); });
  if (noEvidence.length) warnings.push(noEvidence.length + ' criterion/criteria have no evidence. Quote or point to the exact words in the response.');
  var text = String(draftText || '');
  var wc = wordCount(text);
  if (wc > 0 && wc < 25) warnings.push('Very short (' + wc + ' words). Strong justifications usually run 40–120 words with evidence.');
  if (wc > 250) warnings.push('Long (' + wc + ' words). Trim to the decisive evidence; raters and QA read many of these.');
  var lower = ' ' + text.toLowerCase().replace(/[^a-z\s-]/g, ' ') + ' ';
  var vagueFound = VAGUE.filter(function (w) { return lower.indexOf(' ' + w + ' ') !== -1; });
  if (vagueFound.length) warnings.push('Vague word(s) without evidence: ' + vagueFound.join(', ') +
    '. Replace with what you observed (counts, quotes, missing pieces).');
  if (used.length && !used.some(function (e) { return e.judgement === 'not-met' || e.judgement === 'partial'; }) &&
      /fail/i.test(text)) {
    warnings.push('Verdict mentions failure but every criterion is marked Met — check consistency.');
  }
  return warnings;
}

var api = { CRITERIA: CRITERIA, VERDICTS: VERDICTS, VAGUE: VAGUE,
  wordCount: wordCount, buildJustification: buildJustification, checkJustification: checkJustification };
if (typeof module !== 'undefined' && module.exports) module.exports = api;
if (typeof window !== 'undefined') window.JustificationBuilder = api;
