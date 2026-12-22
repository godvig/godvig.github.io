import React from 'react';
import { useT } from '../i18n.jsx';
import { LINKEDIN, GITHUB, EMAIL } from '../data/contact.js';

const profiles = [
  { id: 'linkedin', href: LINKEDIN, label: 'LinkedIn' },
  { id: 'github', href: GITHUB, label: 'GitHub' },
  { id: 'couchsurfing', href: 'https://couchsurfing.com/adam-englund', label: 'Couchsurfing' },
];

export default function Contact() {
  const t = useT();
  return (
    <section id="contact" className="page contact">
      <h2 className="page-header">{t({ en: 'Get in touch', sv: 'Hör av dig' })}</h2>
      <p className="text-block contact-intro">{t({
        en: 'Write to me, in English or Swedish. About an integration, one of the tools, or a place I should visit.',
        sv: 'Kontakta mig gärna, på svenska eller engelska. Om en integration, ett av verktygen eller en plats jag borde resa till.',
      })}</p>

      <div className="contact-container">
        {profiles.map(p => (
          <a key={p.id} className="contact-box" href={p.href} aria-label={p.label}>
            <span className={`profile-pic ${p.id}-pic`} />
            <span className={`profile-logo ${p.id}-logo`} />
          </a>
        ))}
      </div>

      <div className="phonemail">
        <a href={`mailto:${EMAIL}`}><span className="icon mail" />{EMAIL}</a>
      </div>
    </section>
  );
}
