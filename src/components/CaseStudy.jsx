import React from 'react';
import { LangProvider, useT, useLang } from '../i18n.jsx';

// One case study per project. The page is prerendered (scripts/prerender.mjs) and not hydrated:
// it is plain HTML, so it needs no JavaScript except the anonymous visit counter.

export const STUDIES = {
  jobbpulsen: {
    path: 'projects/jobbpulsen/',
    app: 'https://jobbpulsen.se/',
    title: { en: 'Jobbpulsen', sv: 'Jobbpulsen' },
    metaTitle: {
      en: 'Jobbpulsen: case study – Adam Englund',
      sv: 'Jobbpulsen: fallstudie – Adam Englund',
    },
    description: {
      en: 'A daily count of every job ad in Sweden’s national job board, per municipality and occupation, kept as history. How it is built, what broke, and what I learned.',
      sv: 'Daglig räkning av alla lediga jobb i Platsbanken, per kommun och yrkesområde. Hur den är byggd, vad som gick sönder och vad jag lärde mig.',
    },
    lede: {
      en: 'A daily count of every job ad in Sweden’s national job board, per municipality and occupation, kept as history so you can see where the labour market is moving.',
      sv: 'En daglig räkning av alla lediga jobb i Arbetsförmedlingens Platsbanken, per kommun och yrkesområde, sparad som historik så att man ser vart arbetsmarknaden rör sig.',
    },
    facts: [
      { k: { en: 'What', sv: 'Vad' }, v: { en: 'Data pipeline, static site, scheduled operations', sv: 'Dataflöde, statisk sajt, schemalagd drift' } },
      { k: { en: 'Scale', sv: 'Storlek' }, v: { en: 'About 43,000 ads counted per municipality and occupational area', sv: 'Cirka 43 000 annonser, räknade per kommun och yrkesområde' } },
      { k: { en: 'Runs on', sv: 'Körs på' }, v: { en: 'GitHub Actions, Cloudflare (Workers, static hosting)', sv: 'GitHub Actions, Cloudflare (Workers, statisk hosting)' } },
      { k: { en: 'Status', sv: 'Status' }, v: { en: 'Live since December 2026 and open to search engines.', sv: 'Live sedan december 2026 och öppen för sökmotorer.' } },
    ],
    problem: {
      h: { en: 'The problem', sv: 'Problemet' },
      p: {
        en: 'Platsbanken, run by the Swedish Public Employment Service, shows what is open today. It does not show how that is changing: where jobs are becoming more or fewer, and in which occupations. Jobbpulsen counts the ads every day and keeps the numbers, so the change becomes visible.',
        sv: 'Platsbanken, som drivs av Arbetsförmedlingen, visar vad som är ledigt i dag. Den visar inte hur det förändras: var jobben blir fler eller färre och inom vilka yrken. Jobbpulsen räknar annonserna varje dag och sparar siffrorna, så att förändringen syns.',
      },
    },
    flowH: { en: 'How it fits together', sv: 'Så hänger det ihop' },
    flow: [
      { t: { en: 'Platsbanken', sv: 'Platsbanken' }, d: { en: 'Open ad data from JobTech', sv: 'Öppna annonsdata från JobTech' } },
      { t: { en: 'Sync', sv: 'Synk' }, d: { en: 'Fetches the ads and counts them per day', sv: 'Hämtar annonserna och räknar per dag' } },
      { t: { en: 'History', sv: 'Historik' }, d: { en: 'Daily figures kept as plain files in git', sv: 'Dagssiffror sparade som vanliga filer i git' } },
      { t: { en: 'Build', sv: 'Bygge' }, d: { en: 'Static site with map and table', sv: 'Statisk sajt med karta och tabell' } },
      { t: { en: 'jobbpulsen.se', sv: 'jobbpulsen.se' }, d: { en: 'Deployed to Cloudflare in the same job', sv: 'Publiceras på Cloudflare i samma jobb' } },
    ],
    flowNote: {
      en: 'A Cloudflare Worker starts each run on a schedule. GitHub’s own cron stays as a once-a-day fallback, so one failing scheduler does not stop the site.',
      sv: 'En Cloudflare Worker startar varje körning enligt schema. GitHubs eget cron finns kvar som reserv en gång per dygn, så att inte ett schema som fallerar stoppar sajten.',
    },
    decisionsH: { en: 'Decisions and lessons', sv: 'Beslut och lärdomar' },
    decisions: [
      {
        h: { en: 'An outage taught me what not to store', sv: 'Ett driftstopp lärde mig vad jag inte ska spara' },
        p: {
          en: [
            'From 10 to 14 December the site stood still. Every run saved the whole built site (45 MB) as a build artifact for 14 days. When the scheduler went from two to nine runs a day, the account’s storage quota was full within two days and every run failed at the upload.',
            'The fix: the site is no longer stored at all, because it is built and deployed in the same job; raw responses are kept only when a run fails; 49 old artifacts (2.2 GB) were deleted. No data was lost, because the sync and the daily figures kept working throughout.',
          ],
          sv: [
            'Mellan 10 och 14 december stod sajten still. Varje körning sparade hela den byggda sajten (45 MB) som artefakt i 14 dagar. När schemat gick från två till nio körningar per dygn var kontots lagringskvot full inom två dygn, och varje körning föll vid uppladdningen.',
            'Åtgärden: sajten sparas inte alls längre, eftersom den byggs och publiceras i samma jobb. Råsvar sparas bara när en körning misslyckas, och 49 gamla artefakter (2,2 GB) raderades. Ingen data försvann, eftersom synken och dagssiffrorna fungerade hela tiden.',
          ],
        },
      },
      {
        h: { en: 'Code owns the figures, AI may phrase them', sv: 'Koden äger siffrorna, AI får formulera' },
        p: {
          en: [
            'AI writes the weekly intro. Code rejects it if a number or a municipality is missing from the facts, and a template is shown instead. Interpreting ad texts is built but switched off. First I label 50 ads by hand and write down how accurate it has to be.',
          ],
          sv: [
            'Veckans ingress skrivs av AI. Koden stoppar den om en siffra eller en kommun saknas i underlaget, och då visas en malltext i stället. Tolkningen av annonstexter är byggd men avstängd. Först märker jag 50 annonser för hand och skriver ned hur träffsäker den måste vara.',
          ],
        },
      },
      {
        h: { en: 'Keep personal data out by design', sv: 'Håll personuppgifter ute från början' },
        p: {
          en: ['Ad text is only held in memory while it is read. Only the interpreted fields are stored. E-mail addresses, phone numbers, personal identity numbers and web addresses are masked first, and the only ad texts kept are the at most 50 masked ones I review by hand as the answer key.'],
          sv: ['Annonstext hålls bara i minnet medan den läses. Bara de tolkade fälten sparas. E-postadresser, telefonnummer, personnummer och webbadresser maskas först, och de enda annonstexter som sparas är de högst 50 maskade som jag granskar för hand som facit.'],
        },
      },
      {
        h: { en: 'Open to search once it holds', sv: 'Öppna för sök när driften håller' },
        p: {
          en: ['The site stayed out of Google while operations were shaky, and opened a week after the last outage.'],
          sv: ['Sajten var dold för Google medan driften svajade, och öppnades en vecka efter det senaste stoppet.'],
        },
      },
    ],
    nextH: { en: 'What is next', sv: 'Vad som händer härnäst' },
    next: {
      en: ['Pages per occupation, for job seekers.', 'Measure the AI reading of ads against the 50 hand-labelled ones, and show only what passes.', 'Filters on employment type and working hours.'],
      sv: ['Sidor per yrke, för den som söker jobb.', 'Mäta AI-läsningen av annonser mot de 50 handmärkta, och bara visa det som klarar gränserna.', 'Filter på anställningsform och arbetstid.'],
    },
    openApp: { en: 'Open Jobbpulsen', sv: 'Öppna Jobbpulsen' },
    closing: {
      en: 'The code is in a private repository for now. I am glad to walk through it.',
      sv: 'Koden ligger i ett privat repo tills vidare. Jag går gärna igenom den.',
    },
  },
};

const home = lang => (lang === 'sv' ? '/sv/' : '/');
export const casePath = (slug, lang) => `${lang === 'sv' ? '/sv/' : '/'}${STUDIES[slug].path}`;

function Study({ slug }) {
  const t = useT();
  const lang = useLang();
  const s = STUDIES[slug];
  const other = lang === 'sv' ? 'en' : 'sv';
  return (
    <>
      <nav className="case-bar" aria-label={t({ en: 'Page navigation', sv: 'Sidnavigering' })}>
        <a href={home(lang)}>← Adam Englund</a>
        <a href={casePath(slug, other)} hrefLang={other} lang={other}>{other === 'sv' ? 'Svenska' : 'English'}</a>
      </nav>
      <main className="case">
        <p className="case-kicker">{t({ en: 'Case study', sv: 'Fallstudie' })}</p>
        <h1>{t(s.title)}</h1>
        <p className="case-lede">{t(s.lede)}</p>
        <dl className="case-facts">
          {s.facts.map(f => (
            <div key={f.k.en}><dt>{t(f.k)}</dt><dd>{t(f.v)}</dd></div>
          ))}
        </dl>
        <p className="project-links">
          <a className="open-app" href={s.app} target="_blank" rel="noopener noreferrer">{t(s.openApp)}</a>
        </p>

        <h2>{t(s.problem.h)}</h2>
        <p>{t(s.problem.p)}</p>

        <h2>{t(s.flowH)}</h2>
        <ol className="flow">
          {s.flow.map(step => (
            <li key={step.t.en}><strong>{t(step.t)}</strong><span>{t(step.d)}</span></li>
          ))}
        </ol>
        <p>{t(s.flowNote)}</p>

        <h2>{t(s.decisionsH)}</h2>
        {s.decisions.map(d => (
          <section key={d.h.en} className="decision">
            <h3>{t(d.h)}</h3>
            {t(d.p).map(par => <p key={par.slice(0, 24)}>{par}</p>)}
          </section>
        ))}

        <h2>{t(s.nextH)}</h2>
        <ul>{t(s.next).map(n => <li key={n}>{n}</li>)}</ul>

        <p className="case-closing">{t(s.closing)}{' '}
          <a href={`${home(lang)}#contact`}>{t({ en: 'Get in touch', sv: 'Hör av dig' })}</a>
        </p>
        <p className="case-ai">{t({
          en: 'Built with AI assistance. The architecture and the decisions are mine.',
          sv: 'Byggt med AI-stöd. Arkitekturen och besluten är mina.',
        })}</p>
      </main>
      <footer>
        <p className="footerText">© Adam Englund 2019–{new Date().getFullYear()}</p>
        <p className="footerNote">{t({ en: 'Visits are counted anonymously, without cookies.', sv: 'Besök räknas anonymt, utan kakor.' })}</p>
      </footer>
    </>
  );
}

export default function CaseStudy({ slug, lang = 'en' }) {
  return (
    <LangProvider initial={lang}>
      <Study slug={slug} />
    </LangProvider>
  );
}
