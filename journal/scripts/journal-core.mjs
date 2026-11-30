import { readFile } from 'node:fs/promises';

export const PUBLIC_STATUS = 'published';
export const NON_PUBLIC_STATUSES = new Set(['draft', 'review', 'needs_revision', 'approved', 'rejected']);
export const ALLOWED_TRANSITIONS = {
  draft: new Set(['review', 'rejected']),
  review: new Set(['needs_revision', 'approved', 'rejected']),
  needs_revision: new Set(['review', 'rejected']),
  approved: new Set(['published', 'rejected']),
  published: new Set(),
  rejected: new Set(['draft']),
};

export async function loadJson(path) {
  return JSON.parse(await readFile(path, 'utf8'));
}

export function assertRubric(article, rubrics) {
  if (!rubrics.some((rubric) => rubric.id === article.rubric && rubric.status !== 'archived')) {
    throw new Error(`Unknown or archived rubric: ${article.rubric}`);
  }
  return article;
}

export function assertArticle(article, rubrics = []) {
  if (!article || article.schemaVersion !== 2) throw new Error('Article schemaVersion must be 2');
  for (const field of ['id', 'slug', 'status', 'rubric', 'dates', 'sources', 'ru', 'en']) {
    if (article[field] === undefined) throw new Error(`Missing article field: ${field}`);
  }
  if (!ALLOWED_TRANSITIONS[article.status]) throw new Error(`Unknown article status: ${article.status}`);
  if (!Array.isArray(article.sources) || article.sources.length < 1) throw new Error('Article needs at least one source');
  if (!article.sources.every((source) => typeof source.url === 'string' && source.url.startsWith('https://'))) {
    throw new Error('Article sources must use HTTPS');
  }
  for (const locale of ['ru', 'en']) {
    if (!article[locale]?.title || !article[locale]?.excerpt || !Array.isArray(article[locale]?.body) || article[locale].body.length < 3) {
      throw new Error(`Incomplete ${locale} locale`);
    }
  }
  return assertRubric(article, rubrics);
}

export function transition(article, nextStatus, now = new Date().toISOString().slice(0, 10)) {
  const allowed = ALLOWED_TRANSITIONS[article.status];
  if (!allowed?.has(nextStatus)) throw new Error(`Invalid article transition: ${article.status} -> ${nextStatus}`);
  const next = structuredClone(article);
  next.status = nextStatus;
  next.dates = { ...next.dates, updatedAt: now };
  if (nextStatus === PUBLIC_STATUS) next.dates.publishedAt = now;
  return next;
}

export function publicArticles(articles, rubrics = []) {
  return articles.filter((article) => article.status === PUBLIC_STATUS && assertArticle(article, rubrics));
}

export function normalizeLegacyDraft(draft, now = new Date().toISOString().slice(0, 10)) {
  if (draft.schemaVersion === 2) return draft;
  if (!draft.slug || !draft.rubric || !draft.ru || !draft.en) throw new Error('Legacy draft is missing required fields');
  return {
    schemaVersion: 2,
    id: draft.id || `article-${draft.slug}`,
    slug: draft.slug,
    status: 'draft',
    rubric: draft.rubric,
    dates: { eventAt: draft.eventAt, createdAt: draft.createdAt || now, updatedAt: now },
    services: draft.services,
    sources: draft.sources,
    ru: draft.ru,
    en: draft.en,
  };
}
