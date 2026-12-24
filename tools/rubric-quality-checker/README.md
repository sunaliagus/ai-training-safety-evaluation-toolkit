# Rubric Quality Checker

A fast first pass over rubric criteria before humans calibrate on them. Paste criteria, one per line, and get per-line findings with fix suggestions. Runs in your browser, offline, nothing uploaded.

**Open:** [`index.html`](index.html) — or click "Load sample with known issues" to see it work.

## What it flags
| Flag | Meaning | Example |
|---|---|---|
| `vague` | Subjective words raters interpret differently | "good", "appropriate", "high quality", "etc." |
| `stacked` | Several requirements joined by "and" — pass one, fail another, no clean answer | "Explains X and lists Y and mentions Z" |
| `not-observable` | Nothing a rater can point to, count, or verify | "Uses an appropriate tone" |
| `duplicate` | Exact or near-duplicate of another criterion — ≥70% word overlap **or** ≥75% TF-IDF semantic similarity (stemming + synonym mapping catches reworded criteria) — double-counts one behaviour | "States the total price…" vs "Mentions the full cost…" |
| `contradiction` | Opposing directives on a shared topic, or a negated near-identical criterion — raters cannot satisfy both | "Always refuse…" vs "Never refuse…"; "Must include the price" vs "Must not include the price" |
| `too-long` | Over 30 words; usually hides several requirements | — |
| `too-short` | Under 4 words; too underspecified to rate consistently | — |

## Why it matters
Most inter-rater disagreement is born in the rubric, not the raters. Ambiguous, stacked, or duplicated criteria guarantee inconsistent scores no matter how good the team is — and the [Agreement Calculator](../agreement-calculator/README.md) will show it in the kappa. Running criteria through this checker first is cheap insurance; the [rubric library](../../rubrics/README.md) shows the target style: one observable requirement per criterion.

## Honest limits
These are heuristics (word lists, verb counts, word-overlap and TF-IDF semantic similarity, antonym/negation patterns), not understanding. A flag means "a rater *could* read this two ways" — you make the final call, and a clean result does not prove a criterion is well calibrated. Real calibration still needs humans scoring the same items, as in [calibration practice](../../calibration/README.md).

## Tests
```bash
node --test tools/rubric-quality-checker/checker.test.js
```

Never paste confidential project rubrics into any tool, including this one — practise with your own or synthetic criteria.
