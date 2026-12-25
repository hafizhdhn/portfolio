// Susunan yang sama untuk semua halaman projek. Foto dikirim lewat children.
import { Link } from 'react-router';
import { useIsi } from '../isi/pakai.js';

export default function RinciProjek({ d, demo, lanjut, children }) {
  const { t, ke } = useIsi();
  const r = t.rinci;
  return (
    <article className="halaman rinci">
      <Link className="kembali" to={ke('projek')} viewTransition>{r.kembali}</Link>
      <h1>{d.judul}</h1>
      <p className="tempat">{d.jenis}</p>
      <p className="pengantar">{d.pengantar}</p>
      {demo && <a className="tombol" href={demo} target="_blank" rel="noopener">{r.demo}<span className="hanya-pembaca"> {t.umum.tabBaru}</span></a>}
      {children}
      <section><h2>{r.masalah}</h2><p>{d.masalah}</p></section>
      <section><h2>{r.bagian}</h2><dl className="bagian-saya">{d.bagian.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></section>
      <section><h2>{r.angka}</h2><dl className="angka">{d.angka.map(([a, b]) => <div key={b}><dt>{b}</dt><dd>{a}</dd></div>)}</dl><p className="kecil">{d.angkaCatatan}</p></section>
      <section><h2>{r.aman}</h2><ul>{d.aman.map((x) => <li key={x}>{x}</li>)}</ul></section>
      <section><h2>{r.alat}</h2><p>{d.alat}</p></section>
      <section><h2>{r.status}</h2><p>{d.status}</p></section>
      <Link className="lanjut" to={ke(lanjut)} viewTransition><span>{r.lanjut}</span><strong>{t[lanjut].judul}</strong></Link>
    </article>
  );
}
