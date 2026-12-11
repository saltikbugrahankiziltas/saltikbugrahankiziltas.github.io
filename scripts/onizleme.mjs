// Testler için önizleme sunucusu. `astro preview` CLI'si yapay zekâ ajanı ortamında
// kendini arka plana alıyor; programatik API ön planda kalır.
import { preview } from 'astro';

const [outDir = 'dist', port = '4321'] = process.argv.slice(2);
await preview({ root: process.cwd(), outDir, server: { port: Number(port) }, logLevel: 'warn' });
