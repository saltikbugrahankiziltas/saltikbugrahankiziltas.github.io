import { test, expect } from '@playwright/test';

const acc = (page) => page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--murekkep').trim());

test('hakem seçilince site değişir', async ({ page }) => {
  await page.goto('/');
  await page.locator('a.yon-dugme[data-yon="hakem"]').click();
  await expect(page.locator('html')).toHaveAttribute('data-yon', 'hakem');
  await expect(page).toHaveURL(/\?yon=hakem$/);
  await expect(page.locator('#kart-rol')).toContainText('HAKEM');
  await expect(page.locator('#giris-baslik')).toContainText('düdük');
  await expect(page.locator('a.yon-dugme[data-yon="hakem"]')).toHaveAttribute('aria-current', 'true');
  await expect(page.locator('a.yon-dugme[data-yon="hepsi"]')).not.toHaveAttribute('aria-current', 'true');
  expect(await acc(page)).toBe('#14633c');
  await expect(page.locator('#giren')).toHaveText('1');
  await expect(page.locator('#cikan')).toHaveText('∞');
  await expect(page.locator('#gorev-bag')).toHaveAttribute('href', '/alanlar/hakem/');
});

test('alan kartı kendi sayfasına gider', async ({ page }) => {
  await page.goto('/');
  await page.locator('a.alan[data-yon="genclik"]').click();
  await expect(page).toHaveURL(/\/alanlar\/genclik\/$/);
  await expect(page.locator('html')).toHaveAttribute('data-yon', 'genclik');
});

test('adres parametresiyle açılış', async ({ page }) => {
  await page.goto('/?yon=YZ');
  await expect(page.locator('html')).toHaveAttribute('data-yon', 'yz');
  await expect(page.locator('#giren')).toHaveText('5');
});

test('geçersiz parametre hepsi', async ({ page }) => {
  await page.goto('/?yon=xyz');
  await expect(page.locator('html')).toHaveAttribute('data-yon', 'hepsi');
});

test('hepsi parametreyi siler', async ({ page }) => {
  await page.goto('/?yon=hakem');
  await page.locator('a.yon-dugme[data-yon="hepsi"]').click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator('html')).toHaveAttribute('data-yon', 'hepsi');
});

test('klavyeyle oyuncu değişikliği tabelası', async ({ page }) => {
  await page.goto('/');
  await page.locator('#tabela').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-yon', 'hakem');
  await page.keyboard.press(' ');
  await expect(page.locator('html')).toHaveAttribute('data-yon', 'genclik');
});

test('tabela döngüsel', async ({ page }) => {
  await page.goto('/?yon=yz');
  await page.locator('#tabela').click();
  await expect(page.locator('html')).toHaveAttribute('data-yon', 'hepsi');
});

test('boş yönde günlük mesajı', async ({ page }) => {
  await page.goto('/?yon=muhendis');
  await expect(page.locator('#gunluk-bos')).toBeVisible();
  await expect(page.locator('#su-siralar')).toBeHidden();
});

test('hareketi durdur', async ({ page }) => {
  await page.goto('/');
  const d = page.getByRole('button', { name: /hareketi durdur/i });
  await d.click();
  await expect(page.locator('html')).toHaveAttribute('data-hareket', 'durdu');
  await expect(page.getByRole('button', { name: /hareketi başlat/i })).toBeVisible();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-hareket', 'durdu');
});

test('yazan satır hepsi yönünde döner, yönde sabit', async ({ page }) => {
  await page.goto('/?yon=mihmandar');
  await expect(page.locator('#rol')).toHaveText('mihmandarım');
});

test.describe('fikstür @fikstur', () => {
  test('hakem filtresi yalnız hakem kartını gösterir', async ({ page }) => {
    await page.goto('/?yon=hakem');
    await expect(page.locator('.gunluk-kart:visible')).toHaveCount(1);
    await expect(page.locator('.gunluk-kart[data-alan="hakem"]')).toBeVisible();
    await expect(page.locator('#filtre-bilgi')).toBeVisible();
    await expect(page.locator('#gunluk-bos')).toBeHidden();
    await expect(page.locator('#su-siralar')).toContainText('Örnek hakem paylaşımı');
  });
  test('hepsini göster', async ({ page }) => {
    await page.goto('/?yon=hakem');
    await page.locator('#filtre-bilgi button').click();
    await expect(page.locator('html')).toHaveAttribute('data-yon', 'hepsi');
    await expect(page.locator('.gunluk-kart:visible')).toHaveCount(3);
    await expect(page.locator('#filtre-bilgi')).toBeHidden();
  });
  test('yz yönünde şu sıralar yz paylaşımı', async ({ page }) => {
    await page.goto('/?yon=yz');
    await expect(page.locator('#su-siralar')).toContainText('Örnek yapay zekâ paylaşımı');
  });
});
