// Dati uguali in tutte le lingue. I testi sono in testi/it.js, testi/en.js e testi/de.js.
// Le voci segnate DA CONFERMARE vanno verificate con il locale prima di andare online.

export const LOCALE = {
  indirizzo: "Piazza Silvio Trentin 3",
  citta: "Treviso",
  mappa: "https://maps.app.goo.gl/h3YPGVFFKpwupzyu6",
  // DA CONFERMARE: orari presi da Restaurant Guru, domenica dedotta
  // ogni lingua li scrive a modo suo: 19:30, 7:30 pm
  orari: { apre: "7:00", chiude: "20:00" },
  orarisabato: { apre: "7:00", chiude: "15:00" },
  // l'account attuale, finché non viene rinominato
  instagram: "caffedarte_treviso",
};

// Foto del locale per l'apertura: { src: "/foto/sala.jpg", alt: { it: "…", en: "…", de: "…" } }. Finché è null si vede il disegno.
export const FOTO = null;

// null finché non c'è una mostra da annunciare. Esempio:
// {
//   titolo: "…", artista: "…", immagine: "/mostre/opera.jpg",
//   date: { it: "Dal 10 gennaio al 28 febbraio", en: "10 January to 28 February", de: "10. Januar bis 28. Februar" },
//   alt: { it: "…", en: "…", de: "…" },
// }
export const MOSTRA = null;

// DA CONFERMARE: fasce della giornata. "dalle" è l'ora di inizio, "icona" è una di quelle in Segni.jsx.
// Nome e testo di ogni fascia sono in testi/, sotto la stessa chiave.
export const GIORNATA = [
  { chiave: "colazione", dalle: "7:00", icona: "brioche" },
  { chiave: "pranzo", dalle: "11:00", icona: "tramezzino" },
  { chiave: "pomeriggio", dalle: "15:00", icona: "caffe" },
  { chiave: "aperitivo", dalle: "18:00", icona: "spritz" },
];

// DA CONFERMARE: drink della casa, dal menu della brand identity. false per nasconderlo
export const FUORI_MENU = true;

// Dati legali del footer. FAC-SIMILE tranne la partita IVA: vanno sostituiti prima di andare online.
export const AZIENDA = {
  titolare: "Annagiulia Vergari",
  forma: "Ditta Individuale",
  indirizzo: "Piazza Silvio Trentin 3 · 31100 Treviso (TV) · Italia",
  partitaIva: "05655930260",
  codiceFiscale: "",
  sedeLegale: "Piazza Silvio Trentin 3 - 31100 Treviso (TV), Italia",
  email: "artecaffe.tv@gmail.com",
};
