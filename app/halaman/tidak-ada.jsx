import { Link } from 'react-router';
import Doodle from '../komponen/Doodle.jsx';
import { buatMeta, useIsi } from '../isi/pakai.js';

export const meta = buatMeta('tidakAda');

export default function TidakAda() {
  const { t, ke } = useIsi();
  return (
    <div className="halaman tidak-ada">
      <Doodle nama="bangunan-belum-jadi" langsung />
      <h1>{t.tidakAda.judul}</h1>
      <p>{t.tidakAda.isi}</p>
      <Link className="tombol" to={ke('beranda')}>{t.tidakAda.pulang}</Link>
    </div>
  );
}
