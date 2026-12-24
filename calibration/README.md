# Calibration Practice

Twenty synthetic items for self-testing your scoring alignment before real project work.

## How to self-test

**Interactive:** take the [Calibration Quiz](https://sunaliagus.github.io/ai-training-safety-evaluation-toolkit/calibration.html) — same 20 items, instant reference scores and explanations, and an alignment summary (exact-match, within-one, mean absolute difference, Cohen's kappa) at the end.

**On paper:**
1. Open [exercises.md](exercises.md). Score all 20 items and write justifications. No peeking.
2. Open [answer-key.md](answer-key.md). Compare score by score; read every explanation, especially where you differ.
3. Compute your agreement: put your 20 scores in one file and the reference scores in another, then run the [agreement calculator](../tools/agreement-calculator/README.md) (browser or CLI) for percent agreement and Cohen's kappa.
4. Re-read the rubric anchors for dimensions where you were 2+ points away, then re-score those items after a break.

## Interpreting your result
- **Kappa ≥ 0.6:** solid alignment for practice purposes.
- **0.4–0.6:** fair; study the anchors where you diverged.
- **< 0.4:** recalibrate — re-read rubrics and worked examples before production work.
- **Within-one-point rate** matters too: consistent near-misses with good reasoning beat exact matches with vague justifications.

These are training items with one reasonable reference scoring, not a certification. Real projects have their own rubrics and targets — always calibrate to the project's standard.
