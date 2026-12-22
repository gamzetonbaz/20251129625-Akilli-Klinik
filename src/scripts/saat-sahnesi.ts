/**
 * Ana sayfadaki 3D saat. Tek sahne bütün sayfa boyunca yaşar.
 *
 * Fikir: on iki ilaç kapsülü saatin rakamlarıdır, kalp akrep gibi çevrede dolaşır ve o anki saati gösterir.
 * HTML'deki her bölümde bir "durak" kutusu vardır. Saat, kaydırma sırasında bir durağın yerinden
 * ötekine uçar. Böylece yer ve boyut CSS'ten gelir, telefon ve masaüstü için ayrı ayar gerekmez.
 */
import { CanvasTexture, Group, MathUtils, SRGBColorSpace, Texture, type Object3D } from 'three';
import { bransModelleri, kadran, kalp, kapsul, takvimYapragi, telefon, tup } from './modeller';
import { sahneKur } from './sahne';
import { telefonEkrani, type EkranMetni } from './telefon-ekrani';

export interface Durak { kutu: HTMLElement; saat: number }
export interface Ayar { duraklar: Durak[]; ekran: EkranMetni; fotolar: { hero: string[]; yakin: string; doktor: string } }

/** Durak kutusunun bir kenarı sahnede kaç birimdir */
const KUTU = 5.35;
const YARICAP = 2.02;
const { clamp, lerp, smoothstep } = MathUtils;

const resimAl = (adres: string) => new Promise<HTMLImageElement>((tamam, hata) => {
  const r = new Image();
  r.onload = () => tamam(r);
  r.onerror = hata;
  r.src = adres;
});

/** Resmi kareye kırpar, kadranın yüzü yapar */
function yuzYap(r: HTMLImageElement, yatay = 0.5, dikey = 0.5) {
  const t = document.createElement('canvas');
  t.width = t.height = 768;
  const b = Math.min(r.width, r.height);
  t.getContext('2d')!.drawImage(r, (r.width - b) * yatay, (r.height - b) * dikey, b, b, 0, 0, 768, 768);
  return doku(t);
}
function duzYuz(renk: string) {
  const t = document.createElement('canvas');
  t.width = t.height = 4;
  const k = t.getContext('2d')!;
  k.fillStyle = renk;
  k.fillRect(0, 0, 4, 4);
  return doku(t);
}
function doku(t: HTMLCanvasElement) {
  const d = new CanvasTexture(t);
  d.colorSpace = SRGBColorSpace;
  d.anisotropy = 4;
  return d;
}

export async function saatSahnesi(tuval: HTMLCanvasElement, { duraklar, ekran, fotolar }: Ayar) {
  const [hero1, hero2, yakin, doktor] = await Promise.all([...fotolar.hero, fotolar.yakin, fotolar.doktor].map(resimAl));
  await document.fonts.ready;
  const { cizici, sahne, kamera } = sahneKur(tuval);
  kamera.position.z = 14;

  // Kadranın yüzleri: her durakta para bir tur daha döner, sıradaki yüz görünür.
  const heroYuzleri = [yuzYap(hero1, 0.42, 0.2), yuzYap(hero2, 0, 0.2)];
  const yuzler: Texture[] = [heroYuzleri[0], duzYuz('#ffb38a'), duzYuz('#ffffff'), duzYuz('#4a2c6d'), duzYuz('#ffe3d2'), yuzYap(yakin, 0.5, 0.2)];
  const para = kadran(yuzler[0], yuzler[1]);
  para.scale.setScalar(1.6);
  const yuzMalzemesi = [2, 3].map((i) => (para.children[i] as unknown as { material: { map: Texture; needsUpdate: boolean } }).material);

  const halka = new Group();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const ana = i % 3 === 0;
    const k = ana ? kapsul('erik', 'beyaz') : kapsul('acikMor', 'beyaz');
    k.position.set(Math.sin(a) * YARICAP, Math.cos(a) * YARICAP, 0);
    k.rotation.z = -a;
    k.scale.setScalar(ana ? 0.25 : 0.18);
    halka.add(k);
  }

  const kalpNesne = kalp();
  const akrep = new Group().add(kalpNesne);

  // Her durağın ortasındaki nesne. İlk ve son durakta fotoğraf kadranın kendisindedir.
  const telefonEkran = telefonEkrani(ekran, doktor);
  const brans = new Group().add(bransModelleri.dahiliye());
  const orta: ({ nesne: Object3D; olcek: number } | null)[] = [
    null, { nesne: takvimYapragi(), olcek: 1.25 }, { nesne: brans, olcek: 1.3 }, { nesne: telefon(telefonEkran.doku), olcek: 1.95 }, { nesne: tup(), olcek: 1.5 }, null,
  ];
  const saat = new Group().add(para, halka, akrep);
  orta.forEach((o) => { if (o) { o.nesne.position.z = 0.95; saat.add(o.nesne); } });
  sahne.add(saat);

  const imlec = { x: 0, y: 0 };
  let gen = 1, yuk = 1, slayt = 0, tur = 0, hedefTur = 0, bransTur = 0;

  /** Kutuların ekrandaki yerinden: hangi iki durak arasındayız ve saat nerede durmalı */
  const konum = () => {
    const r = duraklar.map((d) => d.kutu.getBoundingClientRect());
    const orta = r.map((k) => k.top + k.height / 2 - yuk / 2);
    let i = 0;
    while (i < r.length - 2 && orta[i + 1] < 0) i++;
    const t = smoothstep(clamp(-orta[i] / (orta[i + 1] - orta[i] || 1), 0, 1), 0.3, 0.7);
    const ara = (f: (k: DOMRect) => number) => lerp(f(r[i]), f(r[i + 1]), t);
    // Yoldayken küçülür. Dar ekranda sağa da çekilir ki soldan başlayan yazıların üstüne binmesin.
    const yolda = Math.sin(t * Math.PI), dar = gen < 768;
    return { s: i + t, x: ara((k) => k.left + k.width / 2) + (dar ? yolda * gen * 0.36 : 0), y: ara((k) => k.top + k.height / 2), boy: ara((k) => k.width) * (1 - yolda * (dar ? 0.6 : 0.3)) };
  };

  return {
    boyutla() {
      gen = document.documentElement.clientWidth;
      yuk = innerHeight;
      cizici.setPixelRatio(Math.min(devicePixelRatio, gen < 768 ? 1.75 : 2));
      cizici.setSize(gen, yuk, false);
      kamera.aspect = gen / yuk;
      kamera.updateProjectionMatrix();
    },
    imlec(x: number, y: number) { imlec.x = x; imlec.y = y; },
    /** Slayt değişince para bir tam tur atar, fotoğraf arkadayken değişir */
    slaytaGec(yeni: number) { slayt = yeni; hedefTur += Math.PI * 2; },
    bransGoster(ad: string) {
      brans.clear();
      brans.add(bransModelleri[ad]());
      bransTur = Math.PI * 2;
    },
    /** Kareyi çizer. Döndürdüğü değer günün saatidir. */
    ciz(sure: number, adim: number) {
      const { s, x, y, boy } = konum();
      const birim = (2 * Math.tan(MathUtils.degToRad(kamera.fov / 2)) * kamera.position.z) / yuk; // 1 piksel kaç birim
      saat.position.set((x - gen / 2) * birim, (yuk / 2 - y) * birim, 0);
      saat.scale.setScalar((boy * birim) / KUTU);

      const yumusak = 1 - Math.pow(0.002, adim);
      saat.rotation.y = lerp(saat.rotation.y, imlec.x * 0.22, yumusak);
      saat.rotation.x = lerp(saat.rotation.x, imlec.y * 0.16, yumusak);

      tur = lerp(tur, hedefTur, yumusak * 0.6);
      if (hedefTur - tur < Math.PI) yuzler[0] = heroYuzleri[slayt];
      para.rotation.y = s * Math.PI + tur;
      const on = Math.round(s / 2) * 2, arka = Math.floor(s / 2) * 2 + 1;
      [on, arka].forEach((n, i) => { const d = yuzler[Math.min(n, yuzler.length - 1)]; if (yuzMalzemesi[i].map !== d) yuzMalzemesi[i].map = d; });

      const i = Math.min(Math.floor(s), duraklar.length - 2);
      const zaman = lerp(duraklar[i].saat, duraklar[i + 1].saat, s - i);
      const a = (zaman / 12) * Math.PI * 2;
      akrep.position.set(Math.sin(a) * YARICAP, Math.cos(a) * YARICAP, 0.35);
      const v = (sure * 1.1) % 1; // iki vuruşlu nabız
      akrep.scale.setScalar(0.52 * (1 + 0.09 * (Math.exp(-(((v - 0.12) * 16) ** 2)) + 0.6 * Math.exp(-(((v - 0.32) * 16) ** 2)))));
      akrep.rotation.set(0.12, -0.35 + Math.sin(sure * 0.8) * 0.25, 0.08);
      halka.rotation.z = Math.sin((s - Math.floor(s)) * Math.PI) * 0.5;
      halka.children.forEach((k, n) => { k.rotation.y = s * Math.PI * 2 + n * 0.4 + Math.sin(sure * 0.9 + n) * 0.25; });

      bransTur = lerp(bransTur, 0, yumusak * 0.6);
      orta.forEach((o, n) => {
        if (!o) return;
        const yakinlik = smoothstep(1 - Math.abs(s - n), 0.35, 1);
        o.nesne.visible = yakinlik > 0.001;
        o.nesne.scale.setScalar(o.olcek * yakinlik);
        o.nesne.rotation.y = -0.32 + (s - n) * 2.6 + Math.sin(sure * 0.7) * 0.12 + (n === 2 ? bransTur : 0);
        o.nesne.rotation.x = 0.1;
        o.nesne.rotation.z = n === 3 ? -0.08 : 0;
      });
      const tk = duraklar[3].kutu.getBoundingClientRect();
      telefonEkran.kaydir(clamp(((yuk * 0.7 - (tk.top + tk.height / 2)) / (yuk * 0.4)) * 2, 0, 2));

      cizici.render(sahne, kamera);
      return zaman;
    },
  };
}
