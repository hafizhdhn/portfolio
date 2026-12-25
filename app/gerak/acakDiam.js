// Pengacak kelakuan Apis waktu berhenti: ngelus, garuk, diam, ketiduran, kaget bangun.

// Lama tiap kelakuan dalam detik: [paling cepat, paling lama]
const LAMA = {
  elus: [3.6, 8.4],
  garuk: [1.6, 3.2],
  diam: [1.6, 3],
  tidur: [5.2, 9.5],
  bangun: [1.2, 1.2],
};

function berikutnya(kelakuan) {
  if (kelakuan === 'tidur') return 'bangun';
  if (kelakuan === 'bangun') return 'elus';
  const dadu = Math.random(); // angka acak 0 sampai 1
  if (kelakuan === 'elus') return dadu < 0.26 ? 'tidur' : dadu < 0.68 ? 'garuk' : 'diam';
  return dadu < 0.88 ? 'elus' : 'tidur';
}

// `pasang` dipanggil tiap kali kelakuannya berganti. Hasilnya fungsi untuk menghentikan.
export function mulaiAcak(pasang) {
  let waktu;
  function ganti(kelakuan) {
    pasang(kelakuan);
    const [cepat, lama] = LAMA[kelakuan];
    waktu = setTimeout(() => ganti(berikutnya(kelakuan)), (cepat + Math.random() * (lama - cepat)) * 1000);
  }
  ganti('elus');
  return () => clearTimeout(waktu);
}
