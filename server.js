require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const { auth, requireRole, signToken } = require('./middleware/auth');
const db = require('./db');

const app = express();
app.use(cors());
// Baseline security headers (no CSP yet: pages use inline scripts, Cesium and Google Maps)
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000');
  next();
});
app.use(express.json({ limit: '5mb' }));
const { chromeMiddleware, injectChrome } = require('./utils/chrome');
const blog = require('./utils/blog');
const keyFacts = require('./utils/keyFacts');
const STARTED_AT = new Date().toISOString();
app.use(chromeMiddleware);
// Blog is rendered from content/blog/*.md; it must precede express.static (public/blog/ exists).
const guide = require('./utils/guide');
const highlights = require('./utils/highlights');
const searchTerms = require('./utils/searchTerms');
const guidePosts = async () => { try { return [...await guide.listPublished(), ...await guide.listPublishedExams(), ...await guide.listPublishedRoutes(), ...await guide.listPublishedPathways()]; } catch (e) { console.error('guide list:', e.message); return []; } };
app.get('/blog', async (req, res) => res.type('html').set('Cache-Control', 'public, max-age=300').send(blog.renderIndex(req.query, await guidePosts())));
app.get('/blog/feed.xml', async (req, res) => res.type('application/rss+xml').send(blog.renderFeed(await guidePosts())));
app.get('/blog/:slug', async (req, res) => {
  const html = blog.renderPost(req.params.slug);
  if (html) return res.type('html').set('Cache-Control', 'public, max-age=300').send(html);
  try {
    const id = await guide.entityIdForSlug(req.params.slug);
    const g = id && await guide.buildGuide(id);
    if (g) return res.type('html').set('Cache-Control', 'public, max-age=300').send(guide.renderGuidePage(g));
    if (await guide.pathwaySlugExists(req.params.slug)) {
      const pg = await guide.buildPathwayGuide(req.params.slug);
      if (pg) return res.type('html').set('Cache-Control', 'public, max-age=300').send(guide.renderGuidePage(pg));
    }
    if (await guide.routeSlugExists(req.params.slug)) {
      const rg = await guide.buildRouteGuide(req.params.slug);
      if (rg) return res.type('html').set('Cache-Control', 'public, max-age=300').send(guide.renderGuidePage(rg));
    }
    const ek = await guide.examKeyForSlug(req.params.slug);
    const eg = ek && await guide.buildExamGuide(ek);
    if (eg) return res.type('html').set('Cache-Control', 'public, max-age=300').send(guide.renderGuidePage(eg));
  } catch (e) { console.error('guide page:', e.message); }
  res.status(404).sendFile(path.join(__dirname, 'public/404.html'));
});

// Deployed commit (used to confirm a deploy has gone live).
app.get('/api/version', (req, res) => {
  try {
    const head = fs.readFileSync(path.join(__dirname, '.git/HEAD'), 'utf8').trim();
    const ref = head.startsWith('ref: ') ? head.slice(5) : null;
    let sha = ref ? (fs.existsSync(path.join(__dirname, '.git', ref)) ? fs.readFileSync(path.join(__dirname, '.git', ref), 'utf8').trim() : null) : head;
    if (!sha && ref) { const pk = fs.readFileSync(path.join(__dirname, '.git/packed-refs'), 'utf8').split('\n').find(l => l.endsWith(' ' + ref)); sha = pk ? pk.split(' ')[0] : null; }
    res.set('Cache-Control', 'no-store').json({ commit: sha ? sha.slice(0, 7) : null, started: STARTED_AT });
  } catch (e) { res.json({ commit: null, started: STARTED_AT }); }
});
// Dynamic sitemap: static pages, blog posts and every active university page.
async function sitemapEntries() {
  const urls = [['/', 'daily', '1.0'], ['/match', 'weekly', '0.9'], ['/programs', 'daily', '0.9'], ['/test', 'monthly', '0.7'], ['/blog', 'weekly', '0.8'], ['/about', 'yearly', '0.4'], ['/apply', 'monthly', '0.6']];
  blog.loadPosts().forEach(p => urls.push(['/blog/' + p.slug, 'monthly', '0.7', p.updated || p.date]));
  (await guidePosts()).forEach(p => urls.push(['/blog/' + p.slug, 'weekly', '0.7', p.date]));
  const [rows] = await db.query("SELECT id FROM entities WHERE status != 'inactive' ORDER BY id");
  rows.forEach(r => urls.push(['/university?id=' + r.id, 'weekly', '0.6']));
  return urls;
}
const indexnow = require('./utils/indexnow');
// IndexNow ownership proof: the key file must be served at the site root.
app.get('/' + indexnow.KEY + '.txt', (req, res) => res.type('text/plain').send(indexnow.KEY));
// After each start (i.e. every deploy) tell IndexNow engines about new or updated sitemap URLs.
setTimeout(() => sitemapEntries().then(indexnow.syncSitemap).catch(e => console.error('indexnow sync:', e.message)), 60000);
app.get('/sitemap.xml', async (req, res) => {
  try {
    const base = 'https://paneledu.com';
    const urls = await sitemapEntries();
    const x = urls.map(([u, f, p, d]) => `<url><loc>${base}${u.replace(/&/g, '&amp;')}</loc>${d ? `<lastmod>${String(d).slice(0, 10)}</lastmod>` : ''}<changefreq>${f}</changefreq><priority>${p}</priority></url>`).join('');
    res.type('application/xml').set('Cache-Control', 'public, max-age=3600').send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${x}</urlset>`);
  } catch (e) { res.status(500).type('text/plain').send('sitemap error'); }
});
// Home and any directly requested .html page go through sendFile so they receive the shared chrome.
app.get(['/', '/index.html'], (req, res) => res.sendFile(path.join(__dirname, 'public/index.html')));
// Dashboards live in folders; serve them before express.static so they get the shared chrome (and no 301 to /portal/).
app.get(['/portal', '/portal/'], (req, res) => res.sendFile(path.join(__dirname, 'public/portal/index.html')));
app.get(['/affiliate', '/affiliate/'], (req, res) => res.sendFile(path.join(__dirname, 'public/affiliate/index.html')));
app.get(['/admin', '/admin/'], (req, res) => res.sendFile(path.join(__dirname, 'public/admin/index.html')));
app.get('/test.html', (req, res) => res.redirect(301, '/test'));
app.get(/^\/[\w\/-]+\.html$/, (req, res, next) => {
  const f = path.resolve(__dirname, 'public', '.' + req.path);
  if (!f.startsWith(path.resolve(__dirname, 'public') + path.sep) || !fs.existsSync(f)) return next();
  res.sendFile(f);
});
app.use(express.static('public', {
  setHeaders(res, file) {
    if (/\/(fonts|img)\//.test(file)) res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    else if (/\.(css|js)$/.test(file)) res.setHeader('Cache-Control', 'public, max-age=300, must-revalidate');
  }
}));

// Serve admin panel at /admin
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/admin/index.html'));
});

// Serve university detail page at /university?id=...
// Injects dynamic SEO meta tags server-side so crawlers see them without JS
const htmlEsc = s => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
let universityHtmlCache = null;
const TYPE_TR = { 'Bachelor Programs': 'Lisans', 'Master Programs': 'Yüksek Lisans', 'Foundation Programs': 'Foundation', 'Pathway Programs': 'Pathway',
  'Pre-Master Programs': 'Pre-Master', 'Diploma Programs': 'Diploma', 'Certificate Programs': 'Sertifika', 'Other Credentials': 'Diğer' };
async function renderProgramListSSR(id, uniName) {
  const [rows] = await db.query(
    `SELECT p.name, p.duration, p.tuition_fee, p.tuition_currency, p.language_of_instruction, pt.name AS type_name
     FROM programs p JOIN entity_locations el ON el.id = p.entity_location_id LEFT JOIN program_types pt ON pt.id = p.program_type_id
     WHERE el.entity_id = ? AND p.status = 'active' ORDER BY pt.name, p.name LIMIT 400`, [id]);
  if (!rows.length) return '';
  const byType = {};
  rows.forEach(r => (byType[r.type_name || 'Other Credentials'] = byType[r.type_name || 'Other Credentials'] || []).push(r));
  const summary = Object.entries(byType).map(([t, a]) => `${a.length} ${TYPE_TR[t] || t}`).join(', ');
  const fee = r => r.tuition_fee > 0 ? `${r.tuition_currency || ''} ${Number(r.tuition_fee).toLocaleString('en-US', { maximumFractionDigits: 0 })}/yıl` : '';
  const lists = Object.entries(byType).map(([t, a]) =>
    `<h3 style="font-size:1rem;margin:18px 0 6px">${htmlEsc(TYPE_TR[t] || t)} (${a.length})</h3><ul style="padding-left:18px;margin:0">` +
    a.map(r => `<li>${htmlEsc(r.name)}${[r.duration, r.language_of_instruction, fee(r)].filter(Boolean).length ? ' — ' + htmlEsc([r.duration, r.language_of_instruction, fee(r)].filter(Boolean).join(' · ')) : ''}</li>`).join('') +
    '</ul>').join('');
  return `<div class="ssr-progs"><h2 style="font-size:1.2rem">${htmlEsc(uniName)} programları</h2><p>${rows.length} program: ${htmlEsc(summary)}.</p>${lists}</div>`;
}
app.get('/university', async (req, res) => {
  const id = parseInt(req.query.id);
  if (!id) return res.sendFile(path.join(__dirname, 'public/university.html'));
  try {
    const [[u]] = await db.query(
      `SELECT e.name, e.description_en, e.logo_url, el.city, el.country
       FROM entities e
       LEFT JOIN entity_locations el ON el.id = (SELECT MIN(id) FROM entity_locations WHERE entity_id = e.id)
       WHERE e.id = ? AND e.status != 'inactive'`,
      [id]
    );
    if (!u) return res.status(404).sendFile(path.join(__dirname, 'public/404.html'));

    if (!universityHtmlCache) universityHtmlCache = fs.readFileSync(path.join(__dirname, 'public/university.html'), 'utf8');
    const title = blog.seoTitle(`${u.name} — PANELEDU`);
    const loc = [u.city, u.country].filter(Boolean).join(', ');
    const desc = blog.seoDesc(u.description_en
      || `${u.name}${loc ? ' · ' + loc : ''} — programs, admission requirements and tuition fees on PANELEDU.`);
    const pageUrl = `https://paneledu.com/university?id=${id}`;
    const meta = [
      `<title>${htmlEsc(title)}</title>`,
      `<meta name="description" content="${htmlEsc(desc)}">`,
      `<link rel="canonical" href="${pageUrl}">`,
      `<meta property="og:type" content="website">`,
      `<meta property="og:title" content="${htmlEsc(title)}">`,
      `<meta property="og:description" content="${htmlEsc(desc)}">`,
      `<meta property="og:url" content="${pageUrl}">`,
      u.logo_url ? `<meta property="og:image" content="${htmlEsc(u.logo_url)}">` : '',
      `<meta name="twitter:card" content="summary">`,
      `<meta name="twitter:title" content="${htmlEsc(title)}">`,
      `<meta name="twitter:description" content="${htmlEsc(desc)}">`,
    ].filter(Boolean).join('\n  ');
    let html = universityHtmlCache.replace('<title>University — PANELEDU</title>', meta);
    // Server-render the name, location, description and program list so crawlers that don't run
    // JavaScript (GPTBot, ClaudeBot, PerplexityBot …) see the content. The page script replaces it.
    try {
      html = html.replace('<h1 class="uni-name" id="uName"></h1>', `<h1 class="uni-name" id="uName">${htmlEsc(u.name)}</h1>`)
        .replace('<span id="uLoc"></span>', `<span id="uLoc">${htmlEsc(loc)}</span>`);
      if (u.description_en) html = html.replace('<p class="desc d-none" id="uDesc"></p>', `<p class="desc" id="uDesc">${htmlEsc(u.description_en)}</p>`);
      html = html.replace('<div id="progList"></div>', `<div id="progList">${await renderProgramListSSR(id, u.name)}</div>`);
    } catch (e) { console.error('university ssr:', e.message); }
    try {
      const hl = await highlights.get(id);
      const sec = hl ? highlights.renderSection(u.name, hl) : '';
      if (sec) html = html.replace('</main>', sec + '</main>').replace('</head>', '<link href="/css/highlights.css?v=20261204b" rel="stylesheet"></head>');
    } catch (e) { console.error('highlights on university page:', e.message); }
    try {
      let kf = keyFacts.render(await guide.getProfile('entity', id), u.name);
      if (!kf) {
        const [kr] = await db.query(`SELECT p.name, p.tuition_fee, p.tuition_currency, p.english_req_type, p.english_req_score, p.intake_months,
            p.application_deadline, p.scholarship_available, p.scholarship_amount, pt.name AS type_name
          FROM programs p JOIN entity_locations el ON el.id = p.entity_location_id LEFT JOIN program_types pt ON pt.id = p.program_type_id
          WHERE el.entity_id = ? AND p.status = 'active'`, [id]);
        kf = keyFacts.renderAuto(kr, u.name);
      }
      if (kf) html = html.replace('<div class="u-tools">', kf + '<div class="u-tools">').replace('</head>', '<link href="/css/keyfacts.css?v=20261210b" rel="stylesheet"></head>');
    } catch (e) { console.error('key facts on university page:', e.message); }
    try {
      const g = await guide.buildGuide(id);
      if (g) html = html.replace('</main>', guide.renderUniversitySection(g) + '</main>').replace('</head>', '<link href="/css/guide.css?v=20261016" rel="stylesheet"></head>');
    } catch (e) { console.error('guide on university page:', e.message); }
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(injectChrome(html));
  } catch (e) {
    res.sendFile(path.join(__dirname, 'public/university.html'));
  }
});

// Serve program search page at /programs
app.get('/programs', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/programs.html'));
});

// Proposal basket page (admin/advisor — auth enforced client-side + PDF endpoint)
app.get('/proposal', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/proposal.html'));
});

// Blog
app.get('/match', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/match.html'));
});

app.get('/apply', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/apply.html'));
});

app.get('/acceptance', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/acceptance.html'));
});

app.get('/test', (req, res) => {
  res.sendFile(path.join(__dirname, 'pages/test.html'));
});



// Public portal pages
app.get('/login', (req, res) => res.sendFile(path.join(__dirname, 'public/login.html')));
app.get('/register', (req, res) => res.sendFile(path.join(__dirname, 'public/register.html')));
app.get('/portal', (req, res) => res.sendFile(path.join(__dirname, 'public/portal/index.html')));
app.get('/affiliate', (req, res) => res.sendFile(path.join(__dirname, 'public/affiliate/index.html')));

// Legal / company pages
app.get('/about', (req, res) => res.sendFile(path.join(__dirname, 'public/about.html')));
app.get('/privacy', (req, res) => res.sendFile(path.join(__dirname, 'public/privacy.html')));
app.get('/terms', (req, res) => res.sendFile(path.join(__dirname, 'public/terms.html')));

// Seed first admin from env vars if no admin users exist
const bcrypt = require('bcryptjs');
async function seedAdmin() {
  if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) return;
  try {
    const [[count]] = await db.query("SELECT COUNT(*) as n FROM users WHERE role='admin'");
    if (count.n > 0) return;
    const hash = await bcrypt.hash(process.env.ADMIN_PASSWORD, 12);
    await db.query(
      'INSERT INTO users (email, password_hash, name, role, status) VALUES (?,?,?,?,?)',
      [process.env.ADMIN_EMAIL.toLowerCase(), hash, 'Admin', 'admin', 'active']
    );
    console.log('[auth] First admin user created:', process.env.ADMIN_EMAIL);
  } catch (e) { console.error('[auth] Seed admin failed:', e.message); }
}
seedAdmin();

// Auth routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/admin/users', require('./routes/users'));
app.use('/api/affiliate', require('./routes/affiliate'));
app.use('/api/user', require('./routes/userPortal'));
const applications = require('./routes/applications');
app.use('/api/public/applications', applications.publicRouter);
app.use('/api/admin/applications', requireRole('admin'), applications.adminRouter);
app.use('/api/admin/tiers', requireRole('admin'), require('./routes/subscriptions'));
const contributions = require('./routes/contributions');
app.use('/api/contributions', contributions.publicRouter);
app.use('/api/admin/contributions', requireRole('admin'), contributions.adminRouter);

// Provider affiliate links (IELTS/TOEFL/Duolingo/etc) — tracked redirect so
// the destination URL can be swapped from the admin panel without a deploy.
app.get('/api/go/:provider', async (req, res) => {
  try {
    const [[row]] = await db.query(
      'SELECT url FROM affiliate_links WHERE provider_key = ?',
      [req.params.provider.toLowerCase()]
    );
    if (!row) return res.status(404).send('Unknown provider.');
    db.query('UPDATE affiliate_links SET clicks = clicks + 1 WHERE provider_key = ?', [req.params.provider.toLowerCase()]).catch(() => {});
    res.redirect(302, row.url);
  } catch (e) { res.status(500).send('Error.'); }
});

app.get('/api/admin/affiliate-links', requireRole('admin'), async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM affiliate_links ORDER BY provider_key');
    res.json(rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.patch('/api/admin/affiliate-links/:id', requireRole('admin'), async (req, res) => {
  try {
    const sets = [], vals = [];
    if (req.body.url !== undefined) { sets.push('url = ?'); vals.push(String(req.body.url).slice(0, 500)); }
    if (req.body.label !== undefined) { sets.push('label = ?'); vals.push(String(req.body.label).slice(0, 100)); }
    if (!sets.length) return res.status(400).json({ error: 'Nothing to update.' });
    vals.push(req.params.id);
    await db.query(`UPDATE affiliate_links SET ${sets.join(', ')} WHERE id = ?`, vals);
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// English level test: the e-mail is required BEFORE the test starts and becomes a lead right away.
// If a lead with the same e-mail already exists, no second row is created: the event is added to that
// lead as a dated "student message" (lead_messages) instead.
const EMAIL_RE_T = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let leadMsgReady = null;
const ensureLeadMessages = () => leadMsgReady || (leadMsgReady = db.query(`CREATE TABLE IF NOT EXISTS lead_messages (
  id INT AUTO_INCREMENT PRIMARY KEY, lead_id INT NOT NULL, body TEXT NOT NULL, kind VARCHAR(30) DEFAULT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, INDEX idx_lead (lead_id))`).catch(e => { leadMsgReady = null; throw e; }));
app.post('/api/public/english-test/start', async (req, res) => {
  try {
    const email = String((req.body || {}).email || '').toLowerCase().trim();
    if (!EMAIL_RE_T.test(email) || email.length > 200) return res.status(400).json({ error: 'Valid email required.' });
    await ensureLeadMessages();
    const [[ex]] = await db.query('SELECT id FROM leads WHERE email = ? ORDER BY id ASC LIMIT 1', [email]);
    if (ex) {
      const [m] = await db.query("INSERT INTO lead_messages (lead_id, body, kind) VALUES (?, ?, 'english_test')", [ex.id, 'İngilizce testini çözmeye başladı (henüz bitirmedi)']);
      return res.json({ ok: true, lead_id: ex.id, msg_id: m.insertId });
    }
    const [r] = await db.query("INSERT INTO leads (student_name, email, message) VALUES ('', ?, ?)", [email, 'İngilizce testine başladı (henüz bitirmedi)']);
    res.json({ ok: true, lead_id: r.insertId, msg_id: null });
  } catch (e) { res.status(500).json({ error: e.message }); }
});
app.post('/api/public/english-test', async (req, res) => {
  try {
    const { email, level, score, answers, lead_id, msg_id } = req.body || {};
    if (!email || !EMAIL_RE_T.test(email)) return res.status(400).json({ error: 'Valid email required.' });
    if (!level || !score && score !== 0) return res.status(400).json({ error: 'Missing result data.' });
    const cleanEmail = email.toLowerCase().trim();
    await db.query(
      'INSERT INTO english_test_results (email, level, score, answers) VALUES (?, ?, ?, ?)',
      [cleanEmail, level, parseInt(score) || 0, JSON.stringify(answers || [])]
    );
    try {
      await ensureLeadMessages();
      const msg = `İngilizce testi sonucu: ${level} (${parseInt(score) || 0}/20 doğru)`;
      let done = false;
      if (msg_id && lead_id) {
        const [u] = await db.query("UPDATE lead_messages m JOIN leads l ON l.id = m.lead_id SET m.body = ? WHERE m.id = ? AND m.lead_id = ? AND l.email = ?", [msg, parseInt(msg_id) || 0, parseInt(lead_id) || 0, cleanEmail]);
        done = u.affectedRows > 0;
      } else if (lead_id) {
        const [u] = await db.query('UPDATE leads SET message = ? WHERE id = ? AND email = ?', [msg, parseInt(lead_id) || 0, cleanEmail]);
        done = u.affectedRows > 0;
      }
      if (!done) {
        const [[ex]] = await db.query('SELECT id FROM leads WHERE email = ? ORDER BY id ASC LIMIT 1', [cleanEmail]);
        if (ex) await db.query("INSERT INTO lead_messages (lead_id, body, kind) VALUES (?, ?, 'english_test')", [ex.id, msg]);
        else await db.query("INSERT INTO leads (student_name, email, message) VALUES ('', ?, ?)", [cleanEmail, msg]);
      }
    } catch (e) {
      console.error('[english-test] lead save failed:', e.message);
    }
    res.json({ ok: true });
    const { sendEnglishTestResult } = require('./utils/mailer');
    sendEnglishTestResult(email, level, score).catch(() => {});
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/admin/english-test', requireRole('admin'), async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT id, email, level, score, created_at FROM english_test_results ORDER BY created_at DESC LIMIT 500'
    );
    res.json(rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.delete('/api/admin/english-test/:id', requireRole('admin'), async (req, res) => {
  try {
    await db.query('DELETE FROM english_test_results WHERE id = ?', [req.params.id]);
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Legacy admin login — maps to new JWT system for backward compatibility
app.post('/api/admin/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
  try {
    const [[user]] = await db.query(
      "SELECT id, email, name, role, password_hash, status FROM users WHERE email=? AND role='admin' LIMIT 1",
      [email.toLowerCase().trim()]
    );
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    if (user.status !== 'active') return res.status(403).json({ error: 'Account inactive' });
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
    res.json({ token: signToken(user) });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/admin/logout', (req, res) => res.json({ success: true }));

// Health check (public)
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Database connection test (admin only: the response exposes DB user, name and socket path)
app.get('/api/db-check', requireRole('admin'), async (req, res) => {
  const mode = process.env.DB_SOCKET ? 'socket' : 'tcp';
  const config = {
    mode,
    socket: process.env.DB_SOCKET || null,
    host: process.env.DB_SOCKET ? null : (process.env.DB_HOST || 'localhost'),
    dbUser: process.env.DB_USER || null,
    dbName: process.env.DB_NAME || null
  };
  try {
    await db.query('SELECT 1');
    res.json({ database: 'connected', message: 'Database connection works.', config });
  } catch (e) {
    res.status(500).json({
      database: 'failed',
      error: e.message,
      config,
      hint: 'Check that DB_USER, DB_PASSWORD and DB_NAME match the cPanel MySQL settings.'
    });
  }
});

// ── Rankings lookup ──────────────────────────────────────────────────────────
// Primary source: Wikipedia's standardized university rankings infobox
// (QS_W, THE_W, ARWU_W params). Fallback: plain Gemini for missing fields.
const https = require('https');
const crypto = require('crypto');

function httpsGetJson(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'StudyAbroadAdmin/1.0 (study abroad admin panel; contact via site)' } }, r => {
      let d = '';
      r.on('data', c => d += c);
      r.on('end', () => {
        try { resolve(JSON.parse(d)); }
        catch (e) { reject(new Error('Non-JSON response from ' + new URL(url).hostname + ' (possibly rate-limited, try again in a minute): ' + d.slice(0, 80))); }
      });
    }).on('error', reject);
  });
}

// Parses infobox values like "55", "=58" (tied) or "101-150" / "551–600" (range → lower bound)
function parseRank(raw) {
  if (!raw) return null;
  const m = String(raw).match(/(\d+)/);
  return m ? parseInt(m[1]) : null;
}

async function lookupRankingsForName(name) {
  const out = {
    qs_rank: null, qs_year: null, the_rank: null, the_year: null,
    shanghai_rank: null, shanghai_year: null, leiden_rank: null, leiden_year: null,
    sources: []
  };

  // 1. Wikipedia rankings infobox — primary source.
  try {
    const search = await httpsGetJson(
      'https://en.wikipedia.org/w/api.php?action=query&list=search&format=json&srlimit=1&srsearch=' +
      encodeURIComponent(name)
    );
    const title = search.query?.search?.[0]?.title;
    if (title) {
      const page = await httpsGetJson(
        'https://en.wikipedia.org/w/api.php?action=parse&format=json&prop=wikitext&page=' +
        encodeURIComponent(title)
      );
      const wikitext = page.parse?.wikitext?.['*'] || '';
      const grab = p => {
        const m = wikitext.match(new RegExp(p + '\\s*=\\s*([^|\\n<]+)'));
        return m ? m[1].trim() : null;
      };
      out.qs_rank = parseRank(grab('QS_W'));
      out.qs_year = parseRank(grab('QS_W_year'));
      out.the_rank = parseRank(grab('THE_W'));
      out.the_year = parseRank(grab('THE_W_year'));
      out.shanghai_rank = parseRank(grab('ARWU_W'));
      out.shanghai_year = parseRank(grab('ARWU_W_year'));
      if (out.qs_rank || out.the_rank || out.shanghai_rank) {
        out.sources.push('wikipedia');
      }
    }
  } catch (wikiErr) {
    out.sources.push('wikipedia-unavailable: ' + wikiErr.message.slice(0, 60));
  }

  // 2. Gemini fallback for anything still missing (plain generation, free tier)
  const key = process.env.GEMINI_KEY;
  const missing = ['qs', 'the', 'shanghai', 'leiden'].filter(k => !out[k + '_rank']);
  if (key && key !== 'your_gemini_key_here' && missing.length) {
    const prompt = `What are the most recent world university rankings for "${name}"?
Only answer for these systems: ${missing.join(', ')} (qs = QS World University Rankings, the = Times Higher Education, shanghai = ARWU/Shanghai Ranking, leiden = CWTS Leiden Ranking).
Return ONLY a JSON object like {"qs_rank":55,"qs_year":2025,...} using keys <system>_rank and <system>_year.
Use null when you are not confident. For ranges like 201-300 use the lower bound.`;
    const body = JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0 }
    });
    try {
      const gem = await new Promise((resolve, reject) => {
        const rq = https.request({
          hostname: 'generativelanguage.googleapis.com',
          path: '/v1beta/models/gemini-flash-latest:generateContent',
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }
        }, r => {
          let d = '';
          r.on('data', c => d += c);
          r.on('end', () => resolve({ status: r.statusCode, body: d }));
        });
        rq.on('error', reject);
        rq.write(body);
        rq.end();
      });
      if (gem.status === 200) {
        const text = JSON.parse(gem.body).candidates?.[0]?.content?.parts?.[0]?.text || '';
        const jm = text.match(/\{[\s\S]*\}/);
        if (jm) {
          const g = JSON.parse(jm[0]);
          let usedGemini = false;
          for (const k of missing) {
            if (g[k + '_rank']) {
              out[k + '_rank'] = parseRank(g[k + '_rank']);
              out[k + '_year'] = parseRank(g[k + '_year']);
              usedGemini = true;
            }
          }
          if (usedGemini) out.sources.push('gemini');
        }
      }
    } catch {}
  }

  return out;
}

app.get('/api/lookup/rankings', requireRole('admin'), async (req, res) => {
  const name = (req.query.name || '').trim();
  if (!name) return res.status(400).json({ error: 'name required' });
  try {
    res.json(await lookupRankingsForName(name));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ── Bulk rankings job system ─────────────────────────────────────────────────
const bulkJobs = {};

async function processBulkRankings(jobId, entities) {
  const job = bulkJobs[jobId];
  job.total = entities.length;
  const delay = ms => new Promise(r => setTimeout(r, ms));

  for (const { id, name } of entities) {
    if (job.stopRequested) { job.status = 'stopped'; return; }
    try {
      const r = await lookupRankingsForName(name);
      await db.query(
        `UPDATE entities SET
          qs_rank=?, qs_rank_year=?, the_rank=?, the_rank_year=?,
          leiden_rank=?, leiden_rank_year=?, shanghai_rank=?, shanghai_rank_year=?
         WHERE id=?`,
        [r.qs_rank, r.qs_year, r.the_rank, r.the_year,
         r.leiden_rank, r.leiden_year, r.shanghai_rank, r.shanghai_year, id]
      );
      job.results.push({ id, name, ...r });
    } catch (e) {
      job.errors.push({ id, name, error: e.message });
    }
    job.processed++;
    if (job.processed < job.total && !job.stopRequested) await delay(1500);
  }
  job.status = 'done';
}

app.post('/api/bulk/rankings', requireRole('admin'), async (req, res) => {
  const { mode } = req.body;
  try {
    let entities;
    if (mode === 'missing') {
      const [rows] = await db.query(
        `SELECT id, name FROM entities WHERE qs_rank IS NULL AND the_rank IS NULL AND shanghai_rank IS NULL ORDER BY name`
      );
      entities = rows;
    } else {
      const [rows] = await db.query(`SELECT id, name FROM entities ORDER BY name`);
      entities = rows;
    }
    if (!entities.length) return res.json({ jobId: null, total: 0, message: 'No entities to process' });

    const jobId = crypto.randomBytes(8).toString('hex');
    bulkJobs[jobId] = { status: 'running', processed: 0, total: entities.length, results: [], errors: [], stopRequested: false };
    processBulkRankings(jobId, entities);
    res.json({ jobId, total: entities.length });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/bulk/rankings/:jobId', requireRole('admin'), (req, res) => {
  const job = bulkJobs[req.params.jobId];
  if (!job) return res.status(404).json({ error: 'Job not found' });
  res.json(job);
});

app.delete('/api/bulk/rankings/:jobId', requireRole('admin'), (req, res) => {
  const job = bulkJobs[req.params.jobId];
  if (!job) return res.status(404).json({ error: 'Job not found' });
  job.stopRequested = true;
  res.json({ success: true });
});

// ── Bulk geo-lookup (Google Places → Nominatim fallback) ──────────────────────
const { resolveCoordinates } = require('./utils/geoLookup');
const { sendLeadNotification, sendLeadReply, sendApplicationReminder } = require('./utils/mailer');
const geoJobs = {};

async function processBulkGeo(jobId, locations) {
  const job = geoJobs[jobId];
  job.total = locations.length;
  const delay = ms => new Promise(r => setTimeout(r, ms));

  for (const loc of locations) {
    if (job.stopRequested) { job.status = 'stopped'; return; }
    try {
      const r = await resolveCoordinates({ name: loc.entity_name, city: loc.city, country: loc.country });
      if (r) {
        const updates = ['latitude=?', 'longitude=?'];
        const vals = [r.lat, r.lng];
        if (r.city) { updates.push('city=?'); vals.push(r.city); }
        vals.push(loc.location_id);
        await db.query(`UPDATE entity_locations SET ${updates.join(', ')} WHERE id=?`, vals);

        const [existing] = await db.query('SELECT id FROM orbit_configs WHERE entity_location_id=?', [loc.location_id]);
        if (!existing.length) {
          await db.query(
            `INSERT INTO orbit_configs (entity_location_id, orbit_center_lat, orbit_center_lng,
             orbit_altitude, orbit_pitch, orbit_initial_heading, orbit_range,
             orbit_rotation_type, orbit_rotation_speed, scan_effect_enabled)
             VALUES (?, ?, ?, 400, -45, 0, 400, '360', 0.12, 0)`,
            [loc.location_id, r.lat, r.lng]
          );
        } else {
          await db.query(
            'UPDATE orbit_configs SET orbit_center_lat=?, orbit_center_lng=? WHERE entity_location_id=? AND orbit_center_lat IS NULL AND coord_locked=0',
            [r.lat, r.lng, loc.location_id]
          );
        }
        job.results.push({ entity_name: loc.entity_name, lat: r.lat, lng: r.lng, city: r.city || loc.city, display_name: r.display, source: r.source });
      } else {
        job.notFound.push({ entity_name: loc.entity_name });
      }
    } catch (e) {
      job.errors.push({ entity_name: loc.entity_name, error: e.message });
    }
    job.processed++;
    if (job.processed < job.total && !job.stopRequested) await delay(400);
  }
  job.status = 'done';
}

app.post('/api/bulk/geo-lookup', requireRole('admin'), async (req, res) => {
  const { mode } = req.body; // 'missing' (default) or 'all'
  try {
    const whereClause = mode === 'all' ? '1=1' : '(el.latitude IS NULL OR el.longitude IS NULL)';
    const [rows] = await db.query(`
      SELECT el.id as location_id, e.name as entity_name, el.city, el.country
      FROM entity_locations el
      JOIN entities e ON e.id = el.entity_id
      WHERE ${whereClause}
      ORDER BY e.name
    `);
    if (!rows.length) return res.json({ jobId: null, total: 0, message: 'All entities already have coordinates' });
    const jobId = crypto.randomBytes(8).toString('hex');
    geoJobs[jobId] = { status: 'running', processed: 0, total: rows.length, results: [], notFound: [], errors: [], stopRequested: false };
    processBulkGeo(jobId, rows);
    res.json({ jobId, total: rows.length });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/bulk/geo-lookup/:jobId', requireRole('admin'), (req, res) => {
  const job = geoJobs[req.params.jobId];
  if (!job) return res.status(404).json({ error: 'Job not found' });
  res.json(job);
});

app.delete('/api/bulk/geo-lookup/:jobId', requireRole('admin'), (req, res) => {
  const job = geoJobs[req.params.jobId];
  if (!job) return res.status(404).json({ error: 'Job not found' });
  job.stopRequested = true;
  res.json({ success: true });
});

// ── Bulk entity import ────────────────────────────────────────────────────────
app.post('/api/bulk/import', requireRole('admin'), async (req, res) => {
  const { names, type = 'university', status = 'active' } = req.body;
  if (!Array.isArray(names) || !names.length) return res.status(400).json({ error: 'names array required' });

  let created = 0, skipped = 0, errors = 0;
  for (const rawName of names) {
    const name = String(rawName).trim();
    if (!name) continue;
    try {
      const [existing] = await db.query('SELECT id FROM entities WHERE name = ?', [name]);
      if (existing.length) { skipped++; continue; }
      await db.query(
        'INSERT INTO entities (name, type, status) VALUES (?, ?, ?)',
        [name, type, status]
      );
      created++;
    } catch (e) {
      errors++;
    }
  }
  res.json({ created, skipped, errors });
});

// Language detection by visitor IP
app.get('/api/public/lang', (req, res) => {
  try {
    const geoip = require('geoip-lite');
    const rawIp = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.ip || '';
    const ip = rawIp.replace(/^::ffff:/, '');
    const geo = geoip.lookup(ip);
    const lang = (geo && geo.country === 'TR') ? 'tr' : 'en';
    res.json({ lang, country: geo ? geo.country : null });
  } catch (e) {
    res.json({ lang: 'tr', country: null });
  }
});

// Public universities list (no auth — for the public orbit picker page)
app.get('/api/public/universities', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT e.id, e.name, e.type, e.logo_url, e.description_en, e.featured,
        e.qs_rank, e.the_rank, e.shanghai_rank, e.leiden_rank,
        el.city, el.country, el.continent,
        el.latitude, el.longitude,
        oc.orbit_center_lat, oc.orbit_center_lng, oc.orbit_altitude,
        oc.orbit_pitch, oc.orbit_initial_heading, oc.orbit_range,
        oc.orbit_rotation_speed, oc.orbit_rotation_type,
        oc.scan_target_lat, oc.scan_target_lng, oc.scan_effect_enabled
      FROM entities e
      LEFT JOIN entity_locations el ON el.id = (
        SELECT MIN(id) FROM entity_locations WHERE entity_id = e.id
      )
      LEFT JOIN orbit_configs oc ON oc.entity_location_id = el.id
      WHERE e.status != 'inactive'
      ORDER BY e.featured DESC, e.name
    `);
    res.json(rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Public university detail with all programs
app.get('/api/public/universities/:id', async (req, res) => {
  try {
    const [[entity]] = await db.query(`
      SELECT e.id, e.name, e.type, e.website_url, e.logo_url, e.description_en,
        e.qs_rank, e.qs_rank_year, e.the_rank, e.the_rank_year,
        e.shanghai_rank, e.shanghai_rank_year, e.leiden_rank, e.leiden_rank_year,
        el.id as location_id, el.city, el.country, el.continent,
        el.latitude, el.longitude,
        el.closest_airport_name, el.closest_airport_code, el.flight_duration_from_ist_min,
        oc.orbit_center_lat, oc.orbit_center_lng, oc.orbit_altitude,
        oc.orbit_pitch, oc.orbit_initial_heading, oc.orbit_range,
        oc.orbit_rotation_speed, oc.orbit_rotation_type,
        oc.scan_target_lat, oc.scan_target_lng, oc.scan_effect_enabled
      FROM entities e
      LEFT JOIN entity_locations el ON el.id = (SELECT MIN(id) FROM entity_locations WHERE entity_id = e.id)
      LEFT JOIN orbit_configs oc ON oc.entity_location_id = el.id
      WHERE e.id = ? AND e.status != 'inactive'
    `, [req.params.id]);
    if (!entity) return res.status(404).json({ error: 'Not found' });

    const [programs] = await db.query(`
      SELECT p.*,
        pt.name as type_name
      FROM programs p
      JOIN program_types pt ON pt.id = p.program_type_id
      JOIN entity_locations el ON el.id = p.entity_location_id
      WHERE el.entity_id = ? AND p.status = 'active'
      ORDER BY pt.name, p.name
    `, [req.params.id]);

    res.json({ ...entity, programs });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Paginated, server-filtered program search used by /programs.
// ── University guides (public JSON for agents; admin editing) ───────────────
// School highlights ("Neden bu okul?"): public JSON (published only) + admin bulk write / review
app.get('/api/public/universities/:id/highlights', async (req, res) => {
  try {
    const h = await highlights.get(parseInt(req.params.id));
    if (!h) return res.status(404).json({ error: 'No published highlights for this university.' });
    res.set('Cache-Control', 'public, max-age=300'); res.json(h);
  } catch (e) { res.status(500).json({ error: e.message }); }
});
app.get('/api/admin/highlights', requireRole('admin'), async (req, res) => {
  try { res.json(await highlights.listAll()); } catch (e) { res.status(500).json({ error: e.message }); }
});
app.get('/api/admin/highlights/:id', requireRole('admin'), async (req, res) => {
  try { res.json(await highlights.get(parseInt(req.params.id), { includeDraft: true }) || {}); } catch (e) { res.status(500).json({ error: e.message }); }
});
app.put('/api/admin/highlights', requireRole('admin'), async (req, res) => {
  try {
    const items = (req.body || {}).items;
    const saved = await highlights.setMany(items);
    indexnow.ping((Array.isArray(items) ? items : []).filter(i => i && i.status === 'published').map(i => '/university?id=' + parseInt(i.entity_id, 10)));
    res.json({ ok: true, saved });
  } catch (e) { res.status(500).json({ error: e.message }); }
});
app.patch('/api/admin/highlights/:id', requireRole('admin'), async (req, res) => {
  try { await highlights.setStatus(parseInt(req.params.id), (req.body || {}).status); indexnow.ping(['/university?id=' + parseInt(req.params.id, 10)]); res.json({ ok: true }); } catch (e) { res.status(500).json({ error: e.message }); }
});
app.post('/api/admin/faculty-sync', requireRole('admin'), async (req, res) => {
  try { res.json(await faculty.sync()); } catch (e) { res.status(500).json({ error: e.message }); }
});
// IndexNow: POST {} sends every sitemap URL again; POST {urls:[...]} sends just those.
app.post('/api/admin/indexnow', requireRole('admin'), async (req, res) => {
  try {
    const urls = Array.isArray((req.body || {}).urls) && req.body.urls.length ? req.body.urls : (await sitemapEntries()).map(e => e[0]);
    res.json(await indexnow.submit(urls));
  } catch (e) { res.status(500).json({ error: e.message }); }
});
app.get('/api/public/universities/:id/guide', async (req, res) => {
  try {
    const g = await guide.buildGuide(parseInt(req.params.id));
    if (!g) return res.status(404).json({ error: 'No published guide for this university.' });
    res.set('Cache-Control', 'public, max-age=300');
    res.json({ ...g, sections: g.sections.map(({ answer_html, ...s }) => s) });
  } catch (e) { res.status(500).json({ error: e.message }); }
});
app.get('/api/public/exams/:key/guide', async (req, res) => {
  try {
    const g = await guide.buildExamGuide(req.params.key);
    if (!g) return res.status(404).json({ error: 'No published guide for this exam.' });
    res.set('Cache-Control', 'public, max-age=300');
    res.json({ ...g, sections: g.sections.map(({ answer_html, ...s }) => s) });
  } catch (e) { res.status(500).json({ error: e.message }); }
});
app.get('/api/public/guides', async (req, res) => {
  try { res.set('Cache-Control', 'public, max-age=300'); res.json(await guidePosts()); } catch (e) { res.status(500).json({ error: e.message }); }
});
const adminGuide = express.Router();
adminGuide.get('/spec', (req, res) => res.json({ questions: guide.QUESTIONS.map(q => ({ id: q.id, group: q.group, intro: !!q.intro })), groups: guide.GROUPS,
  entity_facts: guide.ENTITY_FACTS, country_facts: guide.COUNTRY_FACTS, country_tr: guide.COUNTRY_TR }));
adminGuide.get('/list', async (req, res) => {
  try {
    await guide.getProfile('entity', 0); // makes sure the table exists
    const [rows] = await db.query(
      `SELECT e.id, e.name, el.country, el.city,
              (SELECT COUNT(*) FROM programs p JOIN entity_locations l ON l.id = p.entity_location_id WHERE l.entity_id = e.id AND p.status = 'active') AS programs
       FROM entities e LEFT JOIN entity_locations el ON el.id = (SELECT MIN(id) FROM entity_locations WHERE entity_id = e.id)
       WHERE e.status != 'inactive' ORDER BY el.country, e.name`);
    const [gp] = await db.query("SELECT ref, status, slug, updated_at FROM guide_profiles WHERE scope = 'entity'");
    const by = {}; gp.forEach(g => { by[g.ref] = g; });
    res.json(rows.map(r => ({ ...r, status: (by[r.id] || {}).status || null, slug: (by[r.id] || {}).slug || null, guide_updated: (by[r.id] || {}).updated_at || null })));
  } catch (e) { res.status(500).json({ error: e.message }); }
});
adminGuide.get('/entity/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id); const p = await guide.getProfile('entity', id);
    const g = await guide.buildGuide(id, { preview: true });
    if (!g) return res.status(404).json({ error: 'Entity not found' });
    res.json({ profile: { status: p.status, slug: p.slug || g.slug, data: p.data, updated_at: p.updated_at }, guide: g });
  } catch (e) { res.status(500).json({ error: e.message }); }
});
adminGuide.put('/entity/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id); const { status, slug, data } = req.body || {};
    await guide.saveProfile('entity', id, { status, slug, data });
    res.json({ ok: true });
  } catch (e) { res.status(e.code === 'ER_DUP_ENTRY' ? 409 : 500).json({ error: e.code === 'ER_DUP_ENTRY' ? 'Bu bağlantı adresi başka bir okulda kullanılıyor.' : e.message }); }
});
adminGuide.get('/exams', async (req, res) => {
  try {
    await guide.getProfile('exam', 'x');
    const [gp] = await db.query("SELECT ref, status, slug, updated_at FROM guide_profiles WHERE scope = 'exam'");
    const by = {}; gp.forEach(g => { by[g.ref] = g; });
    res.json(guide.EXAM_ORDER.map(k => ({ key: k, name: guide.EXAMS[k].name, kind: guide.EXAMS[k].kind, status: (by[k] || {}).status || 'draft', slug: (by[k] || {}).slug || guide.EXAMS[k].slug })));
  } catch (e) { res.status(500).json({ error: e.message }); }
});
adminGuide.get('/exam/:key', async (req, res) => {
  try {
    const key = req.params.key; const p = await guide.getProfile('exam', key);
    const g = await guide.buildExamGuide(key, { preview: true });
    if (!g) return res.status(404).json({ error: 'Unknown exam' });
    res.json({ profile: { status: p.status, slug: p.slug || g.slug, data: p.data, updated_at: p.updated_at }, guide: g, facts_spec: guide.EXAM_FACTS, questions: guide.EXAM_QUESTIONS.map(q => ({ id: q.id, group: 'sinav', intro: !!q.intro })) });
  } catch (e) { res.status(500).json({ error: e.message }); }
});
adminGuide.put('/exam/:key', async (req, res) => {
  try { const { status, slug, data } = req.body || {}; await guide.saveProfile('exam', req.params.key, { status, slug, data }); res.json({ ok: true }); }
  catch (e) { res.status(e.code === 'ER_DUP_ENTRY' ? 409 : 500).json({ error: e.code === 'ER_DUP_ENTRY' ? 'Bu bağlantı adresi kullanılıyor.' : e.message }); }
});
adminGuide.get('/routes', async (req, res) => {
  try {
    const rows = await guide.routeEntries();
    res.json(rows.map(r => { const f = (r.data && r.data.facts) || {}; return { slug: r.ref, status: r.status, partner: f.partner || '', country: f.country || '',
      bachelors: (f.bachelor_degrees || []).length, masters: (f.master_degrees || []).length }; }).sort((a, b) => (a.country + a.partner).localeCompare(b.country + b.partner)));
  } catch (e) { res.status(500).json({ error: e.message }); }
});
adminGuide.delete('/route/:slug', async (req, res) => {
  try { await guide.deleteRoute(req.params.slug); res.json({ ok: true }); } catch (e) { res.status(500).json({ error: e.message }); }
});
adminGuide.get('/pathways', async (req, res) => {
  try {
    const rows = await guide.pathwayEntries();
    res.json(rows.map(r => { const f = (r.data && r.data.facts) || {}; return { slug: r.ref, status: r.status, centre: f.centre || '', partner: f.partner || '', degree: f.degree || '', level: f.level || '' }; })
      .sort((a, b) => (a.centre + a.partner + a.degree).localeCompare(b.centre + b.partner + b.degree)));
  } catch (e) { res.status(500).json({ error: e.message }); }
});
adminGuide.get('/pathway/:slug', async (req, res) => {
  try {
    const slug = req.params.slug; const p = await guide.getProfile('pathway', slug);
    const g = await guide.buildPathwayGuide(slug, { preview: true });
    res.json({ profile: { status: p.status, slug, data: p.data, updated_at: p.updated_at }, guide: g || { sections: [], data: { unresolved: [] }, name: slug, slug, token_names: [] }, facts_spec: guide.PATHWAY_FACTS, questions: guide.PATHWAY_QUESTIONS.map(q => ({ id: q.id, group: 'gecis', intro: !!q.intro })) });
  } catch (e) { res.status(500).json({ error: e.message }); }
});
adminGuide.put('/pathway/:slug', async (req, res) => {
  try { const { status, data } = req.body || {}; await guide.saveProfile('pathway', req.params.slug, { status, slug: req.params.slug, data }); res.json({ ok: true }); }
  catch (e) { res.status(500).json({ error: e.message }); }
});
adminGuide.delete('/pathway/:slug', async (req, res) => {
  try { await guide.deletePathway(req.params.slug); res.json({ ok: true }); } catch (e) { res.status(500).json({ error: e.message }); }
});
adminGuide.get('/route/:slug', async (req, res) => {
  try {
    const slug = req.params.slug; const p = await guide.getProfile('route', slug);
    const g = await guide.buildRouteGuide(slug, { preview: true });
    res.json({ profile: { status: p.status, slug, data: p.data, updated_at: p.updated_at }, guide: g || { sections: [], data: { unresolved: [] }, name: slug, slug, token_names: [] }, facts_spec: guide.ROUTE_FACTS, questions: guide.ROUTE_QUESTIONS.map(q => ({ id: q.id, group: 'gecis', intro: !!q.intro })) });
  } catch (e) { res.status(500).json({ error: e.message }); }
});
adminGuide.put('/route/:slug', async (req, res) => {
  try { const { status, data } = req.body || {}; await guide.saveProfile('route', req.params.slug, { status, slug: req.params.slug, data }); res.json({ ok: true }); }
  catch (e) { res.status(500).json({ error: e.message }); }
});
adminGuide.get('/country/:name', async (req, res) => {
  try { const p = await guide.getProfile('country', req.params.name); res.json({ data: p.data, updated_at: p.updated_at }); } catch (e) { res.status(500).json({ error: e.message }); }
});
adminGuide.put('/country/:name', async (req, res) => {
  try { await guide.saveProfile('country', req.params.name, { status: 'published', slug: null, data: req.body && req.body.data }); res.json({ ok: true }); }
  catch (e) { res.status(500).json({ error: e.message }); }
});
app.use('/api/admin/guide', requireRole('admin'), adminGuide);

// ── School matching (shared by /match and AI agents) ────────────────────────
// GET  /api/public/match/schema : machine-readable profile description + taxonomy
// GET|POST /api/public/match    : profile -> ranked schools with reasons
const matcher = require('./utils/matcher');
const faculty = require('./utils/faculty');
faculty.start();
let _fieldMap = { at: 0, map: null };
async function fieldsByGroup() {
  if (_fieldMap.map && Date.now() - _fieldMap.at < 3600e3) return _fieldMap.map;
  const [rows] = await db.query('SELECT DISTINCT field FROM programs WHERE field IS NOT NULL AND status = "active"');
  const map = {};
  rows.forEach(r => { const g = matcher.macroField(r.field); if (g) (map[g] = map[g] || []).push(r.field); });
  _fieldMap = { at: Date.now(), map };
  return map;
}
app.get('/api/public/match/schema', (req, res) => {
  res.set('Cache-Control', 'public, max-age=3600');
  res.json({ profile: matcher.PROFILE_SCHEMA, fields: matcher.FIELD_GROUPS, regions: matcher.REGIONS,
    usage: 'GET /api/public/match?degree=master&fields=Engineering,AI%20%26%20Technology&english=B1-B2&budget=5-10k&region=Europe  or POST the same keys as JSON.',
    reasons: { english_ok: 'meets English requirement', english_close: 'within 1 IELTS band', english_short: 'below requirement', no_english_req: 'no English test required',
      top_ranked: 'QS/THE top 200', in_budget: 'fee inside budget', fee_unknown: 'fee not published', scholarship: 'scholarship available', bridge_route: 'foundation/pre-master/pathway route' } });
});
async function runMatch(req, res) {
  try {
    const raw = req.method === 'POST' ? (req.body || {}) : req.query;
    const profile = matcher.normalizeProfile(raw);
    const scope = matcher.sqlScope(profile);
    const where = ['p.status = "active"', 'e.status != "inactive"', 'pt.name IN (' + scope.types.map(() => '?').join(',') + ')'];
    const vals = [...scope.types];
    if (scope.countries.length) { where.push('el.country IN (' + scope.countries.map(() => '?').join(',') + ')'); vals.push(...scope.countries); }
    if (scope.groups.length) {
      const map = await fieldsByGroup();
      const fine = [].concat(...scope.groups.map(g => map[g] || []));
      if (!fine.length) return res.json({ profile, total: 0, schools: [] });
      where.push('p.field IN (' + fine.map(() => '?').join(',') + ')'); vals.push(...fine);
    }
    const [rows] = await db.query(
      `SELECT p.id, p.name, p.field, p.duration, p.tuition_fee, p.tuition_currency, p.english_req_type, p.english_req_score,
              p.requirements_json, p.scholarship_available, p.international_eligible, p.source_url,
              pt.name AS type_name, e.id AS university_id, e.name AS university_name, e.qs_rank, e.the_rank, el.city, el.country
       FROM programs p JOIN program_types pt ON pt.id = p.program_type_id
       JOIN entity_locations el ON el.id = p.entity_location_id JOIN entities e ON e.id = el.entity_id
       WHERE ${where.join(' AND ')}`, vals);
    res.set('Cache-Control', 'no-store');
    res.json(matcher.matchProfile(raw, rows));
  } catch (e) { res.status(500).json({ error: e.message }); }
}
app.get('/api/public/match', runMatch);
app.post('/api/public/match', runMatch);

// GET /api/public/programs/search?q=&type=a,b&category=a,b&field=a,b&country=a,b
//   &budget=free|lt5|5-10|10-15|gt15&scholarship=1&eng=IELTS,None&sort=&page=1&per=24
// "all=1" returns up to ALL_CAP rows in one response (used for the eligibility check).
const ALL_CAP = 2500;
app.get('/api/public/programs/search', async (req, res) => {
  try {
    const csv = v => (v ? String(v).split(',').map(x => x.trim()).filter(Boolean).slice(0, 40) : []);
    const where = ['p.status = "active"', 'e.status != "inactive"'];
    const vals = [];
    const q = String(req.query.q || '').trim().slice(0, 100);
    // Turkish queries are translated to the English terms used in the catalogue (utils/searchTerms.js).
    const ex = searchTerms.expand(q);
    const COLS = ['p.name', 'p.field', 'e.name', 'el.country', 'el.city', 'pt.name'];
    for (const group of ex.groups) {
      const parts = [];
      for (const term of group) {
        const like = '%' + String(term).trim().replace(/[\\%_]/g, m => '\\' + m) + '%';
        COLS.forEach(c => { parts.push(c + ' LIKE ?'); vals.push(like); });
      }
      if (parts.length) where.push('(' + parts.join(' OR ') + ')');
    }
    const inList = (col, arr) => { if (arr.length) { where.push(col + ' IN (' + arr.map(() => '?').join(',') + ')'); vals.push(...arr); } };
    inList('pt.name', csv(req.query.type));
    inList('pt.category', csv(req.query.category));
    inList('p.field', csv(req.query.field));
    // Faculty (one of matcher.FIELD_GROUPS or 'Other') is stored per program by utils/faculty.js.
    inList('p.faculty', csv(req.query.faculty).filter(f => f === 'Other' || matcher.FIELD_GROUPS.includes(f)));
    inList('el.country', csv(req.query.country));
    if (req.query.entity_id) { where.push('e.id = ?'); vals.push(parseInt(req.query.entity_id) || 0); }
    if (req.query.scholarship === '1') where.push('p.scholarship_available = 1');
    const eng = csv(req.query.eng);
    if (eng.length) {
      where.push('COALESCE(p.english_req_type, "None") IN (' + eng.map(() => '?').join(',') + ')'); vals.push(...eng);
    }
    // "free" = fee explicitly 0. NULL means the fee is unknown, so it must not count as free.
    const B = { free: 'p.tuition_fee = 0', lt5: 'p.tuition_fee >= 0 AND p.tuition_fee < 5000',
      '5-10': 'p.tuition_fee >= 5000 AND p.tuition_fee < 10000', '10-15': 'p.tuition_fee >= 10000 AND p.tuition_fee < 15000', gt15: 'p.tuition_fee >= 15000' };
    if (B[req.query.budget]) where.push('(' + B[req.query.budget] + ')');

    const SORT = {
      name: 'p.name, e.name',
      'fee-asc': 'p.tuition_fee IS NULL, p.tuition_fee, e.name, p.name',
      'fee-desc': 'p.tuition_fee IS NULL, p.tuition_fee DESC, e.name, p.name',
      qs: 'e.qs_rank IS NULL, e.qs_rank, e.name, p.name',
    };
    let order = SORT[req.query.sort] || 'e.featured DESC, e.qs_rank IS NULL, e.qs_rank, e.name, p.name';
    // With a text query and no explicit sort, programmes whose NAME matches every term group come first.
    const orderVals = [];
    if (ex.groups.length && !SORT[req.query.sort]) {
      const conds = ex.groups.map(g => '(' + g.map(term => { orderVals.push('%' + String(term).trim().replace(/[\\%_]/g, m => '\\' + m) + '%'); return 'p.name LIKE ?'; }).join(' OR ') + ')');
      order = 'CASE WHEN ' + conds.join(' AND ') + ' THEN 0 ELSE 1 END, ' + order;
    }
    const from = `FROM programs p
      JOIN program_types pt ON pt.id = p.program_type_id
      JOIN entity_locations el ON el.id = p.entity_location_id
      JOIN entities e ON e.id = el.entity_id
      WHERE ${where.join(' AND ')}`;

    const all = req.query.all === '1';
    const per = all ? ALL_CAP : Math.min(Math.max(parseInt(req.query.per) || 24, 1), 100);
    const page = all ? 1 : Math.max(parseInt(req.query.page) || 1, 1);
    const [[{ total }]] = await db.query('SELECT COUNT(*) AS total ' + from, vals);
    const [items] = await db.query(
      `SELECT p.*, pt.name AS type_name, pt.category AS type_category,
              e.id AS university_id, e.name AS university_name, e.logo_url AS university_logo_url,
              e.website_url AS university_website_url, e.qs_rank, e.the_rank, el.city, el.country
       ${from} ORDER BY ${order} LIMIT ? OFFSET ?`, [...vals, ...orderVals, per, (page - 1) * per]);
    res.set('Cache-Control', 'public, max-age=60');
    res.json({ total, page, per, capped: all && total > ALL_CAP, interpreted: ex.interpreted, items });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Public programs search (filterable)
app.get('/api/public/programs', async (req, res) => {
  try {
    const { q, country, type, domain, max_fee, lang, eng_type, scholarship, entity_id } = req.query;
    let where = ['p.status = "active"', 'e.status != "inactive"'];
    const vals = [];
    if (entity_id) { where.push('e.id = ?'); vals.push(parseInt(entity_id)); }
    if (q) { where.push('(p.name LIKE ? OR e.name LIKE ?)'); vals.push(`%${q}%`, `%${q}%`); }
    if (country) { where.push('el.country = ?'); vals.push(country); }
    if (type) { where.push('pt.name = ?'); vals.push(type); }
    if (domain) { where.push('p.description_en LIKE ?'); vals.push(`%${domain}%`); }
    if (max_fee) { where.push('(p.tuition_fee IS NULL OR p.tuition_fee <= ?)'); vals.push(parseFloat(max_fee)); }
    if (lang) { where.push('p.language_of_instruction LIKE ?'); vals.push(`%${lang}%`); }
    if (eng_type) { where.push('p.english_req_type = ?'); vals.push(eng_type); }
    if (scholarship === '1') { where.push('p.scholarship_available = 1'); }

    const [rows] = await db.query(`
      SELECT p.*,
        pt.name as type_name, pt.category as type_category,
        e.id as university_id, e.name as university_name,
        e.logo_url as university_logo_url, e.website_url as university_website_url,
        e.qs_rank, e.the_rank,
        el.city, el.country
      FROM programs p
      JOIN program_types pt ON pt.id = p.program_type_id
      JOIN entity_locations el ON el.id = p.entity_location_id
      JOIN entities e ON e.id = el.entity_id
      WHERE ${where.join(' AND ')}
      ORDER BY e.name, p.name
      LIMIT ${Math.min(Math.max(parseInt(req.query.limit) || 500, 1), 10000)}
    `, vals);
    res.json(rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Public filter options (distinct values for dropdowns)
app.get('/api/public/filter-options', async (req, res) => {
  try {
    const [[countries], [types], [fields], [categories], [[stats]]] = await Promise.all([
      db.query(`SELECT el.country, COUNT(p.id) AS n FROM entity_locations el JOIN entities e ON e.id=el.entity_id LEFT JOIN programs p ON p.entity_location_id=el.id AND p.status='active' WHERE e.status != 'inactive' AND el.country IS NOT NULL GROUP BY el.country ORDER BY n DESC, el.country`),
      db.query(`SELECT DISTINCT pt.name FROM program_types pt JOIN programs p ON p.program_type_id=pt.id WHERE p.status='active' ORDER BY pt.name`),
      db.query(`SELECT DISTINCT p.field FROM programs p WHERE p.status='active' AND p.field IS NOT NULL AND p.field != '' ORDER BY p.field`),
      db.query(`SELECT DISTINCT pt.category FROM program_types pt JOIN programs p ON p.program_type_id=pt.id WHERE p.status='active' ORDER BY pt.category`),
      db.query(`SELECT COUNT(*) as total_programs, COUNT(DISTINCT el.entity_id) as total_unis,
                       COALESCE(SUM(p.scholarship_available),0) as total_scholarship,
                       COUNT(DISTINCT el.country) as total_countries
                FROM programs p
                JOIN entity_locations el ON el.id = p.entity_location_id
                JOIN entities e ON e.id = el.entity_id
                WHERE p.status = 'active' AND e.status != 'inactive'`)
    ]);
    res.json({
      countries: countries.map(r => r.country),
      types: types.map(r => r.name),
      fields: fields.map(r => r.field),
      categories: categories.map(r => r.category),
      faculties: [...matcher.FIELD_GROUPS, 'Other'],
      stats: {
        total_programs: stats.total_programs,
        total_unis: stats.total_unis,
        total_scholarship: stats.total_scholarship,
        total_countries: stats.total_countries
      }
    });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Submit a lead (public — no auth)
app.post('/api/public/leads', async (req, res) => {
  try {
    const { student_name, email, phone, message, program_id, program_name, university_id, university_name, country } = req.body;
    if (!student_name || !email) return res.status(400).json({ error: 'Name and email are required.' });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Invalid email address.' });
    const [r] = await db.query(
      `INSERT INTO leads (student_name, email, phone, message, program_id, program_name, university_id, university_name, country)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [student_name.trim(), email.trim(), phone || null, message || null,
       program_id || null, program_name || null, university_id || null, university_name || null, country || null]
    );
    res.json({ id: r.insertId });
    sendLeadNotification({ student_name: student_name.trim(), email: email.trim(), phone, message, program_name, university_name, country });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Admin dashboard stats
app.get('/api/admin/dashboard', requireRole('admin'), async (req, res) => {
  try {
    const [
      [[leads]],
      [dailyLeads],
      [[apps]]
    ] = await Promise.all([
      db.query(`SELECT COUNT(*) as total,
        COALESCE(SUM(status='new'),0) as new_count,
        COALESCE(SUM(status='contacted'),0) as contacted,
        COALESCE(SUM(status='converted'),0) as converted
        FROM leads`),
      db.query(`SELECT DATE(created_at) as day, COUNT(*) as count
        FROM leads
        WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL 29 DAY)
        GROUP BY DATE(created_at)
        ORDER BY day ASC`),
      db.query(`SELECT COUNT(*) as total,
        COALESCE(SUM(status='submitted'),0) as submitted,
        COALESCE(SUM(status='reviewing'),0) as reviewing,
        COALESCE(SUM(status='approved'),0) as approved,
        COALESCE(SUM(status='rejected'),0) as rejected
        FROM applications`)
    ]);

    // Fill in missing days with 0
    const trend = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const day = d.toISOString().slice(0, 10);
      const found = dailyLeads.find(r => r.day.toISOString?.().slice(0, 10) === day || String(r.day).slice(0, 10) === day);
      trend.push({ day, count: found ? Number(found.count) : 0 });
    }

    res.json({ leads, apps, trend });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Admin: list leads
app.get('/api/admin/leads', requireRole('admin'), async (req, res) => {
  try {
    const { status, q } = req.query;
    let where = [];
    const vals = [];
    if (status) { where.push('status = ?'); vals.push(status); }
    if (q) { where.push('(student_name LIKE ? OR email LIKE ? OR university_name LIKE ? OR program_name LIKE ?)'); vals.push(`%${q}%`,`%${q}%`,`%${q}%`,`%${q}%`); }
    const [rows] = await db.query(
      `SELECT * FROM leads ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY created_at DESC LIMIT 500`,
      vals
    );
    res.json(rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Admin: delete a lead
app.delete('/api/admin/leads/:id', requireRole('admin'), async (req, res) => {
  try {
    await db.query('DELETE FROM leads WHERE id = ?', [req.params.id]);
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Admin: update lead status / notes
app.patch('/api/admin/leads/:id', requireRole('admin'), async (req, res) => {
  try {
    const { status, notes } = req.body;
    const sets = [], vals = [];
    if (status) { sets.push('status=?'); vals.push(status); }
    if (notes !== undefined) { sets.push('notes=?'); vals.push(notes); }
    if (!sets.length) return res.status(400).json({ error: 'Nothing to update.' });
    vals.push(req.params.id);
    await db.query(`UPDATE leads SET ${sets.join(', ')} WHERE id=?`, vals);
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Admin: list replies for a lead
app.get('/api/admin/leads/:id/messages', requireRole('admin'), async (req, res) => {
  try {
    await ensureLeadMessages();
    const [rows] = await db.query('SELECT id, body, kind, created_at FROM lead_messages WHERE lead_id = ? ORDER BY created_at ASC', [req.params.id]);
    res.json(rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
});
app.get('/api/admin/leads/:id/replies', requireRole('admin'), async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT id, body, sent_by, created_at FROM lead_replies WHERE lead_id = ? ORDER BY created_at ASC',
      [req.params.id]
    );
    res.json(rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Admin: reply to a lead (emails the student + saves to history)
app.post('/api/admin/leads/:id/reply', requireRole('admin'), async (req, res) => {
  try {
    const body = (req.body.body || '').trim();
    if (!body) return res.status(400).json({ error: 'Reply message is required.' });
    const [[lead]] = await db.query('SELECT id, student_name, email, status FROM leads WHERE id = ?', [req.params.id]);
    if (!lead) return res.status(404).json({ error: 'Lead not found.' });

    const sent = await sendLeadReply(lead.email, lead.student_name, body);
    if (!sent) return res.status(500).json({ error: 'Email could not be sent. Check SMTP settings.' });

    await db.query('INSERT INTO lead_replies (lead_id, body, sent_by) VALUES (?, ?, ?)',
      [lead.id, body, req.user.email || 'admin']);
    // Move a brand-new lead to "contacted" once we've replied
    if (lead.status === 'new') await db.query("UPDATE leads SET status = 'contacted' WHERE id = ?", [lead.id]);
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Admin: lead stats count
app.get('/api/admin/leads/stats', requireRole('admin'), async (req, res) => {
  try {
    const [[counts]] = await db.query(
      `SELECT COUNT(*) as total,
        SUM(status='new') as new_count,
        SUM(status='contacted') as contacted,
        SUM(status='converted') as converted
       FROM leads`
    );
    res.json(counts);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Admin: export leads as CSV
app.get('/api/admin/leads/export', requireRole('admin'), async (req, res) => {
  try {
    const [rows] = await db.query(`SELECT * FROM leads ORDER BY created_at DESC`);
    const cols = ['id','created_at','student_name','email','phone','program_name','university_name','country','status','message','notes'];
    const escape = v => v == null ? '' : `"${String(v).replace(/"/g,'""')}"`;
    const csv = [cols.join(','), ...rows.map(r => cols.map(c => escape(r[c])).join(','))].join('\r\n');
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="leads_${new Date().toISOString().slice(0,10)}.csv"`);
    res.send(csv);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Proposal PDF export (admin + advisor)
app.use('/api/proposals', requireRole('admin', 'advisor'), require('./routes/proposals'));

// Protected API routes
const providersUtil = require('./utils/providers');
// Staff only (admin + advisor): which provider each school belongs to. Never exposed publicly.
app.get('/api/staff/providers', requireRole('admin', 'advisor'), async (req, res) => {
  try { res.set('Cache-Control', 'private, max-age=60'); res.json({ providers: providersUtil.PROVIDERS, map: await providersUtil.getMap() }); }
  catch (e) { res.status(500).json({ error: e.message }); }
});
app.put('/api/admin/providers/:entityId', requireRole('admin'), async (req, res) => {
  try { res.json({ ok: true, providers: await providersUtil.setProviders(parseInt(req.params.entityId), (req.body || {}).providers) }); }
  catch (e) { res.status(500).json({ error: e.message }); }
});
// Staff only (admin + advisor): internal agency notes per program (minimum requirements). Never exposed publicly.
const agencyNotes = require('./utils/agencyNotes');
app.get('/api/staff/program-notes', requireRole('admin', 'advisor'), async (req, res) => {
  try { res.set('Cache-Control', 'private, max-age=60'); res.json({ map: await agencyNotes.getMany(String(req.query.ids || '').split(',')) }); }
  catch (e) { res.status(500).json({ error: e.message }); }
});
app.put('/api/admin/program-notes', requireRole('admin'), async (req, res) => {
  try { res.json({ ok: true, saved: await agencyNotes.setMany((req.body || {}).items, (req.body || {}).source) }); }
  catch (e) { res.status(500).json({ error: e.message }); }
});
const agentHandoff = require('./routes/agent');
app.use('/api/agent', agentHandoff.pub);
app.post('/api/admin/agent-token', requireRole('admin'), agentHandoff.createToken);
app.get('/api/admin/agent-results', requireRole('admin'), agentHandoff.listResults);
app.delete('/api/admin/agent-token', requireRole('admin'), agentHandoff.revokeTokens);
app.use('/api/admin/fee-gaps', requireRole('admin'), require('./routes/feeGaps'));
app.use('/api/admin/page-audit', requireRole('admin'), require('./routes/pageAudit'));
app.use('/api/entities', requireRole('admin'), require('./routes/entities'));
app.use('/api/locations', requireRole('admin'), require('./routes/locations'));
app.use('/api/programs', requireRole('admin'), require('./routes/programs'));
app.use('/api/orbit', requireRole('admin'), require('./routes/orbit'));
app.use('/api/program-types', requireRole('admin'), require('./routes/programTypes'));
app.use('/api/bulk/csv-import', requireRole('admin'), require('./routes/csvImport'));

// Scheduled reminder endpoint — call from cPanel cron with CRON_SECRET
// e.g. curl -H "Authorization: Bearer SECRET" "https://paneledu.com/api/auto/remind"
app.get('/api/auto/remind', async (req, res) => {
  const authHeader = req.headers.authorization || '';
  const provided = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : req.query.k;
  if (!process.env.CRON_SECRET || provided !== process.env.CRON_SECRET) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  try {
    const [apps] = await db.query(
      `SELECT * FROM applications WHERE status IN ('submitted','reviewing')
       AND email IS NOT NULL
       AND created_at < DATE_SUB(NOW(), INTERVAL 3 DAY)
       ORDER BY created_at ASC LIMIT 50`
    );
    let sent = 0;
    for (const app of apps) {
      const ok = await sendApplicationReminder(app, '').catch(() => false);
      if (ok) sent++;
    }
    res.json({ ok: true, sent, total: apps.length });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ── Auto-deploy webhook ───────────────────────────────────────────────────────
// GitHub sends a POST here on every push. Pulls latest code and restarts.
const { sendCriticalAlert } = require('./utils/mailer');
const DEPLOY_LOG_PATH = path.join(__dirname, 'logs', 'last-deploy.json');

app.post('/api/deploy', (req, res) => {
  const secret = process.env.DEPLOY_SECRET;
  if (!secret || req.query.secret !== secret) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  res.json({ ok: true, message: 'Deploy started' });
  setTimeout(() => {
    require('child_process').exec(
      `cd "${__dirname}" && git pull 2>&1 && npm install --production 2>&1`,
      async (err, out) => {
        console.log('[deploy]', out || err?.message);
        try {
          fs.mkdirSync(path.dirname(DEPLOY_LOG_PATH), { recursive: true });
          fs.writeFileSync(DEPLOY_LOG_PATH, JSON.stringify({
            ok: !err, timestamp: new Date().toISOString(), output: out || err?.message || '',
          }));
        } catch (e) { console.error('[deploy] failed to write deploy log:', e.message); }
        if (err) {
          await sendCriticalAlert('Deploy failed', `git pull / npm install failed on paneledu.com:\n\n${out || err.message}`).catch(() => {});
        }
        process.exit(0); // Passenger auto-restarts the app
      }
    );
  }, 300);
});

// Scheduled health-check endpoint — call from cPanel cron with CRON_SECRET.
// Alerts only on a real problem (DB down or last deploy failed); silent otherwise.
// e.g. curl -H "Authorization: Bearer SECRET" "https://paneledu.com/api/auto/monitor"
app.get('/api/auto/monitor', async (req, res) => {
  const authHeader = req.headers.authorization || '';
  const provided = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : req.query.k;
  if (!process.env.CRON_SECRET || provided !== process.env.CRON_SECRET) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  const problems = [];
  try {
    await db.query('SELECT 1');
  } catch (e) {
    problems.push(`Database unreachable: ${e.message}`);
  }
  try {
    const lastDeploy = JSON.parse(fs.readFileSync(DEPLOY_LOG_PATH, 'utf8'));
    if (!lastDeploy.ok) {
      problems.push(`Last deploy (${lastDeploy.timestamp}) failed:\n${lastDeploy.output}`);
    }
  } catch (e) { /* no deploy log yet — nothing deployed since this feature shipped */ }

  if (problems.length) {
    await sendCriticalAlert('Critical issue on paneledu.com', problems.join('\n\n---\n\n')).catch(() => {});
  }
  res.json({ ok: problems.length === 0, problems });
});

// 404 handler — must be last
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'public/404.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
