/** Geri alınamayan işlerden önce onay ister (OnayKutusu.astro). Esc ve "Vazgeç" false döndürür. */
export function sor(baslik: string, metin: string, evet: string) {
  const kutu = document.querySelector<HTMLDialogElement>('[data-sor]')!;
  const yaz = (ad: string, yazi: string) => (kutu.querySelector(`[data-sor-${ad}]`)!.textContent = yazi);
  yaz('baslik', baslik);
  yaz('metin', metin);
  yaz('evet', evet);
  kutu.returnValue = '';
  kutu.showModal();
  return new Promise<boolean>((bitti) => kutu.addEventListener('close', () => bitti(kutu.returnValue === 'evet'), { once: true }));
}
