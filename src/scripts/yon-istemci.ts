// "Hangi Saltık?" yön seçici: sayfayı seçilen yöne büründürür.
import { YONLER, yonuCoz, type Yon, type Tema } from '../lib/yonler';
import { hareketDurdu } from './hareket';

interface YonVeri {
  girisBaslikHtml: string; girisAlt: string; hakkimdaBaslikHtml: string; hakkimdaHtml: string;
  iletisimBaslikHtml: string; kartRol: string; kartAlt: string; emoji: string; rol: string;
  taslak: boolean; alanAdi: string; tema: Tema; motifHtml: string;
  suSiralar: { alan: string; baslik: string } | null;
}
interface SayfaVeri {
  dil: 'tr' | 'en';
  metin: { yalnizca: string; hepsiniGoster: string };
  yonler: Record<Yon, YonVeri>;
}

const veri = JSON.parse(document.getElementById('yon-veri')!.textContent!) as SayfaVeri;
const kok = document.documentElement;
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T | null;
let gecerli: Yon = 'hepsi';
let rolZamanlayici: number | undefined;

function rolleriBaslat(rol: string) {
  window.clearInterval(rolZamanlayici);
  const el = $('rol');
  if (!el) return;
  const roller = rol.split('|');
  let i = 0;
  el.textContent = roller[0];
  if (roller.length > 1 && !hareketDurdu()) {
    rolZamanlayici = window.setInterval(() => {
      i = (i + 1) % roller.length;
      el.textContent = roller[i];
    }, 2200);
  }
}

function gunluguSuz(yon: Yon) {
  const kartlar = [...document.querySelectorAll<HTMLElement>('.gunluk-kart')];
  const eslesen = kartlar.filter((k) => yon === 'hepsi' || k.dataset.alan === yon);
  const gorunen = yon === 'hepsi' ? eslesen.slice(0, 3) : eslesen;
  kartlar.forEach((k) => (k.hidden = !gorunen.includes(k)));
  const bos = $('gunluk-bos');
  if (bos) bos.hidden = gorunen.length > 0;
  const bilgi = $('filtre-bilgi');
  if (!bilgi) return;
  if (yon === 'hepsi' || kartlar.length === 0) {
    bilgi.hidden = true;
    bilgi.textContent = '';
    return;
  }
  bilgi.hidden = false;
  bilgi.textContent = veri.metin.yalnizca.replace('{x}', veri.yonler[yon].alanAdi) + ' · ';
  const d = document.createElement('button');
  d.type = 'button';
  d.textContent = veri.metin.hepsiniGoster;
  d.addEventListener('click', () => {
    yonUygula('hepsi');
    $('gunluk-baslik')?.focus();
  });
  bilgi.append(d);
}

export function yonUygula(yon: Yon, { gecmis = true, cevir = true } = {}) {
  const v = veri.yonler[yon];
  gecerli = yon;
  kok.dataset.yon = yon;
  (['bg1', 'bg2', 'bg3', 'acc', 's1', 's2', 's3'] as const).forEach((k) => kok.style.setProperty(`--${k}`, v.tema[k]));

  const motif = $('motif');
  if (motif) motif.innerHTML = v.motifHtml;
  const yaz = (id: string, html: string) => { const el = $(id); if (el) el.innerHTML = html; };
  const metin = (id: string, s: string) => { const el = $(id); if (el) el.textContent = s; };
  yaz('giris-baslik', v.girisBaslikHtml);
  metin('giris-alt', v.girisAlt);
  yaz('hakkimda-baslik', v.hakkimdaBaslikHtml);
  yaz('hakkimda-govde', v.hakkimdaHtml);
  yaz('iletisim-baslik', v.iletisimBaslikHtml);
  metin('kart-rol', v.kartRol);
  metin('kart-alt', v.kartAlt);
  metin('kart-emoji', v.emoji);
  const rozet = $('hakkimda-taslak');
  if (rozet) rozet.hidden = !v.taslak;
  rolleriBaslat(v.rol);

  const su = $<HTMLAnchorElement>('su-siralar');
  if (su) {
    su.hidden = !v.suSiralar;
    metin('su-siralar-alan', v.suSiralar?.alan ?? '');
    metin('su-siralar-baslik', v.suSiralar?.baslik ?? '');
  }

  document.querySelectorAll<HTMLElement>('.yon-dugme').forEach((b) => {
    if (b.dataset.yon === yon) b.setAttribute('aria-current', 'true');
    else b.removeAttribute('aria-current');
  });
  gunluguSuz(yon);

  if (cevir && !hareketDurdu()) {
    const kart = $('yaka-karti');
    if (kart) {
      kart.classList.remove('don');
      void kart.offsetWidth;
      kart.classList.add('don');
      window.setTimeout(() => kart.classList.remove('don'), 500);
    }
  }

  if (gecmis) {
    const url = new URL(location.href);
    if (yon === 'hepsi') url.searchParams.delete('yon');
    else url.searchParams.set('yon', yon);
    history.replaceState(null, '', url);
  }
}

function sonraki() {
  yonUygula(YONLER[(YONLER.indexOf(gecerli) + 1) % YONLER.length]);
}

// Alan kartları (a.alan) gerçek bağlantıdır: kendi sayfasına gider.
document.querySelectorAll<HTMLAnchorElement>('a.yon-dugme').forEach((a) =>
  a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    yonUygula(yonuCoz(a.dataset.yon));
  }),
);
const kart = $('yaka-karti');
if (kart) {
  kart.setAttribute('role', 'button');
  kart.tabIndex = 0;
  kart.setAttribute('aria-label', kart.dataset.etiket ?? '');
}
kart?.addEventListener('click', sonraki);
kart?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    sonraki();
  }
});
$('baska-kimlik')?.addEventListener('click', sonraki);
kok.addEventListener('hareket-degisti', () => rolleriBaslat(veri.yonler[gecerli].rol));

yonUygula(yonuCoz(new URLSearchParams(location.search).get('yon')), { gecmis: false, cevir: false });
