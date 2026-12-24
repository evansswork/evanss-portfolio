// Alur utama situs: halaman tampil, filter, studi kasus, timeline → role, dan halaman CV.
import { test, expect } from '@playwright/test';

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
  await page.getByRole('button', { name: 'Software' }).click();
  await expect(page.locator('.work__list > li:visible')).toHaveCount(3);
  await expect(page.getByRole('button', { name: 'Software' })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'All' }).click();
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
  await page.getByRole('button', { name: 'Software' }).click();
  await expect(page.locator('.work__pane.is-on')).toHaveAttribute('data-pane', 'fair-price-finder');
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
  await expect(page.getByRole('button', { name: 'Save as PDF' })).toBeVisible();
});
