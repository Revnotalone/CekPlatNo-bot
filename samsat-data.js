/**
 * samsat-data.js — Hasil scrape otomatis dari https://samsat.info
 * Creator: Rev
 * Saluran: t.me/ddosrevv
 * Base: https://samsat.info/cek-pajak-kendaraan-bermotor-online
 * Note: file ini dibuat otomatis oleh scraper.js — jangan diedit manual.
 *       Regenerate: node scraper.js
 *
 * Di-scrape: 2026-12-25T03:47:10.980Z
 * Jumlah: 7 pulau, 38 provinsi, 61 kode plat, 3 halaman detail
 */

module.exports = {
  "meta": {
    "judul": "Direktori Cek Pajak Kendaraan Bermotor — hasil scrape samsat.info",
    "sumber": [
      "https://samsat.info/cek-pajak-kendaraan-bermotor-online",
      "https://samsat.info/daftar-lengkap-kode-plat-nomor-polisi-kendaraan-daerah-di-indonesia",
      "https://samsat.info/cek-pajak-kendaraan-bermotor-e-samsat-online-jawa-tengah-new-sakpole-jateng",
      "https://samsat.info/cek-pajak-kendaraan-bermotor-online-kalimantan-selatan-kalsel",
      "https://samsat.info/cek-pajak-kendaraan-bermotor-e-samsat-online-sulawesi-selatan-basul-mobile-sulsel"
    ],
    "diScrape": "2026-12-25T03:47:10.980Z",
    "via": {
      "direktori": "langsung",
      "tnkb": "cache"
    },
    "jumlah": {
      "pulau": 7,
      "provinsi": 38,
      "tersediaWeb": 24,
      "tersediaAplikasi": 3,
      "belumTersedia": 11,
      "kodePlat": 61,
      "halamanDetail": 3
    }
  },
  "regions": [
    {
      "id": "jawa",
      "name": "Jawa",
      "emoji": "🏯"
    },
    {
      "id": "bali-nt",
      "name": "Bali & Nusa Tenggara",
      "emoji": "🏝️"
    },
    {
      "id": "sumatera",
      "name": "Sumatera",
      "emoji": "🌴"
    },
    {
      "id": "kalimantan",
      "name": "Kalimantan",
      "emoji": "🌳"
    },
    {
      "id": "sulawesi",
      "name": "Sulawesi",
      "emoji": "🐚"
    },
    {
      "id": "maluku",
      "name": "Maluku",
      "emoji": "🐠"
    },
    {
      "id": "papua",
      "name": "Papua",
      "emoji": "🦜"
    }
  ],
  "provinces": [
    {
      "id": 0,
      "slug": "banten",
      "name": "Banten",
      "abbr": null,
      "region": "jawa",
      "status": "web",
      "url": "https://infopkb.bantenprov.go.id/",
      "plates": [
        "Tangerang",
        "Serang",
        "Lebak",
        "Tangerang Selatan",
        "Pandeglang",
        "Serang",
        "Cilegon"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Banten.webp",
      "prefixes": [
        "A"
      ]
    },
    {
      "id": 1,
      "slug": "diy-yogyakarta",
      "name": "DI Yogyakarta",
      "abbr": null,
      "region": "jawa",
      "status": "web",
      "url": "https://samsatsleman.jogjaprov.go.id/cek/pajak",
      "plates": [
        "Sleman",
        "Bantul",
        "Gunungkidul",
        "Kulon Progo",
        "Yogyakarta"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Yogyakarta.webp",
      "prefixes": [
        "AB"
      ]
    },
    {
      "id": 2,
      "slug": "dk-jakarta",
      "name": "DKI Jakarta",
      "abbr": null,
      "region": "jawa",
      "status": "web",
      "url": "https://samsat-pkb2.jakarta.go.id/",
      "plates": [
        "Jakarta Timur",
        "Jakarta Barat",
        "Jakarta Selatan",
        "Jakarta Utara",
        "Jakarta Pusat",
        "Kepulauan Seribu",
        "E-Samsat"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Jakarta.webp",
      "prefixes": [
        "B"
      ]
    },
    {
      "id": 3,
      "slug": "jawa-barat",
      "name": "Jawa Barat",
      "abbr": "Jabar",
      "region": "jawa",
      "status": "web",
      "url": "https://bapenda.jabarprov.go.id/infopkb",
      "plates": [
        "Bandung",
        "Bekasi",
        "Depok",
        "Bogor",
        "Sukabumi",
        "Garut",
        "Karawang",
        "Cianjur",
        "Cirebon",
        "Tasikmalaya",
        "Indramayu",
        "Subang",
        "Sambara"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Jawa_Barat.webp",
      "prefixes": [
        "D",
        "E",
        "F",
        "T",
        "Z"
      ]
    },
    {
      "id": 4,
      "slug": "jawa-tengah",
      "name": "Jawa Tengah",
      "abbr": "Jateng",
      "region": "jawa",
      "status": "app",
      "url": "/cek-pajak-kendaraan-bermotor-e-samsat-online-jawa-tengah-new-sakpole-jateng",
      "plates": [
        "Brebes",
        "Cilacap",
        "Banyumas",
        "Semarang",
        "Tegal",
        "Pemalang",
        "Grobogan",
        "Kebumen",
        "Pati",
        "Magelang"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Jawa_Tengah.webp",
      "prefixes": [
        "G",
        "H",
        "K",
        "R",
        "AA",
        "AD"
      ],
      "detail": "jawa-tengah"
    },
    {
      "id": 5,
      "slug": "jawa-timur",
      "name": "Jawa Timur",
      "abbr": "Jatim",
      "region": "jawa",
      "status": "web",
      "url": "https://bapenda.jatimprov.go.id/info/pkb",
      "plates": [
        "Surabaya",
        "Malang",
        "Jember",
        "Sidoarjo",
        "Banyuwangi",
        "Kediri",
        "Pasuruan",
        "Lamongan",
        "Jombang",
        "Gresik"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Jawa_Timur.webp",
      "prefixes": [
        "L",
        "M",
        "N",
        "P",
        "S",
        "W",
        "AE",
        "AG"
      ]
    },
    {
      "id": 6,
      "slug": "bali",
      "name": "Bali",
      "abbr": null,
      "region": "bali-nt",
      "status": "web",
      "url": "https://portal.bpdbali.id/infosamsat/",
      "plates": [
        "Buleleng",
        "Denpasar",
        "Karangasem",
        "Badung",
        "Gianyar",
        "Tabanan",
        "Jembrana",
        "Bangli",
        "Klungkung"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Bali.webp",
      "prefixes": [
        "DK"
      ]
    },
    {
      "id": 7,
      "slug": "nusa-tenggara-barat",
      "name": "Nusa Tenggara Barat",
      "abbr": "NTB",
      "region": "bali-nt",
      "status": "web",
      "url": "https://esamsat.ntbprov.go.id/",
      "plates": [
        "Lombok Timur",
        "Lombok Tengah",
        "Lombok Barat",
        "Bima",
        "Sumbawa",
        "Mataram",
        "Lombok Utara",
        "Dompu",
        "Bima"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Nusa_Tenggara_Barat.webp",
      "prefixes": [
        "DR",
        "EA"
      ]
    },
    {
      "id": 8,
      "slug": "nusa-tenggara-timur",
      "name": "Nusa Tenggara Timur",
      "abbr": "NTT",
      "region": "bali-nt",
      "status": "web",
      "url": "https://bpad.nttprov.go.id/Lap/infopajak",
      "plates": [
        "Timor Tengah Selatan",
        "Kupang",
        "Sikka",
        "Manggarai",
        "Sumba Barat Daya",
        "Flores Timur",
        "Manggarai Timur",
        "Ende"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Nusa_Tenggara_Timur.webp",
      "prefixes": [
        "DH",
        "EB",
        "ED"
      ]
    },
    {
      "id": 9,
      "slug": "aceh",
      "name": "Aceh",
      "abbr": null,
      "region": "sumatera",
      "status": "web",
      "url": "https://esamsat.acehprov.go.id/",
      "plates": [
        "Banda Aceh",
        "Aceh Utara",
        "Bireuen",
        "Pidie",
        "Aceh Timur",
        "Aceh Besar",
        "Aceh Tamiang"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Aceh.webp",
      "prefixes": [
        "BL"
      ]
    },
    {
      "id": 10,
      "slug": "kepulauan-bangka-belitung",
      "name": "Bangka Belitung",
      "abbr": "Babel",
      "region": "sumatera",
      "status": "none",
      "url": null,
      "plates": [
        "Bangka",
        "Pangkalpinang",
        "Bangka Barat",
        "Bangka Selatan",
        "Bangka Tengah",
        "Belitung"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Kepulauan_Bangka_Belitung.webp",
      "prefixes": [
        "BN"
      ]
    },
    {
      "id": 11,
      "slug": "bengkulu",
      "name": "Bengkulu",
      "abbr": null,
      "region": "sumatera",
      "status": "web",
      "url": "https://pusako.bengkuluprov.go.id/infopajak",
      "plates": [
        "Kota Bengkulu",
        "Rejang Lebong",
        "Seluma",
        "Mukomuko",
        "Kepahiang",
        "Kaur",
        "Lebong"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Bengkulu.webp",
      "prefixes": [
        "BD"
      ]
    },
    {
      "id": 12,
      "slug": "jambi",
      "name": "Jambi",
      "abbr": null,
      "region": "sumatera",
      "status": "web",
      "url": "http://jambisamsat.net/infopkb.html",
      "plates": [
        "Jambi",
        "Batanghari",
        "Bungo",
        "Kerinci",
        "Merangin",
        "Muaro Jambi",
        "Tanjung Jabung",
        "Tebo"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Jambi.webp",
      "prefixes": [
        "BH"
      ]
    },
    {
      "id": 13,
      "slug": "kepulauan-riau",
      "name": "Kepulauan Riau",
      "abbr": "Kepri",
      "region": "sumatera",
      "status": "web",
      "url": "https://bapenda.kepriprov.go.id/infopajak",
      "plates": [
        "Batam",
        "Karimun",
        "Tanjungpinang",
        "Bintan",
        "Lingga",
        "Natuna"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Kepulauan_Riau.webp",
      "prefixes": [
        "BP"
      ]
    },
    {
      "id": 14,
      "slug": "lampung",
      "name": "Lampung",
      "abbr": null,
      "region": "sumatera",
      "status": "web",
      "url": "http://pkb.bapenda.lampungprov.go.id/pkb/",
      "plates": [
        "Lampung",
        "Bandar Lampung",
        "Tanggamus",
        "Way Kanan",
        "Pesawaran",
        "Tulang Bawang",
        "Pringsewu",
        "Mesuji",
        "Metro"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Lampung.webp",
      "prefixes": [
        "BE"
      ]
    },
    {
      "id": 15,
      "slug": "riau",
      "name": "Riau",
      "abbr": null,
      "region": "sumatera",
      "status": "web",
      "url": "https://bapenda.riau.go.id/dashboard/layanan/infopajak",
      "plates": [
        "Pekanbaru",
        "Kampar",
        "Indragiri Hilir",
        "Rokan Hilir",
        "Bengkalis",
        "Rokan Hulu",
        "Siak",
        "Indragiri Hulu"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Riau.webp",
      "prefixes": [
        "BM"
      ]
    },
    {
      "id": 16,
      "slug": "sumatera-barat",
      "name": "Sumatera Barat",
      "abbr": "Sumbar",
      "region": "sumatera",
      "status": "web",
      "url": "https://bapenda.sumbarprov.go.id/index.php/content/info_pajak_kendaraan",
      "plates": [
        "Padang",
        "Agam",
        "Pesisir Selatan",
        "Padang Pariaman",
        "Pasaman Barat",
        "Solok",
        "Lima Puluh Kota",
        "Tanah Datar",
        "Pasaman"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Sumatera_Barat.webp",
      "prefixes": [
        "BA"
      ]
    },
    {
      "id": 17,
      "slug": "sumatera-selatan",
      "name": "Sumatera Selatan",
      "abbr": "Sumsel",
      "region": "sumatera",
      "status": "web",
      "url": "https://bapenda.sumselprov.go.id/cek_pajak/t_ulang",
      "plates": [
        "Palembang",
        "Banyuasin",
        "Ogan Komering Ilir",
        "Musi Banyuasin",
        "Muara Enim",
        "Lahat",
        "Ogan Ilir",
        "Musi Rawas",
        "Ogan Komering Ulu"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Sumatera_Selatan.webp",
      "prefixes": [
        "BG"
      ]
    },
    {
      "id": 18,
      "slug": "sumatera-utara",
      "name": "Sumatera Utara",
      "abbr": "Sumut",
      "region": "sumatera",
      "status": "web",
      "url": "https://bapenda.sumutprov.go.id/website/pajak#/pkb/info-pkb",
      "plates": [
        "Medan",
        "Deli Serdang",
        "Langkat",
        "Simalungun",
        "Asahan",
        "Serdang Bedagai",
        "Labuhanbatu",
        "Mandailing Natal",
        "Batu Bara",
        "Karo"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Sumatera_Utara.webp",
      "prefixes": [
        "BB",
        "BK"
      ]
    },
    {
      "id": 19,
      "slug": "kalimantan-barat",
      "name": "Kalimantan Barat",
      "abbr": "Kalbar",
      "region": "kalimantan",
      "status": "none",
      "url": null,
      "plates": [
        "Pontianak",
        "Sambas",
        "Kubu Raya",
        "Ketapang",
        "Sanggau",
        "Sintang",
        "Landak",
        "Mempawah"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Kalimantan_Barat.webp",
      "prefixes": [
        "KB"
      ]
    },
    {
      "id": 20,
      "slug": "kalimantan-selatan",
      "name": "Kalimantan Selatan",
      "abbr": "Kalsel",
      "region": "kalimantan",
      "status": "app",
      "url": "/cek-pajak-kendaraan-bermotor-online-kalimantan-selatan-kalsel",
      "plates": [
        "Banjarmasin",
        "Banjar",
        "Tanah Laut",
        "Kotabaru",
        "Tanah Bumbu",
        "Barito Kuala",
        "Hulu Sungai Tengah",
        "Banjarbaru"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Kalimantan_Selatan.webp",
      "prefixes": [
        "DA"
      ],
      "detail": "kalimantan-selatan"
    },
    {
      "id": 21,
      "slug": "kalimantan-tengah",
      "name": "Kalimantan Tengah",
      "abbr": "Kalteng",
      "region": "kalimantan",
      "status": "web",
      "url": "https://pajak.samsatkalteng.com/",
      "plates": [
        "Kotawaringin",
        "Kapuas",
        "Palangkaraya",
        "Seruyan",
        "Katingan",
        "Gunung Mas",
        "Pulang Pisau"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Kalimantan_Tengah.webp",
      "prefixes": [
        "KH"
      ]
    },
    {
      "id": 22,
      "slug": "kalimantan-timur",
      "name": "Kalimantan Timur",
      "abbr": "Kaltim",
      "region": "kalimantan",
      "status": "web",
      "url": "http://simpator.kaltimprov.go.id/cari.php",
      "plates": [
        "Samarinda",
        "Kutai Kartanegara",
        "Balikpapan",
        "Kutai Timur",
        "Paser",
        "Berau",
        "Bontang",
        "Penajam Paser Utara"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Kalimantan_Timur.webp",
      "prefixes": [
        "KT"
      ]
    },
    {
      "id": 23,
      "slug": "kalimantan-utara",
      "name": "Kalimantan Utara",
      "abbr": "Kaltara",
      "region": "kalimantan",
      "status": "web",
      "url": "https://bapenda.kaltaraprov.go.id/samsat/e-samsat-kaltara/",
      "plates": [
        "Tarakan",
        "Nunukan",
        "Bulungan",
        "Malinau",
        "Tana Tidung"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Kalimantan_Utara.webp",
      "prefixes": [
        "KU"
      ]
    },
    {
      "id": 24,
      "slug": "gorontalo",
      "name": "Gorontalo",
      "abbr": null,
      "region": "sulawesi",
      "status": "none",
      "url": null,
      "plates": [
        "Gorontalo",
        "Bone Bolango",
        "Boalemo",
        "Pohuwato",
        "Gorontalo Utara"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Gorontalo.webp",
      "prefixes": [
        "DM"
      ]
    },
    {
      "id": 25,
      "slug": "sulawesi-barat",
      "name": "Sulawesi Barat",
      "abbr": "Sulbar",
      "region": "sulawesi",
      "status": "web",
      "url": "https://simoto.bpkpd.sulbarprov.go.id/",
      "plates": [
        "Polewali Mandar",
        "Mamuju",
        "Pasangkayu",
        "Majene",
        "Mamasa",
        "Mamuju Tengah"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Sulawesi_Barat.webp",
      "prefixes": [
        "DC"
      ]
    },
    {
      "id": 26,
      "slug": "sulawesi-selatan",
      "name": "Sulawesi Selatan",
      "abbr": "Sulsel",
      "region": "sulawesi",
      "status": "app",
      "url": "/cek-pajak-kendaraan-bermotor-e-samsat-online-sulawesi-selatan-basul-mobile-sulsel",
      "plates": [
        "Makassar",
        "Bone",
        "Gowa",
        "Bulukumba",
        "Jeneponto",
        "Pinrang",
        "Maros",
        "Wajo",
        "Luwu"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Sulawesi_Selatan.webp",
      "prefixes": [
        "DD",
        "DP",
        "DW"
      ],
      "detail": "sulawesi-selatan"
    },
    {
      "id": 27,
      "slug": "sulawesi-tengah",
      "name": "Sulawesi Tengah",
      "abbr": "Sulteng",
      "region": "sulawesi",
      "status": "web",
      "url": "https://bapenda.sultengprov.go.id/pkb",
      "plates": [
        "Parigi Moutong",
        "Banggai",
        "Palu",
        "Donggala",
        "Sigi",
        "Poso",
        "Tolitoli",
        "Morowali"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Sulawesi_Tengah.webp",
      "prefixes": [
        "DN"
      ]
    },
    {
      "id": 28,
      "slug": "sulawesi-tenggara",
      "name": "Sulawesi Tenggara",
      "abbr": "Sultra",
      "region": "sulawesi",
      "status": "none",
      "url": null,
      "plates": [
        "Kendari",
        "Konawe Selatan",
        "Konawe",
        "Kolaka",
        "Muna",
        "Baubau",
        "Bombana",
        "Kolaka Utara"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Sulawesi_Tenggara.webp",
      "prefixes": [
        "DT"
      ]
    },
    {
      "id": 29,
      "slug": "sulawesi-utara",
      "name": "Sulawesi Utara",
      "abbr": "Sulut",
      "region": "sulawesi",
      "status": "web",
      "url": "https://bapenda.sulutprov.go.id/cekpajak",
      "plates": [
        "Manado",
        "Minahasa",
        "Bolaang Mongondow",
        "Bitung",
        "Kepulauan Sangihe",
        "Kotamobagu",
        "Kepulauan Talaud",
        "Tomohon"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Sulawesi_Utara.webp",
      "prefixes": [
        "DB",
        "DL"
      ]
    },
    {
      "id": 30,
      "slug": "maluku",
      "name": "Maluku",
      "abbr": null,
      "region": "maluku",
      "status": "none",
      "url": null,
      "plates": [
        "Maluku Tengah",
        "Ambon",
        "Seram Bagian Barat",
        "Seram Bagian Timur",
        "Buru",
        "Maluku Tenggara",
        "Kepulauan Tanimbar"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Maluku.webp",
      "prefixes": [
        "DE"
      ]
    },
    {
      "id": 31,
      "slug": "maluku-utara",
      "name": "Maluku Utara",
      "abbr": "Malut",
      "region": "maluku",
      "status": "none",
      "url": null,
      "plates": [
        "Halmahera Selatan",
        "Ternate",
        "Halmahera Utara",
        "Halmahera Barat",
        "Tidore Kepulauan",
        "Kepulauan Sula"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Maluku_Utara.webp",
      "prefixes": [
        "DG"
      ]
    },
    {
      "id": 32,
      "slug": "papua",
      "name": "Papua",
      "abbr": null,
      "region": "papua",
      "status": "web",
      "url": "http://180.250.219.60:81/cekpajak/",
      "plates": [
        "Jayapura",
        "Biak Numfor",
        "Kepulauan Yapen",
        "Keerom",
        "Sarmi",
        "Mamberamo Raya",
        "Waropen"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Papua.webp",
      "prefixes": [
        "PA"
      ]
    },
    {
      "id": 33,
      "slug": "papua-barat",
      "name": "Papua Barat",
      "abbr": null,
      "region": "papua",
      "status": "none",
      "url": null,
      "plates": [
        "Manokwari",
        "Teluk Bintuni",
        "Fakfak",
        "Kaimana",
        "Teluk Wondama",
        "Pegunungan Arfak"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Papua_Barat.webp",
      "prefixes": [
        "PB"
      ]
    },
    {
      "id": 34,
      "slug": "papua-barat-daya",
      "name": "Papua Barat Daya",
      "abbr": null,
      "region": "papua",
      "status": "none",
      "url": null,
      "plates": [
        "Sorong",
        "Raja Ampat",
        "Sorong Selatan",
        "Maybrat",
        "Tambrauw"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Papua_Barat_Daya.webp",
      "prefixes": [
        "PY"
      ]
    },
    {
      "id": 35,
      "slug": "papua-pegunungan",
      "name": "Papua Pegunungan",
      "abbr": null,
      "region": "papua",
      "status": "none",
      "url": null,
      "plates": [
        "Yahukimo",
        "Jayawijaya",
        "Tolikara",
        "Lanny Jaya",
        "Nduga",
        "Yalimo",
        "Pegunungan Bintang"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Papua_Pegunungan.webp",
      "prefixes": [
        "PG"
      ]
    },
    {
      "id": 36,
      "slug": "papua-selatan",
      "name": "Papua Selatan",
      "abbr": null,
      "region": "papua",
      "status": "none",
      "url": null,
      "plates": [
        "Merauke",
        "Asmat",
        "Mappi",
        "Boven Digoel"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Papua_Selatan.webp",
      "prefixes": [
        "PS"
      ]
    },
    {
      "id": 37,
      "slug": "papua-tengah",
      "name": "Papua Tengah",
      "abbr": null,
      "region": "papua",
      "status": "none",
      "url": null,
      "plates": [
        "Mimika",
        "Puncak Jaya",
        "Paniai",
        "Nabire",
        "Intan Jaya",
        "Dogiyai",
        "Puncak",
        "Deiyai"
      ],
      "logo": "https://samsat.info/assets/images/logo/Logo_Provinsi_Papua_Tengah.webp",
      "prefixes": [
        "PT"
      ]
    }
  ],
  "plates": {
    "A": "banten",
    "B": "dk-jakarta",
    "D": "jawa-barat",
    "E": "jawa-barat",
    "F": "jawa-barat",
    "G": "jawa-tengah",
    "H": "jawa-tengah",
    "K": "jawa-tengah",
    "L": "jawa-timur",
    "M": "jawa-timur",
    "N": "jawa-timur",
    "P": "jawa-timur",
    "R": "jawa-tengah",
    "S": "jawa-timur",
    "T": "jawa-barat",
    "W": "jawa-timur",
    "Z": "jawa-barat",
    "AA": "jawa-tengah",
    "AB": "diy-yogyakarta",
    "AD": "jawa-tengah",
    "AE": "jawa-timur",
    "AG": "jawa-timur",
    "BA": "sumatera-barat",
    "BB": "sumatera-utara",
    "BD": "bengkulu",
    "BE": "lampung",
    "BG": "sumatera-selatan",
    "BH": "jambi",
    "BK": "sumatera-utara",
    "BL": "aceh",
    "BM": "riau",
    "BN": "kepulauan-bangka-belitung",
    "BP": "kepulauan-riau",
    "DA": "kalimantan-selatan",
    "DB": "sulawesi-utara",
    "DC": "sulawesi-barat",
    "DD": "sulawesi-selatan",
    "DE": "maluku",
    "DG": "maluku-utara",
    "DH": "nusa-tenggara-timur",
    "DK": "bali",
    "DL": "sulawesi-utara",
    "DM": "gorontalo",
    "DN": "sulawesi-tengah",
    "DP": "sulawesi-selatan",
    "DR": "nusa-tenggara-barat",
    "DT": "sulawesi-tenggara",
    "DW": "sulawesi-selatan",
    "EA": "nusa-tenggara-barat",
    "EB": "nusa-tenggara-timur",
    "ED": "nusa-tenggara-timur",
    "KB": "kalimantan-barat",
    "KH": "kalimantan-tengah",
    "KT": "kalimantan-timur",
    "KU": "kalimantan-utara",
    "PA": "papua",
    "PB": "papua-barat",
    "PG": "papua-pegunungan",
    "PS": "papua-selatan",
    "PT": "papua-tengah",
    "PY": "papua-barat-daya"
  },
  "plateScopes": {
    "A": {
      "province": "banten",
      "areas": [
        "Kota Serang",
        "Kota Cilegon",
        "Kab. Serang",
        "Kab. Pandeglang",
        "Kab. Lebak",
        "Kab. Tangerang"
      ]
    },
    "B": {
      "province": "dk-jakarta",
      "areas": [
        "Kota Jakarta",
        "Kota Depok",
        "Kota Bekasi",
        "Kab. Bekasi",
        "Kota Tangerang",
        "Kota Tangerang Selatan",
        "Kab. Kepulauan Seribu"
      ]
    },
    "D": {
      "province": "jawa-barat",
      "areas": [
        "Kota Bandung",
        "Kota Cimahi",
        "Kab. Bandung",
        "Kab. Bandung Barat"
      ]
    },
    "E": {
      "province": "jawa-barat",
      "areas": [
        "Kota Cirebon",
        "Kab. Cirebon",
        "Kab. Indramayu",
        "Kab. Malajengka",
        "Kab. Kuningan"
      ]
    },
    "F": {
      "province": "jawa-barat",
      "areas": [
        "Kota Bogor",
        "Kab. Bogor",
        "Kab. Cianjur",
        "Kota Sukabumi",
        "Kab. Sukabumi"
      ]
    },
    "G": {
      "province": "jawa-tengah",
      "areas": [
        "Kota Pekalongan",
        "Kab. Pekalongan",
        "Kab. Brebes",
        "Kota Tegal",
        "Kab. Tegal",
        "Kab. Batang",
        "Kab. Pemalang"
      ]
    },
    "H": {
      "province": "jawa-tengah",
      "areas": [
        "Kota Semarang",
        "Kab. Salatiga",
        "Kab. Kendal",
        "Kab. Demak",
        "Kab. Semarang"
      ]
    },
    "K": {
      "province": "jawa-tengah",
      "areas": [
        "Kab. Pati",
        "Kab. Kudus",
        "Kab. Jepara",
        "Kab. Rembang",
        "Kab. Blora",
        "Kab. Grobogan"
      ]
    },
    "L": {
      "province": "jawa-timur",
      "areas": [
        "L"
      ]
    },
    "M": {
      "province": "jawa-timur",
      "areas": [
        "Kab. Pamekasan",
        "Kab. Bangkalan",
        "Kab. Sampang",
        "Kab. Sumenep"
      ]
    },
    "N": {
      "province": "jawa-timur",
      "areas": [
        "Kota Malang",
        "Kab. Malang",
        "Kab. Probolinggo",
        "Kab. Pasuruan",
        "Kab. Lumajang"
      ]
    },
    "P": {
      "province": "jawa-timur",
      "areas": [
        "Kab. Besuki",
        "Kab. Situbondo",
        "Kab. Bondowoso",
        "Kab. Jember",
        "Kab. Banyuwangi"
      ]
    },
    "R": {
      "province": "jawa-tengah",
      "areas": [
        "Kab. Banyumas",
        "Kab. Cilacap",
        "Kab. Purbalingga",
        "Kab. Banjarnegara"
      ]
    },
    "S": {
      "province": "jawa-timur",
      "areas": [
        "Kab. Bojonegoro",
        "Kab. Tuban",
        "Kab. Lamongan"
      ]
    },
    "T": {
      "province": "jawa-barat",
      "areas": [
        "Kab. Purwakarta",
        "Kab. Karawang",
        "Kab. Subang"
      ]
    },
    "W": {
      "province": "jawa-timur",
      "areas": [
        "Kab. Gresik",
        "Kab. Sidoarjo",
        "Kab. Mojokerto",
        "Kab. Jombang"
      ]
    },
    "Z": {
      "province": "jawa-barat",
      "areas": [
        "Kab. Garut",
        "Kab. Sumedang",
        "Kota Tasikmalaya",
        "Kab. Tasikmalaya",
        "Kab. Ciamis",
        "Kota Banjar",
        "Kab. Pangandaran"
      ]
    },
    "AA": {
      "province": "jawa-tengah",
      "areas": [
        "Kota Magelang",
        "Kab. Magelang",
        "Kab. Purworejo",
        "Kab. Kebumen",
        "Kab. Temanggung",
        "Kab. Wonosobo"
      ]
    },
    "AB": {
      "province": "diy-yogyakarta",
      "areas": [
        "Kota Yogyakarta",
        "Kab. Bantul",
        "Kab. Gunung Kidul",
        "Kab. Sleman",
        "Kab. Kulon Progo"
      ]
    },
    "AD": {
      "province": "jawa-tengah",
      "areas": [
        "Kota Surakarta",
        "Kab. Sukoharjo",
        "Kab. Boyolali",
        "Kab. Sragen",
        "Kab. Karanganyar",
        "Kab. Wonogiri",
        "Kab. Klaten"
      ]
    },
    "AE": {
      "province": "jawa-timur",
      "areas": [
        "Kota Madiun",
        "Kab. Madiun",
        "Kab. Ngawi",
        "Kab. Magetan",
        "Kab. Ponorogo",
        "Kab. Pacitan"
      ]
    },
    "AG": {
      "province": "jawa-timur",
      "areas": [
        "Kota Kediri",
        "Kab. Kediri/Pare",
        "Kab. Blitar",
        "Kab. Tulungagung",
        "Kab. Nganjuk",
        "Kab. Trenggalek"
      ]
    },
    "BA": {
      "province": "sumatera-barat",
      "areas": [
        "Kota Padang",
        "Kota Bukit Tinggi",
        "Kota Pandang Panjang",
        "Kota Pariaman",
        "Kota Payakumbuh",
        "Kota Sawahlunto",
        "Kota Solok",
        "Kab. Agam",
        "Kab. Dharmasraya",
        "Kab. Limapuluhkota",
        "Kab. Kep. Mentawai",
        "Kab. Padang Pariaman",
        "Kab. Pasaman",
        "Kab. Pasaman Barat",
        "Kab. Pesisir Selatan",
        "Kab. Sawah lunto Sijunjung",
        "Kab. Solok",
        "Kab. Solok Selatan",
        "Kab. Tanah Datar"
      ]
    },
    "BB": {
      "province": "sumatera-utara",
      "areas": [
        "Kab. Tapanuli Utara",
        "Kab. Tapanuli Tengah",
        "Kota Sibolga",
        "Kab. Tapanuli Selatan",
        "Kab. Dairi",
        "Kab. Nias",
        "Kab. Humbang Hasundutan",
        "Kab. Samosir",
        "Kab. Toba Samosir",
        "Kota Padang Sidempuan",
        "Kab. Paluta",
        "Kab. Palas",
        "Kab. Mandailing Natal",
        "Kota Gunung Sitoli",
        "Kab. Nias Barat",
        "Kab. Nias Utara",
        "Kab. Nias Selatan",
        "Kab. Sidikalang",
        "Kab. Pakpak Barat"
      ]
    },
    "BD": {
      "province": "bengkulu",
      "areas": [
        "Kota Bengkulu",
        "Kab. Bengkulu Utara",
        "Kab. Bengkulu Selatan",
        "Kab. Rejang Lebong",
        "Kab. Kaur",
        "Kab. Kepahiang",
        "Kab. Muko-Muko",
        "Kab. Lebong",
        "Kab. Seluma",
        "Kab. Bengkulu Tengah"
      ]
    },
    "BE": {
      "province": "lampung",
      "areas": [
        "Kota Bandar Lampung",
        "Kota Metro",
        "Kab. Lampung Selatan",
        "Kab. Lampung Tengah",
        "Kab. Lampung Utara",
        "Kab. Lampung Barat",
        "Kab. Lampung Timur",
        "Kab. Tanggamus",
        "Kab. Tulang Bawang"
      ]
    },
    "BG": {
      "province": "sumatera-selatan",
      "areas": [
        "Kota Palembang",
        "Kota Lubuk Linggau",
        "Kota Pagar Alam",
        "Kota Prabumulih",
        "Kab. Banyuasin",
        "Kab. Lahat",
        "Kab. Empat Lawang",
        "Kab. Muara Enim",
        "Kab. Musi Banyuasin",
        "Kab. Musi Rawas",
        "Kab. Musi Rawas Utara",
        "Kab. Ogan Ilir",
        "Kab. Ogan Komering Ilir",
        "Kab. Ogan Komering Ulu",
        "Kab. OKU Selatan",
        "Kab. OKU Timur",
        "Kab. Penukal Abab Lematang Ilir"
      ]
    },
    "BH": {
      "province": "jambi",
      "areas": [
        "Kota Jambi",
        "Kota Sungai Penuh",
        "Kab. Batanghari",
        "Kab. Bungo",
        "Kab. Tebo",
        "Kab. Kerinci",
        "Kab. Tanjung Jabung Barat",
        "Kab. Tanjung Jabung Timur",
        "Kab. Sarolangun",
        "Kab. Merangin",
        "Kab. Muaro Jambi"
      ]
    },
    "BK": {
      "province": "sumatera-utara",
      "areas": [
        "Kota Medan",
        "Kab. Deli Serdang",
        "Kota Tebing Tinggi",
        "Kab. Langkat",
        "Kota Binjai",
        "Kab. Simalungun",
        "Kota Pematang Siantar",
        "Kab. Tanah Karo",
        "Kab. Asahan",
        "Kab. Labuhan Batu",
        "Kab. Serdang Begadai",
        "Kab. Batubara",
        "Kota Tanjung Balai",
        "Kab. Labuhan Batu Utara",
        "Kab. Labuhan Batu Selatan"
      ]
    },
    "BL": {
      "province": "aceh",
      "areas": [
        "Kota Banda Aceh",
        "Kota Subulussalam",
        "Kota Langsa",
        "Kota Lhokseumawe",
        "Kota Sabang",
        "Kab. Aceh Barat",
        "Kab. Aceh Barat Daya",
        "Kab. Aceh Besar",
        "Kab. Aceh Jaya",
        "Kab. Aceh Selatan",
        "Kab. Aceh Singkil",
        "Kab. Aceh Tamiang",
        "Kab. Aceh Tengah",
        "Kab. Aceh Tenggara",
        "Kab. Aceh Timur",
        "Kab. Aceh Utara",
        "Kab. Bener Meriah",
        "Kab. Bireun",
        "Kab. Gayo Lues",
        "Kab. Nagan Raya",
        "Kab. Pidie",
        "Kab. Pidie Jaya",
        "Kab. Simeulue"
      ]
    },
    "BM": {
      "province": "riau",
      "areas": [
        "Kota Pekanbaru",
        "Kab. Indragiri Hulu",
        "Kab. Indragiri Hilir",
        "Kab. Kampar",
        "Kab. Bengkalis",
        "Kota Dumai",
        "Kab. Siak",
        "Kab. Rokan Hulu",
        "Kab. Rokan Hilir",
        "Kab. Pelalawan",
        "Kab. Kuantan Singingi",
        "Kab. Kep Meranti"
      ]
    },
    "BN": {
      "province": "kepulauan-bangka-belitung",
      "areas": [
        "Kota Pangkalpinang",
        "Kab. Bangka",
        "Kab. Belitung",
        "Kab. Bangka Barat",
        "Kab. Bangka Selatan",
        "Kab. Bangka Tengah",
        "Kab. Belitung Timur"
      ]
    },
    "BP": {
      "province": "kepulauan-riau",
      "areas": [
        "Kab. Karimun",
        "Kab. Bintan (Kep Riau)",
        "Kab. Natuna",
        "Kab. Lingga",
        "Kota Batam"
      ]
    },
    "DA": {
      "province": "kalimantan-selatan",
      "areas": [
        "Kota Banjarmasin",
        "Kota Banjar Baru",
        "Kab. Balangan",
        "Kab. Banjar",
        "Kab. Barito Kuala",
        "Kab. Hulu Sungai Utara",
        "Kab. Hulu Sungai Selatan",
        "Kab. Hulu Sungai Tengah",
        "Kab. Kotabaru",
        "Kab. Tabalong",
        "Kab. Tanah Bumbu",
        "Kab. Tanah Laut",
        "Kab. Tapin"
      ]
    },
    "DB": {
      "province": "sulawesi-utara",
      "areas": [
        "Kota Manado",
        "Kota Kotamobagu",
        "Kota Bitung",
        "Kota Tomohon",
        "Kab. Bolaang Mongondow",
        "Kab. Bolaang Mongondow Utara",
        "Kab. Bolaang Mongondow Timur",
        "Kab. Bolaang Mongondow Selatan",
        "Kab. Minahasa",
        "Kab. Minahasa Tenggara",
        "Kab. Minahasa Selatan",
        "Kab. Minahsa Utara"
      ]
    },
    "DC": {
      "province": "sulawesi-barat",
      "areas": [
        "Kab. Majene",
        "Kab. Mamuju",
        "Kab. Polewali Mandar",
        "Kab. Mamasa",
        "Kab. Mamuju Utara",
        "Kab. Mamuju Tengah"
      ]
    },
    "DD": {
      "province": "sulawesi-selatan",
      "areas": [
        "Kota Makassar",
        "Kab. Gowa",
        "Kab. Takalar",
        "Kab. Maros",
        "Kab. Pangkajene Kepulauan",
        "Kab. Bantaeng",
        "Kab. Jeneponto",
        "Kab. Bulukumba",
        "Kab. Selayar"
      ]
    },
    "DE": {
      "province": "maluku",
      "areas": [
        "Kota Ambon",
        "Kota Tual",
        "Kab. Buru",
        "Kab. Kepulauan Aru",
        "Kab. Seram Bagian Barat",
        "Kab. Seram Bagian Timur",
        "Kab. Maluku Tengah",
        "Kab. Maluku Tenggara"
      ]
    },
    "DG": {
      "province": "maluku-utara",
      "areas": [
        "Kota Ternate",
        "Kota Tidore",
        "Kab. Halmahera Utara",
        "Kab. Halmahera Barat",
        "Kab. Halmahera Selatan",
        "Kab. Halmahera Tengah",
        "Kab. Halmahera Timur",
        "Kab. Pulau Morotai",
        "Kab. Kepulauan Sula",
        "Kab. Pulau Taliabu"
      ]
    },
    "DH": {
      "province": "nusa-tenggara-timur",
      "areas": [
        "Kota Kupang",
        "Kab. Timor Tengah Selatan",
        "Kab. Timor Tengah Utara",
        "Kab. Belu",
        "Kab. Kupang",
        "Kab. Sabu Raijua",
        "Kab. Rote Ndao",
        "Kab. Malaka"
      ]
    },
    "DK": {
      "province": "bali",
      "areas": [
        "Kota Denpasar",
        "Kab. Badung",
        "Kab. Buleleng",
        "Kab. Tabanan",
        "Kab. Gianyar",
        "Kab. Klungkung",
        "Kab. Bangli"
      ]
    },
    "DL": {
      "province": "sulawesi-utara",
      "areas": [
        "Kab. Sangie Talaud",
        "Kab. Kep. Talaud",
        "Kab. Kep. Siau Tagulandang Biaro"
      ]
    },
    "DM": {
      "province": "gorontalo",
      "areas": [
        "Kota Gorontalo",
        "Kab. Gorontalo",
        "Kab. Boalemo",
        "Kab. Pohuwato",
        "Kab. Bone Bolango",
        "Kab. Gorontalo Utara"
      ]
    },
    "DN": {
      "province": "sulawesi-tengah",
      "areas": [
        "Kota Palu",
        "Kab. Banggai",
        "Kab. Banggai Kepulauan",
        "Kab. Buol",
        "Kab. Donggala",
        "Kab. Morowali",
        "Kab. Parigi Moutong",
        "Kab. Poso",
        "Kab. Tojo Una-Una",
        "Kab. Toli-Toli",
        "Kab. Sigi",
        "Kab. Banggai Laut"
      ]
    },
    "DP": {
      "province": "sulawesi-selatan",
      "areas": [
        "Kota Pare-Pare",
        "Kab. Barru",
        "Kab. Sidrap",
        "Kab. Pinrang",
        "Kab. Palopo",
        "Kab. Luwu",
        "Kab. Luwu Timur",
        "Kab. Luwu Utara",
        "Kab. Tana Toraja",
        "Kab. Enrekang",
        "Kab. Toraja Utara"
      ]
    },
    "DR": {
      "province": "nusa-tenggara-barat",
      "areas": [
        "Kota Mataram",
        "Kab. Lombok Barat",
        "Kab. Lombok Tengah",
        "Kab. Lombok Timur",
        "Kab. Lombok Utara"
      ]
    },
    "DT": {
      "province": "sulawesi-tenggara",
      "areas": [
        "Kota Kendari",
        "Kota Bau-Bau",
        "Kab. Bombana",
        "Kab. Buton",
        "Kab. Konawe",
        "Kab. Kolaka",
        "Kab. Kolaka Utara",
        "Kab. Konawe Selatan",
        "Kab. Muna",
        "Kab. Wakatobi",
        "Kab. Konawe Utara",
        "Kab. Buton Utara",
        "Kab. Kolaka Timur"
      ],
      "corrected": {
        "judul": "Sulawesi Tengah",
        "isi": "Sulawesi Tenggara"
      }
    },
    "DW": {
      "province": "sulawesi-selatan",
      "areas": [
        "Kab. Bone",
        "Kab. Wajo",
        "Kab. Sopeng",
        "Kab. Sinjai",
        "Kab. Watampone"
      ]
    },
    "EA": {
      "province": "nusa-tenggara-barat",
      "areas": [
        "Kota Bima",
        "Kab. Bima",
        "Kab. Sumbawa",
        "Kab. Sumbawa Barat",
        "Kab. Dompu"
      ]
    },
    "EB": {
      "province": "nusa-tenggara-timur",
      "areas": [
        "Kab. Ende",
        "Kab. Sikka",
        "Kab. Flores Timur",
        "Kab. Ngada",
        "Kab. Manggarai",
        "Kab. Alor",
        "Kab. Lembata",
        "Kab. Manggarai Barat",
        "Kab. Nagekeo",
        "Kab. Manggarai Timur"
      ]
    },
    "ED": {
      "province": "nusa-tenggara-timur",
      "areas": [
        "Kab. Sumba Timur",
        "Kab. Sumba Barat",
        "Kab. Sumba Barat Daya",
        "Kab. Sumba Tengah"
      ]
    },
    "KB": {
      "province": "kalimantan-barat",
      "areas": [
        "Kota Pontianak",
        "Kab. Pontianak",
        "Kab. Sambas",
        "Kab. Sanggau",
        "Kab. Sintang",
        "Kab. Kapuas Hulu",
        "Kab. Ketapang",
        "Kab. Kubu Raya",
        "Kota Singkawang",
        "Kab. Bengkayang",
        "Kab. Landak",
        "Kab. Sekadau",
        "Kab. Melawi",
        "Kab. Kayong Utara"
      ]
    },
    "KH": {
      "province": "kalimantan-tengah",
      "areas": [
        "Kota Palangkaraya",
        "Kab. Barito Selatan",
        "Kab. Barito Timur",
        "Kab. Barito Utara",
        "Kab. Gunung Mas",
        "Kab. Kapuas",
        "Kab. Katingan",
        "Kab. Kotawaringin Barat",
        "Kab. Kotawaringin Timur"
      ]
    },
    "KT": {
      "province": "kalimantan-timur",
      "areas": [
        "Kota Balikpapan",
        "Kota Samarinda",
        "Kab. Kutai Kartanegara",
        "Kab. Kutai Timur",
        "Kab. Berau",
        "Kab. Kutai Barat",
        "Kab. Mahakam Ulu",
        "Kota Bontang",
        "Kab. Paser Penajam Utara",
        "Kab. Paser"
      ]
    },
    "KU": {
      "province": "kalimantan-utara",
      "areas": [
        "Kota Tarakan",
        "Kab. Nunukan",
        "Kab. Bulungan",
        "Kab. Malinau",
        "Kab. Tana Tidung"
      ]
    },
    "PA": {
      "province": "papua",
      "areas": [
        "Kab. Jayapura",
        "Kota Jayapura",
        "Kab. Jayawijaya",
        "Kab. Biak Numfor",
        "Kab. Merauke",
        "Kab. Paniai",
        "Kab. Yapen Waropen",
        "Kab. Tolikara",
        "Kab. Mimika",
        "Kab. Yahukimo",
        "Kab. Nabire",
        "Kab. Mappi",
        "Kab. Boven Digoel",
        "Kab. Asmat",
        "Kab. Sarmi",
        "Kab. Mamberamo Raya",
        "Kab. Waropen",
        "Kab. Keerom",
        "Kab. Pegunungan Bintang",
        "Kab. Puncak Jaya",
        "Kab. Supiori",
        "Kab. Mamberamo Tengah",
        "Kab. Yalimo",
        "Kab. Lanny Jaya",
        "Kab. Nduga",
        "Kab. Puncak",
        "Kab. Dogiyai",
        "Kab. Deiyai",
        "Kab. Intan Jaya"
      ]
    },
    "PB": {
      "province": "papua-barat",
      "areas": [
        "Kab. Manokwari",
        "Kab. Teluk Bintuni",
        "Kab. Teluk Wondama",
        "Kota Sorong",
        "Kab. Sorong",
        "Kab. Sorong Selatan",
        "Kab. Kep. Raja Ampat",
        "Kab. Fak-Fak",
        "Kab. Kaimana",
        "Kab. Tambrauw",
        "Kab. Maybrat",
        "Kab. Manokwari Selatan",
        "Kab. Pegunungan Arfak"
      ]
    },
    "PG": {
      "province": "papua-pegunungan",
      "areas": [],
      "note": "Korlantas Polri (kode wilayah pemekaran Papua), belum tercantum di halaman TNKB samsat.info",
      "extra": true
    },
    "PS": {
      "province": "papua-selatan",
      "areas": [],
      "note": "Korlantas Polri (kode wilayah pemekaran Papua), belum tercantum di halaman TNKB samsat.info",
      "extra": true
    },
    "PT": {
      "province": "papua-tengah",
      "areas": [],
      "note": "Korlantas Polri (kode wilayah pemekaran Papua), belum tercantum di halaman TNKB samsat.info",
      "extra": true
    },
    "PY": {
      "province": "papua-barat-daya",
      "areas": [],
      "note": "Korlantas Polri (kode wilayah pemekaran Papua), belum tercantum di halaman TNKB samsat.info",
      "extra": true
    }
  },
  "details": {
    "jawa-tengah": {
      "title": "Cara Cek Pajak Kendaraan Bermotor E-Samsat Online Jawa Tengah (Jateng)",
      "intro": "Masyarakat di Provinsi Jawa Tengah seringkali mengalami kebingungan ketika ingin mengecek besaran pajak kendaraan mereka. Hal ini disebabkan oleh banyaknya informasi yang beredar, termasuk yang tidak valid , mengenai cara pengecekan pajak kendaraan. Untuk memastikan keamanan dan keakuratan informasi, penting untuk mengetahui cara yang benar dalam mengecek pajak kendaraan di Jawa Tengah.",
      "statement": "Pengecekan Pajak Kendaraan pada Provinsi ini hanya dapat dilakukan melalui Aplikasi resmi yang dikembangkan oleh Pemerintah Provinsi Jawa Tengah, yaitu New Sakpole dan Aplikasi resmi yang dikembangkan oleh Korlantas Polri yaitu Signal . Menggunakan aplikasi atau melalui website di luar dua aplikasi ini dapat berisiko, termasuk kekhawatiran adanya kemungkinan terkena penipuan (scam).",
      "apps": [
        {
          "name": "New Sakpole",
          "description": "Aplikasi New Sakpole adalah aplikasi resmi yang dikembangkan oleh Pemerintah Provinsi Jawa Tengah untuk memudahkan masyarakat dalam mengakses informasi terkait pajak kendaraan. Berikut adalah langkah-langkah untuk mengecek pajak kendaraan melalui aplikasi ini:",
          "steps": [
            {
              "title": "Unduh Aplikasi",
              "description": "Pastikan Anda mengunduh aplikasi New Sakpole dari sumber resmi, seperti Google Play Store untuk pengguna Android atau App Store untuk pengguna iOS.",
              "links": [
                {
                  "url": "https://play.google.com/store/apps/details?id=com.jatengprov.bapenda.newsakpole",
                  "label": "Google Play"
                }
              ]
            },
            {
              "title": "Cek Pajak",
              "description": "Setelah berhasil masuk, Anda dapat langsung mengecek besaran pajak kendaraan dengan memilih fitur menu Cek Pajak, lalu masukkan nomor polisi kendaraan Anda.",
              "links": []
            }
          ],
          "links": [
            {
              "url": "https://play.google.com/store/apps/details?id=com.jatengprov.bapenda.newsakpole",
              "label": "Google Play"
            }
          ]
        },
        {
          "name": "Signal (Samsat Digital Nasional)",
          "description": "Aplikasi Signal juga merupakan aplikasi resmi, dikembangkan oleh Korlantas Polri yang dapat digunakan untuk mengecek pajak kendaraan. Berikut adalah langkah-langkahnya:",
          "steps": [
            {
              "title": "Unduh Aplikasi",
              "description": "Sama seperti New Sakpole, pastikan Anda mengunduh aplikasi Signal dari sumber resmi.",
              "links": [
                {
                  "url": "https://play.google.com/store/apps/details?id=app.signal.id",
                  "label": "Google Play"
                },
                {
                  "url": "https://apps.apple.com/id/app/signal-samsat-digital-nasional/id1587653489",
                  "label": "App Store"
                }
              ]
            },
            {
              "title": "Registrasi",
              "description": "Untuk Registrasi dibutuhkan KTP Asli dan Verifikasi biometric wajah. Masukan data-data pribadi seperti NIK, Nama sesuai KTP, alamat email, nomor HP, dan kata sandi.",
              "links": []
            },
            {
              "title": "Tambah Kendaraan",
              "description": "Buka aplikasi SIGNAL: Pada halaman utama, klik Tambah Kendaraan Bermotor. Masukkan nomor plat kendaraan kamu dan klik Lanjut.",
              "links": []
            },
            {
              "title": "Cek Pajak",
              "description": "Klik Pendaftaran Pengesahan STNK, pilih NRKB, dan klik Lanjut. Jika ada tagihan, akan muncul di layar smartphone kamu beserta rinciannya.",
              "links": []
            }
          ],
          "links": [
            {
              "url": "https://play.google.com/store/apps/details?id=app.signal.id",
              "label": "Google Play"
            },
            {
              "url": "https://apps.apple.com/id/app/signal-samsat-digital-nasional/id1587653489",
              "label": "App Store"
            }
          ]
        }
      ],
      "coveredAreas": [
        "Semarang",
        "Brebes",
        "Cilacap",
        "Banyumas",
        "Tegal",
        "Pemalang",
        "Grobogan",
        "Kebumen",
        "Pati",
        "Magelang",
        "Klaten",
        "Demak",
        "Jepara",
        "Boyolali",
        "Kendal",
        "Banjarnegara",
        "Wonogiri",
        "Purbalingga",
        "Pekalongan",
        "Sragen"
      ],
      "links": [
        {
          "url": "https://play.google.com/store/apps/details?id=com.jatengprov.bapenda.newsakpole",
          "label": "Google Play"
        },
        {
          "url": "https://play.google.com/store/apps/details?id=app.signal.id",
          "label": "Google Play"
        },
        {
          "url": "https://apps.apple.com/id/app/signal-samsat-digital-nasional/id1587653489",
          "label": "App Store"
        }
      ],
      "url": "https://samsat.info/cek-pajak-kendaraan-bermotor-e-samsat-online-jawa-tengah-new-sakpole-jateng"
    },
    "kalimantan-selatan": {
      "title": "Cara Cek Pajak Kendaraan Bermotor Online Kalimantan Selatan (Kalsel)",
      "intro": "Masyarakat di Provinsi Kalimantan Selatan (Kalsel) seringkali mengalami kebingungan ketika ingin mengecek besaran pajak kendaraan mereka. Hal ini disebabkan oleh banyaknya informasi yang beredar, termasuk yang tidak valid , mengenai cara pengecekan pajak kendaraan. Untuk memastikan keamanan dan keakuratan informasi, penting untuk mengetahui cara yang benar dalam mengecek pajak kendaraan di Kalimantan Selatan.",
      "statement": "Pengecekan Pajak Kendaraan pada Provinsi ini hanya dapat dilakukan melalui Aplikasi resmi yang dikembangkan oleh Pemerintah Provinsi Kalimantan Selatan, yaitu Pajak Banua dan Aplikasi resmi yang dikembangkan oleh Korlantas Polri yaitu Signal . Menggunakan aplikasi atau melalui website di luar dua aplikasi ini dapat berisiko, termasuk kekhawatiran adanya kemungkinan terkena penipuan (scam).",
      "apps": [
        {
          "name": "Pajak Banua",
          "description": "Aplikasi Pajak Banua adalah aplikasi resmi yang dikembangkan oleh Pemerintah Provinsi Kalimantan Selatan untuk memudahkan masyarakat dalam mengakses informasi terkait pajak kendaraan. Berikut adalah langkah-langkah untuk mengecek pajak kendaraan melalui aplikasi ini:",
          "steps": [
            {
              "title": "Unduh Aplikasi",
              "description": "Pastikan Anda mengunduh aplikasi Pajak Banua dari sumber resmi, seperti Google Play Store untuk pengguna Android atau App Store untuk pengguna iOS.",
              "links": [
                {
                  "url": "https://play.google.com/store/apps/details?id=com.bakeudaprovkalsel.info_pajak&hl=id",
                  "label": "Google Play"
                }
              ]
            },
            {
              "title": "Cek Pajak",
              "description": "Setelah berhasil masuk, Anda dapat langsung mengecek besaran pajak kendaraan dengan memilih fitur menu Info Pajak, lalu masukkan nomor polisi kendaraan Anda.",
              "links": []
            }
          ],
          "links": [
            {
              "url": "https://play.google.com/store/apps/details?id=com.bakeudaprovkalsel.info_pajak&hl=id",
              "label": "Google Play"
            }
          ]
        },
        {
          "name": "Signal (Samsat Digital Nasional)",
          "description": "Aplikasi Signal juga merupakan aplikasi resmi, dikembangkan oleh Korlantas Polri yang dapat digunakan untuk mengecek pajak kendaraan. Berikut adalah langkah-langkahnya:",
          "steps": [
            {
              "title": "Unduh Aplikasi",
              "description": "Sama seperti Pajak Banua, pastikan Anda mengunduh aplikasi Signal dari sumber resmi.",
              "links": [
                {
                  "url": "https://play.google.com/store/apps/details?id=app.signal.id",
                  "label": "Google Play"
                },
                {
                  "url": "https://apps.apple.com/id/app/signal-samsat-digital-nasional/id1587653489",
                  "label": "App Store"
                }
              ]
            },
            {
              "title": "Registrasi",
              "description": "Untuk Registrasi dibutuhkan KTP Asli dan Verifikasi biometric wajah. Masukan data-data pribadi seperti NIK, Nama sesuai KTP, alamat email, nomor HP, dan kata sandi.",
              "links": []
            },
            {
              "title": "Tambah Kendaraan",
              "description": "Buka aplikasi SIGNAL: Pada halaman utama, klik Tambah Kendaraan Bermotor. Masukkan nomor plat kendaraan kamu dan klik Lanjut.",
              "links": []
            },
            {
              "title": "Cek Pajak",
              "description": "Klik Pendaftaran Pengesahan STNK, pilih NRKB, dan klik Lanjut. Jika ada tagihan, akan muncul di layar smartphone kamu beserta rinciannya.",
              "links": []
            }
          ],
          "links": [
            {
              "url": "https://play.google.com/store/apps/details?id=app.signal.id",
              "label": "Google Play"
            },
            {
              "url": "https://apps.apple.com/id/app/signal-samsat-digital-nasional/id1587653489",
              "label": "App Store"
            }
          ]
        }
      ],
      "coveredAreas": [
        "Banjarmasin",
        "Banjar",
        "Tanah Laut",
        "Kota Baru",
        "Tanah Bumbu",
        "Barito Kuala",
        "Banjar Baru",
        "Hulu Sungai Tengah",
        "Tabalong",
        "Hulu Sungai Selatan",
        "Hulu Sungai Utara",
        "Tapin",
        "Balangan"
      ],
      "links": [
        {
          "url": "https://play.google.com/store/apps/details?id=com.bakeudaprovkalsel.info_pajak&hl=id",
          "label": "Google Play"
        },
        {
          "url": "https://play.google.com/store/apps/details?id=app.signal.id",
          "label": "Google Play"
        },
        {
          "url": "https://apps.apple.com/id/app/signal-samsat-digital-nasional/id1587653489",
          "label": "App Store"
        }
      ],
      "url": "https://samsat.info/cek-pajak-kendaraan-bermotor-online-kalimantan-selatan-kalsel"
    },
    "sulawesi-selatan": {
      "title": "Cara Cek Pajak Kendaraan Bermotor E-Samsat Online Sulawesi Selatan (Sulsel)",
      "intro": "Masyarakat di Provinsi Sulawesi Selatan (Sulsel) seringkali mengalami kebingungan ketika ingin mengecek besaran pajak kendaraan mereka. Hal ini disebabkan oleh banyaknya informasi yang beredar, termasuk yang tidak valid , mengenai cara pengecekan pajak kendaraan. Untuk memastikan keamanan dan keakuratan informasi, penting untuk mengetahui cara yang benar dalam mengecek pajak kendaraan di Sulawesi Selatan.",
      "statement": "Pengecekan Pajak Kendaraan pada Provinsi ini hanya dapat dilakukan melalui Aplikasi resmi yang dikembangkan oleh Pemerintah Provinsi Sulawesi Selatan, yaitu Basul Mobile dan Aplikasi resmi yang dikembangkan oleh Korlantas Polri yaitu Signal . Menggunakan aplikasi atau melalui website di luar dua aplikasi ini dapat berisiko, termasuk kekhawatiran adanya kemungkinan terkena penipuan (scam).",
      "apps": [
        {
          "name": "Bapenda Sulsel Mobile",
          "description": "Aplikasi Basul Mobile adalah aplikasi resmi yang dikembangkan oleh Pemerintah Provinsi Sulawesi Selatan untuk memudahkan masyarakat dalam mengakses informasi terkait pajak kendaraan. Berikut adalah langkah-langkah untuk mengecek pajak kendaraan melalui aplikasi ini:",
          "steps": [
            {
              "title": "Unduh Aplikasi",
              "description": "Pastikan Anda mengunduh aplikasi Bapenda Sulsel Mobile dari sumber resmi, seperti Google Play Store untuk pengguna Android atau App Store untuk pengguna iOS.",
              "links": [
                {
                  "url": "https://play.google.com/store/apps/details?id=com.bapendamobilets",
                  "label": "Google Play"
                },
                {
                  "url": "https://apps.apple.com/id/app/bapenda-sulsel-mobile/id1645494979",
                  "label": "App Store"
                }
              ]
            },
            {
              "title": "Cek Pajak",
              "description": "Setelah berhasil masuk, Anda dapat langsung mengecek besaran pajak kendaraan dengan memilih fitur menu Cek Pajak, lalu masukkan nomor polisi kendaraan Anda.",
              "links": []
            }
          ],
          "links": [
            {
              "url": "https://play.google.com/store/apps/details?id=com.bapendamobilets",
              "label": "Google Play"
            },
            {
              "url": "https://apps.apple.com/id/app/bapenda-sulsel-mobile/id1645494979",
              "label": "App Store"
            }
          ]
        },
        {
          "name": "Signal (Samsat Digital Nasional)",
          "description": "Aplikasi Signal juga merupakan aplikasi resmi, dikembangkan oleh Korlantas Polri yang dapat digunakan untuk mengecek pajak kendaraan. Berikut adalah langkah-langkahnya:",
          "steps": [
            {
              "title": "Unduh Aplikasi",
              "description": "Sama seperti Basul Mobile, pastikan Anda mengunduh aplikasi Signal dari sumber resmi.",
              "links": [
                {
                  "url": "https://play.google.com/store/apps/details?id=app.signal.id",
                  "label": "Google Play"
                },
                {
                  "url": "https://apps.apple.com/id/app/signal-samsat-digital-nasional/id1587653489",
                  "label": "App Store"
                }
              ]
            },
            {
              "title": "Registrasi",
              "description": "Untuk Registrasi dibutuhkan KTP Asli dan Verifikasi biometric wajah. Masukan data-data pribadi seperti NIK, Nama sesuai KTP, alamat email, nomor HP, dan kata sandi.",
              "links": []
            },
            {
              "title": "Tambah Kendaraan",
              "description": "Buka aplikasi SIGNAL: Pada halaman utama, klik Tambah Kendaraan Bermotor. Masukkan nomor plat kendaraan kamu dan klik Lanjut.",
              "links": []
            },
            {
              "title": "Cek Pajak",
              "description": "Klik Pendaftaran Pengesahan STNK, pilih NRKB, dan klik Lanjut. Jika ada tagihan, akan muncul di layar smartphone kamu beserta rinciannya.",
              "links": []
            }
          ],
          "links": [
            {
              "url": "https://play.google.com/store/apps/details?id=app.signal.id",
              "label": "Google Play"
            },
            {
              "url": "https://apps.apple.com/id/app/signal-samsat-digital-nasional/id1587653489",
              "label": "App Store"
            }
          ]
        }
      ],
      "coveredAreas": [
        "Makassar",
        "Bone",
        "Gowa",
        "Bulukumba",
        "Pinrang",
        "Jeneponto",
        "Maros",
        "Wajo",
        "Luwu",
        "Pangkajene",
        "Luwu Utara",
        "Sindereng Rappang",
        "Takalar",
        "Luwu Timur",
        "Tana Toraja",
        "Toraja Utara",
        "Sinjai",
        "Soppeng",
        "Enrekang",
        "Bantaeng",
        "Palopo",
        "Barru",
        "Parepare",
        "Kepulauan Selayar"
      ],
      "links": [
        {
          "url": "https://play.google.com/store/apps/details?id=com.bapendamobilets",
          "label": "Google Play"
        },
        {
          "url": "https://apps.apple.com/id/app/bapenda-sulsel-mobile/id1645494979",
          "label": "App Store"
        },
        {
          "url": "https://play.google.com/store/apps/details?id=app.signal.id",
          "label": "Google Play"
        },
        {
          "url": "https://apps.apple.com/id/app/signal-samsat-digital-nasional/id1587653489",
          "label": "App Store"
        }
      ],
      "url": "https://samsat.info/cek-pajak-kendaraan-bermotor-e-samsat-online-sulawesi-selatan-basul-mobile-sulsel"
    }
  }
};
