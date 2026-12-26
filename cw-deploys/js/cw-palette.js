/* cw-palette.js — Curious Woods: her shelf of palettes, for any tool that lets her choose colour.
   First bench 22 Dec 2026 (Michael: "a system-wide solution for colors and palettes").

   A palette is hers, not a lab's. It is kept in this browser (localStorage) and travels
   only as a line of words: its name and its colours. A picture never travels.

     { id, name, colors:[ { rgb:[r,g,b], from:{ pic, u, v } | null } ], black:[r,g,b], white:[r,g,b], changed }

   Six colours make a palette; she may add up to twelve. Black and white are not chosen:
   they are worked out from her colours (tune), so they sit with them.

   cwPalettes.all()            every palette, newest change first
   cwPalettes.get(id)
   cwPalettes.save(p)          keeps it (gives it an id the first time), retunes black and white
   cwPalettes.remove(id)
   cwPalettes.tune(colors)     -> { black, white }
   cwPalettes.words(p)         -> "Delft #1a3a8c #c8780a ..."   what she gives a friend
   cwPalettes.read(text)       -> { name, colors } or null      what a friend gave her
   cwPalettes.link(p, page)    -> "palette.html?n=Delft&p=1a3a8c-c8780a"   the same, as a link to the palette maker
   cwPalettes.fromLink(search) -> { name, colors } or null
   cwPalettes.copy(p)          keeps a copy of any palette (a story's, a friend's) on her shelf
   cwPalettes.hex(rgb), cwPalettes.lab(rgb), cwPalettes.on(fn)

   THE CHOOSER (23 Dec 2026): one way, with the same words everywhere, for a story or a tool to
   ask "which colours?". It shows the story's own palette or two, then Use my colours, which
   opens her shelf.

     cwPalettes.chooser(el, {
       key:    'gears',                  // where this tool's choice is remembered
       own:    [ { name:'Chartres', colors:['#1a3a8c', ...] }, ... ],   // the story's own; may be left out
       maker:  '../active/palette.html', // the palette maker, from this page
       label:  'the gears',              // the maker's way back reads "Back to the gears"
       onChoose: function (pal) { ... }, // pal = { id, name, colors:[{rgb}], hex:[...], black, white, story }
       leaving:  function () { ... }     // she is off to the maker: save her work now
     })
     cwPalettes.chosen('gears')          // the choice, as it was when she made it

   Rules the chooser keeps (Michael, 23 Dec 2026): the choice is a copy, so a drawing keeps its
   colours when the palette later changes or is thrown away; a tool takes however many colours
   she has; a story's palette can be copied to her shelf, and the story's own never changes;
   nothing here tells her a choice is wrong.

   All colour arithmetic is done here in numbers, never by a browser blend (ruling, 21 Sept 2026).
   Classic script, no dependencies. */
(function () {
  'use strict';
  var KEY = 'cw-palettes-v1', MAX = 12, mem = [], subs = [];

  function load() {
    try { var s = localStorage.getItem(KEY); if (s) { var a = JSON.parse(s); if (Array.isArray(a)) return a; } return mem; }
    catch (e) { return mem; }
  }
  function store(a) {
    mem = a;
    try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) { /* kept for this visit only */ }
    subs.forEach(function (f) { f(); });
  }

  // ---- colour, in numbers
  function lin(c) { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
  function unlin(v) { v = v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055; return Math.max(0, Math.min(255, Math.round(v * 255))); }
  function lab(rgb) {
    var r = lin(rgb[0]), g = lin(rgb[1]), b = lin(rgb[2]);
    var X = (r * 0.4124564 + g * 0.3575761 + b * 0.1804375) / 0.95047;
    var Y = (r * 0.2126729 + g * 0.7151522 + b * 0.0721750);
    var Z = (r * 0.0193339 + g * 0.1191920 + b * 0.9503041) / 1.08883;
    function t(v) { return v > 0.008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116; }
    var fx = t(X), fy = t(Y), fz = t(Z);
    return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
  }
  function unlab(L) {
    var fy = (L[0] + 16) / 116, fx = fy + L[1] / 500, fz = fy - L[2] / 200;
    function t(f) { return f * f * f > 0.008856 ? f * f * f : (f - 16 / 116) / 7.787; }
    var X = t(fx) * 0.95047, Y = t(fy), Z = t(fz) * 1.08883;
    return [unlin(X * 3.2404542 - Y * 1.5371385 - Z * 0.4985314),
            unlin(-X * 0.9692660 + Y * 1.8760108 + Z * 0.0415560),
            unlin(X * 0.0556434 - Y * 0.2040259 + Z * 1.0572252)];
  }
  function hex(rgb) { return '#' + rgb.map(function (v) { return v.toString(16).padStart(2, '0'); }).join(''); }
  function unhex(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }

  /* Black and white that belong to her colours. Take the middle of her colours' tint (the a and b
     of Lab, lightness left out) and lean a near-black and a near-white a little toward it: a sea
     palette gets a blue-black and a cool white, an autumn one a brown-black and a cream. The lean
     is capped so that black still reads as black and white as white. With no colours yet, the
     site's own ink and paper. */
  function tune(colors) {
    if (!colors || !colors.length) return { black: [42, 36, 27], white: [243, 236, 220] };
    var a = 0, b = 0;
    colors.forEach(function (c) { var L = lab(c.rgb); a += L[1]; b += L[2]; });
    a /= colors.length; b /= colors.length;
    function lean(L, share, cap) {
      var x = a * share, y = b * share, m = Math.hypot(x, y);
      if (m > cap) { x *= cap / m; y *= cap / m; }
      return unlab([L, x, y]);
    }
    return { black: lean(13, 0.3, 8), white: lean(95, 0.14, 5) };
  }

  function all() { return load().slice().sort(function (p, q) { return (q.changed || '') < (p.changed || '') ? -1 : 1; }); }
  function get(id) { return load().filter(function (p) { return p.id === id; })[0] || null; }
  function save(p) {
    var a = load().slice();
    if (!p.id) p.id = 'p' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
    p.colors = (p.colors || []).slice(0, MAX);
    var t = tune(p.colors); p.black = t.black; p.white = t.white;
    p.changed = new Date().toISOString();
    var i = a.findIndex(function (q) { return q.id === p.id; });
    if (i < 0) a.push(p); else a[i] = p;
    store(a);
    return p;
  }
  function remove(id) { store(load().filter(function (p) { return p.id !== id; })); }

  function words(p) {
    var name = (p.name || '').replace(/#/g, '').trim();
    return (name ? name + ' ' : '') + p.colors.map(function (c) { return hex(c.rgb); }).join(' ');
  }
  function read(text) {
    text = String(text || '');
    var found = text.match(/#[0-9a-fA-F]{6}\b/g);
    if (!found) return null;
    var name = text.slice(0, text.indexOf('#')).replace(/\s+/g, ' ').trim().slice(0, 40);
    return { name: name, colors: found.slice(0, MAX).map(function (h) { return { rgb: unhex(h.toLowerCase()), from: null }; }) };
  }

  // ---- a palette as a link
  function link(p, page) {
    var name = (p.name || '').trim();
    return (page || 'palette.html') + '?' + (name ? 'n=' + encodeURIComponent(name) + '&' : '') +
      'p=' + p.colors.map(function (c) { return hex(c.rgb).slice(1); }).join('-');
  }
  function fromLink(search) {
    var q; try { q = new URLSearchParams(search || ''); } catch (e) { return null; }
    var found = (q.get('p') || '').match(/[0-9a-fA-F]{6}/g);
    if (!found) return null;
    return { name: (q.get('n') || '').replace(/[#<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 40),
      colors: found.slice(0, MAX).map(function (h) { return { rgb: unhex('#' + h.toLowerCase()), from: null }; }) };
  }
  function copy(p, of) {
    return save({ name: p.name || '', colors: p.colors.map(function (c) {
      var o = { rgb: c.rgb.slice(), from: null }; if (of || c.of) o.of = of || c.of; return o; }) });
  }

  // ---- the chooser
  var CKEY = 'cw-palette-chosen-v1', styled = false;
  function chosenAll() { try { return JSON.parse(localStorage.getItem(CKEY)) || {}; } catch (e) { return {}; } }
  function chosen(key) { return chosenAll()[key] || null; }
  function snap(p, story) {
    var cs = (p.colors || []).map(function (c) { return { rgb: (typeof c === 'string' ? unhex(c.toLowerCase()) : c.rgb || c).slice(0, 3) }; });
    var t = tune(cs);
    function three(v) { return typeof v === 'string' ? unhex(v.toLowerCase()) : v; }
    return { id: story ? null : p.id || null, name: p.name || '', colors: cs, hex: cs.map(function (c) { return hex(c.rgb); }),
      black: three(p.black) || t.black, white: three(p.white) || t.white, story: !!story };
  }
  function same(a, b) { return !!a && !!b && a.story === b.story && a.name === b.name && a.hex.join() === b.hex.join(); }
  function style() {
    if (styled) return; styled = true;
    var st = document.createElement('style');
    st.textContent =
      '.cwpc{font:16px Georgia,"Times New Roman",serif;color:var(--ink,#2a241b)}' +
      '.cwpc [hidden]{display:none!important}' +
      '.cwpc-p{display:block;width:100%;background:none;border:0;border-left:3px solid transparent;padding:7px 4px 7px 8px;cursor:pointer;text-align:left;font:inherit;color:inherit}' +
      '.cwpc-p.on{border-left-color:var(--copper,#b87333);background:rgba(255,255,255,.28)}' +
      '.cwpc-p span{display:block;margin-bottom:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '.cwpc-p i{display:inline-block;width:18px;height:18px;border-radius:50%;margin-right:3px;border:.5px solid rgba(42,36,27,.35)}' +
      '.cwpc-w{display:block;font:italic 17px Georgia,serif;color:var(--word,#546A80);background:none;border:0;padding:7px 0 7px 11px;min-height:36px;cursor:pointer;text-align:left;text-decoration:none}' +
      '.cwpc-w:hover{color:#3C5C83}' +
      '.cwpc-p:focus-visible,.cwpc-w:focus-visible{outline:2px solid #6b4a1d;outline-offset:2px}' +
      '.cwpc-n{font-size:15px;color:var(--dim,rgba(42,36,27,.7));padding:4px 0 2px 11px}';
    document.head.appendChild(st);
  }
  function chooser(el, o) {
    o = o || {}; style();
    var key = o.key || 'tool', AW = 'cw-palette-await-' + key;
    var own = (o.own || []).map(function (p) { return snap(p, true); });
    var cur = chosen(key), open = !own.length || (cur && !cur.story);
    function el2(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
    function choose(p, quiet) {
      cur = p;
      if (!quiet) { var a = chosenAll(); a[key] = p; try { localStorage.setItem(CKEY, JSON.stringify(a)); } catch (e) {} }
      draw(); if (o.onChoose) o.onChoose(p);
    }
    function strip(p) {
      var b = el2('button', 'cwpc-p' + (same(p, cur) ? ' on' : '')); b.type = 'button';
      b.setAttribute('aria-pressed', same(p, cur));
      b.appendChild(el2('span', '', p.name || 'No name yet'));
      p.hex.forEach(function (h) { var d = el2('i'); d.style.background = h; b.appendChild(d); });
      b.onclick = function () { choose(p); };
      return b;
    }
    function draw() {
      el.textContent = ''; el.classList.add('cwpc');
      own.forEach(function (p) {
        el.appendChild(strip(p));
        if (same(p, cur)) {
          var had = all().some(function (q) { return snap(q).hex.join() === p.hex.join(); });
          var w = el2('button', 'cwpc-w', had ? '' : 'Keep a copy with my palettes'); w.type = 'button';
          if (had) w.hidden = true;
          w.onclick = function () { copy(p, p.name); open = true; draw(); };
          el.appendChild(w);
        }
      });
      var mine = all().filter(function (q) { return q.colors && q.colors.length; }).map(function (q) { return snap(q); });
      if (own.length) {
        var u = el2('button', 'cwpc-w', 'Use my colours'); u.type = 'button'; u.setAttribute('aria-expanded', open);
        u.onclick = function () { open = !open; draw(); };
        el.appendChild(u);
      } else el.appendChild(el2('div', 'cwpc-n', 'My palettes'));
      if (!open) return;
      // a palette she chose and later changed or threw away still shows, as it was
      if (cur && !cur.story && !mine.some(function (q) { return same(q, cur); })) el.appendChild(strip(cur));
      mine.forEach(function (p) { el.appendChild(strip(p)); });
      if (!mine.length) el.appendChild(el2('div', 'cwpc-n', 'You have no palettes yet. You make one by picking colours from a picture.'));
      if (o.maker) {
        var m = el2('a', 'cwpc-w', mine.length ? 'Make a new palette' : 'Make a palette');
        m.href = o.maker + '?new=1&back=' + encodeURIComponent(location.pathname + location.search + location.hash) +
          (o.label ? '&from=' + encodeURIComponent(o.label) : '');
        m.onclick = function () { try { sessionStorage.setItem(AW, new Date().toISOString()); } catch (e) {} if (o.leaving) o.leaving(); };
        el.appendChild(m);
      }
    }
    // back from the maker: the palette she just made is the one she meant
    function arrive() {
      var since = null; try { since = sessionStorage.getItem(AW); sessionStorage.removeItem(AW); } catch (e) {}
      if (!since) return false;
      var made = all().filter(function (q) { return q.colors && q.colors.length && (q.changed || '') > since; })[0];
      if (!made) return false;
      open = true; choose(snap(made)); return true;
    }
    if (!arrive()) { if (cur) choose(cur, true); else if (own.length) choose(own[0], true); else draw(); }
    subs.push(draw);
    window.addEventListener('pageshow', function (e) { if (e.persisted && !arrive()) draw(); });
    return { redraw: draw, chosen: function () { return cur; } };
  }

  window.cwPalettes = { MAX: MAX, all: all, get: get, save: save, remove: remove, tune: tune,
    words: words, read: read, link: link, fromLink: fromLink, copy: copy, chooser: chooser, chosen: chosen, hex: hex, lab: lab, lin: lin, unlin: unlin,
    on: function (f) { subs.push(f); } };
})();
