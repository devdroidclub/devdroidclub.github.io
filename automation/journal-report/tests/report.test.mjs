import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { buildOpenAIRequest, formatReport, splitTelegramMessage, validateReport } from '../lib.mjs';

const fixturePath = join(dirname(fileURLToPath(import.meta.url)), '../fixtures/report.example.json');
const fixture = JSON.parse(await readFile(fixturePath, 'utf8'));

test('validates and formats a complete report', () => {
  assert.equal(validateReport(fixture), fixture);
  const messages = formatReport(fixture);
  assert.equal(messages.length, 2);
  assert.match(messages[0], /3\. Тестовая тема/);
  assert.match(messages[1], /ТЕКСТ ДЛЯ РУЧНОЙ ПУБЛИКАЦИИ/);
});

test('rejects a post selected from a weak candidate', () => {
  const invalid = structuredClone(fixture);
  invalid.post.candidateTitle = invalid.candidates[2].title;
  assert.throws(() => validateReport(invalid), /selected candidate must be draft/);
});

test('rejects non-HTTPS sources', () => {
  const invalid = structuredClone(fixture);
  invalid.candidates[0].sourceUrls = ['http://example.com/insecure'];
  assert.throws(() => validateReport(invalid), /invalid HTTPS URL|only HTTPS/);
});

test('allows a report without a ready post', () => {
  const valid = structuredClone(fixture);
  valid.post = { readyToPost: false, candidateTitle: '', text: '', sourceUrls: [] };
  assert.equal(formatReport(valid).length, 1);
});

test('splits long Telegram messages below the API limit', () => {
  const chunks = splitTelegramMessage('Абзац.\n\n'.repeat(800), 3800);
  assert.ok(chunks.length > 1);
  assert.ok(chunks.every((chunk) => chunk.length <= 3800));
});

test('builds a non-persistent Responses API request with web search and structured output', async () => {
  const schemaDocument = JSON.parse(await readFile(join(dirname(fixturePath), '../schemas/report.schema.json'), 'utf8'));
  const request = buildOpenAIRequest({
    model: 'gpt-5.4-mini',
    prompt: 'Проверенная редакционная инструкция. '.repeat(10),
    runDate: '2026-09-02',
    schemaDocument,
  });
  assert.equal(request.store, false);
  assert.deepEqual(request.tools, [{ type: 'web_search' }]);
  assert.equal(request.text.format.type, 'json_schema');
  assert.equal(request.text.format.strict, true);
  assert.equal('$schema' in request.text.format.schema, false);
});
