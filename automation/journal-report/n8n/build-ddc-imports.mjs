import { readFile, writeFile } from 'node:fs/promises';

const downloads = '/Users/stasivstas/Downloads';
const out = '/Users/stasivstas/Documents/DDC/projects/devdroidclub/automation/journal-report/n8n';

const filterCode = `const items = $input.all();
const include = ['artificial intelligence','machine learning','generative ai','llm','openai','anthropic','gemini','chatgpt','agent','agents','rag','mcp','automation','workflow','rpa','bot','integration','api','data','analytics','business intelligence','database','dashboard','search','knowledge base','digital product','software','saas','platform','application','developer','engineering','product management','user experience','ux','release','repository'];
const exclude = ['promotion:','sponsored','advertisement','shopping guide','supercar','suv','architecture award','furniture','fashion','interior design','school show','footwear','cafe interior'];
function classify(item) { const text = String(item.title || '') + ' ' + String(item.summary || '') + ' ' + String(item.source || ''); const value = text.toLowerCase(); const age = item.published_at ? (Date.now() - new Date(item.published_at).getTime()) / 86400000 : null; const matches = include.filter(word => value.includes(word)).length; const blocked = exclude.find(word => value.includes(word)); if (blocked || matches < 2) return null; if (age !== null && age > 14) return { ...item, journal_status: 'backlog', journal_score: Math.min(9, matches + 3), journal_angle: 'evergreen-analysis', journal_reason: 'Старше 14 дней: только evergreen-разбор.' }; return { ...item, journal_status: matches >= 4 ? 'draft' : 'backlog', journal_score: Math.min(15, matches * 2 + 5), journal_angle: value.includes('agent') || value.includes('automation') ? 'ai-and-automation-in-practice' : value.includes('data') || value.includes('analytics') ? 'data-and-decision-making' : 'digital-product-engineering', journal_reason: 'Связано с практической задачей цифрового продукта, AI, автоматизации или данных.' }; }
const seen = new Set(); const result = []; for (const input of items) { const item = classify(input.json || {}); if (!item || !item.url || seen.has(item.url)) continue; seen.add(item.url); result.push({ json: item }); } result.sort((a,b) => (b.json.journal_score || 0) - (a.json.journal_score || 0)); return result.slice(0, 3);`;

const digestCode = `const items = $input.all();
function cut(value, n = 300) { const text = String(value || '').trim(); return text.length > n ? text.slice(0, n - 1).trim() + '…' : text; }
function format(item, index) { const x = item.json || {}; return [\`${'${'}index + 1}. ${'${'}x.title || 'Без заголовка'}\`, \`Решение: ${'${'}x.journal_status === 'draft' ? 'ГОТОВИТЬ ЧЕРНОВИК' : 'В БЭКЛОГ'}\`, \`Оценка DDC: ${'${'}x.journal_score || 0}/15\`, \`Угол: ${'${'}x.journal_angle || 'digital-product-engineering'}\`, \`Почему подходит: ${'${'}x.journal_reason || ''}\`, cut(x.summary) ? \`Кратко: ${'${'}cut(x.summary)}\` : null, \`Источник: ${'${'}x.source || 'Неизвестен'}\`, x.url ? \`Ссылка: ${'${'}x.url}\` : null].filter(Boolean).join('\\n'); }
const text = ['DDC JOURNAL RADAR', '', \`Кандидатов: ${'${'}items.length}\`, '', ...items.map(format), '', 'Дальше:', '/draft 1 — подготовить черновик темы №1', '/draft 2 — подготовить черновик темы №2', '/draft 3 — подготовить черновик темы №3'].join('\\n\\n');
return [{ json: { chat_id: 320210790, response_text: text, radar_count: items.length, journal_candidates: items.map(item => item.json) } }];`;

const newsDraftCode = `const fs = require('fs');
const radarPath = '/home/node/.n8n/content-radar.jsonl'; const command = String($json.text || '').trim(); const match = command.match(/^\\/draft\\s+(\\d+)/i); const number = match ? Number(match[1]) : 1;
if (!fs.existsSync(radarPath)) return [{ json: { ...$json, response_text: 'DDC Journal пока не содержит тем. Сначала запусти радар.' } }];
const records = fs.readFileSync(radarPath, 'utf8').split('\\n').filter(Boolean).map(line => { try { return JSON.parse(line); } catch { return null; } }).filter(Boolean).filter(item => item.journal_status === 'draft' || item.journal_status === 'backlog'); const item = records.slice(-3).reverse()[number - 1];
if (!item) return [{ json: { ...$json, response_text: 'Тема с таким номером не найдена. Выполни радар ещё раз.' } }];
const response = ['DDC JOURNAL / DRAFT', '', item.title, '', 'Статус: draft', \`Редакционный угол: ${'${'}item.journal_angle || 'digital-product-engineering'}\`, '', 'Подготовь материал на русском языке: что произошло, почему это важно бизнесу, практический вывод, ограничение и источник. Не выдумывай факты.', '', \`Источник: ${'${'}item.source || 'Unknown'}\`, item.url].join('\\n'); return [{ json: { ...$json, chat_id: $json.chat_id || 320210790, response_text: response, journal_status: 'draft', journal_candidate: item } }];`;

function sanitize(value) {
  return value.replace(/https:\/\/api\.telegram\.org\/bot[0-9]+:[A-Za-z0-9_-]+/g, 'https://api.telegram.org/bot__USE_TELEGRAM_CREDENTIAL__');
}

async function transform(source, target, kind) { const workflow = JSON.parse(await readFile(source, 'utf8')); const nodes = workflow.nodes; const find = name => nodes.find(node => node.name === name); if (kind === 'radar') { find('Filter + classify radar items').parameters.jsCode = filterCode; find('Prepare radar digest').parameters.jsCode = digestCode; workflow.name = 'DDC Journal — News Radar'; } else { const node = find('Prepare news post'); if (node) node.parameters.jsCode = newsDraftCode; const condition = find('Is /post-news command'); if (condition) { condition.name = 'Is /draft command'; condition.parameters.conditions.conditions[0].rightValue = '/draft'; } const sender = find('Send a text message1'); if (sender) sender.name = 'Send Journal draft'; workflow.name = 'DDC Journal — Telegram Polling'; } const json = sanitize(JSON.stringify(workflow, null, 2) + '\n'); await writeFile(target, json); }
await transform(`${downloads}/Agent Mulder — News Radar.json`, `${out}/DDC Journal — News Radar.import.json`, 'radar');
await transform(`${downloads}/Agent Mulder - Telegram Polling.json`, `${out}/DDC Journal - Telegram Polling.import.json`, 'polling');
console.log('Created DDC Journal n8n imports.');
