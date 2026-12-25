// Satu benda di papan gambar. Letaknya diisi dari posisi.js, untuk laptop dan HP.
import Doodle from '../komponen/Doodle.jsx';

export default function Benda({ b, di, nama, langsung, className = '', children, as: Tag = 'div', ...sisa }) {
  const [xl, yl, wl, hl, rl = 0] = di.l;
  const [xh, yh, wh, hh, rh = 0] = di.h ?? [0, 0, 0, 0];
  const gaya = { '--xl': xl, '--yl': yl, '--wl': wl, '--hl': hl, '--rl': `${rl}deg`, '--xh': xh, '--yh': yh, '--wh': wh, '--hh': hh, '--rh': `${rh}deg` };
  return (
    <Tag className={`benda ${className}`} data-b={b} data-hp={di.h ? undefined : 'tidak'} style={gaya} {...sisa}>
      {nama && <Doodle nama={nama} langsung={langsung} />}
      {children}
    </Tag>
  );
}
