/* ------------------------------------------------------------------
   THE TWO LANGUAGES
   The words on the buttons, in English and German, and the switch.
   The German texts of the records are in js/records-de.js.
   ------------------------------------------------------------------ */

(function () {
  'use strict';

  const WORDS = {
    en: {
      other: 'Deutsch', toOther: 'Auf Deutsch lesen',
      page: 'Woo-Sung Hollenhorst, portfolio',
      open: 'Open the portfolio of Woo-Sung Hollenhorst',
      close: 'Close the box',
      playerName: 'Record player', recordsName: 'Records', contact: 'Contact', email: 'Email',
      drag: 'Drag a record onto the platter, or click one.', dragTouch: 'Drag a record onto the platter, or tap one.',
      pressPlay: 'Press play for the music', noMusic: 'The music for this record is missing.',
      read: 'Read about it', putBack: 'Put it back', back: 'Back to the records', next: 'Next record', on: 'On the player', more: 'More about it', turn: 'One turn is {} years',
      music: 'Music: “{}” by', recorded: ', recorded in {}',
      play: 'Play the music', pause: 'Pause the music', playThis: 'Play {}',
      volume: 'Volume', mute: 'Mute', lamp: 'Lamp', backShort: 'Records',
      map: 'World map of the places I’ve been, opens large', mapTitle: 'Where I’ve been', mapClose: 'Close the map',
      mapCount: '{} places so far.', mapRead: 'Point at one to read about it.', mapReadTouch: 'Tap one to read about it.'
    },
    de: {
      other: 'English', toOther: 'Read in English',
      page: 'Woo-Sung Hollenhorst, Portfolio',
      open: 'Das Portfolio von Woo-Sung Hollenhorst öffnen',
      close: 'Den Koffer schließen',
      playerName: 'Plattenspieler', recordsName: 'Schallplatten', contact: 'Kontakt', email: 'E-Mail',
      drag: 'Eine Platte auf den Teller ziehen oder anklicken.', dragTouch: 'Eine Platte auf den Teller ziehen oder antippen.',
      pressPlay: 'Für die Musik auf Play drücken', noMusic: 'Die Musik zu dieser Platte fehlt.',
      read: 'Lesen', putBack: 'Zurückhängen', back: 'Zurück zu den Platten', next: 'Nächste Platte', on: 'Auf dem Teller', more: 'Mehr dazu', turn: 'Eine Umdrehung sind {} Jahre',
      music: 'Musik: „{}“ von', recorded: ', aufgenommen {}',
      play: 'Musik abspielen', pause: 'Musik anhalten', playThis: '{} abspielen',
      volume: 'Lautstärke', mute: 'Ton aus', lamp: 'Lampe', backShort: 'Platten',
      map: 'Weltkarte mit den Orten, an denen ich war, öffnet sich groß', mapTitle: 'Wo ich schon war', mapClose: 'Karte schließen',
      mapCount: 'Bisher {} Orte.', mapRead: 'Zum Lesen auf einen zeigen.', mapReadTouch: 'Zum Lesen einen antippen.'
    }
  };

  /* first choice: the address (?lang=de), then the last visit, then the browser's own language */
  let lang = new URLSearchParams(location.search).get('lang');
  if (!WORDS[lang]) { try { lang = localStorage.getItem('records-lang'); } catch (e) { /* private window */ } }
  if (!WORDS[lang]) lang = /^de/i.test(navigator.language || '') ? 'de' : 'en';

  window.language = () => lang;
  window.word = (key, value) => WORDS[lang][key].replace('{}', value);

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
