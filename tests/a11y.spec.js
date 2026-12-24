// Audit aksesibilitas otomatis (axe-core, aturan WCAG 2.1 A/AA) di halaman utama, dialog studi kasus dan CV.
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const scan = (page) => new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
const summary = (r) => r.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length}× ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);

test.beforeEach(async ({ page }) => { await page.addInitScript(() => window.sessionStorage.setItem('evan:seen', '1')); });

test('home page has no WCAG A/AA violations', async ({ page }) => {
  await page.goto('/');
  // semua role dibuka supaya isinya ikut diperiksa
  await page.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true; }));
  // gulir seluruh halaman supaya semua judul dan bar selesai digambar sebelum diperiksa
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += 400) { await page.evaluate((v) => window.scrollTo({ top: v, behavior: 'instant' }), y); await page.waitForTimeout(60); }
  await page.waitForTimeout(2500);
  expect(summary(await scan(page))).toEqual([]);
});

test('case study dialog has no WCAG A/AA violations', async ({ page }) => {
  await page.goto('/#case-youthentic');
  await expect(page.locator('dialog.case[open]')).toBeVisible();
  await page.waitForTimeout(400);
  expect(summary(await scan(page))).toEqual([]);
});

test('CV page has no WCAG A/AA violations', async ({ page }) => {
  await page.goto('/cv');
  await expect(page.locator('#sheet h1')).toBeVisible();
  expect(summary(await scan(page))).toEqual([]);
});
