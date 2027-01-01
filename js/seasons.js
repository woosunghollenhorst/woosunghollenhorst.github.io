/* ------------------------------------------------------------------
   THE ROOM THROUGH THE YEAR
   One vase on the sideboard that changes with the seasons, and a small
   extra for a few holidays. It follows the date on the visitor's device.
   To see another day, add it to the address: yoursite/?day=2027-03-28
   Phones have no room for the vase. There, only what hangs on the wall
   changes: lights, flags and the painting.
   ------------------------------------------------------------------ */

(function () {
  'use strict';

  /* ---------------------------------------------------------- the calendar */
  // These four follow the moon, so every year has its own date. Listed until 2032.
  const MOON = {
    korea: ['2027-02-07', '2028-01-27', '2029-02-13', '2030-02-03', '2031-01-23', '2032-02-11'],
    raya: ['2027-03-10', '2028-02-27', '2029-02-15', '2030-02-04', '2031-01-25', '2032-01-14'],
    chuseok: ['2027-09-15', '2028-10-03', '2029-09-22', '2030-09-12', '2031-10-01', '2032-09-19'],
    deepavali: ['2027-10-28', '2028-10-17', '2029-11-05', '2030-10-26', '2031-11-14', '2032-11-02']
  };
  const day = (y, m, d) => Date.UTC(y, m - 1, d) / 864e5, read = text => day(...text.split('-').map(Number));   // days, counted from 1970
  const weekday = t => (t + 4) % 7;                   // 0 is Sunday
  function easter(y) {
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
    const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - c % 4) % 7, k = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114;
    return day(y, Math.floor(k / 31), k % 31 + 1);
  }

  /* which look belongs to a day such as '2027-03-28' */
  window.lookFor = function (text) {
    const t = read(text), [y, m, d] = text.split('-').map(Number);
    const between = (a, b) => t >= day(y, ...a) && t <= day(y, ...b);
    const moon = far => Object.keys(MOON).find(name => MOON[name].some(x => Math.abs(t - read(x)) <= far));
    // short holidays come before long ones, and holidays before seasons
    if (between([12, 31], [12, 31]) || between([1, 1], [1, 2])) return 'newyear';
    if (between([7, 10], [7, 10])) return 'cake';
    if (moon(1)) return moon(0) || moon(1);                                     // the day before, the day itself and the day after
    if (between([3, 16], [3, 18])) return 'patrick';
    if (between([10, 28], [10, 31])) return 'halloween';
    if (t >= easter(y) - 7 && t <= easter(y) + 1) return 'easter';
    if (between([12, 1], [12, 26])) return 'christmas';
    const first = day(y, 9, 16), start = first + (6 - weekday(first) + 7) % 7;   // Oktoberfest: from the Saturday after 15 September
    const sunday = day(y, 10, 1) + (7 - weekday(day(y, 10, 1))) % 7;            // to the first Sunday in October, or to 3 October if that is later
    if (t >= start && t <= Math.max(sunday, day(y, 10, 3))) return 'oktoberfest';
    if (m === 12 || m < 3) return 'winter';
    if (m === 3 && d < 20) return 'buds';
    return m < 6 ? 'spring' : m < 9 ? 'summer' : 'autumn';
  };

  /* ---------------------------------------------------------- small drawings */
  // Everything stands on y = 0, and the middle of the vase is x = 0.
  const f = v => Math.round(v * 10) / 10, cos = g => Math.cos(g * Math.PI / 180), sin = g => Math.sin(g * Math.PI / 180);
  const each = (list, draw) => list.map((v, i) => draw(...[].concat(v), i)).join('');
  const ring = (n, r, draw, from = 0) => Array.from({ length: n }, (_, i) => { const g = from + i * 360 / n; return draw(f(r * sin(g)), f(-r * cos(g)), f(g)); }).join('');
  const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const oval = (x, y, a, b, c, turn = 0) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"${turn ? ` transform="rotate(${turn} ${x} ${y})"` : ''}/>`;
  const fill = (c, d) => `<path fill="${c}" d="${d}"/>`;
  const line = (c, w, d) => `<path fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" d="${d}"/>`;
  const put = (x, y, size, turn, inside) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${size})">${inside}</g>`;
  function dice(seed) { return () => (seed = seed * 16807 % 2147483647) / 2147483647; }

  const vase = fill('#417d7b', 'M-15 0C-28-8-31-30-25-45-20-55-11-59-10-69l-2-9H12l-2 9c1 10 10 14 15 24 6 15 3 37-10 45z') + fill('#2f6061', 'M0-78H12l-2 9c1 10 10 14 15 24 6 15 3 37-10 45H3C13-22 12-56 0-78z') + '<rect x="-14" y="-82" width="28" height="6" rx="3" fill="#5b9590"/>';
  const branch = (c = '#6b4630') => '<g class="wood">' + each([['M0-78C-3-112-20-136-35-170', 4], ['M1-78C4-116 8-150 23-188', 4], ['M-9-112C-22-123-38-127-54-131', 3], ['M8-132C22-140 40-143 56-151', 3], ['M-24-146C-20-160-13-172-9-186', 2.6]], (d, w) => line(c, w, d)) + '</g>';
  const blossom = (x, y, size, turn, petal, middle) => put(x, y, size, turn, ring(5, 6, (a, b) => dot(a, b, 5.2, petal)) + dot(0, 0, 2.7, middle));
  const cherry = (list, size = 1) => each(list, (x, y, s, turn, i) => blossom(x, y, f(s * size * 10) / 10, turn, ['#f7bfcb', '#f3a9ba'][i % 2], '#c9506a'));
  const bud = (x, y, c = '#e58fa3') => oval(x, y, 3.3, 4.6, c);
  const leaf = (x, y, turn, long, c, dark) => put(x, y, 1, turn, fill(c, `M0 0Q${f(long * .42)} ${f(-long * .36)} ${long} 0 ${f(long * .42)} ${f(long * .36)} 0 0z`) + (dark ? fill(dark, `M0 0Q${f(long * .42)} ${f(long * .36)} ${long} 0z`) : ''));
  const onFloor = (x, turn, long, c, dark) => leaf(x, -2, turn, long, c, dark);

  // light: what shines (a flame, a bulb) and the glow around it, which is faint by day and soft in the evening
  let glows = 0;
  const fade = (c, strength) => each([[0, 1], [.13, .6], [.28, .32], [.46, .15], [.66, .05], [.84, .012], [1, 0]], (at, o) => `<stop offset="${at}" stop-color="${c}" stop-opacity="${Math.round(o * strength * 1000) / 1000}"/>`);
  function glow(x, y, r, c = '#ffc766', strength = .9) {
    const id = 'glow-' + (++glows);
    return `<radialGradient id="${id}">${fade(c, strength)}</radialGradient><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`;
  }

  /* fir branch */
  function twig(x1, y1, x2, y2, n, long) {
    const dx = x2 - x1, dy = y2 - y1, a = Math.atan2(dy, dx) * 180 / Math.PI;
    let s = `<g class="wood">${line('#6b4630', 2.6, `M${x1} ${y1}L${x2} ${y2}`)}</g>`;
    for (let i = 0; i < n; i++) {
      const t = .2 + .8 * i / (n - 1), x = x1 + dx * t, y = y1 + dy * t, l = long * (1.08 - .5 * t);
      s += [[-36, '#4b7d5b'], [36, '#386046']].map(([g, c]) => line(c, 2.7, `M${f(x)} ${f(y)}l${f(l * cos(a + g))} ${f(l * sin(a + g))}`)).join('');
    }
    return s + line('#4b7d5b', 2.7, `M${x2} ${y2}l${f(8 * cos(a))} ${f(8 * sin(a))}`);
  }
  const fir = () => each([[0, -78, -30, -166, 9, 15], [2, -78, 22, -186, 9, 15], [-12, -114, -56, -136, 7, 12], [9, -116, 56, -150, 7, 12], [-20, -138, -8, -178, 7, 12], [14, -150, 42, -178, 7, 12], [-4, -90, -40, -104, 7, 12], [5, -92, 44, -112, 7, 12]], twig) +
    each([[-3, -122], [3, -126], [1, -117], [-36, -128], [-31, -124], [33, -136], [38, -132], [-14, -158], [24, -164], [-26, -100], [28, -106]], (x, y) => dot(x, y, 3.5, '#d8442f'));

  /* autumn */
  const lantern = (x, y, size, turn) => put(x, y, size, turn, line('#8a5a35', 2, 'M0-5V2') + fill('#e8772f', 'M0 0C-13 1-15 15-9 21-5 25-2 27 0 31 2 27 5 25 9 21 15 15 13 1 0 0z') + fill('#cc5d22', 'M0 0C13 1 15 15 9 21 5 25 2 27 0 31 5 20 5 8 0 0z') + line('#cc5d22', 1.3, 'M0 1C-5 8-5 20 0 29'));
  const GOLD = ['#dca03c', '#c2802b'], RUST = ['#c2602a', '#a34e20'], AMBER = ['#d8742f', '#b95c22'];
  const autumnLeaves = () => leaf(-35, -170, -130, 26, ...GOLD) + leaf(23, -188, -58, 27, ...AMBER) + leaf(-9, -186, -96, 24, ...RUST);
  const autumn = () => branch('#8a5a35') + autumnLeaves() + leaf(-14, -124, -172, 24, ...GOLD) + leaf(9, -140, -170, 22, ...AMBER) + vase + each([[-54, -131, .95, 6], [-33, -160, .85, -4], [56, -151, 1, -5], [30, -141, .88, 4], [17, -172, .82, 3], [-8, -112, .72, 0]], lantern) + onFloor(-64, -6, 24, ...GOLD);

  const CHERRY = [[-35, -172, 1.1, 0], [-27, -154, 1, 20], [-54, -133, 1.05, 35], [-39, -125, .95, 10], [-16, -132, 1.1, 50], [-9, -188, 1, 15], [-15, -168, .85, 25], [23, -190, 1.1, 5], [16, -170, 1, 40], [9, -148, 1.05, 18], [56, -153, 1.05, 30], [40, -143, 1, 12], [24, -141, .9, 44], [3, -116, 1, 22], [-6, -102, .8, 8]];
  const BUDS = [[-35, -171], [-54, -132], [23, -189], [56, -152], [-9, -187], [-24, -142], [-40, -128], [12, -158], [34, -143], [3, -112], [-18, -128], [17, -174]];
  const budding = () => branch() + each(BUDS, (x, y) => bud(x, y)) + vase;

  const GREENS = [['#58a55f', '#479150'], ['#4a9653', '#3b8245'], ['#6db56e', '#58a05b']];
  const clover = (c, dark, turns) => turns.map(g => `<g transform="rotate(${g})">${fill(c, 'M0 0C-5-3-10-8-8-13-6-17-1-16 0-12 1-16 6-17 8-13 10-8 5-3 0 0z')}${dark ? fill(dark, 'M0 0C5-3 10-8 8-13 6-17 1-16 0-12z') : ''}</g>`).join('');

  function egg(x, y, top, c, mark, kind, i) {
    const shape = 'M0-13C7-13 10-3 10 3 10 9 6 13 0 13S-10 9-10 3C-10-3-7-13 0-13z';
    const pattern = {
      stripes: fill(mark, 'M-12-3h24v4h-24zM-12 5h24v3h-24z'),
      dots: each([[-4, -5], [4, -4], [0, 2], [-6, 5], [6, 5], [0, 9]], (u, v) => dot(u, v, 2, mark)),
      wave: line(mark, 2.6, 'M-12 2q3-5 6 0t6 0 6 0 6 0'),
      band: fill(mark, 'M-12-2h24v7h-24z') + `<path d="M-12 1.500h24" stroke="${c}" stroke-width="1.600" stroke-dasharray="3 2.400"/>`
    }[kind];
    return line('#8a5a35', 1.3, `M${x} ${top}V${y - 13}`) + `<g transform="translate(${x} ${y})"><clipPath id="egg-${i}"><path d="${shape}"/></clipPath><g clip-path="url(#egg-${i})">${fill(c, shape)}${pattern}${fill('rgba(70,25,5,.13)', 'M2-14C12-10 13 8 2 14h12v-28z')}</g></g>`;
  }

  function sunflower(x, y, size, turn) {
    const petals = (n, r, c, from) => ring(n, r, (a, b, g) => `<path transform="translate(${a} ${b}) rotate(${g})" fill="${c}" d="M0 7C-6 2-5-8 0-14 5-8 6 2 0 7z"/>`, from);
    return put(x, y, size, turn, petals(15, 16, '#df9820', 12) + petals(15, 14.5, '#f7bd3a', 0) + dot(0, 0, 12.5, '#6b3f26') + dot(0, 0, 8, '#53301d'));
  }

  const sunflowers = () => each(['M-2-78C-8-105-20-120-36-140', 'M0-78C2-115 2-140 6-178', 'M3-78C10-102 26-112 42-126'], d => line('#5a8451', 5, d)) + leaf(-10, -100, -165, 34, '#6f9a62', '#5a8451') + leaf(4, -118, -28, 36, '#6f9a62', '#5a8451') + leaf(-6, -86, -20, 26, '#7aa56c', '#64905a') + vase + sunflower(-38, -146, .95, 8) + sunflower(45, -131, .88, 0) + sunflower(6, -184, 1.08, 4);

  // a small cake on a stand, for 10 July
  const ICING = 'M-28-37c0-5 3-7 8-7h40c5 0 8 2 8 7v3c0 3.500-5 3.500-5 0 0-3-4-3-4 0v4c0 4-6 4-6 0v-4c0-3-5-3-5 0v1c0 3.500-5.500 3.500-5.500 0v-1c0-3-5-3-5 0v5c0 4-6 4-6 0v-5c0-3-5-3-5 0v1c0 3.500-5 3.500-5 0v-1c0-3-4.500-3-4.500 0v2c0 3.500-5 3.500-5 0z';
  const cake = '<g transform="translate(86 0)">' + fill('#c99b4f', 'M-14 0h28c-3-5-9-6-9-12H-5c0 6-6 7-9 12z') + fill('#a87c36', 'M1 0h13c-3-5-9-6-9-12H1z') + '<rect x="-36" y="-15.500" width="72" height="5" rx="2.500" fill="#dcb568"/>' + fill('#8c4c2b', 'M-26-40h52v25h-52z') + fill('#743c20', 'M8-40h18v25H5c4-8 4-17 3-25z') + fill('#f3dcb8', 'M-26-27.500h52v3.500h-52z') +
    `<clipPath id="icing"><path d="${ICING}"/></clipPath>` + fill('#fdf1dc', ICING) + '<path clip-path="url(#icing)" fill="#ecdcc0" d="M9-46h20v22H8c2-7 2-14 1-22z"/>' + each([[-14, '#d8553c'], [0, '#4a86bf'], [14, '#e9ab25']], (x, c) => `<rect x="${x - 2}" y="-57" width="4" height="13.500" rx="1" fill="${c}"/>`) + '</g>';
  const candles = '<g transform="translate(86 0)">' + each([-14, 0, 14], x => put(x, 1, 1, 0, line('#4a2b1b', 1.2, 'M0-57.500v-4') + fill('#ffb23e', 'M0-72c4.500 5.500 5 9 0 14-5-5-4.500-8.500 0-14z') + fill('#fff2bd', 'M0-66.500c2.200 3 2.600 5.500 0 8-2.600-2.500-2.200-5 0-8z'))) + '</g>';

  const pouch = '<g transform="translate(56 -151)">' + line('#dba93f', 2, 'M0 0C-2 8-3 12 0 20') + '<g transform="translate(0 22)">' + fill('#d23b2e', 'M-9 8C-20 14-24 28-19 38c3 7 35 7 38 0C24 28 20 14 9 8z') + fill('#b22d23', 'M0 8h9c11 6 15 20 10 30-2 4-11 5-19 5 9-9 9-24 0-35z') + fill('#d23b2e', 'M-12-3Q-6 1 0-4 6 1 12-3L8 8H-8z') + fill('#b22d23', 'M0-4Q6 1 12-3L8 8H0z') +
    '<rect x="-10" y="5.500" width="20" height="4.600" rx="2.300" fill="#e8bd55"/>' + line('#e8bd55', 2, 'M-3 10C-8 16-9 20-8 27M3 10C8 16 9 20 8 25') + fill('#e8bd55', 'M-10.500 26h5l1.500 9h-8zM5.500 24h5l1.500 9H4z') + '<g transform="translate(0 25)">' + ring(5, 4.6, (a, b) => dot(a, b, 3.4, '#f6d684')) + dot(0, 0, 2.2, '#b22d23') + '</g></g></g>';

  function ketupat(x, y, top, size) {
    let weave = '';
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) weave += `<rect x="${f((i - 2.5) * 8.2 + .5)}" y="${f((j - 2.5) * 8.2 + .5)}" width="7.2" height="7.2" rx="1" fill="${i * j % 3 ? ['#8cb956', '#5f9440'][(i + j) % 2] : '#b9d376'}"/>`;
    return line('#7c9a4d', 2, `M${x} ${top}V${f(y - 26 * size)}`) + put(x, y, size, 0, fill('#8cb956', 'M-2 26C-10 36-20 38-24 48-14 46-6 42 0 28 6 42 14 46 24 48 20 38 10 36 2 26z') + fill('#6fa348', 'M0 28C6 42 14 46 24 48 20 38 10 36 2 26z') + `<g transform="rotate(45)"><rect x="-21" y="-21" width="42" height="42" rx="3" fill="#4f8036"/>${weave}</g>`);
  }
  const lampFoot = x => put(x, 0, 1, 0, fill('#c99b4f', 'M-13 0h26l-4-15h-18z') + fill('#a87c36', 'M0-15h9l4 15H0z') + '<rect x="-11" y="-18" width="22" height="4.500" rx="2" fill="#dcb568"/>');
  const lampFlame = x => put(x, 0, 1, 0, fill('#ffb23e', 'M0-35c5 6 6 10 0 16-6-6-5-10 0-16z') + fill('#fff2bd', 'M0-29c2.500 3.500 3 6 0 9-3-3-2.500-5.500 0-9z'));

  const marigold = (x, y, i) => put(x, y, .86, 0, ring(9, 5.6, (a, b) => dot(a, b, 3.4, ['#e07a1b', '#df9820'][i % 2])) + ring(7, 3, (a, b) => dot(a, b, 3, ['#f39a26', '#f7bd3a'][i % 2])) + dot(0, 0, 2, '#ffc451'));
  const bowl = (x, size) => put(x, 0, size, 0, fill('#c4633a', 'M-25-13C-22-2-10 0 0 0S20-2 28-15q-26 6-53 2z') + fill('#a34d2b', 'M2 0C14 0 22-3 28-15q-14 3.500-24 3.500C12-9 10-4 2 0z') + oval(0, -13, 25, 4, '#8e4125') + '<path d="M-18-10q9 5 18 5" fill="none" stroke="#f1c06a" stroke-width="1.800" stroke-dasharray=".1 5" stroke-linecap="round"/>');
  const bowlFlame = (x, size) => put(x, 0, size, 0, fill('#ffb23e', 'M22-37c7 8 8 15 0 23-8-8-7-15 0-23z') + fill('#fff2bd', 'M22-29c3.500 5 4 9 0 13-4-4-3.500-8 0-13z'));

  const pumpkin = '<g transform="translate(86 0)">' + fill('#5f7f45', 'M-3-44c-1-7 2-12 8-14l3 5c-3 2-4 5-4 9z') + oval(-20, -22, 17, 21, '#d96f2a') + oval(20, -22, 17, 21, '#bd5a20') + oval(-9, -23, 16, 23, '#e98739') + oval(10, -23, 16, 23, '#d3702b') + oval(0, -23, 13, 23.5, '#ec8f42') + '</g>';
  const pumpkinFace = '<g class="face-light" transform="translate(86 0)"><path d="M-17-25l5-8 5 8zM7-25l5-8 5 8zM-2-20l2-4 2 4zM-19-17q19 9 38 0-3 11-10 12l-2-4-4 5h-6l-4-5-2 4q-7-1-10-12z"/></g>';

  const pig = '<g transform="translate(87 0)">' + fill('#c97f86', 'M-22-6h9v7h-9zM12-6h9v7h-9z') + line('#d98d94', 2.6, 'M34-26c6-2 7-9 2-10-4 0-4 5 0 5') + fill('#eba6ab', 'M-32-22c0-16 15-25 33-25 20 0 35 10 35 25C36-7 21 0 1 0S-32-7-32-22z') + fill('#dc9198', 'M1-47c20 0 35 10 35 25C36-7 21 0 1 0c18-10 20-34 0-47zM-30-40l-2-13 13 5zM-9-46l7-11 5 14z') +
    fill('#f0b3b7', 'M-22-46c13 0 21 9 21 19S-9-8-22-8s-20-9-20-19 7-19 20-19z') + oval(-28, -22, 9.5, 7.5, '#dc8f96') + dot(-31.5, -22, 1.7, '#8e4a52') + dot(-25, -22, 1.7, '#8e4a52') + dot(-31, -34, 2.2, '#4a2b1b') + dot(-15, -34, 2.2, '#4a2b1b') + line('#a75f68', 1.8, 'M-30-13q5 3 10 0') + put(-42, -10, .62, -28, clover('#58a55f', '', [45, 135, 225, 315]) + line('#3b7a45', 2.6, 'M0 0C6 6 14 9 22 10')) + '</g>';
  const STICKS = [[-34, -168], [-14, -196], [10, -182], [34, -160]];
  function sparks(x, y, r, seed) {
    const roll = dice(seed + 7);
    return '<g class="sparks">' + Array.from({ length: 18 }, (_, i) => {
      const g = 360 * (i + roll() * .6) / 18, l = r * (.55 + .45 * roll()), at = k => `${f(x + k * cos(g))} ${f(y + k * sin(g))}`;
      return `<path d="M${at(5)}L${at(l)}"/><circle cx="${f(x + l * 1.12 * cos(g))}" cy="${f(y + l * 1.12 * sin(g))}" r="1.3"/>`;
    }).join('') + `</g>${dot(x, y, 4.6, '#fffbe9')}`;
  }

  // Oktoberfest: a gingerbread heart, a pretzel and a blue and white ribbon
  const heart = '<g transform="translate(56 -151)">' + line('#4a86bf', 2.4, 'M0 0C-4 10-10 16-13 26M0 0C4 10 10 16 13 26') + '<g transform="translate(0 24)">' + fill('#8c4c2b', 'M0 48C-14 36-27 24-27 11-27 0-19-6-11-6-5-6-1-3 0 2 1-3 5-6 11-6c8 0 16 6 16 17C27 24 14 36 0 48z') + fill('#743c20', 'M0 48C14 36 27 24 27 11 27 0 19-6 11-6c9 8 10 28-11 54z') +
    '<path d="M0 40C-11 31-21.500 21-21.500 11-21.500 3-16-.8-11-.8-5-.8-1.500 3 0 8 1.500 3 5-.8 11-.8c5 0 10.500 3.800 10.500 11.800C21.500 21 11 31 0 40z" fill="none" stroke="#fff6ea" stroke-width="2.800" stroke-linecap="round" stroke-dasharray=".1 4.600"/>' + '<g transform="translate(0 18)">' + ring(7, 6.4, (a, b, g) => `<ellipse cx="${a}" cy="${b}" rx="2.500" ry="5" transform="rotate(${g} ${a} ${b})" fill="#fff6ea"/>`) + dot(0, 0, 3.2, '#f3c14b') + '</g></g></g>';
  const PRETZEL = 'M25 50C32 46 37 40 40 33 49 12 72 9 72 31 72 49 54 56 40 56S8 49 8 31C8 9 31 12 40 33 43 40 48 46 55 50';
  const pretzel = '<g transform="translate(54 -62.500) rotate(6 40 40)" stroke-linejoin="round">' + line('#8f4d22', 12, PRETZEL) + line('#c0712f', 8.6, PRETZEL) + line('#d99150', 2.4, 'M12 26C14 15 26 14 33 24M47 24C54 14 66 15 68 26') + each([[15, 45], [33, 55.500], [46, 55.500], [65, 45], [8.500, 33], [71.500, 33], [32, 44.500], [49, 45], [20, 16.500], [60, 16.500]], (x, y) => dot(x, y, 1.5, '#fff6ea')) + '</g>';
  const ribbon = '<g transform="translate(0 -67)"><clipPath id="ribbon"><path d="M-2-1C-7-9-18-10-18-2-18 6-7 5-2 1z"/><path d="M2-1C7-9 18-10 18-2 18 6 7 5 2 1z"/><path d="M-3 1-13 20l5.500.5L-5 26 2 3z"/><path d="M3 1 13 20l-5.500.5L5 26-2 3z"/></clipPath><g clip-path="url(#ribbon)">' + fill('#f8f5ee', 'M-20-12h40v40h-40z') + `<g fill="#3f7fbd">${Array.from({ length: 48 }, (_, i) => `<path d="M${f(-19 + i % 8 * 5)} ${f(-12 + Math.floor(i / 8) * 7)}l2.500 3.500-2.500 3.500-2.500-3.500z"/>`).join('')}</g></g>` + '<rect x="-3.800" y="-4" width="7.600" height="7.600" rx="2.400" fill="#2f659c"/></g>';

  /* ------------------------------------------------------------- the looks */
  // vase: what stands on the sideboard. shine: what gives light. halo: the glow around it.
  const LOOKS = {
    winter: () => ({ vase: fir() + vase }),
    christmas: () => {
      const bulbs = [[-34, -152], [16, -168], [-56, -138], [55, -151], [-12, -172], [28, -120], [-28, -104], [40, -176], [3, -142]];
      return { vase: fir() + vase, shine: each(bulbs, (x, y) => dot(x, y, 3.4, '#fff0c9')), halo: each(bulbs, (x, y) => glow(x, y, 22, '#ffc970')), wall: 'lights' };
    },
    newyear: () => ({
      vase: each(STICKS, (x, y) => line('#8d8378', 2.2, `M${f(x * .12)}-76L${x} ${y}`)) + vase + pig,
      shine: each(STICKS, (x, y, i) => sparks(x, y, 27 - 3 * (i % 2), i)), halo: each(STICKS, (x, y) => glow(x, y, 36, '#ffd583', .8)), painting: 'fireworks'
    }),
    korea: () => ({
      vase: branch() + each([[-35, -170, .9, 0], [-47, -130, .85, 20], [-22, -142, .8, 40], [14, -164, .9, 10], [23, -190, .85, 30], [-9, -186, .75, 15], [3, -112, .8, 50], [30, -141, .75, 25]], (x, y, s, g) => blossom(x, y, s, g, '#fdf0ee', '#d9596b')) + each([[-54, -132], [-29, -157], [9, -146], [44, -146], [-13, -172]], (x, y) => bud(x, y, '#e98c9b')) + vase + pouch
    }),
    raya: () => ({ vase: budding() + ketupat(-53, -92, -131, .66) + ketupat(55, -106, -151, .74) + lampFoot(-60) + lampFoot(64), shine: lampFlame(-60) + lampFlame(64), halo: glow(-60, -26, 50) + glow(64, -26, 50) }),
    patrick: () => ({ vase: budding(), clover: true }),
    buds: () => ({ vase: budding() }),
    spring: () => ({ vase: branch() + cherry(CHERRY) + bud(-45, -140) + bud(30, -198) + bud(63, -146) + vase + oval(-52, -2, 5, 2.6, '#f3a9ba', -8) + oval(54, -1, 5, 2.6, '#f7bfcb', 10) + oval(70, -3, 5, 2.6, '#f3a9ba', -14) }),
    easter: () => ({
      vase: branch() + each([[-35, -170, -120, 17, '#8fb67a'], [-54, -131, -165, 17, '#8fb67a'], [23, -188, -60, 17, '#8fb67a'], [-9, -186, -95, 16, '#9cc187'], [10, -151, -150, 15, '#9cc187'], [30, -141, -75, 16, '#8fb67a'], [-28, -155, -20, 14, '#9cc187']], (x, y, g, l, c) => leaf(x, y, g, l, c)) + cherry([[-20, -138, .72, 0], [13, -164, .72, 20], [44, -146, .72, 40]]) + vase +
        each([[-52, -104, -131, '#d8553c', '#fbead2', 'stripes'], [-27, -126, -154, '#e9ab25', '#fff6e2', 'dots'], [20, -152, -182, '#4a9acb', '#fdf3e2', 'wave'], [55, -122, -151, '#fbf3e2', '#5d9a62', 'band'], [34, -108, -142, '#8f5a8e', '#f7d9e3', 'dots']], egg)
    }),
    summer: () => ({ vase: sunflowers() }),
    chuseok: () => ({ vase: autumn() + onFloor(52, 8, 22, ...RUST), painting: 'moon' }),
    oktoberfest: () => ({ vase: branch('#8a5a35') + autumnLeaves() + leaf(9, -140, -170, 22, ...AMBER) + vase + each([[-54, -131, .95, 6], [-33, -160, .85, -4], [17, -172, .82, 3], [-8, -112, .72, 0]], lantern) + ribbon + heart + pretzel }),
    cake: () => ({ vase: sunflowers() + cake, shine: candles, halo: glow(72, -64, 34) + glow(86, -64, 42) + glow(100, -64, 34), wall: 'flags' }),
    autumn: () => ({ vase: autumn() + onFloor(52, 8, 22, ...RUST) + onFloor(86, -10, 20, ...AMBER) }),
    deepavali: () => ({
      vase: branch('#8a5a35') + autumnLeaves() + leaf(9, -150, -20, 20, ...AMBER) + [[-54, -124], [-50, -112], [-42, -102], [-31, -96], [-19, -94], [-7, -97], [3, -104], [11, -115], [56, -144], [55, -131], [55, -118]].map(([x, y], i) => marigold(x, y, i)).join('') + vase + bowl(-68, .84) + bowl(60, 1) + bowl(112, .78),
      shine: bowlFlame(-68, .84) + bowlFlame(60, 1) + bowlFlame(112, .78), halo: glow(-50, -22, 54) + glow(82, -26, 62) + glow(129, -20, 48)
    }),
    halloween: () => ({ vase: autumn() + pumpkin, shine: pumpkinFace, halo: glow(86, -20, 88, '#ffb64f', .7) })
  };

  /* ------------------------------------------------------- into the room */
  const $ = id => document.getElementById('the-' + id), scene = $('scene');
  const wanted = new URLSearchParams(location.search).get('day'), now = new Date();
  const today = /^\d{4}-\d{1,2}-\d{1,2}$/.test(wanted || '') ? wanted : `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
  const name = window.lookFor(today), look = LOOKS[name]();
  const layer = (kind, inside) => `<svg class="${kind}" viewBox="-110 -215 280 222">${inside}</svg>`;

  const box = document.createElement('div');
  box.className = 'season' + (look.shine ? ' shines' : '');
  box.dataset.look = name;
  box.setAttribute('aria-hidden', 'true');
  box.innerHTML = layer('season-vase', look.vase) + (look.shine ? layer('halo', look.halo) + layer('shine', look.shine) : '');
  scene.append(box);

  if (look.painting) $('painting').src = `images/painting-${look.painting}.svg`;

  if (look.clover) {                                  // St Patrick's Day: shamrocks in the clay pot. Its drawing is 2.8 times as large as the one here
    const plant = document.querySelector('.plant-two'), roll = dice(4);
    const stems = [[-40, -44, 1.05], [-22, -66, 1.15], [2, -78, 1.2], [26, -68, 1.1], [42, -44, 1.05], [-31, -22, 1], [-10, -40, 1.25], [14, -42, 1.2], [33, -20, 1], [-14, -14, 1.05], [9, -14, 1.1], [-45, -20, .8], [45, -18, .8]];
    plant.querySelector('.leaves').innerHTML = '<g transform="translate(135 375) scale(2.8)">' + each(stems, (x, y) => line('#3b7a45', 2.4, `M${f(x * .24)} 6Q${f(x * .5)} ${f(y * .4)} ${x} ${y}`)) + each(stems, (x, y, s, i) => put(x, y, s, Math.round(roll() * 48 - 24), clover(...GREENS[i % 3], [0, 122, 238]))) + '</g>';
    plant.dataset.leaf = '#58a55f';
  }

  if (look.wall) {                                    // along the top of the wall: small lights at Christmas, coloured flags on 10 July
    const wire = document.createElement('div'), lights = look.wall === 'lights';
    wire.className = `along-wall wall-${look.wall}`;
    wire.setAttribute('aria-hidden', 'true');
    scene.append(wire);
    const upright = matchMedia('(max-aspect-ratio: 1/1), (max-width: 820px) and (max-aspect-ratio: 13/10)');
    const FLAGS = [['#d8553c', '#b9432c'], ['#e9ab25', '#cb9019'], ['#417d7b', '#2f6061'], ['#fdf1dc', '#ecdcc0'], ['#4a86bf', '#386da1']];
    const hang = () => {
      const W = innerWidth, k = Math.max(.58, Math.min(1, innerHeight / 860)), flat = upright.matches || innerHeight < 560;      // little wall above the pictures: hung higher and flatter
      const count = Math.max(2, Math.round(W / (240 * k))), wide = W / count, top = (flat ? 9 : 20) * k, sag = (flat ? 38 : 62) * k;
      const on = (n, t) => [f((n + t) * wide), f(top + 2 * (1 - t) * t * sag)];                                                   // a point on the cable
      let cable = '', sockets = '', bulbs = '', halos = '', flags = '', shade = '', c = 0;
      for (let n = 0; n < count; n++) {
        cable += `M${on(n, 0)}Q${f((n + .5) * wide)} ${f(top + sag)} ${on(n, 1)}`;
        for (const t of [.08, .24, .4, .56, .72, .88]) {
          if (lights) {
            const [x, y] = on(n, t);
            sockets += `<path d="M${f(x - 2.6 * k)} ${f(y - k)}h${f(5.2 * k)}v${f(6 * k)}h${f(-5.2 * k)}z"/>`;
            bulbs += `<path d="M${f(x - 5 * k)} ${f(y + 5 * k)}h${f(10 * k)}q${f(3 * k)} ${f(8 * k)} ${f(-5 * k)} ${f(17 * k)}q${f(-8 * k)} ${f(-9 * k)} ${f(-5 * k)} ${f(-17 * k)}z"/>`;
            halos += `<circle cx="${x}" cy="${f(y + 13 * k)}" r="${f(34 * k)}"/>`;
          } else {
            const a = on(n, t - .04), b = on(n, t + .08), m = [f((a[0] + b[0]) / 2), f((a[1] + b[1]) / 2)], h = (flat ? 21 : 36) * k, l = Math.hypot(b[0] - a[0], b[1] - a[1]);
            const tip = [f(m[0] - (b[1] - a[1]) / l * h), f(m[1] + (b[0] - a[0]) / l * h)], [light, dark] = FLAGS[c++ % FLAGS.length];
            flags += `<path fill="${light}" d="M${a}L${b}L${tip}z"/><path fill="${dark}" d="M${m}L${b}L${tip}z"/>`;
            shade += `M${a}L${b}L${tip}z`;
          }
        }
      }
      wire.innerHTML = `<svg width="${W}" height="110" viewBox="0 0 ${W} 110">` + (lights ? `<radialGradient id="wall-glow">${fade('#ffc46e', .8)}</radialGradient><g class="halo" fill="url(#wall-glow)">${halos}</g>` : `<path fill="#7a3c14" opacity=".15" transform="translate(${f(4 * k)} ${f(5 * k)})" d="${shade}"/><g class="flags">${flags}</g>`) +
        `<g class="cable"><path d="${cable}" fill="none" stroke-width="${f(2.4 * k)}"/>${sockets}</g>${lights ? `<g class="bulbs">${bulbs}</g>` : ''}</svg>`;
    };
    hang();
    addEventListener('resize', hang);
  }
})();
