# artecaffe.tv
Il sito del bar più chill e fico di Treviso

Landing page di **artecaffè**, già Caffè d'arte, in piazza Silvio Trentin 3 a Treviso. React 19, Vite 8, Tailwind 4.

Online: https://artecaffe.netlify.app

## Avvio

Serve Node 20.19 o 22.12 in su.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # crea dist/
npm run preview   # prova la versione compilata
```

## Dove mettere le mani

| File | Contenuto |
|---|---|
| `src/landing/testi/` | tutti i testi, un file per lingua: `it.js`, `en.js`, `de.js` |
| `src/landing/content.js` | dati uguali in tutte le lingue: indirizzo, orari, fasce della giornata, mostra in corso (`MOSTRA`), foto di apertura (`FOTO`), dati legali (`AZIENDA`) |
| `src/landing/landing-theme.css` | colori e caratteri |
| `src/landing/Landing.jsx` | sezioni della pagina |
| `src/landing/Footer.jsx` | dati legali e firma |
| `src/landing/Scena.jsx` | disegno dell'interno, visibile finché `FOTO` è `null` |
| `src/landing/Segni.jsx` | marchio, peperoncino, timbro, motivo a foglie, icone |
| `public/` | marchio e favicon in SVG, `_headers` per Netlify |

## Lingue

Italiano in `/`, inglese in `/en`, tedesco in `/de`. `npm run build` scrive una pagina HTML completa per lingua, quindi il testo si vede subito, senza aspettare JavaScript o un server. Ogni pagina ha titolo, descrizione e `hreflang` propri.

- **Cambiare un testo:** modificarlo nei tre file di `src/landing/testi/`.
- **Aggiungere una lingua:** copiare `en.js`, tradurlo e inserirlo in `LINGUE` in `testi/index.js`. Menu, indirizzo e `hreflang` si aggiornano da soli.
- **Dominio:** gli indirizzi completi usano la variabile `URL` di Netlify, cioè il dominio principale del progetto.

## Palette e caratteri

| Colore | Variabile | Hex |
|---|---|---|
| Panna | `--color-panna` | #F6EAD7 |
| Marrone | `--color-marrone` | #4A2A1A |
| Arancione | `--color-tostatura` | #EE7B30 |
| Verde | `--color-verde` | #2F6E3B |
| Rosso | `--color-peperoncino` | #C62B1D |

Unbounded per nome e titoli, DM Sans per i testi, DM Mono per gli orari.

## Pubblicazione

`netlify.toml` contiene già comando e cartella di build. Collegando il repo al progetto Netlify, ogni push su `main` aggiorna il sito.

## Prima del lancio

- [ ] Confermare con il locale le voci `DA CONFERMARE` in `content.js`: orari, chiusura domenicale, proposte del bar, fuori menu
- [ ] Far rileggere inglese e tedesco a un madrelingua
- [ ] Sostituire i dati fac-simile di `AZIENDA` in `content.js`
- [ ] Togliere `public/_headers`, che chiede ai motori di ricerca di non indicizzare il sito
- [ ] Aggiornare l'account Instagram quando viene rinominato
