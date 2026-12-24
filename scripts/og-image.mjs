// Membuat gambar pratinjau tautan (public/images/og.jpg, 1200x630) dari bagian atas situs yang sudah di-build,
// dan ikon PNG dari public/favicon.svg. Pakai: npm run og   (butuh: npx playwright install chromium)
import { readFileSync } from 'node:fs';
import { preview } from 'vite';
import { chromium } from '@playwright/test';

const server = await preview({ preview: { port: 4175, strictPort: true } });
const browser = await chromium.launch();

const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto('http://localhost:4175/', { waitUntil: 'networkidle' });
await page.addStyleTag({ content: '.top { display: none } .hero { min-height: 630px; padding-top: 0; align-items: end } .hero__text { align-self: center; padding-bottom: 0 } .hero__cta { display: none } .hero__portrait { max-width: 23rem }' });
await page.screenshot({ path: 'public/images/og.jpg', type: 'jpeg', quality: 88 });

const svg = readFileSync('public/favicon.svg', 'utf8');
for (const [file, size] of [['icon-512.png', 512], ['icon-192.png', 192], ['apple-touch-icon.png', 180]]) {
  const icon = await browser.newPage({ viewport: { width: size, height: size } });
  await icon.setContent(`<style>body{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`);
  await icon.screenshot({ path: `public/icons/${file}`, omitBackground: true });
}

await browser.close();
await server.close();
console.log('Dibuat: public/images/og.jpg dan public/icons/*.png');
