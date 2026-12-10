/* स्वsnacks — store layer (redesign branch)
   Product grid, mood filter, format picker, quick-add steppers, cart
   drawer, mobile menu, this-week's-lot line, reveals.
   Cart state is the same localStorage('sva-cart') Map the collection,
   product and gifting pages already read, and line names follow pdp.js
   ("<name> · The Tin 80g"), so a line added here is the same line there. */
(() => {
  document.documentElement.classList.remove('no-js');
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = id => document.getElementById(id);
  const rupees = n => '₹' + n.toLocaleString('en-IN');

  /* ── catalogue (prices mirror pdp.js) ── */
  const FORMATS = { tin: ['The Tin', '80g'], jar: ['The Glass Jar', '150g'], pouch: ['The Pouch', '200g'] };
  const PAGE = { salt: 'himalayan-salt-ghee-makhana.html', peri: 'peri-peri-makhana.html', bbq: 'smoked-bbq-makhana.html',
    cheese: 'cheese-garlic-makhana.html', choc: 'dark-chocolate-makhana.html', truffle: 'black-truffle-makhana.html' };
  const SHELF = [
    { slug:'salt',    no:'01', name:'Himalayan Salt & A2 Ghee',  mood:'The quiet one. For evenings that need nothing added.', fc:'#E8DCC8', prices:{ tin:349, jar:649, pouch:749 },  tag:'Best seller', moods:['chai','desk'] },
    { slug:'peri',    no:'02', name:'Guntur Peri-Peri',          mood:'The loud one. Slow heat that earns its applause.',   fc:'#B0501C', prices:{ tin:349, jar:649, pouch:749 },  moods:['chai','movie'] },
    { slug:'bbq',     no:'03', name:'Smoked Paprika BBQ',        mood:'The campfire one. Open fire, politely tinned.',     fc:'#8A5A3C', prices:{ tin:349, jar:649, pouch:749 },  moods:['movie'] },
    { slug:'cheese',  no:'04', name:'Amber Cheese & Garlic',     mood:'The dangerous one. Restraint sold separately.',     fc:'#B98E4A', prices:{ tin:379, jar:699, pouch:819 },  moods:['movie','desk'] },
    { slug:'choc',    no:'05', name:'Dark Chocolate & Sea Salt', mood:'The midnight one. Dessert, quietly redeemed.',      fc:'#3B2A1E', prices:{ tin:399, jar:749, pouch:859 },  moods:['sweet'] },
    { slug:'truffle', no:'06', name:'Black Truffle & Pepper',    mood:'The occasion one. Lives on desks, gets defended.',  fc:'#2E2A26', prices:{ tin:499, jar:949, pouch:1099 }, tag:'Flagship', dark:true, moods:['desk','sweet'] },
  ];
  const lineName = (p, f) => `${p.name} · ${FORMATS[f][0]} ${FORMATS[f][1]}`;

  /* ── cart state ── */
  const FREE_SHIP = 999;
  const cart = new Map();
  try { for (const [n, it] of JSON.parse(localStorage.getItem('sva-cart') || '[]')) cart.set(n, it); } catch (e) {}
  const save = () => { try { localStorage.setItem('sva-cart', JSON.stringify([...cart])); } catch (e) {} };
  const colourOf = name => (SHELF.find(p => name.startsWith(p.name)) || {}).fc || (name.includes('Library') ? '#C9A578' : '#2C1D18');

  /* ── product grid ── */
  const grid = $('grid');
  if (grid) {
    grid.innerHTML = SHELF.map(p => `
      <article class="pcard${['salt','cheese'].includes(p.slug) ? ' pcard--light' : ''}" data-slug="${p.slug}" data-moods="${p.moods.join(' ')}" style="--fc:${p.fc}">
        <a class="pcard__media" href="${PAGE[p.slug]}" tabindex="-1" aria-hidden="true">
          ${p.tag ? `<span class="pcard__tag${p.dark ? ' pcard__tag--dark' : ''}">${p.tag}</span>` : ''}
          <span class="pcard__no">${p.no}</span>
          <img src="assets/shelf/${p.slug}.webp" alt="${p.name} roasted makhana pouch" width="516" height="600" loading="lazy" decoding="async">
        </a>
        <div class="pcard__body">
          <p class="pcard__vol">Vol. No.${p.no}</p>
          <h3 class="pcard__name"><a href="${PAGE[p.slug]}">${p.name}</a></h3>
          <p class="pcard__mood">${p.mood}</p>
          <div class="pcard__fmt" role="group" aria-label="Format">
            ${Object.entries(FORMATS).map(([k, [, wt]], i) =>
              `<button type="button" data-fmt="${k}" aria-pressed="${i === 0}" aria-label="${FORMATS[k][0]} ${wt}">${k[0].toUpperCase() + k.slice(1)}</button>`).join('')}
          </div>
          <div class="pcard__buy">
            <p class="pcard__price"><span data-price>${rupees(p.prices.tin)}</span><small data-per></small></p>
            <div class="qadd">
              <button type="button" class="qadd__btn" aria-label="Add ${p.name} to cart">Add</button>
              <div class="qadd__step" role="group" aria-label="Quantity of ${p.name}">
                <button type="button" data-q="-1" aria-label="One fewer">−</button><span aria-live="polite">1</span><button type="button" data-q="1" aria-label="One more">+</button>
              </div>
            </div>
          </div>
        </div>
      </article>`).join('');

    const fmtOf = card => card.querySelector('[data-fmt][aria-pressed="true"]').dataset.fmt;
    const syncCard = card => {
      const p = SHELF.find(x => x.slug === card.dataset.slug), f = fmtOf(card);
      card.querySelector('[data-price]').textContent = rupees(p.prices[f]);
      const g = parseInt(FORMATS[f][1], 10);
      card.querySelector('[data-per]').textContent = `${FORMATS[f][1]} · ${rupees(Math.round(p.prices[f] / g * 100))}/100g`;
      const it = cart.get(lineName(p, f));
      const q = card.querySelector('.qadd');
      q.classList.toggle('has', !!it);
      if (it) q.querySelector('span').textContent = it.qty;
    };
    const syncAll = () => grid.querySelectorAll('.pcard').forEach(syncCard);
    syncAll();
    document.addEventListener('cart:change', syncAll);

    grid.addEventListener('click', e => {
      const card = e.target.closest('.pcard'); if (!card) return;
      const p = SHELF.find(x => x.slug === card.dataset.slug);
      const fb = e.target.closest('[data-fmt]');
      if (fb) {
        card.querySelectorAll('[data-fmt]').forEach(b => b.setAttribute('aria-pressed', b === fb));
        return syncCard(card);
      }
      const name = lineName(p, fmtOf(card));
      if (e.target.closest('.qadd__btn')) {
        add(name, p.prices[fmtOf(card)], 1);
        toast(`${p.name} added · ${FORMATS[fmtOf(card)][1]}`);
        card.querySelector('.qadd__step [data-q="1"]').focus();
      } else if (e.target.closest('[data-q]')) {
        add(name, p.prices[fmtOf(card)], +e.target.closest('[data-q]').dataset.q);
        if (!cart.has(name)) card.querySelector('.qadd__btn').focus();
      }
    });

    /* mood chips */
    const chips = document.querySelectorAll('.chip');
    chips.forEach(c => c.addEventListener('click', () => {
      chips.forEach(o => o.setAttribute('aria-pressed', o === c));
      const m = c.dataset.mood;
      grid.querySelectorAll('.pcard').forEach(card => { card.hidden = m !== 'all' && !card.dataset.moods.split(' ').includes(m); });
    }));
  }

  /* ── range spotlight: one flavour at a time, its colour fills the section.
     Colour changes are opacity cross-fades of six stacked layers
     (transform/opacity only). Never auto-advances. ── */
  const spot = $('spot');
  if (spot) {
    const LIGHT = ['salt', 'cheese'];
    const layers = $('spotBg'), thumbs = $('spotThumbs');
    layers.innerHTML = SHELF.map(p => `<span style="background:${p.fc}"></span>`).join('');
    thumbs.innerHTML = SHELF.map((p, i) =>
      `<button type="button" aria-label="${p.name}" aria-pressed="${i === 0}" style="--fc:${p.fc}"><img src="assets/shelf/${p.slug}.webp" alt="${p.name} roasted makhana pouch" width="516" height="600" loading="lazy"></button>`).join('');
    const L = [...layers.children], T = [...thumbs.children];
    const img = $('spotPack'), add1 = $('spotAdd');
    let cur = -1;
    const show = i => {
      i = (i + SHELF.length) % SHELF.length; if (i === cur) return; cur = i;
      const p = SHELF[i];
      L.forEach((l, k) => l.classList.toggle('on', k === i));
      T.forEach((t, k) => t.setAttribute('aria-pressed', k === i));
      spot.classList.toggle('is-light', LIGHT.includes(p.slug));
      spot.classList.remove('swap'); void spot.offsetWidth; spot.classList.add('swap');
      img.src = `assets/shelf/${p.slug}.webp`; img.alt = `${p.name} pouch`;
      $('spotNo').textContent = p.no;
      $('spotName').textContent = p.name;
      $('spotMood').textContent = p.mood;
      $('spotPrice').textContent = rupees(p.prices.tin);
      $('spotLink').href = `${PAGE[p.slug]}`;
      add1.dataset.slug = p.slug;
    };
    T.forEach((t, k) => t.addEventListener('click', () => show(k)));
    $('spotPrev').addEventListener('click', () => show(cur - 1));
    $('spotNext').addEventListener('click', () => show(cur + 1));
    add1.addEventListener('click', () => {
      const p = SHELF.find(x => x.slug === add1.dataset.slug);
      add(lineName(p, 'tin'), p.prices.tin, 1);
      toast(`${p.name} added · 80g tin`);
    });
    let x0 = null;
    spot.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    spot.addEventListener('touchend', e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
    });
    spot.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') show(cur + 1); else if (e.key === 'ArrowLeft') show(cur - 1);
    });
    show(0);
  }

  /* ── cart drawer ── */
  const els = { drawer:$('cart'), scrim:$('cartScrim'), body:$('cartBody'), total:$('cartTotal'), ship:$('cartShip'), count:$('cartCount'), toast:$('toast') };
  function add(name, price, d) {
    const it = cart.get(name) || { price, qty:0 };
    it.qty += d; it.price = price;
    if (it.qty <= 0) cart.delete(name); else cart.set(name, it);
    render();
  }
  function render() {
    let total = 0, count = 0;
    els.body.innerHTML = cart.size ? '' : '<p class="cart__empty">Your cart is empty — for now.</p>';
    for (const [name, it] of cart) {
      total += it.price * it.qty; count += it.qty;
      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `<div class="cart-item__dot" style="background:${colourOf(name)}"></div>
        <div class="cart-item__meta"><p class="cart-item__name"></p><p class="cart-item__price">${rupees(it.price)} each</p></div>
        <div class="cart-item__qty"><button data-act="dec" aria-label="Decrease quantity">−</button><span>${it.qty}</span><button data-act="inc" aria-label="Increase quantity">+</button></div>`;
      row.querySelector('.cart-item__name').textContent = name;
      row.dataset.name = name;
      els.body.appendChild(row);
    }
    els.total.textContent = rupees(total);
    els.count.textContent = count;
    els.count.hidden = count === 0;
    if (total >= FREE_SHIP) { els.ship.textContent = '✦ Free shipping unlocked'; els.ship.classList.add('free'); }
    else if (total > 0) { els.ship.textContent = `Add ${rupees(FREE_SHIP - total)} more for free shipping`; els.ship.classList.remove('free'); }
    else { els.ship.textContent = `Free shipping unlocks at ${rupees(FREE_SHIP)}`; els.ship.classList.remove('free'); }
    save();
    document.dispatchEvent(new Event('cart:change'));
  }
  els.body.addEventListener('click', e => {
    const b = e.target.closest('button[data-act]'); if (!b) return;
    const name = b.closest('.cart-item').dataset.name, it = cart.get(name);
    add(name, it.price, b.dataset.act === 'inc' ? 1 : -1);
  });
  const openCart = () => { els.drawer.classList.add('open'); els.scrim.classList.add('open'); $('cartClose').focus(); };
  const closeCart = () => { els.drawer.classList.remove('open'); els.scrim.classList.remove('open'); };
  $('cartBtn').addEventListener('click', openCart);
  $('cartClose').addEventListener('click', closeCart);
  els.scrim.addEventListener('click', closeCart);
  // Other buttons that add a fixed line (bundle, gifting)
  document.querySelectorAll('[data-add]').forEach(b => b.addEventListener('click', () => {
    add(b.dataset.add, +b.dataset.price, 1); openCart();
  }));
  render();

  let tt;
  function toast(msg) {
    els.toast.textContent = msg; els.toast.classList.add('show');
    clearTimeout(tt); tt = setTimeout(() => els.toast.classList.remove('show'), 2200);
  }

  /* ── mobile menu ── */
  const mnav = $('mnav'), burger = $('burger');
  const setMenu = open => {
    mnav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) $('mnavClose').focus(); else burger.focus();
  };
  burger.addEventListener('click', () => setMenu(true));
  $('mnavClose').addEventListener('click', () => setMenu(false));
  mnav.querySelector('.mnav__scrim').addEventListener('click', () => setMenu(false));
  mnav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (mnav.classList.contains('open')) setMenu(false); else closeCart();
  });

  /* ── this week's lot: the most recent Tuesday roast ── */
  {
    const now = new Date(), roast = new Date(now);
    roast.setDate(now.getDate() - ((now.getDay() + 5) % 7));
    const d = new Date(Date.UTC(roast.getFullYear(), roast.getMonth(), roast.getDate()));
    const day = d.getUTCDay() || 7; d.setUTCDate(d.getUTCDate() + 4 - day);
    const week = Math.ceil(((d - new Date(Date.UTC(d.getUTCFullYear(), 0, 1))) / 864e5 + 1) / 7);
    const set = (sel, v) => document.querySelectorAll(sel).forEach(e => e.textContent = v);
    set('[data-lot]', 'Lot ' + week);
    set('[data-roasted]', 'Roasted ' + roast.toLocaleDateString('en-IN', { weekday:'short', day:'numeric', month:'short' }));
  }

  /* ── newsletter, FAQ ── */
  const form = $('newsForm');
  if (form) form.addEventListener('submit', e => { e.preventDefault(); form.style.display = 'none'; $('newsDone').style.display = 'block'; });
  document.querySelectorAll('.qa details').forEach(d => d.addEventListener('toggle', () => {
    if (d.open) document.querySelectorAll('.qa details[open]').forEach(o => { if (o !== d) o.open = false; });
  }));

  /* ══ MOTION ══════════════════════════════════════════════════
     Everything here is transform/opacity (the individual `translate`,
     `rotate`, `scale` properties, so it never fights a hover transform).
     Scroll-linked pieces only run while their section is on screen and
     write at most once per frame. All of it is skipped under reduced
     motion, where the page is simply static and fully visible. */
  requestAnimationFrame(() => document.body.classList.add('is-loaded'));

  // reveal targets: section heads and text blocks rise; rows of cards stagger
  document.querySelectorAll('.st-head, .spot__top, .origin > div, .standing > *, .faq2 > div:first-child, .gift-cta, .footer__news')
    .forEach(el => el.classList.add('rv-in'));
  document.querySelectorAll('#grid, .occ, .soon, .rv, .qa, .trust__grid, .origin__facts').forEach(row => {
    row.classList.remove('rv-in');
    row.classList.add('stagger');
    [...row.children].forEach((c, i) => c.style.setProperty('--i', i % 6));
  });

  if (REDUCED || !('IntersectionObserver' in window)) {
    document.querySelectorAll('.rv-in, .stagger').forEach(el => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('.rv-in, .stagger').forEach(el => io.observe(el));
    // re-filtering the grid should not leave cards hidden mid-reveal
    document.querySelectorAll('.chip').forEach(c => c.addEventListener('click', () => $('grid').classList.add('in')));

    /* scroll-linked layer */
    const hero = document.querySelector('.hero2');
    const word = hero && hero.querySelector('.hero2__word');
    const stage = hero && hero.querySelector('.hero2__stage');
    const tapes = [...document.querySelectorAll('.tape')];
    const parallax = [...document.querySelectorAll('.origin figure, .spot__pack, .occ img')];
    const onScreen = new Set();
    const watch = new IntersectionObserver(es => es.forEach(e => {
      e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target);
    }), { rootMargin: '10% 0px' });
    [hero, ...tapes, ...parallax].filter(Boolean).forEach(el => watch.observe(el));

    let ticking = false;
    const frame = () => {
      ticking = false;
      const vh = innerHeight, y = scrollY;
      if (hero && onScreen.has(hero)) {
        const p = Math.min(1, y / hero.offsetHeight);            // 0 → 1 as the hero leaves
        word.style.translate = `0 ${(p * -0.18 * vh).toFixed(1)}px`;
        word.style.opacity = (1 - p * 0.9).toFixed(3);
        stage.style.translate = `0 ${(p * -0.32 * vh).toFixed(1)}px`;
        stage.style.rotate = `${(p * -6).toFixed(2)}deg`;
      }
      for (const t of tapes) if (onScreen.has(t)) {
        const r = t.getBoundingClientRect();
        const k = (r.top + r.height / 2 - vh / 2) / vh;          // −0.5 … 0.5 across the screen
        const [a, b] = t.querySelectorAll('p');
        if (a) a.style.translate = `${(k * 22).toFixed(2)}% 0`;
        if (b) b.style.translate = `${(k * -22).toFixed(2)}% 0`;
      }
      for (const el of parallax) if (onScreen.has(el)) {
        const r = el.getBoundingClientRect();
        const k = (r.top + r.height / 2 - vh / 2) / vh;
        if (el.matches('.occ img')) el.style.translate = `0 ${(k * -18).toFixed(1)}px`;
        else el.style.translate = `0 ${(k * -40).toFixed(1)}px`;
      }
    };
    const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
    addEventListener('scroll', req, { passive: true });
    addEventListener('resize', req);
    frame();

    /* smooth in-page jumps (menu, hero buttons). Native scroll is left alone. */
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute('href').length < 2) return;
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + scrollY - document.querySelector('.hdr').offsetHeight;
      scrollTo({ top, behavior: 'smooth' });
      history.replaceState(null, '', a.getAttribute('href'));
    });
  }
})();
