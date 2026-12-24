// Membuat aset turunan dari situs yang sudah di-build: npm run assets
//   - public/files/cv/*.pdf      CV satu halaman (Marketing & Tech) untuk tombol "Download CV"
//   - public/images/og.jpg       gambar pratinjau tautan (1200x630)
//   - public/icons/*.png         ikon dari public/favicon.svg
// Jalankan ulang setiap kali isi CV, foto, atau tampilan pembuka berubah. Butuh: npx playwright install chromium
import { mkdirSync, readFileSync } from 'node:fs';
import { preview } from 'vite';
import { chromium } from '@playwright/test';
import { profile } from '../content/profile.js';
import { cvFile } from '../src/render-shared.js';

const server = await preview({ preview: { port: 4175, strictPort: true } });
const browser = await chromium.launch();
const site = 'http://localhost:4175';

mkdirSync('public/files/cv', { recursive: true });
for (const version of Object.keys(profile.cvVersions)) {
  const page = await browser.newPage();
  await page.goto(`${site}/cv${version === 'tech' ? '#tech' : ''}`, { waitUntil: 'networkidle' });
  await page.waitForSelector('#sheet h1');
  await page.pdf({ path: `public${cvFile(profile, version)}`, preferCSSPageSize: true });
  await page.close();
}

const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.addInitScript("sessionStorage.setItem('evan:seen', '1')"); // tanpa layar pembuka
await page.goto(`${site}/`, { waitUntil: 'networkidle' });
await page.addStyleTag({ content: '.top, .hero__cta, .results, #local-time { display: none } .hero__grid { min-height: 630px; padding-block: 0 } .hero__portrait { max-width: 21rem }' });
await page.waitForTimeout(1800); // animasi pembuka selesai
await page.screenshot({ path: 'public/images/og.jpg', type: 'jpeg', quality: 88 });

const svg = readFileSync('public/favicon.svg', 'utf8');
for (const [file, size] of [['icon-512.png', 512], ['icon-192.png', 192], ['apple-touch-icon.png', 180]]) {
  const icon = await browser.newPage({ viewport: { width: size, height: size } });
  await icon.setContent(`<style>body{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`);
  await icon.screenshot({ path: `public/icons/${file}`, omitBackground: true });
}

await browser.close();
await server.close();
console.log('Dibuat: public/files/cv/*.pdf, public/images/og.jpg, public/icons/*.png');
