// Partner data, scraped from obendrauf-stuttgart.de — Stand Oktober 2025
const PARTNERS = [
  // SÜD
  { name: "Begegnungsstätte Altes Feuerwehrhaus", short: "Altes Feuerwehrhaus", initials: "AF", offer: "Tagesessen & Getränke, Kursgebühren", addr: "Möhringer Str. 56, 70199 Stuttgart", bezirk: "Süd", photo: "assets/feuerwehrhaus.jpg" },
  { name: "Buch im Süden", short: "Buch im Süden", initials: "BS", offer: "Taschenbücher, Zeitschriften", addr: "Böblinger Straße 151, 70199 Stuttgart", bezirk: "Süd", photo: "assets/buchsueden.jpg" },
  { name: "Café Galao", short: "Café Galao", initials: "CG", offer: "Kaffee, Tagesessen", addr: "Tübinger Straße 90, 70178 Stuttgart", bezirk: "Süd", photo: "assets/galao.jpg" },
  { name: "Café Nachbarschafft", short: "Nachbarschafft", initials: "CN", offer: "Kaffee, Snacks", addr: "Gebrüder-Schmid-Weg 13, 70199 Stuttgart", bezirk: "Süd", photo: "assets/nachbarschafft.jpg" },
  { name: "Der Hundeladen Stuttgart", short: "Hundeladen", initials: "HL", offer: "Das ganze Sortiment", addr: "Möhringer Str. 127, 70199 Stuttgart", bezirk: "Süd", photo: "assets/hundeladen.jpg" },
  { name: "Patacon Obi Falafel Café", short: "Patacon Obi", initials: "PO", offer: "Tagesessen", addr: "Böblinger Straße 96, 70199 Stuttgart", bezirk: "Süd", photo: "assets/patacon.jpg" },
  { name: "Theater Rampe", short: "Theater Rampe", initials: "TR", offer: "Eintrittskarten und Getränke an der Bar", addr: "Filderstr. 47, 70180 Stuttgart", bezirk: "Süd", photo: "assets/rampe.jpg" },

  // WEST
  { name: "Coiffure Jasmin Fehrle", short: "Coiffure Fehrle", initials: "JF", offer: "Haarschnitt und/oder Pflegeprodukte", addr: "Rosenbergstr. 95, 70193 Stuttgart", bezirk: "West", photo: "assets/fehrle.jpg" },
  { name: "EKiZ West", short: "EKiZ West", initials: "EK", offer: "Mittagstisch", addr: "Ludwigstr. 41-43, 70176 Stuttgart", bezirk: "West", photo: "assets/ekiz.jpg" },
  { name: "Kulturverein Merlin", short: "Merlin", initials: "KM", offer: "Snack & Getränke", addr: "Augustenstraße 72, 70178 Stuttgart", bezirk: "West", photo: "assets/merlin.jpg" },
  { name: "Yoga Stuttgart", short: "Yoga Stuttgart", initials: "YS", offer: "Yogakurse", addr: "Schloßstraße 66, 70176 Stuttgart", bezirk: "West", photo: "assets/yoga.jpg" },
  { name: "Rosenau Kultur e.V.", short: "Rosenau", initials: "RK", offer: "Getränke an der Bar", addr: "Rotebühlstr. 109b, 70178 Stuttgart", bezirk: "West", photo: "assets/rosenau.jpg" },

  // OST
  { name: "Familienzentrum Gaisenhaus", short: "Gaisenhaus", initials: "FG", offer: "Getränke, Gebäck, Frühstücksbuffet", addr: "Hornbergstraße 99, 70188 Stuttgart", bezirk: "Ost", photo: "assets/gaisenhaus.jpg" },
  { name: "Wandel.Handel Plattsalat Ost", short: "Wandel.Handel", initials: "WH", offer: "Kaffee, Tee, Getränke", addr: "Wagenburgstraße 123, 70186 Stuttgart", bezirk: "Ost", photo: "assets/wandelhandel.jpg" },
  { name: "LABYRINTH Kulturcafé", short: "Labyrinth", initials: "LB", offer: "Tasse Tee, Kaffee oder etwas Süßem", addr: "Urbanstraße 64, 70182 Stuttgart", bezirk: "Ost", photo: "assets/labyrinth.jpg" },
  { name: "Necktar 127 Artspace", short: "Necktar 127", initials: "N7", offer: "Getränke und Kunst", addr: "Neckarstraße 127, 70192 Stuttgart", bezirk: "Ost", photo: "assets/necktar.jpg" },

  // BAD CANNSTATT
  { name: "Café Cännle", short: "Café Cännle", initials: "CC", offer: "Speisen, Getränke & Kuchen", addr: "Elwertstr. 4, 70372 Stuttgart", bezirk: "Cannstatt", photo: "assets/cannle.jpg" },
  { name: "Café Inselgrün", short: "Inselgrün", initials: "CI", offer: "Speisen, Getränke", addr: "Güterstraße 4, 70372 Stuttgart", bezirk: "Cannstatt", photo: "assets/inselgruen.jpg" },
  { name: "Schausteller Thaldorf & Söhne", short: "Thaldorf & Söhne", initials: "TS", offer: "Essen, Crêpes auf Festen", addr: "An diversen Veranstaltungen", bezirk: "Cannstatt", photo: "assets/thaldorf.jpg" },
  { name: "Zur Finca / Imbiss", short: "Zur Finca", initials: "ZF", offer: "Regionale Imbiss-Spezialitäten", addr: "Daimlerstr. 106, 70372 Stuttgart", bezirk: "Cannstatt", photo: "assets/finca.jpg" },

  // VAIHINGEN
  { name: "Circuleum", short: "Circuleum", initials: "CL", offer: "Getränke und Eintrittspreise", addr: "Ruppmannstr. 2, 70565 Stuttgart-Vaihingen", bezirk: "Vaihingen", photo: "assets/circuleum.jpg" },

  // WAIBLINGEN
  { name: "Kulturhaus Schwanen", short: "Schwanen", initials: "SW", offer: "Eintritt für Kulturveranstaltungen", addr: "Winnender Str. 4, 71334 Waiblingen", bezirk: "Waiblingen", photo: "assets/schwanen.jpg" },
];

const BEZIRKE = [
  { id: "Alle",      label: "Alle Stadtteile" },
  { id: "Süd",       label: "Süd" },
  { id: "West",      label: "West" },
  { id: "Ost",       label: "Ost" },
  { id: "Cannstatt", label: "Bad Cannstatt" },
  { id: "Vaihingen", label: "Vaihingen" },
  { id: "Waiblingen",label: "Waiblingen" },
];

// Color per Bezirk — all warm blues/blends, harmonised
const BEZIRK_COLOR = {
  "Süd":        "#4a86d6",
  "West":       "#6aa2c8",
  "Ost":        "#3a6db0",
  "Cannstatt":  "#7a9cd8",
  "Vaihingen":  "#5b8bbf",
  "Waiblingen": "#8ab0d4",
};

const GIFTS = [
  { title: "Ein Kaffee", sub: "warm in der Hand, geteilt mit der Stadt.", icon: "coffee" },
  { title: "Ein Eis für die Familie", sub: "auch wenn der Geldbeutel grad knapp ist.", icon: "icecream" },
  { title: "Ein Yogakurs", sub: "Pause für Alleinerziehende.", icon: "yoga" },
  { title: "Eine Schuhreparatur", sub: "damit jeder Schritt wieder sitzt.", icon: "shoe" },
  { title: "Ein Theaterabend", sub: "Kultur ist für alle da.", icon: "ticket" },
  { title: "Hundefutter", sub: "Treue Begleiter werden satt.", icon: "dog" },
  { title: "Ein Haarschnitt", sub: "und das Spiegelbild lacht zurück.", icon: "scissors" },
  { title: "Ein Mittagstisch", sub: "warm essen, in Gesellschaft.", icon: "plate" },
];

Object.assign(window, { PARTNERS, BEZIRKE, BEZIRK_COLOR, GIFTS });
