/* ------------------------------------------------------------------
   THE ROOM
   The world map, the lamp, the telephone, and two small surprises:
   the painting tilts, and the plants rustle and drop a leaf.
   The list of places is in js/places.js.
   ------------------------------------------------------------------ */

(function () {
  'use strict';

  const $ = id => document.getElementById('the-' + id);   // own ids carry a prefix, so that links such as #cv belong to the records
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), touch = matchMedia('(pointer: coarse)');
  const scene = $('scene'), room = $('room'), root = document.documentElement;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  /* ------------------------------------------- reading the list of places */
  const WORLD = window.WORLD || { flags: {}, shapes: {}, spots: {} };
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ß/g, 'ss').replace(/^(the|die|der|das) /, '').replace(/[^a-z]/g, '');

  const region = {};                                  // country names in both languages come with the browser
  function called(code, language) {
    try {
      for (const style of ['long', 'short']) region[language + style] = region[language + style] || new Intl.DisplayNames([language], { type: 'region', style });
      const long = region[language + 'long'].of(code.toUpperCase());
      return /SAR|Sonderverwaltung/.test(long) ? region[language + 'short'].of(code.toUpperCase()) : long;
    } catch (e) { return ''; }
  }
  const index = { usa: 'United States', uk: 'United Kingdom', england: 'United Kingdom', scotland: 'United Kingdom', schottland: 'United Kingdom', wales: 'United Kingdom', grossbritannien: 'United Kingdom', greatbritain: 'United Kingdom', uae: 'United Arab Emirates', dubai: 'United Arab Emirates', czechrepublic: 'Czechia', holland: 'Netherlands', korea: 'South Korea', vatican: 'Vatican City', vatikan: 'Vatican City', holysee: 'Vatican City', bosnia: 'Bosnia and Herzegovina', bosnien: 'Bosnia and Herzegovina' };
  for (const [n, [code]] of Object.entries(WORLD.flags)) {
    for (const v of [called(code, 'en'), called(code, 'de'), n]) if (v) index[plain(v)] = n;
  }
  const places = (window.PLACES || '').split('\n').map(line => line.trim()).filter(line => line && !line.startsWith('//')).map(line => {
    const at = line.indexOf(':'), typed = (at < 0 ? line : line.slice(0, at)).trim(), [en, de] = (at < 0 ? '' : line.slice(at + 1)).split('|').map(s => s.trim());
    const name = index[plain(typed)] || '', flag = WORLD.flags[name] || [];
    if (!name) console.warn(`The map does not know “${typed}”. The names it knows are in js/world.js.`);
    return { key: name || typed, name, code: flag[0], colour: flag[1], en, de: de || en };
  }).filter((p, i, all) => all.findIndex(q => q.key === p.key) === i);
  const picture = code => 'data:image/svg+xml,' + encodeURIComponent((window.FLAGS || {})[code] || '');
  const title = p => (window.language() === 'de' && p.code && called(p.code, 'de')) || p.key;

  /* ------------------------------------------------------ drawing the map */
  const pieces = {};                                  // every country's pieces of land, the largest first
  function land(name) {
    return pieces[name] = pieces[name] || (WORLD.shapes[name] || '').split('M').filter(Boolean).map(ring => {
      const n = ring.match(/-?\d*\.?\d+/g).map(Number);
      let x = 0, y = 0, l = 1e9, t = 1e9, r = -1e9, b = -1e9;
      for (let i = 0; i < n.length; i += 2) { x += n[i]; y += n[i + 1]; l = Math.min(l, x); r = Math.max(r, x); t = Math.min(t, y); b = Math.max(b, y); }
      return { d: 'M' + ring, x: l, y: t, w: r - l, h: b - t };
    }).sort((p, q) => q.w * q.h - p.w * p.h);
  }

  function draw(tag) {
    const drawn = places.filter(p => p.name), been = new Set(drawn.map(p => p.name));
    const rest = Object.entries(WORLD.shapes).filter(([n]) => !been.has(n)).map(([, d]) => d).join('');
    const middle = p => { const s = WORLD.spots[p.name] || (q => [q.x + q.w / 2])(land(p.name)[0]); return s[0]; };
    const order = [...drawn].sort((p, q) => middle(p) - middle(q));                // the flags go up from west to east
    let patterns = '', count = 0;
    const flag = (p, b, heart) => {                   // fits a flag to a piece of land: a little stretched, a little cropped
      const id = 'the-flag-' + tag + count++, k = Math.sqrt(b.w / b.h / 1.5);
      let w = k > 1 ? b.w : b.h * 1.5 * k, h = k > 1 ? b.w / 1.5 / k : b.h, x = (b.w - w) / 2, y = (b.h - h) / 2, field = '';
      if (heart && heart[2] * 2.9 < h) {              // one emblem on a plain field: it moves to where the country is widest
        h = heart[2] * 2.9; w = h * 1.5; x = heart[0] - b.x - w / 2; y = heart[1] - b.y - h / 2;
        field = `<rect width="${b.w}" height="${b.h}" fill="${heart[3]}"/>`;
      }
      patterns += `<pattern id="${id}" patternUnits="userSpaceOnUse" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}">${field}<image href="${picture(p.code)}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/></pattern>`;
      return `url(#${id}) ${p.colour}`;
    };
    const shape = p => {
      const spot = WORLD.spots[p.name], all = land(p.name);
      if (spot) return `<circle cx="${spot[0]}" cy="${spot[1]}" r="3.6" fill="${flag(p, { x: spot[0] - 3.6, y: spot[1] - 3.6, w: 7.2, h: 7.2 })}"/>`;
      const big = all.filter((q, i) => !i || q.w * q.h > 60 || q.w * q.h > all[0].w * all[0].h * .12), small = all.filter(q => !big.includes(q));
      return (small.length ? `<path d="${small.map(q => q.d).join('')}" fill="${p.colour}"/>` : '') + big.map((q, i) => `<path d="${q.d}" fill="${flag(p, q, i ? null : (WORLD.hearts || {})[p.name])}"/>`).join('');
    };
    const groups = drawn.map(p => [!!WORLD.spots[p.name], `<g class="been" data-place="${esc(p.key)}" style="--i:${order.indexOf(p)}">${shape(p)}</g>`]);
    groups.sort((a, b) => a[0] - b[0]);                                             // the small dots lie on top
    return `<svg viewBox="56 0 930 ${WORLD.height}" aria-hidden="true"><defs>${patterns}</defs><path class="land" d="${rest}${drawn.map(p => WORLD.shapes[p.name] || '').join('')}"/>${groups.map(g => g[1]).join('')}</svg>`;
  }

  /* ----------------------------------------------- opening the large map */
  const small = $('map'), atlas = $('atlas'), note = $('atlas-note'), names = $('atlas-names');
  if (places.length && WORLD.height) small.innerHTML = draw('w'); else small.hidden = true;

  const words = places.some(p => p.en);               // as long as no place has words, the map only shows names
  atlas.classList.toggle('only-names', !words);
  let told = '';
  function tell(key) {
    told = key || '';
    atlas.classList.toggle('telling', !!key);
    atlas.querySelectorAll('.lit').forEach(e => e.classList.remove('lit'));
    const p = places.find(q => q.key === key);
    if (!p) { note.textContent = window.word('mapCount', places.length) + (words ? ' ' + window.word(touch.matches ? 'mapReadTouch' : 'mapRead') : ''); return; }
    atlas.querySelectorAll(`[data-place="${CSS.escape(key)}"]`).forEach(e => e.classList.add('lit'));
    note.innerHTML = `<b>${esc(title(p))}</b> ${esc((window.language() === 'de' ? p.de : p.en) || '')}`;
  }
  function list() {
    const sorted = [...places].sort((p, q) => title(p).localeCompare(title(q), window.language()));
    names.innerHTML = sorted.map(p => `<li><button type="button" data-place="${esc(p.key)}">${p.code ? `<img src="${picture(p.code)}" alt="" width="21" height="14">` : ''}${esc(title(p))}</button></li>`).join('');
  }

  const seat = () => { const r = small.getBoundingClientRect(); return !small.hidden && room.classList.contains('is-closed') && r.width ? r : null; };
  function grow(back) {                               // the map comes off the wall, and goes back to it
    const from = seat(), to = atlas.getBoundingClientRect();
    const start = from ? `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})` : 'translateY(24px)';
    const frames = [{ transform: start, opacity: from ? 1 : 0 }, { transform: 'none', opacity: 1 }];
    return atlas.animate(back ? frames.reverse() : frames, { duration: calm.matches ? 0 : back ? 260 : 420, easing: 'cubic-bezier(.3, .7, .2, 1)' });
  }
  let leaving = false, ready = 0;
  window.openMap = function () {
    if (atlas.open || small.hidden) return;
    const box = $('atlas-map');
    if (!box.firstChild) box.innerHTML = draw('a');
    list(); tell();
    atlas.showModal();
    atlas.focus({ preventScroll: true });
    box.scrollLeft = (box.scrollWidth - box.clientWidth) * .56;                    // on a phone, start in the middle
    grow();
    requestAnimationFrame(() => atlas.classList.add('on'));                        // now the flags go up, one by one
    ready = performance.now() + (calm.matches ? 0 : 750 + places.length * 45);     // and the mouse waits until they are up
  };
  function closeMap() {
    if (!atlas.open || leaving) return;
    leaving = true;
    grow(true).finished.catch(() => {}).then(() => { leaving = false; atlas.close(); });
  }
  atlas.addEventListener('close', () => {
    atlas.classList.remove('on');
    try { if (location.hash === '#map') history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* not allowed in some previews */ }
  });
  small.addEventListener('click', e => { e.stopPropagation(); window.openMap(); });
  $('atlas-close').addEventListener('click', closeMap);
  atlas.addEventListener('cancel', e => { e.preventDefault(); closeMap(); });
  atlas.addEventListener('click', e => { if (e.target === atlas) closeMap(); });   // the dimmed room around it
  const place = e => { const p = e.target.closest('[data-place]'); return p && p.dataset.place; };
  atlas.addEventListener('pointerover', e => { if (e.pointerType === 'mouse' && performance.now() > ready) tell(place(e)); });
  names.addEventListener('focusin', e => { if (place(e)) tell(place(e)); });
  $('atlas-map').addEventListener('click', e => tell(place(e)));
  names.addEventListener('click', e => {                                           // on a phone, bring the place into view
    if (place(e)) tell(place(e));
    const box = $('atlas-map'), spot = place(e) && box.querySelector(`[data-place="${CSS.escape(place(e))}"]`);
    if (!spot || box.scrollWidth <= box.clientWidth) return;
    const r = spot.getBoundingClientRect(), b = box.getBoundingClientRect();
    box.scrollBy({ left: r.left + r.width / 2 - b.left - b.width / 2, behavior: calm.matches ? 'auto' : 'smooth' });
  });
  document.addEventListener('language', () => { if (atlas.open) { list(); tell(told); } });

  /* -------------------------------------------------------------- the lamp */
  const lamps = document.querySelectorAll('.lamp, .lamp-small');     // on a phone the open box hides most of the lamp, so a small one stands in the box too
  function evening(on) {
    root.classList.toggle('evening', on);
    lamps.forEach(l => l.setAttribute('aria-pressed', on));
    document.querySelector('meta[name="theme-color"]').content = on ? '#4a2f2b' : '#e7b78d';
    try { sessionStorage.setItem('records-evening', on ? 1 : ''); } catch (e) { /* private window */ }
  }
  let lit = false;
  try { lit = !!sessionStorage.getItem('records-evening'); } catch (e) { /* private window */ }
  evening(lit);
  lamps.forEach(l => l.addEventListener('click', e => { e.stopPropagation(); evening(!root.classList.contains('evening')); }));

  /* --------------------------------------------------------- the telephone */
  const phone = $('phone'), reach = $('reach');         // the card with the three links; js/player.js writes them, js/records.js holds the addresses
  function hangUp(back) {
    if (reach.hidden) return;
    reach.hidden = true;
    phone.setAttribute('aria-expanded', false);
    if (back) phone.focus({ preventScroll: true });
  }
  phone.addEventListener('click', e => {
    e.stopPropagation();
    if (!reach.hidden) return hangUp();
    reach.hidden = false;
    phone.setAttribute('aria-expanded', true);
    const p = phone.getBoundingClientRect(), w = reach.offsetWidth, middle = p.left + p.width * .43;
    const left = Math.max(10, Math.min(innerWidth - w - 10, middle - w * .42));
    reach.style.left = left + 'px';
    reach.style.bottom = Math.min(innerHeight - reach.offsetHeight - 8, innerHeight - p.top + 13) + 'px';
    reach.style.setProperty('--at', (middle - left).toFixed(1) + 'px');
  });
  addEventListener('click', e => {                    // a click beside the card puts the receiver down, but doesn't open the box
    if (reach.hidden || reach.contains(e.target) || phone.contains(e.target)) return;
    hangUp();
    if (!e.target.closest('button, a, .painting, .plant')) e.stopPropagation();
  }, true);
  addEventListener('keydown', e => { if (e.key === 'Escape') hangUp(true); });
  for (const t of ['resize', 'hashchange']) addEventListener(t, () => hangUp());

  /* ---------------------------------------------------------- the painting */
  const painting = $('painting'), hangs = [-7, 4, 0];
  let turn = 0;
  painting.addEventListener('click', e => {
    e.stopPropagation();
    painting.style.rotate = hangs[turn++ % hangs.length] + 'deg';
  });

  /* ------------------------------------------------------------ the plants */
  function rustle(plant, e) {
    e.stopPropagation();
    if (!calm.matches) {
      plant.querySelector('.leaves').animate(
        [0, 3.6, -3, 2.2, -1.3, .5, 0].map(d => ({ transform: `rotate(${d}deg) skewX(${-d * .8}deg)` })), { duration: 950, easing: 'ease-in-out' });
    }
    const view = scene.getBoundingClientRect(), k = view.width / scene.offsetWidth, long = +plant.dataset.long;
    const x = (e.clientX - view.left) / k - long / 2, y = (e.clientY - view.top) / k - long / 4;
    const fall = Math.max(30, $('sideboard').offsetTop + 7 - long / 4 - y);        // down to the top of the sideboard
    const leaf = document.createElement('i');
    leaf.className = 'leaf';
    leaf.style.background = plant.dataset.leaf;
    leaf.style.setProperty('--long', long + 'px');
    scene.insertBefore(leaf, $('dusk'));
    const side = Math.random() < .5 ? -1 : 1, flat = -25 + Math.random() * 8 - 4;  // it swings from side to side and ends up lying flat
    const at = (t, sway, turnBy) => ({ transform: `translate(${(x + side * sway).toFixed(1)}px, ${(y + fall * t).toFixed(1)}px) rotate(${flat + side * turnBy}deg)`, offset: t, easing: 'ease-in-out' });
    leaf.animate([at(0, 0, 40), at(.25, 30, -30), at(.5, -12, 36), at(.75, 24, -28), at(1, 4, 0)],
      { duration: calm.matches ? 0 : 900 + fall * 2.6, fill: 'forwards' }).finished
      .then(() => leaf.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, delay: 6000, fill: 'forwards' }).finished)
      .then(() => leaf.remove()).catch(() => {});
    const down = scene.querySelectorAll('.leaf');
    if (down.length > 7) down[0].remove();
  }
  document.querySelectorAll('.plant').forEach(p => p.addEventListener('click', e => rustle(p, e)));
})();
