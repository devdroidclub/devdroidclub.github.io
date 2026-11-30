import { readFile, writeFile } from 'node:fs/promises';

const dir = new URL('./', import.meta.url);
const pollingPath = new URL('./DDC Journal - Telegram Polling.import.json', dir);

const draftCode = `const fs = require('fs');
const radarPath = '/home/node/.n8n/content-radar.jsonl';
const command = String($json.text || '').trim();
const match = command.match(/^\\/draft\\s+(\\d+)/i);
const number = match ? Number(match[1]) : 1;

if (!fs.existsSync(radarPath)) {
  return [{ json: { ...$json, response_text: 'DDC Journal пока не содержит тем. Сначала запусти радар.' } }];
}

const records = fs.readFileSync(radarPath, 'utf8')
  .split('\\n')
  .filter(Boolean)
  .map((line) => { try { return JSON.parse(line); } catch { return null; } })
  .filter(Boolean)
  .filter((item) => item.journal_status === 'draft' || item.journal_status === 'backlog');

const candidates = records.slice(-3).reverse();
const item = candidates[number - 1];

if (!item) {
  return [{ json: { ...$json, response_text: 'Тема с таким номером не найдена. Сначала выполни /topics.' } }];
}

const responseText = [
  'DDC JOURNAL / DRAFT',
  '',
  item.title,
  '',
  'Статус: draft',
  \`Оценка: ${'${'}item.journal_score || 0}/15\`,
  \`Редакционный угол: ${'${'}item.journal_angle || 'digital product'}\`,
  '',
  'Материал нужно подготовить по структуре:',
  '1. Что произошло',
  '2. Почему это важно бизнесу или продуктовой команде',
  '3. Практический вывод',
  '4. Ограничение или риск',
  '',
  \`Источник: ${'${'}item.source || 'Unknown source'}\`,
  item.url,
  '',
  'Автоматическая публикация отключена. Это только черновик для проверки.'
].join('\\n');

return [{
  json: {
    ...$json,
    chat_id: $json.chat_id || 320210790,
    response_text: responseText,
    journal_status: 'draft',
    journal_candidate: item,
  },
}];`;

const keyboard = {
  keyboard: [
    [{ text: '/topics' }, { text: '/status' }],
    [{ text: '/draft 1' }, { text: '/draft 2' }, { text: '/draft 3' }],
  ],
  resize_keyboard: true,
  one_time_keyboard: false,
  is_persistent: true,
};

const workflow = JSON.parse(await readFile(pollingPath, 'utf8'));
const find = (name) => workflow.nodes.find((node) => node.name === name);
const removeNames = new Set([
  'Is /post command', 'Prepare post', 'Send post message',
  'Is /post-news command', 'Prepare news post', 'Send a text message1',
  'Is /image-prompt-news command', 'Prepare news image prompt', 'Send news image prompt',
  'Send Journal draft',
]);
workflow.nodes = workflow.nodes.filter((node) => !removeNames.has(node.name));
const draftNodes = workflow.nodes.filter((node) => node.name === 'Is /draft command');
if (draftNodes.length > 1) {
  const connectedDraftId = workflow.connections['Is /draft command'] ? draftNodes[0].id : draftNodes[0].id;
  workflow.nodes = workflow.nodes.filter((node) => node.name !== 'Is /draft command' || node.id === connectedDraftId);
}
for (const [source, branches] of Object.entries(workflow.connections)) {
  if (removeNames.has(source)) {
    delete workflow.connections[source];
    continue;
  }
  for (const [type, paths] of Object.entries(branches)) {
    branches[type] = paths.map((path) => path.filter((connection) => !removeNames.has(connection.node)));
  }
}
const draft = find('Prepare draft');
if (draft) draft.parameters.jsCode = draftCode;
const draftSender = find('Send draft message');
if (draftSender) {
  draftSender.parameters.chatId = '={{ $json.chat_id }}';
  draftSender.parameters.text = '={{ $json.response_text }}';
  draftSender.parameters.additionalFields = { reply_markup: JSON.stringify(keyboard) };
}
const draftPrepare = find('Prepare draft');
const draftSend = find('Send draft message');
if (draftPrepare && draftSend) {
  const qwenId = 'ddc-qwen-draft-writer-20260908';
  const parseId = 'ddc-parse-journal-draft-20260908';
  workflow.nodes = workflow.nodes.filter((node) => node.id !== qwenId && node.id !== parseId);
  workflow.nodes.push({
    parameters: {
      method: 'POST',
      url: 'http://host.docker.internal:11434/api/chat',
      sendBody: true,
      contentType: 'json',
      specifyBody: 'json',
      jsonBody: '={{ { model: "qwen3:8b", stream: false, think: false, format: "json", options: { temperature: 0.35 }, messages: [ { role: "system", content: "Ты — редактор DDC Journal. Напиши оригинальный русскоязычный черновик на 900–2200 знаков по теме ниже. Структура: конкретный заголовок; что произошло; почему это важно бизнесу или продуктовой команде; практический вывод; ограничение или риск; источники. Не выдумывай факты и не превращай reportedly/may/appears в подтверждённый факт. Не используй Neural Garage, premium, automotive culture, luxury, taste, future culture, рекламные клише и хэштеги. Верни только JSON: {title, excerpt, body, risk, sources, status}. status всегда draft." }, { role: "user", content: "Тема: " + String($json.journal_candidate.title || "") + "\\n\\nОписание: " + String($json.journal_candidate.summary || "") + "\\n\\nИсточник: " + String($json.journal_candidate.source || "") + "\\n\\nURL: " + String($json.journal_candidate.url || "") } ] } }}',
      options: { timeout: 180000 },
    },
    type: 'n8n-nodes-base.httpRequest',
    typeVersion: 4.4,
    position: [2050, 832],
    id: qwenId,
    name: 'Qwen Journal draft writer',
  });
  workflow.nodes.push({
    parameters: {
      mode: 'runOnceForAllItems',
      jsCode: `const result = [];
for (const item of $input.all()) {
  const original = item.json || {};
  const raw = original.message?.content || original.response || '';
  let draft;
  try {
    const text = String(raw).replace(/^\\s*\\x60\\x60\\x60json\\s*/i, '').replace(/\\s*\\x60\\x60\\x60\\s*$/i, '').trim();
    draft = JSON.parse(text);
  } catch (error) {
    result.push({ json: { ...original, response_text: 'Qwen вернул некорректный JSON. Черновик не сохранён.', draft_error: error.message } });
    continue;
  }
  const sources = Array.isArray(draft.sources) ? draft.sources : [original.journal_candidate?.url].filter(Boolean);
  const responseText = ['DDC JOURNAL / DRAFT', '', draft.title || original.journal_candidate?.title || 'Без заголовка', '', draft.excerpt || '', '', draft.body || '', '', draft.risk ? 'Ограничение или риск:\\n' + draft.risk : null, '', 'Источники:', ...sources, '', 'Статус: draft', 'Автоматическая публикация отключена.'].filter(Boolean).join('\\n');
  result.push({ json: { ...original, response_text: responseText, journal_status: 'draft', journal_draft: draft, journal_sources: sources } });
}
return result;`,
    },
    type: 'n8n-nodes-base.code',
    typeVersion: 2,
    position: [2260, 832],
    id: parseId,
    name: 'Parse Journal draft',
  });
  workflow.connections[draftPrepare.name] = { main: [[{ node: 'Qwen Journal draft writer', type: 'main', index: 0 }]] };
  workflow.connections['Qwen Journal draft writer'] = { main: [[{ node: 'Parse Journal draft', type: 'main', index: 0 }]] };
  workflow.connections['Parse Journal draft'] = { main: [[{ node: draftSend.name, type: 'main', index: 0 }]] };
}
const readRadar = find('Read radar');
if (readRadar) readRadar.parameters.jsCode = `const fs = require('fs');
const path = '/home/node/.n8n/content-radar.jsonl';
if (!fs.existsSync(path)) return [{ json: { ...$json, response_text: 'DDC Journal Radar пока пуст.' } }];
const rows = fs.readFileSync(path, 'utf8').split('\\n').filter(Boolean).map(line => { try { return JSON.parse(line); } catch { return null; } }).filter(Boolean).filter(item => item.journal_status !== 'reject').slice(-7).reverse();
const text = ['DDC JOURNAL RADAR', '', \`Сохранённых тем: ${'${'}rows.length}\`, '', ...rows.map((item, index) => [\`${'${'}index + 1}. ${'${'}item.title || 'Без заголовка'}\`, \`Статус: ${'${'}item.journal_status || 'backlog'}\`, \`Оценка: ${'${'}item.journal_score || 0}/15\`, \`Источник: ${'${'}item.source || 'Unknown'}\`, item.url].join('\\n')), '', 'Кнопки доступны в меню бота.'].join('\\n\\n');
return [{ json: { ...$json, response_text: text } }];`;
const help = find('Prepare help');
if (help?.parameters?.jsCode) help.parameters.jsCode = help.parameters.jsCode.replaceAll('/post-news', '/draft').replaceAll('Neural Garage', 'DDC Journal');
workflow.name = 'DDC Journal - Telegram Polling';
await writeFile(pollingPath, JSON.stringify(workflow, null, 2) + '\n');
console.log('Finalized DDC Telegram Polling workflow.');
