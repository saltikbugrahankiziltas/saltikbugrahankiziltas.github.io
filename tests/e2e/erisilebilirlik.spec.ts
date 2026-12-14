import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';


async function tara(page: Page) {
  // Renk geçişleri bitmeden ölçmemek için hareketi durdur.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
  return r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
}

test('axe: ana sayfa', async ({ page }) => {
  await page.goto('/');
  expect(await tara(page)).toEqual([]);
});

for (const yol of ['/alanlar/hakem/', '/alanlar/genclik/', '/alanlar/muhendis/', '/alanlar/mihmandar/', '/alanlar/yz/', '/en/alanlar/mihmandar/', '/gunluk/', '/cv/', '/en/', '/en/cv/', '/en/alanlar/genclik/']) {
  test(`axe: ${yol}`, async ({ page }) => {
    await page.goto(yol);
    expect(await tara(page)).toEqual([]);
  });
}

test('meta etiketleri', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /^https:\/\/saltikbugrahankiziltas\.github\.io\/og\.png$/);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /Saltık/);
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', 'https://saltikbugrahankiziltas.github.io/en/');
  await expect(page.locator('link[rel="alternate"][hreflang="tr"]')).toHaveAttribute('href', 'https://saltikbugrahankiziltas.github.io/');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://saltikbugrahankiziltas.github.io/');
});

test('alan sayfası meta', async ({ page }) => {
  await page.goto('/en/alanlar/hakem/');
  await expect(page.locator('link[rel="alternate"][hreflang="tr"]')).toHaveAttribute('href', 'https://saltikbugrahankiziltas.github.io/alanlar/hakem/');
});

test.describe('paylaşımlı sayfalar @fikstur', () => {
  for (const yol of ['/', '/gunluk/', '/en/gunluk/', '/alanlar/yz/']) {
    test(`axe: ${yol}`, async ({ page }) => {
      await page.goto(yol);
      expect(await tara(page)).toEqual([]);
    });
  }
});
