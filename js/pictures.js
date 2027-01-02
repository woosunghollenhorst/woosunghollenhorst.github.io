/* ------------------------------------------------------------------
   THE PICTURES, LARGE
   A picture on a record opens in a frame, like the world map. In a
   small window or on a phone it would be too small to read there,
   so it is shown larger and moves under the finger.
   ------------------------------------------------------------------ */

(function () {
  'use strict';

  const $ = id => document.getElementById('the-' + id);   // own ids carry a prefix, so that links such as #cv belong to the records
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const frame = $('picture'), pane = $('picture-pane'), title = $('picture-title');
  let small = null, leaving = false;                  // small: the picture in the text

  function size() {                                   // as large as the window allows, but never larger than the file itself
    const img = pane.firstChild;
    if (!img || !small) return;
    const own = small.naturalWidth || 1600, shape = own / (small.naturalHeight || 900), edge = frame.offsetWidth - frame.clientWidth;
    const W = frame.parentNode.clientWidth * .97 - edge, H = innerHeight * .97 - edge - frame.firstElementChild.offsetHeight;
    const whole = Math.min(W, H * shape, own), fits = whole >= 1000 || whole === own;
    img.style.width = Math.floor(fits ? whole : Math.min(own, Math.max(940, Math.min(1200, Math.max(W, H * shape))))) + 'px';
    frame.classList.toggle('moves', !fits);
    pane.tabIndex = fits ? -1 : 0;
  }
  function grow(back) {                               // it comes out of the text, and goes back to it
    const a = small.getBoundingClientRect(), b = frame.getBoundingClientRect();
    const frames = [{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})`, opacity: .4 }, { transform: 'none', opacity: 1 }];
    return frame.animate(back ? frames.reverse() : frames, { duration: calm.matches ? 0 : back ? 220 : 320, easing: 'cubic-bezier(.3, .7, .2, 1)' });
  }
  function show(figure) {
    small = figure.querySelector('img');
    const img = new Image(), caption = figure.querySelector('figcaption');
    img.src = small.src; img.alt = small.alt;
    title.textContent = caption ? caption.textContent : '';
    pane.replaceChildren(img);
    frame.showModal();
    size();
    pane.scrollTo(0, 0);
    (frame.classList.contains('moves') ? pane : frame).focus({ preventScroll: true });      // so that the arrow keys move it
    grow();
  }
  function hide() {
    if (!frame.open || leaving) return;
    leaving = true;
    grow(true).finished.catch(() => {}).then(() => { leaving = false; frame.close(); });
  }

  $('card').addEventListener('click', e => { const b = e.target.closest('.enlarge'); if (b) show(b.closest('figure')); });
  $('picture-close').addEventListener('click', hide);
  frame.addEventListener('cancel', e => { e.preventDefault(); hide(); });
  frame.addEventListener('click', e => { if (e.target === frame || (e.target.matches('img') && !frame.classList.contains('moves'))) hide(); });      // beside it, or on a picture that is there as a whole
  frame.addEventListener('close', () => { pane.replaceChildren(); small = null; });
  addEventListener('hashchange', () => { if (frame.open) frame.close(); });               // the back button of the browser
  addEventListener('resize', size);
})();
