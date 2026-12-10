/* स्वsnacks — hero shelf: Shelf I, six volumes
   The packs stand spine-out like books; one turns to face the room.
   Adapted from a React "clothing rail" component, rebuilt in plain JS
   for this static site and recast as the Library (09-packaging-system).

   Motion rules kept (05/07 specs, 06-cut-list):
   - State lives in classes and custom properties; CSS does the moving,
     transform + opacity only, one easing (--ease-lux), no bounce.
   - No drag physics, no swing: a standing pack doesn't sway, and nothing
     may sit between the finger and the product (cut list #4).
   - Autoplay turns each volume once, then rests on No.01 and stops for
     good the moment the visitor touches, hovers, focuses or swipes.
   - Without JS it is a plain row of six product links. */
(() => {
  const shelf = document.getElementById('shelf');
  const stage = document.getElementById('shelfStage');
  const caption = document.getElementById('shelfCaption');
  if (!shelf || !stage) return;

  const vols = [...stage.querySelectorAll('.vol')];
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CAPTURE = new URLSearchParams(location.search).has('capture');
  const MOUSE = matchMedia('(hover: hover) and (pointer: fine)');

  // Proportions, all as fractions of the stage height h.
  const PACK = 0.96;   // pack height inside its 516×600 canvas
  const SPINE = 0.15;  // a volume standing spine-out
  const GAP = 0.014;   // air between neighbours
  const MAX_H = 360, MIN_H = 150;
  const aspect = vols.map(v => +v.dataset.aspect * PACK);
  // Every front-facing slot is as wide as the widest pack, so the row's
  // total never changes as the front volume changes. Otherwise the row
  // would re-centre, slide out from under the pointer, and hover would
  // flicker between neighbours.
  const SLOT = Math.max(...aspect) + 0.1;
  const names = vols.map(v => v.querySelector('.vol__front').alt.replace(/ pouch$/, ''));

  let h = 0, width = 0, active = 0, timer = 0, playing = !REDUCED && !CAPTURE;
  shelf.classList.add('is-live');

  function layout() {
    width = stage.clientWidth;
    const k = SLOT + (vols.length - 1) * SPINE + (vols.length - 1) * GAP;
    h = Math.round(Math.max(MIN_H, Math.min(MAX_H, width / k)));
    stage.style.setProperty('--h', h + 'px');
    place();
  }

  function place() {
    const feet = vols.map((_, i) => (i === active ? SLOT : SPINE) * h);
    const total = feet.reduce((a, b) => a + b, 0) + (vols.length - 1) * GAP * h;
    let x = (width - total) / 2;
    vols.forEach((v, i) => {
      const front = i === active;
      v.style.setProperty('--x', (x + feet[i] / 2).toFixed(1) + 'px');
      // shadow width tracks what is standing there: a spine or a face
      v.style.setProperty('--sx', ((front ? aspect[i] : SPINE) / SLOT).toFixed(3));
      v.classList.toggle('is-front', front);
      v.tabIndex = front ? 0 : -1;
      if (front) v.setAttribute('aria-current', 'true'); else v.removeAttribute('aria-current');
      x += feet[i] + GAP * h;
    });
    const v = vols[active];
    caption.innerHTML =
      `<b>No.${v.dataset.no} · ${names[active]}</b>` +
      `<span>${v.dataset.mood} From ₹${(+v.dataset.price).toLocaleString('en-IN')}</span>`;
  }

  function choose(i) {
    i = Math.max(0, Math.min(vols.length - 1, i));
    if (i === active) return;
    active = i;
    place();
  }

  // The first real interaction ends autoplay for good, and only then does
  // the caption start announcing — a screen reader should not hear a new
  // product every three seconds it never asked for.
  function stop() {
    if (!playing) return;
    playing = false;
    clearTimeout(timer);
    caption.setAttribute('aria-live', 'polite');
  }

  /* ── autoplay: one pass through the six, then rest on No.01 ── */
  let turned = 0;
  function tick() {
    if (!playing) return;
    if (document.hidden || !onScreen) { timer = setTimeout(tick, 1000); return; }
    if (turned === vols.length - 1) { choose(0); stop(); return; }
    turned++;
    choose(active + 1);
    timer = setTimeout(tick, 3000);
  }
  let onScreen = true;
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; }).observe(stage);
  caption.setAttribute('aria-live', playing ? 'off' : 'polite');

  /* ── pointer: hover turns on desktop, tap turns on touch ── */
  stage.addEventListener('pointerover', e => {
    if (e.pointerType !== 'mouse' || !MOUSE.matches) return;
    const v = e.target.closest('.vol');
    if (!v) return;
    stop();
    choose(vols.indexOf(v));
  });

  // A tap on a spine turns it to the front; a tap on the front opens it.
  let swipedAt = -1e9;
  stage.addEventListener('click', e => {
    if (performance.now() - swipedAt < 400) { e.preventDefault(); return; }
    const v = e.target.closest('.vol');
    if (!v || v.classList.contains('is-front')) return;
    e.preventDefault();
    stop();
    choose(vols.indexOf(v));
  });

  // Touch swipe walks along the shelf. Vertical scroll is untouched
  // (touch-action: pan-y on the stage).
  let sx = 0, sy = 0, swiping = false;
  stage.addEventListener('pointerdown', e => {
    stop();
    if (e.pointerType === 'mouse') return;
    sx = e.clientX; sy = e.clientY; swiping = true;
  });
  stage.addEventListener('pointerup', e => {
    if (!swiping) return;
    swiping = false;
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - sy)) {
      choose(active + (dx < 0 ? 1 : -1));
      swipedAt = performance.now();   // the click that follows is not a tap
    }
  });
  stage.addEventListener('pointercancel', () => { swiping = false; });

  /* ── keyboard: one tab stop, arrows walk the shelf, Enter opens ── */
  stage.addEventListener('keydown', e => {
    const key = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: vols.length - 1 }[e.key];
    if (key === undefined) return;
    e.preventDefault();
    stop();
    choose(key);
    vols[active].focus({ preventScroll: true });
  });
  // Keyboard focus only. A tap also focuses the link, and if that turned
  // the pack to the front, the click that follows would see a front-facing
  // pack and open it — a spine tap must turn, never navigate.
  stage.addEventListener('focusin', e => {
    const v = e.target.closest('.vol');
    if (!v || !v.matches(':focus-visible')) return;
    stop();
    choose(vols.indexOf(v));
  });

  new ResizeObserver(layout).observe(stage);
  layout();
  // Paint the resting layout before transitions switch on, so the first
  // frame doesn't animate every volume in from x = 0.
  requestAnimationFrame(() => requestAnimationFrame(() => shelf.classList.add('is-ready')));
  // first turn once the hero has finished rising
  if (playing) timer = setTimeout(tick, 2600);
})();
