'use strict';
/* Error Tagging Practice — pure scoring logic. No dependencies.
   Browser: window.ErrorTaggingCore. Node: module.exports.
   Synthetic practice items, not real assessment questions. */

function scoreTags(item, pickedTags) {
  var truth = (item && item.error_tags) || [];
  var picked = Array.isArray(pickedTags) ? pickedTags.slice() : [];
  var tp = picked.filter(function (t) { return truth.indexOf(t) !== -1; }).length;
  var fp = picked.length - tp;
  var fn = truth.length - tp;
  var precision = picked.length ? tp / picked.length : 0;
  var recall = truth.length ? tp / truth.length : 1;
  var f1 = (precision + recall) ? (2 * precision * recall) / (precision + recall) : 0;
  return {
    correct: fp === 0 && fn === 0,
    score: Math.round(f1 * 1000) / 1000,
    found: tp, missed: fn, wronglyTagged: fp,
    detail: 'Found ' + tp + ' of ' + truth.length + ' error type(s)' +
      (fp ? ', ' + fp + ' wrongly tagged' : '') + '.'
  };
}

function summarizeTagging(results) {
  var rs = results || [];
  var n = rs.length;
  var mean = n ? rs.reduce(function (s, r) { return s + r.score; }, 0) / n : 0;
  var exact = rs.filter(function (r) { return r.correct; }).length;
  return {
    answered: n,
    meanScore: Math.round(mean * 1000) / 1000,
    exactRate: n ? exact / n : 0,
    recommendation: !n ? 'Tag a few responses to get a recommendation.'
      : mean >= 0.85 ? 'Sharp error spotting. Try Advanced items in the simulator.'
      : mean >= 0.6 ? 'Good progress — re-read the taxonomy patterns you missed.'
      : 'Re-read the failure taxonomy, then retry: naming the pattern is half the skill.'
  };
}

var api = { scoreTags: scoreTags, summarizeTagging: summarizeTagging };
if (typeof module !== 'undefined' && module.exports) module.exports = api;
if (typeof window !== 'undefined') window.ErrorTaggingCore = api;
