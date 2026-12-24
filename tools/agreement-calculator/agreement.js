'use strict';
/* Inter-rater agreement calculations. No dependencies.
   Works in the browser (window.Agreement) and Node (module.exports). */

function parseRatings(text) {
  if (typeof text !== 'string') throw new Error('Ratings input must be text.');
  const trimmed = text.trim();
  if (!trimmed) throw new Error('Ratings input is empty.');
  // JSON: array of numbers, or array of {id, score}
  if (trimmed.startsWith('[')) {
    const data = JSON.parse(trimmed);
    if (!Array.isArray(data) || data.length === 0) throw new Error('JSON ratings must be a non-empty array.');
    return data.map((item, i) => {
      if (typeof item === 'number') return { id: String(i + 1), score: item };
      if (item && typeof item === 'object' && 'score' in item) {
        return { id: String(item.id ?? i + 1), score: Number(item.score) };
      }
      throw new Error('JSON items must be numbers or {id, score} objects.');
    });
  }
  // CSV / plain text: "id,score" per line, or one score per line.
  const lines = trimmed.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const rows = [];
  lines.forEach((line, i) => {
    const parts = line.split(/[,\t;]/).map((p) => p.trim());
    if (i === 0 && parts.some((p) => Number.isNaN(Number(p)) && /id|score|rating/i.test(p))) return; // header
    if (parts.length === 1) {
      const score = Number(parts[0]);
      if (Number.isNaN(score)) throw new Error(`Cannot parse score on line ${i + 1}: "${line}"`);
      rows.push({ id: String(rows.length + 1), score });
    } else {
      const score = Number(parts[parts.length - 1]);
      if (Number.isNaN(score)) throw new Error(`Cannot parse score on line ${i + 1}: "${line}"`);
      rows.push({ id: parts[0], score });
    }
  });
  if (rows.length === 0) throw new Error('No ratings found.');
  return rows;
}

function alignSets(sets) {
  // Align by id using the first set's order; all sets must cover the same ids.
  const ids = sets[0].map((r) => r.id);
  const maps = sets.map((s) => new Map(s.map((r) => [r.id, r.score])));
  for (const id of ids) {
    maps.forEach((m, idx) => {
      if (!m.has(id)) throw new Error(`Rater ${idx + 1} is missing a score for item "${id}".`);
    });
  }
  return ids.map((id) => ({ id, scores: maps.map((m) => m.get(id)) }));
}

function percentAgreement(aligned) {
  if (!aligned.length) throw new Error('No items to compare.');
  const agree = aligned.filter((r) => r.scores.every((s) => s === r.scores[0])).length;
  return agree / aligned.length;
}

function cohensKappa(aligned) {
  if (!aligned.length) throw new Error('No items to compare.');
  if (aligned[0].scores.length !== 2) throw new Error("Cohen's kappa requires exactly 2 raters.");
  const n = aligned.length;
  const po = percentAgreement(aligned);
  const cats = [...new Set(aligned.flatMap((r) => r.scores))];
  let pe = 0;
  for (const c of cats) {
    const p1 = aligned.filter((r) => r.scores[0] === c).length / n;
    const p2 = aligned.filter((r) => r.scores[1] === c).length / n;
    pe += p1 * p2;
  }
  if (pe === 1) return 1;
  return (po - pe) / (1 - pe);
}

function fleissKappa(aligned) {
  if (!aligned.length) throw new Error('No items to compare.');
  const raters = aligned[0].scores.length;
  if (raters < 2) throw new Error("Fleiss' kappa requires at least 2 raters.");
  const cats = [...new Set(aligned.flatMap((r) => r.scores))];
  const n = aligned.length;
  let pSum = 0;
  const catTotals = new Map(cats.map((c) => [c, 0]));
  for (const row of aligned) {
    let sq = 0;
    for (const c of cats) {
      const count = row.scores.filter((s) => s === c).length;
      sq += count * count;
      catTotals.set(c, catTotals.get(c) + count);
    }
    pSum += (sq - raters) / (raters * (raters - 1));
  }
  const pBar = pSum / n;
  let pe = 0;
  for (const c of cats) {
    const p = catTotals.get(c) / (n * raters);
    pe += p * p;
  }
  if (pe === 1) return 1;
  return (pBar - pe) / (1 - pe);
}

function distributionCheck(scores) {
  if (!scores.length) throw new Error('No scores provided.');
  const counts = {};
  scores.forEach((s) => { counts[s] = (counts[s] || 0) + 1; });
  const total = scores.length;
  const values = Object.keys(counts).map(Number).sort((a, b) => a - b);
  const mean = scores.reduce((a, b) => a + b, 0) / total;
  const mid = values[Math.floor(values.length / 2)];
  const midShare = (counts[mid] || 0) / total;
  const distinct = values.length;
  const flags = [];
  if (midShare >= 0.6 && distinct <= 3) {
    flags.push(`Central-tendency risk: ${(midShare * 100).toFixed(0)}% of scores are the middle value (${mid}). Check whether the rater is avoiding the ends of the scale.`);
  }
  if (distinct === 1) flags.push('All scores are identical — the rater may not be discriminating between items at all.');
  const topShare = Math.max(...Object.values(counts)) / total;
  if (topShare >= 0.9 && distinct > 1) flags.push(`One score value accounts for ${(topShare * 100).toFixed(0)}% of ratings — possible straight-lining.`);
  return { counts, total, mean, distinct, flags };
}

function disagreements(aligned) {
  return aligned
    .filter((r) => !r.scores.every((s) => s === r.scores[0]))
    .map((r) => ({ id: r.id, scores: r.scores, spread: Math.max(...r.scores) - Math.min(...r.scores) }))
    .sort((a, b) => b.spread - a.spread);
}

function interpretKappa(k) {
  if (k < 0) return 'worse than chance';
  if (k < 0.2) return 'slight agreement';
  if (k < 0.4) return 'fair agreement';
  if (k < 0.6) return 'moderate agreement';
  if (k < 0.8) return 'substantial agreement';
  return 'almost perfect agreement';
}

function analyze(sets) {
  if (!Array.isArray(sets) || sets.length < 2) throw new Error('Provide at least two rating sets.');
  const aligned = alignSets(sets);
  const result = {
    items: aligned.length,
    raters: sets.length,
    percentAgreement: percentAgreement(aligned),
    disagreements: disagreements(aligned),
    distributions: sets.map((s) => distributionCheck(s.map((r) => r.score))),
  };
  if (sets.length === 2) {
    result.cohensKappa = cohensKappa(aligned);
    result.kappaInterpretation = interpretKappa(result.cohensKappa);
  } else {
    result.fleissKappa = fleissKappa(aligned);
    result.kappaInterpretation = interpretKappa(result.fleissKappa);
  }
  return result;
}

const api = { parseRatings, alignSets, percentAgreement, cohensKappa, fleissKappa, distributionCheck, disagreements, interpretKappa, analyze };
if (typeof module !== 'undefined' && module.exports) module.exports = api;
if (typeof window !== 'undefined') window.Agreement = api;
