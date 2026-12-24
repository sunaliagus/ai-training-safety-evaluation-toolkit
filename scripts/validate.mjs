#!/usr/bin/env node
/* Validate all JSONL datasets: every line parses and required fields exist.
   Underscore-prefixed directories (e.g. domain-packs/_template) are
   contributor skeletons and are intentionally skipped. */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const required = ['id', 'category', 'difficulty', 'prompt', 'expected_behavior', 'notes'];
const difficulties = new Set(['easy', 'medium', 'hard']);

function findJsonl(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    if (entry === '.git' || entry === 'node_modules' || entry.startsWith('_')) continue;
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) out.push(...findJsonl(path));
    else if (entry.endsWith('.jsonl')) out.push(path);
  }
  return out;
}

let files = 0;
let items = 0;
let errors = 0;
const seenIds = new Set();

for (const file of findJsonl(root)) {
  files += 1;
  const lines = readFileSync(file, 'utf8').split(/\r?\n/).filter((l) => l.trim());
  lines.forEach((line, i) => {
    let obj;
    try {
      obj = JSON.parse(line);
    } catch (err) {
      console.error(`${file}:${i + 1} invalid JSON: ${err.message}`);
      errors += 1;
      return;
    }
    for (const field of required) {
      if (!(field in obj) || obj[field] === '') {
        console.error(`${file}:${i + 1} missing/empty field "${field}"`);
        errors += 1;
      }
    }
    if (obj.difficulty && !difficulties.has(obj.difficulty)) {
      console.error(`${file}:${i + 1} invalid difficulty "${obj.difficulty}"`);
      errors += 1;
    }
    if (obj.id) {
      if (seenIds.has(obj.id)) {
        console.error(`${file}:${i + 1} duplicate id "${obj.id}"`);
        errors += 1;
      }
      seenIds.add(obj.id);
    }
    items += 1;
  });
}

console.log(`Validated ${items} JSONL items across ${files} files; ${errors} error(s).`);
if (errors > 0) process.exit(1);
