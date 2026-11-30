const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const decisions = new Set(['draft', 'backlog', 'reject']);

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function assertText(value, path, min, max) {
  assert(typeof value === 'string', `${path}: expected text`);
  assert(value.trim().length >= min, `${path}: expected at least ${min} characters`);
  assert(value.length <= max, `${path}: expected no more than ${max} characters`);
}

function assertHttpsUrls(urls, path, min = 0) {
  assert(Array.isArray(urls) && urls.length >= min && urls.length <= 4, `${path}: expected ${min}–4 URLs`);
  for (const [index, value] of urls.entries()) {
    try {
      const url = new URL(value);
      assert(url.protocol === 'https:', `${path}[${index}]: only HTTPS is allowed`);
    } catch {
      throw new Error(`${path}[${index}]: invalid HTTPS URL`);
    }
  }
}

export function validateReport(report) {
  assert(report && typeof report === 'object' && !Array.isArray(report), 'report: expected object');
  assert(datePattern.test(report.runDate), 'runDate: expected YYYY-MM-DD');
  assertText(report.period, 'period', 10, 80);
  assertText(report.summary, 'summary', 40, 700);
  assertText(report.recommendation, 'recommendation', 30, 700);
  assert(Array.isArray(report.candidates) && report.candidates.length === 3, 'candidates: expected exactly 3 items');

  report.candidates.forEach((candidate, index) => {
    const path = `candidates[${index}]`;
    assertText(candidate.title, `${path}.title`, 10, 160);
    assert(datePattern.test(candidate.eventDate), `${path}.eventDate: expected YYYY-MM-DD`);
    assertText(candidate.angle, `${path}.angle`, 30, 500);
    assertText(candidate.businessValue, `${path}.businessValue`, 30, 500);
    assertText(candidate.practicalValue, `${path}.practicalValue`, 30, 500);
    assert(Number.isInteger(candidate.score) && candidate.score >= 0 && candidate.score <= 15, `${path}.score: expected integer 0–15`);
    assert(decisions.has(candidate.decision), `${path}.decision: invalid value`);
    assertHttpsUrls(candidate.sourceUrls, `${path}.sourceUrls`, 1);
  });

  assert(report.post && typeof report.post === 'object', 'post: expected object');
  assert(typeof report.post.readyToPost === 'boolean', 'post.readyToPost: expected boolean');
  assertText(report.post.candidateTitle, 'post.candidateTitle', report.post.readyToPost ? 10 : 0, 160);
  assertText(report.post.text, 'post.text', report.post.readyToPost ? 300 : 0, 3000);
  assertHttpsUrls(report.post.sourceUrls, 'post.sourceUrls', report.post.readyToPost ? 1 : 0);
  if (report.post.readyToPost) {
    const selected = report.candidates.find((candidate) => candidate.title === report.post.candidateTitle);
    assert(selected, 'post: candidateTitle must match one candidate');
    assert(selected.decision === 'draft' && selected.score >= 10, 'post: selected candidate must be draft with score >= 10');
  }
  return report;
}

export function formatReport(report) {
  validateReport(report);
  const decisionLabels = { draft: 'ГОТОВИТЬ', backlog: 'В БЭКЛОГ', reject: 'ОТКЛОНИТЬ' };
  const candidates = report.candidates.map((candidate, index) => [
    `${index + 1}. ${candidate.title}`,
    `Дата события: ${candidate.eventDate}`,
    `Оценка: ${candidate.score}/15 · ${decisionLabels[candidate.decision]}`,
    `Угол: ${candidate.angle}`,
    `Польза бизнесу: ${candidate.businessValue}`,
    `Практический вывод: ${candidate.practicalValue}`,
    `Источники:\n${candidate.sourceUrls.join('\n')}`,
  ].join('\n')).join('\n\n');

  const overview = [
    'DDC JOURNAL / ЕЖЕНЕДЕЛЬНЫЙ ОТЧЁТ',
    `Период: ${report.period}`,
    '',
    report.summary,
    '',
    candidates,
    '',
    `Рекомендация: ${report.recommendation}`,
  ].join('\n');

  const messages = [overview];
  if (report.post.readyToPost) {
    messages.push([
      'DDC JOURNAL / ТЕКСТ ДЛЯ РУЧНОЙ ПУБЛИКАЦИИ',
      '',
      report.post.text,
      '',
      'Источники:',
      report.post.sourceUrls.join('\n'),
    ].join('\n'));
  }
  return messages;
}

export function splitTelegramMessage(text, limit = 3800) {
  assert(limit > 100 && limit <= 4096, 'Telegram chunk limit must be 101–4096');
  if (text.length <= limit) return [text];
  const chunks = [];
  let rest = text;
  while (rest.length > limit) {
    let cut = rest.lastIndexOf('\n\n', limit);
    if (cut < limit * 0.5) cut = rest.lastIndexOf('\n', limit);
    if (cut < limit * 0.5) cut = limit;
    chunks.push(rest.slice(0, cut).trim());
    rest = rest.slice(cut).trim();
  }
  if (rest) chunks.push(rest);
  return chunks;
}

export function buildOpenAIRequest({ model, prompt, runDate, schemaDocument }) {
  assertText(model, 'model', 2, 100);
  assertText(prompt, 'prompt', 100, 20000);
  assert(datePattern.test(runDate), 'runDate: expected YYYY-MM-DD');
  assert(schemaDocument && typeof schemaDocument === 'object', 'schemaDocument: expected object');
  const { $schema: _schemaDialect, ...schema } = schemaDocument;
  return {
    model,
    store: false,
    tools: [{ type: 'web_search' }],
    include: ['web_search_call.action.sources'],
    input: [
      { role: 'developer', content: [{ type: 'input_text', text: prompt }] },
      { role: 'user', content: [{ type: 'input_text', text: `Дата запуска: ${runDate}. Подготовь отчёт за последние семь календарных дней.` }] },
    ],
    text: {
      format: {
        type: 'json_schema',
        name: 'ddc_journal_weekly_report',
        strict: true,
        schema,
      },
    },
  };
}
