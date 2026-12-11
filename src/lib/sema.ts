import { z } from 'astro/zod';
import { YONLER } from './yonler';

const ALANLAR = YONLER.filter((y) => y !== 'hepsi') as [string, ...string[]];

export const IZIN_HATASI =
  'Fotoğraftaki kişilerden izin alındığını onaylamadan paylaşım yayınlanamaz.';

const BASLIK_HATASI = 'Başlık boş olamaz.';
const ALT_HATASI = 'Her fotoğrafa "Fotoğrafta ne var?" kısmına kısa bir açıklama yazılmalı.';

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
    baslik: z.string({ error: BASLIK_HATASI }).trim().min(1, { error: BASLIK_HATASI }),
    tarih: z.coerce.date({ error: 'Tarih geçersiz; YYYY-AA-GG biçiminde olmalı (ör. 2026-12-11).' }),
    alan: z.enum(ALANLAR, { error: `Alan şunlardan biri olmalı: ${ALANLAR.join(', ')}.` }),
    baslik_en: z.string({ error: 'İngilizce başlık metin olmalı.' }).optional(),
    metin_en: z.string({ error: 'İngilizce metin, metin olmalı.' }).optional(),
    fotograflar: z
      .array(
        z.object({
          src: image(),
          alt: z.string({ error: ALT_HATASI }).trim().min(1, { error: ALT_HATASI }),
        }),
      )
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
