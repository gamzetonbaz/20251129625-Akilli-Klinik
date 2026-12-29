# Gamzeli Klinik

Randevu alma, görüntülü görüşme ve tahlil sonuçlarını tek yerde toplayan kurgusal bir akıllı klinik sitesi. Grafik Animasyon 1 dersinde Photoshop'ta çizdiğim web ve mobil tasarımın, Web Tasarımının Temelleri dersi için çalışan ve iki dilli (Türkçe, İngilizce) bir siteye dönüştürülmüş halidir.

- **Öğrenci:** Gamze Tonbaz, 20251129625 (son hane tek, konu Akıllı Klinik)
- **Canlı adres:** https://gamzetonbaz.github.io/20251129625-Akilli-Klinik/
- **Yedek adres:** https://20251129625-akilli-klinik.vercel.app (bazı ağlar `vercel.app` adreslerini engelliyor)
- **Tanıtım videosu:** https://youtu.be/la3ptfHnrXI

Doktorlar, hastalar, telefon ve sağlık değerleri gerçek değildir.

## Fikir: bir gün, bir saat

Ana sayfa tasarımdaki başlıktan yola çıkar: "Sağlığın, senin saatinde". Sayfa, kliniğin 08.00'de başlayan bir günüdür. Kaydırdıkça arka plan sabah şeftalisinden gece moruna döner ve on iki ilaç kapsülünden kurulan 3D saat bölümden bölüme uçar. Kalp akrep gibi dolaşıp saati gösterir, ortadaki nesne her bölümde değişir: takvim, branş nesnesi, görüşme yapan telefon, tahlil tüpü, fotoğraf. Açılışta saatin önünde kliniğin doktorları durur; dokuz doktorun hepsinin aynı kadrajda çekilmiş gibi duran portresi vardır.

## Üyelik: kayıt, giriş ve yönetici

Ziyaretçi [Giriş yap](https://gamzetonbaz.github.io/20251129625-Akilli-Klinik/giris/) sayfasından hesap açar, randevu alır, randevusunu Hesabım sayfasında görür, değiştirir ya da iptal eder. Üye olmadan alınan randevu, kişi kayıt olunca hesabına eklenir. Yönetici kayıtlı hastaları ve bütün randevuları görür, randevuyu onaylar ya da iptal eder; sonuç hastanın hesabına yansır.

Denemek için iki örnek hesap var, ikisi de giriş sayfasında yazar:

| Hesap | E-posta | Şifre |
| --- | --- | --- |
| Örnek hasta | `elif@ornek.com` | `elif12345` |
| Örnek yönetici | `yonetici@ornek.com` | `yonetici123` |

**Bu bir gösterimdir.** Site statiktir, sunucusu ve veritabanı yoktur. Hesaplar ve randevular tarayıcının `localStorage` alanında durur, bu yüzden yalnızca açıldıkları tarayıcıda görünür ve yönetici de yalnızca o tarayıcıdaki kayıtları görür. Şifre düz yazı olarak saklanmaz (PBKDF2 özeti ve tuz), ama tarayıcıdaki veriyi kullanıcı değiştirebileceği için bu gerçek bir güvenlik sınırı değildir. Gerçek bir klinikte bu denetim sunucuda yapılır. Kod: `src/scripts/hesap.ts`.

## Görüşme provası

[Görüntülü görüşme](https://gamzetonbaz.github.io/20251129625-Akilli-Klinik/goruntulu-gorusme/) sayfasında "Kameranı dene" düğmesi ziyaretçinin kamerasını izniyle açar. Üç kutu kamerayı, ışığı (karenin ortalama parlaklığı) ve sesi canlı ölçer. 3D saatin on iki kapsülü sesin on iki parçasına göre uzar. Karşıdaki doktor durağan bir fotoğraftır, gerçek bir görüşme kurulmaz. Görüntü ve ses kaydedilmez, tarayıcıdan çıkmaz. Kod `src/components/GorusmeProvasi.astro`, `src/scripts/prova.ts` ve `src/scripts/prova-sahnesi.ts` içinde, ancak düğmeye basınca iner.

## Branş çarkı

[Branşlar](https://gamzetonbaz.github.io/20251129625-Akilli-Klinik/branslar/) sayfası dokuz branşın 3D nesnesiyle açılır. Nesneler yere yatmış kapsül saatin çevresinde durur; sürükleyince, oklara basınca ya da yandaki nesneye tıklayınca çark döner, öne gelen branşın adı, doktoru ve randevu düğmesi altında görünür. Önce hazır görsel yüklenir, 3D telefonda ve hareket azaltma açıkken ancak çarka dokununca iner. Kod `src/components/BransCarki.astro` ve `src/scripts/cark-sahnesi.ts` içinde.

## Kurulum

Node.js 22.23.4 veya üstü gerekir.

```bash
git clone https://github.com/gamzetonbaz/20251129625-akilli-klinik.git
cd 20251129625-akilli-klinik
npm install
npm run dev       # geliştirme: http://localhost:4321
npm run build     # dist/ klasörüne statik site üretir
npm run preview   # üretilen siteyi yerelde açar
npm run check     # TypeScript ve Astro denetimi
```

Asıl adres `src/data/site.ts` içinde tek yerde durur. Canonical, hreflang, site haritası ve paylaşım bağlantıları ondan üretilir. Site GitHub Pages'te `/20251129625-Akilli-Klinik/` klasöründe çalışır, bu klasör derlemeye `BASE_PATH` ile verilir (`.github/workflows/pages.yml`).

## Teknolojiler

| Teknoloji | Neden |
| --- | --- |
| [Astro](https://astro.build) | Her sayfayı derleme sırasında düz HTML'e çevirir, bileşenler tekrar kullanılır |
| TypeScript | Takvim, form, slider ve 3D sahne. İki dilin metinleri aynı tipe uymak zorunda |
| CSS değişkenleri | Stil rehberindeki değerler tek dosyada durur, CSS kütüphanesi kullanılmadı |
| [three.js](https://threejs.org) | 3D nesneler. Modeller kodla kuruldu, hazır model kullanılmadı |

## Dosya yapısı

```
src/
  styles/tokens.css    stil rehberi: renk, yazı, boşluk, köşe, grid
  styles/global.css    fontlar, form öğeleri, çip, saat kutusu, hareket kuralları
  i18n/                tr.ts ve en.ts metinleri, iki dilin adres eşleşmesi
  data/                asıl adres, doktorlar, branşlar, takvim, örnek hesaplar, şikâyetten branş önerisi
  components/          tekrar kullanılan parçalar (Buton, Header, DoktorKarti, Takvim...)
  layouts/Sayfa.astro  ortak iskelet: başlık, açıklama, OG, JSON-LD, menü, alt bilgi
  views/               sayfaların içeriği, iki dil aynı dosyayı kullanır
  pages/               adresler: Türkçe kökte, İngilizce /en/ altında
  scripts/             form doğrulama, üyelik, takvim, 3D modeller ve sahneler
  assets/              fotoğraflar ve 3D sahnelerin durağan görüntüleri
public/                fontlar, favicon, paylaşım görseli
```

## Tasarımdan koda

| PSD | Sitedeki karşılığı |
| --- | --- |
| `web.psd`, ana sayfa | `/` → `src/views/Ana.astro` |
| `web.psd`, iç sayfa 1 (doktor detayı) | `/doktorlar/kerem-aydin/` → `src/views/DoktorDetay.astro` |
| `web.psd`, iç sayfa 2 (randevu al) | `/randevu-al/` → `src/views/Randevu.astro` |
| `mobil.psd`, 3 ekran | aynı sayfaların 390 px görünümü ve açık menü |
| `stil_rehberi.psd` | `src/styles/tokens.css` |
| Layer Comps | menü açık ve kapalı, buton hover, slider 1 ve 2 |

Klinik adı tasarımın ilk hâlinde Akıllı Klinik'ti, 22 Aralık 2026'da Gamzeli Klinik oldu. Logo Photoshop dosyalarının yeni kopyalarında (`web-gamzeli.psd`, `mobil-gamzeli.psd`, `stil_rehberi-gamzeli.psd`) da değiştirildi, yerleşim aynı kaldı. Depo adı ve adres eski adı taşır.

**Photoshop dosyaları sonradan güncellendi.** Site geliştikçe ilk tasarımdan ayrıldığı için 24 Aralık 2026'da Photoshop dosyalarının yeni kopyaları sitenin o günkü hâline göre yeniden kuruldu: ana sayfa, doktor detayı, randevu al ve dört mobil ekran. İlk tasarım dosyaları olduğu gibi duruyor. Yani bugünkü sitenin yeni PSD'lere benzemesi bu güncellemenin sonucudur; aşağıdaki "Tasarımda" sütunu ilk tasarımı anlatır.

Site önce PSD'ye birebir uyularak yapıldı (`9c1759f` commit'i ve öncesi), sonra 22 Aralık 2026'dan başlayarak daha modern bir yoruma geçti. Bugünkü sürümde tasarımdan ayrılan yerler:

| Yer | Tasarımda | Sitede |
| --- | --- | --- |
| Ana sayfa açılışı | Krem zemin, sağda dikdörtgen fotoğraf, 72 px başlık | Şeftali zemin, 3D saatin önünde duran doktor, tam genişlikte başlık |
| Ana sayfa bölümleri | Krem zemin üzerinde panel ve kartlar | Aynı bölümler aynı sırayla, her biri tam genişlikte kendi renginde |
| Görüntülü görüşme bölümü | Fotoğraf | Ekranı kaydırdıkça değişen 3D telefon. Fotoğraf Görüntülü görüşme sayfasında |
| Açılıştaki doktor | Fotoğraf yazının sağında, telefonda "Merhaba Elif" kartı en üstte | Telefonda giriş yapan hasta tasarımdaki gibi önce "Merhaba" kartını ve kısayolları görür, açılış altındadır. Misafir önce başlığı, düğmeleri ve doktoru görür |
| Muayene odası bölümü | Yok | En yakın boş saatlerden sonra, kaydırdıkça ekranı kaplayan fotoğraf |
| Doktor kartları | 72 px kare fotoğraf, yanında ad | Üstte büyük portre, altında ad, branş ve boş saatler |
| Doktor detayı | Krem zemin, 255 x 312 px fotoğraf, 42 px ad | Üstte doktorun renginde bant, 290 px genişlikte portre, 54 px ad. Bölümler ve yerleri aynı |
| Üst menü | Sayfaya yapışık beyaz bant | Yüzen, yuvarlak köşeli menü. Öğeler ve sıraları aynı |
| Randevu al başlığı | 46 px başlık | Renkli açılış bandı ve büyük başlık. Formun ilk adımı tasarımdaki gibi |
| Menü ve telefondaki "Merhaba Elif" kartı | Elif'in hesabı açık çizilmiş | Giriş yapmayana giriş bağlantısı, üyeye kendi adı ve randevusu. Örnek hasta hesabıyla tasarımdaki hâli görünür |
| Randevu kimin için? | "Kendim, Elif, 32" ve seçili "Çocuğum, Deniz, 6" | Üye olmayana adsız "Kendim" seçili gelir ve branş Dahiliye olur. Elif ve Deniz yalnızca örnek hasta hesabında görünür |
| Şikâyetten branş önerisi | Yalnızca branş adı | Göğüs ağrısı gibi acil belirtilerde 112 uyarısı da çıkar |
| İç sayfa açılışları | Çizilmedi (yalnızca doktor detayı ve randevu al var) | Branşlar'da 3D branş çarkı, Randevu al ve Giriş'te saatten taşan bir doktor, İletişim'de 3D klinik binası, Kurumsal'da banda binen fotoğraf |
| Sonuçlarım | Ana sayfadaki üç değerlik kart | Değerin beklenen aralıktaki yeri, son dört ölçümün çizgisi ve doktorun notu |
| Alt bilgi | Logo ve bağlantılar | Aynı içerik, en altta büyük marka adı |
| Yazı ölçüleri ve köşeler | Ara değerler (örneğin 15, 16, 18,5 px yazı; 20, 24, 28 px köşe) | Küçük yazılar sekiz, köşeler beş basamağa toplandı. Stil rehberindeki punto değerleri aynen duruyor, yalnız ara değerler en yakın basamağa geçti |
| Randevu al, 2. adım ve onay | Çizilmedi, yalnızca adım adları var | Takvimin yanında seçilen saati gösteren kapsül saat; onayda saat 3D kurulur, kalp seçilen saatte durur |

Renkler, fontlar, tasarımdaki bölümlerin metinleri ve sırası, 1110 px'lik içerik genişliği, doktor detayının iskeleti ve formlar tasarımdaki gibidir. Tasarımda olmayıp eklenenler: iletişim, 404, doktorlar, branşlar, görüntülü görüşme, sonuçlarım, giriş, hesabım, yönetim ve kurumsal sayfaları, dil bağlantısı ve 3D nesneler.

Takvim gerçek günle çalışır: boş günler bugünden sonra başlar, pazar günleri ve tarihi değişmeyen resmî tatiller kapalıdır (`src/data/takvim.ts`). Tasarımdaki gün 21 Aralık 2026'dır. PSD ile yan yana bakarken adresin sonuna `?tarih=2026-12-21` yazılınca kartlar ve takvim o günü gösterir.

## Değerlendirme ölçütleri nerede karşılanıyor?

| Ölçüt | Nerede |
| --- | --- |
| **1. Tasarıma sadakat** | Renk, font, metin, bölüm sırası ve doktor detayının iskeleti tasarımdan gelir, ayrılan yerler yukarıdaki tabloda; HEX, punto, boşluk ve 12 kolonluk grid değerleri `src/styles/tokens.css` |
| **2. Stil rehberi** | Renk, yazı ölçüsü, köşe ve boşluk değişkenleri `tokens.css`; buton durumları `src/components/Buton.astro`; form durumları `global.css`; ortak parçalar `src/components/` |
| **3. Sayfalar, menü, dil** | Menü ve hamburger `Header.astro`; etkin sayfa `aria-current="page"`; dil bağlantısı aynı sayfanın diğer dilini açar (`src/i18n/index.ts`); iletişim formu `Iletisim.astro` doğrular ve [Web3Forms](https://web3forms.com) ile e-posta olarak gönderir, servis adresi ve anahtarı `src/data/site.ts`; 404 `Yok.astro`; kayıt ve giriş `Giris.astro`, `Hesap.astro`, `Yonetim.astro` |
| **4. Responsive** | Stiller önce mobil yazıldı, 768 ve 1200 px'te genişler; mobil sekme çubuğu `SekmeCubugu.astro` |
| **5. Etkileşim** | Kaydırmayla ilerleyen 3D saat `src/scripts/saat-sahnesi.ts`; seçilen saate giden kalp ve onay sahnesi `RandevuSaati.astro`, `src/scripts/randevu-sahnesi.ts`; kaydırdıkça ekranı kaplayan fotoğraf (CSS `animation-timeline: view()`), slider ve menü durumları `Ana.astro`, `Header.astro`; kart eğimi ve ışığı `src/scripts/egim.ts`; süzme ve sayfa geçişleri `src/scripts/gecis.ts`, `global.css`; `prefers-reduced-motion` kuralları `global.css` ve 3D sahnelerde |
| **6. Erişilebilirlik** | İçeriğe geç bağlantısı, sıralı başlıklar, etiketli form alanları, görünür odak, Esc ile kapanan menüler; 3D nesnelerin metin karşılığı `src/data/branslar.ts` |
| **7. Performans, SEO, GEO** | Sayfaya özel başlık ve açıklama, OG ve JSON-LD `Sayfa.astro`; `src/pages/` içinde `sitemap.xml`, `robots.txt`, `llms.txt`; WebP görseller `astro:assets` ile |
| **8. Yayın** | GitHub Pages'te yayında, `main` dalına gelen her commit siteyi günceller (`.github/workflows/pages.yml`). Kaynak kod ve commit geçmişi bu depoda |

### İletişim formu

Site statik olduğu için mesajı e-postaya Web3Forms çevirir. Koddaki anahtar gizli değildir, yalnızca bu forma mesaj bırakmaya yarar. Ücretsiz planın sınırı ayda 250 mesajdır.

### Eksik kalanlar

- Randevular ve hesaplar yalnızca tarayıcıda durur, gerçek bir klinik kaydı oluşmaz. SMS ve hatırlatma gönderilmez.

## 3D nesneler

- Saat, telefon, tüp, kalp, kapsül ve branş nesnelerinin geometrisi `src/scripts/modeller.ts` içinde kodla kurulur. Renkler stil rehberindendir.
- HTML'deki her bölümde bir durak kutusu vardır (`Durak.astro`). `saat-sahnesi.ts` kaydırma sırasında saati bir kutunun yerinden ötekine taşır, bu yüzden telefon ve masaüstü için ayrı koordinat yazılmadı.
- Telefonun ekranı `telefon-ekrani.ts` içinde 2D canvas ile çizilir, sayfanın dilini kullanır.
- "Hangi branş" bölümünde önerilen branşın nesnesi saatin ortasına gelir.
- Randevu al sayfasında saat, seçilen randevuyu gösterir (`RandevuSaati.astro`). Kalbin yeri tek bir CSS değişkeninden, `--aci` değerinden gelir. Onaylayınca `randevu-sahnesi.ts` 3 saniyelik sahneyi bir kez oynatır; three.js bu sayfada son adıma kadar inmez.
- Ana sayfa önce modellerin durağan WebP görüntüsüyle açılır. three.js sonradan yüklenir: masaüstünde sayfa boşa çıkınca, mobilde ilk dokunuş veya kaydırmada.
- Ana sayfada etkileşim olmazsa hareket 5 saniye sonra durur. Hareket azaltma açıksa yalnızca durağan görüntü kalır.

## Test

28 Aralık 2026'da canlı adreste, Lighthouse'un varsayılan mobil ayarıyla 14 sayfa ölçüldü: ana sayfa, doktorlar, doktor detayı, branşlar, randevu al, görüntülü görüşme, sonuçlarım, hesabım, giriş, kurumsal, iletişim ve üç İngilizce sayfa. Bütün puanlar 100 çıktı. Önceki günlerin ölçümlerinde performans bazen 99'du, ölçümden ölçüme bir puan oynayabiliyor. Zorunlu sayfalar:

| Sayfa | Performans | Erişilebilirlik | En iyi uygulamalar | SEO |
| --- | --- | --- | --- | --- |
| [Ana sayfa](https://gamzetonbaz.github.io/20251129625-Akilli-Klinik/) | 100 | 100 | 100 | 100 |
| [Doktor detayı](https://gamzetonbaz.github.io/20251129625-Akilli-Klinik/doktorlar/kerem-aydin/) | 100 | 100 | 100 | 100 |
| [Randevu al](https://gamzetonbaz.github.io/20251129625-Akilli-Klinik/randevu-al/) | 100 | 100 | 100 | 100 |
| [İletişim](https://gamzetonbaz.github.io/20251129625-Akilli-Klinik/iletisim/) | 100 | 100 | 100 | 100 |
| [Home (İngilizce)](https://gamzetonbaz.github.io/20251129625-Akilli-Klinik/en/) | 100 | 100 | 100 | 100 |

Diğer denetimler, Google Chrome ile (on iki sayfa, menü, takvim ve giriş ayrıca WebKit ile de denendi; gerçek iPhone ve Firefox denenmedi):

- **Genişlik:** Sayfalar 320 ile 2560 px arasındaki genişliklerde açıldı, yatay kaydırma yok. 42 sayfada kırık bağlantı ve JavaScript hatası yok. 390 px'te düğme ve menü bağlantıları en az 44 x 44 px.
- **Klavye:** Tab ile bütün sayfa türleri gezildi, odak her öğede görünüyor. Menü ve branş paneli Esc ile kapanıyor, odak açan düğmeye dönüyor. Slider ok tuşlarıyla değişiyor.
- **Karşıtlık:** Düğme, çip, saat ve menülerin normal, üzerine gelme ve basılı renkleri en az 8,2:1.
- **Kod:** axe-core (WCAG 2.2 AA) taramasında ihlal yok, `npm run check` temiz.
- **PSD ölçümü:** Birebir sürümde (`9c1759f`) 6 ekrandaki 444 yazı, simge ve kutu katmanının yeri site görüntüsüyle karşılaştırıldı. En büyük fark masaüstünde 2 px, mobilde 3 px.
- **Takvim:** Tarayıcının saati altı farklı güne (cumartesi, 31 Aralık ve ay sonu dâhil) alınarak kartlar, takvim ve örnek randevular denendi. Ayrıca bütün sayfalar yayından sonraki iki günde açılarak hata vermedikleri doğrulandı.
- **Üyelik:** Kayıt, giriş, yanlış şifre, aynı e-posta, randevu alma, değiştirme, iptal, yönetici onayı ve hesap silme iki dilde, telefon ve masaüstü genişliğinde denendi.
- **Görüşme provası:** Sahte kamera ve mikrofonla denendi: aydınlık ve karanlık görüntü, izin verilmemesi, kamera olmaması, hareket azaltma, ikinci kez açma. Prova bitince kamera kapanıyor, dışarıya istek gitmiyor.
- **Branş çarkı:** Oklar, klavye, sürükleme, yandaki nesneye tıklama, hareket azaltma ve JavaScript kapalı hâli telefon, tablet ve masaüstü genişliğinde denendi.
- **İletişim formu:** Boş alan, hatalı adres, bağlantı kesintisi ve gerçek gönderim denendi, mesaj e-posta kutusuna ulaştı.

## Kaynaklar

Fotoğraflar [Unsplash](https://unsplash.com/license) lisansıyla kullanıldı:

- Vitaly Gariev: [Dr. Nihat Ergun](https://unsplash.com/photos/6yR14fO4Oqc), [Dr. Aslı Koran](https://unsplash.com/photos/_zbqco3m7dA), [Dr. Ozan Pekel](https://unsplash.com/photos/XqMo4OlBnh0), [Uzm. Psk. Ece Varol](https://unsplash.com/photos/rG5elqddGzo), [muayene odası](https://unsplash.com/photos/ibZ2QiKkEsg), kurumsal (Ece Varol ile aynı fotoğrafın tamamı), [yakının için randevu](https://unsplash.com/photos/cHbyGVOQspk), [görüntülü görüşme](https://unsplash.com/photos/wAPhLocO-ms)
- [Bruno Rodrigues](https://unsplash.com/photos/BCUUAsPECK4): Dr. Kerem Aydın
- [Jonathan Borba](https://unsplash.com/photos/uBb_ZDIrquc): Dr. Sevgi Tuna
- [Humberto Chávez](https://unsplash.com/photos/FVh_yqLR9eA): Dr. Melis Arda
- [mohamad azaam](https://unsplash.com/photos/1O8CJy1A7Wo): Dr. Tarık Soylu
- [Rodrigo Rodrigues](https://unsplash.com/photos/Y45_5KrgKkw): Dyt. Selin Akça

Fotoğraflardaki kişiler sitedeki doktorlar değildir, adlar ve özgeçmişler kurgudur. Portrelerin arka planı [BiRefNet](https://huggingface.co/onnx-community/BiRefNet-portrait-ONNX) ile ayrıldı, yerine CSS ile stüdyo zemini çizildi. Kıyafetlerdeki isim ve logo işlemeleri silindi, iki portrede ten rengine vuran yeşil ve kırmızı ton azaltıldı, ikisinin ışığı ve rengi diğerlerine yaklaştırıldı. Yüzlere ve bedenlere dokunulmadı. Doktorlar sayfasındaki toplu görüntü beş ayrı portrenin yan yana dizilmesidir.

Fontlar: Bricolage Grotesque (Mathieu Triay) ve Figtree (Erik Kennedy), SIL Open Font License. Lisans metinleri `public/fonts/` içinde.

**Yapay zekâ kullanımı:** Sitenin kodu, 3D modelleri ve sayfa metinleri Claude Code (Anthropic) yardımıyla hazırlandı. Tasarım denetimi için [impeccable](https://github.com/pbakaus/impeccable) aracının `detect` komutu kullanıldı: satır uzunluğu, tek kelimelik son satırlar ve zıplayan hareket düzeltildi; krem zemin ve mor başlık uyarıları, renkler tasarımdan geldiği için uygulanmadı. Photoshop tasarımında da metin ve düzen için Claude'dan yararlanıldı. Yapay zekâyla üretilmiş fotoğraf yok.
