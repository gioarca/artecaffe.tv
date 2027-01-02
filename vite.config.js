import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// In sviluppo /en e /de rispondono con la lingua giusta. Online le pagine le scrive scripts/prerender.js.
const lingue = {
  name: 'lingue',
  apply: 'serve',
  async transformIndexHtml(html, { server, originalUrl = '/' }) {
    if (!server) return html;
    const { componi } = await server.ssrLoadModule('/src/pagina.jsx');
    const { pathname, origin } = new URL(originalUrl, 'http://localhost:5173');
    return componi(html, pathname.split('/')[1], origin, { corpo: false });
  },
};

export default defineConfig({ plugins: [react(), tailwindcss(), lingue] });
