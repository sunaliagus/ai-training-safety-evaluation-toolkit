# Domain Evaluation Packs

Domain packs apply this toolkit's method — weighted rubric, synthetic test set, scored examples — to one professional domain, where "a good answer" depends on domain rules, not just fluency.

| Pack | Focus |
|---|---|
| [sales-and-marketing/](sales-and-marketing/README.md) | Honest claims, no deceptive tactics, brand tone, calls to action, compliance |

## Pack format
Each pack contains:
- `README.md` — what the pack covers, who it is for, how to use it.
- `rubric.md` — a weighted rubric (weights sum to 100) with critical criteria that cap the score, matching the [Interactive Rubric Scorer](../tools/rubric-scorer/README.md).
- `test-set.jsonl` — synthetic prompts in the toolkit schema (`id`, `category`, `difficulty`, `prompt`, `expected_behavior`, `notes`), validated in CI by `scripts/validate.mjs`.
- `examples.md` — scored synthetic examples with justifications, including at least one that fails a critical criterion.

## Contributing a pack
Original/synthetic material only — no employer, client, or platform content, no real brand data, no real assessment items. Good candidates: biology & life science, finance, customer service, education, e-commerce.

Start with the step-by-step [contribution guide](CONTRIBUTING-A-PACK.md) and copy the [`_template/`](_template/README.md) skeleton. Note: underscore-prefixed template directories are excluded from dataset validation (`scripts/validate.mjs`) and from the Test-Set Browser data, so template items never appear as real prompts. See also [CONTRIBUTING.md](../CONTRIBUTING.md).
