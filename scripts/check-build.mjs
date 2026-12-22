// Smoke test for the built site: both languages are prerendered with the right head tags and content.
// Run after `npm run build` (CI does this before every deploy).
import { readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';

const read = p => readFileSync(new URL(`../dist/${p}`, import.meta.url), 'utf8');
const checks = {
  'index.html': ['<html lang="en">', 'hreflang="sv"', 'rel="canonical" href="https://adamenglund.eu/"', "I&#x27;m Adam Englund", 'Market Screener', 'Selected writing'],
  'projects/jobbpulsen/index.html': ['<html lang="en">', 'rel="canonical" href="https://adamenglund.eu/projects/jobbpulsen/"', 'hreflang="sv" href="https://adamenglund.eu/sv/projects/jobbpulsen/"', 'data-page="case"', 'An outage taught me what not to store'],
  'sv/projects/jobbpulsen/index.html': ['<html lang="sv">', 'rel="canonical" href="https://adamenglund.eu/sv/projects/jobbpulsen/"', 'hreflang="en"', 'data-page="case"', 'Ett driftstopp lärde mig vad jag inte ska spara'],
  'sv/index.html': ['<html lang="sv">', 'hreflang="en"', 'rel="canonical" href="https://adamenglund.eu/sv/"', 'Jag heter Adam Englund', 'Civilingenjör', 'Rapporter och uppsatser'],
};
for (const [file, needles] of Object.entries(checks)) {
  const html = read(file);
  for (const n of needles) assert.ok(html.includes(n), `${file} is missing: ${n}`);
}
// Jobbpulsen opened to search engines on 2026-12-21. The old status must not come back on any built page.
const stale = ['Not yet open to search engines', 'Inte öppen för sökmotorer'];
const pages = readdirSync(new URL('../dist/', import.meta.url), { recursive: true }).filter(p => p.endsWith('.html'));
for (const page of pages) {
  const html = read(page).toLowerCase();
  for (const s of stale) assert.ok(!html.includes(s.toLowerCase()), `${page} still says: ${s}`);
}
for (const f of ['CNAME', 'robots.txt', 'sitemap.xml', 'og-image.png']) read(f);
console.log('build check passed');
