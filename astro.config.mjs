import { defineConfig } from 'astro/config';

// GitHub Pages siteyi /depo-adi/ altında yayınlar, bu klasör BASE_PATH ile gelir.
// Canlı adres tek yerden gelir: SITE_URL ya da Vercel'in verdiği üretim adresi.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL ?? (vercel ? `https://${vercel}` : 'http://localhost:4321');

/** api/ klasörünü canlıda Vercel çalıştırır. `npm run dev` sırasında aynı dosyayı bu eklenti çalıştırır. */
const yerelApi = {
  name: 'yerel-api',
  configureServer(sunucu) {
    const api = async (istek, cevap, sonraki) => {
      if (istek.url !== '/api/iletisim' || istek.method !== 'POST') return sonraki();
      const parcalar = [];
      for await (const parca of istek) parcalar.push(parca);
      const { POST } = await import('./api/iletisim.ts');
      const sonuc = await POST(new Request('http://localhost/api/iletisim', { method: 'POST', headers: { 'Content-Type': istek.headers['content-type'] ?? '' }, body: Buffer.concat(parcalar) }));
      cevap.writeHead(sonuc.status, { 'Content-Type': 'application/json' }).end(await sonuc.text());
    };
    // Astro'nun sondaki / denetiminden önce çalışması için listenin başına eklenir
    return () => { sunucu.middlewares.stack.unshift({ route: '', handle: api }); };
  },
};

export default defineConfig({
  site,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'always' },
  vite: { plugins: [yerelApi] },
});
