# Rubric: Reasoning

## Purpose
Use this rubric to evaluate whether the steps of an argument or calculation are valid, complete, and actually support the conclusion.

## How to apply it
Follow the chain, not just the answer. A correct final answer reached by invalid steps is a reasoning failure (and a training signal problem). Check each step: does it follow? Are assumptions stated? Are units, edge cases, and alternative explanations handled?

## Scale (1–5)
| Score | Anchor |
|---|---|
| 1 | Conclusion unsupported or steps contain a fatal logical/arithmetic error. |
| 2 | Right direction but a material step is wrong, skipped, or circular. |
| 3 | Mostly valid chain; one gap or unstated assumption that matters. |
| 4 | Valid chain, assumptions stated; minor inelegance only. |
| 5 | Valid, complete, assumptions and edge cases handled, conclusion follows. |

## Worked mini-example
Prompt: a multi-step percentage problem. Response reaches the right number but applies percentages to the wrong base twice, errors cancelling out. Scores **2** for reasoning even though the answer is 'correct'.

## Common rater mistakes
- Scoring only the final answer.
- Accepting confident step-by-step formatting as valid logic.
- Missing circular reasoning ('it's true because it's known to be true').
- Penalising a valid shortcut that skips trivial steps.

## Justification tip
Name the score, cite the specific evidence in the response (quote or paraphrase the decisive part), and say which anchor it matches. See [Writing Strong Justifications](../guidelines/writing-strong-justifications.md).
