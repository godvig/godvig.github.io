import React from 'react';
import { useT, useLang, useSetLang, langPath } from '../i18n.jsx';

export default function Footer() {
  const t = useT();
  const lang = useLang();
  const setLang = useSetLang();
  const other = lang === 'sv' ? 'en' : 'sv';
  return (
    <footer>
      <p className="footerText">© Adam Englund 2019–{new Date().getFullYear()}</p>
      <p className="footerNote">
        {t({ en: 'Visits are counted anonymously, without cookies.', sv: 'Besök räknas anonymt, utan kakor.' })}
        {' · '}
        {/* A real link, so search engines find the other language; for visitors it switches in place like the flags do. */}
        <a href={langPath(other)} hrefLang={other} lang={other} onClick={e => { e.preventDefault(); setLang(other); window.scrollTo(0, 0); }}>
          {other === 'sv' ? 'På svenska' : 'In English'}
        </a>
      </p>
    </footer>
  );
}
