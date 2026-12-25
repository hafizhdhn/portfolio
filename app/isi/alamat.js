// Semua alamat halaman, dipasangkan antara bahasa Indonesia dan Inggris.
export const ALAMAT = {
  beranda: { id: '/', en: '/en' },
  pengalaman: { id: '/pengalaman', en: '/en/experience' },
  projek: { id: '/projek', en: '/en/projects' },
  kuntum: { id: '/projek/kuntum', en: '/en/projects/kuntum' },
  hilwa: { id: '/projek/hilwa-kost', en: '/en/projects/hilwa-kost' },
  kegiatan: { id: '/kegiatan', en: '/en/activities' },
  sertifikat: { id: '/sertifikat', en: '/en/certificates' },
};

export const semuaAlamat = Object.values(ALAMAT).flatMap((a) => [a.id, a.en]);

// Dari alamat di browser, cari ini halaman apa dan bahasa apa.
export function kenali(alamat) {
  const rapi = alamat.replace(/\/+$/, '') || '/';
  for (const [halaman, a] of Object.entries(ALAMAT)) {
    if (a.id === rapi) return { halaman, bahasa: 'id' };
    if (a.en === rapi) return { halaman, bahasa: 'en' };
  }
  return { halaman: null, bahasa: rapi.startsWith('/en') ? 'en' : 'id' };
}
