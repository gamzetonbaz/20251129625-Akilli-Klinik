/**
 * Sitedeki 3D nesneler. Hazır model dosyası yok, hepsi stil rehberindeki renklerle burada kurulur.
 * Her nesne yaklaşık 2 birim boyundadır ve merkezi (0, 0, 0) noktasındadır.
 */
import {
  BufferGeometry, CapsuleGeometry, CatmullRomCurve3, Color, CylinderGeometry, ExtrudeGeometry, Group, LatheGeometry, Mesh,
  MeshPhysicalMaterial, Shape, SphereGeometry, SplineCurve, TorusGeometry, TubeGeometry, Vector2, Vector3,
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

/** Logodaki artı işareti */
export function arti(renk: Renk = 'erik') {
  const k = 0.34, u = 0.86, r = 0.2, s = new Shape();
  const koseler = [[-k, -u], [k, -u], [k, -k], [u, -k], [u, k], [k, k], [k, u], [-k, u], [-k, k], [-u, k], [-u, -k], [-k, -k]];
  koseler.forEach(([x, y], i) => {
    const [ox, oy] = koseler[(i + 11) % 12], [sx, sy] = koseler[(i + 1) % 12];
    const ic = i % 3 === 2 ? 0.06 : r;
    const a = [x + Math.sign(ox - x) * ic, y + Math.sign(oy - y) * ic], b = [x + Math.sign(sx - x) * ic, y + Math.sign(sy - y) * ic];
    if (i === 0) s.moveTo(a[0], a[1]); else s.lineTo(a[0], a[1]);
    s.quadraticCurveTo(x, y, b[0], b[1]);
  });
  return grup(parca(kabart(s, 0.3, 0.14), renk));
}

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

/** Randevu yaprağı: ana sayfa sahnesinde kullanılır */
export function takvimYapragi() {
  const g = grup(parca(kabart(yuvarlakKare(1.5, 1.5, 0.28), 0.12, 0.07), 'beyaz', [0, -0.04, 0]), parca(kabart(yuvarlakKare(1.5, 0.42, 0.16), 0.14, 0.07), 'erik', [0, 0.58, 0.02]));
  for (const x of [-0.42, 0.42]) g.add(parca(new CapsuleGeometry(0.07, 0.22, 8, 20), 'seftali', [x, 0.86, 0.06]));
  for (let y = 0; y < 3; y++) for (let x = 0; x < 4; x++) g.add(parca(kabart(yuvarlakKare(0.17, 0.17, 0.05), 0.02, 0.025), y === 1 && x === 2 ? 'seftali' : 'acikMor', [-0.48 + x * 0.32, 0.18 - y * 0.32, 0.17]));
  return g;
}

export const bransModelleri: Record<string, () => Group> = {
  kardiyoloji: kalp, cocuk: ayicik, dermatoloji: damla, dahiliye: stetoskop, goz, kadin: anneAdayi, ortopedi: kemik, psikoloji: konusma, beslenme: elma,
};
