import { test, expect } from 'vitest';
import { gunlukSirala, gunlukFiltrele, type GunlukOge } from '../../src/lib/gunluk';
import type { Yon } from '../../src/lib/yonler';

const o = (id: string, alan: Yon, tarih: string): GunlukOge => ({
  id, alan, tarih: new Date(tarih), baslik: id, ozet: '', dil: 'tr', ceviriYok: false,
});
const list = [o('a', 'hakem', '2026-12-01'), o('b', 'yz', '2026-12-05'), o('c', 'hakem', '2026-12-03'), o('d', 'genclik', '2026-11-01')];

test('sıralama yeniden eskiye', () => expect(gunlukSirala(list).map((x) => x.id)).toEqual(['b', 'c', 'a', 'd']));
test('sıralama girdiyi değiştirmez', () => {
  gunlukSirala(list);
  expect(list.map((x) => x.id)).toEqual(['a', 'b', 'c', 'd']);
});
test('hepsi + limit 3', () => expect(gunlukFiltrele(gunlukSirala(list), 'hepsi', 3).map((x) => x.id)).toEqual(['b', 'c', 'a']));
test('yöne göre', () => expect(gunlukFiltrele(list, 'hakem').map((x) => x.id)).toEqual(['a', 'c']));
test('boş', () => expect(gunlukFiltrele([], 'yz')).toEqual([]));
