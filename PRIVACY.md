# Gizlilik Politikası — Disleksi Modu

Son güncelleme: 13 Aralık 2026

Disleksi Modu, web sayfalarını disleksi dostu bir yazı tipi ve boyutla göstermeye ve seçtiğin metni sadeleştirmeye yarayan bir Chrome eklentisidir. Bu sayfa eklentinin hangi verileri nasıl kullandığını anlatır.

## Toplanan veriler

**Ayarların.** Seçtiğin yazı tipi, yazı boyutu ve okuma modunun açık olup olmadığı Chrome'un kendi depolamasında (`chrome.storage.sync`) tutulur. Bu bilgiler bize gelmez; Chrome hesabınla eşitlenmesini Chrome yönetir.

**Sadeleştirmek için seçtiğin metin.** Sağ tık menüsünden "AI ile Sadeleştir"i seçtiğinde, yalnızca o anda seçili olan metin sadeleştirme sunucumuza gönderilir. Sunucu metni Google'ın Gemini API'sine iletir ve sadeleştirilmiş hâlini eklentiye geri döndürür.

- Metin bizim tarafımızda kaydedilmez, saklanmaz ve kimseyle paylaşılmaz.
- Metin, işlenmesi için Google'a (Gemini API) gönderilir. Google'ın ücretsiz Gemini API katmanında gönderilen içerik Google tarafından ürünlerini geliştirmek için kullanılabilir. Ayrıntılar: [Gemini API Kullanım Şartları](https://ai.google.dev/gemini-api/terms).
- Bu yüzden kişisel, gizli ya da hassas bilgi içeren metinleri sadeleştirmeye gönderme.

**Hiçbir şey otomatik gönderilmez.** Ziyaret ettiğin sayfalar, sayfa içerikleri ya da tarama geçmişin toplanmaz. Sunucuya yalnızca sen "AI ile Sadeleştir"i seçtiğinde ve yalnızca seçtiğin metin gider.

## Üçüncü taraf hizmetler

- **Google Gemini API:** metin sadeleştirme (yukarıda anlatıldığı gibi).
- **Vercel:** sadeleştirme sunucusunun çalıştığı barındırma hizmeti. Standart sunucu kayıtları (zaman, istek durumu) tutulabilir; seçtiğin metin kaydedilmez.
- **Google Fonts:** yalnızca yazı tipi olarak Lexend'i seçersen, bu yazı tipi Google Fonts'tan yüklenir.

## Analitik ve reklam

Eklentide analitik, takip kodu ya da reklam yoktur. Veriler satılmaz.

## İletişim

Sorular için: [GitHub üzerinden konu aç](https://github.com/Cagridgnn/dyslexia-mode/issues)
