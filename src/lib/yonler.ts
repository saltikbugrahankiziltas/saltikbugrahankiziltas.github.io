export type Yon = 'hepsi' | 'hakem' | 'genclik' | 'muhendis' | 'mihmandar' | 'yz';

/** Her görevin kendi "dünyası": sayfanın zemini, metni ve vurgusu. */
export interface Tema {
  zemin: string;
  metin: string;
  vurgu: string;
  /** Forma numarası (kadrodaki sıra). */
  no: string;
}

export const YONLER: readonly Yon[] = ['hepsi', 'hakem', 'genclik', 'muhendis', 'mihmandar', 'yz'];

export const KAGIT = '#f3ecdc';

export const TEMA: Record<Yon, Tema> = {
  hepsi: { zemin: '#fafaf7', metin: '#14181f', vurgu: '#1D3F6B', no: '∞' },
  hakem: { zemin: KAGIT, metin: '#14233b', vurgu: '#14633c', no: '1' },
  genclik: { zemin: '#0b2a8a', metin: '#ffffff', vurgu: '#ffcc00', no: '2' },
  muhendis: { zemin: '#0b0f14', metin: '#d6e2f0', vurgu: '#5cf2a0', no: '3' },
  mihmandar: { zemin: '#15181d', metin: '#ffffff', vurgu: '#ffcd00', no: '4' },
  yz: { zemin: '#f6f2ff', metin: '#1e1638', vurgu: '#5b34c9', no: '5' },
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
  return (['zemin', 'metin', 'vurgu'] as const).map((k) => `--${k}:${t[k]}`).join(';');
}
