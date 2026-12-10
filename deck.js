/* स्वsnacks — deck engine (redesign-deck branch)
   Vanilla port of the scroll choreography in the MIT "Easel Showcase"
   template by Kedhareswer Naidu (pose maths, stage timings, pile physics),
   re-cast with the six volumes. One rAF loop, only while something moves.
   Under reduced motion every stage is drawn in its settled state. */
(() => {
  const root = document.body;
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];

  /* ── maths (from the template) ── */
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const easeInOut = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const mix = (a, b, t) => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), s: lerp(a.s, b.s, t), r: lerp(a.r, b.r, t), ry: lerp(a.ry, b.ry, t), o: lerp(a.o, b.o, t) });
  const unit = w => (w >= 1024 ? w / 1440 : w >= 768 ? w / 1180 : Math.max(.5, w / 640));
  const unitWH = (w, h) => Math.min(unit(w), Math.max(.5, h / 862));

  const fanPose = (i, n, w, h) => {
    const u = unitWH(w, h), d = i - (n - 1) / 2;
    const step = w < 768 ? Math.min(36, (w - 150) / (n - 1)) : 120 * u;
    return { x: w / 2 + d * step, y: h * (w < 768 ? .56 : .62) + d * d * 1.2 * u, s: (w < 768 ? .8 : .92) * u, r: d * 2.4, ry: -18, o: 1 };
  };
  const stackPose = (i, n, cx, cy, w, h) => {
    const u = unitWH(w, h), d = i - (n - 1) / 2;
    return { x: cx + d * 2.5 * u, y: cy - d * 1.8 * u, s: .84 * u, r: d * 1.6 - 5, ry: -10, o: 1 };
  };
  const stairPose = (i, w, h) => {
    const u = unitWH(w, h);
    if (w < 768) return { x: w * .24 + i * w * .13, y: h * .72 + i * h * .03, s: .6 * u, r: 0, ry: -8, o: 1 };
    return { x: w * .5 + i * 150 * u, y: h * .6 + i * 40 * u, s: u, r: 0, ry: -12, o: 1 };
  };
  const stair2Pose = (j, w, h) => {
    const u = unitWH(w, h);
    if (w < 768) return { x: w * .2 + j * w * .1, y: h * .38 + j * h * .07, s: .55 * u, r: 0, ry: -6, o: 1 };
    return { x: 190 * u + j * 172 * u, y: h * .24 + j * h * .1, s: u, r: 0, ry: -8, o: 1 };
  };
  const folderBox = (w, h) => {
    const u = unitWH(w, h);
    if (w < 768) { const fw = w * .88, gap = 8, cell = (fw - 2 * gap) / 3; return { x: w * .06, y: h * .44, w: fw, cell, gap, head: 92 }; }
    const fw = 606 * u;
    return { x: w - 102 * u - fw, y: h / 2 - 290 * u, w: fw, cell: 192 * u, gap: 12 * u, head: 130 * u };
  };
  const FOLDER_SLOT = [3, -1, 0, 1, 2, 4, 5];
  const folderPose = (j, w, h) => {
    const f = folderBox(w, h), slot = Math.max(0, FOLDER_SLOT[j]), c = slot % 3, r = Math.floor(slot / 3);
    return { x: f.x + f.cell / 2 + c * (f.cell + f.gap), y: f.y + f.head + f.cell / 2 + r * (f.cell + f.gap), s: f.cell / 230, r: 0, ry: 0, o: FOLDER_SLOT[j] < 0 ? 0 : 1 };
  };
  const inkAt = (q, i, n) => .18 + .82 * clamp((q * (n + 2) - i) / 2);
  const bannerRect = (p, w, h) => {
    const u = unitWH(w, h), t = easeInOut(seg(p, 0, .5));
    const cw = Math.min(390 * u, w * .66), ch = cw * (460 / 390);
    const a = { x: w * .03, y: h * .72, w: w * .94, h: h * .9 };
    const b = { x: w / 2 - cw / 2, y: h * .53 - ch / 2, w: cw, h: ch };
    return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), w: lerp(a.w, b.w, t), h: lerp(a.h, b.h, t), rad: lerp(18, 16, t) };
  };
  const wallPose = (k, w, h) => {
    const u = unitWH(w, h), cols = w < 768 ? 3 : 5, c = k % cols, r = Math.floor(k / cols);
    const pitch = w < 768 ? w * .33 : 246 * u;
    return { x: w / 2 + (c - (cols - 1) / 2) * pitch, y: h * [.2, .53, .86][r] };
  };
  function stepBalls(bs, W, H, dt, g = 2600) {
    for (const b of bs) {
      b.vy += g * dt; b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.y + b.r > H) { b.y = H - b.r; b.vy = -b.vy * .28; b.vx *= .92; if (Math.abs(b.vy) < 30) b.vy = 0; }
      if (b.x - b.r < 0) { b.x = b.r; b.vx = Math.abs(b.vx) * .4; }
      if (b.x + b.r > W) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * .4; }
      b.a += (b.vx * dt * 180) / (Math.PI * b.r);
    }
    for (let i = 0; i < bs.length; i++) for (let j = i + 1; j < bs.length; j++) {
      const p = bs[i], q = bs[j], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || .001, min = p.r + q.r;
      if (d >= min) continue;
      const nx = dx / d, ny = dy / d, push = (min - d) / 2;
      p.x -= nx * push; p.y -= ny * push; q.x += nx * push; q.y += ny * push;
      const rel = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
      if (rel < 0) { const imp = (-(1.25) * rel) / 2; p.vx -= imp * nx; p.vy -= imp * ny; q.vx += imp * nx; q.vy += imp * ny; }
    }
  }
  const settled = bs => bs.every(b => Math.abs(b.vx) < 6 && Math.abs(b.vy) < 6);

  /* ── words: wrap every word of [data-words] in a .dk-w span ── */
  $$('[data-words]').forEach(el => {
    let i = +(el.dataset.words || 0);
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
      } else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c);
    });
    walk(el);
  });

  /* ── the stage-2 paragraph inks word by word ── */
  $$('.dk-ink').forEach(p => {
    const walk = node => [...node.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const frag = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(tok => {
          if (!tok) return;
          if (!tok.trim()) { frag.appendChild(document.createTextNode(' ')); return; }
          const s = document.createElement('span'); s.className = 'dk-sw'; s.textContent = tok; frag.appendChild(s);
        });
        c.replaceWith(frag);
      } else if (c.nodeType === 1 && !c.classList.contains('dk-sw') && !c.classList.contains('dk-chip') && c.tagName !== 'BR') walk(c);
    });
    walk(p);
  });

  /* ── refs ── */
  const s1 = $('#s1'), pin1 = s1 && s1.querySelector('.dk-pin');
  const heroText = $('#dkHero'), heroFoot = $('#dkHeroFoot'), showText = $('#dkShow');
  const deck = $$('#deck1 .dk-card');
  const s2 = $('#s2'), pin2 = s2 && s2.querySelector('.dk-pin');
  const whether = $('#dkWhether'), folder = $('#dkFolder'), vision = $('#dkVision');
  const deck2 = $$('#deck2 .dk-card');
  const s3 = $('#s3'), pin3 = s3 && s3.querySelector('.dk-pin');
  const banner = $('#dkBanner'), lead = $('#dkLead'), wall = $$('.dk-wall');
  const bands = $('#dkBands'), bandA = $('#bandA'), bandB = $('#bandB');
  const lime = $('#dkLime'), limeTrack = $('#dkTrack'), pile = $('#dkPile'), balls = $$('#dkPile .dk-ball');

  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = mq.matches;
  root.classList.toggle('dk-reduce', reduced);
  root.classList.add('dk-ready');
  const t0 = performance.now();
  let raf = 0, lastT = t0;

  const sim = { on: false, bs: [], W: 0, H: 0, started: false };
  const startPile = () => {
    if (!pile || sim.started) return;
    sim.started = true; sim.W = pile.clientWidth; sim.H = pile.clientHeight;
    const r = sim.W < 500 ? 22 : 34;
    balls.forEach(b => { b.style.width = b.style.height = 2 * r + 'px'; });
    sim.bs = balls.map((_, i) => ({ x: r + sim.W * .04 + ((i * .618 * sim.W * .9) % (sim.W * .9)), y: -60 - i * 60 - (i % 3) * 30,
      vx: (i % 2 ? 1 : -1) * (40 + (i * 37) % 90), vy: 0, a: (i * 47) % 360, r }));
    if (reduced) { for (let k = 0; k < 900; k++) stepBalls(sim.bs, sim.W, sim.H, 1 / 120); } else sim.on = true;
  };
  const drawPile = () => sim.bs.forEach((b, i) => {
    balls[i].style.transform = `translate3d(${(b.x - b.r).toFixed(1)}px,${(b.y - b.r).toFixed(1)}px,0) rotate(${b.a.toFixed(1)}deg)`;
  });

  const setPose = (el, p, bw, bh) => {
    el.style.transform = `translate3d(${(p.x - bw / 2).toFixed(1)}px,${(p.y - bh / 2).toFixed(1)}px,0) perspective(1400px) rotateY(${p.ry.toFixed(2)}deg) rotate(${p.r.toFixed(2)}deg) scale(${p.s.toFixed(4)})`;
    el.style.opacity = p.o.toFixed(3);
  };
  const flag = (el, c, on) => el && el.classList.toggle(c, on);
  const hh = () => parseFloat(getComputedStyle(root).getPropertyValue('--hh')) || 60;
  const progress = (stage, pinH) => clamp(-(stage.getBoundingClientRect().top - hh()) / Math.max(1, stage.offsetHeight - pinH));

  function frame(now) {
    raf = 0;
    const dt = Math.min(.05, (now - lastT) / 1000); lastT = now;
    const t = reduced ? 99 : (now - t0) / 1000;
    const w = document.documentElement.clientWidth;
    let again = false;

    /* stage 1: hero fan → stack → staircase */
    if (s1) {
      const h = pin1.clientHeight, p = progress(s1, h), n = deck.length;
      const fanIn = easeInOut(seg(t, 1.35, 2.35));
      const k1 = easeInOut(seg(p, .06, .28));
      const fanAmt = fanIn * (1 - k1);
      const cy = lerp(h * (w < 768 ? .56 : .62), h * .8, easeInOut(seg(p, .1, .34)));
      const m2 = easeInOut(seg(p, .34, .46));
      const s0 = stairPose(0, w, h);
      const cx = lerp(w / 2, s0.x, m2), cyy = lerp(cy, s0.y, m2);
      const rise = easeOut(seg(t, .35, 1.25));
      for (let i = 0; i < n; i++) {
        let pose = mix(stackPose(i, n, cx, cyy, w, h), fanPose(i, n, w, h), fanAmt);
        const ti = easeInOut(seg(p, .44 + i * .02, .62 + i * .02));
        if (ti > 0) pose = mix(pose, stairPose(i, w, h), ti);
        if (i === n - 1 && t < 1.6) pose = { ...pose, y: lerp(h + 260, pose.y, rise), r: lerp(-32, pose.r, easeInOut(seg(t, .6, 1.6))), ry: lerp(0, pose.ry, rise) };
        else if (i < n - 1) pose.o = seg(t, .95, 1.15);
        setPose(deck[i], pose, 260, 282);
      }
      if (heroFoot) {
        const f = fanPose(0, n, w, h);
        heroFoot.style.top = (fanPose(Math.floor(n / 2), n, w, h).y + 141 * f.s + 22 - heroText.offsetTop).toFixed(1) + 'px';
        heroFoot.style.opacity = (1 - seg(p, .03, .12)).toFixed(3);
        heroFoot.style.visibility = p > .13 ? 'hidden' : 'visible';
      }
      const a = easeInOut(seg(p, .04, .3));
      heroText.style.transform = `translate3d(0,${(-a * h * .42).toFixed(1)}px,0)`;
      heroText.style.opacity = (1 - seg(p, .2, .34)).toFixed(3);
      heroText.style.visibility = p > .36 ? 'hidden' : 'visible';
      flag(pin1, 'dk-tags1', t > 2.3 && p < .2);
      flag(pin1, 'dk-tags2', p > .68);
      flag(showText, 'dk-in', p > .4);
      showText.style.visibility = p > .3 ? 'visible' : 'hidden';
      if (t < 2.6) again = true;
    }

    /* stage 2: ink → riffle → staircase → Library folder */
    if (s2) {
      const h = pin2.clientHeight, p = progress(s2, h), q = seg(p, 0, .32), u = unitWH(w, h), n = deck2.length;
      const cx = w < 768 ? w * .5 : w * .52, cy = w < 768 ? h * .24 : h * .27;
      for (let j = 0; j < n; j++) {
        const d = j - (n - 1) / 2;
        const lift = Math.max(0, Math.sin(clamp(q * 6 - (n - 1 - j) * .7, 0, 1) * Math.PI));
        let pose = { x: cx + d * 7 * u + lift * 40 * u * (j % 2 ? 1 : -1), y: cy - d * 3 * u - lift * 70 * u, s: (w < 768 ? .58 : .95) * u,
          r: d * 5 + Math.sin(q * 7 + j) * 5 + lift * 12, ry: -6, o: j === 1 ? 0 : 1 };
        const tj = easeInOut(seg(p, .34 + j * .015, .52 + j * .015));
        if (tj > 0) pose = mix(pose, stair2Pose(j, w, h), tj);
        if (j === 1) pose.o = seg(p, .36, .46) * (1 - seg(p, .58, .66));
        const order = Math.max(0, FOLDER_SLOT[j]);
        const fj = easeInOut(seg(p, .6 + order * .015, .78 + order * .015));
        if (fj > 0 && j !== 1) pose = mix(pose, folderPose(j, w, h), fj);
        setPose(deck2[j], pose, 230, j === 1 ? 280 : 230);
      }
      const words = pin2.querySelectorAll('.dk-sw');
      words.forEach((el, i) => { el.style.opacity = inkAt(reduced ? 1 : q, i, words.length).toFixed(3); });
      const a = seg(p, .3, .4);
      whether.style.opacity = (1 - a).toFixed(3);
      whether.style.transform = `translate3d(0,${(-a * 60).toFixed(1)}px,0)`;
      whether.style.visibility = p > .42 ? 'hidden' : 'visible';
      const f = folderBox(w, h), fa = easeOut(seg(p, .6, .74));
      Object.assign(folder.style, { left: f.x.toFixed(1) + 'px', top: f.y.toFixed(1) + 'px', width: f.w.toFixed(1) + 'px',
        height: (f.head + 2 * f.cell + f.gap + (w < 768 ? 10 : 28 * u)).toFixed(1) + 'px', opacity: fa.toFixed(3),
        transform: `translate3d(0,${((1 - fa) * 40).toFixed(1)}px,0)` });
      flag(vision, 'dk-in', p > .66);
      vision.style.visibility = p > .5 ? 'visible' : 'hidden';
      flag(pin2, 'dk-doodled', p > .7);
    }

    /* stage 3: banner shrinks into the centre of a wall */
    if (s3) {
      const h = pin3.clientHeight, p = progress(s3, h), b = bannerRect(p, w, h);
      Object.assign(banner.style, { left: b.x.toFixed(1) + 'px', top: b.y.toFixed(1) + 'px', width: b.w.toFixed(1) + 'px', height: b.h.toFixed(1) + 'px', borderRadius: b.rad.toFixed(1) + 'px' });
      flag(pin3, 'dk-card-on', p > .52);
      lead.style.transform = `translate3d(-50%,${(-seg(p, 0, .4) * h * .4).toFixed(1)}px,0)`;
      lead.style.opacity = (1 - seg(p, .12, .32)).toFixed(3);
      const u = unitWH(w, h), tw = w < 768 ? w * .27 : 195 * u, th = tw * (210 / 195);
      wall.forEach((el, k) => {
        const wp = wallPose(k < 7 ? k : k + 1, w, h);      // slot 7 is the banner's
        const cols = w < 768 ? 3 : 5;
        const a2 = easeOut(seg(p, .35 + (k % cols) * .03, .55 + (k % cols) * .03));
        const dx = (wp.x - w / 2) * (1 - a2) * .5, dy = (wp.y - h * .53) * (1 - a2) * .5;
        el.style.width = tw.toFixed(1) + 'px'; el.style.height = th.toFixed(1) + 'px';
        el.style.transform = `translate3d(${(wp.x - tw / 2 + dx).toFixed(1)}px,${(wp.y - th / 2 + dy).toFixed(1)}px,0) scale(${(.7 + .3 * a2).toFixed(3)})`;
        el.style.opacity = a2.toFixed(3);
      });
    }

    /* bands drift apart with scroll */
    if (bands) {
      const r = bands.getBoundingClientRect(), vh = innerHeight, pr = clamp((vh - r.top) / (vh + r.height)), u = unit(w);
      bandA.style.transform = `translate3d(${(40 * u - pr * 420 * u).toFixed(1)}px,0,0)`;
      bandB.style.transform = `translate3d(${(-380 * u + pr * 420 * u).toFixed(1)}px,0,0)`;
    }

    /* sindoor band: marquee tied to scroll only (never moves on its own); makhana fall once in view */
    if (lime) {
      const r = lime.getBoundingClientRect(), vh = innerHeight;
      const half = limeTrack.scrollWidth / 2 || 1;
      const x = ((scrollY * .6) % half + half) % half;
      limeTrack.style.transform = `translate3d(${(-x).toFixed(1)}px,0,0)`;
      if (r.top < vh * .7 && r.bottom > 0) startPile();
    }
    if (sim.on) {
      for (let k = 0; k < 4; k++) stepBalls(sim.bs, sim.W, sim.H, dt / 4);
      if (settled(sim.bs) && sim.bs.every(b => b.y > 0)) sim.on = false; else again = true;
    }
    if (sim.started) drawPile();

    if (again) raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  kick();

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('dk-in'); }),
    { rootMargin: '0px 0px -12% 0px', threshold: .12 });
  $$('[data-rv]').forEach(el => io.observe(el));

  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', () => {
    if (pile && sim.started) { sim.W = pile.clientWidth; sim.H = pile.clientHeight; sim.on = true; }
    kick();
  });
  mq.addEventListener('change', () => { reduced = mq.matches; root.classList.toggle('dk-reduce', reduced); kick(); });
  setTimeout(() => heroText && heroText.classList.add('dk-in'), reduced ? 0 : 150);
})();
