// Barang di tas bisa diseret, dan tetap bisa diklik atau ditekan Enter.
import { useRef } from 'react';

export function useSeret(saatKlik) {
  const s = useRef({ x: 0, y: 0, aktif: false, geser: false });
  return {
    onPointerDown(e) {
      if (e.pointerType === 'touch') return; // di HP, jari dipakai untuk scroll
      Object.assign(s.current, { aktif: true, geser: false, px: e.clientX, py: e.clientY });
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove(e) {
      const k = s.current;
      if (!k.aktif) return;
      const dx = e.clientX - k.px;
      const dy = e.clientY - k.py;
      if (!k.geser && Math.hypot(dx, dy) < 5) return;
      k.geser = true;
      e.currentTarget.dataset.seret = '';
      // Barangnya miring beberapa derajat, jadi arah kursor diputar balik dulu supaya pas.
      const miring = (-(parseFloat(getComputedStyle(e.currentTarget.parentElement).rotate) || 0) * Math.PI) / 180;
      const x = k.x + dx;
      const y = k.y + dy;
      e.currentTarget.style.translate = `${x * Math.cos(miring) - y * Math.sin(miring)}px ${x * Math.sin(miring) + y * Math.cos(miring)}px`;
    },
    onPointerUp(e) {
      const k = s.current;
      if (k.geser) { k.x += e.clientX - k.px; k.y += e.clientY - k.py; }
      k.aktif = false;
      delete e.currentTarget.dataset.seret;
    },
    onPointerCancel(e) { s.current.aktif = false; delete e.currentTarget.dataset.seret; },
    onClick() { if (!s.current.geser) saatKlik(); s.current.geser = false; },
  };
}
