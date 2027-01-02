// "15:00" diventa "3 pm", "19:30" diventa "7:30 pm"
function ora(h) {
  const [ore, minuti] = h.split(":").map(Number);
  return `${ore % 12 || 12}${minuti ? `:${String(minuti).padStart(2, "0")}` : ""} ${ore < 12 ? "am" : "pm"}`;
}

export default {
  lingua: "en",
  nomeLingua: "English",
  meta: {
    titolo: "artecaffè, coffee and art in Treviso",
    descrizione:
      "artecaffè, formerly Caffè d'arte: coffee and exhibitions in Piazza Silvio Trentin 3, Treviso, Italy.",
  },
  sezioni: "Sections",
  lingue: "Languages",
  menu: { bar: "The bar", mostre: "Exhibitions", dove: "Find us" },
  scena:
    "Inside a café: paintings on the wall, two small tables with coffee cups, the counter with its espresso machine and a window onto the arcades",
  timbro: "Stamp: artecaffè, breakfast and aperitifs, Treviso",
  motto: "Strong coffee, lighter days.",
  intro:
    "We used to be called Caffè d’arte. The name is new, the square is the same: you come in for a coffee and stay for the paintings.",
  ora,
  dalle: (h) => `from ${h}`,
  giornata: {
    titolo: "A day at the bar",
    sabato: (ora) => `Saturdays until ${ora}.`,
    colazione: {
      nome: "Breakfast",
      testo: "Coffee, cappuccino and croissants.",
    },
    pranzo: {
      nome: "Lunch",
      testo: "A tramezzino or a big salad, at the counter or at a table.",
    },
    pomeriggio: {
      nome: "Afternoon",
      testo: "Another coffee, chatting and watching the town centre.",
    },
    aperitivo: {
      nome: "Aperitivo",
      testo: "A spritz and a tramezzino. What more could you want?",
    },
  },
  fuoriMenu: {
    etichetta: "Off the menu",
    nome: "Chilli hot chocolate",
    testo: "Cocoa, milk and a pinch of courage.",
  },
  mostre: {
    titolo: "The next exhibition is in the making",
    testo: "We’ll announce the artist and dates on Instagram.",
    segui: (account) => `Follow ${account}`,
    cornice: "The next artwork goes here",
  },
  dove: {
    feriali: "Monday to Friday",
    sabato: "Saturday",
    orario: (apre, chiude) => `${ora(apre)}–${ora(chiude)}`,
    domenica: "Sunday",
    chiuso: "closed",
    mappa: "Open in Google Maps",
  },
  footer: {
    partitaIva: "VAT no. (P.IVA)",
    sedeLegale: "Registered office",
    gia: "formerly Caffè d’arte",
  },
};
