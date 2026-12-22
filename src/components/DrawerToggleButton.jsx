import React from 'react';
import { useT } from '../i18n.jsx';

export default function DrawerToggleButton({ click, open, buttonRef }) {
  const t = useT();
  const label = open ? { en: 'Close menu', sv: 'Stäng menyn' } : { en: 'Open menu', sv: 'Öppna menyn' };
  return (
    <button ref={buttonRef} className="toggle-button" onClick={click} aria-label={t(label)} aria-expanded={open}>
      <div className="toggle-button__line" />
      <div className="toggle-button__line" />
      <div className="toggle-button__line" />
    </button>
  );
}
