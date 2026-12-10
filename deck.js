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
    if (reduced) { for (let k = 0; k < 900; k++) stepBalls(sim.bs, sim.W, sim.H, 1 / 120); drawPile(); } else sim.on = true;
  };
  const drawPile = () => sim.bs.forEach((b, i) => {
    balls[i].style.transform = `translate3d(${(b.x - b.r).toFixed(1)}px,${(b.y - b.r).toFixed(1)}px,0) rotate(${b.a.toFixed(1)}deg)`;
  });

  /* ── write helpers: skip a style write when nothing changed ── */
  const last = new WeakMap();
  const put = (el, prop, v) => {
    let m = last.get(el); if (!m) last.set(el, m = {});
    if (m[prop] === v) return; m[prop] = v; el.style[prop] = v;
  };
  const setPose = (el, p, bw, bh) => {
    put(el, 'transform', `translate3d(${(p.x - bw / 2).toFixed(1)}px,${(p.y - bh / 2).toFixed(1)}px,0) perspective(1400px) rotateY(${p.ry.toFixed(2)}deg) rotate(${p.r.toFixed(2)}deg) scale(${p.s.toFixed(4)})`);
    put(el, 'opacity', p.o.toFixed(3));
  };
  const flag = (el, c, on) => { if (el && el.classList.contains(c) !== on) el.classList.toggle(c, on); };

  /* ── geometry is measured once (and again on resize / layout change),
        never inside the frame loop, so scrolling never forces a layout ── */
  const G = { w: 0, vh: 0, hh: 60, st: {}, bands: null, lime: null };
  const docTop = el => el.getBoundingClientRect().top + scrollY;
  const inkWords = pin2 ? [...pin2.querySelectorAll('.dk-sw')] : [];
  const bannerImg = banner && banner.querySelector(':scope > img');
  const bannerUI = banner && banner.querySelector('.dk-banner-ui');
  const BANNER_AR = 1340 / 1174;

  function measure() {
    G.w = document.documentElement.clientWidth; G.vh = innerHeight;
    G.hh = parseFloat(getComputedStyle(root).getPropertyValue('--hh')) || 60;
    for (const [k, s, pin] of [['s1', s1, pin1], ['s2', s2, pin2], ['s3', s3, pin3]]) {
      if (s) G.st[k] = { top: docTop(s), height: s.offsetHeight, pinH: pin.clientHeight };
    }
    if (bands) G.bands = { top: docTop(bands), height: bands.offsetHeight };
    if (lime) G.lime = { top: docTop(lime), height: lime.offsetHeight, half: (limeTrack.scrollWidth / 2) || 1 };
    const w = G.w;

    /* stage 1: the hero copy sits under the fanned hand */
    if (s1 && heroFoot) {
      const h = G.st.s1.pinH, n = deck.length, f = fanPose(0, n, w, h);
      heroFoot.style.transform = `translate3d(0,${(fanPose(Math.floor(n / 2), n, w, h).y + 141 * f.s + 22 - heroText.offsetTop).toFixed(1)}px,0)`;   // transform, not top: no layout shift
    }
    /* stage 2: the folder is placed once; only its opacity/transform animate */
    if (s2) {
      const h = G.st.s2.pinH, f = folderBox(w, h), u = unitWH(w, h);
      Object.assign(folder.style, { left: f.x.toFixed(1) + 'px', top: f.y.toFixed(1) + 'px', width: f.w.toFixed(1) + 'px',
        height: (f.head + 2 * f.cell + f.gap + (w < 768 ? 10 : 28 * u)).toFixed(1) + 'px' });
    }
    /* stage 3: the banner is one fixed box covering start and end rects;
       it is cut down with clip-path and the photo is scaled with transform */
    if (s3) {
      const h = G.st.s3.pinH, a = bannerRect(0, w, h), b = bannerRect(1, w, h);
      const U = { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y) };
      U.w = Math.max(a.x + a.w, b.x + b.w) - U.x; U.h = Math.max(a.y + a.h, b.y + b.h) - U.y;
      G.U = U;
      G.imgW = Math.max(a.w, a.h * BANNER_AR); G.imgH = G.imgW / BANNER_AR;
      Object.assign(banner.style, { left: U.x.toFixed(1) + 'px', top: U.y.toFixed(1) + 'px', width: U.w.toFixed(1) + 'px', height: U.h.toFixed(1) + 'px', borderRadius: '0' });
      Object.assign(bannerImg.style, { inset: 'auto', left: '0', top: '0', maxWidth: 'none', maxHeight: 'none', width: G.imgW.toFixed(1) + 'px', height: G.imgH.toFixed(1) + 'px', transformOrigin: '0 0' });
      Object.assign(bannerUI.style, { inset: 'auto', left: (b.x - U.x).toFixed(1) + 'px', top: (b.y - U.y).toFixed(1) + 'px',
        width: b.w.toFixed(1) + 'px', height: b.h.toFixed(1) + 'px', borderRadius: '16px' });
      const u = unitWH(w, h), tw = w < 768 ? w * .27 : 195 * u, th = tw * (210 / 195);
      G.tile = { tw, th };
      wall.forEach(el => { el.style.width = tw.toFixed(1) + 'px'; el.style.height = th.toFixed(1) + 'px'; });
    }
    if (pile && sim.started) { sim.W = pile.clientWidth; sim.H = pile.clientHeight; sim.on = !reduced; }
    last.delete(banner); // force the clip to be rewritten against the new box
    sy = null; kick();
  }

  /* ── smoothing: animations ease toward the scroll position instead of
        jumping with each wheel notch. Native scrolling is untouched. ── */
  let sy = null;
  const near = (g, y) => g && y + G.vh > g.top - G.vh * .25 && y < g.top + g.height + G.vh * .25;
  const prog = (g, y) => clamp((y + G.hh - g.top) / Math.max(1, g.height - g.pinH));

  function frame(now) {
    raf = 0;
    const dt = Math.min(.05, (now - lastT) / 1000); lastT = now;
    const t = reduced ? 99 : (now - t0) / 1000;
    const w = G.w, target = scrollY;
    let again = false;

    if (sy === null || reduced || Math.abs(target - sy) > G.vh * 2.5) sy = target;     // first frame / big jumps: no slow sweep
    else {
      sy += (target - sy) * (1 - Math.exp(-dt * 11));
      if (Math.abs(target - sy) < .25) sy = target; else again = true;
    }
    const y = sy;

    /* stage 1: hero fan → stack → staircase */
    if (s1 && (near(G.st.s1, y) || t < 2.6)) {
      const g = G.st.s1, h = g.pinH, p = prog(g, y), n = deck.length;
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
        put(heroFoot, 'opacity', (1 - seg(p, .03, .12)).toFixed(3));
        put(heroFoot, 'visibility', p > .13 ? 'hidden' : 'visible');
      }
      const a = easeInOut(seg(p, .04, .3));
      put(heroText, 'transform', `translate3d(0,${(-a * h * .42).toFixed(1)}px,0)`);
      put(heroText, 'opacity', (1 - seg(p, .2, .34)).toFixed(3));
      put(heroText, 'visibility', p > .36 ? 'hidden' : 'visible');
      flag(pin1, 'dk-tags1', t > 2.3 && p < .2);
      flag(pin1, 'dk-tags2', p > .68);
      flag(showText, 'dk-in', p > .4);
      put(showText, 'visibility', p > .3 ? 'visible' : 'hidden');
      if (t < 2.6) again = true;
    }

    /* stage 2: ink → riffle → staircase → Library folder */
    if (s2 && near(G.st.s2, y)) {
      const g = G.st.s2, h = g.pinH, p = prog(g, y), q = seg(p, 0, .32), u = unitWH(w, h), n = deck2.length;
      const cx = w < 768 ? w * .5 : w * .52, cy = w < 768 ? h * .24 : h * .27;
      for (let j = 0; j < n; j++) {
        const d = j - (n - 1) / 2;
        // the stack the section opens on
        const stack = { x: cx + d * 7 * u, y: cy - d * 3 * u, s: (w < 768 ? .58 : .95) * u, r: d * 5, ry: -6, o: j === 1 ? 0 : 1 };
        // scrolling deals the six photo cards out sideways into a wide, gently arched row
        const k = j === 0 ? 0 : j - 1;                       // 0…5 across, skipping the info card (j = 1)
        const f = k / 5 - .5;                                 // −0.5 … 0.5
        const span = w < 768 ? w * .84 : Math.min(w * .8, 1500 * u);
        const spread = easeInOut(seg(p, .02, .22));
        const wave = Math.sin(q * Math.PI * 2 - k * .9) * (w < 768 ? 6 : 12) * u * spread;
        const row = w < 768
          // phone: two rows of three, bigger cards, filling the empty space above the text
          ? { x: w / 2 + ((k % 3) - 1) * w * .31, y: h * (k < 3 ? .15 : .36) + ((k % 3) === 1 ? -10 : 6) * u + wave,
              s: .72 * u, r: ((k % 3) - 1) * 6 + (k < 3 ? -2 : 2), ry: -((k % 3) - 1) * 10, o: j === 1 ? 0 : 1 }
          // wider screens: one wide, gently arched row
          : { x: w / 2 + f * span, y: cy + f * f * 110 * u + wave, s: .92 * u, r: f * 12, ry: -f * 14, o: j === 1 ? 0 : 1 };
        let pose = mix(stack, row, spread);
        const tj = easeInOut(seg(p, .34 + j * .015, .52 + j * .015));
        if (tj > 0) pose = mix(pose, stair2Pose(j, w, h), tj);
        if (j === 1) pose.o = seg(p, .36, .46) * (1 - seg(p, .58, .66));
        const order = Math.max(0, FOLDER_SLOT[j]);
        const fj = easeInOut(seg(p, .6 + order * .015, .78 + order * .015));
        if (fj > 0 && j !== 1) pose = mix(pose, folderPose(j, w, h), fj);
        setPose(deck2[j], pose, 230, j === 1 ? 280 : 230);
      }
      const nw = inkWords.length;
      inkWords.forEach((el, i) => put(el, 'opacity', inkAt(reduced ? 1 : q, i, nw).toFixed(2)));
      const a = seg(p, .3, .4);
      put(whether, 'opacity', (1 - a).toFixed(3));
      put(whether, 'transform', `translate3d(0,${(-a * 60).toFixed(1)}px,0)`);
      put(whether, 'visibility', p > .42 ? 'hidden' : 'visible');
      const fa = easeOut(seg(p, .6, .74));
      put(folder, 'opacity', fa.toFixed(3));
      put(folder, 'transform', `translate3d(0,${((1 - fa) * 40).toFixed(1)}px,0)`);
      flag(vision, 'dk-in', p > .66);
      put(vision, 'visibility', p > .5 ? 'visible' : 'hidden');
      flag(pin2, 'dk-doodled', p > .7);
    }

    /* stage 3: banner shrinks into the centre of a wall (clip + transform only) */
    if (s3 && G.U && near(G.st.s3, y)) {
      const g = G.st.s3, h = g.pinH, p = prog(g, y), b = bannerRect(p, w, h), U = G.U;
      const top = b.y - U.y, left = b.x - U.x, right = U.x + U.w - (b.x + b.w), bottom = U.y + U.h - (b.y + b.h);
      put(banner, 'clipPath', `inset(${top.toFixed(1)}px ${right.toFixed(1)}px ${bottom.toFixed(1)}px ${left.toFixed(1)}px round ${b.rad.toFixed(1)}px)`);
      const cover = Math.max(b.w, b.h * BANNER_AR) / G.imgW;
      const ix = left + b.w / 2 - G.imgW * cover / 2, iy = top + b.h / 2 - G.imgH * cover / 2;
      put(bannerImg, 'transform', `translate3d(${ix.toFixed(1)}px,${iy.toFixed(1)}px,0) scale(${cover.toFixed(4)})`);
      flag(pin3, 'dk-card-on', p > .52);
      put(lead, 'transform', `translate3d(-50%,${(-seg(p, 0, .4) * h * .4).toFixed(1)}px,0)`);
      put(lead, 'opacity', (1 - seg(p, .12, .32)).toFixed(3));
      const { tw, th } = G.tile, cols = w < 768 ? 3 : 5;
      wall.forEach((el, k) => {
        const wp = wallPose(k < 7 ? k : k + 1, w, h);      // slot 7 is the banner's
        const a2 = easeOut(seg(p, .35 + (k % cols) * .03, .55 + (k % cols) * .03));
        const dx = (wp.x - w / 2) * (1 - a2) * .5, dy = (wp.y - h * .53) * (1 - a2) * .5;
        put(el, 'transform', `translate3d(${(wp.x - tw / 2 + dx).toFixed(1)}px,${(wp.y - th / 2 + dy).toFixed(1)}px,0) scale(${(.7 + .3 * a2).toFixed(3)})`);
        put(el, 'opacity', a2.toFixed(3));
      });
    }

    /* bands drift apart with scroll */
    if (bands && near(G.bands, y)) {
      const g = G.bands, pr = clamp((y + G.vh - g.top) / (G.vh + g.height)), u = unit(w);
      put(bandA, 'transform', `translate3d(${(40 * u - pr * 420 * u).toFixed(1)}px,0,0)`);
      put(bandB, 'transform', `translate3d(${(-380 * u + pr * 420 * u).toFixed(1)}px,0,0)`);
    }

    /* sindoor band: marquee tied to scroll; makhana fall once in view */
    if (lime && near(G.lime, y)) {
      const half = G.lime.half, x = ((y * .6) % half + half) % half;
      put(limeTrack, 'transform', `translate3d(${(-x).toFixed(1)}px,0,0)`);
      if (G.lime.top - y < G.vh * .7) startPile();
    }
    if (sim.on) {
      for (let k = 0; k < 4; k++) stepBalls(sim.bs, sim.W, sim.H, dt / 4);
      drawPile();
      if (settled(sim.bs) && sim.bs.every(b => b.y > 0)) sim.on = false; else again = true;
    }

    if (again) raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('dk-in'); }),
    { rootMargin: '0px 0px -12% 0px', threshold: .12 });
  $$('[data-rv]').forEach(el => io.observe(el));

  /* re-measure when the page size changes (resize, fonts, images arriving) */
  let mt = 0;
  const remeasure = () => { cancelAnimationFrame(mt); mt = requestAnimationFrame(measure); };
  new ResizeObserver(remeasure).observe(document.body);
  addEventListener('resize', remeasure);
  if (document.fonts) document.fonts.ready.then(remeasure);
  measure();
  addEventListener('scroll', kick, { passive: true });
  mq.addEventListener('change', () => { reduced = mq.matches; root.classList.toggle('dk-reduce', reduced); kick(); });
  setTimeout(() => heroText && heroText.classList.add('dk-in'), reduced ? 0 : 150);
})();
