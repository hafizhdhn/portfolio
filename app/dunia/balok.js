// Tombol "Jatuhkan balok": balok marun jatuh dan menumpuk di atap kampus.
const PAPAN = {
  l: { atap: [[720, 640], [732, 550], [935, 466], [972, 396], [1068, 466], [1105, 550]], kiri: 734, kanan: 1240, w: 78, h: 52 },
  h: { atap: [[96, 653], [101, 615], [186, 580], [202, 550], [242, 580], [257, 615]], kiri: 102, kanan: 306, w: 32, h: 21 },
};
const PALING_BANYAK = 14;

const atapDi = (x, d) => d.atap.reduce((y, [mulai, tinggi]) => (x >= mulai ? tinggi : y), d.atap[0][1]);

export function jatuhkan(papan) {
  const d = PAPAN[matchMedia('(max-aspect-ratio: 1/1)').matches ? 'h' : 'l'];
  let lama = [...papan.querySelectorAll('.balok-jatuh')];
  if (lama.length >= PALING_BANYAK) { // sudah penuh: bersihkan, mulai menumpuk lagi
    lama.forEach((b) => b.remove());
    lama = [];
  }
  const x = d.kiri + Math.random() * (d.kanan - d.kiri);
  let y = Math.min(atapDi(x, d), atapDi(x + d.w / 2, d), atapDi(x + d.w, d));
  for (const b of lama) {
    const bx = Number(b.dataset.x);
    if (Math.abs(bx - x) < d.w * 0.85) y = Math.min(y, Number(b.dataset.y));
  }
  y -= d.h - 4;
  const el = document.createElement('span');
  el.className = 'balok-jatuh';
  el.dataset.x = x;
  el.dataset.y = y;
  const miring = Math.random() * 14 - 7;
  el.style.cssText = `left:calc(${x} * var(--u));top:calc(${y} * var(--u));width:calc(${d.w} * var(--u));height:calc(${d.h} * var(--u));rotate:${miring}deg`;
  papan.append(el);
  if ('gerak' in document.documentElement.dataset) {
    el.animate([
      { translate: '0 -100vh', rotate: `${miring * 6}deg`, easing: 'cubic-bezier(.45,0,.9,.55)' },
      { translate: '0 0', rotate: `${miring}deg`, offset: 0.62, easing: 'ease-out' },
      { translate: '0 -14px', rotate: `${miring * 1.6}deg`, offset: 0.8, easing: 'ease-in' },
      { translate: '0 0', rotate: `${miring}deg` },
    ], { duration: 760 });
  }
}
