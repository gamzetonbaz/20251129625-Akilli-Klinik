import type { APIRoute } from 'astro';
import { mutlak } from '../data/site';
import { metin, yollar, doktorYolu, type Sayfa } from '../i18n';
import { doktorlar } from '../data/doktorlar';

/** Yapay zekâ arama motorları için sitenin kısa özeti (llmstxt.org biçimi) */
export const GET: APIRoute = () => {
  const m = metin('tr');
  const bag = (ad: string, yol: string, not: string) => `- [${ad}](${mutlak(yol)}): ${not}`;
  const sayfalar: [Sayfa, string, string][] = [
    ['ana', 'Ana sayfa', m.ana.aciklama], ['randevu', m.randevu.h1, m.randevu.aciklama], ['doktorlar', m.doktorlar.h1, m.doktorlar.aciklama],
    ['branslar', m.branslar.h1, m.branslar.aciklama], ['gorusme', m.gorusme.h1, m.gorusme.aciklama], ['sonuclar', m.sonuclar.h1, m.sonuclar.aciklama],
    ['giris', m.girisSayfa.giris, m.girisSayfa.aciklama], ['kurumsal', m.kurumsal.h1, m.kurumsal.aciklama], ['iletisim', m.iletisim.h1, m.iletisim.aciklama],
  ];
  return new Response(`# ${m.site}

> ${m.kurumsal.giris} Web Tasarımının Temelleri dersi için hazırlanmış bir öğrenci projesidir; doktorlar, hastalar ve değerler gerçek değildir.

Site Türkçe ve İngilizcedir. İngilizce sayfalar /en/ altındadır.

## Sayfalar

${sayfalar.map(([s, ad, not]) => bag(ad, yollar[s].tr, not)).join('\n')}

## Doktorlar

${doktorlar.map((d) => bag(d.ad, doktorYolu(d.id, 'tr'), `${d.unvan.tr}. ${d.tanitim.tr}`)).join('\n')}

## English

${bag('Home', yollar.ana.en, metin('en').ana.aciklama)}
${bag('Book a visit', yollar.randevu.en, metin('en').randevu.aciklama)}
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
