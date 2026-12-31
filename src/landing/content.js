// Testi e dati della landing. Le voci segnate DA CONFERMARE vanno verificate con il locale prima di andare online.

export const LOCALE = {
  indirizzo: "Piazza Silvio Trentin 3",
  citta: "Treviso",
  mappa:
    "https://www.google.com/maps/search/?api=1&query=Piazza+Silvio+Trentin+3+Treviso",
  // DA CONFERMARE: orari presi da Restaurant Guru, domenica dedotta
  orari: [
    { giorni: "Dal lunedì al sabato", ore: "7:00–19:30" },
    { giorni: "Domenica", ore: "chiuso" },
  ],
  // l'account attuale, finché non viene rinominato
  instagram: "caffedarte_treviso",
};

// Foto del locale per l'apertura: { src: '/foto/sala.jpg', alt: '…' }. Finché è null si vede il disegno.
export const FOTO = null;

// null finché non c'è una mostra da annunciare. Esempio:
// { titolo: '…', artista: '…', date: 'Dal 10 gennaio al 28 febbraio', immagine: '/mostre/opera.jpg', alt: '…' }
export const MOSTRA = null;

// DA CONFERMARE: fasce e proposte. "icona" è una di quelle in Segni.jsx
export const GIORNATA = [
  {
    nome: "Colazione",
    ore: "dalle 7",
    testo: "Caffè, cappuccino e brioche.",
    icona: "brioche",
  },
  {
    nome: "Pranzo",
    ore: "dalle 11",
    testo: "Un tramezzino o un'insalatona al banco o seduti.",
    icona: "tramezzino",
  },
  {
    nome: "Pomeriggio",
    ore: "dalle 15",
    testo: "Un altro caffè, chiacchierando e osservando il centro.",
    icona: "caffe",
  },
  {
    nome: "Aperitivo",
    ore: "dalle 18",
    testo: "Uno spritz e un tramezzino, che vuoi di più?",
    icona: "spritz",
  },
];

// DA CONFERMARE: drink della casa, dal menu della brand identity. null per nasconderlo
export const FUORI_MENU = {
  nome: "Cioccolata al peperoncino",
  testo: "Cacao, latte e un pizzico di coraggio.",
};

// Dati legali del footer. FAC-SIMILE tranne la partita IVA: vanno sostituiti prima di andare online.
export const AZIENDA = {
  titolare: "Nome Cognome",
  forma: "Ditta Individuale",
  indirizzo: "Piazza Silvio Trentin 3 · 31100 Treviso (TV) · Italia",
  partitaIva: "05655930260",
  codiceFiscale: "XXXXXX00X00X000X",
  sedeLegale: "Via Esempio, 1 - Treviso (TV) - 31100",
  email: "nome@esempio.it",
  motto: "Forte il caffè, leggera la giornata.",
};
