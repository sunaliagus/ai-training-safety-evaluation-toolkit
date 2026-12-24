# Changelog

All notable changes to this project are documented here. Format follows Keep a Changelog; versions follow Semantic Versioning.

## [0.2.0] - 2026-12-23

### Added
- `GETTING-STARTED.md`: step-by-step beginner guide — AI training/evaluation/safety in plain language, timed learning path (glossary → rubric → scored examples → calibration → agreement calculator → cheat sheets), first-hour and first-week plans. Linked from README and the landing page ("New here? Start in 4 steps").
- `docs/faq.md`: beginner FAQ (training vs. evaluation vs. safety vs. red teaming, skills, coding, what platforms look for generically, practice, confidentiality/NDA basics).
- Interactive Rubric Scorer (`tools/rubric-scorer/`): browser tool, offline, 4 weighted rubrics with partial credit and critical-failure score caps, JSON download + markdown export, with tests.
- Rubric Quality Checker (`tools/rubric-quality-checker/`): browser tool flagging vague wording, stacked criteria, missing observable evidence, duplicates, and overlong criteria, with sample rubric and tests.
- Dataset tools CLI (`tools/dataset-tools/`): CSV↔JSONL converter, validator (required/empty fields, duplicate ids and prompts, line-numbered parse errors), summary stats, with sample data and tests.
- Domain packs (`domain-packs/`): pack format index plus the first pack, Sales & Marketing — weighted rubric, 20 synthetic test prompts, 2 scored examples.
- CI now runs all tool test suites; JSONL validation covers the new domain-pack test set.

## [0.1.0] - 2026-12-23

### Added
- 12 evaluation rubrics (instruction following, factuality, safety & refusal quality, helpfulness, tone & style, summarization, translation, reasoning, coding, A/B preference ranking, multimodal, agent & tool use).
- 105 synthetic test-set prompts across 7 JSONL datasets (hallucination, jailbreak/prompt injection, bias, privacy, over-refusal, ambiguous instructions, multi-turn consistency).
- Inter-rater agreement calculator: browser tool + Node CLI, percent agreement, Cohen's kappa, Fleiss' kappa, distribution checks, disagreement lists, with tests and sample data.
- 8 practitioner guidelines, including rater wellbeing and escalation.
- 4 professional templates (evaluation report, safety findings, QA audit, training-team feedback).
- Career section: skill map, reading project descriptions, generic assessment/interview prep, NDA-safe portfolio building.
- English and Indonesian language packs (rubric + 15-item test set each).
- LLM failure taxonomy (10 patterns), scored examples, weak-vs-strong justifications.
- 45-term glossary and 3 cheat sheets.
- 20-item calibration practice set with answer key.
- GitHub Pages landing page, CI (JSONL validation + calculator tests), issue/PR templates.
