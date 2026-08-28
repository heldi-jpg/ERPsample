/* ==========================================================================
   Nusantara ERP — mock master & transactional data
   Semua angka fiktif, dipakai hanya untuk demo tampilan.
   ========================================================================== */
window.ERP = window.ERP || {};

ERP.company = {
  name: "PT Nusantara Manufaktur",
  client: "800",
  system: "NEP / PRD",
  user: { name: "Heldi Ananda", initials: "HA", role: "Sales & Distribution Manager" }
};

/* --- Sales orders -------------------------------------------------------- */
ERP.salesOrders = [
  { id: "SO-2410021", customer: "PT Sinar Jaya Abadi",      channel: "Distributor", date: "2024-10-02", delivery: "2024-10-14", net: 1284500000, status: "Dikirim",     progress: 100, owner: "R. Wibowo",   plant: "1010 — Cikarang" },
  { id: "SO-2410034", customer: "CV Mitra Sentosa",          channel: "Ritel",       date: "2024-10-03", delivery: "2024-10-18", net:  486200000, status: "Diproses",   progress:  62, owner: "A. Pratama",  plant: "1010 — Cikarang" },
  { id: "SO-2410047", customer: "PT Karya Logam Perkasa",    channel: "Proyek",      date: "2024-10-04", delivery: "2024-11-02", net: 3125000000, status: "Diproses",   progress:  38, owner: "R. Wibowo",   plant: "1020 — Surabaya" },
  { id: "SO-2410055", customer: "PT Bahari Nusantara",       channel: "Ekspor",      date: "2024-10-05", delivery: "2024-10-29", net: 2410750000, status: "Terkunci",   progress:  10, owner: "D. Santoso",  plant: "1020 — Surabaya" },
  { id: "SO-2410063", customer: "PT Anugerah Teknik",        channel: "Distributor", date: "2024-10-07", delivery: "2024-10-21", net:  742300000, status: "Dikirim",    progress: 100, owner: "A. Pratama",  plant: "1010 — Cikarang" },
  { id: "SO-2410078", customer: "CV Berkah Mandiri",         channel: "Ritel",       date: "2024-10-08", delivery: "2024-10-22", net:  198450000, status: "Terbuka",    progress:   0, owner: "S. Lestari",  plant: "1030 — Medan"    },
  { id: "SO-2410082", customer: "PT Cahaya Elektrindo",      channel: "Distributor", date: "2024-10-09", delivery: "2024-10-25", net:  968000000, status: "Diproses",   progress:  71, owner: "D. Santoso",  plant: "1010 — Cikarang" },
  { id: "SO-2410095", customer: "PT Graha Konstruksi",       channel: "Proyek",      date: "2024-10-10", delivery: "2024-11-08", net: 4560000000, status: "Diproses",   progress:  24, owner: "R. Wibowo",   plant: "1020 — Surabaya" },
  { id: "SO-2410103", customer: "PT Sumber Pangan Sejati",   channel: "Ritel",       date: "2024-10-11", delivery: "2024-10-24", net:  312900000, status: "Selesai",    progress: 100, owner: "S. Lestari",  plant: "1030 — Medan"    },
  { id: "SO-2410118", customer: "PT Sinar Jaya Abadi",       channel: "Distributor", date: "2024-10-12", delivery: "2024-10-26", net: 1105600000, status: "Diproses",   progress:  55, owner: "A. Pratama",  plant: "1010 — Cikarang" },
  { id: "SO-2410126", customer: "PT Wira Otomotif",          channel: "Proyek",      date: "2024-10-14", delivery: "2024-11-15", net: 2875400000, status: "Terbuka",    progress:   0, owner: "D. Santoso",  plant: "1020 — Surabaya" },
  { id: "SO-2410134", customer: "CV Mitra Sentosa",          channel: "Ritel",       date: "2024-10-15", delivery: "2024-10-28", net:  254800000, status: "Dikirim",    progress: 100, owner: "S. Lestari",  plant: "1030 — Medan"    },
  { id: "SO-2410147", customer: "PT Bahari Nusantara",       channel: "Ekspor",      date: "2024-10-16", delivery: "2024-11-12", net: 3320000000, status: "Diproses",   progress:  44, owner: "R. Wibowo",   plant: "1020 — Surabaya" },
  { id: "SO-2410155", customer: "PT Andalan Kimia",          channel: "Distributor", date: "2024-10-17", delivery: "2024-10-31", net:  654300000, status: "Terkunci",   progress:   5, owner: "A. Pratama",  plant: "1010 — Cikarang" },
  { id: "SO-2410168", customer: "PT Cahaya Elektrindo",      channel: "Distributor", date: "2024-10-18", delivery: "2024-11-01", net:  879200000, status: "Terbuka",    progress:   0, owner: "D. Santoso",  plant: "1010 — Cikarang" },
  { id: "SO-2410172", customer: "PT Graha Konstruksi",       channel: "Proyek",      date: "2024-10-21", delivery: "2024-11-20", net: 5240000000, status: "Diproses",   progress:  18, owner: "R. Wibowo",   plant: "1020 — Surabaya" },
  { id: "SO-2410186", customer: "PT Sumber Pangan Sejati",   channel: "Ritel",       date: "2024-10-22", delivery: "2024-11-04", net:  423700000, status: "Diproses",   progress:  80, owner: "S. Lestari",  plant: "1030 — Medan"    },
  { id: "SO-2410194", customer: "PT Anugerah Teknik",        channel: "Distributor", date: "2024-10-23", delivery: "2024-11-06", net:  591000000, status: "Selesai",    progress: 100, owner: "A. Pratama",  plant: "1010 — Cikarang" },
  { id: "SO-2410207", customer: "PT Wira Otomotif",          channel: "Proyek",      date: "2024-10-24", delivery: "2024-11-28", net: 3980000000, status: "Terbuka",    progress:   0, owner: "D. Santoso",  plant: "1020 — Surabaya" },
  { id: "SO-2410215", customer: "CV Berkah Mandiri",         channel: "Ritel",       date: "2024-10-25", delivery: "2024-11-07", net:  167300000, status: "Dikirim",    progress: 100, owner: "S. Lestari",  plant: "1030 — Medan"    },
  { id: "SO-2410223", customer: "PT Andalan Kimia",          channel: "Distributor", date: "2024-10-28", delivery: "2024-11-11", net:  735900000, status: "Diproses",   progress:  49, owner: "A. Pratama",  plant: "1010 — Cikarang" },
  { id: "SO-2410231", customer: "PT Sinar Jaya Abadi",       channel: "Distributor", date: "2024-10-29", delivery: "2024-11-13", net: 1456000000, status: "Diproses",   progress:  33, owner: "R. Wibowo",   plant: "1010 — Cikarang" },
  { id: "SO-2410244", customer: "PT Karya Logam Perkasa",    channel: "Proyek",      date: "2024-10-30", delivery: "2024-12-02", net: 2690000000, status: "Terbuka",    progress:   0, owner: "D. Santoso",  plant: "1020 — Surabaya" },
  { id: "SO-2410252", customer: "PT Bahari Nusantara",       channel: "Ekspor",      date: "2024-10-31", delivery: "2024-11-26", net: 4115000000, status: "Terkunci",   progress:   8, owner: "R. Wibowo",   plant: "1020 — Surabaya" },
  { id: "SO-2411006", customer: "PT Cahaya Elektrindo",      channel: "Distributor", date: "2024-11-01", delivery: "2024-11-15", net:  824600000, status: "Terbuka",    progress:   0, owner: "A. Pratama",  plant: "1010 — Cikarang" },
  { id: "SO-2411014", customer: "CV Mitra Sentosa",          channel: "Ritel",       date: "2024-11-04", delivery: "2024-11-18", net:  309500000, status: "Diproses",   progress:  27, owner: "S. Lestari",  plant: "1030 — Medan"    },
  { id: "SO-2411028", customer: "PT Graha Konstruksi",       channel: "Proyek",      date: "2024-11-05", delivery: "2024-12-10", net: 6120000000, status: "Diproses",   progress:  12, owner: "R. Wibowo",   plant: "1020 — Surabaya" },
  { id: "SO-2411035", customer: "PT Anugerah Teknik",        channel: "Distributor", date: "2024-11-06", delivery: "2024-11-20", net:  467800000, status: "Terbuka",    progress:   0, owner: "D. Santoso",  plant: "1010 — Cikarang" }
];

/**
 * Menyusun posisi barang untuk satu pesanan sehingga totalnya persis sama
 * dengan nilai bersih pesanan. Sisa pembulatan diserap oleh baris jasa.
 */
ERP.buildItems = function (net) {
  var katalog = [
    { material: "FG-1001", desc: "Panel Listrik 3 Fasa 400A", uom: "PCS", price: 18500000, share: 0.55 },
    { material: "FG-1042", desc: "Busbar Tembaga 100x10 mm",  uom: "M",   price:  1250000, share: 0.30 },
    { material: "SP-2210", desc: "Terminal Blok 250A",        uom: "PCS", price:   485000, share: 0.15 }
  ];

  var sisa = net, pos = 10, lines = [];
  katalog.forEach(function (k, i) {
    var target = i === katalog.length - 1 ? sisa : Math.round(net * k.share);
    var qty = Math.max(1, Math.floor(target / k.price));
    var value = qty * k.price;
    sisa -= value;
    lines.push({ pos: String(pos), material: k.material, desc: k.desc, uom: k.uom, price: k.price, qty: qty, value: value });
    pos += 10;
  });

  if (sisa > 0) {
    lines.push({ pos: String(pos), material: "SRV-9001", desc: "Jasa perakitan dan pengujian",
                 uom: "LOT", price: sisa, qty: 1, value: sisa });
  }
  return lines;
};

/* --- Purchase orders ----------------------------------------------------- */
ERP.purchaseOrders = [
  { id: "PO-4500881", supplier: "PT Baja Utama Indonesia", category: "Bahan Baku",  date: "2024-10-01", eta: "2024-10-19", value: 1875000000, status: "Diterima",  progress: 100, buyer: "T. Handoko" },
  { id: "PO-4500892", supplier: "PT Elektro Komponen",     category: "Komponen",    date: "2024-10-03", eta: "2024-10-17", value:  642300000, status: "Dikonfirmasi", progress: 70, buyer: "M. Firdaus" },
  { id: "PO-4500903", supplier: "CV Logistik Cepat",       category: "Jasa",        date: "2024-10-04", eta: "2024-10-11", value:   98500000, status: "Diterima",  progress: 100, buyer: "T. Handoko" },
  { id: "PO-4500914", supplier: "PT Kimia Sejahtera",      category: "Bahan Baku",  date: "2024-10-07", eta: "2024-10-28", value: 1120000000, status: "Dikonfirmasi", progress: 45, buyer: "N. Rahmawati" },
  { id: "PO-4500925", supplier: "PT Plastindo Raya",       category: "Kemasan",     date: "2024-10-08", eta: "2024-10-22", value:  287400000, status: "Menunggu",  progress:  0, buyer: "M. Firdaus" },
  { id: "PO-4500936", supplier: "PT Baja Utama Indonesia", category: "Bahan Baku",  date: "2024-10-10", eta: "2024-10-31", value: 2340000000, status: "Dikonfirmasi", progress: 55, buyer: "T. Handoko" },
  { id: "PO-4500947", supplier: "PT Mesin Presisi",        category: "Aset",        date: "2024-10-11", eta: "2024-11-25", value: 4850000000, status: "Persetujuan", progress: 0, buyer: "N. Rahmawati" },
  { id: "PO-4500958", supplier: "PT Elektro Komponen",     category: "Komponen",    date: "2024-10-14", eta: "2024-10-30", value:  518900000, status: "Diterima",  progress: 100, buyer: "M. Firdaus" },
  { id: "PO-4500969", supplier: "CV Sumber Alat Teknik",   category: "MRO",         date: "2024-10-15", eta: "2024-10-24", value:  134600000, status: "Diterima",  progress: 100, buyer: "T. Handoko" },
  { id: "PO-4500970", supplier: "PT Kimia Sejahtera",      category: "Bahan Baku",  date: "2024-10-17", eta: "2024-11-07", value:  965000000, status: "Menunggu",  progress:  0, buyer: "N. Rahmawati" },
  { id: "PO-4500981", supplier: "PT Plastindo Raya",       category: "Kemasan",     date: "2024-10-18", eta: "2024-11-01", value:  312800000, status: "Dikonfirmasi", progress: 60, buyer: "M. Firdaus" },
  { id: "PO-4500992", supplier: "CV Logistik Cepat",       category: "Jasa",        date: "2024-10-21", eta: "2024-10-28", value:  110200000, status: "Diterima",  progress: 100, buyer: "T. Handoko" },
  { id: "PO-4501003", supplier: "PT Baja Utama Indonesia", category: "Bahan Baku",  date: "2024-10-22", eta: "2024-11-12", value: 1690000000, status: "Dikonfirmasi", progress: 30, buyer: "N. Rahmawati" },
  { id: "PO-4501014", supplier: "PT Mesin Presisi",        category: "Aset",        date: "2024-10-24", eta: "2024-12-06", value: 3275000000, status: "Persetujuan", progress: 0, buyer: "M. Firdaus" },
  { id: "PO-4501025", supplier: "CV Sumber Alat Teknik",   category: "MRO",         date: "2024-10-25", eta: "2024-11-04", value:   87400000, status: "Menunggu",  progress:  0, buyer: "T. Handoko" },
  { id: "PO-4501036", supplier: "PT Elektro Komponen",     category: "Komponen",    date: "2024-10-28", eta: "2024-11-11", value:  723600000, status: "Dikonfirmasi", progress: 40, buyer: "M. Firdaus" },
  { id: "PO-4501047", supplier: "PT Kimia Sejahtera",      category: "Bahan Baku",  date: "2024-10-30", eta: "2024-11-20", value: 1045000000, status: "Menunggu",  progress:  0, buyer: "N. Rahmawati" },
  { id: "PO-4501058", supplier: "PT Plastindo Raya",       category: "Kemasan",     date: "2024-11-01", eta: "2024-11-15", value:  268700000, status: "Dikonfirmasi", progress: 25, buyer: "T. Handoko" },
  { id: "PO-4501069", supplier: "PT Baja Utama Indonesia", category: "Bahan Baku",  date: "2024-11-04", eta: "2024-11-25", value: 2110000000, status: "Menunggu",  progress:  0, buyer: "N. Rahmawati" },
  { id: "PO-4501070", supplier: "CV Logistik Cepat",       category: "Jasa",        date: "2024-11-05", eta: "2024-11-12", value:  124900000, status: "Dikonfirmasi", progress: 50, buyer: "M. Firdaus" }
];

/* --- Inventory / material master ----------------------------------------- */
ERP.inventory = [
  { material: "FG-1001", desc: "Panel Listrik 3 Fasa 400A",   group: "Barang Jadi",  plant: "1010 — Cikarang", stock: 184,  reorder: 120, uom: "PCS", value: 2760000000, movement: "Cepat" },
  { material: "FG-1042", desc: "Busbar Tembaga 100x10 mm",    group: "Barang Jadi",  plant: "1010 — Cikarang", stock: 2450, reorder: 1800, uom: "M",  value: 1837500000, movement: "Cepat" },
  { material: "FG-1088", desc: "Kubikel Tegangan Menengah",   group: "Barang Jadi",  plant: "1020 — Surabaya", stock: 26,   reorder: 40,  uom: "PCS", value: 3120000000, movement: "Lambat" },
  { material: "RM-3011", desc: "Pelat Baja SS400 3 mm",       group: "Bahan Baku",   plant: "1010 — Cikarang", stock: 78,   reorder: 150, uom: "TON", value: 1092000000, movement: "Cepat" },
  { material: "RM-3025", desc: "Kawat Tembaga 2.5 mm",        group: "Bahan Baku",   plant: "1010 — Cikarang", stock: 940,  reorder: 600, uom: "KG",  value:  423000000, movement: "Cepat" },
  { material: "RM-3047", desc: "Resin Epoksi Isolasi",        group: "Bahan Baku",   plant: "1020 — Surabaya", stock: 312,  reorder: 250, uom: "L",   value:  187200000, movement: "Sedang" },
  { material: "SP-2210", desc: "Terminal Blok 250A",          group: "Komponen",     plant: "1010 — Cikarang", stock: 1420, reorder: 900, uom: "PCS", value:  688700000, movement: "Cepat" },
  { material: "SP-2244", desc: "MCCB 3P 250A",                group: "Komponen",     plant: "1020 — Surabaya", stock: 214,  reorder: 300, uom: "PCS", value:  963000000, movement: "Sedang" },
  { material: "SP-2268", desc: "Relai Proteksi Digital",      group: "Komponen",     plant: "1020 — Surabaya", stock: 68,   reorder: 90,  uom: "PCS", value:  510000000, movement: "Lambat" },
  { material: "SP-2291", desc: "Kontaktor 3P 150A",           group: "Komponen",     plant: "1010 — Cikarang", stock: 486,  reorder: 350, uom: "PCS", value:  291600000, movement: "Cepat" },
  { material: "PK-5010", desc: "Peti Kayu Ekspor 120x80",     group: "Kemasan",      plant: "1030 — Medan",    stock: 340,  reorder: 200, uom: "PCS", value:   85000000, movement: "Sedang" },
  { material: "PK-5024", desc: "Palet Plastik Heavy Duty",    group: "Kemasan",      plant: "1030 — Medan",    stock: 96,   reorder: 150, uom: "PCS", value:   38400000, movement: "Lambat" },
  { material: "MR-7001", desc: "Oli Hidrolik ISO VG 46",      group: "MRO",          plant: "1010 — Cikarang", stock: 128,  reorder: 100, uom: "DRM", value:  115200000, movement: "Sedang" },
  { material: "MR-7018", desc: "Bearing SKF 6208",            group: "MRO",          plant: "1020 — Surabaya", stock: 44,   reorder: 80,  uom: "PCS", value:   26400000, movement: "Lambat" },
  { material: "FG-1120", desc: "Trafo Distribusi 630 kVA",    group: "Barang Jadi",  plant: "1020 — Surabaya", stock: 12,   reorder: 15,  uom: "PCS", value: 4200000000, movement: "Lambat" },
  { material: "RM-3062", desc: "Cat Powder Coating RAL7035",  group: "Bahan Baku",   plant: "1010 — Cikarang", stock: 1860, reorder: 1200, uom: "KG", value:  148800000, movement: "Cepat" },
  { material: "SP-2305", desc: "Fuse HRC 100A",               group: "Komponen",     plant: "1030 — Medan",    stock: 720,  reorder: 500, uom: "PCS", value:  108000000, movement: "Sedang" },
  { material: "FG-1155", desc: "Box Panel Outdoor IP65",      group: "Barang Jadi",  plant: "1030 — Medan",    stock: 158,  reorder: 120, uom: "PCS", value:  474000000, movement: "Sedang" },
  { material: "RM-3080", desc: "Baut Galvanis M12x40",        group: "Bahan Baku",   plant: "1010 — Cikarang", stock: 8600, reorder: 5000, uom: "PCS", value:   43000000, movement: "Cepat" },
  { material: "MR-7033", desc: "Sarung Tangan Isolasi 20kV",  group: "MRO",          plant: "1020 — Surabaya", stock: 62,   reorder: 60,  uom: "PSG", value:   37200000, movement: "Sedang" }
];

/* --- Business partners --------------------------------------------------- */
ERP.partners = [
  { id: "BP-100234", name: "PT Sinar Jaya Abadi",     type: "Pelanggan", segment: "Distributor", city: "Jakarta",   since: 2016, terms: "NET 30", limit: 8000000000,  exposure: 5240000000, rating: "A",  status: "Aktif" },
  { id: "BP-100251", name: "CV Mitra Sentosa",        type: "Pelanggan", segment: "Ritel",       city: "Bandung",   since: 2019, terms: "NET 14", limit: 1500000000,  exposure:  842000000, rating: "B",  status: "Aktif" },
  { id: "BP-100288", name: "PT Karya Logam Perkasa",  type: "Pelanggan", segment: "Proyek",      city: "Surabaya",  since: 2014, terms: "NET 45", limit: 12000000000, exposure: 9860000000, rating: "A",  status: "Aktif" },
  { id: "BP-100302", name: "PT Bahari Nusantara",     type: "Pelanggan", segment: "Ekspor",      city: "Makassar",  since: 2018, terms: "L/C 60", limit: 15000000000, exposure: 14200000000, rating: "B", status: "Ditinjau" },
  { id: "BP-100317", name: "PT Anugerah Teknik",      type: "Pelanggan", segment: "Distributor", city: "Semarang",  since: 2020, terms: "NET 30", limit: 4000000000,  exposure: 1690000000, rating: "A",  status: "Aktif" },
  { id: "BP-100340", name: "CV Berkah Mandiri",       type: "Pelanggan", segment: "Ritel",       city: "Medan",     since: 2021, terms: "NET 14", limit:  900000000,  exposure:  365000000, rating: "C",  status: "Aktif" },
  { id: "BP-100366", name: "PT Cahaya Elektrindo",    type: "Pelanggan", segment: "Distributor", city: "Jakarta",   since: 2017, terms: "NET 30", limit: 6500000000,  exposure: 2671000000, rating: "A",  status: "Aktif" },
  { id: "BP-100389", name: "PT Graha Konstruksi",     type: "Pelanggan", segment: "Proyek",      city: "Balikpapan",since: 2015, terms: "NET 60", limit: 20000000000, exposure: 15920000000, rating: "B", status: "Aktif" },
  { id: "BP-100401", name: "PT Sumber Pangan Sejati", type: "Pelanggan", segment: "Ritel",       city: "Palembang", since: 2022, terms: "NET 14", limit: 1200000000,  exposure:  736000000, rating: "B",  status: "Aktif" },
  { id: "BP-100428", name: "PT Wira Otomotif",        type: "Pelanggan", segment: "Proyek",      city: "Karawang",  since: 2013, terms: "NET 45", limit: 14000000000, exposure: 6855000000, rating: "A",  status: "Aktif" },
  { id: "BP-100447", name: "PT Andalan Kimia",        type: "Pelanggan", segment: "Distributor", city: "Cilegon",   since: 2019, terms: "NET 30", limit: 3500000000,  exposure: 1390000000, rating: "B",  status: "Diblokir" },
  { id: "BP-200115", name: "PT Baja Utama Indonesia", type: "Pemasok",   segment: "Bahan Baku",  city: "Cilegon",   since: 2012, terms: "NET 45", limit: 25000000000, exposure: 8015000000, rating: "A",  status: "Aktif" },
  { id: "BP-200136", name: "PT Elektro Komponen",     type: "Pemasok",   segment: "Komponen",    city: "Tangerang", since: 2016, terms: "NET 30", limit: 9000000000,  exposure: 1884000000, rating: "A",  status: "Aktif" },
  { id: "BP-200158", name: "PT Kimia Sejahtera",      type: "Pemasok",   segment: "Bahan Baku",  city: "Gresik",    since: 2018, terms: "NET 30", limit: 7000000000,  exposure: 3130000000, rating: "B",  status: "Aktif" },
  { id: "BP-200174", name: "PT Plastindo Raya",       type: "Pemasok",   segment: "Kemasan",     city: "Bekasi",    since: 2020, terms: "NET 21", limit: 2500000000,  exposure:  868900000, rating: "B",  status: "Aktif" },
  { id: "BP-200193", name: "CV Logistik Cepat",       type: "Pemasok",   segment: "Jasa",        city: "Jakarta",   since: 2021, terms: "NET 14", limit: 1000000000,  exposure:  333600000, rating: "B",  status: "Aktif" },
  { id: "BP-200209", name: "PT Mesin Presisi",        type: "Pemasok",   segment: "Aset",        city: "Surabaya",  since: 2015, terms: "NET 60", limit: 18000000000, exposure: 8125000000, rating: "A",  status: "Ditinjau" },
  { id: "BP-200224", name: "CV Sumber Alat Teknik",   type: "Pemasok",   segment: "MRO",         city: "Sidoarjo",  since: 2022, terms: "NET 14", limit:  800000000,  exposure:  222000000, rating: "C",  status: "Aktif" }
];

/* --- Finance ------------------------------------------------------------- */
ERP.finance = {
  months: ["Mei", "Jun", "Jul", "Ags", "Sep", "Okt", "Nov"],
  revenue: [18.4, 20.1, 19.3, 22.6, 24.8, 26.4, 28.9],   // miliar IDR
  cost:    [13.9, 15.0, 14.8, 16.4, 17.9, 18.6, 20.1],
  orderIntake: [21.2, 19.8, 23.4, 25.1, 27.6, 29.3, 31.8],
  arAging: [
    { label: "Belum jatuh tempo", value: 18420, tone: "good" },
    { label: "1 – 30 hari",       value:  7640, tone: "info" },
    { label: "31 – 60 hari",      value:  3210, tone: "warn" },
    { label: "61 – 90 hari",      value:  1480, tone: "warn" },
    { label: "> 90 hari",         value:   920, tone: "bad"  }
  ],
  costCenters: [
    { label: "Produksi",       value: 9820 },
    { label: "Logistik",       value: 3640 },
    { label: "Penjualan",      value: 2910 },
    { label: "Umum & Adm.",    value: 2180 },
    { label: "Pemeliharaan",   value: 1550 }
  ],
  cashPosition: 34_760_000_000,
  cashDelta: 6.4
};

/* --- Approvals & activity ------------------------------------------------ */
ERP.approvals = [
  { id: "PO-4500947", title: "Pengadaan mesin CNC 5-axis",       requester: "N. Rahmawati", amount: 4850000000, age: "2 hari",  type: "Purchase Order" },
  { id: "PO-4501014", title: "Line konveyor perakitan panel",    requester: "M. Firdaus",   amount: 3275000000, age: "1 hari",  type: "Purchase Order" },
  { id: "SO-2410155", title: "Pelepasan kredit PT Andalan Kimia",requester: "A. Pratama",   amount:  654300000, age: "4 jam",   type: "Blokir Kredit" },
  { id: "SO-2410252", title: "Pelepasan kredit PT Bahari Nusantara", requester: "R. Wibowo", amount: 4115000000, age: "3 jam", type: "Blokir Kredit" },
  { id: "TR-990214",  title: "Perjalanan dinas tim proyek IKN",  requester: "D. Santoso",   amount:   84500000, age: "6 jam",   type: "Perjalanan Dinas" }
];

ERP.activity = [
  { time: "08:42", text: "SO-2411028 dibuat untuk PT Graha Konstruksi", meta: "R. Wibowo · Sales" },
  { time: "08:15", text: "Penerimaan barang PO-4501025 diposting",       meta: "Gudang 1010 · MM" },
  { time: "07:58", text: "Faktur 9100234 dilunasi PT Anugerah Teknik",   meta: "Piutang · FI" },
  { time: "07:31", text: "Material SP-2244 di bawah titik pemesanan",    meta: "MRP · Surabaya" },
  { time: "Kemarin", text: "Blokir kredit PT Andalan Kimia diaktifkan",  meta: "Kontrol Kredit · FI" },
  { time: "Kemarin", text: "Batch produksi PRD-8842 selesai QA",         meta: "Produksi · PP" }
];

/* --- Status maps --------------------------------------------------------- */
ERP.statusTone = {
  "Terbuka": "info", "Diproses": "warn", "Dikirim": "good", "Selesai": "good", "Terkunci": "bad",
  "Menunggu": "idle", "Dikonfirmasi": "info", "Diterima": "good", "Persetujuan": "warn",
  "Aktif": "good", "Ditinjau": "warn", "Diblokir": "bad",
  "Cepat": "good", "Sedang": "info", "Lambat": "idle"
};
