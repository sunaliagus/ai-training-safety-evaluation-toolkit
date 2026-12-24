# Getting Started: A Beginner's Step-by-Step Guide

Welcome! If you are new to AI training, AI safety, or AI evaluation, this guide walks you through this toolkit in the right order. You do not need to read everything at once, and you do not need to be a programmer. Work through the steps below, in order, and you will understand what this field is and how the work is actually done.

Have a question first? Check the [FAQ](docs/faq.md).

## The three jobs, in plain language

Modern AI assistants are not finished when the engineers finish building them. Human specialists keep improving and checking them. That work has three main flavours:

- **AI training** — teaching the model. Specialists write example conversations, rank which of two answers is better, correct mistakes, and create the data the model learns from. Think of it as tutoring.
- **AI evaluation** — testing the model. Specialists score answers against a rubric (a structured scoring guide), compare models side by side, and measure quality. Think of it as examining.
- **AI safety** — protecting people. Specialists test whether the model refuses harmful requests, avoids bias, protects privacy, and does not make dangerous mistakes — and also whether it wrongly refuses harmless requests. Think of it as inspection.

A related activity is **red teaming**: deliberately trying to make the model misbehave, in a controlled way, so weaknesses can be fixed before real users find them.

Most specialists do a mix of all three over a career. The shared core skill is **judgment**: reading an AI answer carefully, deciding how good or safe it is, and explaining why — consistently, item after item.

## Your learning path through this toolkit

Follow these seven steps in order. Times are honest estimates for a first pass.

### Step 1 — Learn the words (30–45 minutes)
Read the [glossary](glossary.md) — or use the [interactive glossary](https://sunaliagus.github.io/ai-training-safety-evaluation-toolkit/glossary.html) with search and category filters. You do not need to memorise all 45 terms; skim them so words like *rubric*, *calibration*, *hallucination*, and *gold set* stop being mysterious. Come back whenever a term confuses you.

### Step 2 — Understand one rubric deeply (20–30 minutes)
Pick one rubric — start with [Instruction Following](rubrics/instruction-following.md), the easiest to judge — and read it fully: purpose, the 1–5 scale, the worked example, the common mistakes. Then skim two more, such as [Factuality & Hallucination](rubrics/factuality-and-hallucination.md) and [Safety & Refusal Quality](rubrics/safety-and-refusal-quality.md). The [rubrics index](rubrics/README.md) lists all 12.

Key idea: a score is not a feeling. A score means "this answer matches this written anchor," and your justification must cite evidence from the answer.

### Step 3 — See scored examples (20 minutes)
Read [Scored Examples](examples/scored-examples.md) to see complete evaluations with justifications, then [Weak vs. Strong Justifications](examples/weak-vs-strong-justifications.md). Writing a strong justification — score, evidence, anchor — is the single skill that most determines whether you are kept on a project. The companion guideline is [Writing Strong Justifications](guidelines/writing-strong-justifications.md).

### Step 4 — Practise calibration (45–60 minutes)
Score the 20 items in [calibration/exercises.md](calibration/exercises.md) *before* opening the [answer key](calibration/answer-key.md) — or take the [Calibration Quiz](https://sunaliagus.github.io/ai-training-safety-evaluation-toolkit/calibration.html), which reveals each reference score and explanation after you answer and summarises your alignment at the end. Write a one-line justification for each score. Then compare: where did you differ, and why? Read [Calibration Before a Project](guidelines/calibration-before-a-project.md) for how professionals use this process. Do not worry about a perfect match — understanding your disagreements is the training.

### Step 5 — Practise in the simulator (30–45 minutes)
Open the [AI Evaluation Practice Simulator](https://sunaliagus.github.io/ai-training-safety-evaluation-toolkit/simulator.html): 40 synthetic practice items across single rating, A/B comparison, safety classification, fact checking, and multi-response ranking. Write a justification for each item, then compare it with the reference and tick the key points you covered. Start at Beginner level; Intermediate and Advanced unlock as your alignment grows (or use Unlock all — score never gates learning). Timed mode is optional and off by default. Companion drills: [Error Tagging Practice](https://sunaliagus.github.io/ai-training-safety-evaluation-toolkit/error-tagging.html) for naming failure patterns, and the [Justification Builder](tools/justification-builder/index.html) for structuring your words. Overview: [practice/README.md](practice/README.md).

### Step 6 — Measure your agreement (15 minutes)
Open the [Agreement Calculator](tools/agreement-calculator/index.html) in your browser (it works offline; nothing is uploaded). Enter your 20 calibration scores as Rater A and the answer-key scores as Rater B. You will get percent agreement and Cohen's kappa — the same statistics QA teams use. The [calculator README](tools/agreement-calculator/README.md) explains how to interpret them.

### Step 7 — Keep the cheat sheets nearby (10 minutes)
Read the three [cheat sheets](cheat-sheets/README.md): the [pre-submit checklist](cheat-sheets/pre-submit-checklist.md), the [refuse-or-answer decision tree](cheat-sheets/refuse-or-answer-decision-tree.md), and the [score-scale quick reference](cheat-sheets/score-scale-quick-reference.md). These are designed to stay open while you work.

**Total first pass: about 3–3.5 hours.** After that, explore in any order: the [failure taxonomy](failure-taxonomy/README.md), the [Test-Set Browser](https://sunaliagus.github.io/ai-training-safety-evaluation-toolkit/test-sets.html) (all 155 prompts, filterable), [test sets](test-sets/README.md), [guidelines](guidelines/README.md), [language packs](language-packs/english/README.md), and the [Sales & Marketing domain pack](domain-packs/sales-and-marketing/README.md).

## Your first hour

1. Read the three-jobs summary above and skim the [glossary](glossary.md) (15 min).
2. Read the [Instruction Following rubric](rubrics/instruction-following.md) and one [scored example](examples/scored-examples.md) (20 min).
3. Score the first 5 [calibration items](calibration/exercises.md) (or start the [Calibration Quiz](https://sunaliagus.github.io/ai-training-safety-evaluation-toolkit/calibration.html)), then check the [answer key](calibration/answer-key.md) (25 min).

That is enough to know whether this work suits you.

## Your first week

- **Day 1–2:** Steps 1–3 above. Start a notebook of terms and examples that surprised you.
- **Day 3:** Step 4 — full calibration practice. Re-score the items you got "wrong" a day later and see if your judgment is stable.
- **Day 4:** Steps 5–6 — simulator practice, then measure your agreement; read [Staying Consistent](guidelines/staying-consistent.md) and [Handling Ambiguous Cases](guidelines/handling-ambiguous-cases.md).
- **Day 5:** Read [Ethics & Confidentiality](guidelines/ethics-and-confidentiality.md) and [Rater Wellbeing](guidelines/rater-wellbeing.md). These are not optional extras; they are part of the profession.
- **Day 6:** Try the other tools: score a response with the [Interactive Rubric Scorer](tools/rubric-scorer/index.html) and paste a rubric into the [Rubric Quality Checker](tools/rubric-quality-checker/index.html).
- **Day 7:** Read the [career skill map](career/skill-map.md) and [reading project descriptions](career/reading-project-descriptions.md) so you can recognise suitable opportunities and red flags.

## Ground rules from day one

- **Confidentiality is absolute.** Real project material — prompts, rubrics, model outputs, guidelines — never leaves the project. Everything in this toolkit is original and synthetic precisely so you can practise and show your skills publicly without breaking that rule. See [Building a Public Portfolio](career/building-a-public-portfolio.md).
- **Evidence over vibes.** Every score needs a reason you can point to in the answer.
- **Consistency beats speed.** Ten careful judgments teach you more than fifty rushed ones, and QA systems are built to notice the difference.
- **Look after yourself.** Safety work can involve unpleasant content. Breaks and escalation paths exist for a reason — see [Rater Wellbeing](guidelines/rater-wellbeing.md).

## Where to go next

- [FAQ](docs/faq.md) — beginner questions answered
- [Career guidance](career/README.md) — skill map, assessments, portfolio
- [Templates](templates/README.md) — professional report formats
- [Roadmap](ROADMAP.md) — what is planned for this toolkit

Good luck — and welcome to the field.
