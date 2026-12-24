// Plugin Vite: mengisi index.html dari content/ (isi halaman + SEO), lalu menambahkan preload font,
// robots.txt dan sitemap.xml saat build.
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const CONTENT = ['profile', 'settings', 'experience', 'projects', 'skills', 'education', 'certificates', 'achievements', 'services'];
// diimpor ulang setiap kali (dengan ?t=) supaya suntingan konten langsung terlihat di mode dev
const fresh = (file) => import(`${pathToFileURL(resolve(file)).href}?t=${Date.now()}`);
const exists = (path) => existsSync(resolve('public', String(path).replace(/^\//, '')));
// Ukuran asli gambar WebP di public/ (dibaca dari header file), supaya gambar tidak pernah ditampilkan
// lebih besar dari aslinya dan tata letak tidak bergeser saat gambar dimuat.
const size = (path) => {
  if (!exists(path) || !/\.webp$/.test(path)) return null;
  const b = readFileSync(resolve('public', path.replace(/^\//, '')));
  const kind = b.toString('ascii', 12, 16);
  if (kind === 'VP8 ') return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
  if (kind === 'VP8L') { const n = b.readUInt32LE(21); return { w: (n & 0x3fff) + 1, h: ((n >>> 14) & 0x3fff) + 1 }; }
  if (kind === 'VP8X') return { w: b.readUIntLE(24, 3) + 1, h: b.readUIntLE(27, 3) + 1 };
  return null;
};

export function site() {
  let siteUrl = '';
  const fill = {
    name: 'site-content',
    configureServer(server) {
      server.watcher.add(resolve('content'));
      server.watcher.on('change', (file) => {
        if (/[\\/]content[\\/]|[\\/]src[\\/]render\.js$/.test(file)) server.ws.send({ type: 'full-reload' });
      });
    },
    transformIndexHtml: {
      order: 'pre',
      async handler(html) {
        const data = Object.assign({}, ...(await Promise.all(CONTENT.map((f) => fresh(`content/${f}.js`)))));
        const { profile, settings, education } = data;
        siteUrl = String(settings.siteUrl || '').replace(/\/$/, '');
        if (!html.includes('<!--site:body-->')) return html.replaceAll('%SITE_URL%', siteUrl).replaceAll('%NAME%', esc(profile.name));

        const { renderSite } = await fresh('src/render.js');
        const title = `${profile.name} | ${profile.role}`;
        const person = {
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: profile.fullName || profile.name,
          jobTitle: profile.role,
          ...(siteUrl && { url: siteUrl, image: `${siteUrl}${profile.photo}` }),
          email: `mailto:${profile.contacts.email}`,
          sameAs: [profile.contacts.linkedin, profile.contacts.github, profile.contacts.instagram].filter(Boolean),
          alumniOf: education[0]?.school,
          address: { '@type': 'PostalAddress', addressLocality: profile.location.split(',')[0], addressCountry: 'ID' },
        };
        const meta = `<title>${esc(title)}</title>
  <meta name="description" content="${esc(profile.intro)}" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(profile.intro)}" />
  <meta property="og:image" content="${siteUrl}/images/og.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  ${siteUrl ? `<link rel="canonical" href="${siteUrl}/" />\n  <meta property="og:url" content="${siteUrl}/" />` : ''}
  <script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`;
        return html.replace('<!--site:meta-->', meta).replace('<!--site:body-->', renderSite(data, { exists, size }));
      },
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n${siteUrl ? `Sitemap: ${siteUrl}/sitemap.xml\n` : ''}` });
      if (siteUrl) {
        const url = (path, priority) => `  <url><loc>${siteUrl}${path}</loc><changefreq>monthly</changefreq><priority>${priority}</priority></url>`;
        this.emitFile({
          type: 'asset', fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${url('/', '1.0')}\n${url('/cv', '0.8')}\n</urlset>\n`,
        });
      }
    },
  };
  // setelah bundling: font utama di-preload supaya teks tidak berganti bentuk setelah halaman tampil
  const head = {
    name: 'site-head',
    async transformIndexHtml(html, ctx) {
      const tags = [];
      const home = /index\.html$/.test(ctx.filename);
      // skrip kecil yang harus jalan sebelum halaman digambar (penanda JS aktif + keputusan layar pembuka)
      if (home) tags.push({ tag: 'script', attrs: { src: '/boot.js' }, injectTo: 'head-prepend' });
      // hanya halaman utama yang memakai Archivo (CV memakai Arial)
      const font = home && Object.keys(ctx.bundle || {}).find((f) => /archivo-latin-wdth-normal.*\.woff2$/.test(f));
      if (font) tags.push({ tag: 'link', attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${font}`, crossorigin: '' }, injectTo: 'head' });
      const { settings } = await fresh('content/settings.js');
      if (settings.vercelAnalytics) tags.push({ tag: 'script', attrs: { defer: true, src: '/_vercel/insights/script.js' }, injectTo: 'head' });
      return tags;
    },
  };
  return [fill, head];
}
