# Chrome Web Store kayıt metinleri

Geliştirici panelinde ilgili kutulara kopyala-yapıştır.

## Mağaza girişi

**Ad**
Disleksi Modu

**Kısa açıklama** (en fazla 132 karakter, manifest'teki description ile aynı)
Disleksi dostu okuma modu ve yapay zekâ ile metin sadeleştirme.

**Kategori**
Erişilebilirlik (Accessibility)

**Dil**
Türkçe

**Ayrıntılı açıklama**

Disleksi Modu, web sayfalarını disleksisi olan okurlar için daha rahat okunur hâle getirir.

Okuma modu
Tek anahtarla sayfadaki metinleri disleksi için tasarlanmış OpenDyslexic ya da Lexend, Verdana, Arial yazı tiplerine çevirir. Krem zemin, geniş satır ve harf aralığı uygular. Yazı boyutunu 14 ile 40 piksel arasında kaydırıcıyla ayarlayabilirsin; değişiklik sayfaya anında yansır.

Yapay zekâ ile sadeleştirme
Zor bir paragrafı seç, sağ tıkla ve "AI ile Sadeleştir"i seç. Uzun cümleler kısa cümlelere bölünür, zor kelimeler günlük kelimelerle değiştirilir. Kim, ne, ne zaman ve sayılar korunur; iddialar ve planlar kesin bilgiye çevrilmez. Sadeleştirilmiş metin de seçtiğin yazı tipi ve boyutla gösterilir.

Geri alınabilir
Okuma modunu kapatınca sayfa orijinal hâline döner.

Gizlilik
Sayfaların ya da tarama geçmişin toplanmaz. Sadeleştirme için yalnızca seçtiğin metin gönderilir ve saklanmaz.

## Gizlilik sekmesi

**Tek amaç (single purpose)**
Web sayfalarındaki metinleri disleksisi olan kişilerin daha kolay okuyabileceği hâle getirmek: disleksi dostu yazı tipi ve boyut uygulamak ve seçilen metni sadeleştirmek.

**İzin gerekçeleri**

- `contextMenus`: Seçili metin için "AI ile Sadeleştir" sağ tık menüsünü eklemek.
- `storage`: Kullanıcının yazı tipi, boyut ve okuma modu tercihlerini saklamak.
- Ana makine izni `https://deneme-disleksi.vercel.app/*`: Kullanıcının sadeleştirmek için seçtiği metni eklentinin kendi sadeleştirme sunucusuna göndermek.
- İçerik betiği (tüm siteler): Kullanıcının açtığı her sayfada okuma modunu ve yazı tipi ayarlarını uygulayabilmek. Betik sayfa içeriğini hiçbir yere göndermez.

**Uzak kod kullanıyor musun?**
Hayır. Tüm JavaScript eklenti paketinin içinde. (Sadece Lexend seçilirse Google Fonts'tan yazı tipi CSS'i yüklenir; bu çalıştırılabilir kod değildir.)

**Veri kullanımı** — işaretlenecek:
- Web sitesi içeriği (Website content): Evet. Kullanıcının sadeleştirmek için seçtiği metin.

Beyanlar (üçünü de işaretle):
- Verileri onaylı kullanım durumları dışında üçüncü taraflara satmıyorum/aktarmıyorum.
- Verileri tek amaçla ilgisiz amaçlar için kullanmıyorum/aktarmıyorum.
- Verileri kredi değerliliğini belirlemek ya da borç vermek için kullanmıyorum/aktarmıyorum.

**Gizlilik politikası URL'si**
https://github.com/Cagridgnn/dyslexia-mode/blob/main/PRIVACY.md

## Görseller

- Simge: `icons/icon128.png`
- Küçük tanıtım görseli (440x280): `store/tanitim-440x280.png`
- Ekran görüntüleri (1280x800, bu sırayla): `store/ekran-1-okuma-modu.png`, `store/ekran-2-sadelestirme.png`, `store/ekran-3-sag-tik.png`
