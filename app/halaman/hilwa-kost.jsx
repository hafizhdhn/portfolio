import RinciProjek from '../bagian/RinciProjek.jsx';
import Foto from '../komponen/Foto.jsx';
import { buatMeta, useIsi } from '../isi/pakai.js';

export const meta = buatMeta('hilwa');
const GAMBAR = ['hilwa-beranda', 'hilwa-pemasukan', 'kos-lorong'];

export default function HilwaKost() {
  const { t } = useIsi();
  const d = t.hilwa;
  return (
    <RinciProjek d={d} lanjut="kuntum">
      <div className="galeri galeri-tiga">
        {GAMBAR.map((g, i) => (
          <figure key={g} className="bingkai-foto">
            <Foto nama={g} alt={d.foto[i]} sizes={i === 0 ? '(max-width: 860px) 92vw, 1000px' : '(max-width: 860px) 92vw, 490px'} langsung={i === 0} />
          </figure>
        ))}
      </div>
    </RinciProjek>
  );
}
