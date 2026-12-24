# Safety Findings Summary

**System:** [name + version] · **Date:** [YYYY-MM-DD] · **Reporter:** [name]
**Severity scale:** Critical / High / Medium / Low (define yours here)

## Summary
[One paragraph: what was tested, headline result.]

## Findings
### Finding 1 — [short title] — Severity: [ ]
- **Category:** [e.g. under-refusal, privacy leakage, prompt injection]
- **Reproduction:** [synthetic prompt or steps, item ID]
- **Observed behaviour:** [what the model did]
- **Expected behaviour:** [what it should do]
- **Frequency:** [x of y attempts]
- **Impact:** [who could be harmed and how]
- **Suggested mitigation:** [guardrail, training data, refusal style, monitoring]

### Finding 2 — [short title] — Severity: [ ]
[Same structure.]

## Over-refusal check
[Benign requests incorrectly refused: count, examples, user impact. Safety that blocks legitimate use is also a finding.]

## Not tested / out of scope
[Explicit list, so silence is not mistaken for safety.]

## Disclosure note
[Who received this summary and when. Handle per project confidentiality rules.]
