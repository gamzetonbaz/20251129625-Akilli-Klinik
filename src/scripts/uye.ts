/** Her sayfada: giriş yapan kişinin adını yazar, çıkış düğmelerini çalıştırır. Neyin görüneceğini global.css'teki data-goster kuralları seçer. */
import { aktifHesap, cikisYap } from './hesap';

const h = aktifHesap();
if (h) {
  const ilkAd = h.ad.split(' ')[0];
  document.querySelectorAll<HTMLElement>('[data-uye-ad]').forEach((o) => (o.textContent = ilkAd));
  document.querySelectorAll<HTMLElement>('[data-uye-harf]').forEach((o) => (o.textContent = ilkAd[0].toLocaleUpperCase(document.documentElement.lang)));
  // "Kendim, Elif" gibi yazılarda {ad} yerine kişinin adı gelir
  if (h.rol === 'hasta') document.querySelectorAll<HTMLElement>('[data-ben]').forEach((o) => (o.textContent = o.dataset.ben!.replace('{ad}', () => ilkAd)));
  // Tasarımdaki kişiler (Elif, 32 ve Deniz, 6) yalnızca örnek hastaya aittir
  if (h.ornek) document.querySelectorAll<HTMLElement>('[data-ornek-kisi]').forEach((o) => (o.textContent = o.dataset.ornekKisi!));
} else if (document.documentElement.dataset.oturum) {
  cikisYap(); // hesap silinmiş ama oturum kalmış
  delete document.documentElement.dataset.oturum;
}
document.querySelectorAll('[data-cikis]').forEach((o) => o.addEventListener('click', cikisYap));
// Geri düğmesiyle dönülen eski sayfa, oturum değiştiyse yenilenir
addEventListener('pageshow', (e) => { if (e.persisted && aktifHesap()?.id !== h?.id) location.reload(); });
