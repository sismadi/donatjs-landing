/* Konfigurasi landing Template Aplikasi DonatJS (data saja; tanpa kode). Dibaca kit: script.js (appInfo) dan landing.js (appLanding).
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
  "nama": "Template Aplikasi DonatJS",
  "organisasi": "DonatJS",
  "deskripsi": "127 template aplikasi web tanpa server (kasir, antrean, laundry, klinik, sekolah) dengan tampilan yang bisa diganti. Demo gratis, bayar sekali mulai Rp399.000.",
  "prefix": "landing",
  "warna": {"Menunggu":"#e0a100"}
};

var appLanding = {
  "merek": "DonatJS",
  "demo": "https://app.donat.id/",
  "kontak": "/cert/",
  "rpp": 10,
  "detik": 7,
  "logo": "donat",
  "ikonPos": "kb",
  "tema": {"palet":"laut","font":"sans","sudut":"bulat","kartu":"bayangan"},
  "hero": {"layout":"split"},
  "gerak": {"latar":"geser","kartu":"angkat"},
  "nav": {
    "tautan": [["Cara kerja","cara"],["Tampilan","tema"],["Demo","katalog"],["Harga","harga"],["Batasan","batas"],["Tanya jawab","faq"]],
    "tombol": ["Pesan template","{kontak}"]
  },
  "slides": [
    {"kelas":"v0","art":"donat","ikonPos":"ka","pill":"Template aplikasi web DonatJS","judul":"Jangan bangun dari nol. [[Sudah ada {aplikasi} yang jalan.]]","teks":"Kasir, antrean, laundry, perpustakaan, klinik, sekolah, desa, dan seratus lebih lainnya. Sudah teruji, sudah punya alur cetak dan laporan, tinggal ganti nama dan kolom. Tanpa setup, tanpa server.","tombol":[["Coba demo Antrean","{demo}antrian"],["Lihat aplikasi","#katalog"]]},
    {"kelas":"v1","art":"code","pill":"Cara kerja","judul":"Satu aplikasi sama dengan tiga berkas.","teks":"index.html, config.js, dan satu berkas data. CSS dan JS bersama dimuat dari kit.donat.id: tanpa server, tanpa database.","tombol":[["Lihat caranya","#cara"],["Coba simulasi","#coba"]]},
    {"kelas":"v2","art":"koin","pill":"Harga","judul":"Bayar sekali. Pakai hari ini.","teks":"Mulai {harga}, tanpa biaya server karena memang tidak ada server. Demo bisa dicoba tanpa daftar dan tanpa login.","tombol":[["Lihat harga","#harga"],["Pesan template","{kontak}"]]}
  ],
  "bagian": [


    {"tipe":"sim","id":"coba","latar":"donat","latarPos":"ka","tombol":[["Coba demo Antrean","{demo}antrian"],["Lihat {aplikasi} aplikasi","#katalog"]],"eyebrow":"Coba langsung","judul":"Alur tiket dalam satu klik.","teks":"Tambah tiket, lalu panggil berikutnya. Setiap aplikasi punya alur status seperti ini, lengkap dengan warna dan tombol Lanjut.",
     "sim":{"judul":"Antrian · Kantor Contoh","label":"simulasi","status":["Menunggu","Dipanggil","Selesai"],"awalan":"A-","loket":2,"maks":6,
            "sedang":"Sedang dipanggil","ke":"ke Loket","tambah":"Tambah tiket","lanjut":"Panggil berikutnya",
            "catatan":"Alur tiket: Menunggu, Dipanggil, Selesai. Ini tiruan singkat;","buka":["buka aplikasi aslinya","{demo}antrian"],
            "nama":["Budi Santoso","Siti Aminah","Rahmat Hidayat","Dewi Lestari","Agus Pratama","Maya Putri","Hendra Wijaya","Ratna Sari"],
            "tiket":[["A-001","Budi Santoso","Selesai",1],["A-002","Siti Aminah","Dipanggil",2],["A-003","Rahmat Hidayat","Menunggu"]]}},


    {"tipe":"angka","item":[
      {"nama":"Aplikasi","icon":"database","isi":"{aplikasi}","info":"dengan demo yang bisa dibuka"},
      {"nama":"Berkas","icon":"file","isi":"3","info":"per aplikasi, sekitar 10-14 KB"},
      {"nama":"Server","icon":"lock","isi":"0","info":"tanpa database atau dependensi"},
      {"nama":"Bidang","icon":"chart","isi":"11","info":"usaha, sekolah, klinik, desa, dan lainnya"}
    ]},

    {"tipe":"slide","jarak":["20","0"]},



    {"tipe":"banding","id":"beda","eyebrow":"Kenapa DonatJS","judul":"Aplikasi sederhana tidak butuh proyek besar.","teks":"Kebanyakan kantor, toko, dan komunitas hanya perlu mencatat, mencari, menghitung, dan mencetak. Itu semua sudah ada di dalam kerangkanya.",
     "kiri":{"judul":"Cara biasa","ikon":"x","coret":1,"item":["Sewa developer dan tunggu berminggu-minggu","Bayar server, database, dan domain tiap bulan","Setiap perubahan kecil menunggu antrean developer","Data sulit dipindah ke aplikasi lain"]},
     "kanan":{"judul":"Dengan DonatJS","ikon":"check","item":["Buka demo, coba alurnya, putuskan dalam sepuluh menit","Cukup hosting statis; tidak ada server untuk dirawat","Ganti nama, kolom, status, dan menu lewat satu berkas pengaturan","Ekspor dan impor CSV ada di setiap tabel"]}},
    {"tipe":"langkah","id":"cara","eyebrow":"Cara kerja","judul":"Satu aplikasi sama dengan tiga berkas.",
     "tree":["antrian/","├─ index.html         3,9 KB","├─ config.js          6,4 KB","└─ antrian.data.js    0,9 KB","","CSS dan JS bersama dimuat dari","https://kit.donat.id/"],
     "kode":["var appInfo = {","  \"nama\": \"Antrian\",","  \"organisasi\": \"Kantor Contoh\",","  \"prefix\": \"antrian\",","  \"warna\": {\"Menunggu\":\"#e0a100\"}","};"],
     "langkah":[["Coba demonya","Pilih aplikasi yang paling mirip dengan kebutuhan Anda dan jalankan alurnya dari awal sampai cetak."],["Sesuaikan lewat data","Ubah nama, organisasi, kolom, status, laporan, dan menu di config.js. Tidak perlu menulis kode program."],["Unggah ke hosting statis","Taruh tiga berkas di hosting apa saja yang menyajikan berkas HTML. Selesai, alamatnya bisa dibagikan."]]},

    {"tipe":"kartu","eyebrow":"Sudah ada di setiap aplikasi","judul":"Fitur kerja harian, tanpa konfigurasi tambahan.","kolom":3,"ikonOpasitas":0.3,"item":[
      {"ikon":"database","judul":"Tabel yang langsung berguna","teks":"Pencarian, filter, paging, serta form tambah, ubah, dan hapus untuk setiap data.","ikonUkuran":180},
      {"ikon":"check","judul":"Alur status","teks":"Tiket, pesanan, atau peminjaman berpindah lewat tombol Lanjut, lengkap dengan warna status.","ikonAnimasi":"pulse"},
      {"ikon":"printer","judul":"Cetak siap pakai","teks":"Nota, tiket, dan daftar data tercetak dengan kop organisasi Anda.","ikonPos":"ka","ikonPutar":10},
      {"ikon":"chart","judul":"Laporan dan dashboard","teks":"Rekap per kategori dan per bulan, ditambah dashboard ringkas yang dibaca dari data yang sama.","ikonWarna":"var(--pDarkColor)"},
      {"ikon":"download","judul":"Ekspor dan impor CSV","teks":"Pindahkan data dari dan ke Excel atau Google Sheets kapan saja.","ikonAnimasi":"float"},
      {"ikon":"mobile","judul":"Nyaman di ponsel","teks":"Tampilan diuji pada lebar 390 px dan bisa ditambahkan ke layar utama."}
    ]},
    {"tipe":"kartu","id":"tema","eyebrow":"Tampilan","judul":"Tampilan bisa diganti sebelum Anda memesan.","teks":"Setiap aplikasi bisa dipratinjau dengan palet, font, sudut, dan hero pilihan Anda. Hasilnya cukup satu blok tema di config.js.","kolom":3,"item":[
      {"ikon":"bar","judul":"Palet dan font","teks":"Lima palet (emas, batu, hutan, laut, senja) dan tiga font (sans, serif, mono). Kombinasi yang tidak serasi dikoreksi otomatis."},
      {"ikon":"file","judul":"Sudut dan gaya kartu","teks":"Sudut tajam atau bulat, kartu datar, bergaris, atau berbayangan, tanpa menyentuh kode kerangka."},
      {"ikon":"database","judul":"Hero foto dan parallax","teks":"Hero split atau foto penuh dengan lapisan gelap, parallax geser atau zoom, dan tinggi slide tetap supaya halaman tidak naik turun."},
      {"ikon":"check","judul":"Paket ikon","teks":"Ikon otomatis per bidang, seragam, bertema bisnis atau teknis, atau satu ikon pilihan, lengkap dengan posisi, animasi, dan opasitas."},
      {"ikon":"mobile","judul":"Pratinjau langsung","teks":"Lihat hasilnya di desktop, tablet, dan ponsel 390 px untuk tiap dari {aplikasi} aplikasi, lalu acak kombinasi untuk mencari inspirasi."},
      {"ikon":"download","judul":"Unduh hasilnya","teks":"Config.js dan berkas data siap pakai dihasilkan dari pilihan Anda, tinggal diunggah bersama index.html."}
    ]},
    {"tipe":"katalog","id":"katalog","eyebrow":"Katalog demo","judul":"{aplikasi} aplikasi, semua bisa dibuka.","tb":"aplikasi","kunci":"slug","per":"kelompok","desk":"deskripsi","cari":"Cari, misalnya kasir atau booking","tombol":"Buka demo","ikonBawaan":"database",
     "ikon":{"Usaha & Perdagangan":"cart","Booking & Reservasi":"calendar","Pendidikan & Riset":"edu","Keuangan & Pembayaran":"koin","Kantor & Layanan Publik":"bank","Kesehatan, Sosial & SDM":"person","Aset, Lapangan & Lingkungan":"geo","Konten & Komunikasi":"envelope","Acara & Survei":"bar","Harian & Produktivitas":"check","Teknologi & Data":"code"}},
    {"tipe":"tag","eyebrow":"Di luar jangkauan","judul":"Yang sengaja tidak dijadikan template.","teks":"Jenis aplikasi berikut butuh keamanan, regulasi, atau infrastruktur khusus. DonatJS tidak berpura-pura bisa menggantikannya.",
     "item":["Payment Gateway / Wallet","Internet & Mobile Banking","P2P Lending","Exchange Kripto","Remitansi","SSO / Identity Management","Password Manager","Video Conference","Streaming Video / Musik","Ride-Hailing","Game Online"]},
    {"tipe":"banding","id":"batas","eyebrow":"Sebelum Anda memesan","judul":"Cocok untuk apa, dan belum cocok untuk apa.","teks":"DonatJS sengaja dibuat sederhana. Data tersimpan di browser perangkat yang dipakai, bukan di server.",
     "kiri":{"judul":"Cocok untuk","ikon":"check","item":["Usaha kecil, kantor, sekolah, dan komunitas yang mencatat dan mencetak","Pemakaian satu perangkat atau satu petugas","Prototipe yang ingin dicoba sebelum membangun sistem besar","Belajar dan mengajar pembuatan aplikasi web"]},
     "kanan":{"judul":"Belum ada","ikon":"x","item":["Login dan hak akses antar pengguna","Data bersama yang tersinkron di banyak perangkat","Unggah berkas, ekspor PDF atau Excel (yang ada: CSV dan cetak)","Notifikasi push, real-time, dan integrasi API pihak lain","Nomor otomatis dan stok yang berkurang sendiri"]}},
    {"tipe":"harga","id":"harga","ikonPos":"ka","eyebrow":"Harga","judul":"Bayar sekali. Pakai hari ini.","teks":"Yang Anda beli adalah waktu dan kepastian: aplikasi yang sudah teruji dan siap dipakai, bukan sekadar kode. Tidak ada biaya server, karena memang tidak ada server.",
     "catatan":"Harga dalam rupiah, sekali bayar. Semua paket tanpa backend: data tersimpan di browser pemakai.",
     "paket":[
       {"nama":"Pilih 10","ikon":"card","harga":399000,"ket":"10 aplikasi pilihan Anda","tombol":["Pesan Pilih 10","{kontak}?opt1"],
        "isi":[["10 aplikasi dari katalog",1],["Untuk 1 organisasi atau usaha",1],["Cetak, laporan, dan ekspor CSV",1],["Aplikasi di luar 10 pilihan",0],["Dipasang untuk klien",0]]},
       {"nama":"Semua Aplikasi","ikon":"database","harga":990000,"ket":"Hanya sekitar Rp7.800 per aplikasi","tag":"Paling banyak dipilih","pick":1,"tombol":["Pesan Semua Aplikasi","{kontak}?opt2"],
        "isi":[["Seluruh {aplikasi} aplikasi",1],["Untuk 1 organisasi atau usaha",1],["Cetak, laporan, dan ekspor CSV",1],["Aplikasi baru yang dirilis berikutnya",1],["Dipasang untuk klien",0]]},
       {"nama":"Lisensi Agensi","ikon":"code","harga":3900000,"ket":"Untuk pengembang web dan agensi","tombol":["Pesan Lisensi Agensi","{kontak}?opt3"],
        "isi":[["Seluruh {aplikasi} aplikasi",1],["Dipasang untuk klien tanpa batas",1],["Boleh diberi nama dan merek sendiri",1],["Aplikasi baru yang dirilis berikutnya",1],["Dijual ulang sebagai template",0]]}
     ],
     "khusus":{"nama":"Beli Putus","ikon":"bank","harga":150000000,"teks":"Penawaran khusus untuk pemodal atau perusahaan, harga dan syarat dibicarakan langsung. Seluruh {aplikasi} aplikasi menjadi milik Anda, kami berhenti menjual template ini kepada orang lain, dan Anda boleh menjualnya ulang.","tombol":["Tanya Beli Putus","{kontak}"]}},
    {"tipe":"faq","id":"faq","eyebrow":"Tanya jawab","judul":"Yang sering ditanyakan.","item":[
      ["Datanya disimpan di mana?","Di penyimpanan browser (localStorage) pada perangkat yang dipakai, sekitar 5 MB per alamat situs. Gunakan Ekspor CSV untuk cadangan dan untuk memindahkan data."],
      ["Perlu internet?","Ya. Tampilan dan kerangka program dimuat dari kit.donat.id, jadi perangkat perlu terhubung saat aplikasi dibuka."],
      ["Bisa disesuaikan dengan usaha saya?","Bisa. Nama, kolom, status, halaman, laporan, dokumen cetak, dan menu diatur lewat data di config.js dan berkas data, tanpa mengubah kode kerangka."],
      ["Bisa ganti warna dan gaya tampilan?","Bisa. Pilih palet, font, sudut, gaya kartu, dan paket ikon di alat pratinjau, lalu pakai hasilnya sebagai blok tema di config.js. Tidak ada kode kerangka yang diubah."],
      ["Bisa memakai foto sendiri di bagian atas halaman?","Bisa. Hero bisa berupa foto penuh (alamat https atau berkas yang diunggah) dengan lapisan gelap agar teks terbaca, efek parallax, dan tinggi slide yang tetap."],
      ["Bisa dipakai beberapa orang sekaligus?","Tiap perangkat menyimpan datanya sendiri. Untuk pemakaian bersama dengan satu data dan hak akses, kebutuhan Anda perlu dibicarakan dulu."],
      ["Kebutuhan saya tidak ada di daftar.","Sebutkan saat memesan. Kerangka yang sama dipakai untuk semua aplikasi, jadi jenis baru yang berupa pencatatan dan laporan umumnya bisa disusun dari contoh terdekat."]
    ]},
    {"tipe":"cta","id":"pesan","ikon":"donat","ikonPos":"kb","judul":"Buka satu demo. Sepuluh menit lagi Anda tahu cocok atau tidak.","teks":"Tidak ada yang perlu dipasang dan didaftarkan. Kalau sudah ketemu yang pas, pesan template-nya.","tombol":[["Coba demo Antrean","{demo}antrian"],["Pesan template","{kontak}"]]}
  ],
  "footer": {"tautan":[["Daftar lisensi","/cert/"],["Status saya","/cert/#status"],["Cek sertifikat","/cert/#verifikasi"]]}
};
