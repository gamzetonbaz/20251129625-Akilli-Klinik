/** Sitenin asıl adresi. Canonical, hreflang, Open Graph, JSON-LD, site haritası ve llms.txt buradan üretilir. */
const ASIL_ADRES = 'https://gamzetonbaz.github.io/20251129625-Akilli-Klinik';

/**
 * İletişim formunu e-postaya çeviren servis. Site statik olduğu için kendi sunucusu yok.
 * Anahtar gizli değildir: yalnızca bu forma mesaj bırakmaya yarar, alıcının adresini göstermez.
 */
export const FORM_ADRESI = 'https://api.web3forms.com/submit';
export const FORM_ANAHTARI = '1271c985-2533-4742-8b1b-8a9b22780683';

const klasor = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Site bir alt klasörde yayınlanırsa (GitHub Pages) yolun başına o klasörü ekler: /iletisim/ → /depo-adi/iletisim/ */
export const kok = (yol: string) => klasor + yol;

/** Sitedeki bir yolu asıl adresteki tam bağlantıya çevirir. Yedek yayın da asıl adresi gösterir. */
export const mutlak = (yol: string) => ASIL_ADRES + yol.slice(klasor.length);
