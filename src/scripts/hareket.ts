// "Hareketi durdur" düğmesi: animasyonları ve geçişleri durdurur, seçimi hatırlar.
const ANAHTAR = 'hareket';
const kok = document.documentElement;

function oku(): string | null {
  try { return localStorage.getItem(ANAHTAR); } catch { return null; }
}
function yaz(v: string) {
  try { localStorage.setItem(ANAHTAR, v); } catch { /* depolama kapalı olabilir */ }
}

export function hareketDurdu(): boolean {
  return kok.dataset.hareket === 'durdu' || matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const dugme = document.getElementById('hareket-dugme') as HTMLButtonElement | null;
function guncelle() {
  const durdu = kok.dataset.hareket === 'durdu';
  if (!dugme) return;
  dugme.textContent = durdu ? dugme.dataset.baslat! : dugme.dataset.durdur!;
}
if (oku() === 'durdu') kok.dataset.hareket = 'durdu';
guncelle();
dugme?.addEventListener('click', () => {
  const durdu = kok.dataset.hareket !== 'durdu';
  if (durdu) kok.dataset.hareket = 'durdu';
  else delete kok.dataset.hareket;
  yaz(durdu ? 'durdu' : 'oynat');
  guncelle();
  kok.dispatchEvent(new CustomEvent('hareket-degisti'));
});
