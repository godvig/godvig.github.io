// Renders the page to static HTML after the client build, so crawlers and link previews see the content.
// English goes to dist/index.html, Swedish to dist/sv/index.html (served at /sv/).
import { readFileSync, writeFileSync, rmSync, mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const SITE = 'https://adamenglund.eu';
const { render, renderCase, STUDIES, casePath } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href);
const file = resolve('dist/index.html');
const template = readFileSync(file, 'utf8');
if (!template.includes('<div id="app"></div>')) throw new Error('prerender: #app placeholder not found');

const alternates = [
  `<link rel="alternate" hreflang="en" href="${SITE}/">`,
  `<link rel="alternate" hreflang="sv" href="${SITE}/sv/">`,
  `<link rel="alternate" hreflang="x-default" href="${SITE}/">`,
].join('\n  ');

function replaceOnce(html, from, to) {
  if (!html.includes(from)) throw new Error(`prerender: "${from.slice(0, 60)}" not found in index.html`);
  return html.replace(from, to);
}

let en = template.replace('<link rel="canonical"', `${alternates}\n  <link rel="canonical"`);
en = en.replace('<div id="app"></div>', `<div id="app">${render('en')}</div>`);
writeFileSync(file, en);

const sv = [
  ['<html lang="en">', '<html lang="sv">'],
  [/<title>[^<]*<\/title>/, '<title>Adam Englund – civilingenjör, integrationer och egna projekt</title>'],
  [/<meta name="description" content="[^"]*">/, '<meta name="description" content="Adam Englund – applikationsspecialist på Centiro i Göteborg. Integrationer, logistikmjukvara, verktyg jag bygger på kvällarna och ett liv i sex länder.">'],
  [/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="Applikationsspecialist på Centiro i Göteborg. Integrationer, logistikmjukvara, verktyg jag bygger på kvällarna och ett liv i sex länder.">'],
  [`<link rel="canonical" href="${SITE}/">`, `<link rel="canonical" href="${SITE}/sv/">`],
  [`<meta property="og:url" content="${SITE}/">`, `<meta property="og:url" content="${SITE}/sv/">\n  <meta property="og:locale" content="sv_SE">`],
  ['<div id="app"></div>', `<div id="app">${render('sv')}</div>`],
].reduce((html, [a, b]) => (typeof a === 'string' ? replaceOnce(html, a, b) : html.replace(a, b)), template
  .replace('<link rel="canonical"', `${alternates}\n  <link rel="canonical"`));
mkdirSync(resolve('dist/sv'), { recursive: true });
writeFileSync(resolve('dist/sv/index.html'), sv);

// Case studies: /projects/<name>/ in English and /sv/projects/<name>/ in Swedish. They are plain HTML
// (the page is marked data-page="case", so main.js only counts the visit and does not hydrate anything).
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
for (const slug of Object.keys(STUDIES)) {
  const s = STUDIES[slug];
  const urls = { en: `${SITE}${casePath(slug, 'en')}`, sv: `${SITE}${casePath(slug, 'sv')}` };
  const caseAlternates = [
    `<link rel="alternate" hreflang="en" href="${urls.en}">`,
    `<link rel="alternate" hreflang="sv" href="${urls.sv}">`,
    `<link rel="alternate" hreflang="x-default" href="${urls.en}">`,
  ].join('\n  ');
  for (const lang of ['en', 'sv']) {
    let html = template.replace('<link rel="canonical"', `${caseAlternates}\n  <link rel="canonical"`);
    const edits = [
      [/<title>[^<]*<\/title>/, `<title>${esc(s.metaTitle[lang])}</title>`],
      [/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(s.description[lang])}">`],
      [/<meta property="og:type" content="[^"]*">/, '<meta property="og:type" content="article">'],
      [/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(s.metaTitle[lang])}">`],
      [/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(s.description[lang])}">`],
      [`<link rel="canonical" href="${SITE}/">`, `<link rel="canonical" href="${urls[lang]}">`],
      [`<meta property="og:url" content="${SITE}/">`, `<meta property="og:url" content="${urls[lang]}">${lang === 'sv' ? '\n  <meta property="og:locale" content="sv_SE">' : ''}`],
      [/<script type="application\/ld\+json">[\s\S]*?<\/script>/, ''],
      ['<div id="app"></div>', `<div id="app" data-page="case">${renderCase(slug, lang)}</div>`],
    ];
    if (lang === 'sv') edits.unshift(['<html lang="en">', '<html lang="sv">']);
    for (const [a, b] of edits) html = typeof a === 'string' ? replaceOnce(html, a, b) : html.replace(a, b);
    const dir = resolve('dist', casePath(slug, lang).slice(1));
    mkdirSync(dir, { recursive: true });
    writeFileSync(resolve(dir, 'index.html'), html);
  }
}

rmSync('dist-ssr', { recursive: true, force: true });
console.log('prerendered dist/index.html, dist/sv/index.html and the case studies');
