import { Link } from 'react-router';
import Judul from '../bagian/Judul.jsx';
import { buatMeta, useIsi } from '../isi/pakai.js';
import { CV } from '../isi/tautan.js';

export const meta = buatMeta('pengalaman');

export default function Pengalaman() {
  const { t, ke } = useIsi();
  const d = t.pengalaman;
  return (
    <div className="halaman">
      <Judul judul={d.judul} isi={d.pengantar} gambar="laptop" />
      <h2>{d.kerja}</h2>
      <ol className="baris baris-panjang">
        {d.daftar.map((p) => (
          <li key={p.peran}>
            <span className="waktu">{p.waktu}</span>
            <div>
              <h3>{p.peran}</h3>
              <p className="tempat">{p.tempat}</p>
              <ul>{p.poin.map((x) => <li key={x}>{x}</li>)}</ul>
              {p.projek && <Link className="tombol" to={ke(p.projek)} viewTransition>{t.umum.lihatProjek}</Link>}
            </div>
          </li>
        ))}
      </ol>
      <h2>{d.pendidikan}</h2>
      <ol className="baris baris-panjang">
        <li><span className="waktu">{d.sekolah.waktu}</span><div><h3>{d.sekolah.nama}</h3><p className="tempat">{d.sekolah.tempat}</p></div></li>
      </ol>
      <p className="penutup">{d.cv} <a className="tombol tombol-garis" href={CV}>{t.umum.unduhCv}</a></p>
    </div>
  );
}
