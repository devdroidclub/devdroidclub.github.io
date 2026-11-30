import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const allowedCategories = new Set([
  'business-ai',
  'digital-products',
  'automation',
  'sports-tech',
  'security-and-reliability',
]);
const allowedServices = new Set(['product', 'websites', 'bots', 'ai', 'mvp', 'support', 'audit']);
const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function fail(message) {
  throw new Error(message);
}

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function assertText(value, path, min, max = Infinity) {
  if (typeof value !== 'string' || value.trim().length < min || value.length > max) {
    fail(`${path}: ожидается текст длиной ${min}–${max === Infinity ? '∞' : max} символов`);
  }
}

function assertLocale(locale, path) {
  if (!isObject(locale)) fail(`${path}: ожидается объект`);
  assertText(locale.title, `${path}.title`, 10, 120);
  assertText(locale.excerpt, `${path}.excerpt`, 40, 260);
  if (!Array.isArray(locale.body) || locale.body.length < 3) fail(`${path}.body: нужно минимум 3 абзаца`);
  locale.body.forEach((paragraph, index) => assertText(paragraph, `${path}.body[${index}]`, 40));
}

function validate(draft) {
  if (!isObject(draft)) fail('Корень документа должен быть объектом');
  if (draft.schemaVersion !== 1) fail('schemaVersion: поддерживается только версия 1');
  if (typeof draft.slug !== 'string' || draft.slug.length < 3 || draft.slug.length > 80 || !slugPattern.test(draft.slug)) {
    fail('slug: используйте 3–80 строчных ASCII-символов, цифр и дефисов');
  }
  if (draft.status !== 'draft') fail('status: автопайплайн может создавать только draft');
  if (!allowedCategories.has(draft.category)) fail(`category: неизвестная рубрика ${draft.category}`);
  if (!isObject(draft.dates) || !datePattern.test(draft.dates.event) || !datePattern.test(draft.dates.drafted)) {
    fail('dates.event и dates.drafted должны иметь формат YYYY-MM-DD');
  }
  if (!Array.isArray(draft.services) || draft.services.length < 1 || draft.services.length > 3) {
    fail('services: выберите от 1 до 3 направлений');
  }
  if (new Set(draft.services).size !== draft.services.length || draft.services.some((item) => !allowedServices.has(item))) {
    fail('services: значения должны быть уникальными и входить в разрешённый список');
  }
  if (!Array.isArray(draft.sources) || draft.sources.length < 1) fail('sources: нужен хотя бы один источник');
  if (!draft.sources.some((source) => source.kind === 'primary')) fail('sources: нужен хотя бы один первичный источник');
  draft.sources.forEach((source, index) => {
    if (!isObject(source)) fail(`sources[${index}]: ожидается объект`);
    assertText(source.label, `sources[${index}].label`, 3, 180);
    if (!['primary', 'verification'].includes(source.kind)) fail(`sources[${index}].kind: неизвестный тип`);
    try {
      const url = new URL(source.url);
      if (url.protocol !== 'https:') fail(`sources[${index}].url: разрешён только HTTPS`);
    } catch {
      fail(`sources[${index}].url: некорректный URL`);
    }
  });
  assertLocale(draft.ru, 'ru');
  assertLocale(draft.en, 'en');
}

const input = process.argv[2];
if (!input) {
  console.error('Использование: node validate-draft.mjs <draft.json>');
  process.exit(2);
}

try {
  const file = resolve(process.cwd(), input);
  const draft = JSON.parse(await readFile(file, 'utf8'));
  validate(draft);
  console.log(`OK: ${draft.slug} (${draft.category}, ${draft.status})`);
} catch (error) {
  console.error(`ERROR: ${error.message}`);
  process.exit(1);
}
