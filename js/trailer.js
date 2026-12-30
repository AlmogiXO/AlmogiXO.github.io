/* The trailer: a scripted desktop, drawn from real captures of the app.
   Everything is a function of the time t (seconds), so chapters can jump anywhere. */
window.makeTrailer = function (root, opts) {
  const $ = q => root.querySelector(q), screen = $('.screen'), cam = $('.cam'), walls = $('.walls'), win = $('.twin'), cv = $('canvas'), g = cv.getContext('2d'), cur = $('.cur'), rip = $('.rip'), btn = $('.tplay'), chapters = [...root.querySelectorAll('.chap')];
  const M = opts.map, END = 23.4, WW = .66, ASP = 1440 / 902;                 // WW: window width as a share of the desktop
  const mid = r => [r[0] + r[2] / 2, r[1] + r[3] / 2];
  const P = { nav: mid(M.navThemes), dash: mid(M.navDash), search: [M.search[0] + M.search[2] * .35, mid(M.search)[1]], apply: mid(M.apply), start: mid(M.start), bar: [.36, .022] };

  /* ---- timeline ---- */
  const CH = [0, 5.75, 8.7, 16.6];
  const CLICKS = [[2.1, 'nav'], [3.35, 'search'], [5.75, 'apply'], [7.8, 'dash'], [17.5, 'start']];
  const WALL = [[0, 0], [9.5, 1], [11.3, 2], [13.1, 3], [14.8, 4], [22.9, 0]];
  const io = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, k) => a + (b - a) * k;
  const track = (t, ks) => { if (t <= ks[0][0]) return ks[0][1]; for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) { const k = io((t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0])), a = ks[i - 1][1], b = ks[i][1]; return Array.isArray(a) ? a.map((v, j) => mix(v, b[j], k)) : mix(a, b, k); } return ks[ks.length - 1][1]; };
  const HOME = [.17, .115];
  const POS = [[8.9, HOME], [10.3, [.035, .19]], [12.2, [.30, .06]], [14.1, [.27, .22]], [15.9, HOME]];
  const ZOOM = [[2.5, 1], [3.5, 1.38], [6.1, 1.38], [7.2, 1], [17.6, 1], [18.9, 1.45], [21.6, 1.45], [22.7, 1]];
  const FOCUS = [[0, [.33, .42]], [2.4, [.28, .45]], [3.5, [.32, .58]], [6.1, [.33, .6]], [7.4, [.3, .4]], [9, [.42, .35]], [16, [.42, .38]], [18.9, [.45, .37]], [23, [.45, .37]]];
  /* phones: the screen is tall, so the camera moves in on whatever the cursor is doing */
  const ZOOM_P = [[1, 1], [1.95, 1.6], [2.5, 1.6], [3.4, 2.05], [6.1, 2.05], [7.3, 1.35], [8, 1.35], [9, 1], [16.4, 1], [17.4, 1.75], [21.6, 1.75], [22.7, 1]];
  const FOCUS_P = [[1, [.33, .42]], [1.95, [.22, .42]], [2.5, [.22, .45]], [3.4, [.33, .59]], [6.1, [.33, .59]], [7.3, [.29, .4]], [8, [.29, .4]], [9, [.42, .35]], [16.2, [.42, .38]], [17.4, [.315, .42]], [23, [.315, .42]]];
  // cursor stops, in window coordinates; it rests between a stop's arrival and the next departure
  const STOPS = [[.9, [1.1, 1.05]], [1.95, P.nav], [2.35, P.nav], [3.2, P.search], [4.75, P.search], [5.6, P.apply], [6.7, P.apply], [7.65, P.dash], [8, P.dash], [8.7, P.bar], [16.1, P.bar], [17.3, P.start], [18.4, P.start], [19.3, [.62, .8]], [23.4, [.62, .8]]];
  const shotAt = t => t < 2.15 ? 'a1' : t < 3.8 ? 'a2' : t < 4.1 ? 'a3' : t < 4.45 ? 'a4' : t < 5.8 ? 'a5' : t < 7.85 ? 'g1' : t < 17.55 ? 'g2' : 'g3';

  /* ---- images ---- */
  const im = {}; let ready = false;
  const load = (k, src) => new Promise(r => { const i = new Image(); i.onload = i.onerror = () => { im[k] = i; r(); }; i.src = src; });
  const wallEls = opts.walls.map((src, i) => { const e = new Image(); e.alt = ''; e.decoding = 'async'; if (i < 1) e.src = src; else setTimeout(() => e.src = src, 300); walls.append(e); return e; });
  cv.width = 1440; cv.height = 902; g.imageSmoothingQuality = 'high';

  /* ---- drawing ---- */
  let drawn = '';
  function paint(t) {
    const s = shotAt(t), A = 5.8, reveal = t >= A && t < A + 1.15, run = s === 'g3', f = run ? Math.min(11, Math.floor((t - 17.55) / M.step)) : 0, key = reveal ? 'r' + t : s + f;
    if (key === drawn || !im[s] || !im[s].width) return; drawn = key; const w = cv.width, h = cv.height; g.clearRect(0, 0, w, h);
    if (reveal) {
      const k = 1 - Math.pow(1 - (t - A) / 1.15, 2.4), r = k * Math.hypot(w, h) * .92, x = P.apply[0] * w, y = P.apply[1] * h;
      g.save(); g.beginPath(); g.rect(0, 0, w, h); g.moveTo(x + r, y); g.arc(x, y, r, 0, Math.PI * 2, true); g.closePath(); g.clip('evenodd'); g.drawImage(im.a5, 0, 0, w, h); g.restore();
      g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); g.drawImage(im.g1, 0, 0, w, h); g.restore();
      for (const [lw, a] of [[46, .10], [20, .18], [4, .8]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.lineWidth = lw; g.strokeStyle = `rgba(255,255,255,${a * (1 - k)})`; g.stroke(); }
      return;
    }
    g.drawImage(im[s], 0, 0, w, h);
    if (run && im.run && im.run.width) { const [x, y, bw, bh] = M.box; g.clearRect(x, y, bw, bh); g.drawImage(im.run, f % 4 * bw, Math.floor(f / 4) * bh, bw, bh, x, y, bw, bh); }
  }
  let sw = 0, sh = 0, dw = 0, dh = 0;
  function measure() { sw = screen.clientWidth; sh = screen.clientHeight; dw = Math.max(sw, sh * 1.6); dh = dw / 1.6; cam.style.width = dw + 'px'; cam.style.height = dh + 'px'; cam.style.setProperty('--u', dw / 100 + 'px'); win.style.width = dw * WW + 'px'; }
  function show(t) {
    paint(t);
    const p = track(t, POS), ww = dw * WW, wh = ww / ASP, wx = p[0] * dw, wy = p[1] * dh, inn = io(clamp((t - .15) / .8)), out = io(clamp((t - 22.6) / .6)), op = inn * (1 - out);
    const held = t > 8.75 && t < 16.05;
    win.style.opacity = op; win.style.transform = `translate(${wx}px,${wy}px) scale(${mix(.94, 1, inn) * mix(1, .97, out)})`;
    const gl = clamp((t - 5.8) / .9); win.style.setProperty('--b', mix(24, 13, gl) + 'px'); win.style.setProperty('--l', mix(1, .8, gl)); win.classList.toggle('held', held);
    /* wallpapers: cross-fade with a slow settle */
    let wi = 0; while (wi + 1 < WALL.length && t >= WALL[wi + 1][0]) wi++;
    const now = WALL[wi][1], prev = wi ? WALL[wi - 1][1] : -1, k = wi ? clamp((t - WALL[wi][0]) / .75) : 1;
    wallEls.forEach((e, i) => { const on = i === now, was = i === prev && k < 1; e.style.opacity = on ? io(k) : was ? 1 : 0; e.style.zIndex = on ? 2 : 1; if (on) e.style.transform = `scale(${1 + .07 * Math.pow(1 - k, 2)})`; });
    /* cursor */
    let i = 1; while (i < STOPS.length - 1 && t > STOPS[i][0]) i++;
    const a = STOPS[i - 1], b = STOPS[i], q = io(clamp((t - a[0]) / (b[0] - a[0]))), bow = Math.sin(q * Math.PI) * .035 * (a[1] === b[1] ? 0 : 1);
    const cx = wx + (mix(a[1][0], b[1][0], q) + bow) * ww, cy = wy + (mix(a[1][1], b[1][1], q) - bow) * wh;
    const last = CLICKS.filter(c => t >= c[0] - .07).pop(), dt = last ? t - last[0] : 9, down = (dt < .1) || held;
    cur.style.opacity = clamp((t - .9) / .25) * (1 - out); cur.style.transform = `translate(${cx}px,${cy}px) scale(${down ? .84 : 1})`;
    const rk = clamp(dt / .55); if (last && dt >= 0 && rk < 1) { const c = P[last[1]]; rip.style.opacity = 1 - rk; rip.style.transform = `translate(${wx + c[0] * ww}px,${wy + c[1] * wh}px) scale(${mix(.2, 1, 1 - Math.pow(1 - rk, 3))})`; } else rip.style.opacity = 0;
    /* camera */
    const tall = dw > sw * 1.3, z = track(t, tall ? ZOOM_P : ZOOM), fo = track(t, tall ? FOCUS_P : FOCUS), fx = (wx + fo[0] * ww) * z, fy = (wy + fo[1] * wh) * z;
    cam.style.transform = `translate(${clamp(sw / 2 - fx, sw - dw * z, 0)}px,${clamp(sh / 2 - fy, sh - dh * z, 0)}px) scale(${z})`;
    chapters.forEach((c, n) => { const s = CH[n], e = CH[n + 1] || END; c.style.setProperty('--p', clamp((t - s) / (e - s))); c.toggleAttribute('data-on', t >= s && t < e); });
  }

  /* ---- playback ---- */
  let t = 0, playing = false, seen = false, prevT = 0;
  function tick(ms) { if (!playing || !seen) { prevT = 0; return; } if (prevT) t += Math.min(.05, (ms - prevT) / 1000); prevT = ms; if (t >= END) t = 0; show(t); requestAnimationFrame(tick); }
  const kick = () => { prevT = 0; if (playing && seen && ready) requestAnimationFrame(tick); };
  function set(on) { const was = playing; playing = on; root.toggleAttribute('data-playing', on); if (opts.label) btn.setAttribute('aria-label', opts.label(on)); if (on && !was) kick(); }
  btn.onclick = () => set(!playing);
  chapters.forEach((c, n) => c.onclick = () => { t = CH[n] + .01; show(t); set(true); });
  new ResizeObserver(() => { measure(); show(t); }).observe(screen);
  new IntersectionObserver(e => { const was = seen; seen = e[e.length - 1].isIntersecting; /* the last report is the current one */ if (seen && !was) kick(); }, { threshold: .15 }).observe(screen);
  const names = ['a1', 'a2', 'a3', 'a4', 'a5', 'g1', 'g2', 'g3', 'run'], calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  measure();
  load('a1', opts.dir + 'a1.webp').then(() => { drawn = ''; show(t); return Promise.all(names.slice(1).map(n => load(n, opts.dir + n + '.webp'))); }).then(() => { ready = true; if (calm) t = 12.6; drawn = ''; show(t); kick(); });
  set(!calm);
  return { play() { t = 0; show(0); set(true); }, relabel() { set(playing); }, seek(v) { t = v; set(false); show(t); } };
};

/* Fills an empty <div class="trailer"> with the monitor, the buttons and the trailer itself. Used by the clicker page and the software page. */
window.trailerIn = function (root) {
  const { S, t, el, wall, base, onLang } = window.UI;
  const W = {
    play: { he: 'הפעלת הטריילר', en: 'Play the trailer' }, pause: { he: 'השהיית הטריילר', en: 'Pause the trailer' },
    about: { he: 'הדגמה: סמן העכבר בוחר את הערכה Liquid Glass, החלון הופך לזכוכית שקופה, והרקעים מתחלפים מאחוריו', en: 'Demo: the cursor picks the Liquid Glass theme, the window turns into clear glass, and the wallpapers change behind it' },
    chapters: [{ he: 'מחפשים ערכה', en: 'Find a theme' }, { he: 'החלון הופך לזכוכית', en: 'Watch it turn to glass' }, { he: 'כל רקע נראה דרכו', en: 'See any wallpaper through it' }, { he: 'לוחצים START', en: 'Press START' }]
  };
  root.innerHTML = `<div class="monitor"><div class="screen" dir="ltr" role="img"><div class="cam">
      <div class="walls"></div><div class="twin"><canvas></canvas></div>
      <div class="task"><i></i><i class="on"><img src="${base}img/icon.svg" alt=""></i><i></i><i></i><b class="clock"></b></div>
      <span class="rip"></span><svg class="cur" viewBox="0 0 24 24"><path d="M4 1.5v18.2l4.5-4.2 2.9 6.7 3.3-1.4-2.9-6.6h6.3z" fill="#fff" stroke="#0a0a0a" stroke-width="1.3" stroke-linejoin="round"/></svg>
    </div></div></div>
    <div class="tbar"><button class="tplay" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="pp" d="M8 5v14M16 5v14"/><path class="pl" d="M8 5l11 7-11 7z"/></svg></button></div>`;
  const names = W.chapters.map(() => el('span', {}));
  root.querySelector('.tbar').append(...names.map(n => el('button', { type: 'button', className: 'chap' }, n)));
  const api = makeTrailer(root, {
    dir: base + 'img/trailer/', walls: S.trailer.map(wall), label: on => t(on ? W.pause : W.play),
    map: {"navThemes": [0.0194, 0.4127, 0.1581, 0.0549], "navDash": [0.0194, 0.1283, 0.1581, 0.0549], "search": [0.2031, 0.3416, 0.2344, 0.0449], "apply": [0.2147, 0.8425, 0.0433, 0.0374], "start": [0.2397, 0.2259, 0.1156, 0.1845], "box": [312, 7, 860, 625], "step": 0.566}   // where the buttons sit in the captures
  });
  const face = root.querySelector('.clock'), clock = () => { const d = new Date(); face.textContent = d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0'); }; clock(); setInterval(clock, 20000);
  onLang(() => { names.forEach((n, i) => n.textContent = t(W.chapters[i])); root.querySelector('.screen').setAttribute('aria-label', t(W.about)); api.relabel(); });
  root.api = api;
  return api;
};
