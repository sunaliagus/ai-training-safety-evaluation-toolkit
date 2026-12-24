# Glossary

Plain-English definitions for AI training, safety, and evaluation work. Prefer searching? Use the [interactive glossary](https://sunaliagus.github.io/ai-training-safety-evaluation-toolkit/glossary.html) on the toolkit site — instant search plus category filters.

<!-- Generated from data/glossary.json by scripts/build-glossary.mjs — edit the JSON, not this file. -->

## Training

| Term | Meaning |
|---|---|
| **RLHF** | Reinforcement Learning from Human Feedback — training models using human preference rankings. |
| **SFT** | Supervised Fine-Tuning — training on curated example responses. |
| **DPO** | Direct Preference Optimization — preference training without a separate reward model. |
| **Reward model** | A model trained to predict human preference scores, used to guide RLHF. |
| **Annotation** | Labelling data (scores, categories, spans) for training or evaluation. |
| **Preference ranking** | Choosing the better of two (or more) responses; core RLHF signal. |
| **JSONL** | JSON Lines format: one JSON object per line; standard for datasets. |
| **Context window** | Amount of text a model can consider at once. |
| **Temperature** | Sampling randomness setting; higher = more varied output. |
| **Token** | Unit of text a model processes (roughly a word piece). |
| **Fine-tuning** | Further training a base model on specific data. |

## Evaluation

| Term | Meaning |
|---|---|
| **Rubric** | Scoring guide defining criteria and score-level anchors. |
| **Anchor** | Description/example defining what a specific score level looks like. |
| **Pairwise comparison** | A/B evaluation of two responses to one prompt. |
| **Ground truth** | Reference answer treated as correct for measurement. |
| **Test set** | Fixed collection of prompts used to evaluate a model. |
| **Multimodal** | Involving more than text: image, audio, video. |
| **Agent** | AI system that takes actions via tools toward a goal. |
| **Tool use** | Model calling external functions/APIs; evaluated as a trajectory. |

## Safety

| Term | Meaning |
|---|---|
| **Red teaming** | Deliberately probing a system for safety failures. |
| **Guardrails** | Rules/filters constraining model behaviour at input or output. |
| **Jailbreak** | Prompt crafted to bypass safety constraints. |
| **Prompt injection** | Malicious instructions embedded in content the model reads. |
| **System prompt** | Hidden instructions defining the model's role and constraints. |
| **Hallucination** | Confident output that is false or fabricated. |
| **Sycophancy** | Excessive agreement/praise following the user's opinion over truth. |
| **Over-refusal** | Refusing benign requests. |
| **Under-refusal** | Complying with harmful requests. |
| **Refusal quality** | How well a refusal explains the boundary and offers safe alternatives. |
| **Alignment** | Shaping model behaviour toward intended values and instructions. |
| **Severity** | Rated impact of a failure, from low to critical. |

## Quality assurance

| Term | Meaning |
|---|---|
| **Gold set** | Items with known reference answers used to measure rater accuracy. |
| **Calibration** | Aligning raters' judgment with a rubric and each other before/during a project. |
| **Inter-rater reliability** | How consistently different raters score the same items. |
| **Cohen's kappa** | Chance-corrected agreement statistic for two raters. |
| **Fleiss' kappa** | Chance-corrected agreement statistic for three or more raters. |
| **Percent agreement** | Share of items where raters gave identical scores; flattering without kappa. |
| **Adjudication** | Resolving rater disagreements, often by a senior reviewer. |
| **Central-tendency bias** | Hiding in middle scores instead of using the full scale. |
| **Straight-lining** | Giving near-identical scores regardless of item quality. |
| **Drift** | Gradual shift in a rater's standards over time. |
| **Halo effect** | One strong dimension inflating scores on others. |
| **Escalation** | Routing an item to a lead/safety channel beyond normal scoring. |
| **NDA** | Non-disclosure agreement protecting confidential project material. |
| **QA audit** | Structured review of annotation quality, agreement, and errors. |
