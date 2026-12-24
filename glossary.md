# Glossary

Plain-English definitions for AI training, safety, and evaluation work.

| Term | Meaning |
|---|---|
| **RLHF** | Reinforcement Learning from Human Feedback — training models using human preference rankings. |
| **SFT** | Supervised Fine-Tuning — training on curated example responses. |
| **DPO** | Direct Preference Optimization — preference training without a separate reward model. |
| **Reward model** | A model trained to predict human preference scores, used to guide RLHF. |
| **Gold set** | Items with known reference answers used to measure rater accuracy. |
| **Calibration** | Aligning raters' judgment with a rubric and each other before/during a project. |
| **Inter-rater reliability** | How consistently different raters score the same items. |
| **Cohen's kappa** | Chance-corrected agreement statistic for two raters. |
| **Fleiss' kappa** | Chance-corrected agreement statistic for three or more raters. |
| **Percent agreement** | Share of items where raters gave identical scores; flattering without kappa. |
| **Adjudication** | Resolving rater disagreements, often by a senior reviewer. |
| **Annotation** | Labelling data (scores, categories, spans) for training or evaluation. |
| **Rubric** | Scoring guide defining criteria and score-level anchors. |
| **Anchor** | Description/example defining what a specific score level looks like. |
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
| **Preference ranking** | Choosing the better of two (or more) responses; core RLHF signal. |
| **Pairwise comparison** | A/B evaluation of two responses to one prompt. |
| **Central-tendency bias** | Hiding in middle scores instead of using the full scale. |
| **Straight-lining** | Giving near-identical scores regardless of item quality. |
| **Drift** | Gradual shift in a rater's standards over time. |
| **Halo effect** | One strong dimension inflating scores on others. |
| **Ground truth** | Reference answer treated as correct for measurement. |
| **Test set** | Fixed collection of prompts used to evaluate a model. |
| **JSONL** | JSON Lines format: one JSON object per line; standard for datasets. |
| **Multimodal** | Involving more than text: image, audio, video. |
| **Agent** | AI system that takes actions via tools toward a goal. |
| **Tool use** | Model calling external functions/APIs; evaluated as a trajectory. |
| **Context window** | Amount of text a model can consider at once. |
| **Temperature** | Sampling randomness setting; higher = more varied output. |
| **Token** | Unit of text a model processes (roughly a word piece). |
| **Fine-tuning** | Further training a base model on specific data. |
| **Alignment** | Shaping model behaviour toward intended values and instructions. |
| **Escalation** | Routing an item to a lead/safety channel beyond normal scoring. |
| **NDA** | Non-disclosure agreement protecting confidential project material. |
| **QA audit** | Structured review of annotation quality, agreement, and errors. |
| **Severity** | Rated impact of a failure, from low to critical. |
