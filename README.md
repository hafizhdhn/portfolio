# Portofolio Hafizh Ramadhan (Apis)

Website portofolio bergaya doodle. Beranda adalah cerita yang digerakkan scroll: kamar kos kebongkar, masuk ke layar laptop, lalu Apis dan kucingnya berjalan melewati tiap projek.

Dua bahasa: Indonesia di `/`, Inggris di `/en`.

## Menjalankan

Butuh Node.js 22 atau lebih baru.

```bash
npm install
npm run dev      # buka http://localhost:5173
npm run build    # hasilnya di build/client
npm run preview  # melihat hasil build di http://localhost:4173
```

Tiap push ke `main` otomatis tayang lewat Vercel.

## Dibuat dengan

- React 19 dan React Router 8 (framework mode). Semua halaman dicetak jadi HTML waktu build, jadi tidak butuh server.
- Vite untuk build.
- CSS biasa, tanpa framework.
- Motion buatan sendiri dengan Web Animations API, IntersectionObserver, dan CSS. Tanpa library animasi.

## Mau mengubah apa?

| Yang diubah | Filenya |
| --- | --- |
| Tulisan bahasa Indonesia | `app/isi/id.js` |
| Tulisan bahasa Inggris | `app/isi/en.js` (bentuknya harus sama dengan `id.js`) |
| Email, link, sertifikat | `app/isi/tautan.js` |
| CV | `public/cv/CV-Hafizh-Ramadhan.pdf` |
| Warna dan font | bagian atas `app/gaya/dasar.css` |
| Letak benda di cerita | `app/dunia/posisi.js` |
| Tempo dan urutan gerak | `app/dunia/naskah.js` |
| Gambar doodle | `public/gambar/` |
| Foto | `public/foto/` |

Cara kerja kodenya dijelaskan pelan-pelan di [BELAJAR.md](BELAJAR.md).

## Kredit

- Foto rektorat UPN Jatim oleh Princess Chiks Chiks, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Rektorat_UPN_Jatim.jpg), dipotong.
- Buku kas John Carlin, koleksi The Met, CC0. Meja kerja oleh Farzad Nazifi, CC0.
- Font Gaegu (JIKJI) dan Andika (SIL International), SIL Open Font License 1.1. Lisensinya ada di `app/gaya/font/`.
- Foto lain, karakter Apis, dan kucingnya milik Hafizh Ramadhan.
