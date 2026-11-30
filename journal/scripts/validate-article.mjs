import { argv, exit } from 'node:process';
import { assertArticle, loadJson } from './journal-core.mjs';

const [, , articlePath, rubricsPath = new URL('../data/rubrics.json', import.meta.url).pathname] = argv;
if (!articlePath) {
  console.error('Usage: node journal/scripts/validate-article.mjs <article.json> [rubrics.json]');
  exit(2);
}
try {
  const [article, rubricDocument] = await Promise.all([loadJson(articlePath), loadJson(rubricsPath)]);
  assertArticle(article, rubricDocument.rubrics || rubricDocument);
  console.log(`Valid Journal article: ${article.slug} (${article.status})`);
} catch (error) {
  console.error(`Invalid Journal article: ${error.message}`);
  exit(1);
}
