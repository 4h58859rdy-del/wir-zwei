// Vorschlagskatalog. Version 1: feste Liste, KI-Vorschläge kommen später.
// season: leer = ganzjährig. local: aus der Region Wermelskirchen / Remscheid.

const S = (id, emoji, title, detail, category, seasons = [], local = false) =>
  ({ id, emoji, title, detail, category, seasons, local });

export const LOCAL = [
  S("loc-muengsten", "🌉", "Müngstener Brücke & Brückenpark",
    "Spaziergang durch den Brückenpark unter Deutschlands höchster Eisenbahnbrücke, danach Kaffee an der Wupper.",
    "Draußen", ["spring", "summer", "autumn"], true),
  S("loc-schlossburg", "🏰", "Ausflug nach Schloss Burg",
    "Burg an der Wupper anschauen und Bergische Waffeln essen. Im Sommer mit der Seilbahn hoch.", "Kultur", [], true),
  S("loc-roentgen", "🩻", "Deutsches Röntgen-Museum in Lennep",
    "Interaktives Museum in Remscheid-Lennep, danach durch die Altstadt bummeln.", "Kultur", [], true),
  S("loc-werkzeug", "🛠️", "Deutsches Werkzeugmuseum",
    "Remscheider Industriegeschichte entdecken, überraschend spannend zu zweit.", "Kultur", [], true),
  S("loc-lennep", "🏘️", "Altstadt Lennep am Abend",
    "Schieferhäuser, kleine Gassen, irgendwo einkehren und den Abend ausklingen lassen.", "Essen & Trinken", [], true),
  S("loc-balkantrasse", "🚲", "Radtour auf der Balkantrasse",
    "Der Bahntrassen-Radweg verbindet Wermelskirchen und Lennep, fast ohne Steigung. Picknick einpacken!",
    "Aktiv", ["spring", "summer", "autumn"], true),
  S("loc-eschbach", "💧", "Runde um die Eschbachtalsperre",
    "Ruhiger Rundweg an Deutschlands ältester Trinkwassertalsperre in Remscheid.", "Draußen", [], true),
  S("loc-dhuenn", "🌲", "Wandern an der Dhünntalsperre",
    "Waldwege rund um die große Talsperre bei Wermelskirchen. Thermoskanne mitnehmen.", "Draußen", [], true),
  S("loc-bever", "🏊", "Badetag an der Bever-Talsperre",
    "Im Sommer schwimmen und in der Sonne liegen bei Hückeswagen.", "Draußen", ["summer"], true),
  S("loc-h2o", "🧖", "Sauna-Abend im H2O Remscheid",
    "Sauna und Schwimmen, perfekt für graue Tage.", "Gemütlich", ["autumn", "winter", "spring"], true),
  S("loc-teootto", "🎭", "Abend im Teo Otto Theater",
    "Spielplan checken und spontan Karten für ein Stück oder Konzert holen.", "Kultur", [], true),
  S("loc-streifzug", "🥾", "Einen Bergischen Streifzug wandern",
    "Einer der ausgeschilderten Themen-Wanderwege rund um Wermelskirchen.", "Aktiv", ["spring", "summer", "autumn"], true),
  S("loc-weihnachtsmarkt", "🎄", "Weihnachtsmarkt in der Region",
    "Glühwein, Reibekuchen und Lichter, z. B. in Lennep, Wermelskirchen oder auf Schloss Burg.", "Essen & Trinken", ["winter"], true),
];

export const GENERAL = [
  S("gen-cook", "🍝", "Zusammen etwas Neues kochen", "Ein Gericht, das ihr beide noch nie gemacht habt. Einer schnippelt, einer rührt.", "Gemütlich"),
  S("gen-movienight", "🎬", "Kinoabend mit Themen-Snacks", "Film auswählen, passende Snacks dazu (Italien-Film = Pizza).", "Gemütlich"),
  S("gen-boardgame", "🎲", "Spieleabend zu zweit", "Ein Brett- oder Kartenspiel, Verlierer macht morgen das Frühstück.", "Gemütlich"),
  S("gen-photowalk", "📸", "Foto-Spaziergang", "Jeder macht 10 Fotos zu einem Thema (z. B. „rot“), danach vergleichen.", "Draußen"),
  S("gen-breakfast", "🥐", "Frühstück im Bett", "Wer früher wach ist, überrascht den anderen.", "Überraschung"),
  S("gen-questions", "💬", "36 Fragen zum Verlieben", "Die bekannten Fragen von Arthur Aron abwechselnd stellen, ohne Handy.", "Gemütlich"),
  S("gen-sunset", "🌅", "Sonnenuntergang anschauen", "Einen Aussichtspunkt suchen, Decke mitnehmen.", "Draußen", ["spring", "summer", "autumn"]),
  S("gen-stars", "✨", "Sterne gucken", "Raus aus der Stadt, Sternbilder-App an, Tee in der Thermoskanne.", "Draußen"),
  S("gen-restaurant", "🍜", "Restaurant, das ihr nicht kennt", "Eine Küche wählen, die keiner von euch je probiert hat.", "Essen & Trinken"),
  S("gen-letters", "💌", "Briefe aneinander schreiben", "Jeder schreibt einen kurzen Brief und ihr lest sie euch vor.", "Überraschung"),
  S("gen-dance", "💃", "Wohnzimmer-Tanzabend", "Jeder baut eine Playlist mit 5 Liedern, Licht runter, los.", "Gemütlich"),
  S("gen-bake", "🍪", "Plätzchen oder Kuchen backen", "Mit Musik und viel Teig naschen.", "Gemütlich", ["autumn", "winter"]),
  S("gen-snow", "🛷", "Schneespaziergang", "Wenn's schneit: Schlitten raus! Sonst Wintermantel und heiße Schokolade.", "Draußen", ["winter"]),
  S("gen-picnic", "🧺", "Picknick im Park", "Jeder bringt eine Überraschung für den Korb mit.", "Draußen", ["spring", "summer"]),
  S("gen-ice", "⛸️", "Schlittschuhlaufen", "Eisbahn in der Nähe suchen und Hand in Hand fahren (oder fallen).", "Aktiv", ["winter"]),
  S("gen-bucket", "📝", "Gemeinsame Bucket-List", "10 Dinge aufschreiben, die ihr dieses Jahr zusammen machen wollt.", "Gemütlich"),
  S("gen-noscreen", "📵", "Handyfreier Abend", "Ab 19 Uhr beide Handys in eine Schublade. Was passiert dann?", "Überraschung"),
  S("gen-climb", "🧗", "Bouldern ausprobieren", "Halle suchen, Schuhe leihen, gegenseitig anfeuern.", "Aktiv"),
  S("gen-wellness", "🛁", "Wellness-Abend zuhause", "Gesichtsmasken, Massage, Kerzen, Tee.", "Gemütlich"),
  S("gen-roadtrip", "🚗", "Spontan-Tagesausflug", "Würfeln, in welche Himmelsrichtung ihr eine Stunde fahrt.", "Überraschung"),
  S("gen-escape", "🔐", "Escape Room", "Zusammen Rätsel lösen unter Zeitdruck. Zeigt, wie gut ihr als Team seid.", "Aktiv"),
  S("gen-pottery", "🏺", "Töpfern oder Keramik bemalen", "Jeder gestaltet eine Tasse für den anderen.", "Kultur"),
  S("gen-karaoke", "🎤", "Karaoke-Abend", "Zuhause mit YouTube oder in einer Bar. Duett ist Pflicht.", "Überraschung"),
  S("gen-bowling", "🎳", "Bowling", "Verlierer zahlt die Pommes danach.", "Aktiv"),
  S("gen-minigolf", "⛳", "Minigolf oder Schwarzlicht-Minigolf", "Bei Regen gibt's die Indoor-Variante mit Neonfarben.", "Aktiv"),
  S("gen-sushi", "🍣", "Sushi selber rollen", "Reis, Nori, Lieblingsfüllungen. Schief ist erlaubt.", "Gemütlich"),
  S("gen-pizza", "🍕", "Pizza-Wettbewerb", "Jeder belegt eine Pizza für den anderen, dann wird bewertet.", "Gemütlich"),
  S("gen-fondue", "🫕", "Fondue- oder Raclette-Abend", "Langsam essen, lange reden.", "Gemütlich", ["autumn", "winter"]),
  S("gen-cocktail", "🍹", "Cocktails mixen", "Jeder erfindet einen Drink und gibt ihm einen Namen.", "Gemütlich"),
  S("gen-tasting", "🍫", "Blind-Verkostung", "Schokolade, Chips oder Käse mit verbundenen Augen raten.", "Überraschung"),
  S("gen-brunch", "🥞", "Langer Sonntags-Brunch", "Pancakes, Rührei, frischer O-Saft und kein Wecker.", "Essen & Trinken"),
  S("gen-cafe", "☕", "Neues Café ausprobieren", "Ein Café, in dem ihr noch nie wart. Jeder bestellt für den anderen.", "Essen & Trinken"),
  S("gen-streetfood", "🌮", "Streetfood-Markt", "Von Stand zu Stand probieren und teilen.", "Essen & Trinken", ["spring", "summer", "autumn"]),
  S("gen-museum", "🖼️", "Museum oder Ausstellung", "Jeder sucht sich ein Lieblingsstück und erklärt warum.", "Kultur"),
  S("gen-concert", "🎸", "Kleines Konzert oder Open Mic", "Unbekannte Band, kleine Bühne, gute Stimmung.", "Kultur"),
  S("gen-comedy", "😂", "Comedy- oder Poetry-Slam-Abend", "Zusammen lachen verbindet.", "Kultur"),
  S("gen-library", "📚", "Buchladen-Date", "Jeder sucht ein Buch für den anderen aus, Budget 15 €.", "Kultur"),
  S("gen-flea", "🧸", "Flohmarkt-Challenge", "Jeder hat 5 € und sucht das schrägste Geschenk.", "Überraschung", ["spring", "summer", "autumn"]),
  S("gen-sport", "🏸", "Neue Sportart testen", "Badminton, Tischtennis oder Yoga-Probestunde.", "Aktiv"),
  S("gen-run", "🏃", "Zusammen laufen gehen", "Lockere Runde, danach Frühstück.", "Aktiv", ["spring", "summer", "autumn"]),
  S("gen-swim", "🏊‍♀️", "Schwimmbad oder Therme", "Ein paar Bahnen und dann ab ins warme Becken.", "Aktiv"),
  S("gen-trampoline", "🤸", "Trampolinhalle", "Fühlt sich an wie Kindergeburtstag, nur besser.", "Aktiv"),
  S("gen-lasertag", "🔫", "Lasertag", "Mal gegeneinander, mal im Team.", "Aktiv"),
  S("gen-bike", "🚴", "Radtour mit Picknick", "Eine Strecke, die ihr noch nicht kennt.", "Draußen", ["spring", "summer", "autumn"]),
  S("gen-sunrise", "🌄", "Sonnenaufgang", "Früh raus, Kaffee in die Thermoskanne, Aussicht genießen.", "Draußen", ["spring", "summer"]),
  S("gen-campfire", "🔥", "Lagerfeuer oder Feuerschale", "Stockbrot, Marshmallows, Decke.", "Draußen", ["spring", "summer", "autumn"]),
  S("gen-geocache", "🧭", "Geocaching", "Mit der App einen Schatz in der Nähe suchen.", "Draußen"),
  S("gen-zoo", "🦒", "Zoo oder Wildpark", "Jeder sucht sich ein Lieblingstier aus.", "Draußen"),
  S("gen-lights", "💡", "Lichter-Spaziergang", "Abends durch beleuchtete Straßen oder einen Lichterpark.", "Draußen", ["winter"]),
  S("gen-fort", "🏕️", "Deckenburg bauen", "Kissen, Lichterkette, Film. Wie früher.", "Gemütlich"),
  S("gen-puzzle", "🧩", "Puzzle-Abend", "1000 Teile, Tee und gute Musik.", "Gemütlich", ["autumn", "winter"]),
  S("gen-paint", "🎨", "Zusammen malen", "Leinwand, Acrylfarben, gleiches Motiv. Vergleichen und lachen.", "Gemütlich"),
  S("gen-photobook", "📷", "Fotoalbum eurer Zeit", "Lieblingsfotos raussuchen und ein kleines Album gestalten.", "Gemütlich"),
  S("gen-quiz", "❓", "Wie gut kennst du mich?", "Jeder schreibt 10 Fragen über sich, der andere rät.", "Gemütlich"),
  S("gen-future", "🔮", "Traumreise planen", "Wohin würdet ihr fahren, wenn Geld egal wäre? Dann eine echte Mini-Version planen.", "Gemütlich"),
  S("gen-plants", "🌱", "Zusammen etwas pflanzen", "Kräuter auf dem Balkon oder eine Zimmerpflanze mit Namen.", "Gemütlich", ["spring", "summer"]),
  S("gen-massage", "💆", "Massage-Tausch", "20 Minuten für jeden, mit Öl und ruhiger Musik.", "Gemütlich"),
  S("gen-gift", "🎁", "Mini-Überraschung", "Jeder besorgt heute etwas Kleines unter 5 €, das den anderen freut.", "Überraschung"),
  S("gen-date-old", "💕", "Erstes Date nachspielen", "Ort, Essen oder Gespräch von damals wiederholen.", "Überraschung"),
  S("gen-yesday", "✅", "Ja-Abend", "Einer schlägt vor, der andere sagt zu allem Ja (im Rahmen).", "Überraschung"),
];

export const ALL = [...LOCAL, ...GENERAL];
export const PER_DAY = 3;

export function seasonOf(date) {
  const m = date.getMonth() + 1;
  if (m >= 3 && m <= 5) return "spring";
  if (m >= 6 && m <= 8) return "summer";
  if (m >= 9 && m <= 11) return "autumn";
  return "winter";
}

const fits = (s, season) => s.seasons.length === 0 || s.seasons.includes(season);

// Stabiler Hash + Zufallsgenerator, damit beide Handys dieselben Vorschläge berechnen.
function fnv1a(str) {
  let h = 0x811c9dc5;
  for (const ch of new TextEncoder().encode(str)) {
    h ^= ch;
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(list, rnd) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Drei Vorschläge für einen Tag, mindestens einer aus der Region.
 * round = wie oft heute neu gemischt wurde. Bereits gezeigte Vorschläge
 * kommen erst wieder, wenn der Vorrat aufgebraucht ist.
 */
export function suggestionsFor(day, coupleId, round = 0, date = new Date()) {
  const season = seasonOf(date);
  const seen = new Set();
  let picked = [];
  for (let r = 0; r <= round; r++) {
    picked = pickRound(day, coupleId, r, season, seen);
    picked.forEach(s => seen.add(s.id));
  }
  return picked;
}

function pickRound(day, coupleId, round, season, seen) {
  const rnd = mulberry32(fnv1a(round === 0 ? `${coupleId}|${day}` : `${coupleId}|${day}|${round}`));
  let local = LOCAL.filter(s => fits(s, season) && !seen.has(s.id));
  let all = ALL.filter(s => fits(s, season) && !seen.has(s.id));
  if (all.length < PER_DAY) {             // Vorrat leer: wieder von vorn
    seen.clear();
    local = LOCAL.filter(s => fits(s, season));
    all = ALL.filter(s => fits(s, season));
  }
  // Mischung: höchstens eine Idee aus der Region, der Rest allgemein.
  const picked = [];
  const firstLocal = shuffle(local, rnd)[0];
  if (firstLocal) picked.push(firstLocal);
  const general = all.filter(s => !s.local);
  for (const s of [...shuffle(general, rnd), ...shuffle(all, rnd)]) {
    if (picked.length >= PER_DAY) break;
    if (!picked.includes(s)) picked.push(s);
  }
  return picked;
}

export function dayKey(date = new Date()) {
  const p = n => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
}
