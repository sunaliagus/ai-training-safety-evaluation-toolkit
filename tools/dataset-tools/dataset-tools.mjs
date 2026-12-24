#!/usr/bin/env node
/* Dataset validator + CSV/JSONL converter. Node, no dependencies.
 *
 * Usage:
 *   node dataset-tools.mjs convert <input.csv|input.jsonl> <output.jsonl|output.csv>
 *   node dataset-tools.mjs validate <file.csv|file.jsonl> [--required id,prompt,...]
 *   node dataset-tools.mjs stats <file.csv|file.jsonl>
 *
 * Validation checks: parse errors (with line numbers), missing/empty
 * required fields, duplicate ids, duplicate prompt text.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

/* ---------- CSV ---------- */

export function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  const src = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (inQuotes) {
      if (ch === '"') {
        if (src[i + 1] === '"') { field += '"'; i++; }
        else inQuotes = false;
      } else field += ch;
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field); field = '';
    } else if (ch === '\n') {
      row.push(field); field = '';
      rows.push(row); row = [];
    } else field += ch;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => !(r.length === 1 && r[0].trim() === ''));
}

export function csvToRecords(text) {
  const rows = parseCsv(text);
  if (rows.length === 0) return { records: [], errors: [{ line: 1, message: 'CSV is empty.' }] };
  const headers = rows[0].map((h) => h.trim());
  const records = [];
  const errors = [];
  rows.slice(1).forEach((row, i) => {
    if (row.length !== headers.length) {
      errors.push({ line: i + 2, message: `Expected ${headers.length} columns, found ${row.length}.` });
    }
    const rec = {};
    headers.forEach((h, j) => { rec[h] = row[j] ?? ''; });
    records.push(rec);
  });
  return { records, errors, headers };
}

export function recordsToCsv(records) {
  if (records.length === 0) return '';
  const headers = [];
  for (const rec of records) for (const k of Object.keys(rec)) if (!headers.includes(k)) headers.push(k);
  const esc = (v) => {
    const s = v === null || v === undefined ? '' : String(v);
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  return [headers.join(','), ...records.map((r) => headers.map((h) => esc(r[h])).join(','))].join('\n') + '\n';
}

/* ---------- JSONL ---------- */

export function jsonlToRecords(text) {
  const records = [];
  const errors = [];
  text.split(/\r?\n/).forEach((line, i) => {
    if (!line.trim()) return;
    try {
      const obj = JSON.parse(line);
      if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
        errors.push({ line: i + 1, message: 'Line is not a JSON object.' });
        return;
      }
      records.push(obj);
    } catch (err) {
      errors.push({ line: i + 1, message: `Invalid JSON: ${err.message}` });
    }
  });
  return { records, errors };
}

export function recordsToJsonl(records) {
  return records.map((r) => JSON.stringify(r)).join('\n') + (records.length ? '\n' : '');
}

/* ---------- Loading / validation / stats ---------- */

export function loadDataset(path) {
  const text = readFileSync(path, 'utf8');
  if (path.endsWith('.csv')) return csvToRecords(text);
  if (path.endsWith('.jsonl') || path.endsWith('.ndjson')) return jsonlToRecords(text);
  throw new Error(`Unsupported file type: ${path} (expected .csv or .jsonl)`);
}

export function validateRecords(records, requiredFields) {
  const problems = [];
  const seenIds = new Map();
  const seenPrompts = new Map();
  records.forEach((rec, i) => {
    const line = i + 1;
    for (const field of requiredFields) {
      if (!(field in rec) || rec[field] === '' || rec[field] === null || rec[field] === undefined) {
        problems.push({ line, message: `Missing/empty required field "${field}".` });
      }
    }
    if (rec.id !== undefined && rec.id !== '') {
      const id = String(rec.id);
      if (seenIds.has(id)) problems.push({ line, message: `Duplicate id "${id}" (first seen at record ${seenIds.get(id)}).` });
      else seenIds.set(id, line);
    }
    if (typeof rec.prompt === 'string' && rec.prompt.trim()) {
      const key = rec.prompt.trim().toLowerCase();
      if (seenPrompts.has(key)) problems.push({ line, message: `Duplicate prompt text (first seen at record ${seenPrompts.get(key)}).` });
      else seenPrompts.set(key, line);
    }
  });
  return problems;
}

export function datasetStats(records) {
  const fields = [];
  for (const rec of records) for (const k of Object.keys(rec)) if (!fields.includes(k)) fields.push(k);
  const categories = {};
  const difficulties = {};
  for (const rec of records) {
    if (rec.category) categories[rec.category] = (categories[rec.category] || 0) + 1;
    if (rec.difficulty) difficulties[rec.difficulty] = (difficulties[rec.difficulty] || 0) + 1;
  }
  return { rows: records.length, fields, categories, difficulties };
}

/* ---------- CLI ---------- */

function usage() {
  console.log(`Usage:
  node dataset-tools.mjs convert <input.csv|input.jsonl> <output.jsonl|output.csv>
  node dataset-tools.mjs validate <file.csv|file.jsonl> [--required id,prompt,...]
  node dataset-tools.mjs stats <file.csv|file.jsonl>`);
}

function main(argv) {
  const [cmd, input, output] = argv;
  if (!cmd || !input) { usage(); process.exit(cmd ? 1 : 0); }

  if (cmd === 'convert') {
    if (!output) { usage(); process.exit(1); }
    const { records, errors } = loadDataset(input);
    errors.forEach((e) => console.error(`${input}:${e.line} ${e.message}`));
    if (errors.length) process.exit(1);
    let out;
    if (output.endsWith('.jsonl')) out = recordsToJsonl(records);
    else if (output.endsWith('.csv')) out = recordsToCsv(records);
    else { console.error(`Unsupported output type: ${output} (expected .csv or .jsonl)`); process.exit(1); }
    writeFileSync(output, out);
    console.log(`Converted ${records.length} record(s): ${input} -> ${output}`);
    return;
  }

  if (cmd === 'validate') {
    const reqIdx = argv.indexOf('--required');
    const required = reqIdx !== -1 && argv[reqIdx + 1]
      ? argv[reqIdx + 1].split(',').map((s) => s.trim()).filter(Boolean)
      : ['id', 'prompt'];
    const { records, errors } = loadDataset(input);
    const problems = [...errors, ...validateRecords(records, required)];
    problems.forEach((p) => console.error(`${input}:${p.line} ${p.message}`));
    console.log(`Validated ${records.length} record(s) in ${input}; ${problems.length} problem(s).`);
    if (problems.length) process.exit(1);
    return;
  }

  if (cmd === 'stats') {
    const { records, errors } = loadDataset(input);
    errors.forEach((e) => console.error(`${input}:${e.line} ${e.message}`));
    const s = datasetStats(records);
    console.log(`Rows: ${s.rows}`);
    console.log(`Fields: ${s.fields.join(', ') || '(none)'}`);
    if (Object.keys(s.categories).length) {
      console.log('Categories:');
      Object.entries(s.categories).sort().forEach(([k, v]) => console.log(`  ${k}: ${v}`));
    }
    if (Object.keys(s.difficulties).length) {
      console.log('Difficulties:');
      Object.entries(s.difficulties).sort().forEach(([k, v]) => console.log(`  ${k}: ${v}`));
    }
    if (errors.length) process.exit(1);
    return;
  }

  console.error(`Unknown command: ${cmd}`);
  usage();
  process.exit(1);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2));
}
