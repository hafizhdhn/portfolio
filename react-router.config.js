import { semuaAlamat } from './app/isi/alamat.js';

export default {
  ssr: false, // tidak butuh server: semua halaman dicetak jadi HTML waktu build
  prerender: [...semuaAlamat, '/tidak-ada'],
};
