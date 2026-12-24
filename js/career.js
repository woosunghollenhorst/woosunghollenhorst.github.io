/* ------------------------------------------------------------------
   THE CAREER RECORD
   The big record on the CV. One turn is the whole time from the
   first to the last date, and every job, degree and project is a
   groove as long as it lasted. It is drawn from the dates in
   js/records.js, so a new entry shows up by itself.
   ------------------------------------------------------------------ */

(function () {
  'use strict';

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const n = v => Math.round(v * 10) / 10;
  const C = 240, RINGS = { 1: 206, 2: 178, 3: 150 };  // centre, and how far out each kind of groove lies

  const pen = document.createElement('canvas').getContext('2d');
  const wide = (t, px) => { pen.font = `650 ${px}px "Libre Franklin", sans-serif`; return pen.measureText(t).width; };
  const month = d => {                                // '2026-08' as a number of months, 'now' is this month
    if (d === 'now') { const t = new Date(); return t.getFullYear() * 12 + t.getMonth(); }
    const [y, m] = String(d).split('-').map(Number);
    return y * 12 + (m || 1) - 1;
  };
  const at = (r, turn) => [n(C + r * Math.sin(turn * 2 * Math.PI)), n(C - r * Math.cos(turn * 2 * Math.PI))];
  function arc(r, a, b, back) {                       // a curve from one moment to another, or the same curve backwards
    const [p, q] = back ? [at(r, b), at(r, a)] : [at(r, a), at(r, b)];
    return `M${p} A${r} ${r} 0 ${b - a > .5 ? 1 : 0} ${back ? 0 : 1} ${q}`;
  }

  /* every entry with dates, in the order in which it stands in the CV */
  window.careerEntries = notes => (notes || []).flatMap(p => (p.jobs || []).map(job => ({ job, ring: p.groove || 3 })));

  /* colour(job) gives the colour of a groove, ink(colour) that of the words on it, mark(job) the short word for a groove without room for the name */
  window.careerRecord = function (notes, colour, ink, mark, words) {
    const all = window.careerEntries(notes), dated = all.filter(e => e.job.from || e.job.month);
    if (!dated.length) return '';
    const begin = e => month(e.job.from || e.job.month), end = e => month(e.job.month || e.job.to || e.job.from) + 1;
    const first = Math.min(...dated.map(begin)), last = Math.max(...dated.map(end)), span = last - first, turn = m => (m - first) / span;

    let years = '';
    for (let y = Math.ceil(first / 12); y * 12 < last; y++) {
      const t = turn(y * 12), [x1, y1] = at(131, t), [x2, y2] = at(222, t), [x, yy] = at(113, t);
      years += `<path d="M${x1} ${y1}L${x2} ${y2}"/><text x="${x}" y="${n(yy + 4.5)}">${y}</text>`;
    }
    const grooves = all.map((e, k) => {
      if (!dated.includes(e)) return '';
      const r = RINGS[e.ring] || RINGS[3], a = turn(begin(e)), b = turn(end(e)), paint = colour(e.job);
      if (e.job.month) {
        const [x, y] = at(r, (a + b) / 2);
        return `<g class="groove" data-k="${k}" style="--from:${n((a + b) / 2 * 100) / 100}"><circle class="dot" cx="${x}" cy="${y}" r="11.5" fill="${paint}"/><circle class="dot" cx="${x}" cy="${y}" r="4.4" fill="#171210"/><circle class="reach" cx="${x}" cy="${y}" r="18"/></g>`;
      }
      const gap = 1.6 / (2 * Math.PI * r), long = (b - a) * 2 * Math.PI * r;
      const names = [['large', 13.5], ['small', 17.5]].map(([size, px]) => {          // written twice: larger for the small record on a phone
        const name = [e.job.groove || e.job.role, mark(e.job)].find(t => t && wide(t, px) < long - 14);
        if (!name) return '';
        const share = Math.min(.5, (wide(name, px) / 2 + 26) / long), middle = a + (b - a) * share, under = middle > .27 && middle < .73;   // a long groove has its name near the start
        const id = `the-groove-${k}-${size}`;
        return `<g class="${size}"><path id="${id}" d="${arc(under ? r + px * .35 : r - px * .35, a, b, under)}" fill="none"/><text class="name" fill="${ink(paint)}"><textPath href="#${id}" startOffset="${n((under ? 1 - share : share) * 100)}%">${esc(name)}</textPath></text></g>`;
      }).join('');
      return `<g class="groove" data-k="${k}" style="--from:${n(a * 1000) / 1000};--part:${n((b - a) * 1000) / 1000}">` +
        `<path class="cut" d="${arc(r, a + gap, b - gap)}" stroke="${paint}" pathLength="1"/>` +
        names +
        `<path class="reach" d="${arc(r, a, b)}"/></g>`;
    }).join('');
    const y1 = Math.floor(first / 12), y2 = Math.floor((last - 1) / 12);
    return `<div class="career"><span class="career-disc"></span>
      <svg viewBox="0 0 480 480" aria-hidden="true"><g class="years">${years}</g>${grooves}<path class="needle" d="M240 142V14"/></svg>
      <p class="career-label" aria-hidden="true"><b>${y1} – ${y2}</b><span>${esc(words(Math.round(span / 12)))}</span></p></div>`;
  };

  /* pointing at a groove writes its name on the label, and a click leads down to the entry */
  window.careerWire = function (root, notes) {
    const box = root.querySelector('.career');
    if (!box) return;
    const all = window.careerEntries(notes), label = box.querySelector('.career-label'), rest = label.innerHTML;
    const show = k => {
      box.classList.toggle('on', k >= 0);
      box.querySelectorAll('.groove').forEach(g => g.classList.toggle('lit', +g.dataset.k === k));
      const j = k >= 0 && all[k].job, name = j ? j.groove || j.role : '';
      const longest = Math.max(1, ...name.split(/[\s\u00ad-]+/).map(w => w.length));      // a very long word is set a little smaller
      label.style.setProperty('--fit', Math.min(1, 15 / longest));
      label.innerHTML = j ? `<b>${esc(name)}</b>${all[k].ring === 2 ? `<span>${esc(j.place.split(',')[0])}</span>` : ''}<span>${esc(j.when)}</span>` : rest;
      label.classList.toggle('told', !!j);
    };
    const hit = e => { const g = e.target.closest('.groove'); return g ? +g.dataset.k : -1; };
    box.addEventListener('pointerover', e => { if (e.pointerType === 'mouse') show(hit(e)); });
    box.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') show(-1); });
    box.addEventListener('click', e => {
      const k = hit(e);
      if (k < 0) return;
      const entry = root.querySelector(`.job[data-k="${k}"]`), pane = entry.closest('.card-scroll');
      pane.scrollTo({ top: pane.scrollTop + entry.getBoundingClientRect().top - pane.getBoundingClientRect().top - 24, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      entry.classList.remove('found'); void entry.offsetWidth; entry.classList.add('found');
    });
  };
})();
