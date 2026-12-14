// Sunucu tarafı veri yardımcıları (astro:content kullanır; birim testlerinde içe aktarılmaz).
import { getCollection } from 'astro:content';
import { YONLER, TEMA, type Yon } from './yonler';
import { gunlukDil, gunlukSirala, type GunlukOge } from './gunluk';
import { t, vurgu, type Dil, type Anahtar } from './i18n';

export interface YonKaydi {
  yon: Yon;
  alanAdi: string;
  kisaOzet: string;
  his: 'aktif' | 'yeniye-acik' | 'insan' | null;
  girisBaslikHtml: string;
  girisAlt: string;
  hakkimdaBaslikHtml: string;
  hakkimdaHtml: string;
  iletisimBaslikHtml: string;
  kartRol: string;
  kartAlt: string;
  no: string;
  murekkep: string;
  rol: string;
  taslak: boolean;
}

const ROL: Record<Exclude<Yon, 'hepsi'>, Anahtar> = {
  hakem: 'rolHakem', genclik: 'rolGenclik', muhendis: 'rolMuhendis', mihmandar: 'rolMihmandar', yz: 'rolYz',
};

export async function yonKayitlari(dil: Dil): Promise<Record<Yon, YonKaydi>> {
  const girdiler = await getCollection('yonler', (e) => e.data.dil === dil);
  const sonuc = {} as Record<Yon, YonKaydi>;
  for (const y of YONLER) {
    const e = girdiler.find((g) => g.data.yon === y);
    if (!e) throw new Error(`Eksik yön içeriği: src/content/yonler/${dil}/${y}.md`);
    const d = e.data;
    sonuc[y] = {
      yon: y,
      alanAdi: d.alanAdi,
      kisaOzet: d.kisaOzet,
      his: d.his,
      girisBaslikHtml: vurgu(d.girisBaslik),
      girisAlt: d.girisAlt,
      hakkimdaBaslikHtml: vurgu(d.hakkimdaBaslik),
      hakkimdaHtml: e.rendered?.html ?? '',
      iletisimBaslikHtml: vurgu(d.iletisimBaslik),
      kartRol: d.kartRol,
      kartAlt: d.kartAlt,
      no: TEMA[y].no,
      murekkep: TEMA[y].murekkep,
      rol: y === 'hepsi' ? t(dil, 'roller') : t(dil, ROL[y]),
      taslak: d.taslak,
    };
  }
  return sonuc;
}

export async function gunlukOgeleri(dil: Dil): Promise<GunlukOge[]> {
  const g = await getCollection('gunluk');
  return gunlukSirala(g.map((e) => gunlukDil(e, dil)));
}
