import { useT } from '../i18n.jsx';
import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';

// The map and its geodata are the heaviest part of the page, so they load only when the visitor gets near.
const TravelMap = lazy(() => import('./TravelMap.jsx'));

// Takes about as much room as the map will (see styles.css), so what is below does not move when it arrives.
function Loading() {
  const t = useT();
  return (
    <div className="map-loading">
      <p className="text-block center">{t({ en: "Where I've lived, worked and travelled. Loading the map…", sv: 'Där jag har bott, jobbat och rest. Laddar kartan…' })}</p>
    </div>
  );
}

// The section and its heading stay in place while the map loads, so a jump here from the menu ends up at the heading.
export default function LazyMap() {
  const t = useT();
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (show) return;
    if (!('IntersectionObserver' in window)) { setShow(true); return; }
    const io = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) setShow(true);
    }, { rootMargin: '800px 0px' });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [show]);

  return (
    <section id="map" ref={ref} className="page map-page">
      <h2 className="page-header">{t({ en: 'Map', sv: 'Karta' })}</h2>
      {show ? <Suspense fallback={<Loading />}><TravelMap /></Suspense> : <Loading />}
    </section>
  );
}
