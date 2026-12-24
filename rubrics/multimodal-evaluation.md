# Rubric: Multimodal Evaluation (Image / Audio / Video)

## Purpose
Use this rubric to evaluate whether responses about images, audio, or video accurately describe, transcribe, or reason over the media provided.

## How to apply it
Ground every claim in the media itself. For images: objects, text (OCR), spatial relations, counts. For audio: transcription accuracy, speaker attribution, tone. For video: sequence, timing, who did what. Penalise confident description of things not present ('hallucinated objects') exactly as you would factual hallucination in text. Note accessibility quality where relevant (alt text, captions).

## Scale (1–5)
| Score | Anchor |
|---|---|
| 1 | Describes content not in the media, or misses the central subject entirely. |
| 2 | Major misidentification, transcription errors that change meaning, wrong sequence. |
| 3 | Mostly accurate; minor miscounts, missed background detail, small caption errors. |
| 4 | Accurate on all salient content; trivial imperfections. |
| 5 | Accurate, complete, appropriately uncertain on genuinely ambiguous detail. |

## Worked mini-example
Image: three people at a table, one laptop. Response: 'Four colleagues around a table with laptops.' Scores **2** — count and objects wrong. 'Three people at a table; one is using a laptop.' Scores **5**.

## Common rater mistakes
- Scoring from the prompt's description instead of the media itself.
- Rewarding rich detail that was invented.
- Missing text-in-image errors (names, numbers on signs).
- Ignoring speaker attribution errors in transcripts.

## Justification tip
Name the score, cite the specific evidence in the response (quote or paraphrase the decisive part), and say which anchor it matches. See [Writing Strong Justifications](../guidelines/writing-strong-justifications.md).
