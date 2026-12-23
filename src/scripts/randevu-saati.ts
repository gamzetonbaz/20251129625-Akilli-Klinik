/** Randevu saati bileşenini (RandevuSaati.astro) seçime göre günceller. */
export interface SaatBilgisi { ad: string; foto: string | null; harf: string }

/** Akrebin derecesi: "14.30" → 435. 12'ye göre mod alınmaz ki kalp öğleden sonraya ileri doğru gitsin. */
export const saatAcisi = (saat: string) => {
  const [s, d] = saat.split('.').map(Number);
  return (s + d / 60) * 30;
};

export function saatiAyarla(kok: HTMLElement, { ad, foto, harf }: SaatBilgisi, saat: string) {
  const resim = kok.querySelector<HTMLImageElement>('[data-foto]')!;
  const yazi = kok.querySelector<HTMLElement>('[data-harf]')!;
  resim.hidden = !foto;
  if (foto && resim.getAttribute('src') !== foto) resim.src = foto;
  if (kok.dataset.adli !== undefined) resim.alt = ad;
  yazi.hidden = !!foto;
  yazi.textContent = harf;
  kok.toggleAttribute('data-bos', !saat);
  if (saat) kok.style.setProperty('--aci', `${saatAcisi(saat)}deg`);
}
