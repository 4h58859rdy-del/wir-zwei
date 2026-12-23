// Ein passender Weblink zu jeder Idee aus suggestions.js.
// Schlüssel = id des Vorschlags, Wert = [Adresse, Beschriftung auf der Karte].
// Für Orte die offizielle Seite oder die Tourismus-Seite, für allgemeine Ideen
// ein Anbieter in der Nähe oder eine gute Anleitung. Wo es keine einzelne
// passende Seite gibt, öffnet sich eine Suche rund um Wermelskirchen/Remscheid.

const maps = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const youtube = (q) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;

export const LINKS = {
  // Aus der Region
  "loc-muengsten": ["https://www.dasbergische.de/poi/brueckenpark-muengsten-und-muengstener-bruecke", "Infos zum Brückenpark"],
  "loc-schlossburg": ["https://www.schlossburg.de/", "Webseite von Schloss Burg"],
  "loc-roentgen": ["https://roentgenmuseum.de/", "Webseite des Museums"],
  "loc-werkzeug": ["https://historisches-zentrum-remscheid.de/werkzeugmuseum/", "Webseite des Museums"],
  "loc-lennep": [maps("Restaurant Altstadt Lennep Remscheid"), "Restaurants in Lennep finden"],
  "loc-balkantrasse": ["https://www.dasbergische.de/tour/https-einfach-bergisch-radeln-de-bergischer-panorama-radweg", "Strecke und Karte ansehen"],
  "loc-eschbach": ["https://www.ich-geh-wandern.de/rundwanderung-eschbachtalsperre-und-panzertalsperre", "Rundweg ansehen"],
  "loc-dhuenn": ["https://www.ich-geh-wandern.de/dh%C3%BCnntalsperre-bergisches-land-die-sieben-sch%C3%B6nsten-rundwanderwege", "Die sieben schönsten Runden"],
  "loc-bever": ["https://www.dasbergische.de/poi/bevertalsperre", "Infos zur Bever-Talsperre"],
  "loc-h2o": ["https://www.h2o-badeparadies.de/", "Webseite des H2O"],
  "loc-teootto": ["https://www.teo-otto-theater.de/", "Spielplan und Karten"],
  "loc-streifzug": ["https://www.dasbergische.de/tour/eifgenbachweg-streifzug-5", "Tour: Eifgenbachweg"],
  "loc-weihnachtsmarkt": ["https://www.alle-weihnachtsmaerkte.de/weihnachtsmaerkte/bergisches-land/", "Märkte und Termine"],

  // Allgemein
  "gen-cook": ["https://www.rewe.de/rezepte/", "Rezeptideen ansehen"],
  "gen-movienight": ["https://www.justwatch.com/de", "Filme und Streaming finden"],
  "gen-boardgame": ["https://www.gamepro.de/artikel/empfehlenswerte-brettspiele-fuer-zwei-personen,3422719.html", "7 Brettspiele für zwei"],
  "gen-photowalk": ["https://www.foto-erhardt.de/blog/tipps-fuer-geniale-fotoprojekte.html", "Ideen für Fotoprojekte"],
  "gen-breakfast": ["https://www.rewe.de/ernaehrung/fruehstuecksideen/", "Frühstücksideen ansehen"],
  "gen-questions": ["https://www.srf.ch/kultur/gesellschaft-religion/experiment-zum-verlieben-diese-36-fragen-machen-verliebt", "Zu den 36 Fragen"],
  "gen-sunset": ["https://www.timeanddate.de/sonne/deutschland/remscheid", "Sonnenuntergang heute"],
  "gen-stars": ["https://www.timeanddate.de/astronomie/nachthimmel/deutschland/remscheid", "Nachthimmel heute"],
  "gen-restaurant": [maps("Restaurant Wermelskirchen Remscheid"), "Restaurants in der Nähe"],
  "gen-letters": ["https://studyflix.de/allgemeinwissen/liebesbrief-6550", "Tipps für den Brief"],
  "gen-dance": [youtube("Discofox Grundschritt lernen"), "Discofox-Videos ansehen"],
  "gen-bake": ["https://www.rewe.de/rezeptsammlung/plaetzchen/", "Plätzchen-Rezepte ansehen"],
  "gen-snow": ["https://www.adac.de/der-adac/regionalclubs/nrw/rodelpisten-in-nrw/", "Rodelhänge in NRW"],
  "gen-picnic": ["https://www.rewe.de/ernaehrung/picknick/", "Picknick-Rezepte und Tipps"],
  "gen-ice": ["https://eissporthalle-solingen.de/", "Eissporthalle Solingen"],
  "gen-bucket": ["https://bridebook.com/de/article/bucket-list-fuer-paare-41-dinge-die-ihr-einmal-im-leben-zusammen-machen-solltet", "41 Ideen für eure Liste"],
  "gen-noscreen": ["https://www.marriage.com/de/advice/relationship/digital-detox-couples/", "8 Ideen ohne Bildschirm"],
  "gen-climb": ["https://boulderhalle-prisma.de/", "Boulderhalle Prisma"],
  "gen-wellness": ["https://utopia.de/ratgeber/gesichtsmaske-selber-machen-natuerliche-rezepte-fuer-reine-haut_119486/", "Gesichtsmasken selber machen"],
  "gen-roadtrip": ["https://koeln.mitvergnuegen.com/2024/paerchen-ausfluege/", "11 Ausflüge für Paare"],
  "gen-escape": ["https://www.rscape.de/", "Escape Room in Remscheid"],
  "gen-pottery": ["https://gokonfetti.com/de-de/e/keramik-bemalen-workshop-in-wuppertal-xl4qnm/", "Workshop in Wuppertal"],
  "gen-karaoke": [youtube("Karaoke deutsch Duett"), "Karaoke-Duette auf YouTube"],
  "gen-bowling": ["https://altepapierfabrik.eu/angebote/bowling", "Bowling in Wuppertal"],
  "gen-minigolf": ["https://altepapierfabrik.eu/angebote/3d-schwarzlicht-minigolf", "Schwarzlicht in Wuppertal"],
  "gen-sushi": ["https://www.rewe.de/ernaehrung/sushi-selber-machen/", "Anleitung zum Rollen"],
  "gen-pizza": ["https://www.rewe.de/rezepte/original-italienischer-pizzateig/", "Rezept für Pizzateig"],
  "gen-fondue": ["https://www.rewe.de/ernaehrung/raclette-rezepte/", "Raclette-Ideen ansehen"],
  "gen-cocktail": ["https://www.rewe.de/rezeptsammlung/cocktail/", "Cocktail-Rezepte ansehen"],
  "gen-tasting": ["https://www.schokoladen.de/schokoladenverkostung-selber-machen-anleitung-fuer-ein-tasting/", "Anleitung fürs Verkosten"],
  "gen-brunch": ["https://www.lecker.de/brunch-rezepte-fuer-gemuetliche-vormittage-51757.html", "Brunch-Rezepte ansehen"],
  "gen-cafe": [maps("Café Wermelskirchen Remscheid"), "Cafés in der Nähe"],
  "gen-streetfood": ["https://rausgegangen.de/wuppertal/kategorie/food-und-drinks/", "Termine rund um Wuppertal"],
  "gen-museum": ["https://von-der-heydt-museum.de/", "Von der Heydt-Museum"],
  "gen-concert": ["https://rausgegangen.de/wuppertal/kategorie/konzerte-und-musik/", "Konzerte rund um Wuppertal"],
  "gen-comedy": ["https://rausgegangen.de/wuppertal/kategorie/shows-und-performances/", "Shows rund um Wuppertal"],
  "gen-library": [maps("Buchhandlung Wermelskirchen Remscheid"), "Buchläden in der Nähe"],
  "gen-flea": ["https://rausgegangen.de/wuppertal/kategorie/markt/", "Märkte rund um Wuppertal"],
  "gen-sport": ["https://rainbow-park.de/sportarten/badminton/", "Badminton im Rainbow Park"],
  "gen-run": ["https://www.runnersworld.de/trainingsplaene/laufen-einsteiger-30-minuten-ohne-pause/", "Laufplan für Einsteiger"],
  "gen-swim": ["https://www.mediterana.de/", "Therme Mediterana"],
  "gen-trampoline": ["https://www.crazy-jump.de/", "Trampolinhalle Crazy Jump"],
  "gen-lasertag": ["https://www.laserarena-solingen.de/", "Laserarena Solingen"],
  "gen-bike": ["https://www.outdooractive.com/de/radtouren/wermelskirchen/radfahren-in-wermelskirchen/1463570/", "Radtouren in der Nähe"],
  "gen-sunrise": ["https://www.timeanddate.de/sonne/deutschland/remscheid", "Sonnenaufgang heute"],
  "gen-campfire": ["https://www.rewe.de/ernaehrung/stockbrot/", "Rezept für Stockbrot"],
  "gen-geocache": ["https://www.geocaching.com/play", "Geocaching starten"],
  "gen-zoo": ["https://www.naturparkbergischesland.de/poi/der-gruene-zoo-wuppertal", "Der Grüne Zoo Wuppertal"],
  "gen-lights": ["https://verliebtinkoeln.com/lichterparks-koeln-umgebung/", "Lichterparks und Termine"],
  "gen-fort": ["https://www.familie.de/familienleben/so-muckelig-4-wunderbare-ideen-wie-ihr-mit-euren-kindersn-hoehlen-bauen-koennt--01K091AP6HD1AAHB39P70HD6ED", "4 Bauideen ansehen"],
  "gen-puzzle": ["https://utopia.de/ratgeber/puzzle-tipps-so-kannst-du-puzzles-einfacher-loesen_218120/", "Tipps fürs Puzzeln"],
  "gen-paint": ["https://www.kreative-kunsttechniken.de/malerei/acrylbilder-selber-malen-fuer-anfaenger/", "Acrylmalen für Anfänger"],
  "gen-photobook": ["https://www.canva.com/de_de/lernen/fotobuch-erstellen-fotoalbum-ideen/", "9 Ideen für euer Album"],
  "gen-quiz": ["https://studyflix.de/allgemeinwissen/wie-gut-kennst-du-mich-fragen-8494", "Fragen zum Losraten"],
  "gen-future": ["https://reiseexperten.de/reisewelten/blog/7-inspirierende-beispiele-fuer-reiseziele-fuer-paare", "Reiseideen für Paare"],
  "gen-plants": ["https://www.zdfheute.de/ratgeber/kraeuter-balkon-garten-rosmarin-basilikum-pflanzen-tipps-100.html", "Tipps für Kräuter"],
  "gen-massage": ["https://utopia.de/ratgeber/rueckenmassage-tipps-und-tricks-fuer-eine-entspannende-massage_100815/", "Anleitung zur Massage"],
  "gen-gift": ["https://trytrytry.de/2022/05/ideen-fuer-kleine-geschenke-selber-machen/", "Ideen für kleine Geschenke"],
  "gen-date-old": ["https://studyflix.de/allgemeinwissen/jahrestag-ideen-8452", "Ideen für euren Abend"],
  "gen-yesday": ["https://studyflix.de/allgemeinwissen/date-ideen-7439", "125 Ideen zum Vorschlagen"],
};

export function linkFor(id) {
  const l = LINKS[id];
  return l ? { url: l[0], label: l[1] } : null;
}
