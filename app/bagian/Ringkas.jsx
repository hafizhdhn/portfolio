// Cuplikan pengalaman dan sertifikat di beranda.
import { Link } from 'react-router';
import { useIsi } from '../isi/pakai.js';

export default function Ringkas() {
  const { t, ke } = useIsi();
  const d = t.ringkas;
  return (
    <section className="bagian ringkas" aria-labelledby="judul-ringkas">
      <div>
        <h2 id="judul-ringkas">{d.pengalaman}</h2>
        <ol className="baris">
          {t.pengalaman.daftar.map((p) => (
            <li key={p.peran} data-muncul="belum">
              <span className="waktu">{p.waktu}</span>
              <strong>{p.peran}</strong>
              <span>{p.tempat}</span>
            </li>
          ))}
        </ol>
        <Link className="tombol" to={ke('pengalaman')} viewTransition>{d.semuaPengalaman}</Link>
      </div>
      <div>
        <h2>{d.bukti}</h2>
        <p>{d.buktiIsi}</p>
        <Link className="tombol" to={ke('sertifikat')} viewTransition>{d.semuaBukti}</Link>
      </div>
    </section>
  );
}
