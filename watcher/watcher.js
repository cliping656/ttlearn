'use strict';
// Sale notification watcher for TikTok keys minted through the Larpfy bot
// endpoint (POST /api/public/bot/tiktok-key). That endpoint records every
// order in bot_orders; a genuinely new key = a new bot_orders row with
// key_id set. Reused calls create no row, so they never re-notify.
// Sends via @xdfgdss_bot to the admin chat only. Never includes the key.
const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const DB_PATH = '/var/lib/tiktok-editor/tiktok.db';
const ENV_PATH = '/etc/tiktok-editor/app.env';
const STATE_PATH = '/var/lib/key-notify-watcher/state.json';
const ADMIN_CHAT_ID = '8766641148';
const POLL_MS = 15000;
const PLAN_LABEL = { day: 'day (1 din)', week: 'week (7 din)', month: 'month (30 din)', lifetime: 'lifetime (permanent)' };

function botToken() {
  try {
    const line = fs.readFileSync(ENV_PATH, 'utf8').split('\n').find((l) => l.startsWith('TELEGRAM_BOT_TOKEN='));
    if (!line) return '';
    return line.slice('TELEGRAM_BOT_TOKEN='.length).trim().replace(/^"|"$/g, '').replace(/^'|'$/g, '');
  } catch {
    return '';
  }
}

function loadState() {
  try {
    const s = JSON.parse(fs.readFileSync(STATE_PATH, 'utf8'));
    if (Array.isArray(s.seen)) return s;
  } catch {}
  return null;
}

function saveState(state) {
  fs.mkdirSync(path.dirname(STATE_PATH), { recursive: true });
  fs.writeFileSync(STATE_PATH, JSON.stringify(state));
}

async function sendMessage(text) {
  const token = botToken();
  if (!token) { console.error('sale notification tiktok: no bot token'); return false; }
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: ADMIN_CHAT_ID, text, parse_mode: 'HTML' }),
        signal: AbortSignal.timeout(15000),
      });
      const data = await res.json().catch(() => ({}));
      if (data.ok) return true;
      console.error('sale notification tiktok failed', res.status, data.description || '');
      if (res.status < 500) return false;
    } catch (e) {
      console.error('sale notification tiktok error', String(e), `(attempt ${attempt}/3)`);
    }
    if (attempt < 3) await new Promise((r) => setTimeout(r, 1500 * attempt));
  }
  return false;
}

async function poll(state) {
  let rows;
  const db = new DatabaseSync(DB_PATH, { readOnly: true });
  try {
    rows = db.prepare(
      `SELECT o.order_id, o.plan_id, o.telegram_chat_id, o.created_at, k.expires_at
       FROM bot_orders o LEFT JOIN access_keys k ON k.id = o.key_id
       WHERE o.key_id IS NOT NULL
       ORDER BY o.created_at ASC`
    ).all();
  } finally {
    db.close();
  }
  const seen = new Set(state.seen);
  for (const row of rows) {
    if (seen.has(row.order_id)) continue;
    const expiry = row.expires_at
      ? new Date(row.expires_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
      : 'Lifetime (permanent)';
    const text =
      `🔑 <b>New Key Generated</b>\n` +
      `📦 <b>Product:</b> TikTok\n` +
      `📅 <b>Plan:</b> ${PLAN_LABEL[row.plan_id] || row.plan_id}\n` +
      `👤 <b>Buyer Chat ID:</b> <code>${row.telegram_chat_id}</code>\n` +
      `⏳ <b>Expiry:</b> ${expiry}`;
    const ok = await sendMessage(text);
    console.log('sale notification tiktok', ok ? 'sent' : 'failed', 'order', row.order_id);
    // Mark seen even on failure after retries, so one bad order cannot
    // block or spam later notifications.
    seen.add(row.order_id);
  }
  state.seen = [...seen].slice(-500);
  saveState(state);
}

(async () => {
  let state = loadState();
  if (!state) {
    // First run: mark all existing orders as seen — notify only future sales.
    const db = new DatabaseSync(DB_PATH, { readOnly: true });
    let ids = [];
    try {
      ids = db.prepare('SELECT order_id FROM bot_orders').all().map((r) => r.order_id);
    } finally {
      db.close();
    }
    state = { seen: ids.slice(-500) };
    saveState(state);
    console.log(`key-notify-watcher initialized, ${ids.length} existing orders marked seen`);
  } else {
    console.log('key-notify-watcher started');
  }
  for (;;) {
    try {
      await poll(state);
    } catch (e) {
      console.error('key-notify-watcher poll error', String(e));
    }
    await new Promise((r) => setTimeout(r, POLL_MS));
  }
})();
