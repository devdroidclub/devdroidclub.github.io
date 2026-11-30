const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token) {
  console.error('Missing required environment variable: TELEGRAM_BOT_TOKEN');
  process.exit(1);
}

try {
  const response = await fetch(`https://api.telegram.org/bot${token}/getUpdates`);
  const payload = await response.json();
  if (!response.ok || !payload.ok) throw new Error(payload.description || `HTTP ${response.status}`);
  const chats = new Map();
  for (const update of payload.result || []) {
    const message = update.message || update.edited_message || update.channel_post;
    if (!message?.chat?.id) continue;
    const label = message.chat.title || [message.chat.first_name, message.chat.last_name].filter(Boolean).join(' ') || message.chat.username || 'Unnamed chat';
    chats.set(String(message.chat.id), label);
  }
  if (!chats.size) {
    console.log('No chats found. Send /start to the bot in Telegram and run this command again.');
  } else {
    for (const [id, label] of chats) console.log(`${id}\t${label}`);
  }
} catch (error) {
  console.error(`Unable to discover Telegram chat ID: ${error.message}`);
  process.exit(1);
}
