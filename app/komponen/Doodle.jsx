// Satu gambar doodle. Filenya berisi 3 versi garis yang berjajar;
// CSS menggeser versinya bergantian supaya garisnya kelihatan bergetar.
import ukuran from './ukuran.json';

const TEPI = 8; // ruang kosong di pinggir tiap gambar

export default function Doodle({ nama, alt = '', className = '', langsung = false, ...sisa }) {
  const [lebar, tinggi, versi] = ukuran[nama];
  const gaya = { '--tx': `${(-TEPI / lebar) * 100}%`, '--ty': `${(-TEPI / tinggi) * 100}%`, '--rasio': `${lebar} / ${tinggi}` };
  return (
    <span className={`doodle ${className}`} style={gaya} {...sisa}>
      <span className="doodle-jendela">
        <img
          src={`/gambar/${nama}.svg`}
          alt={alt}
          className={versi === 3 ? 'getar' : undefined}
          loading={langsung ? 'eager' : 'lazy'}
          decoding="async"
          draggable="false"
        />
      </span>
    </span>
  );
}
