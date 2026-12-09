/* svg/gen.data.js - data generator ilustrasi (dibaca svg/gen.js). Data saja; hanya boleh bertambah.
   Koordinat prop = kotak 100x100 (alas di y=100); koordinat scene = kanvas 600x400 (lantai di y=330).
   Operasi (tone = indeks 0-4 pada genData.tone; op = opasitas opsional):
     ["r", x, y, lebar, tinggi, tone, rx?, op?]   persegi
     ["c", cx, cy, r, tone, op?]                  lingkaran
     ["e", cx, cy, rx, ry, tone, op?]             elips
     ["p", "d path", tone, op?]                   bentuk isian
     ["l", x1, y1, x2, y2, tone, tebal, op?]      garis
   niche[slug] = "scene|prop tengah,prop kiri,prop kanan"; scene: i = interior, o = kantor, u = luar ruang, t = teknologi.
   Warna hanya lewat variabel tema (tanpa hex), sehingga ikut tema yang sedang aktif. */
var genData = {
  tone: [
    "var(--pDarkColor)",
    "var(--pColor)",
    "color-mix(in srgb, var(--pColor) 55%, white)",
    "var(--pLightColor)",
    "color-mix(in srgb, var(--pDarkColor) 55%, black)"
  ],

  scenes: {
    i: {
      back: [
        ["r",360,50,170,150,4,8,0.6], ["r",368,58,154,134,2,4,0.25], ["c",445,105,28,3,0.55],
        ["l",445,58,445,192,4,6,0.8], ["l",368,125,522,125,4,6,0.8],
        ["r",60,70,90,70,4,6,0.5], ["r",68,78,74,54,1,3,0.35]
      ],
      floor: [["r",0,330,600,70,4,0,0.9], ["r",0,330,600,6,0,0,0.5]]
    },
    o: {
      back: [
        ["r",40,50,120,180,2,6,0.18], ["r",180,50,120,180,2,6,0.18], ["r",320,50,120,180,2,6,0.18], ["r",460,50,100,180,2,6,0.18],
        ["l",40,110,160,110,0,3,0.35], ["l",180,110,300,110,0,3,0.35], ["l",320,110,440,110,0,3,0.35], ["l",460,110,560,110,0,3,0.35]
      ],
      floor: [["r",0,330,600,70,4,0,0.9], ["r",0,330,600,6,0,0,0.5]]
    },
    u: {
      back: [
        ["c",470,100,70,3,0.18], ["c",470,100,48,3,0.9],
        ["p","M0 300 C100 220 200 250 300 280 C400 310 500 230 600 270 L600 330 L0 330Z",1,0.5],
        ["p","M0 320 C120 260 260 300 380 300 C480 300 560 280 600 300 L600 330 L0 330Z",0,0.5],
        ["e",120,90,50,14,3,0.5], ["e",160,76,36,12,3,0.5]
      ],
      floor: [["r",0,330,600,70,0,0,1], ["r",0,330,600,6,1,0,0.6]]
    },
    t: {
      back: [
        ["l",0,60,600,60,2,1,0.2], ["l",0,120,600,120,2,1,0.2], ["l",0,180,600,180,2,1,0.2], ["l",0,240,600,240,2,1,0.2], ["l",0,300,600,300,2,1,0.2],
        ["l",100,0,100,330,2,1,0.2], ["l",200,0,200,330,2,1,0.2], ["l",300,0,300,330,2,1,0.2], ["l",400,0,400,330,2,1,0.2], ["l",500,0,500,330,2,1,0.2],
        ["c",470,110,90,1,0.25], ["c",120,90,50,2,0.2]
      ],
      floor: [["r",0,330,600,70,4,0,1], ["l",0,330,600,330,2,3,0.7]]
    }
  },

  props: {
    sofa: [["r",15,25,70,32,0,10],["r",12,50,76,32,1,8],["r",0,46,18,42,0,8],["r",82,46,18,42,0,8],["r",10,86,6,14,4],["r",84,86,6,14,4]],
    lamp: [["r",47,30,6,62,4],["r",30,92,40,8,0,3],["p","M30 32 L40 4 L60 4 L70 32Z",1],["c",50,36,5,3]],
    plant: [["p","M50 62 C20 50 22 20 40 8 C46 30 50 40 50 62Z",2],["p","M50 62 C80 52 80 24 62 12 C54 34 50 44 50 62Z",3],["p","M50 62 C46 40 50 20 50 2 C54 24 54 44 50 62Z",0],["p","M30 62 L70 62 L64 100 L36 100Z",1]],
    bed: [["r",5,40,10,60,0],["r",85,55,10,45,0],["r",10,62,80,22,1,4],["r",14,50,26,14,3,5],["r",40,56,48,8,2,3]],
    building: [["r",20,10,60,90,1],["r",12,40,16,60,0],["r",30,20,10,10,3],["r",45,20,10,10,3],["r",60,20,10,10,3],["r",30,40,10,10,3],["r",45,40,10,10,3],["r",60,40,10,10,3],["r",30,60,10,10,3],["r",60,60,10,10,3],["r",42,76,16,24,0]],
    shop: [["r",10,40,80,60,2],["p","M5 40 L15 15 L85 15 L95 40Z",1],["p","M25 15 L22 40 L38 40 L38 15Z",3],["p","M55 15 L54 40 L70 40 L68 15Z",3],["r",40,62,20,38,0],["r",16,56,18,20,3],["r",66,56,18,20,3]],
    cart: [["l",2,10,16,10,0,5],["p","M12 18 L28 18 L36 60 L84 60 L92 30 L30 30Z",1],["c",42,90,8,0],["c",76,90,8,0]],
    box: [["r",15,35,70,65,1],["p","M10 35 L50 12 L90 35Z",2],["r",44,35,12,65,3]],
    book: [["r",15,15,60,82,1,4],["r",15,15,10,82,0,2],["r",32,28,34,6,3],["r",32,42,26,5,3],["r",75,20,10,77,3]],
    shelf: [["r",10,5,80,95,0],["r",15,10,70,26,3],["r",15,42,70,26,3],["r",15,74,70,22,3],["r",20,16,8,20,1],["r",30,20,8,16,2],["r",42,14,8,22,1],["r",20,48,12,20,2],["r",36,52,8,16,1],["r",56,48,10,20,1],["r",20,78,14,18,1]],
    desk: [["r",30,12,40,28,4,3],["r",33,15,34,22,2],["r",46,40,8,10,0],["r",5,50,90,8,0],["r",12,58,8,42,0],["r",80,58,8,42,0]],
    monitor: [["r",10,10,80,55,4,5],["r",15,15,70,45,2,3],["r",44,65,12,20,0],["r",28,85,44,8,0,3]],
    chart: [["r",8,60,16,40,1],["r",32,38,16,62,0],["r",56,48,16,52,2],["r",80,14,16,86,1],["l",4,100,100,100,0,3]],
    person: [["p","M22 100 C22 52 78 52 78 100Z",1],["c",50,28,16,2],["p","M34 100 C34 70 66 70 66 100Z",3,0.6]],
    cross: [["r",10,10,80,80,3,16],["r",42,22,16,56,1],["r",22,42,56,16,1]],
    heart: [["p","M50 90 C5 55 8 15 32 15 C42 15 48 22 50 28 C52 22 58 15 68 15 C92 15 95 55 50 90Z",1],["c",30,34,6,3,0.6]],
    car: [["p","M8 70 L14 48 Q18 40 28 40 L40 24 L72 24 L86 40 Q94 42 94 52 L94 70Z",1],["p","M44 29 L38 40 L56 40 L56 29Z",3],["p","M60 29 L60 40 L82 40 L72 29Z",3],["c",28,82,12,0],["c",76,82,12,0],["c",28,82,5,3],["c",76,82,5,3]],
    truck: [["r",5,30,58,50,1],["p","M63 44 L84 44 L96 60 L96 80 L63 80Z",0],["p","M68 49 L82 49 L90 60 L68 60Z",3],["c",24,86,11,4],["c",78,86,11,4]],
    tree: [["r",46,60,8,40,0],["c",50,35,28,1],["c",32,50,18,2],["c",68,50,18,2]],
    house: [["p","M5 50 L50 10 L95 50Z",0],["r",15,50,70,50,2],["r",42,66,16,34,0],["r",22,58,14,14,3],["r",64,58,14,14,3]],
    coin: [["c",50,50,42,1],["c",50,50,32,2],["r",46,28,8,44,0,3],["c",50,50,12,3]],
    calendar: [["r",8,15,84,82,3,8],["r",8,15,84,22,1,8],["r",26,6,6,18,0,3],["r",68,6,6,18,0,3],["r",20,48,12,10,2],["r",44,48,12,10,2],["r",68,48,12,10,2],["r",20,68,12,10,2],["r",44,68,12,10,1],["r",68,68,12,10,2]],
    clock: [["c",50,50,44,0],["c",50,50,36,3],["l",50,50,50,24,0,5],["l",50,50,70,58,1,5]],
    ticket: [["p","M5 25 L95 25 L95 42 A8 8 0 0 0 95 58 L95 75 L5 75 L5 58 A8 8 0 0 0 5 42Z",1],["l",68,25,68,75,3,3],["r",16,40,34,6,3],["r",16,54,24,6,3]],
    cup: [["r",78,38,16,26,0,10],["r",84,44,4,14,3],["p","M18 30 L78 30 L70 92 Q68 98 62 98 L34 98 Q28 98 26 92Z",1],["l",35,20,35,6,3,4],["l",50,20,50,2,3,4]],
    phone: [["r",28,2,44,96,0,8],["r",32,10,36,78,2,3],["c",50,93,3,3]],
    gear: [["c",50,50,34,1],["r",44,6,12,20,1],["r",44,74,12,20,1],["r",6,44,20,12,1],["r",74,44,20,12,1],["c",50,50,14,3]],
    cloud: [["r",20,58,70,24,3,12],["c",35,60,22,3],["c",58,48,28,3],["c",78,64,18,3]],
    server: [["r",15,8,70,26,0,4],["r",15,38,70,26,1,4],["r",15,68,70,26,0,4],["c",28,21,4,3],["c",28,51,4,3],["c",28,81,4,3],["r",44,19,34,4,2],["r",44,49,34,4,2],["r",44,79,34,4,2]],
    flask: [["p","M38 6 L62 6 L62 36 L90 88 Q94 98 84 98 L16 98 Q6 98 10 88 L38 36Z",3],["p","M24 66 L76 66 L90 88 Q94 98 84 98 L16 98 Q6 98 10 88Z",1],["c",44,80,5,2],["c",60,74,4,2]],
    cap: [["p","M24 52 L24 72 Q50 88 76 72 L76 52 L50 64Z",1],["p","M50 20 L96 40 L50 60 L4 40Z",0],["l",90,43,90,72,2,4]],
    pin: [["p","M50 98 C20 60 14 48 14 36 A36 36 0 0 1 86 36 C86 48 80 60 50 98Z",1],["c",50,36,14,3]],
    shield: [["p","M50 4 L90 18 L90 50 C90 74 70 90 50 98 C30 90 10 74 10 50 L10 18Z",1],["p","M50 14 L80 24 L80 50 C80 68 66 80 50 88Z",2],["p","M32 50 L44 62 L70 34 L64 28 L44 50 L38 44Z",3]],
    key: [["c",28,50,24,1],["c",28,50,10,3],["r",48,44,48,12,1],["r",78,54,8,16,1],["r",64,54,8,12,1]],
    flag: [["r",18,6,6,94,0],["p","M24 8 L90 8 L74 30 L90 52 L24 52Z",1]],
    doc: [["p","M20 4 L62 4 L82 24 L82 96 L20 96Z",3],["p","M62 4 L62 24 L82 24Z",2],["r",30,40,42,5,1],["r",30,54,42,5,1],["r",30,68,30,5,1]],
    mail: [["r",5,20,90,62,3,6],["p","M5 22 L50 58 L95 22Z",1]],
    bell: [["p","M50 6 C28 6 24 28 24 48 C24 64 10 70 10 78 L90 78 C90 70 76 64 76 48 C76 28 72 6 50 6Z",1],["c",50,88,9,0]],
    star: [["p","M50 4 L62 36 L96 38 L70 58 L79 92 L50 73 L21 92 L30 58 L4 38 L38 36Z",1]],
    camera: [["r",6,28,88,62,0,8],["r",30,16,28,16,0,3],["c",50,60,24,3],["c",50,60,14,1],["c",80,40,4,2]],
    leaf: [["p","M10 90 C10 30 50 6 92 8 C94 54 60 94 10 90Z",1],["l",10,90,70,30,0,3]],
    fish: [["p","M10 50 C30 20 70 20 82 50 C70 80 30 80 10 50Z",1],["p","M78 50 L96 30 L96 70Z",0],["c",30,46,4,3]],
    paw: [["c",50,66,22,1],["c",22,42,10,1],["c",40,24,10,1],["c",60,24,10,1],["c",78,42,10,1]],
    bolt: [["p","M58 2 L18 56 L44 56 L36 98 L82 40 L54 40Z",1]],
    drop: [["p","M50 4 C70 34 84 48 84 66 A34 34 0 0 1 16 66 C16 48 30 34 50 4Z",1],["c",38,66,8,3,0.6]],
    chat: [["r",8,12,84,58,1,14],["p","M24 68 L24 94 L52 68Z",1],["r",24,28,52,5,3],["r",24,42,36,5,3]],
    timbang: [["r",47,10,6,84,0],["r",20,92,60,8,0,3],["r",10,22,80,6,1],["p","M10 28 L2 60 H28Z",2],["p","M90 28 L72 60 H98Z",2]],
    gunung: [["p","M0 100 L38 22 L60 56 L72 38 L100 100Z",1],["p","M38 22 L50 44 L38 40 L28 46Z",3]],
    sampah: [["p","M22 28 L78 28 L72 98 L28 98Z",1],["r",14,16,72,10,0,3],["r",40,6,20,10,0,3],["l",40,40,42,86,3,4],["l",60,40,58,86,3,4]],
    suara: [["r",14,40,72,58,1,4],["r",24,34,52,14,0],["p","M34 20 L50 36 L72 6 L78 12 L50 50 L28 28Z",3]]
  },

  niche: {
    "kasir":"i|cart,box,coin", "antrian":"o|person,clock,ticket", "parkir":"u|car,pin,clock", "perpustakaan":"i|shelf,book,lamp",
    "laundry":"i|drop,box,plant", "booking-lapangan":"u|calendar,flag,tree", "arisan":"o|coin,person,calendar", "helpdesk":"o|chat,monitor,bell",
    "bengkel":"i|car,gear,key", "e-commerce":"i|cart,box,phone", "food-delivery":"u|truck,cup,pin", "lelang-online":"o|timbang,coin,star",
    "logistik-pengiriman":"u|truck,box,pin", "loyalty-poin":"o|star,coin,ticket", "manajemen-franchise":"u|shop,flag,coin", "wms-gudang":"i|box,shelf,truck",
    "marketplace":"i|shop,cart,box", "print-on-demand":"i|doc,box,camera", "real-estate":"u|house,building,key", "affiliate-referral":"o|chat,coin,person",
    "donasi-crowdfunding":"o|heart,coin,person", "investasi-portofolio":"o|chart,coin,star", "invoice-billing":"o|doc,coin,calendar", "keuangan-akuntansi":"o|chart,doc,coin",
    "koperasi":"o|coin,person,building", "langganan-digital":"o|calendar,phone,coin", "pajak-online":"o|doc,coin,building", "zakat-infaq-wakaf":"o|heart,coin,building",
    "e-budgeting":"o|chart,coin,doc", "e-faktur":"o|doc,coin,shield", "booking-klinik":"i|cross,calendar,person", "kalender-penjadwalan":"o|calendar,clock,bell",
    "layanan-rumah-tangga":"i|house,key,person", "manajemen-event":"i|ticket,star,calendar", "manajemen-gedung":"u|building,key,calendar", "rental-kendaraan":"u|car,key,calendar",
    "reservasi-hotel":"i|bed,key,lamp", "reservasi-restoran":"i|cup,calendar,lamp", "salon-spa":"i|plant,drop,lamp", "tiket-acara":"i|ticket,star,person",
    "transportasi-publik":"u|truck,pin,ticket", "tour-travel":"u|pin,camera,flag", "cbt-ujian":"o|monitor,clock,doc", "flashcards":"i|book,chat,star",
    "beasiswa":"o|cap,coin,star", "manajemen-sekolah":"o|cap,book,building", "marketplace-tutor":"o|cap,chat,person", "peer-review":"o|doc,star,chat",
    "penelitian-pkm":"o|flask,doc,coin", "pmb":"o|cap,building,doc", "plagiarisme":"o|doc,shield,book", "daycare":"i|house,heart,star",
    "pesantren-tpq":"i|book,building,star", "portal-alumni":"o|cap,person,chat", "repository-ojs":"o|book,server,doc", "research-data":"t|flask,server,chart",
    "crm":"o|person,chat,chart", "e-government":"o|building,doc,flag", "manajemen-dokumen":"o|doc,shelf,shield", "kebencanaan":"u|bell,house,cross",
    "manajemen-legal":"o|timbang,doc,shield", "manajemen-proyek":"o|chart,calendar,flag", "vendor-procurement":"o|box,doc,truck", "pengaduan":"o|chat,bell,doc",
    "perizinan-online":"o|doc,shield,building", "persuratan":"o|mail,doc,shelf", "e-procurement":"o|doc,box,timbang", "asuransi":"o|shield,heart,doc",
    "donor-darah":"i|drop,heart,cross", "hrm-payroll":"o|person,coin,calendar", "kepegawaian-asn":"o|person,building,flag", "kependudukan":"o|person,house,doc",
    "klinik-hewan":"i|paw,cross,heart", "konseling-online":"i|chat,heart,lamp", "lims":"t|flask,server,doc", "laboratorium":"i|flask,cross,monitor",
    "apotek":"i|cross,drop,shelf", "bansos":"o|heart,box,person", "komunitas":"u|person,heart,tree", "masjid":"u|building,star,heart",
    "organisasi-keanggotaan":"o|person,flag,coin", "panti-yayasan":"i|house,heart,person", "relawan":"u|heart,person,flag", "uji-klinis":"i|flask,cross,doc",
    "portal-desa":"u|house,tree,doc", "rekam-medis":"i|cross,doc,heart", "fleet-management":"u|truck,car,pin", "kehutanan":"u|tree,leaf,pin",
    "kontraktor-rab":"u|building,gear,doc", "manajemen-aset":"o|box,building,key", "manajemen-energi":"u|bolt,drop,chart", "mes-industri":"o|gear,building,bolt",
    "kos-sewa":"i|house,key,bed", "perikanan":"u|fish,drop,leaf", "sampah-lingkungan":"u|sampah,leaf,truck", "peternakan-pertanian":"u|leaf,paw,tree",
    "tambang-energi":"u|gunung,bolt,truck", "kolaborasi-tim":"t|chat,person,monitor", "blog-publishing":"i|doc,camera,desk", "cms":"t|doc,monitor,gear",
    "email-marketing":"o|mail,chart,person", "forum-diskusi":"t|chat,person,star", "job-portal":"o|person,doc,building", "review-rating":"o|star,chat,person",
    "social-scheduler":"t|calendar,phone,chat", "website-builder":"t|monitor,gear,doc", "wiki-knowledge-base":"i|book,shelf,lamp", "hobi-koleksi":"i|star,camera,shelf",
    "pemilu":"o|suara,flag,person", "polling-evoting":"o|suara,chart,person", "survey-form-builder":"o|doc,chart,chat", "wedding-planner":"i|heart,calendar,star",
    "bi-dashboard":"t|chart,monitor,server", "fitness-tracker":"u|heart,clock,chart", "konverter-file":"t|doc,gear,cloud", "note-taking":"i|book,lamp,doc",
    "resep-meal-planner":"i|cup,leaf,calendar", "todo-pribadi":"i|calendar,desk,plant", "travel-planner":"u|pin,camera,calendar", "api-portal":"t|server,gear,doc",
    "chatbot-builder":"t|chat,gear,phone", "cloud-storage":"t|cloud,server,doc", "devops-dashboard":"t|server,gear,chart", "iot-dashboard":"t|bolt,phone,server",
    "monitoring-analytics":"t|chart,server,bell", "smart-city":"t|building,chart,pin", "status-page":"t|server,bell,shield"
  }
};
