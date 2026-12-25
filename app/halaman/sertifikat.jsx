import Judul from '../bagian/Judul.jsx';
import { buatMeta, useIsi } from '../isi/pakai.js';
import { DOI_MYKARIR, SERTIFIKAT } from '../isi/tautan.js';

export const meta = buatMeta('sertifikat');

export default function Sertifikat() {
  const { t } = useIsi();
  const d = t.sertifikat;
  const baru = <span className="hanya-pembaca"> {t.umum.tabBaru}</span>;
  return (
    <div className="halaman">
      <Judul judul={d.judul} isi={d.pengantar} gambar="tumpukan-buku" />
      <h2>{d.kelas}</h2>
      <ul className="baris">
        {SERTIFIKAT.map((s) => (
          <li key={s.kode}>
            <span className="waktu">{t.bulan[s.bulan]}</span>
            <h3 lang="id">{s.nama}</h3>
            <a href={s.tautan} target="_blank" rel="noopener">{d.periksa}<span className="hanya-pembaca"> {s.nama}</span>{baru}</a>
          </li>
        ))}
      </ul>
      <h2>{d.publikasi}</h2>
      <ul className="baris baris-panjang">
        {d.daftar.map((p) => (
          <li key={p.judul}>
            <span className="waktu">{p.tempat}</span>
            <div><h3 lang="id">{p.judul}</h3>{p.doi && <a href={DOI_MYKARIR} target="_blank" rel="noopener">{d.baca}{baru}</a>}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
