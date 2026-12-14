import { test, expect } from '@playwright/test';

test('yapışkan üst menü odaklanan öğeyi örtmez', async ({ page }) => {
  await page.goto('/');
  const p = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop));
  expect(p).toBeGreaterThanOrEqual(70);
});

test.describe('JavaScript kapalı', () => {
  test.use({ javaScriptEnabled: false });
  test('çalışmayan düğme görünmez, animasyon durur', async ({ page }) => {
    await page.goto('/alanlar/muhendis/');
    await expect(page.locator('#hareket-dugme')).toBeHidden();
    const anim = await page.locator('.imlec').first().evaluate((e) => getComputedStyle(e).animationName);
    expect(anim).toBe('none');
  });
});

test('JavaScript açıkken hareket düğmesi görünür', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#hareket-dugme')).toBeVisible();
});

test.describe('fikstür @fikstur', () => {
  test('günlük sayfası tüm fotoğrafları ve tam metni gösterir', async ({ page }) => {
    await page.goto('/gunluk/');
    const k = page.locator('.gunluk-kart[data-alan="genclik"]');
    await expect(k.locator('img')).toHaveCount(2);
    await expect(k).toContainText('SON-CUMLE');
    await expect(k).toContainText('C# kursu ve snake_case');
  });

  test('ana sayfa kartı devamına bağlanır', async ({ page }) => {
    await page.goto('/');
    const k = page.locator('.gunluk-kart[data-alan="genclik"]');
    await expect(k).not.toContainText('SON-CUMLE');
    const a = k.getByRole('link');
    await expect(a).toHaveAttribute('href', /^\/gunluk\/#/);
    await a.click();
    await expect(page.locator('.gunluk-kart[data-alan="genclik"]')).toContainText('SON-CUMLE');
  });
});
