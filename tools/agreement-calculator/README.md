# Inter-Rater Agreement Calculator

A dependency-free tool for annotation QA: how consistently are two or more raters scoring the same items?

## What it computes
- **Percent agreement** — share of items where every rater gave the identical score.
- **Cohen's kappa** (exactly 2 raters) — agreement corrected for chance.
- **Fleiss' kappa** (3+ raters) — the multi-rater generalisation.
- **Score-distribution check** per rater — flags central-tendency (hiding in the middle score), identical scores, and straight-lining.
- **Disagreement list** — items sorted by score spread, so calibration discussions start where raters diverge most.

Kappa interpretation used here: <0 worse than chance · 0–0.2 slight · 0.2–0.4 fair · 0.4–0.6 moderate · 0.6–0.8 substantial · 0.8–1 almost perfect. Treat these bands as orientation, not pass/fail gates — the right target depends on task difficulty and stakes.

## Browser version
Open [`index.html`](index.html) (or the GitHub Pages version). Paste or upload each rater's scores. Everything runs locally; no data leaves the browser.

## CLI version
```bash
node cli.js sample-rater-a.csv sample-rater-b.csv
node cli.js sample-rater-a.csv sample-rater-b.csv sample-rater-c.json   # Fleiss' kappa
```

## Input formats (per rater)
- CSV with header: `id,score` then one row per item
- Plain text: one score per line (ids assigned 1, 2, 3…)
- JSON: `[5,4,3]` or `[{"id":"item-01","score":5}, …]`

All raters must cover the same item ids; the tool errors clearly if one is missing.

## Tests
```bash
node --test agreement.test.js
```

## Why this matters
Percent agreement alone flatters raters who both live in the middle of the scale. Kappa corrects for chance agreement, and the distribution check catches the rater who gives everything a 3. Together they are the minimum QA dashboard for any human-evaluation project. See also [Calibration Before a Project](../../guidelines/calibration-before-a-project.md).
