import Doodle from '../komponen/Doodle.jsx';
import Foto from '../komponen/Foto.jsx';
import { useIsi } from '../isi/pakai.js';
import { CV } from '../isi/tautan.js';

export default function Tentang() {
  const { t } = useIsi();
  const d = t.tentang;
  return (
    <section className="bagian tentang" id="tentang" aria-labelledby="judul-tentang">
      <div className="tentang-foto" data-muncul="belum">
        <Foto nama="apis" alt={d.foto} sizes="(max-width: 760px) 60vw, 300px" />
        <Doodle nama="klip-kertas" className="klip" />
      </div>
      <div className="tentang-kata">
        <h2 id="judul-tentang">{d.judul}</h2>
        {d.isi.map((p) => <p key={p}>{p}</p>)}
        <p><strong>{d.terbuka}</strong></p>
        <a className="tombol" href={CV}>{t.umum.unduhCv}</a>
      </div>
      <div className="bidang">
        <h3>{d.kerja}</h3>
        {d.bidang.map((b) => (
          <div key={b.judul} className="bidang-satu" data-muncul="belum">
            <div className="bidang-gambar" aria-hidden="true">{b.gambar.map((g) => <Doodle key={g} nama={g} />)}</div>
            <h4>{b.judul}</h4>
            <p>{b.isi}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
