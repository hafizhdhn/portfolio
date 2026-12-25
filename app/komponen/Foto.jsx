// Foto dengan dua ukuran dan dua format. Browser memilih sendiri yang paling hemat.
const FOTO = {
  'kuntum-beranda': [[720, 1440], 1680, 1049],
  'kuntum-gadai': [[360, 720], 720, 1558],
  'hilwa-beranda': [[720, 1440], 1901, 879],
  'hilwa-pemasukan': [[480, 945], 946, 602],
  'kos-lorong': [[480, 1000], 1360, 906],
  'kos-kamar': [[480, 1000], 1142, 907],
  'interval-enam': [[720, 1500], 1500, 844],
  'interval-koran': [[420, 844], 844, 1500],
  'interval-semua': [[480, 1500], 1500, 844],
  'buku-kas': [[480, 960], 960, 720],
  rektorat: [[480, 749], 749, 540],
  'meja-kerja': [[480, 960], 960, 638],
  apis: [[360, 900], 900, 1247],
};

export default function Foto({ nama, alt, sizes = '50vw', langsung = false, className }) {
  const [ukuran, lebar, tinggi] = FOTO[nama];
  const set = (jenis) => ukuran.map((l) => `/foto/${nama}-${l}.${jenis} ${l}w`).join(', ');
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <img src={`/foto/${nama}-${ukuran[1]}.webp`} srcSet={set('webp')} sizes={sizes} width={lebar} height={tinggi} alt={alt} loading={langsung ? 'eager' : 'lazy'} decoding="async" draggable="false" />
    </picture>
  );
}
