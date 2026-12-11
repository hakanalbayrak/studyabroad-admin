# Page Check: okul sayfalarını kontrol etme

Admin paneli > **Page Check**. Sitedeki her okul sayfası (`/university?id=…`) için o sayfada eksik olanları listeler.

## Sütunlar

- **Score**: 100'den eksiklere göre düşer. Ağırlıklar: program yok 40; açıklama, web sitesi, şehir/ülke, ücretler 10'ar; logo, kaynak linki, İngilizce şartı 5'er; başvuru dönemi 3; "Neden …?" bölümü 2.
- **Fee / Source / English**: aktif programların yüzde kaçında yıllık ücret, resmi sayfa linki ve İngilizce şartı dolu.
- **Issues**: eksikler. "< 50%" programların yarısından azında dolu demek.
- **Last change**: okulun, programlarının veya "Neden?" bölümünün en son değiştiği gün.
- **Check**: "Mark checked" sayfayı kontrol edildi diye işaretler (isteğe bağlı not ile). Okulun verisi sonradan değişirse satırda **changed** çıkar ve "Changed since check" filtresinde görünür.

## Çalışma şekli

1. Filtrelerden ülke, eksik türü veya "Not checked" seç; sıralama varsayılan olarak en kötüden başlar.
2. **page** ile sayfayı aç, **edit** ile okul kaydını düzenle; ücretler için **Fee Gaps** bölümünü kullan.
3. Sayfa tamam olunca **Mark checked**.
4. Güncelleme turlarından sonra "Changed since check" filtresiyle yalnızca değişen sayfalara bak.

Teknik: `routes/pageAudit.js` (`GET /api/admin/page-audit`, `PUT /api/admin/page-audit/:entityId` `{note}` veya `{clear:true}`), tablo `page_audit_checks`.

Not: 5 Aralık 2026'da fakülte sınıflaması tüm programlara bir kez yazıldığı için o gün birçok okulun "Last change" tarihi 05.12.2026 görünür. Sonraki sınıflamalar bu tarihi değiştirmez.
