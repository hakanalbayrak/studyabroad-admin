/*
 * School page audit (admin): one row per public university page with what the page is missing,
 * and a "checked" mark so a person can work through the list. A page whose data changed after it was
 * checked shows as "changed since check".
 */
'use strict';
const express = require('express');
const db = require('../db');

let ready = null;
function ensure() {
  if (!ready) {
    ready = db.query(`CREATE TABLE IF NOT EXISTS page_audit_checks (
      entity_id INT NOT NULL PRIMARY KEY,
      checked_at DATETIME NOT NULL,
      checked_by VARCHAR(190) DEFAULT NULL,
      note VARCHAR(1000) DEFAULT NULL)`).catch(e => { ready = null; throw e; });
  }
  return ready;
}
const optional = sql => db.query(sql).then(([r]) => r).catch(() => []);

// Issue keys with the weight each one takes off the 100-point score.
const ISSUES = {
  no_programs: 40, no_description: 10, no_logo: 5, no_website: 10, no_location: 10,
  fees_missing: 10, sources_missing: 5, english_missing: 5, intake_missing: 3, no_highlights: 2,
};

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    await ensure();
    const [ents] = await db.query(`
      SELECT e.id, e.name, e.website_url, e.logo_url, CHAR_LENGTH(COALESCE(e.description_en, '')) AS desc_len,
             e.qs_rank, e.the_rank, e.updated_at,
             (SELECT el.country FROM entity_locations el WHERE el.entity_id = e.id ORDER BY el.id LIMIT 1) AS country,
             (SELECT el.city FROM entity_locations el WHERE el.entity_id = e.id ORDER BY el.id LIMIT 1) AS city
      FROM entities e WHERE e.status != 'inactive' ORDER BY e.name`);
    const [progs] = await db.query(`
      SELECT el.entity_id AS id, COUNT(*) AS n,
             SUM(p.program_type_id = 1) AS bachelor, SUM(p.program_type_id = 24) AS master,
             SUM(p.tuition_fee > 0) AS with_fee, SUM(p.source_url IS NOT NULL AND p.source_url != '') AS with_source,
             SUM(p.english_req_type IS NOT NULL AND p.english_req_type != '') AS with_english,
             SUM(p.intake_months IS NOT NULL AND p.intake_months != '') AS with_intake,
             MAX(p.updated_at) AS prog_updated
      FROM programs p JOIN entity_locations el ON el.id = p.entity_location_id
      WHERE p.status = 'active' GROUP BY el.entity_id`);
    const hl = await optional("SELECT entity_id, status, updated_at FROM entity_highlights");
    const gd = await optional("SELECT ref, status FROM guide_profiles WHERE scope = 'entity'");
    const [checks] = await db.query('SELECT entity_id, checked_at, checked_by, note FROM page_audit_checks');
    const P = new Map(progs.map(r => [r.id, r])), H = new Map(hl.map(r => [r.entity_id, r]));
    const G = new Map(gd.map(r => [String(r.ref), r])), C = new Map(checks.map(r => [r.entity_id, r]));
    const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);

    const rows = ents.map(e => {
      const p = P.get(e.id) || { n: 0, bachelor: 0, master: 0, with_fee: 0, with_source: 0, with_english: 0, with_intake: 0 };
      const n = Number(p.n) || 0;
      const fee = pct(p.with_fee, n), src = pct(p.with_source, n), eng = pct(p.with_english, n), intake = pct(p.with_intake, n);
      const h = H.get(e.id), g = G.get(String(e.id)), c = C.get(e.id);
      const issues = [];
      if (!n) issues.push('no_programs');
      if (e.desc_len < 80) issues.push('no_description');
      if (!e.logo_url) issues.push('no_logo');
      if (!e.website_url) issues.push('no_website');
      if (!e.country) issues.push('no_location');
      if (n && fee < 50) issues.push('fees_missing');
      if (n && src < 50) issues.push('sources_missing');
      if (n && eng < 50) issues.push('english_missing');
      if (n && intake < 50) issues.push('intake_missing');
      if (!h || h.status !== 'published') issues.push('no_highlights');
      const score = Math.max(0, 100 - issues.reduce((s, k) => s + ISSUES[k], 0));
      const lastChange = [e.updated_at, p.prog_updated, h && h.updated_at].filter(Boolean).map(d => new Date(d)).sort((a, b) => b - a)[0] || null;
      return {
        id: e.id, name: e.name, country: e.country, city: e.city, website_url: e.website_url,
        programs: n, bachelor: Number(p.bachelor) || 0, master: Number(p.master) || 0,
        fee_pct: fee, source_pct: src, english_pct: eng, intake_pct: intake,
        ranked: !!(e.qs_rank || e.the_rank), highlights: h ? h.status : null, guide: g ? g.status : null,
        issues, score, last_change: lastChange,
        checked_at: c ? c.checked_at : null, checked_by: c ? c.checked_by : null, note: c ? c.note : null,
        changed_since_check: !!(c && lastChange && lastChange > new Date(c.checked_at)),
      };
    });
    res.json({ issues: ISSUES, rows });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Mark a page as checked (optionally with a note), or clear the mark with { clear: true }.
router.put('/:entityId', async (req, res) => {
  try {
    await ensure();
    const id = parseInt(req.params.entityId, 10);
    if (!(id > 0)) return res.status(400).json({ error: 'bad id' });
    if (req.body && req.body.clear) { await db.query('DELETE FROM page_audit_checks WHERE entity_id = ?', [id]); return res.json({ ok: true }); }
    const note = String((req.body || {}).note || '').slice(0, 1000) || null;
    const who = (req.user && (req.user.email || req.user.name)) || null;
    await db.query(`INSERT INTO page_audit_checks (entity_id, checked_at, checked_by, note) VALUES (?, NOW(), ?, ?)
      ON DUPLICATE KEY UPDATE checked_at = NOW(), checked_by = VALUES(checked_by), note = VALUES(note)`, [id, who, note]);
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;
