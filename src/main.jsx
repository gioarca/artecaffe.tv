import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/unbounded';
import '@fontsource-variable/dm-sans';
import '@fontsource/dm-mono/400.css';
import '@fontsource/dm-mono/500.css';
import Landing from './landing/Landing.jsx';
import './index.css';

const root = document.getElementById('root');
const pagina = (
  <StrictMode>
    <Landing lingua={document.documentElement.lang} />
  </StrictMode>
);

// online la pagina arriva già scritta nell'HTML, in sviluppo la disegna il browser
if (root.firstElementChild) hydrateRoot(root, pagina);
else createRoot(root).render(pagina);
