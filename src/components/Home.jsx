import React from 'react';
import { useT } from '../i18n.jsx';

export default function Home() {
  const t = useT();
  return (
    <section id="home" className="section2">
      <div className="rowsection">
        <div className="hello">
          <h1>Adam Englund</h1>
          <p className="lead">{t({
            en: 'I connect systems and make complicated data easy to understand.',
            sv: 'Jag kopplar ihop system och gör krånglig data begriplig.',
          })}</p>
          <p className="tagline">{t({
            en: 'Engineer and economist based in Gothenburg. I work with system integrations and build tools that I want to use myself.',
            sv: 'Civilingenjör och ekonom i Göteborg. Jag arbetar med systemintegrationer och bygger verktyg som jag själv vill använda.',
          })}</p>
        </div>
        <div className="piccontainer">
          <img className="cv-pic" src="/img/pictures/portrait.jpg" alt="Adam Englund" width="600" height="720" />
        </div>
      </div>
      <a className="arrow" href="#about" aria-label={t({ en: 'Scroll down', sv: 'Scrolla ner' })} />
    </section>
  );
}
