import { test, expect } from '@playwright/test';

test('yapışkan üst menü odaklanan öğeyi örtmez', async ({ page }) => {
  await page.goto('/');
  const p = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop));
  expect(p).toBeGreaterThanOrEqual(70);
});

test.describe('JavaScript kapalı', () => {
  test.use({ javaScriptEnabled: false });
  test('çalışmayan düğme görünmez, animasyon durur', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#hareket-dugme')).toBeHidden();
    await expect(page.locator('#saat')).toBeHidden();
    await expect(page.locator('#tabela')).not.toHaveAttribute('tabindex', /.*/);
    await expect(page.locator('#tabela')).not.toHaveAttribute('role', /.*/);
    await expect(page.locator('#duduk')).toHaveAttribute('href', '#alanlar');
    const anim = await page.locator('.imlec').first().evaluate((e) => getComputedStyle(e).animationName);
    expect(anim).toBe('none');
  });
});

test('JavaScript açıkken tabela düğme olarak çalışır', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#tabela')).toHaveAttribute('role', 'button');
  await expect(page.locator('#hareket-dugme')).toBeVisible();
});

test.describe('fikstür @fikstur', () => {
  test('hepsini göster odağı günlük başlığına taşır', async ({ page }) => {
    await page.goto('/?yon=hakem');
    await page.locator('#filtre-bilgi button').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#gunluk-baslik')).toBeFocused();
  });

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
