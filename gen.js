/* svg/gen.js - generator ilustrasi niche (konsep svg.js): <img data-gen="slug/varian/mode"> diganti <svg> inline sebelum dilukis.
   Data dibaca dari genData (svg/gen.data.js): scenes (latar + lantai), props (bentuk 100x100), niche[slug] = "scene|tengah,kiri,kanan".
   Pemakaian: <img data-gen="kasir"> | <img data-gen="kasir/3"> (varian 3) | <img data-gen="kasir/0/prop"> (hanya prop tengah, persegi).
   varian 0 = bawaan; varian 1..n = cermin, pergantian prop tengah, warna latar, dan sedikit variasi ukuran (deterministik: slug + varian selalu sama).
   Segmen ke-4 "slice" (<img data-gen="kasir/0/scene/slice">) = gambar memenuhi kotaknya dan dipotong (cover), untuk latar.
   Hero landing: bila appLanding.hero.layout = "foto" dan hero.gen (atau slides[].gen) berisi "slug/varian/mode", tiap .lp-slide diberi latar <img data-gen> + lapisan gelap (hero.gelap, 0 sampai 1);
   dilewati bila slide sudah punya .lp-hero-gen. Tanpa kunci itu, tidak ada yang berubah.
   JS: gen.svg(slug, {v, mode, label, vars, slice}) -> teks svg; gen.uri(...) -> data URI; gen.slugs(); gen.render(root). Warna hanya variabel tema (ikut tema aktif). Pustaka bersama: hanya boleh bertambah. */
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
        var o = { v: p[1], mode: p[2] === 'prop' ? 'prop' : 'scene', slice: p[3] === 'slice', label: img.getAttribute('alt') || '' }, key = [slug, o.v, o.mode, o.slice ? 's' : '', o.label].join('|');
        if (!cache[key]) {
            var t = document.createElement('template'); t.innerHTML = gen.svg(slug, o); cache[key] = t.content.firstChild;
        }
        var svg = cache[key].cloneNode(true);
        if (img.id) { svg.id = img.id; }
        if (img.className) { svg.setAttribute('class', img.className + ' gen-svg'); }
        img.setAttribute('data-loaded', 'true');
        img.parentNode.replaceChild(svg, img);
    };

    // latar hero landing dari appLanding (lihat kepala berkas); gaya disisipkan sekali, warna lewat variabel tema
    var heroGaya = false;
    var hero = function(root) {
        var A = window.appLanding, H = A && A.hero;
        if (!H || !root || root.nodeType !== 1 || !root.querySelectorAll) { return; }
        var l = root.matches('.lp-slide') ? [root] : Array.prototype.slice.call(root.querySelectorAll('.lp-slide'));
        l.forEach(function(el) {
            if (el.querySelector('.lp-hero-gen')) { return; }
            var i = Array.prototype.indexOf.call(el.parentNode.querySelectorAll('.lp-slide'), el), sl = (A.slides || [])[i] || {};
            var ref = sl.gen || ((H.layout === 'foto' || !H.layout) ? H.gen : '');
            if (!ref || !Object.keys(G().niche).length) { return; }
            if (!heroGaya) {
                var st = document.createElement('style');
                st.textContent = '.lp-hero-gen,.lp-hero-gelap{position:absolute;inset:0;z-index:-1;overflow:hidden;pointer-events:none}.lp-hero-gen .gen-svg{width:100%!important;height:100%!important;max-width:none!important}';
                document.head.appendChild(st); heroGaya = true;
            }
            var g = H.gelap == null ? 0.4 : Math.max(0, Math.min(1, Number(H.gelap) || 0));
            el.style.isolation = 'isolate';
            el.insertAdjacentHTML('afterbegin', '<span class="lp-hero-gen" aria-hidden="true"><img data-gen="' + esc(ref) + '/slice" alt="' + esc(sl.fotoAlt || '') + '"></span>' +
                '<span class="lp-hero-gelap" style="background:color-mix(in srgb, var(--pDarkColor) ' + Math.round(g * 100) + '%, transparent)"></span>');
        });
    };

    // dipanggil sebagai microtask sebelum lukis: <img data-gen> diganti <svg> tanpa kedip
    new MutationObserver(function(rs) { rs.forEach(function(r) { r.addedNodes.forEach(function(x) { hero(x); gen.render(x); }); }); }).observe(document.documentElement, { childList: true, subtree: true });
    window.addEventListener('DOMContentLoaded', function() { hero(document.body); gen.render(document.body); });
})();
