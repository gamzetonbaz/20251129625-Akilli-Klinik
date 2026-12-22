import { defineConfig } from 'astro/config';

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
  // GitHub Pages siteyi /depo-adi/ altında yayınlar, bu klasör BASE_PATH ile gelir. Vercel'de ve yerelde kök kullanılır.
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'always' },
  vite: { plugins: [yerelApi] },
});
