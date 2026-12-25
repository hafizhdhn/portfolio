import RinciProjek from '../bagian/RinciProjek.jsx';
import Foto from '../komponen/Foto.jsx';
import { buatMeta, useIsi } from '../isi/pakai.js';
import { DEMO_KUNTUM } from '../isi/tautan.js';

export const meta = buatMeta('kuntum');

export default function Kuntum() {
  const { t } = useIsi();
  const d = t.kuntum;
  return (
    <RinciProjek d={d} demo={DEMO_KUNTUM} lanjut="hilwa">
      <div className="galeri galeri-hp">
        <figure className="bingkai-foto"><Foto nama="kuntum-beranda" alt={d.foto[0]} sizes="(max-width: 860px) 92vw, 760px" langsung /></figure>
        <figure className="bingkai-foto"><Foto nama="kuntum-gadai" alt={d.foto[1]} sizes="(max-width: 860px) 60vw, 230px" langsung /></figure>
      </div>
    </RinciProjek>
  );
}
