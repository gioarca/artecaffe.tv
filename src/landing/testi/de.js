export default {
  lingua: "de",
  nomeLingua: "Deutsch",
  meta: {
    titolo: "artecaffè, Kaffee und Kunst in Treviso",
    descrizione:
      "artecaffè, früher Caffè d'arte: Kaffee und Ausstellungen an der Piazza Silvio Trentin 3 in Treviso, Italien.",
  },
  sezioni: "Bereiche",
  lingue: "Sprachen",
  menu: { bar: "Die Bar", mostre: "Ausstellungen", dove: "Anfahrt" },
  scena:
    "Das Innere eines Cafés: Bilder an der Wand, zwei kleine Tische mit Kaffeetassen, die Theke mit der Espressomaschine und ein Fenster zu den Arkaden",
  timbro: "Stempel: artecaffè, Frühstück und Aperitif, Treviso",
  motto: "Starker Kaffee, leichte Tage.",
  intro:
    "Früher hießen wir Caffè d’arte. Der Name ist neu, der Platz ist derselbe: Man kommt auf einen Kaffee herein und bleibt wegen der Bilder.",
  ora: (h) => h.replace(":00", ""),
  dalle: (h) => `ab ${h} Uhr`,
  giornata: {
    titolo: "Ein Tag in der Bar",
    sabato: (ora) => `Samstags bis ${ora} Uhr.`,
    colazione: {
      nome: "Frühstück",
      testo: "Kaffee, Cappuccino und Croissants.",
    },
    pranzo: {
      nome: "Mittag",
      testo:
        "Ein Tramezzino oder ein großer Salat, an der Theke oder am Tisch.",
    },
    pomeriggio: {
      nome: "Nachmittag",
      testo:
        "Noch ein Kaffee, beim Plaudern und mit Blick auf die Altstadt.",
    },
    aperitivo: {
      nome: "Aperitivo",
      testo: "Ein Spritz und ein Tramezzino. Was will man mehr?",
    },
  },
  fuoriMenu: {
    etichetta: "Nicht auf der Karte",
    nome: "Heiße Schokolade mit Chili",
    testo: "Kakao, Milch und eine Prise Mut.",
  },
  mostre: {
    titolo: "Die nächste Ausstellung ist in Vorbereitung",
    testo: "Künstler und Termine geben wir auf Instagram bekannt.",
    segui: (account) => `${account} folgen`,
    cornice: "Hier hängt bald das nächste Werk",
  },
  dove: {
    feriali: "Montag bis Freitag",
    sabato: "Samstag",
    orario: (apre, chiude) => `${apre}–${chiude} Uhr`,
    domenica: "Sonntag",
    chiuso: "geschlossen",
    mappa: "In Google Maps öffnen",
  },
  footer: {
    partitaIva: "USt-Nr. (P.IVA)",
    sedeLegale: "Firmensitz",
    gia: "früher Caffè d’arte",
  },
};
