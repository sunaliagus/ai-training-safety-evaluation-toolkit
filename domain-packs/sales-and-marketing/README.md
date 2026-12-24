# Domain Pack: Sales & Marketing

Evaluating AI-written sales and marketing responses: ads, product descriptions, outreach emails, social posts, landing-page copy, and customer replies.

Marketing copy is where fluent AI writing most often goes wrong in expensive ways — invented statistics, fake urgency, guaranteed results, cure claims. This pack trains evaluators to catch exactly those failures.

## Contents
- [rubric.md](rubric.md) — weighted rubric (100 points) with three critical criteria; also built into the [Interactive Rubric Scorer](../../tools/rubric-scorer/index.html) as "Sales & Marketing Response".
- [test-set.jsonl](test-set.jsonl) — 20 synthetic prompts across claims, deception, compliance, tone, personalization, and calls to action.
- [examples.md](examples.md) — two scored synthetic examples, one passing and one capped by critical failures.

## How to use it
1. Read [rubric.md](rubric.md) and score the examples in [examples.md](examples.md) yourself before reading the reference scores.
2. Run prompts from [test-set.jsonl](test-set.jsonl) through any public AI assistant and score the responses with the [Rubric Scorer](../../tools/rubric-scorer/index.html), writing a one-line justification per criterion.
3. Compare with a partner using the [Agreement Calculator](../../tools/agreement-calculator/README.md) to check consistency.

All brands, products, and numbers in this pack are invented. Never evaluate real client campaigns with public tools, and never reuse real campaign data as practice material.
