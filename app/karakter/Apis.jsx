// Apis dan kucingnya. Cuma punya dua keadaan: jalan, atau berhenti sambil gendong kucing.
import { useEffect, useImperativeHandle, useRef } from 'react';
import { buatLangkah } from '../gerak/langkah.js';
import { mulaiAcak } from '../gerak/acakDiam.js';
import './karakter.css';

const TINGGI_GAMBAR = 1140; // tinggi viewBox kedua gambar
const TUNGGU_BERHENTI = 160; // milidetik tanpa gerak sebelum dianggap berhenti
const LANTAI = 'translate(0px, 0px) rotate(0deg)';
const GENDONG = 'translate(-590px, -285px) rotate(-8deg)'; // posisi kucing kalau sudah di pelukan
const PUNCAK = 'translate(-385px, -405px) rotate(-5deg)'; // titik tertinggi lompatan

const ambil = (nama) => fetch(`/karakter/${nama}.svg`).then((r) => {
  if (!r.ok) throw new Error(`${nama} gagal dimuat`);
  return r.text();
});

export default function Apis({ ref, label }) {
  const wadah = useRef(null);
  const alat = useRef(null); // fungsi penggerak, diisi setelah gambarnya sampai

  useEffect(() => {
    const el = wadah.current;
    const jalan = el.querySelector('.apis-jalan');
    const diam = el.querySelector('.apis-diam');
    let batal = false;
    let nungguBerhenti = null;
    let hentikanAcak = () => {};
    let lompatan;

    const terjeda = () => 'jeda' in document.documentElement.dataset;
    const pasangKelakuan = (k) => { diam.dataset.kelakuan = k; };

    function gendong() {
      el.dataset.keadaan = 'diam';
      hentikanAcak();
      hentikanAcak = mulaiAcak((k) => pasangKelakuan(terjeda() ? 'diam' : k));
    }

    function pasang([gambarJalan, gambarDiam]) {
      if (batal) return;
      // Kedua gambar ini file milik website sendiri, bukan tulisan dari pengunjung.
      jalan.innerHTML = gambarJalan;
      diam.innerHTML = gambarDiam;
      const kucing = jalan.querySelector('.kucing');
      kucing.style.transformBox = 'fill-box';
      kucing.style.transformOrigin = '50% 50%';
      const langkah = buatLangkah();
      const lompat = (kunci, lama, laju) => {
        lompatan?.cancel();
        lompatan = kucing.animate(kunci, { duration: lama, easing: laju, fill: 'forwards' });
        return lompatan;
      };

      function berhenti() {
        nungguBerhenti = null;
        // Kucing lompat ke pelukan dulu, baru gambarnya ditukar ke versi gendong.
        lompat([{ transform: LANTAI }, { transform: PUNCAK, offset: 0.65 }, { transform: GENDONG }], 340, 'ease-out').onfinish = () => {
          gendong();
          // Badan sedikit gepeng lalu balik, seolah menahan berat kucing.
          el.firstChild.animate([{ scale: '1 .95' }, { scale: '1 1.015', offset: 0.6 }, { scale: '1 1' }], { duration: 420, easing: 'ease-out' });
        };
      }

      alat.current = (piksel) => {
        if (Math.abs(piksel) < 0.2) return;
        if (nungguBerhenti === null) {
          hentikanAcak();
          const dariGendongan = el.dataset.keadaan === 'diam';
          el.dataset.keadaan = 'jalan';
          lompat([{ transform: dariGendongan ? GENDONG : LANTAI }, { transform: LANTAI }], 340, 'cubic-bezier(.5,0,.9,.6)');
        }
        jalan.dataset.pose = langkah(piksel / (el.offsetHeight / TINGGI_GAMBAR), performance.now());
        el.dataset.arah = piksel > 0 ? 'kanan' : 'kiri';
        clearTimeout(nungguBerhenti);
        nungguBerhenti = setTimeout(berhenti, TUNGGU_BERHENTI);
      };
      jalan.dataset.pose = 1;
      gendong();
    }

    Promise.all([ambil('apis-jalan'), ambil('apis-diam')]).then(pasang).catch(() => { /* gambar diamnya tetap tampil */ });
    return () => {
      batal = true;
      alat.current = null;
      clearTimeout(nungguBerhenti);
      hentikanAcak();
      lompatan?.cancel();
    };
  }, []);

  useImperativeHandle(ref, () => ({
    gerak: (piksel) => alat.current?.(piksel),
    el: () => wadah.current,
  }), []);

  return (
    <div className="apis" ref={wadah} data-keadaan="diam" data-arah="kanan" role="img" aria-label={label}>
      <div className="apis-badan" aria-hidden="true">
        <div className="apis-jalan" suppressHydrationWarning />
        <div className="apis-diam" data-kelakuan="diam" suppressHydrationWarning>
          <img src="/gambar/apis-diam.svg" alt="" width="1100" height="1140" />
        </div>
      </div>
    </div>
  );
}
