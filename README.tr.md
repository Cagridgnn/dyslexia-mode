# Disleksi Modu

[English](README.md) · **Türkçe**

Disleksisi olan okurlar için bir Chrome eklentisi. Web sayfalarını disleksi dostu bir yazı tipi, boyut ve satır aralığıyla gösterir; zor bir paragrafı seçip sağ tıklayınca yapay zekâ ile kısa ve sade cümlelere çevirir.

**[Chrome Web Store'dan kur](https://chromewebstore.google.com/detail/kgclcldfdddekcmcpicpkmjpnjjdfifp)**

## Özellikler

- **Okuma modu.** Tek anahtarla sayfadaki metinleri OpenDyslexic, Lexend, Verdana ya da Arial'a çevirir; krem zemin, geniş satır ve harf aralığı uygular. Ayar sekmeler arasında hatırlanır.
- **Anlık boyut ve yazı tipi.** Popup'taki kaydırıcı ve yazı tipi kartları sayfayı ve sadeleştirilmiş metinleri anında günceller.
- **AI ile sadeleştirme.** Seçili metin uzun cümleler bölünerek, zor kelimeler sadeleştirilerek yeniden yazılır. Kim, ne, ne zaman ve sayılar korunur; "iddia edildi", "planlanıyor" gibi ifadeler kesin bilgiye çevrilmez.
- **Geri alınabilir.** Okuma modu kapatılınca sadeleştirilen metinler sayfanın orijinal hâline döner.

## Nasıl çalışır

```
Chrome eklentisi (MV3)                     Vercel                     Google
┌──────────────────────┐   seçili metin   ┌──────────────────┐       ┌────────────┐
│ background.js        │ ───────────────▶ │ api/simplify.js  │ ────▶ │ Gemini API │
│ content.js, popup.js │ ◀─────────────── │ talimat + sınır  │ ◀──── │            │
└──────────────────────┘ sadeleşmiş metin └──────────────────┘       └────────────┘
```

- Talimat (prompt) sunucuda durur; eklenti yalnızca seçili metni gönderir. Böylece uç nokta genel amaçlı bir yapay zekâ aracına dönüşemez.
- Uç nokta yalnızca `chrome-extension://` kökeninden gelen isteklere açıktır, en fazla 3000 karakter kabul eder ve servis hatalarını dışarı sızdırmaz.

| Dosya | Görevi |
| --- | --- |
| `manifest.json` | İzinler, arka plan ve içerik betikleri |
| `background.js` | Sağ tık menüsü, sadeleştirme isteği |
| `content.js` | Sayfaya stil uygulama, metin değiştirme ve geri alma |
| `popup.html`, `popup.js`, `style.css` | Ayar penceresi |
| `api/simplify.js` | Gemini'ye bağlanan Vercel fonksiyonu |
| `tests/` | API doğrulama testleri |

## Kurulum (geliştirme)

1. Depoyu indir.
2. Chrome'da `chrome://extensions` → **Geliştirici modu** → **Paketlenmemiş öğe yükle** → proje klasörü.

### Sunucu

```bash
cp .env.example .env          # GEMINI_API_KEY değerini doldur
vercel dev                    # yerelde http://localhost:3000
node --test tests/            # API testleri
```

Yerelde denemek için `background.js` içindeki `API_URL`'yi `http://localhost:3000/api/simplify` yap. Yayına almak için:

```bash
vercel env add GEMINI_API_KEY production
vercel deploy --prod
```

İsteğe bağlı ortam değişkenleri: `GEMINI_MODEL` (varsayılan `gemini-2.5-flash`), `ALLOWED_EXTENSION_IDS` (uç noktayı belirli eklenti kimliklerine kilitler).

## Gizlilik

Sadeleştirme için yalnızca seçtiğin metin gönderilir ve saklanmaz. Ayrıntılar: [PRIVACY.md](PRIVACY.md)

## Lisans ve teşekkür

- Kod [MIT Lisansı](LICENSE) ile yayınlanmıştır.
- [OpenDyslexic](https://opendyslexic.org) yazı tipi SIL Open Font License ile dağıtılır.
- [Lexend](https://www.lexend.com) Google Fonts üzerinden kullanılır.

Geliştirici: [Çağrı Doğan](https://github.com/Cagridgnn)
