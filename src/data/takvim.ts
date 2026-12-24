import type { Dil } from '../i18n';

const yerel = { tr: 'tr-TR', en: 'en-GB' } as const;
const tarih = (iso: string) => new Date(`${iso}T12:00:00Z`);
const isoYap = (d: Date) => d.toISOString().slice(0, 10);
const gunEkle = (iso: string, n: number) => {
  const d = tarih(iso);
  d.setUTCDate(d.getUTCDate() + n);
  return isoYap(d);
};

/**
 * Bugün, kliniğin saatine (Türkiye) göre. Bu dosya hem derlerken hem tarayıcıda çalışır:
 * HTML'e derleme günü yazılır, sayfa açılınca tarih.ts onu gerçek güne çeker.
 * PSD ile yan yana bakmak için gün adresten verilebilir: ?tarih=2026-12-21 tasarımdaki gündür.
 */
function bugunuBul() {
  const istenen = typeof location === 'undefined' ? null : new URLSearchParams(location.search).get('tarih');
  if (istenen && /^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|1\d|2[0-8])$/.test(istenen)) return istenen;
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul' }).format(new Date());
}
export const BUGUN = bugunuBul();
export const YARIN = gunEkle(BUGUN, 1);
/** Randevu açılan son gün */
export const SON_GUN = gunEkle(BUGUN, 40);

export const bicimle = (iso: string, dil: Dil, secenek: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(yerel[dil], { timeZone: 'UTC', ...secenek }).format(tarih(iso));

/** "24 Aralık Perşembe" / "Thursday 24 December" */
export const gunAdi = (iso: string, dil: Dil) => {
  const gunAy = bicimle(iso, dil, { day: 'numeric', month: 'long' });
  const hafta = bicimle(iso, dil, { weekday: 'long' });
  return dil === 'tr' ? `${gunAy} ${hafta}` : `${hafta} ${gunAy}`;
};
export const ayAdi = (iso: string, dil: Dil) =>
  `${bicimle(iso, dil, { month: 'long' })} ${iso.slice(0, 4)}`;

/** Saatler Türkçede 14.30, İngilizcede 14:30 yazılır; veri hep 14.30 biçimindedir. */
export const saatYaz = (saat: string, dil: Dil) => (dil === 'tr' ? saat : saat.replace('.', ':'));

/** Klinik pazar günleri ve tarihi değişmeyen resmî tatillerde randevu vermez. */
const TATILLER = ['01-01', '04-23', '05-01', '05-19', '07-15', '08-30', '10-29'];
export const acikMi = (iso: string) =>
  iso > BUGUN && iso <= SON_GUN && tarih(iso).getUTCDay() !== 0 && !TATILLER.includes(iso.slice(5));

/** Pazartesi başlangıçlı ay görünümü. Boş hücreler null. */
export function ayGunleri(ay: string): (string | null)[] {
  const ilk = tarih(`${ay}-01`);
  const bosluk = (ilk.getUTCDay() + 6) % 7;
  const sonuc: (string | null)[] = Array(bosluk).fill(null);
  for (const d = new Date(ilk); isoYap(d).startsWith(ay); d.setUTCDate(d.getUTCDate() + 1)) sonuc.push(isoYap(d));
  return sonuc;
}

/** Yarından başlayarak randevu verilen ilk günler */
export const acikGunler = (adet: number): string[] => {
  const sonuc: string[] = [];
  for (let g = YARIN; sonuc.length < adet; g = gunEkle(g, 1)) if (acikMi(g)) sonuc.push(g);
  return sonuc;
};
/** Doktor verisinde tarih yerine sıra yazar: 1, randevu verilen ilk gündür. */
export const acikGun = (sira: number) => acikGunler(sira)[sira - 1];

/**
 * Sayfalarda geçen gün yazıları. uzun: "22 Aralık Salı", kart: "Yarın, 22 Aralık Salı" ya da "Çarşamba, 23 Aralık"
 * (tasarımdaki yazım), kisa: "yarın" ya da "23 Aralık Çarşamba".
 */
export type Yazim = 'uzun' | 'kart' | 'kisa';
export function gunYaz(sira: number, dil: Dil, yazim: Yazim) {
  const gun = acikGun(sira);
  const ad = gunAdi(gun, dil);
  const yarin = dil === 'tr' ? 'yarın' : 'tomorrow';
  if (yazim === 'uzun') return ad;
  if (gun === YARIN) return yazim === 'kisa' ? yarin : `${yarin[0].toUpperCase()}${yarin.slice(1)}, ${ad}`;
  return yazim === 'kart' && dil === 'tr' ? ad.replace(/^(\d+ \S+) (\S+)$/, '$2, $1') : ad;
}

/** Takvimin ihtiyaç duyduğu doktor bilgisi. Sayfaya JSON olarak yazılır. */
export interface TakvimDoktoru {
  id: string;
  ad: string;
  brans: string;
  saatler: string[];
  /** Dolu saatler. Anahtar, randevu verilen kaçıncı gün olduğudur (bkz. acikGun). */
  dolu: Record<number, string[]>;
  secili: { sira: number; saat: string };
}

/** Dolu saatler. Elle girilmemiş günlerde güne göre değişen iki saat dolu görünür. */
export function doluSaatler(d: TakvimDoktoru, gun: string): string[] {
  const elle = d.dolu[acikGunler(5).indexOf(gun) + 1];
  if (elle) return elle;
  const sayi = Number(gun.slice(8)) + d.id.length;
  return [d.saatler[sayi % 6], d.saatler[(sayi * 5 + 1) % 6]];
}
