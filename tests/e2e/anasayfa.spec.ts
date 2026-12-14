import { test, expect } from '@playwright/test';

const GOREVLER = ['hakem', 'genclik', 'muhendis', 'mihmandar', 'yz'];

test('ana sayfa sade karşılama ile açılır', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-yon', 'hepsi');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Selam, ben Saltık.');
  await expect(page.locator('a.alan')).toHaveCount(5);
  // Hakem sayfasının öğeleri ana sayfada yok.
  await expect(page.locator('.form, .form-ust, #tabela, #duduk, #saat, .saha')).toHaveCount(0);
});

test('ana sayfa hakem sayfasından farklı zemin ve yazı tipi kullanır', async ({ page }) => {
  const oku = () => page.evaluate(() => ({
    zemin: getComputedStyle(document.body).backgroundColor,
    yazi: getComputedStyle(document.querySelector('h1')!).fontFamily.split(',')[0],
  }));
  await page.goto('/');
  const ana = await oku();
  await page.goto('/alanlar/hakem/');
  const hakem = await oku();
  expect(ana.zemin).not.toBe(hakem.zemin);
  expect(ana.yazi).not.toBe(hakem.yazi);
});

for (const boyut of [{ width: 1280, height: 720 }, { width: 375, height: 667 }]) {
  test(`beş görev kapısı ilk ekranda görünür (${boyut.width}×${boyut.height})`, async ({ page }) => {
    await page.setViewportSize(boyut);
    await page.goto('/');
    for (const y of GOREVLER) {
      const kutu = await page.locator(`a.alan[data-yon="${y}"]`).boundingBox();
      expect(kutu!.y + kutu!.height, y).toBeLessThanOrEqual(boyut.height);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

test('kapıya tıklayınca görev sayfası açılır', async ({ page }) => {
  await page.goto('/');
  await page.locator('a.alan[data-yon="mihmandar"]').click();
  await expect(page).toHaveURL(/\/alanlar\/mihmandar\/$/);
  await expect(page.locator('.pano')).toBeVisible();
});

test('kapılar klavyeyle sırayla gezilir', async ({ page }) => {
  await page.goto('/');
  await page.locator('a.alan[data-yon="hakem"]').focus();
  await page.keyboard.press('Tab');
  await expect(page.locator('a.alan[data-yon="genclik"]')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/alanlar\/genclik\/$/);
});

test('alt bölüm sade: iletişim ve telif', async ({ page }) => {
  await page.goto('/');
  const alt = page.locator('footer#iletisim');
  await expect(alt.getByRole('heading', { level: 2 })).toContainText('kahvede');
  await expect(alt.locator('.telif')).toContainText('Saltık B. Kızıltaş');
  await expect(alt.locator('.dakika, .el')).toHaveCount(0);
  await expect(page.locator('#iletisim a[href=""]')).toHaveCount(0);
  expect(await alt.evaluate((e) => getComputedStyle(e).backgroundColor)).toBe('rgba(0, 0, 0, 0)');
});

test('boş günlük', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#gunluk-bos')).toBeVisible();
});

test('taslak rozeti görünür', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.taslak-rozeti').first()).toBeVisible();
});

test('en ana sayfa İngilizce metinlerle', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.locator('#giris-baslik')).toContainText("Hi, I'm");
  await expect(page.locator('a.alan[data-yon="hakem"]')).toHaveAttribute('href', '/en/alanlar/hakem/');
});

test('eski ?yon= adresi ana sayfayı bozmaz', async ({ page }) => {
  await page.goto('/?yon=hakem');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Selam, ben Saltık.');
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


test.describe('JS kapalı', () => {
  test.use({ javaScriptEnabled: false });
  test('kapılar gerçek bağlantı', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('a.alan[data-yon="hakem"]')).toHaveAttribute('href', '/alanlar/hakem/');
    await expect(page.locator('#hakkimda-govde')).not.toBeEmpty();
  });
});

test.describe('fikstür @fikstur', () => {
  test('ana sayfa son üç paylaşımı gösterir', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.gunluk-kart')).toHaveCount(3);
    await expect(page.locator('#gunlukten .devam a')).toHaveAttribute('href', '/gunluk/');
  });
});
