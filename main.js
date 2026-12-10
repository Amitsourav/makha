/* स्वsnacks — motion engine & commerce
   Native scroll · GSAP ScrollTrigger · hero shelf lives in shelf.js
   Degrades gracefully: no GSAP → IO reveals + stacked story; reduced motion honored. */

const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const CAPTURE = new URLSearchParams(location.search).has('capture');
const TOUCH = matchMedia('(hover: none)').matches;

/* ── Hero load choreography ── */
requestAnimationFrame(() => document.body.classList.add('is-loaded'));

/* ── Nav scroll state ── */
const nav = document.getElementById('nav');
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 40), { passive: true });

/* The hero's floating-makhana canvas was replaced by the Shelf I
   volumes (shelf.js) — one motion focus per viewport, 06-cut-list.md #7. */

/* ══════════════════════════════════════════
   MOTION — GSAP on native scroll, graceful fallback
   ══════════════════════════════════════════ */
const story = document.getElementById('story');

function ioReveals() {
  const io = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

function splitWhy() {
  document.querySelectorAll('.why__line').forEach(line => {
    if (line.dataset.split) return;
    line.dataset.split = '1';
    const splitNode = node => {
      [...node.childNodes].forEach(child => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(tok => {
            if (!tok.trim()) { frag.appendChild(document.createTextNode(tok)); return; }
            const s = document.createElement('span');
            s.className = 'w'; s.textContent = tok;
            frag.appendChild(s);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1) splitNode(child);
      });
    };
    splitNode(line);
  });
}

function initMotion() {
  const hasGsap = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';

  if (REDUCED || CAPTURE || !hasGsap) {
    // stacked story, IO reveals, everything visible and calm
    story.classList.add('no-pin');
    if (CAPTURE || REDUCED) {
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
      document.querySelectorAll('.why__line .w').forEach(wd => wd.classList.add('on'));
      document.getElementById('giftbox').classList.add('open');
      if (CAPTURE) {
        document.body.classList.add('capture');
        document.querySelector('.hero').style.minHeight = 'auto';
        document.querySelector('.story__pin').style.minHeight = 'auto';
      }
    } else {
      ioReveals();
      new IntersectionObserver(([e], io) => {
        if (e.isIntersecting) { document.getElementById('giftbox').classList.add('open'); io.disconnect(); }
      }, { threshold: .5 }).observe(document.getElementById('giftbox'));
    }
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  // Mobile browsers fire resize every time the address bar shows or hides.
  // Left alone, ScrollTrigger re-measures mid-scroll and the pinned story
  // unpins and jumps — measured: a 900→700 viewport change released the pin
  // and shifted scroll by 66px. Height-only changes on touch are ignored.
  ScrollTrigger.config({ ignoreMobileResize: true });
  // Native scroll drives ScrollTrigger. Lenis was cut after real-device QA:
  // buffered wheel input + long easing read as lag-then-lurch, violating
  // "the OS feeling untouched" (see brand/06-cut-list.md #13).

  // Reveals — batched, staggered, slow rise
  ScrollTrigger.batch('.reveal', {
    start: 'top 88%',
    onEnter: batch => batch.forEach(el => el.classList.add('in')),
    once: true,
  });

  // Scroll story — continuous scrub choreography.
  // Every property is a pure function of scroll position: fully reversible,
  // 1:1 with the wheel, no thresholds to glitch across. scrub:0.6 adds the
  // liquid catch-up; anticipatePin softens the pin engage on fast scroll.
  const figs = gsap.utils.toArray('.story__fig');
  const words = gsap.utils.toArray('.story__word');
  const idxEl = document.getElementById('storyIdx');
  // The primary CTA is shared by all four chapters, so it read "Shop Makhana"
  // over Popcorn, Protein Puffs and Millet — none of which are on sale. Shelf I
  // is the only thing that can actually be bought, so the arriving chapters say
  // so plainly rather than offering a product that does not exist yet.
  const ctaEl = document.querySelector('.story__ctas .btn--cream');
  const CTA = [
    ['Shop Makhana',       'collection.html'],
    ['Start with Shelf I', 'collection.html'],
    ['Start with Shelf I', 'collection.html'],
    ['Start with Shelf I', 'collection.html'],
  ];
  let lastIdx = -1;
  const barEl = document.getElementById('storyBar');
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  story.classList.add('story--scrub');
  // Chapter timeline runs 0.5 → 3.15: chapter 4 reaches full state at the
  // exact moment the pin releases — no dead tail, no "same frame again".
  // Driven through a tween so scrub smoothing is real (it only smooths
  // attached animations, not raw progress reads).
  const state = { x: 0.5 };
  // On phones the chapter figures animate opacity ONLY. Each one is a
  // full-viewport SVG wrapping a ~1.5MP raster, and a per-frame scale()
  // on that re-rasterises the whole image every frame — the single most
  // expensive thing in this section. Opacity alone is a compositor
  // operation on an already-rasterised texture, so the chapter change
  // costs almost nothing. Desktop keeps the scale-and-settle.
  const CHEAP = matchMedia('(max-width: 760px)').matches;
  const shown = [null, null, null, null];
  const paint = () => {
    const x = state.x;
    for (let k = 0; k < 4; k++) {
      const c = k + 0.5;
      // Crossfade shape. The original (0.65 / 0.3) held a chapter at full
      // opacity only within +/-0.35 of its centre, so for roughly 60% of the
      // scroll two chapters were simultaneously half-visible. On desktop that
      // reads as a dissolve; on a phone, where the chapters stack, it reads as
      // doubled, unreadable text. Widening the plateau to +/-0.39 and
      // shortening the fade band to 0.16 makes the handover decisive while
      // still overlapping enough to avoid a blank frame at the midpoint.
      const w = clamp((0.55 - Math.abs(x - c)) / 0.16, 0, 1);
      const drift = clamp(c - x, -0.65, 0.65);
      figs[k].style.opacity = w;
      // Only two chapters are ever on screen. Promote just those two —
      // will-change is written on the transition, never per frame, so
      // the other two are not holding GPU memory.
      const on = w > 0.004;
      if (shown[k] !== on) {
        shown[k] = on;
        figs[k].style.visibility = on ? 'visible' : 'hidden';
        // desktop still animates transform, so it must be promoted too;
        // mobile is opacity-only and promoting transform there would
        // re-introduce the raster cost we just removed.
        figs[k].style.willChange = on ? (CHEAP ? 'opacity' : 'transform, opacity') : 'auto';
      }
      if (!CHEAP) {
        figs[k].style.transform =
          `scale(${(0.84 + 0.16 * w).toFixed(4)}) rotate(${(drift * 5).toFixed(2)}deg)`;
      }
      words[k].style.opacity = w;
      words[k].style.transform = `translateY(${(drift * 44).toFixed(1)}px)`;
    }
    const idx = clamp(Math.round(x - 0.5), 0, 3);
    idxEl.textContent = '0' + (idx + 1);
    // only touch the DOM when the chapter actually turns over
    if (idx !== lastIdx) {
      lastIdx = idx;
      const [label, href] = CTA[idx];
      ctaEl.textContent = label;
      ctaEl.href = href;
    }
  };
  paint();
  gsap.to(state, {
    x: 3.15,
    ease: 'none',
    onUpdate: paint,
    scrollTrigger: {
      trigger: story,
      start: 'top top',
      // 280% = 70% of a viewport per chapter, per 07-motion-spec §2. At the
      // 200% this previously used, chapters turned over 40% faster than the
      // spec intends, which reads as rushed rather than composed.
      // 280% of a tall portrait viewport is a very long hold on a phone,
      // where the reader scrolls faster; 200% keeps the same four beats
      // without the section outstaying its welcome. Function form is
      // re-evaluated on refresh, so rotation picks up the right distance.
      end: () => '+=' + (matchMedia('(max-width: 760px)').matches ? 200 : 280) + '%',
      pin: '.story__pin',
      // Smoothing costs responsiveness. On a phone the finger IS the
      // scrubber, so a 0.6s catch-up keeps animating after the thumb
      // stops and reads as drift. 06-cut-list.md #13: "luxury is 1:1
      // input response". Desktop keeps the liquid catch-up.
      scrub: matchMedia('(max-width: 760px)').matches ? true : 0.6,
      // anticipatePin was removed, not tuned. It pins ahead of the start
      // based on scroll velocity, and on a fast flick that fixed the panel
      // to the viewport up to ~225px BEFORE the section began — so the
      // makhana pack appeared over the hero above it. Measured: pin
      // position:fixed at scrollY 720 while the story starts at 945.
      // The jump it was hiding is better solved by not pinning early.
      invalidateOnRefresh: true,
      onUpdate(self) { barEl.style.right = (100 - self.progress * 100) + '%'; },
    },
  });

  // Why we exist — word-by-word editorial reveal
  splitWhy();
  document.querySelectorAll('.why__line').forEach(line => {
    const words = line.querySelectorAll('.w');
    ScrollTrigger.create({
      trigger: line, start: 'top 82%', end: 'top 34%', scrub: .4,
      onUpdate(self) {
        const n = Math.round(self.progress * words.length);
        words.forEach((wd, i) => wd.classList.toggle('on', i < n));
      },
    });
  });

  // Gift box — lid lifts as the section arrives
  ScrollTrigger.create({
    trigger: '#giftbox', start: 'top 75%',
    onEnter: () => document.getElementById('giftbox').classList.add('open'),
    onLeaveBack: () => document.getElementById('giftbox').classList.remove('open'),
  });
}

// scripts are deferred; CDN may land after us — init on load if gsap isn't here yet
if (typeof gsap !== 'undefined') initMotion();
else addEventListener('load', initMotion);

/* ── Card tilt — pointer-tracked depth (desktop only) ── */
if (!TOUCH && !REDUCED) {
  document.querySelectorAll('[data-tilt]').forEach(card => {
    let raf = null;
    card.addEventListener('pointermove', e => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const r = card.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - .5) * -5;
        const ry = ((e.clientX - r.left) / r.width - .5) * 6;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
        raf = null;
      });
    });
    card.addEventListener('pointerleave', () => {
      if (raf) cancelAnimationFrame(raf); raf = null;
      card.style.transform = '';
    });
  });
}

/* ══════════════════════════════════════════
   COMMERCE — cart, toast, newsletter, FAQ
   ══════════════════════════════════════════ */
const FLAVOR_COLORS = {
  'Himalayan Salt & A2 Ghee': '#E8DCC8',
  'Guntur Peri-Peri': '#B0501C',
  'Smoked Paprika BBQ': '#8A5A3C',
  'Amber Cheese & Garlic': '#B98E4A',
  'Dark Chocolate & Sea Salt': '#3B2A1E',
  'Black Truffle & Pepper': '#2E2A26',
  'The Tasting Library': '#C9A578',
};
const FREE_SHIP = 999;
const cart = new Map();
try {
  for (const [n, it] of JSON.parse(localStorage.getItem('sva-cart') || '[]')) cart.set(n, it);
} catch (e) { /* corrupt state — start clean */ }

const els = {
  drawer: document.getElementById('cart'), scrim: document.getElementById('cartScrim'),
  body: document.getElementById('cartBody'), total: document.getElementById('cartTotal'),
  ship: document.getElementById('cartShip'), count: document.getElementById('cartCount'),
  toast: document.getElementById('toast'),
};
const rupees = n => '₹' + n.toLocaleString('en-IN');

function openCart() { els.drawer.classList.add('open'); els.scrim.classList.add('open'); }
function closeCart() { els.drawer.classList.remove('open'); els.scrim.classList.remove('open'); }
document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
els.scrim.addEventListener('click', closeCart);
addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });

function renderCart() {
  let total = 0, count = 0;
  els.body.innerHTML = '';
  if (cart.size === 0) els.body.innerHTML = '<p class="cart__empty">Your cart is empty — for now.</p>';
  for (const [name, item] of cart) {
    total += item.price * item.qty; count += item.qty;
    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <div class="cart-item__dot" style="background:${FLAVOR_COLORS[name] || '#2C1D18'}"></div>
      <div class="cart-item__meta">
        <p class="cart-item__name">${name}</p>
        <p class="cart-item__price">${rupees(item.price)} each</p>
      </div>
      <div class="cart-item__qty">
        <button data-act="dec" data-name="${name}" aria-label="Decrease quantity">−</button>
        <span>${item.qty}</span>
        <button data-act="inc" data-name="${name}" aria-label="Increase quantity">+</button>
      </div>`;
    els.body.appendChild(row);
  }
  els.total.textContent = rupees(total);
  els.count.textContent = count;
  els.count.classList.add('bump');
  setTimeout(() => els.count.classList.remove('bump'), 260);

  if (total >= FREE_SHIP) { els.ship.textContent = '✦ Free shipping unlocked'; els.ship.classList.add('free'); }
  else if (total > 0) { els.ship.textContent = `Add ${rupees(FREE_SHIP - total)} more for free shipping`; els.ship.classList.remove('free'); }
  else { els.ship.textContent = `Free shipping unlocks at ${rupees(FREE_SHIP)}`; els.ship.classList.remove('free'); }
  try { localStorage.setItem('sva-cart', JSON.stringify([...cart])); } catch (e) {}
}
if (cart.size) renderCart();

els.body.addEventListener('click', e => {
  const btn = e.target.closest('button[data-act]');
  if (!btn) return;
  const item = cart.get(btn.dataset.name);
  if (!item) return;
  if (btn.dataset.act === 'inc') item.qty++;
  else if (--item.qty <= 0) cart.delete(btn.dataset.name);
  renderCart();
});

let toastTimer;
function toast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2400);
}

document.querySelectorAll('.btn-add').forEach(btn => {
  btn.addEventListener('click', () => {
    const { name, price } = btn.dataset;
    const item = cart.get(name) || { price: +price, qty: 0 };
    item.qty++; cart.set(name, item);
    renderCart();
    openCart();
    btn.classList.add('added');
    const label = btn.textContent;
    btn.textContent = 'Added ✦';
    setTimeout(() => { btn.classList.remove('added'); btn.textContent = label; }, 1400);
  });
});

document.querySelectorAll('.vcard__play').forEach(b =>
  b.addEventListener('click', () => toast('Customer films arrive with the launch batch.')));

const newsForm = document.getElementById('newsForm');
newsForm.addEventListener('submit', e => {
  e.preventDefault();
  newsForm.style.display = 'none';
  document.getElementById('newsDone').style.display = 'block';
});

document.querySelectorAll('.faq__item').forEach(d => {
  d.addEventListener('toggle', () => {
    if (d.open) document.querySelectorAll('.faq__item[open]').forEach(o => { if (o !== d) o.open = false; });
  });
});

// dev: ?jump=<id> scrolls instantly to a section after load (debug/screenshot rig)
{
  const jump = new URLSearchParams(location.search).get('jump');
  if (jump) addEventListener('load', () => setTimeout(() => {
    const el = document.getElementById(jump);
    if (el) scrollTo({ top: el.getBoundingClientRect().top + scrollY + (+new URLSearchParams(location.search).get('off') || 0), behavior: 'instant' });
  }, 800));
}

// Story chapters: on phones the figure gets its own band under the copy
// (see styles.css §13) and fills it by cropping toward the product mass on
// the right of the artboard. Re-evaluated on resize so a rotation doesn't
// leave the desktop framing on a portrait screen, or vice versa.
// Story chapters: reframe the artboard for phones.
// The chapter artboard is 1440x800 and holds the pack (x 610-1440,
// y 100-740) plus a watermark numeral on the far left and a caption on
// the far right. On a phone that whole board letterboxes to a ~200px
// strip, so the previous fix cropped it with 'slice' — which cut the pack
// through its own lettering.
//
// Apple's rule is that a product render keeps its aspect ratio and only
// changes scale; it is never cropped. So on phones the viewBox is
// narrowed to the pack's own bounds instead: the product is framed whole
// and centred, and the numeral and caption drop away — the overlay
// already carries the chapter number, and Apple tiles carry no such
// chrome anyway.
{
  const NARROW = '(max-width: 760px)';
  const FULL_BOARD = '0 0 1440 800';
  const PACK_ONLY  = '610 100 830 640';
  const figs = document.querySelectorAll('.story__fig');
  const frameFigs = () => {
    const narrow = matchMedia(NARROW).matches;
    figs.forEach(f => {
      f.setAttribute('viewBox', narrow ? PACK_ONLY : FULL_BOARD);
      f.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    });
  };
  frameFigs();
  matchMedia(NARROW).addEventListener('change', frameFigs);
}
