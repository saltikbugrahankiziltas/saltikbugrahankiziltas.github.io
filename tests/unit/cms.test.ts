import { test, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { z } from 'astro/zod';
import { gunlukSemasi } from '../../src/lib/sema';
import { YONLER } from '../../src/lib/yonler';

const cfg = parse(readFileSync('.pages.yml', 'utf8'));
const gunluk = cfg.content.find((c: { name: string }) => c.name === 'gunluk');
const alanAdlari = (gunluk.fields as { name: string }[]).map((f) => f.name).sort();

test('CMS alanları şemayla aynı', () => {
  const sema = Object.keys(gunlukSemasi(() => z.string()).shape);
  expect(alanAdlari).toEqual([...sema, 'body'].sort());
});

test('alan seçenekleri yönlerle aynı (hepsi hariç)', () => {
  const f = gunluk.fields.find((x: { name: string }) => x.name === 'alan');
  const degerler = f.options.values.map((v: { value: string }) => v.value);
  expect(degerler).toEqual(YONLER.filter((y) => y !== 'hepsi'));
});

test('izin zorunlu', () => {
  const f = gunluk.fields.find((x: { name: string }) => x.name === 'izin');
  expect(f.type).toBe('boolean');
  expect(f.required).toBe(true);
});

test('en fazla 4 fotoğraf', () => {
  const f = gunluk.fields.find((x: { name: string }) => x.name === 'fotograflar');
  expect(f.list.max).toBe(4);
});

test('günlük yolu içerik koleksiyonuyla aynı', () => {
  expect(gunluk.path).toBe('src/content/gunluk');
  expect(cfg.media.input).toBe('src/assets/gunluk');
});
