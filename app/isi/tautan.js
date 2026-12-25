// Link dan data yang sama di semua bahasa.
export const EMAIL = 'hafizh.ramadhan@live.com';
export const GITHUB = 'https://github.com/hafizhdhn';
export const LINKEDIN = 'https://www.linkedin.com/in/hafizh-ramadhan-910026302/';
export const CV = '/cv/CV-Hafizh-Ramadhan.pdf';
export const DEMO_KUNTUM = 'https://gadai-ksp-cempaka.vercel.app/';
export const DOI_MYKARIR = 'https://doi.org/10.33005/sitasi.v6i1.2837';

// Sertifikat kelas Dicoding. Bulan ditulis sebagai angka supaya bisa diterjemahkan.
export const SERTIFIKAT = [
  { nama: 'Belajar Fundamental Back-End dengan JavaScript', bulan: 11, kode: 'GRX5039G2Z0M' },
  { nama: 'Belajar Back-End Pemula dengan JavaScript', bulan: 10, kode: 'NVP7WQ0LRZR0' },
  { nama: 'Belajar Fundamental Aplikasi Web dengan React', bulan: 9, kode: 'RVZKM8J4NXD5' },
  { nama: 'Belajar Membuat Aplikasi Web dengan React', bulan: 9, kode: 'QLZ9NQE5DZ5D' },
  { nama: 'Belajar Membuat Front-End Web untuk Pemula', bulan: 9, kode: '0LZ0JGN3QX65' },
  { nama: 'Belajar Dasar Pemrograman JavaScript', bulan: 9, kode: '07Z6QGLGMZQR' },
  { nama: 'Belajar Dasar Pemrograman Web', bulan: 8, kode: 'EYX4O22K5XDL' },
  { nama: 'Belajar Dasar AI', bulan: 8, kode: 'L4PQW3QQ7PO1' },
  { nama: 'Belajar Dasar Git dengan GitHub', bulan: 8, kode: 'EYX4ORKDWXDL' },
  { nama: 'Pengenalan ke Logika Pemrograman (Programming Logic 101)', bulan: 8, kode: '4EXGJY4J1XRL' },
  { nama: 'Memulai Dasar Pemrograman untuk Menjadi Pengembang Software', bulan: 8, kode: '1OP87D0E1ZQK' },
].map((s) => ({ ...s, tautan: `https://www.dicoding.com/certificates/${s.kode}` }));
