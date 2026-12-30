/* Shared by every page: language, header, contact, footer, image viewer. Texts and links live in content.js. */
window.UI = (() => {
  const S = window.SITE, $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
  const root = document.documentElement, base = root.dataset.base || '', here = root.dataset.page || '';
  const el = (tag, props, ...kids) => { const e = document.createElement(tag); for (const k in props) k in e && k !== 'style' ? e[k] = props[k] : e.setAttribute(k, props[k]); e.append(...kids.flat().filter(Boolean)); return e; };
  let lang = 'he';
  const t = v => typeof v === 'string' ? v : (v && (v[lang] || v.he || v.en)) || '';
  const file = v => base + t(v), wall = w => S.walls[w] ? base + S.walls[w] : '', behind = w => wall(w) ? `url("${wall(w)}")` : '';
  /* links between pages. Opened from a folder (not a server) a page needs its file name */
  const isOut = u => /^[a-z]+:/i.test(u);
  const link = u => { if (isOut(u) || u.startsWith('#')) return u; const [p, h] = u.split('#'); return (base + p || './') + (location.protocol === 'file:' ? 'index.html' : '') + (h ? '#' + h : ''); };
  /* every work has its own address inside its category page */
  const slug = w => w.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const W = {
    contact: { he: 'צרו קשר', en: 'Contact' }, top: { he: 'חזרה למעלה', en: 'Back to top' }, close: { he: 'סגירה', en: 'Close' }, home: { he: 'לדף הבית', en: 'home page' }, menu: { he: 'תפריט', en: 'Menu' },
    rights: { he: 'כל הזכויות שמורות', en: 'All rights reserved' }, areas: { he: 'תחומים', en: 'Work' }, projects: { he: 'פרויקטים', en: 'Projects' }, discord: { he: 'דיסקורד', en: 'Discord' }, touch: { he: 'צרו קשר', en: 'Get in touch' }, zoom: { he: 'הגדלה: ', en: 'Enlarge: ' },
    openIt: { he: 'פתיחה בדיסקורד', en: 'Open in Discord' }, copy: { he: 'העתקה', en: 'Copy' }, copied: { he: 'הועתק', en: 'Copied' },
    dark: { he: 'מעבר למצב כהה', en: 'Switch to dark mode' }, light: { he: 'מעבר למצב בהיר', en: 'Switch to light mode' }
  };

  /* ---------- language ---------- */
  const redraw = [], onLang = f => redraw.push(f);
  $$('[data-en]').forEach(e => e.dataset.he = e.textContent);
  $$('[data-en-label]').forEach(e => e.dataset.heLabel = e.getAttribute('aria-label'));
  const titleHe = document.title, titleEn = root.dataset.enTitle || titleHe;
  function setLang(l) {
    lang = l; root.lang = l; root.dir = l === 'he' ? 'rtl' : 'ltr'; document.title = l === 'he' ? titleHe : titleEn;
    $$('[data-en]').forEach(e => e.textContent = e.dataset[l]);
    $$('[data-en-label]').forEach(e => e.setAttribute('aria-label', l === 'en' ? e.dataset.enLabel : e.dataset.heLabel));
    try { localStorage.setItem('lang', l); } catch (e) {}
    drawBar(); drawContact(); drawFoot(); redraw.forEach(f => f());
  }

  /* ---------- light and dark ----------
     Follows the device until the button is pressed, then the choice is kept. theme.js reads it before the page is painted */
  const system = matchMedia('(prefers-color-scheme:dark)'), saved = () => { try { return localStorage.getItem('theme'); } catch (e) {} };
  const mode = el('button', { id: 'mode', className: 'lang', type: 'button', onclick: () => {
    const to = root.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('theme', to); } catch (e) {}
    document.startViewTransition && !matchMedia('(prefers-reduced-motion:reduce)').matches ? document.startViewTransition(() => setTheme(to)) : setTheme(to);
  } });
  mode.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="moon" d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2z"/><path class="sun" d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7"/></svg>';
  function setTheme(v) {
    root.dataset.theme = v; mode.setAttribute('aria-label', t(v === 'dark' ? W.light : W.dark)); mode.title = mode.getAttribute('aria-label');
    const m = $('meta[name=theme-color]'); if (m) m.content = getComputedStyle(document.body).backgroundColor;
    dots.paint();
  }
  const follow = () => { const v = saved(); setTheme(v === 'dark' || v === 'light' ? v : system.matches ? 'dark' : 'light'); };
  system.addEventListener('change', follow); addEventListener('storage', e => e.key === 'theme' && follow());

  /* ---------- header and footer ---------- */
  const brand = () => el('a', { className: 'brand', href: link(''), 'aria-label': 'Almog, ' + t(W.home) }, 'Almog');
  function drawBar() {
    const nav = el('nav', { 'aria-label': t(W.menu) }, S.works.map(c => { const a = el('a', { href: link(c.page), textContent: t(c.name) }); if (c.id === here) a.setAttribute('aria-current', 'page'); return a; }), S.contact.length ? el('a', { href: '#contact', textContent: t(W.contact) }) : null);
    const p = S.profile, other = lang === 'he' ? 'en' : 'he', had = document.activeElement && document.activeElement.id === 'lang';
    const b = el('button', { id: 'lang', className: 'lang', type: 'button', lang: other, textContent: other === 'en' ? 'English' : 'עברית', onclick: () => setLang(other) });
    $('#bar').replaceChildren(...[brand(), nav, p && p.url ? el('a', { className: 'ext', id: 'profile', href: p.url, target: '_blank', rel: 'noopener', textContent: p.label }) : null, mode, b].filter(Boolean)); follow();
    if (had) b.focus();
  }
  /* the footer: links from content.js above, the name in dots below (footer.js) */
  const foot = $('#foot'), dots = window.halftone(foot, 'ALMOG'), footTop = el('div', { className: 'foot-top' }), up = el('a', { href: '#top' });
  foot.append(dots.canvas, footTop, el('div', { className: 'foot-up' }, up));
  function drawFoot() {
    const p = S.profile, col = (title, links) => links.length ? el('nav', { 'aria-label': t(title) }, el('h3', { textContent: t(title) }), el('ul', {}, links.map(([label, u]) => el('li', {}, el('a', { href: link(u), textContent: t(label), ...(isOut(u) ? { target: '_blank', rel: 'noopener' } : {}) }))))) : null;
    const out = S.contact.filter(c => c.url).map(c => [/discord\.com/.test(c.url) ? W.discord : c.label, c.url]); if (p && p.url) out.push([p.label, p.url]);
    footTop.replaceChildren(...[el('div', { className: 'foot-me' }, el('strong', { textContent: 'Almog' }), el('p', {}, t(W.rights) + ' ', el('span', { dir: 'ltr', textContent: `© ${new Date().getFullYear()}` }))),
      col(W.areas, S.works.map(c => [c.title || c.name, c.page])), col(W.projects, S.works.flatMap(c => c.items.map(w => [w.title, w.page || c.page + '#' + slug(w)]))), col(W.contact, out)].filter(Boolean));
    up.textContent = t(W.top);
  }

  /* ---------- contact ---------- */
  async function copyText(v) {
    try { await navigator.clipboard.writeText(v); } catch (e) { const i = el('textarea', { value: v, readOnly: true }); i.style.cssText = 'position:fixed;opacity:0'; document.body.append(i); i.select(); document.execCommand('copy'); i.remove(); }
  }
  function drawContact() {
    const box = $('#contact'); box.hidden = !S.contact.length;
    const status = el('p', { className: 'sr', role: 'status' });
    box.replaceChildren(el('div', { className: 'ct-tx' }, el('h2', { textContent: t(W.touch) }), el('p', { textContent: t(S.contactText) })), el('div', { className: 'ct' }, S.contact.map(c => {
      let b;
      if (c.url) b = el('a', { className: 'btn main', href: c.url, target: '_blank', rel: 'noopener', textContent: t(W.openIt) });
      else {
        b = el('button', { className: 'btn', type: 'button', textContent: t(W.copy) }); b.setAttribute('aria-label', t(W.copy) + ': ' + t(c.label)); let timer;
        b.onclick = async () => { await copyText(c.copy); b.focus(); b.textContent = t(W.copied); status.textContent = t(W.copied) + ': ' + c.copy; clearTimeout(timer); timer = setTimeout(() => b.textContent = t(W.copy), 2000); };
      }
      return el('div', { className: 'way' }, el('span', { textContent: t(c.label) }), c.copy ? el('b', { textContent: c.copy, dir: 'ltr' }) : null, b);
    }), status));
  }

  /* ---------- image viewer ---------- */
  const box = el('dialog', { id: 'box' }), inner = el('div', { id: 'boxIn' }), x = el('button', { id: 'boxX', type: 'button', onclick: () => box.close() });
  x.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'; box.append(x, inner); document.body.append(box);
  const pane = src => el('div', { className: 'win' }, el('img', { src: file(src), alt: '', loading: 'lazy' }));
  function open(w, images) {
    box.style.backgroundImage = behind(w.wall); x.setAttribute('aria-label', t(W.close));
    inner.replaceChildren(...images.map(s => { const p = pane(s); p.firstChild.alt = t(w.title); return p; }), el('div', { className: 'cap' }, el('h3', { textContent: t(w.title) }), el('p', { textContent: t(w.text) })));
    box.showModal(); box.scrollTop = 0;
  }
  const zoom = w => t(W.zoom) + t(w.title);

  /* a picture that opens in the viewer */
  const photo = (w, src) => { const b = el('button', { type: 'button', className: 'photo', onclick: () => open(w, [src]) }, el('img', { src: file(src), alt: '', loading: 'lazy' })); b.setAttribute('aria-label', zoom(w)); return b; };

  function start() {
    let l = 'he'; try { l = localStorage.getItem('lang') || (/^(he|iw)/i.test(navigator.language) ? 'he' : 'en'); } catch (e) {}
    setLang(l === 'en' ? 'en' : 'he');
    /* the page is drawn here, so a link to a part of it has to look for it again */
    const at = location.hash.length > 1 && document.getElementById(location.hash.slice(1)), jump = () => at.scrollIntoView({ behavior: 'instant' });
    if (at) { jump(); addEventListener('load', jump, { once: true }); }
  }
  return { S, $, $$, el, t, file, wall, behind, link, slug, isOut, onLang, open, pane, zoom, photo, start, base, here };
})();
