import assert from 'node:assert/strict';
import test from 'node:test';
import { classifyJournalItem, selectJournalCandidates } from '../journal-radar-policy.mjs';

test('rejects unrelated automotive and design news', () => {
  assert.equal(classifyJournalItem({ title: 'Tiny city cars capture imagination', summary: 'A new automotive trend', source: 'Auto Express' }).journal_status, 'reject');
  assert.equal(classifyJournalItem({ title: 'Architecture award winner announced', summary: 'New furniture and interior design', source: 'Dezeen' }).journal_status, 'reject');
});

test('accepts practical AI and data topics', () => {
  const item = classifyJournalItem({ title: 'System helps humans predict when AI agents make mistakes', summary: 'A machine learning method explains model behavior for safer software and decision-making.', source: 'MIT News' });
  assert.equal(item.journal_status, 'draft');
  assert.equal(item.journal_angle, 'ai-and-automation-in-practice');
});

test('returns only the strongest Journal candidates', () => {
  const result = selectJournalCandidates([
    { title: 'Fashion furniture', summary: 'Interior design', source: 'Dezeen' },
    { title: 'RAG search for company knowledge base', summary: 'AI agents use documents and APIs in a business workflow.', source: 'Official docs' },
  ]);
  assert.equal(result.length, 1);
  assert.match(result[0].title, /RAG/);
});

test('moves old items to evergreen backlog', () => {
  const item = classifyJournalItem({
    title: 'AI agents improve software workflows',
    summary: 'AI agents and automation help developers build software systems.',
    source: 'MIT News',
    published_at: '2020-01-01T00:00:00.000Z',
  });
  assert.equal(item.journal_status, 'backlog');
  assert.equal(item.journal_angle, 'evergreen-analysis');
});
