# Contributing

Thank you for improving this toolkit. Contributions from AI training, safety, and evaluation specialists worldwide are welcome.

## Ground rules (non-negotiable)
- **Original material only.** Never contribute prompts, responses, rubrics, guidelines, data, or examples from any employer, client, or AI training platform. Synthetic examples you invent are welcome; confidential material is not, and will be removed.
- **No real assessment content.** Do not share or request any platform's assessment questions or answers.
- **Publication-safe safety content.** Test prompts must test refusal behaviour generically; never include instructions that facilitate wrongdoing.
- **No personal data.** No real names, emails, or identifying details in examples.

## Good contributions
- New rubric anchors or worked examples (synthetic).
- Additional synthetic test-set items following the schema in `test-sets/README.md`.
- Language packs for additional languages, following the English/Indonesian structure.
- Calculator improvements with tests.
- Corrections, clarity edits, and glossary terms.

## Process
1. Open an issue describing the change (or comment on an existing one).
2. Fork, branch, and make the change.
3. Run `node scripts/validate.mjs` and `node --test tools/agreement-calculator/agreement.test.js`.
4. Open a pull request using the template; explain the evaluation value of the change.

By contributing, you agree your contribution is licensed under the MIT License.
