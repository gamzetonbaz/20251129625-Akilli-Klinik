import type { ImageMetadata } from 'astro';
import type { BransId } from './branslar';
import { YARIN } from './takvim';

type IkiDil<T = string> = { tr: T; en: T };

export interface Doktor {
  id: string;
  ad: string;
  brans: BransId;
  unvan: IkiDil;
  diller: IkiDil;
  tanitim: IkiDil;
  alanlar: IkiDil<string[]>;
  gecmis: { yil: IkiDil; yer: IkiDil }[];
  /** Yüze yakın kare fotoğraf: küçük kartlar ve saatin ortası */
  foto: ImageMetadata;
  /** Arka planı saydam portre. Hepsinde kafa boyu ve yeri aynıdır, arkasına `renk` gelir. */
  portre: ImageMetadata;
  renk: 'seftali' | 'acik-seftali' | 'gun-mor';
  /** Kartta görünen ilk boş gün ve üç saat */
  ilk: { gun: string; saatler: [string, string, string] };
  saatler: string[];
  /** Dolu saatler, güne göre */
  dolu: Record<string, string[]>;
  /** Doktor sayfası açıldığında seçili gelen gün ve saat */
  secili: { gun: string; saat: string };
}

const dosyalar = import.meta.glob<{ default: ImageMetadata }>('../assets/img/doktor/*.webp', { eager: true });
const resim = (ad: string) => dosyalar[`../assets/img/doktor/${ad}.webp`].default;
const fotograf = (ad: string, renk: Doktor['renk']) => ({ foto: resim(`${ad}-kare`), portre: resim(ad), renk });

const SAATLER = ['09.30', '11.00', '13.00', '14.30', '16.00', '17.30'];
const klinik = (yil: string, tr: string, en: string) => ({
  yil: { tr: `${yil} - bugün`, en: `${yil} - present` },
  yer: { tr: `Gamzeli Klinik ${tr}`, en: `Gamzeli Klinik, ${en}` },
});
const hastane = (yil: string) => ({
  yil: { tr: yil, en: yil },
  yer: { tr: 'Eğitim ve araştırma hastanesi, uzmanlık', en: 'Training and research hospital, residency' },
});
const okul = (yil: string, tr = 'Tıp fakültesi', en = 'Medical school') => ({
  yil: { tr: yil, en: yil },
  yer: { tr, en },
});

export const doktorlar: Doktor[] = [
  {
    id: 'kerem-aydin',
    ad: 'Dr. Kerem Aydın',
    brans: 'kardiyoloji',
    unvan: { tr: 'Kardiyoloji uzmanı', en: 'Consultant cardiologist' },
    diller: { tr: 'Türkçe, İngilizce', en: 'Turkish, English' },
    tanitim: {
      tr: 'Kalp ritmi ve tansiyon üzerine çalışıyor. İlk görüşmede geçmişini dinler, tetkikleri yalnızca gerekliyse ister.',
      en: 'Works on heart rhythm and blood pressure. Listens to your history first and orders tests only when they are needed.',
    },
    alanlar: {
      tr: ['Yüksek tansiyon', 'Ritim bozukluğu', 'Kalp damar sağlığı', 'Efor testi', 'Ekokardiyografi', 'Sporcu muayenesi'],
      en: ['High blood pressure', 'Arrhythmia', 'Cardiovascular health', 'Stress test', 'Echocardiography', 'Sports check-up'],
    },
    gecmis: [klinik('2019', 'kardiyoloji uzmanı', 'consultant cardiologist'), hastane('2013 - 2019'), okul('2007 - 2013')],
    ...fotograf('kerem', 'seftali'),
    ilk: { gun: YARIN, saatler: ['13.00', '14.30', '16.00'] },
    saatler: SAATLER,
    dolu: { '2026-12-22': ['09.30', '11.00', '17.30'], '2026-12-24': ['09.30'], '2026-12-26': ['14.30', '16.00', '17.30'] },
    secili: { gun: '2026-12-24', saat: '14.30' },
  },
  {
    id: 'nihat-ergun',
    ad: 'Dr. Nihat Ergun',
    brans: 'cocuk',
    unvan: { tr: 'Çocuk sağlığı uzmanı', en: 'Consultant paediatrician' },
    diller: { tr: 'Türkçe, Almanca', en: 'Turkish, German' },
    tanitim: {
      tr: 'Bebeklikten ergenliğe kadar takip yapıyor. Muayeneyi çocuğun hızına göre ilerletir, soruların için zaman ayırır.',
      en: 'Follows children from infancy to adolescence. Moves at the child’s pace and leaves time for your questions.',
    },
    alanlar: {
      tr: ['Büyüme takibi', 'Aşı takvimi', 'Öksürük ve ateş', 'Alerji', 'Beslenme', 'Okul öncesi muayene'],
      en: ['Growth tracking', 'Vaccination schedule', 'Cough and fever', 'Allergies', 'Nutrition', 'Pre-school check-up'],
    },
    gecmis: [klinik('2012', 'çocuk sağlığı uzmanı', 'consultant paediatrician'), hastane('1990 - 2012'), okul('1984 - 1990')],
    ...fotograf('nihat', 'gun-mor'),
    ilk: { gun: YARIN, saatler: ['09.30', '11.00', '17.30'] },
    saatler: SAATLER,
    dolu: { '2026-12-22': ['13.00'], '2026-12-23': ['09.30', '11.00'], '2026-12-25': ['16.00'] },
    secili: { gun: YARIN, saat: '17.30' },
  },
  {
    id: 'sevgi-tuna',
    ad: 'Dr. Sevgi Tuna',
    brans: 'dermatoloji',
    unvan: { tr: 'Dermatoloji uzmanı', en: 'Consultant dermatologist' },
    diller: { tr: 'Türkçe, İngilizce', en: 'Turkish, English' },
    tanitim: {
      tr: 'Cilt, saç ve tırnak hastalıklarına bakıyor. Görüntülü görüşmeden önce fotoğraf yüklersen değerlendirmesi kolaylaşır.',
      en: 'Treats skin, hair and nail conditions. Uploading a photo before a video visit makes the assessment easier.',
    },
    alanlar: {
      tr: ['Egzama', 'Akne', 'Ben kontrolü', 'Saç dökülmesi', 'Mantar', 'Kurdeşen'],
      en: ['Eczema', 'Acne', 'Mole check', 'Hair loss', 'Fungal infection', 'Hives'],
    },
    gecmis: [klinik('2021', 'dermatoloji uzmanı', 'consultant dermatologist'), hastane('2016 - 2021'), okul('2010 - 2016')],
    ...fotograf('sevgi', 'acik-seftali'),
    ilk: { gun: '2026-12-23', saatler: ['10.00', '12.30', '15.00'] },
    saatler: ['10.00', '11.30', '12.30', '15.00', '16.30', '17.30'],
    dolu: { '2026-12-22': ['10.00', '11.30', '12.30', '15.00', '16.30', '17.30'], '2026-12-23': ['11.30', '16.30', '17.30'] },
    secili: { gun: '2026-12-23', saat: '10.00' },
  },
  {
    id: 'asli-koran',
    ad: 'Dr. Aslı Koran',
    brans: 'dahiliye',
    unvan: { tr: 'Dahiliye uzmanı', en: 'Consultant in internal medicine' },
    diller: { tr: 'Türkçe, İngilizce', en: 'Turkish, English' },
    tanitim: {
      tr: 'Yetişkinlerde genel şikâyetlerin ilk durağı. Şikâyetini bütün olarak değerlendirir, gerekirse doğru branşa yönlendirir.',
      en: 'The first stop for general complaints in adults. Looks at the whole picture and refers you to the right department if needed.',
    },
    alanlar: {
      tr: ['Genel kontrol', 'Diyabet', 'Tiroit', 'Kansızlık', 'Mide şikâyetleri', 'Üst solunum yolu'],
      en: ['General check-up', 'Diabetes', 'Thyroid', 'Anaemia', 'Stomach complaints', 'Upper airway infections'],
    },
    gecmis: [klinik('2018', 'dahiliye uzmanı', 'internal medicine'), hastane('2013 - 2018'), okul('2007 - 2013')],
    ...fotograf('asli', 'gun-mor'),
    ilk: { gun: YARIN, saatler: ['11.00', '14.30', '16.00'] },
    saatler: SAATLER,
    dolu: { '2026-12-22': ['09.30', '13.00', '17.30'] },
    secili: { gun: YARIN, saat: '11.00' },
  },
  {
    id: 'ozan-pekel',
    ad: 'Dr. Ozan Pekel',
    brans: 'goz',
    unvan: { tr: 'Göz hastalıkları uzmanı', en: 'Consultant ophthalmologist' },
    diller: { tr: 'Türkçe', en: 'Turkish' },
    tanitim: {
      tr: 'Göz muayenesi ve numara takibi yapıyor. Muayenede damla kullanılabilir, o gün araç kullanmamanı önerir.',
      en: 'Does eye exams and prescription checks. Drops may be used, so it is best not to drive on the day.',
    },
    alanlar: {
      tr: ['Göz muayenesi', 'Göz kuruluğu', 'Göz tansiyonu', 'Kontakt lens', 'Katarakt takibi', 'Çocuklarda göz'],
      en: ['Eye exam', 'Dry eye', 'Eye pressure', 'Contact lenses', 'Cataract follow-up', 'Children’s eye care'],
    },
    gecmis: [klinik('2020', 'göz hastalıkları uzmanı', 'consultant ophthalmologist'), hastane('2015 - 2020'), okul('2009 - 2015')],
    ...fotograf('ozan', 'seftali'),
    ilk: { gun: '2026-12-23', saatler: ['09.30', '13.00', '14.30'] },
    saatler: SAATLER,
    dolu: { '2026-12-22': SAATLER, '2026-12-23': ['11.00', '16.00', '17.30'] },
    secili: { gun: '2026-12-23', saat: '09.30' },
  },
  {
    id: 'melis-arda',
    ad: 'Dr. Melis Arda',
    brans: 'kadin',
    unvan: { tr: 'Kadın doğum uzmanı', en: 'Consultant obstetrician and gynaecologist' },
    diller: { tr: 'Türkçe, İngilizce', en: 'Turkish, English' },
    tanitim: {
      tr: 'Gebelik takibi ve rutin kontroller yapıyor. Her adımı önce anlatır, sonra uygular.',
      en: 'Handles pregnancy follow-up and routine checks. Explains every step before taking it.',
    },
    alanlar: {
      tr: ['Gebelik takibi', 'Rutin kontrol', 'Smear testi', 'Adet düzensizliği', 'Menopoz', 'Ultrason'],
      en: ['Pregnancy follow-up', 'Routine check', 'Smear test', 'Irregular periods', 'Menopause', 'Ultrasound'],
    },
    gecmis: [klinik('2017', 'kadın doğum uzmanı', 'obstetrics and gynaecology'), hastane('2012 - 2017'), okul('2006 - 2012')],
    ...fotograf('melis', 'acik-seftali'),
    ilk: { gun: '2026-12-23', saatler: ['11.00', '13.00', '16.00'] },
    saatler: SAATLER,
    dolu: { '2026-12-22': SAATLER, '2026-12-23': ['09.30', '14.30', '17.30'] },
    secili: { gun: '2026-12-23', saat: '11.00' },
  },
  {
    id: 'tarik-soylu',
    ad: 'Dr. Tarık Soylu',
    brans: 'ortopedi',
    unvan: { tr: 'Ortopedi uzmanı', en: 'Consultant orthopaedic surgeon' },
    diller: { tr: 'Türkçe, Almanca', en: 'Turkish, German' },
    tanitim: {
      tr: 'Diz, omuz ve bel ağrılarıyla ilgileniyor. Ameliyat dışı seçenekleri önce konuşur.',
      en: 'Deals with knee, shoulder and back pain. Discusses non-surgical options first.',
    },
    alanlar: {
      tr: ['Diz ağrısı', 'Omuz ağrısı', 'Bel ağrısı', 'Spor yaralanması', 'Kırık takibi', 'Duruş bozukluğu'],
      en: ['Knee pain', 'Shoulder pain', 'Back pain', 'Sports injury', 'Fracture follow-up', 'Posture problems'],
    },
    gecmis: [klinik('2016', 'ortopedi uzmanı', 'orthopaedics'), hastane('2010 - 2016'), okul('2004 - 2010')],
    ...fotograf('tarik', 'gun-mor'),
    ilk: { gun: YARIN, saatler: ['09.30', '13.00', '17.30'] },
    saatler: SAATLER,
    dolu: { '2026-12-22': ['11.00', '14.30', '16.00'] },
    secili: { gun: YARIN, saat: '09.30' },
  },
  {
    id: 'ece-varol',
    ad: 'Uzm. Psk. Ece Varol',
    brans: 'psikoloji',
    unvan: { tr: 'Klinik psikolog', en: 'Clinical psychologist' },
    diller: { tr: 'Türkçe, İngilizce', en: 'Turkish, English' },
    tanitim: {
      tr: 'Kaygı, uyku ve stres üzerine çalışıyor. İlk görüşme tanışma görüşmesidir, hedefi birlikte belirlersiniz.',
      en: 'Works on anxiety, sleep and stress. The first session is for getting to know each other and setting a goal together.',
    },
    alanlar: {
      tr: ['Kaygı', 'Uyku sorunları', 'Stres yönetimi', 'Yas', 'İlişki sorunları', 'Sınav kaygısı'],
      en: ['Anxiety', 'Sleep problems', 'Stress management', 'Grief', 'Relationship issues', 'Exam anxiety'],
    },
    gecmis: [klinik('2020', 'klinik psikolog', 'clinical psychologist'), okul('2017 - 2019', 'Klinik psikoloji yüksek lisansı', 'MSc in clinical psychology'), okul('2012 - 2016', 'Psikoloji bölümü', 'BSc in psychology')],
    ...fotograf('ece', 'acik-seftali'),
    ilk: { gun: YARIN, saatler: ['13.00', '16.00', '17.30'] },
    saatler: SAATLER,
    dolu: { '2026-12-22': ['09.30', '11.00', '14.30'] },
    secili: { gun: YARIN, saat: '13.00' },
  },
  {
    id: 'selin-akca',
    ad: 'Dyt. Selin Akça',
    brans: 'beslenme',
    unvan: { tr: 'Diyetisyen', en: 'Dietitian' },
    diller: { tr: 'Türkçe', en: 'Turkish' },
    tanitim: {
      tr: 'Yasak listesi yerine sürdürülebilir düzen kuruyor. Planı tahlillerine ve gününe göre hazırlar.',
      en: 'Builds a lasting routine instead of a list of bans. Prepares the plan around your test results and your day.',
    },
    alanlar: {
      tr: ['Kilo yönetimi', 'Diyabette beslenme', 'Çocuk beslenmesi', 'Sporcu beslenmesi', 'Gebelikte beslenme', 'Demir eksikliği'],
      en: ['Weight management', 'Diet in diabetes', 'Child nutrition', 'Sports nutrition', 'Diet in pregnancy', 'Iron deficiency'],
    },
    gecmis: [klinik('2022', 'diyetisyen', 'dietitian'), okul('2017 - 2021', 'Beslenme ve diyetetik bölümü', 'BSc in nutrition and dietetics')],
    ...fotograf('selin', 'seftali'),
    ilk: { gun: '2026-12-23', saatler: ['09.30', '11.00', '14.30'] },
    saatler: SAATLER,
    dolu: { '2026-12-22': SAATLER, '2026-12-23': ['13.00', '16.00', '17.30'] },
    secili: { gun: '2026-12-23', saat: '09.30' },
  },
];

export const doktorBul = (id: string) => doktorlar.find((d) => d.id === id);
export const basHarf = (ad: string) => {
  const p = ad.split(' ').filter((s) => !s.endsWith('.'));
  return p[0][0] + p[p.length - 1][0];
};
