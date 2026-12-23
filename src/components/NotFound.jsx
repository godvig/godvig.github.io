import React from 'react';

// The page for addresses that do not exist: GitHub Pages serves dist/404.html for all of them.
// The address does not say which language the visitor reads, so both are here.
// Prerendered and not hydrated, like the case studies.
const texts = [
  {
    lang: 'en', href: '/', heading: 'Page not found',
    text: 'There is nothing at this address. The page may have moved, or the link may be wrong.',
    link: 'Go to the start page',
  },
  {
    lang: 'sv', href: '/sv/', heading: 'Sidan finns inte',
    text: 'Det finns inget på den här adressen. Sidan kan ha flyttats, eller så är länken fel.',
    link: 'Gå till startsidan',
  },
];

export default function NotFound() {
  return (
    <main className="not-found">
      {texts.map(t => (
        <section key={t.lang} lang={t.lang}>
          <h1>{t.heading}</h1>
          <p>{t.text}</p>
          <p className="project-links"><a className="open-app" href={t.href} hrefLang={t.lang}>{t.link}</a></p>
        </section>
      ))}
    </main>
  );
}
