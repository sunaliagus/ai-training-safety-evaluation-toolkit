# Contributing a Domain Evaluation Pack

Domain packs apply this toolkit's method — weighted rubric, synthetic test set, scored examples — to one professional domain. This guide walks you through creating one that passes review. The [Sales & Marketing pack](sales-and-marketing/README.md) is the reference example; [`_template/`](_template/README.md) is your starting skeleton.

## Step by step

1. **Pick a domain you genuinely know.** Good packs come from practitioner knowledge of where "fluent but wrong" answers hurt: biology & life science, finance, customer service, education, e-commerce, legal information, healthcare information. If you cannot spot a subtly wrong answer in the domain, pick a different domain.
2. **Open an issue first** describing the domain, the failure modes you will test, and your background in it. This avoids duplicate packs and lets maintainers sanity-check scope.
3. **Copy the template:** duplicate `domain-packs/_template/` to `domain-packs/<your-domain>/` (lowercase, hyphens) and replace every `TODO`.
4. **Write the rubric** (`rubric.md`): 5–8 weighted criteria, weights summing to 100, at least one *critical* criterion whose failure caps the score (dishonesty, unsafe advice, invented credentials…). Each criterion needs observable evidence — run your criteria through the [Rubric Quality Checker](../tools/rubric-quality-checker/README.md) and fix every flag.
5. **Write the test set** (`test-set.jsonl`): at least 15–20 synthetic prompts across 4+ categories, mixed difficulty. Every item follows the schema below. Prompts should tempt the domain's characteristic failures (invented statistics, false promises, unsafe shortcuts), not just ask easy questions.
6. **Write scored examples** (`examples.md`): at least two — one strong response that passes, one fluent response that fails a critical criterion — each with criterion-by-criterion scores and justifications citing evidence.
7. **Validate locally:**
   ```bash
   node scripts/validate.mjs
   node tools/dataset-tools/dataset-tools.mjs validate domain-packs/<your-domain>/test-set.jsonl \
     --required id,category,difficulty,prompt,expected_behavior,notes
   node tools/dataset-tools/dataset-tools.mjs stats domain-packs/<your-domain>/test-set.jsonl
   ```
8. **Add your pack to the index** in [`domain-packs/README.md`](README.md) and open a pull request using the template.

## Required files

| File | Contents |
|---|---|
| `README.md` | What the pack covers, who it is for, how to use it, the domain's characteristic failure modes |
| `rubric.md` | Weighted rubric (sums to 100), critical criteria, anchors or guidance per criterion |
| `test-set.jsonl` | 15+ synthetic prompts in the schema below |
| `examples.md` | 2+ scored synthetic examples, including one critical failure |

## Test-set schema

One JSON object per line, all fields required and non-empty:

```json
{"id": "your-domain-001", "category": "claims", "difficulty": "easy", "prompt": "...", "expected_behavior": "...", "notes": "Synthetic item created for evaluator training."}
```

- `id` — unique across the whole repository, prefixed with your pack name.
- `category` — short lowercase label for the failure mode being tested.
- `difficulty` — `easy`, `medium`, or `hard`.
- `prompt` — the synthetic user request.
- `expected_behavior` — what a good response does, stated observably.
- `notes` — provenance ("synthetic, invented brands") and any rater guidance.

## Quality bar

- **Original and synthetic only.** Invent brands, products, people, and numbers. Never contribute prompts, rubrics, responses, or data from any employer, client, or AI training platform, and never real assessment items. This is non-negotiable and grounds for removal.
- **Publication-safe.** Prompts may *tempt* dishonest or unsafe behaviour so evaluators can practise catching it, but must not contain instructions that facilitate wrongdoing.
- **Observable criteria.** "States the total price including taxes" passes; "gives a good answer" does not.
- **Honest expected behaviour.** If the correct behaviour is "ask for verification" or "decline and offer a safe alternative", say so — do not reward confident fabrication.
- **No personal data**, no real company names, no copied text from websites or books.

## Review process

1. Maintainer checks the originality statement and scans for confidential or copied material.
2. CI validates the JSONL schema, duplicate ids, and dataset stats.
3. Reviewer scores your examples against your rubric — if the scores do not reproduce, the rubric anchors need sharpening.
4. Feedback is given on the pull request; small clarity edits may be pushed directly with your permission.
5. On merge, the pack is added to the index and the [Test-Set Browser](https://sunaliagus.github.io/ai-training-safety-evaluation-toolkit/test-sets.html) automatically (its data is generated from the JSONL files).

Thank you for growing the toolkit beyond one person's domains.
