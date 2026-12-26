/**
 * Branş çarkı: dokuz 3D nesne, yere yatırılmış kapsül saatin çevresinde durur. Çark dönünce öne gelen nesne büyür.
 * "konum" kaçıncı nesnenin önde olduğunu söyler; 1.5 ise birinci ile ikincinin ortasıdır.
 */
import { CanvasTexture, Group, MathUtils, Mesh, MeshBasicMaterial, PlaneGeometry } from 'three';
import { bransModelleri, kapsul } from './modeller';
import { sahneKur } from './sahne';

const DERINLIK = 2.7; // elipsin öne arkaya yarıçapı
const ZEMIN = -1.3;
const { clamp, lerp } = MathUtils;

/** Nesnelerin altındaki yumuşak gölge: ortası koyu, kenarı saydam bir daire */
function golgeResmi() {
  const t = document.createElement('canvas');
  t.width = t.height = 128;
  const k = t.getContext('2d')!;
  const g = k.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgb(74 44 109 / 0.42)');
  g.addColorStop(1, 'rgb(74 44 109 / 0)');
  k.fillStyle = g;
  k.fillRect(0, 0, 128, 128);
  return new CanvasTexture(t);
}

export function carkSahnesi(tuval: HTMLCanvasElement, sira: readonly string[]) {
  const { cizici, sahne, kamera } = sahneKur(tuval);
  cizici.setPixelRatio(Math.min(devicePixelRatio, 2));
  kamera.position.set(0, 2.7, 9.3);
  kamera.lookAt(0, 0.2, 0);
  const adet = sira.length;
  let genislik = 4; // elipsin sağa sola yarıçapı, ekranın enine göre değişir

  const golge = new MeshBasicMaterial({ map: golgeResmi(), transparent: true, depthWrite: false });
  const nesneler = sira.map((ad) => {
    const model = bransModelleri[ad]();
    const yer = new Mesh(new PlaneGeometry(2.3, 2.3), golge);
    yer.rotation.x = -Math.PI / 2;
    yer.position.y = ZEMIN;
    const grup = new Group().add(model, yer);
    sahne.add(grup);
    return { model, grup };
  });
  // Yatık saatin kapsülleri: her nesnenin arasında üç tane, ortadaki koyu
  const ornek = [kapsul('erik', 'beyaz'), kapsul('acikMor', 'beyaz')];
  const kapsuller = Array.from({ length: adet * 3 }, (_, i) => {
    const k = ornek[i % 3 === 1 ? 0 : 1].clone();
    k.scale.setScalar(i % 3 === 1 ? 0.15 : 0.11);
    sahne.add(k);
    return k;
  });

  const yerlestir = (g: Group, aci: number, y: number) => g.position.set(Math.sin(aci) * genislik, y, (Math.cos(aci) - 1) * DERINLIK);

  return {
    boyutla() {
      const { clientWidth: w, clientHeight: h } = tuval;
      cizici.setSize(w, h, false);
      kamera.aspect = w / h;
      kamera.updateProjectionMatrix();
      genislik = clamp(kamera.aspect * 1.9, 2.5, 5.9);
    },
    ciz(konum: number, an: number, imlec: { x: number; y: number }) {
      nesneler.forEach(({ model, grup }, i) => {
        const aci = ((i - konum) / adet) * Math.PI * 2;
        const on = clamp((Math.cos(aci) - 0.7) / 0.3, 0, 1); // öndeki 1, yanındakiler 0'a yakın
        yerlestir(grup, aci, 0);
        grup.scale.setScalar(lerp(0.68, genislik < 3 ? 1.02 : 1.2, on));
        model.position.y = Math.sin(an / 900 + i * 2) * 0.05;
        model.rotation.set(0.14 + imlec.y * 0.3 * on, lerp(-Math.sin(aci) * 0.5, -0.25 + imlec.x * 0.5, on), 0);
      });
      kapsuller.forEach((k, i) => {
        const aci = ((i + 0.5) / 3 - 0.5 - konum + 1 / 3) * ((Math.PI * 2) / adet);
        yerlestir(k, aci, ZEMIN);
        k.position.z += 0.35;
        k.rotation.set(Math.PI / 2, 0, -aci);
      });
      cizici.render(sahne, kamera);
    },
    /** Ekranda x noktasına (-1 ile 1 arası) en yakın öndeki nesnenin sırası */
    bul(x: number) {
      const uzaklik = nesneler.map(({ grup }) => (grup.position.z < -DERINLIK * 1.1 ? 9 : Math.abs(grup.position.clone().project(kamera).x - x)));
      return uzaklik.indexOf(Math.min(...uzaklik));
    },
  };
}
