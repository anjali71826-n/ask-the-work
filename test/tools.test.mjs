import assert from 'node:assert/strict';
import { test } from 'node:test';
import { EVIDENCE, PROJECTS } from '../work.js';
import { findEvidence, tools } from '../tools.js';

const ids = (query, project) => findEvidence(query, project).map(({ id }) => id);

test('each record has its own id and a known project', () => {
  assert.equal(new Set(EVIDENCE.map(({ id }) => id)).size, EVIDENCE.length);
  assert.ok(EVIDENCE.every(({ project }) => PROJECTS[project]));
});

test('the questions a hiring team asks find the right evidence', () => {
  assert.ok(ids('What went wrong?').includes('voicebot-entry-point'));
  assert.ok(ids('failures and mistakes').includes('harmony-ignored-guides'));
  assert.ok(ids('product ownership').includes('voicebot-growth'));
  assert.ok(ids('user research').includes('harmony-floor-visits'));
  assert.ok(ids('AI safety guardrails').includes('voicebot-human'));
  assert.ok(ids('can they code').includes('build-mf-facts'));
  assert.ok(ids('design system tokens').includes('signal-review-time'));
});

test('a topic the portfolio lacks comes back as a plain no', async () => {
  assert.match(await tools.callTool('find_evidence', { query: 'blockchain gaming' }), /does not show this/);
});

test('a project narrows the search', () => {
  assert.ok(findEvidence('metrics results', 'signal').every(({ project }) => project === 'signal'));
});

test('receipts take known ids only', async () => {
  assert.equal(await tools.callTool('show_receipts', { ids: ['signal-governance', 'made-up'] }), '{"shown":["signal-governance"]}');
  await assert.rejects(tools.callTool('show_receipts', { ids: ['made-up'] }));
});
