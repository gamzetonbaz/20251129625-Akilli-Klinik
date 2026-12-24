/** İletişim, randevu ve üyelik formlarının ortak doğrulaması. Hata, alanın altındaki #<id>-hata öğesine yazılır. */
type Alan = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
export type Hatalar = Record<string, string>;

function hataBul(alan: Alan, h: Hatalar): string {
  const deger = alan.value.trim();
  switch (alan.dataset.kural) {
    case 'ad': return deger.length < 3 ? h.ad : '';
    case 'yakin': return deger.length < 2 ? h.yakin : '';
    case 'eposta': return !deger ? h.eposta : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(deger) ? '' : h.epostaEksik;
    case 'sifre': return alan.value.length < 8 ? h.sifre : '';
    case 'sifre-gir': return alan.value ? '' : h.sifreGir;
    case 'telefon': return /^0?5\d{9}$/.test(deger.replace(/[\s()-]/g, '')) ? '' : h.telefon;
    case 'konu': return deger ? '' : h.konu;
    case 'mesaj': return deger.length < 10 ? h.mesaj : '';
    case 'kvkk': return (alan as HTMLInputElement).checked ? '' : h.kvkk;
    default: return '';
  }
}

export function alaniDogrula(alan: Alan, h: Hatalar): boolean {
  const hata = hataBul(alan, h);
  if (hata) alan.setAttribute('aria-invalid', 'true');
  else alan.removeAttribute('aria-invalid');
  document.getElementById(`${alan.id}-hata`)!.textContent = hata;
  return !hata;
}

/** Görünür alanları denetler, ilk hatalı alana odaklanır. */
export function dogrula(kapsam: HTMLElement, h: Hatalar): boolean {
  const alanlar = [...kapsam.querySelectorAll<Alan>('[data-kural]')].filter((a) => !a.closest('[hidden]'));
  const hatali = alanlar.filter((a) => !alaniDogrula(a, h));
  hatali[0]?.focus();
  return hatali.length === 0;
}

/** Alandan çıkınca denetler, hatalı alan düzeltildikçe mesajı kaldırır. */
export function canliDogrula(kapsam: HTMLElement, h: Hatalar) {
  kapsam.querySelectorAll<Alan>('[data-kural]').forEach((alan) => {
    alan.addEventListener('blur', () => alan.value.trim() && alan.type !== 'checkbox' && alaniDogrula(alan, h));
    alan.addEventListener('input', () => alan.hasAttribute('aria-invalid') && alaniDogrula(alan, h));
  });
}
