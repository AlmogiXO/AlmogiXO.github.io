/* Home page: the categories are at the top (common.js), here is only the text about me */
{
  const { S, $, el, t, link, onLang, start } = window.UI;
  /* the clicker used to live here: old links to its parts still arrive */
  if (/^#(download|features|themes|test|trailer|faq)$/.test(location.hash)) location.replace(link('clicker/' + location.hash));
  onLang(() => { $('#aboutH').textContent = t(S.aboutTitle); $('#aboutTx').replaceChildren(...S.about.map(p => el('p', { textContent: t(p) }))); });
  start();
}
