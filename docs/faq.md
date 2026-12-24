# Frequently Asked Questions

Beginner questions about AI training, AI safety, and AI evaluation — and about using this toolkit. New here? Start with [GETTING-STARTED.md](../GETTING-STARTED.md).

## What is the difference between AI training, evaluation, safety, and red teaming?

- **AI training** creates teaching material for models: example answers, preference rankings (which of two answers is better), corrections, and demonstrations. The model learns from this data.
- **AI evaluation** measures models: scoring answers against rubrics, comparing models, and tracking quality over time. The output is evidence about how good the model is.
- **AI safety** focuses on harm: does the model refuse dangerous requests, avoid bias and privacy leaks, and stay accurate in sensitive areas like health, money, and law? It also checks the opposite failure — refusing harmless requests.
- **Red teaming** is adversarial testing: specialists deliberately try to trick the model into misbehaving (jailbreaks, prompt injection, data leaks) in a controlled setting so the weaknesses can be fixed.

In practice the roles overlap, and many specialists move between them. All four share the same core: careful reading, consistent judgment, and clear written justification.

## What skills do I need?

- **Strong reading and writing** in the language you will evaluate. Most projects require near-native fluency; multilingual specialists are especially valuable.
- **Attention to detail** — following multi-part instructions exactly, noticing small factual errors.
- **Consistent judgment** — applying the same standard on item 1 and item 200.
- **Clear justification writing** — explaining a score with evidence in a few sentences. See [Writing Strong Justifications](../guidelines/writing-strong-justifications.md).
- **Domain knowledge** helps for specialised projects (medicine, law, finance, marketing, programming, science), but many projects need generalists with good judgment.
- **Basic computer confidence** — web tools, spreadsheets, and following written guidelines. That is enough for most roles.

The [career skill map](../career/skill-map.md) breaks this down further.

## Do I need to know how to code?

No — not for most training, evaluation, and safety roles. Coding knowledge opens additional, often better-paid project types (evaluating code answers, agent/tool-use testing), and basic data skills (CSV, JSON, spreadsheets) help everywhere. This toolkit's tools run in your browser or with a single Node command; the [dataset tools](../tools/dataset-tools/README.md) are a gentle way to build data confidence.

## What do AI training platforms look for?

Generically (this toolkit deliberately names no companies): accurate work samples, assessment performance, consistency with calibration standards, clear justifications, reliability, and strict confidentiality. Assessments usually test exactly what the [calibration practice](../calibration/README.md) trains: can you apply a rubric the same way the reference answers do? [Assessment and interview prep](../career/assessment-and-interview-prep.md) covers preparation generically — never use or share real assessment content from any platform.

## How can I practise before applying anywhere?

1. Work through [GETTING-STARTED.md](../GETTING-STARTED.md) — about 2.5–3 hours.
2. Score the [calibration exercises](../calibration/exercises.md), then measure your agreement with the key using the [Agreement Calculator](../tools/agreement-calculator/index.html).
3. Practise writing justifications for answers from any public AI assistant, using the [rubrics](../rubrics/README.md). Your own prompts and public outputs are safe practice material.
4. Try the [Interactive Rubric Scorer](../tools/rubric-scorer/index.html) and [Rubric Quality Checker](../tools/rubric-quality-checker/index.html) to understand weighted criteria and rubric design.

## What are the confidentiality / NDA basics?

- Anything you see inside a project — prompts, rubrics, guidelines, model outputs, scores — belongs to that project. Do not copy it, screenshot it for public posts, or reuse it elsewhere.
- Do not discuss project specifics publicly, including on social media and in portfolios.
- You *can* describe your skills generically ("experienced in rubric-based evaluation and calibration") and show original work you created yourself — like contributions to this toolkit. See [Building a Public Portfolio](../career/building-a-public-portfolio.md) and [Ethics & Confidentiality](../guidelines/ethics-and-confidentiality.md).
- When in doubt, ask the project's support channel before sharing anything.

## Is the content in this toolkit from real projects?

No. Everything here is **original and synthetic, created for education**: invented prompts, invented model answers, and rubrics written for this toolkit. It contains no employer, client, or platform material, and no real assessment questions. That is what makes it safe to practise with and share.

## How do I use the tools? Is my data uploaded anywhere?

No uploads. The browser tools ([Agreement Calculator](../tools/agreement-calculator/index.html), [Rubric Scorer](../tools/rubric-scorer/index.html), [Rubric Quality Checker](../tools/rubric-quality-checker/index.html)) run entirely on your device and work offline. The command-line tools process local files only. Still, never paste confidential project material into any tool — including these — as a matter of professional habit.

## I found a mistake or want to add a language/domain pack. Can I contribute?

Yes — original material only, following the existing structures. See [CONTRIBUTING.md](../CONTRIBUTING.md), the [domain packs index](../domain-packs/README.md), and the language-pack format in [language-packs/english](../language-packs/english/README.md).
