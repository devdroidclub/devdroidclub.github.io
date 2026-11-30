import { formatReport, splitTelegramMessage, validateReport } from './lib.mjs';

export const COMMANDS = new Set(['/start', '/help', '/topics', '/status', '/draft', '/approve', '/reject']);

export function isOwner(update, ownerChatId) {
  return String(update?.message?.chat?.id ?? '') === String(ownerChatId);
}

export function parseCommand(text = '') {
  const match = text.trim().match(/^(\/\w+)(?:\s+(.+))?$/u);
  return match ? { command: match[1].toLowerCase(), argument: match[2]?.trim() || '' } : null;
}

export function routeUpdate(update, ownerChatId, state = {}) {
  if (!isOwner(update, ownerChatId)) return { type: 'deny', messages: ['Доступ закрыт.'] };
  const parsed = parseCommand(update.message?.text);
  if (!parsed || !COMMANDS.has(parsed.command)) return { type: 'help', messages: [helpText()] };
  if (parsed.command === '/start' || parsed.command === '/help') return { type: 'help', messages: [helpText()] };
  if (parsed.command === '/topics') return { type: 'research', messages: ['Запускаю подбор трёх тем…'] };
  if (parsed.command === '/status') return { type: 'status', messages: [statusText(state)] };
  const index = Number(parsed.argument) - 1;
  if (!Number.isInteger(index) || index < 0) return { type: 'error', messages: ['Укажите номер темы: например, `/draft 1`.'] };
  if (!state.report?.candidates?.[index]) return { type: 'error', messages: ['Такой темы нет в последнем отчёте. Сначала выполните `/topics`.'] };
  if (parsed.command === '/draft') return { type: 'draft', candidate: state.report.candidates[index], messages: ['Готовлю черновик выбранной темы…'] };
  if (parsed.command === '/approve') return { type: 'approve', candidate: state.report.candidates[index], messages: ['Материал подтверждён. Следующий шаг — подготовка ветки и PR.'] };
  return { type: 'reject', candidate: state.report.candidates[index], messages: ['Тема отклонена и не будет опубликована.'] };
}

export function formatTopics(report) {
  validateReport(report);
  return splitTelegramMessage(report.candidates.map((candidate, index) => `${index + 1}. ${candidate.title}\n${candidate.score}/15 · ${candidate.decision}\n${candidate.angle}\n\n${candidate.sourceUrls.join('\n')}`).join('\n\n'));
}

function helpText() {
  return ['DDC JOURNAL BOT', '', '/topics — подобрать три темы', '/draft N — подготовить черновик', '/approve N — подтвердить тему', '/reject N — отклонить тему', '/status — состояние последнего запуска'].join('\n');
}

function statusText(state) {
  if (!state.report) return 'Нет сохранённого отчёта. Выполните `/topics`.';
  return `Последний отчёт: ${state.report.runDate}\nТем: ${state.report.candidates.length}\nГотовый пост: ${state.report.post.readyToPost ? 'да' : 'нет'}`;
}
