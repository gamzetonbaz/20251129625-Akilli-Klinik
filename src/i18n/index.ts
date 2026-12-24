import tr from './tr';
import en from './en';
import { kok } from '../data/site';

export type Dil = 'tr' | 'en';
export type Metin = typeof tr;
const sozluk: Record<Dil, Metin> = { tr, en };
export const metin = (dil: Dil) => sozluk[dil];

const adres = (tr: string, en: string): Record<Dil, string> => ({ tr: kok(tr), en: kok(en) });

/** Her sayfanın iki dildeki adresi. Dil düğmesi, menü, hreflang ve site haritası buradan beslenir. */
export const yollar = {
  ana: adres('/', '/en/'),
  doktorlar: adres('/doktorlar/', '/en/doctors/'),
  branslar: adres('/branslar/', '/en/departments/'),
  gorusme: adres('/goruntulu-gorusme/', '/en/video-visit/'),
  sonuclar: adres('/sonuclarim/', '/en/results/'),
  kurumsal: adres('/kurumsal/', '/en/about/'),
  iletisim: adres('/iletisim/', '/en/contact/'),
  randevu: adres('/randevu-al/', '/en/book/'),
  hesap: adres('/hesabim/', '/en/account/'),
  giris: adres('/giris/', '/en/sign-in/'),
  yonetim: adres('/yonetim/', '/en/admin/'),
};
export type Sayfa = keyof typeof yollar;
export const yol = (sayfa: Sayfa, dil: Dil) => yollar[sayfa][dil];
export const doktorYolu = (id: string, dil: Dil) => `${yollar.doktorlar[dil]}${id}/`;
