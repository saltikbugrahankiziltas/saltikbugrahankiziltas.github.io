import { test, expect } from 'vitest';
import { yonuCoz, TEMA, YONLER, kontrast, temaCss } from '../../src/lib/yonler';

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

test('hepsi taban renkleri', () => {
  expect(TEMA.hepsi).toMatchObject({ bg1: '#0e1a2e', bg2: '#1D3F6B', acc: '#ffb867' });
});

test('kontrast hesabı', () => {
  expect(kontrast('#000000', '#ffffff')).toBeCloseTo(21, 0);
  expect(kontrast('#ffffff', '#ffffff')).toBeCloseTo(1, 5);
});

test('temaCss değişkenleri', () => {
  expect(temaCss('hakem')).toContain('--acc:#ffd400');
  expect(temaCss('hepsi')).toContain('--bg1:#0e1a2e');
});

test.each(YONLER)('%s yönünde kontrast AA', (y) => {
  const t = TEMA[y];
  for (const arka of [t.bg1, t.bg2, t.bg3]) {
    expect(kontrast('#f5f1ea', arka)).toBeGreaterThanOrEqual(4.5);
    expect(kontrast(t.acc, arka)).toBeGreaterThanOrEqual(3);
  }
  expect(kontrast('#0e1a2e', t.acc)).toBeGreaterThanOrEqual(4.5);
});
