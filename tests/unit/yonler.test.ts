import { test, expect } from 'vitest';
import { yonuCoz, TEMA, YONLER, KAGIT, kontrast, temaCss } from '../../src/lib/yonler';

test('yonuCoz', () => {
  expect(yonuCoz('hakem')).toBe('hakem');
  expect(yonuCoz(' HAKEM ')).toBe('hakem');
  expect(yonuCoz('xyz')).toBe('hepsi');
  expect(yonuCoz('')).toBe('hepsi');
  expect(yonuCoz(null)).toBe('hepsi');
  expect(yonuCoz(undefined)).toBe('hepsi');
});

test('yön sırası', () => {
  expect(YONLER).toEqual(['hepsi', 'hakem', 'genclik', 'muhendis', 'mihmandar', 'yz']);
});

test('ana sayfa kâğıdı ve marka mürekkebi', () => {
  expect(KAGIT).toBe('#f3ecdc');
  expect(TEMA.hepsi).toMatchObject({ zemin: KAGIT, murekkep: '#1D3F6B', no: '∞' });
});

test('forma numaraları 1–5', () => {
  expect(YONLER.slice(1).map((y) => TEMA[y].no)).toEqual(['1', '2', '3', '4', '5']);
});

test('kontrast hesabı', () => {
  expect(kontrast('#000000', '#ffffff')).toBeCloseTo(21, 0);
  expect(kontrast('#ffffff', '#ffffff')).toBeCloseTo(1, 5);
});

test('temaCss değişkenleri', () => {
  expect(temaCss('hakem')).toContain('--murekkep:#14633c');
  expect(temaCss('genclik')).toContain('--zemin:#0b2a8a');
});

test.each(YONLER)('%s görevinde kontrast AA', (y) => {
  const t = TEMA[y];
  // Görev sayfası: metin ve vurgu kendi zemininde okunur.
  expect(kontrast(t.metin, t.zemin)).toBeGreaterThanOrEqual(4.5);
  expect(kontrast(t.vurgu, t.zemin)).toBeGreaterThanOrEqual(4.5);
  // Ana sayfa: görevin mürekkebi krem kâğıtta okunur; üstüne beyaz yazı yazılabilir.
  expect(kontrast(t.murekkep, KAGIT)).toBeGreaterThanOrEqual(4.5);
  expect(kontrast('#ffffff', t.murekkep)).toBeGreaterThanOrEqual(4.5);
});
