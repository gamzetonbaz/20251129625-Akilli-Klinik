import { AmbientLight, DirectionalLight, HemisphereLight, NoToneMapping, PerspectiveCamera, PMREMGenerator, Scene, SRGBColorSpace, WebGLRenderer } from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/** Saydam zeminli, stüdyo ışıklı ortak sahne */
export function sahneKur(tuval?: HTMLCanvasElement) {
  const cizici = new WebGLRenderer({ canvas: tuval, alpha: true, antialias: true, powerPreference: 'low-power' });
  cizici.outputColorSpace = SRGBColorSpace;
  cizici.toneMapping = NoToneMapping;
  const sahne = new Scene();
  const p = new PMREMGenerator(cizici);
  sahne.environment = p.fromScene(new RoomEnvironment(), 0.04).texture;
  sahne.environmentIntensity = 0.42;
  p.dispose();
  const ana = new DirectionalLight('#fff4ea', 1.45);
  ana.position.set(-3, 5, 6);
  const dolgu = new DirectionalLight('#d9c2ff', 0.8);
  dolgu.position.set(5, -1, 2);
  sahne.add(ana, dolgu, new HemisphereLight('#ffffff', '#c9b3dd', 0.6), new AmbientLight('#ffffff', 0.25));
  const kamera = new PerspectiveCamera(28, 1, 0.1, 60);
  kamera.position.z = 5.4;
  return { cizici, sahne, kamera };
}
