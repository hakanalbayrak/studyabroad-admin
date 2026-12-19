# Fee Gaps: ücreti boş programları tamamlama

Admin panelindeki **Fee Gaps** bölümü, yıllık öğretim ücreti (tuition) henüz girilmemiş Bachelor ve Master programlarını kurum bazında listeler. Amaç: resmi ücret sayfasını açıp ücreti elle girmek.

Liste canlıdır. Bir programa ücret girildiği anda o program listeden düşer, kurumun tüm programları dolunca kurum da listeden çıkar.

## Nerede

Admin paneli (`/admin`) > sol menü > **Fee Gaps**. Yalnızca `admin` rolü görür.

Aynı listenin dosya hali: [`docs/fee-gaps.md`](fee-gaps.md). O dosya bir andaki kopyadır (üstünde tarihi yazar), panel ise günceldir.

## Nasıl kullanılır

1. Üstteki arama kutusu ve ülke filtresiyle kurumu bul. Liste ülkeye, sonra boş program sayısına göre sıralıdır.
2. **Fee pages** sütunundaki linkleri aç:
   - `fee page`: araştırma ajanlarının bulduğu resmi ücret sayfası veya PDF.
   - `check`: ajanın açamadığı (403 veren veya JavaScript ile yüklenen) resmi sayfa. Normal tarayıcıda açılır.
   - `website`: kurumun ana sayfası.
3. **Note** sütununu oku. Ajan birden fazla ücret bandı bulduysa bantlar burada yazar ("Bands found: bachelor Engineering: GBP 26,600 (2026/27; per year) ..."). Bu bantlar otomatik yazılmadı, çünkü hangi programın hangi banda girdiği kesin değildi.
4. **Enter fees** düğmesine bas. Kurumun ücreti boş programları açılır.
5. Her program için yıllık ücreti ve üç harfli para birimini (GBP, USD, EUR, CAD, AUD ...) yaz, **Save** de. Program satırı kaybolur.

### Girerken dikkat edilecekler

- **Yıllık ücret gir.** Okul kredi başına veya dönem başına fiyat veriyorsa yıllığa çevirip gir, ya da boş bırak. Toplam program ücretini yıllık alana yazma.
- **Uluslararası (non-EU / overseas) ücreti gir**, yerli öğrenci ücretini değil.
- **En güncel yılı kullan.** Sayfa 2026/27 ve 2027/28'i birlikte veriyorsa başvurulacak dönemin ücretini al.
- Ücret 0 veya boş kaydedilemez, para birimi üç harf olmalıdır.
- Emin değilsen boş bırak. Boş alan sitede "ücret için iletişime geç" olarak görünür, yanlış ücret ise öğrenciyi yanıltır.

## Neler otomatik dolduruldu, neler bırakıldı

Araştırma ajanları ücreti yalnızca şu durumlarda programa yazdı:

- Resmi sayfa, kurumdaki bir seviyenin (tüm lisans veya tüm yüksek lisans) tamamı için **tek bir** yıllık ücret veriyorsa.
- Ücret o programın kendi ders sayfasında okunduysa.

Bilerek boş bırakılanlar:

- Fakülteye veya konuya göre birden fazla bandı olan kurumlar (bant ile program eşleşmesi kesin değil).
- Kredi, dönem veya toplam program fiyatı verenler.
- Yalnızca bir iki ders sayfasından örnek ücret bulunanlar.
- Kendi sayfaları arasında çelişen rakamlar.
- Botlara kapalı siteler (Cardiff, Hertfordshire, Durham, City St George's, Queen's Belfast, Nottingham Trent, Sheffield, Birmingham, Essex gibi).

Otomatik yazılan her programın açıklamasının sonunda yıl ve kaynak notu vardır: `Tuition fee (international, 2026/27): GBP 17,345 per year; source: ...`.

## Teknik referans

| Parça | Yer |
|---|---|
| Sunucu | `routes/feeGaps.js`, `server.js` içinde `/api/admin/fee-gaps` altında, `requireRole('admin')` |
| Arayüz | `public/admin/index.html` içinde `feegapsSection`, `loadFeeGaps()`, `toggleFeeGap()`, `saveFeeGap()` |
| Tablo | `fee_gap_links(entity_id PK, links JSON metni, note, status, updated_at)`; ilk istekte otomatik oluşur |

Uç noktalar:

| İstek | Ne yapar |
|---|---|
| `GET /api/admin/fee-gaps` | Ücreti boş Bachelor (tip 1) veya Master (tip 24) programı olan kurumlar: sayılar, linkler, not |
| `GET /api/admin/fee-gaps/:entityId/programs` | O kurumun ücreti boş programları |
| `PATCH /api/admin/fee-gaps/program/:id` | Tek programa ücret yazar: `{ tuition_fee, tuition_currency }` |
| `PUT /api/admin/fee-gaps/:entityId` | Kurumun linklerini ve notunu değiştirir: `{ links: [{url,label}], note, status }` |
| `POST /api/admin/fee-gaps/bulk` | Birden çok kurum için link ve not yükler: `{ items: [{entity_id, links, note, status}] }` |

Liste sorgusu `programs.tuition_fee IS NULL OR = 0` koşuluna bakar, yani ayrı bir "boşluk" kaydı tutulmaz. `fee_gap_links` yalnızca link ve notu saklar; bir kurumun kaydı olmasa da ücreti boş programı varsa listede görünür.

`docs/fee-gaps.md` dosyasını yenilemek için `GET /api/admin/fee-gaps` çıktısından yeniden üretmek yeterlidir (Claude oturumunda "fee-gaps.md dosyasını yenile" demek yeter).
