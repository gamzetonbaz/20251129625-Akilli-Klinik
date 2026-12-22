/** Branş nesneleri tek bir WebGL sahnesini paylaşır; kare, üzerine gelinen kartın tuvaline kopyalanır. */
import { MathUtils, type Group } from 'three';
import { bransModelleri } from './modeller';
import { sahneKur } from './sahne';

let ortak: ReturnType<typeof sahneKur> | undefined;
const hazir = new Map<string, Group>();
const DURUS = { x: 0.16, y: -0.42 }; // hazır görseldeki açı

export function nesneCanlandir(kutu: HTMLElement, imlec: { x: number; y: number }) {
  const tuval = kutu.querySelector('canvas')!;
  const kalem = tuval.getContext('2d')!;
  try { ortak ??= sahneKur(); } catch { return () => {}; }
  const { cizici, sahne, kamera } = ortak;
  const ad = kutu.dataset.nesne!;
  if (!hazir.has(ad)) hazir.set(ad, bransModelleri[ad]());
  const model = hazir.get(ad)!;
  let birakildi = false;
  let bitti = false;
  model.rotation.x = DURUS.x;
  model.rotation.y = DURUS.y;

  const kare = () => {
    if (bitti) return;
    const hx = birakildi ? DURUS.x : imlec.y * 0.45;
    const hy = birakildi ? DURUS.y : imlec.x * 1.1;
    model.rotation.x = MathUtils.lerp(model.rotation.x, hx, 0.12);
    model.rotation.y = MathUtils.lerp(model.rotation.y, hy, 0.12);
    cizici.setSize(tuval.width, tuval.height, false);
    sahne.add(model);
    cizici.render(sahne, kamera);
    sahne.remove(model);
    kalem.clearRect(0, 0, tuval.width, tuval.height);
    kalem.drawImage(cizici.domElement, 0, 0);
    kutu.dataset.canli = '';
    if (birakildi && Math.abs(model.rotation.y - DURUS.y) + Math.abs(model.rotation.x - DURUS.x) < 0.01) {
      delete kutu.dataset.canli;
      bitti = true;
    } else requestAnimationFrame(kare);
  };
  requestAnimationFrame(kare);
  return () => { birakildi = true; };
}
