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

  /* ── scroll-linked: fan spread, tape drift, gentle image parallax ── */
  const tapes = $$('.pg-tape');
  const par = $$('.pg-par');
  const live = new Set();
  const watch = new IntersectionObserver(es => es.forEach(e => { e.isIntersecting ? live.add(e.target) : live.delete(e.target); kick(); }), { rootMargin: '10% 0px' });
  [...fans, ...tapes, ...par].forEach(el => watch.observe(el));

  let raf = 0;
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  function frame() {
    raf = 0;
    const vh = innerHeight;
    for (const el of live) {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(-1, (vh / 2 - (r.top + r.height / 2)) / vh));   // -1 below … 0 centred … 1 above
      if (el.classList.contains('pf')) el.style.setProperty('--sp', Math.max(0, p).toFixed(3));
      else if (el.classList.contains('pg-tape')) {
        el.querySelector('.tape__a').style.translate = `${(p * 14).toFixed(2)}% 0`;
        el.querySelector('.tape__b').style.translate = `${(-p * 14).toFixed(2)}% 0`;
      } else el.style.translate = `0 ${(p * -40).toFixed(1)}px`;
    }
  }
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', kick);
  kick();
})();
