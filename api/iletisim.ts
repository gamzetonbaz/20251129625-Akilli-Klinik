/**
 * İletişim formunun sunucu tarafı (Vercel Function, POST /api/iletisim).
 * Tarayıcıdaki doğrulama atlatılabildiği için alanlar burada yeniden denetlenir.
 * Öğrenci projesi olduğu için mesaj saklanmaz ve kimseye iletilmez.
 */
const cevap = (durum: number, govde: object) => Response.json(govde, { status: durum, headers: { 'Cache-Control': 'no-store' } });

export async function POST(istek: Request): Promise<Response> {
  let form: FormData;
  try { form = await istek.formData(); } catch { return cevap(400, { tamam: false, hatali: [] }); }
  const oku = (ad: string) => String(form.get(ad) ?? '').trim();
  const uzunluk = (ad: string, enAz: number, enCok: number) => oku(ad).length >= enAz && oku(ad).length <= enCok;

  const kurallar: Record<string, boolean> = {
    ad: uzunluk('ad', 3, 80),
    eposta: uzunluk('eposta', 6, 120) && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(oku('eposta')),
    konu: uzunluk('konu', 1, 60),
    mesaj: uzunluk('mesaj', 10, 2000),
    kvkk: form.has('kvkk'),
  };
  const hatali = Object.keys(kurallar).filter((ad) => !kurallar[ad]);
  return hatali.length ? cevap(422, { tamam: false, hatali }) : cevap(200, { tamam: true });
}
