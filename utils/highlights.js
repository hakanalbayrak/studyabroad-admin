/*
 * School highlights ("Neden bu okul?"): sourced selling points, rankings, graduate outcomes,
 * innovation figures and anonymised career paths per institution.
 *
 *   research output (JSON, every figure with a source URL)
 *     -> clean()  drops anything without an http(s) source, trims lengths
 *     -> entity_highlights.data  (status draft | published)
 *     -> renderSection()  server-rendered block on the university page + public JSON
 *
 * Rules kept here on purpose: nothing is shown without a source link, and no field is meant
 * to carry a person's name (career paths are "field -> role at company/sector").
 */
'use strict';
const db = require('../db');

let ready = null;
function ensure() {
  if (!ready) {
    ready = db.query(`CREATE TABLE IF NOT EXISTS entity_highlights (
      entity_id INT NOT NULL PRIMARY KEY,
      status ENUM('draft','published') NOT NULL DEFAULT 'draft',
      data MEDIUMTEXT NOT NULL,
      confidence VARCHAR(10) DEFAULT NULL,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP)`).catch(e => { ready = null; throw e; });
  }
  return ready;
}

const str = (v, n) => (v == null ? '' : String(v).replace(/\s+/g, ' ').trim().slice(0, n));
const url = v => { const s = str(v, 500); return /^https?:\/\/[^\s<>"']+$/i.test(s) ? s : ''; };
const list = (a, n) => (Array.isArray(a) ? a.slice(0, n) : []);

// Keep only well-formed, sourced items.
function clean(d) {
  d = d || {};
  const out = { summary_tr: str(d.summary_tr, 600) };
  out.selling_points = list(d.selling_points, 8).map(x => ({ text_tr: str(x && x.text_tr, 260), source_url: url(x && x.source_url) })).filter(x => x.text_tr && x.source_url);
  out.rankings = list(d.rankings, 14).map(x => ({ system: str(x && x.system, 80), year: str(x && x.year, 12), scope: str(x && x.scope, 60), value: str(x && x.value, 30), source_url: url(x && x.source_url) }))
    .filter(x => x.system && x.value && x.source_url);
  out.accreditations = list(d.accreditations, 10).map(x => ({ name: str(x && x.name, 80), source_url: url(x && x.source_url) })).filter(x => x.name && x.source_url);
  const o = d.outcomes || {}, er = o.employment_rate, ge = o.graduate_earnings;
  out.outcomes = {};
  if (er && str(er.value, 20) && url(er.source_url)) out.outcomes.employment_rate = { value: str(er.value, 20), definition: str(er.definition, 240), year: str(er.year, 40), source_url: url(er.source_url) };
  if (ge && Number(ge.amount) > 0 && /^[A-Z]{3}$/.test(str(ge.currency, 3)) && url(ge.source_url)) {
    out.outcomes.graduate_earnings = { amount: Math.round(Number(ge.amount)), currency: str(ge.currency, 3), definition: str(ge.definition, 240), year: str(ge.year, 40), source_url: url(ge.source_url) };
  }
  out.innovation = list(d.innovation, 8).map(x => ({ label_tr: str(x && x.label_tr, 120), value: str(x && x.value, 60), note: str(x && x.note, 200), source_url: url(x && x.source_url) }))
    .filter(x => x.label_tr && x.value && x.source_url);
  const e = d.employers;
  if (e && url(e.source_url) && (list(e.companies, 1).length || list(e.sectors_tr, 1).length)) {
    out.employers = { companies: list(e.companies, 14).map(c => str(c, 50)).filter(Boolean), sectors_tr: list(e.sectors_tr, 10).map(c => str(c, 50)).filter(Boolean), source_url: url(e.source_url) };
  }
  out.career_paths = list(d.career_paths, 6).map(x => ({ text_tr: str(x && x.text_tr, 260), source_url: url(x && x.source_url) })).filter(x => x.text_tr && x.source_url);
  const f = d.facts || {};
  out.facts = {};
  if (Number(f.founded) > 800 && Number(f.founded) < 2100) out.facts.founded = Math.round(Number(f.founded));
  if (Number(f.students_total) > 0) out.facts.students_total = Math.round(Number(f.students_total));
  if (str(f.international_students, 160)) out.facts.international_students = str(f.international_students, 160);
  out.facts.groups = list(f.groups, 6).map(g => str(g, 60)).filter(Boolean);
  if (str(f.control, 30)) out.facts.control = str(f.control, 30);
  if (url(f.source_url)) out.facts.source_url = url(f.source_url);
  out.gaps = str(d.gaps, 500);
  return out;
}
const hasContent = d => !!(d && (d.selling_points.length || d.rankings.length || d.innovation.length || d.outcomes.employment_rate || d.outcomes.graduate_earnings || d.career_paths.length));

async function get(entityId, { includeDraft = false } = {}) {
  await ensure();
  const [[r]] = await db.query('SELECT * FROM entity_highlights WHERE entity_id = ?', [entityId]);
  if (!r || (!includeDraft && r.status !== 'published')) return null;
  let data; try { data = JSON.parse(r.data); } catch (e) { return null; }
  return { entity_id: r.entity_id, status: r.status, confidence: r.confidence, updated_at: r.updated_at, data };
}
async function setMany(items) {
  await ensure();
  let n = 0;
  for (const it of (Array.isArray(items) ? items : []).slice(0, 300)) {
    const id = parseInt(it && it.entity_id, 10);
    if (!(id > 0)) continue;
    const data = clean(it.data);
    const conf = ['high', 'medium', 'low'].includes(it.confidence) ? it.confidence : null;
    const status = it.status === 'published' && hasContent(data) ? 'published' : 'draft';
    await db.query(`INSERT INTO entity_highlights (entity_id, status, data, confidence) VALUES (?,?,?,?)
      ON DUPLICATE KEY UPDATE status = VALUES(status), data = VALUES(data), confidence = VALUES(confidence)`, [id, status, JSON.stringify(data), conf]);
    n++;
  }
  return n;
}
async function listAll() {
  await ensure();
  const [rows] = await db.query(`SELECT h.entity_id, e.name, h.status, h.confidence, h.updated_at, CHAR_LENGTH(h.data) AS size
    FROM entity_highlights h JOIN entities e ON e.id = h.entity_id ORDER BY e.name`);
  return rows;
}
async function setStatus(entityId, status) {
  await ensure();
  await db.query('UPDATE entity_highlights SET status = ? WHERE entity_id = ?', [status === 'published' ? 'published' : 'draft', entityId]);
}

// ── Rendering (server side, Campus Pop tokens) ──────────────────────────────
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return 'kaynak'; } };
const src = u => `<a class="hl-src" href="${esc(u)}" target="_blank" rel="noopener nofollow">${esc(host(u))}</a>`;
const SYM = { GBP: '£', USD: '$', EUR: '€', CAD: 'C$', AUD: 'A$' };
const SCOPE_TR = { world: 'Dünya', national: 'Ülke', employability: 'İstihdam' };
const numCls = v => (String(v).length > 9 ? 'hl-num hl-num-long' : 'hl-num');
const scopeTr = s => (s && s.indexOf('subject:') === 0 ? s.slice(8) : (SCOPE_TR[s] || s || ''));

function renderSection(name, h) {
  const d = h && h.data;
  if (!d || !hasContent(d)) return '';
  const tiles = [];
  d.rankings.slice(0, 4).forEach(r => tiles.push(`<div class="hl-tile"><div class="${numCls(r.value)}">${esc(r.value)}</div><div class="hl-lbl">${esc(r.system)}${r.year ? ' ' + esc(r.year) : ''}${scopeTr(r.scope) ? ' · ' + esc(scopeTr(r.scope)) : ''}</div>${src(r.source_url)}</div>`));
  const er = d.outcomes.employment_rate, ge = d.outcomes.graduate_earnings;
  if (er) tiles.push(`<div class="hl-tile"><div class="${numCls(er.value)}">${esc(er.value)}</div><div class="hl-lbl">Mezun istihdamı${er.year ? ' · ' + esc(er.year) : ''}${er.definition ? '<br><span class="hl-def">' + esc(er.definition) + '</span>' : ''}</div>${src(er.source_url)}</div>`);
  if (ge) tiles.push(`<div class="hl-tile"><div class="hl-num">${esc((SYM[ge.currency] || ge.currency + ' ') + ge.amount.toLocaleString('tr-TR'))}</div><div class="hl-lbl">Mezun kazancı${ge.year ? ' · ' + esc(ge.year) : ''}${ge.definition ? '<br><span class="hl-def">' + esc(ge.definition) + '</span>' : ''}</div>${src(ge.source_url)}</div>`);
  d.innovation.slice(0, 3).forEach(x => tiles.push(`<div class="hl-tile"><div class="${numCls(x.value)}">${esc(x.value)}</div><div class="hl-lbl">${esc(x.label_tr)}${x.note ? '<br><span class="hl-def">' + esc(x.note) + '</span>' : ''}</div>${src(x.source_url)}</div>`));
  const facts = [];
  if (d.facts.founded) facts.push(`Kuruluş: ${d.facts.founded}`);
  if (d.facts.students_total) facts.push(`${d.facts.students_total.toLocaleString('tr-TR')} öğrenci`);
  if (d.facts.international_students) facts.push(`Uluslararası: ${esc(d.facts.international_students)}`);
  (d.facts.groups || []).forEach(g => facts.push(esc(g)));
  d.accreditations.forEach(a => facts.push(esc(a.name)));
  const moreRank = d.rankings.slice(4);
  const upd = h.updated_at ? new Date(h.updated_at).toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' }) : '';
  return `<section class="pe-section-tight hl-sec" id="neden" aria-labelledby="neden-h"><div class="pe-wrap">
  <h2 id="neden-h" class="hl-h">Neden ${esc(name)}?</h2>
  ${d.summary_tr ? `<p class="hl-sum">${esc(d.summary_tr)}</p>` : ''}
  ${facts.length ? `<div class="hl-chips">${facts.map(f => `<span class="hl-chip">${f}</span>`).join('')}</div>` : ''}
  ${tiles.length ? `<div class="hl-tiles">${tiles.join('')}</div>` : ''}
  ${d.selling_points.length ? `<h3 class="hl-h3">Öne çıkanlar</h3><ul class="hl-list">${d.selling_points.map(p => `<li>${esc(p.text_tr)} ${src(p.source_url)}</li>`).join('')}</ul>` : ''}
  ${d.career_paths.length || d.employers ? `<h3 class="hl-h3">Mezunlar nerede çalışıyor?</h3>` : ''}
  ${d.employers && d.employers.companies.length ? `<p class="hl-emp">${d.employers.companies.map(c => `<span class="hl-chip hl-chip-co">${esc(c)}</span>`).join('')} ${src(d.employers.source_url)}</p>` : ''}
  ${d.employers && !d.employers.companies.length && d.employers.sectors_tr.length ? `<p class="hl-emp">${d.employers.sectors_tr.map(c => `<span class="hl-chip hl-chip-co">${esc(c)}</span>`).join('')} ${src(d.employers.source_url)}</p>` : ''}
  ${d.career_paths.length ? `<ul class="hl-list">${d.career_paths.map(p => `<li>${esc(p.text_tr)} ${src(p.source_url)}</li>`).join('')}</ul>` : ''}
  ${moreRank.length ? `<details class="hl-more"><summary>Diğer sıralamalar (${moreRank.length})</summary><ul class="hl-list">${moreRank.map(r => `<li><b>${esc(r.value)}</b> · ${esc(r.system)}${r.year ? ' ' + esc(r.year) : ''}${scopeTr(r.scope) ? ' · ' + esc(scopeTr(r.scope)) : ''} ${src(r.source_url)}</li>`).join('')}</ul></details>` : ''}
  <p class="hl-note">Rakamlar okulların ve resmi istatistik kurumlarının yayınladığı verilerden derlenmiştir; her birinin yanında kaynağı vardır. Kariyer örnekleri kurum düzeyindeki toplu verilere dayanır, kişisel bilgi içermez.${upd ? ' Son güncelleme: ' + esc(upd) + '.' : ''}</p>
</div></section>`;
}

module.exports = { get, setMany, listAll, setStatus, clean, hasContent, renderSection };
