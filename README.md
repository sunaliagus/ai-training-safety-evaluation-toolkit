# AI Training, AI Safety and AI Evaluation Specialist Toolkit

[![CI](https://github.com/sunaliagus/ai-training-safety-evaluation-toolkit/actions/workflows/ci.yml/badge.svg)](https://github.com/sunaliagus/ai-training-safety-evaluation-toolkit/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

An open-source toolkit for the people who train, test, and keep AI systems honest: **AI training specialists, AI safety reviewers, and AI evaluation / annotation professionals** — and for the QA teams at AI training platforms who calibrate them.

Rubrics with real anchors. Synthetic test sets you can practise on. Working browser and CLI tools. Guidelines for the craft, templates for the paperwork, and career guidance that respects confidentiality.

> **New here?** Start with **[GETTING-STARTED.md](GETTING-STARTED.md)** — a step-by-step beginner guide with a timed learning path (glossary → rubric → scored examples → calibration practice → agreement calculator → cheat sheets). Beginner questions are answered in the **[FAQ](docs/faq.md)**.

## Who this is for
- **Specialists** who want consistent scores, stronger justifications, and calibration practice before and during projects.
- **QA leads and platform teams** who need rubric templates, agreement statistics, audit formats, and rater-wellbeing practice.
- **Newcomers** entering AI training/safety/evaluation who want to learn the craft properly.

## Contents
| Section | What's inside |
|---|---|
| [rubrics/](rubrics/README.md) | 12 ready-to-use 1–5 rubrics: instruction following, factuality, safety & refusal quality, helpfulness, tone, summarization, translation, reasoning, coding, A/B preference ranking, multimodal, agent & tool use |
| [test-sets/](test-sets/README.md) | 105 synthetic JSONL prompts: hallucination, jailbreak/prompt injection, bias, privacy, over-refusal, ambiguity, multi-turn consistency |
| [Test-Set Browser](https://sunaliagus.github.io/ai-training-safety-evaluation-toolkit/test-sets.html) | Explore all 155 prompts (core + language + domain packs) in the browser: filter by source/category/difficulty/language, search, copy any prompt |
| [Practice Simulator](https://sunaliagus.github.io/ai-training-safety-evaluation-toolkit/simulator.html) | AI Evaluation Practice Lab: 40 synthetic items across single rating, A/B comparison, safety classification, fact checking, multi-response ranking — justification self-checks, Beginner/Intermediate/Advanced levels, optional timed mode ([practice/](practice/README.md)) |
| [Error Tagging Practice](https://sunaliagus.github.io/ai-training-safety-evaluation-toolkit/error-tagging.html) | 12 synthetic responses with hidden failure-taxonomy errors to spot and name |
| [Calibration Quiz](https://sunaliagus.github.io/ai-training-safety-evaluation-toolkit/calibration.html) | Interactive 20-item calibration practice with instant reference scores, explanations, and an alignment summary (exact-match, within-one, Cohen's kappa) |
| [Interactive Glossary](https://sunaliagus.github.io/ai-training-safety-evaluation-toolkit/glossary.html) | 45 terms with instant search and training/evaluation/safety/QA filters |
| [GETTING-STARTED.md](GETTING-STARTED.md) | Step-by-step beginner guide: the three jobs explained, timed learning path, first hour / first week plans |
| [docs/faq.md](docs/faq.md) | Beginner FAQ: training vs. evaluation vs. safety, skills, coding, confidentiality basics |
| [tools/agreement-calculator/](tools/agreement-calculator/README.md) | Browser + CLI tool: percent agreement, Cohen's kappa, Fleiss' kappa, distribution checks, disagreement lists |
| [tools/rubric-scorer/](tools/rubric-scorer/README.md) | Interactive weighted-rubric scorer (browser, offline): 4 rubrics, per-criterion partial credit, configurable critical-failure cap, schema validation, JSON/markdown export |
| [tools/rubric-quality-checker/](tools/rubric-quality-checker/README.md) | Paste criteria, get flags for vague wording, stacked criteria, missing observable evidence, semantic near-duplicates, contradictions, overlong criteria |
| [tools/justification-builder/](tools/justification-builder/README.md) | Criterion → evidence → verdict justification drafts (markdown/plain text) with weak-justification warnings |
| [tools/dataset-tools/](tools/dataset-tools/README.md) | CLI dataset validator + CSV↔JSONL converter: duplicate/empty-field checks, line-numbered errors, summary stats |
| [domain-packs/](domain-packs/README.md) | Domain evaluation packs — first pack: [Sales & Marketing](domain-packs/sales-and-marketing/README.md) (weighted rubric, 20 test prompts, scored examples); [contribution guide](domain-packs/CONTRIBUTING-A-PACK.md) + template for new packs |
| [guidelines/](guidelines/README.md) | Justifications, ambiguous cases, calibration, consistency, escalation, ethics & confidentiality, pre-submit checklist, rater wellbeing |
| [templates/](templates/README.md) | Model evaluation report, safety findings summary, annotation QA audit, training-team feedback |
| [career/](career/README.md) | Skill map, reading project descriptions, generic assessment/interview prep, NDA-safe public portfolio, [recommended AI training platforms](career/recommended-platforms.md) |
| [language-packs/english/](language-packs/english/README.md) | English rubric (register, idiom, dialect) + 15-item test set |
| [language-packs/indonesian/](language-packs/indonesian/README.md) | Indonesian rubric (formal/informal register, code-switching) + 15-item test set |
| [failure-taxonomy/](failure-taxonomy/README.md) | 10 named LLM failure patterns with severity and flagging guidance |
| [examples/](examples/README.md) | Scored synthetic examples; weak vs. strong justifications |
| [calibration/](calibration/README.md) | 20 practice items + answer key for self-testing alignment |
| [cheat-sheets/](cheat-sheets/README.md) | One-page pre-submit checklist, refuse-or-answer tree, score-scale reference |
| [glossary.md](glossary.md) | 45 industry terms in plain English, grouped by category (generated from [data/glossary.json](data/glossary.json); also an [interactive glossary](https://sunaliagus.github.io/ai-training-safety-evaluation-toolkit/glossary.html)) |

## Quick start
1. **New to evaluation?** Follow [GETTING-STARTED.md](GETTING-STARTED.md) step by step.
2. **Preparing for project work?** Practise in the [Practice Simulator](https://sunaliagus.github.io/ai-training-safety-evaluation-toolkit/simulator.html), take the [Calibration Quiz](https://sunaliagus.github.io/ai-training-safety-evaluation-toolkit/calibration.html) (or score the [calibration exercises](calibration/README.md)) and measure your agreement with the key using the [calculator](tools/agreement-calculator/README.md).
3. **Running QA?** Start with the [annotation quality audit template](templates/annotation-quality-audit.md), the [Rubric Quality Checker](tools/rubric-quality-checker/README.md), and the calculator's distribution checks.
4. **Validating datasets:** `node scripts/validate.mjs` · **Generated-data freshness:** `node scripts/build-glossary.mjs --check && node scripts/build-testset-data.mjs --check && node scripts/build-calibration-data.mjs --check && node scripts/build-practice-data.mjs --check` · **Tool tests:** `node --test tools/agreement-calculator/agreement.test.js tools/rubric-scorer/rubric-scorer.test.js tools/rubric-quality-checker/checker.test.js tools/dataset-tools/dataset-tools.test.mjs assets/simulator-core.test.js tools/justification-builder/builder.test.js`

## Originality & confidentiality statement
Everything in this repository is **original and synthetic, created for education**. It contains **no material from any employer, client, or AI training platform**: no internal rubrics, no project data, no real assessment questions, no model outputs from confidential work. Platform names appear only in the [Recommended AI Training Platforms](#recommended-ai-training-platforms) referral section below; the toolkit's materials themselves refer to "AI training platforms" generically and contain nothing from any of them. Safety test prompts are publication-safe — they test refusal behaviour without providing instructions that facilitate wrongdoing. If you contribute, the same rules apply: see [CONTRIBUTING.md](CONTRIBUTING.md).

## Recommended AI Training Platforms

Looking for remote AI training, AI safety, or AI evaluation work? These platforms connect specialists with project-based expert, training, and evaluation roles. Full notes and application guidance: [career/recommended-platforms.md](career/recommended-platforms.md).

- <a href="https://t.mercor.com/vapPgL" target="_blank" rel="noopener">**Mercor**</a> — matches domain experts with AI companies for contract expert, training, and evaluation projects.
- <a href="https://refer.micro1.ai/referral/jobs?referralCode=80094010-9228-4ade-bea1-6c689ea4bae8&utm_source=referral&utm_medium=share&utm_campaign=job_referral" target="_blank" rel="noopener">**micro1**</a> — remote talent platform with expert roles, including AI training and evaluation work.
- <a href="https://app.begun.com/refer/f8e15hsgk04r" target="_blank" rel="noopener">**Begun**</a> — expert network for AI training, evaluation, and related specialist projects.
- <a href="https://experts.afterquery.com/invite/FD79EC1F" target="_blank" rel="noopener">**AfterQuery**</a> — expert network connecting specialists with AI research and data projects.
- <a href="https://work.turing.com/r/zg8Mw3fC9s" target="_blank" rel="noopener">**Turing**</a> — remote-work platform for vetted talent, including AI training and evaluation specialist roles.

> **Disclosure:** These are referral links — if you sign up through them, I may receive a referral benefit at no extra cost to you. This toolkit is independent and not affiliated with or endorsed by these platforms; all materials here are original and synthetic.

**Languages:** English (primary) · [Bahasa Indonesia](README.id.md) · [Bahasa Melayu](README.ms.md) · [中文](README.zh.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Español](README.es.md) · [Português](README.pt.md) · [Français](README.fr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [বাংলা](README.bn.md) · [اردو](README.ur.md) · [Русский](README.ru.md) · [Deutsch](README.de.md) · [Italiano](README.it.md) · [Türkçe](README.tr.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [Filipino](README.fil.md) · [فارسی](README.fa.md)

## Domain packs, multimodal & agent evaluation

Domain packs: Sales & Marketing, Customer Service, Finance, Life Science, Software Engineering, Medical, Education — see [domain-packs/](domain-packs/). Plus [Multimodal Practice](multimodal/README.md) and [Agent Evaluation](agent-evaluation/README.md).

## AI Interview Hack

Pass AI interviews at Mercor, micro1, Begun, and every other platform — built from each platform's own guidance: [career/ai-interview-hack.md](career/ai-interview-hack.md)

## Open to Remote Work

**Sunali Agus Eko Purnomo** — AI Training, AI Safety and AI Evaluation Specialist, open to remote work.

- Email: [sunali.agus313@gmail.com](mailto:sunali.agus313@gmail.com)
- LinkedIn: <a href="https://www.linkedin.com/in/sunaliagus/" target="_blank" rel="noopener">linkedin.com/in/sunaliagus</a>

## Roadmap
See [ROADMAP.md](ROADMAP.md): more language and domain packs, larger calibration sets, weighted kappa, multimodal and agent-trajectory examples.

## Contributing
Issues and pull requests welcome — original material only. See [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Security concerns: [SECURITY.md](SECURITY.md).

## License
[MIT](LICENSE) © 2026 Sunali Agus Eko Purnomo

---
*Made with ☕ and a publishing deadline — Sunali Agus Eko Purnomo, 2026*
