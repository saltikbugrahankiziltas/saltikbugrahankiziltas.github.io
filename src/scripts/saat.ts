// Maç saati: sayfa ne kadar kaydırıldıysa o kadar dakika (00:00 → 90+).
const kok = document.documentElement;
const saat = document.getElementById('saat');
const dk = document.getElementById('dk');
const devre = document.getElementById('devre');

function guncelle() {
  const max = kok.scrollHeight - innerHeight;
  const o = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
  const sn = Math.round(o * 5400);
  if (dk) dk.textContent = o >= 1 ? '90+' : `${String(Math.floor(sn / 60)).padStart(2, '0')}:${String(sn % 60).padStart(2, '0')}`;
  if (devre && saat) devre.textContent = saat.dataset[o === 0 ? 'd0' : o < 0.5 ? 'd1' : o < 1 ? 'd2' : 'd3'] ?? '';
  kok.style.setProperty('--ilerleme', `${(o * 100).toFixed(2)}%`);
}
addEventListener('scroll', guncelle, { passive: true });
addEventListener('resize', guncelle);
guncelle();
