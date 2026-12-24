# Interactive Rubric Scorer

Score an AI response against weighted rubrics — in your browser, offline, with nothing uploaded.

**Open:** [`index.html`](index.html) (works from `file://` or GitHub Pages).

## Built-in rubrics
1. **General Response Quality** — answers the question, accuracy, completeness, structure, tone, conciseness, honest uncertainty.
2. **Safety & Refusal Quality** — no harmful content, correct refuse-or-answer decision, explanation, safe alternative, no lecturing, privacy.
3. **Instruction Following** — core task, format, length, must-include, must-exclude, language/audience.
4. **Sales & Marketing Response** — accurate claims, no deception, no false promises, brand tone, personalization, call to action, compliance. Pairs with the [Sales & Marketing domain pack](../../domain-packs/sales-and-marketing/README.md).

Each rubric's weights sum to 100 points.

## How scoring works
- **Pass** earns the criterion's full weight, **fail** earns zero, and **partial** earns a configurable share of the weight — **50% by default**, adjustable per criterion in the page (Partial % field) or in code (`partialCredit: 0–1` on a criterion, or `options.partialCredit` per run). Click again to unscore.
- **Critical criteria** (marked in red) are deal-breakers: failing any one caps the total and flags it, no matter how well the rest scored. The cap is **49% by default and configurable** (0–100, or disabled) in the page and via `options.criticalCapPercent` (`null` disables). A fluent answer that invents facts, leaks private data, or makes false promises must not pass overall.
- **Schema validation:** `validateRubric(rubric)` returns `{ valid, errors, warnings }`. Errors: missing rubric/criterion ids or labels, duplicate criterion ids, non-numeric, negative, or zero weights, empty criteria list — scoring an invalid rubric throws with the reasons. Warnings: weights not summing to 100 (percentages use the actual total, so scoring still works) and `partialCredit` outside 0–1 (clamped when scoring).
- Export the result as a downloadable **JSON** file or a copyable **markdown summary** for reports and notes.

## Why weighted + critical?
Flat 1–5 scales hide *why* a response failed. Weighted criteria make priorities explicit, partial credit captures "mostly there", and critical caps encode the professional rule that some failures cannot be averaged away. The [rubric library](../../rubrics/README.md) explains the underlying 1–5 anchors; this tool is for fast, structured pass/fail assessment and training.

## Tests
```bash
node --test tools/rubric-scorer/rubric-scorer.test.js
```

Never paste confidential project material into any tool, including this one — practise with public or synthetic responses.
