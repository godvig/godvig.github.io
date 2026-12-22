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
      en: 'Build your family history together: family tree, fan chart, sources, timeline and map, made for sharing and working on with relatives. Runs in the browser with no account, so try the example or your own family.',
      sv: 'Bygg släktens historia tillsammans: släktträd, antavla, källor, tidslinje och karta, gjort för att delas och fyllas på med släktingar. Körs i webbläsaren utan konto, så testa exemplet eller din egen släkt.',
    },
    status: 'Live',
  },
  {
    name: 'Shadowbook',
    app: 'https://shadowbook.godvig.com/',
    code: 'https://github.com/godvig/shadowbook',
    img: 'shadowbook',
    text: {
      en: 'Chess prep: spar against a bot that opens like any chess.com or Lichess player. In the Library you train your own openings, from your games or a Lichess study. Each move comes back just before you would forget it. Free, in the browser, no account.',
      sv: 'Schackförberedelser: träna mot en bot som öppnar som valfri spelare på chess.com eller Lichess. I Library övar du dina egna öppningar, från egna partier eller en Lichess-studie. Varje drag kommer tillbaka precis innan du hinner glömma det. Gratis, i webbläsaren, utan konto.',
    },
    status: 'Live',
  },
  {
    name: 'Jobbpulsen',
    app: 'https://jobbpulsen.se/',
    study: 'jobbpulsen',
    img: 'jobbpulsen',
    text: {
      en: 'Counts every job ad in Platsbanken, the Swedish Public Employment Service\u2019s job board, each day and keeps the history. See where jobs are growing or shrinking, per municipality and occupation, on an election-style map.',
      sv: 'Räknar alla lediga jobb i Arbetsförmedlingens Platsbanken varje dag och sparar historiken. Se var jobben blir fler eller färre, per kommun och yrkesområde, på en karta i valkartestil.',
    },
    status: 'Live',
  },
  {
    name: 'Vad blir kvar',
    app: 'https://vadblirkvar.se/',
    img: 'vadblirkvar',
    text: {
      en: 'A calculator for Swedish sole traders: what is left after tax and fees. Every row shows its formula, inputs and source, and the calculation engine is checked line by line against the Swedish Tax Agency\u2019s own service.',
      sv: 'En kalkylator för enskild firma: vad blir kvar efter skatt och avgifter. Varje rad visar formel, insatta siffror och källa, och räknemotorn är kontrollerad rad för rad mot Skatteverkets egen tjänst.',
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
      en: 'Watchlists with scorecards and candlestick charts. The demo runs on made-up prices.',
      sv: 'Bevakningslistor med poängkort och kursgrafer. Demon går på påhittade kurser.',
    },
    status: 'Demo',
  },
  {
    name: { en: 'Hoard: size on disk for SteamOS', sv: 'Hoard: spelstorlek för SteamOS' },
    code: 'https://github.com/godvig/decky-hoard',
    text: {
      en: 'A Decky Loader plugin that shows how much space each game really takes, mods and non-Steam games included.',
      sv: 'Ett Decky Loader-plugin som visar hur mycket plats varje spel verkligen tar, moddar och spel utanför Steam inräknade.',
    },
    status: 'Beta',
  },
];

function Card({ p, t, lang }) {
  return (
    <article className="project">
      {p.img && (
        <a className="project-shot" href={p.app || p.code} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
          <img src={`/img/projects/${p.img}.webp`} alt="" width="800" height="500" loading="lazy" />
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
