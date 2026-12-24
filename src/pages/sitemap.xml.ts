import type { APIRoute } from 'astro';
import { mutlak } from '../data/site';
import { yollar, doktorYolu } from '../i18n';
import { doktorlar } from '../data/doktorlar';

export const GET: APIRoute = () => {
  const ciftler = [...Object.entries(yollar).filter(([ad]) => ad !== 'yonetim').map(([, y]) => y), ...doktorlar.map((d) => ({ tr: doktorYolu(d.id, 'tr'), en: doktorYolu(d.id, 'en') }))];
  const urller = ciftler.flatMap((c) => (['tr', 'en'] as const).map((dil) => `  <url>
    <loc>${mutlak(c[dil])}</loc>
    <xhtml:link rel="alternate" hreflang="tr" href="${mutlak(c.tr)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${mutlak(c.en)}"/>
  </url>`));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urller.join('\n')}
</urlset>
`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
