/* Home page: one door for every category in content.js */
{
  const { S, $, el, t, file, behind, link, slug, onLang, start } = window.UI;
  /* the clicker used to live here: old links to its parts still arrive */
  if (/^#(download|features|themes|test|trailer|faq)$/.test(location.hash)) location.replace(link('clicker/' + location.hash));

  /* what is seen through each door. A new category shows the first picture of its first work */
  const inside = { software: c => el('img', { className: 'glass', src: file(c.items[0].images[0]), alt: '' }) };
  const door = c => {
    const w = c.items[0], pic = el('div', { className: 'pic' }, inside[c.id] ? inside[c.id](c) : null);
    pic.style.backgroundImage = c.id === 'software' ? behind(w.wall) : `url("${file(w.images[0])}")`;
    return el('a', { className: 'door d-' + c.id + (c.open ? ' on' : ''), href: link(c.page) }, pic, el('div', { className: 'cap' }, el('h2', { textContent: t(c.title || c.name) }), el('p', { textContent: t(c.door) })));
  };

  /* every work, one row each */
  const row = (c, w) => {
    const pic = el('span', { className: 'thumb' }, w.wall ? el('img', { src: file(w.images[0]), alt: '', loading: 'lazy' }) : null); pic.style.backgroundImage = w.wall ? behind(w.wall) : `url("${file(w.images[0])}")`;
    return el('li', {}, el('a', { href: link(w.page || c.page + '#' + slug(w)) }, pic, el('b', { textContent: w.title, dir: 'ltr' }), el('span', { className: 'about', textContent: t(w.text) }), el('span', { className: 'kind', textContent: t(c.name) })));
  };
  const about = $('#about');
  onLang(() => { about.hidden = !S.about; $('#aboutH').textContent = t(S.aboutTitle); if (S.about) $('#aboutTx').replaceChildren(...S.about.map(p => el('p', { textContent: t(p) }))); $('#doors').replaceChildren(...S.works.map(door)); $('#list').replaceChildren(...S.works.flatMap(c => c.items.map(w => row(c, w)))); });
  start();
}
