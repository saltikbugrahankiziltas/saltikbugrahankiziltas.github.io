import { test, expect } from '@playwright/test';

// Her görevin kendi tasarım dünyası: zemin rengi ve imza öğesi.
const DUNYALAR = [
  { yon: 'hakem', zemin: 'rgb(243, 236, 220)', imza: '.g-hakem .form' },
  { yon: 'genclik', zemin: 'rgb(11, 42, 138)', imza: '.bilet' },
  { yon: 'muhendis', zemin: 'rgb(11, 15, 20)', imza: '.pencere pre' },
  { yon: 'mihmandar', zemin: 'rgb(21, 24, 29)', imza: '.pano' },
  { yon: 'yz', zemin: 'rgb(246, 242, 255)', imza: '.sohbet' },
];
for (const d of DUNYALAR) {
  test(`${d.yon} sayfası kendi tasarımıyla açılır`, async ({ page }) => {
    await page.goto(`/alanlar/${d.yon}/`);
    await expect(page.locator(d.imza)).toBeVisible();
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe(d.zemin);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.locator('#iletisim')).toBeVisible();
  });
}

test('mihmandar tabelası ekran okuyucuya düz metin verir', async ({ page }) => {
  await page.goto('/alanlar/mihmandar/');
  await expect(page.locator('.pano .sr .gizli').first()).toHaveText('Yabancı hakem: Karşılandı');
  await expect(page.locator('.pano .flap').first()).toHaveAttribute('aria-hidden', 'true');
});

test('maç saati kaydırdıkça ilerler', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#dk')).toHaveText('00:00');
  await expect(page.locator('#devre')).toHaveText('BAŞLAMA');
  await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
  await expect(page.locator('#dk')).toHaveText('90+');
  await expect(page.locator('#devre')).toHaveText('UZATMA');
});

test('en maç saati İngilizce', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.locator('#devre')).toHaveText('KICK-OFF');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('One match');
});

test('düdük kadroya götürür', async ({ page }) => {
  await page.goto('/');
  await page.locator('#duduk').click();
  await expect(page).toHaveURL(/#alanlar$/);
  await expect(page.locator('#duduk')).toHaveClass(/caliyor/);
});

test('yazı tipleri siteden yüklenir, dışarıdan değil', async ({ page }) => {
  const dis: string[] = [];
  page.on('request', (r) => { if (!r.url().startsWith('http://localhost')) dis.push(r.url()); });
  await page.goto('/alanlar/yz/');
  await page.waitForLoadState('networkidle');
  expect(dis).toEqual([]);
});
