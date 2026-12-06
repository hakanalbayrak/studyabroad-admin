// Stores each program's faculty (matcher.facultyOf: field, then name, else 'Other') in programs.faculty
// so /programs can filter by 8 faculties instead of hundreds of free-text fields.
// Runs after every start and every 6 hours; only rows whose value changed are written.
const db = require('../db');
const matcher = require('./matcher');

let running = false;
async function ensureColumn() {
  const [cols] = await db.query("SHOW COLUMNS FROM programs LIKE 'faculty'");
  if (!cols.length) {
    await db.query('ALTER TABLE programs ADD COLUMN faculty VARCHAR(32) NULL, ADD INDEX idx_programs_faculty (faculty)');
  }
}
async function sync() {
  if (running) return { skipped: true };
  running = true;
  try {
    await ensureColumn();
    const [rows] = await db.query('SELECT id, field, name, faculty FROM programs');
    const byFac = {};
    for (const r of rows) {
      const f = matcher.facultyOf(r.field, r.name);
      if (f !== r.faculty) (byFac[f] = byFac[f] || []).push(r.id);
    }
    let n = 0;
    for (const [f, ids] of Object.entries(byFac)) {
      for (let i = 0; i < ids.length; i += 1000) {
        const part = ids.slice(i, i + 1000);
        await db.query(`UPDATE programs SET faculty = ?, updated_at = updated_at WHERE id IN (${part.map(() => '?').join(',')})`, [f, ...part]);
        n += part.length;
      }
    }
    if (n) console.log('faculty sync: updated', n);
    return { updated: n };
  } finally { running = false; }
}
function start() {
  const run = () => sync().catch(e => console.error('faculty sync:', e.message));
  setTimeout(run, 20000);
  setInterval(run, 6 * 3600e3).unref();
}
module.exports = { sync, start };
