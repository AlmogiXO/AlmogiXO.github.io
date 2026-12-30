/* Light or dark, set before the page is painted. The button is in common.js, the colours are in site.css */
{
  let v; try { v = localStorage.getItem('theme'); } catch (e) {}
  document.documentElement.dataset.theme = v === 'dark' || v === 'light' ? v : matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light';
}
