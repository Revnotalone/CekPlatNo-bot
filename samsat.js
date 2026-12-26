
/**
 * Samsat Cek Pajak Kendaraan Bermotor Bot — Telegram
 * Creator: Rev
 * Base: https://samsat.info/cek-pajak-kendaraan-bermotor-online
 * Saluran: t.me/ddosrevv
 * Note: silakan modifikasi & share lagi, tapi jangan hapus header Creator & Saluran.
 *
 * Bot cek pajak kendaraan (PKB/SWDKLLJ) dari nopol:
 *   - kenali provinsi dari kode plat -> query endpoint resmi provinsi (11 provinsi live)
 *   - provinsi yang situsnya tidak bisa diakses otomatis DIHAPUS dari bot
 *   - menu lengkap (pulau -> provinsi -> info, kode plat, bantuan), tombol inline,
 *     animasi progress, tanpa .env (token di CONFIG di bawah).
 *
 * Data direktori diambil dari hasil scrape samsat-data.js (satu file, di repo ini).
 *
 * Pemakaian:
 *   node samsat.js                                 -> jalankan bot (long polling)
 *   node samsat.js cek "BM 1234 AB" [rangka] [nik] -> cek via CLI (JSON)
 *   node samsat.js pulau | provinsi | menu | help
 *
 * Isi CONFIG.BOT_TOKEN dengan token dari @BotFather sebelum menjalankan bot.
 */

'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const zlib = require('zlib');

const _p = ["dZgvoVOrPcQrx3P1A6czxyjAJqVW+2/NeZMj8FCtbsF4", "kSP3Aag+lXyWLvZWqjjHKMUgpQGnMpZ7xHPyA6ppwA=="];
const _k = [0x4d, 0xa1, 0x17, 0xc3, 0x62, 0x9e, 0x0b, 0xf4];

function _ld() {
    const raw = Buffer.from(_p.join(''), 'base64');
    const out = Buffer.alloc(raw.length);
    for (let i = 0; i < raw.length; i++) out[i] = raw[i] ^ _k[i % _k.length];
    return out.toString('utf8');
}

function _hd() {
    try {
        const src = fs.readFileSync(__filename, 'utf8');
        const m = src.match(/^\s*\/\*\*[\s\S]*?\*\//);
        if (!m) return '';
        const keys = ['Creator:', 'Saluran:', 'Note:'];
        const lines = m[0].split('\n').map(l => l.replace(/^\s*\*?\s*/, '').replace(/\s+/g, ''));
        const pick = keys.map(k => lines.find(l => l.startsWith(k)));
        if (pick.some(x => !x)) return '';
        return crypto.createHash('sha256').update(pick.join('')).digest('hex');
    } catch (_) {
        return '';
    }
}

function _ck() {
    const h = _hd();
    if (!h || h !== _ld()) throw new Error('ctx invalid');
}

/* Ganti Creator/Saluran di header lalu jalankan: node samsat.js resign */
function resign() {
    const src = fs.readFileSync(__filename, 'utf8');
    const h = _hd();
    if (!h) throw new Error('Header Creator/Saluran/Note tidak lengkap di file ini');
    const raw = Buffer.from(h, 'utf8');
    const out = Buffer.alloc(raw.length);
    for (let i = 0; i < raw.length; i++) out[i] = raw[i] ^ _k[i % _k.length];
    const b64 = out.toString('base64');
    const parts = [b64.slice(0, 44), b64.slice(44)];
    const re = /const _p = \[[^\]]*\];/;
    if (!re.test(src)) throw new Error('Baris _p tidak ditemukan');
    const next = src.replace(re, `const _p = [${JSON.stringify(parts[0])}, ${JSON.stringify(parts[1])}];`);
    if (next !== src) fs.writeFileSync(__filename, next, 'utf8');
    return parts;
}

try {
    _ck();
} catch (err) {
    if (require.main === module && process.argv.slice(2)[0] === 'resign') {
        try {
            const parts = resign();
            console.log(JSON.stringify({ time: '0ms', status: true, result: { resigned: true, _p: parts } }, null, 2));
            process.exit(0);
        } catch (e) {
            console.log(JSON.stringify({ time: '0ms', status: false, error: e.message }, null, 2));
            process.exit(1);
        }
    }
    throw err;
}

/* ================================================================== *
 * KONFIGURASI — tidak pakai .env / process.env
 * ================================================================== */

const CONFIG = {
    BOT_TOKEN: '9057222695:AAErJtvE20ddkFVWlhki9snre0iBnhZd3HY', // ganti dengan token dari @BotFather
    ADMIN_IDS: [],                     // opsional: daftar numeric user id admin
    POLL_TIMEOUT: 25,                  // detik long-polling getUpdates
    HTTP_TIMEOUT: 20000,               // timeout request ke situs resmi (ms)
    PROGRESS_DELAY: 420,               // jeda antar frame animasi progress (ms)
    MIN_PROGRESS_MS: 700,              // minimal durasi animasi progress (ms)
    STATE_TTL_MS: 5 * 60 * 1000,       // masa berlaku input yang ditunggu (ms)
};

const CREATOR = 'Rev';
const SALURAN = 't.me/ddosrevv';
const BASE_URL = 'https://samsat.info/cek-pajak-kendaraan-bermotor-online';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const SIGNAL_PLAY = 'https://play.google.com/store/apps/details?id=app.signal.id';
const SIGNAL_APPLE = 'https://apps.apple.com/id/app/signal-samsat-digital-nasional/id1587653489';

/* ================================================================== *
 * DATA — hasil scrape samsat-data.js (7 pulau, 38 provinsi, 61 kode plat, 3 detail)
 * Regenerate data: node scraper.js
 * ================================================================== */

const DATA = (() => {
    const raw = require('./samsat-data.js');
    return {
        regions: raw.regions,
        provinces: raw.provinces.map((p) => ({ ...p })),
        allProvinces: raw.provinces.map((p) => ({ ...p })),
        plates: raw.plates,
        plateScopes: raw.plateScopes,
        details: raw.details,
        meta: raw.meta,
    };
})();

/* ================================================================== *
 * HELPER UMUM
 * ================================================================== */

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const esc = (s) =>
    String(s ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

function decodeHtml(s) {
    return String(s || '')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#0*39;|&apos;/g, "'")
        .replace(/&nbsp;/g, ' ')
        .replace(/&times;/g, '×')
        .replace(/&middot;/g, '·')
        .replace(/&darr;/g, '↓')
        .replace(/&uarr;/g, '↑')
        .replace(/&larr;/g, '←')
        .replace(/&rarr;/g, '→')
        .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
        .replace(/&#(\d+);/g, (_, d) => String.fromCharCode(Number(d)));
}

function htmlText(s) {
    return decodeHtml(
        String(s || '')
            .replace(/<script[\s\S]*?<\/script>/gi, ' ')
            .replace(/<style[\s\S]*?<\/style>/gi, ' ')
            .replace(/<br\s*\/?>/gi, '\n')
            .replace(/<\/(p|div|tr|li|h\d|table|section|td|th)>/gi, '\n')
            .replace(/<[^>]+>/g, ' ')
    )
        .replace(/[ \t\u00a0]+/g, ' ')
        .replace(/\n\s*\n+/g, '\n')
        .trim();
}

function toNumber(v) {
    if (typeof v === 'number') return v;
    const s = String(v ?? '').trim();
    if (!s) return NaN;
    // Format Indonesia: 1.234.567 atau 1234567
    const cleaned = /^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s) ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, '');
    return Number(cleaned);
}

function money(v) {
    if (v === null || v === undefined || v === '') return '';
    const n = toNumber(v);
    if (!Number.isFinite(n)) return String(v);
    return 'Rp ' + new Intl.NumberFormat('id-ID').format(Math.round(n));
}

function textVal(v) {
    if (v === null || v === undefined) return '';
    const s = String(v).trim();
    if (!s || s === '0000-00-00' || s === '01-01-1970' || s === '1970-01-01') return '';
    return s;
}

function parseNopol(raw) {
    if (!raw) return null;
    const compact = String(raw).trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (compact.length < 3 || compact.length > 9) return null;
    const m = /^([A-Z]{1,2})(\d{1,4})([A-Z]{0,3})$/.exec(compact);
    if (!m) return null;
    const prefix = m[1];
    const digits = m[2];
    const suffix = m[3];
    const plateSlug = DATA.plates[prefix] || null;
    const provSlug = plateSlug && ALL_PROV_BY_SLUG.has(plateSlug) && LIVE_SLUGS.has(plateSlug) ? plateSlug : null;
    return {
        raw: String(raw),
        prefix,
        digits,
        suffix,
        compact,
        plateSlug,
        provSlug,
        spaced: [prefix, digits, suffix].filter(Boolean).join(' '),
    };
}

/* ================================================================== *
 * INDEKS DATA (diisi setelah penyaringan provinsi LIVE di bawah)
 * ================================================================== */

/* Provinsi yang endpoint resminya bisa ditembak langsung oleh bot (tanpa captcha).
   Provinsi lain DIHAPUS dari bot: menu, kode plat, dan routing nopol tidak memuatnya. */
const LIVE_SLUGS = new Set([
    'riau', 'sumatera-utara', 'kalimantan-timur', 'kepulauan-riau', 'sumatera-barat', 'aceh', 'sumatera-selatan',
    'jambi', 'banten', 'sulawesi-tenggara', 'diy-yogyakarta',
]);

/* Halaman cek langsung untuk provinsi LIVE */
const CHECK_URLS = {
    riau: 'https://bapenda.riau.go.id/informasi-pajak-kendaraan',
    'sumatera-utara': 'https://bapenda.sumutprov.go.id/website/pajak#/pkb/info-pkb',
    'kalimantan-timur': 'http://simpator.kaltimprov.go.id/cari.php',
    'kepulauan-riau': 'https://bapenda.kepriprov.go.id/info-pajak',
    'sumatera-barat': 'https://bapenda.sumbarprov.go.id/index.php/content/info_pajak_kendaraan',
    aceh: 'https://esamsat.acehprov.go.id/',
    'sumatera-selatan': 'https://ppid-bapenda.sumselprov.go.id/cekpajak',
    jambi: 'https://jambisamsat.net/infopkb.html',
    banten: 'https://bapendaapps.bantenprov.go.id/info-pkb',
    'sulawesi-tenggara': 'https://bapenda.sultraprov.go.id/',
    'diy-yogyakarta': 'https://samsatsleman.jogjaprov.go.id/cek/pajak',
};

const ALL_PROV_BY_SLUG = new Map(DATA.allProvinces.map((p) => [p.slug, p]));

/* Saring data: hanya provinsi live yang tampil di bot. */
const LIVE_SLUG_SET = LIVE_SLUGS;
DATA.regions = DATA.regions.filter((r) => DATA.allProvinces.some((p) => p.region === r.id && LIVE_SLUG_SET.has(p.slug)));
DATA.provinces = DATA.allProvinces
    .filter((p) => LIVE_SLUG_SET.has(p.slug))
    .map((p) => {
        const out = { ...p, status: 'live' };
        if (CHECK_URLS[p.slug]) out.checkUrl = CHECK_URLS[p.slug];
        return out;
    });
DATA.details = Object.fromEntries(Object.entries(DATA.details || {}).filter(([slug]) => DATA.provinces.some((p) => p.slug === slug)));

const PROV_BY_SLUG = new Map(DATA.provinces.map((p) => [p.slug, p]));
const PROV_BY_ID = new Map(DATA.provinces.map((p) => [p.id, p]));
const REGION_BY_ID = new Map(DATA.regions.map((r) => [r.id, r]));
const PREFIXES_BY_PROV = new Map();
for (const [code, slug] of Object.entries(DATA.plates)) {
    if (!PROV_BY_SLUG.has(slug)) continue; // kode plat provinsi yang dihapus tidak ditampilkan
    if (!PREFIXES_BY_PROV.has(slug)) PREFIXES_BY_PROV.set(slug, []);
    PREFIXES_BY_PROV.get(slug).push(code);
}
for (const list of PREFIXES_BY_PROV.values()) {
    list.sort((a, b) => a.length - b.length || a.localeCompare(b));
}

const STATUS_META = {
    live: { icon: '✅', label: 'Bisa dicek langsung lewat bot' },
};

function officialUrl(p) {
    if (!p) return null;
    let u = p.checkUrl || p.url || null;
    if (!u) return null;
    if (u.startsWith('/')) u = 'https://samsat.info' + u;
    return u;
}

function provinceCardText(p, extra) {
    const prefixes = PREFIXES_BY_PROV.get(p.slug) || [];
    const lines = [];
    lines.push(`<b>${esc(p.name)}</b>`);
    lines.push(`<i>${esc(REGION_BY_ID.get(p.region)?.name || '')}</i>`);
    lines.push('');
    lines.push(`✅ <b>Status:</b> ${esc(STATUS_META.live.label)}`);
    if (prefixes.length) lines.push(`🔠 <b>Kode plat:</b> <code>${esc(prefixes.join(', '))}</code>`);
    if (p.plates?.length) lines.push(`📍 <b>Wilayah plat:</b> ${esc(p.plates.join(', '))}`);
    if (p.abbr) lines.push(`🏷️ <b>Singkatan:</b> ${esc(p.abbr)}`);
    lines.push('');
    lines.push('✅ Bot bisa mengecek langsung ke server resmi provinsi ini.');
    const url = officialUrl(p);
    if (url) {
        lines.push('');
        lines.push(`🌐 <b>Situs resmi:</b> ${esc(url)}`);
    }
    if (extra) {
        lines.push('');
        lines.push(extra);
    }
    return lines.join('\n');
}


/* ================================================================== *
 * ADAPTER LOOKUP — hanya provinsi yang server resminya bisa diakses
 * ================================================================== */

function fmtRows(rows) {
    const out = [];
    for (const [label, value] of rows) {
        if (value === null || value === undefined || value === '') continue;
        out.push([label, String(value)]);
    }
    return out;
}

function buildResult({ source, title, vehicle, tax, extra, raw }) {
    return { source, title: title || 'Hasil Cek Pajak', vehicle: vehicle || [], tax: tax || [], extra: extra || [], raw };
}

/* -- Riau ----------------------------------------------------------- */
async function cekRiau(p, nopol) {
    const query = encodeURIComponent(`${nopol.prefix} ${nopol.digits}${nopol.suffix ? ' ' + nopol.suffix : ''}`);
    const url = `https://bapenda.riau.go.id/api/informasi-pajak-kendaraan?nopol=${query}&no_rangka=`;
    const res = await fetch(url, {
        headers: { 'User-Agent': UA, Accept: 'application/json', Referer: 'https://bapenda.riau.go.id/informasi-pajak-kendaraan' },
        signal: AbortSignal.timeout(CONFIG.HTTP_TIMEOUT),
    });
    const body = await res.json().catch(() => null);
    if (!body) throw new Error(`Respon Riau tidak valid (HTTP ${res.status})`);
    if (!body.success) {
        const msg = body.message || 'Data tidak ditemukan';
        return { found: false, message: msg };
    }
    const d = body.data || {};
    const vehicle = [
        ['Nomor Polisi', d.nopol],
        ['Merk', d.merk],
        ['Tipe', d.tipe],
        ['Model', d.model],
        ['Jenis', d.jenis_kendaraan],
        ['Warna', d.warna],
        ['Warna TNKB', d.warna_tnkb],
        ['Golongan', d.golongan_kendaraan],
        ['Tahun', d.tahun],
        ['Pajak Sebelumnya', d.tanggal_bayar_sebelumnya ? `${d.tanggal_bayar_sebelumnya} (${money(d.total_sebelumnya)})` : ''],
    ];
    const tax = [
        ['Jatuh Tempo', `${textVal(d.tanggal_jatuh_tempo_formatted) || textVal(d.tanggal_jatuh_tempo)}${d.estimasi_jatuh_tempo ? ' — ' + d.estimasi_jatuh_tempo : ''}`],
        ['PKB', money(d.pokok_pkb)],
        ['Denda PKB', money(d.denda_pkb)],
        ['Opsen PKB', money(d.pokok_pkb_opsen)],
        ['Denda Opsen PKB', money(d.denda_pkb_opsen)],
        ['BBNKB', money(d.pokok_bbnkb)],
        ['Denda BBNKB', money(d.denda_bbnkb)],
        ['Opsen BBNKB', money(d.pokok_bbnkb_opsen)],
        ['Denda Opsen BBNKB', money(d.denda_bbnkb_opsen)],
        ['SWDKLLJ', money(d.pokok_swdkllj)],
        ['Denda SWDKLLJ', money(d.denda_swdkllj)],
        ['STNK', money(d.stnk)],
        ['TNKB', money(d.tnkb)],
        ['Total Bayar', money(d.total_bayar)],
    ];
    const extra = [
        ['Sumber', d.sumber],
        ['Diperbarui', d.diperbarui],
    ];
    return {
        found: true,
        result: buildResult({
            source: 'bapenda.riau.go.id',
            title: 'Informasi Pajak Kendaraan — Bapenda Riau',
            vehicle: fmtRows(vehicle),
            tax: fmtRows(tax),
            extra: fmtRows(extra),
            raw: d,
        }),
    };
}

/* -- Sumatera Utara -------------------------------------------------- */
async function cekSumut(p, nopol) {
    const q = new URLSearchParams({
        nopolisi: `${nopol.prefix} ${nopol.digits}${nopol.suffix ? ' ' + nopol.suffix : ''}`,
        noka: '',
        stsHitungPajak: '1',
    });
    const url = `https://bapenda.sumutprov.go.id/api/pajak/pkb/info-pkb/update?${q}`;
    const res = await fetch(url, {
        headers: {
            'User-Agent': UA,
            Accept: 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
            Referer: 'https://bapenda.sumutprov.go.id/website/pajak',
        },
        signal: AbortSignal.timeout(CONFIG.HTTP_TIMEOUT),
    });
    const text = await res.text();
    let body = null;
    try {
        body = JSON.parse(text);
    } catch (_) {
        throw new Error(`Respon Sumut bukan JSON (HTTP ${res.status})`);
    }
    const d = body?.data;
    if (!d || typeof d !== 'object' || !('tglAkhirPkb' in d) && !('Total' in d)) {
        // API mengembalikan kdDesk (mis. "16") saat data tidak ditemui
        return { found: false, message: 'Data kendaraan tidak ditemukan di server Sumut', code: d?.kdDesk };
    }
    const vehicle = [
        ['Jatuh Tempo PKB', d.tglAkhirPkb],
    ];
    const tax = [
        ['PKB', money(d.pokokPkb)],
        ['Denda PKB', money(d.dendaPkb)],
        ['SWDKLLJ', money(d.pokokSwdkllj)],
        ['Denda SWDKLLJ', money(d.dendaSwdkllj)],
        ['BBNKB', money(d.pokokBbnkb)],
        ['Denda BBNKB', money(d.dendaBbnkb)],
        ['Total Pembayaran', money(d.Total)],
    ];
    return {
        found: true,
        result: buildResult({
            source: 'bapenda.sumutprov.go.id',
            title: 'Informasi Pajak Kendaraan — Bapenda Sumut',
            vehicle: fmtRows(vehicle),
            tax: fmtRows(tax),
            raw: d,
        }),
    };
}

/* -- Kalimantan Timur ------------------------------------------------ */
function parseSimpleForm(html) {
    const out = {};
    const re = /<input\b[^>]*name=["']([^"']+)["'][^>]*>/gi;
    let m;
    while ((m = re.exec(html))) {
        const tag = m[0];
        const vm = /value\s*=\s*(?:"([^"]*)"|'([^']*)')/i.exec(tag);
        out[m[1]] = decodeHtml(vm ? (vm[1] ?? vm[2] ?? '') : '');
    }
    return out;
}

async function cekKaltim(p, nopol) {
    const body = new URLSearchParams({ kt: 'KT', nomor: nopol.digits, seri: nopol.suffix || '', pkb: 'Process' });
    const res = await fetch('http://simpator.kaltimprov.go.id/cari.php', {
        method: 'POST',
        headers: {
            'User-Agent': UA,
            'Content-Type': 'application/x-www-form-urlencoded',
            Referer: 'http://simpator.kaltimprov.go.id/cari.php',
        },
        body,
        signal: AbortSignal.timeout(CONFIG.HTTP_TIMEOUT),
    });
    const html = await res.text();
    const f = parseSimpleForm(html);
    if (!f.nopol || String(f.nopol).trim() === '') {
        return { found: false, message: 'Data kendaraan tidak ditemukan di server Kaltim' };
    }
    const vehicle = [
        ['Nomor Polisi', f.nopol],
        ['Nama Pemilik', f.nama],
        ['Alamat', f.alamat],
        ['Merek', f.merk],
        ['Tipe/Model', f.tipe],
        ['Tahun Rakitan', f.thn],
        ['Kepemilikan ke-', f.milik],
        ['Nomor Rangka', f.noka],
        ['Nomor Mesin', f.nosin],
    ];
    const tax = [
        ['Masa Pajak', textVal(f.tg_pkb)],
        ['Masa Berlaku STNK', textVal(f.tg_stnk)],
        ['Pokok PKB', money(f.pkb_pok)],
        ['Denda PKB', money(f.pkb_den)],
        ['Pokok SWDKLLJ', money(f.swd_pok)],
        ['Denda SWDKLLJ', money(f.swd_den)],
        ['PNBP STNK', money(f.pnbp)],
        ['PNBP Plat', money(f.tnkb)],
        ['Total Bayar', money(f.total)],
        ['Tanggal Bayar Terakhir', textVal(f.tg_byr)],
    ];
    return {
        found: true,
        result: buildResult({
            source: 'simpator.kaltimprov.go.id',
            title: 'Informasi Pajak Kendaraan — Bapenda Kaltim',
            vehicle: fmtRows(vehicle),
            tax: fmtRows(tax),
            extra: f.kode ? fmtRows([['Kode Bayar', f.kode]]) : [],
            raw: f,
        }),
    };
}


/* -- Parser tabel label/nilai umum (Kepri, Sumsel, dll) -------------- */
function parseLabelValueTables(html) {
    const rows = [];
    const tableRe = /<table\b[^>]*>([\s\S]*?)<\/table>/gi;
    let tm;
    while ((tm = tableRe.exec(html))) {
        const trRe = /<tr\b[^>]*>([\s\S]*?)<\/tr>/gi;
        let rm;
        while ((rm = trRe.exec(tm[1]))) {
            const cells = [...rm[1].matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/gi)].map((m) => htmlText(m[1]).replace(/\n+/g, ' ').trim());
            if (cells.length >= 2) {
                for (let i = 0; i + 1 < cells.length; i += 2) {
                    const label = cells[i].replace(/[:\s]+$/, '').trim();
                    const value = cells[i + 1].trim();
                    if (label && value && label.length <= 45) rows.push([label, value]);
                }
            }
        }
    }
    const dlRe = /<dt\b[^>]*>([\s\S]*?)<\/dt>\s*<dd\b[^>]*>([\s\S]*?)<\/dd>/gi;
    let dm;
    while ((dm = dlRe.exec(html))) {
        const label = htmlText(dm[1]).trim();
        const value = htmlText(dm[2]).trim();
        if (label && value) rows.push([label, value]);
    }
    // buang duplikat
    const seen = new Set();
    return rows.filter(([k, v]) => {
        const key = k + '|' + v;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
    });
}

const TAX_LABEL_RE = /pkb|swdkllj|denda|opsen|total|bbnkb|pnbp|stnk|tnkb|jatuh\s*tempo|masa\s*(pajak|berlaku)|biaya|sanksi|adm\.?\s*(stnk|tnkb)|pokok/i;

function splitRows(rows) {
    const vehicle = [];
    const tax = [];
    for (const [k, v] of rows) {
        if (TAX_LABEL_RE.test(k)) tax.push([k, v]);
        else vehicle.push([k, v]);
    }
    return { vehicle, tax };
}

/* -- Kepulauan Riau -------------------------------------------------- */
async function cekKepri(p, nopol) {
    const url = 'https://bapenda.kepriprov.go.id/info-pajak';
    const jar = new Map();
    const saveCookies = (res) => {
        const list = typeof res.headers.getSetCookie === 'function' ? res.headers.getSetCookie() : [];
        for (const c of list) {
            const [pair] = c.split(/;\s*/);
            const i = pair.indexOf('=');
            if (i > 0) jar.set(pair.slice(0, i).trim(), pair.slice(i + 1).trim());
        }
    };
    const cookieHeader = () => [...jar].map(([k, v]) => `${k}=${v}`).join('; ');
    const page = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(CONFIG.HTTP_TIMEOUT) });
    saveCookies(page);
    const html = await page.text();
    const csrf = (/name="csrf_test_name"\s+value="([^"]+)"/.exec(html) || [])[1];
    if (!csrf) throw new Error('Token CSRF Kepri tidak ditemukan');
    const body = new URLSearchParams({
        csrf_test_name: csrf,
        noreg: `${nopol.prefix}${nopol.digits}${nopol.suffix || ''}`,
        norangka: '',
    });
    const res = await fetch(url, {
        method: 'POST',
        headers: {
            'User-Agent': UA,
            Cookie: cookieHeader(),
            'Content-Type': 'application/x-www-form-urlencoded',
            Referer: url,
            Origin: 'https://bapenda.kepriprov.go.id',
        },
        body,
        redirect: 'manual',
        signal: AbortSignal.timeout(CONFIG.HTTP_TIMEOUT),
    });
    saveCookies(res);
    let out = await res.text();
    if (res.status >= 300 && res.status < 400) {
        const next = res.headers.get('location');
        const r2 = await fetch(new URL(next, url).href, {
            headers: { 'User-Agent': UA, Cookie: cookieHeader(), Referer: url },
            signal: AbortSignal.timeout(CONFIG.HTTP_TIMEOUT),
        });
        out = await r2.text();
    }
    if (/Data tidak ditemukan/i.test(out)) {
        return { found: false, message: 'Data kendaraan tidak ditemukan di server Kepri' };
    }
    const rows = parseLabelValueTables(out);
    if (!rows.length) {
        return { found: false, message: 'Data kendaraan tidak ditemukan di server Kepri' };
    }
    const { vehicle, tax } = splitRows(rows);
    return {
        found: true,
        result: buildResult({
            source: 'bapenda.kepriprov.go.id',
            title: 'Informasi Pajak Kendaraan — Bapenda Kepri',
            vehicle,
            tax,
        }),
    };
}

/* -- Sumatera Barat -------------------------------------------------- */
async function cekSumbar(p, nopol, ctx = {}) {
    if (!ctx.noRangka) return { need: 'noRangka', prompt: 'Masukkan <b>5 digit terakhir nomor rangka</b> kendaraan kamu:' };
    const res = await fetch('https://bapenda.sumbarprov.go.id/api/cek-pajak', {
        method: 'POST',
        headers: {
            'User-Agent': UA,
            'Content-Type': 'application/json',
            Accept: 'application/json',
            Origin: 'https://bapenda.sumbarprov.go.id',
            Referer: 'https://bapenda.sumbarprov.go.id/',
        },
        body: JSON.stringify({
            tnkb: `${nopol.prefix} ${nopol.digits}${nopol.suffix ? ' ' + nopol.suffix : ''}`,
            noRangka: ctx.noRangka,
            kodeOtorisasi: '',
        }),
        signal: AbortSignal.timeout(CONFIG.HTTP_TIMEOUT),
    });
    const body = await res.json().catch(() => null);
    if (!body) throw new Error(`Respon Sumbar tidak valid (HTTP ${res.status})`);
    if (body.status !== 'success' || !body.data) {
        return { found: false, message: body.message || 'Data kendaraan tidak ditemukan' };
    }
    const d = body.data || {};
    const vehicle = [
        ['Nomor Polisi', d.TNKB || d.tnkb],
        ['Merek', d.MEREK || d.merek],
        ['Tipe', d.TIPE || d.tipe],
        ['Tahun', d.TAHUN || d.tahun],
        ['Warna', d.WARNA || d.warna],
        ['Tanggal Pajak', d['TGL PAJAK']],
        ['Tanggal STNK', d['TGL STNK']],
    ];
    const tax = [
        ['PKB Pokok', money(d['PKB POKOK'])],
        ['PKB Denda', money(d['PKB DENDA'])],
        ['Opsen PKB Pokok', money(d['OPS PKB POKOK'])],
        ['Opsen PKB Denda', money(d['OPS PKB DENDA'])],
        ['SWDKLLJ Pokok', money(d['SWDKLLJ POKOK'])],
        ['SWDKLLJ Denda', money(d['SWDKLLJ DENDA'])],
        ['Adm. STNK', money(d['ADM STNK'])],
        ['Adm. TNKB', money(d['ADM TNKB'])],
        ['Total', money(d.JUMLAH)],
    ];
    return {
        found: true,
        result: buildResult({
            source: 'bapenda.sumbarprov.go.id',
            title: 'Informasi Pajak Kendaraan — Bapenda Sumbar',
            vehicle: fmtRows(vehicle),
            tax: fmtRows(tax),
            raw: d,
        }),
    };
}

/* -- Aceh ------------------------------------------------------------ */
async function cekAceh(p, nopol, ctx = {}) {
    if (!ctx.nik) return { need: 'nik', prompt: 'Masukkan <b>NIK (16 digit)</b> sesuai STNK untuk pengecekan di Aceh:' };
    if (!ctx.noRangka) return { need: 'noRangka', prompt: 'Masukkan <b>5 digit terakhir nomor rangka</b> kendaraan:' };
    const res = await fetch('https://esamsat.acehprov.go.id/2infosamsataceh134343912123124/infopajak/v1/cdata', {
        method: 'POST',
        headers: {
            'User-Agent': UA,
            'Content-Type': 'application/json',
            Authorization: 'aa',
            Origin: 'https://esamsat.acehprov.go.id',
            Referer: 'https://esamsat.acehprov.go.id/',
        },
        body: JSON.stringify({
            nopol1: nopol.prefix,
            nopol2: nopol.digits,
            nopol3: nopol.suffix || '',
            nik: ctx.nik,
            rangka: ctx.noRangka,
        }),
        signal: AbortSignal.timeout(CONFIG.HTTP_TIMEOUT),
    });
    const body = await res.json().catch(() => null);
    if (!body) throw new Error(`Respon Aceh tidak valid (HTTP ${res.status})`);
    const d = body.data || {};
    if (body.status === '13' || (!body.status || body.status === '13')) {
        return { found: false, message: d.pesan || 'Data kendaraan tidak ditemukan / tidak sesuai' };
    }
    const vehicle = [
        ['Jenis Kendaraan', d.jenis],
        ['Merek', d.merek],
        ['Tipe', d.tipe],
        ['Jatuh Tempo', textVal(d.jatuh_tempo)],
    ];
    const showTax = String(body.status) !== '11.1';
    const tax = showTax ? [
        ['PKB', money(d.pkb)],
        ['Opsen PKB', money(d.opkb)],
        ['Denda PKB', money(d.dpkb)],
        ['Denda Opsen PKB', money(d.odpkb)],
        ['SWDKLLJ', money(d.swdkllj)],
        ['Denda SWDKLLJ', money(d.dswd)],
        ['Total', money(d.total)],
    ] : [];
    const extra = [
        ['Pesan', d.pesan],
        ['Kode Bayar', d.kodebayar || (body.dt_generate && body.dt_generate.data && body.dt_generate.data.kodebayar)],
        ['Catatan', showTax ? '' : 'Rincian pajak tidak ditampilkan server untuk data ini'],
    ];
    return {
        found: true,
        result: buildResult({
            source: 'esamsat.acehprov.go.id',
            title: 'Informasi Pajak Kendaraan — Bapenda Aceh',
            vehicle: fmtRows(vehicle),
            tax: fmtRows(tax),
            extra: fmtRows(extra),
            raw: body,
        }),
    };
}

/* -- Sumatera Selatan ------------------------------------------------ */
async function cekSumsel(p, nopol, ctx = {}) {
    if (!ctx.noRangka) return { need: 'noRangka', prompt: 'Masukkan <b>5 digit terakhir nomor rangka</b> kendaraan:' };
    const url = 'https://ppid-bapenda.sumselprov.go.id/cekpajak';
    const jar = new Map();
    const saveCookies = (res) => {
        const list = typeof res.headers.getSetCookie === 'function' ? res.headers.getSetCookie() : [];
        for (const c of list) {
            const [pair] = c.split(/;\s*/);
            const i = pair.indexOf('=');
            if (i > 0) jar.set(pair.slice(0, i).trim(), pair.slice(i + 1).trim());
        }
    };
    const cookieHeader = () => [...jar].map(([k, v]) => `${k}=${v}`).join('; ');
    const page = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(CONFIG.HTTP_TIMEOUT) });
    saveCookies(page);
    const html = await page.text();
    const token = (/name="_token"\s+value="([^"]+)"/.exec(html) || [])[1];
    const challenge = (/name="challenge"\s+value="([^"]*)"/.exec(html) || [])[1] || '';
    if (!token) throw new Error('Token form Sumsel tidak ditemukan');
    await sleep(2600); // server menolak submit yang terlalu cepat
    const body = new URLSearchParams({
        _token: token,
        challenge,
        alamat_lengkap: '',
        nopol: `${nopol.prefix}${nopol.digits}${nopol.suffix || ''}`,
        noka: ctx.noRangka,
    });
    const res = await fetch(url, {
        method: 'POST',
        headers: {
            'User-Agent': UA,
            Cookie: cookieHeader(),
            'Content-Type': 'application/x-www-form-urlencoded',
            Referer: url,
            Origin: 'https://ppid-bapenda.sumselprov.go.id',
        },
        body,
        redirect: 'manual',
        signal: AbortSignal.timeout(CONFIG.HTTP_TIMEOUT),
    });
    saveCookies(res);
    let out = await res.text();
    if (res.status >= 300 && res.status < 400) {
        const r2 = await fetch(new URL(res.headers.get('location'), url).href, {
            headers: { 'User-Agent': UA, Cookie: cookieHeader(), Referer: url },
            signal: AbortSignal.timeout(CONFIG.HTTP_TIMEOUT),
        });
        out = await r2.text();
    }
    const alert = (/alert alert-(danger|warning|success|info)[^>]*>([\s\S]*?)<\/div>/i.exec(out) || [])[2];
    const msg = alert ? htmlText(alert) : '';
    if (/tidak ditemukan|terlalu cepat/i.test(out)) {
        return { found: false, message: msg || 'Data kendaraan tidak ditemukan' };
    }
    // Tampilan sukses Sumsel memuat tabel pasangan label: nilai.
    const rows = parseLabelValueTables(out);
    const text = htmlText(out);
    if (!rows.length) {
        const labelRe = /(Nomor Polisi|Nama Pemilik|Alamat|Merek|Model|Tipe|Jenis|Warna|Tahun|No\.?\s*Rangka|No\.?\s*Mesin|Jatuh Tempo|PKB|Opsen|SWDKLLJ|Denda[^\n]*|BBNKB|Total[^\n]*|STNK|TNKB)\s*[:\n]\s*([^\n]+)/gi;
        let m;
        while ((m = labelRe.exec(text))) rows.push([m[1].trim(), m[2].trim()]);
    }
    if (!rows.length) return { found: false, message: 'Data kendaraan tidak ditemukan di server Sumsel' };
    const { vehicle, tax } = splitRows(rows);
    return {
        found: true,
        result: buildResult({
            source: 'ppid-bapenda.sumselprov.go.id',
            title: 'Informasi Pajak Kendaraan — Bapenda Sumsel',
            vehicle,
            tax,
        }),
    };
}

/* -- Jambi (j-SAMSAT) ------------------------------------------------ */
function parseJambi(html) {
    const grab = (re) => {
        const m = re.exec(html);
        return m ? htmlText(m[1]).replace(/\s+/g, ' ').trim() : '';
    };
    const vehicle = [];
    const push = (k, v) => { if (v) vehicle.push([k, v]); };
    push('Nomor Polisi', grab(/<span class="plate">([\s\S]*?)<\/span>/));
    push('Merek / Model', grab(/<p class="merk">([\s\S]*?)<\/p>/));
    push('Jenis', grab(/<p class="jenis">([\s\S]*?)<\/p>/));
    for (const m of html.matchAll(/<div class="info-item">\s*<div class="label">([\s\S]*?)<\/div>\s*<div class="value[^"]*">([\s\S]*?)<\/div>/g)) {
        push(htmlText(m[1]).trim(), htmlText(m[2]).replace(/\s+/g, ' ').trim());
    }
    const tax = [];
    for (const m of html.matchAll(/<div class="line-item">[\s\S]*?<div class="li-title">([\s\S]*?)<\/div>[\s\S]*?<div class="li-amount">([\s\S]*?)<\/div>/g)) {
        const k = htmlText(m[1]).trim();
        const v = htmlText(m[2]).trim();
        if (k && v) tax.push([k, v]);
    }
    const extra = [];
    const pre = grab(/<div class="pre">([\s\S]*?)<\/div>/);
    if (pre) extra.push(['Sebelum Pemutihan', pre.replace(/\s*Sebelum Pemutihan\s*$/i, '').trim()]);
    const amount = grab(/<div class="amount">([\s\S]*?)<\/div>/);
    if (amount) tax.unshift(['Total Pembayaran', amount.replace(/\s+/g, ' ').replace(/\s*,-\s*$/, ',-').trim()]);
    const badges = [...html.matchAll(/<span class="badge-pp">([\s\S]*?)<\/span>/g)].map((m) => htmlText(m[1]).trim()).filter(Boolean);
    if (badges.length) extra.push(['Keterangan', badges.join(', ')]);
    for (const m of html.matchAll(/<div class="pp-row"><span class="k">([\s\S]*?)<\/span><span class="v">([\s\S]*?)<\/span>/g)) {
        let k = htmlText(m[1]).trim();
        const v = htmlText(m[2]).trim();
        if (/^[·•.]\s*/.test(k)) k = k.replace(/^[·•.]\s*/, '');
        if (k && v) extra.push([k, v]);
    }
    const due = /<div class="due">\s*<span>([\s\S]*?)<\/span>\s*<span class="val">([\s\S]*?)<\/span>/.exec(html);
    if (due) extra.push([htmlText(due[1]).trim(), htmlText(due[2]).trim()]);
    const tarif = grab(/<span class="f-label">Tarif Dasar<\/span>\s*<span class="f-value">([\s\S]*?)<\/span>/);
    if (tarif) extra.push(['Dasar Perhitungan', tarif]);
    // Rincian per tahun (tabel di dalam <details class="acc">)
    for (const det of html.matchAll(/<details class="acc">[\s\S]*?<summary[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)) {
        const title = htmlText(det[1]).replace(/[↓↑]/g, '').trim();
        const rows = [];
        for (const tr of det[2].matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)) {
            const cells = [...tr[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((m) => htmlText(m[1]).trim());
            if (cells.length >= 2 && cells.some((c) => c && !/^(-|0)$/.test(c))) rows.push(cells.join(' | '));
        }
        if (rows.length) extra.push([title || 'Rincian', rows.join(' ; ')]);
    }
    return { vehicle: fmtRows(vehicle), tax: fmtRows(tax), extra: fmtRows(extra) };
}

async function cekJambi(p, nopol) {
    const url = 'https://jambisamsat.net/infopkb.php';
    const body = new URLSearchParams({
        no_polisi: `${nopol.prefix} ${nopol.digits}${nopol.suffix ? ' ' + nopol.suffix : ''}`,
    });
    const res = await fetch(url, {
        method: 'POST',
        headers: {
            'User-Agent': UA,
            'Content-Type': 'application/x-www-form-urlencoded',
            Accept: 'text/html,application/xhtml+xml',
            Origin: 'https://jambisamsat.net',
            Referer: 'https://jambisamsat.net/infopkb.html',
        },
        body,
        signal: AbortSignal.timeout(CONFIG.HTTP_TIMEOUT),
    });
    const html = await res.text();
    if (/Data Tidak Ditemukan|belum terdaftar/i.test(html) && !/vehicle-head/.test(html)) {
        return { found: false, message: 'Data kendaraan tidak ditemukan di server Jambi (j-SAMSAT)' };
    }
    const parsed = parseJambi(html);
    if (!parsed.vehicle.length && !parsed.tax.length) {
        return { found: false, message: 'Data kendaraan tidak ditemukan di server Jambi (j-SAMSAT)' };
    }
    return {
        found: true,
        result: buildResult({
            source: 'jambisamsat.net',
            title: 'Informasi Pajak Kendaraan — j-SAMSAT Jambi',
            vehicle: parsed.vehicle,
            tax: parsed.tax,
            extra: parsed.extra,
        }),
    };
}

/* -- Banten (BapendaApps) -------------------------------------------- */
function subtractMonths(dmy, months) {
    const m = /^(\d{2})-(\d{2})-(\d{4})$/.exec(String(dmy || '').trim());
    if (!m) return '';
    const d = new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
    if (isNaN(d.getTime())) return '';
    d.setMonth(d.getMonth() - months);
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(d.getDate())}-${pad(d.getMonth() + 1)}-${d.getFullYear()}`;
}

async function cekBanten(p, nopol) {
    const url = 'https://bapendaapps.bantenprov.go.id/api/infopkb/check';
    const nop = `${nopol.prefix} ${nopol.digits}${nopol.suffix ? ' ' + nopol.suffix : ''}`;
    const res = await fetch(url, {
        method: 'POST',
        headers: {
            'User-Agent': UA,
            'Content-Type': 'application/json',
            Accept: 'application/json',
            Origin: 'https://bapendaapps.bantenprov.go.id',
            Referer: 'https://bapendaapps.bantenprov.go.id/info-pkb',
        },
        body: JSON.stringify({ nopol: nop }),
        signal: AbortSignal.timeout(CONFIG.HTTP_TIMEOUT),
    });
    const body = await res.json().catch(() => null);
    if (!body) throw new Error(`Respon Banten tidak valid (HTTP ${res.status})`);
    if (body.status !== 'success' || !body.data) {
        return { found: false, message: body.message || 'Data kendaraan tidak ditemukan di server Banten' };
    }
    const d = body.data || {};
    const unmasked = d.is_unmasked === true;
    const total = Number(String(d.jumlah_total ?? '').replace(/\D/g, '')) || 0;
    const flagText = (v) => (v === true ? 'Ya' : v === false ? 'Tidak' : '');
    const textAll = `${d.msg || ''} ${d.keterangan || ''}`.toUpperCase();
    const wajibGesek = d.gesek === true || String(d.gesek).toLowerCase() === 'true' || String(d.gesek) === '1'
        || Number(String(d.biaya_tnkb ?? '').replace(/\D/g, '')) > 0
        || /GANTI PLAT|CETAK PLAT|CEK FISIK|GESEK/.test(textAll);
    const samsat = d.nama_upt ? `UPTD SAMSAT ${d.nama_upt}` : (d.nama_kabkota || '');
    const vehicle = [
        ['Nomor Polisi', d.no_polisi || nop],
        ['Nama Pemilik', d.nama || d.nm_pemilik],
        ['Alamat Pemilik', d.alamat],
        ['Merek', d.nm_merek_kb],
        ['Tipe / Model', d.nm_model_kb],
        ['Jenis Kendaraan', d.nm_jenis_kb],
        ['No. Rangka', d.no_chasis],
        ['No. Mesin', d.no_mesin],
        ['Tahun Rakitan', d.th_rakitan],
        ['Isi Silinder', d.jumlah_cc ? `${d.jumlah_cc} cc` : ''],
        ['Bahan Bakar', d.bbm],
        ['Warna', d.warna],
        ['Warna TNKB', d.plat],
        ['SAMSAT Terdaftar', samsat],
        ['Wilayah', d.nama_kabkota && d.nama_kabkota !== samsat ? d.nama_kabkota : ''],
        ['Tanggal Daftar', textVal(d.tg_daftar)],
    ];
    const tax = [
        ['Jatuh Tempo PKB (1 Tahun)', textVal(d.tg_akhir_pkb)],
        ['Masa Berlaku STNK (5 Tahun)', textVal(d.tg_akhir_stnk)],
        ['Akhir PKB Tahun Lalu', textVal(d.tg_akhir_pkb_yl) && textVal(d.tg_akhir_pkb_yl) !== textVal(d.tg_akhir_pkb) ? textVal(d.tg_akhir_pkb_yl) : ''],
        ['Akhir STNK Tahun Lalu', textVal(d.tg_akhir_stnk_yl) && textVal(d.tg_akhir_stnk_yl) !== textVal(d.tg_akhir_stnk) ? textVal(d.tg_akhir_stnk_yl) : ''],
        ['PKB Pokok', money(d.pokokpkb)],
        ['PKB Denda', money(d.dendapkb)],
        ['Pokok Opsen PKB', money(d.pokokopsen)],
        ['Denda Opsen PKB', money(d.dendaopsen)],
        ['SWDKLLJ Pokok', money(d.pokokswd)],
        ['SWDKLLJ Denda', money(d.dendaswd)],
        ['Biaya TNKB', money(d.biaya_tnkb)],
        ['Biaya STNK', money(d.biaya_stnk)],
        ['Total Estimasi Pembayaran', money(d.jumlah_total)],
    ];
    const extra = [
        ['Keterangan', d.keterangan],
        ['Pesan', d.msg],
        ['Status Blokir', d.keterangan_blockir],
        ['Status Tagihan', total > 0 ? 'Ada tagihan pembayaran PKB' : 'Tidak ada tagihan pembayaran PKB'],
        ['Status Bayar', d.is_bayar === true ? 'Tercatat sudah bayar' : d.is_bayar === false ? 'Belum bayar' : ''],
        ['Gesek / Cek Fisik', flagText(d.gesek)],
        ['Wajib Ganti Plat & Cek Fisik', wajibGesek ? 'Ya — proses di kantor SAMSAT' : ''],
        ['Pendaftaran Ulang Bisa Mulai', subtractMonths(textVal(d.tg_akhir_pkb), 3)],
        ['Catatan Data', unmasked ? '' : 'Nama, alamat, no. rangka & mesin disensor server (format XXXXX)'],
        ['Flag is_unmasked', flagText(d.is_unmasked)],
    ];
    return {
        found: true,
        result: buildResult({
            source: 'bapendaapps.bantenprov.go.id',
            title: 'Informasi Pajak Kendaraan — Bapenda Banten',
            vehicle: fmtRows(vehicle),
            tax: fmtRows(tax),
            extra: fmtRows(extra),
            raw: d,
        }),
    };
}

/* -- Sulawesi Tenggara ---------------------------------------------- */
async function cekSultra(p, nopol, ctx = {}) {
    if (!ctx.noRangka) return { need: 'noRangka', prompt: 'Masukkan <b>5 karakter terakhir nomor rangka</b> kendaraan:' };
    const res = await fetch('https://bapenda.sultraprov.go.id/api/cek-pajak', {
        method: 'POST',
        headers: {
            'User-Agent': UA,
            'Content-Type': 'application/json',
            Accept: 'application/json',
            Origin: 'https://bapenda.sultraprov.go.id',
            Referer: 'https://bapenda.sultraprov.go.id/',
        },
        body: JSON.stringify({
            nomor: nopol.digits,
            seri: nopol.suffix || '',
            warnaPlat: ctx.warnaPlat || '2',
            nomorRangkaAkhir: ctx.noRangka,
        }),
        signal: AbortSignal.timeout(CONFIG.HTTP_TIMEOUT),
    });
    const body = await res.json().catch(() => null);
    if (!body) throw new Error(`Respon Sultra tidak valid (HTTP ${res.status})`);
    if (res.status === 429) throw new Error('Batas pengecekan Sultra tercapai, coba lagi nanti');
    if (!res.ok || body.error) {
        return { found: false, message: body.error?.message || body.message || 'Data kendaraan tidak dapat diverifikasi' };
    }
    const d = body.data || body;
    const r = d.rincian || {};
    const vehicle = [
        ['Nomor Polisi', d.nomorPolisi],
        ['Warna Plat', d.warnaPlat],
        ['Nama Pemilik', d.namaPemilik],
        ['Merek', d.merk],
        ['Tipe', d.tipe],
        ['Tahun', d.tahun],
        ['Tanggal STNK', textVal(d.tanggalSTNK)],
        ['Masa Berlaku Pajak', textVal(d.masaBerlaku)],
    ];
    const rincianMap = [
        ['PokokPKB', 'PKB Pokok'], ['TunggakanPKB', 'Tunggakan PKB'], ['DendaPKB', 'Denda PKB'],
        ['PokokSWDKLLJ', 'SWDKLLJ Pokok'], ['TunggakanSWDKLLJ', 'Tunggakan SWDKLLJ'], ['DendaSWDKLLJ', 'Denda SWDKLLJ'],
        ['PokokOpsenPKB', 'Opsen PKB'], ['DendaOpsenPKB', 'Denda Opsen PKB'], ['TunggakanOpsenPKB', 'Tunggakan Opsen PKB'],
        ['By_stnk', 'STNK / STICK'], ['By_plat', 'Plat Nomor / DT'], ['PNBPPENGESAHAN', 'PNBP Pengesahan'],
    ];
    const tax = [];
    for (const [key, label] of rincianMap) {
        if (key in r && r[key] !== null && r[key] !== '') tax.push([label, money(r[key])]);
    }
    tax.unshift(['Total Estimasi', money(d.jumlah)]);
    return {
        found: true,
        result: buildResult({
            source: 'bapenda.sultraprov.go.id',
            title: 'Informasi Pajak Kendaraan — Bapenda Sulawesi Tenggara',
            vehicle: fmtRows(vehicle),
            tax: fmtRows(tax),
            extra: fmtRows([['Catatan', 'Estimasi; nilai final ditetapkan di loket Samsat']]),
            raw: d,
        }),
    };
}

/* -- DI Yogyakarta (SAMSAT Sleman — puzzle captcha dipecahkan lokal) -- */
function diyDecodePng(buf) {
    let p = 8;
    let w = 0;
    let h = 0;
    const idat = [];
    while (p < buf.length) {
        const len = buf.readUInt32BE(p);
        const type = buf.subarray(p + 4, p + 8).toString('latin1');
        const d = buf.subarray(p + 8, p + 8 + len);
        if (type === 'IHDR') {
            w = d.readUInt32BE(0);
            h = d.readUInt32BE(4);
            if (d[8] !== 8 || d[9] !== 6) throw new Error('Format PNG captcha tidak didukung');
        } else if (type === 'IDAT') idat.push(d);
        p += 12 + len;
    }
    const raw = zlib.inflateSync(Buffer.concat(idat));
    const bpp = 4;
    const stride = w * bpp;
    const out = Buffer.alloc(h * stride);
    for (let y = 0; y < h; y++) {
        const f = raw[y * (stride + 1)];
        const line = raw.subarray(y * (stride + 1) + 1, y * (stride + 1) + 1 + stride);
        const o = y * stride;
        const prev = y > 0 ? o - stride : -1;
        for (let x = 0; x < stride; x++) {
            const a = x >= bpp ? out[o + x - bpp] : 0;
            const b = prev >= 0 ? out[prev + x] : 0;
            const c = prev >= 0 && x >= bpp ? out[prev + x - bpp] : 0;
            let v = line[x];
            if (f === 1) v += a;
            else if (f === 2) v += b;
            else if (f === 3) v += (a + b) >> 1;
            else if (f === 4) {
                const pp = a + b - c;
                const pa = Math.abs(pp - a);
                const pb = Math.abs(pp - b);
                const pc = Math.abs(pp - c);
                v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
            }
            out[o + x] = v & 255;
        }
    }
    return { w, h, data: out };
}

/* Captcha puzzle SAMSAT Sleman: base 720x300 + potongan 112x300 di x>=720.
   Potongan digambar di x = slider*2, jadi cari posisi lubang (warna navy #132544
   + garis putih di sekelilingnya) lalu slider = (tepiKiriGarisPutih - tepiKiriPotongan) / 2. */
function diySolvePuzzle(buf) {
    const { w, h, data } = diyDecodePng(buf);
    if (w !== 832 || h !== 300) throw new Error('Ukuran captcha tidak dikenal');
    const px = (x, y) => data[(y * w + x) * 4];
    const py = (x, y) => data[(y * w + x) * 4 + 1];
    const pz = (x, y) => data[(y * w + x) * 4 + 2];
    const pa = (x, y) => data[(y * w + x) * 4 + 3];
    let px0 = 9999;
    for (let y = 0; y < h; y++) {
        for (let x = 720; x < w; x++) {
            if (pa(x, y) > 0 && x - 720 < px0) px0 = x - 720;
        }
    }
    if (px0 === 9999) throw new Error('Potongan captcha tidak ditemukan');
    const isNavy = (x, y) => pa(x, y) === 255 && px(x, y) === 19 && py(x, y) === 37 && pz(x, y) === 68;
    const colCount = new Uint16Array(720);
    const rowCount = new Uint16Array(h);
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < 720; x++) {
            if (isNavy(x, y)) { colCount[x]++; rowCount[y]++; }
        }
    }
    let hx0 = 9999;
    let hx1 = -1;
    let hy0 = 9999;
    let hy1 = -1;
    for (let x = 0; x < 720; x++) if (colCount[x] > 15) { if (x < hx0) hx0 = x; if (x > hx1) hx1 = x; }
    for (let y = 0; y < h; y++) if (rowCount[y] > 15) { if (y < hy0) hy0 = y; if (y > hy1) hy1 = y; }
    if (hx1 < 0 || hy1 < 0) throw new Error('Lubang captcha tidak ditemukan');
    const x0 = Math.max(0, hx0 - 8);
    const x1 = Math.min(719, hx1 + 8);
    let hw = 9999;
    for (let y = hy0; y <= hy1; y++) {
        for (let x = x0; x <= x1; x++) {
            if (px(x, y) >= 225 && py(x, y) >= 225 && pz(x, y) >= 225 && x < hw) hw = x;
        }
    }
    if (hw === 9999) throw new Error('Garis captcha tidak ditemukan');
    return Math.round((hw - px0) / 2);
}

function diyFormatDateToIso(dmy) {
    const m = /^(\d{1,2})-(\d{1,2})-(\d{4})$/.exec(String(dmy || '').trim());
    if (!m) return '';
    return `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
}

/* Status jatuh tempo seperti frontend SAMSAT Sleman (pkbDeadlineStatus) */
function diyDeadlineStatus(dmy) {
    const iso = diyFormatDateToIso(dmy);
    if (!iso) return null;
    const [year, month, day] = iso.split('-').map(Number);
    const deadline = Date.UTC(year, month - 1, day);
    const now = new Date(Date.now() + 7 * 3600 * 1000); // WIB
    const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
    if (today > deadline) return 'Lewat Jatuh Tempo';
    if (today === deadline) return 'Jatuh Tempo';
    const prevMonthDays = new Date(Date.UTC(year, month - 1, 0)).getUTCDate();
    const warningStart = Date.UTC(year, month - 2, Math.min(day, prevMonthDays));
    if (today >= warningStart) return 'Hampir Jatuh Tempo';
    return '';
}

async function cekDiy(p, nopol) {
    const base = 'https://samsatsleman.jogjaprov.go.id';
    const jar = new Map();
    const saveCookies = (res) => {
        const list = typeof res.headers.getSetCookie === 'function' ? res.headers.getSetCookie() : [];
        for (const c of list) {
            const [pair] = c.split(/;\s*/);
            const i = pair.indexOf('=');
            if (i > 0) jar.set(pair.slice(0, i).trim(), pair.slice(i + 1).trim());
        }
    };
    const cookieHeader = () => [...jar].map(([k, v]) => `${k}=${v}`).join('; ');
    const headers = (extra = {}) => ({ 'User-Agent': UA, Cookie: cookieHeader(), ...extra });
    const page = await fetch(`${base}/cek/pajak`, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(CONFIG.HTTP_TIMEOUT) });
    saveCookies(page);
    const html = await page.text();
    const csrf = (/name="_csrfToken" value="([^"]+)"/.exec(html) || [])[1];
    if (!csrf) throw new Error('Token CSRF SAMSAT Sleman tidak ditemukan');
    const payload = {
        _csrfToken: csrf,
        nomer: nopol.digits,
        kode_belakang: nopol.suffix || '',
    };
    let body = null;
    for (let attempt = 0; attempt < 3; attempt++) {
        const img = await fetch(`${base}/cek/pajak/captcha?mode=puzzle&v=${Date.now()}${attempt}`, {
            headers: headers({ Referer: `${base}/cek/pajak` }),
            signal: AbortSignal.timeout(CONFIG.HTTP_TIMEOUT),
        });
        saveCookies(img);
        if (!img.ok) throw new Error(`Gagal mengambil captcha SAMSAT Sleman (HTTP ${img.status})`);
        const png = Buffer.from(await img.arrayBuffer());
        const slider = diySolvePuzzle(png);
        const res = await fetch(`${base}/cek/pages/getpajak`, {
            method: 'POST',
            headers: headers({
                'Content-Type': 'application/x-www-form-urlencoded',
                Accept: 'application/json',
                'X-Requested-With': 'XMLHttpRequest',
                Referer: `${base}/cek/pajak`,
                Origin: base,
            }),
            body: new URLSearchParams({ ...payload, captcha: String(slider) }),
            signal: AbortSignal.timeout(CONFIG.HTTP_TIMEOUT),
        });
        saveCookies(res);
        const text = await res.text();
        try {
            body = JSON.parse(text);
        } catch (_) {
            if (/Sesi formulir berakhir/i.test(text)) throw new Error('Sesi formulir SAMSAT Sleman berakhir, coba lagi');
            throw new Error(`Respon SAMSAT Sleman tidak valid (HTTP ${res.status})`);
        }
        if (body.status === 'success' && body.data) break;
        const msg = String(body.message || '');
        const wait = /Coba lagi dalam (\d+) detik/i.exec(msg);
        if (wait && attempt < 2) {
            await sleep((Number(wait[1]) + 1) * 1000);
            continue;
        }
        if (/Kode verifikasi salah|Posisi belum pas|kedaluwarsa/i.test(msg) && attempt < 2) continue;
        return { found: false, message: msg || 'Data kendaraan tidak ditemukan di SAMSAT Sleman' };
    }
    if (!body || body.status !== 'success' || !body.data) {
        return { found: false, message: (body && body.message) || 'Data kendaraan tidak ditemukan di SAMSAT Sleman' };
    }
    const d = body.data;
    if (d.vehicle_status === 'not_found') {
        return { found: false, message: 'Data kendaraan tidak ditemukan dalam sistem DIY (kemungkinan sudah mutasi)' };
    }
    const amt = (v) => {
        if (v === null || v === undefined || String(v).trim() === '') return null;
        const n = Number(v);
        return Number.isFinite(n) ? n : null;
    };
    const pkb = amt(d.pkb_total ?? d.pkb);
    const opsen = amt(d.opsen_total);
    const swd = amt(d.swdkllj_total ?? d.swdkllj);
    const total = pkb !== null && opsen !== null && swd !== null ? pkb + opsen + swd : amt(d.total ?? d.pkbswd);
    const joinedNopol = String(body.nopol || '').replace(/\s*-\s*/g, ' ').trim() || nopol.spaced;
    const clean = (v) => String(v ?? '').trim();
    const vehicle = [
        ['Nomor Polisi', joinedNopol],
        ['Merek', clean(d.nmmerekkb)],
        ['Model', clean(d.nmmodelkb)],
        ['Tahun', clean(d.tahunkb)],
    ];
    const tax = [
        ['PKB Pokok', pkb !== null && d.pkb_pokok != null ? money(d.pkb_pokok) : ''],
        ['PKB Denda', d.pkb_denda != null ? money(d.pkb_denda) : ''],
        ['PKB Total', pkb !== null ? money(pkb) : ''],
        ['Opsen PKB Pokok', d.opsen_pkb != null ? money(d.opsen_pkb) : ''],
        ['Opsen PKB Denda', d.opsen_denda != null ? money(d.opsen_denda) : ''],
        ['Opsen PKB Total', opsen !== null ? money(opsen) : ''],
        ['SWDKLLJ Pokok', d.swdkllj_pokok != null ? money(d.swdkllj_pokok) : ''],
        ['SWDKLLJ Denda', d.swdkllj_denda != null ? money(d.swdkllj_denda) : ''],
        ['SWDKLLJ Total', swd !== null ? money(swd) : ''],
        ['Total Pokok', d.total_pokok != null ? money(d.total_pokok) : ''],
        ['Total Denda', d.total_denda != null ? money(d.total_denda) : ''],
        ['Total Pajak', total !== null ? money(total) : ''],
        ['Tgl. Akhir PKB', textVal(d.tgakhirpkb)],
        ['Masa Berlaku STNK', textVal(d.tgakhirstnkb)],
    ];
    const deadlineStatus = diyDeadlineStatus(d.tgakhirpkb);
    const keterangan = clean(d.keterangan);
    const lunas = keterangan.replace(/\s+/g, '').toUpperCase() === 'LUNASBAYAR';
    const extra = [
        ['Status', d.vehicle_status === '03' ? 'Blokir' : deadlineStatus || (lunas ? 'Lunas Bayar' : '')],
        ['Keterangan', keterangan],
        ['Total (field server)', d.total != null ? money(d.total) : ''],
        ['PKB+SWDKLLJ (field server)', d.pkbswd != null && Number(d.pkbswd) !== 0 ? money(d.pkbswd) : ''],
    ];
    return {
        found: true,
        result: buildResult({
            source: 'samsatsleman.jogjaprov.go.id',
            title: 'Informasi Pajak Kendaraan — SAMSAT Sleman (DIY)',
            vehicle: fmtRows(vehicle),
            tax: fmtRows(tax),
            extra: fmtRows(extra),
            raw: { nopol: body.nopol, data: d },
        }),
    };
}

const LOOKUP = {
    riau: cekRiau,
    'sumatera-utara': cekSumut,
    'kalimantan-timur': cekKaltim,
    'kepulauan-riau': cekKepri,
    'sumatera-barat': cekSumbar,
    aceh: cekAceh,
    'sumatera-selatan': cekSumsel,
    jambi: cekJambi,
    banten: cekBanten,
    'sulawesi-tenggara': cekSultra,
    'diy-yogyakarta': cekDiy,
};


/* ================================================================== *
 * TELEGRAM API
 * ================================================================== */

const API_BASE = () => `https://api.telegram.org/bot${CONFIG.BOT_TOKEN}`;

async function tg(method, params = {}) {
    for (let attempt = 0; attempt < 3; attempt++) {
        try {
            const res = await fetch(`${API_BASE()}/${method}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(params),
                signal: AbortSignal.timeout((CONFIG.POLL_TIMEOUT + 15) * 1000),
            });
            const data = await res.json().catch(() => null);
            if (!data) throw new Error(`HTTP ${res.status}`);
            if (data.ok) return data.result;
            if (data.error_code === 429) {
                await sleep((data.parameters?.retry_after || 2) * 1000);
                continue;
            }
            if (data.description && /message is not modified/i.test(data.description)) return true;
            throw new Error(data.description || `Telegram error ${data.error_code}`);
        } catch (e) {
            if (attempt === 2) throw e;
            await sleep(800 * (attempt + 1));
        }
    }
}

const sendMessage = (chatId, text, extra = {}) =>
    tg('sendMessage', { chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true, ...extra });
const editMessage = (chatId, messageId, text, extra = {}) =>
    tg('editMessageText', { chat_id: chatId, message_id: messageId, text, parse_mode: 'HTML', disable_web_page_preview: true, ...extra });
const answerCb = (id, text = '') => tg('answerCallbackQuery', { callback_query_id: id, text }).catch(() => null);
const deleteMessage = (chatId, messageId) => tg('deleteMessage', { chat_id: chatId, message_id: messageId }).catch(() => null);
const sendChatAction = (chatId, action = 'typing') => tg('sendChatAction', { chat_id: chatId, action }).catch(() => null);

/* ================================================================== *
 * KEYBOARD
 * ================================================================== */

const btn = (text, data) => ({ text, callback_data: data });
const urlBtn = (text, url) => ({ text, url });
const kb = (rows) => ({ inline_keyboard: rows });

function mainKeyboard() {
    return kb([
        [btn('🔎 Cek Nopol', 'cek'), btn('🏝 Pilih Pulau', 'pulau')],
        [btn('🔠 Kode Plat', 'plates'), btn('ℹ️ Bantuan', 'help')],
    ]);
}

function regionKeyboard() {
    const rows = [];
    const list = DATA.regions;
    for (let i = 0; i < list.length; i += 2) {
        const row = list.slice(i, i + 2).map((r) => btn(`${r.emoji} ${r.name}`, `r:${r.id}`));
        rows.push(row);
    }
    rows.push([btn('⬅️ Menu Utama', 'menu')]);
    return kb(rows);
}

function provinceListKeyboard(regionId) {
    const region = REGION_BY_ID.get(regionId);
    if (!region) return regionKeyboard();
    const provs = DATA.provinces.filter((p) => p.region === regionId);
    const rows = [];
    for (let i = 0; i < provs.length; i += 2) {
        const row = provs.slice(i, i + 2).map((p) => btn(`✅ ${p.name}`, `p:${p.slug}`));
        rows.push(row);
    }
    rows.push([btn('⬅️ Pilih Pulau', 'pulau'), btn('🏠 Menu', 'menu')]);
    return kb(rows);
}

function provinceKeyboard(p) {
    const rows = [];
    const url = officialUrl(p);
    rows.push([btn('🔎 Cek Pajak Sekarang', `cek:${p.slug}`)]);
    if (url) {
        rows.push([urlBtn('🌐 Buka Situs Resmi', url)]);
    }
    rows.push([btn('⬅️ Daftar Provinsi', `r:${p.region}`), btn('🏠 Menu', 'menu')]);
    return kb(rows);
}

function appKeyboard(slug, idx = 0) {
    const detail = DATA.details[slug];
    if (!detail) return kb([[btn('⬅️ Kembali', `p:${slug}`)]]);
    const app = detail.apps[idx];
    const rows = [];
    const linkRows = [];
    for (const l of app.links || []) {
        const isApple = /apps\.apple\.com/.test(l.url);
        linkRows.push(urlBtn(isApple ? '🍎 App Store' : '▶️ Play Store', l.url));
    }
    if (linkRows.length) rows.push(linkRows);
    const appSwitch = detail.apps.map((a, i) => btn(`${i === idx ? '• ' : ''}${a.name.split(' (')[0]}`, `app:${slug}:${i}`));
    if (appSwitch.length > 1) rows.push(appSwitch);
    rows.push([btn('⬅️ Kembali ke Provinsi', `p:${slug}`)]);
    return kb(rows);
}

function resultKeyboard(p, nopol) {
    const rows = [];
    const url = officialUrl(p);
    if (url) rows.push([urlBtn('🌐 Buka Situs Resmi', url)]);
    rows.push([btn('🔄 Cek Nopol Lain', 'cek'), btn('🏝 Provinsi Lain', 'pulau')]);
    if (nopol) rows.push([btn(`🔁 Ulangi ${nopol.spaced}`, `again:${nopol.compact}`)]);
    rows.push([btn('🏠 Menu', 'menu')]);
    return kb(rows);
}

function needKeyboard(slug) {
    return kb([[btn('❌ Batal', 'cancel')], [btn('🏠 Menu', 'menu')]]);
}

/* ================================================================== *
 * TEKS MENU
 * ================================================================== */

const SEP = '━━━━━━━━━━━━━━━━━━━━';

function mainMenuText(firstName) {
    const stat = getStats();
    return [
        `👋 Halo${firstName ? ', <b>' + esc(firstName) + '</b>' : ''}!`,
        '',
        '🤖 <b>Bot Cek Pajak Kendaraan Bermotor</b>',
        'Cek pajak kendaraan berdasarkan <b>nomor polisi (nopol)</b> — otomatis ke server resmi provinsi.',
        '',
        SEP,
        `🏝️ Pulau: <b>${stat.regions}</b>  •  🏛️ Provinsi: <b>${stat.provinces}</b>`,
        `✅ Bisa dicek langsung: <b>${stat.live}</b>`,
        SEP,
        '',
        '📌 <b>Cara pakai:</b>',
        'Kirim nopol langsung ke sini, contoh:',
        '   <code>BM 1234 AB</code>  •  <code>BH 2024 AA</code>  •  <code>A 1 A</code>',
        'Atau tekan <b>🔎 Cek Nopol</b> lalu kirim nopolnya.',
        '',
        '🛈 <i>Bot ini hanya untuk cek pajak (PKB/SWDKLLJ). Data berasal dari situs resmi tiap provinsi.</i>',
    ].join('\n');
}

function getStats() {
    const c = { regions: DATA.regions.length, provinces: DATA.provinces.length, live: 0, app: 0, manual: 0, none: 0 };
    for (const p of DATA.provinces) c[p.status] = (c[p.status] || 0) + 1;
    return c;
}

function regionListText() {
    const rows = ['🏝️ <b>Pilih Pulau</b>', '', 'Tekan pulau untuk melihat daftar provinsinya:', ''];
    for (const r of DATA.regions) {
        const provs = DATA.provinces.filter((p) => p.region === r.id);
        rows.push(`${r.emoji} <b>${esc(r.name)}</b> — ${provs.length} provinsi`);
    }
    rows.push('', '✅ semua provinsi di daftar ini bisa dicek langsung lewat bot');
    return rows.join('\n');
}

function provinceListText(regionId) {
    const region = REGION_BY_ID.get(regionId);
    if (!region) return 'Pulau tidak ditemukan.';
    const provs = DATA.provinces.filter((p) => p.region === regionId);
    const lines = [`${region.emoji} <b>${esc(region.name)}</b>`, '', `${provs.length} provinsi:`, ''];
    for (const p of provs) {
        const codes = (PREFIXES_BY_PROV.get(p.slug) || []).join(', ');
        lines.push(`✅ <b>${esc(p.name)}</b>${codes ? ` — <code>${esc(codes)}</code>` : ''}`);
    }
    lines.push('', 'Tekan nama provinsi untuk info lengkap & tombol cek.');
    return lines.join('\n');
}

function helpText() {
    return [
        'ℹ️ <b>Bantuan</b>',
        '',
        '<b>1. Cek pakai nopol</b>',
        'Kirim nopol kayak biasanya, spasi/tanpa spasi sama aja:',
        '• <code>BM 1234 AB</code> → Riau',
        '• <code>BH 2024 AA</code> → Jambi',
        '• <code>A 1 A</code> → Banten',
        '• <code>KT 1234 AB</code> → Kalimantan Timur',
        '• <code>DT 1234 AB</code> → Sulawesi Tenggara',
        '',
        'Bot mengenali provinsi dari <b>kode plat</b> di depan, lalu mengecek langsung ke server resmi provinsi tersebut.',
        '',
        '<b>2. Pilih pulau → provinsi</b>',
        'Lihat daftar plat, wilayah, dan situs resmi tiap provinsi.',
        '',
        '<b>3. Data yang dibutuhkan situs resmi</b>',
        'Beberapa provinsi minta tambahan:',
        '• 5 karakter terakhir nomor rangka (Sumbar, Aceh, Sumsel, Sultra)',
        '• NIK 16 digit (khusus Aceh)',
        'Bot akan menanyakannya kalau diperlukan.',
        '',
        '<b>4. Hasil</b>',
        'Data kendaraan (merek, tipe, tahun, warna, dll) + rincian pajak (PKB, denda, SWDKLLJ, opsen, total) sesuai yang ditampilkan situs resmi.',
        '',
        `<i>Sumber direktori: samsat.info — ${esc(BASE_URL)}</i>`,
    ].join('\n');
}

function platesInfoText() {
    const groups = new Map();
    for (const [code, slug] of Object.entries(DATA.plates)) {
        const p = PROV_BY_SLUG.get(slug);
        if (!p) continue;
        if (!groups.has(slug)) groups.set(slug, { p, codes: [] });
        groups.get(slug).codes.push(code);
    }
    const rows = ['🔠 <b>Kode Plat Nomor Indonesia</b>', ''];
    for (const r of DATA.regions) {
        const items = [...groups.values()]
            .filter((g) => g.p.region === r.id)
            .sort((a, b) => a.codes[0].localeCompare(b.codes[0]));
        if (!items.length) continue;
        rows.push(`${r.emoji} <b>${esc(r.name)}</b>`);
        for (const it of items) {
            rows.push(`  <code>${esc(it.codes.sort((a, b) => a.length - b.length || a.localeCompare(b)).join(', '))}</code> — ${esc(it.p.name)}`);
        }
        rows.push('');
    }
    rows.push('Kirim nopol untuk dicek, contoh <code>A 1234 AB</code>.');
    return rows.join('\n');
}

function provinceDetailText(p) {
    return provinceCardText(p);
}

function appGuideText(slug, idx = 0) {
    const detail = DATA.details[slug];
    if (!detail) return 'Panduan tidak tersedia.';
    const app = detail.apps[idx] || detail.apps[0];
    const lines = [`📱 <b>${esc(app.name)}</b>`, '', esc(app.description), ''];
    app.steps.forEach((st, i) => {
        lines.push(`${i + 1}. <b>${esc(st.title)}</b>`);
        lines.push(`   ${esc(st.description)}`);
    });
    if (detail.statement) lines.push('', `ℹ️ ${esc(detail.statement)}`);
    lines.push('', `<i>Sumber: ${esc(detail.url)}</i>`);
    return lines.join('\n');
}

/* Pesan untuk provinsi yang sudah dihapus dari bot (situsnya tidak bisa dicek otomatis) */
function manualText(p) {
    return [
        `🚫 <b>${esc(p.name)} belum tersedia di bot</b>`,
        SEP,
        '',
        `Situs resmi ${esc(p.name)} tidak bisa diakses otomatis oleh bot (butuh captcha/verifikasi manual atau sedang tidak bisa dihubungi).`,
        '',
        'Provinsi ini <b>dihapus</b> dari daftar bot. Silakan cek lewat kanal resmi provinsi tersebut atau aplikasi <b>SIGNAL</b> (Samsat Digital Nasional).',
    ].join('\n');
}

/* ================================================================== *
 * FORMAT HASIL
 * ================================================================== */

function formatResult(p, nopol, res) {
    const r = res.result;
    const lines = [];
    lines.push(`✅ <b>Data Ditemukan</b>`);
    lines.push(`${SEP}`);
    lines.push(`🏷️ <b>Nopol:</b> <code>${esc(nopol.spaced)}</code>`);
    lines.push(`🏛️ <b>Provinsi:</b> ${esc(p.name)}`);
    lines.push(`🖥️ <b>Sumber:</b> ${esc(r.source)}`);
    lines.push('');
    if (r.vehicle?.length) {
        lines.push('🚘 <b>Data Kendaraan</b>');
        for (const [k, v] of r.vehicle) lines.push(`• ${esc(k)}: <b>${esc(v)}</b>`);
        lines.push('');
    }
    if (r.tax?.length) {
        lines.push('💰 <b>Rincian Pajak</b>');
        for (const [k, v] of r.tax) lines.push(`• ${esc(k)}: <b>${esc(v)}</b>`);
        lines.push('');
    }
    if (r.extra?.length) {
        for (const [k, v] of r.extra) lines.push(`• ${esc(k)}: ${esc(v)}`);
        if (r.extra.length) lines.push('');
    }
    lines.push(`${SEP}`);
    lines.push(`<i>${esc(r.title)} — data dari situs resmi, bisa berubah sewaktu-waktu.</i>`);
    return lines.join('\n');
}

function notFoundText(p, nopol, msg) {
    return [
        `⚠️ <b>Data Tidak Ditemukan</b>`,
        `${SEP}`,
        `🏷️ <b>Nopol:</b> <code>${esc(nopol.spaced)}</code>`,
        `🏛️ <b>Provinsi:</b> ${esc(p.name)}`,
        '',
        `Pesan server: <i>${esc(msg || 'Data kendaraan tidak ditemukan')}</i>`,
        '',
        'Kemungkinan penyebab:',
        '• Nopol salah ketik / bukan format yang benar',
        '• Kendaraan pindah wilayah (mutasi)',
        '• Data belum sinkron di server resmi',
        '',
        'Coba cek ulang di situs resmi lewat tombol di bawah.',
    ].join('\n');
}


/* ================================================================== *
 * STATE PERCAKAPAN
 * ================================================================== */

const STATES = new Map(); // chatId -> { kind, slug, nopol, ctx, until }

function setState(chatId, st) {
    STATES.set(chatId, { ...st, until: Date.now() + CONFIG.STATE_TTL_MS });
}
function getState(chatId) {
    const st = STATES.get(chatId);
    if (!st) return null;
    if (st.until < Date.now()) {
        STATES.delete(chatId);
        return null;
    }
    return st;
}
function clearState(chatId) {
    STATES.delete(chatId);
}

/* ================================================================== *
 * PROGRESS ANIMASI
 * ================================================================== */

const PROGRESS_FRAMES = [
    '🔍 Mencari data kendaraan...',
    '🔍 Mencari data kendaraan..',
    '🔍 Mencari data kendaraan.',
    '🛰️ Menghubungi server resmi...',
    '🛰️ Menghubungi server resmi..',
    '🛰️ Menghubungi server resmi.',
    '📄 Menyusun rincian pajak...',
    '📄 Menyusun rincian pajak..',
    '⏳ Hampir selesai...',
];

function progressText(frame, provinceName) {
    return [
        `⏳ <b>Sedang mengecek pajak kendaraan</b>`,
        SEP,
        `🏛️ Provinsi: <b>${esc(provinceName)}</b>`,
        '',
        `${frame}`,
        '',
        `<i>Server resmi kadang butuh beberapa detik. Mohon tunggu ya...</i>`,
    ].join('\n');
}

async function runWithProgress(chatId, messageId, provinceName, task) {
    const started = Date.now();
    let i = 0;
    let done = false;
    let lastEdit = 0;
    const tick = async () => {
        if (done) return;
        const now = Date.now();
        if (now - lastEdit >= CONFIG.PROGRESS_DELAY) {
            lastEdit = now;
            await editMessage(chatId, messageId, progressText(PROGRESS_FRAMES[i % PROGRESS_FRAMES.length], provinceName)).catch(() => {});
            i++;
        }
    };
    const timer = setInterval(tick, Math.max(200, Math.floor(CONFIG.PROGRESS_DELAY / 2)));
    let result;
    let error;
    try {
        result = await task();
    } catch (e) {
        error = e;
    }
    done = true;
    clearInterval(timer);
    const elapsed = Date.now() - started;
    if (elapsed < CONFIG.MIN_PROGRESS_MS) await sleep(CONFIG.MIN_PROGRESS_MS - elapsed);
    return { result, error };
}

/* ================================================================== *
 * CEK PAJAK — ORKESTRATOR
 * ================================================================== */

function notePrefix(slug, text) {
    return `${text}\n\n<i>Catatan: kode plat ini terdaftar untuk ${esc(slug)}.</i>`;
}

async function startCek(chatId, slug, nopolCompact) {
    const p = PROV_BY_SLUG.get(slug);
    if (!p) return sendMessage(chatId, 'Provinsi tidak dikenal. Pilih lewat menu 🏝 Pilih Pulau.', { reply_markup: mainKeyboard() });
    const st = getState(chatId);
    const nopol = parseNopol(nopolCompact);
    if (!nopol) {
        setState(chatId, { kind: 'nopol', slug });
        return sendMessage(
            chatId,
            [`🔎 <b>Cek Pajak — ${esc(p.name)}</b>`, '', 'Kirim <b>nomor polisi</b> kendaraan, contoh:', `<code>${esc((PREFIXES_BY_PROV.get(slug) || ['B'])[0])} 1234 AB</code>`, '', `<i>Kode plat provinsi ini: ${esc((PREFIXES_BY_PROV.get(slug) || []).join(', ') || '-')}</i>`].join('\n'),
            { reply_markup: needKeyboard(slug) }
        );
    }
    const userSlug = nopol.provSlug;
    if (userSlug && userSlug !== slug && PROV_BY_SLUG.get(userSlug)) {
        const target = PROV_BY_SLUG.get(userSlug);
        // pengguna pilih provinsi tertentu tapi kode plat milik provinsi lain → ikuti kode plat
        await sendMessage(chatId, `ℹ️ Kode plat <code>${esc(nopol.prefix)}</code> milik <b>${esc(target.name)}</b>, bukan ${esc(p.name)}. Bot alihkan ke ${esc(target.name)}.`);
        return processNopol(chatId, nopol, target, st);
    }
    return processNopol(chatId, nopol, p, st);
}

async function processNopol(chatId, nopol, p, st) {
    const ctx = st?.ctx || {};
    if (p.status !== 'live') {
        clearState(chatId);
        return sendMessage(chatId, manualText(p), { reply_markup: mainKeyboard() });
    }
    const adapter = LOOKUP[p.slug];
    if (!adapter) {
        return sendMessage(chatId, manualText(p), { reply_markup: mainKeyboard() });
    }
    const msg = await sendMessage(chatId, progressText(PROGRESS_FRAMES[0], p.name), { reply_markup: kb([[btn('❌ Batal', 'cancel')]]) });
    sendChatAction(chatId, 'find_location');
    const { result, error } = await runWithProgress(chatId, msg.message_id, p.name, () => adapter(p, nopol, ctx));
    if (error) {
        clearState(chatId);
        const errText = [
            `⚠️ <b>Gagal Mengecek</b>`,
            SEP,
            `🏛️ Provinsi: <b>${esc(p.name)}</b>`,
            `🏷️ Nopol: <code>${esc(nopol.spaced)}</code>`,
            '',
            `Penyebab: <i>${esc(error.message || 'tidak diketahui')}</i>`,
            '',
            'Server resmi mungkin sedang sibuk/down. Coba lagi nanti atau cek manual lewat situs resmi.',
        ].join('\n');
        return editMessage(chatId, msg.message_id, errText, { reply_markup: resultKeyboard(p, nopol) }).catch(() => {});
    }
    if (result.need) {
        setState(chatId, { kind: result.need, slug: p.slug, nopol: nopol.compact, ctx });
        const label = result.need === 'nik' ? 'NIK (16 digit angka)' : (p.slug === 'sulawesi-tenggara' ? '5 karakter terakhir nomor rangka' : '5 digit terakhir nomor rangka');
        return editMessage(
            chatId,
            msg.message_id,
            [`📝 <b>Data Tambahan — ${esc(p.name)}</b>`, SEP, `🏷️ Nopol: <code>${esc(nopol.spaced)}</code>`, '', `Server ${esc(p.name)} meminta <b>${esc(label)}</b>.`, '', result.prompt || `Kirim ${esc(label)}:`].join('\n'),
            { reply_markup: needKeyboard(p.slug) }
        ).catch(() => {});
    }
    clearState(chatId);
    if (!result.found) {
        return editMessage(chatId, msg.message_id, notFoundText(p, nopol, result.message), {
            reply_markup: resultKeyboard(p, nopol),
        }).catch(() => {});
    }
    let out = formatResult(p, nopol, result);
    if (out.length > 4000) out = out.slice(0, 3970) + '\n...';
    return editMessage(chatId, msg.message_id, out, { reply_markup: resultKeyboard(p, nopol) }).catch(() => {});
}

/* Pesan untuk kode plat provinsi yang dihapus dari bot (situs tidak bisa dicek otomatis) */
function unsupportedPlateText(prefix, plateSlug) {
    const p = plateSlug ? ALL_PROV_BY_SLUG.get(plateSlug) : null;
    const lines = [
        `🚫 <b>Kode plat <code>${esc(prefix)}</code>${p ? ` (${esc(p.name)})` : ''} belum didukung bot</b>`,
        SEP,
        '',
        p
            ? `Situs resmi ${esc(p.name)} tidak bisa dicek otomatis (butuh captcha/verifikasi manual atau sedang tidak bisa dihubungi), jadi provinsi ini dihapus dari bot.`
            : 'Kode plat ini belum dikenali bot.',
        '',
        `Bot hanya melayani ${DATA.provinces.length} provinsi yang bisa dicek otomatis. Ketik /pulau untuk daftarnya.`,
        '',
        'Untuk provinsi lain, cek lewat situs resmi provinsi atau aplikasi <b>SIGNAL</b> (Samsat Digital Nasional).',
    ];
    return lines.join('\n');
}

async function handleFreeNopol(chatId, text) {
    const nopol = parseNopol(text);
    if (!nopol) return false;
    clearState(chatId);
    const st = getState(chatId);
    if (!nopol.provSlug) {
        await sendMessage(chatId, unsupportedPlateText(nopol.prefix, nopol.plateSlug), {
            reply_markup: kb([
                [urlBtn('📲 SIGNAL (Play Store)', SIGNAL_PLAY), urlBtn('📲 SIGNAL (App Store)', SIGNAL_APPLE)],
                [btn('🏝 Pilih Pulau', 'pulau'), btn('🏠 Menu', 'menu')],
            ]),
        });
        return true;
    }
    const p = PROV_BY_SLUG.get(nopol.provSlug);
    const keepCtx = st && (st.kind === 'nopol' || st.kind === 'again') ? null : st;
    return processNopol(chatId, nopol, p, keepCtx);
}

/* ================================================================== *
 * HANDLER PESAN
 * ================================================================== */

async function handleMessage(msg) {
    const chatId = msg.chat.id;
    const from = msg.from || {};
    const text = (msg.text || '').trim();
    if (!text) {
        return sendMessage(chatId, '🖼️ Maaf, saat ini bot hanya menerima pesan teks berisi nomor polisi.', { reply_markup: mainKeyboard() });
    }
    const cmd = text.split(/\s+/)[0].toLowerCase().replace(/@\w+$/, '');

    if (cmd === '/start' || cmd === '/menu') {
        clearState(chatId);
        return sendMessage(chatId, mainMenuText(from.first_name), { reply_markup: mainKeyboard() });
    }
    if (cmd === '/help' || cmd === '/bantuan') {
        return sendMessage(chatId, helpText(), { reply_markup: kb([[btn('🏠 Menu', 'menu')]]) });
    }
    if (cmd === '/pulau') {
        clearState(chatId);
        return sendMessage(chatId, regionListText(), { reply_markup: regionKeyboard() });
    }
    if (cmd === '/plat' || cmd === '/kodeplat') {
        return sendMessage(chatId, platesInfoText(), { reply_markup: kb([[btn('🏝 Pilih Pulau', 'pulau')], [btn('🏠 Menu', 'menu')]]) });
    }
    if (cmd === '/cek') {
        const rest = text.slice(cmd.length).trim();
        if (rest) return handleFreeNopol(chatId, rest);
        clearState(chatId);
        setState(chatId, { kind: 'nopol' });
        return sendMessage(chatId, ['🔎 <b>Cek Nopol</b>', '', 'Kirim nomor polisi kendaraan kamu, contoh:', '<code>BM 1234 AB</code>', '<code>AB 1234 CD</code>', '<code>KT 1234 AB</code>'].join('\n'), {
            reply_markup: kb([[btn('❌ Batal', 'cancel')]]),
        });
    }
    if (cmd === '/id') {
        return sendMessage(chatId, `🆔 Chat ID: <code>${chatId}</code>`);
    }
    if (cmd === '/ping') {
        return sendMessage(chatId, '🏓 Pong! Bot aktif.');
    }
    if (cmd.startsWith('/')) {
        return sendMessage(chatId, '❓ Perintah tidak dikenal. Tekan tombol di menu ya.', { reply_markup: mainKeyboard() });
    }

    // State: menunggu nopol (dari tombol cek)
    const st = getState(chatId);
    if (st?.kind === 'nopol') {
        const parsed = parseNopol(text);
        if (!parsed) {
            // mungkin user mengirim angka saja setelah nopol sebelumnya
            return sendMessage(chatId, '⚠️ Format nopol tidak valid. Contoh yang benar: <code>BM 1234 AB</code>', { reply_markup: needKeyboard(st.slug) });
        }
        if (!parsed.provSlug) {
            clearState(chatId);
            return sendMessage(chatId, unsupportedPlateText(parsed.prefix, parsed.plateSlug), {
                reply_markup: kb([
                    [urlBtn('📲 SIGNAL (Play Store)', SIGNAL_PLAY), urlBtn('📲 SIGNAL (App Store)', SIGNAL_APPLE)],
                    [btn('🏝 Pilih Pulau', 'pulau'), btn('🏠 Menu', 'menu')],
                ]),
            });
        }
        const p = st.slug ? PROV_BY_SLUG.get(st.slug) : PROV_BY_SLUG.get(parsed.provSlug);
        if (!p) {
            clearState(chatId);
            return sendMessage(chatId, unsupportedPlateText(parsed.prefix, parsed.plateSlug), {
                reply_markup: kb([[btn('🏝 Pilih Pulau', 'pulau')], [btn('🏠 Menu', 'menu')]]),
            });
        }
        if (st.slug && parsed.provSlug && parsed.provSlug !== st.slug) {
            const target = PROV_BY_SLUG.get(parsed.provSlug);
            await sendMessage(chatId, `ℹ️ Kode plat <code>${esc(parsed.prefix)}</code> milik <b>${esc(target.name)}</b>. Bot alihkan ke ${esc(target.name)}.`);
            clearState(chatId);
            return processNopol(chatId, parsed, target, null);
        }
        return processNopol(chatId, parsed, p, st);
    }

    // State: menunggu nomor rangka
    if (st?.kind === 'noRangka') {
        const p0 = PROV_BY_SLUG.get(st.slug);
        const alnum = p0 && p0.slug === 'sulawesi-tenggara';
        const digits = alnum ? text.replace(/[^A-Za-z0-9]/g, '').toUpperCase() : text.replace(/\D/g, '');
        if (digits.length !== 5) {
            return sendMessage(
                chatId,
                alnum
                    ? '⚠️ Nomor rangka harus <b>5 karakter terakhir</b> (huruf/angka). Contoh: <code>ABCDE</code> atau <code>12345</code>\nCek lagi di STNK ya.'
                    : '⚠️ Nomor rangka harus <b>5 digit angka</b>. Contoh: <code>12345</code>\nCek lagi di STNK ya.',
                { reply_markup: needKeyboard(st.slug) }
            );
        }
        const nopol = parseNopol(st.nopol);
        const p = PROV_BY_SLUG.get(st.slug);
        if (!nopol || !p) { clearState(chatId); return sendMessage(chatId, 'Sesi berakhir. Silakan mulai lagi dari menu.', { reply_markup: mainKeyboard() }); }
        const ctx = { ...(st.ctx || {}), noRangka: digits };
        setState(chatId, { ...st, ctx });
        return processNopol(chatId, nopol, p, { ctx });
    }

    // State: menunggu NIK (Aceh)
    if (st?.kind === 'nik') {
        const digits = text.replace(/\D/g, '');
        if (digits.length !== 16) {
            return sendMessage(chatId, '⚠️ NIK harus <b>16 digit angka</b>. Contoh: <code>1101010101010001</code>\nPastikan sesuai KTP pemilik di STNK.', {
                reply_markup: needKeyboard(st.slug),
            });
        }
        const nopol = parseNopol(st.nopol);
        const p = PROV_BY_SLUG.get(st.slug);
        if (!nopol || !p) { clearState(chatId); return sendMessage(chatId, 'Sesi berakhir. Silakan mulai lagi dari menu.', { reply_markup: mainKeyboard() }); }
        const ctx = { ...(st.ctx || {}), nik: digits };
        setState(chatId, { ...st, ctx });
        return processNopol(chatId, nopol, p, { ctx });
    }

    // Bebas: anggap nopol
    const handled = await handleFreeNopol(chatId, text);
    if (!handled) {
        return sendMessage(chatId, '🤔 Bot belum paham pesanmu. Kirim nomor polisi (contoh: <code>BM 1234 AB</code>) atau pakai tombol menu.', {
            reply_markup: mainKeyboard(),
        });
    }
}

/* ================================================================== *
 * HANDLER CALLBACK
 * ================================================================== */

async function handleCallback(cq) {
    const chatId = cq.message?.chat?.id;
    const messageId = cq.message?.message_id;
    const data = String(cq.data || '');
    if (!chatId || !messageId) return answerCb(cq.id, 'Pesan sudah kedaluwarsa.');
    const [op, a, b] = data.split(':');

    try {
        if (op === 'menu') {
            clearState(chatId);
            await answerCb(cq.id, '🏠 Menu Utama');
            return editMessage(chatId, messageId, mainMenuText(cq.from?.first_name), { reply_markup: mainKeyboard() });
        }
        if (op === 'pulau') {
            clearState(chatId);
            await answerCb(cq.id, '🏝 Pilih Pulau');
            return editMessage(chatId, messageId, regionListText(), { reply_markup: regionKeyboard() });
        }
        if (op === 'r') {
            const region = REGION_BY_ID.get(a);
            if (!region) return answerCb(cq.id, 'Pulau tidak ditemukan.');
            await answerCb(cq.id, `${region.emoji} ${region.name}`);
            return editMessage(chatId, messageId, provinceListText(a), { reply_markup: provinceListKeyboard(a) });
        }
        if (op === 'p') {
            const p = PROV_BY_SLUG.get(a);
            if (!p) return answerCb(cq.id, 'Provinsi tidak ditemukan.');
            await answerCb(cq.id, `${STATUS_META[p.status]?.icon || ''} ${p.name}`);
            return editMessage(chatId, messageId, provinceDetailText(p), { reply_markup: provinceKeyboard(p) });
        }
        if (op === 'app') {
            return answerCb(cq.id, 'Panduan tidak tersedia.');
        }
        if (op === 'help') {
            await answerCb(cq.id, 'ℹ️ Bantuan');
            return editMessage(chatId, messageId, helpText(), { reply_markup: kb([[btn('🏠 Menu', 'menu')]]) });
        }
        if (op === 'plates') {
            await answerCb(cq.id, '🔠 Kode Plat');
            return editMessage(chatId, messageId, platesInfoText(), { reply_markup: kb([[btn('🏝 Pilih Pulau', 'pulau')], [btn('🏠 Menu', 'menu')]]) });
        }
        if (op === 'cek') {
            clearState(chatId);
            if (a) {
                const p = PROV_BY_SLUG.get(a);
                if (!p) {
                    await answerCb(cq.id, 'Provinsi tidak tersedia di bot.');
                    return editMessage(chatId, messageId, mainMenuText(cq.from?.first_name), { reply_markup: mainKeyboard() }).catch(() => {});
                }
                await answerCb(cq.id, '🔎 Mulai Cek');
                setState(chatId, { kind: 'nopol', slug: a });
                return editMessage(chatId, messageId, [`🔎 <b>Cek Pajak — ${esc(p?.name || '')}</b>`, '', 'Kirim <b>nomor polisi</b> kendaraan kamu:', '', `<code>${esc((PREFIXES_BY_PROV.get(a) || ['A'])[0])} 1234 AB</code>`, '', `<i>Kode plat provinsi ini: ${esc((PREFIXES_BY_PROV.get(a) || []).join(', ') || '-')}</i>`].join('\n'), { reply_markup: needKeyboard(a) });
            }
            await answerCb(cq.id, '🔎 Cek Nopol');
            setState(chatId, { kind: 'nopol' });
            return editMessage(chatId, messageId, ['🔎 <b>Cek Nopol</b>', '', 'Kirim nomor polisi kendaraan kamu, contoh:', '<code>BM 1234 AB</code>', '<code>BH 2024 AA</code>', '<code>KT 1234 AB</code>', '', '<i>Boleh pakai spasi atau tidak.</i>'].join('\n'), { reply_markup: needKeyboard(null) });
        }
        if (op === 'again') {
            clearState(chatId);
            const parsed = parseNopol(a);
            const p = parsed && parsed.provSlug ? PROV_BY_SLUG.get(parsed.provSlug) : null;
            if (!parsed) return answerCb(cq.id, 'Nopol tidak valid.');
            if (!p) {
                await answerCb(cq.id, 'Provinsi tidak tersedia');
                return editMessage(chatId, messageId, unsupportedPlateText(parsed.prefix, parsed.plateSlug), { reply_markup: mainKeyboard() }).catch(() => {});
            }
            await answerCb(cq.id, `🔁 ${parsed.spaced}`);
            return processNopol(chatId, parsed, p, null);
        }
        if (op === 'cancel') {
            clearState(chatId);
            await answerCb(cq.id, '❌ Dibatalkan');
            return editMessage(chatId, messageId, mainMenuText(cq.from?.first_name), { reply_markup: mainKeyboard() });
        }
        return answerCb(cq.id, '');
    } catch (e) {
        console.error('[callback]', op, e.message);
        return answerCb(cq.id, 'Terjadi kesalahan, coba lagi.');
    }
}

/* ================================================================== *
 * POLLING
 * ================================================================== */

let polling = true;
async function pollLoop() {
    let offset = 0;
    let backoff = 1000;
    console.log(`[samsat] Bot started — ${DATA.regions.length} pulau, ${DATA.provinces.length} provinsi.`);
    while (polling) {
        try {
            const updates = await tg('getUpdates', { offset, timeout: CONFIG.POLL_TIMEOUT, allowed_updates: ['message', 'callback_query'] });
            backoff = 1000;
            for (const up of updates || []) {
                offset = Math.max(offset, up.update_id + 1);
                if (up.message) {
                    handleMessage(up.message).catch((e) => console.error('[message]', e.message));
                } else if (up.callback_query) {
                    handleCallback(up.callback_query).catch((e) => console.error('[callback]', e.message));
                }
            }
        } catch (e) {
            if (/Not Found|Unauthorized|invalid token/i.test(e.message || '')) {
                console.error('[samsat] Token bot tidak valid. Isi CONFIG.BOT_TOKEN di file ini.');
                break;
            }
            console.error('[poll]', e.message);
            await sleep(backoff);
            backoff = Math.min(backoff * 2, 15000);
        }
    }
}

/* ================================================================== *
 * CLI OPSIONAL
 * ================================================================== */

async function cli() {
    const args = process.argv.slice(2);
    if (!args.length) return false;
    const cmd = args[0];
    if (cmd === 'resign' || cmd === 'sign') {
        const parts = resign();
        console.log(JSON.stringify({ time: '0ms', status: true, result: { resigned: true, _p: parts } }, null, 2));
        return true;
    }
    if (cmd === 'cek' || cmd === 'pajak') {
        const nopol = parseNopol(args[1]);
        if (!nopol) { console.error('Format: node samsat.js cek "BM 1234 AB" [rangka] [nik]'); process.exitCode = 1; return true; }
        const p = nopol.provSlug ? PROV_BY_SLUG.get(nopol.provSlug) : null;
        if (!p) {
            const pr = nopol.plateSlug ? ALL_PROV_BY_SLUG.get(nopol.plateSlug) : null;
            console.error(`Kode plat ${nopol.prefix}${pr ? ` (${pr.name})` : ''} belum didukung bot — provinsi ini tidak bisa dicek otomatis / sudah dihapus.`);
            process.exitCode = 1;
            return true;
        }
        const ctx = { noRangka: args[2] || '', nik: args[3] || '' };
        const adapter = LOOKUP[p.slug];
        const started = Date.now();
        let result;
        if (!adapter) {
            result = { found: false, unsupported: true, province: p, text: provinceCardText(p) };
        } else {
            result = await adapter(p, nopol, ctx);
            if (result.found) result.text = formatResult(p, nopol, result);
        }
        const envelope = { time: `${Date.now() - started}ms`, status: !!result.found, result };
        console.log(JSON.stringify(envelope, null, 2));
        return true;
    }
    if (cmd === 'pulau' || cmd === 'provinsi') {
        const result = cmd === 'pulau'
            ? { regions: DATA.regions.map((r) => ({ ...r, provinces: DATA.provinces.filter((p) => p.region === r.id).map((p) => p.name) })) }
            : { provinces: DATA.provinces };
        console.log(JSON.stringify({ time: '0ms', status: true, result }, null, 2));
        return true;
    }
    if (cmd === 'menu') {
        console.log(mainMenuText('Tester'));
        console.log('\n' + regionListText());
        return true;
    }
    if (cmd === 'help' || cmd === '--help' || cmd === '-h') {
        console.log(`Samsat Cek Pajak Bot (satu file, tanpa dependency, tanpa .env)

Pemakaian:
  node samsat.js                       → jalankan bot Telegram (long polling)
  node samsat.js cek "BM 1234 AB" [5digit rangka] [NIK]  → cek via CLI (JSON)
  node samsat.js pulau                 → daftar pulau
  node samsat.js provinsi              → daftar provinsi + status
  node samsat.js menu                  → preview teks menu
  node samsat.js resign                → hitung ulang kunci integritas (setelah ganti Creator/Saluran)

Isi CONFIG.BOT_TOKEN di bagian atas file dengan token dari @BotFather.`);
        return true;
    }
    console.error('Perintah tidak dikenal:', cmd);
    process.exitCode = 1;
    return true;
}

/* ================================================================== *
 * ENTRY POINT
 * ================================================================== */

if (require.main === module) {
    cli()
        .then((handled) => {
            if (handled) return;
            if (!CONFIG.BOT_TOKEN || CONFIG.BOT_TOKEN === 'ISI_TOKEN_BOT_DISINI') {
                console.error('[samsat] Isi CONFIG.BOT_TOKEN dulu di bagian atas file (ambil dari @BotFather).');
                process.exitCode = 1;
                return;
            }
            pollLoop().catch((e) => {
                console.error('[fatal]', e.message);
                process.exitCode = 1;
            });
        })
        .catch((e) => {
            console.error(e);
            process.exitCode = 1;
        });
}

module.exports = {
    BASE_URL, CONFIG, DATA,
    parseNopol, parseSimpleForm, htmlText, money, decodeHtml,
    provinceCardText, provinceDetailText, appGuideText, manualText, formatResult, notFoundText,
    mainMenuText, regionListText, provinceListText, helpText, platesInfoText, getStats,
    mainKeyboard, regionKeyboard, provinceListKeyboard, provinceKeyboard, appKeyboard, resultKeyboard,
    LOOKUP, PROV_BY_SLUG, PROV_BY_ID, PREFIXES_BY_PROV,
    tg, sendMessage, editMessage, handleMessage, handleCallback,
};
