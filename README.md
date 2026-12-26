# samsat-scraper

Scraper data [samsat.info](https://samsat.info/cek-pajak-kendaraan-bermotor-online) + bot Telegram cek pajak kendaraan bermotor (PKB/SWDKLLJ).

Semua tanpa dependency (cuma modul bawaan Node.js 18+), tanpa `.env` / `process.env`.

```
samsat-scraper/
├── scraper.js       alat scrape (sumber) -> menulis 1 file data
├── samsat-data.js   HASIL SCRAPE (1 file JS, isi lengkap)
├── samsat.js        bot Telegram (1 file, baca samsat-data.js)
├── cache/           cache HTML halaman samsat.info (fallback bila situs diblokir)
└── .gitignore
```

## 1. Scraper

```bash
node scraper.js                # scrape semua -> samsat-data.js (live)
node scraper.js --out hasil.js # tulis ke file lain
node scraper.js --json         # sekalian tulis samsat-data.json
node scraper.js resign         # hitung ulang kunci integritas setelah ganti Creator/Saluran
node scraper.js --help
```

Yang di-scrape:

| Sumber (samsat.info) | Isi |
| --- | --- |
| `/cek-pajak-kendaraan-bermotor-online` | 7 pulau, 38 provinsi: nama, singkatan, logo, wilayah plat, link situs resmi / halaman detail |
| `/daftar-lengkap-kode-plat-nomor-polisi-kendaraan-daerah-di-indonesia` | 57 kode plat + lingkup wilayah (kota/kabupaten) |
| 3 halaman detail internal (Jateng, Kalsel, Sulsel) | panduan aplikasi resmi, langkah-langkah, link Play Store/App Store, wilayah tercakup |

Detail hasil (`samsat-data.js`): `meta`, `regions`, `provinces`, `plates` (kode -> provinsi), `plateScopes` (kode -> daftar wilayah), `details` (panduan 3 provinsi).

Catatan:
- Halaman TNKB & detail kadang menolak akses langsung (`403 Restricted`), jadi scraper fetch langsung dulu (halaman direktori jalan langsung) lalu fallback ke reader publik `r.jina.ai`, terakhir ke cache HTML (`cache/`).
- Halaman TNKB samsat.info salah menulis judul `DT` sebagai "Sulawesi Tengah"; isinya Kendari/Konawe sehingga scraper mengoreksi `DT -> Sulawesi Tenggara` (dicatat di `plateScopes.DT.corrected`).
- Kode wilayah baru pemekaran Papua (`PG, PS, PT, PY`) belum ada di halaman TNKB; ditambahkan dari Korlantas Polri untuk routing nopol (`plateScopes.*.extra = true`).

## 2. Bot Telegram

```bash
# isi CONFIG.BOT_TOKEN di bagian atas samsat.js dulu (token dari @BotFather)
node samsat.js
```

CLI tanpa Telegram:

```bash
node samsat.js cek "BM 1234 AB"           # JSON envelope (time/status/result)
node samsat.js cek "BL 1234 AB" 12345 1101010101010001  # [5 digit rangka] [NIK]
node samsat.js pulau | provinsi | menu | help
```

Fitur bot:
- Kirim nopol (mis. `BM 1234 AB`) -> provinsi dikenali dari kode plat -> query endpoint resmi provinsi (11 provinsi live: Riau, Sumut, Kaltim, Kepri, Sumbar, Aceh, Sumsel, Jambi, Banten, Sultra, DIY).
- Menu: 🏝 pilih pulau -> provinsi -> info lengkap; 🔠 kode plat; ℹ️ bantuan.
- Provinsi yang situsnya tidak bisa dicek otomatis (captcha/Turnstile/Cloudflare/403/down) **dihapus dari bot** — tidak muncul di menu, daftar kode plat, maupun routing nopol. Nopol dengan kode plat provinsi terhapus dibalas pesan jelas "belum didukung bot" + tombol SIGNAL.
- Aceh minta NIK 16 digit + 5 digit rangka; Sumbar, Sumsel & Sultra minta 5 digit/karakter rangka (bot menanyakan bertahap).
- DIY (SAMSAT Sleman) pakai puzzle captcha geser; bot memecahkannya sendiri dari gambar PNG captcha (tanpa browser), lalu mengirim slider yang benar ke `/cek/pages/getpajak`.
- Animasi progress saat menunggu server resmi, tombol inline lengkap, hasil diformat (data kendaraan + rincian pajak) sesuai yang tampil di situs resmi.

## 3. Konfigurasi

Tidak ada `.env`. Cukup edit di bagian atas `samsat.js`:

```js
const CONFIG = {
    BOT_TOKEN: 'ISI_TOKEN_BOT_DISINI',
    ADMIN_IDS: [],
    POLL_TIMEOUT: 25,
    HTTP_TIMEOUT: 20000,
    PROGRESS_DELAY: 420,
    MIN_PROGRESS_MS: 700,
    STATE_TTL_MS: 5 * 60 * 1000,
};
const CREATOR = 'ISI_NAMA_KAMU';
const SALURAN = 'ISI_LINK_SALURAN';
```

Header `Creator:` / `Saluran:` / `Note:` di `scraper.js`, `samsat.js`, dan `samsat-data.js` memakai placeholder `ISI_NAMA_KAMU` / `ISI_LINK_SALURAN` — ganti dengan namamu. Setelah ganti di `scraper.js` / `samsat.js`, jalankan `node scraper.js resign` / `node samsat.js resign` untuk menghitung ulang kunci integritas file (kalau tidak, file menolak jalan: `ctx invalid`).

## 4. Status provinsi

| Status | Jumlah | Arti |
| --- | --- | --- |
| `live` | 11 | Bot bisa cek langsung ke endpoint resmi provinsi |
| dihapus | 27 | Situs tidak bisa diakses/di-scrape otomatis -> dikeluarkan dari bot |

Provinsi live (dipakai bot):

| Provinsi | Kode plat | Endpoint | Data tambahan |
| --- | --- | --- | --- |
| Riau | BM | `bapenda.riau.go.id/api/informasi-pajak-kendaraan` | - |
| Sumatera Utara | BB, BK | `bapenda.sumutprov.go.id/api/pajak/pkb/info-pkb/update` | - |
| Kalimantan Timur | KT | `simpator.kaltimprov.go.id/cari.php` (POST form) | - |
| Kepulauan Riau | BP | `bapenda.kepriprov.go.id/info-pajak` (CSRF) | - |
| Sumatera Barat | BA | `bapenda.sumbarprov.go.id/api/cek-pajak` | 5 digit rangka |
| Aceh | BL | `esamsat.acehprov.go.id/.../infopajak/v1/cdata` | NIK 16 + 5 digit rangka |
| Sumatera Selatan | BG | `ppid-bapenda.sumselprov.go.id/cekpajak` (CSRF) | 5 digit rangka |
| Jambi | BH | `jambisamsat.net/infopkb.php` (POST form) | - |
| Banten | A | `bapendaapps.bantenprov.go.id/api/infopkb/check` | - |
| Sulawesi Tenggara | DT | `bapenda.sultraprov.go.id/api/cek-pajak` | 5 karakter rangka |
| DI Yogyakarta | AB | `samsatsleman.jogjaprov.go.id/cek/pages/getpajak` (CSRF + puzzle captcha dipecahkan bot) | - |

Provinsi dihapus dari bot: DKI Jakarta, Jawa Barat, Jawa Tengah, Jawa Timur, Bali, NTB, NTT, Bengkulu, Lampung, Bangka Belitung, Kalimantan Selatan, Kalimantan Barat, Kalimantan Tengah, Kalimantan Utara, Sulawesi Barat, Sulawesi Selatan, Sulawesi Tengah, Sulawesi Utara, Gorontalo, Maluku, Maluku Utara, Papua, Papua Barat, Papua Barat Daya, Papua Pegunungan, Papua Selatan, Papua Tengah.

Alasan: butuh captcha/Turnstile/reCAPTCHA (Jakarta, Bengkulu, Sulteng, Sulut), Cloudflare challenge (Kaltara, Kalbar, Malut, Babel, Kalteng), server down/maintenance (Bali, NTB, NTT, Gorontalo, Kalsel, Sulsel, Papua), halaman 404/403 (Jatim, Jabar/Sambara, Sulbar, Lampung, Maluku), atau hanya tersedia lewat aplikasi daerah (Jateng, Kalsel, Sulsel).
