import { test, expect } from '@playwright/test';

test('alan sayfası kendi temasıyla açılır', async ({ page }) => {
  await page.goto('/alanlar/genclik/');
  await expect(page.locator('html')).toHaveAttribute('data-yon', 'genclik');
  await expect(page.locator('.yazan')).toContainText('Erasmus+');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('sınır');
  await expect(page.locator('#motif text').first()).toBeAttached();
  await expect(page.locator('#gunluk-bos')).toBeVisible();
  await expect(page.locator('a.alan')).toHaveCount(4);
});

test('bilinmeyen alan 404', async ({ page }) => {
  expect((await page.goto('/alanlar/xyz/'))?.status()).toBe(404);
});

test('hepsi bir alan sayfası değil', async ({ page }) => {
  expect((await page.goto('/alanlar/hepsi/'))?.status()).toBe(404);
});

test('cv bölümleri', async ({ page }) => {
  await page.goto('/cv/');
  for (const b of ['Deneyim', 'Eğitim', 'Gönüllülük', 'Sertifikalar', 'Diller'])
    await expect(page.getByRole('heading', { name: b })).toBeVisible();
  await expect(page.locator('.taslak-rozeti').first()).toBeVisible();
});

test('en cv bölümleri', async ({ page }) => {
  await page.goto('/en/cv/');
  await expect(page.getByRole('heading', { name: 'Experience' })).toBeVisible();
});

test('boş günlük sayfası', async ({ page }) => {
  await page.goto('/gunluk/');
  await expect(page.locator('#gunluk-bos')).toBeVisible();
});

test('dil bağlantısı karşılığa gider', async ({ page }) => {
  await page.goto('/alanlar/hakem/');
  await page.getByRole('link', { name: /^EN/ }).click();
  await expect(page).toHaveURL(/\/en\/alanlar\/hakem\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test.describe('fikstür @fikstur', () => {
  test('en günlükte çevirisiz paylaşım', async ({ page }) => {
    await page.goto('/en/gunluk/');
    const k = page.locator('.gunluk-kart[data-alan="hakem"]');
    await expect(k.getByText('(Turkish)')).toBeVisible();
    await expect(k.locator('h3')).toHaveAttribute('lang', 'tr');
    await expect(k.locator('.meta')).not.toHaveAttribute('lang', /.*/);
    const y = page.locator('.gunluk-kart[data-alan="yz"]');
    await expect(y).toContainText('Sample AI post');
    await expect(y.locator('[lang="tr"]')).toHaveCount(0);
  });
  test('günlük sayfası alan süzgeci', async ({ page }) => {
    await page.goto('/gunluk/?alan=yz');
    await expect(page.locator('.gunluk-kart:visible')).toHaveCount(1);
    await expect(page.locator('.gunluk-kart[data-alan="yz"]')).toBeVisible();
  });
  test('alan sayfası kendi paylaşımlarını listeler', async ({ page }) => {
    await page.goto('/alanlar/hakem/');
    await expect(page.locator('.gunluk-kart')).toHaveCount(1);
    await expect(page.locator('#gunluk-bos')).toHaveCount(0);
  });
});
