// IndexNow: tells Bing, Yandex, Seznam, Naver etc. (and through Bing, ChatGPT search / Copilot)
// which URLs changed, so they are re-crawled within minutes instead of days.
// The key is public by design: it is served at /<KEY>.txt to prove we own the host.
const https = require('https');
const db = require('../db');

const KEY = '39db389cd3b06e682f55295f023707b4';
const HOST = 'paneledu.com';
const BASE = 'https://' + HOST;

let ready;
function ensure() {
  if (!ready) ready = db.query(`CREATE TABLE IF NOT EXISTS indexnow_sent (
    url VARCHAR(512) PRIMARY KEY, sent_at DATETIME NOT NULL) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`).catch(e => { ready = null; throw e; });
  return ready;
}

function post(urlList) {
  const body = JSON.stringify({ host: HOST, key: KEY, keyLocation: `${BASE}/${KEY}.txt`, urlList });
  return new Promise(resolve => {
    const r = https.request({ hostname: 'api.indexnow.org', path: '/indexnow', method: 'POST', timeout: 20000,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Content-Length': Buffer.byteLength(body) } }, res => {
      res.resume(); res.on('end', () => resolve(res.statusCode));
    });
    r.on('timeout', () => r.destroy(new Error('timeout')));
    r.on('error', e => { console.error('indexnow:', e.message); resolve(0); });
    r.end(body);
  });
}

// Submit absolute or site-relative URLs. Local dev/test runs are skipped.
async function submit(urls) {
  const list = [...new Set((urls || []).map(u => (u.startsWith('http') ? u : BASE + u)).filter(u => u.startsWith(BASE)))];
  if (!list.length) return { submitted: 0 };
  if (['development', 'test'].includes(process.env.NODE_ENV)) return { submitted: 0, skipped: process.env.NODE_ENV };
  let ok = 0; const codes = [];
  for (let i = 0; i < list.length; i += 10000) {
    const chunk = list.slice(i, i + 10000);
    const code = await post(chunk);
    codes.push(code);
    if (code === 200 || code === 202) {
      ok += chunk.length;
      try {
        await ensure();
        for (let j = 0; j < chunk.length; j += 500) {
          const part = chunk.slice(j, j + 500);
          await db.query(`INSERT INTO indexnow_sent (url, sent_at) VALUES ${part.map(() => '(?, NOW())').join(',')}
            ON DUPLICATE KEY UPDATE sent_at = NOW()`, part);
        }
      } catch (e) { console.error('indexnow log:', e.message); }
    }
  }
  console.log(`indexnow: ${ok}/${list.length} submitted (${codes.join(',')})`);
  return { submitted: ok, total: list.length, status: codes };
}

// Fire-and-forget helper for request handlers.
function ping(urls) { submit(urls).catch(e => console.error('indexnow:', e.message)); }

// Submit sitemap entries that were never sent, or whose lastmod is newer than the last send.
async function syncSitemap(entries) {
  await ensure();
  const [rows] = await db.query('SELECT url, sent_at FROM indexnow_sent');
  const sent = new Map(rows.map(r => [r.url, new Date(r.sent_at)]));
  const due = entries.filter(([u, , , d]) => {
    const s = sent.get(BASE + u);
    return !s || (d && new Date(String(d).slice(0, 10)) > s);
  }).map(([u]) => u);
  return submit(due);
}

module.exports = { KEY, submit, ping, syncSitemap };
