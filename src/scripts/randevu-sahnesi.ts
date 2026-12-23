/**
 * Randevu onayındaki kısa 3D sahne (3 saniye, bir kez oynar).
 * On iki kapsül dağınık yerlerinden gelip saati kurar, doktorun fotoğrafı bir para gibi dönerek yerleşir,
 * kalp de çevreyi dolaşıp seçilen saatte durur. Son kare, alttaki hazır görselle aynı duruştur.
 */
import { Group, MathUtils } from 'three';
import { duzYuz, resimAl, yuzYap } from './doku';
import { kadran, kalp, kapsulHalka } from './modeller';
import { sahneKur } from './sahne';

const KUTU = 5.35; // saat görselinin kenarı kaç birimdir (saat-sahnesi.ts ile aynı)
const YARICAP = 2.02;
const TASMA = 1.5; // tuval, saatten bu kadar geniştir; kapsüller dışarıdan gelebilsin
const SURE = 3;
const { clamp, lerp } = MathUtils;
const yumusa = (t: number) => 1 - (1 - clamp(t, 0, 1)) ** 4;

/** aci: seçilen saatin derecesi. Saat 12 tepede, 0 derecedir. */
export async function randevuSahnesi(tuval: HTMLCanvasElement, { foto, harf, aci }: { foto: string | null; harf: string; aci: number }) {
  const yuz = foto ? yuzYap(await resimAl(foto)) : duzYuz('#ffe3d2', harf);
  const { cizici, sahne, kamera } = sahneKur(tuval);
  const boy = tuval.clientWidth;
  cizici.setPixelRatio(Math.min(devicePixelRatio, 2));
  cizici.setSize(boy, boy, false);
  kamera.position.z = 14;

  const para = kadran(yuz, duzYuz('#ffb38a'));
  const halka = kapsulHalka(YARICAP);
  const kalpNesne = kalp();
  const saat = new Group().add(para, halka, kalpNesne);
  saat.scale.setScalar((2 * Math.tan(MathUtils.degToRad(kamera.fov / 2)) * kamera.position.z) / (KUTU * TASMA));
  sahne.add(saat);

  const yerler = halka.children.map((k) => k.position.clone());
  const kalpAci = MathUtils.degToRad(aci);

  const ciz = (s: number) => {
    // Kapsüller sırayla gelir: her biri bir öncekinden 60 ms sonra yola çıkar
    halka.children.forEach((k, i) => {
      const t = yumusa((s - i * 0.06) / 1.3);
      k.position.copy(yerler[i]).multiplyScalar(lerp(2.1, 1, t));
      k.position.z = lerp(i % 2 ? 3 : -3, 0, t);
      k.rotation.y = (1 - t) * Math.PI * 3;
    });
    const p = yumusa((s - 0.3) / 1.6);
    para.scale.setScalar(1.6 * p + 0.001);
    para.rotation.y = (1 - p) * Math.PI * 3;
    // Kalp saat 12'den çıkar, bir tam turdan sonra seçilen saate varır ve iki kez atar
    const a = kalpAci + (1 - yumusa((s - 0.7) / 1.7)) * -Math.PI * 2;
    kalpNesne.position.set(Math.sin(a) * YARICAP, Math.cos(a) * YARICAP, 0.35);
    const atis = Math.exp(-(((s - 2.45) * 9) ** 2)) + 0.6 * Math.exp(-(((s - 2.72) * 9) ** 2));
    kalpNesne.scale.setScalar(0.52 * (yumusa((s - 0.7) / 0.5) + 0.28 * atis) + 0.001);
    kalpNesne.rotation.set(0.12, -0.35, 0.08);
    cizici.render(sahne, kamera);
  };

  return {
    oynat: () => new Promise<void>((bitti) => {
      const ilk = performance.now();
      const kare = (an: number) => {
        const s = clamp((an - ilk) / 1000, 0, SURE);
        ciz(s);
        if (s < SURE) requestAnimationFrame(kare); else bitti();
      };
      requestAnimationFrame(kare);
    }),
    kapat() { cizici.dispose(); cizici.forceContextLoss(); },
  };
}
