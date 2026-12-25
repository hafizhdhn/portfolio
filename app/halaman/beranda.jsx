import Dunia from '../dunia/Dunia.jsx';
import Pengalaman from '../bagian/Ringkas.jsx';
import Tamat from '../bagian/Tamat.jsx';
import Tentang from '../bagian/Tentang.jsx';
import { buatMeta } from '../isi/pakai.js';

export const meta = buatMeta('beranda');

export default function Beranda() {
  return <><Dunia /><Tentang /><Pengalaman /><Tamat /></>;
}
