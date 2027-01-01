/* ------------------------------------------------------------------
   THE ROOM
   The lamp, the telephone, and two small surprises: the painting
   tilts, and the plants rustle and drop a leaf.
   The world map has a file of its own: js/map.js.
   ------------------------------------------------------------------ */

(function () {
  'use strict';

  const $ = id => document.getElementById('the-' + id);   // own ids carry a prefix, so that links such as #cv belong to the records
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const scene = $('scene'), room = $('room'), root = document.documentElement;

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
    if (!room.classList.contains('is-closed')) return;  // the box is just opening in front of it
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
  reach.addEventListener('click', e => e.stopPropagation());                       // a click on the card itself doesn't open the box either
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
