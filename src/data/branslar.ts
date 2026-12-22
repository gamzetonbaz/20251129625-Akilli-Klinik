/** Menüdeki sırayla branşlar */
export const branslar = [
  { id: 'kardiyoloji', tr: 'Kardiyoloji', en: 'Cardiology', trNot: 'Kalp ritmi, tansiyon ve damar sağlığı.', enNot: 'Heart rhythm, blood pressure and vessels.' },
  { id: 'cocuk', tr: 'Çocuk sağlığı', en: 'Paediatrics', trNot: 'Bebeklikten ergenliğe takip ve muayene.', enNot: 'Follow-up and exams from infancy to adolescence.' },
  { id: 'dermatoloji', tr: 'Dermatoloji', en: 'Dermatology', trNot: 'Cilt, saç ve tırnak şikâyetleri.', enNot: 'Skin, hair and nail complaints.' },
  { id: 'dahiliye', tr: 'Dahiliye', en: 'Internal medicine', trNot: 'Yetişkinlerde genel şikâyet ve kontroller.', enNot: 'General complaints and check-ups for adults.' },
  { id: 'goz', tr: 'Göz hastalıkları', en: 'Eye care', trNot: 'Göz muayenesi, numara ve göz tansiyonu.', enNot: 'Eye exams, prescriptions and eye pressure.' },
  { id: 'kadin', tr: 'Kadın doğum', en: 'Obstetrics', trNot: 'Gebelik takibi ve rutin kontroller.', enNot: 'Pregnancy follow-up and routine checks.' },
  { id: 'ortopedi', tr: 'Ortopedi', en: 'Orthopaedics', trNot: 'Kemik, eklem ve kas ağrıları.', enNot: 'Bone, joint and muscle pain.' },
  { id: 'psikoloji', tr: 'Psikoloji', en: 'Psychology', trNot: 'Kaygı, uyku ve stres görüşmeleri.', enNot: 'Sessions on anxiety, sleep and stress.' },
  { id: 'beslenme', tr: 'Beslenme ve diyet', en: 'Nutrition', trNot: 'Tahlillerine göre beslenme planı.', enNot: 'A meal plan based on your test results.' },
] as const;
export type BransId = (typeof branslar)[number]['id'];
export const bransAdi = (id: string, dil: 'tr' | 'en') => branslar.find((b) => b.id === id)?.[dil] ?? '';
