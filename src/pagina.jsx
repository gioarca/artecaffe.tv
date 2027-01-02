// Compone l'HTML di una lingua. Lo usano il server di sviluppo (vite.config.js) e la build (scripts/prerender.js).
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import Landing from './landing/Landing.jsx';
import { LINGUE, percorso, testiDi } from './landing/testi/index.js';

export { LINGUE, percorso };

const sicuro = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

function testa(t, sito) {
  const url = (lingua) => new URL(percorso(lingua), sito).href;
  return [
    `<title>${sicuro(t.meta.titolo)}</title>`,
    `<meta name="description" content="${sicuro(t.meta.descrizione)}" />`,
    `<link rel="canonical" href="${url(t.lingua)}" />`,
    ...LINGUE.map(({ lingua }) => `<link rel="alternate" hreflang="${lingua}" href="${url(lingua)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${url(LINGUE[0].lingua)}" />`,
  ].join('\n    ');
}

export function componi(modello, lingua, sito, { corpo = true } = {}) {
  const t = testiDi(lingua);
  const html = corpo
    ? renderToString(
        <StrictMode>
          <Landing lingua={t.lingua} />
        </StrictMode>,
      )
    : '';
  return modello
    .replace('<html lang="it">', () => `<html lang="${t.lingua}">`)
    .replace('<!--testa-->', () => testa(t, sito))
    .replace('<!--pagina-->', () => html);
}
