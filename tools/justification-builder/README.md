# Justification Builder

Browser tool (offline, no uploads) that turns **criterion → evidence → verdict** into a structured, editable justification draft.

- Tick the criteria you judged (instruction following, factuality, safety, helpfulness, tone, completeness, reasoning, format).
- For each, mark Met / Partially met / Not met and add evidence — a quote or concrete observation from the response.
- Choose a verdict (Strong pass … Critical fail) and an optional one-line summary.
- Copy the draft as markdown or plain text, or edit it directly in the box.

Warnings mirror [writing strong justifications](../../guidelines/writing-strong-justifications.md): no criteria selected, criteria without evidence, very short/long drafts, vague words ("good", "appropriate") standing in for evidence, and verdict/criteria inconsistency.

Open `index.html` in a browser, or use the hosted version linked from the toolkit home page. Pair it with the [Practice Simulator](../../simulator.html): practise the judgement there, structure the words here.

Logic lives in `builder.js` (pure functions, tested by `builder.test.js`): `buildJustification(entries, options)`, `checkJustification(entries, draftText)`, `wordCount(text)`.
