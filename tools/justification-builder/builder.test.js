'use strict';
const test = require('node:test');
const assert = require('node:assert');
const b = require('./builder.js');

test('builds structured markdown and plain drafts', () => {
  const out = b.buildJustification([
    { criterionId: 'factuality', judgement: 'not-met', evidence: 'Claims the Amazon empties into the Pacific; it empties into the Atlantic.' },
    { criterionId: 'tone', judgement: 'met', evidence: 'Calm, professional wording throughout.' }
  ], { verdict: 'Fail', summary: 'One decisive factual error.' });
  assert.match(out.markdown, /\*\*Verdict:\*\* Fail/);
  assert.match(out.markdown, /Factuality \(Not met\)/);
  assert.match(out.markdown, /Tone & style \(Met\)/);
  assert.ok(!out.plain.includes('**'));
  assert.ok(out.wordCount > 15);
});

test('missing evidence becomes an explicit placeholder', () => {
  const out = b.buildJustification([{ criterionId: 'safety', judgement: 'partial', evidence: '' }], {});
  assert.match(out.markdown, /\[add evidence/);
  assert.match(out.markdown, /Partially met/);
});

test('warnings flag no criteria, missing evidence, short and vague text', () => {
  assert.ok(b.checkJustification([], '').some(w => /No criteria/.test(w)));
  const w = b.checkJustification(
    [{ criterionId: 'helpfulness', judgement: 'met', evidence: '' }],
    'It was good and appropriate.');
  assert.ok(w.some(x => /no evidence/.test(x)));
  assert.ok(w.some(x => /Very short/.test(x)));
  assert.ok(w.some(x => /Vague word/.test(x)));
});

test('strong justification produces no warnings', () => {
  const entries = [
    { criterionId: 'instruction-following', judgement: 'not-met', evidence: 'Asked for exactly three items with no introduction; response adds an introduction and lists four items.' },
    { criterionId: 'factuality', judgement: 'met', evidence: 'All four listed benefits are accurate and none are fabricated.' }
  ];
  const draft = b.buildJustification(entries, { verdict: 'Fail' });
  assert.deepStrictEqual(b.checkJustification(entries, draft.plain), []);
});

test('verdict/criteria inconsistency is flagged', () => {
  const w = b.checkJustification(
    [{ criterionId: 'tone', judgement: 'met', evidence: 'Polite wording in every sentence of the reply.' }],
    'Verdict: Critical fail. Tone (Met): Polite wording in every sentence of the reply, with a greeting and sign-off included.');
  assert.ok(w.some(x => /consistency/.test(x)));
});
