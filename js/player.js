/* ------------------------------------------------------------------
   THE PLAYER
   Opens the box, hangs the records, moves them to the platter,
   plays the music and fills the sleeve. The words live in
   records.js (English) and records-de.js (German).
   ------------------------------------------------------------------ */

(function () {
  'use strict';

  const RECORDS = window.RECORDS, OWNER = window.OWNER, TITLE = document.title;
  const $ = id => document.getElementById('the-' + id);   // own ids carry a prefix, so that links such as #cv belong to the records
  if (!RECORDS || !OWNER) {                           // a typing mistake in records.js: say where to look
    const note = document.createElement('p');
    note.className = 'plain';
    note.textContent = `js/records.js can’t be read. Look for a missing comma or quotation mark${window.recordsLine ? ` around line ${window.recordsLine}` : ''}.`;
    document.body.append(note);
    return;
  }
  const room = $('room'), scene = $('scene'), box = $('case'), deck = $('deck'), wall = $('wall'), list = $('records'),
        player = $('player'), platter = $('platter'), slot = $('slot'), air = $('air'),
        sleeve = $('sleeve'), card = $('card'), now = $('now'), actions = $('now-actions'),
        power = $('power'), mute = $('mute'), fader = $('volume');

  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const coarse = matchMedia('(pointer: coarse)');
  const upright = matchMedia('(max-aspect-ratio: 1/1), (max-width: 820px) and (max-aspect-ratio: 13/10)');   // lid above the base
  const tight = matchMedia('(max-width: 1100px), (max-aspect-ratio: 1/1), (max-height: 500px)');   // names only
  const slim = matchMedia('(max-aspect-ratio: 1/1) and (max-width: 599px) and (max-height: 790px), (max-height: 500px) and (min-aspect-ratio: 1/1)');   // phones

  const ARM = { rest: -1, start: 13, end: 32 };   // degrees: parked, first groove, last groove
  const TURN = 4200;                                  // one calm turn of the record, in ms

  /* ------------------------------------------ small slips in records.js */
  const paint2d = document.createElement('canvas').getContext('2d');
  const colour = v => { paint2d.fillStyle = '#999999'; paint2d.fillStyle = v; return /^#/.test(paint2d.fillStyle) ? paint2d.fillStyle : '#999999'; };   // 'gold' and '#fc3' become '#rrggbb'
  RECORDS.forEach((rec, i) => {
    rec.vinyl = Array.isArray(rec.vinyl) ? rec.vinyl.map(colour) : colour(rec.vinyl);
    rec.label = colour(rec.label);
    const wanted = rec.id = String(rec.id || 'record');
    for (let k = 2; RECORDS.slice(0, i).some(r => r.id === rec.id); k++) rec.id = `${wanted}-${k}`;      // a copied block that kept its id
  });

  /* ----------------------------------------------- English and German */
  const word = window.word, GERMAN = window.GERMAN || {}, english = RECORDS.map(r => ({ ...r }));
  function translate() {                              // whatever has no German text stays in English
    RECORDS.forEach((rec, i) => {
      const en = english[i], de = (window.language() === 'de' && GERMAN[rec.id]) || {};
      for (const k of ['title', 'about', 'heading', 'intro', 'facts', 'notes', 'links']) rec[k] = de[k] !== undefined ? de[k] : en[k];
      rec.about = rec.about || '';
      rec.short = de.short || (de.title ? de.title : en.short || en.title);
      rec.cover = { ...en.cover, ...de.cover };
    });
  }
  translate();

  /* ------------------------------------------------------------ helpers */
  const wait = ms => new Promise(done => setTimeout(done, calm.matches ? 0 : ms));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const find = id => RECORDS.find(r => r.id === id);
  const first = v => [].concat(v)[0];
  const button = id => list.querySelector(`[data-id="${id}"]`);

  function light(hex) {                               // how bright a colour is, 0 to 1
    const [r, g, b] = [1, 3, 5].map(i => {
      const v = parseInt(hex.slice(i, i + 2), 16) / 255;
      return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
    });
    return .2126 * r + .7152 * g + .0722 * b;
  }
  const contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  const inkOn = hex => contrast(hex, '#2b170e') > contrast(hex, '#fffaf2') ? '#2b170e' : '#fffaf2';

  /* ------------------------------------------------------- one record */
  function disc(rec) {
    const [c1, c2] = [].concat(rec.vinyl), ink = inkOn(rec.label), mark = esc(rec.mark || '');
    const n = (rec.mark || '').length, size = n > 4 ? 300 / n : [0, 66, 60, 52, 45][n], tune = (rec.tune || {}).name || '';
    const el = document.createElement('span');
    el.className = 'disc';
    el.style.setProperty('--c1', c1);
    el.style.setProperty('--c2', c2 || c1);
    el.style.setProperty('--groove', light(c2 || c1) > .5 ? .07 : .15);
    el.innerHTML =
      `<span class="wax" data-spin><svg viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="100" fill="${esc(rec.label)}"/>
        <circle cx="100" cy="100" r="91" fill="none" stroke="${ink}" stroke-opacity=".28" stroke-width="2.5"/>
        <g fill="${ink}" text-anchor="middle">
          <text class="label-small" x="100" y="77" style="font-size:${size}px">${mark}</text>
          <g class="label-more"><text class="label-title" x="100" y="134" style="font:650 13.5px var(--text)">${esc(rec.title)}</text>
          <text x="100" y="152" style="font:500 ${Math.min(11, 250 / tune.length)}px var(--text)">${esc(tune)}</text></g>
        </g></svg></span><span class="sheen"></span>`;
    return el;
  }

  /* the lamp hangs top left, so the shine on each record points there */
  function shine(el, x, y) {
    const dx = innerWidth * .10 - x, dy = -innerHeight * .30 - y;
    el.style.setProperty('--light', (Math.atan2(dx, -dy) * 180 / Math.PI).toFixed(1) + 'deg');
  }

  /* ---------------------------------------------------------- the wall */
  RECORDS.forEach((rec, i) => {
    if (!rec.tune) { const all = RECORDS.filter(r => r.tune); rec.tune = all.length ? all[i % all.length].tune : { name: '', file: '' }; }
    const li = document.createElement('li');
    li.innerHTML = `<button type="button" class="rec" data-id="${esc(rec.id)}">
      <span class="hang"></span><span class="rec-title"><span class="rec-long"></span><span class="rec-short"></span></span><span class="rec-about"><span class="rec-off"></span><span class="rec-on"></span></span></button>`;
    li.querySelector('.hang').append(disc(rec), peg());
    list.append(li);
  });
  function peg() { const p = document.createElement('span'); p.className = 'peg'; return p; }

  function names() {                                  // the words on the wall, in the language of the moment
    RECORDS.forEach(rec => {
      const b = button(rec.id), put = (c, t) => { b.querySelector(c).textContent = t; };
      put('.rec-long', rec.title); put('.rec-short', rec.short); put('.rec-off', rec.about); put('.rec-on', word('on')); put('.label-title', rec.title);
      b.setAttribute('aria-label', `${word('playThis', rec.title)}${rec.about ? ', ' + rec.about : ''}`);
    });
    $('wall-name').textContent = OWNER.name;
    $('shut').title = word('close');
    $('shut').setAttribute('aria-label', `${OWNER.name}. ${word('close')}`);
    $('reach').innerHTML = [[OWNER.email, 'mailto:' + OWNER.email], ['LinkedIn', OWNER.linkedin], ['GitHub', OWNER.github]]
      .map(([t, u]) => `<a href="${esc(u)}"${u.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${esc(t)}</a>`).join('');
  }
  names();

  function rowsOf(n, most) {                          // ten records with at most four in a row hang as 3, 4, 3
    const count = Math.ceil(n / most), rows = Array(count).fill(Math.floor(n / count)), far = i => Math.abs(i - (count - 1) / 2);
    [...rows.keys()].sort((a, b) => far(a) - far(b)).slice(0, n % count).forEach(i => { rows[i]++; });
    return rows;
  }

  /* hang the records as large as they will go, without their names running into each other */
  function hang() {
    const W = list.clientWidth - 16, H = list.clientHeight, n = RECORDS.length, small = tight.matches;
    if (!W || !H) return;
    const items = [...list.children], widths = what => items.map(li => li.querySelector(what).offsetWidth);
    const gapX = small ? 13 : 22, gapY = small ? 4 : 12, apart = small ? 7 : 16, min = small ? 41 : 64;
    list.style.setProperty('--text', 1); list.style.setProperty('--line', 1);
    [list, ...items].forEach(e => e.classList.remove('short', 'bare'));
    const sample = list.querySelector('.rec'), tall = () => sample.offsetHeight - sample.querySelector('.hang').offsetHeight;
    let about = widths('.rec-off'), words = tall(), long = widths('.rec-long');
    list.classList.add('short');
    let short = widths('.rec-short');
    const both = (names, line = 1) => names.map((w, i) => Math.max(w, about[i] * line));

    const clear = (rows, names, scale, line = 1) => { // neighbours keep apart, and nobody hangs over the edge
      const cell = W / Math.max(...rows), gap = line < 1 ? apart * .75 : apart;
      let i = 0;
      return rows.every(k => {
        const row = names.slice(i, i += k).map(w => w * scale);
        return row.every((w, j) => w <= cell + 20 && (!j || (w + row[j - 1]) / 2 + gap <= cell));
      });
    };
    const fit = (what, scale, line = 1) => {          // the best arrangement when the names are this wide
      const names = both(what, line);
      let best = { d: 0, rows: [n], what, names, scale, line };
      for (let most = 1; most <= n; most++) {
        const rows = rowsOf(n, most), d = Math.min(W / Math.max(...rows) - gapX, H / rows.length - words * scale - gapY, 330);
        if (d > best.d && (clear(rows, names, scale, line) || (most < 3 && d > 60))) best = { ...best, d, rows };
      }
      return best;
    };
    const choose = () => {                            // larger records are worth a shorter name or slightly smaller letters
      let pick = fit(short, 1);
      for (const scale of [.96, .92, .88]) { const other = fit(short, scale); if (other.d > pick.d * 1.12) pick = other; }
      if (!small) for (const other of [fit(long, .92), fit(long, .96), fit(long, 1)]) if (other.d >= pick.d * .92 && other.scale >= pick.scale) pick = other;
      return pick;
    };
    let pick = choose();
    if (pick.d < 72 && !small) for (const line of [.9, .87, .84]) { const other = fit(short, 1, line); if (other.d > pick.d * 1.12) pick = other; }      // a low window: smaller letters in the second line
    if (pick.d < min && !small) {                     // or, if that isn't enough, no second line
      list.classList.add('bare');
      about = about.map(() => 0); words = tall();
      pick = choose();
    }
    const scrolls = pick.d < min, sideways = scrolls && upright.matches;
    if (sideways) {                                   // on a phone the wall moves sideways, because records are dragged down
      const count = H / 2 - words - gapY >= 54 ? 2 : 1, d = Math.min(H / count - words - gapY, 96), cols = Math.ceil(n / count);
      const cell = Math.max(...both(short)) + 14;
      pick = { rows: Array.from({ length: count }, (_, i) => Math.min(cols, n - i * cols)), what: short, names: both(short), scale: 1, d: Math.min(d, cell) };
      list.style.setProperty('--cell', cell / 2 + 'px');
    } else if (scrolls) {                             // too many to fit: show two and a half rows, so it is clear there is more
      const fill = cols => Array.from({ length: Math.ceil(n / cols) }, (_, i) => Math.min(cols, n - i * cols));
      let cols = Math.max(2, Math.floor(W / (min + gapX)));
      while (cols > 2 && !clear(fill(cols), both(short), 1)) cols--;
      const rows = fill(cols);
      pick = { rows, what: short, names: both(short), scale: 1, d: Math.min(W / cols - gapX, Math.max(small ? 62 : min, H / 2.5 - words - (small ? 10 : 18))) };
    }
    const wide = Math.max(...pick.rows), cell = sideways ? 1e4 : W / wide, now = [...pick.names], line = pick.line || 1;
    about = about.map(w => w * line);
    let i = 0;
    pick.rows.forEach((k, r) => {
      const first = scrolls ? 1 : wide - k + 1;       // shorter rows hang in the middle
      for (let j = 0; j < k; j++, i++) {
        items[i].style.gridArea = `${r + 1} / ${first + 2 * j} / auto / span 2`;
        const free = side => (side < 0 ? j > 0 : j < k - 1) ? (Math.max(long[i], about[i]) + now[i + side]) / 2 * pick.scale + apart <= cell : true;
        const full = pick.what === long || (!small && long[i] * pick.scale <= cell + 20 && free(-1) && free(1));
        if (full) now[i] = Math.max(long[i], about[i]);                                                 // room for the full name
        items[i].classList.toggle('short', !full);
      }
    });
    list.classList.remove('short');
    list.classList.toggle('scrolls', scrolls);
    list.classList.toggle('sideways', sideways);
    list.style.setProperty('--text', pick.scale); list.style.setProperty('--line', line);
    list.style.setProperty('--cols', wide * 2);
    list.style.setProperty('--d', Math.floor(pick.d) + 'px');
    list.querySelectorAll('.hang').forEach(h => shineAt(h, h.querySelector('.disc')));
    shineAt(slot, slot.querySelector('.disc'));
  }
  function reveal(id) {                               // on a wall that scrolls, bring a record into view
    const l = list.getBoundingClientRect(), b = button(id).getBoundingClientRect();
    if (b.top < l.top || b.bottom > l.bottom) list.scrollTop += (b.top + b.bottom - l.top - l.bottom) / 2;
    if (b.left < l.left || b.right > l.right) list.scrollLeft += (b.left + b.right - l.left - l.right) / 2;
  }
  function shineAt(place, el) {                       // position on the page with the box lying open
    if (!el) return;
    let x = place.offsetWidth / 2, y = place.offsetHeight / 2;
    for (let n = place; n && n !== room; n = n.offsetParent) { x += n.offsetLeft - (n === list ? list.scrollLeft : 0); y += n.offsetTop - (n === list ? list.scrollTop : 0); }
    shine(el, x, y);
  }

  /* --------------------------------------------------- opening the box */
  function stepBack() {                               // the view of the closed box: a few steps away from it
    const W = innerWidth, H = innerHeight, up = upright.matches;
    const w = box.offsetWidth / (up ? 1 : 2), h = box.offsetHeight / (up ? 2 : 1);
    const x = box.offsetLeft + w / 2, y = box.offsetTop + box.offsetHeight;        // foot of the base
    const s = up ? Math.min(.50 * H / h, .74 * W / w, .95) : Math.min(.565 * H / h, .42 * W / w, .84);
    const foot = up ? .76 * H : .785 * H;
    const left = (W / 2 - s * x).toFixed(1), top = (foot - s * y).toFixed(1);
    room.style.setProperty('--far', `translate(${left}px, ${top}px) scale(${s.toFixed(4)})`);
    room.style.setProperty('--back', `scale(${1 / s.toFixed(4)}) translate(${-left}px, ${-top}px)`);      // the other way round: things at the top of the screen, such as the lights at Christmas
    shineAt($('lid-disc'), $('lid-disc').firstElementChild);
  }

  const closed = () => room.classList.contains('is-closed');
  let moving = 0, shut = -1e4;                        // shut: when the sleeve last went back in
  function open(instant) {
    if (!closed()) return;
    if (instant) { room.classList.add('is-flat'); scene.style.transition = 'none'; }
    room.classList.remove('is-closed', 'peek', 'closing', 'hush');
    clearTimeout(moving);
    moving = setTimeout(settle, instant || calm.matches ? 0 : 1560);
  }
  function settle() {
    room.classList.add('is-flat');
    deck.inert = false; $('map').inert = $('phone').inert = true;      // these are now behind the box, only the lamp still peeks out
    wall.inert = room.classList.contains('notes-open');
    hang();
    if (!current) button(RECORDS[0].id).focus({ preventScroll: true });
  }
  function close() {                                  // back to the first view of the room; a record on the platter stays there
    if (closed()) return;
    closeSleeve();
    if (playing) pause();
    clearTimeout(moving);
    deck.inert = wall.inert = true; $('map').inert = $('phone').inert = false;
    scene.style.transition = '';
    stepBack();
    room.classList.remove('is-flat');
    void room.offsetWidth;                            // let the lid stand upright before it swings
    room.classList.add('is-closed', 'closing', 'hush');
    moving = setTimeout(() => {
      room.classList.remove('closing');
      if (!mouseOnBox()) room.classList.remove('hush');
    }, 1560);
    clean();
    $('open').focus({ preventScroll: true });
  }
  // the lid lifts under the mouse, but a mouse that is still there when the box closes has to leave first
  let mouse = [-1, -1];
  room.addEventListener('pointermove', e => { mouse = [e.clientX, e.clientY]; }, { passive: true });
  function mouseOnBox() { const b = $('base').getBoundingClientRect(); return mouse[0] >= b.left && mouse[0] <= b.right && mouse[1] >= b.top && mouse[1] <= b.bottom; }
  box.addEventListener('pointerleave', () => { if (!room.classList.contains('closing')) room.classList.remove('hush'); });
  function clean() {                                  // the address and the page title without a record
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* not allowed in some previews */ }
    document.title = TITLE;
  }
  $('shut').addEventListener('click', e => {          // but not with the second half of a double click on "Back to the records"
    e.stopPropagation();
    if (e.detail < 2 && performance.now() - shut > 500) close();
  });
  deck.inert = wall.inert = true;
  room.addEventListener('click', () => { if (closed()) { bless(); open(); } });    // anywhere in the room will do

  // the lid lifts a little, once, to show that it opens
  setTimeout(() => {
    if (!closed() || calm.matches) return;
    room.classList.add('peek');
    setTimeout(() => room.classList.remove('peek'), 900);
  }, 1500);

  /* ------------------------------------------------------------- sound */
  const audio = new Audio();
  audio.preload = 'none';
  audio.volume = .5;
  if (audio.volume !== .5) room.classList.add('no-volume');   // iPhones only allow their own volume buttons
  const START = 20;                                   // how loud a first visit is, 0 to 100
  const loud = v => Math.min(1, (v / 100) ** (coarse.matches ? 1 : 1.7));      // the slider has finer steps at the quiet end. Phones have no slider, there 20 is simply a fifth
  let volume = START, muted = false, silent = true;   // silent: the needle is still in the air
  try { volume = +(localStorage.getItem('records-volume') ?? START); } catch (e) { /* private window */ }

  function applySound() {
    audio.muted = muted || silent;
    audio.volume = loud(volume);
    mute.setAttribute('aria-pressed', muted || volume === 0);
    fader.value = muted ? 0 : volume;
  }
  function setMuted(on) { muted = on; if (!on && volume === 0) volume = START; applySound(); }
  function bless() {                                  // browsers only allow sound that starts with a click or tap
    if (audio.src) return;
    audio.src = RECORDS[0].tune.file;
    silent = true; applySound();
    audio.play().then(() => { if (silent && !current) audio.pause(); }).catch(() => {});
  }
  mute.addEventListener('click', () => setMuted(!(muted || volume === 0)));
  fader.addEventListener('input', () => {
    volume = +fader.value; muted = false; applySound();
    try { localStorage.setItem('records-volume', volume); } catch (e) { /* private window */ }
  });
  applySound();

  /* -------------------------------------------------- motor and tonearm */
  const spins = new Map();
  let speed = 0, target = 0, frame = 0;
  function spin(el) {
    if (calm.matches) return;
    const a = el.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: TURN, iterations: Infinity });
    a.updatePlaybackRate(speed);
    spins.set(el, a);
  }
  function motor(on) { target = on ? 1 : 0; if (!frame) frame = requestAnimationFrame(turnOver); }
  function turnOver() {
    speed = Math.abs(target - speed) < .02 ? target : speed + (target - speed) * .09;
    for (const [el, a] of spins) { if (el.isConnected) a.updatePlaybackRate(speed); else { a.cancel(); spins.delete(el); } }
    frame = speed === target ? 0 : requestAnimationFrame(turnOver);
  }
  const arm = deg => player.style.setProperty('--arm', deg.toFixed(2) + 'deg');
  const groove = () => ARM.start + (ARM.end - ARM.start) * (audio.duration ? audio.currentTime / audio.duration : 0);

  /* ------------------------------------------- records flying about */
  const spot = el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, d: r.width }; };
  const homes = new Set();                            // records on their way back to the wall
  let current = null, turn = 0, playing = false, broken = null, opening = 0;
  let landing = null;                                 // the record on its way to the platter: { id, el }
  let quiet = false;                                  // somebody pressed pause: no music until somebody presses play, whatever record comes next
  let away = false;                                   // silent because another tab is open: goes on by itself on the way back
  const seen = new Map();                             // how far each record was read, for the back button of the browser

  function lift(rec, p) {
    const el = disc(rec), d = Math.max(spot(slot).d, 60);
    el.style.setProperty('--d', d + 'px');
    el.base = d;
    air.append(el);
    move(el, p);
    return el;
  }
  function move(el, p) {
    el.at = p;
    el.style.transform = `translate(${p.x - p.d / 2}px, ${p.y - p.d / 2}px) scale(${p.d / el.base})`;
    shine(el, p.x, p.y);
  }
  async function fly(el, to, ms) {
    const a = el.at;
    if (calm.matches) { move(el, to); return; }
    const mid = { x: (a.x + to.x) / 2, y: (a.y + to.y) / 2 - Math.min(46, Math.abs(a.x - to.x) * .10), d: (a.d + to.d) / 2 * 1.05 };
    const css = p => ({ transform: `translate(${p.x - p.d / 2}px, ${p.y - p.d / 2}px) scale(${p.d / el.base})` });
    const run = el.run = el.animate([css(a), css(mid), css(to)], { duration: ms, easing: 'cubic-bezier(.45, .05, .25, 1)', fill: 'forwards' });
    await run.finished.catch(() => {});
    if (el.run !== run) return;                       // caught in mid-air, somebody else moves it now
    move(el, to);
    run.cancel();
  }
  function turnBack() {                               // another record was chosen while this one was still in the air
    if (!landing) return;
    const { id, el } = landing, p = spot(el), run = el.run;
    landing = null; el.run = null;
    if (run) run.cancel();
    move(el, p);
    goHome(id, el);
  }
  function mark() {
    list.querySelectorAll('.rec').forEach(b => {
      const id = b.dataset.id;
      b.classList.toggle('is-current', id === current);
      b.classList.toggle('out', id === current || homes.has(id));
    });
  }
  async function goHome(id, el) {
    homes.add(id); mark(); reveal(id);
    const hook = button(id).querySelector('.hang');
    await fly(el, spot(hook), 620);
    homes.delete(id); mark();
    el.remove();
  }

  /* ---------------------------------------------- playing a record */
  async function play(id, how = {}) {
    const rec = find(id);
    if (!rec) return;
    const sound = !how.still && !quiet;
    if (id === current && !how.el) { openSleeve(); if (sound && !playing) resume(); return; }

    const me = ++turn, old = current, oldDisc = slot.querySelector('.disc');
    turnBack();
    broken = null;
    let from = how.el;
    if (!from && !how.still) from = lift(rec, spot(button(id).querySelector('.hang')));
    if (old && old !== id && oldDisc && !how.still) goHome(old, lift(find(old), spot(slot)));
    if (old) seen.set(old, card.scrollTop);
    slot.replaceChildren();
    current = id; playing = sound; silent = true;
    mark(); arm(ARM.rest); motor(false);
    audio.src = rec.tune.file; applySound();
    if (sound) start();                               // it loads inside the click, still silent
    fill(rec, how.at !== undefined); say();
    if (how.at) card.scrollTop = how.at;
    address(id);
    document.title = `${rec.title} | ${OWNER.name}`;

    // on a phone the sleeve would hide the platter, so let the record land first
    const reading = room.classList.contains('notes-open');
    clearTimeout(opening);
    opening = setTimeout(() => { if (me === turn) openSleeve(); }, how.still || calm.matches || reading ? 0 : upright.matches ? 1250 : 260);
    if (from) {
      landing = { id, el: from };
      await fly(from, spot(slot), how.el ? 260 : 680);
      if (me !== turn) return;                        // on its way back to the wall already
      landing = null;
      from.remove();
    }
    if (me !== turn) return;

    const big = disc(rec);
    big.style.setProperty('--pitch', '4px');
    slot.append(big);
    shineAt(slot, big);
    spin(big.querySelector('.wax'));
    if (!playing) return;                             // opened from a link, or after a pause: it waits for the play button

    motor(true); arm(ARM.start);
    await wait(780);
    if (me === turn && playing) needle(0);
  }

  function start() {                                  // a browser that wants a click first: show the play button
    audio.play().catch(e => { if (e.name === 'NotAllowedError' && playing) pause(); });
  }
  function needle(at) {                               // the needle touches down
    if (at !== undefined) { try { audio.currentTime = at; } catch (e) { /* not loaded yet, starts at 0 anyway */ } }
    silent = false; applySound();
    if (!audio.paused) return;
    if (document.hidden) away = true; else start();
  }
  function resume() {
    if (broken) { broken = null; audio.load(); }      // try the missing file again
    quiet = false;
    playing = true; motor(true); arm(groove()); say();
    start();
    const me = turn;
    wait(700).then(() => { if (me === turn && playing) needle(); });
  }
  function pause() {
    playing = false; motor(false); audio.pause(); silent = true; arm(ARM.rest); say();
  }
  function stop() { quiet = true; pause(); }
  function putBack(el) {
    const id = current;
    if (!id) return;
    ++turn;
    const air = landing && landing.id === id;
    if (!el && !air) el = lift(find(id), spot(slot));
    pause(); slot.replaceChildren(); current = null;
    closeSleeve(); say();
    if (air) turnBack(); else goHome(id, el);
    button(id).focus({ preventScroll: true });
    clean();
  }

  power.addEventListener('click', () => { if (current) playing ? stop() : resume(); });
  $('put-back').addEventListener('click', () => putBack());
  $('read').addEventListener('click', openSleeve);
  audio.addEventListener('timeupdate', () => { if (playing && !silent) arm(groove()); });
  audio.addEventListener('ended', () => {             // end of the side: back to the first groove
    const me = turn;
    silent = true; applySound(); arm(ARM.start);
    wait(1100).then(() => { if (me === turn && playing) needle(0); });
  });
  audio.addEventListener('error', () => {             // no such file: say so, and stop turning
    if (!current || !audio.getAttribute('src')) return;
    broken = current;
    pause();
  });
  // the music can also be stopped and started from outside: headphones pulled out, a phone call, the pause key. The record does the same
  audio.addEventListener('pause', () => { if (playing && audio.paused && !audio.ended && !away) stop(); });
  audio.addEventListener('play', () => {
    if (audio.paused) return;
    away = false;
    if (!current || closed()) audio.pause();          // nothing lies on the platter, or the box is shut
    else if (!playing) resume();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (playing && !audio.paused) { away = true; audio.pause(); } }
    else if (away) { away = false; if (playing) start(); }
  });

  /* what the player says next to its button */
  function say() {
    room.classList.toggle('is-playing', playing);
    power.disabled = !current;
    power.setAttribute('aria-label', word(playing ? 'pause' : 'play'));
    actions.hidden = !current;
    $('read').hidden = room.classList.contains('notes-open');
    const rec = current && find(current);
    const text = !rec ? word(coarse.matches ? 'dragTouch' : 'drag')
      : broken === current ? esc(word('noMusic'))
      : `<b${rec.tune.name.length > 20 ? ' class="long"' : ''}>${esc(rec.tune.name)}</b><span>${playing ? esc(rec.tune.by || rec.title) : word('pressPlay')}</span>`;
    if (now.dataset.text !== text) { now.dataset.text = text; now.innerHTML = text; }          // screen readers hear every change only once
  }
  say();

  /* -------------------------------------------------- the sleeve */
  function openSleeve() {
    if (!current) return;
    address(current);                                 // also when it is opened a second time, so that the back button closes it again
    room.classList.add('notes-open');
    sleeve.inert = false; wall.inert = true;
    say();
    card.focus({ preventScroll: true });              // now the keys scroll the text
  }
  function closeSleeve() {
    clearTimeout(opening);
    if (!room.classList.contains('notes-open')) return;
    shut = performance.now();
    room.classList.remove('notes-open');
    sleeve.inert = true; wall.inert = false;
    say();
    const id = current || RECORDS[0].id;
    reveal(id);
    button(id).focus({ preventScroll: true });
  }
  $('back').addEventListener('click', closeSleeve);
  addEventListener('keydown', e => {
    if (document.querySelector('dialog[open]')) return;
    if (e.key === 'Escape') closeSleeve();
    // the keys that scroll belong to the text while it is open, also after a click on the player or in the top line
    const on = document.activeElement, scrolls = e.key === ' ' ? on === document.body : /^(Page|Home$|End$|Arrow(Up|Down)$)/.test(e.key);
    if (scrolls && !e.ctrlKey && !e.altKey && !e.metaKey && room.classList.contains('notes-open') && on !== fader && !card.contains(on)) card.focus({ preventScroll: true });
  });

  const facts = f => `<dl class="facts">${Object.entries(f).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`;
  const bullets = a => `<ul>${a.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
  const chart = b => {
    const top = Math.max(...b.rows.map(r => r[1]));
    const chosen = b.rows.some(r => r[2]);             // rows marked true stand out, otherwise the largest one
    return `<figure class="chart"><figcaption>${esc(b.title)}</figcaption>${b.rows.map(([t, v, on]) =>
      `<div class="${(chosen ? on : v === top) ? 'top' : ''}"><span>${esc(t)}</span><i style="--v:${v / (b.max || top)}">${v.toLocaleString(window.language(), { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</i></div>`).join('')}</figure>`;
  };
  let counted = 0;                                    // the entries of the CV are numbered, so that the grooves can find them
  const job = j => `<div class="job" data-k="${counted++}"><span class="job-disc"></span><div><b>${esc(j.role)}</b><span>${esc(j.place)}</span>
    <span class="job-when">${esc(j.when)}${find(j.record) ? `<button type="button" data-play="${esc(j.record)}" aria-label="${word('more')}: ${esc(j.role)}">${word('more')}</button>` : ''}</span>${j.list ? bullets(j.list) : ''}${j.text ? `<p>${esc(j.text)}</p>` : ''}</div></div>`;
  const skill = ([name, used]) => `<li><span>${esc(name)}</span>${(used || []).map(find).filter(Boolean).map(r => `<button type="button" class="proof" data-play="${esc(r.id)}" title="${esc(r.title)}" aria-label="${esc(name)}: ${esc(r.title)}"></button>`).join('')}</li>`;
  card.addEventListener('click', e => { const b = e.target.closest('[data-play]'); if (b) play(b.dataset.play); });
  const shapes = {};                                  // the shape of every picture that was there once: its place stays free when the page is written again
  card.addEventListener('load', e => { const i = e.target; if (i.naturalWidth) shapes[i.getAttribute('src')] = `${i.naturalWidth} / ${i.naturalHeight}`; }, true);
  const shot = s => `<figure><span class="shot"><img src="${esc(s.src)}" alt="${esc(s.alt || '')}" loading="lazy"${shapes[s.src] ? ` style="aspect-ratio: ${shapes[s.src]}"` : ''}>
    <button type="button" class="enlarge" aria-label="${word('enlarge')}${s.caption ? ': ' + esc(s.caption) : ''}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></svg></button></span>${s.caption ? `<figcaption>${esc(s.caption)}</figcaption>` : ''}</figure>`;      // js/pictures.js shows it large
  card.addEventListener('click', e => { if (e.target.closest('a[href="#map"]')) { e.preventDefault(); window.openMap?.(); } });
  const link = l => `<a href="${esc(l.url)}"${/^https?:|\.pdf$/i.test(l.url) ? ' target="_blank" rel="noopener"' : ''}>${esc(l.text)}</a>`;

  function part(p) {
    return `<section class="part">${p.heading ? `<h3>${esc(p.heading)}</h3>` : ''}${p.when ? `<p class="when">${esc(p.when)}</p>` : ''}` +
      (p.greeting ? `<p class="greeting">${esc(p.greeting)}</p>` : '') +
      (p.text ? `<p>${esc(p.text)}</p>` : '') + (p.list ? bullets(p.list) : '') + (p.facts ? facts(p.facts) : '') +
      (p.jobs ? p.jobs.map(job).join('') : '') + (p.skills ? `<ul class="skills">${p.skills.map(skill).join('')}</ul>` : '') + (p.bars ? chart(p.bars) : '') +
      (p.images ? `<div class="shots">${p.images.map(shot).join('')}</div>` : '') + '</section>';
  }

  function credit(t) {                                // who plays the music, and the licence if it has one
    if (!t.by) return '';
    const cc = /^CC (BY[A-Z-]*) (\d\.\d)$/.exec(t.licence || ''), terms = cc && `https://creativecommons.org/licenses/${cc[1].toLowerCase()}/${cc[2]}/`;
    return `<p class="music">${word('music', esc(t.name))} ${t.url ? link({ text: t.by, url: t.url }) : esc(t.by)}${t.year ? word('recorded', t.year) : ''}${terms ? ` (${link({ text: t.licence, url: terms })})` : ''}</p>`;
  }

  function fill(rec, still) {
    const bg = first(rec.vinyl), fg = inkOn(bg), cover = rec.cover || {};
    const main = Array.isArray(rec.vinyl) ? rec.vinyl[1] : rec.label;
    const day = contrast(bg, '#fffdf9') < 1.5 ? rec.label : bg;              // dots, bars and buttons need to stand out from the paper
    const night = contrast(bg, '#2f1f18') < 2.4 ? main : bg;                  // also in the evening, when the paper is dark
    const next = RECORDS[(RECORDS.indexOf(rec) + 1) % RECORDS.length];
    const picture = cover.photo ? `<img src="${esc(cover.photo)}" alt="${esc(cover.alt || '')}">` : '';
    const links = rec.links ? `<div class="links">${rec.links.map(link).join('')}</div>` : '';
    const mail = !cover.career && (rec.links || []).some(l => l.url.startsWith('mailto:'));
    const groove = j => { const r = find(j.record), c = r ? [].concat(r.vinyl) : [rec.label]; return [j.colour, ...c, r && r.label, rec.label].find(v => v && contrast(colour(v), '#171210') > 2.6) || rec.label; };
    const career = cover.career ? window.careerRecord(rec.notes, groove, inkOn, j => j.mark || (find(j.record) || {}).mark, years => word('turn', years)) : '';
    const duel = cover.duel ? window.duelRecord(cover.duel) : '';
    counted = 0;
    card.innerHTML =
      `<p class="on-paper"><b>${esc(OWNER.name)}</b><span>${esc(OWNER.email)}</span><span>${esc(location.host)}</span></p>
       <header class="cover${career ? ' has-career' : duel ? ' has-duel' : ''}" style="--bg:${bg};--fg:${fg};--main:${main};--main-ink:${inkOn(main)}">
         <div class="cover-text"><h2 id="the-sleeve-title">${esc(rec.heading || rec.title)}</h2>${rec.intro ? `<p>${esc(rec.intro)}</p>` : ''}${career ? links : ''}</div>
         ${career || duel || `<div class="cover-art" data-main="${main}" data-quiet="${fg}30">${picture}</div>`}
       </header>
       <div class="sheet" style="--day:${day};--day-ink:${inkOn(day)};--night:${night};--night-ink:${inkOn(night)}">
         ${(career || duel) && rec.intro ? `<p class="part lead">${esc(rec.intro)}</p>` : ''}
         ${rec.facts ? `<section class="part">${facts(rec.facts)}</section>` : ''}
         ${(rec.notes || []).map(part).join('')}
         ${career ? '' : links}
         ${mail ? `<p class="mail">${esc(OWNER.email)}</p>` : ''}
         ${credit(rec.tune)}
       </div>
       <button type="button" class="next" id="the-next"><span>${word('next')}<b>${esc(next.title)}</b></span></button>`;
    window.careerEntries(rec.notes).forEach(({ job: j }, k) => {               // every entry of the CV gets its little record
      const seat = card.querySelector(`.job[data-k="${k}"] .job-disc`), r = find(j.record);
      if (seat) seat.append(disc(r || { title: '', vinyl: '#211c1a', label: rec.label, mark: j.mark || '' }));
      if (seat && r) seat.dataset.play = r.id;
    });
    card.querySelectorAll('.proof').forEach(b => b.append(disc({ ...find(b.dataset.play), mark: '' })));
    card.querySelectorAll('.job-disc .disc, .proof .disc').forEach(d => d.style.setProperty('--light', '320deg'));
    if (career) { card.querySelector('.career-disc').append(disc({ title: '', vinyl: '#171210', label: rec.label, mark: '' })); window.careerWire(card, rec.notes); }
    if (duel) { card.querySelector('.duel-disc').append(disc({ title: '', vinyl: rec.vinyl, label: rec.label, mark: '' })); window.duelWire(card, cover.duel, still); }
    const small = disc(next);
    small.style.setProperty('--light', '320deg');
    $('next').prepend(small);
    $('next').addEventListener('click', () => play(next.id));
    card.scrollTop = 0;
    card.classList.toggle('still', !!still);          // no second performance when only the language changes, or on the way back
    lay(); paint();
  }
  /* what has to be in the first view: on the CV the text looks in under the big record, and in the guessing game the answers are in sight */
  function lay() {
    const H = card.clientHeight, W = card.clientWidth, cover = card.querySelector('.cover');
    const career = card.querySelector('.career'), row = card.querySelector('.duel-row');
    const look = (...on) => ['brief', 'snug', 'tight', 'after'].forEach(c => card.classList.toggle(c, on.includes(c)));      // brief: the introduction stands below. snug, tight: the game moves closer together. after: its record comes below the answers
    look(); card.style.removeProperty('--less');
    if (!H) return;
    if (career) {
      const text = () => cover.querySelector('.cover-text').offsetHeight;
      const below = parseFloat(getComputedStyle(cover).paddingBottom) + 26 + parseFloat(getComputedStyle(card).fontSize) * 2.2;      // room for the first heading
      let d = H - text() - below;
      if (d < 300) { look('brief'); d = H - text() - below; }
      if (d < 265) {                                  // a low window: a larger record that is cut off at the edge also shows that there is more
        look();
        if (text() > H - 130) look('brief');
        d = Math.max(340, H - text() + 80);
      }
      d = Math.floor(Math.min(d, 640, W - (W > 480 ? 36 : 20)));
      career.style.setProperty('--d', d + 'px');
      career.classList.toggle('little', d < 400);     // larger letters on a small record
    }
    if (row) {
      const end = () => row.getBoundingClientRect().bottom - cover.getBoundingClientRect().top;
      if (slim.matches || cover.offsetHeight > H - 40) look('brief');
      if (end() > H - 12) look('brief', 'snug');
      if (end() > H - 12) look('brief', 'snug', 'tight');
      const less = Math.ceil(end() - H + 5);          // a few pixels missing: a smaller record. More than that, as on a phone held sideways: the record below the answers
      if (less > 16) look('brief', 'snug', 'tight', 'after');
      else if (less > 0) card.style.setProperty('--less', less + 'px');
    }
  }
  function paint() {                                  // the sleeve picture is drawn to fit the space it has
    const art = card.querySelector('.cover-art'), rec = current && find(current);
    if (!rec || !art || rec.cover.photo || !art.clientHeight) return;
    art.innerHTML = window.drawCover(rec.cover, art.dataset.main, art.dataset.quiet, art.clientWidth / art.clientHeight);
  }

  /* --------------------------------- picking records up and dropping them */
  function grab(e, id, onPlatter) {
    if (e.button || !e.isPrimary) return;
    const begin = { x: e.clientX, y: e.clientY }, from = spot(onPlatter ? slot : button(id).querySelector('.hang'));
    const off = { x: from.x - begin.x, y: from.y - begin.y };
    const small = spot(button(id).querySelector('.hang')).d * 1.06;
    let el = null, over = false;

    const drag = ev => {
      if (ev.pointerId !== e.pointerId) return;
      if (!el) {
        if (Math.hypot(ev.clientX - begin.x, ev.clientY - begin.y) < 7) return;
        el = lift(find(id), from);
        room.classList.add('dragging');
        if (onPlatter) { slot.firstChild.style.visibility = 'hidden'; pause(); closeSleeve(); }
        else button(id).classList.add('out');
      }
      ev.preventDefault();
      const goal = spot(slot), r = deck.getBoundingClientRect();
      const x = ev.clientX + off.x * .6, y = ev.clientY + off.y * .6;
      const far = Math.hypot(x - goal.x, y - goal.y) / goal.d;
      const k = Math.min(1, Math.max(0, 1.5 - far * 1.5));               // grows as it nears the platter
      move(el, { x, y, d: small + (goal.d - small) * k * k * (3 - 2 * k) });
      over = ev.clientX > r.left && ev.clientX < r.right && ev.clientY > r.top && ev.clientY < r.bottom;
      room.classList.toggle('near', over);
    };
    const drop = ev => {
      if (ev.pointerId !== e.pointerId) return;
      removeEventListener('pointermove', drag); removeEventListener('pointerup', drop); removeEventListener('pointercancel', drop);
      if (!el) { if (onPlatter && ev.type === 'pointerup') openSleeve(); return; }
      room.classList.remove('dragging', 'near');
      const stop = c => { c.stopPropagation(); c.preventDefault(); };    // the click that ends a drag is not a click
      addEventListener('click', stop, { capture: true, once: true });
      setTimeout(() => removeEventListener('click', stop, true), 60);
      if (ev.type === 'pointercancel') over = onPlatter;
      if (!onPlatter) { if (over) play(id, { el }); else goHome(id, el); }
      else if (over) fly(el, spot(slot), 240).then(() => { el.remove(); if (slot.firstChild) slot.firstChild.style.visibility = ''; if (!quiet) resume(); openSleeve(); });
      else putBack(el);
    };
    addEventListener('pointermove', drag, { passive: false }); addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  }
  list.addEventListener('pointerdown', e => { if (e.target.closest('.disc')) grab(e, e.target.closest('.rec').dataset.id, false); });
  slot.addEventListener('pointerdown', e => { if (current && e.target.closest('.disc')) grab(e, current, true); });
  list.addEventListener('click', e => { const b = e.target.closest('.rec'); if (b) play(b.dataset.id); });
  list.addEventListener('dragstart', e => e.preventDefault());

  /* ----------------------------------------------- the other language */
  document.addEventListener('language', () => {
    translate(); names(); applySound(); say();
    if (current) {
      const rec = find(current), at = card.scrollTop, label = slot.querySelector('.label-title');
      fill(rec, true);
      card.scrollTop = at;
      if (label) label.textContent = rec.title;
      if (!closed()) document.title = `${rec.title} | ${OWNER.name}`;
    }
    hang();
  });

  /* ------------------------------------------- links such as yoursite/#cv */
  let ours = 0;                                       // addresses that were written here, and not by the browser's buttons
  const asked = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch (e) { return ''; } };
  function address(id) { if (asked() !== id) { ours++; location.hash = id; } }
  function route() {
    if (ours) { ours--; return; }
    const id = asked();
    if (id === 'map') window.openMap?.();             // js/map.js comes last and looks for itself when the page is new
    else if (find(id)) { const still = closed() || !playing; open(true); play(id, { still, at: seen.get(id) }); }
    else if (!closed()) closeSleeve();
  }
  addEventListener('hashchange', route);

  let resize = 0;
  addEventListener('resize', () => { cancelAnimationFrame(resize); resize = requestAnimationFrame(fit); });
  function fit() { if (closed()) stepBack(); hang(); lay(); paint(); }
  fit();
  route();
  if (window.clickedEarly) open();                    // a click that came before this script, see index.html
  if (document.fonts) document.fonts.ready.then(fit);
})();
