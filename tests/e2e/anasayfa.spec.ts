import { test, expect } from '@playwright/test';

test('bölümler ve hepsi metinleri', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-yon', 'hepsi');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Tek maç');
  await expect(page.locator('#giris-baslik')).toContainText('Saltık');
  for (const n of ["1'", "30'", "60'", "75'", '90+']) await expect(page.getByText(n, { exact: true })).toBeVisible();
  await expect(page.locator('a.alan')).toHaveCount(5);
  await expect(page.locator('a.yon-dugme')).toHaveCount(6);
});

test('boş günlük', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#gunluk-bos')).toBeVisible();
  await expect(page.locator('#su-siralar')).toBeHidden();
});

test('taslak rozeti görünür', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.taslak-rozeti').first()).toBeVisible();
});

test('boş iletişim bağlantısı gösterilmez', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#iletisim a[href=""]')).toHaveCount(0);
});

test('en ana sayfa İngilizce metinlerle', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.locator('#giris-baslik')).toContainText("Hi, I'm");
  await expect(page.locator('a.yon-dugme[data-yon="hakem"]')).toHaveAttribute('href', '/en/alanlar/hakem/');
});

test.describe('JS kapalı', () => {
  test.use({ javaScriptEnabled: false });
  test('yön düğmeleri gerçek bağlantı', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('a.yon-dugme[data-yon="hakem"]')).toHaveAttribute('href', '/alanlar/hakem/');
    await expect(page.locator('a.yon-dugme[data-yon="hepsi"]')).toHaveAttribute('href', '/');
    await expect(page.locator('#hakkimda-govde')).not.toBeEmpty();
  });
});
