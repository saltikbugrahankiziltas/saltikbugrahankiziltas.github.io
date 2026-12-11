import type { CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import type { Yon } from './yonler';

export interface GunlukOge {
  id: string;
  tarih: Date;
  alan: Yon;
  baslik: string;
  ozet: string;
  dil: 'tr' | 'en';
  ceviriYok: boolean;
  foto?: ImageMetadata;
  alt?: string;
}

export function gunlukSirala(oge: GunlukOge[]): GunlukOge[] {
  return [...oge].sort((a, b) => b.tarih.getTime() - a.tarih.getTime());
}

export function gunlukFiltrele(oge: GunlukOge[], yon: Yon, limit?: number): GunlukOge[] {
  const s = yon === 'hepsi' ? oge : oge.filter((o) => o.alan === yon);
  return limit === undefined ? s : s.slice(0, limit);
}

function duzMetin(md: string): string {
  return md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#*_>`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function kisalt(s: string, n = 180): string {
  return s.length <= n ? s : s.slice(0, n).replace(/\s+\S*$/, '') + '…';
}

export function gunlukDil(giris: CollectionEntry<'gunluk'>, dil: 'tr' | 'en'): GunlukOge {
  const d = giris.data;
  const enVar = dil === 'en' && Boolean(d.metin_en?.trim());
  const metin = enVar ? d.metin_en! : (giris.body ?? '');
  const ceviriYok = dil === 'en' && !enVar;
  return {
    id: giris.id,
    tarih: d.tarih,
    alan: d.alan as Yon,
    baslik: (enVar && d.baslik_en) || d.baslik,
    ozet: kisalt(duzMetin(metin)),
    dil: ceviriYok ? 'tr' : dil,
    ceviriYok,
    foto: d.fotograflar[0]?.src,
    alt: d.fotograflar[0]?.alt,
  };
}
