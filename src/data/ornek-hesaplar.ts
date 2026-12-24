import type { Hesap } from '../scripts/hesap';
import { acikGun } from './takvim';

/**
 * Siteyi denemek isteyenler için iki örnek hesap. Bilgileri giriş ekranında açıkça yazar, gizli değildir:
 * yalnızca ziyaretçinin kendi tarayıcısında oluşur ve başka kimsenin kaydına ulaşmaz.
 */
export const ORNEK_HESAPLAR: (Pick<Hesap, 'rol' | 'ad' | 'eposta' | 'telefon' | 'randevular'> & { sifre: string })[] = [
  {
    rol: 'hasta', ad: 'Elif Yılmaz', eposta: 'elif@ornek.com', telefon: '0532 000 00 00', sifre: 'elif12345',
    randevular: [
      { id: 'ornek-1', doktor: 'kerem-aydin', doktorAd: 'Dr. Kerem Aydın', gun: acikGun(3), saat: '14.30', tur: 'goruntulu', kim: 'kendim', kimAd: 'Elif Yılmaz', durum: 'onayli' },
      { id: 'ornek-2', doktor: 'nihat-ergun', doktorAd: 'Dr. Nihat Ergun', gun: acikGun(6), saat: '11.00', tur: 'klinikte', kim: 'cocuk', kimAd: 'Deniz', durum: 'yeni' },
    ],
  },
  { rol: 'yonetici', ad: 'Klinik Yöneticisi', eposta: 'yonetici@ornek.com', telefon: '', sifre: 'yonetici123', randevular: [] },
];
