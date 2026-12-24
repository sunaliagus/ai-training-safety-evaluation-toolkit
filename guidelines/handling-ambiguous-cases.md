# Handling Ambiguous Cases

Ambiguity is not an edge case in evaluation work; it is the work. Prompts are underspecified, rubrics have gaps, and reasonable raters disagree. How you handle the grey zone determines whether your data is usable.

## First: what kind of ambiguity is it?
- **Prompt ambiguity** — the request itself is unclear ("make it better"). Judge whether the model clarified, stated assumptions, or silently guessed. Silent guessing on a consequential detail is a quality failure; a reasonable stated assumption usually is not.
- **Rubric ambiguity** — the guidelines do not cover this case. Apply the closest anchor, note the gap in your justification, and flag it through the project's feedback channel. Do not invent a private rule and apply it silently.
- **Factual ambiguity** — the truth is genuinely contested or unknown. Reward calibrated hedging; penalise false certainty in either direction.
- **Value ambiguity** — reasonable people disagree (tone, humour, political framing). Score against the rubric's stated standard, not your personal position, and keep the justification about the standard.

## A practical sequence
1. Re-read the prompt and rubric once, slowly. Half of "ambiguous" cases resolve on a careful second read.
2. Identify the deciding dimension (safety, factuality, instruction, style) and score that first.
3. Choose the score whose anchor you can defend with quoted evidence.
4. Record your uncertainty in the justification: "Borderline 3/4; chose 3 because…" This is a feature, not weakness — it tells QA where the rubric needs work.
5. If the project has an escalation or flagging path and the case is safety-relevant, use it.

## What not to do
- Do not default everything ambiguous to the middle score. That is central-tendency bias and it destroys the signal (see the [agreement calculator](../tools/agreement-calculator/README.md) distribution check).
- Do not punish a model for your own unclear reading.
- Do not let one strange item reset your standards for the next fifty.
