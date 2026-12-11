# Yapay zekâ botlarına erişim: paneledu.com'u Cloudflare'e alma

Sorun: Hosting sunucusu, User-Agent başlığında bot adı geçen her isteğe 403 veriyor (GPTBot, ClaudeBot, PerplexityBot). `robots.txt` ve `/llms.txt` bu botları davet ettiği halde sayfalar onlara ulaşmıyor. Hosting firması beyaz liste yapmıyor.

Çözüm (incedetay projesinde 25 Kasım'da uygulanan yöntem): alan adı Cloudflare'den geçer, bir "Request Header Transform Rule" bu botların User-Agent başlığını sunucuya ulaşmadan önce Chrome olarak değiştirir. Sunucu botu görmez, 403 vermez.

## 1. Alan adını Cloudflare'e ekle

1. dash.cloudflare.com > **Add a domain** > `paneledu.com` > Free plan.
2. Cloudflare mevcut DNS kayıtlarını tarar. **Ad sunucularını değiştirmeden önce** listeyi hosting panelindeki (cPanel > Zone Editor) kayıtlarla karşılaştır. Eksik kalırsa e-posta durur:
   - `A` kayıtları: `paneledu.com` ve `www` → `213.238.183.62` (Proxied, turuncu bulut).
   - `MX` kayıtları ve `mail` alt alan adı (**DNS only**, gri bulut).
   - `TXT` kayıtları: SPF, DKIM ve Resend doğrulama kayıtları (`resend._domainkey` ve benzerleri). Bunlar olmazsa başvuru e-postaları gitmez.
   - cPanel'in kullandığı diğer alt alan adları (`cpanel`, `webmail`, `ftp`): DNS only.
3. Cloudflare'in verdiği iki ad sunucusunu alan adının kayıtlı olduğu firmada (registrar) tanımla. Şu anki ad sunucuları `ns58.tr.dnsowner.com` ve `ns59.tr.dnsowner.com`.
4. Etkinleşmesini bekle (genelde bir saatten kısa, en fazla 24 saat).

## 2. Cloudflare ayarları

- **SSL/TLS > Overview:** `Full (strict)`. `Flexible` seçilirse yönlendirme döngüsü oluşabilir.
- **Security > Bots:** "Bot Fight Mode" **kapalı**. Açık olursa hem yapay zekâ botları hem de bizim yönetim betiklerimiz engellenir.
- **Security > Bots > "Block AI bots"** (veya AI Crawl Control): **kapalı / Allow**.

## 3. Dönüşüm kuralı

**Rules > Transform Rules > Modify Request Header > Create rule**

- Ad: `Allow verified AI and SEO bots past origin UA filter`
- "Custom filter expression" > **Edit expression** ve şunu yapıştır:

```
(http.user_agent contains "GPTBot") or
(http.user_agent contains "OAI-SearchBot") or
(http.user_agent contains "ChatGPT-User") or
(http.user_agent contains "ClaudeBot") or
(http.user_agent contains "Claude-SearchBot") or
(http.user_agent contains "Claude-User") or
(http.user_agent contains "PerplexityBot") or
(http.user_agent contains "Perplexity-User") or
(http.user_agent contains "Applebot") or
(http.user_agent contains "CCBot") or
(http.user_agent contains "Amazonbot") or
(http.user_agent contains "meta-externalagent") or
(http.user_agent contains "FacebookBot") or
(http.user_agent contains "AhrefsBot") or
(http.user_agent contains "SemrushBot")
```

- Then > **Set static** > Header name: `User-Agent` > Value:

```
Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36
```

- Deploy.

Bytespider bilerek listede yok (incedetay'daki kararla aynı). Bu kural silinirse botlar yeniden 403 alır.

## 4. Kontrol

```bash
for ua in "GPTBot/1.2" "ClaudeBot/1.0" "PerplexityBot/1.0" "OAI-SearchBot/1.0"; do
  curl -s -o /dev/null -w "%{http_code} $ua\n" -A "Mozilla/5.0 (compatible; $ua)" https://paneledu.com/llms.txt
done
```

Hepsi 200 dönmeli. Claude oturumunda "botları kontrol et" demek yeterli; ayrıca deploy tetikleyicisinin (`/api/deploy`) ve admin API'sinin Cloudflare üzerinden çalıştığı da kontrol edilir.

## Dikkat

- Ad sunucusu değişikliği e-postayı etkileyebilir. 2. adımdaki kayıt karşılaştırması atlanmamalı.
- Cloudflare önbelleği varsayılan olarak HTML'i önbelleğe almaz, yani sitenin davranışı değişmez. Statik dosyalar (CSS, JS, görseller) Cloudflare'den sunulur ve hızlanır.
- Deploy sonrası eski CSS veya JS görünürse Cloudflare > Caching > Purge Everything.

## IndexNow (2026-12-05)

Bing, Yandex, Seznam, Naver ve Bing üzerinden ChatGPT araması ile Copilot'a hangi sayfanın değiştiğini dakikalar içinde bildirir.

- Anahtar dosyası: `https://paneledu.com/39db389cd3b06e682f55295f023707b4.txt` (anahtar herkese açıktır, sahiplik kanıtı olarak kullanılır). Kod: `utils/indexnow.js`.
- Her deploy'dan 60 saniye sonra sitemap'teki yeni URL'ler ve `lastmod` tarihi son gönderimden yeni olan blog yazıları otomatik gönderilir (`indexnow_sent` tablosu).
- Üniversite kaydı (admin düzenleme) veya "Neden …?" bölümü değişince o üniversite sayfası anında gönderilir.
- Elle gönderim: `POST /api/admin/indexnow` gövdesi `{}` (tüm sitemap) veya `{"urls": ["/university?id=12"]}`.
- İlk tam gönderim: 587 URL, yanıt 200.
- Google IndexNow kullanmaz. Google için sitemap ve Search Console yeterli.
