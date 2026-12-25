/**
 * Görüşme provasındaki 3D saat. On iki kapsül, sesin on iki parçasını gösterir: kalından tize doğru saat yönünde dizilir,
 * o parça ne kadar güçlüyse kapsül dışarı o kadar çok uzar. Ortadaki kalp sesin gücüyle büyür.
 */
import { Group, MathUtils } from 'three';
import { kalp, kapsulHalka } from './modeller';
import { sahneKur } from './sahne';

const YARICAP = 1.55;
const { lerp, degToRad } = MathUtils;

export function provaSahnesi(tuval: HTMLCanvasElement) {
  const { cizici, sahne, kamera } = sahneKur(tuval);
  cizici.setPixelRatio(Math.min(devicePixelRatio, 2));
  cizici.setSize(tuval.clientWidth, tuval.clientHeight, false);
  kamera.position.z = 11.8;
  const halka = kapsulHalka(YARICAP);
  const yurek = kalp();
  halka.children.forEach((k) => k.scale.multiplyScalar(1.9));
  const saat = new Group().add(halka, yurek);
  sahne.add(saat);
  const uzama = new Array(12).fill(0);
  let guc = 0;

  return {
    /** bantlar: 0 ile 1 arasında on iki değer */
    ciz(bantlar: number[], an: number) {
      halka.children.forEach((k, i) => {
        // Hızlı yükselir, yavaş iner; göz sesi böyle rahat izler
        uzama[i] = lerp(uzama[i], bantlar[i], bantlar[i] > uzama[i] ? 0.5 : 0.12);
        const a = degToRad(i * 30);
        const r = YARICAP + uzama[i] * 0.85;
        k.position.set(Math.sin(a) * r, Math.cos(a) * r, 0);
        k.rotation.y = uzama[i] * Math.PI;
      });
      guc = lerp(guc, Math.max(...bantlar), 0.2);
      yurek.scale.setScalar(0.66 + guc * 0.4);
      saat.rotation.set(Math.sin(an / 1700) * 0.12, Math.sin(an / 1300) * 0.28, 0);
      cizici.render(sahne, kamera);
    },
    kapat() { cizici.dispose(); cizici.forceContextLoss(); },
  };
}
