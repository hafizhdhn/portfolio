// Isi tiap adegan. Di sini cuma "apa yang ada"; geraknya ada di naskah.js.
import { useRef, useState } from 'react';
import { Link } from 'react-router';
import Doodle from '../komponen/Doodle.jsx';
import Foto from '../komponen/Foto.jsx';
import { useIsi } from '../isi/pakai.js';
import Benda from './Benda.jsx';
import * as P from './posisi.js';
import { jatuhkan } from './balok.js';
import { useSeret } from './useSeret.js';

function Adegan({ nama, nomor, children }) {
  return (
    <section className={`adegan adegan-${nama}`} data-adegan={nama} style={{ '--i': nomor }} aria-labelledby={`judul-${nama}`} id={`adegan-${nama}`}>
      {children}
    </section>
  );
}

// Foto yang dicetak di kertas lalu ditempel selotip.
function Cetakan({ b, di, foto, alt, sizes, selotip = true, children }) {
  return (
    <Benda b={b} di={di} className="cetakan">
      <Foto nama={foto} alt={alt} sizes={sizes} />
      {selotip && <Doodle nama="selotip" className="selotip" />}
      {children}
    </Benda>
  );
}

// Apis versi diam, hanya tampil kalau motion dimatikan (tidak ada Apis yang ikut jalan).
const ApisDiam = ({ i }) => {
  const kotak = ([x, t], lantai) => [x - t * 0.4, lantai - t * 1.06, t * 1.067, t * 1.106];
  return (
    <Benda di={{ l: kotak(P.APIS.l[i], 757), h: kotak(P.APIS.h[i], 703) }} className="apis-cadangan">
      <img src="/gambar/apis-diam.svg" alt="" loading="lazy" />
    </Benda>
  );
};

const Lantai = ({ b }) => <div className="lantai" data-b={b} aria-hidden="true" />;

export function Kuntum() {
  const { t, ke } = useIsi();
  const d = t.dunia.kuntum;
  const k = P.KUNTUM;
  return (
    <Adegan nama="kuntum" nomor={0}>
      <div className="kata">
        <h2 id="judul-kuntum">{d.judul}</h2>
        <p>{d.isi}</p>
        <Link className="tombol" to={ke('kuntum')} viewTransition>{t.umum.lihatProjek}</Link>
      </div>
      <div className="papan">
        <Lantai />
        <Cetakan b="kuntum/foto" di={k.foto} foto="buku-kas" alt={d.foto} sizes="(max-aspect-ratio: 1/1) 45vw, 22vw" />
        <Benda b="kuntum/buku-koperasi" di={k['buku-koperasi']} nama="buku-koperasi" />
        {['kertas-1', 'kertas-2', 'kertas-3'].map((n) => <Benda key={n} b={`kuntum/${n}`} di={k[n]} nama={n} />)}
        <Benda b="kuntum/hp" di={k.hp} className="hp">
          <Doodle nama="bingkai-hp" />
          <div className="hp-layar"><Foto nama="kuntum-gadai" alt={d.layar} sizes="(max-aspect-ratio: 1/1) 40vw, 18vw" /></div>
        </Benda>
        <Benda di={k.rumput} nama="rumput" />
        <ApisDiam i={1} />
      </div>
    </Adegan>
  );
}

export function Hilwa() {
  const { t, ke } = useIsi();
  const d = t.dunia.hilwa;
  const k = P.HILWA;
  return (
    <Adegan nama="hilwa" nomor={1}>
      <div className="kata">
        <h2 id="judul-hilwa">{d.judul}</h2>
        <p>{d.isi}</p>
        <div className="sebaris">
          <Link className="tombol" to={ke('hilwa')} viewTransition>{t.umum.lihatProjek}</Link>
          <span className="catatan">{d.catatan}</span>
        </div>
      </div>
      <div className="papan">
        <Lantai />
        <Cetakan b="hilwa/lorong" di={k.lorong} foto="kos-lorong" alt={d.lorong} sizes="(max-aspect-ratio: 1/1) 48vw, 21vw" />
        <Cetakan b="hilwa/kamar" di={k.kamar} foto="kos-kamar" alt={d.kamar} sizes="(max-aspect-ratio: 1/1) 40vw, 17vw" />
        <Benda di={k.rumah} nama="rumah-kos" />
        {k.petak.map((di, i) => (
          <Benda key={i} di={di}>
            <Doodle nama={`kamar-${i + 1}-gelap`} />
            <Doodle nama={`kamar-${i + 1}-nyala`} className="tumpuk" data-b={`hilwa/nyala-${i}`} />
          </Benda>
        ))}
        {k.chat.map((di, i) => (
          <Benda key={i} b={`hilwa/chat-${i}`} di={di} nama={`balon-chat-${i + 1}`} className="chat" aria-hidden="true">
            <span className="chat-kata">{d.chat[i]}</span>
          </Benda>
        ))}
        <Benda di={k.rumput} nama="rumput" />
        <ApisDiam i={2} />
      </div>
    </Adegan>
  );
}

export function Roblox() {
  const { t } = useIsi();
  const d = t.dunia.roblox;
  const k = P.ROBLOX;
  const papan = useRef(null);
  return (
    <Adegan nama="roblox" nomor={2}>
      <div className="kata">
        <h2 id="judul-roblox">{d.judul[0]} <br />{d.judul[1]}</h2>
        <p>{d.isi}</p>
        <div className="sebaris">
          <button type="button" className="tombol" onClick={() => jatuhkan(papan.current)}>{d.tombol}</button>
          <span className="catatan">{d.catatan}</span>
        </div>
      </div>
      <div className="papan" ref={papan}>
        <Lantai />
        <Cetakan b="roblox/foto" di={k.foto} foto="rektorat" alt={d.foto} sizes="(max-aspect-ratio: 1/1) 40vw, 21vw" />
        {k.blok.map(([n, di]) => <Benda key={n} b={`roblox/${n}`} di={di} nama={n} />)}
        <ApisDiam i={3} />
      </div>
    </Adegan>
  );
}

function Barang({ kunci, nama, di, dipilih, pilih }) {
  const seret = useSeret(() => pilih(kunci));
  return (
    <Benda b={`tas/${kunci}`} di={di} className="barang">
      <button type="button" aria-pressed={dipilih} {...seret}>
        {dipilih && <Doodle nama="lingkar-pilih" className="lingkar" />}
        <Doodle nama={kunci} />
        <span className="hanya-pembaca">{nama}</span>
      </button>
    </Benda>
  );
}

export function Tas() {
  const { t } = useIsi();
  const d = t.dunia.tas;
  const [pilihan, setPilihan] = useState('react');
  const terpilih = P.TAS.barang.find(([k]) => k === pilihan);
  return (
    <Adegan nama="tas" nomor={3}>
      <div className="kata">
        <h2 id="judul-tas">{d.judul}</h2>
        <p>{d.isi} <span className="cuma-tetikus">{d.seret}</span></p>
        <p className="kartu-barang" aria-live="polite">
          <strong>{terpilih[1]}</strong>
          <span>{d.dipakai}: {d.pakai[pilihan]}</span>
        </p>
      </div>
      <div className="papan" data-tetap="">
        <Lantai />
        <Cetakan b="tas/foto" di={P.TAS.foto} foto="meja-kerja" alt={d.foto} sizes="(max-aspect-ratio: 1/1) 30vw, 19vw" />
        <Benda b="tas/tas" di={P.TAS.tas} nama="tas" />
        <div className="barang-nama" data-b="tas/nama" aria-hidden="true">
          {P.TAS.barang.map(([k, nama, di]) => {
            const bawah = ([x, y, w, h], tambah, lebar) => [x + w / 2 - lebar / 2, y + h + tambah, lebar, 20];
            return <Benda key={k} di={{ l: bawah(di.l, 26, 160), h: bawah(di.h, 11, 88) }}><span>{nama}</span></Benda>;
          })}
        </div>
        {P.TAS.barang.map(([k, nama, di]) => <Barang key={k} kunci={k} nama={nama} di={di} dipilih={k === pilihan} pilih={setPilihan} />)}
        <ApisDiam i={4} />
      </div>
    </Adegan>
  );
}

export function Panggung() {
  const { t } = useIsi();
  const d = t.dunia.panggung;
  const k = P.PANGGUNG;
  return (
    <Adegan nama="panggung" nomor={4}>
      <div className="papan">
        <Lantai />
        <Benda b="panggung/sorot" di={k.sorot} nama="cahaya-sorot" className="sorot" />
        <Benda b="panggung/utama" di={k.utamaKecil} className="cetakan">
          <Foto nama="interval-enam" alt={d.fotoUtama} sizes="(max-aspect-ratio: 1/1) 94vw, 64vw" />
          <span className="ini-gua" data-b="panggung/ini">{d.ini}</span>
          <svg className="panah-ini" viewBox="0 0 1500 844" preserveAspectRatio="none" aria-hidden="true">
            <path d="M1010 112 C 1002 236, 950 356, 838 396 C 850 330, 806 306, 752 306 C 684 306, 652 352, 654 408 C 658 470, 706 498, 758 492 C 812 486, 842 446, 838 392" pathLength="1" data-b="panggung/panah" />
          </svg>
        </Benda>
        <Cetakan b="panggung/koran" di={k.koran} foto="interval-koran" alt={d.fotoKoran} sizes="(max-aspect-ratio: 1/1) 36vw, 17vw" />
        <Cetakan b="panggung/semua" di={k.semua} foto="interval-semua" alt={d.fotoSemua} sizes="(max-aspect-ratio: 1/1) 55vw, 27vw" />
        <Benda di={k.lampu} nama="lampu-sorot" />
        <Benda di={k.lingkar} nama="lingkar-panggung" />
        <Benda b="panggung/kas" di={k.kas} nama="kotak-kas" className="berlabel"><span className="label">{d.bendahara}</span></Benda>
        <Benda b="panggung/tangga" di={k.tangga} nama="tangga" className="berlabel"><span className="label">{d.perlengkapan}</span></Benda>
        <Benda b="panggung/topeng" di={k.topeng} nama="topeng" />
        <ApisDiam i={5} />
        <Benda b="panggung/tirai-kiri" di={k.tiraiKiri} nama="tirai-kiri" className="tirai" />
        <Benda b="panggung/tirai-kanan" di={k.tiraiKanan} nama="tirai-kanan" className="tirai" />
        <div className="tirai-atas" aria-hidden="true" />
      </div>
      <div className="kata">
        <h2 id="judul-panggung">{d.judul[0]} <br />{d.judul[1]}</h2>
        <p>{d.isi}</p>
      </div>
    </Adegan>
  );
}
