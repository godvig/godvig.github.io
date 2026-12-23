import React, { useEffect, useRef, useState } from 'react';
import Header from './components/Header.jsx';
import MenuItems from './components/MenuItems.jsx';
import SideDrawer from './components/SideDrawer.jsx';
import DrawerToggleButton from './components/DrawerToggleButton.jsx';
import Backdrop from './components/Backdrop.jsx';
import Home from './components/Home.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import LazyMap from './components/LazyMap.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import { LangProvider } from './i18n.jsx';

// The browser tab's title. The build writes it into the two start pages (scripts/prerender.mjs),
// and it follows when the visitor switches language.
// The part after the name starts with a capital letter, because search engines sometimes show the name last.
export const TITLE = {
  en: 'Adam Englund – Systems integration and data',
  sv: 'Adam Englund – Systemintegration och data',
};

export default function App({ lang = 'en' }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const close = () => setDrawerOpen(false);
  const button = useRef(null);

  // Escape closes the drawer and puts the keyboard back on the button that opened it.
  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = e => {
      if (e.key !== 'Escape') return;
      close();
      button.current.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  return (
    <LangProvider initial={lang} title={TITLE}>
      {/* From 900 px the menu is a row of links. Below that it is a button and a drawer (see styles.css). */}
      <nav className="top-menu"><MenuItems /></nav>
      <div className="menu-bar" />
      <DrawerToggleButton open={drawerOpen} click={() => setDrawerOpen(o => !o)} buttonRef={button} />
      <SideDrawer show={drawerOpen} onNavigate={close} />
      {drawerOpen && <Backdrop click={close} />}

      <Header />
      <main>
        <Home />
        <Projects />
        <About />
        <Experience />
        <LazyMap />
        <Contact />
      </main>
      <Footer />
    </LangProvider>
  );
}
