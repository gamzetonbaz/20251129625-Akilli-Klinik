import type { BransId } from './branslar';

/** Şikâyet metninden branş önerir. Tanı koymaz, yalnızca anahtar kelimeye bakar. */
const kurallar: [BransId, string[]][] = [
  ['kardiyoloji', ['çarpıntı', 'tansiyon', 'göğüs', 'kalp', 'ritim', 'palpitation', 'blood pressure', 'chest', 'heart']],
  ['dermatoloji', ['cilt', 'döküntü', 'kaşıntı', 'sivilce', 'akne', 'egzama', 'saç', 'tırnak', 'rash', 'skin', 'itch', 'acne', 'hair', 'nail']],
  ['goz', ['göz', 'görme', 'bulanık', 'eye', 'vision', 'blurry']],
  ['kadin', ['gebe', 'hamile', 'adet', 'menopoz', 'pregnan', 'period', 'menopause']],
  ['ortopedi', ['diz', 'omuz', 'bel ağrı', 'sırt', 'eklem', 'burkul', 'knee', 'shoulder', 'back pain', 'joint', 'sprain']],
  ['psikoloji', ['kaygı', 'uyku', 'stres', 'panik', 'anxi', 'sleep', 'stress', 'panic']],
  ['beslenme', ['kilo', 'diyet', 'beslenme', 'weight', 'diet', 'nutrition']],
  ['dahiliye', ['öksür', 'baş ağrı', 'ateş', 'mide', 'halsiz', 'boğaz', 'grip', 'cough', 'headache', 'fever', 'stomach', 'tired', 'throat', 'flu']],
];

export function bransOner(metin: string, cocuk = false): BransId | null {
  const m = ` ${metin.toLocaleLowerCase('tr')} ${metin.toLowerCase()} `;
  const bulunan = kurallar.find(([, k]) => k.some((s) => m.includes(s)))?.[0] ?? null;
  // Çocuklarda genel şikâyetlerin ilk durağı çocuk sağlığıdır.
  return cocuk && bulunan === 'dahiliye' ? 'cocuk' : bulunan;
}
