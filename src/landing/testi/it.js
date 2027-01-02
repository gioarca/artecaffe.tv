export default {
  lingua: "it",
  nomeLingua: "Italiano",
  meta: {
    titolo: "artecaffè, caffè e mostre a Treviso",
    descrizione:
      "artecaffè, già Caffè d'arte: caffè e mostre in piazza Silvio Trentin 3 a Treviso.",
  },
  sezioni: "Sezioni",
  lingue: "Lingue",
  menu: { bar: "Il bar", mostre: "Le mostre", dove: "Dove siamo" },
  scena:
    "L'interno di un caffè: quadri alla parete, due tavolini con le tazzine, il banco con la macchina del caffè e una finestra sui portici",
  timbro: "Timbro: artecaffè, colazioni e aperitivi, Treviso",
  motto: "Forte il caffè, leggera la giornata.",
  intro:
    "Prima ci chiamavamo Caffè d’arte. Il nome è nuovo, la piazza è la stessa: si entra per un caffè e si resta a guardare i quadri.",
  ora: (h) => h.replace(":00", ""),
  dalle: (h) => `dalle ${h}`,
  giornata: {
    titolo: "La giornata al bar",
    sabato: (ora) => `Il sabato fino alle ${ora}.`,
    colazione: { nome: "Colazione", testo: "Caffè, cappuccino e brioche." },
    pranzo: {
      nome: "Pranzo",
      testo: "Un tramezzino o un'insalatona al banco o seduti.",
    },
    pomeriggio: {
      nome: "Pomeriggio",
      testo: "Un altro caffè, chiacchierando e osservando il centro.",
    },
    aperitivo: {
      nome: "Aperitivo",
      testo: "Uno spritz e un tramezzino, che vuoi di più?",
    },
  },
  fuoriMenu: {
    etichetta: "Fuori menu",
    nome: "Cioccolata al peperoncino",
    testo: "Cacao, latte e un pizzico di coraggio.",
  },
  mostre: {
    titolo: "La prossima mostra è in preparazione",
    testo: "Artista e date li annunciamo su Instagram.",
    segui: (account) => `Segui ${account}`,
    cornice: "Qui va la prossima opera",
  },
  dove: {
    feriali: "Dal lunedì al venerdì",
    sabato: "Sabato",
    orario: (apre, chiude) => `${apre}–${chiude}`,
    domenica: "Domenica",
    chiuso: "chiuso",
    mappa: "Apri in Google Maps",
  },
  footer: {
    partitaIva: "P.IVA",
    sedeLegale: "Sede legale",
    gia: "già Caffè d’arte",
  },
};
