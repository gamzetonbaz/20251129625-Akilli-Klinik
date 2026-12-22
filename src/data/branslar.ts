/** Menüdeki sırayla branşlar */
export const branslar = [
  { id: 'kardiyoloji', tr: 'Kardiyoloji', en: 'Cardiology', trNot: 'Kalp ritmi, tansiyon ve damar sağlığı.', enNot: 'Heart rhythm, blood pressure and vessels.', trNesne: 'Üzerinde ritim çizgisi olan 3D kalp', enNesne: '3D heart with a rhythm line' },
  { id: 'cocuk', tr: 'Çocuk sağlığı', en: 'Paediatrics', trNot: 'Bebeklikten ergenliğe takip ve muayene.', enNot: 'Follow-up and exams from infancy to adolescence.', trNesne: 'Papyonlu 3D oyuncak ayı', enNesne: '3D teddy bear with a bow tie' },
  { id: 'dermatoloji', tr: 'Dermatoloji', en: 'Dermatology', trNot: 'Cilt, saç ve tırnak şikâyetleri.', enNot: 'Skin, hair and nail complaints.', trNesne: '3D krem damlası', enNesne: '3D drop of cream' },
  { id: 'dahiliye', tr: 'Dahiliye', en: 'Internal medicine', trNot: 'Yetişkinlerde genel şikâyet ve kontroller.', enNot: 'General complaints and check-ups for adults.', trNesne: '3D stetoskop', enNesne: '3D stethoscope' },
  { id: 'goz', tr: 'Göz hastalıkları', en: 'Eye care', trNot: 'Göz muayenesi, numara ve göz tansiyonu.', enNot: 'Eye exams, prescriptions and eye pressure.', trNesne: '3D göz', enNesne: '3D eye' },
  { id: 'kadin', tr: 'Kadın doğum', en: 'Obstetrics', trNot: 'Gebelik takibi ve rutin kontroller.', enNot: 'Pregnancy follow-up and routine checks.', trNesne: 'Karnında kalp olan 3D anne adayı', enNesne: '3D expectant mother with a heart on her belly' },
  { id: 'ortopedi', tr: 'Ortopedi', en: 'Orthopaedics', trNot: 'Kemik, eklem ve kas ağrıları.', enNot: 'Bone, joint and muscle pain.', trNesne: 'Bantlı 3D kemik', enNesne: '3D bone with a band' },
  { id: 'psikoloji', tr: 'Psikoloji', en: 'Psychology', trNot: 'Kaygı, uyku ve stres görüşmeleri.', enNot: 'Sessions on anxiety, sleep and stress.', trNesne: 'İki 3D konuşma balonu', enNesne: 'Two 3D speech bubbles' },
  { id: 'beslenme', tr: 'Beslenme ve diyet', en: 'Nutrition', trNot: 'Tahlillerine göre beslenme planı.', enNot: 'A meal plan based on your test results.', trNesne: 'Yapraklı 3D elma', enNesne: '3D apple with a leaf' },
] as const;
export type BransId = (typeof branslar)[number]['id'];
export const bransAdi = (id: string, dil: 'tr' | 'en') => branslar.find((b) => b.id === id)?.[dil] ?? '';
