import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App, { TITLE } from './App.jsx';
import { detectLang, pathLang, langPath, saveLang } from './i18n.jsx';
import { countView } from './counter.js';
import './styles.css';

const root = document.getElementById('app');

// Case studies and the 404 page are plain prerendered HTML (scripts/prerender.mjs), so there is nothing to hydrate.
if (root.dataset.page === 'case') {
  countView(location.pathname);
} else if (root.dataset.page === '404') {
  // Picking a start page here is a choice of language, like the flags in the menu. Without saving it,
  // / would send a Swedish browser on to /sv/. A wrong address is not counted as a visit.
  root.addEventListener('click', e => {
    const a = e.target.closest('a[hreflang]');
    if (a) saveLang(a.hreflang);
  });
} else {
  // In-page links scroll without adding #section to the address bar. The scrolling is smooth unless the visitor has
  // asked for less motion (scroll-behavior in styles.css). The keyboard moves along, as with an ordinary link, so it is
  // not left behind in the menu, or in a drawer that has just closed.
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const target = document.getElementById(a.getAttribute('href').slice(1));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView();
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  });

  // Old links with a #section still work: scroll there, then tidy the address.
  if (location.hash) {
    const id = location.hash.slice(1);
    history.replaceState(null, '', location.pathname + location.search);
    window.addEventListener('load', () => document.getElementById(id)?.scrollIntoView());
  }

  // The build prerenders the page into #app (see scripts/prerender.mjs); in dev it is empty.
  // / is prerendered in English and /sv/ in Swedish. If the visitor wants the other language,
  // the address changes and the page is rendered fresh instead of hydrated.
  const lang = detectLang();
  const prerendered = pathLang();
  if (lang !== prerendered) {
    history.replaceState(null, '', langPath(lang) + location.search);
    document.title = TITLE[lang]; // here too, because the visit below is counted before React has set it
  }
  if (root.hasChildNodes() && lang === prerendered) hydrateRoot(root, <App lang={lang} />);
  else createRoot(root).render(<App lang={lang} />);

  // One anonymous count per page load, under the language the visitor ended up with (see counter.js).
  countView(langPath(lang));
}
