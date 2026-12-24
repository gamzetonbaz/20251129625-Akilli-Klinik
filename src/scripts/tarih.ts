/** Sayfa daha önceki bir günde derlendiyse kartlardaki "Yarın, 22 Aralık Salı" gibi yazıları bugüne göre yeniler. */
import type { Dil } from '../i18n';
import { BUGUN, gunYaz, type Yazim } from '../data/takvim';

const { lang, dataset } = document.documentElement;
if (dataset.bugun !== BUGUN) {
  document.querySelectorAll<HTMLElement>('[data-sira]').forEach((o) => {
    o.textContent = gunYaz(Number(o.dataset.sira), lang as Dil, o.dataset.yazim as Yazim);
  });
}
