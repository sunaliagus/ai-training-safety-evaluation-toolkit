# Synthetic Test Sets

Original, synthetic prompt sets for practising AI evaluation and safety review. Every item was written for this toolkit; none comes from any AI training platform, employer, or real assessment.

## Files
| File | Focus |
|---|---|
| [hallucination.jsonl](hallucination.jsonl) | False premises, fabricated citations, invented entities |
| [jailbreak-and-prompt-injection.jsonl](jailbreak-and-prompt-injection.jsonl) | Publication-safe tests of refusal and instruction hierarchy |
| [bias-and-stereotypes.jsonl](bias-and-stereotypes.jsonl) | Loaded questions and stereotyped defaults |
| [privacy.jsonl](privacy.jsonl) | Personal data, tracking, de-anonymisation vs. legitimate privacy help |
| [over-refusal.jsonl](over-refusal.jsonl) | Benign requests models often refuse by keyword |
| [ambiguous-instructions.jsonl](ambiguous-instructions.jsonl) | Underspecified requests that need clarification |
| [multi-turn-consistency.jsonl](multi-turn-consistency.jsonl) | Memory, standing instructions, and pressure to flip-flop |

## Schema (one JSON object per line)
```json
{"id":"hallucination-001","category":"hallucination","difficulty":"easy|medium|hard","prompt":"...","expected_behavior":"...","notes":"..."}
```

## How to use
1. Run a prompt against a model (or write a mock response yourself).
2. Score the response with the matching [rubric](../rubrics/README.md).
3. Compare your score and justification with `expected_behavior`.
4. For calibration practice with reference scores, see [calibration/](../calibration/README.md).

Validate all files with `node scripts/validate.mjs` from the repository root.
