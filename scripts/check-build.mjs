// Smoke test for the built site: both languages are prerendered with the right head tags and content.
// Run after `npm run build` (CI does this before every deploy).
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';

const dist = p => new URL(`../dist/${p}`, import.meta.url);
const read = p => readFileSync(dist(p), 'utf8');
const checks = {
  'index.html': ['<html lang="en">', '<title>Adam Englund – Systems integration and data</title>', 'hreflang="sv"', 'rel="canonical" href="https://adamenglund.eu/"', "I&#x27;m Adam Englund", 'Market Screener', 'Selected writing'],
  'projects/jobbpulsen/index.html': ['<html lang="en">', 'rel="canonical" href="https://adamenglund.eu/projects/jobbpulsen/"', 'hreflang="sv" href="https://adamenglund.eu/sv/projects/jobbpulsen/"', 'data-page="case"', 'An outage taught me what not to store'],
  'sv/projects/jobbpulsen/index.html': ['<html lang="sv">', 'rel="canonical" href="https://adamenglund.eu/sv/projects/jobbpulsen/"', 'hreflang="en"', 'data-page="case"', 'Ett driftstopp lärde mig vad jag inte ska spara'],
  'sv/index.html': ['<html lang="sv">', '<title>Adam Englund – Systemintegration och data</title>', 'hreflang="en"', 'rel="canonical" href="https://adamenglund.eu/sv/"', 'Jag heter Adam Englund', 'Civilingenjör', 'Rapporter och uppsatser'],
  '404.html': ['name="robots" content="noindex"', 'data-page="404"', 'Page not found', 'href="/" hrefLang="en"', 'Sidan finns inte', 'href="/sv/" hrefLang="sv"'],
};
for (const [file, needles] of Object.entries(checks)) {
  const html = read(file);
  for (const n of needles) assert.ok(html.includes(n), `${file} is missing: ${n}`);
}
// Jobbpulsen opened to search engines on 2026-12-21. The old status must not come back on any built page.
const stale = ['Not yet open to search engines', 'Inte öppen för sökmotorer'];
const files = readdirSync(dist(''), { recursive: true });
const pages = files.filter(p => p.endsWith('.html'));
for (const page of pages) {
  const html = read(page).toLowerCase();
  for (const s of stale) assert.ok(!html.includes(s.toLowerCase()), `${page} still says: ${s}`);
}
// Only the 404 page stays out of search engines, and it is nobody's canonical address.
for (const page of pages) assert.equal(read(page).includes('noindex'), page === '404.html', `noindex on ${page}`);
assert.ok(!/rel="(canonical|alternate)"|ld\+json/.test(read('404.html')), '404.html describes itself as a real page');
// Search engines read the site's name from the root page, so it is there and on no other page.
for (const page of pages) {
  const data = [...read(page).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
  const names = data.filter(d => d['@type'] === 'WebSite').map(d => d.name);
  assert.deepEqual(names, page === 'index.html' ? ['Adam Englund'] : [], `site name on ${page}`);
}
// What a visitor's browser loads by itself comes from this site, and the file is there. Links to other sites are fine.
for (const file of files.filter(p => /\.(html|css)$/.test(p))) {
  const text = read(file);
  const loaded = file.endsWith('.css')
    ? [...text.matchAll(/url\(["']?([^"')]+)/g)].map(m => m[1])
    : [...text.matchAll(/<(?:script|img|link)\b[^>]*>/g)].filter(([tag]) => !/rel="(canonical|alternate)"/.test(tag)).flatMap(([tag]) => tag.match(/(?:src|href)="([^"]+)"/)?.[1] ?? []);
  for (const address of loaded.filter(a => !a.startsWith('data:'))) {
    assert.match(address, /^\/(?!\/)/, `${file} loads something from another site: ${address}`);
    assert.ok(existsSync(dist(address.slice(1))), `${file} loads a file that is not in the build: ${address}`);
  }
}
for (const f of ['CNAME', 'robots.txt', 'sitemap.xml', 'og-image.png', 'fonts/OFL.txt']) read(f);
console.log('build check passed');
