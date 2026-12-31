/* One 3D work on its own page: turn it around, see its mesh, look at the pictures. The work is named in <html data-work>. */
{
  const { S, $, el, t, file, link, slug, onLang, photo, start } = window.UI;
  const cat = S.works.find(c => c.id === window.UI.here), i = cat.items.findIndex(w => slug(w) === document.documentElement.dataset.work), w = cat.items[i], next = cat.items[(i + 1) % cat.items.length];
  const W = {
    spin: { he: 'סיבוב הרכב', en: 'Rotate the car' }, hint: { he: 'גררו לסיבוב', en: 'Drag to rotate' }, deg: { he: 'מעלות', en: 'degrees' },
    made: { he: 'מה שיניתי', en: 'What I changed' }, under: { he: 'מתחת לצבע', en: 'Under the paint' }, underTx: { he: 'הזיזו את הקו: מצד אחד המודל מ-Blender כרשת קווים, ומהצד השני הרכב הגמור.', en: 'Move the line to compare the wireframe of the Blender model with the finished car.' },
    mix: { he: 'מעבר בין רשת הקווים לרכב הגמור', en: 'Compare the wireframe with the finished car' }, more: { he: 'מקרוב', en: 'Up close' }, next: { he: 'הרכב הבא', en: 'Next car' }
  };
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ---------- turning ----------
     36 pictures, one every 10 degrees. They are fetched only once someone turns the car, a rough turn first and the rest after */
  const N = 36, box = $('#spin'), cv = el('canvas', { width: 1200, height: 687 }), g = cv.getContext('2d'), bar = el('i', { className: 'load' }), hint = el('button', { type: 'button', className: 'hint' });
  const poster = el('img', { src: file(w.hero), alt: '', width: 1800, height: 1031, draggable: false }), pics = [];
  box.append(poster, cv, bar, hint);
  let at = 0, shown = -1, got = 0, loading = false, raf = 0;
  const wrap = n => ((n % N) + N) % N;
  function draw() {
    const want = wrap(Math.round(at)); let best = -1, far = N;
    for (let k = 0; k < N; k++) if (pics[k]) { const d = Math.min(wrap(k - want), wrap(want - k)); if (d < far) { far = d; best = k; } }
    if (best >= 0 && best !== shown) { shown = best; g.drawImage(pics[best], 0, 0, cv.width, cv.height); box.dataset.on = ''; }
    box.setAttribute('aria-valuenow', want * 10); box.setAttribute('aria-valuetext', `${want * 10} ${t(W.deg)}`);
  }
  function load() {
    if (loading) return; loading = true; box.dataset.loading = '';
    const small = innerWidth <= 680, order = [];
    for (const step of [9, 3, 1]) for (let k = 0; k < N; k += step) if (!order.includes(k)) order.push(k);
    if (small) { cv.width = 800; cv.height = 458; }
    const one = async () => {
      while (order.length) {
        const k = order.shift(), im = new Image(); im.src = file(`${w.spin}/${small ? 's' : 'l'}${String(k).padStart(2, '0')}.webp`);
        try { await im.decode(); pics[k] = im; } catch (e) {}
        box.style.setProperty('--p', ++got / N); draw();
      }
    };
    Promise.all([one(), one(), one(), one(), one(), one()]).then(() => delete box.dataset.loading);
  }
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  const begin = () => { stop(); load(); hint.hidden = true; };
  let id = null, x0 = 0, at0 = 0, lastX = 0, lastT = 0, v = 0;
  const per = () => N / Math.max(420, box.clientWidth);
  box.onpointerdown = e => { if (e.button || e.target === hint) return; begin(); box.focus({ preventScroll: true }); id = e.pointerId; box.setPointerCapture(id); x0 = lastX = e.clientX; at0 = at; lastT = e.timeStamp; v = 0; box.dataset.held = ''; };
  box.onpointermove = e => { if (e.pointerId !== id) return; const dt = e.timeStamp - lastT; if (dt > 0) { v = .6 * v + .4 * (lastX - e.clientX) / dt; lastX = e.clientX; lastT = e.timeStamp; } at = at0 - (e.clientX - x0) * per(); draw(); };
  box.onpointerup = box.onpointercancel = e => {
    if (e.pointerId !== id) return; id = null; delete box.dataset.held;
    if (still || e.type === 'pointercancel' || e.timeStamp - lastT > 80) return;
    let s = v * per(), T = performance.now();                              /* let go while moving: it slows down by itself */
    const glide = n => { const dt = Math.min(40, n - T); T = n; at += s * dt; s *= Math.exp(-dt / 260); draw(); raf = Math.abs(s) > .0015 ? requestAnimationFrame(glide) : 0; }; raf = requestAnimationFrame(glide);
  };
  box.onkeydown = e => { const d = { ArrowLeft: 1, ArrowRight: -1, ArrowUp: 1, ArrowDown: -1, Home: -at }[e.key]; if (d === undefined || e.target !== box) return; e.preventDefault(); begin(); at = Math.round(at + d); draw(); };
  hint.onclick = () => {                                                    /* the button turns it once, for anyone who doesn't drag */
    begin(); box.focus({ preventScroll: true }); const a = at; let T = 0, last = 0;
    const go = n => { if (pics.filter(Boolean).length > 11) T += Math.min(40, n - (last || n)); last = n; const k = Math.min(1, T / 4200); at = a + N * (k < .5 ? 2 * k * k : 1 - 2 * (1 - k) ** 2); draw(); raf = k < 1 ? requestAnimationFrame(go) : 0; }; raf = requestAnimationFrame(go);
  };

  /* ---------- wireframe and finished car ---------- */
  const mix = $('#mix'), range = el('input', { type: 'range', min: 0, max: 100, step: 'any', value: 50 });
  mix.append(el('img', { src: file(w.hero), alt: '', width: 1800, height: 1031, loading: 'lazy' }), el('img', { className: 'wire', src: file(w.wire), alt: '', width: 1800, height: 1031, loading: 'lazy' }), el('i', {}), range);
  range.oninput = () => mix.style.setProperty('--x', range.value + '%');

  onLang(() => {
    $('#name').textContent = w.title; $('#say').textContent = t(w.text);
    box.setAttribute('aria-label', t(W.spin) + ': ' + w.title); hint.textContent = t(W.hint); range.setAttribute('aria-label', t(W.mix)); draw();
    $('#made').replaceChildren(el('h2', { textContent: t(W.made) }), el('ul', {}, w.changes.map(c => el('li', { textContent: t(c) }))));
    $('#under').replaceChildren(el('h2', { textContent: t(W.under) }), el('p', { textContent: t(W.underTx) }));
    $('#close').replaceChildren(el('h2', { textContent: t(W.more) }), el('div', { className: 'strip' }, w.images.slice(1).map(s => photo(w, s))));
    const pic = el('span', { className: 'thumb' }); pic.style.backgroundImage = `url("${file(next.card || next.images[0])}")`;
    $('#next').replaceChildren(el('a', { href: link(next.page) }, pic, el('span', { className: 'nx' }, el('span', { textContent: t(W.next) }), el('b', { textContent: next.title, dir: 'ltr' }))));
  });
  start();
}
