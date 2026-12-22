/** Sitenin asıl adresi. Canonical, hreflang, Open Graph, JSON-LD, site haritası ve llms.txt buradan üretilir. */
const ASIL_ADRES = 'https://gamzetonbaz.github.io/20251129625-Akilli-Klinik';

const klasor = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Site bir alt klasörde yayınlanırsa (GitHub Pages) yolun başına o klasörü ekler: /iletisim/ → /depo-adi/iletisim/ */
export const kok = (yol: string) => klasor + yol;

/** Sitedeki bir yolu asıl adresteki tam bağlantıya çevirir. Yedek yayın da asıl adresi gösterir. */
export const mutlak = (yol: string) => ASIL_ADRES + yol.slice(klasor.length);
