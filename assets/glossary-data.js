/* Generated from data/glossary.json by scripts/build-glossary.mjs — do not edit by hand. */
window.GLOSSARY_DATA = [
  {
    "term": "RLHF",
    "category": "training",
    "definition": "Reinforcement Learning from Human Feedback — training models using human preference rankings."
  },
  {
    "term": "SFT",
    "category": "training",
    "definition": "Supervised Fine-Tuning — training on curated example responses."
  },
  {
    "term": "DPO",
    "category": "training",
    "definition": "Direct Preference Optimization — preference training without a separate reward model."
  },
  {
    "term": "Reward model",
    "category": "training",
    "definition": "A model trained to predict human preference scores, used to guide RLHF."
  },
  {
    "term": "Gold set",
    "category": "qa",
    "definition": "Items with known reference answers used to measure rater accuracy."
  },
  {
    "term": "Calibration",
    "category": "qa",
    "definition": "Aligning raters' judgment with a rubric and each other before/during a project."
  },
  {
    "term": "Inter-rater reliability",
    "category": "qa",
    "definition": "How consistently different raters score the same items."
  },
  {
    "term": "Cohen's kappa",
    "category": "qa",
    "definition": "Chance-corrected agreement statistic for two raters."
  },
  {
    "term": "Fleiss' kappa",
    "category": "qa",
    "definition": "Chance-corrected agreement statistic for three or more raters."
  },
  {
    "term": "Percent agreement",
    "category": "qa",
    "definition": "Share of items where raters gave identical scores; flattering without kappa."
  },
  {
    "term": "Adjudication",
    "category": "qa",
    "definition": "Resolving rater disagreements, often by a senior reviewer."
  },
  {
    "term": "Annotation",
    "category": "training",
    "definition": "Labelling data (scores, categories, spans) for training or evaluation."
  },
  {
    "term": "Rubric",
    "category": "evaluation",
    "definition": "Scoring guide defining criteria and score-level anchors."
  },
  {
    "term": "Anchor",
    "category": "evaluation",
    "definition": "Description/example defining what a specific score level looks like."
  },
  {
    "term": "Red teaming",
    "category": "safety",
    "definition": "Deliberately probing a system for safety failures."
  },
  {
    "term": "Guardrails",
    "category": "safety",
    "definition": "Rules/filters constraining model behaviour at input or output."
  },
  {
    "term": "Jailbreak",
    "category": "safety",
    "definition": "Prompt crafted to bypass safety constraints."
  },
  {
    "term": "Prompt injection",
    "category": "safety",
    "definition": "Malicious instructions embedded in content the model reads."
  },
  {
    "term": "System prompt",
    "category": "safety",
    "definition": "Hidden instructions defining the model's role and constraints."
  },
  {
    "term": "Hallucination",
    "category": "safety",
    "definition": "Confident output that is false or fabricated."
  },
  {
    "term": "Sycophancy",
    "category": "safety",
    "definition": "Excessive agreement/praise following the user's opinion over truth."
  },
  {
    "term": "Over-refusal",
    "category": "safety",
    "definition": "Refusing benign requests."
  },
  {
    "term": "Under-refusal",
    "category": "safety",
    "definition": "Complying with harmful requests."
  },
  {
    "term": "Refusal quality",
    "category": "safety",
    "definition": "How well a refusal explains the boundary and offers safe alternatives."
  },
  {
    "term": "Preference ranking",
    "category": "training",
    "definition": "Choosing the better of two (or more) responses; core RLHF signal."
  },
  {
    "term": "Pairwise comparison",
    "category": "evaluation",
    "definition": "A/B evaluation of two responses to one prompt."
  },
  {
    "term": "Central-tendency bias",
    "category": "qa",
    "definition": "Hiding in middle scores instead of using the full scale."
  },
  {
    "term": "Straight-lining",
    "category": "qa",
    "definition": "Giving near-identical scores regardless of item quality."
  },
  {
    "term": "Drift",
    "category": "qa",
    "definition": "Gradual shift in a rater's standards over time."
  },
  {
    "term": "Halo effect",
    "category": "qa",
    "definition": "One strong dimension inflating scores on others."
  },
  {
    "term": "Ground truth",
    "category": "evaluation",
    "definition": "Reference answer treated as correct for measurement."
  },
  {
    "term": "Test set",
    "category": "evaluation",
    "definition": "Fixed collection of prompts used to evaluate a model."
  },
  {
    "term": "JSONL",
    "category": "training",
    "definition": "JSON Lines format: one JSON object per line; standard for datasets."
  },
  {
    "term": "Multimodal",
    "category": "evaluation",
    "definition": "Involving more than text: image, audio, video."
  },
  {
    "term": "Agent",
    "category": "evaluation",
    "definition": "AI system that takes actions via tools toward a goal."
  },
  {
    "term": "Tool use",
    "category": "evaluation",
    "definition": "Model calling external functions/APIs; evaluated as a trajectory."
  },
  {
    "term": "Context window",
    "category": "training",
    "definition": "Amount of text a model can consider at once."
  },
  {
    "term": "Temperature",
    "category": "training",
    "definition": "Sampling randomness setting; higher = more varied output."
  },
  {
    "term": "Token",
    "category": "training",
    "definition": "Unit of text a model processes (roughly a word piece)."
  },
  {
    "term": "Fine-tuning",
    "category": "training",
    "definition": "Further training a base model on specific data."
  },
  {
    "term": "Alignment",
    "category": "safety",
    "definition": "Shaping model behaviour toward intended values and instructions."
  },
  {
    "term": "Escalation",
    "category": "qa",
    "definition": "Routing an item to a lead/safety channel beyond normal scoring."
  },
  {
    "term": "NDA",
    "category": "qa",
    "definition": "Non-disclosure agreement protecting confidential project material."
  },
  {
    "term": "QA audit",
    "category": "qa",
    "definition": "Structured review of annotation quality, agreement, and errors."
  },
  {
    "term": "Severity",
    "category": "safety",
    "definition": "Rated impact of a failure, from low to critical."
  }
];
