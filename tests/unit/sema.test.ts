import { test, expect, describe } from 'vitest';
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

describe('Türkçe hata mesajları', () => {
  const s = gunlukSemasi(() => z.string());
  const iyi = { baslik: 'a', tarih: '2026-12-01', alan: 'hakem', izin: true, fotograflar: [] };
  const mesaj = (v: object) => {
    const r = s.safeParse({ ...iyi, ...v });
    expect(r.success).toBe(false);
    return r.error!.issues.map((i) => i.message).join(' | ');
  };
  test('bilinmeyen alan', () => expect(mesaj({ alan: 'Hakem' })).toMatch(/Alan şunlardan biri olmalı/));
  test('boş başlık', () => expect(mesaj({ baslik: '' })).toMatch(/Başlık boş olamaz/));
  test('eksik başlık', () => expect(mesaj({ baslik: undefined })).toMatch(/Başlık boş olamaz/));
  test('geçersiz tarih', () => expect(mesaj({ tarih: 'dün' })).toMatch(/Tarih geçersiz/));
  test('eksik fotoğraf açıklaması', () =>
    expect(mesaj({ fotograflar: [{ src: 'x.png' }] })).toMatch(/açıklama/));
});
