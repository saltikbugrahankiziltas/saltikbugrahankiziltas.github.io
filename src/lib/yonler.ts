export type Yon = 'hepsi' | 'hakem' | 'genclik' | 'muhendis' | 'mihmandar' | 'yz';
export type Motif = 'yok' | 'saha' | 'yildiz' | 'kod' | 'pist' | 'dugum';

export interface Tema {
  bg1: string;
  bg2: string;
  bg3: string;
  acc: string;
  s1: string;
  s2: string;
  s3: string;
  motif: Motif;
  emoji: string;
}

export const YONLER: readonly Yon[] = ['hepsi', 'hakem', 'genclik', 'muhendis', 'mihmandar', 'yz'];

export const TEMA: Record<Yon, Tema> = {
  hepsi: { bg1: '#0e1a2e', bg2: '#1D3F6B', bg3: '#3a4f7a', acc: '#ffb867', s1: '#ffe0ad', s2: '#ffb867', s3: '#e8794a', motif: 'yok', emoji: '🌇' },
  hakem: { bg1: '#0b1a12', bg2: '#14382a', bg3: '#1f4d39', acc: '#ffd400', s1: '#fff3a6', s2: '#ffd400', s3: '#e0a800', motif: 'saha', emoji: '⚽' },
  genclik: { bg1: '#071a4a', bg2: '#0b3088', bg3: '#1546b0', acc: '#ffcc00', s1: '#fff2a8', s2: '#ffcc00', s3: '#f0a500', motif: 'yildiz', emoji: '🌍' },
  muhendis: { bg1: '#0b0f14', bg2: '#121b25', bg3: '#1b2734', acc: '#5cf2a0', s1: '#d6ffe9', s2: '#5cf2a0', s3: '#1f9e63', motif: 'kod', emoji: '💻' },
  mihmandar: { bg1: '#101a30', bg2: '#22365e', bg3: '#2f4a7c', acc: '#ffb867', s1: '#ffe9c7', s2: '#ffb867', s3: '#d9894a', motif: 'pist', emoji: '🤝' },
  yz: { bg1: '#140b2e', bg2: '#2a1460', bg3: '#3b1f80', acc: '#7df9ff', s1: '#e6fdff', s2: '#7df9ff', s3: '#6a4cff', motif: 'dugum', emoji: '✨' },
};

export function yonuCoz(deger: string | null | undefined): Yon {
  const d = (deger ?? '').trim().toLowerCase();
  return (YONLER as readonly string[]).includes(d) ? (d as Yon) : 'hepsi';
}

function parlaklik(hex: string): number {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(h.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function kontrast(on: string, arka: string): number {
  const [a, b] = [parlaklik(on), parlaklik(arka)].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
}

export function temaCss(yon: Yon): string {
  const t = TEMA[yon];
  return (['bg1', 'bg2', 'bg3', 'acc', 's1', 's2', 's3'] as const).map((k) => `--${k}:${t[k]}`).join(';');
}
