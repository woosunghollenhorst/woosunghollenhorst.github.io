/* ------------------------------------------------------------------
   THE SLEEVE PICTURES
   Small drawings made from the real numbers in records.js.
   Every function draws the inside of an SVG that is W wide and H high,
   so the whole picture always fits, on a phone too.
   "a" is the main colour, "b" the quiet one.
   ------------------------------------------------------------------ */

(function () {
  // the same "random" numbers on every visit
  function dice(seed) {
    return function () {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
  }
  const n = v => Math.round(v * 10) / 10;
  // how many columns: cells of the right shape, and a last row that is as full as possible
  function columns(count, ideal) {
    let best = 1, score = -9;
    for (let c = Math.max(1, Math.floor(ideal) - 1); c <= Math.ceil(ideal) + 2; c++) {
      const full = (count % c || c) / c - Math.abs(c - ideal) * .12;
      if (full > score) { best = c; score = full; }
    }
    return best;
  }

  const art = {
    squares(count, c, a, b, W, H) {
      const cols = columns(count, Math.sqrt(count * W / H * 1.12)), rows = Math.ceil(count / cols);
      const w = W / cols, h = H / rows, r = dice(41);
      let s = '';
      for (let i = 0; i < count; i++) {
        const lit = r() < .3;
        s += `<rect x="${n(i % cols * w + w * .14)}" y="${n(Math.floor(i / cols) * h + h * .12)}" width="${n(w * .72)}" height="${n(h * .76)}" fill="${lit ? a : b}"/>`;
      }
      return s;
    },

    dots(total, c, a, b, W, H) {
      const cols = columns(total, Math.sqrt(total * W / H)), rows = Math.ceil(total / cols), w = (W - 24) / cols, h = (H - 24) / rows;
      let s = '';
      for (let i = 0; i < total; i++) {
        s += `<circle cx="${n(12 + (i % cols + .5) * w)}" cy="${n(12 + (Math.floor(i / cols) + .5) * h)}" r="${n(Math.min(w, h) * .37)}" fill="${i < (c.light ?? total) ? a : b}"/>`;
      }
      return s;
    },

    rings(count, c, a, b, W, H) {
      const cols = columns(count, Math.sqrt(count * W / H)), rows = Math.ceil(count / cols), w = (W - 20) / cols, h = (H - 20) / rows, r = Math.min(w, h) * .35;
      let s = '';
      for (let i = 0; i < count; i++) {
        const x = 10 + (i % cols + .5) * w, y = 10 + (Math.floor(i / cols) + .5) * h;
        s += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="none" stroke="${a}" stroke-width="${n(r * .42)}"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(r * .16)}" fill="${a}"/>`;
      }
      return s;
    },

    arcs(values, c, a, b, W, H) {
      const x = W / 2, y = H / 2, k = Math.min(W, H) / 300;
      let s = '';
      values.forEach((v, i) => {
        const r = (124 - i * 33) * k, L = 2 * Math.PI * r;
        s += `<g fill="none" stroke-width="${n(21 * k)}" transform="rotate(-90 ${n(x)} ${n(y)})"><circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" stroke="${b}"/>` +
             `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" stroke="${a}" stroke-dasharray="${n(L * v / 100)} ${n(L)}"/></g>`;
      });
      return s + `<circle cx="${n(x)}" cy="${n(y)}" r="${n(7 * k)}" fill="${a}"/>`;
    },

    bars(values, c, a, b, W, H) {
      const top = Math.max(...values), w = W / values.length;
      return values.map((v, i) => {
        const h = H * .87 * v / top;
        return `<rect x="${n(i * w + w * .1)}" y="0" width="${n(w * .8)}" height="${n(H)}" fill="${b}"/>` +
               `<rect x="${n(i * w + w * .1)}" y="${n(H - h)}" width="${n(w * .8)}" height="${n(h)}" fill="${a}"/>`;
      }).join('');
    },

    pins(rows, c, a, b, W, H) {
      const h = H / rows.length;
      return rows.map((k, j) => {                     // odd rows hang from the top, even rows stand on the floor
        const w = W / k, up = j % 2 === 0, y = j * h, t = Math.min(w, h * .9);
        const row = Array.from({ length: k }, (_, i) => {
          const x = (i + .5) * w;
          return `<rect x="${n(x - t * .15)}" y="${n(up ? y - 10 : y + h * .3)}" width="${n(t * .3)}" height="${n(h * .7 + 10)}"/>` +
                 `<circle cx="${n(x)}" cy="${n(up ? y + h * .7 : y + h * .3)}" r="${n(t * .3)}"/>`;
        }).join('');
        return `<g fill="${a}" opacity="${up ? 1 : .55}">${row}</g>`;
      }).join('');
    },

    fibres(count, c, a, b, W, H) {
      const u = W / 300, t = H / 300;
      let s = '';
      for (let i = 0; i < count; i++) {
        const y = (46 + i * (212 / Math.max(1, count - 1))) * t;
        for (let k = -3; k <= 3; k++) {
          const d = k * 6.5 * t;
          s += `<path d="M-10 ${n(262 * t + d * .5)} C ${n((110 + i * 14) * u)} ${n(262 * t + d)}, ${n((96 + i * 22) * u)} ${n(y + d)}, ${n((262 - Math.abs(k) * 5) * u)} ${n(y + d)}" fill="none" stroke="${k ? b : a}" stroke-width="${k ? 2 : 3.4}"/>`;
        }
        s += `<circle cx="${n(268 * u)}" cy="${n(y)}" r="${n(12 * Math.min(1, t * 1.2))}" fill="${a}"/>`;
      }
      return s;
    },

    spans(list, c, a, b, W, H) {
      const t = d => { const [y, m] = d.split('-').map(Number); return y * 12 + (m || 1) - 1; };
      const from = Math.min(...list.map(p => t(p[0]))), to = Math.max(...list.map(p => t(p[1]) + 1));
      const x = v => 14 + (W - 28) * (v - from) / (to - from), h = (H - 28) / list.length;
      let s = '';
      for (let y = Math.ceil(from / 12); y * 12 <= to; y++) s += `<rect x="${n(x(y * 12))}" y="0" width="1.5" height="${n(H)}" fill="${b}"/>`;
      list.forEach((p, i) => {
        s += `<rect x="${n(x(t(p[0])))}" y="${n(14 + i * h + h * .2)}" width="${n(x(t(p[1]) + 1) - x(t(p[0])))}" height="${n(h * .6)}" fill="${a}"/>`;
      });
      return s;
    },

    wave(values, c, a, b, W, H) {
      const top = Math.max(...values), w = (W - 32) / values.length;
      return `<rect x="16" y="${n(H / 2 - 1)}" width="${n(W - 32)}" height="2" fill="${b}"/>` + values.map((v, i) => {
        const h = Math.max(4, H * .78 * v / top);
        return `<rect x="${n(16 + i * w + w * .22)}" y="${n((H - h) / 2)}" width="${n(w * .56)}" height="${n(h)}" fill="${a}"/>`;
      }).join('');
    },

    words(list, c, a, b, W, H) {                      // written round and round, like the grooves of a record
      const x = W / 2, y = H / 2, k = Math.min(W, H) / 300, step = 104 / list.length, size = step * .74;
      return `<g transform="translate(${n(x)} ${n(y)}) scale(${k.toFixed(3)})" fill="${a}">` + list.map((w, i) => {
        const r = 40 + i * step, wide = [...w].reduce((t, l) => t + (l > '\u1100' ? 1.02 : .57), 0) * size + 13;
        const times = Math.max(1, Math.floor(2 * Math.PI * r / wide));
        return `<g transform="rotate(${i * 50 - 60})"><path id="groove-${i}" fill="none" d="M0 ${n(r)}a${n(r)} ${n(r)} 0 1 1 .01 0"/>` +
          Array.from({ length: times }, (_, t) => `<text font-size="${n(size)}" text-anchor="middle"><textPath href="#groove-${i}" startOffset="${n((t + .5) / times * 100)}%">${w}</textPath></text>`).join('') + '</g>';
      }).join('') + `<circle r="28" /><circle r="4" fill="var(--bg)"/></g>`;
    },

    grooves(_, c, a, b, W, H) {
      const x = n(W / 2), y = n(H / 2);
      let s = '';
      for (let r = Math.max(W, H) * .6; r > 52; r -= 13) s += `<circle cx="${x}" cy="${y}" r="${n(r)}" fill="none" stroke="${b}" stroke-width="5"/>`;
      return s + `<circle cx="${x}" cy="${y}" r="46" fill="${a}"/><circle cx="${x}" cy="${y}" r="5" fill="${b}"/>`;
    }
  };

  /* drawCover({ squares: 500 }, main, quiet, shape) -> SVG; shape is width divided by height */
  window.drawCover = function (cover, a, b, shape) {
    const kind = Object.keys(art).find(k => cover && k in cover) || 'grooves';
    const W = 300 * Math.max(1, shape || 1), H = 300 * Math.max(1, 1 / (shape || 1));
    return `<svg viewBox="0 0 ${n(W)} ${n(H)}" aria-hidden="true">${art[kind](cover && cover[kind], cover || {}, a, b, W, H)}</svg>`;
  };
})();
