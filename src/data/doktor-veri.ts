import { getImage } from 'astro:assets';
import type { Dil } from '../i18n';
import { basHarf, doktorlar } from './doktorlar';

/** Tarayıcıdaki betiklerin kullandığı doktor listesi. Fotoğraflar WebP adresi olarak gelir. */
export const doktorVerisi = (dil: Dil) => Promise.all(doktorlar.map(async (d) => ({
  id: d.id, ad: d.ad, brans: d.brans, saatler: d.saatler, dolu: d.dolu, secili: d.secili, unvan: d.unvan[dil], harf: basHarf(d.ad),
  foto: d.foto ? (await getImage({ src: d.foto, width: 240, height: 240, format: 'webp' })).src : null,
})));
export type DoktorVerisi = Awaited<ReturnType<typeof doktorVerisi>>[number];
