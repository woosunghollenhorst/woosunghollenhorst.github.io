/* ------------------------------------------------------------------
   THE TWO LANGUAGES
   The words on the buttons, in English and German, and the switch.
   The German texts of the records are in js/records-de.js.
   ------------------------------------------------------------------ */

(function () {
  'use strict';

  const WORDS = {
    en: {
      toOther: 'Auf Deutsch lesen',
      page: 'Woo-Sung Hollenhorst, portfolio',
      open: 'Open the portfolio of Woo-Sung Hollenhorst',
      close: 'Close the box',
      playerName: 'Record player', recordsName: 'Records', contact: 'Contact', email: 'Email',
      drag: 'Drag a record onto the platter, or click one.', dragTouch: 'Drag a record onto the platter, or tap one.',
      pressPlay: 'Press play for the music', noMusic: 'The music for this record is missing.',
      read: 'Read about it', putBack: 'Put it back', back: 'Back to the records', next: 'Next record', on: 'On the player', more: 'More about it', turn: 'One turn is {} years',
      music: 'Music: “{}” by', recorded: ', recorded in {}',
      play: 'Play the music', pause: 'Pause the music', playThis: 'Play {}',
      enlarge: 'Enlarge the picture', pictureClose: 'Close the picture',
      volume: 'Volume', mute: 'Mute', lamp: 'Lamp', phone: 'Telephone: email, LinkedIn and GitHub', backShort: 'Records',
      map: 'World map of the places I’ve been, opens large', mapTitle: 'Where I’ve been', mapClose: 'Close the map',
      mapCount: '{} places so far.', mapRead: 'Point at one to read about it.', mapReadTouch: 'Tap one to read about it.',
      /* the guessing game on BERT vs Gemma */
      game: 'Good news or bad news?', positive: 'Positive', neutral: 'Neutral', negative: 'Negative',
      guess: 'Pick one, then see what the two models said.', shortened: '{}, shortened', you: 'You', yours: 'You',
      allRight: '{mood} is right. All three got it.', youAndOne: '{mood} is right. You and {yes} got it.', youOnly: '{mood} is right. Only you got it.',
      bothModels: '{mood} is right. Both models got it.', oneModel: '{mood} is right. Only {yes} got it.', nobody: '{mood} is right. Nobody got it.',
      said: '{a} said {x}, {b} said {y}.', nextNews: 'Next sentence', toResult: 'See the result', again: 'Play again'
    },
    de: {
      toOther: 'Read in English',
      page: 'Woo-Sung Hollenhorst, Portfolio',
      open: 'Das Portfolio von Woo-Sung Hollenhorst öffnen',
      close: 'Den Koffer schließen',
      playerName: 'Plattenspieler', recordsName: 'Schallplatten', contact: 'Kontakt', email: 'E-Mail',
      drag: 'Eine Platte auf den Plattenspieler ziehen oder anklicken.', dragTouch: 'Eine Platte auf den Plattenspieler ziehen oder antippen.',
      pressPlay: 'Für die Musik auf Play drücken', noMusic: 'Die Musik zu dieser Platte fehlt.',
      read: 'Lesen', putBack: 'Zurückhängen', back: 'Zurück zu den Platten', next: 'Nächste Platte', on: 'Aufgelegt', more: 'Mehr dazu', turn: 'Eine Umdrehung sind {} Jahre',
      music: 'Musik: „{}“ von', recorded: ', aufgenommen {}',
      play: 'Musik abspielen', pause: 'Musik anhalten', playThis: '{} abspielen',
      enlarge: 'Bild vergrößern', pictureClose: 'Bild schließen',
      volume: 'Lautstärke', mute: 'Ton aus', lamp: 'Lampe', phone: 'Telefon: E-Mail, LinkedIn und GitHub', backShort: 'Platten',
      map: 'Weltkarte mit den Orten, an denen ich war, öffnet sich groß', mapTitle: 'Wo ich schon war', mapClose: 'Karte schließen',
      mapCount: 'Bisher {} Orte.', mapRead: 'Zum Lesen auf einen zeigen.', mapReadTouch: 'Zum Lesen einen antippen.',
      game: 'Gute oder schlechte Nachricht?', positive: 'Positiv', neutral: 'Neutral', negative: 'Negativ',
      guess: 'Erst tippen, dann antworten die beiden Modelle.', shortened: '{}, gekürzt und übersetzt', you: 'Tipp', yours: 'Tipps',
      allRight: '{mood} stimmt. Beide Modelle haben es auch erkannt.', youAndOne: '{mood} stimmt. {yes} hat es auch erkannt, {no} nicht.', youOnly: '{mood} stimmt. Beide Modelle lagen daneben.',
      bothModels: 'Richtig ist {mood}. Beide Modelle haben es erkannt.', oneModel: 'Richtig ist {mood}. Nur {yes} hat es erkannt.', nobody: 'Richtig ist {mood}. Auch die Modelle lagen daneben.',
      said: '{a} sagte {x}, {b} {y}.', nextNews: 'Nächster Satz', toResult: 'Zum Ergebnis', again: 'Noch einmal'
    }
  };

  /* first choice: the address (?lang=de), then the last visit, then the browser's own language */
  let lang = new URLSearchParams(location.search).get('lang');
  if (!WORDS[lang]) { try { lang = localStorage.getItem('records-lang'); } catch (e) { /* private window */ } }
  if (!WORDS[lang]) lang = /^de/i.test(navigator.language || '') ? 'de' : 'en';

  /* the small record that switches the language, with a flag on each side.
     It shows the language you get when you press it, and turns over (css/style.css, .lang) */
  const SIDES = {
    de: { letters: 'DE', middle: '#1f1a17', flag: '<path fill="#cf2a1d" d="M0 0h44v44H0z"/><path fill="#1f1a17" d="M0 0h44v14.6H0z"/><path fill="#f6bd27" d="M0 29.4h44V44H0z"/>' },
    en: { letters: 'EN', middle: '#1b3273', flag: '<path fill="#234390" d="M0 0h44v44H0z"/><g stroke="#fbf4e8"><path stroke-width="7.6" d="M0 0l44 44M44 0L0 44"/></g><g stroke="#cf2a1d"><path stroke-width="2.6" d="M0 0l44 44M44 0L0 44"/></g><path stroke="#fbf4e8" stroke-width="13" d="M22 0v44M0 22h44"/><path stroke="#cf2a1d" stroke-width="8" d="M22 0v44M0 22h44"/>' }
  };
  let count = 0;
  function side({ letters, middle, flag }) {
    const id = 'flag-' + (++count), ring = (r, name) => `<circle class="${name}" cx="22" cy="22" r="${r}"/>`;
    return `<svg viewBox="0 0 44 44" aria-hidden="true"><clipPath id="${id}">${ring(21.4, 'round')}</clipPath>
      <g clip-path="url(#${id})">${flag}${[20, 18.2, 16.4, 14.6].map(r => ring(r, 'ridge')).join('')}<path class="shine" d="M22 22L2-2L16-6zM22 22L42 46L28 50z"/></g>
      ${ring(21.3, 'edge')}<circle class="middle" cx="22" cy="22" r="12.5" fill="${middle}"/><text x="22" y="27">${letters}</text></svg>`;
  }
  document.querySelectorAll('.lang').forEach(e => { e.innerHTML = `<span class="turn">${side(SIDES.de)}${side(SIDES.en)}</span>`; });

  window.language = () => lang;
  /* word('next'), word('turn', 8), or with several values: word('oneModel', { mood: 'Neutral', yes: 'BERT' }) */
  window.word = (key, value) => value && typeof value === 'object' ? WORDS[lang][key].replace(/\{(\w+)\}/g, (all, k) => value[k] ?? all) : WORDS[lang][key].replace('{}', value);

  function write() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-word]').forEach(e => { e.textContent = WORDS[lang][e.dataset.word]; });
    document.querySelectorAll('[data-name]').forEach(e => e.setAttribute('aria-label', WORDS[lang][e.dataset.name]));
    document.querySelectorAll('.lang').forEach(e => { e.lang = lang === 'en' ? 'de' : 'en'; });
  }
  document.addEventListener('click', e => {
    if (!e.target.closest('.lang')) return;
    lang = lang === 'en' ? 'de' : 'en';
    try { localStorage.setItem('records-lang', lang); } catch (err) { /* private window */ }
    write();
    document.dispatchEvent(new Event('language'));
  });
  write();
})();
