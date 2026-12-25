import Doodle from '../komponen/Doodle.jsx';

// Kepala tiap halaman dalam: judul, satu kalimat pengantar, dan satu doodle.
export default function Judul({ judul, isi, gambar, children }) {
  return (
    <div className="judul-halaman">
      <div>
        <h1>{judul}</h1>
        <p>{isi}</p>
        {children}
      </div>
      {gambar && <Doodle nama={gambar} langsung />}
    </div>
  );
}
