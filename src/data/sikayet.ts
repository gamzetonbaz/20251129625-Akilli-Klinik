import type { BransId } from './branslar';

/** Şikâyet metninden branş önerir. Tanı koymaz, yalnızca anahtar kelimeye bakar. */
const kurallar: [BransId, string[]][] = [
  ['kardiyoloji', ['çarpıntı', 'tansiyon', 'göğüs', 'kalp', 'ritim', 'palpitation', 'blood pressure', 'chest', 'heart']],
  ['dermatoloji', ['cilt', 'döküntü', 'kaşıntı', 'sivilce', 'akne', 'egzama', 'saç', 'tırnak', 'rash', 'skin', 'itch', 'acne', 'hair', 'nail']],
  ['goz', ['göz', 'görme', 'bulanık', 'eye', 'vision', 'blurry']],
  ['kadin', ['gebe', 'hamile', 'adet', 'regl', 'menopoz', 'pregnan', 'period', 'menopause']],
  ['ortopedi', ['diz', 'omuz', 'bel ağrı', 'sırt', 'eklem', 'burkul', 'knee', 'shoulder', 'back pain', 'joint', 'sprain']],
  ['psikoloji', ['kaygı', 'uyku', 'stres', 'panik', 'anxi', 'sleep', 'stress', 'panic']],
  ['beslenme', ['kilo', 'diyet', 'beslenme', 'weight', 'diet', 'nutrition']],
  ['dahiliye', ['öksür', 'baş ağrı', 'ateş', 'mide', 'halsiz', 'boğaz', 'grip', 'nefes', 'cough', 'headache', 'fever', 'stomach', 'tired', 'throat', 'flu', 'breath']],
];

const cocukSozleri = ['çocuğum', 'bebeğim', 'oğlum', 'kızım', 'my child', 'my baby', 'my son', 'my daughter'];
const acilSozler = ['göğüs ağrı', 'göğsüm ağrı', 'göğsüm sıkış', 'nefes darlığı', 'nefes alam', 'bilinç', 'bayıl', 'chest pain', 'short of breath', 'shortness of breath', 't breathe', 'cannot breathe', 'unconscious', 'faint'];

const kucult = (metin: string) => `${metin.toLocaleLowerCase('tr')} ${metin.toLowerCase()}`;
const geciyor = (metin: string, sozler: string[]) => sozler.some((s) => kucult(metin).includes(s));

/** "çocuğum öksürüyor" gibi cümlelerde hastanın çocuk olduğunu anlar. */
export const cocukMu = (metin: string) => geciyor(metin, cocukSozleri);
/** Beklemeden 112'nin aranması gereken belirtiler */
export const acilMi = (metin: string) => geciyor(metin, acilSozler);

export function bransOner(metin: string, cocuk = cocukMu(metin)): BransId | null {
  const bulunan = kurallar.find(([, k]) => geciyor(metin, k))?.[0] ?? null;
  // Çocuklarda genel şikâyetlerin ilk durağı çocuk sağlığıdır.
  return cocuk && (!bulunan || bulunan === 'dahiliye') ? 'cocuk' : bulunan;
}
