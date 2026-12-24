// Alur utama situs: halaman tampil, filter, studi kasus, timeline → role, dan halaman CV.
import { test, expect } from '@playwright/test';

// Layar pembuka hanya tampil sekali per sesi; test lain melewatinya supaya cepat.
test.beforeEach(async ({ page }, info) => {
  if (!info.title.includes('loader')) await page.addInitScript(() => window.sessionStorage.setItem('evan:seen', '1'));
});

test('loader counts up once per session, then reveals the page', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.loader')).toBeVisible();
  await expect(page.locator('html')).toHaveClass(/is-ready/, { timeout: 6000 });
  await expect(page.locator('#loader-count')).toHaveText('100');
  await expect(page.locator('.loader')).toBeHidden();
  await expect(page.locator('h1')).toBeVisible();
  // kunjungan berikutnya di sesi yang sama: langsung ke halaman
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/no-loader/);
  await expect(page.locator('.loader')).toBeHidden();
});

test('home page renders its content without errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('response', (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText('Evan Suryadinata');
  await expect(page.locator('.work__list > li')).toHaveCount(9);
  await expect(page.locator('.clip')).toHaveCount(14);
  // potret termuat dan halaman tidak bisa digulir ke samping
  expect(await page.locator('.hero__portrait img').evaluate((img) => img.complete && img.naturalWidth > 0)).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await expect(page.locator('body')).not.toContainText(/TODO|coming soon/i);
  expect(errors).toEqual([]);
});

test('work filter narrows the list', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Software', exact: true }).click();
  await expect(page.locator('.work__list > li:visible')).toHaveCount(3);
  await expect(page.getByRole('button', { name: 'Software', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await expect(page.locator('.work__list > li:visible')).toHaveCount(9);
});

test('case study opens from the list, moves to the next case and closes', async ({ page }) => {
  await page.goto('/');
  await page.locator('.work__row').first().click();
  const dialog = page.locator('dialog.case[open]');
  await expect(dialog.getByRole('heading', { level: 2 })).toHaveText('Youthentic Perfume');
  await expect(page).toHaveURL(/#case-youthentic$/);
  await dialog.locator('.case__nav a').last().click();
  await expect(page.locator('dialog.case[open]').getByRole('heading', { level: 2 })).toHaveText('Stimuler');
  await expect(page.locator('dialog.case[open]')).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog.case[open]')).toHaveCount(0);
  await expect(page).not.toHaveURL(/#case-/);
});

test('a direct link opens its case study, and a result links to its proof', async ({ page }) => {
  await page.goto('/#case-natashagan');
  await expect(page.locator('dialog.case[open]').getByRole('heading', { level: 2 })).toHaveText('Natasha Gan');
  await expect(page.locator('dialog.case[open] .case__gallery img')).toHaveCount(3);
  await page.locator('dialog.case[open] .case__close').click();
  await page.locator('.results__item').first().click();
  await expect(page.locator('dialog.case[open]').getByRole('heading', { level: 2 })).toHaveText('Stimuler');
});

test('moving across the timeline reports the roles active in that month', async ({ page, isMobile }) => {
  test.skip(isMobile, 'fitur kursor: hanya di perangkat dengan hover');
  await page.goto('/');
  const readout = page.locator('.tl__readout');
  await expect(readout).toHaveText(/Today\s*3 roles active/);
  await page.locator('#timeline').scrollIntoViewIfNeeded();
  // Feb 2026 = bulan tersibuk: 8 role berjalan bersamaan
  const first = Number(await page.locator('.tl__inner').getAttribute('data-first'));
  const cols = Number(await page.locator('.tl__inner').getAttribute('data-cols'));
  const box = await page.locator('.tl__months').boundingBox();
  await page.mouse.move(box.x + ((2026 * 12 + 1 - first + 0.5) / cols) * box.width, box.y + box.height + 40);
  await expect(readout).toHaveText(/Feb 2026\s*8 roles active/);
  await expect(page.locator('.clip.is-active')).toHaveCount(8);
  await page.mouse.move(5, 5);
  await expect(readout).toHaveText(/Today/);
});

test('hovering a project shows its preview', async ({ page, isMobile }) => {
  test.skip(isMobile, 'panel pratinjau hanya ada di layar lebar');
  await page.goto('/');
  await page.locator('.work__row[data-slug="natashagan"]').hover();
  await expect(page.locator('.work__pane.is-on')).toHaveAttribute('data-pane', 'natashagan');
  await expect(page.locator('.work__pane.is-on')).toContainText('453K views');
  await page.getByRole('button', { name: 'Software', exact: true }).click();
  await expect(page.locator('.work__pane.is-on')).toHaveAttribute('data-pane', 'fair-price-finder');
});

test('"Hiring for" tailors services, work list and CV, also from a shared link', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.services__track.is-on')).toContainText('Live commerce operations');
  await expect(page.locator('.hero__cta [data-cv]')).toHaveAttribute('href', /CV-Marketing\.pdf$/);
  await page.getByRole('button', { name: 'Software and AI' }).click();
  await expect(page.locator('.services__track.is-on')).toContainText('Machine learning');
  await expect(page.locator('.work__list > li:visible')).toHaveCount(3);
  await expect(page.locator('.hero__cta [data-cv]')).toHaveAttribute('href', /CV-Tech\.pdf$/);
  await page.goto('/?for=tech');
  await expect(page.locator('.services__track.is-on')).toContainText('Machine learning');
  // PDF yang ditautkan benar-benar ada
  expect((await page.request.get('/files/cv/Evan-Suryadinata-CV-Tech.pdf')).headers()['content-type']).toContain('pdf');
});

test('contact offers copy, Gmail and CV download, and shows no WhatsApp', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {});
  await page.goto('/');
  const contact = page.locator('#contact');
  await expect(page.locator('body')).not.toContainText(/WhatsApp|\+62|ready-made message/);
  await expect(page.locator('a[href*="wa.me"]')).toHaveCount(0);
  await expect(contact.getByRole('link', { name: 'Write in Gmail' })).toHaveAttribute('href', /mail\.google\.com\/mail\/\?view=cm.*to=evansspersonal%40gmail\.com/);
  await expect(contact.getByRole('link', { name: 'Download CV' })).toHaveAttribute('href', /CV-Marketing\.pdf$/);
  await expect(contact.locator('.contact__channels a')).toHaveCount(3);
  await contact.getByRole('button', { name: 'Copy address' }).click();
  await expect(contact.getByRole('button', { name: /Copied|Select the address/ })).toBeVisible();
  await expect(page.locator('.footer__nav a')).toHaveCount(7);
});

test('section menu on small screens jumps to a section and closes', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'menu tarik-turun hanya ada di layar sempit');
  await page.goto('/');
  await page.locator('.top__menu summary').click();
  await page.locator('.top__menu nav a[href="#experience"]').click();
  await expect(page.locator('.top__menu')).not.toHaveAttribute('open', '');
  await expect(page.locator('#experience h2')).toBeInViewport();
});

test('Fair Price Finder is presented as live, with links to the site', async ({ page }) => {
  await page.goto('/?for=tech');
  const feature = page.locator('.feature.is-on');
  await expect(feature).toContainText('Fair Price Finder');
  await expect(feature.getByRole('link', { name: 'Open the live site' })).toHaveAttribute('href', 'https://fair-price-finder.vercel.app');
  await expect(page.locator('.work__row[data-slug="fair-price-finder"] .live-tag')).toBeVisible();
  await page.goto('/#case-fair-price-finder');
  const dialog = page.locator('dialog.case[open]');
  await expect(dialog).toContainText('AI Engineer in a team of six');
  await expect(dialog.getByRole('link', { name: 'Open the live site' })).toBeVisible();
  await expect(dialog.locator('.case__gallery img')).toHaveCount(3);
});

test('evidence frames keep their proportions and are never enlarged', async ({ page }) => {
  await page.goto('/');
  await page.locator('#evidence').scrollIntoViewIfNeeded();
  const frames = page.locator('.frame img');
  await expect(frames).toHaveCount(19);
  const bad = await frames.evaluateAll((imgs) => imgs.map((img) => {
    const r = img.getBoundingClientRect(), w = Number(img.getAttribute('width')), h = Number(img.getAttribute('height'));
    const stretched = Math.abs(r.width / r.height - w / h) > 0.02; // rasio berubah = gambar ditarik
    return (stretched || r.width > w + 1) ? `${img.getAttribute('src')} ${Math.round(r.width)}x${Math.round(r.height)} vs ${w}x${h}` : null;
  }).filter(Boolean));
  expect(bad).toEqual([]);
});

test('a timeline bar opens the role it stands for', async ({ page }) => {
  await page.goto('/');
  const role = page.locator('#role-youthentic');
  await expect(role).not.toHaveAttribute('open', '');
  // di layar sempit timeline digulir ke bulan terbaru, jadi klik lewat DOM
  await page.locator('.clip[href="#role-youthentic"]').evaluate((a) => a.click());
  await expect(role).toHaveAttribute('open', '');
  await expect(role).toContainText('Grew sales 30% within two months');
  await expect(role).toBeInViewport();
});

test('CV page fits one A4 page and switches version', async ({ page }) => {
  await page.goto('/cv');
  const sheet = page.locator('#sheet');
  await expect(sheet.locator('h1')).toHaveText('Evan Suryadinata S');
  await expect(sheet).toContainText('Content Strategist & Video Editor');
  // muat satu halaman: tinggi isi tidak melebihi area cetak A4 (297 mm - margin 22 mm)
  const fits = await page.evaluate(() => {
    const probe = document.createElement('div');
    probe.className = 'sheet cvs probe';
    probe.style.fontSize = document.querySelector('#sheet').style.fontSize;
    probe.innerHTML = document.querySelector('#sheet').innerHTML;
    document.body.appendChild(probe);
    const ok = probe.scrollHeight <= ((297 - 22) * 96) / 25.4;
    probe.remove();
    return ok;
  });
  expect(fits).toBe(true);
  await page.getByRole('button', { name: 'Tech' }).click();
  await expect(sheet).toContainText('Web Development & Machine Learning Projects');
  await expect(page).toHaveTitle('Evan-Suryadinata-CV-Tech');
  // unduhan langsung mengikuti versi yang dipilih
  await expect(page.getByRole('link', { name: 'Download PDF' })).toHaveAttribute('href', '/files/cv/Evan-Suryadinata-CV-Tech.pdf');
  await expect(page.getByRole('button', { name: 'Print' })).toBeVisible();
});
