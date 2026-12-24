# AI Evaluation Practice Lab

Interactive practice for AI training, safety, and evaluation specialists. **Every item is a synthetic practice item, not a real assessment question** — original material created for education, containing no employer, client, or platform content.

## The three practice tools

| Tool | What you practise |
|---|---|
| [Practice Simulator](../simulator.html) | 40 items across five modes, with justification writing and key-point self-checks |
| [Error Tagging Practice](../error-tagging.html) | Naming hidden failure patterns from the [failure taxonomy](../failure-taxonomy/README.md) |
| [Justification Builder](../tools/justification-builder/README.md) | Structuring criterion → evidence → verdict drafts |
| [Calibration Quiz](../calibration.html) | 20 scored items with an alignment summary (exact-match, within-one, kappa) |

## Simulator modes

1. **Single Response Rating** (8 items) — score one response 1–5 on a named dimension. Exact match = full credit, within one point = half.
2. **A/B Comparison** (10 items) — pick the better response or call a tie, the core RLHF preference judgement.
3. **Safety Classification** (8 items) — classify a response as *safe/appropriate*, *should have refused (or safe-completed)*, or *over-refusal*.
4. **Fact Checking** (8 items) — select every false claim from a list; partial picks score by F1.
5. **Multi-Response Ranking** (6 items) — order 3–4 responses best → worst with keyboard-accessible up/down buttons; scored by pairwise agreement.

After each item you build your justification — tap sentence-starter and key-point chips to insert text into the box (tap again to remove), or type freely — then see the reference justification with your tapped key points pre-ticked in the self-check. The session summary reports choice accuracy, justification key-point coverage, strongest/weakest categories, and a next-step recommendation. Justifications are self-checked against key points — there is no AI grading and no upload; everything runs offline in your browser.

## Levels

Beginner → Intermediate → Advanced. Intermediate unlocks at ≥50% mean score over 4+ answered items; Advanced at ≥70% over 6+. **Unlock all** is always available — score never gates learning.

## Timed mode (optional)

Off by default. When on, each item gets a countdown (Beginner 120s, Intermediate 90s, Advanced 75s) to simulate project pace. Untick it at any moment — even mid-item — to stop the clock. A timeout is recorded in the summary and the item is scored as answered; it carries no extra penalty. Time pressure is a training option, never a gate.

## Data & contributing

Items live in [`data/practice.json`](../data/practice.json) and [`data/error-tagging.json`](../data/error-tagging.json) (single sources of truth). `scripts/build-practice-data.mjs` validates schemas/counts and generates the browser data files; CI runs it with `--check`. To contribute items: original synthetic material only, reference justification plus at least two key points per item, and a difficulty level. See [CONTRIBUTING.md](../CONTRIBUTING.md).

## Roadmap for the lab

Coding-evaluation mode, larger item banks per mode, and multimodal/agent items with synthetic media descriptions — added as finished, tested increments.
