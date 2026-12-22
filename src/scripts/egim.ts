/** [data-egim] taşıyan kartlar imlece doğru hafifçe eğilir. Dokunmatikte ve hareket azaltmada çalışmaz. */
if (matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
  document.querySelectorAll<HTMLElement>('[data-egim]').forEach((kart) => {
    const aci = Number(kart.dataset.egim) || 5;
    kart.addEventListener('pointermove', (e) => {
      const r = kart.getBoundingClientRect();
      kart.style.setProperty('--egim-y', `${(((e.clientX - r.left) / r.width) * 2 - 1) * aci}deg`);
      kart.style.setProperty('--egim-x', `${-(((e.clientY - r.top) / r.height) * 2 - 1) * aci}deg`);
    });
    kart.addEventListener('pointerleave', () => { kart.style.removeProperty('--egim-x'); kart.style.removeProperty('--egim-y'); });
  });
}
