# Instruksi

## 1. Menjalankan

- **Halaman utama:** buka `index.html`. Bila kosong atau tidak bergaya, periksa koneksi internet dan konsol browser (F12).
- **Pratinjau:** buka `preview.html`. Daftar niche dibaca dari `landing.data.js` di folder yang sama. Jika berkas itu tidak ditemukan, muncul tombol untuk memilih berkasnya secara manual dan hanya 3 contoh niche yang tampil.
- Bila browser memblokir pemuatan dari `file://`, jalankan server lokal: `python3 -m http.server 8000` di folder ini, lalu buka `http://localhost:8000/`.

## 2. Memakai pratinjau

1. Cari dan pilih **Niche** (dikelompokkan per kelompok).
2. Isi **Nama merek** (kosong = nama niche) dan **Harga paket dasar**. Paket Plus dihitung 2,5x dan Agensi 8x harga dasar.
3. Atur **Palet**, **Font**, **Sudut**, **Kartu**, **Hero**. Kombinasi tidak valid dikoreksi otomatis. Contohnya font mono hanya dengan sudut tajam dan kartu datar atau garis.
4. Ganti lebar **Desktop / Tablet / Ponsel 390** untuk uji responsif.
5. **Acak kombinasi** untuk mencari inspirasi. **Salin tema (JSON)** menyalin pilihan tema.
6. **Unduh config.js** dan **Unduh data.js** menghasilkan dua berkas untuk satu niche. Pakai bersama `index.html` (ubah nama berkas data di tag `<script>` bila perlu).

### Aturan kurasi

| Pilihan | Nilai |
|---|---|
| Palet | laut, hutan, senja, anggur, batu, mawar, emas (nilai warna sama dengan `style.css`) |
| Font per palet | laut: sans, mono, serif. hutan: sans, serif. senja: serif, sans. anggur: serif, sans. batu: sans, mono. mawar: sans, serif. emas: serif, sans |
| Sudut | tajam, bulat |
| Kartu | datar, garis, bayangan |
| Hero | split, foto |

Gerak otomatis mengikuti gaya kartu. Foto hero pada pratinjau berupa gradien palet; ganti dengan foto asli sebelum dipakai.

## 3. Mengubah halaman utama (`config.js`)

`config.js` hanya berisi data, tanpa kode. Komentar di bagian atas berkas menjelaskan semua opsi.

- **`appInfo`:** `nama`, `organisasi`, `deskripsi`, `prefix` (awalan localStorage, unik per situs), `warna` (warna status simulasi).
- **`appLanding`:** `merek`, `demo` (alamat dasar demo), `kontak`, `rpp` (kartu per halaman katalog), `detik` (jeda slider), `nav`, `slides`, `bagian`.
- **`bagian`** dirender berurutan. Tipe yang tersedia: `angka`, `sim`, `banding`, `langkah`, `kartu`, `katalog`, `tag`, `harga`, `faq`, `cta`. Ubah urutan atau hapus blok sesuai kebutuhan.
- **Penanda teks:** `{aplikasi}` jumlah baris katalog, `{harga}` paket termurah, `{kontak}` dan `{demo}` alamat dasar, `[[teks]]` bagian judul yang disorot.
- **Tema:** `tema: {palet, font, sudut, kartu}` dan `hero: {layout: 'split' | 'foto'}`.

### Hero: foto, parallax, tinggi tetap

Di `config.js`, tambahkan `hero` dan `gerak` di dalam `appLanding`:

```js
"hero": {"layout": "foto", "foto": "https://situs-anda/hero.jpg", "fokus": "center 30%", "gelap": 0.7, "tinggi": 600, "tinggiPonsel": 700},
"gerak": {"hero": "geser", "kuat": 0.4}
```

| Opsi | Nilai | Keterangan |
|---|---|---|
| `hero.layout` | split, tengah, polos, foto | `foto` memakai gambar penuh. Tanpa gambar sah, kembali ke split. |
| `hero.foto` | URL https, data:image, atau /jalur | Slide boleh menimpa lewat `slides[].foto`. |
| `hero.fokus` | mis. `center 30%` | Bagian foto yang dipertahankan saat dipotong. |
| `hero.gelap` | 0 sampai 1 | Kepekatan lapisan warna agar teks terbaca (bawaan 0.88). |
| `hero.tinggi`, `hero.tinggiPonsel` | angka px, `70vh`, `30rem` | Tinggi TETAP semua slide (bawaan 560px; 680px di layar <= 700px). |
| `gerak.hero` | geser, zoom | Parallax foto hero: bergeser atau membesar saat gulir. |
| `gerak.kuat` | 0.05 sampai 1 | Kekuatan parallax (bawaan 0.3). |
| `gerak.latar`, `gerak.teks`, `gerak.kartu` | geser, geser, angkat | Parallax lain, tetap opsional. |

**Tinggi tetap:** semua slide diberi tinggi yang sama, sehingga isi halaman di bawahnya tidak bergeser saat slide berganti. Jika teks salah satu slide tidak muat, tinggi dinaikkan otomatis satu kali untuk semua slide supaya tetap seragam. Parallax mati otomatis bila pengguna memilih `prefers-reduced-motion`.

**Memasang ke kit:** unggah `kit/landing.js`, `kit/landing.css`, `kit/script.js` ke `kit.donat.id`. Naikkan versi (`?v=`) di `index.html` dan `VER` di `preview.html` bila kit dinaikkan lagi.

Di `preview.html`, kontrol **Parallax**, **Kekuatan**, **Foto hero** (URL atau unggah berkas), **Tinggi slide**, dan **Gelap foto** menghasilkan opsi yang sama. Foto hasil unggah berbentuk data URI panjang; untuk produksi, ganti dengan URL gambar.

## 4. Mengubah katalog (`landing.data.js`)

Tabel `aplikasi` memakai helper `_T("slug|nama|kelompok|deskripsi", [...])`:

- `slug`: nama folder demo (`app.donat.id/<slug>`), harus unik.
- `nama`: judul kartu.
- `kelompok`: chip filter. Bertipe teks karena nama kelompok memuat koma dan `&`.
- `deskripsi`: ikut pencarian. Kalimat pertama dipakai pratinjau sebagai daftar fitur.

Setelah mengubah isi atau skema, **naikkan `datasetVersi`** agar cache data pengunjung diperbarui.

Kelompok saat ini: Acara & Survei; Aset, Lapangan & Lingkungan; Booking & Reservasi; Harian & Produktivitas; Kantor & Layanan Publik; Kesehatan, Sosial & SDM; Keuangan & Pembayaran; Konten & Komunikasi; Pendidikan & Riset; Teknologi & Data; Usaha & Perdagangan.

## 5. Data katalog

127 baris di `landing.data.js` adalah data nyata katalog, bukan contoh. Jangan menimpanya dengan contoh 3 baris dari pratinjau. Pratinjau hanya membaca berkas ini dan tidak pernah mengubahnya.

## 6. Menambah niche baru

1. Tambahkan satu baris di `landing.data.js` (slug unik, kelompok yang sudah ada atau baru).
2. Bila kelompok baru, tambahkan pola status dan ikonnya pada objek `G` di `preview.html` agar pratinjau memakai alur status yang sesuai (bawaan: Baru, Diproses, Selesai).
3. Naikkan `datasetVersi`.
4. Buka `preview.html`, pilih niche baru, periksa, lalu unduh `config.js` dan data bila perlu.

## 7. Menerbitkan

Unggah `index.html`, `config.js`, `landing.data.js` ke hosting statis (Netlify, GitHub Pages, cPanel, dll). Tidak ada langkah build. Setelah kit diperbarui, naikkan parameter `?v=` di `index.html` dan `VER` di `preview.html`.

### PWA pada landing hasil pratinjau

`index.html` hasil unduhan memuat `pwa.js` dari kit. Unduh juga `sw.js` (tombol **Unduh sw.js**) dan taruh di folder yang sama dengan `index.html`. `sw.js` tidak bisa ditanam di dalam `index.html`. Tanpa berkas itu halaman tidak bisa dibuka offline. PWA hanya aktif lewat HTTPS atau `localhost`.

Mematikan **PWA** di pratinjau menulis `appInfo.pwa = false`. Unggah ulang `index.html` dan `config.js` agar service worker pengunjung dilepas.

## 8. Pemecahan masalah

| Gejala | Penyebab dan solusi |
|---|---|
| `Not allowed to load local resource: blob:...` | Berasal dari `preview.html` versi lama. Versi ini memakai `srcdoc` dan `data:` URI. |
| Halaman putih atau tanpa gaya | `kit.donat.id` tidak terjangkau. Periksa internet atau pemblokir iklan. |
| Opsi hero/parallax tidak berpengaruh | `kit/landing.js` dan `kit/landing.css` baru belum diunggah ke kit, atau cache lama. Unggah, naikkan versi, muat ulang paksa. |
| Pratinjau hanya 3 niche | `landing.data.js` tidak satu folder dengan `preview.html`. Pindahkan, atau pilih berkasnya lewat tombol yang muncul. |
| Data lama tampil setelah edit | Cache. Naikkan `datasetVersi` dan parameter `?v=`, lalu muat ulang paksa (Ctrl+Shift+R). |
| Dua situs saling menimpa data simulasi | `prefix` di `appInfo` sama. Buat unik per situs. |
