import tr from './tr';
import en from './en';

export type Dil = 'tr' | 'en';
export type Metin = typeof tr;
const sozluk: Record<Dil, Metin> = { tr, en };
export const metin = (dil: Dil) => sozluk[dil];

/** Her sayfanın iki dildeki adresi. Dil düğmesi, menü, hreflang ve site haritası buradan beslenir. */
export const yollar = {
  ana: { tr: '/', en: '/en/' },
  doktorlar: { tr: '/doktorlar/', en: '/en/doctors/' },
  branslar: { tr: '/branslar/', en: '/en/departments/' },
  gorusme: { tr: '/goruntulu-gorusme/', en: '/en/video-visit/' },
  sonuclar: { tr: '/sonuclarim/', en: '/en/results/' },
  kurumsal: { tr: '/kurumsal/', en: '/en/about/' },
  iletisim: { tr: '/iletisim/', en: '/en/contact/' },
  randevu: { tr: '/randevu-al/', en: '/en/book/' },
  hesap: { tr: '/hesabim/', en: '/en/account/' },
} as const;
export type Sayfa = keyof typeof yollar;
export const yol = (sayfa: Sayfa, dil: Dil) => yollar[sayfa][dil];
export const doktorYolu = (id: string, dil: Dil) => `${yollar.doktorlar[dil]}${id}/`;
