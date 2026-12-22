/** Aynı sayfadaki değişiklikleri (süzme gibi) kayarak gösterir. Tarayıcı desteklemiyorsa ya da hareket azaltma açıksa hemen uygular. */
export function gecisle(degistir: () => void) {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) degistir();
  else document.startViewTransition(degistir);
}
