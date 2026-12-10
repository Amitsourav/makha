/* स्वsnacks — shared chrome for the inner pages (redesign-deck)
   Header menu, cart badge, newsletter, this week's lot, and the motion
   language of the homepage: word-by-word headings, rising blocks,
   a fanned deck in each hero that spreads and settles with scroll,
   and tape bands that drift. Each page's own script still owns its
   cart and content. Transform/opacity only; reduced motion = static. */
(() => {
  const $ = id => document.getElementById(id);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const body = document.body;
  document.documentElement.classList.remove('no-js');

  /* ── menu ── */
  const mnav = $('mnav'), burger = $('burger');
  if (mnav && burger) {
    const setMenu = open => {
      mnav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open);
      body.style.overflow = open ? 'hidden' : '';
      if (open) $('mnavClose').focus(); else burger.focus();
    };
    burger.addEventListener('click', () => setMenu(true));
    $('mnavClose').addEventListener('click', () => setMenu(false));
    mnav.querySelector('.mnav__scrim').addEventListener('click', () => setMenu(false));
    mnav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape' && mnav.classList.contains('open')) setMenu(false); });
  }

  /* ── cart badge: page scripts write the number; hide it at zero ── */
  const count = $('cartCount');
  if (count) {
    const sync = () => { count.hidden = !(parseInt(count.textContent, 10) > 0); };
    sync(); new MutationObserver(sync).observe(count, { childList: true, characterData: true, subtree: true });
  }

  /* ── newsletter ── */
  const form = $('newsForm');
  if (form) form.addEventListener('submit', e => { e.preventDefault(); form.style.display = 'none'; $('newsDone').style.display = 'block'; });

  /* ── this week's lot (most recent Tuesday roast, ISO week) ── */
  {
    const now = new Date(), roast = new Date(now);
    roast.setDate(now.getDate() - ((now.getDay() + 5) % 7));
    const d = new Date(Date.UTC(roast.getFullYear(), roast.getMonth(), roast.getDate()));
    const day = d.getUTCDay() || 7; d.setUTCDate(d.getUTCDate() + 4 - day);
    const week = Math.ceil(((d - new Date(Date.UTC(d.getUTCFullYear(), 0, 1))) / 864e5 + 1) / 7);
    $$('[data-lot]').forEach(e => e.textContent = 'Lot ' + week);
  }

  /* ── horizontal rails: reveal every card when the rail arrives, not one by one on swipe ── */
  const rails = $$('.begin__rail, .shelf__rail');
  const rio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.querySelectorAll('.reveal').forEach(c => c.classList.add('in')); rio.unobserve(e.target);
  }), { threshold: .1 });
  rails.forEach(r => rio.observe(r));

  /* ── one FAQ open at a time ── */
  const faqs = $$('details.faq__item');
  faqs.forEach(d => d.addEventListener('toggle', () => { if (d.open) faqs.forEach(o => { if (o !== d) o.open = false; }); }));

  if (reduced) { body.classList.add('pg-static'); return; }

  /* ── headings arrive word by word (blur → sharp), like the homepage ── */
  const split = el => {
    let i = 0;
    const walk = node => [...node.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const frag = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(tok => {
          if (!tok) return;
          if (!tok.trim()) { frag.appendChild(document.createTextNode(' ')); return; }
          const s = document.createElement('span'); s.className = 'dk-w'; s.style.setProperty('--i', i++); s.textContent = tok;
          frag.appendChild(s);
        });
        c.replaceWith(frag);
      } else if (c.nodeType === 1 && c.tagName !== 'BR' && !c.id) walk(c);
    });
    walk(el);
  };
  const heads = $$('main h1, main h2.section-title, main .philo__q, main .rsec__head h2, main .chapter h2, main .closing h2, main .philo-ed h2, main .ghero__title')
    .filter(h => !h.id || !/^(tasteTitle|revTitle|prodName)$/.test(h.id));
  heads.forEach(h => { h.classList.remove('reveal'); h.querySelectorAll('.reveal').forEach(r => r.classList.remove('reveal')); split(h); h.classList.add('pg-words'); });

  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('dk-in', 'in'); io.unobserve(e.target);
  }), { rootMargin: '0px 0px -10% 0px', threshold: .15 });
  heads.forEach(h => io.observe(h));

  /* ── hero deck: deal in on load, then spread/settle with scroll ── */
  const fans = $$('.pf');
  requestAnimationFrame(() => setTimeout(() => fans.forEach(f => f.classList.add('pf-in')), 120));

  /* ── scroll-linked: fan spread, tape drift, gentle parallax ──
     Positions are measured once (and on resize/layout change), never per
     frame, and the motion eases toward the scroll position so wheel notches
     don't make it jump. Native scrolling itself is left alone. */
  const items = [...fans, ...$$('.pg-tape'), ...$$('.pg-par')].map(el => ({
    el, kind: el.classList.contains('pf') ? 'fan' : el.classList.contains('pg-tape') ? 'tape' : 'par',
    a: el.querySelector('.tape__a'), b: el.querySelector('.tape__b'), top: 0, h: 0, last: '' }));
  let vh = innerHeight, sy = null, raf = 0, lastT = performance.now();
  const measure = () => {
    vh = innerHeight;
    for (const it of items) { const r = it.el.getBoundingClientRect(); it.top = r.top + scrollY; it.h = r.height; }
    sy = null; kick();
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  function frame(now) {
    raf = 0;
    const dt = Math.min(.05, (now - lastT) / 1000); lastT = now;
    const target = scrollY;
    if (sy === null || Math.abs(target - sy) > vh * 2.5) sy = target;
    else { sy += (target - sy) * (1 - Math.exp(-dt * 11)); if (Math.abs(target - sy) < .25) sy = target; else kick(); }
    for (const it of items) {
      const mid = it.top + it.h / 2 - sy;                       // element centre, in viewport px
      if (mid < -vh || mid > vh * 2) continue;                   // off screen: skip
      const p = Math.min(1, Math.max(-1, (vh / 2 - mid) / vh));  // -1 below … 0 centred … 1 above
      let v;
      if (it.kind === 'fan') { v = Math.max(0, p).toFixed(3); if (v !== it.last) it.el.style.setProperty('--sp', v); }
      else if (it.kind === 'tape') { v = (p * 14).toFixed(2); if (v !== it.last) { it.a.style.translate = `${v}% 0`; it.b.style.translate = `${-v}% 0`; } }
      else { v = (p * -40).toFixed(1); if (v !== it.last) it.el.style.translate = `0 ${v}px`; }
      it.last = v;
    }
  }
  let mt = 0;
  const remeasure = () => { cancelAnimationFrame(mt); mt = requestAnimationFrame(measure); };
  new ResizeObserver(remeasure).observe(body);
  addEventListener('resize', remeasure);
  addEventListener('scroll', kick, { passive: true });
  measure();
})();
