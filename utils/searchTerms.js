/*
 * Turkish -> English query expansion for the programme search.
 *
 * Programme and field names in the catalogue are English, visitors type Turkish
 * ("işletme", "bilgisayar mühendisliği", "almanya psikoloji", with or without Turkish letters).
 *
 *   query -> fold (lowercase, ç->c ...) -> phrases first, then word stems
 *         -> groups: every group must match, any alternative inside a group may match
 *
 * A word that is not in the dictionary is kept as it is, so English queries behave as before.
 */
'use strict';

const FOLD = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' };
const fold = s => String(s || '').toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g, c => FOLD[c]).replace(/[^a-z0-9&+ ]+/g, ' ').replace(/\s+/g, ' ').trim();

// Multi-word phrases (folded). Checked before single words; longest first.
const PHRASES = [
  ['bilgisayar muhendisligi', ['computer engineering', 'computer science', 'computing']],
  ['bilgisayar bilimleri', ['computer science', 'computing']],
  ['bilgisayar bilimi', ['computer science', 'computing']],
  ['yazilim muhendisligi', ['software engineering', 'software']],
  ['yapay zeka', ['artificial intelligence', 'machine learning']],
  ['veri bilimi', ['data science', 'data analytics']],
  ['veri analitigi', ['data analytics', 'data science', 'business analytics']],
  ['siber guvenlik', ['cyber security', 'cybersecurity']],
  ['makine muhendisligi', ['mechanical engineering']],
  ['makina muhendisligi', ['mechanical engineering']],
  ['elektrik elektronik', ['electrical', 'electronic']],
  ['elektrik muhendisligi', ['electrical engineering', 'electrical and electronic']],
  ['elektronik muhendisligi', ['electronic engineering', 'electronics']],
  ['insaat muhendisligi', ['civil engineering']],
  ['endustri muhendisligi', ['industrial engineering', 'engineering management']],
  ['kimya muhendisligi', ['chemical engineering']],
  ['ucak muhendisligi', ['aerospace engineering', 'aeronautical']],
  ['havacilik ve uzay', ['aerospace', 'aeronautical']],
  ['uzay muhendisligi', ['aerospace engineering', 'space']],
  ['biyomedikal muhendisligi', ['biomedical engineering']],
  ['cevre muhendisligi', ['environmental engineering']],
  ['gida muhendisligi', ['food engineering', 'food science', 'food technology']],
  ['malzeme muhendisligi', ['materials engineering', 'materials science']],
  ['mekatronik muhendisligi', ['mechatronics']],
  ['otomotiv muhendisligi', ['automotive engineering']],
  ['genetik muhendisligi', ['genetic', 'biotechnology']],
  ['uluslararasi iliskiler', ['international relations', 'international studies', 'politics']],
  ['uluslararasi ticaret', ['international business', 'international trade']],
  ['uluslararasi isletme', ['international business']],
  ['siyaset bilimi', ['political science', 'politics']],
  ['kamu yonetimi', ['public administration', 'public policy']],
  ['insan kaynaklari', ['human resource']],
  ['tedarik zinciri', ['supply chain', 'logistics']],
  ['isletme yonetimi', ['business administration', 'business management', 'management']],
  ['dis hekimligi', ['dentistry', 'dental']],
  ['veteriner hekimlik', ['veterinary']],
  ['ic mimarlik', ['interior architecture', 'interior design']],
  ['ic mimari', ['interior architecture', 'interior design']],
  ['peyzaj mimarligi', ['landscape architecture']],
  ['grafik tasarim', ['graphic design', 'visual communication']],
  ['moda tasarimi', ['fashion design', 'fashion']],
  ['oyun tasarimi', ['game design', 'games']],
  ['endustriyel tasarim', ['industrial design', 'product design']],
  ['endustri urunleri tasarimi', ['product design', 'industrial design']],
  ['guzel sanatlar', ['fine art']],
  ['gorsel iletisim', ['visual communication', 'graphic design']],
  ['halkla iliskiler', ['public relations']],
  ['radyo televizyon', ['television', 'broadcast', 'media production']],
  ['sinema televizyon', ['film', 'television']],
  ['yeni medya', ['digital media', 'new media']],
  ['ingiliz dili ve edebiyati', ['english literature', 'english language']],
  ['ingiliz edebiyati', ['english literature']],
  ['molekuler biyoloji', ['molecular biology', 'molecular']],
  ['spor bilimleri', ['sport science', 'sports science', 'sport']],
  ['beden egitimi', ['physical education', 'sport']],
  ['sosyal hizmet', ['social work']],
  ['cocuk gelisimi', ['child development', 'early childhood', 'childhood']],
  ['okul oncesi', ['early childhood', 'early years']],
  ['otel yoneticiligi', ['hotel management', 'hospitality']],
  ['turizm ve otelcilik', ['tourism', 'hospitality']],
  ['gastronomi ve mutfak sanatlari', ['culinary', 'gastronomy']],
  ['mutfak sanatlari', ['culinary']],
  ['havacilik yonetimi', ['aviation management', 'aviation']],
  ['yuksek lisans', ['master']],
  ['on lisans', ['diploma', 'associate', 'foundation']],
  ['birlesik krallik', ['united kingdom']],
  ['amerika birlesik devletleri', ['united states']],
  ['birlesik arap emirlikleri', ['united arab emirates']],
  ['yeni zelanda', ['new zealand']],
];

// Single-word stems (folded). A query word matches when it starts with the stem.
const STEMS = [
  // levels
  ['lisans', ['bachelor']], ['master', ['master']], ['doktora', ['phd', 'doctor']], ['hazirlik', ['foundation', 'pathway', 'preparation']],
  ['mba', ['mba']],
  // engineering and technology
  ['muhendis', ['engineering']], ['bilgisayar', ['computer', 'computing']], ['yazilim', ['software']], ['bilisim', ['information technology', 'informatics', 'computing']],
  ['robot', ['robotics']], ['mekatronik', ['mechatronics']], ['elektrik', ['electrical']], ['elektronik', ['electronic']], ['insaat', ['civil engineering', 'construction']],
  ['makine', ['mechanical']], ['makina', ['mechanical']], ['endustri', ['industrial']], ['otomotiv', ['automotive']], ['havacilik', ['aviation', 'aerospace']],
  ['enerji', ['energy']], ['madencilik', ['mining']], ['denizcilik', ['maritime', 'marine']], ['teknoloji', ['technology']],
  // science
  ['matematik', ['mathematics', 'math']], ['istatistik', ['statistics']], ['fizik', ['physics']], ['kimya', ['chemistry', 'chemical']], ['biyoloji', ['biology', 'biological']],
  ['biyokimya', ['biochemistry']], ['biyoteknoloji', ['biotechnology']], ['genetik', ['genetics']], ['cevre', ['environmental', 'environment']], ['jeoloji', ['geology']],
  ['cografya', ['geography']], ['astronomi', ['astronomy', 'astrophysics']], ['tarim', ['agriculture', 'agricultural']], ['ziraat', ['agriculture', 'agricultural']],
  ['surdurulebilir', ['sustainab']], ['gida', ['food']],
  // health
  ['tip', ['medicine', 'medical']], ['hemsire', ['nursing']], ['eczaci', ['pharmacy', 'pharmaceutical']], ['fizyoterapi', ['physiotherapy', 'physical therapy']],
  ['beslenme', ['nutrition', 'dietetics']], ['diyet', ['dietetics', 'nutrition']], ['saglik', ['health']], ['veteriner', ['veterinary']], ['ebelik', ['midwifery']],
  ['psikoloji', ['psychology']], ['noroloji', ['neuroscience']], ['sinirbilim', ['neuroscience']], ['odyoloji', ['audiology']],
  // business
  ['isletme', ['business', 'management']], ['ekonomi', ['economics']], ['iktisat', ['economics']], ['finans', ['finance']], ['muhasebe', ['accounting', 'accountancy']],
  ['pazarlama', ['marketing']], ['yonetim', ['management']], ['girisimci', ['entrepreneur']], ['lojistik', ['logistics', 'supply chain']], ['bankaci', ['banking']],
  ['sigorta', ['insurance', 'actuarial']], ['aktuer', ['actuarial']], ['ticaret', ['business', 'commerce', 'trade']], ['turizm', ['tourism', 'hospitality']],
  ['otelcilik', ['hospitality', 'hotel']], ['gastronomi', ['culinary', 'gastronomy']], ['asci', ['culinary']], ['emlak', ['real estate']],
  // social sciences and humanities
  ['hukuk', ['law']], ['sosyoloji', ['sociology']], ['felsefe', ['philosophy']], ['tarih', ['history']], ['arkeoloji', ['archaeology']], ['antropoloji', ['anthropology']],
  ['siyaset', ['politics', 'political']], ['kriminoloji', ['criminology']], ['egitim', ['education']], ['ogretmen', ['teaching', 'education']], ['dilbilim', ['linguistics']],
  ['edebiyat', ['literature']], ['ceviri', ['translation']], ['mutercim', ['translation', 'interpreting']], ['ilahiyat', ['theology', 'religio']], ['gazeteci', ['journalism']],
  ['iletisim', ['communication', 'media']], ['medya', ['media']], ['reklam', ['advertising']],
  // arts and design
  ['mimar', ['architecture']], ['tasarim', ['design']], ['moda', ['fashion']], ['sanat', ['fine art', 'arts', 'art and', 'art &', 'art history']], ['muzik', ['music']], ['sinema', ['film', 'cinema']],
  ['fotograf', ['photography']], ['animasyon', ['animation']], ['oyun', ['game']], ['tiyatro', ['theatre', 'drama']], ['oyuncu', ['acting', 'drama']], ['dans', ['dance']],
  ['resim', ['painting', 'fine art']], ['heykel', ['sculpture']], ['seramik', ['ceramic']], ['tekstil', ['textile']], ['grafik', ['graphic']], ['spor', ['sport']],
  // countries and cities
  ['ingiltere', ['united kingdom']], ['almanya', ['germany']], ['hollanda', ['netherlands']], ['fransa', ['france']], ['italya', ['italy']], ['ispanya', ['spain']],
  ['irlanda', ['ireland']], ['belcika', ['belgium']], ['isvicre', ['switzerland']], ['avusturya', ['austria']], ['macaristan', ['hungary']], ['cekya', ['czech']],
  ['finlandiya', ['finland']], ['kanada', ['canada']], ['amerika', ['united states']], ['abd', ['united states']], ['avustralya', ['australia']], ['malta', ['malta']],
  ['kibris', ['cyprus']], ['dubai', ['united arab emirates', 'dubai']], ['londra', ['london']], ['berlin', ['berlin']], ['paris', ['paris']], ['amsterdam', ['amsterdam']],
  ['munih', ['munich']], ['viyana', ['vienna']], ['prag', ['prague']], ['budapeste', ['budapest']], ['milano', ['milan']], ['roma', ['rome']], ['barselona', ['barcelona']],
];
// Words that carry no search meaning in Turkish queries.
const STOP = new Set(['bolum', 'bolumu', 'bolumleri', 'program', 'programi', 'programlari', 'universite', 'universitesi', 'universiteleri', 'okul', 'okulu', 'okullari',
  've', 'ile', 'icin', 'de', 'da', 'ingilizce', 'egitimi', 'okumak', 'yurtdisi', 'yurt', 'disi', 'disinda', 'en', 'iyi', 'ucret', 'ucretleri', 'fiyat', 'fiyatlari']);

const PHR = PHRASES.slice().sort((a, b) => b[0].length - a[0].length);
const STM = STEMS.slice().sort((a, b) => b[0].length - a[0].length);

/**
 * @returns {{groups: string[][], interpreted: string|null}}
 *   groups: AND across groups, OR inside a group. interpreted: English terms used, when the query was translated.
 */
function expand(q) {
  const raw = String(q || '').trim().slice(0, 100);
  if (!raw) return { groups: [], interpreted: null };
  let rest = ' ' + fold(raw) + ' ';
  const groups = [], used = [];
  for (const [phrase, alts] of PHR) {
    const needle = ' ' + phrase;
    const i = rest.indexOf(needle);
    if (i < 0) continue;
    // the phrase may carry a Turkish suffix on its last word ("muhendisliginde")
    const end = rest.indexOf(' ', i + needle.length);
    rest = rest.slice(0, i) + ' ' + rest.slice(end < 0 ? rest.length : end);
    groups.push(alts); used.push(alts[0].trim());
  }
  const leftovers = [];
  for (const w of rest.trim().split(' ').filter(Boolean)) {
    if (STOP.has(w)) continue;
    const hit = w.length >= 3 && STM.find(([stem]) => (stem.length <= 3 ? w === stem : w.startsWith(stem)));
    if (hit) { groups.push(hit[1]); used.push(hit[1][0]); } else leftovers.push(w);
  }
  if (!groups.length) return { groups: [[raw]], interpreted: null };   // nothing translated: search the original text as one term
  leftovers.forEach(w => groups.push([w]));
  return { groups: groups.slice(0, 6).map(g => g.slice(0, 6)), interpreted: used.join(', ') };
}

module.exports = { expand, fold };
