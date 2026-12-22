# Template landing DonatJS

Landing page statis untuk katalog 127 template aplikasi DonatJS. Tanpa server, tanpa build, tanpa dependensi.
CSS dan JS kerangka dimuat dari `https://kit.donat.id/`, jadi halaman butuh internet.

## Isi folder

| Berkas | Fungsi |
|---|---|
| `index.html` | Kerangka halaman. Memuat kit lalu `landing.data.js` dan `config.js`. Hampir tidak perlu diubah. |
| `config.js` | Identitas (`appInfo`) dan isi halaman (`appLanding`): hero, bagian, harga, FAQ, tema. |
| `landing.data.js` | Tabel katalog `aplikasi` (127 baris: slug, nama, kelompok, deskripsi). |
| `preview.html` | Alat pratinjau: pilih niche, palet, font, sudut, kartu, hero, lalu unduh `config.js` dan data hasilnya. |
| `kit/` | `landing.js`, `landing.css`, `script.js` terbaru. Unggah ke `kit.donat.id` (menimpa yang lama) agar opsi hero dan parallax aktif. |
| `INSTRUKSI.md` | Panduan langkah demi langkah. |

## Cara pakai singkat

1. **Lihat hasil:** buka `index.html` di browser (klik dua kali sudah cukup).
2. **Coba variasi:** buka `preview.html` (harus satu folder dengan `landing.data.js`).
3. **Ubah isi:** edit `config.js` (teks, harga, tautan) dan `landing.data.js` (katalog).
4. **Terbitkan:** unggah `index.html`, `config.js`, `landing.data.js` ke hosting statis apa pun. `preview.html` tidak perlu ikut.

## Opsi hero (baru)

- **Parallax:** `gerak.hero` = `geser` atau `zoom`, kekuatan `gerak.kuat` (0.05 sampai 1).
- **Foto hero:** `hero.layout = "foto"`, `hero.foto`, `hero.fokus`, `hero.gelap`.
- **Tinggi slide tetap:** `hero.tinggi` dan `hero.tinggiPonsel`. Semua slide sama tinggi, jadi halaman tidak naik turun saat slide berganti.

Opsi ini hanya aktif setelah `kit/landing.js`, `kit/landing.css`, `kit/script.js` diunggah ke kit. Detail di `INSTRUKSI.md`.

## Catatan

- Pratinjau memakai `srcdoc` dan `data:` URI untuk `config.js` dan data. Ini sengaja: `blob:` diblokir di dalam iframe saat halaman dibuka dari `file://`.
- Versi kit diatur lewat parameter `?v=2026-12-08f` di `index.html` dan konstanta `VER` di `preview.html`. Naikkan keduanya bersamaan setelah kit diperbarui, agar cache browser tidak memakai berkas lama.
- Pratinjau memuat `aksen.js` dari kit (skrip biasa, setelah `gen.js` dan `landing.js`) dan menulis `appAksenPalet` dan `appAksen` ke `config.js` hasilnya. Pilihan **Aksen warna dan latar** di drawer menyalakan atau mematikannya; `index.html` dan `config.js` unduhan ikut memuatnya bila aktif. `VER` di `preview.html` kini `2026-12-20b`: naikkan juga `?v=` di `index.html` agar sama.
- Generator ilustrasi (`gen.js`, `gen.data.js`, `gen.html`) sudah dipindahkan ke `kit/svg/` dan dimuat dari `https://kit.donat.id/svg/`. Pratinjau memakai `VER` yang sama dengan kit; tidak ada lagi `GENV`. `gen1.js` dan `gen2.js` (versi lama) dihapus.
- Generator massal (`generate.js`, `check.js`) dan folder contoh `niches/` sudah dihapus. Pratinjau menggantikan fungsinya dan membaca langsung dari `landing.data.js`.
- Tampilan visual belum diuji di lingkungan penyusunan (jaringan ke `kit.donat.id` terbatas). Periksa satu sampel tiap palet di browser Anda.

## SEO: og.png dan HTML tunggal (preview.html)

- **URL situs**: dasar untuk `canonical` dan `og:image`; halaman niche = `<URL situs>/<slug>/`.
- **Unduh HTML SEO (1 berkas)**: `index.html` berisi meta lengkap, JSON-LD, isi statis, serta config dan data tertanam. CSS dan JS kit tetap dari `kit.donat.id`.
- **Unduh og.png**: gambar 1200x630. Simpan satu folder dengan `index.html`.
- Setelah mengubah niche, merek, harga, atau tema, unduh ulang keduanya.

## Membuka config.js lama

**Unggah config.js** (boleh sekaligus dengan `<slug>.data.js`) mengisi kembali kontrol pratinjau. Teks yang diubah manual dipertahankan, kecuali bagian yang berubah karena kontrol diganti. **Edit isi** untuk mengubah teks langsung. Mengganti niche memulai konfigurasi baru. Kode atau komentar tambahan di `config.js` tidak ikut disimpan.
