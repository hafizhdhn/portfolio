// Dipakai tiap komponen untuk tahu bahasa halaman yang sedang dibuka.
import { useLocation } from 'react-router';
import id from './id.js';
import en from './en.js';
import { ALAMAT, kenali } from './alamat.js';

const ISI = { id, en };

export function useIsi() {
  const { pathname } = useLocation();
  const { halaman, bahasa } = kenali(pathname);
  return {
    t: ISI[bahasa],
    bahasa,
    halaman,
    ke: (nama) => ALAMAT[nama][bahasa], // alamat halaman lain dalam bahasa yang sama
    keBahasaLain: ALAMAT[halaman ?? 'beranda'][bahasa === 'id' ? 'en' : 'id'],
  };
}

// Judul, keterangan, dan kartu bagikan untuk tiap halaman.
export function buatMeta(nama) {
  return ({ location }) => {
    const { bahasa } = kenali(location.pathname);
    const [judul, isi] = ISI[bahasa].meta[nama];
    const dasar = [{ title: judul }, { name: 'description', content: isi }];
    if (!ALAMAT[nama]) return [...dasar, { name: 'robots', content: 'noindex' }];
    const penuh = (b) => __ALAMAT__ + (ALAMAT[nama][b] === '/' ? '/' : ALAMAT[nama][b]);
    return [
      ...dasar,
      { tagName: 'link', rel: 'canonical', href: penuh(bahasa) },
      { tagName: 'link', rel: 'alternate', hrefLang: 'id', href: penuh('id') },
      { tagName: 'link', rel: 'alternate', hrefLang: 'en', href: penuh('en') },
      { tagName: 'link', rel: 'alternate', hrefLang: 'x-default', href: penuh('id') },
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: judul },
      { property: 'og:description', content: isi },
      { property: 'og:url', content: penuh(bahasa) },
      { property: 'og:image', content: `${__ALAMAT__}/kartu.png` },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:locale', content: bahasa === 'id' ? 'id_ID' : 'en_US' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ];
  };
}
