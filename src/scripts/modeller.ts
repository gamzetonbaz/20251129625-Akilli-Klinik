/**
 * Sitedeki 3D nesneler. Hazır model dosyası yok, hepsi stil rehberindeki renklerle burada kurulur.
 * Her nesne yaklaşık 2 birim boyundadır ve merkezi (0, 0, 0) noktasındadır.
 */
import {
  BufferGeometry, CapsuleGeometry, CatmullRomCurve3, CircleGeometry, Color, CylinderGeometry, ExtrudeGeometry, Group, LatheGeometry, Mesh, MeshBasicMaterial,
  MeshPhysicalMaterial, Shape, ShapeGeometry, SphereGeometry, SplineCurve, TorusGeometry, TubeGeometry, Vector2, Vector3, type Texture,
} from 'three';

const RENK = { erik: '#4a2c6d', koyu: '#371f54', seftali: '#ffb38a', acikSeftali: '#ffd9c2', acikMor: '#d9c8e6', beyaz: '#ffffff', yesil: '#2f9a76', kirmizi: '#e8735a' };
type Renk = keyof typeof RENK;

const malzemeler = new Map<string, MeshPhysicalMaterial>();
const boya = (renk: Renk, puruz = 0.32) => {
  const anahtar = `${renk}-${puruz}`;
  if (!malzemeler.has(anahtar)) malzemeler.set(anahtar, new MeshPhysicalMaterial({ color: new Color(RENK[renk]), roughness: puruz, clearcoat: 0.7, clearcoatRoughness: 0.28 }));
  return malzemeler.get(anahtar)!;
};
const parca = (g: BufferGeometry, renk: Renk, [x, y, z] = [0, 0, 0], puruz?: number) => {
  const m = new Mesh(g, boya(renk, puruz));
  m.position.set(x, y, z);
  return m;
};
const grup = (...p: (Mesh | Group)[]) => new Group().add(...p);
const top = (r: number) => new SphereGeometry(r, 40, 28);
const boru = (n: number[][], r: number, kapali = false) => new TubeGeometry(new CatmullRomCurve3(n.map((v) => new Vector3(...(v as [number, number, number]))), kapali), 90, r, 18, kapali);
const kabart = (s: Shape, derinlik: number, pah: number) => {
  const g = new ExtrudeGeometry(s, { depth: derinlik, bevelEnabled: true, bevelThickness: pah, bevelSize: pah, bevelSegments: 10, curveSegments: 28 });
  g.center();
  return g;
};
const yuvarlakKare = (w: number, h: number, r: number) => {
  const s = new Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
};

export function kalp(ritim = true) {
  const s = new Shape();
  s.moveTo(0, -0.95);
  s.bezierCurveTo(-0.35, -0.62, -1, -0.2, -1, 0.32);
  s.bezierCurveTo(-1, 0.72, -0.72, 0.9, -0.48, 0.9);
  s.bezierCurveTo(-0.24, 0.9, -0.08, 0.78, 0, 0.58);
  s.bezierCurveTo(0.08, 0.78, 0.24, 0.9, 0.48, 0.9);
  s.bezierCurveTo(0.72, 0.9, 1, 0.72, 1, 0.32);
  s.bezierCurveTo(1, -0.2, 0.35, -0.62, 0, -0.95);
  const g = grup(parca(kabart(s, 0.18, 0.24), 'kirmizi', [0, 0, 0], 0.24));
  // Kalbin üzerinden geçen ritim çizgisi
  if (ritim) g.add(parca(boru([[-0.82, 0.12, 0.36], [-0.42, 0.12, 0.38], [-0.27, 0.36, 0.38], [-0.08, -0.32, 0.38], [0.12, 0.42, 0.38], [0.26, 0.12, 0.38], [0.82, 0.12, 0.36]], 0.045), 'beyaz'));
  g.scale.setScalar(0.88);
  return g;
}

export function kapsul(a: Renk = 'seftali', b: Renk = 'beyaz') {
  const yarim = (renk: Renk, yon: number) => {
    const n: Vector2[] = [new Vector2(0.42, 0)];
    for (let i = 0; i <= 14; i++) n.push(new Vector2(Math.cos((i / 14) * Math.PI / 2) * 0.42, 0.52 + Math.sin((i / 14) * Math.PI / 2) * 0.42));
    const m = parca(new LatheGeometry(n, 44), renk, [0, 0, 0], 0.2);
    m.rotation.z = yon > 0 ? 0 : Math.PI;
    return m;
  };
  return grup(yarim(a, 1), yarim(b, -1));
}

function ayicik() {
  const g = grup(parca(top(0.72), 'seftali'));
  for (const x of [-0.55, 0.55]) g.add(parca(top(0.28), 'seftali', [x, 0.6, 0]), parca(top(0.16), 'acikSeftali', [x, 0.61, 0.2]));
  const burun = parca(top(0.3), 'acikSeftali', [0, -0.2, 0.55]);
  burun.scale.set(1.1, 0.8, 0.8);
  g.add(burun, parca(top(0.085), 'koyu', [0, -0.09, 0.8]));
  for (const x of [-0.27, 0.27]) g.add(parca(top(0.075), 'koyu', [x, 0.16, 0.655]));
  // Papyon
  for (const y of [-1, 1]) { const p = parca(new SphereGeometry(0.2, 24, 18), 'erik', [y * 0.2, -0.78, 0.35]); p.scale.set(1.15, 0.8, 0.5); g.add(p); }
  g.add(parca(top(0.1), 'koyu', [0, -0.78, 0.42]));
  return g;
}

function damla() {
  const n: Vector2[] = [];
  for (let i = 0; i <= 40; i++) { const t = (i / 40) * Math.PI; n.push(new Vector2(Math.sin(t) * Math.pow(Math.sin(t / 2), 1.6) * 0.86, Math.cos(t) * 0.98)); }
  const g = grup(parca(new LatheGeometry(n, 56), 'acikMor', [0, 0, 0], 0.12));
  const p = parca(top(0.24), 'seftali', [0.72, 0.62, 0.1], 0.15);
  g.add(p, parca(top(0.13), 'erik', [-0.68, 0.5, 0.2], 0.15));
  return g;
}

function stetoskop() {
  return grup(
    parca(boru([[-0.62, 0.92, 0], [-0.66, 0.5, 0.06], [-0.5, 0.1, 0.1], [-0.18, -0.06, 0.1], [0.14, 0.1, 0.1], [0.3, 0.5, 0.06], [0.26, 0.92, 0]], 0.085), 'erik'),
    parca(boru([[-0.18, -0.06, 0.1], [-0.2, -0.5, 0.08], [0.06, -0.86, 0.04], [0.46, -0.78, 0], [0.62, -0.4, 0], [0.66, -0.02, 0.02]], 0.085), 'erik'),
    parca(top(0.13), 'koyu', [-0.62, 0.94, 0]), parca(top(0.13), 'koyu', [0.26, 0.94, 0]),
    (() => { const d = parca(new CylinderGeometry(0.32, 0.32, 0.16, 44), 'seftali', [0.68, 0.24, 0.04]); d.rotation.x = Math.PI / 2; return d; })(),
    (() => { const d = parca(new CylinderGeometry(0.2, 0.2, 0.2, 44), 'beyaz', [0.68, 0.24, 0.06]); d.rotation.x = Math.PI / 2; return d; })(),
  );
}

function goz() {
  const g = grup(parca(top(0.9), 'beyaz', [0, 0, 0], 0.12));
  const halka = (r: number, z: number, renk: Renk) => { const m = parca(new SphereGeometry(r, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), renk, [0, 0, z], 0.1); m.rotation.x = Math.PI / 2; m.scale.y = 0.32; return m; };
  g.add(halka(0.5, 0.74, 'erik'), halka(0.27, 0.85, 'koyu'), parca(top(0.085), 'beyaz', [0.17, 0.2, 0.93], 0.1));
  const kapak = parca(new SphereGeometry(0.97, 44, 24, 0, Math.PI * 2, 0, Math.PI * 0.36), 'seftali');
  kapak.rotation.x = -0.12;
  g.add(kapak);
  return g;
}

function anneAdayi() {
  const n = [[0, -0.95], [0.5, -0.94], [0.6, -0.8], [0.52, -0.4], [0.36, 0.05], [0.24, 0.3], [0.14, 0.42], [0, 0.45]].map(([x, y]) => new Vector2(x, y));
  const g = grup(parca(new LatheGeometry(new SplineCurve(n).getPoints(50).map((v) => new Vector2(Math.max(0, v.x), v.y)), 52), 'erik'));
  const karin = parca(top(0.42), 'erik', [0.24, -0.26, 0.22]);
  const kucukKalp = kalp(false);
  kucukKalp.scale.setScalar(0.17);
  kucukKalp.position.set(0.36, -0.2, 0.62);
  kucukKalp.rotation.y = 0.35;
  const sac = parca(new SphereGeometry(0.315, 36, 24, 0, Math.PI * 2, 0, Math.PI * 0.56), 'koyu', [0, 0.7, -0.03]);
  sac.rotation.x = -0.5;
  g.add(karin, kucukKalp, parca(top(0.29), 'acikSeftali', [0, 0.68, 0]), sac, parca(top(0.14), 'koyu', [-0.1, 0.98, -0.16]));
  g.add(parca(boru([[-0.3, 0.14, 0.1], [-0.42, -0.2, 0.34], [-0.14, -0.42, 0.56], [0.2, -0.5, 0.62]], 0.09), 'acikSeftali'), parca(top(0.1), 'acikSeftali', [0.2, -0.5, 0.62]));
  return g;
}

function kemik() {
  const g = grup(parca(new CapsuleGeometry(0.2, 1.05, 12, 32), 'beyaz', [0, 0, 0], 0.4));
  for (const y of [-0.68, 0.68]) for (const x of [-0.2, 0.2]) g.add(parca(top(0.27), 'beyaz', [x, y, 0], 0.4));
  const bant = parca(new TorusGeometry(0.21, 0.07, 18, 44), 'seftali');
  bant.rotation.x = Math.PI / 2;
  g.add(bant);
  g.rotation.z = -0.6;
  return grup(g);
}

function konusma() {
  const balon = (renk: Renk, w: number, h: number, yon: number) => {
    const g = grup(parca(kabart(yuvarlakKare(w, h, 0.26), 0.16, 0.1), renk));
    const u = new Shape(); u.moveTo(-0.16, 0.12); u.lineTo(0.16, 0.12); u.lineTo(yon * 0.2, -0.22); u.closePath();
    g.add(parca(kabart(u, 0.14, 0.05), renk, [yon * w * 0.26, -h / 2 - 0.12, 0]));
    return g;
  };
  const arka = balon('seftali', 1.05, 0.72, 1);
  arka.position.set(0.36, 0.46, -0.32);
  const on = balon('erik', 1.25, 0.84, -1);
  on.position.set(-0.2, -0.16, 0.12);
  for (const x of [-0.32, 0, 0.32]) on.add(parca(top(0.1), 'beyaz', [x, 0, 0.2]));
  return grup(arka, on);
}

function elma() {
  const n: Vector2[] = [];
  for (let i = 0; i <= 48; i++) { const t = (i / 48) * Math.PI, r = 0.86 * (1 - 0.28 * Math.pow(Math.abs(Math.cos(t)), 6)); n.push(new Vector2(Math.sin(t) * r * (1 + 0.08 * Math.cos(t)), Math.cos(t) * r * 1.08 - 0.12)); }
  const g = grup(parca(new LatheGeometry(n, 56), 'kirmizi', [0, 0, 0], 0.18), parca(boru([[0, 0.45, 0], [0.02, 0.74, 0], [0.12, 0.95, 0]], 0.05), 'koyu'));
  const s = new Shape(); s.moveTo(0, 0); s.quadraticCurveTo(0.12, 0.36, 0.56, 0.3); s.quadraticCurveTo(0.44, -0.06, 0, 0);
  const yaprak = parca(kabart(s, 0.02, 0.035), 'yesil', [0.38, 0.86, 0]);
  yaprak.rotation.y = -0.35;
  g.add(yaprak);
  return g;
}

/** Saatin rakamları: 12, 3, 6 ve 9 büyük, ötekiler küçük kapsül */
export function kapsulHalka(yaricap: number) {
  const halka = new Group();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const ana = i % 3 === 0;
    const k = ana ? kapsul('erik', 'beyaz') : kapsul('acikMor', 'beyaz');
    k.position.set(Math.sin(a) * yaricap, Math.cos(a) * yaricap, 0);
    k.rotation.z = -a;
    k.scale.setScalar(ana ? 0.25 : 0.18);
    halka.add(k);
  }
  return halka;
}

/** Saatin kadranı: iki yüzü ayrı resim taşıyan kalın bir para. Dönünce arkadaki resim görünür. */
export function kadran(on: Texture, arka: Texture) {
  const govde = parca(new CylinderGeometry(1, 1, 0.12, 96), 'beyaz');
  govde.rotation.x = Math.PI / 2;
  const kenar = parca(new TorusGeometry(1, 0.07, 20, 120), 'beyaz');
  const yuz = (resim: Texture, yon: number) => {
    const m = new Mesh(new CircleGeometry(0.97, 96), new MeshBasicMaterial({ map: resim }));
    m.position.z = 0.065 * yon;
    if (yon < 0) m.rotation.y = Math.PI;
    return m;
  };
  return grup(govde, kenar, yuz(on, 1), yuz(arka, -1));
}

/** Görüntülü görüşme telefonu. Ekranı telefon-ekrani.ts çizer. */
export function telefon(ekran: Texture) {
  const w = 0.94, h = 1.98;
  const cam = new ShapeGeometry(yuvarlakKare(w, h, 0.13), 12);
  // ShapeGeometry köşe konumunu doğrudan uv yapar; resmin ekrana oturması için 0-1 aralığına çekilir.
  const uv = cam.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / w + 0.5, uv.getY(i) / h + 0.5);
  const yuz = new Mesh(cam, new MeshBasicMaterial({ map: ekran }));
  yuz.position.z = 0.086;
  const g = grup(parca(kabart(yuvarlakKare(0.94, 1.98, 0.13), 0.07, 0.045), 'koyu', [0, 0, 0], 0.2), yuz);
  for (const [x, y, u] of [[0.53, 0.42, 0.2], [-0.53, 0.55, 0.1], [-0.53, 0.26, 0.1]]) g.add(parca(new CapsuleGeometry(0.018, u, 6, 14), 'seftali', [x, y, 0]));
  return g;
}

/** Kan tahlili tüpü */
export function tup() {
  const govde = (r: number, alt: number, ust: number) => {
    const n: Vector2[] = [];
    for (let i = 0; i <= 14; i++) n.push(new Vector2(Math.sin((i / 14) * Math.PI / 2) * r, alt + r - Math.cos((i / 14) * Math.PI / 2) * r));
    n.push(new Vector2(r, ust));
    return new LatheGeometry(n, 52);
  };
  const cam = new Mesh(govde(0.34, -1, 0.72), new MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: 0.28, roughness: 0.05, clearcoat: 1, depthWrite: false }));
  const etiket = parca(new CylinderGeometry(0.347, 0.347, 0.5, 52, 1, true, -1.1, 2.2), 'beyaz', [0, 0.28, 0], 0.6);
  const g = grup(parca(govde(0.29, -0.95, 0.02), 'kirmizi', [0, 0, 0], 0.15), parca(new CylinderGeometry(0.29, 0.29, 0.02, 52), 'kirmizi', [0, 0.02, 0]), etiket, cam);
  g.add(parca(new CylinderGeometry(0.4, 0.4, 0.3, 52), 'seftali', [0, 0.86, 0]), parca(new TorusGeometry(0.37, 0.05, 16, 52), 'seftali', [0, 1.01, 0]));
  g.children[g.children.length - 1].rotation.x = Math.PI / 2;
  g.add(parca(new CylinderGeometry(0.37, 0.37, 0.09, 52), 'seftali', [0, 1.0, 0]));
  g.rotation.z = -0.32;
  return grup(g);
}

/** Randevu yaprağı: saatin ortasında, boş saatler bölümünde görünür */
export function takvimYapragi() {
  const g = grup(parca(kabart(yuvarlakKare(1.5, 1.5, 0.28), 0.12, 0.07), 'beyaz', [0, -0.04, 0]), parca(kabart(yuvarlakKare(1.5, 0.42, 0.16), 0.14, 0.07), 'erik', [0, 0.58, 0.02]));
  for (const x of [-0.42, 0.42]) g.add(parca(new CapsuleGeometry(0.07, 0.22, 8, 20), 'seftali', [x, 0.86, 0.06]));
  for (let y = 0; y < 3; y++) for (let x = 0; x < 4; x++) g.add(parca(kabart(yuvarlakKare(0.17, 0.17, 0.05), 0.02, 0.025), y === 1 && x === 2 ? 'seftali' : 'acikMor', [-0.48 + x * 0.32, 0.18 - y * 0.32, 0.17]));
  return g;
}

/** İletişim sayfasındaki klinik binası: yuvarlak bir adanın üstünde, çatısında artı işareti */
function klinik() {
  const g = grup(parca(new CylinderGeometry(1.02, 0.94, 0.14, 72), 'acikMor', [0, -0.74, 0]));
  const kutu = (w: number, h: number, d: number, r: number) => kabart(yuvarlakKare(w - 0.06, h - 0.06, r), d - 0.06, 0.03);
  g.add(parca(kutu(0.86, 0.82, 0.6, 0.06), 'beyaz', [-0.16, -0.27, -0.12]), parca(kutu(0.96, 0.12, 0.7, 0.03), 'seftali', [-0.16, 0.17, -0.12]));
  g.add(parca(kutu(0.5, 0.48, 0.5, 0.06), 'beyaz', [0.5, -0.44, -0.04]), parca(kutu(0.58, 0.1, 0.6, 0.02), 'erik', [0.5, -0.18, -0.04]));
  g.add(parca(kutu(0.24, 0.4, 0.08, 0.05), 'erik', [-0.16, -0.48, 0.19]), parca(kutu(0.42, 0.11, 0.26, 0.02), 'seftali', [-0.16, -0.24, 0.27]));
  for (const x of [-0.42, -0.16, 0.1]) g.add(parca(kutu(0.16, 0.18, 0.07, 0.04), 'acikMor', [x, -0.03, 0.17], 0.12));
  for (const x of [0.4, 0.6]) g.add(parca(kutu(0.13, 0.17, 0.07, 0.03), 'acikMor', [x, -0.42, 0.2], 0.12));
  // Çatıdaki artı
  g.add(parca(kutu(0.18, 0.54, 0.18, 0.05), 'kirmizi', [-0.16, 0.46, -0.12]), parca(kutu(0.54, 0.18, 0.17, 0.05), 'kirmizi', [-0.16, 0.46, -0.12]));
  // Ağaçlar ve taş yol
  for (const [x, z, r] of [[-0.78, 0.22, 0.17], [0.76, 0.42, 0.13], [-0.66, -0.4, 0.2]]) g.add(parca(new CylinderGeometry(0.03, 0.03, 0.26, 14), 'koyu', [x, -0.56, z]), parca(top(r), 'yesil', [x, -0.34, z], 0.5));
  for (const [x, z] of [[-0.14, 0.44], [-0.06, 0.62], [0.06, 0.78]]) { const tas = parca(top(0.09), 'acikSeftali', [x, -0.67, z], 0.5); tas.scale.set(1.2, 0.18, 0.7); g.add(tas); }
  return grup(g);
}

/** Üzerine gelinince canlanan nesneler (nesne-sahnesi.ts) */
export const bransModelleri: Record<string, () => Group> = {
  kardiyoloji: kalp, cocuk: ayicik, dermatoloji: damla, dahiliye: stetoskop, goz, kadin: anneAdayi, ortopedi: kemik, psikoloji: konusma, beslenme: elma, klinik,
};
