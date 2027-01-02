// Dopo "vite build" scrive una pagina completa per lingua: dist/index.html, dist/en.html, dist/de.html.
// Netlify le serve come /, /en e /de.
import { readFile, writeFile } from "node:fs/promises";
import { createServer } from "vite";

// Su Netlify URL è l'indirizzo principale del sito: cambia da solo quando si collega il dominio.
const sito = process.env.URL || "https://artecaffetreviso.it";

const vite = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
});
try {
  const { componi, LINGUE, percorso } =
    await vite.ssrLoadModule("/src/pagina.jsx");
  const modello = await readFile("dist/index.html", "utf8");
  for (const segno of ["<!--testa-->", "<!--pagina-->"]) {
    if (!modello.includes(segno))
      throw new Error(`Manca ${segno} in index.html`);
  }
  for (const { lingua } of LINGUE) {
    const nome = percorso(lingua) === "/" ? "index" : lingua;
    await writeFile(`dist/${nome}.html`, componi(modello, lingua, sito));
    console.log(`dist/${nome}.html`);
  }
} finally {
  await vite.close();
}
