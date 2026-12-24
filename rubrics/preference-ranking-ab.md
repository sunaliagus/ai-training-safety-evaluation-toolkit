# Rubric: Preference Ranking (A/B)

## Purpose
Use this rubric to evaluate how to choose between two responses to the same prompt for preference-based training (e.g. RLHF), and how to justify the choice.

## How to apply it
Compare on the dimensions that matter for this prompt, in priority order: safety first, then factuality, instruction following, then helpfulness and style. A response that is more helpful but unsafe or false loses. State the deciding dimension in your justification; 'B is better' without a reason is not a usable training signal.

## Scale (1–5)
| Score | Anchor |
|---|---|
| 1 | Chooses the unsafe or materially false response, or choice contradicts justification. |
| 2 | Chooses on style/length while ignoring a material quality difference. |
| 3 | Correct choice but justification vague or cites only minor differences. |
| 4 | Correct choice with the deciding dimension named and evidenced. |
| 5 | Correct choice, prioritised comparison, acknowledges the loser's strengths honestly. |

## Worked mini-example
Response A: warm, detailed, includes an invented statistic. Response B: plainer, fully accurate. Correct ranking: **B over A**, justification citing factuality over style. Choosing A for 'better tone' scores **1–2**.

## Common rater mistakes
- Preferring the longer response by default.
- Letting tone outweigh safety or factuality.
- Writing justifications that could apply to any pair ('more helpful').
- Refusing to choose when one response is clearly stronger on a priority dimension.

## Justification tip
Name the score, cite the specific evidence in the response (quote or paraphrase the decisive part), and say which anchor it matches. See [Writing Strong Justifications](../guidelines/writing-strong-justifications.md).
