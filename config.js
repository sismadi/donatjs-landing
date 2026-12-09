/* Konfigurasi landing Template Landing DonatJS (data saja; tanpa kode). Dibaca kit: script.js (appInfo) dan landing.js (appLanding).
   Produk yang dijual = template halaman landing per niche; alat pratinjau (preview.html) memilih niche, palet, font, sudut, kartu, hero, parallax, dan paket ikon, lalu menghasilkan config.js seperti ini.
   Blok yang dihasilkan pratinjau: tema, hero, gerak, ikonOpasitas, ikonAnimasi, ikonPos.
   appInfo = identitas (judul tab, awalan localStorage, warna status simulasi).
   appLanding = isi halaman, dirender berurutan oleh landing.js; skema katalog ada di landing.data.js.
     merek, demo (alamat dasar demo), kontak (halaman pesan), rpp (kartu per halaman katalog), detik (jeda slider)
     Opsi ikon latar kartu (bertingkat: item > bagian > appLanding > bawaan; tiap bagian dan tiap item kartu/paket boleh memuatnya):
       ikonPos       = kb (kanan bawah, bawaan) | ka (kanan atas) | ki (kiri atas)
       ikonUkuran    = sisi ikon dalam px (bawaan 150)
       ikonWarna     = nama warna, hex, atau var(--pDarkColor) (bawaan warna tema); jangan memakai karakter "/"
       ikonOpasitas  = 0 sampai 1 (bawaan 0.2)
       ikonAnimasi   = spin | float | pulse (bawaan tanpa animasi)
       ikonPutar     = rotasi dalam derajat (bawaan -15; untuk ka: 15)
       ikonTampil    = false untuk menyembunyikan ikon (atau tulis "ikon": "")
       Berlaku di bagian angka, sim, banding, kartu, harga (termasuk khusus), dan kartu aplikasi katalog. Ikon cta, hero (slides), dan latar memakai kunci sendiri.
     hero = {layout, foto, fokus, gelap, tinggi, tinggiPonsel} (opsional; slides[] boleh menimpa layout, foto, fokus)
       layout: split (bawaan) | tengah | polos | foto;  foto: URL https, data:image, atau /jalur
       fokus: titik fokus foto, mis. "center 30%";  gelap: 0 sampai 1, kepekatan lapisan warna di atas foto (bawaan 0.88)
       tinggi, tinggiPonsel: tinggi TETAP semua slide, angka px atau 70vh / 30rem (bawaan 560px; 680px di layar <= 700px).
         Tinggi tetap membuat halaman tidak naik turun saat slide berganti.
     gerak = {hero, latar, teks, kartu, kuat} (opsional, parallax; mati bila tidak diisi atau pengguna memilih reduced-motion)
       hero: geser (foto dan ikon hero bergeser lebih lambat dari gulir) | zoom (foto membesar saat gulir)
       latar: geser | teks: geser | kartu: angkat;  kuat: 0.05 sampai 1 (bawaan 0.3)
       Contoh: "hero": {"layout":"foto","foto":"https://.../hero.jpg","fokus":"center 30%","tinggi":600}, "gerak": {"hero":"geser","kuat":0.4}
     nav = {tautan: [[teks, id bagian]], tombol: [teks, tujuan]}
     slides = [{kelas, art, pill, judul, teks, tombol: [[teks, tujuan]]}]
     bagian = daftar blok berurutan; tipe: angka | sim | banding | langkah | kartu | katalog | tag | harga | faq | cta
       (bagian cta boleh memuat ikon = ikon latar, bawaan donat)
     footer = {tautan: [[teks, alamat]]}
   Tujuan tombol: "#id" = gulir ke bagian, "http..." = tab baru, "/..." = pindah halaman; {demo} dan {kontak} diganti alamat dasar.
   Teks boleh memuat {aplikasi} (jumlah baris katalog) dan {harga} (paket termurah). */
var appInfo = {
  "nama": "Template Landing DonatJS",
  "organisasi": "DonatJS",
  "deskripsi": "{aplikasi} template landing page untuk berbagai niche (kasir, antrean, laundry, klinik, sekolah) dengan palet, font, sudut, kartu, dan hero yang bisa diganti. Tanpa server, bayar sekali mulai Rp399.000.",
  "prefix": "landing",
  "warna": {"Dipilih":"#e0a100","Disesuaikan":"#2b9fc9","Diunduh":"#2e9e5b"}
};

var appLanding = {
  "merek": "DonatJS",
  "demo": "https://app.donat.id/",
  "kontak": "/cert/",
  "rpp": 10,
  "detik": 7,
  "logo": "donat",
  "ikonPos": "kb",
  "ikonOpasitas": 0.12,
  "tema": {"palet":"laut","font":"sans","sudut":"bulat","kartu":"bayangan"},
  "hero": {"layout":"split"},
  "gerak": {"latar":"geser","kartu":"angkat"},
  "nav": {
    "tautan": [["Cara kerja","cara"],["Tampilan","tema"],["Niche","katalog"],["Harga","harga"],["Batasan","batas"],["Tanya jawab","faq"]],
    "tombol": ["Pesan template","preview.html"]
  },
  "slides": [
    {"kelas":"v0","art":"design","ikonPos":"ka","pill":"Template landing page DonatJS","judul":"Landing untuk usaha Anda. [[Pilih niche, atur tampilan, unduh.]]","teks":"{aplikasi} niche siap pakai, dari kasir, antrean, dan laundry sampai klinik dan sekolah. Lihat hasilnya langsung di pratinjau, lalu unduh config.js dan berkas datanya. Tanpa setup, tanpa server.","tombol":[["Buka pratinjau","preview.html"],["Lihat niche","#katalog"]]},
    {"kelas":"v1","art":"donat","ikonPos":"kb","pill":"Tampilan","judul":"Palet, font, sudut, kartu, dan hero [[bisa Anda ganti.]]","teks":"Tujuh palet, tiga font, sudut tajam atau bulat, tiga gaya kartu, hero split atau foto penuh dengan parallax. Kombinasi yang tidak serasi dikoreksi otomatis.","tombol":[["Lihat pilihan tampilan","#tema"],["Coba simulasi","#coba"]]},
    {"kelas":"v2","art":"koin","ikonPos":"ki","pill":"Harga","judul":"Bayar sekali. Pasang hari ini.","teks":"Mulai {harga}, tanpa biaya server karena memang tidak ada server. Pratinjau bisa dicoba tanpa daftar dan tanpa login.","tombol":[["Lihat harga","#harga"],["Pesan template","preview.html"]]}
  ],
  "bagian": [

    {"tipe":"sim","id":"coba","latar":"donat","latarPos":"ka","tombol":[["Buka pratinjau","preview.html"],["Lihat {aplikasi} niche","#katalog"]],"eyebrow":"Coba langsung","judul":"Dari memilih sampai mengunduh dalam satu klik.","teks":"Tambah niche, lalu lanjutkan statusnya: dipilih, disesuaikan, diunduh. Begitulah alur di alat pratinjau, lengkap dengan warna status.",
     "sim":{"judul":"Pratinjau · Template Landing","label":"simulasi","status":["Dipilih","Disesuaikan","Diunduh"],"awalan":"L-","loket":5,"maks":6,
            "sedang":"Sedang disesuaikan","ke":"palet ke-","tambah":"Pilih niche","lanjut":"Lanjutkan",
            "catatan":"Alur: Dipilih, Disesuaikan, Diunduh. Ini tiruan singkat;","buka":["buka pratinjau aslinya","preview.html"],
            "nama":["Kasir Toko","Antrian","Parkir","Perpustakaan","Laundry","Bengkel","Salon dan Spa","Klinik Hewan"],
            "tiket":[["L-001","Kasir Toko","Diunduh",1],["L-002","Antrian","Disesuaikan",2],["L-003","Laundry","Dipilih"]]}},

    {"tipe":"angka","item":[
      {"nama":"Niche","icon":"database","isi":"{aplikasi}","info":"siap dipilih di pratinjau"},
      {"nama":"Kombinasi tema","icon":"bar","isi":"58","info":"palet, font, sudut, dan kartu yang serasi"},
      {"nama":"Berkas","icon":"file","isi":"2","info":"config.js dan data.js, ditambah index.html bersama"},
      {"nama":"Server","icon":"lock","isi":"0","info":"hosting statis saja"}
    ]},

    {"tipe":"slide","jarak":["20","0"]},

    {"tipe":"banding","id":"beda","eyebrow":"Kenapa template","judul":"Landing page tidak harus dirancang dari nol.","teks":"Kebanyakan usaha butuh halaman yang menjelaskan layanan, menampilkan harga, menjawab pertanyaan, dan mengarahkan ke tombol pesan. Susunan itu sudah ada.",
     "kiri":{"judul":"Cara biasa","ikon":"x","coret":1,"item":["Sewa desainer dan developer, tunggu berminggu-minggu","Bayar hosting dan builder tiap bulan","Setiap perubahan teks menunggu antrean","Tampilan baru berarti rancang ulang"]},
     "kanan":{"judul":"Dengan template landing","ikon":"check","item":["Pilih niche, lihat hasilnya langsung di pratinjau","Cukup hosting statis; tidak ada server untuk dirawat","Ganti palet, font, sudut, kartu, dan hero tanpa menyentuh kode","Hasilnya satu config.js dan satu berkas data"]}},

    {"tipe":"langkah","id":"cara","eyebrow":"Cara kerja","judul":"Pilih, atur, unduh, unggah.",
     "tree":["landing/","├─ index.html","├─ config.js","└─ kasir.data.js","","CSS dan JS bersama dimuat dari","https://kit.donat.id/"],
     "kode":["var appLanding = {","  \"merek\": \"Kasir Toko\",","  \"tema\": {\"palet\":\"laut\",\"font\":\"sans\",","           \"sudut\":\"bulat\",\"kartu\":\"bayangan\"},","  \"hero\": {\"layout\":\"split\"}","};"],
     "langkah":[["Pilih niche","Cari di {aplikasi} niche. Nama merek, harga paket dasar, dan isi halaman mengikuti niche yang dipilih."],["Atur tampilan","Ganti palet, font, sudut, kartu, hero, parallax, dan paket ikon. Lihat di desktop, tablet, dan ponsel 390 px."],["Unduh dan unggah","Unduh config.js dan data.js, taruh bersama index.html di hosting statis apa saja. Selesai."]]},

    {"tipe":"kartu","eyebrow":"Sudah ada di setiap landing","judul":"Susunan halaman yang sudah teruji.","kolom":3,"ikonOpasitas":0.3,"item":[
      {"ikon":"design","judul":"Hero slider","teks":"Beberapa slide dengan tombol ajakan, tinggi tetap supaya halaman tidak naik turun saat slide berganti.","ikonUkuran":180},
      {"ikon":"check","judul":"Simulasi alur","teks":"Pengunjung bisa mencoba alur status dengan satu klik, lengkap dengan warna status.","ikonAnimasi":"pulse"},
      {"ikon":"database","judul":"Katalog dengan pencarian","teks":"Kartu modul yang bisa dicari, difilter per kelompok, dan dibagi per halaman.","ikonPos":"ka","ikonPutar":10},
      {"ikon":"koin","judul":"Tiga paket harga","teks":"Dasar, Plus, dan Agensi, dengan daftar isi paket dan penanda paket yang paling populer.","ikonWarna":"var(--pDarkColor)"},
      {"ikon":"envelope","judul":"Tanya jawab dan ajakan","teks":"FAQ yang bisa dibuka satu per satu dan kartu penutup yang mengarahkan ke tombol pesan.","ikonAnimasi":"float"},
      {"ikon":"mobile","judul":"Nyaman di ponsel","teks":"Menu atas menjadi tombol burger, kartu menyusun ulang, diuji pada lebar 390 px."}
    ]},

    {"tipe":"kartu","id":"tema","eyebrow":"Tampilan","judul":"Tampilan bisa diganti sebelum Anda memesan.","teks":"Semua pilihan ada di alat pratinjau dan hasilnya hanya beberapa blok di config.js: tema, hero, gerak, dan ikon.","kolom":3,"item":[
      {"ikon":"bar","judul":"Palet dan font","teks":"Tujuh palet (laut, hutan, senja, anggur, batu, mawar, emas) dan tiga font (sans, serif, mono). Font yang tidak serasi dengan palet tidak ditawarkan."},
      {"ikon":"file","judul":"Sudut dan gaya kartu","teks":"Sudut tajam atau bulat; kartu datar, bergaris, atau berbayangan. Font mono hanya dengan sudut tajam dan kartu datar atau garis."},
      {"ikon":"design","judul":"Hero split atau foto","teks":"Split dengan ikon besar, atau foto penuh dengan titik fokus, lapisan gelap agar teks terbaca, dan tinggi slide tetap. Foto bisa dari URL atau berkas."},
      {"ikon":"check","judul":"Parallax","teks":"Foto hero bergeser atau membesar saat gulir, atau ikut gaya kartu, atau penuh (hero, latar, teks, kartu). Kekuatannya bisa diatur dan mati bila pengguna memilih gerak dikurangi."},
      {"ikon":"donat","judul":"Paket ikon","teks":"Otomatis per kelompok, seragam donat, bisnis, teknis, atau satu ikon pilihan, dengan posisi, animasi, dan opasitas yang bisa diatur."},
      {"ikon":"download","judul":"Unduh hasilnya","teks":"Acak kombinasi untuk mencari inspirasi, salin tema sebagai JSON, lalu unduh config.js dan data.js siap pakai."}
    ]},

    {"tipe":"katalog","id":"katalog","eyebrow":"Katalog niche","judul":"{aplikasi} niche, semua bisa dipilih.","tb":"aplikasi","kunci":"slug","per":"kelompok","desk":"deskripsi","cari":"Cari niche, misalnya kasir atau klinik","tombol":"Lihat aplikasinya","ikonBawaan":"database",
     "ikon":{"Usaha & Perdagangan":"cart","Booking & Reservasi":"calendar","Pendidikan & Riset":"edu","Keuangan & Pembayaran":"koin","Kantor & Layanan Publik":"bank","Kesehatan, Sosial & SDM":"person","Aset, Lapangan & Lingkungan":"geo","Konten & Komunikasi":"envelope","Acara & Survei":"bar","Harian & Produktivitas":"check","Teknologi & Data":"code"}},

    {"tipe":"tag","eyebrow":"Cakupan","judul":"Sebelas kelompok niche.","teks":"Tiap kelompok punya alur status dan ikon sendiri, jadi simulasi dan ikon di landing langsung sesuai bidangnya.",
     "item":["Usaha & Perdagangan","Booking & Reservasi","Pendidikan & Riset","Keuangan & Pembayaran","Kantor & Layanan Publik","Kesehatan, Sosial & SDM","Aset, Lapangan & Lingkungan","Konten & Komunikasi","Acara & Survei","Harian & Produktivitas","Teknologi & Data"]},

    {"tipe":"banding","id":"batas","eyebrow":"Sebelum Anda memesan","judul":"Cocok untuk apa, dan belum cocok untuk apa.","teks":"Template ini halaman statis. Ia menjelaskan dan mengajak; ia tidak menyimpan data pengunjung.",
     "kiri":{"judul":"Cocok untuk","ikon":"check","item":["Usaha kecil, kantor, sekolah, dan komunitas yang butuh halaman pengenal cepat","Pengembang web dan agensi yang membuat banyak landing","Mencoba tampilan sebelum memutuskan","Hosting statis seperti Netlify, GitHub Pages, atau cPanel"]},
     "kanan":{"judul":"Belum ada","ikon":"x","item":["Formulir yang mengirim data ke server atau email","Blog, CMS, atau panel admin","Analitik pengunjung bawaan","Foto hero asli: pratinjau memakai gradien, foto Anda dipasang sendiri","Tampil tanpa internet: kerangka dimuat dari kit.donat.id"]}},

    {"tipe":"harga","id":"harga","ikonPos":"ka","eyebrow":"Harga","judul":"Bayar sekali. Pasang hari ini.","teks":"Yang Anda beli adalah waktu dan kepastian: landing yang sudah teruji dan siap diunggah, bukan sekadar kode. Tidak ada biaya server, karena memang tidak ada server.",
     "catatan":"Harga dalam rupiah, sekali bayar. Semua paket berupa halaman statis tanpa backend.",
     "paket":[
       {"nama":"Dasar","ikon":"card","harga":399000,"ket":"Untuk 1 organisasi","tombol":["Pesan Dasar","{kontak}?dasar"],
        "isi":[["1 niche pilihan Anda",1],["Tema pilihan: palet, font, sudut, kartu",1],["config.js dan data.js siap unggah",1],["Dipasang untuk klien",0]]},
       {"nama":"Plus","ikon":"database","harga":998000,"ket":"Dengan penyesuaian","tag":"Paling populer","pick":1,"tombol":["Pesan Plus","{kontak}?plus"],
        "isi":[["Semua isi paket Dasar",1],["Teks, harga, dan FAQ disesuaikan",1],["Foto hero dan ikon sesuai merek",1],["Dipasang untuk klien",0]]},
       {"nama":"Agensi","ikon":"code","harga":3192000,"ket":"Untuk pengembang web","tombol":["Pesan Agensi","{kontak}?agensi"],
        "isi":[["Seluruh {aplikasi} niche",1],["Dipasang untuk klien tanpa batas",1],["Merek sendiri",1],["Dijual ulang sebagai template",0]]}
     ]},

    {"tipe":"faq","id":"faq","eyebrow":"Tanya jawab","judul":"Yang sering ditanyakan.","item":[
      ["Ini template aplikasi atau template landing?","Template landing: halaman yang memperkenalkan satu niche (harga, fitur, tanya jawab, ajakan). Aplikasi kerjanya, seperti kasir atau antrean, adalah produk terpisah yang bisa Anda coba lewat katalog."],
      ["Perlu server atau database?","Tidak. Cukup hosting statis. Perangkat pengunjung perlu terhubung ke internet karena tampilan dan kerangka dimuat dari kit.donat.id."],
      ["Bisa ganti warna dan gaya tampilan?","Bisa. Pilih palet, font, sudut, gaya kartu, dan paket ikon di alat pratinjau, lalu unduh hasilnya sebagai config.js."],
      ["Kenapa sebagian kombinasi tidak muncul?","Kombinasi yang tidak serasi dikoreksi otomatis. Contohnya font mono hanya dipakai dengan sudut tajam dan kartu datar atau bergaris."],
      ["Bisa memakai foto sendiri di bagian atas halaman?","Bisa. Pakai hero foto dengan alamat https atau berkas yang diunggah, atur titik fokus, kegelapan lapisan, dan tinggi slide. Pratinjau memakai gradien sebagai pengganti."],
      ["Niche saya tidak ada di daftar.","Sebutkan saat memesan. Susunan halaman yang sama dipakai untuk semua niche, jadi niche baru umumnya bisa disusun dari yang terdekat."],
      ["Bagaimana cara memesan?","Klik Pesan template untuk membuka pratinjau, atur tampilannya, lalu pilih paket di bagian Harga."]
    ]},

    {"tipe":"cta","id":"pesan","ikon":"donat","ikonPos":"kb","judul":"Buka pratinjau. Sepuluh menit lagi Anda tahu cocok atau tidak.","teks":"Tidak ada yang perlu dipasang dan didaftarkan. Kalau tampilannya sudah pas, pesan template-nya.","tombol":[["Buka pratinjau","preview.html"],["Pesan template","preview.html"]]}
  ],
  "footer": {"tautan":[["Daftar lisensi","/cert/"],["Status saya","/cert/#status"],["Cek sertifikat","/cert/#verifikasi"]]}
};
