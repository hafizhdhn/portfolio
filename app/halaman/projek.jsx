import { Link } from 'react-router';
import Judul from '../bagian/Judul.jsx';
import Foto from '../komponen/Foto.jsx';
import { buatMeta, useIsi } from '../isi/pakai.js';

export const meta = buatMeta('projek');
const GAMBAR = { kuntum: 'kuntum-beranda', hilwa: 'hilwa-beranda' };

export default function Projek() {
  const { t, ke } = useIsi();
  const d = t.projek;
  return (
    <div className="halaman">
      <Judul judul={d.judul} isi={d.pengantar} gambar="buku-koperasi" />
      <div className="projek-utama">
        {d.utama.map((p, i) => (
          <article key={p.kunci}>
            <Link to={ke(p.kunci)} viewTransition className="bingkai-foto" tabIndex={-1} aria-hidden="true">
              <Foto nama={GAMBAR[p.kunci]} alt="" sizes="(max-width: 860px) 92vw, 640px" langsung={i === 0} />
            </Link>
            <div>
              <h2>{p.nama}</h2>
              <p className="tempat">{p.jenis}</p>
              <p>{p.isi}</p>
              <Link className="tombol" to={ke(p.kunci)} viewTransition>{t.umum.lihatProjek}<span className="hanya-pembaca"> {p.nama}</span></Link>
            </div>
          </article>
        ))}
      </div>
      <h2>{d.lain}</h2>
      <ul className="baris">
        {d.lainnya.map((p) => (
          <li key={p.nama}><span className="waktu">{p.jenis}</span><div><h3>{p.nama}</h3><p>{p.isi}</p></div></li>
        ))}
      </ul>
    </div>
  );
}
