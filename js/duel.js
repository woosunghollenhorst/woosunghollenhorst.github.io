/* ------------------------------------------------------------------
   THE GUESSING GAME
   On the record "BERT vs Gemma": a piece of news, three answers, and
   a record in two halves that shows what the two models said.
   The sentences are in js/records.js, under cover: { duel: … },
   the words on the buttons in js/language.js.
   ------------------------------------------------------------------ */

(function () {
  'use strict';

  const MOODS = ['positive', 'neutral', 'negative'], PAUSE = 450;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const sign = ok => `<svg class="sign" viewBox="0 0 20 20" aria-hidden="true"><path d="${ok ? 'M3.5 10.5l4.5 4.5 8.5-10' : 'M5 5l10 10M15 5L5 15'}"/></svg>`;
  let game = { at: 0, guesses: [] };                  // stays as it is while only the language changes

  window.duelRecord = function (duel) {
    const word = window.word, text = x => esc(x[window.language()] || x.en);
    const mark = window.language() === 'de' ? ['„', '“'] : ['“', '”'];
    return `<section class="duel" aria-label="${esc(word('game'))}">
      <div class="duel-seat"><div class="duel-record" aria-hidden="true"><span class="duel-disc"></span>
        <p class="duel-side one"></p><p class="duel-side two"></p><p class="duel-label"></p></div></div>
      <div class="duel-news" tabindex="-1">
        ${duel.news.map(x => `<blockquote><p>${mark[0]}${text(x)}${mark[1]}</p><footer>${esc(word('shortened', x.from))}</footer></blockquote>`).join('')}
        <p>${text(duel.end)}</p></div>
      <p class="duel-says" aria-live="polite"></p>
      <div class="duel-row"><div class="duel-picks">${MOODS.map(m => `<button type="button" data-mood="${m}">${esc(word(m))}</button>`).join('')}</div>
        <button type="button" class="duel-on"></button></div>
    </section>`;
  };

  window.duelWire = function (root, duel, keep) {
    const box = root.querySelector('.duel'), news = duel.news, sides = duel.sides, word = window.word;
    if (!box) return;
    if (!keep) game = { at: 0, guesses: [] };
    const $ = s => box.querySelector(s), on = $('.duel-on'), low = m => word(m).toLowerCase();
    let ready = 0;

    function draw() {
      const x = news[game.at], guess = game.guesses[game.at], told = !!guess, end = !x;
      const score = who => `${news.filter((y, i) => (who ? y[who] : game.guesses[i]) === y.is).length}/${news.length}`;
      const line = (name, said, quiet) => `<b>${esc(name)}</b>` + (end ? `<span>${esc(score(said))}</span>` : told ? (quiet ? '' : `<span>${esc(low(said))}</span>`) + sign(said === x.is) : '');
      box.classList.toggle('told', told || end);
      $('.one').innerHTML = line(sides[0], end ? sides[0] : x[sides[0]]);
      $('.two').innerHTML = line(sides[1], end ? sides[1] : x[sides[1]]);
      $('.duel-label').innerHTML = told || end ? line(word(end ? 'yours' : 'you'), end ? '' : guess, true) : `<b class="ask">?</b><span>${game.at + 1}/${news.length}</span>`;
      [...$('.duel-news').children].forEach((e, i) => e.classList.toggle('now', i === game.at));

      let says = end ? '' : esc(word('guess'));
      if (told) {
        const got = sides.filter(s => x[s] === x.is), missed = sides.filter(s => x[s] !== x.is), you = guess === x.is;
        const which = ['nobody', 'oneModel', 'bothModels', 'youOnly', 'youAndOne', 'allRight'][got.length + (you ? 3 : 0)];
        const starts = word(which).startsWith('{mood}');      // a capital letter only at the beginning
        says = esc(word(which, { mood: starts ? word(x.is) : low(x.is), yes: got[0], no: missed[0] })) +
          `<span class="unseen"> ${esc(word('said', { a: sides[0], x: low(x[sides[0]]), b: sides[1], y: low(x[sides[1]]) }))}</span>`;
      }
      $('.duel-says').innerHTML = says;
      $('.duel-picks').hidden = told || end;
      on.hidden = !told && !end;
      on.textContent = word(end ? 'again' : game.at === news.length - 1 ? 'toResult' : 'nextNews');
    }

    box.addEventListener('click', e => {
      const pick = e.target.closest('[data-mood]');
      if (pick) {
        const keys = e.detail === 0;                  // chosen with the keyboard: the focus moves on with it
        game.guesses[game.at] = pick.dataset.mood;
        ready = performance.now() + PAUSE;            // the second half of a double click doesn't skip the answer
        draw();
        if (keys) on.focus({ preventScroll: true });
      } else if (e.target.closest('.duel-on') && performance.now() > ready) {
        if (game.at === news.length) game = { at: 0, guesses: [] }; else game.at++;
        const disc = $('.duel-disc');
        disc.classList.remove('spin'); void disc.offsetWidth; disc.classList.add('spin');
        draw();
        $('.duel-news').focus({ preventScroll: true });
      }
    });
    draw();
  };
})();
