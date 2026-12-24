/**
 * Üyelik. Site statiktir, sunucusu ve veritabanı yoktur: hesaplar tarayıcının yerel deposunda (localStorage) durur
 * ve yalnızca o tarayıcıda görünür. Şifre yazıldığı gibi saklanmaz, tuzlanıp PBKDF2 ile özeti alınır.
 * Gerçek bir klinikte bu işler sunucuda yapılırdı; buradaki akış onun gösterimidir.
 */
import { ORNEK_HESAPLAR } from '../data/ornek-hesaplar';
import { BUGUN } from '../data/takvim';

export type Durum = 'yeni' | 'onayli' | 'iptal';
export interface Randevu {
  id: string; doktor: string; doktorAd: string; gun: string; saat: string;
  tur: 'klinikte' | 'goruntulu'; kim: 'kendim' | 'cocuk' | 'yakin'; kimAd: string; durum: Durum;
}
export interface Hesap {
  id: string; rol: 'hasta' | 'yonetici'; ornek: boolean; ad: string; eposta: string; telefon: string;
  tuz: string; ozet: string; sms: boolean; sonucEposta: boolean; randevular: Randevu[];
}
/** Üye olmadan alınan randevu. Kişi kayıt olunca ya da girince hesabına eklenir. */
export interface Bekleyen { randevu: Randevu; telefon: string; eposta: string }

const HESAPLAR = 'gamzeli-hesaplar';
const OTURUM = 'gamzeli-oturum'; // Sayfa.astro da okur, menü ilk karede doğru görünsün diye
const BEKLEYEN = 'gamzeli-bekleyen';

const oku = <T>(depo: Storage, ad: string, yoksa: T): T => {
  try { return JSON.parse(depo.getItem(ad) ?? '') as T; } catch { return yoksa; }
};

export const hesaplar = () => oku<Hesap[]>(localStorage, HESAPLAR, []);
const kaydet = (liste: Hesap[]) => localStorage.setItem(HESAPLAR, JSON.stringify(liste));

const duz = (eposta: string) => eposta.trim().toLowerCase();
const yaziyaCevir = (b: Uint8Array) => [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
async function sifreOzeti(sifre: string, tuz: string) {
  const kod = new TextEncoder();
  const anahtar = await crypto.subtle.importKey('raw', kod.encode(sifre), 'PBKDF2', false, ['deriveBits']);
  const bit = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: kod.encode(tuz), iterations: 210_000 }, anahtar, 256);
  return yaziyaCevir(new Uint8Array(bit));
}

async function ekle(bilgi: Pick<Hesap, 'ad' | 'eposta' | 'telefon'> & Partial<Hesap>, sifre: string) {
  const tuz = yaziyaCevir(crypto.getRandomValues(new Uint8Array(16)));
  const hesap: Hesap = {
    id: crypto.randomUUID(), rol: 'hasta', ornek: false, sms: true, sonucEposta: true, randevular: [],
    ...bilgi, eposta: duz(bilgi.eposta), tuz, ozet: await sifreOzeti(sifre, tuz),
  };
  kaydet([...hesaplar(), hesap]);
  return hesap;
}

/** Herkese açık örnek hesaplar (hasta ve yönetici) ilk kullanıldıklarında oluşur. Randevularının günü geçmişse yenilenir. */
async function ornekleriHazirla() {
  for (const { sifre, ...bilgi } of ORNEK_HESAPLAR) {
    const h = hesaplar().find((x) => x.eposta === bilgi.eposta);
    if (!h) await ekle({ ...bilgi, ornek: true }, sifre);
    else if (h.randevular.length && h.randevular.every(gecti)) guncelle(h.id, { randevular: bilgi.randevular });
  }
}

function oturumAc(h: Hesap) {
  localStorage.setItem(OTURUM, JSON.stringify({ id: h.id, tur: h.rol === 'yonetici' ? 'yonetici' : h.ornek ? 'ornek' : 'kendi' }));
  const b = bekleyen();
  if (!b || h.rol !== 'hasta') return;
  randevuEkle(h.id, { ...b.randevu, kimAd: b.randevu.kim === 'kendim' ? h.ad : b.randevu.kimAd });
  sessionStorage.removeItem(BEKLEYEN);
}

/** Kayıt başarılıysa oturum da açılır. E-posta kullanılıyorsa false döner. */
export async function kayitOl(b: { ad: string; eposta: string; telefon: string; sifre: string }) {
  const eposta = duz(b.eposta);
  if ([...hesaplar(), ...ORNEK_HESAPLAR].some((h) => h.eposta === eposta)) return false;
  oturumAc(await ekle({ ad: b.ad.trim().replace(/\s+/g, ' '), eposta, telefon: b.telefon.trim() }, b.sifre));
  return true;
}

export async function girisYap(eposta: string, sifre: string) {
  if (ORNEK_HESAPLAR.some((o) => o.eposta === duz(eposta))) await ornekleriHazirla();
  const h = hesaplar().find((x) => x.eposta === duz(eposta));
  if (!h || (await sifreOzeti(sifre, h.tuz)) !== h.ozet) return false;
  oturumAc(h);
  return true;
}

export const cikisYap = () => localStorage.removeItem(OTURUM);

export const aktifHesap = () => {
  const id = oku<{ id?: string } | null>(localStorage, OTURUM, null)?.id;
  return hesaplar().find((h) => h.id === id) ?? null;
};
export const aktifHasta = () => { const h = aktifHesap(); return h?.rol === 'hasta' ? h : null; };

export const guncelle = (id: string, degisen: Partial<Hesap>) => kaydet(hesaplar().map((h) => (h.id === id ? { ...h, ...degisen } : h)));
export const hesapSil = (id: string) => kaydet(hesaplar().filter((h) => h.id !== id));

/* Randevular */
export const randevuEkle = (hesapId: string, r: Randevu) => {
  const h = hesaplar().find((x) => x.id === hesapId)!;
  guncelle(hesapId, { randevular: [...h.randevular.filter((x) => x.id !== r.id), r] }); // aynı kimlikli randevu değişmiş demektir
};
export const durumDegistir = (hesapId: string, randevuId: string, durum: Durum) => {
  const h = hesaplar().find((x) => x.id === hesapId)!;
  guncelle(hesapId, { randevular: h.randevular.map((r) => (r.id === randevuId ? { ...r, durum } : r)) });
};
export const tariheGore = (a: Randevu, b: Randevu) => (a.gun + a.saat).localeCompare(b.gun + b.saat);
export const gecti = (r: Randevu) => r.gun < BUGUN;
/** Üyenin iptal edilmemiş ilk randevusu */
export const siradaki = (h: Hesap) => [...h.randevular].sort(tariheGore).find((r) => r.durum !== 'iptal' && !gecti(r));

/** Doktorun bu tarayıcıda alınmış saatleri. Örnek kayıtlar sayılmaz ki tasarımda seçili gelen saat boş kalsın. */
export const alinanSaatler = (doktor: string) =>
  hesaplar().filter((h) => !h.ornek).flatMap((h) => h.randevular).filter((r) => r.doktor === doktor && r.durum !== 'iptal');

export const bekleyen = () => oku<Bekleyen | null>(sessionStorage, BEKLEYEN, null);
export const beklet = (b: Bekleyen) => sessionStorage.setItem(BEKLEYEN, JSON.stringify(b));
