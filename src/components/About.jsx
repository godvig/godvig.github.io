import React from 'react';
import { useT } from '../i18n.jsx';

const paragraphs = [
  {
    en: "I'm a Swede who grew up in Luxembourg and has since lived, studied or worked in the UK, Canada, Italy, Taiwan and Spain. I hold degrees in industrial engineering and innovation management from Chalmers and in economics from Lund University, and I like working where business and technology meet.",
    sv: 'Jag är svensk, uppvuxen i Luxemburg, och har sedan dess bott, pluggat eller jobbat i Storbritannien, Kanada, Italien, Taiwan och Spanien. Jag har examen i industriell ekonomi och innovationsekonomi från Chalmers och i nationalekonomi från Lunds universitet. Jag trivs bäst där affär och teknik möts.',
  },
  {
    en: "Today I'm an Application Specialist at Centiro, connecting global retailers' warehouse systems to Centiro's transport management platform. I like the whole chain: talking to the customer, finding the real problem and shipping the fix myself.",
    sv: 'I dag är jag applikationsspecialist på Centiro, där jag kopplar ihop globala varumärkens lagersystem med Centiros transportplattform. Jag gillar hela kedjan: att prata med kunden, hitta det verkliga problemet och själv leverera lösningen.',
  },
  {
    en: "In my spare time I build tools, often on open data: a daily gauge of the Swedish job market, a tax calculator, a chess trainer that plays like your next opponent and a family-history app. You'll find them above, most with open code on GitHub.",
    sv: 'På fritiden bygger jag verktyg, ofta på öppna data: en daglig mätare av arbetsmarknaden, en skatteräknare, en schacktränare som spelar som din nästa motståndare och en släktforskningsapp. Du hittar dem ovan, de flesta med öppen kod på GitHub.',
  },
];

export default function About() {
  const t = useT();
  return (
    <section id="about" className="page">
      <h2 className="page-header">{t({ en: 'About', sv: 'Om mig' })}</h2>
      <div className="text-block">
        {paragraphs.map((p, i) => <p key={i}>{t(p)}</p>)}
      </div>
    </section>
  );
}
