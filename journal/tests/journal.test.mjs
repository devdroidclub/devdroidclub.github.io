import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { assertArticle, loadJson, normalizeLegacyDraft, publicArticles, transition } from '../scripts/journal-core.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const article = await loadJson(join(root, 'fixtures/article.example.json'));
const rubricDocument = await loadJson(join(root, 'data/rubrics.json'));
const rubrics = rubricDocument.rubrics || rubricDocument;

test('validates the example article and rubric', () => assert.equal(assertArticle(article, rubrics), article));

test('public build excludes every non-published status', () => {
  const published = transition(transition(structuredClone(article), 'review'), 'approved');
  const live = transition(published, 'published', '2026-09-08');
  assert.deepEqual(publicArticles([article, published, live], rubrics), [live]);
});

test('does not allow draft to skip editorial review', () => {
  assert.throws(() => transition(article, 'published'), /Invalid article transition/);
});

test('normalizes a legacy draft without publishing it', () => {
  const legacy = normalizeLegacyDraft({ ...article, schemaVersion: 1 }, '2026-09-08');
  assert.equal(legacy.schemaVersion, 2);
  assert.equal(legacy.status, 'draft');
  assert.equal(legacy.dates.updatedAt, '2026-09-08');
});

test('rejects unknown rubrics and insecure sources', () => {
  assert.throws(() => assertArticle({ ...article, rubric: 'unknown' }, rubrics), /Unknown or archived rubric/);
  assert.throws(() => assertArticle({ ...article, sources: [{ ...article.sources[0], url: 'http://example.com' }] }, rubrics), /HTTPS/);
});
