# Kişisel Site Yapım Planı

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Saltık'ın çok yönlülüğünü gösteren, "Hangi Saltık?" yön seçicisiyle bütünüyle renk/metin değiştiren, telefondan günlük paylaşımı yapılabilen iki dilli kişisel siteyi GitHub Pages'te yayınlamak.

**Architecture:** Astro statik site. Tüm metinler içerik koleksiyonlarında (Markdown/YAML) durur; yön temaları tek bir TypeScript modülünde. Sayfa önce "hepsi" yönüyle sunucuda tam çizilir (JS'siz de okunur); küçük bir istemci betiği yön seçimini CSS değişkenleri ve gömülü JSON'dan gelen metinlerle uygular. Günlük paylaşımları Pages CMS ile depoya yazılır, GitHub Actions derleyip Pages'e yayınlar.

**Tech Stack:** Node 26, Astro 7.x (content layer, `glob` loader, `astro:assets`), `@astrojs/sitemap`, Vitest 5, Playwright 1.66 + `@axe-core/playwright`, Pages CMS (`.pages.yml`), GitHub Actions (`withastro/action`, `actions/deploy-pages`).

**Spec:** `docs/superpowers/specs/2026-12-11-kisisel-site-design.md`
**Görsel referans (çalışan prototip):** `.superpowers/brainstorm/27191-1796995537/content/sayfa-3-birlesim.html` — CSS ölçüleri, yön tablosu, motif çizimleri ve metin tonları buradan alınır.

## Global Constraints

- Adres: `https://saltikbugrahankiziltas.github.io/` (kök; `base` ayarı yok). Depo: `saltikbugrahankiziltas/saltikbugrahankiziltas.github.io`, herkese açık.
- Hiçbir şifre, anahtar veya token depoya girmez (deneme değerleri dahil).
- Diller: Türkçe varsayılan (önek yok), İngilizce `/en/` altında.
- Erişilebilirlik: WCAG 2.2 AA — her yönde kontrast, klavyeyle tam kullanım, görünür odak, alt metin, `prefers-reduced-motion` ve elle "hareketi durdur" düğmesi.
- Taban renkler ("hepsi"): `#0e1a2e`, `#1D3F6B`, vurgu `#ffb867`, metin `#f5f1ea`.
- Uydurma olay yok: Saltık'ın söylemediği maç, lig, proje, şehir, kişi adı hiçbir metinde geçmez. Prototipteki BAL maçı, Lizbon, UEFA delegesi, "Ekip paneli" metinleri kullanılmaz.
- Claude'un yazdığı her metin `taslak: true` ile işaretlenir ve sitede "taslak" rozetiyle görünür.
- Günlük boş başlar. Her paylaşımda en fazla 4 fotoğraf; izin onayı işaretlenmeden paylaşım derlenmez.
- Bircan Özmen ve SudeOS sitelerinden kod, görsel veya metin kopyalanmaz.
- Ücretsiz kalır: ücretli servis, API anahtarı, otomatik çeviri yok.

## Review Focus

1. **Geçersiz yön adresi** (`/?yon=HAKEM`, `/?yon=xyz`, `/?yon=`): sayfa çökmeden "hepsi" yönünde açılır; büyük harf geçerli yöne çevrilir. → Task 2 (`yonuCoz`) + Task 5 (e2e).
2. **Boş günlük (lansman durumu):** "Günlükten" bölümü ve Günlük sayfası nazik bir "ilk paylaşım yakında" mesajı gösterir; "Şu sıralar" çubuğu gizlenir; yön filtresi boş sonuçta da aynı mesajı verir. → Task 4 ve Task 5.
3. **Kurala uymayan paylaşım** (izin işaretsiz, 5 fotoğraf, bilinmeyen alan): derleme anlaşılır Türkçe hata mesajıyla durur, site eski haliyle yayında kalır. → Task 3 (şema testleri).
4. **İngilizce sayfada yalnız Türkçe paylaşım:** Türkçe metin "(Türkçe)" etiketiyle ve `lang="tr"` özniteliğiyle gösterilir. → Task 6.
5. **JavaScript kapalı:** "hepsi" yönü tam okunur; yön düğmeleri alan sayfalarına giden gerçek bağlantılardır ve çalışır. → Task 4 (e2e, JS kapalı).

---

## Dosya Yapısı

```
astro.config.mjs              site, i18n, sitemap
.pages.yml                    Pages CMS: günlük formu
.github/workflows/deploy.yml  Pages yayını
src/
  content.config.ts           koleksiyon şemaları (alanlar, gunluk, cv)
  content/
    yonler/tr/*.md, en/*.md   6 yön × 2 dil: yöne özel metinler + alan sayfası gövdesi
    gunluk/                   paylaşımlar (başta boş, .gitkeep)
    cv/tr.yaml, en.yaml
  assets/gunluk/              paylaşım fotoğrafları
  lib/yonler.ts               yön kimlikleri, tema renkleri, yonuCoz, kontrast
  lib/gunluk.ts               sıralama, filtreleme, dil geri dönüşü
  lib/i18n.ts                 arayüz sözlüğü (tr/en)
  scripts/yon-istemci.ts      tarayıcıda yön değiştirme
  styles/site.css             prototipten taşınan stiller
  layouts/Taban.astro         <html>, nav, hareketi durdur, meta/OG
  components/                 Giris, Hakkimda, YakaKarti, Alanlar, GunlukKart, Gunlukten, Iletisim, TaslakRozeti, Motif
  pages/index.astro, gunluk.astro, cv.astro, alanlar/[yon].astro
  pages/en/...                aynı sayfaların İngilizcesi
tests/unit/*.test.ts          Vitest
tests/e2e/*.spec.ts           Playwright (astro preview üstünde)
```

---

### Task 1: İskelet, depo bağlantısı, test altyapısı

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`, `vitest.config.ts`, `playwright.config.ts`, `src/layouts/Taban.astro`, `src/pages/index.astro`, `src/pages/en/index.astro`, `tests/e2e/duman.spec.ts`

**Interfaces:**
- Produces: `npm run build`, `npm test` (vitest), `npm run e2e` (playwright, `astro build && astro preview` üstünde, port 4321); `Taban.astro` props `{ dil: 'tr'|'en'; baslik: string; aciklama?: string }` ve `<slot/>`.

- [ ] **Step 1: Depoyu bağla.** `~/Developer/kisisel-site` içinde: `git init -b main`, `git remote add origin https://github.com/saltikbugrahankiziltas/saltikbugrahankiziltas.github.io.git`, `git fetch origin`, `git reset --soft origin/main` (uzak geçmiş korunur; uzak ağaç boş olduğu için çakışma yok). `.gitignore`: `node_modules/ dist/ .astro/ .superpowers/ test-results/ playwright-report/ .env*`.
- [ ] **Step 2: Astro'yu kur.** `npm create astro@latest . -- --template minimal --typescript strict --no-git --install` (klasör boş değilse geçici klasörde oluşturup dosyaları taşı). Ekle: `@astrojs/sitemap`, dev: `vitest`, `@playwright/test`, `@axe-core/playwright`. `npx playwright install chromium`.
- [ ] **Step 3: `astro.config.mjs`.** `site: 'https://saltikbugrahankiziltas.github.io'`, `i18n: { defaultLocale: 'tr', locales: ['tr','en'], routing: { prefixDefaultLocale: false } }`, `integrations: [sitemap({ i18n: { defaultLocale: 'tr', locales: { tr: 'tr-TR', en: 'en-US' } } })]`.
- [ ] **Step 4: Duman testi yaz** — `tests/e2e/duman.spec.ts`:

```ts
test('tr ana sayfa açılır', async ({ page }) => {
  const r = await page.goto('/');
  expect(r?.status()).toBe(200);
  await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
});
test('en ana sayfa açılır', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});
```

- [ ] **Step 5: Çalıştır, başarısız olduğunu gör.** `npm run e2e` → `lang` beklentisi başarısız.
- [ ] **Step 6: `Taban.astro`yu yaz** (`<html lang={dil}>`, `<title>`, `<meta name="description">`, boş `<slot/>`); iki index sayfası onu kullanır.
- [ ] **Step 7: Çalıştır, geçtiğini gör.** `npm run e2e` → 2 passed.
- [ ] **Step 8: Commit.** `git add -A && git commit -m "chore: Astro iskeleti, testler, depo bağlantısı"` (Co-Authored-By satırıyla).

---

### Task 2: Yön verisi ve tema

**Files:**
- Create: `src/lib/yonler.ts`, `tests/unit/yonler.test.ts`

**Interfaces:**
- Produces:
  - `type Yon = 'hepsi'|'hakem'|'genclik'|'muhendis'|'mihmandar'|'yz'`
  - `const YONLER: readonly Yon[]` (bu sırayla)
  - `const TEMA: Record<Yon, { bg1: string; bg2: string; bg3: string; acc: string; s1: string; s2: string; s3: string; motif: 'yok'|'saha'|'yildiz'|'kod'|'pist'|'dugum'; emoji: string }>`
  - `function yonuCoz(deger: string | null | undefined): Yon` — kırpar, küçük harfe çevirir (Türkçe `toLocaleLowerCase('tr')` değil, ASCII: `HAKEM`→`hakem`), bilinmeyen/boş → `'hepsi'`
  - `function kontrast(on: string, arka: string): number` — WCAG oranı (hex girdi)
  - `function temaCss(yon: Yon): string` — `--bg1:…;--bg2:…;…` satır içi stil dizgesi

- [ ] **Step 1: Testleri yaz.**

```ts
test('yonuCoz', () => {
  expect(yonuCoz('hakem')).toBe('hakem');
  expect(yonuCoz(' HAKEM ')).toBe('hakem');
  expect(yonuCoz('xyz')).toBe('hepsi');
  expect(yonuCoz('')).toBe('hepsi');
  expect(yonuCoz(null)).toBe('hepsi');
});
test('hepsi taban renkleri', () => {
  expect(TEMA.hepsi).toMatchObject({ bg1: '#0e1a2e', bg2: '#1D3F6B', acc: '#ffb867' });
});
test.each(YONLER)('%s yönünde kontrast AA', (y) => {
  const t = TEMA[y];
  for (const arka of [t.bg1, t.bg2, t.bg3]) {
    expect(kontrast('#f5f1ea', arka)).toBeGreaterThanOrEqual(4.5); // gövde metni
    expect(kontrast(t.acc, arka)).toBeGreaterThanOrEqual(3);       // büyük başlık vurgusu
  }
  expect(kontrast('#0e1a2e', t.acc)).toBeGreaterThanOrEqual(4.5);  // vurgulu düğme yazısı
});
```

- [ ] **Step 2: Çalıştır** `npx vitest run tests/unit/yonler.test.ts` → FAIL (modül yok).
- [ ] **Step 3: Uygula.** Renkler prototipteki `M` nesnesinden birebir (`hakem: #0b1a12/#14382a/#1f4d39/#ffd400/#fff3a6/#ffd400/#e0a800`, `genclik: #071a4a/#0b3088/#1546b0/#ffcc00/…`, `muhendis: #0b0f14/#121b25/#1b2734/#5cf2a0/…`, `mihmandar: #101a30/#22365e/#2f4a7c/#ffb867/…`, `yz: #140b2e/#2a1460/#3b1f80/#7df9ff/…`). Bir renk kontrast testini geçemezse tonu koruyarak `bg3`'ü koyulaştır; değişikliği commit mesajına yaz.
- [ ] **Step 4: Çalıştır** → PASS.
- [ ] **Step 5: Commit** `feat: yön temaları ve yonuCoz`.

---

### Task 3: İçerik koleksiyonları ve taslak metinler

**Files:**
- Create: `src/content.config.ts`, `src/content/yonler/{tr,en}/{hepsi,hakem,genclik,muhendis,mihmandar,yz}.md`, `src/content/cv/{tr,en}.yaml`, `src/content/gunluk/.gitkeep`, `src/assets/gunluk/.gitkeep`, `src/lib/sema.ts`, `tests/unit/sema.test.ts`

**Interfaces:**
- Consumes: `YONLER`, `Yon` (Task 2)
- Produces (`src/lib/sema.ts`, `content.config.ts` bunları kullanır; testler doğrudan bunları çağırır):
  - `yonSemasi` — frontmatter: `yon: Yon`, `dil: 'tr'|'en'`, `alanAdi: string`, `kisaOzet: string`, `his: 'aktif'|'yeniye-acik'|'insan'|null` (hepsi için null), `girisBaslik: string` (vurgulanacak kelime `*…*` ile), `girisAlt: string`, `hakkimdaBaslik: string`, `iletisimBaslik: string`, `kartRol: string`, `kartAlt: string`, `taslak: boolean`. Gövde = Hakkımda metni (yön modunda) ve alan sayfası metni.
  - `gunlukSemasi(image)` — `baslik: string`, `tarih: date`, `alan: Exclude<Yon,'hepsi'>`, `baslik_en?: string`, `metin_en?: string`, `fotograflar: { src: image(), alt: string }[]` en fazla 4, `izin: z.literal(true)` (mesaj: "Fotoğraftaki kişilerden izin alındığını onaylamadan paylaşım yayınlanamaz."), `taslak: boolean` varsayılan false. Gövde = Türkçe metin.
  - `cvSemasi` — `deneyim, egitim, gonulluluk: {baslik, kurum, tarih, aciklama?}[]`, `sertifikalar: {ad, kurum, yil}[]`, `diller: {dil, seviye}[]`, `taslak: boolean`.
  - Koleksiyonlar: `yonler` (glob `**/*.md`), `gunluk` (glob `**/*.md` in `src/content/gunluk`), `cv` (glob `*.yaml`).

- [ ] **Step 1: Şema testlerini yaz** (`gunlukSemasi` için `image` yerine `z.string()` geçirerek):

```ts
const gecerli = { baslik: 'x', tarih: '2026-12-11', alan: 'hakem', fotograflar: [], izin: true };
test('geçerli paylaşım', () => expect(g.safeParse(gecerli).success).toBe(true));
test('izin false reddedilir', () => {
  const r = g.safeParse({ ...gecerli, izin: false });
  expect(r.success).toBe(false);
  expect(JSON.stringify(r.error)).toContain('izin alındığını onaylamadan');
});
test('5 fotoğraf reddedilir', () =>
  expect(g.safeParse({ ...gecerli, fotograflar: Array(5).fill({ src: 'a.jpg', alt: 'a' }) }).success).toBe(false));
test('hepsi alanı reddedilir', () => expect(g.safeParse({ ...gecerli, alan: 'hepsi' }).success).toBe(false));
test('alt metinsiz fotoğraf reddedilir', () =>
  expect(g.safeParse({ ...gecerli, fotograflar: [{ src: 'a.jpg' }] }).success).toBe(false));
```

- [ ] **Step 2: Çalıştır** → FAIL.
- [ ] **Step 3: `sema.ts` ve `content.config.ts`'i uygula.**
- [ ] **Step 4: Çalıştır** → PASS.
- [ ] **Step 5: Taslak içerikleri yaz.** 12 yön dosyası + 2 CV dosyası, hepsi `taslak: true`. Kaynak yalnızca spec'teki gerçekler: bilgisayar mühendisi, hakem, Erasmus+/ESC gençlik çalışanı, TFF mihmandarı (yabancı hakem/gözlemci/delegelere eşlik), YZ meraklısı; üç his "aktif olmak, yeniye açık olmak, insanlara dokunmak"; slogan "Hayatın içinde, yeniye açık, insanların yanında." Ton prototipteki gibi sıcak, birinci tekil. Somut lig/proje/şehir/yıl yok. CV'de her liste tek bir `[doldurulacak]` satırı içerir. İngilizce dosyalar Türkçe taslakların çevirisi.
- [ ] **Step 6: Derle** `npm run build` → hatasız (şema tüm dosyaları kabul eder).
- [ ] **Step 7: Commit** `feat: içerik şemaları ve taslak metinler`.

---

### Task 4: Ana sayfa (statik, "hepsi" yönü)

**Files:**
- Create: `src/styles/site.css`, `src/lib/i18n.ts`, `src/lib/gunluk.ts`, `src/components/{Giris,Motif,Hakkimda,YakaKarti,Alanlar,Gunlukten,GunlukKart,Iletisim,TaslakRozeti}.astro`, `src/data/site.ts`, `tests/unit/gunluk.test.ts`, `tests/e2e/anasayfa.spec.ts`
- Modify: `src/layouts/Taban.astro`, `src/pages/index.astro`, `src/pages/en/index.astro`

**Interfaces:**
- Consumes: `TEMA`, `temaCss`, `YONLER` (Task 2); koleksiyonlar (Task 3)
- Produces:
  - `src/lib/gunluk.ts`: `type GunlukOge = { id: string; tarih: Date; alan: Yon; baslik: string; ozet: string; dil: 'tr'|'en'; ceviriYok: boolean; foto?: ImageMetadata; alt?: string }`; `gunlukSirala(oge: GunlukOge[]): GunlukOge[]` (yeniden eskiye); `gunlukFiltrele(oge: GunlukOge[], yon: Yon, limit?: number): GunlukOge[]` (`hepsi` → hepsi; limit verilirse kırpar); `gunlukDil(giris: CollectionEntry<'gunluk'>, dil): GunlukOge` (en + `metin_en` yoksa Türkçe ve `ceviriYok: true`)
  - `src/lib/i18n.ts`: `t(dil, anahtar)`; anahtarlar en az: `hangiSaltik`, `suSiralar`, `ilkPaylasimYakinda`, `hepsiniGoster`, `bugun`, `baskaKimlik`, `hareketiDurdur`, `hareketiBaslat`, `taslak`, `turkce`
  - `src/data/site.ts`: `ILETISIM: { eposta: string; linkedin: string; instagram: string }` — **boş dizgeler**; boş olan bağlantı gösterilmez (değerleri Saltık verecek)
  - DOM sözleşmesi (Task 5 bunlara dayanır): `html[data-yon]`; yön düğmeleri `a.yon-dugme[data-yon][href="/alanlar/<yon>/"]` (hepsi için `href="/"`), `aria-pressed`; alan kartları `a.alan[data-yon]`; `#rol`, `#giris-baslik`, `#giris-alt`, `#su-siralar` (+ `[hidden]`), `#hakkimda-baslik`, `#hakkimda-govde`, `#kart-rol`, `#kart-alt`, `#kart-emoji`, `#iletisim-baslik`, `#yaka-karti` (`role="button"`, `tabindex="0"`), `#baska-kimlik` (button), `#motif` (svg), `.gunluk-kart[data-alan]`, `#gunluk-bos`, `#filtre-bilgi`; yönlerin metinleri `<script type="application/json" id="yon-veri">` içinde `Record<Yon, { girisBaslikHtml, girisAlt, hakkimdaBaslikHtml, hakkimdaHtml, iletisimBaslikHtml, kartRol, kartAlt, emoji, rol, suSiralar: {alan, baslik} | null, taslak }>`.

- [ ] **Step 1: `gunluk.test.ts` yaz.**

```ts
const o = (id, alan, tarih) => ({ id, alan, tarih: new Date(tarih), baslik: id, ozet: '', dil: 'tr', ceviriYok: false });
const list = [o('a','hakem','2026-12-01'), o('b','yz','2026-12-05'), o('c','hakem','2026-12-03'), o('d','genclik','2026-11-01')];
test('sıralama yeniden eskiye', () => expect(gunlukSirala(list).map(x => x.id)).toEqual(['b','c','a','d']));
test('hepsi + limit 3', () => expect(gunlukFiltrele(gunlukSirala(list), 'hepsi', 3).map(x => x.id)).toEqual(['b','c','a']));
test('yöne göre', () => expect(gunlukFiltrele(list, 'hakem').map(x => x.id)).toEqual(['a','c']));
test('boş', () => expect(gunlukFiltrele([], 'yz')).toEqual([]));
```

- [ ] **Step 2: Çalıştır** → FAIL. **Step 3: `gunluk.ts`'i uygula.** **Step 4:** → PASS.
- [ ] **Step 5: `anasayfa.spec.ts` yaz.**

```ts
test('bölümler ve hepsi metinleri', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-yon', 'hepsi');
  await expect(page.locator('#giris-baslik')).toContainText('Saltık');
  for (const n of ['[01]','[02]','[03]','[04]']) await expect(page.getByText(n, { exact: true })).toBeVisible();
  await expect(page.locator('a.alan')).toHaveCount(5);
  await expect(page.locator('a.yon-dugme')).toHaveCount(6);
});
test('boş günlük', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#gunluk-bos')).toBeVisible();
  await expect(page.locator('#su-siralar')).toBeHidden();
});
test('taslak rozeti görünür', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('taslak', { exact: true }).first()).toBeVisible();
});
test.describe('JS kapalı', () => {
  test.use({ javaScriptEnabled: false });
  test('yön düğmeleri gerçek bağlantı', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('a.yon-dugme[data-yon="hakem"]')).toHaveAttribute('href', '/alanlar/hakem/');
    await expect(page.locator('#hakkimda-govde')).not.toBeEmpty();
  });
});
```

- [ ] **Step 6: Çalıştır** → FAIL.
- [ ] **Step 7: Bileşenleri uygula.** Görünüş prototipten: hero (güneş + yansıma + ufuk, `Motif` svg), yazılıp silinen satır, "hangi Saltık?" düğme satırı, "Şu sıralar" çubuğu, `[01]` Hakkımda + `YakaKarti`, `[02]` alan kartları (her kartta his etiketi), `[03]` son 3 paylaşım (`GunlukKart`, fotoğraf `astro:assets` `<Image>` ile, `widths=[400,800]`), `[04]` iletişim. Stiller `site.css`'te, renkler yalnız CSS değişkenlerinden; `<html data-yon="hepsi" style={temaCss('hepsi')}>`. Nav'da Alanlar · Günlük · CV · EN/TR bağlantıları. `Motif` her motif türünü (prototipteki `motif()` çizimleri) sunucuda çizer, istemci de aynı işaretlemeyi `#motif` içine koyabilsin diye motif SVG'leri `id="motif-<tür>"` şablonları olarak sayfaya gömülür.
- [ ] **Step 8: Çalıştır** `npm run e2e` → PASS.
- [ ] **Step 9: Commit** `feat: ana sayfa`.

---

### Task 5: Yön değiştirme ve hareket kontrolü

**Files:**
- Create: `src/scripts/yon-istemci.ts`, `tests/e2e/yon.spec.ts`
- Modify: `src/layouts/Taban.astro` (hareketi durdur düğmesi), `src/pages/index.astro`, `src/pages/en/index.astro` (betiği yükle)

**Interfaces:**
- Consumes: Task 4'teki DOM sözleşmesi; `yonuCoz`, `TEMA`, `YONLER` (Task 2)
- Produces: `yonUygula(yon: Yon, opts?: { gecmis?: boolean; cevir?: boolean }): void`; `?yon=` parametresi; `html[data-hareket="durdu"]`.

Davranış: yön düğmesine/alan kartına tıklama varsayılan gezinmeyi engeller ve `yonUygula` çağırır. `yonUygula`: `TEMA` değişkenlerini `documentElement`'e yazar, `data-yon` ayarlar, `#yon-veri`'den metinleri yerleştirir, motif şablonunu kopyalar, yazılıp silinen satırı (hepsi'de döner, diğerlerinde sabit) ayarlar, `aria-pressed` günceller, günlük kartlarını `gunlukFiltrele` mantığıyla gizler/gösterir (hepsi: ilk 3), boşsa `#gunluk-bos`, `#filtre-bilgi` ("Yalnızca X paylaşımları · hepsini göster"), "Şu sıralar"ı o yönün son paylaşımıyla doldurur ya da gizler, `history.replaceState` ile `?yon=` yazar (hepsi'de parametreyi siler), yaka kartını çevirir. Açılışta `yonuCoz(new URLSearchParams(location.search).get('yon'))`. Yaka kartı (Enter/Space) ve "başka kimlik" sıradaki yöne geçer. Hareketi durdur: yazma animasyonu, kart sallanması ve renk geçişleri durur; seçim `localStorage`'da (try/catch). `prefers-reduced-motion: reduce` aynı etkiyi verir. Yön değişince `#giris-baslik`'in ebeveyni `aria-live="polite"`.

- [ ] **Step 1: `yon.spec.ts` yaz.**

```ts
test('hakem seçilince site değişir', async ({ page }) => {
  await page.goto('/');
  await page.locator('a.yon-dugme[data-yon="hakem"]').click();
  await expect(page.locator('html')).toHaveAttribute('data-yon', 'hakem');
  await expect(page).toHaveURL(/\?yon=hakem$/);
  await expect(page.locator('#kart-rol')).toContainText('HAKEM');
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--acc').trim())).toBe('#ffd400');
});
test('adres parametresiyle açılış', async ({ page }) => {
  await page.goto('/?yon=YZ');
  await expect(page.locator('html')).toHaveAttribute('data-yon', 'yz');
});
test('geçersiz parametre hepsi', async ({ page }) => {
  await page.goto('/?yon=xyz');
  await expect(page.locator('html')).toHaveAttribute('data-yon', 'hepsi');
});
test('hepsi parametreyi siler', async ({ page }) => {
  await page.goto('/?yon=hakem');
  await page.locator('a.yon-dugme[data-yon="hepsi"]').click();
  await expect(page).toHaveURL(/\/$/);
});
test('klavyeyle yaka kartı', async ({ page }) => {
  await page.goto('/');
  await page.locator('#yaka-karti').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-yon', 'hakem');
});
test('boş yönde günlük mesajı', async ({ page }) => {
  await page.goto('/?yon=muhendis');
  await expect(page.locator('#gunluk-bos')).toBeVisible();
});
test('hareketi durdur', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /hareketi durdur/i }).click();
  await expect(page.locator('html')).toHaveAttribute('data-hareket', 'durdu');
});
```

Günlük filtrelemeyi gerçek kartlarla sınamak için `tests/fixtures/gunluk/` altında 2 örnek paylaşım (hakem, yz; `izin: true`, fotoğrafsız) bulunur; `content.config.ts` `GUNLUK_KAYNAK` ortam değişkeni varsa `gunluk` koleksiyonunu oradan okur. `playwright.config.ts` iki proje ve iki `webServer` tanımlar: **bos** (port 4321, `astro build && astro preview --port 4321`) ve **fikstur** (port 4322, `GUNLUK_KAYNAK=tests/fixtures/gunluk astro build --outDir dist-fikstur && astro preview --outDir dist-fikstur --port 4322`); `dist-fikstur/` `.gitignore`'a eklenir. Fikstür gerektiren testler `test.describe` ile `fikstur` projesine, boş-günlük testleri `bos` projesine bağlanır. Ek test: `?yon=hakem` → yalnız hakem kartı görünür ve `#filtre-bilgi` görünür; "hepsini göster" → `data-yon="hepsi"`. Not: boş-günlük testleri (Task 4 ve yukarıdaki `muhendis`) bu fikstürde de geçerli kalır, çünkü mühendislik paylaşımı yok; Task 4'teki "boş günlük" testi `GUNLUK_KAYNAK` olmadan ayrı bir Playwright projesinde çalışır.

- [ ] **Step 2: Çalıştır** → FAIL. **Step 3: Uygula.** **Step 4: Çalıştır** → PASS (her iki Playwright projesi).
- [ ] **Step 5: Commit** `feat: Hangi Saltık? yön seçici ve hareket kontrolü`.

---

### Task 6: Alan sayfaları, Günlük, CV, İngilizce geri dönüş

**Files:**
- Create: `src/pages/alanlar/[yon].astro`, `src/pages/en/alanlar/[yon].astro`, `src/pages/gunluk.astro`, `src/pages/en/gunluk.astro`, `src/pages/cv.astro`, `src/pages/en/cv.astro`, `tests/e2e/sayfalar.spec.ts`

**Interfaces:**
- Consumes: koleksiyonlar (Task 3), `gunlukDil`, `gunlukFiltrele` (Task 4), `temaCss` (Task 2), `TaslakRozeti`, `GunlukKart` (Task 4)

Alan sayfası: `getStaticPaths` 5 yön (hepsi hariç); `<html data-yon>` ve tema o yönle sunucuda çizilir; içerik = yön dosyasının gövdesi + o alanın tüm paylaşımları (boşsa mesaj) + diğer alanlara bağlantılar. Günlük sayfası: tüm paylaşımlar, alan filtresi `?alan=` (istemci, aynı gizle/göster mantığı; JS'siz hepsi görünür). CV: `cv` koleksiyonundan bölümler. İngilizce: `gunlukDil` ile; `ceviriYok` ise metin `lang="tr"` sarmalayıcıda ve yanında `t('en','turkce')` = "(Türkçe)". Nav'daki dil bağlantısı aynı sayfanın karşılığına gider.

- [ ] **Step 1: `sayfalar.spec.ts` yaz.**

```ts
test('alan sayfası kendi temasıyla açılır', async ({ page }) => {
  await page.goto('/alanlar/genclik/');
  await expect(page.locator('html')).toHaveAttribute('data-yon', 'genclik');
});
test('bilinmeyen alan 404', async ({ page }) => {
  expect((await page.goto('/alanlar/xyz/'))?.status()).toBe(404);
});
test('cv bölümleri', async ({ page }) => {
  await page.goto('/cv/');
  for (const b of ['Deneyim','Eğitim','Gönüllülük','Sertifikalar','Diller']) await expect(page.getByRole('heading', { name: b })).toBeVisible();
});
test('en günlükte çevirisiz paylaşım', async ({ page }) => {   // fikstür projesinde
  await page.goto('/en/gunluk/');
  const k = page.locator('.gunluk-kart').first();
  await expect(k.getByText('(Türkçe)')).toBeVisible();
  await expect(k.locator('[lang="tr"]')).toHaveCount(1);
});
test('dil bağlantısı karşılığa gider', async ({ page }) => {
  await page.goto('/alanlar/hakem/');
  await page.getByRole('link', { name: 'EN' }).click();
  await expect(page).toHaveURL(/\/en\/alanlar\/hakem\/$/);
});
```

Fikstürdeki yz paylaşımı `metin_en` içerir, hakem paylaşımı içermez; ilk kart (en yeni) hakem olacak şekilde tarih verilir.

- [ ] **Step 2: Çalıştır** → FAIL. **Step 3: Uygula.** **Step 4:** → PASS.
- [ ] **Step 5: Commit** `feat: alan, günlük ve CV sayfaları`.

---

### Task 7: Erişilebilirlik taraması ve SEO

**Files:**
- Create: `tests/e2e/erisilebilirlik.spec.ts`, `public/og.png` (1200×630, hepsi teması, "Saltık · Hayatın içinde, yeniye açık, insanların yanında.")
- Modify: `src/layouts/Taban.astro`

**Interfaces:**
- Consumes: tüm sayfalar; `YONLER`

- [ ] **Step 1: Testi yaz.**

```ts
for (const yon of YONLER) {
  test(`axe: ana sayfa ${yon}`, async ({ page }) => {
    await page.goto(`/?yon=${yon}`);
    const r = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
    expect(r.violations).toEqual([]);
  });
}
for (const yol of ['/alanlar/hakem/','/gunluk/','/cv/','/en/','/en/cv/']) {
  test(`axe: ${yol}`, async ({ page }) => { /* aynı */ });
}
test('meta etiketleri', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /og\.png$/);
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', /\/en\/$/);
});
```

- [ ] **Step 2: Çalıştır** → FAIL (meta yok; olası axe ihlalleri).
- [ ] **Step 3: Düzelt.** `Taban.astro`'ya `og:*`, `twitter:card`, `hreflang` alternatifleri, kanonik bağlantı; axe ihlallerini kaynağında düzelt (renkse Task 2'deki tema değeri, testi gevşetmeden).
- [ ] **Step 4: Çalıştır** → PASS. `npm run build` sonrası `dist/sitemap-index.xml` var.
- [ ] **Step 5: Commit** `feat: erişilebilirlik ve SEO`.

---

### Task 8: Pages CMS, GitHub Actions yayını, canlı kontrol

**Files:**
- Create: `.pages.yml`, `.github/workflows/deploy.yml`, `docs/paylasim-nasil-yapilir.md`
- Test: canlı adres kontrolü (komut)

**Interfaces:**
- Consumes: `gunlukSemasi` alanları (Task 3) — CMS formu birebir aynı adları kullanır.

- [ ] **Step 1: `.pages.yml`.** `media: { input: src/assets/gunluk, output: ../../assets/gunluk, extensions: [jpg, jpeg, png, webp] }`; içerik `gunluk` (type collection, path `src/content/gunluk`, filename `{year}-{month}-{day}-{primary}.md`, `view.fields: [baslik, alan, tarih]`). Alanlar: `baslik` (string, required), `tarih` (date, default bugün), `alan` (select: hakem/genclik/muhendis/mihmandar/yz, etiketleri Türkçe), `fotograflar` (object list, en fazla 4, açıklama: "En fazla 4 fotoğraf, her biri en fazla ~5 MB. JPG/PNG/WebP."; `src` image, `alt` string required, açıklama: "Fotoğrafta ne var? Görme engelli ziyaretçiler için."), `izin` (boolean, required, etiket: "Fotoğraftaki kişilerden izin aldım; reşit olmayanların yüzü görünmüyor."), `body` (rich-text → markdown, etiket "Metin"), `baslik_en`, `metin_en` (isteğe bağlı, etiket "İngilizce (boş bırakılabilir)").
- [ ] **Step 2: Şema–CMS uyumunu sına.** `tests/unit/cms.test.ts`: `.pages.yml`'i `yaml` ile oku; `gunluk` alan adları kümesi = `gunlukSemasi` anahtarları kümesi (+ `body`); `alan` seçenekleri = `YONLER` eksi `hepsi`. Çalıştır → PASS.
- [ ] **Step 3: `deploy.yml`.** `on: push (main) + workflow_dispatch`; `permissions: contents read, pages write, id-token write`; işler: `withastro/action@v4` (node 26) → `actions/deploy-pages@v4`. Yayından önce `npm test` adımı.
- [ ] **Step 4: Kullanıcı yönergesi.** `docs/paylasim-nasil-yapilir.md`: app.pagescms.org'a GitHub ile giriş, depoyu seçme, telefondan "Günlük → Yeni", izin kutusu, 1–2 dk bekleme, hata olursa Actions sekmesi. Türkçe, sade.
- [ ] **Step 5: Commit** `feat: Pages CMS ve yayın akışı`.
- [ ] **Step 6: ⚠ Saltık'tan onay al, sonra yayınla.** Bu adım dışa dönüktür; açık onay olmadan yapılmaz. (a) Pages kaynağını Actions'a çevir: `gh api -X PUT repos/saltikbugrahankiziltas/saltikbugrahankiziltas.github.io/pages -f build_type=workflow`; (b) `git push -u origin main`.
- [ ] **Step 7: Canlıyı doğrula.** `gh run watch` ile iş bitince: `curl -s -o /dev/null -w '%{http_code}' https://saltikbugrahankiziltas.github.io/` → `200`; `curl -s https://saltikbugrahankiziltas.github.io/ | grep -c 'data-yon="hepsi"'` → `1`; `/en/` ve `/alanlar/hakem/` → `200`.
- [ ] **Step 8: Pages CMS bağlantısı.** Saltık app.pagescms.org'a kendi GitHub hesabıyla girer ve uygulamaya depo izni verir (yetki onayı Saltık'ın; Claude tıklamaz). Ardından birlikte deneme paylaşımı yapılmaz — ilk gerçek paylaşımı Saltık yapar; Claude sonrasında Actions çalışmasını ve sitedeki kartı doğrular.

---

## Uygulama sonrası Saltık'tan istenecekler

- İletişim adresleri (`src/data/site.ts`): e-posta, LinkedIn, Instagram.
- Taslak metinlerin gözden geçirilmesi (onaylanan dosyada `taslak: false`).
- Yaka kartı için fotoğraf(lar) ve CV bilgileri.
