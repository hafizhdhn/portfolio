import { index, layout, prefix, route } from '@react-router/dev/routes';

// Tiap halaman didaftarkan dua kali: alamat Indonesia dan alamat Inggris.
export default [
  layout('kerangka.jsx', { id: 'kerangka-id' }, [
    index('halaman/beranda.jsx', { id: 'beranda-id' }),
    route('pengalaman', 'halaman/pengalaman.jsx', { id: 'pengalaman-id' }),
    route('projek', 'halaman/projek.jsx', { id: 'projek-id' }),
    route('projek/kuntum', 'halaman/kuntum.jsx', { id: 'kuntum-id' }),
    route('projek/hilwa-kost', 'halaman/hilwa-kost.jsx', { id: 'hilwa-id' }),
    route('kegiatan', 'halaman/kegiatan.jsx', { id: 'kegiatan-id' }),
    route('sertifikat', 'halaman/sertifikat.jsx', { id: 'sertifikat-id' }),
    ...prefix('en', [
      index('halaman/beranda.jsx', { id: 'beranda-en' }),
      route('experience', 'halaman/pengalaman.jsx', { id: 'pengalaman-en' }),
      route('projects', 'halaman/projek.jsx', { id: 'projek-en' }),
      route('projects/kuntum', 'halaman/kuntum.jsx', { id: 'kuntum-en' }),
      route('projects/hilwa-kost', 'halaman/hilwa-kost.jsx', { id: 'hilwa-en' }),
      route('activities', 'halaman/kegiatan.jsx', { id: 'kegiatan-en' }),
      route('certificates', 'halaman/sertifikat.jsx', { id: 'sertifikat-en' }),
    ]),
    route('*', 'halaman/tidak-ada.jsx', { id: 'tidak-ada' }),
  ]),
];
