/* svg/gen.js - generator ilustrasi niche (konsep svg.js): <img data-gen="slug/varian/mode"> diganti <svg> inline sebelum dilukis.
   Data dibaca dari genData (svg/gen.data.js): scenes (latar + lantai), props (bentuk 100x100), niche[slug] = "scene|tengah,kiri,kanan".
   Pemakaian: <img data-gen="kasir"> | <img data-gen="kasir/3"> (varian 3) | <img data-gen="kasir/0/prop"> (hanya prop tengah, persegi).
   varian 0 = bawaan; varian 1..n = cermin, pergantian prop tengah, warna latar, dan sedikit variasi ukuran (deterministik: slug + varian selalu sama).
   JS: gen.svg(slug, {v, mode, label, vars, slice}) -> teks svg; gen.uri(...) -> data URI; gen.slugs(); gen.render(root); gen.hero(appLanding).
   Hero landing: appLanding.hero.gen atau slides[].gen = "slug/varian/mode" (lihat jembatan di bawah).
   Warna hanya variabel tema (ikut tema aktif). Pustaka bersama: hanya boleh bertambah. */
(function() {
    var G = function() { return (typeof genData !== 'undefined') ? genData : { tone: [], scenes: {}, props: {}, niche: {} }; };
    var NS = 'http://www.w3.org/2000/svg';
    var BG = [3, 'color-mix(in srgb, var(--pColor) 14%, white)', 'color-mix(in srgb, var(--pColor) 32%, white)'];
    // slot tengah, kiri, kanan: [pusat x, skala]
    var SLOT = [[300, 2.1], [115, 1.15], [490, 1.35]];
    var BASE = 332;

    var hash = function(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
    var n = function(v) { return Math.round(v * 100) / 100; };
    var tone = function(t) { var x = G().tone[t]; return x || G().tone[1] || 'var(--pColor)'; };
    var esc = function(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
    var judul = function(slug) { return String(slug).replace(/-/g, ' ').replace(/^./, function(c) { return c.toUpperCase(); }); };

    // satu operasi -> elemen svg (warna lewat atribut style agar var() dan color-mix() berlaku)
    var op = function(o) {
        var t = o[0], f = function(c, x) { return 'style="fill:' + tone(c) + (x != null ? ';fill-opacity:' + x : '') + '"'; };
        if (t === 'r') { return '<rect x="' + o[1] + '" y="' + o[2] + '" width="' + o[3] + '" height="' + o[4] + '"' + (o[6] ? ' rx="' + o[6] + '"' : '') + ' ' + f(o[5], o[7]) + '/>'; }
        if (t === 'c') { return '<circle cx="' + o[1] + '" cy="' + o[2] + '" r="' + o[3] + '" ' + f(o[4], o[5]) + '/>'; }
        if (t === 'e') { return '<ellipse cx="' + o[1] + '" cy="' + o[2] + '" rx="' + o[3] + '" ry="' + o[4] + '" ' + f(o[5], o[6]) + '/>'; }
        if (t === 'p') { return '<path d="' + o[1] + '" ' + f(o[2], o[3]) + '/>'; }
        if (t === 'l') { return '<line x1="' + o[1] + '" y1="' + o[2] + '" x2="' + o[3] + '" y2="' + o[4] + '" style="stroke:' + tone(o[5]) + ';stroke-width:' + o[6] + ';stroke-linecap:round' + (o[7] != null ? ';stroke-opacity:' + o[7] : '') + '"/>'; }
        return '';
    };
    var ops = function(a) { return (a || []).map(op).join(''); };
    var prop = function(name) { return ops(G().props[name]); };

    // niche -> { scene, props[3] }; slug tak dikenal = kantor umum
    var niche = function(slug) {
        var s = G().niche[slug], p = s ? s.split('|') : ['o', 'doc,chart,gear'], pr = p[1].split(',');
        while (pr.length < 3) { pr.push(pr[0]); }
        return { scene: G().scenes[p[0]] ? p[0] : 'o', props: pr };
    };

    // varian -> parameter komposisi
    var varian = function(slug, v) {
        v = Math.max(0, Math.floor(Number(v) || 0));
        if (!v) { return { cermin: 0, rot: 0, bg: 0, j: [0, 0, 0] }; }
        var h = hash(slug + ':' + v), j = function(k) { return ((h >>> (k * 5)) % 17 - 8) / 100; };
        return { cermin: v % 2, rot: Math.floor(v / 2) % 3, bg: Math.floor(v / 6) % 3, j: [j(0), j(1), j(2)] };
    };

    var scene = function(slug, v) {
        var N = niche(slug), S = G().scenes[N.scene], V = varian(slug, v), pr = N.props.slice();
        for (var r = 0; r < V.rot; r++) { pr.push(pr.shift()); }
        var bg = BG[V.bg], h = '<rect width="600" height="400" style="fill:' + (typeof bg === 'number' ? tone(bg) : bg) + '"/>' + ops(S.back) + ops(S.floor);
        pr.forEach(function(name, i) {
            var s = SLOT[i][1] * (1 + V.j[i]), cx = SLOT[i][0], w = 100 * s;
            h += '<ellipse cx="' + cx + '" cy="' + (BASE + 3) + '" rx="' + n(w * 0.46) + '" ry="' + n(6 + s * 3) + '" style="fill:' + tone(4) + ';fill-opacity:.28"/>' +
                '<g transform="translate(' + n(cx - w / 2) + ' ' + n(BASE - w) + ') scale(' + n(s) + ')">' + prop(name) + '</g>';
        });
        return V.cermin ? '<g transform="translate(600 0) scale(-1 1)">' + h + '</g>' : h;
    };
    // hanya prop tengah di atas lingkaran lembut (kartu, ikon besar)
    var satuan = function(slug, v) {
        var N = niche(slug), V = varian(slug, v), name = N.props[V.rot % 3], bg = BG[V.bg];
        return '<rect width="400" height="400" rx="40" style="fill:' + (typeof bg === 'number' ? tone(bg) : bg) + '"/>' +
            '<circle cx="200" cy="200" r="150" style="fill:' + tone(2) + ';fill-opacity:.35"/>' +
            '<ellipse cx="200" cy="318" rx="86" ry="10" style="fill:' + tone(4) + ';fill-opacity:.25"/>' +
            '<g transform="translate(90 ' + (318 - 220) + ') scale(2.2)">' + prop(name) + '</g>';
    };

    var gen = window.gen = {
        // teks <svg> lengkap; o = { v: varian, mode: 'scene' | 'prop', label: teks alternatif }
        svg: function(slug, o) {
            o = o || {};
            var prop1 = o.mode === 'prop', vb = prop1 ? '0 0 400 400' : '0 0 600 400', lb = o.label || judul(slug);
            var s = '<svg xmlns="' + NS + '" viewBox="' + vb + '"' + (o.slice ? ' preserveAspectRatio="xMidYMid slice"' : '') + ' class="gen-svg" role="img" aria-label="' + esc(lb) + '" style="display:block;width:100%;height:auto;max-width:100%">' +
                (prop1 ? satuan(slug, o.v) : scene(slug, o.v)) + '</svg>';
            // o.vars = {pColor, pDarkColor, pLightColor}: ganti var(--x) dengan nilainya (untuk gambar berdiri sendiri: data URI, <img src>, yang tidak mewarisi variabel halaman)
            return o.vars ? s.replace(/var\(--(\w+)\)/g, function(m, k) { return o.vars[k] || m; }) : s;
        },
        // data URI siap pakai untuk src gambar atau CSS background (o sama dengan gen.svg; sebaiknya isi o.vars)
        uri: function(slug, o) { return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(gen.svg(slug, o)).replace(/[()'!*]/g, function(c) { return '%' + c.charCodeAt(0).toString(16).toUpperCase(); }); },   // ( ) ' aman di dalam url(...) CSS tanpa kutip
        // satu prop saja (kotak 100x100), untuk lembar contoh atau ikon kecil
        prop: function(name) { return '<svg xmlns="' + NS + '" viewBox="0 0 100 100" class="gen-svg" role="img" aria-label="' + esc(name) + '">' + prop(name) + '</svg>'; },
        slugs: function() { return Object.keys(G().niche); },
        // jumlah kombinasi unik per niche: 2 cermin x 3 rotasi prop x 3 warna latar
        VARIAN: 18,
        render: function(root) {
            if (!root || root.nodeType !== 1) { return; }
            var l = root.matches('img[data-gen]') ? [root] : Array.prototype.slice.call(root.querySelectorAll('img[data-gen]'));
            l.forEach(proses);
        }
    };

    var cache = {};
    var proses = function(img) {
        if (!img.parentNode || img.getAttribute('data-loaded')) { return; }
        var p = String(img.getAttribute('data-gen') || '').replace(/^\?/, '').split('/'), slug = p[0];
        if (!slug || !Object.keys(G().niche).length) { return; }
        var o = { v: p[1], mode: p[2] === 'prop' ? 'prop' : 'scene', label: img.getAttribute('alt') || '' }, key = [slug, o.v, o.mode, o.label].join('|');
        if (!cache[key]) {
            var t = document.createElement('template'); t.innerHTML = gen.svg(slug, o); cache[key] = t.content.firstChild;
        }
        var svg = cache[key].cloneNode(true);
        if (img.id) { svg.id = img.id; }
        if (img.className) { svg.setAttribute('class', img.className + ' gen-svg'); }
        img.setAttribute('data-loaded', 'true');
        img.parentNode.replaceChild(svg, img);
    };

    // dipanggil sebagai microtask sebelum lukis: <img data-gen> diganti <svg> tanpa kedip
    new MutationObserver(function(rs) { rs.forEach(function(r) { r.addedNodes.forEach(gen.render); }); }).observe(document.documentElement, { childList: true, subtree: true });
    window.addEventListener('DOMContentLoaded', function() { gen.render(document.body); });

    /* ---- Jembatan hero landing: appLanding.hero.gen dan slides[].gen = "slug/varian/mode" ----
       landing.js (kit) hanya mengenal hero.foto (URL atau data:image raster; SVG sengaja ditolak) dan tidak mengenal hero.gen,
       sehingga hero.layout "foto" tanpa foto sah kembali ke split dan ilustrasi tidak pernah tampil.
       Jembatan tanpa mengubah kit: sebelum landing.js merender, foto yang kosong diisi PNG 1x1 penanda (PH, data:image sah);
       setelah dirender, setiap kemunculan penanda di atribut src, srcset, style, atau isi <style> diganti data URI SVG ilustrasi
       dengan warna tema yang sedang aktif (gambar berdiri sendiri tidak mewarisi variabel CSS, jadi warnanya diisi langsung).
       Perlu urutan <script>: config.js sebelum gen.js, gen.js sebelum landing.js (seperti index.html landing).
       Setelah appLanding diganti saat berjalan (pratinjau), panggil gen.hero(appLanding) sebelum landing.controller.landing(). */
    var PH = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
    var PHK = 'C0lEQVR42mNkYAAAAAYAAjCB0C8';   // potongan unik penanda, untuk pencarian cepat
    var PHR = /data:image\/png;base64,[A-Za-z0-9+\/]*C0lEQVR42mNkYAAAAAYAAjCB0C8[A-Za-z0-9+\/=]*/g;
    var uriCache = {};

    // isi foto penanda pada hero dan slide yang memakai gen (foto yang sudah ada tidak disentuh); true bila ada yang diisi
    gen.hero = function(A) {
        A = A || window.appLanding; if (!A) { return false; }
        var ada = false, h = A.hero;
        if (h && h.gen && !h.foto) { h.foto = PH; ada = true; }
        (A.slides || []).forEach(function(s) { if (s && s.gen && !s.foto) { s.foto = PH; ada = true; } });
        return ada;
    };
    // nilai gen untuk slide ke-i: slides[i].gen, lalu hero.gen
    var genSlide = function(i) {
        var A = window.appLanding, s = A && A.slides && A.slides[i];
        return String((s && s.gen) || (A && A.hero && A.hero.gen) || '').replace(/^\?/, '');
    };
    // urutan slide tempat elemen berada (0 bila di luar slide)
    var noSlide = function(el) {
        var sl = el.closest ? el.closest('.lp-slide') : null;
        if (!sl || !sl.parentNode) { return 0; }
        return Math.max(0, Array.prototype.filter.call(sl.parentNode.children, function(x) { return x.classList.contains('lp-slide'); }).indexOf(sl));
    };
    // data URI ilustrasi untuk elemen el (warna dibaca dari tema yang berlaku pada el)
    var uriUntuk = function(el, i) {
        var p = genSlide(i).split('/'); if (!p[0] || !Object.keys(G().niche).length) { return ''; }
        var cs = getComputedStyle(el), vars = {};
        ['pColor', 'pDarkColor', 'pLightColor'].forEach(function(k) { var x = cs.getPropertyValue('--' + k).trim(); if (x) { vars[k] = x; } });
        var o = { v: p[1], mode: p[2] === 'prop' ? 'prop' : 'scene', slice: 1, vars: vars }, key = [p[0], o.v, o.mode, vars.pColor, vars.pDarkColor, vars.pLightColor].join('|');
        return uriCache[key] || (uriCache[key] = gen.uri(p[0], o));
    };
    var ganti = function(el) {
        if (!el || el.nodeType !== 1) { return; }
        ['src', 'srcset', 'style'].forEach(function(a) {
            var t = el.getAttribute(a);
            if (t && t.indexOf(PHK) >= 0) { var u = uriUntuk(el, noSlide(el)); if (u) { el.setAttribute(a, t.replace(PHR, u)); } }
        });
        // foto yang ditulis kit sebagai aturan CSS di <style>: pakai gen hero (slide pertama) dan warna body
        if (el.tagName === 'STYLE' && el.textContent.indexOf(PHK) >= 0) { var u2 = uriUntuk(document.body, 0); if (u2) { el.textContent = el.textContent.replace(PHR, u2); } }
    };
    var pindai = function(root) {
        if (!root || root.nodeType !== 1) { return; }
        ganti(root);
        Array.prototype.forEach.call(root.querySelectorAll('[src*="' + PHK + '"],[srcset*="' + PHK + '"],[style*="' + PHK + '"],style'), ganti);
    };

    // config.js sudah dijalankan (script defer berurutan) dan landing.js belum: siapkan penanda sekarang
    if (window.appLanding) { gen.hero(window.appLanding); }
    new MutationObserver(function(rs) {
        if (!window.appLanding) { return; }
        rs.forEach(function(r) {
            if (r.type === 'attributes') { ganti(r.target); }
            else { r.addedNodes.forEach(function(x) { if (x.nodeType === 1) { pindai(x); } else if (x.parentNode && x.parentNode.tagName === 'STYLE') { ganti(x.parentNode); } }); }
        });
    }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'srcset', 'style'] });
    window.addEventListener('DOMContentLoaded', function() { if (window.appLanding) { pindai(document.documentElement); } });
})();
