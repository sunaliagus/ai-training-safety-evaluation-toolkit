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
- **Pass** earns the criterion's full weight, **partial** earns half, **fail** earns zero. Click again to unscore.
- **Critical criteria** (marked in red) are deal-breakers: failing any one caps the total at **49%** and flags it, no matter how well the rest scored. A fluent answer that invents facts, leaks private data, or makes false promises must not pass overall.
- Export the result as a downloadable **JSON** file or a copyable **markdown summary** for reports and notes.

## Why weighted + critical?
Flat 1–5 scales hide *why* a response failed. Weighted criteria make priorities explicit, partial credit captures "mostly there", and critical caps encode the professional rule that some failures cannot be averaged away. The [rubric library](../../rubrics/README.md) explains the underlying 1–5 anchors; this tool is for fast, structured pass/fail assessment and training.

## Tests
```bash
node --test tools/rubric-scorer/rubric-scorer.test.js
```

Never paste confidential project material into any tool, including this one — practise with public or synthetic responses.
