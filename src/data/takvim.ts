import type { Dil } from '../i18n';

/**
 * Site kurgusal bir klinik olduğu için takvim, PSD tasarımındaki güne sabitlendi.
 * Böylece "Yarın, 22 Aralık Salı" gibi metinler tasarımla aynı kalır.
 */
export const BUGUN = '2026-12-21';
export const YARIN = '2026-12-22';
/** Randevu açılan son gün */
export const SON_GUN = '2027-01-30';

const yerel = { tr: 'tr-TR', en: 'en-GB' } as const;
const tarih = (iso: string) => new Date(`${iso}T12:00:00Z`);
const isoYap = (d: Date) => d.toISOString().slice(0, 10);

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

export const acikMi = (iso: string) =>
  iso > BUGUN && iso <= SON_GUN && tarih(iso).getUTCDay() !== 0 && iso !== '2027-01-01';

/** Pazartesi başlangıçlı ay görünümü. Boş hücreler null. */
export function ayGunleri(ay: string): (string | null)[] {
  const ilk = tarih(`${ay}-01`);
  const bosluk = (ilk.getUTCDay() + 6) % 7;
  const sonuc: (string | null)[] = Array(bosluk).fill(null);
  for (const d = new Date(ilk); isoYap(d).startsWith(ay); d.setUTCDate(d.getUTCDate() + 1)) sonuc.push(isoYap(d));
  return sonuc;
}

/** Mobildeki gün şeridi: verilen aydaki ilk beş açık gün */
export const acikGunler = (adet: number): string[] => {
  const sonuc: string[] = [];
  for (const d = tarih(YARIN); sonuc.length < adet; d.setUTCDate(d.getUTCDate() + 1)) {
    if (acikMi(isoYap(d))) sonuc.push(isoYap(d));
  }
  return sonuc;
};

/** Takvimin ihtiyaç duyduğu doktor bilgisi. Sayfaya JSON olarak yazılır. */
export interface TakvimDoktoru {
  id: string;
  ad: string;
  brans: string;
  saatler: string[];
  dolu: Record<string, string[]>;
  secili: { gun: string; saat: string };
}

/** Dolu saatler. Elle girilmemiş günlerde güne göre değişen iki saat dolu görünür. */
export function doluSaatler(d: TakvimDoktoru, gun: string): string[] {
  if (d.dolu[gun]) return d.dolu[gun];
  const sayi = Number(gun.slice(8)) + d.id.length;
  return [d.saatler[sayi % 6], d.saatler[(sayi * 5 + 1) % 6]];
}
