import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { yonSemasi, gunlukSemasi, cvSemasi } from './lib/sema';

// Testler örnek paylaşımlarla derlemek için GUNLUK_KAYNAK verir.
const gunlukKaynak = process.env.GUNLUK_KAYNAK ?? './src/content/gunluk';

const yonler = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/yonler' }),
  schema: yonSemasi,
});

const gunluk = defineCollection({
  loader: glob({ pattern: '**/*.md', base: gunlukKaynak }),
  schema: ({ image }) => gunlukSemasi(image),
});

const cv = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/cv' }),
  schema: cvSemasi,
});

export const collections = { yonler, gunluk, cv };
