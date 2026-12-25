// Bingkai semua halaman: kepala, isi, kaki, dan tombol jeda.
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { useIsi } from './isi/pakai.js';
import { CV, EMAIL, GITHUB, LINKEDIN } from './isi/tautan.js';

const MENU = ['pengalaman', 'projek', 'kegiatan', 'sertifikat'];

function Kepala() {
  const { t, ke, keBahasaLain, bahasa } = useIsi();
  const { pathname } = useLocation();
  const [buka, setBuka] = useState(false);
  const tombol = useRef(null);
  useEffect(() => setBuka(false), [pathname]);
  useEffect(() => {
    if (!buka) return undefined;
    const tutup = (e) => { if (e.key === 'Escape') { setBuka(false); tombol.current?.focus(); } };
    window.addEventListener('keydown', tutup);
    return () => window.removeEventListener('keydown', tutup);
  }, [buka]);
  return (
    <header className="kepala" data-buka={buka || undefined}>
      <Link to={ke('beranda')} className="merek" viewTransition aria-label={`Apis, ${t.nav.beranda}`}>Apis</Link>
      <button ref={tombol} type="button" className="tombol-menu" aria-expanded={buka} aria-controls="menu" onClick={() => setBuka(!buka)}>{buka ? t.umum.tutup : t.umum.menu}</button>
      <nav id="menu" aria-label={t.umum.menu}>
        {MENU.map((m) => <NavLink key={m} to={ke(m)} viewTransition>{t.nav[m]}</NavLink>)}
        <Link to={`${ke('beranda')}#kontak`} onClick={() => setBuka(false)}>{t.umum.kontak}</Link>
        <Link to={keBahasaLain} className="bahasa" lang={bahasa === 'id' ? 'en' : 'id'} hrefLang={bahasa === 'id' ? 'en' : 'id'} aria-label={t.umum.bahasaLain}>{t.umum.kodeBahasaLain}</Link>
      </nav>
    </header>
  );
}

function TombolJeda() {
  const { t } = useIsi();
  const [jeda, setJeda] = useState(false);
  useEffect(() => setJeda('jeda' in document.documentElement.dataset), []);
  function ganti() {
    const baru = !jeda;
    if (baru) document.documentElement.dataset.jeda = 'ya';
    else delete document.documentElement.dataset.jeda;
    try { localStorage.setItem('jeda', baru ? 'ya' : 'tidak'); } catch { /* penyimpanan diblokir */ }
    setJeda(baru);
  }
  return <button type="button" className="tombol-jeda" onClick={ganti}><span aria-hidden="true" className={jeda ? 'ikon-main' : 'ikon-jeda'} /><span className="jeda-kata">{jeda ? t.umum.jalan : t.umum.jeda}</span></button>;
}

function Kaki() {
  const { t, ke } = useIsi();
  return (
    <footer className="kaki">
      <nav aria-label="Footer">
        {MENU.map((m) => <Link key={m} to={ke(m)} viewTransition>{t.nav[m]}</Link>)}
        <a href={`mailto:${EMAIL}`}>Email</a>
        <a href={GITHUB} rel="me">GitHub</a>
        <a href={LINKEDIN} rel="me">LinkedIn</a>
        <a href={CV}>CV</a>
      </nav>
      <details>
        <summary>{t.kaki.kredit}</summary>
        <ul>{t.kaki.daftar.map(([isi, link]) => <li key={isi}>{link ? <a href={link}>{isi}</a> : isi}</li>)}</ul>
      </details>
      <p>{t.kaki.dibuat}</p>
    </footer>
  );
}

// Elemen dengan data-muncul naik pelan begitu masuk layar.
function useMuncul() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!('gerak' in document.documentElement.dataset)) return undefined;
    const pengamat = new IntersectionObserver((isi) => {
      for (const i of isi) if (i.isIntersecting) { i.target.dataset.muncul = 'sudah'; pengamat.unobserve(i.target); }
    }, { rootMargin: '0px 0px -12% 0px' });
    document.querySelectorAll('[data-muncul="belum"]').forEach((el) => pengamat.observe(el));
    return () => pengamat.disconnect();
  }, [pathname]);
}

export default function Kerangka() {
  const { t } = useIsi();
  useMuncul();
  return (
    <>
      <a className="lompat" href="#isi">{t.umum.lompat}</a>
      <Kepala />
      <main id="isi" tabIndex={-1}><Outlet /></main>
      <Kaki />
      <TombolJeda />
    </>
  );
}
