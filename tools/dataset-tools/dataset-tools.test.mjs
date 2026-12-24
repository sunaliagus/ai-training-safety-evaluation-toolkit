import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseCsv, csvToRecords, recordsToCsv,
  jsonlToRecords, recordsToJsonl,
  validateRecords, datasetStats
} from './dataset-tools.mjs';

test('CSV round trip preserves quoted commas, quotes, and newlines', () => {
  const records = [
    { id: 'a-1', prompt: 'Hello, "world"', category: 'greeting' },
    { id: 'a-2', prompt: 'Line one\nLine two', category: 'multi' }
  ];
  const csv = recordsToCsv(records);
  const back = csvToRecords(csv);
  assert.deepEqual(back.errors, []);
  assert.deepEqual(back.records, records);
});

test('JSONL round trip preserves records', () => {
  const records = [{ id: 'x-1', prompt: 'One?' }, { id: 'x-2', prompt: 'Two?' }];
  const back = jsonlToRecords(recordsToJsonl(records));
  assert.deepEqual(back.errors, []);
  assert.deepEqual(back.records, records);
});

test('CSV -> JSONL -> CSV round trip is stable', () => {
  const csv = 'id,category,prompt\ns-1,claims,"Is it true, really?"\ns-2,tone,Write a friendly note\n';
  const { records } = csvToRecords(csv);
  const jsonl = recordsToJsonl(records);
  const again = recordsToCsv(jsonlToRecords(jsonl).records);
  assert.equal(again, csv);
});

test('invalid JSONL lines are reported with line numbers', () => {
  const { records, errors } = jsonlToRecords('{"id":"1","prompt":"ok"}\nnot json\n{"id":"2","prompt":"ok"}');
  assert.equal(records.length, 2);
  assert.equal(errors.length, 1);
  assert.equal(errors[0].line, 2);
});

test('CSV column-count mismatch is reported', () => {
  const { errors } = csvToRecords('id,prompt\na-1\n');
  assert.equal(errors.length, 1);
  assert.equal(errors[0].line, 2);
});

test('validation catches empty fields, duplicate ids, duplicate prompts', () => {
  const records = [
    { id: 'd-1', prompt: 'Same prompt' },
    { id: 'd-1', prompt: 'same prompt' },
    { id: 'd-2', prompt: '' },
    { prompt: 'No id here' }
  ];
  const problems = validateRecords(records, ['id', 'prompt']);
  const messages = problems.map((p) => p.message).join('\n');
  assert.match(messages, /Duplicate id "d-1"/);
  assert.match(messages, /Duplicate prompt text/);
  assert.match(messages, /Missing\/empty required field "prompt"/);
  assert.match(messages, /Missing\/empty required field "id"/);
  assert.equal(problems.length, 4);
});

test('clean records validate with no problems', () => {
  assert.deepEqual(validateRecords([{ id: '1', prompt: 'A' }, { id: '2', prompt: 'B' }], ['id', 'prompt']), []);
});

test('stats counts rows, fields, categories, difficulties', () => {
  const s = datasetStats([
    { id: '1', category: 'claims', difficulty: 'easy' },
    { id: '2', category: 'claims', difficulty: 'hard' },
    { id: '3', category: 'tone', difficulty: 'easy' }
  ]);
  assert.equal(s.rows, 3);
  assert.deepEqual(s.fields, ['id', 'category', 'difficulty']);
  assert.deepEqual(s.categories, { claims: 2, tone: 1 });
  assert.deepEqual(s.difficulties, { easy: 2, hard: 1 });
});

test('parseCsv handles CRLF and trailing blank lines', () => {
  assert.deepEqual(parseCsv('a,b\r\n1,2\r\n\r\n'), [['a', 'b'], ['1', '2']]);
});
