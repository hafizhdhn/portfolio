import Judul from '../bagian/Judul.jsx';
import Foto from '../komponen/Foto.jsx';
import { buatMeta, useIsi } from '../isi/pakai.js';

export const meta = buatMeta('kegiatan');

export default function Kegiatan() {
  const { t } = useIsi();
  const d = t.kegiatan;
  const p = t.dunia.panggung;
  return (
    <div className="halaman">
      <Judul judul={d.judul} isi={d.pengantar} gambar="topeng" />
      <h2>{d.teater}</h2>
      <p className="lebar-baca">{d.teaterIsi}</p>
      <div className="galeri galeri-teater">
        <figure className="cetak"><Foto nama="interval-enam" alt={p.fotoUtama} sizes="(max-width: 1100px) 92vw, 1040px" langsung /></figure>
        <figure className="cetak"><Foto nama="interval-semua" alt={p.fotoSemua} sizes="(max-width: 860px) 92vw, 700px" /></figure>
        <figure className="cetak"><Foto nama="interval-koran" alt={p.fotoKoran} sizes="(max-width: 860px) 60vw, 300px" /></figure>
      </div>
      <h2>{d.belakang}</h2>
      <ol className="baris">
        {d.daftar.map(([waktu, peran, tempat]) => (
          <li key={waktu + peran + tempat}><span className="waktu">{waktu}</span><div><h3>{peran}</h3><p className="tempat">{tempat}</p></div></li>
        ))}
      </ol>
    </div>
  );
}
