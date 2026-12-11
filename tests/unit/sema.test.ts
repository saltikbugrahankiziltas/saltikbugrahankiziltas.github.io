import { test, expect } from 'vitest';
import { z } from 'astro/zod';
import { gunlukSemasi, yonSemasi, cvSemasi } from '../../src/lib/sema';

const g = gunlukSemasi(() => z.string());
const gecerli = { baslik: 'x', tarih: '2026-12-11', alan: 'hakem', fotograflar: [], izin: true };

test('geçerli paylaşım', () => expect(g.safeParse(gecerli).success).toBe(true));

test('izin false reddedilir', () => {
  const r = g.safeParse({ ...gecerli, izin: false });
  expect(r.success).toBe(false);
  expect(JSON.stringify(r.error)).toContain('izin alındığını onaylamadan');
});

test('izin yoksa reddedilir', () => {
  const { izin, ...izinsiz } = gecerli;
  expect(g.safeParse(izinsiz).success).toBe(false);
});

test('5 fotoğraf reddedilir', () =>
  expect(g.safeParse({ ...gecerli, fotograflar: Array(5).fill({ src: 'a.jpg', alt: 'a' }) }).success).toBe(false));

test('4 fotoğraf kabul edilir', () =>
  expect(g.safeParse({ ...gecerli, fotograflar: Array(4).fill({ src: 'a.jpg', alt: 'a' }) }).success).toBe(true));

test('hepsi alanı reddedilir', () => expect(g.safeParse({ ...gecerli, alan: 'hepsi' }).success).toBe(false));

test('alt metinsiz fotoğraf reddedilir', () =>
  expect(g.safeParse({ ...gecerli, fotograflar: [{ src: 'a.jpg' }] }).success).toBe(false));

test('taslak varsayılan false', () => {
  const r = g.parse(gecerli);
  expect(r.taslak).toBe(false);
});

test('yön şeması', () => {
  const ok = {
    yon: 'hakem', dil: 'tr', alanAdi: 'Hakemlik', kisaOzet: 'x', his: 'aktif',
    girisBaslik: 'Sahada *düdük* bende.', girisAlt: 'x', hakkimdaBaslik: 'x', iletisimBaslik: 'x',
    kartRol: 'HAKEM', kartAlt: 'MATCH OFFICIAL', taslak: true,
  };
  expect(yonSemasi.safeParse(ok).success).toBe(true);
  expect(yonSemasi.safeParse({ ...ok, yon: 'xyz' }).success).toBe(false);
  expect(yonSemasi.safeParse({ ...ok, yon: 'hepsi', his: null }).success).toBe(true);
});

test('cv şeması', () => {
  const ok = { deneyim: [], egitim: [], gonulluluk: [], sertifikalar: [], diller: [], taslak: true };
  expect(cvSemasi.safeParse(ok).success).toBe(true);
  expect(cvSemasi.safeParse({ ...ok, diller: [{ dil: 'Türkçe' }] }).success).toBe(false);
});
