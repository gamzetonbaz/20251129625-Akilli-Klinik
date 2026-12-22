/** Takvimin HTML'i. Sunucu ilk hâli, tarayıcı sonraki hâlleri aynı işlevlerle çizer. */
import type { Dil } from '../i18n';
import { acikGunler, acikMi, ayGunleri, bicimle, doluSaatler, gunAdi, saatYaz, type TakvimDoktoru } from '../data/takvim';

/** Ekranda kısa hâli görünür ("Sal 22"), ekran okuyucu tam tarihi okur ("22 Aralık Salı"). */
const dugme = (gun: string, secili: string, dil: Dil, ic: string) =>
  `<button type="button" data-gun="${gun}" aria-pressed="${gun === secili}"${acikMi(gun) ? '' : ' disabled'}><span aria-hidden="true">${ic}</span><span class="gizli-metin">${gunAdi(gun, dil)}</span></button>`;

export const ayHtml = (ay: string, secili: string, dil: Dil) =>
  ayGunleri(ay).map((g) => (g ? dugme(g, secili, dil, String(Number(g.slice(8)))) : '<span></span>')).join('');

export const seritHtml = (secili: string, dil: Dil) => {
  const gunler = acikGunler(12);
  if (secili && !gunler.includes(secili)) gunler.push(secili);
  return gunler
    .map((g) => dugme(g, secili, dil, `<small>${bicimle(g, dil, { weekday: 'short' })}</small>${Number(g.slice(8))}`))
    .join('');
};

export const saatHtml = (d: TakvimDoktoru, gun: string, saat: string, dil: Dil, dolu: string) => {
  const kapali = doluSaatler(d, gun);
  return d.saatler
    .map((s) => {
      const k = kapali.includes(s);
      const yazi = saatYaz(s, dil);
      return `<button type="button" class="saat" data-saat="${s}" aria-pressed="${s === saat && !k}"${k ? ` disabled aria-label="${yazi}, ${dolu}"` : ''}>${yazi}</button>`;
    })
    .join('');
};
