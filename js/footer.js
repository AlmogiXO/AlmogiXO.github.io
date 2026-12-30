/* The name at the bottom of every page, printed in dots. The dots part around the pointer and a click sends a ring through them.
   After "Halftone Wordmark Footer" by @kedhareswer (21st.dev), rewritten without React.
   common.js calls halftone(footer, word) once and paint() when the colours change. The colours are --fbg, --fink and --fwarm in site.css */
window.halftone = (root, word) => {
  const cv = document.createElement('canvas'), ctx = cv.getContext('2d'), FACE = '"IBM Plex Sans Hebrew"', STEP = 1000 / 60, FAR = -1e5;
  const still = matchMedia('(prefers-reduced-motion:reduce)');
  cv.setAttribute('aria-hidden', 'true');
  let w = 0, h = 0, dpr = 1, dots = new Float32Array(0), count = 0, grain = null, ink, warm, bg;   /* per dot: x, y, vx, vy, home x, home y, radius */
  let px = FAR, py = FAR, ring = null, raf = 0, last = 0, seen = false, ready = false;

  const hex = v => { const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(v.trim()); if (!m) return [128, 128, 128]; const s = m[1].length === 3 ? [...m[1]].map(c => c + c).join('') : m[1]; return [0, 2, 4].map(i => parseInt(s.slice(i, i + 2), 16)); };
  const colours = () => { const c = getComputedStyle(root); [bg, ink, warm] = ['--fbg', '--fink', '--fwarm'].map(n => hex(c.getPropertyValue(n))); };
  const rgb = c => `rgb(${c[0]},${c[1]},${c[2]})`;

  /* the word is set once as wide as the page, and every cell gets a dot sized by how much of a letter covers it */
  function layout() {
    w = Math.max(1, root.clientWidth); h = Math.max(1, root.clientHeight); dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    const mask = document.createElement('canvas'); mask.width = w; mask.height = h; const m = mask.getContext('2d', { willReadFrequently: true });
    m.font = `700 100px ${FACE}`; const size = w * 1.01 / m.measureText(word).width * 100;
    m.font = `700 ${size}px ${FACE}`; const b = m.measureText(word);
    m.direction = 'ltr'; m.textAlign = 'left'; m.fillText(word, (w - b.width) / 2, h + b.actualBoundingBoxAscent * .14);
    const img = m.getImageData(0, 0, w, h).data, gap = Math.max(3.4, Math.min(8, w / 230)), out = [];
    for (let y0 = Math.max(0, Math.floor((h - b.actualBoundingBoxAscent) / gap)) * gap; y0 < h; y0 += gap) for (let x0 = 0; x0 < w; x0 += gap) {
      let sum = 0;
      for (let a = 0; a < 9; a++) sum += img[(Math.min(h - 1, y0 + (a / 3 | 0) * gap / 3 + gap / 6 | 0) * w + Math.min(w - 1, x0 + (a % 3 + .5) * gap / 3 | 0)) * 4 + 3];
      const cover = sum / 2295; if (cover > .06) out.push(x0 + gap / 2, y0 + gap / 2, 0, 0, x0 + gap / 2, y0 + gap / 2, Math.sqrt(cover) * gap * .5);
    }
    dots = new Float32Array(out); count = out.length / 7;
  }
  function makeGrain() {
    const g = document.createElement('canvas'); g.width = g.height = 256; const c = g.getContext('2d'), d = c.createImageData(256, 256);
    for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = Math.random() * 255; d.data[i + 3] = Math.random() < .5 ? 0 : 255; }
    c.putImageData(d, 0, 0); grain = ctx.createPattern(g, 'repeat');
  }

  /* one sixtieth of a second: springs pull every dot home, the pointer and the ring push. True while anything moves */
  function step(now) {
    const R = Math.min(80, w * .14), age = ring ? now - ring.t : 1e9, edge = age * .9; let moving = age < 900;
    for (let j = 0; j < count * 7; j += 7) {
      let x = dots[j], y = dots[j + 1], vx = dots[j + 2], vy = dots[j + 3]; const hx = dots[j + 4], hy = dots[j + 5];
      if (age < 900) { const dx = hx - ring.x, dy = hy - ring.y, d = Math.hypot(dx, dy) + .001, band = 1 - Math.abs(d - edge) / 26; if (band > 0) { const f = band * 3.2 * (1 - age / 900) / d; vx += dx * f; vy += dy * f; } }
      const dx = x - px, dy = y - py, d2 = dx * dx + dy * dy;
      if (d2 < R * R) { const d = Math.sqrt(d2) + .001, f = (1 - d / R) * 2.6 / d; vx += dx * f; vy += dy * f; }
      vx = (vx + (hx - x) * .05) * .84; vy = (vy + (hy - y) * .05) * .84; x += vx; y += vy;
      const v = Math.abs(vx) + Math.abs(vy), off = Math.abs(x - hx) + Math.abs(y - hy);
      if (v > .02 || (off > .05 && px === FAR)) moving = true; else if (off <= .05) { x = hx; y = hy; vx = vy = 0; }
      dots[j] = x; dots[j + 1] = y; dots[j + 2] = vx; dots[j + 3] = vy;
    }
    return moving;
  }
  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.fillStyle = rgb(bg); ctx.fillRect(0, 0, w, h);
    const pushed = []; ctx.beginPath();
    for (let j = 0; j < count * 7; j += 7) {
      const x = dots[j], y = dots[j + 1], k = Math.min(1, Math.hypot(x - dots[j + 4], y - dots[j + 5]) / 28);
      if (k > .02) pushed.push(j, k); else { ctx.moveTo(x + dots[j + 6], y); ctx.arc(x, y, dots[j + 6], 0, 6.2832); }
    }
    ctx.fillStyle = rgb(ink); ctx.fill();
    for (let i = 0; i < pushed.length; i += 2) { const j = pushed[i], k = pushed[i + 1]; ctx.fillStyle = rgb(ink.map((c, n) => Math.round(c + (warm[n] - c) * k))); ctx.beginPath(); ctx.arc(dots[j], dots[j + 1], dots[j + 6], 0, 6.2832); ctx.fill(); }
    ctx.globalAlpha = .045; ctx.globalCompositeOperation = 'overlay'; ctx.fillStyle = grain; ctx.fillRect(0, 0, w, h); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  }

  /* the same speed on every screen, and no work at all once the dots are home */
  function loop(now) {
    raf = 0; if (!seen) return; let moving = true, n = 0;
    if (now - last > 200) last = now - STEP;
    while (now - last >= STEP - .5 && n++ < 4) { last += STEP; moving = step(now); }
    if (n) draw();
    if (moving) raf = requestAnimationFrame(loop);
  }
  const wake = () => { if (!raf && seen && ready && !still.matches) raf = requestAnimationFrame(loop); };
  const place = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  const leave = () => { px = py = FAR; wake(); };
  root.addEventListener('pointermove', e => { [px, py] = place(e); wake(); });
  for (const ev of ['pointerleave', 'pointercancel']) root.addEventListener(ev, leave);
  root.addEventListener('pointerdown', e => { if (e.button || e.target.closest('a,button')) return; const [x, y] = place(e); ring = { x, y, t: performance.now() }; wake(); });

  /* nothing is made until the footer is close to the screen */
  const all = () => { if (!ready) return; layout(); draw(); wake(); };
  new IntersectionObserver(async es => {
    seen = es[es.length - 1].isIntersecting; if (!seen) return;
    if (!grain) { makeGrain(); try { await document.fonts.load(`700 100px ${FACE}`, word); } catch (e) {} colours(); ready = true; all(); new ResizeObserver(() => (root.clientWidth !== w || root.clientHeight !== h) && all()).observe(root); }
    wake();
  }, { rootMargin: '300px' }).observe(root);
  return { canvas: cv, paint() { if (ready) { colours(); draw(); } } };
};
