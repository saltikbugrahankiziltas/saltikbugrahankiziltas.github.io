import type { Motif } from './yonler';

const A = 'var(--acc)';
const CIZGI = 'stroke="#fff" stroke-opacity=".1" stroke-width="2" fill="none"';

/** Hero arka planındaki süs çizimi; SVG içeriği (dış <svg> hariç). */
export function motifSvg(tur: Motif): string {
  switch (tur) {
    case 'saha':
      return `<rect x="4%" y="10%" width="92%" height="82%" ${CIZGI}/><line x1="50%" y1="10%" x2="50%" y2="92%" ${CIZGI}/><circle cx="50%" cy="51%" r="90" ${CIZGI}/><rect x="4%" y="35%" width="10%" height="32%" ${CIZGI}/><rect x="86%" y="35%" width="10%" height="32%" ${CIZGI}/>`;
    case 'yildiz':
      return Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return `<text x="${(78 + Math.cos(a) * 12).toFixed(2)}%" y="${(32 + Math.sin(a) * 20).toFixed(2)}%" fill="${A}" font-size="18" opacity=".55" text-anchor="middle">★</text>`;
      }).join('');
    case 'kod':
      return Array.from({ length: 40 }, (_, i) =>
        `<text x="${(i * 37) % 100}%" y="${8 + ((i * 53) % 85)}%" fill="${A}" font-family="monospace" font-size="13" opacity=".14">${['{ }', '01', '&lt;/&gt;', '=&gt;', 'fn()', '[]'][i % 6]}</text>`,
      ).join('');
    case 'pist':
      return `<line x1="62%" y1="100%" x2="96%" y2="0" stroke="#fff" stroke-opacity=".06" stroke-width="70"/><line x1="62%" y1="100%" x2="96%" y2="0" stroke="${A}" stroke-opacity=".4" stroke-dasharray="14 18" stroke-width="2"/><text x="90%" y="14%" font-size="30" opacity=".55">✈</text>`;
    case 'dugum': {
      const p = [[70, 12], [82, 20], [93, 10], [76, 34], [90, 38], [64, 26], [96, 26]];
      let s = '';
      p.forEach((q, i) => {
        p.slice(i + 1).forEach((r) => {
          if (Math.hypot(q[0] - r[0], q[1] - r[1]) < 20)
            s += `<line x1="${q[0]}%" y1="${q[1]}%" x2="${r[0]}%" y2="${r[1]}%" stroke="${A}" stroke-opacity=".3"/>`;
        });
        s += `<circle cx="${q[0]}%" cy="${q[1]}%" r="5" fill="${A}" opacity=".7"/>`;
      });
      return s;
    }
    default:
      return '';
  }
}
