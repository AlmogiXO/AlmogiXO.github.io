/* A category page: draws every work of the category named in <html data-page>. */
{
  const { S, $, el, t, file, behind, link, slug, isOut, onLang, open, pane, zoom, photo, start, here } = window.UI;
  const cat = S.works.find(c => c.id === here);
  const button = (w, cls, images, ...kids) => { const b = el('button', { type: 'button', className: cls, onclick: () => open(w, images) }, ...kids); b.setAttribute('aria-label', zoom(w)); return b; };
  const framed = (w, images, all) => { const b = button(w, 'frame', all, images.map(pane)); b.style.backgroundImage = behind(w.wall); return b; };

  const words = (w, tag) => el('div', { className: 'tx' }, el(tag, { textContent: t(w.title) }), el('p', { textContent: t(w.text) }),
    w.facts ? el('ul', {}, w.facts.map(f => el('li', { textContent: t(f) }))) : null,
    w.links ? el('div', { className: 'acts' }, w.links.map((l, i) => el('a', { className: 'btn' + (i ? '' : ' main'), href: link(l.url), textContent: t(l.label), ...(isOut(l.url) ? { target: '_blank', rel: 'noopener' } : {}) }))) : null);

  /* a photo with its name on it. With a page of its own it leads there, without one the other photos are below */
  const more = { he: 'לסיבוב הרכב ולפרטים', en: 'Rotate the car and see the details' };
  const photoWork = w => w.page ? el('section', { className: 'work ph' }, el('a', { className: 'stage', href: link(w.page) }, el('span', { className: 'photo' }, el('img', { src: file(w.card || w.hero || w.images[0]), alt: '' })), el('div', { className: 'tx' }, el('h2', { textContent: t(w.title) }), el('div', {}, el('p', { textContent: t(w.text) }), el('span', { className: 'go', textContent: t(more) }))))) :
    el('section', { className: 'work ph' }, el('div', { className: 'stage' }, photo(w, w.images[0]), words(w, 'h2')), w.images.length > 1 ? el('div', { className: 'strip' }, w.images.slice(1).map(s => photo(w, s))) : null);
  /* a screenshot in a window, on a wallpaper */
  const uiWork = w => el('section', { className: 'work ui' + (w.wide ? ' wide' : '') }, framed(w, w.images.slice(0, 1), w.images), words(w, 'h2'));
  /* the clicker's trailer. Built once and kept, so changing the language doesn't restart it */
  const films = new Map(cat.items.filter(w => w.film).map(w => { const box = el('div', { className: 'trailer' }); trailerIn(box); return [w, box]; }));
  const filmWork = w => el('section', { className: 'work ui wide' }, el('div', { className: 'film' }, films.get(w)), words(w, 'h2'));
  onLang(() => $('#works').replaceChildren(...cat.items.map(w => { const e = w.film ? filmWork(w) : w.wall ? uiWork(w) : photoWork(w); e.id = slug(w); return e; })));
  start();
}
