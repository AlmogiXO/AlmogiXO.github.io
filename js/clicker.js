/* The clicker page: trailer, click test, themes, features, questions, download. Texts live in content.js. */
{
  const { S, $, $$, el, t, wall, behind, file, base, onLang, open, pane, zoom, start } = window.UI;
  const W = {
    soon: { he: 'ההורדה תיפתח בקרוב', en: 'Download coming soon' }, get: { he: 'הורדה ל-Windows', en: 'Download for Windows' },
    go: { he: 'קדימה, תמשיכו ללחוץ…', en: 'Go! Keep clicking…' }, auto: { he: 'הקליקר לוחץ. שימו לב לרווחים.', en: 'The clicker is running. Notice how evenly spaced the marks are.' },
    you: { he: n => `${n === 1 ? 'לחיצה אחת' : n + ' לחיצות'} בחמש שניות. עכשיו תנו לקליקר לנסות.`, en: n => `${n} click${n === 1 ? '' : 's'} in five seconds. Now let the clicker try.` },
    app: { he: '125 לחיצות בחמש שניות, אחת בכל 40 אלפיות שנייה. את הקצב קובעים אתם.', en: '125 clicks in five seconds, one every 40 milliseconds. You choose the rate.' },
    wall: { he: 'רקע ', en: 'Wallpaper ' }
  };

  /* ---------- download ---------- */
  function drawDownload() {
    const d = S.download, ready = !!d.url;
    $$('[data-download]').forEach(a => {
      const big = a.classList.contains('big');
      a.textContent = t(ready ? W.get : W.soon);
      if (big) { a.classList.toggle('wait', !ready); if (ready) a.href = d.url; else a.removeAttribute('href'); }
      else a.href = ready ? d.url : '#download';
    });
    /* the button that can do something now is the main one, and it comes first */
    const first = ready ? $('.acts [data-download]') : $('#watch'); $$('.acts .btn').forEach(b => b.classList.toggle('main', b === first)); $('.acts').prepend(first);
    $('#ver').textContent = d.version; $('#size').textContent = d.size; $('#sizeRow').hidden = !d.size; $('#sizeRow').style.display = d.size ? '' : 'none';
  }

  /* ---------- dial drawing ---------- */
  const line = (a, r1, r2, w, col, op) => `<line x1="0" y1="${-r1}" x2="0" y2="${-r2}" transform="rotate(${a})" stroke="${col}" stroke-width="${w}" stroke-opacity="${op}" stroke-linecap="round"/>`;
  const ticks = (r, col, o1, o2) => Array.from({ length: 60 }, (_, i) => i % 5 ? line(i * 6, r, r - 7, 1.6, col, o1) : line(i * 6, r, r - 14, 3.4, col, o2)).join('');
  $('#dialSvg').innerHTML = `<defs><radialGradient id="k" cx=".5" cy=".8" r=".8"><stop offset="0" stop-color="#6ff0c2"/><stop offset=".55" stop-color="#10b981"/><stop offset="1" stop-color="#07694a"/></radialGradient><radialGradient id="g" cx=".5" cy="0" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
    <circle r="198" fill="#08241b"/><circle r="194" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="2"/>${ticks(184, '#fff', .4, .95)}
    <circle r="146" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="28"/><g id="marks"></g>
    <g id="hand"><path d="M0-118V-176" stroke="#facc15" stroke-width="5" stroke-linecap="round"/></g>
    <g class="knob"><circle r="108" cy="6" fill="#000" opacity=".35"/><circle r="106" fill="url(#k)"/><circle r="104.5" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/><ellipse cy="-54" rx="76" ry="44" fill="url(#g)"/>
    <text id="cnt" y="20" text-anchor="middle" font-size="62" font-weight="700" fill="#08241b">0</text></g>`;

  /* ---------- click test: one turn = five seconds ---------- */
  const TURN = 5000, RATE = 25, TOP = 25, dial = $('#dial'), marks = $('#marks'), hand = $('#hand'), cnt = $('#cnt'), auto = $('#auto');
  let mode = 'idle', t0 = 0, n = 0, lockTill = 0, raf = 0, last = null, said = null;
  const mark = ms => marks.insertAdjacentHTML('beforeend', line(ms / TURN * 360, 158, 134, 3, '#facc15', 1));
  function say() { $('#say').textContent = !said ? '' : typeof t(W[said]) === 'function' ? t(W[said])(last) : t(W[said]); }
  function begin(m) { mode = m; t0 = performance.now(); n = 0; marks.innerHTML = ''; cnt.textContent = 0; auto.disabled = true; said = m === 'you' ? 'go' : 'auto'; say(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
  function hit(ms) { n++; mark(ms); cnt.textContent = n; }
  function frame() {
    const ms = performance.now() - t0, end = ms >= TURN;
    if (mode === 'app') { const due = Math.min(RATE * TURN / 1000, Math.floor(ms / (1000 / RATE)) + 1); while (n < due) hit(n * 1000 / RATE); dial.classList.toggle('down', !end && Math.floor(ms / 60) % 2 === 0); }
    hand.setAttribute('transform', `rotate(${end ? 0 : ms / TURN * 360})`);
    if (!end) { raf = requestAnimationFrame(frame); return; }
    const cps = n / (TURN / 1000), who = mode; mode = 'idle'; lockTill = performance.now() + 900; auto.disabled = false; dial.classList.remove('down');
    $(who === 'you' ? '#youN' : '#appN').textContent = cps.toFixed(1); $(who === 'you' ? '#youB' : '#appB').style.width = Math.min(100, cps / TOP * 100) + '%';
    last = n; said = who; say();
  }
  function press() { if (mode === 'app' || performance.now() < lockTill) return; if (mode === 'idle') begin('you'); const ms = performance.now() - t0; if (ms < TURN) hit(ms); }
  dial.addEventListener('pointerdown', e => { if (e.button) return; dial.classList.add('down'); press(); });
  for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) dial.addEventListener(ev, () => mode !== 'app' && dial.classList.remove('down'));
  dial.addEventListener('keydown', e => { if (e.key !== ' ' && e.key !== 'Enter') return; e.preventDefault(); if (!e.repeat) press(); });
  auto.onclick = () => begin('app');

  /* ---------- trailer ---------- */
  const trailer = trailerIn($('#trailer'));
  $('#watch').onclick = () => { $('#trailer').scrollIntoView({ block: 'center' }); trailer.play(); };

  /* ---------- themes ---------- */
  const scene = $('#themeFrame'), keys = Object.keys(S.walls);
  const chips = S.themes.map((th, i) => el('button', { type: 'button', textContent: th.name, lang: 'en', onclick: () => pick(i) }));
  const sw = keys.map((k, i) => { const b = el('button', { type: 'button', onclick: () => paper(k) }); b.style.backgroundImage = `url("${wall(k)}")`; return b; });
  const paper = k => { scene.style.backgroundImage = `url("${wall(k)}")`; sw.forEach((b, i) => b.setAttribute('aria-pressed', keys[i] === k)); };
  let want = 0;
  function pick(i) {
    const th = S.themes[i], pre = new Image(); want = i; chips.forEach((c, k) => c.setAttribute('aria-pressed', k === i));
    pre.onload = () => { if (want !== i) return; const im = $('#themeImg'); im.src = file(th.img); im.alt = th.name; paper(th.wall); }; pre.src = file(th.img);
  }
  $('#chips').append(...chips); $('#swatches').append(...sw); pick(0);

  /* ---------- features, questions ---------- */
  const shot = x => { const b = el('button', { type: 'button', className: 'frame', onclick: () => open(x, [x.img]) }, pane(x.img)); b.setAttribute('aria-label', zoom(x)); b.style.backgroundImage = behind(x.wall); return b; };
  function drawFeats() { $('#feats').replaceChildren(...S.gallery.map(x => el('figure', { className: 'feat ' + (x.size || 'half') }, shot(x), el('figcaption', {}, el('h3', { textContent: t(x.title) }), el('p', { textContent: t(x.text) }))))); }
  function drawFaq() {
    $('#faqs').replaceChildren(...S.faq.map(x => { const m = el('summary', { textContent: t(x.q) }); m.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>'); return el('details', {}, m, el('p', { textContent: t(x.a) })); }));
    sw.forEach((b, i) => b.setAttribute('aria-label', t(W.wall) + (i + 1)));
  }

  onLang(() => { drawDownload(); drawFeats(); drawFaq(); say(); });
  start();
}
