import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import CaseStudy from './components/CaseStudy.jsx';

export { STUDIES, casePath } from './components/CaseStudy.jsx';
export const render = (lang = 'en') => renderToString(<App lang={lang} />);
export const renderCase = (slug, lang = 'en') => renderToString(<CaseStudy slug={slug} lang={lang} />);
