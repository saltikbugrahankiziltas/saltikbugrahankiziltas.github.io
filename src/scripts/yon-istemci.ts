// Ana sayfadaki "oyuncu değişikliği": seçilen göreve göre formu yeniden doldurur.
import { YONLER, yonuCoz, type Yon } from '../lib/yonler';
import { hareketDurdu } from './hareket';

interface YonVeri {
  girisBaslikHtml: string; girisAlt: string; hakkimdaBaslikHtml: string; hakkimdaHtml: string;
  iletisimBaslikHtml: string; kartRol: string; no: string; murekkep: string; rol: string;
  taslak: boolean; alanAdi: string; hisMetin: string; sayfa: string;
  suSiralar: { alan: string; baslik: string } | null;
}
interface SayfaVeri {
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

export function yonUygula(yon: Yon, { gecmis = true, tabela = true } = {}) {
  const v = veri.yonler[yon];
  const onceki = veri.yonler[gecerli];
  gecerli = yon;
  kok.dataset.yon = yon;
  kok.style.setProperty('--murekkep', v.murekkep);

  const yaz = (id: string, html: string) => { const el = $(id); if (el) el.innerHTML = html; };
  const metin = (id: string, s: string) => { const el = $(id); if (el) el.textContent = s; };
  if (tabela) {
    metin('cikan', onceki.no);
    metin('giren', v.no);
    const t = $('tabela');
    if (t && !hareketDurdu()) {
      t.classList.remove('degisti');
      void t.offsetWidth;
      t.classList.add('degisti');
    }
  } else {
    metin('giren', v.no);
  }
  metin('kart-no', v.no);
  metin('kart-rol', v.kartRol);
  yaz('giris-baslik', v.girisBaslikHtml);
  metin('giris-alt', v.girisAlt);
  metin('kart-his', v.hisMetin);
  const bag = $<HTMLAnchorElement>('gorev-bag');
  if (bag) {
    bag.hidden = yon === 'hepsi';
    bag.href = v.sayfa;
  }
  yaz('hakkimda-baslik', v.hakkimdaBaslikHtml);
  yaz('hakkimda-govde', v.hakkimdaHtml);
  yaz('iletisim-baslik', v.iletisimBaslikHtml);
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

// Sahadaki numaralar (a.alan) gerçek bağlantıdır: görevin kendi sayfasına gider.
document.querySelectorAll<HTMLAnchorElement>('a.yon-dugme').forEach((a) =>
  a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    yonUygula(yonuCoz(a.dataset.yon));
  }),
);

// Tabela: tıklayınca ya da Enter/boşlukla sıradaki göreve geçer.
const tabela = $('tabela');
if (tabela) {
  tabela.setAttribute('role', 'button');
  tabela.tabIndex = 0;
  tabela.setAttribute('aria-label', tabela.dataset.etiket ?? '');
  tabela.addEventListener('click', sonraki);
  tabela.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      sonraki();
    }
  });
}
kok.addEventListener('hareket-degisti', () => rolleriBaslat(veri.yonler[gecerli].rol));

// Düdük: ses tarayıcıda üretilir (dosya yok), yalnızca tıklayınca çalar.
$('duduk')?.addEventListener('click', (e) => {
  try {
    const A = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const t = A.currentTime;
    const k = A.createGain();
    k.gain.setValueAtTime(0, t);
    k.gain.linearRampToValueAtTime(0.16, t + 0.03);
    k.gain.setValueAtTime(0.16, t + 0.5);
    k.gain.linearRampToValueAtTime(0, t + 0.62);
    k.connect(A.destination);
    const tr = A.createOscillator();
    const tg = A.createGain();
    tr.frequency.value = 38;
    tg.gain.value = 90;
    tr.connect(tg);
    for (const f of [2650, 2790]) {
      const o = A.createOscillator();
      o.frequency.value = f;
      tg.connect(o.frequency);
      o.connect(k);
      o.start(t);
      o.stop(t + 0.65);
    }
    tr.start(t);
    tr.stop(t + 0.65);
  } catch { /* ses desteklenmiyorsa sessizce geç */ }
  const d = e.currentTarget as HTMLElement;
  d.classList.remove('caliyor');
  void d.offsetWidth;
  d.classList.add('caliyor');
});

yonUygula(yonuCoz(new URLSearchParams(location.search).get('yon')), { gecmis: false, tabela: false });
