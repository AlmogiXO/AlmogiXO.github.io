/* Page logic. Texts, images and links live in content.js. */
{
  const S = window.SITE, $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
  const el = (tag, props, ...kids) => { const e = document.createElement(tag); for (const k in props) k in e && k !== 'style' ? e[k] = props[k] : e.setAttribute(k, props[k]); e.append(...kids.filter(Boolean)); return e; };
  const root = document.documentElement;
  let lang = 'he', trailer = null;
  const wall = w => S.walls[w] || '', behind = x => x.wall ? `url("${wall(x.wall)}")` : '';
  const t = v => typeof v === 'string' ? v : (v && (v[lang] || v.he || v.en)) || '';
  const W = {
    soon: { he: 'ההורדה תיפתח בקרוב', en: 'Download opens soon' }, get: { he: 'הורדה ל-Windows', en: 'Download for Windows' }, soonTag: { he: 'בקרוב', en: 'Soon' },
    go: { he: 'קדימה, תמשיכו ללחוץ…', en: 'Go, keep clicking…' }, auto: { he: 'הקליקר לוחץ. שימו לב לרווחים.', en: 'The clicker is running. Watch the spacing.' },
    you: { he: n => `${n} לחיצות בחמש שניות. עכשיו תנו לקליקר לנסות.`, en: n => `${n} clicks in five seconds. Now let the clicker try.` },
    app: { he: '125 לחיצות בחמש שניות, אחת בכל 40 אלפיות שנייה. את הקצב קובעים אתם.', en: '125 clicks in five seconds, one every 40 milliseconds. You choose the rate.' },
    play: { he: 'הפעלת הטריילר', en: 'Play the trailer' }, pause: { he: 'השהיית הטריילר', en: 'Pause the trailer' }, wall: { he: 'רקע ', en: 'Wallpaper ' },
    openIt: { he: 'פתיחה בדיסקורד', en: 'Open in Discord' }, copy: { he: 'העתקה', en: 'Copy' }, copied: { he: 'הועתק', en: 'Copied' },
    zoom: { he: 'הגדלה: ', en: 'Enlarge: ' }
  };

  /* ---------- language ---------- */
  $$('[data-en]').forEach(e => e.dataset.he = e.textContent);
  $$('[data-en-label]').forEach(e => e.dataset.heLabel = e.getAttribute('aria-label'));
  $$('[data-en-alt]').forEach(e => e.dataset.heAlt = e.alt);
  function setLang(l) {
    lang = l; root.lang = l; root.dir = l === 'he' ? 'rtl' : 'ltr';
    $$('[data-en]').forEach(e => e.textContent = e.dataset[l]);
    $$('[data-en-label]').forEach(e => e.setAttribute('aria-label', l === 'en' ? e.dataset.enLabel : e.dataset.heLabel));
    $$('[data-en-alt]').forEach(e => e.alt = l === 'en' ? e.dataset.enAlt : e.dataset.heAlt);
    $('#lang').textContent = l === 'he' ? 'English' : 'עברית'; $('#lang').lang = l === 'he' ? 'en' : 'he';
    try { localStorage.setItem('lang', l); } catch (e) {}
    drawDownload(); drawFeats(); drawCats(); drawFaq(); drawContact(); say(); if (trailer) trailer.relabel();
  }
  $('#lang').onclick = () => setLang(lang === 'he' ? 'en' : 'he');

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

  /* ---------- personal link in the header ---------- */
  if (S.profile && S.profile.url) Object.assign($('#profile'), { href: S.profile.url, textContent: S.profile.label, hidden: false });

  /* ---------- contact ---------- */
  async function copyText(v) {
    try { await navigator.clipboard.writeText(v); } catch (e) { const i = el('textarea', { value: v, readOnly: true }); i.style.cssText = 'position:fixed;opacity:0'; document.body.append(i); i.select(); document.execCommand('copy'); i.remove(); }
  }
  function drawContact() {
    $('#contact').hidden = !S.contact.length; $$('[href="#contact"]').forEach(a => a.hidden = !S.contact.length);
    $('#ways').replaceChildren(...S.contact.map(c => {
      let b;
      if (c.url) b = el('a', { className: 'btn main', href: c.url, target: '_blank', rel: 'noopener', textContent: t(W.openIt) });
      else {
        b = el('button', { className: 'btn', type: 'button', textContent: t(W.copy) }); b.setAttribute('aria-label', t(W.copy) + ': ' + t(c.label)); let timer;
        b.onclick = async () => { await copyText(c.copy); b.focus(); b.textContent = t(W.copied); $('#ctSay').textContent = t(W.copied) + ': ' + c.copy; clearTimeout(timer); timer = setTimeout(() => b.textContent = t(W.copy), 2000); };
      }
      return el('div', { className: 'way' }, el('span', { textContent: t(c.label) }), c.copy ? el('b', { textContent: c.copy, dir: 'ltr' }) : null, b);
    }), el('p', { id: 'ctSay', className: 'sr', role: 'status' }));
  }

  /* ---------- dial drawing ---------- */
  const line = (a, r1, r2, w, col, op) => `<line x1="0" y1="${-r1}" x2="0" y2="${-r2}" transform="rotate(${a})" stroke="${col}" stroke-width="${w}" stroke-opacity="${op}" stroke-linecap="round"/>`;
  const ticks = (r, col, o1, o2) => Array.from({ length: 60 }, (_, i) => i % 5 ? line(i * 6, r, r - 7, 1.6, col, o1) : line(i * 6, r, r - 14, 3.4, col, o2)).join('');
  $('#dialSvg').innerHTML = `<defs><radialGradient id="k" cx=".5" cy=".8" r=".8"><stop offset="0" stop-color="#6ff0c2"/><stop offset=".55" stop-color="#10b981"/><stop offset="1" stop-color="#07694a"/></radialGradient><radialGradient id="g" cx=".5" cy="0" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
    <circle r="198" fill="#08241b"/><circle r="194" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="2"/>${ticks(184, '#fff', .4, .95)}
    <circle r="146" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="28"/><g id="marks"></g>
    <g id="hand"><path d="M0-118V-176" stroke="#facc15" stroke-width="5" stroke-linecap="round"/></g>
    <g class="knob"><circle r="108" cy="6" fill="#000" opacity=".35"/><circle r="106" fill="url(#k)"/><circle r="104.5" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/><ellipse cy="-54" rx="76" ry="44" fill="url(#g)"/>
    <text id="cnt" y="20" text-anchor="middle" font-size="62" font-weight="700" fill="#08241b" style="font-variant-numeric:tabular-nums">0</text></g>`;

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
  trailer = makeTrailer($('#trailer'), {
    dir: 'img/trailer/', walls: S.trailer.map(wall), label: on => t(on ? W.pause : W.play),
    map: {"navThemes": [0.0194, 0.4127, 0.1581, 0.0549], "navDash": [0.0194, 0.1283, 0.1581, 0.0549], "search": [0.2031, 0.3416, 0.2344, 0.0449], "apply": [0.2147, 0.8425, 0.0433, 0.0374], "start": [0.2397, 0.2259, 0.1156, 0.1845], "box": [312, 7, 860, 625], "step": 0.566}   // where the buttons sit in the captures
  });
  $('#trailer').api = trailer;
  $('#watch').onclick = () => { $('#trailer').scrollIntoView({ block: 'center' }); trailer.play(); };
  const clock = () => { const d = new Date(); $('.clock').textContent = d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0'); }; clock(); setInterval(clock, 20000);

  /* ---------- themes ---------- */
  const scene = $('#themeFrame'), keys = Object.keys(S.walls);
  const chips = S.themes.map((th, i) => el('button', { type: 'button', textContent: th.name, lang: 'en', onclick: () => pick(i) }));
  const sw = keys.map((k, i) => { const b = el('button', { type: 'button', onclick: () => paper(k) }); b.style.backgroundImage = `url("${wall(k)}")`; return b; });
  const paper = k => { scene.style.backgroundImage = `url("${wall(k)}")`; sw.forEach((b, i) => b.setAttribute('aria-pressed', keys[i] === k)); };
  let want = 0;
  function pick(i) {
    const th = S.themes[i], pre = new Image(); want = i; chips.forEach((c, k) => c.setAttribute('aria-pressed', k === i));
    pre.onload = () => { if (want !== i) return; const im = $('#themeImg'); im.src = th.img; im.alt = th.name; paper(th.wall); }; pre.src = th.img;
  }
  $('#chips').append(...chips); $('#swatches').append(...sw); pick(0);

  /* ---------- image viewer ---------- */
  const box = $('#box'), pane = src => el('div', { className: 'win' }, el('img', { src, alt: '', loading: 'lazy' }));
  function open(x, images) {
    box.style.backgroundImage = behind(x);
    $('#boxIn').replaceChildren(...images.map(s => { const p = pane(s); p.firstChild.alt = t(x.title); return p; }), el('div', { className: 'cap' }, el('h3', { textContent: t(x.title) }), el('p', { textContent: t(x.text) }), x.link && !x.link.startsWith('#') ? el('a', { href: x.link, textContent: x.link, target: '_blank', rel: 'noopener' }) : null));
    box.showModal(); box.scrollTop = 0;
  }
  const shot = (x, src, images) => { const b = el('button', { type: 'button', className: 'frame', onclick: () => open(x, images) }, x.wall ? pane(src) : el('img', { src, alt: '', loading: 'lazy' })); b.setAttribute('aria-label', t(W.zoom) + t(x.title)); b.style.backgroundImage = behind(x); return b; };

  /* ---------- features, questions ---------- */
  function drawFeats() { $('#feats').replaceChildren(...S.gallery.map(x => el('figure', { className: 'feat ' + (x.size || 'half') }, shot(x, x.img, [x.img]), el('figcaption', {}, el('h3', { textContent: t(x.title) }), el('p', { textContent: t(x.text) }))))); }
  function drawFaq() {
    $('#faqs').replaceChildren(...S.faq.map(x => { const m = el('summary', { textContent: t(x.q) }); m.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>'); return el('details', {}, m, el('p', { textContent: t(x.a) })); }));
    sw.forEach((b, i) => b.setAttribute('aria-label', t(W.wall) + (i + 1)));
  }

  /* ---------- works ---------- */
  let cat = 'all';
  function drawCats() {
    const list = [{ id: 'all', name: { he: 'הכול', en: 'All' } }, ...S.works];
    $('#cats').replaceChildren(...list.map(c => { const b = el('button', { type: 'button', textContent: t(c.name), onclick: () => { cat = c.id; drawCats(); } }); b.setAttribute('aria-pressed', c.id === cat); return b; }));
    const out = [];
    for (const c of S.works.filter(c => cat === 'all' || c.id === cat)) {
      if (!c.items.length) { out.push(el('div', { className: 'soon' }, el('h3', { textContent: t(c.name) }), el('span', { textContent: t(c.soon) }), el('b', { textContent: t(W.soonTag) }))); continue; }
      const alone = c.items.length === 1;
      for (const w of c.items) out.push(el('article', { className: 'item' + (alone ? ' wide' : '') + (w.wall ? '' : ' plain') }, w.images && w.images[0] ? shot(w, w.images[0], w.images) : null, el('div', {}, el('h3', { textContent: t(w.title) }), el('p', { textContent: t(w.text) }))));
    }
    $('#items').replaceChildren(...out);
  }

  let start = 'he'; try { start = localStorage.getItem('lang') || (/^(he|iw)/i.test(navigator.language) ? 'he' : 'en'); } catch (e) {}
  setLang(start === 'en' ? 'en' : 'he');
}
