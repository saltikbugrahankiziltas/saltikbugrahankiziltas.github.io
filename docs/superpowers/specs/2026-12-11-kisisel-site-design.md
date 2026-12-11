# Kişisel Web Sitesi — Tasarım Belgesi

Tarih: 2026-12-11
Sahibi: Saltık Buğrahan Kızıltaş
İlham: https://bircanozmen.com/ (yapı ve hava; kopya değil)

## 1. Amaç ve neden

Saltık'ın kendini tanıttığı, **ona odaklı** kişisel bir site. Hizmet satmak ya da form
doldurtmak için değil; ziyaretçinin "bu kişi kim?" sorusuna cevap bulması için.

Sitenin ana mesajı **çok yönlülük**. Saltık'ın beş alanı:

1. **Hakemlik** — futbol hakemliği, maç günleri
2. **Erasmus+ / ESC (gençlik çalışanlığı)** — gençlik projeleri, sivil toplum
3. **Bilgisayar mühendisliği** — teknik altyapı
4. **Mihmandarlık** — TFF'de yabancı hakem, gözlemci ve delegelere eşlik
5. **Yapay zeka meraklılığı** — denemeler, kurcalamalar

Bu alanları birbirine bağlayan **ortak nokta** (Saltık'ın kendi sözleriyle):
"Hayatta aktif olmayı seviyorum, yeniliklere açığım, insanlara dokunmayı seviyorum."

Site bu üç hissi omurga yapar: **aktif olmak · yeniye açık olmak · insanlara dokunmak**.
Ziyaretçi beş alanı dağınık bir liste olarak değil, aynı kişinin farklı halleri olarak okumalı.

## 2. Hedefler, hedef olmayanlar, başarısızlık sayılacaklar

**Hedefler**
- İlk ekranda kim olduğu ve ortak noktası net anlaşılır.
- Beş alanın her biri kendi sayfasında anlatılır.
- Site **canlı** kalır: Saltık maçtan / etkinlikten sonra telefondan kısa paylaşım ekleyebilir.
- Türkçe ve İngilizce.

**Hedef olmayanlar**
- İletişim formu, randevu, ödeme, üyelik yok.
- Blog platformu kadar kapsamlı yorum, etiket bulutu vb. yok.
- Bircan'ın sitesindeki "bir soru" anketi gibi etkileşimli oyunlar ilk sürümde yok.

**Başarısızlık sayılır (çalışsa bile)**
- Ziyaretçi "dağınık biri" izlenimiyle çıkarsa.
- Site Bircan Özmen'in sitesinin kopyası gibi görünürse.
- Paylaşım eklemek zahmetli olur da site birkaç ay içinde ölü kalırsa.
- Hareketler/animasyonlar okumayı zorlaştırırsa ya da durdurulamazsa.

## 3. Kısıtlar

- Düşük ya da sıfır aylık maliyet; bakım ve güvenlik güncellemesi gerektirmemeli.
- Telefondan içerik ekleme mümkün olmalı (teknik bilgi gerektirmeden).
- Erişilebilirlik: WCAG 2.2 AA (kontrast, klavye ile gezinme, alt metinler,
  `prefers-reduced-motion` desteği, hareketi durdurma düğmesi).
- Hiçbir şifre/anahtar depoya yüklenmez.
- Saltık'ın kişisel GitHub hesabı kullanılır.
- **Barındırma: GitHub Pages (ücretsiz), adres `https://saltikbugrahankiziltas.github.io/`** (Saltık'ın kararı).
  - Mevcut depo kullanılır: `saltikbugrahankiziltas/saltikbugrahankiziltas.github.io` (herkese açık,
    2024'ten kalma, şu an boş; Pages `main` dalından "legacy" modda açık). Yayın GitHub Actions'a
    çevrilir; eski geçmiş silinmez.
  - Depo herkese açık olduğu için tüm içerik ve kod görünür; hiçbir şifre/anahtar depoya girmez.
  - Özel alan adı şimdilik yok; ileride eklenebilir olacak şekilde kurulur.

## 4. Yaklaşımlar

Değerlendirilen üç yol:

| Yol | Artısı | Eksisi |
|---|---|---|
| **A. Dosya tabanlı site + tarayıcıdan açılan hafif panel (seçilen)** | Hızlı, ücretsiz barındırma, bakım yok; telefondan panelle paylaşım; bilgisayardan Claude ile de yazılabilir | Panel kurulumu bir kerelik ek iş |
| B. Sadece dosya tabanlı, panel yok | En sade | Her paylaşım için bilgisayar gerekir → site ölür |
| C. Veritabanlı CMS (WordPress vb.) | Telefondan çok rahat | Aylık ücret, güncelleme ve güvenlik takibi; kişisel site için ağır |

**Seçilen: A.** Sitenin amacı canlı kalmak; bu da paylaşımın kolay olmasına bağlı.
A, bunu en az masraf ve bakımla sağlıyor. (Saltık onayladı.)

## 5. Saltık'ın kararları

### Görsel yön: "Taslak 3 · Birleşim" (seçildi)
Referans taslak (çalışan prototip): `.superpowers/brainstorm/27191-1796995537/content/sayfa-3-birlesim.html`.
Gezilen diğer taslaklar: Taslak 1 (Bircan havası), Taslak 2 (SudeOS havası, piksel karakter).
Taslak 3 = Taslak 1'in düzeni + Taslak 2'nin "yöne göre değişen site" fikri (Saltık'ın fikri).

**Taban görünüm ("hepsi" yönü):**
- Zemin: koyu lacivert degrade (`#0e1a2e` → `#1D3F6B`, aradabi'nin "akşam mavisi")
- Vurgu: sıcak turuncu `#ffb867`; metin kırık beyaz `#f5f1ea`
- Cam efektli yüzeyler, hap biçimli menü ve düğmeler, yapışkan üst menü
- Sağ üstte ufukta batan güneş + suya yansıması (Bircan'daki krom kürenin yerine)
- Yazılıp silinen satır: "Bugün hakemim / gençlik çalışanıyım / mühendisim / mihmandarım / YZ meraklısıyım"
- Numaralı bölüm başlıkları `[01] Hakkımda`
- Hakkımda'da iple sallanan **yaka kartı (akreditasyon)** — polaroidlerin yerine

**İmza özellik: "Hangi Saltık?" yön seçici**
Ziyaretçi 6 yönden birini seçer (hepsi, hakem, gençlik çalışanı, mühendis, mihmandar, YZ meraklısı).
Seçim şu yollarla yapılır: girişteki düğmeler, alan kartları, yaka kartına tıklamak (sıradaki yön).
Seçilince tüm sayfa o yöne bürünür:

| Yön | Zemin / vurgu | Arka plan motifi | Kart |
|---|---|---|---|
| hepsi | lacivert / turuncu | — | SALTIK · ALL AREAS |
| hakem | saha yeşili / sarı `#ffd400` | saha çizgileri | HAKEM · REFEREE |
| gençlik çalışanı | AB mavisi / sarı `#ffcc00` | güneş etrafında yıldız çemberi | YOUTH WORKER |
| mühendis | koyu gri / terminal yeşili `#5cf2a0` | silik kod parçaları | ENGINEER |
| mihmandar | gece mavisi / turuncu | pist çizgisi + uçak | MİHMANDAR · LIAISON |
| YZ meraklısı | mor / camgöbeği `#7df9ff` | bağlantılı noktalar | AI CURIOUS |

Her yönde değişenler: güneşin renkleri, vurgu ve zemin renkleri, motif, yazılıp silinen satır
(sabitlenir), giriş başlığı ve alt yazısı, "Şu sıralar" çubuğu (o yönün son paylaşımı),
Hakkımda başlığı ve metni, yaka kartı, iletişim başlığı. Günlük bölümü o yöne filtrelenir
("hepsini göster" bağlantısıyla). Renk geçişleri yumuşak (~0,6 sn).

Yapımcı notları:
- Yöne özel metinler içerik dosyalarından gelmeli (her alanın sayfasıyla aynı kaynak), koda gömülmemeli.
- Seçilen yön adres çubuğuna yansımalı (ör. `/?yon=hakem` ya da alan sayfası) ki paylaşılabilsin.
- Alan sayfaları da kendi yönünün renkleriyle açılır.
- Her yönde kontrast WCAG AA'yı geçmeli; `prefers-reduced-motion`'da animasyonlar durur.
- Bircan ve SudeOS'tan doğrudan kod/görsel alınmaz; yalnızca fikir düzeyinde ilham.

### Site yapısı (onaylandı)

```
ANA SAYFA
  Selam, ben Saltık.  (yazılıp silinen satır)
  Hayatın içinde, yeniye açık, insanların yanında.
  [Bana yaz] [Günlüğe bak]
  ● Şu sıralar: günlükteki son paylaşım
  [01] Hakkımda          kısa hikâye + polaroid yığını
  [02] Uğraştıklarım     5 alan kartı → kendi sayfası
  [03] Günlükten         son 3 paylaşım
  [04] Konuşalım mı?     e-posta, LinkedIn, Instagram

ALAN SAYFALARI (5)
  kısa anlatım · öne çıkanlar · o alanın günlük paylaşımları

GÜNLÜK
  tüm paylaşımlar, alana göre filtre

CV
  deneyim · eğitim · gönüllülük · sertifikalar · diller
```

### İçerik ve dil
- Ton: sıcak, samimi, birinci tekil şahıs.
- Ana slogan taslağı: "Hayatın içinde, yeniye açık, insanların yanında." (kelimeler Saltık'ın onayına açık)
- İki dil: Türkçe ana dil, İngilizce `/en/` altında.
- İletişim formu yok; e-posta ve sosyal medya linkleri.

### Günlük (canlı içerik)
- Her paylaşım: tarih, alan (5'ten biri), başlık, kısa metin, 0+ fotoğraf.
- Alan sayfaları kendi paylaşımlarını otomatik listeler; ana sayfada son 3 ve "Şu sıralar" çubuğunda en son paylaşım görünür.
- Ekleme yolları: (1) telefondan tarayıcı paneli, (2) bilgisayarda Claude ile.

## 6. Yapımcıya bırakılanlar (Claude'un önerileri, değiştirilebilir)

- **Teknoloji:** Astro (statik site, Markdown içerik koleksiyonları), GitHub Actions ile GitHub Pages'e yayın.
- **Panel: Pages CMS** (app.pagescms.org; ücretsiz, GitHub girişiyle çalışır, telefondan kullanılabilir,
  ayrı bir giriş sunucusu gerektirmez). Decap CMS, GitHub Pages'te ek bir giriş (OAuth) sunucusu
  istediği için elendi. Paylaşımlar depoya Markdown + görsel olarak yazılır, Actions otomatik yayınlar
  (1–2 dk).
- Görsellerin otomatik küçültülmesi/optimize edilmesi.
- Animasyon ayrıntıları (yükleme sayacı vb. isteğe bağlı), yazı tipleri, ikonlar.
- Alan sayfalarının iç düzeni (öne çıkanlar kart mı liste mi).
- SEO temel ayarları, Open Graph görselleri, site haritası.
- İngilizce çevirilerin taslağı (Saltık onaylar).

## 7. Yapımcı kontrolünden sonra Claude'un verdiği kararlar

- **Günlüğün İngilizcesi:** Her paylaşımda İngilizce alanı isteğe bağlı. Boş bırakılırsa
  `/en/` tarafında Türkçe metin "(Türkçe)" etiketiyle gösterilir. Otomatik çeviri yok
  (API anahtarı ve maliyet gerektirmez). Sabit sayfaların (hakkımda, alanlar, CV)
  İngilizcesi zorunlu, taslağı Claude yazar.
- **Fotoğraflar:** Paylaşım başına önerilen en fazla 4 fotoğraf. Fotoğraflar depoya
  girmeden önce küçültülür (uzun kenar ~2000px, JPEG/WebP). iPhone HEIC sorunu
  bu adımda çözülür. Böylece depo şişmez ve ücretsiz kalır.
- **Panelin kapsamı:** Telefondan yalnızca günlük paylaşımları eklenir/düzenlenir.
  Hakkımda, alan sayfaları, CV ve polaroidler bilgisayarda Claude ile güncellenir.
  Panel bu sayede basit kalır.

- **Fotoğrafın küçültülmesi (GitHub Pages ile):** Sunucu olmadığı için küçültme Actions'taki
  derleme adımında yapılır (Astro görsel optimizasyonu). Panel tarafında yükleme öncesi
  "fotoğraf en fazla ~5 MB, en fazla 4 adet" uyarısı gösterilir.
- **Lansman içeriği:** Henüz hazır metin/fotoğraf yok. İlk sürüm, bu konuşmada öğrenilenlerden
  Claude'un yazdığı **taslak metinlerle** açılır; her taslak metin içerik dosyasında `taslak: true`
  olarak işaretlenir ve Saltık onaylayana kadar sitede küçük bir "taslak" rozetiyle görünür.
  Fotoğraf yerine yönün renginde emoji/illüstrasyon yer tutucu kullanılır. Saltık metin ve
  fotoğrafları sonra panelden ya da Claude ile değiştirir. Uydurma olay/proje/maç bilgisi
  (prototipteki BAL maçı, Lizbon, UEFA delegesi gibi) gerçek sitede **yer almaz**; günlük boş
  başlar, ilk paylaşımı Saltık yapar.
- **Kişilerin görünmesi (KVKK/rıza/TFF):** Saltık henüz bir sınır belirtmedi. Güvenli varsayılan:
  her günlük paylaşımında zorunlu bir onay kutusu — "Fotoğraftaki kişilerden izin aldım /
  reşit olmayanların yüzü görünmüyor" — işaretlenmeden panel kaydetmez. Saltık bunu sonra
  kaldırabilir ya da TFF'ye özel kural ekletebilir.

## 8. Açık konular

Yok. (Saltık KVKK/TFF konusunda ek kural söylerse 7. bölümdeki varsayılan güncellenir.)
