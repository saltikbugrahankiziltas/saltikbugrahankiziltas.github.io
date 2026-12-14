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

test('ana sayfa nötr, hakem sayfası krem kâğıt', () => {
  expect(TEMA.hepsi).toMatchObject({ zemin: '#fafaf7', vurgu: '#1D3F6B' });
  expect(TEMA.hakem.zemin).toBe(KAGIT);
  expect(TEMA.hepsi.zemin).not.toBe(TEMA.hakem.zemin);
});

test('forma numaraları 1–5', () => {
  expect(YONLER.slice(1).map((y) => TEMA[y].no)).toEqual(['1', '2', '3', '4', '5']);
});

test('kontrast hesabı', () => {
  expect(kontrast('#000000', '#ffffff')).toBeCloseTo(21, 0);
  expect(kontrast('#ffffff', '#ffffff')).toBeCloseTo(1, 5);
});

test('temaCss değişkenleri', () => {
  expect(temaCss('hakem')).toContain('--vurgu:#14633c');
  expect(temaCss('genclik')).toContain('--zemin:#0b2a8a');
});

test.each(YONLER)('%s görevinde kontrast AA', (y) => {
  const t = TEMA[y];
  // Metin ve vurgu kendi zemininde okunur (sayfada ve ana sayfadaki kapı kartında).
  expect(kontrast(t.metin, t.zemin)).toBeGreaterThanOrEqual(4.5);
  expect(kontrast(t.vurgu, t.zemin)).toBeGreaterThanOrEqual(4.5);
});
