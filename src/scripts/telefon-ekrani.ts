/**
 * 3D telefonun ekranı. Üç ekran yan yana bir şerit gibi çizilir: saat seçimi, görüntülü görüşme, reçete.
 * Şerit, kaydırma ilerledikçe sola kayar. Metinler sayfanın dilinden gelir.
 */
import { CanvasTexture, SRGBColorSpace } from 'three';

export interface EkranMetni {
  saatSec: string; gun: string; saatler: string[]; onayla: string;
  doktor: string; brans: string; sure: string;
  hazir: string; satirlar: [string, string][]; ac: string;
}
const EN = 564, BOY = 1188;
const baslik = (p: number) => `700 ${p}px "Bricolage Grotesque"`;
const metin = (p: number, kalin = false) => `${kalin ? 600 : 400} ${p}px Figtree`;

export function telefonEkrani(m: EkranMetni, doktorFoto: CanvasImageSource & { width: number; height: number }) {
  const tuval = document.createElement('canvas');
  tuval.width = EN;
  tuval.height = BOY;
  const k = tuval.getContext('2d')!;
  const doku = new CanvasTexture(tuval);
  doku.colorSpace = SRGBColorSpace;
  doku.anisotropy = 4;

  const kutu = (x: number, y: number, w: number, h: number, r: number, renk: string) => { k.fillStyle = renk; k.beginPath(); k.roundRect(x, y, w, h, r); k.fill(); };
  const yaz = (s: string, x: number, y: number, font: string, renk: string, hiza: CanvasTextAlign = 'left') => { k.font = font; k.fillStyle = renk; k.textAlign = hiza; k.fillText(s, x, y); };
  const foto = (x: number, y: number, w: number, h: number, r: number, yatay = 0.5) => {
    const o = Math.max(w / doktorFoto.width, h / doktorFoto.height);
    k.save(); k.beginPath(); k.roundRect(x, y, w, h, r); k.clip();
    k.fillStyle = '#ffb38a'; k.fillRect(x, y, w, h); // portrenin arka planı saydam
    k.drawImage(doktorFoto, x + (w - doktorFoto.width * o) * yatay, y + (h - doktorFoto.height * o) / 2, doktorFoto.width * o, doktorFoto.height * o);
    k.restore();
  };

  const saatSec = () => {
    kutu(0, 0, EN, BOY, 0, '#fbf8f4');
    yaz(m.saatSec, 44, 164, baslik(58), '#4a2c6d');
    kutu(36, 212, 492, 172, 34, '#ffffff');
    foto(60, 236, 124, 124, 28);
    yaz(m.doktor, 208, 290, baslik(33), '#2a1b3d');
    yaz(m.brans, 208, 334, metin(28), '#6b6078');
    yaz(m.gun, 44, 462, metin(31, true), '#2a1b3d');
    m.saatler.forEach((s, i) => {
      const y = 500 + i * 126, secili = i === 1;
      kutu(36, y, 492, 106, 28, secili ? '#ffb38a' : '#ffffff');
      yaz(s, EN / 2, y + 68, baslik(42), '#2a1b3d', 'center');
    });
    kutu(36, 1000, 492, 122, 32, '#4a2c6d');
    yaz(m.onayla, EN / 2, 1073, metin(33, true), '#ffffff', 'center');
  };
  const gorusme = () => {
    foto(0, 0, EN, BOY, 0, 0.42);
    const g = k.createLinearGradient(0, 640, 0, BOY);
    g.addColorStop(0, 'rgb(42 27 61 / 0)'); g.addColorStop(0.7, 'rgb(42 27 61 / 0.92)');
    k.fillStyle = g; k.fillRect(0, 640, EN, BOY - 640);
    kutu(36, 96, 158, 62, 31, '#2a1b3d');
    kutu(58, 119, 16, 16, 8, '#ffb38a');
    yaz(m.sure, 90, 138, metin(29, true), '#ffffff');
    yaz(m.doktor, 40, 936, baslik(46), '#ffffff');
    yaz(m.brans, 40, 982, metin(31), '#ffffff');
    [['#5f4084', 0], ['#5f4084', 1], ['#e8735a', 2]].forEach(([renk, i]) => kutu(40 + Number(i) * 170, 1024, 144, 108, 54, renk as string));
    k.strokeStyle = '#ffffff'; k.lineWidth = 7; k.lineCap = 'round'; k.lineJoin = 'round';
    // Kamera, mikrofon ve kapat simgeleri
    k.beginPath(); k.roundRect(82, 1060, 40, 36, 8); k.moveTo(122, 1074); k.lineTo(142, 1062); k.lineTo(142, 1094); k.lineTo(122, 1082); k.stroke();
    k.beginPath(); k.roundRect(271, 1050, 22, 36, 11); k.moveTo(260, 1076); k.arc(282, 1076, 22, Math.PI, 0, true); k.moveTo(282, 1098); k.lineTo(282, 1108); k.stroke();
    k.beginPath(); k.moveTo(436, 1062); k.lineTo(468, 1094); k.moveTo(468, 1062); k.lineTo(436, 1094); k.stroke();
  };
  const recete = () => {
    kutu(0, 0, EN, BOY, 0, '#dcf0e7');
    kutu(202, 170, 160, 160, 80, '#1f7a5c');
    k.strokeStyle = '#ffffff'; k.lineWidth = 15; k.lineCap = 'round'; k.lineJoin = 'round';
    k.beginPath(); k.moveTo(246, 252); k.lineTo(272, 278); k.lineTo(320, 222); k.stroke();
    yaz(m.hazir, EN / 2, 418, baslik(54), '#2a1b3d', 'center');
    kutu(36, 476, 492, 420, 36, '#ffffff');
    m.satirlar.forEach(([ad, deger], i) => {
      yaz(ad, 68, 544 + i * 134, metin(27), '#6b6078');
      yaz(deger, 68, 586 + i * 134, metin(31, true), '#2a1b3d');
      if (i) { k.fillStyle = '#ddd2e2'; k.fillRect(68, 496 + i * 134, 428, 2); }
    });
    kutu(36, 1000, 492, 122, 32, '#4a2c6d');
    yaz(m.ac, EN / 2, 1073, metin(33, true), '#ffffff', 'center');
  };
  const ekranlar = [saatSec, gorusme, recete];

  let son = -1;
  /** p: 0 ilk ekran, 1 ikinci, 2 üçüncü. Ara değerlerde iki ekran birlikte görünür. */
  const kaydir = (p: number) => {
    if (Math.abs(p - son) < 0.002) return;
    son = p;
    ekranlar.forEach((ciz, i) => {
      const x = (i - p) * EN;
      if (Math.abs(x) >= EN) return;
      k.save(); k.translate(x, 0); k.beginPath(); k.rect(0, 0, EN, BOY); k.clip(); ciz(); k.restore();
    });
    kutu(216, 28, 132, 34, 17, '#160d22');
    doku.needsUpdate = true;
  };
  kaydir(0);
  return { doku, kaydir };
}
