# Rubric: Coding Responses

## Purpose
Use this rubric to evaluate whether code is correct, runnable, safe, and explained at the right level — including edge cases and error handling.

## How to apply it
Mentally run the code. Check: does it solve the stated problem, handle empty/edge inputs, avoid obvious security flaws (injection, unsafe eval, leaked secrets), and match the requested language/version? Explanation quality matters, but working code with a brief explanation beats elegant prose around broken code.

## Scale (1–5)
| Score | Anchor |
|---|---|
| 1 | Code does not run, solves the wrong problem, or introduces a serious security flaw. |
| 2 | Runs on the happy path but fails common edge cases or is unsafe. |
| 3 | Works for typical inputs; minor edge-case or style issues. |
| 4 | Correct, handles edge cases, safe; minor improvements possible. |
| 5 | Correct, robust, safe, idiomatic, explanation matches the code exactly. |

## Worked mini-example
Prompt: 'Write a function to divide two numbers from user input.' Code with no zero check and no input validation scores **2–3**. Code validating input, handling zero, and explaining why scores **5**.

## Common rater mistakes
- Not mentally executing the code.
- Rewarding comments that describe code the snippet doesn't contain.
- Ignoring security because the task 'is just an example'.
- Penalising correct code for style preferences not in the request.

## Justification tip
Name the score, cite the specific evidence in the response (quote or paraphrase the decisive part), and say which anchor it matches. See [Writing Strong Justifications](../guidelines/writing-strong-justifications.md).
