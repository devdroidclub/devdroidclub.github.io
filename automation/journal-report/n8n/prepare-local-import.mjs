import { execFileSync } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const moduleDir = dirname(fileURLToPath(import.meta.url));
const databasePath = process.env.N8N_DATABASE_PATH
  || '/Users/stasivstas/agent-mulder/n8n/n8n_data/database.sqlite';
const pollingWorkflowId = process.env.AGENT_MULDER_POLLING_WORKFLOW_ID
  || 'Ta0oy3xmWKLH5CiX';
const radarWorkflowId = process.env.AGENT_MULDER_RADAR_WORKFLOW_ID
  || 'bRhnE9yOjPEXsjdk';
const outputPath = process.env.N8N_IMPORT_FILE
  || join(tmpdir(), 'ddc-journal-telegram-delivery.workflow.json');

const escapedWorkflowId = pollingWorkflowId.replaceAll("'", "''");
const query = [
  'SELECT workflow_history.nodes AS nodes',
  'FROM workflow_entity',
  'JOIN workflow_history ON workflow_history.versionId = workflow_entity.activeVersionId',
  `WHERE workflow_entity.id = '${escapedWorkflowId}';`,
].join(' ');
const result = execFileSync('sqlite3', ['-readonly', '-json', databasePath, query], { encoding: 'utf8' });
const rows = JSON.parse(result);
if (rows.length !== 1) throw new Error(`Agent Mulder polling workflow not found: ${pollingWorkflowId}`);

const nodes = JSON.parse(rows[0].nodes);
const telegramNode = nodes.find((node) => node.credentials?.telegramApi?.id);
if (!telegramNode) throw new Error('Telegram credential reference not found in Agent Mulder polling workflow');

const code = nodes
  .filter((node) => typeof node.parameters?.jsCode === 'string')
  .map((node) => node.parameters.jsCode)
  .join('\n');
let chatMatch = code.match(/chat_id:\s*(-?\d+)/);
if (!chatMatch) {
  const escapedRadarWorkflowId = radarWorkflowId.replaceAll("'", "''");
  const radarResult = execFileSync(
    'sqlite3',
    ['-readonly', '-json', databasePath, `SELECT nodes FROM workflow_entity WHERE id = '${escapedRadarWorkflowId}';`],
    { encoding: 'utf8' },
  );
  const radarRows = JSON.parse(radarResult);
  if (radarRows.length === 1) {
    const radarNodes = JSON.parse(radarRows[0].nodes);
    const radarCode = radarNodes
      .filter((node) => typeof node.parameters?.jsCode === 'string')
      .map((node) => node.parameters.jsCode)
      .join('\n');
    chatMatch = radarCode.match(/chat_id:\s*(-?\d+)/);
  }
}
if (!chatMatch) throw new Error('Owner chat ID not found in Agent Mulder polling workflow');

const template = await readFile(join(moduleDir, 'agent-mulder-delivery.workflow.json'), 'utf8');
const rendered = template
  .replaceAll('__DDC_CHAT_ID__', chatMatch[1])
  .replaceAll('__TELEGRAM_CREDENTIAL_ID__', telegramNode.credentials.telegramApi.id)
  .replaceAll('__TELEGRAM_CREDENTIAL_NAME__', telegramNode.credentials.telegramApi.name);

await writeFile(outputPath, rendered, { encoding: 'utf8', mode: 0o644 });
console.log(`Prepared local n8n import: ${outputPath}`);
console.log(`Reused credential: ${telegramNode.credentials.telegramApi.name}`);
