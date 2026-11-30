const include = {
  ai: ['artificial intelligence', 'machine learning', 'llm', 'generative ai', 'openai', 'anthropic', 'gemini', 'agent', 'agents', 'rag', 'model context protocol', 'mcp'],
  automation: ['automation', 'automate', 'workflow', 'robotic process', 'rpa', 'bot', 'integration', 'api'],
  data: ['data', 'analytics', 'bi ', 'business intelligence', 'database', 'data warehouse', 'dashboard', 'search', 'knowledge base'],
  product: ['digital product', 'software', 'saas', 'platform', 'app', 'developer', 'engineering', 'product management', 'user experience', 'ux', 'release', 'repository'],
};

const exclude = ['promotion:', 'sponsored', 'advertisement', 'shopping guide', 'best cars', 'supercar', 'suv', 'architecture award', 'furniture', 'fashion', 'interior design', 'school show'];

function count(value, words) {
  return words.reduce((total, word) => total + (value.includes(word) ? 1 : 0), 0);
}

export function classifyJournalItem(item) {
  const text = `${item.title || ''} ${item.summary || ''} ${item.source || ''}`.toLowerCase();
  const excluded = exclude.find((word) => text.includes(word));
  const publishedAt = item.published_at ? new Date(item.published_at) : null;
  const ageDays = publishedAt && !Number.isNaN(publishedAt.getTime())
    ? (Date.now() - publishedAt.getTime()) / 86400000
    : null;
  const scores = Object.fromEntries(Object.entries(include).map(([category, words]) => [category, count(text, words)]));
  const categories = Object.entries(scores).filter(([, score]) => score > 0).map(([category]) => category);
  const relevance = Math.min(5, scores.ai * 2 + scores.automation * 2 + scores.data + scores.product);

  if (excluded || categories.length === 0 || relevance < 3) {
    return { ...item, journal_status: 'reject', journal_reason: excluded ? `excluded: ${excluded}` : 'weak connection to DDC Journal' };
  }

  if (ageDays !== null && ageDays > 14) {
    return {
      ...item,
      journal_status: 'backlog',
      journal_score: Math.min(5, relevance),
      journal_categories: categories,
      journal_angle: 'evergreen-analysis',
      journal_reason: 'Материал старше 14 дней: годится только для evergreen-разбора, не для свежего weekly-подбора.',
      age_days: Math.round(ageDays),
    };
  }

  const angle = scores.ai || scores.automation
    ? 'ai-and-automation-in-practice'
    : scores.data
      ? 'data-and-decision-making'
      : 'digital-product-engineering';

  return {
    ...item,
    journal_status: relevance >= 5 ? 'draft' : 'backlog',
    journal_score: relevance,
    journal_categories: categories,
    journal_angle: angle,
    journal_reason: 'Связано с практической задачей цифрового продукта, AI, автоматизации или данных.',
    age_days: ageDays === null ? null : Math.round(ageDays),
  };
}

export function selectJournalCandidates(items, limit = 3) {
  return items
    .map((item) => classifyJournalItem(item))
    .filter((item) => item.journal_status !== 'reject')
    .sort((a, b) => (b.journal_score || 0) - (a.journal_score || 0))
    .slice(0, limit);
}
