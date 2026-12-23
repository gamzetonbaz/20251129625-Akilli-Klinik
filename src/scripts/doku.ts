/** Sahnelerdeki resimler: fotoğrafı ya da düz rengi kadranın yüzüne giydirir. */
import { CanvasTexture, SRGBColorSpace } from 'three';

export const resimAl = (adres: string) => new Promise<HTMLImageElement>((tamam, hata) => {
  const r = new Image();
  r.onload = () => tamam(r);
  r.onerror = hata;
  r.src = adres;
});

function doku(t: HTMLCanvasElement) {
  const d = new CanvasTexture(t);
  d.colorSpace = SRGBColorSpace;
  d.anisotropy = 4;
  return d;
}

/** Resmi kareye kırpar, kadranın yüzü yapar */
export function yuzYap(r: HTMLImageElement, yatay = 0.5, dikey = 0.5) {
  const t = document.createElement('canvas');
  t.width = t.height = 768;
  const b = Math.min(r.width, r.height);
  t.getContext('2d')!.drawImage(r, (r.width - b) * yatay, (r.height - b) * dikey, b, b, 0, 0, 768, 768);
  return doku(t);
}

/** Düz renk yüz. Harf verilirse ortasına yazar (fotoğrafı olmayan doktorlar). */
export function duzYuz(renk: string, harf = '') {
  const t = document.createElement('canvas');
  t.width = t.height = harf ? 512 : 4;
  const k = t.getContext('2d')!;
  k.fillStyle = renk;
  k.fillRect(0, 0, t.width, t.height);
  if (harf) {
    k.fillStyle = '#4a2c6d';
    k.font = `700 170px ${getComputedStyle(document.querySelector('h1')!).fontFamily}`;
    k.textAlign = 'center';
    k.textBaseline = 'middle';
    k.fillText(harf, 256, 268);
  }
  return doku(t);
}
