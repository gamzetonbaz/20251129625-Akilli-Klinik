# Gamzeli Klinik

Randevu alma, görüntülü görüşme ve tahlil sonuçlarını tek yerde toplayan kurgusal bir akıllı klinik sitesi. Grafik Animasyon 1 dersinde Photoshop'ta çizdiğim web ve mobil tasarımın, Web Tasarımının Temelleri dersi için çalışan ve iki dilli (Türkçe, İngilizce) bir siteye dönüştürülmüş halidir.

- **Öğrenci:** Gamze Tonbaz, 20251129625 (son hane tek, konu Akıllı Klinik)
- **Canlı adres:** https://gamzetonbaz.github.io/20251129625-Akilli-Klinik/
- **Yedek adres:** https://20251129625-akilli-klinik.vercel.app (bazı ağlar `vercel.app` adreslerini engelliyor)
- **Tanıtım videosu:** henüz çekilmedi, çekilince buraya eklenecek

Doktorlar, hastalar, telefon ve sağlık değerleri gerçek değildir.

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
  data/                asıl adres, doktorlar, branşlar, takvim, şikâyetten branş önerisi
  components/          tekrar kullanılan parçalar (Buton, Header, DoktorKarti, Takvim...)
  layouts/Sayfa.astro  ortak iskelet: başlık, açıklama, OG, JSON-LD, menü, alt bilgi
  views/               sayfaların içeriği, iki dil aynı dosyayı kullanır
  pages/               adresler: Türkçe kökte, İngilizce /en/ altında
  scripts/             form doğrulama, takvim, 3D modeller ve sahneler
  assets/              fotoğraflar ve 3D modellerin durağan görüntüleri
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

Tasarımda olmayıp eklenenler: iletişim, 404, doktorlar, branşlar, görüntülü görüşme, sonuçlarım, hesabım ve kurumsal sayfaları, dil bağlantısı ve 3D nesneler. Hepsi aynı stil rehberini kullanır. 3D nesneler tasarımın yerleşimini, renklerini ve bölüm sırasını değiştirmez.

Takvimde "bugün" 21 Aralık 2026 olarak sabittir. Böylece "Yarın, 22 Aralık Salı" gibi yazılar tasarımdaki ekranlarla aynı kalır (`src/data/takvim.ts`).

## Değerlendirme ölçütleri nerede karşılanıyor?

| Ölçüt | Nerede |
| --- | --- |
| **1. Tasarıma sadakat** | Yerleşim PSD katmanlarına göre ölçüldü (aşağıda Test bölümü); 12 kolon x 65 px, 30 px ara, 1110 px içerik ve tüm HEX, punto değerleri `src/styles/tokens.css` |
| **2. Stil rehberi** | Değişkenler `tokens.css`; buton durumları `src/components/Buton.astro`; form durumları `global.css`; ortak parçalar `src/components/` |
| **3. Sayfalar, menü, dil** | Menü ve hamburger `Header.astro`; etkin sayfa `aria-current="page"`; dil bağlantısı aynı sayfanın diğer dilini açar (`src/i18n/index.ts`); iletişim formu `Iletisim.astro` doğrular ve [Web3Forms](https://web3forms.com) ile e-posta olarak gönderir, servis adresi ve anahtarı `src/data/site.ts`; 404 `Yok.astro` |
| **4. Responsive** | Stiller önce mobil yazıldı, 768 ve 1200 px'te genişler; mobil sekme çubuğu `SekmeCubugu.astro` |
| **5. Etkileşim** | Slider ve menü durumları `Ana.astro`, `Header.astro`; kart eğimi `src/scripts/egim.ts`; `prefers-reduced-motion` kuralları `global.css` ve 3D sahnelerde |
| **6. Erişilebilirlik** | İçeriğe geç bağlantısı, sıralı başlıklar, etiketli form alanları, görünür odak, Esc ile kapanan menüler; 3D nesnelerin metin karşılığı `src/data/branslar.ts` |
| **7. Performans, SEO, GEO** | Sayfaya özel başlık ve açıklama, OG ve JSON-LD `Sayfa.astro`; `src/pages/` içinde `sitemap.xml`, `robots.txt`, `llms.txt`; WebP görseller `astro:assets` ile |
| **8. Yayın** | GitHub Pages'te yayında, `main` dalına gelen her commit siteyi günceller (`.github/workflows/pages.yml`). Kaynak kod ve commit geçmişi bu depoda |

### İletişim formu

Site statik olduğu için mesajı e-postaya Web3Forms çevirir. Koddaki anahtar gizli değildir, yalnızca bu forma mesaj bırakmaya yarar. Ücretsiz planın sınırı ayda 250 mesajdır.

### Eksik kalanlar

- Tanıtım videosu henüz yok.
- Randevu formu gerçek kayıt oluşturmaz.

## 3D nesneler

- Kalp, artı, kapsül ve branş nesnelerinin geometrisi `src/scripts/modeller.ts` içinde kodla kurulur. Renkler stil rehberindendir.
- Sayfa önce modellerin durağan WebP görüntüsüyle açılır. three.js sonradan yüklenir: masaüstünde sayfa boşa çıkınca, mobilde ilk dokunuş veya kaydırmada.
- Etkileşim olmazsa hareket 5 saniye sonra durur. Hareket azaltma açıksa yalnızca durağan görüntü kalır.

## Test

22 Aralık 2026'da canlı adreste, Lighthouse'un varsayılan mobil ayarıyla 13 sayfa ölçüldü: ana sayfa, doktorlar, doktor detayı, branşlar, randevu al, görüntülü görüşme, sonuçlarım, hesabım, kurumsal, iletişim ve üç İngilizce sayfa. Kurumsal sayfasının performansı 99, kalan bütün puanlar 100 çıktı. Zorunlu sayfalar:

| Sayfa | Performans | Erişilebilirlik | En iyi uygulamalar | SEO |
| --- | --- | --- | --- | --- |
| [Ana sayfa](https://gamzetonbaz.github.io/20251129625-Akilli-Klinik/) | 100 | 100 | 100 | 100 |
| [Doktor detayı](https://gamzetonbaz.github.io/20251129625-Akilli-Klinik/doktorlar/kerem-aydin/) | 100 | 100 | 100 | 100 |
| [Randevu al](https://gamzetonbaz.github.io/20251129625-Akilli-Klinik/randevu-al/) | 100 | 100 | 100 | 100 |
| [İletişim](https://gamzetonbaz.github.io/20251129625-Akilli-Klinik/iletisim/) | 100 | 100 | 100 | 100 |
| [Home (İngilizce)](https://gamzetonbaz.github.io/20251129625-Akilli-Klinik/en/) | 100 | 100 | 100 | 100 |

Diğer denetimler, Google Chrome ile:

- **Genişlik:** 38 sayfanın tamamı 320 ile 2560 px arasında 24 farklı genişlikte açıldı. Yatay kaydırma, kırık bağlantı ve JavaScript hatası yok. 390 px'te düğme ve menü bağlantıları en az 44 x 44 px.
- **Klavye:** Tab ile bütün sayfa türleri gezildi, odak her öğede görünüyor. Menü ve branş paneli Esc ile kapanıyor, odak açan düğmeye dönüyor. Slider ok tuşlarıyla değişiyor.
- **Karşıtlık:** Düğme, çip, saat ve menülerin normal, üzerine gelme ve basılı renkleri en az 8,2:1.
- **Kod:** axe-core (WCAG 2.2 AA) ve html-validate taramalarında hata yok, `npm run check` temiz.
- **PSD ölçümü:** 6 ekrandaki 444 yazı, simge ve kutu katmanının yeri site görüntüsüyle karşılaştırıldı. En büyük fark masaüstünde 2 px, mobilde 3 px.
- **İletişim formu:** Boş alan, hatalı adres, bağlantı kesintisi ve gerçek gönderim denendi, mesaj e-posta kutusuna ulaştı.

## Kaynaklar

Fotoğraflar [Unsplash](https://unsplash.com/license) lisansıyla kullanıldı:

- [Christina @ wocintechchat.com](https://unsplash.com/photos/woman-using-smartphone-NMmQQE-N-_Y): ana sayfa, slider 1
- Vitaly Gariev: [slider 2 ve Dr. Nihat Ergun](https://unsplash.com/photos/doctor-consults-with-mother-and-child-in-office-ibZ2QiKkEsg), [yakının için randevu](https://unsplash.com/photos/elderly-woman-smiling-while-looking-at-smartphone-cHbyGVOQspk), [görüntülü görüşme](https://unsplash.com/photos/man-smiling-while-working-on-a-laptop-at-a-desk-wAPhLocO-ms)
- [Bruno Rodrigues](https://unsplash.com/photos/man-in-blue-scrub-suit-wearing-blue-stethoscope-BCUUAsPECK4): Dr. Kerem Aydın
- [Jonathan Borba](https://unsplash.com/photos/a-woman-wearing-a-white-jacket-and-black-shirt-uBb_ZDIrquc): Dr. Sevgi Tuna

Fontlar: Bricolage Grotesque (Mathieu Triay) ve Figtree (Erik Kennedy), SIL Open Font License. Lisans metinleri `public/fonts/` içinde.

**Yapay zekâ kullanımı:** Sitenin kodu, 3D modelleri ve sayfa metinleri Claude Code (Anthropic) yardımıyla hazırlandı. Tasarım denetimi için [impeccable](https://github.com/pbakaus/impeccable) aracının `detect` komutu kullanıldı: satır uzunluğu, tek kelimelik son satırlar ve zıplayan hareket düzeltildi; krem zemin ve mor başlık uyarıları, renkler tasarımdan geldiği için uygulanmadı. Photoshop tasarımında da metin ve düzen için Claude'dan yararlanıldı. Yapay zekâyla üretilmiş fotoğraf yok.
