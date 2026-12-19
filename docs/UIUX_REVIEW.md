# paneledu.com UI/UX incelemesi (4 Aralık 2026)

Yöntem: canlı site Playwright (Chromium) ile masaüstü (1440x900) ve telefon (390x844) genişliğinde 13 sayfada tarandı, salt okunur etkileşimler denendi (arama, filtreler, menü, kabul şartları paneli, eşleştirme sihirbazı), `curl -I` ile başlıklar ve kod okundu. Hiçbir form gönderilmedi. Giriş gerektiren yüzeyler (admin, portal, teklif) yalnızca koddan incelendi.

İşaretler: **[D]** doğrulandı (ekran görüntüsü, ölçüm veya kod). **[Ç]** çıkarım. Aşağıdaki yüksek öncelikli maddelerden C-1, C-2, C-3, C-8, C-13, C-14, C-18, C-20 ve başvuru formundaki KVKK eksikliği ikinci kez, ayrı bir kontrolle de doğrulandı.

## Genel hüküm

Görsel katman iyi durumda: tek ve tutarlı bir tasarım sistemi, hızlı sayfalar, telefonda yatay kayma yok, konsol hatası yok. Ürünün altı ise kabuğundan zayıf. Başvuruyu asıl tutan şeyler kozmetik değil:

1. Arama hedef kitle için çalışmıyor. Türkçe sorgular sıfır sonuç veriyor.
2. Program verisi ham gösteriliyor: İngilizce şart metinleri, İngilizce süre ve aylar, 612 maddelik düzenlenmemiş alan filtresi, kuruşuna kadar çevrilmiş fiyatlar, para birimini yok sayan bütçe filtresi.
3. Güven içeriği neredeyse yok: insan yok, telefon ve WhatsApp yok, adres "Türkiye", tek blog yazısı, sayfadan sayfaya çelişen istatistikler.
4. Huninin ortası yok: kaydetme, program karşılaştırma ve program detay sayfası eksik; eşleştirme sonuçları başvuruya götürmüyor.
5. Yapay zekâ tarayıcıları 403 alıyor, oysa `robots.txt` onları davet ediyor.

## Artılar

| # | Artı | Kanıt |
|---|---|---|
| P1 | "Campus Pop" sistemi tüm açık sayfalarda tutarlı | [D] tüm ekran görüntüleri, `public/css/site.css` |
| P2 | Hafif ve hızlı: sayfa başına 158–256 kB, 12–16 istek, üçüncü taraf yok, iç sayfalarda FCP 0,5–0,9 sn, CLS en fazla 0,016 | [D] soğuk yükleme ölçümü (hızlı hatta) |
| P3 | 13 sayfanın hiçbirinde 390 px'te yatay kayma yok, sıfır JS hatası | [D] |
| P4 | `/programs` sunucu tarafında sayfalı (24'er), sorgu ve filtreler URL'de | [D] `server.js` arama ucu |
| P5 | Telefonda filtreler gerçek bir tam ekran sayfa, kaydırma kilidi ve sabit "Sonuçları göster" düğmesiyle | [D] |
| P6 | Mobil menü düzgün: 49 px satırlar, `aria-expanded` | [D] |
| P7 | Erişilebilirlik temeli var: atlama bağlantısı, sayfa başına tek `h1`, landmark'lar, görünür odak halkası, AA kontrast | [D] |
| P8 | Eşleştirme sihirbazı en güçlü akış: 7 dokunmalık soru, üyelik yok, gerekçeli sonuçlar | [D] |
| P9 | Program kartından ön doldurulmuş başvuruya derin bağlantı, yalnızca 4 zorunlu alan | [D] |
| P10 | SEO temeli: benzersiz başlık ve açıklamalar, canonical, JSON-LD, 590 URL'lik site haritası | [D] |
| P11 | Rehber içeriği olduğu yerde güçlü (Constructor: ~30 SSS, 2.250 kelimelik makale) | [D] |
| P12 | Çeviri anahtarları eşit: 628 TR anahtarının hepsi EN'de var | [D] |
| P13 | İyi 404 sayfası ve `/programs` boş durum deseni | [D] |
| P14 | Öğrenci portalında başvurular, kaydedilenler, talepler ve profil sekmeleri hazır | [D] yalnızca kod |

## Eksiler

### Yüksek

**C-1. Türkçe arama sonuç vermiyor.** [D] "bilgisayar mühendisliği" ve "işletme" 0 sonuç, "computer science" 864. API yalnızca İngilizce adlarda `LIKE` yapıyor. Yazım hatası da 0 veriyor.
Çözüm: ~150 yaygın bölüm için TR→EN eşanlam haritası, `field` alanında da arama, FULLTEXT indeksi; boş durumda öneri gösterme.

**C-2. Ana sayfa araması "bölüm" vaat ediyor ama yalnızca üniversite adında arıyor.** [D] `public/index.html` içindeki `onSearch()` bellekteki üniversite listesini süzüyor.
Çözüm: formu `/programs?q=` adresine gönder (küçük iş).

**C-3. Yapay zekâ tarayıcıları 403 alıyor.** [D] GPTBot, ClaudeBot ve PerplexityBot barındırma güvenlik duvarından 403 alıyor; Googlebot ve WhatsApp 200. `/llms.txt` yazıldığı ajanlara ulaşmıyor.
Çözüm: cPanel'de ModSecurity/LiteSpeed bot kuralını bu kullanıcı ajanları için gevşet.

**C-4. Türkçe arayüzde program içeriği İngilizce.** [D] Kabul şartları panelinin gövdesi, süreler ("3 years"), aylar, eğitim dili, üniversite açıklamaları İngilizce. Ülke adları tutarsız (kartta "Almanya", üniversite sayfasında "Germany").
Çözüm: süre, dönem, dil ve ülkeyi çeviri katmanından geçir; şart özetlerini Türkçe şablonlarla üret; açıklamalar için `description_tr`.

**C-5. Ücretler kafa karıştırıyor, bütçe filtresi para birimini yok sayıyor.** [D] "€9.052,63" gibi kuruşlu fiyatlar; bütçe aralıkları ham sayıyı karşılaştırıyor (A$32.512 ile €32.512 aynı kovada); bütçe kontrollerinde $, € ve birimsiz "5k" karışık.
Çözüm: normalleştirilmiş `fee_eur` sütunu, filtre ve sıralama onun üzerinden, yuvarlanmış gösterim, her kontrolde tek para birimi.

**C-6. Güven sinyalleri zayıf, sayılar çelişiyor.** [D] Ana sayfa 40.267 program / 580 üniversite derken meta açıklama "23.000+ / 300+", Hakkımızda "1000+ program" diyor. Şirket bilgisi "Adres: Türkiye" ve bir e-posta. Telefon, WhatsApp, ekip, öğrenci hikâyesi yok. Öne çıkan üniversite kartları neredeyse boş. Blogda tek yazı. Başvuru formunda KVKK metni yok, oysa Hakkımızda tam uyum iddia ediyor. [Ç] Hukuki risk de olabilir, hukukçuya danışılmalı.
Çözüm: üç istatistik için tek kaynak; gerçek şirket bloğu (unvan, adres, telefon, WhatsApp); danışman yüzleri; "başvurudan sonra ne olur" kutusu; her gönder düğmesinin yanında KVKK metni.

**C-7. Huninin ortası yok, eşleştirme sihirbazı çıkmaza giriyor.** [D] Kaydet düğmesi hiçbir yerde yok (portalda "Kaydedilenler" sekmesi ve API hazır). Karşılaştırma yalnızca ana sayfadaki üniversiteler için. Eşleştirme sonucunun ana düğmesi 3D görüntüleyiciye gidiyor; "Başvur", "listemi gönder" yok. Program detay sayfası yok: program adına basınca üniversitenin tüm program listesine düşülüyor.

**C-8. Geçersiz üniversite bağlantıları 200 dönüp sessizce ana sayfaya yönleniyor.** [D] Arama motorları için yumuşak 404, paylaşılan bağlantılar için çıkmaz.
Çözüm: 404 sayfasını 404 koduyla gönder.

### Orta

- **C-9.** Program filtreleri aşırı yüklü: 651 çip, "Alan / Fakülte" altında 612 ham İngilizce değer; "Derece" ve "Kategori" aynı kavram. [D]
- **C-10.** "Görünüm başına tek sarı düğme" kuralı en çok ziyaret edilen sayfalarda bozuluyor: her kartta sarı "Başvur". Üniversite sayfasında sarı düğme "3D Kampüs Görünümü". [D]
- **C-11.** Üniversite sayfası başlığında karar bilgisi yok: sıralama, ücret aralığı, dönem, İngilizce şartı özeti eksik. 582 üniversitenin 25'inde QS sırası, 94'ünde açıklama, 375'inde logo var. [D] (Not: "Neden bu okul?" bölümü bu boşluğu doldurmaya başladı.)
- **C-12.** Başvuru formu çok şey soruyor: telefonda ~2.300 px, herkese GMAT/GRE; ilk üç adım `alert()` ile doğruluyor; üniversite seçimi aramasız `<select>`; `autocomplete` yok. [D]
- **C-13.** Başvuru sihirbazında olgu hatası: "Birleşik Krallık (İngiltere, İskoçya, Galler, İrlanda)". [D]
- **C-14.** Rehber makalesinde "undefined" yazıyor (`utils/guide.js`, `c.short` tanımsız). [D]
- **C-15.** Bilgi talebi penceresi ve birkaç form yalnızca placeholder'a dayanıyor; pencere `role="dialog"` taşımıyor. Karttaki zarf simgesi metinsiz. [D]
- **C-16.** Dokunma hedefleri 44 px kuralının altında: kart düğmeleri 40, filtre çipleri 34, altbilgi bağlantıları 35 px. [D]
- **C-17.** Dil artıkları: giriş ve kayıt sayfalarının başlığı İngilizce; TR modunda "Intake", "Europe"; EN modunda blog ve başlıklar Türkçe kalıyor; `hreflang` yok. [D]
- **C-18.** Statik dosyalar canlıda `Cache-Control` taşımıyor. [D]
- **C-19.** Boşa yük: ana sayfa ve `/apply` tüm üniversite listesini (370 kB JSON) indiriyor; Bootstrap ve `i18n.js` oluşturmayı engelliyor; `/programs` kartları arama çağrısını beklerken iskelet yok. [D]
- **C-20.** Analitik ve huni ölçümü yok. [D] Aşağıdaki iyileştirmelerin etkisi ölçülemez.
- **C-21.** İngilizce testi ilk sorudan önce e-posta istiyor; `/test.html` site çerçevesiz. [D]

### Düşük

C-22 şartlar başlığı "(IB / AP / matematik)" diyor ama panel daha fazlasını içeriyor. C-23 karttaki üniversite adı bağlantı değil. C-24 filtre çipleri `aria-pressed` taşımıyor. C-25 `/apply` alt çubuğu altbilgiyle çakışıyor. C-26 eşleştirme düğmesinde bulanık gölge ve başlıklarda uzun tire (tasarım kuralı 7'ye aykırı). C-27 `og:image` yok, WhatsApp önizlemesi görselsiz. C-28 üniversite meta açıklamaları İngilizce. C-29 site haritasında tek blog URL'si ve sorgu dizili üniversite URL'leri. C-30 "Öne Çıkan Üniversiteler" bağlantısı "Tüm programlar" diyor.

### Personel yüzeyleri (yalnızca kod)

- **C-31 (orta).** `public/admin/index.html` 203 kB'lık tek dosya, 13 bölüm, 92 `innerHTML` yazımı, 9 yerel `alert/confirm`, İngilizce arayüz, istemci tarafı filtreleme. [D] sayılar, [Ç] bakım riski.
- **C-32 (orta).** JWT `localStorage`'da; admin'deki `innerHTML` yazımlarıyla birleşince saklı XSS admin token'ını açığa çıkarabilir. [Ç]
- **C-33 (düşük).** Teklif sayfasında çeviri anahtarı yok; "Teklif Sepeti" rozeti herkesin HTML'inde gizli duruyor.
- **C-34 (düşük).** Portaldaki "Kaydedilenler" sekmesi açık siteden doldurulamıyor (C-7).

## Ölçümler

Veri merkezi bağlantısından ölçüldü, ağ kısıtlaması etkili olmadı: en iyi durum rakamlarıdır.

| Sayfa | TTFB ms | FCP ms | Yük ms | İstek | Aktarım kB |
|---|---|---|---|---|---|
| / | 747 (ilk), 177 (tekrar) | 1692 | 1918 | 16 | 256 |
| /programs | 178 | 564 | 748 | 16 | 187 |
| /university?id=47 | 403 | 888 | 1230 | 16 | 182 |
| /apply | 385 | 764 | 948 | 12 | 190 |
| /match | 181 | 516 | 723 | 12 | 166 |
| rehber makalesi | 183 | 552 | 627 | 12 | 158 |

- Arama: "computer science" 864, "bilgisayar mühendisliği" 0, "işletme" 0.
- `/programs`: sayfa başına 24 kart, telefonda ekran başına 2,8 kart, şartlar açıkken kart 1.033 px.
- Filtre sayfası: 651 çip, bunların 612'si alan değerleri.
- Katalog doluluğu (582 üniversite): logo %64, açıklama %16, QS sırası %4.
- Çeviri: 628 TR anahtarı; 5 anahtar iki dilde de eksik (`h.why1.d`–`h.why4.d`, `nav.blog`).
- Bot erişimi: Googlebot, facebookexternalhit, WhatsApp 200; GPTBot, ClaudeBot, PerplexityBot 403.

## Dönüşüme etkisine göre 15 iyileştirme

Sıralama bir yargıdır; altındaki kusurlar doğrulanmıştır. Efor: K küçük, O orta, B büyük.

| # | İyileştirme | Efor | İlgili |
|---|---|---|---|
| 1 | Ana sayfa aramasını `/programs?q=` adresine yönlendir | K | C-2 |
| 2 | Türkçe bölüm eşanlamları, `field` araması, öneri gösteren boş durum | O | C-1 |
| 3 | Güven paketi: tek istatistik kaynağı, şirket bloğu, telefon ve WhatsApp, KVKK metni, "sonra ne olur" kutusu | K–O | C-6 |
| 4 | Eşleştirme sonuçlarına "Başvur", "Listemi e-postama gönder", "Kaydet" | K | C-7 |
| 5 | Başvuruyu kısalt: 4 zorunlu alan, gönder, sonra isteğe bağlı profil; seviyeye göre sınav soruları; satır içi doğrulama | O | C-12 |
| 6 | Üniversite sayfasında (telefon) sabit alt çubuk: "Başvur" ve "Soru sor (WhatsApp)" | K | C-10, C-11 |
| 7 | Ücretleri normalleştir: tek karşılaştırma para birimi, yuvarlanmış gösterim | O | C-5 |
| 8 | Kart bilgilerini ve şart özetlerini Türkçeleştir | O | C-4 |
| 9 | Program ve üniversite kartlarına kaydet düğmesi (önce yerel, girişte portala eşitle) | O | C-7 |
| 10 | Alan filtresini 10–12 Türkçe gruba indir, "Kategori"yi kaldır, düğmede canlı sayı | O | C-9 |
| 11 | Huni olaylarıyla analitik kur | K | C-20 |
| 12 | İngilizce testinde e-postayı sonuç adımına al | K | C-21 |
| 13 | Yumuşak 404, "undefined" hatası, BK/İrlanda etiketi, İngilizce başlıklar, botlara 403 | K | C-3, C-8, C-13, C-14, C-17 |
| 14 | Üniversite başlığında program verisinden üretilen bilgi şeridi ve Türkçe meta açıklama | O | C-11, C-28 |
| 15 | İlk 24 kartı sunucuda üret, öne çıkanlar için ayrı uç, `.htaccess` ile önbellek, 44 px hedefler | O | C-16, C-18, C-19 |

## Üst seviyeye taşıyacak büyük işler

| # | İş | Neden | Efor |
|---|---|---|---|
| 1 | Slug'lı program detay sayfaları | 40 bin dizinlenebilir uzun kuyruk sayfası; bugün programların kendi URL'si yok | B |
| 2 | Program karşılaştırma ve paylaşılabilir kısa liste | Öğrencinin karşılaştırdığı şey program; paylaşılan liste kararı veren veliyi huniye sokar | O–B |
| 3 | Kalıcı kişisel eşleştirme: profil saklanır, her kartta "Uygun / Kısmen uygun", başvuru ön dolar | Eşleştirici ve uygunluk motoru zaten var, ayrı duruyor | B |
| 4 | Güven ve sosyal kanıt katmanı: danışman profilleri, öğrenci hikâyeleri, ortak rozetleri, yanıt süresi sözü | Yerleşik ajanslara göre en büyük açık [Ç] | O, çoğu içerik |
| 5 | Türkçe içerik motoru: ülke rehberleri, yaşam maliyeti, burs listeleri, ilk 50 okul için kabul rehberi | Rehber şablonu güçlü, sınırlayan içerik sayısı | B, sürekli |
| 6 | Türkçe öncelikli veri katmanı (`*_tr` sütunları, gerekirse `hreflang`'li EN URL'leri) | Karışık dili kaynağında bitirir | B |
| 7 | Gerçek telefonlar için hız: sunucuda üretilen listeler, dil başına paket, budanmış Bootstrap, kalıcı önbellek | Yavaş bağlantıda korur, taranabilirliği artırır [Ç] | O |
| 8 | Personel konsolunu yenile: modüler admin, sunucu tarafı arama, lead hattı, Türkçe arayüz, çerez oturumu | Lead yanıt süresi dönüşümün parçası; tek dosya her değişikliği yavaşlatıyor | B |
| 9 | Veli modu: kısa listedeki her program için tek sayfalık maliyet ve takvim özeti (TL toplamı, vize adımları) | Veliler hedef kitle ama onlara hitap eden içerik yok [D] | O |

## Kontrol edilmeyenler

- Hiçbir form gönderilmedi: başvuru, bilgi talebi, giriş, kayıt ve test sonrası durumlar doğrulanmadı.
- Giriş gerektiren yüzeyler çalıştırılmadı, yalnızca kod okundu.
- Gerçek cihaz, kısıtlı ağ, Lighthouse ve ekran okuyucu testi yapılmadı.
- `/orbit`, `/acceptance`, `/privacy`, `/terms`, `/affiliate` görüntülenmedi.
- Üniversite sayfaları örneklendi (üç geçerli, bir geçersiz), tamamı taranmadı.
