# Dataset Tools: Validator + CSV/JSONL Converter

A small Node CLI for the datasets evaluators actually handle: convert between CSV and JSONL, validate before you share, and get quick summary stats. No dependencies, local files only.

## Commands

```bash
# Convert CSV -> JSONL
node tools/dataset-tools/dataset-tools.mjs convert tools/dataset-tools/sample.csv /tmp/sample.jsonl

# Convert JSONL -> CSV
node tools/dataset-tools/dataset-tools.mjs convert /tmp/sample.jsonl /tmp/sample-back.csv

# Validate (default required fields: id,prompt)
node tools/dataset-tools/dataset-tools.mjs validate /tmp/sample.jsonl

# Validate with the toolkit's full test-set schema
node tools/dataset-tools/dataset-tools.mjs validate test-sets/hallucination.jsonl \
  --required id,category,difficulty,prompt,expected_behavior,notes

# Summary stats: rows, fields, category & difficulty distribution
node tools/dataset-tools/dataset-tools.mjs stats test-sets/hallucination.jsonl
```

Exit code is non-zero when validation finds problems or conversion hits parse errors, so it drops cleanly into scripts and CI.

## What validation checks
- **Parse errors** with line numbers (invalid JSON, CSV column-count mismatches).
- **Missing/empty required fields** (configurable with `--required`).
- **Duplicate ids** — the silent dataset killer.
- **Duplicate prompt text** (case-insensitive) — duplicated items skew scores and agreement statistics.

CSV parsing handles quoted fields, embedded commas/quotes/newlines, and CRLF. Conversion preserves field order and round-trips stably (covered by tests).

## Why evaluators need this
Datasets arrive as spreadsheets and leave as JSONL; one stray duplicate or empty field can invalidate a calibration set or bias a benchmark. Validating before rating starts — and again before results are reported — is basic QA hygiene, the same discipline behind this repo's own `scripts/validate.mjs`, which checks every JSONL file in CI.

## Tests
```bash
node --test tools/dataset-tools/dataset-tools.test.mjs
```

Sample data: [`sample.csv`](sample.csv) (synthetic). Never run confidential project datasets through tools you do not control; this one is local-only and dependency-free so you can read every line.
