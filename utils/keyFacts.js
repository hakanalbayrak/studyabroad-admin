// "Önemli bilgiler" block shown near the top of a university page, built from the school's guide facts
// (guide_profiles.data.facts). Shown only when the guide is published and facts.key_facts === 'show'.
'use strict';
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const has = v => typeof v === 'string' ? v.trim() !== '' : !!v;
const CARDS = [
  ['tuition_note', 'Ücret', 'bi-cash-coin'],
  ['scholarship_note', 'Burs', 'bi-award'],
  ['exam_note', 'Türk öğrenciler için kabul', 'bi-mortarboard'],
  ['english_note', 'İngilizce şartı', 'bi-translate'],
  ['prep_note', 'Hazırlık programları', 'bi-info-circle'],
  ['housing_note', 'Yurt', 'bi-building'],
  ['living_note', 'Vize ve yaşam', 'bi-airplane'],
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
  <div class="kf-grid">${cards.map(([k, t, ic]) => `<div class="kf-card"><h3><i class="bi ${ic}" aria-hidden="true"></i> ${t}</h3>${
    k === 'scholarship_note' ? feeTable(f.fee_table) : ''}${has(f[k]) ? `<p>${esc(f[k])}</p>` : ''}</div>`).join('')}</div>
  ${foot ? `<p class="kf-foot">${foot}</p>` : ''}
</div></section>`;
}

// ── Automatic version for schools without hand-written guide facts: built from the catalogue. ──
const CUR = { EUR: '€', GBP: '£', USD: '$', CAD: 'CA$', AUD: 'A$', CHF: 'CHF ', NZD: 'NZ$', AED: 'AED ' };
const nf = n => Number(n).toLocaleString('tr-TR', { maximumFractionDigits: 0 });
const money = (n, c) => (CUR[c] || (c ? c + ' ' : '')) + nf(n);
const MONTHS = { january: 'Ocak', february: 'Şubat', march: 'Mart', april: 'Nisan', may: 'Mayıs', june: 'Haziran', july: 'Temmuz', august: 'Ağustos',
  september: 'Eylül', october: 'Ekim', november: 'Kasım', december: 'Aralık', jan: 'Ocak', feb: 'Şubat', mar: 'Mart', apr: 'Nisan', jun: 'Haziran',
  jul: 'Temmuz', aug: 'Ağustos', sep: 'Eylül', sept: 'Eylül', oct: 'Ekim', nov: 'Kasım', dec: 'Aralık', fall: 'Eylül', autumn: 'Eylül', spring: 'Ocak/Şubat' };
const MONTH_ORDER = ['Ocak', 'Ocak/Şubat', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const LEVELS = [['Lisans', t => t === 'Bachelor Programs'], ['Yüksek lisans', t => t === 'Master Programs'],
  ['Hazırlık', t => /Foundation|Pathway|Pre-Master/.test(t || '')], ['Diğer', t => true]];
const levelOf = t => LEVELS.find(([, f]) => f(t))[0];
function range(vals, fmt) {
  const v = vals.filter(x => x > 0).sort((a, b) => a - b);
  if (!v.length) return '';
  return v[0] === v[v.length - 1] ? fmt(v[0]) : fmt(v[0]) + ' – ' + fmt(v[v.length - 1]);
}
function renderAuto(rows, name) {
  if (!rows || !rows.length) return '';
  const by = {}; rows.forEach(r => (by[levelOf(r.type_name)] = by[levelOf(r.type_name)] || []).push(r));
  const order = ['Lisans', 'Yüksek lisans', 'Hazırlık', 'Diğer'].filter(l => by[l]);
  const cards = [];
  // Fees
  const feeLines = order.map(l => {
    const a = by[l], cnt = {}; a.filter(r => r.tuition_fee > 0).forEach(r => cnt[r.tuition_currency] = (cnt[r.tuition_currency] || 0) + 1);
    const cur = Object.keys(cnt).sort((x, y) => cnt[y] - cnt[x])[0];
    if (!cur) return '';
    const fees = a.filter(r => r.tuition_fee > 0 && r.tuition_currency === cur).map(r => Number(r.tuition_fee));
    return `<li><b>${l}:</b> ${esc(range(fees, n => money(n, cur)))} / yıl <span class="kf-muted">(${fees.length} program)</span></li>`;
  }).filter(Boolean);
  const noFee = rows.filter(r => !(r.tuition_fee > 0)).length;
  if (feeLines.length) cards.push(['Yıllık ücret', 'bi-cash-coin', `<ul>${feeLines.join('')}</ul>` +
    (noFee ? `<p class="kf-muted">${noFee} programın ücreti henüz girilmedi; bu programlar için bize sor.</p>` : '') +
    '<p class="kf-muted">Ücretler uluslararası öğrenci içindir ve her yıl değişebilir.</p>']);
  // Scholarships
  const sch = rows.filter(r => Number(r.scholarship_available) === 1);
  if (sch.length) {
    const amounts = [...new Set(sch.map(r => (r.scholarship_amount || '').trim()).filter(Boolean))].slice(0, 2);
    cards.push(['Burs', 'bi-award', `<p>${sch.length} programda burs imkânı var.${amounts.length ? ' Örnek: ' + amounts.map(esc).join('; ') + '.' : ''} Burs şartları programa göre değişir; detayı program kartında ve okulun sayfasında bulabilirsin.</p>`]);
  }
  // English
  const engLines = order.map(l => {
    const a = by[l], ielts = a.filter(r => r.english_req_type === 'IELTS').map(r => parseFloat(r.english_req_score)).filter(x => x > 0);
    const none = a.filter(r => !r.english_req_type || r.english_req_type === 'None').length;
    const other = [...new Set(a.map(r => r.english_req_type).filter(t => t && t !== 'IELTS' && t !== 'None'))];
    const parts = [];
    if (ielts.length) parts.push('IELTS ' + range(ielts, x => String(x).replace('.', ',')));
    if (other.length) parts.push(other.slice(0, 3).join(', '));
    if (none === a.length) parts.push('belge şartı listelenmemiş');
    return parts.length ? `<li><b>${l}:</b> ${esc(parts.join(' · '))}</li>` : '';
  }).filter(Boolean);
  if (engLines.length) cards.push(['İngilizce şartı', 'bi-translate', `<ul>${engLines.join('')}</ul><p class="kf-muted">Belgen yoksa <a href="/test">ücretsiz İngilizce seviye testimizle</a> seviyeni görebilirsin.</p>`]);
  // Intakes and deadlines
  const mc = {};
  rows.forEach(r => String(r.intake_months || '').split(/[,;/]| and /i).map(x => MONTHS[x.trim().toLowerCase().replace(/[^a-z]/g, '')]).filter(Boolean)
    .forEach(m => mc[m] = (mc[m] || 0) + 1));
  const months = Object.keys(mc).sort((a, b) => MONTH_ORDER.indexOf(a) - MONTH_ORDER.indexOf(b));
  const dls = [...new Set(rows.map(r => (r.application_deadline || '').trim()).filter(Boolean))];
  if (months.length || dls.length) cards.push(['Başvuru dönemleri', 'bi-calendar-event',
    (months.length ? `<p>Programlar şu aylarda başlıyor: <b>${months.join(', ')}</b>.</p>` : '') +
    (dls.length ? `<p>Listelenen son başvuru tarihleri: ${esc(dls.slice(0, 3).join('; '))}${dls.length > 3 ? ' ve diğerleri' : ''}.</p>` : '') +
    '<p class="kf-muted">Burs ve vize için başvuruyu başlangıçtan en az 6 ay önce yapmak güvenli bir plandır.</p>']);
  // Preparation programmes
  const prep = by['Hazırlık'] || [];
  if (prep.length) cards.push(['Hazırlık programları', 'bi-info-circle', `<ul>${prep.slice(0, 5).map(r => `<li>${esc(r.name)}${r.tuition_fee > 0 ? ' — ' + esc(money(r.tuition_fee, r.tuition_currency)) : ''}</li>`).join('')}</ul>` +
    (prep.length > 5 ? `<p class="kf-muted">ve ${prep.length - 5} hazırlık programı daha.</p>` : '') + '<p class="kf-muted">Notun ya da İngilizcen doğrudan kabul için yetmiyorsa bu programlarla başlayabilirsin.</p>']);
  if (cards.length < 2) return '';
  return `<section class="pe-section-tight kf-sec" id="onemli-bilgiler" aria-labelledby="kf-h"><div class="pe-wrap">
  <h2 id="kf-h" class="kf-h">${esc(name)}: önemli bilgiler</h2>
  <div class="kf-grid">${cards.map(([t, ic, body]) => `<div class="kf-card"><h3><i class="bi ${ic}" aria-hidden="true"></i> ${t}</h3>${body}</div>`).join('')}</div>
  <p class="kf-foot">Bu özet katalogdaki program verilerinden otomatik oluşturulur.</p>
</div></section>`;
}

module.exports = { render, renderAuto };
