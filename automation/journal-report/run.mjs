import { readFile, rename, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildOpenAIRequest, formatReport, splitTelegramMessage, validateReport } from './lib.mjs';

const moduleDir = dirname(fileURLToPath(import.meta.url));
const useFixture = process.argv.includes('--fixture');
const inputFlagIndex = process.argv.indexOf('--input');
const inputPath = inputFlagIndex >= 0 ? process.argv[inputFlagIndex + 1] : null;
const deliveryTransport = useFixture
  ? 'none'
  : process.env.DELIVERY_TRANSPORT || (process.env.SEND_TO_TELEGRAM === 'true' ? 'telegram' : 'none');

function requiredEnv(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

async function readJson(path) {
  return JSON.parse(await readFile(path, 'utf8'));
}

async function generateReport() {
  const apiKey = requiredEnv('OPENAI_API_KEY');
  const model = process.env.OPENAI_MODEL || 'gpt-5.4-mini';
  const prompt = await readFile(join(moduleDir, 'prompt.ru.md'), 'utf8');
  const schemaDocument = await readJson(join(moduleDir, 'schemas/report.schema.json'));
  const today = new Date().toISOString().slice(0, 10);
  const response = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(buildOpenAIRequest({ model, prompt, runDate: today, schemaDocument })),
  });
  const payload = await response.json();
  if (!response.ok) throw new Error(`OpenAI request failed (${response.status}): ${payload.error?.message || 'unknown error'}`);
  const outputText = payload.output
    ?.filter((item) => item.type === 'message')
    .flatMap((item) => item.content || [])
    .find((item) => item.type === 'output_text')?.text;
  if (!outputText) throw new Error('OpenAI response does not contain output_text');
  return JSON.parse(outputText);
}

async function sendTelegram(text) {
  const token = requiredEnv('TELEGRAM_BOT_TOKEN');
  const chatId = requiredEnv('TELEGRAM_CHAT_ID');
  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      link_preview_options: { is_disabled: true },
    }),
  });
  const payload = await response.json();
  if (!response.ok || !payload.ok) throw new Error(`Telegram delivery failed (${response.status}): ${payload.description || 'unknown error'}`);
}

async function enqueueForN8n(messages, report) {
  const outboxPath = requiredEnv('N8N_OUTBOX_PATH');
  const temporaryPath = `${outboxPath}.tmp`;
  const payload = {
    version: 1,
    runId: `ddc-journal-${report.runDate}`,
    createdAt: new Date().toISOString(),
    messages,
  };
  await writeFile(temporaryPath, `${JSON.stringify(payload, null, 2)}\n`, { encoding: 'utf8', flag: 'wx' });
  await rename(temporaryPath, outboxPath);
}

try {
  if (inputFlagIndex >= 0 && !inputPath) throw new Error('--input requires a JSON file path');
  const report = validateReport(
    useFixture
      ? await readJson(join(moduleDir, 'fixtures/report.example.json'))
      : inputPath
        ? await readJson(inputPath)
        : await generateReport(),
  );
  const messages = formatReport(report).flatMap((message) => splitTelegramMessage(message));

  if (deliveryTransport === 'telegram') {
    for (const message of messages) await sendTelegram(message);
    console.log(`Telegram delivery complete: ${messages.length} message(s), report ${report.runDate}`);
  } else if (deliveryTransport === 'n8n') {
    await enqueueForN8n(messages, report);
    console.log(`n8n outbox ready: ${messages.length} message(s), report ${report.runDate}`);
  } else if (deliveryTransport === 'none') {
    console.log(`Report validated: ${report.runDate}; delivery disabled; ${messages.length} message(s) prepared.`);
    if (useFixture || inputPath) console.log(messages.join('\n\n--- NEXT MESSAGE ---\n\n'));
  } else {
    throw new Error(`Unsupported DELIVERY_TRANSPORT: ${deliveryTransport}`);
  }
} catch (error) {
  console.error(`Journal report failed: ${error.message}`);
  process.exit(1);
}
