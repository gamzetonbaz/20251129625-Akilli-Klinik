/**
 * Görüşme provası: kamerayı ve mikrofonu ziyaretçinin izniyle açar, ışığı ve sesi ölçer.
 * Görüntü ve ses hiçbir yere gönderilmez, yalnızca sayfadaki <video> ve ölçüm için kullanılır.
 */
export type Olcum = { isik: 'karanlik' | 'parlak' | 'iyi' | null; ses: number; bantlar: number[] };
export type Hata = 'izin' | 'yok' | 'mesgul';

/** Kamera şart, mikrofon değil: mikrofonu olmayan bilgisayarda yalnızca görüntü denenir. */
export async function kameraAc() {
  if (!navigator.mediaDevices?.getUserMedia) throw 'yok' satisfies Hata;
  const video = { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } };
  const iste = (audio: boolean) => navigator.mediaDevices.getUserMedia({ video, audio });
  try {
    return await iste(true).catch((h) => { if (h.name === 'NotFoundError') return iste(false); throw h; });
  } catch (h) {
    const ad = (h as DOMException).name;
    throw (ad === 'NotAllowedError' ? 'izin' : ad === 'NotReadableError' ? 'mesgul' : 'yok') satisfies Hata;
  }
}

/** Her çağrıda o anki ışığı ve sesi ölçen bir işlev verir. */
export function olcucu(akis: MediaStream, video: HTMLVideoElement) {
  // Işık: kare 32 x 18 noktaya küçültülür, noktaların ortalama parlaklığı alınır (0 siyah, 255 beyaz)
  const kucuk = new OffscreenCanvas(32, 18).getContext('2d', { willReadFrequently: true })!;
  const isikOlc = (): Olcum['isik'] => {
    if (!video.videoWidth || !akis.getVideoTracks()[0].enabled) return null;
    kucuk.drawImage(video, 0, 0, 32, 18);
    const n = kucuk.getImageData(0, 0, 32, 18).data;
    let toplam = 0;
    for (let i = 0; i < n.length; i += 4) toplam += 0.21 * n[i] + 0.72 * n[i + 1] + 0.07 * n[i + 2];
    const ort = toplam / (n.length / 4);
    return ort < 55 ? 'karanlik' : ort > 215 ? 'parlak' : 'iyi';
  };

  // Ses: tarayıcının ses çözümleyicisi, sesi kalından tize 256 parçaya ayırır; insan sesinin olduğu ilk 36'sı kullanılır
  const sesVar = akis.getAudioTracks().length > 0;
  const ses = sesVar ? new AudioContext() : undefined;
  const cozumleyici = ses?.createAnalyser();
  if (ses && cozumleyici) { cozumleyici.fftSize = 512; ses.createMediaStreamSource(akis).connect(cozumleyici); }
  const parcalar = new Uint8Array(256);
  const bantOku = () => {
    cozumleyici?.getByteFrequencyData(parcalar);
    return Array.from({ length: 12 }, (_, i) => (parcalar[i * 3 + 1] + parcalar[i * 3 + 2] + parcalar[i * 3 + 3]) / 765);
  };

  return {
    sesVar,
    olc(isikDa: boolean): Olcum { const bantlar = bantOku(); return { isik: isikDa ? isikOlc() : null, ses: Math.max(...bantlar), bantlar }; },
    kapat() { akis.getTracks().forEach((t) => t.stop()); ses?.close(); },
  };
}
