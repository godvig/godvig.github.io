import React from 'react';
import { useT, useLang } from '../i18n.jsx';
import { casePath } from './CaseStudy.jsx';

// app:  link to the running app (opens it for the visitor)
// code: link to the source on GitHub
// Featured projects get a full card. `more` projects are one compact line each.
const featured = [
  {
    name: 'Släktsagan',
    app: 'https://xn--slktsagan-w2a.se/', // släktsagan.se, written in the form every browser and crawler accepts
    code: 'https://github.com/godvig/family-saga',
    img: 'slaktsagan',
    text: {
      en: 'Many genealogy programs need a subscription or make sharing hard. Släktsagan opens straight in the browser, and relatives can read and add to the same tree.',
      sv: 'Många släktforskningsprogram kräver abonnemang eller gör det krångligt att dela. Släktsagan öppnas direkt i webbläsaren, och släktingar kan läsa och fylla på samma träd.',
    },
    status: 'Live',
  },
  {
    name: 'Shadowbook',
    app: 'https://shadowbook.godvig.com/',
    code: 'https://github.com/godvig/shadowbook',
    img: 'shadowbook',
    text: {
      en: 'Enter a chess.com or Lichess username and play a bot that opens like that player. You can also train your own openings. Free, in the browser, no account needed.',
      sv: 'Skriv in ett användarnamn från chess.com eller Lichess och möt en bot som öppnar som den spelaren. Du kan också öva in dina egna öppningar. Gratis, i webbläsaren, utan konto.',
    },
    status: 'Live',
  },
  {
    name: 'Jobbpulsen',
    app: 'https://jobbpulsen.se/',
    study: 'jobbpulsen',
    img: 'jobbpulsen',
    text: {
      en: 'Reads the Swedish Public Employment Service\u2019s open data several times a day, counts around 45,000 job ads and keeps daily figures for every municipality and occupation. Contact details in the ads are never stored.',
      sv: 'Hämtar Arbetsförmedlingens öppna data flera gånger om dagen, räknar runt 45\u00a0000 annonser och sparar siffror per dag för varje kommun och yrkesområde. Kontaktuppgifter i annonserna sparas aldrig.',
    },
    status: 'Live',
  },
  {
    name: 'Vad blir kvar',
    app: 'https://vadblirkvar.se/',
    img: 'vadblirkvar',
    text: {
      en: 'Many tax calculators only give you a number. This one, for Swedish sole traders, shows the whole calculation, with a formula, amounts and a source on every row. The engine is checked against the Swedish Tax Agency\u2019s own service.',
      sv: 'Många skattekalkylatorer ger bara en siffra. Den här, för enskild firma, visar hela uträkningen med formel, belopp och källa på varje rad. Räknemotorn är kontrollerad mot Skatteverkets egen tjänst.',
    },
    status: 'Live',
  },
];

const more = [
  {
    name: 'Market Screener',
    app: 'https://screener.godvig.com/',
    code: 'https://github.com/godvig/market-screener',
    text: {
      en: 'Collects prices and key figures from several sources and scores them by your own rules. Everything stays on your own computer. The demo runs on made-up prices.',
      sv: 'Samlar kurser och nyckeltal från flera källor och räknar poäng efter dina egna regler. Allt sparas på din egen dator. Demon går på påhittade kurser.',
    },
    status: 'Demo',
  },
  {
    name: { en: 'Hoard: size on disk for SteamOS', sv: 'Hoard: spelstorlek för SteamOS' },
    code: 'https://github.com/godvig/decky-hoard',
    text: {
      en: 'A Decky Loader plugin that traces each shortcut to the right folder, measures it and shows the size of the game and its mods separately.',
      sv: 'Ett plugin till Decky Loader som spårar varje genväg till rätt mapp, mäter den och visar spelets och moddarnas storlek var för sig.',
    },
    status: 'Beta',
  },
];

function Card({ p, t, lang }) {
  return (
    <article className="project">
      {p.img && (
        <a className="project-shot" href={p.app || p.code} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
          <img src={`/img/projects/${p.img}.webp`} alt="" width="1000" height="625" loading="lazy" />
        </a>
      )}
      <h3>{p.app ? <a href={p.app}>{t(p.name)}</a> : t(p.name)}</h3>
      <p>{t(p.text)}</p>
      {(p.app || p.code || p.study) && (
        <p className="project-links">
          {p.app && <a className="open-app" href={p.app} target="_blank" rel="noopener noreferrer">{t({ en: 'Open the app', sv: 'Öppna appen' })}</a>}
          {p.study && <a href={casePath(p.study, lang)}>{t({ en: 'Case study', sv: 'Fallstudie' })}</a>}
          {p.code && <a href={p.code} target="_blank" rel="noopener noreferrer">{t({ en: 'Code on GitHub', sv: 'Koden på GitHub' })}</a>}
        </p>
      )}
      <span className="status">{t(p.status)}</span>
    </article>
  );
}

export default function Projects() {
  const t = useT();
  const lang = useLang();
  return (
    <section id="projects" className="page alt">
      <h2 className="page-header">{t({ en: 'Projects', sv: 'Projekt' })}</h2>
      <div className="project-grid featured">
        {featured.map(p => <Card key={p.app} p={p} t={t} lang={lang} />)}
      </div>
      <h3 className="more-header">{t({ en: 'More tools', sv: 'Fler verktyg' })}</h3>
      <ul className="more-projects">
        {more.map(p => (
          <li key={p.code}>
            <a href={p.app || p.code} target="_blank" rel="noopener noreferrer">{t(p.name)}</a>
            <span className="status">{t(p.status)}</span>
            <span className="more-text">{t(p.text)}</span>
            {p.app && p.code && (
              <a className="more-code" href={p.code} target="_blank" rel="noopener noreferrer">{t({ en: 'Code', sv: 'Koden' })}</a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
