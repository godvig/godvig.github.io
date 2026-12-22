import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import CaseStudy from './components/CaseStudy.jsx';
import NotFound from './components/NotFound.jsx';

export { TITLE } from './App.jsx';
export { STUDIES, casePath } from './components/CaseStudy.jsx';
export const render = (lang = 'en') => renderToString(<App lang={lang} />);
export const renderCase = (slug, lang = 'en') => renderToString(<CaseStudy slug={slug} lang={lang} />);
export const renderNotFound = () => renderToString(<NotFound />);
