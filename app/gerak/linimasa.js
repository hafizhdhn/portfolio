// Garis waktu buatan sendiri di atas Web Animations API.
// Semua animasi dijeda, lalu waktunya kita putar maju mundur mengikuti scroll.
// Satuan p = satu tinggi layar. p = 2 artinya sudah scroll sejauh dua layar.

export function buatLinimasa() {
  const daftar = [];
  return {
    // langkah: [[p, gaya, laju?], ...]. laju = cara bergerak menuju langkah berikutnya.
    jalur(el, langkah) {
      if (!el) return;
      const awal = langkah[0][0];
      const akhir = langkah[langkah.length - 1][0];
      const kunci = langkah.map(([p, gaya, laju]) => ({ ...gaya, offset: (p - awal) / (akhir - awal), easing: laju ?? 'linear' }));
      const animasi = el.animate(kunci, { duration: (akhir - awal) * 1000, delay: awal * 1000, fill: 'both' });
      animasi.pause();
      daftar.push({ animasi, awal: awal * 1000, akhir: akhir * 1000 - 0.01, waktu: null });
    },
    ke(p) {
      for (const d of daftar) {
        const waktu = Math.min(Math.max(p * 1000, d.awal), d.akhir);
        if (waktu === d.waktu) continue; // tidak berubah, tidak perlu disentuh
        d.animasi.currentTime = waktu;
        d.waktu = waktu;
      }
    },
    hapus() { for (const d of daftar) d.animasi.cancel(); },
  };
}

// Mengubah "posisi asal" jadi "posisi tujuan" lewat geser, besar, dan putar.
// Posisi ditulis [x, y, lebar, tinggi, putaran] dengan satuan papan gambar.
export function menuju(asal, tujuan, tambahan) {
  const [x, y, w, h, r = 0] = tujuan;
  const dx = x + w / 2 - (asal[0] + asal[2] / 2);
  const dy = y + h / 2 - (asal[1] + asal[3] / 2);
  return {
    translate: `calc(${dx.toFixed(1)} * var(--u)) calc(${dy.toFixed(1)} * var(--u))`,
    scale: (w / asal[2]).toFixed(4),
    rotate: `${r}deg`,
    ...tambahan,
  };
}
export const diam = (asal, tambahan) => menuju(asal, asal, tambahan);
export const geser = (asal, dx, dy, putar = asal[4] ?? 0, tambahan) =>
  ({ ...menuju(asal, [asal[0] + dx, asal[1] + dy, asal[2], asal[3], putar]), ...tambahan });

export const LAJU = {
  masuk: 'cubic-bezier(.22,.8,.3,1)', // cepat lalu melambat
  keluar: 'cubic-bezier(.6,0,.85,.4)', // pelan lalu cepat
  halus: 'cubic-bezier(.6,0,.3,1)', // pelan di dua ujung
  jatuh: 'cubic-bezier(.45,0,.9,.55)', // seperti ditarik gravitasi
  mantul: 'cubic-bezier(.3,1.6,.5,1)', // kelebihan sedikit lalu balik
};
