import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { formatTopics, parseCommand, routeUpdate } from '../telegram-bot.mjs';

const fixture = JSON.parse(await readFile(join(dirname(fileURLToPath(import.meta.url)), '../fixtures/report.example.json')));
const update = (text, chatId = 42) => ({ message: { text, chat: { id: chatId } } });

test('parses bot commands and arguments', () => assert.deepEqual(parseCommand('/draft 2'), { command: '/draft', argument: '2' }));
test('denies non-owner updates', () => assert.equal(routeUpdate(update('/topics', 7), 42).type, 'deny'));
test('routes topic and draft commands', () => {
  assert.equal(routeUpdate(update('/topics'), 42).type, 'research');
  assert.equal(routeUpdate(update('/draft 1'), 42, { report: fixture }).type, 'draft');
});
test('handles missing topic numbers safely', () => assert.match(routeUpdate(update('/draft 4'), 42, { report: fixture }).messages[0], /нет в последнем отчёте/));
test('formats validated candidates for Telegram', () => assert.equal(formatTopics(fixture).length, 1));
