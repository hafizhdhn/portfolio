// Penutup: amplop yang bisa dibuka. Kontaknya selalu terlihat tanpa harus membuka amplop.
import { useState } from 'react';
import Doodle from '../komponen/Doodle.jsx';
import Foto from '../komponen/Foto.jsx';
import { useIsi } from '../isi/pakai.js';
import { CV, EMAIL, GITHUB, LINKEDIN } from '../isi/tautan.js';

export default function Tamat() {
  const { t, bahasa } = useIsi();
  const d = t.tamat;
  const [buka, setBuka] = useState(false);
  return (
    <section className="bagian tamat" id="kontak" aria-labelledby="judul-tamat">
      <div className="tamat-kata">
        <h2 id="judul-tamat">{d.judul}</h2>
        <p>{d.isi}</p>
        <p className="email"><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        <div className="sebaris">
          <a className="tombol" href={GITHUB} rel="me">GitHub</a>
          <a className="tombol" href={LINKEDIN} rel="me">LinkedIn</a>
          <a className="tombol tombol-garis" href={CV}>{t.umum.unduhCv}</a>
          <a className="tombol tombol-garis" href="#isi" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0 }); }}>{d.lagi}</a>
        </div>
      </div>
      <div className="amplop" data-buka={buka || undefined}>
        <div className="amplop-terbuka">
          <Doodle nama="amplop-belakang" className="ab" />
          <div className="surat">
            <Doodle nama="surat" />
            <div className="surat-isi">
              <strong className="salam" lang={bahasa}>{d.salam}</strong>
              <span>{d.surat[0]}</span>
              <span>{d.surat[1]}</span>
              <a href={`mailto:${EMAIL}`} tabIndex={buka ? undefined : -1}>{d.email}</a>
            </div>
            <div className="surat-foto"><Doodle nama="kertas-pas-foto" /><Foto nama="apis" alt="" sizes="180px" /><Doodle nama="klip-kertas" className="klip" /></div>
          </div>
          <Doodle nama="amplop-depan" className="ad" />
        </div>
        <button type="button" onClick={() => setBuka(true)} disabled={buka} aria-label={d.buka}>
          <Doodle nama="amplop-tutup" />
          <span className="amplop-petunjuk">{d.buka}</span>
        </button>
      </div>
    </section>
  );
}
