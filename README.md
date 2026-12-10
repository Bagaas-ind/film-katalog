# SAROKA — Katalog Film

Katalog film bergaya Letterboxd untuk menjelajahi koleksi film, melihat halaman detail, memberi rating, menulis ulasan, dan menyusun daftar tontonan.

**Live demo:** https://katalogg-film.netlify.app/

## Fitur

- Katalog film yang dikelompokkan ke beberapa koleksi.
- Halaman detail film dengan sinopsis, sutradara, genre, tahun, durasi, poster, dan rating.
- Halaman review dan daftar film.
- Rating dan ulasan pengguna yang disimpan di `localStorage` browser.
- Tampilan dark mode dan layout responsif.

> **Catatan data:** Repository ini menggunakan data katalog lokal dari source code. Rating dan ulasan yang disimpan di browser tidak tersinkron antarperangkat dan tidak memiliki akun/backend bersama. Data bukan feed film real-time.

## Teknologi

- Next.js 16.4.3 (App Router)
- React 19.3
- TypeScript
- Tailwind CSS 4
- Lucide React

## Menjalankan secara lokal

Persyaratan: Node.js yang kompatibel dengan Next.js 16 dan npm.

```bash
git clone https://github.com/Bagaas-ind/film-katalog.git
cd film-katalog
npm install
npm run dev
```

Buka http://localhost:3000.

## Perintah

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan development server |
| `npm run build` | Membuat production build |
| `npm run start` | Menjalankan production build |
| `npm run lint` | Menjalankan ESLint |

## Batasan saat ini

- Belum ada integrasi API film eksternal; katalog berasal dari dataset lokal.
- Review, rating, dan daftar pengguna disimpan secara lokal di browser, bukan database akun.
- Data lokal browser dapat hilang jika storage browser dibersihkan.
- Aplikasi belum menyediakan sinkronisasi pengguna lintas perangkat atau moderasi review berbasis server.
- Pastikan penggunaan poster, banner, dan materi film mematuhi hak cipta serta ketentuan sumber masing-masing.

## Pengembangan berikutnya

- Tambahkan sumber data film resmi/berlisensi dengan penanganan API key di server.
- Jika akun dan review online ditambahkan, pindahkan data pengguna ke backend dengan autentikasi dan validasi server.
- Tambahkan automated test untuk pencarian, halaman detail, rating, dan penyimpanan review.

## Lisensi

Periksa lisensi aset poster/banner secara terpisah. Lisensi kode tidak otomatis memberikan hak penggunaan atas materi film pihak ketiga.
