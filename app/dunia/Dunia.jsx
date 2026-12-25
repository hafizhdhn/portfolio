// Panggung utama halaman beranda: satu layar yang menempel, isinya digerakkan oleh scroll.
import { useEffect, useRef, useState } from 'react';
import Apis from '../karakter/Apis.jsx';
import Doodle from '../komponen/Doodle.jsx';
import { useIsi } from '../isi/pakai.js';
import Benda from './Benda.jsx';
import { Hilwa, Kuntum, Panggung, Roblox, Tas } from './Adegan.jsx';
import { PANJANG, TITIK, adeganDi, jejakKaki, susun } from './naskah.js';
import * as P from './posisi.js';
import './dunia.css';

const HP = '(max-aspect-ratio: 1/1)';
const KEHALUSAN = 0.13; // makin kecil, makin lembut mengejar scroll
const LAPTOP = ['laptop', 'isi-layar-laptop'];
const NAMA = ['kuntum', 'hilwa', 'roblox', 'tas', 'panggung'];

// Menggulir sendiri ke satu titik. Batal begitu pengunjung menggulir sendiri.
function gulirKe(y, lama) {
  const awal = window.scrollY;
  if (!lama) { window.scrollTo(0, y); return; }
  const mulai = performance.now();
  let jalan = true;
  const batal = () => { jalan = false; };
  const acara = ['wheel', 'touchstart', 'keydown'];
  acara.forEach((a) => window.addEventListener(a, batal, { once: true, passive: true }));
  (function maju(kini) {
    if (!jalan) return;
    const t = Math.min(1, Math.max(0, (kini - mulai) / lama));
    window.scrollTo(0, awal + (y - awal) * (t * t * (3 - 2 * t)));
    if (t < 1) requestAnimationFrame(maju);
    else acara.forEach((a) => window.removeEventListener(a, batal));
  })(mulai);
}

function pasangMesin(akar, apis, saatAdegan) {
  const layar = akar.querySelector('.layar');
  const ukur = akar.querySelector('.ukur');
  const papanAdegan = NAMA.map((n) => akar.querySelector(`[data-adegan="${n}"]`));
  const kamar = akar.querySelector('.kamar');
  const media = matchMedia(HP);
  let jenis;
  let linimasa;
  let satuan; // tinggi satu "layar" dalam piksel
  let u;
  let nilai = null; // p yang sedang digambar
  let kaki = 0;
  let bingkai = 0;
  let adegan = -1;

  const target = () => Math.min(PANJANG, Math.max(0, -akar.getBoundingClientRect().top / satuan));

  function gambar(p) {
    linimasa.ke(p);
    const x = jejakKaki(p, jenis, layar.clientWidth, u);
    apis.current?.gerak(x - kaki);
    kaki = x;
    const a = adeganDi(p);
    if (a !== adegan) { adegan = a; saatAdegan(a); }
    kamar.toggleAttribute('data-jauh', p > 2.75);
    // Adegan yang tidak kelihatan berhenti bergetar supaya hemat baterai.
    const awal = [2.2, 3.7, 6.2, 8.5, 10.5];
    const akhir = [4.7, 7.2, 9.5, 11.5, 99];
    papanAdegan.forEach((el, i) => el.toggleAttribute('data-jauh', p < awal[i] || p > akhir[i]));
  }

  function putar() {
    bingkai = 0;
    const t = target();
    const selisih = t - nilai;
    nilai = Math.abs(selisih) < 0.0008 ? t : nilai + selisih * KEHALUSAN;
    gambar(nilai);
    if (nilai !== t) bingkai = requestAnimationFrame(putar);
  }
  const bangun = () => { if (!bingkai) bingkai = requestAnimationFrame(putar); };

  function siapkan() {
    satuan = ukur.offsetHeight;
    if (!satuan) return; // sedang disembunyikan
    u = ukur.getBoundingClientRect().width / 100;
    const baru = media.matches ? 'h' : 'l';
    if (baru !== jenis) {
      linimasa?.hapus();
      jenis = baru;
      linimasa = susun(akar, jenis);
    }
    nilai = target();
    kaki = jejakKaki(nilai, jenis, layar.clientWidth, u);
    gambar(nilai);
  }

  siapkan();
  // Gambar yang masih jauh mulai diambil setelah halaman tenang.
  const muat = setTimeout(() => akar.querySelectorAll('img[loading="lazy"]').forEach((i) => { i.loading = 'eager'; }), 1200);
  const pengamat = new ResizeObserver(siapkan);
  pengamat.observe(ukur);
  window.addEventListener('scroll', bangun, { passive: true });

  return {
    ke(p, lama) { gulirKe(window.scrollY + akar.getBoundingClientRect().top + p * satuan, lama); },
    hapus() {
      clearTimeout(muat);
      cancelAnimationFrame(bingkai);
      pengamat.disconnect();
      window.removeEventListener('scroll', bangun);
      linimasa.hapus();
      [kamar, ...papanAdegan].forEach((el) => el.removeAttribute('data-jauh'));
    },
  };
}

export default function Dunia() {
  const { t } = useIsi();
  const d = t.dunia;
  const akar = useRef(null);
  const apis = useRef(null);
  const mesin = useRef(null);
  const [adegan, setAdegan] = useState(0);
  const [daftar, setDaftar] = useState(false);

  useEffect(() => {
    if (!('gerak' in document.documentElement.dataset)) return undefined;
    mesin.current = pasangMesin(akar.current, apis, setAdegan);
    return () => { mesin.current.hapus(); mesin.current = null; };
  }, []);

  useEffect(() => {
    if (!daftar) return undefined;
    const tutup = (e) => { if (e.key === 'Escape' || (e.type === 'pointerdown' && !e.target.closest('.pilih-adegan'))) setDaftar(false); };
    window.addEventListener('keydown', tutup);
    window.addEventListener('pointerdown', tutup);
    return () => { window.removeEventListener('keydown', tutup); window.removeEventListener('pointerdown', tutup); };
  }, [daftar]);

  function main(e) {
    if (!mesin.current) return; // motion mati: biarkan link biasa bekerja
    e.preventDefault();
    mesin.current.ke(TITIK[2], 5200);
  }
  function pindah(i) {
    setDaftar(false);
    mesin.current?.ke(TITIK[i]);
  }
  // Tombol di adegan yang belum kelihatan difokus lewat Tab: bawa pengunjung ke sana.
  function saatFokus(e) {
    const nama = e.target.closest('[data-adegan]')?.dataset.adegan;
    if (!mesin.current || !nama || !e.target.matches(':focus-visible')) return;
    const i = nama === 'kamar' ? 0 : NAMA.indexOf(nama) + 2;
    if (i !== adegan) mesin.current.ke(TITIK[i]);
  }

  const kamar = P.KAMAR;
  return (
    <div className="dunia" ref={akar} style={{ '--panjang': PANJANG }} onFocus={saatFokus} role="region" aria-label={d.label}>
      <div className="ukur" aria-hidden="true" />
      <div className="layar">
        <section className="kamar" data-adegan="kamar" aria-labelledby="judul-kamar">
          <div className="kamar-latar" data-b="kamar/latar" />
          <div className="papan">
            <div className="lantai" data-b="kamar/lantai" aria-hidden="true" />
            <div className="kamar-isi">
              {Object.keys(kamar).map((n) => (
                <Benda key={n} b={`kamar/${n}`} di={kamar[n]} nama={n} langsung className={LAPTOP.includes(n) ? 'depan-laptop' : ''} />
              ))}
              <div className="lubang" data-b="kamar/lubang">
                <Benda b="kamar/lorong" di={{ l: [-120, -90, 1680, 1050], h: [-40, -60, 440, 978] }} className="lorong">
                  <Doodle nama="lorong-1440" className="cuma-laptop" /><Doodle nama="lorong-360" className="cuma-hp" />
                </Benda>
              </div>
              {Object.keys(P.TERBANG).map((n) => <Benda key={n} b={`kamar/${n}`} di={P.TERBANG[n]} nama={n} className="terbang" />)}
              <Benda di={{ l: [1059, 261, 499, 517], h: [200, 463, 241, 250] }} className="apis-cadangan">
                <img src="/gambar/apis-diam.svg" alt="" loading="lazy" />
              </Benda>
            </div>
            <div className="intro" aria-hidden="true">
              <Benda di={{ l: [0, -6, 1440, 900], h: [0, 0, 360, 800] }} className="intro-garis">
                <Doodle nama="kamar-garis-1440" langsung className="cuma-laptop" /><Doodle nama="kamar-garis-360" langsung className="cuma-hp" />
              </Benda>
              <Benda di={{ l: [1168, 474, 96, 40], h: [240, 560, 44, 18] }} className="intro-mata"><Doodle nama="mata-kucing" langsung /><Doodle nama="mata-kucing-kedip" langsung className="tumpuk" /></Benda>
              <Benda di={{ l: [0, 560, 176, 40], h: [0, 540, 88, 20] }} className="intro-pensil" nama="pensil" langsung />
            </div>
          </div>
          <div className="kata">
            <h1 id="judul-kamar">{d.halo[0]} <br />{d.halo[1]}</h1>
            <div className="intro-nanti">
              <p>{d.haloIsi}</p>
              <div className="sebaris">
                <a className="tombol tombol-besar" href="#adegan-kuntum" onClick={main}>{d.main}</a>
                <span className="catatan petunjuk">{d.scroll} <Doodle nama="panah-bawah" langsung /></span>
              </div>
            </div>
          </div>
          <div className="dialog-tempat">
            {d.dialog.map((kata, i) => <p key={i} className="dialog" data-b={`dialog/${i}`}>{kata}</p>)}
          </div>
          <button type="button" className="tombol tombol-garis lewati" onClick={() => window.dispatchEvent(new Event('lewati-intro'))}>{d.lewati}</button>
        </section>

        <div className="strip" data-b="strip">
          <Kuntum /><Hilwa /><Roblox /><Tas /><Panggung />
        </div>

        <div className="tanah" data-b="tanah" aria-hidden="true"><div className="lantai" /></div>
        <div className="papan papan-apis">
          <div className="apis-tetap" data-b="apis"><Apis ref={apis} label={d.apis} /></div>
        </div>

        <nav className="pilih-adegan" aria-label={d.daftar}>
          <button type="button" aria-expanded={daftar} aria-controls="daftar-adegan" onClick={() => setDaftar(!daftar)}>
            <span className="hanya-pembaca">{d.daftar}: </span>{d.adegan[adegan]}
            <Doodle nama="garis-bawah-teks" langsung />
          </button>
          <ol id="daftar-adegan" hidden={!daftar}>
            {d.adegan.map((nama, i) => (
              <li key={nama}><button type="button" aria-current={i === adegan ? 'step' : undefined} onClick={() => pindah(i)}>{nama}</button></li>
            ))}
            <li><a href="#tentang" onClick={() => setDaftar(false)}>{d.keTentang}</a></li>
          </ol>
        </nav>
      </div>
    </div>
  );
}
