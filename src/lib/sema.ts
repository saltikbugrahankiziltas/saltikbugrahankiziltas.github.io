import { z } from 'astro/zod';
import { YONLER } from './yonler';

const ALANLAR = YONLER.filter((y) => y !== 'hepsi') as [string, ...string[]];

export const IZIN_HATASI =
  'Fotoğraftaki kişilerden izin alındığını onaylamadan paylaşım yayınlanamaz.';

export const yonSemasi = z.object({
  yon: z.enum(YONLER as unknown as [string, ...string[]]),
  dil: z.enum(['tr', 'en']),
  alanAdi: z.string(),
  kisaOzet: z.string(),
  his: z.enum(['aktif', 'yeniye-acik', 'insan']).nullable(),
  girisBaslik: z.string(),
  girisAlt: z.string(),
  hakkimdaBaslik: z.string(),
  iletisimBaslik: z.string(),
  kartRol: z.string(),
  kartAlt: z.string(),
  taslak: z.boolean(),
});

// image: Astro'nun `image()` yardımcısı; testlerde z.string() geçirilir.
export function gunlukSemasi(image: () => z.ZodTypeAny) {
  return z.object({
    baslik: z.string().min(1),
    tarih: z.coerce.date(),
    alan: z.enum(ALANLAR),
    baslik_en: z.string().optional(),
    metin_en: z.string().optional(),
    fotograflar: z
      .array(z.object({ src: image(), alt: z.string().min(1) }))
      .max(4, { error: 'Bir paylaşımda en fazla 4 fotoğraf olabilir.' })
      .default([]),
    izin: z.literal(true, { error: IZIN_HATASI }),
    taslak: z.boolean().default(false),
  });
}

const kalem = z.object({
  baslik: z.string(),
  kurum: z.string(),
  tarih: z.string(),
  aciklama: z.string().optional(),
});

export const cvSemasi = z.object({
  deneyim: z.array(kalem),
  egitim: z.array(kalem),
  gonulluluk: z.array(kalem),
  sertifikalar: z.array(z.object({ ad: z.string(), kurum: z.string(), yil: z.string() })),
  diller: z.array(z.object({ dil: z.string(), seviye: z.string() })),
  taslak: z.boolean(),
});
