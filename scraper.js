/**
 * Samsat.info Scraper — Direktori Cek Pajak Kendaraan Bermotor
 * Creator: Rev
 * Saluran: t.me/ddosrevv
 * Base: https://samsat.info/cek-pajak-kendaraan-bermotor-online
 * Note: silakan modifikasi & share lagi, tapi jangan hapus header Creator & Saluran.
 *
 * Yang di-scrape (semuanya dari samsat.info):
 *   - 7 pulau/wilayah + 38 provinsi (nama, singkatan, logo, wilayah plat, link resmi / halaman detail)
 *   - Halaman TNKB: 57 kode plat nomor + lingkup wilayah (kota/kabupaten)
 *   - 3 halaman detail internal (Jawa Tengah, Kalimantan Selatan, Sulawesi Selatan):
 *     panduan aplikasi resmi, langkah-langkah, link Play Store/App Store, wilayah tercakup
 *
 * Hasil ditulis ke SATU file JS: samsat-data.js (module.exports = {...})
 *
 * Pemakaian:
 *   node scraper.js                -> scrape semua, tulis samsat-data.js
 *   node scraper.js --out hasil.js -> tulis ke file lain
 *   node scraper.js --json         -> sekalian tulis samsat-data.json
 *   node scraper.js resign         -> hitung ulang kunci integritas setelah ganti Creator/Saluran
 *   node scraper.js --help
 *
 * Catatan teknis:
 *   - samsat.info melindungi halaman detail dari akses langsung (403 "Restricted"),
 *     jadi scraper mencoba fetch langsung dulu lalu fallback ke reader publik r.jina.ai.
 *   - Tanpa dependency (hanya modul bawaan Node.js). Butuh Node 18+ (fetch bawaan).
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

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

/* Ganti Creator/Saluran di header lalu jalankan: node scraper.js resign */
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

const CREATOR = 'Rev';
const SALURAN = 't.me/ddosrevv';
const BASE = 'https://samsat.info';
const URLS = {
    direktori: `${BASE}/cek-pajak-kendaraan-bermotor-online`,
    tnkb: `${BASE}/daftar-lengkap-kode-plat-nomor-polisi-kendaraan-daerah-di-indonesia`,
};
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const TIMEOUT = 30000;
const JINA_TIMEOUT = 90000;

/* ------------------------------------------------------------------ *
 * REGION: id + emoji tampilan untuk tiap pulau
 * ------------------------------------------------------------------ */
const REGION_META = {
    'Jawa': { id: 'jawa', emoji: '🏯' },
    'Bali & Nusa Tenggara': { id: 'bali-nt', emoji: '🏝️' },
    'Sumatera': { id: 'sumatera', emoji: '🌴' },
    'Kalimantan': { id: 'kalimantan', emoji: '🌳' },
    'Sulawesi': { id: 'sulawesi', emoji: '🐚' },
    'Maluku': { id: 'maluku', emoji: '🐠' },
    'Papua': { id: 'papua', emoji: '🦜' },
};

/* ------------------------------------------------------------------ *
 * UTIL
 * ------------------------------------------------------------------ */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function decodeHtml(s) {
    return String(s ?? '')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#0*39;|&apos;/g, "'")
        .replace(/&nbsp;/g, ' ')
        .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
        .replace(/&#(\d+);/g, (_, d) => String.fromCharCode(Number(d)));
}

/** HTML -> teks polos (rapi, baris baru dipertahankan seperlunya) */
function textOf(html) {
    return decodeHtml(
        String(html ?? '')
            .replace(/<script[\s\S]*?<\/script>/gi, ' ')
            .replace(/<style[\s\S]*?<\/style>/gi, ' ')
            .replace(/<br\s*\/?>/gi, '\n')
            .replace(/<\/(p|div|li|tr|h\d|section|td|th)>/gi, '\n')
            .replace(/<[^>]+>/g, ' ')
    )
        .replace(/[ \t\u00a0]+/g, ' ')
        .replace(/\n\s*\n+/g, '\n')
        .trim();
}

/** teks satu baris */
function inline(html) {
    return textOf(html).replace(/\s*\n\s*/g, ' ').trim();
}

function slugify(s) {
    return String(s ?? '')
        .toLowerCase()
        .normalize('NFKD')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

/** normalisasi nama wilayah untuk pencocokan (Kota/Kab. dibuang, hanya huruf) */
function normArea(s) {
    return String(s ?? '')
        .toLowerCase()
        .replace(/\b(kota|kabupaten|kab)\b\.?/g, '')
        .replace(/[^a-z]/g, '');
}

/* ------------------------------------------------------------------ *
 * FETCH: langsung -> fallback reader r.jina.ai
 * ------------------------------------------------------------------ */
/* ------------------------------------------------------------------ *
 * CACHE HTML (fallback saat situs / reader sedang diblokir)
 * ------------------------------------------------------------------ */
const CACHE_DIR = path.join(__dirname, 'cache');

function cachePath(url) {
    const name = url.replace(/^https?:\/\//, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-+|-+$/g, '').slice(0, 120) + '.html';
    return path.join(CACHE_DIR, name);
}

function readCache(url) {
    try {
        const p = cachePath(url);
        if (!fs.existsSync(p)) return null;
        const html = fs.readFileSync(p, 'utf8');
        return html.length > 500 ? html : null;
    } catch (_) {
        return null;
    }
}

function writeCache(url, html) {
    try {
        fs.mkdirSync(CACHE_DIR, { recursive: true });
        fs.writeFileSync(cachePath(url), html, 'utf8');
    } catch (_) {
        /* cache opsional */
    }
}

async function fetchHtml(url, opts = {}) {
    const useCache = opts.cache !== false;

    // 1) coba langsung
    try {
        const res = await fetch(url, {
            headers: {
                'User-Agent': UA,
                Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                'Accept-Language': 'id-ID,id;q=0.9',
            },
            signal: AbortSignal.timeout(TIMEOUT),
        });
        const txt = await res.text();
        const clean = txt.trim();
        if (res.ok && clean.length > 500 && clean !== 'Restricted' && /<html/i.test(clean)) {
            writeCache(url, txt);
            return { html: txt, via: 'langsung' };
        }
    } catch (_) {
        /* lanjut fallback */
    }

    // 2) fallback: r.jina.ai (reader publik)
    let lastErr = null;
    for (let attempt = 1; attempt <= 4; attempt++) {
        try {
            const res = await fetch('https://r.jina.ai/' + url, {
                headers: { 'User-Agent': 'Mozilla/5.0', 'X-Return-Format': 'html' },
                signal: AbortSignal.timeout(JINA_TIMEOUT),
            });
            const txt = await res.text();
            if (res.ok && txt.length > 1000 && /<html/i.test(txt)) {
                writeCache(url, txt);
                return { html: txt, via: 'r.jina.ai' };
            }
            lastErr = new Error(`HTTP ${res.status} (${String(txt).slice(0, 80)})`);
        } catch (e) {
            lastErr = e;
        }
        await sleep(1500 * attempt);
    }

    // 3) fallback terakhir: cache HTML hasil scrape sebelumnya
    if (useCache) {
        const cached = readCache(url);
        if (cached) return { html: cached, via: 'cache' };
    }

    throw new Error(`Gagal mengambil ${url}: ${lastErr ? lastErr.message : 'unknown error'}`);
}

/* ------------------------------------------------------------------ *
 * PARSER: halaman direktori cek pajak
 * ------------------------------------------------------------------ */
function extractLogo(li) {
    // srcSet="/_next/image?url=%2Fassets%2Fimages%2Flogo%2FLogo_Provinsi_Banten.webp&amp;w=64&amp;q=75 ..."
    const m = /srcSet="[^"]*?url=([^&"]+)/i.exec(li) || /src="[^"]*?url=([^&"]+)/i.exec(li);
    if (!m) return null;
    try {
        const p = decodeURIComponent(decodeHtml(m[1]));
        return p.startsWith('http') ? p : BASE + p;
    } catch (_) {
        return null;
    }
}

function parseDirectory(html) {
    const regions = [];
    const provinces = [];
    const sections = html.split(/<section class="mb-10">/).slice(1);

    for (const sec of sections) {
        const regionName = inline((sec.match(/<p[^>]*>([\s\S]*?)<\/p>/) || [])[1] || '');
        const meta = REGION_META[regionName] || { id: slugify(regionName), emoji: '🏝️' };
        if (!regions.some((r) => r.id === meta.id)) {
            regions.push({ id: meta.id, name: regionName, emoji: meta.emoji });
        }

        const lis = sec.match(/<li>[\s\S]*?<\/li>/g) || [];
        for (const li of lis) {
            const href = decodeHtml((li.match(/<a href="([^"]+)"/) || [])[1] || '');
            const title = inline((li.match(/<h2[^>]*>([\s\S]*?)<\/h2>/) || [])[1] || '');
            const plateLine = inline((li.match(/<h3[^>]*>([\s\S]*?)<\/h3>/) || [])[1] || '');
            if (!title) continue;

            const label = title.replace(/^Cek Pajak Kendaraan\s+/i, '').trim();
            const pm = /^(.*?)\s*\(([^)]+)\)\s*$/.exec(label);
            let name = pm ? pm[1].trim() : label;
            let abbr = pm ? pm[2].trim() : null;

            // rapikan nama tampilan
            if (/^DK Jakarta$/i.test(name)) name = 'DKI Jakarta';
            if (/^DIY Yogyakarta$/i.test(name)) name = 'DI Yogyakarta';

            // slug dari label asli (sebelum dirapikan)
            const baseLabel = pm ? pm[1].trim() : label;
            let slug = slugify(baseLabel);
            if (slug === 'di-yogyakarta') slug = 'diy-yogyakarta';
            if (slug === 'dki-jakarta') slug = 'dk-jakarta';
            if (slug === 'bangka-belitung') slug = 'kepulauan-bangka-belitung';

            let status = 'web';
            let url = href || null;
            if (href === '/not-available' || !href) {
                status = 'none';
                url = null;
            } else if (href.startsWith('/')) {
                status = 'app';
                url = href; // halaman detail internal
            }

            const plates = plateLine
                .replace(/^Plat Nomor\s*:\s*/i, '')
                .split(',')
                .map((x) => x.trim().replace(/\.$/, ''))
                .filter(Boolean);

            provinces.push({
                id: provinces.length,
                slug,
                name,
                abbr,
                region: meta.id,
                status,
                url,
                plates,
                logo: extractLogo(li),
            });
        }
    }
    return { regions, provinces };
}

/* ------------------------------------------------------------------ *
 * PARSER: halaman TNKB (kode plat -> lingkup wilayah)
 * ------------------------------------------------------------------ */
const TNKB_ALIAS = {
    'bangka-belitung': 'kepulauan-bangka-belitung',
    'dk-jakarta': 'dk-jakarta',
    'dki-jakarta': 'dk-jakarta',
    'diy-yogyakarta': 'diy-yogyakarta',
    'di-yogyakarta': 'diy-yogyakarta',
    'ntb': 'nusa-tenggara-barat',
    'ntt': 'nusa-tenggara-timur',
};

/** buang kata umum (kota, kab, kep, kepulauan) -> hanya huruf */
function areaKey(s) {
    return String(s ?? '')
        .toLowerCase()
        .replace(/\b(kota|kabupaten|kab|kepulauan|kep)\b\.?/g, '')
        .replace(/[^a-z]/g, '');
}

function scopeMatchCount(scopeAreas, provinceAreas) {
    const keys = (provinceAreas || []).map(areaKey).filter((x) => x.length >= 4);
    let n = 0;
    for (const raw of scopeAreas) {
        const a = areaKey(raw);
        if (a.length < 4) continue;
        if (keys.some((k) => k === a || k.startsWith(a) || a.startsWith(k))) n++;
    }
    return n;
}

function provinceSlugFromHeading(headName) {
    const base = headName.replace(/\s*\([^)]*\)\s*$/, '').trim();
    const raw = slugify(base);
    return TNKB_ALIAS[raw] || raw;
}

function parseTnkb(html, provinces) {
    const bySlug = new Map(provinces.map((p) => [p.slug, p]));
    const chunks = html.split(/<h2[^>]*>/).slice(1);
    const rows = [];

    for (const chunk of chunks) {
        const close = chunk.indexOf('</h2>');
        if (close < 0) continue;
        const head = inline(chunk.slice(0, close)).replace(/\s+/g, ' ');
        const m = /^Provinsi\s+(.+?)\s*:\s*Plat\s+([A-Z]{1,2})$/i.exec(head);
        if (!m) continue;

        const headName = m[1].trim();
        const code = m[2].toUpperCase();
        const body = chunk.slice(close + 5);

        const tds = [...body.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((x) => x[1]);
        let scope = [];
        for (const td of tds) {
            const raw = decodeHtml(
                td
                    .replace(/<br\s*\/?>/gi, '\n')
                    .replace(/<\/(p|div|li)>/gi, '\n')
                    .replace(/<[^>]+>/g, ' ')
            );
            const lines = raw
                .split('\n')
                .map((x) => x.replace(/^\s*\d+\.\s*/, '').replace(/\s+/g, ' ').trim())
                .filter((x) => x && !/^KODE$/i.test(x) && !/^LINGKUP WILAYAH$/i.test(x));
            if (lines.length > scope.length) scope = lines;
        }
        if (!scope.length) continue;

        let slug = provinceSlugFromHeading(headName);
        const headingProv = bySlug.get(slug);

        // Halaman TNKB kadang salah menulis judul provinsi (mis. DT ditulis "Sulawesi Tengah"
        // padahal isinya Kendari/Konawe = Sulawesi Tenggara). Koreksi hanya bila judul tidak
        // punya satu pun wilayah yang cocok, dan ada provinsi lain dengan >= 3 kecocokan.
        let corrected = null;
        if (headingProv && scopeMatchCount(scope, headingProv.plates) === 0) {
            let best = { p: null, score: 0 };
            for (const p of provinces) {
                const sc = scopeMatchCount(scope, p.plates);
                if (sc > best.score) best = { p, score: sc };
            }
            if (best.p && best.score >= 3 && best.p.slug !== slug && scopeMatchCount(scope, best.p.plates) > 0) {
                corrected = { judul: headingProv.name, isi: best.p.name };
                slug = best.p.slug;
            }
        }
        if (!bySlug.has(slug)) continue;

        rows.push({
            code,
            slug,
            scope,
            judulHalaman: head.replace(/^Provinsi\s+/i, ''),
            ...(corrected ? { dikoreksi: corrected } : {}),
        });
    }

    // Kode wilayah baru (pemekaran Papua) yang belum tercantum di halaman TNKB samsat.info.
    // Sumber: Korlantas Polri — dipakai untuk routing nopol.
    const EXTRA = [
        ['PG', 'papua-pegunungan', 'Papua Pegunungan'],
        ['PS', 'papua-selatan', 'Papua Selatan'],
        ['PT', 'papua-tengah', 'Papua Tengah'],
        ['PY', 'papua-barat-daya', 'Papua Barat Daya'],
    ];
    const existing = new Set(rows.map((r) => r.code));
    const tambahan = [];
    for (const [code, slug, nama] of EXTRA) {
        if (existing.has(code) || !bySlug.has(slug)) continue;
        tambahan.push({ code, slug, nama, sumber: 'Korlantas Polri (kode wilayah pemekaran Papua), belum tercantum di halaman TNKB samsat.info' });
    }

    return { rows, tambahan };
}

/* ------------------------------------------------------------------ *
 * PARSER: halaman detail internal (aplikasi resmi)
 * ------------------------------------------------------------------ */
function parseDetail(html, url) {
    const title = inline((html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '');

    const startIdx = html.indexOf('markdown-content');
    if (startIdx < 0) throw new Error('Konten artikel tidak ditemukan: ' + url);
    const openEnd = html.indexOf('>', startIdx) + 1;
    let endIdx = html.indexOf('</main>', startIdx);
    if (endIdx < 0) endIdx = html.length;
    let body = html.slice(openEnd, endIdx).replace(/<!--[\s\S]*?-->/g, '');

    const chunks = body.split(/<h2[^>]*>/);
    const introHtml = chunks[0] || '';
    const sections = chunks.slice(1).map((c) => {
        const close = c.indexOf('</h2>');
        if (close < 0) return { title: '', html: c };
        return { title: inline(c.slice(0, close)), html: c.slice(close + 5) };
    });

    const intro = inline(introHtml);

    // section pertama: daftar wilayah + pernyataan resmi
    const sec0 = sections[0] ? inline(sections[0].html) : '';
    let coveredAreas = [];
    const am = /kota\/kabupaten\s*:\s*([\s\S]*?)(?:\.\s|$)/i.exec(sec0);
    if (am) {
        coveredAreas = am[1]
            .split(',')
            .map((x) => x.trim().replace(/\.$/, ''))
            .filter((x) => x && !/^dan lain-lain$/i.test(x));
    }
    const sm = /(Pengecekan Pajak Kendaraan[\s\S]*?scam\)\.?)/i.exec(sec0);
    const statement = sm ? sm[1].trim() : '';

    // section berikutnya: aplikasi resmi
    const appSections = sections.slice(1).filter((s) => s.title && s.html);
    const labelFor = (u) =>
        /play\.google\.com/i.test(u) ? 'Google Play' : /apps\.apple\.com/i.test(u) ? 'App Store' : 'Buka';
    const dedupeLinks = (links) => {
        const seen = new Set();
        return links.filter((l) => (seen.has(l.url) ? false : (seen.add(l.url), true)));
    };

    const apps = [];
    for (const sec of appSections) {
        const parts = sec.html.split(/<span[^>]*>\s*⚬\s*<\/span>/);
        const description = inline(parts[0]);
        const steps = [];
        for (const part of parts.slice(1)) {
            const links = [...part.matchAll(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)].map((m) => ({
                url: decodeHtml(m[1]),
                label: labelFor(decodeHtml(m[1])),
            }));
            const tm = /<strong>([\s\S]*?)<\/strong>\s*:?\s*/.exec(part);
            const stepTitle = tm ? inline(tm[1]) : '';
            let rest = tm ? part.slice(tm.index + tm[0].length) : part;
            rest = rest.replace(/<a[^>]*>[\s\S]*?<\/a>/gi, ' ');
            const stepDesc = inline(rest.replace(/^[\s:]+/, ''));
            steps.push({ title: stepTitle, description: stepDesc, links });
        }
        const links = dedupeLinks(steps.flatMap((s) => s.links));
        apps.push({ name: sec.title, description, steps, links });
    }

    return {
        title,
        intro,
        statement,
        apps,
        coveredAreas,
        links: dedupeLinks(apps.flatMap((a) => a.links)),
        url,
    };
}

/* ------------------------------------------------------------------ *
 * SCRAPE UTAMA
 * ------------------------------------------------------------------ */
async function scrape(options = {}) {
    const log = options.quiet ? () => {} : (...a) => console.error('[scraper]', ...a);

    log('Ambil direktori:', URLS.direktori);
    const dirRes = await fetchHtml(URLS.direktori);
    log('  via', dirRes.via, '|', dirRes.html.length, 'bytes');
    const { regions, provinces } = parseDirectory(dirRes.html);
    log(`  -> ${regions.length} pulau, ${provinces.length} provinsi`);

    log('Ambil halaman TNKB:', URLS.tnkb);
    const tnkbRes = await fetchHtml(URLS.tnkb);
    log('  via', tnkbRes.via, '|', tnkbRes.html.length, 'bytes');
    const { rows, tambahan } = parseTnkb(tnkbRes.html, provinces);
    log(`  -> ${rows.length} kode plat${tambahan.length ? ` + ${tambahan.length} kode tambahan` : ''}`);

    const plates = {};
    const plateScopes = {};
    for (const r of rows) {
        plates[r.code] = r.slug;
        plateScopes[r.code] = { province: r.slug, areas: r.scope, ...(r.dikoreksi ? { corrected: r.dikoreksi } : {}) };
    }
    for (const t of tambahan) {
        plates[t.code] = t.slug;
        plateScopes[t.code] = { province: t.slug, areas: [], note: t.sumber, extra: true };
    }

    // Provinsi yang punya kode plat
    for (const p of provinces) {
        p.prefixes = Object.entries(plates)
            .filter(([, slug]) => slug === p.slug)
            .map(([code]) => code)
            .sort((a, b) => a.length - b.length || a.localeCompare(b));
    }

    // Halaman detail internal (href diawali '/')
    const details = {};
    const internal = provinces.filter((p) => p.status === 'app');
    for (const p of internal) {
        const full = BASE + p.url;
        log('Ambil detail:', full);
        const res = await fetchHtml(full);
        log('  via', res.via, '|', res.html.length, 'bytes');
        const d = parseDetail(res.html, full);
        details[p.slug] = d;
        p.detail = p.slug;
        log(`  -> "${d.title}" | ${d.apps.length} aplikasi | ${d.coveredAreas.length} wilayah`);
        await sleep(800);
    }

    const counts = {
        pulau: regions.length,
        provinsi: provinces.length,
        tersediaWeb: provinces.filter((p) => p.status === 'web').length,
        tersediaAplikasi: provinces.filter((p) => p.status === 'app').length,
        belumTersedia: provinces.filter((p) => p.status === 'none').length,
        kodePlat: Object.keys(plates).length,
        halamanDetail: Object.keys(details).length,
    };

    return {
        meta: {
            judul: 'Direktori Cek Pajak Kendaraan Bermotor — hasil scrape samsat.info',
            sumber: [URLS.direktori, URLS.tnkb, ...internal.map((p) => BASE + p.url)],
            diScrape: new Date().toISOString(),
            via: { direktori: dirRes.via, tnkb: tnkbRes.via },
            jumlah: counts,
        },
        regions,
        provinces,
        plates,
        plateScopes,
        details,
    };
}

/* ------------------------------------------------------------------ *
 * OUTPUT: 1 file JS berisi data hasil scrape
 * ------------------------------------------------------------------ */
function writeJs(data, outPath) {
    const json = JSON.stringify(data, null, 2);
    const j = data.meta.jumlah;
    const header = [
        '/**',
        ' * samsat-data.js — Hasil scrape otomatis dari https://samsat.info',
        ` * Creator: ${CREATOR}`,
        ` * Saluran: ${SALURAN}`,
        ' * Base: https://samsat.info/cek-pajak-kendaraan-bermotor-online',
        ' * Note: file ini dibuat otomatis oleh scraper.js — jangan diedit manual.',
        ' *       Regenerate: node scraper.js',
        ' *',
        ` * Di-scrape: ${data.meta.diScrape}`,
        ` * Jumlah: ${j.pulau} pulau, ${j.provinsi} provinsi, ${j.kodePlat} kode plat, ${j.halamanDetail} halaman detail`,
        ' */',
        '',
        'module.exports = ',
    ].join('\n');
    const body = header + json + ';\n';
    fs.writeFileSync(outPath, body, 'utf8');
    return { path: outPath, bytes: Buffer.byteLength(body) };
}

/* ------------------------------------------------------------------ *
 * OUTPUT: envelope JSON ala contoh (Creator/Saluran/time/status/result)
 * ------------------------------------------------------------------ */
function envelope(result, started, ok = true) {
    return {
        Creator: CREATOR,
        Saluran: SALURAN,
        time: `${Date.now() - started}ms`,
        status: !!ok,
        ...(ok ? { result } : { error: result }),
    };
}

/* ------------------------------------------------------------------ *
 * CLI
 * ------------------------------------------------------------------ */
function showHelp() {
    console.log(`Samsat.info Scraper (1 file JS, tanpa dependency)

Pemakaian:
  node scraper.js                 scrape semua -> samsat-data.js
  node scraper.js --out <file>    tulis hasil ke file lain (JS)
  node scraper.js --json          sekalian tulis samsat-data.json
  node scraper.js resign          hitung ulang kunci integritas (setelah ganti Creator/Saluran)
  node scraper.js --help

Sumber:
  ${URLS.direktori}
  ${URLS.tnkb}
  + halaman detail internal (Jawa Tengah, Kalimantan Selatan, Sulawesi Selatan)`);
}

async function main() {
    const args = process.argv.slice(2);
    const started = Date.now();

    if (args.includes('--help') || args.includes('-h')) return showHelp();

    if (args[0] === 'resign' || args[0] === 'sign') {
        try {
            const parts = resign();
            console.log(JSON.stringify(envelope({ resigned: true, _p: parts }, started), null, 2));
        } catch (err) {
            console.log(JSON.stringify(envelope(err.message, started, false), null, 2));
            process.exitCode = 1;
        }
        return;
    }

    try {
        _ck();
    } catch (_) {
        console.log(JSON.stringify(envelope('ctx invalid — header Creator/Saluran/Note berubah. Jalankan: node scraper.js resign', started, false), null, 2));
        process.exitCode = 1;
        return;
    }

    const outArgIdx = args.indexOf('--out');
    const outPath = path.resolve(outArgIdx >= 0 && args[outArgIdx + 1] ? args[outArgIdx + 1] : path.join(__dirname, 'samsat-data.js'));
    const wantJson = args.includes('--json');

    try {
        const data = await scrape();
        const written = writeJs(data, outPath);
        if (wantJson) fs.writeFileSync(outPath.replace(/\.js$/i, '') + '.json', JSON.stringify(data, null, 2), 'utf8');

        console.log(JSON.stringify(envelope({
            output: written,
            jumlah: data.meta.jumlah,
            via: data.meta.via,
        }, started), null, 2));
    } catch (err) {
        console.log(JSON.stringify(envelope(err.message, started, false), null, 2));
        process.exitCode = 1;
    }
}

module.exports = { CREATOR, SALURAN, scrape, parseDirectory, parseTnkb, parseDetail, writeJs, resign, textOf, inline, decodeHtml, slugify, areaKey };

if (require.main === module) main();
