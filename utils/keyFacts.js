// "Önemli bilgiler" block shown near the top of a university page, built from the school's guide facts
// (guide_profiles.data.facts). Shown only when the guide is published and facts.key_facts === 'show'.
'use strict';
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const has = v => typeof v === 'string' ? v.trim() !== '' : !!v;
const CARDS = [
  ['tuition_note', 'Ücret', 'bi-cash-coin'],
  ['scholarship_note', 'Burs', 'bi-award'],
  ['exam_note', 'Türk öğrenciler için kabul', 'bi-person-check'],
  ['english_note', 'İngilizce şartı', 'bi-translate'],
  ['prep_note', 'Hazırlık programları', 'bi-signpost-split'],
  ['housing_note', 'Yurt', 'bi-house-door'],
  ['living_note', 'Vize ve yaşam', 'bi-passport'],
  ['deadline_note', 'Son başvuru tarihleri', 'bi-calendar-event'],
];
function feeTable(rows) {
  const r = (Array.isArray(rows) ? rows : []).map(l => String(l).split('|').map(x => x.trim())).filter(a => a.length >= 3);
  if (!r.length) return '';
  return `<div class="kf-table-wrap"><table class="kf-table"><thead><tr><th>Burs</th><th>Erteleme</th><th>Yıllık ödediğin</th></tr></thead><tbody>${
    r.map(a => `<tr><td>${esc(a[0])}</td><td>${esc(a[1])}</td><td><b>${esc(a[2])}</b></td></tr>`).join('')}</tbody></table></div>`;
}
function render(profile, name) {
  if (!profile || profile.status !== 'published') return '';
  const f = (profile.data && profile.data.facts) || {};
  if (f.key_facts !== 'show') return '';
  const cards = CARDS.filter(([k]) => has(f[k]) || (k === 'scholarship_note' && has(f.fee_table)));
  if (cards.length < 2) return '';
  const fmtDate = d => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d || ''); return m ? `${m[3]}.${m[2]}.${m[1]}` : ''; };
  const foot = [has(f.source_note) ? esc(f.source_note) : '', fmtDate(f.verified_at) ? 'Son kontrol: ' + fmtDate(f.verified_at) : ''].filter(Boolean).join(' · ');
  return `<section class="pe-section-tight kf-sec" id="onemli-bilgiler" aria-labelledby="kf-h"><div class="pe-wrap">
  <h2 id="kf-h" class="kf-h">${esc(name)}: önemli bilgiler</h2>
  <div class="kf-grid">${cards.map(([k, t, ic]) => `<div class="kf-card${k === 'scholarship_note' && has(f.fee_table) ? ' kf-wide' : ''}"><h3><i class="bi ${ic}" aria-hidden="true"></i> ${t}</h3>${
    k === 'scholarship_note' ? feeTable(f.fee_table) : ''}${has(f[k]) ? `<p>${esc(f[k])}</p>` : ''}</div>`).join('')}</div>
  ${foot ? `<p class="kf-foot">${foot}</p>` : ''}
</div></section>`;
}
module.exports = { render };
