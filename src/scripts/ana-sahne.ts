/**
 * Ana sayfadaki 3D sahne: kalp, artı ve kapsüller.
 * "genis" masaüstünde fotoğrafın sağındaki boş duvarda, "dar" mobilde yaklaşan randevu kartının köşesinde durur.
 */
import { Group, MathUtils, type Object3D } from 'three';
import { arti, kalp, kapsul } from './modeller';
import { sahneKur } from './sahne';

export type Boy = 'genis' | 'dar';
interface Yer { yap: () => Object3D; x: number; y: number; z: number; olcek: number; don: [number, number, number]; hiz: number }

const yerler: Record<Boy, Yer[]> = {
  genis: [
    { yap: () => kalp(), x: 0.5, y: 1.5, z: 0, olcek: 0.62, don: [0.14, -0.45, 0.1], hiz: 0.9 },
    { yap: () => arti(), x: -0.42, y: 0.02, z: -0.3, olcek: 0.5, don: [0.2, 0.5, 0.18], hiz: 0.7 },
    { yap: () => kapsul('seftali', 'beyaz'), x: 0.56, y: -0.98, z: 0.2, olcek: 0.44, don: [0.3, 0.3, -0.75], hiz: 1.1 },
    { yap: () => kapsul('erik', 'acikMor'), x: 0.86, y: 0.42, z: -0.6, olcek: 0.24, don: [0.5, 0, 0.9], hiz: 1.4 },
  ],
  dar: [
    { yap: () => kalp(), x: 0.14, y: 0.12, z: 0, olcek: 0.8, don: [0.14, -0.42, 0.12], hiz: 0.9 },
    { yap: () => kapsul('seftali', 'beyaz'), x: -0.86, y: 0.42, z: 0.2, olcek: 0.34, don: [0.3, 0.3, -0.8], hiz: 1.2 },
  ],
};

export function anaSahne(tuval: HTMLCanvasElement, boy: Boy) {
  const { cizici, sahne, kamera } = sahneKur(tuval);
  kamera.position.z = boy === 'genis' ? 10.4 : 5.4;
  const grup = new Group();
  const nesneler = yerler[boy].map((y) => {
    const dis = new Group();
    dis.add(y.yap());
    dis.position.set(y.x, y.y, y.z);
    dis.scale.setScalar(y.olcek);
    grup.add(dis);
    return { dis, y };
  });
  sahne.add(grup);

  const bak = { x: 0, y: 0 };
  let tur = 0;
  let hedefTur = 0;
  return {
    boyutla(g: number, h: number) {
      cizici.setPixelRatio(Math.min(devicePixelRatio, 2));
      cizici.setSize(g, h, false);
      kamera.aspect = g / h;
      kamera.updateProjectionMatrix();
    },
    /** İmleç konumu, -1 ile 1 arası */
    imlec(x: number, y: number) { bak.x = x; bak.y = y; },
    /** Slayt değişince nesneler bir tam tur atar */
    cevir(yon: number) { hedefTur += yon * Math.PI * 2; },
    ciz(t: number) {
      tur = MathUtils.lerp(tur, hedefTur, 0.07);
      grup.rotation.y = MathUtils.lerp(grup.rotation.y, bak.x * 0.28, 0.08);
      grup.rotation.x = MathUtils.lerp(grup.rotation.x, bak.y * 0.18, 0.08);
      nesneler.forEach(({ dis, y }, i) => {
        dis.position.y = y.y + Math.sin(t * y.hiz + i) * 0.07 - Math.sin(i) * 0.07;
        dis.rotation.set(y.don[0], y.don[1] + Math.sin(t * y.hiz * 0.6) * 0.32 + tur, y.don[2] + Math.sin(t * y.hiz * 0.8) * 0.06);
        // Kalp iki vuruşlu atar
        if (i === 0) { const v = (t * 1.1) % 1; dis.scale.setScalar(y.olcek * (1 + 0.07 * (Math.exp(-(((v - 0.12) * 16) ** 2)) + 0.6 * Math.exp(-(((v - 0.32) * 16) ** 2))))); }
      });
      cizici.render(sahne, kamera);
    },
  };
}
