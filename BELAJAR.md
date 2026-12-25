# Belajar dari website ini

Dibaca berurutan. Tiap bagian menyebut file yang bisa dibuka sambil membaca.

## 1. Dari alamat ke halaman

`app/routes.js` berisi daftar alamat. Waktu seseorang membuka `/projek`, React Router mencari baris `projek`, lalu menampilkan `app/halaman/projek.jsx`.

Semua halaman dibungkus `app/kerangka.jsx`, tempat menu atas, kaki halaman, dan tombol jeda. Karena itu menu cukup ditulis sekali.

Coba: ubah satu kalimat di `app/isi/id.js`, simpan, dan lihat perubahannya di browser.

## 2. Komponen

Komponen adalah potongan tampilan yang bisa dipakai berulang. `app/komponen/Doodle.jsx` contohnya: cukup tulis `<Doodle nama="laptop" />`, dan gambar laptop muncul lengkap dengan garisnya yang bergetar.

## 3. Kenapa garisnya bergetar

Tiap file di `public/gambar/` berisi tiga versi gambar yang berjajar, dengan garis yang sedikit berbeda. CSS menggeser gambar itu sepertiga demi sepertiga tiap 0,2 detik (`getar-doodle` di `app/gaya/dasar.css`). Mata melihatnya sebagai garis yang hidup, seperti animasi kertas.

## 4. Papan gambar

Semua letak benda ditulis di `app/dunia/posisi.js` sebagai `[x, y, lebar, tinggi, putaran]` di papan khayalan berukuran 1440 x 760 untuk laptop dan 360 x 708 untuk HP.

Satuan `--u` di `app/dunia/dunia.css` menghitung seberapa besar satu titik papan di layar yang sebenarnya. Jadi satu angka cocok untuk semua ukuran layar.

## 5. Scroll jadi waktu

Bagian ini inti dari motion-nya.

1. Halaman beranda dibuat setinggi 13,6 layar, tapi isinya menempel di layar (`position: sticky`).
2. `Dunia.jsx` menghitung sudah berapa layar yang digulir. Angka itu disebut `p`.
3. `naskah.js` berisi jadwal: benda apa bergerak dari `p` berapa sampai `p` berapa.
4. `gerak/linimasa.js` membuat animasi bawaan browser (`element.animate`), menjedanya, lalu memutar waktunya sesuai `p`. Scroll ke bawah berarti maju, scroll ke atas berarti mundur.

Gerakannya terasa lembut karena `p` tidak langsung lompat ke posisi scroll, tapi mengejar 13% dari sisa jaraknya tiap gambar baru (`KEHALUSAN`).

Coba: di `naskah.js`, cari `hilwa/chat` dan ubah `0.13` jadi `0.3`. Balon chatnya akan muncul lebih renggang.

## 6. Langkah kaki Apis

`gerak/langkah.js` menghitung jarak tempuh. Tiap 37 satuan, posenya ganti satu, dan ada 8 pose untuk satu putaran. Karena posenya ikut jarak dan bukan ikut waktu, kakinya tidak meluncur.

Waktu berhenti, `gerak/acakDiam.js` memilih kelakuan secara acak: ngelus kucing, garuk, diam, atau ketiduran.

## 7. Orang yang tidak mau banyak gerakan

`public/awal.js` jalan paling awal dan mengecek pengaturan "kurangi gerakan" di perangkat pengunjung. Kalau menyala, ceritanya tampil sebagai gambar diam yang ditumpuk ke bawah. Isinya tetap lengkap.

## 8. Keamanan

`skrip/setelah-build.js` menulis aturan Content Security Policy di tiap halaman. Artinya browser hanya mau menjalankan skrip milik website ini. Header lain ada di `vercel.json`.
