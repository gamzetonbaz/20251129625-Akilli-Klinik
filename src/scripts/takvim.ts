import type { Dil } from '../i18n';
import { SON_GUN, YARIN, acikGun, acikMi, ayAdi, doluSaatler, gunAdi, type TakvimDoktoru } from '../data/takvim';
import { alinanSaatler } from './hesap';
import { ayHtml, saatHtml, seritHtml } from './takvim-html';

export interface Secim { doktor: TakvimDoktoru; gun: string; saat: string }

/** O günün dolu saatleri. Bu tarayıcıda alınmış randevular da dolu sayılır. */
const kapaliSaatler = (d: TakvimDoktoru, gun: string) =>
  [...doluSaatler(d, gun), ...alinanSaatler(d.id).filter((r) => r.gun === gun).map((r) => r.saat)];
/** Adresten gelen gün ya tarihtir (2026-12-22) ya da kartlardaki gibi sıradır (1). */
const gunCoz = (yazi?: string | null) => (yazi && /^[1-9]$/.test(yazi) ? acikGun(Number(yazi)) : yazi && acikMi(yazi) ? yazi : null);

/** Takvim bileşenini çalıştırır. Seçim her değiştiğinde degisti() çağrılır. */
export function takvimKur(kok: HTMLElement, degisti: (s: Secim) => void) {
  const dil = kok.dataset.dil as Dil;
  const bul = (s: string) => kok.querySelector<HTMLElement>(s)!;
  let doktor: TakvimDoktoru = JSON.parse(kok.dataset.doktorVeri!);
  let gun = acikGun(doktor.secili.sira);
  let { saat } = doktor.secili;
  let ay = gun.slice(0, 7);

  const ciz = () => {
    // Yeniden çizince odak aynı düğmede kalsın.
    const odak = document.activeElement as HTMLElement | null;
    const kutu = odak?.parentElement;
    const anahtar = odak?.dataset.gun ? `[data-gun="${odak.dataset.gun}"]` : odak?.dataset.saat ? `[data-saat="${odak.dataset.saat}"]` : '';
    const kayma = bul('[data-serit]').scrollLeft;

    bul('[data-ay-ad]').textContent = ayAdi(`${ay}-01`, dil);
    bul('[data-izgara]').innerHTML = ayHtml(ay, gun, dil);
    bul('[data-serit]').innerHTML = seritHtml(gun, dil);
    bul('[data-serit]').scrollLeft = kayma;
    bul('[data-gun-ad]').textContent = gunAdi(gun, dil);
    bul('[data-saatler]').innerHTML = saatHtml(doktor.saatler, kapaliSaatler(doktor, gun), saat, dil, kok.dataset.dolu!);
    (bul('[data-ay="-1"]') as HTMLButtonElement).disabled = ay <= YARIN.slice(0, 7);
    (bul('[data-ay="1"]') as HTMLButtonElement).disabled = ay >= SON_GUN.slice(0, 7);
    if (anahtar && kutu && kok.contains(kutu)) kutu.querySelector<HTMLElement>(anahtar)?.focus();
    degisti({ doktor, gun, saat });
  };

  const ayarla = (d: TakvimDoktoru, yeniGun?: string | null, yeniSaat?: string | null) => {
    doktor = d;
    gun = gunCoz(yeniGun) ?? acikGun(d.secili.sira);
    saat = yeniSaat ?? '';
    if (!d.saatler.includes(saat) || kapaliSaatler(d, gun).includes(saat)) saat = '';
    ay = gun.slice(0, 7);
    ciz();
  };

  kok.addEventListener('click', (e) => {
    const d = (e.target as Element).closest<HTMLButtonElement>('button');
    if (!d) return;
    if (d.dataset.gun) {
      gun = d.dataset.gun;
      ay = gun.slice(0, 7);
      if (kapaliSaatler(doktor, gun).includes(saat)) saat = '';
    } else if (d.dataset.saat) saat = d.dataset.saat;
    else if (d.dataset.ay) {
      const t = new Date(`${ay}-15T12:00:00Z`);
      t.setUTCMonth(t.getUTCMonth() + Number(d.dataset.ay));
      ay = t.toISOString().slice(0, 7);
    }
    ciz();
  });

  return { ayarla, varsayilan: () => ayarla(doktor, String(doktor.secili.sira), doktor.secili.saat) };
}
