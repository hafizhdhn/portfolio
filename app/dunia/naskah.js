// Naskah gerak: siapa bergerak ke mana, dari p berapa sampai p berapa.
// p = jumlah layar yang sudah digulir. Ubah angka di sini untuk mengubah tempo cerita.
import { LAJU, buatLinimasa, diam, geser, menuju } from '../gerak/linimasa.js';
import * as P from './posisi.js';

export const PANJANG = 13.6; // seluruh cerita sepanjang 13,6 layar

// Kapan dunia diam di tiap level, dan kapan ia berjalan ke level berikutnya.
const PINDAH = [[3.8, 4.6], [6.3, 7.1], [8.6, 9.4], [10.6, 11.4]];
// Titik berhenti yang enak dilihat untuk menu "Pindah adegan".
export const TITIK = [0, 1.05, 3.45, 6.1, 8.35, 10.3, 13.1];

export function adeganDi(p) {
  if (p < 0.5) return 0;
  if (p < 2.55) return 1;
  return 2 + PINDAH.filter(([a, b]) => p > (a + b) / 2).length;
}

export function susun(akar, jenis) {
  const g = buatLinimasa();
  const cari = (nama) => akar.querySelector(`[data-b="${nama}"]`);
  const semuaKata = (adegan) => akar.querySelector(`[data-adegan="${adegan}"] .kata`);
  const ke = (nama, langkah) => g.jalur(cari(nama), langkah);
  // Benda yang masuk dari luar layar. Sebelum gilirannya ia transparan, supaya tidak kelihatan di adegan lain.
  const datang = (nama, asal, mulai, sampai, dx, dy, putar, laju = LAJU.mantul) => asal && ke(nama, [
    [mulai, geser(asal, dx, dy, putar, { opacity: 0 })],
    [mulai + 0.02, geser(asal, dx, dy, putar, { opacity: 1 }), laju],
    [sampai, diam(asal, { opacity: 1 })],
  ]);
  const pudar = (nama, langkah) => ke(nama, langkah.map(([p, o]) => [p, { opacity: o }]));

  /* ---------- Kamar: utuh, kebongkar, lalu masuk ke layar laptop ---------- */
  const urut = Object.keys(P.BONGKAR);
  urut.forEach((n, i) => {
    const asal = P.KAMAR[n][jenis];
    const bongkar = P.BONGKAR[n]?.[jenis];
    const masuk = P.MASUK[n]?.[jenis];
    if (!asal || !bongkar || !masuk) return;
    const jeda = i * 0.03; // lepas satu per satu
    const kabur = !['laptop', 'isi-layar-laptop'].includes(n);
    ke(`kamar/${n}`, [
      [0.08 + jeda, diam(asal, { opacity: 1 }), LAJU.halus],
      [0.8 + jeda * 0.4, menuju(asal, bongkar, { opacity: 1 })],
      [1.3, menuju(asal, bongkar, { opacity: 1 }), LAJU.halus],
      [2.05, menuju(asal, masuk, { opacity: 1 }), LAJU.keluar],
      [kabur ? 2.6 : 2.2, menuju(asal, kabur ? [masuk[0] + (masuk[0] - (jenis === 'l' ? 720 : 180)) * 1.6, masuk[1] + (masuk[1] - 380) * 1.6, masuk[2] * 1.9, masuk[3] * 1.9, (masuk[4] ?? 0) * 1.5] : masuk, { opacity: 0 })],
    ]);
  });
  const lepas = jenis === 'l' ? [690, 420, 90, 90] : [120, 520, 40, 40]; // kertas keluar dari arah meja
  Object.keys(P.TERBANG).forEach((n) => {
    const asal = P.TERBANG[n][jenis];
    const masuk = P.MASUK[n]?.[jenis];
    if (!asal || !masuk) return;
    const tokoh = n === 'apis-jalan' || n === 'kucing-jalan';
    const mulai = n === 'apis-jalan' ? (jenis === 'l' ? [1167, 287, 159, 470] : [252, 477, 77, 226])
      : n === 'kucing-jalan' ? (jenis === 'l' ? [1150, 440, 150, 132] : [240, 560, 70, 62]) : [lepas[0], lepas[1], asal[2] * 0.3, asal[3] * 0.3, 0];
    ke(`kamar/${n}`, [
      [0.1, menuju(asal, mulai, { opacity: 0 })],
      [0.13, menuju(asal, mulai, { opacity: tokoh ? 1 : 0 }), LAJU.halus],
      [0.85, menuju(asal, asal, { opacity: 1 })],
      [1.3, menuju(asal, asal, { opacity: 1 }), LAJU.halus],
      [2.05, menuju(asal, masuk, { opacity: 1 }), LAJU.keluar],
      [2.6, menuju(asal, [masuk[0], masuk[1] + 900, masuk[2] * 1.6, masuk[3] * 1.6, 20], { opacity: 1 })],
    ]);
  });
  pudar('kamar/cahaya-layar', [[0, 1], [0.1, 1], [0.45, 0]]);
  ke('kamar/lantai', [[0.1, { opacity: 1, translate: '0 0' }, LAJU.keluar], [0.6, { opacity: 0, translate: '0 calc(140 * var(--u))' }]]);
  ke('kamar/rumput', [[0.1, { opacity: 1, translate: '0 0' }], [0.5, { opacity: 0, translate: '0 calc(140 * var(--u))' }]]);
  g.jalur(semuaKata('kamar'), [[0.05, { opacity: 1, translate: '0 0' }, LAJU.keluar], [0.45, { opacity: 0, translate: '0 -70px' }]]);
  // Layar laptop berlubang, lubangnya membesar sampai semuanya gelap, lalu kita masuk ke lorongnya.
  const lubang = (jari, [x, y]) => `circle(calc(${jari} * var(--u)) at calc(100vw + ${x} * var(--u)) calc(100vh + ${y} * var(--u)))`;
  const pusat = jenis === 'l' ? [[1103, 306], [720, 400], 1500] : [[212, 400], [180, 380], 760];
  ke('kamar/lubang', [
    [1.3, { opacity: 1, clipPath: lubang(0, pusat[0]) }, LAJU.keluar],
    [1.95, { opacity: 1, clipPath: lubang(pusat[2], pusat[1]) }],
    [2.35, { opacity: 1, clipPath: lubang(pusat[2] * 1.5, pusat[1]) }],
    [2.7, { opacity: 0, clipPath: lubang(pusat[2] * 1.5, pusat[1]) }],
  ]);
  ke('kamar/lorong', [[1.3, { scale: 0.5 }, LAJU.masuk], [2.1, { scale: 1 }, LAJU.keluar], [2.7, { scale: 3 }]]);
  ke('dialog/0', [[0.5, { opacity: 0, translate: '0 24px' }, LAJU.mantul], [0.75, { opacity: 1, translate: '0 0' }], [1.35, { opacity: 1, translate: '0 0' }], [1.5, { opacity: 0, translate: '0 -12px' }]]);
  ke('dialog/1', [[1.55, { opacity: 0, translate: '0 24px' }, LAJU.mantul], [1.75, { opacity: 1, translate: '0 0' }], [2.3, { opacity: 1, translate: '0 0' }], [2.45, { opacity: 0, translate: '0 -12px' }]]);
  pudar('kamar/latar', [[2.1, 1], [2.2, 0]]);

  /* ---------- Dunia bergeser: laptop ke samping, HP ke atas ---------- */
  const tempat = (i) => ({ translate: jenis === 'l' ? `${-100 * i}% 0` : `0 ${-100 * i}%` });
  const jejak = [[0, tempat(0)]];
  PINDAH.forEach(([a, b], i) => jejak.push([a, tempat(i), LAJU.halus], [b, tempat(i + 1)]));
  g.jalur(cari('strip'), [...jejak, [PANJANG, tempat(4)]]);

  /* ---------- Level 1: kertas gadai terbang dari buku, HP mendarat ---------- */
  const k = P.KUNTUM;
  g.jalur(semuaKata('kuntum'), [[2.6, { opacity: 0, translate: '0 40px' }, LAJU.masuk], [2.95, { opacity: 1, translate: '0 0' }]]);
  ke('kuntum/buku-koperasi', [[2.4, geser(k['buku-koperasi'][jenis], 0, 500, 14), LAJU.masuk], [2.85, diam(k['buku-koperasi'][jenis])]]);
  ke('kuntum/hp', [[2.75, geser(k.hp[jenis], jenis === 'l' ? 420 : 200, -60, 24), LAJU.mantul], [3.3, diam(k.hp[jenis])]]);
  ke('kuntum/foto', [[2.65, geser(k.foto[jenis], 0, -640, -14), LAJU.mantul], [3.15, diam(k.foto[jenis])]]);
  ['kertas-1', 'kertas-2', 'kertas-3'].forEach((n, i) => {
    const a = k[n][jenis];
    const b = k['buku-koperasi'][jenis];
    if (a) ke(`kuntum/${n}`, [[2.8 + i * 0.1, menuju(a, [b[0] + b[2] / 2, b[1] + b[3] * 0.2, a[2] * 0.3, a[3] * 0.3, -80], { opacity: 0 }), LAJU.masuk], [3.3 + i * 0.1, diam(a, { opacity: 1 })], [4.6, geser(a, -20, -30, (a[4] ?? 0) + 16, { opacity: 1 })]]);
  });

  /* ---------- Level 2: chat menumpuk, lalu masuk kamar dan lampunya menyala ---------- */
  P.HILWA.chat.forEach((c, i) => {
    const a = c[jenis];
    const t = P.tujuanChat(i, jenis);
    const muncul = 4.35 + i * 0.13;
    const masuk = 5.15 + i * 0.13;
    ke(`hilwa/chat-${i}`, [
      [muncul, { ...diam(a), scale: 0, opacity: 1 }, LAJU.mantul],
      [muncul + 0.18, diam(a, { opacity: 1 })],
      [masuk, diam(a, { opacity: 1 }), LAJU.halus],
      [masuk + 0.24, menuju(a, t, { opacity: 1 })],
      [masuk + 0.28, menuju(a, t, { opacity: 0 })],
    ]);
  });
  P.HILWA.petak.forEach((_, i) => pudar(`hilwa/nyala-${i}`, [[5.36 + i * 0.13, 0], [5.42 + i * 0.13, 1]]));
  datang('hilwa/lorong', P.HILWA.lorong[jenis], 5.3, 5.75, -60, -760, -16);
  datang('hilwa/kamar', P.HILWA.kamar[jenis], 5.45, 5.9, jenis === 'l' ? -60 : 60, -760, 16);

  /* ---------- Level bonus: balok kampus jatuh satu per satu ---------- */
  P.ROBLOX.blok.forEach(([n, letak, miring], i) => {
    const a = letak[jenis];
    const t = 6.95 + i * 0.13;
    const pantul = jenis === 'l' ? 14 : 6;
    ke(`roblox/${n}`, [
      [t, geser(a, 0, -900, miring, { opacity: 0 })],
      [t + 0.01, geser(a, 0, -900, miring, { opacity: 1 }), LAJU.jatuh],
      [t + 0.22, diam(a, { opacity: 1 }), 'ease-out'],
      [t + 0.28, geser(a, 0, -pantul, miring / 8, { opacity: 1 }), 'ease-in'],
      [t + 0.34, diam(a, { opacity: 1 })],
    ]);
  });
  datang('roblox/foto', P.ROBLOX.foto[jenis], 7, 7.5, 0, -700, -10);

  /* ---------- Isi tas: tas dibalik, barangnya tumpah ---------- */
  const tas = P.TAS.tas[jenis];
  const balik = jenis === 'l' ? [561, 0, 340, 390, -168] : [120, 250, 120, 138, -168];
  ke('tas/tas', [[9, menuju(tas, [balik[0], balik[1] - 400, balik[2], balik[3], 0], { opacity: 0 })], [9.02, menuju(tas, [balik[0], balik[1] - 400, balik[2], balik[3], 0], { opacity: 1 }), LAJU.masuk], [9.35, menuju(tas, balik, { opacity: 1 })], [9.6, menuju(tas, [balik[0], balik[1] - 20, balik[2], balik[3], -174], { opacity: 1 }), LAJU.halus], [10, diam(tas, { opacity: 1 })]]);
  P.TAS.barang.forEach(([n, , letak, tumpah], i) => {
    const a = letak[jenis];
    const t = 9.3 + i * 0.018;
    const mulut = [balik[0] + balik[2] / 2 - 10, balik[1] + balik[3] * 0.75, a[2] * 0.4, a[3] * 0.4, tumpah[2] * 3];
    const tengah = jenis === 'l' ? [tumpah[0], tumpah[1], a[2] * 0.8, a[3] * 0.8, tumpah[2]] : [130 + (i % 4) * 24, 420 + (i % 3) * 30, a[2] * 0.8, a[3] * 0.8, tumpah[2]];
    ke(`tas/${n}`, [[t, menuju(a, mulut, { opacity: 0 }), 'ease-in'], [t + 0.05, menuju(a, mulut, { opacity: 1 }), LAJU.masuk], [t + 0.25, menuju(a, tengah, { opacity: 1 }), LAJU.mantul], [t + 0.6, diam(a, { opacity: 1 })]]);
  });
  pudar('tas/nama', [[9.85, 0], [10.1, 1]]);
  datang('tas/foto', P.TAS.foto[jenis], 9.7, 10.15, 0, -600, 10);

  /* ---------- Panggung: tirai terbuka, foto turun ---------- */
  const s = P.PANGGUNG;
  ke('panggung/tirai-kiri', [[11.45, { translate: '0 0' }, LAJU.halus], [12, { translate: jenis === 'l' ? '-82% 0' : '-88% 0' }]]);
  ke('panggung/tirai-kanan', [[11.45, { translate: '0 0' }, LAJU.halus], [12, { translate: jenis === 'l' ? '82% 0' : '88% 0' }]]);
  pudar('panggung/sorot', [[11.7, 0], [11.95, 1]]);
  g.jalur(semuaKata('panggung'), [[11.6, { opacity: 0 }], [11.9, { opacity: 1 }]]);
  const u = s.utamaKecil[jenis];
  const besar = s.utama[jenis];
  ke('panggung/utama', [
    [11.58, menuju(u, [besar[0], besar[1] - 900, besar[2], besar[3], -5], { opacity: 0 })],
    [11.6, menuju(u, [besar[0], besar[1] - 900, besar[2], besar[3], -5], { opacity: 1 }), LAJU.masuk],
    [11.98, menuju(u, [...besar.slice(0, 4), 1.6], { opacity: 1 }), 'ease-in-out'],
    [12.08, menuju(u, [...besar.slice(0, 4), -0.8], { opacity: 1 }), 'ease-in-out'],
    [12.18, menuju(u, besar, { opacity: 1 })],
    [12.5, menuju(u, besar, { opacity: 1 }), LAJU.halus],
    [12.95, diam(u, { opacity: 1 })],
  ]);
  datang('panggung/koran', s.koran[jenis], 12.5, 12.95, 0, -800, -16);
  datang('panggung/semua', s.semua[jenis], 12.6, 13.05, 100, -800, 16);
  ['kas', 'tangga', 'topeng'].forEach((n, i) => {
    const a = s[n][jenis];
    ke(`panggung/${n}`, [[12.6 + i * 0.08, geser(a, 0, 200, 0, { opacity: 0 }), LAJU.mantul], [12.95 + i * 0.08, diam(a, { opacity: 1 })]]);
  });
  g.jalur(cari('panggung/panah'), [[12.1, { strokeDashoffset: 1 }], [12.3, { strokeDashoffset: 0 }]]);
  pudar('panggung/ini', [[12.05, 0], [12.15, 1]]);

  /* ---------- Apis: jalan terus menemani cerita ---------- */
  const titik = P.APIS[jenis];
  const dasar = titik[0];
  const letakApis = (i, naik = 0) => ({ translate: `calc(${titik[i][0] - dasar[0]} * var(--u)) calc(${naik} * var(--u))`, scale: (titik[i][1] / dasar[1]).toFixed(4) });
  const tinggi = jenis === 'l' ? 900 : 760;
  const langkahApis = [
    [0, { ...letakApis(0), opacity: 1 }], [0.1, { ...letakApis(0), opacity: 1 }], [0.13, { ...letakApis(0), opacity: 0 }],
    [2.44, { ...letakApis(0), opacity: 0 }], [2.45, { ...letakApis(1, -tinggi), opacity: 0 }], [2.46, { ...letakApis(1, -tinggi), opacity: 1 }, LAJU.jatuh],
    [2.85, { ...letakApis(1), opacity: 1 }],
  ];
  PINDAH.forEach(([a, b], i) => langkahApis.push([a, { ...letakApis(i + 1), opacity: 1 }, LAJU.halus], [b, { ...letakApis(i + 2), opacity: 1 }]));
  langkahApis.push([PANJANG, { ...letakApis(5), opacity: 1 }]);
  ke('apis', langkahApis);
  ke('tanah', [[2.3, { opacity: 0 }], [2.6, { opacity: 1 }], [PANJANG, { opacity: 1 }]]);

  return g;
}

// Seberapa jauh Apis "berjalan" di p ini, dalam piksel layar. Dipakai untuk langkah kakinya.
const halus = (t) => t * t * (3 - 2 * t);
export function jejakKaki(p, jenis, lebarLayar, u) {
  const titik = P.APIS[jenis];
  let x = titik[1][0] * u;
  PINDAH.forEach(([a, b], i) => {
    const t = halus(Math.min(1, Math.max(0, (p - a) / (b - a))));
    x += t * ((titik[i + 2][0] - titik[i + 1][0]) * u + (jenis === 'l' ? lebarLayar : 0));
  });
  return x;
}
