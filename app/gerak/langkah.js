// Menghitung pose kaki dari jarak tempuh. Murni hitungan, tidak menyentuh layar.

export const JUMLAH_POSE = 8;
export const PANJANG_LANGKAH = 37; // satuan gambar: jarak lantai untuk satu pose
const JEDA_POSE = 45; // milidetik. Scroll ngebut tidak bikin kakinya berkedip

export function buatLangkah() {
  let pose = 1;
  let tabungan = 0; // jarak yang belum jadi langkah
  let terakhir = 0;

  return function maju(jarak, sekarang) {
    tabungan += Math.abs(jarak);
    if (tabungan >= PANJANG_LANGKAH && sekarang - terakhir >= JEDA_POSE) {
      tabungan %= PANJANG_LANGKAH;
      terakhir = sekarang;
      pose = (pose + 1) % JUMLAH_POSE;
    }
    return pose;
  };
}
