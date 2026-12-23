// Essensplan: Zutaten, Quiz und Rezepte (Mengen für 2 Personen).

// ------------------------------------------------------------------ Zutaten
// key -> { name, unit, group, quiz?, pantry? }
//  group: "meat" | "fish" | "dairy" | "egg" | "gluten" | "nut" | "honey" | ""
//  quiz:  in welchem Quiz-Abschnitt die Zutat abgefragt wird
//  pantry: typischer Vorrat, beim Einkauf standardmäßig „haben wir“
export const ING = {
  haehnchen: { name: "Hähnchenbrust", unit: "g", group: "meat", quiz: "protein" },
  pute: { name: "Putenbrust", unit: "g", group: "meat", quiz: "protein" },
  rind: { name: "Rinderhack / Rindfleisch", unit: "g", group: "meat", quiz: "protein" },
  schwein: { name: "Schweinefilet", unit: "g", group: "meat", quiz: "protein" },
  lachs: { name: "Lachsfilet", unit: "g", group: "fish", quiz: "protein" },
  thunfisch: { name: "Thunfisch (Dose)", unit: "Dose", group: "fish", quiz: "protein" },
  garnelen: { name: "Garnelen", unit: "g", group: "fish", quiz: "protein" },
  ei: { name: "Eier", unit: "Stück", group: "egg", quiz: "protein" },
  tofu: { name: "Tofu", unit: "g", group: "", quiz: "protein" },
  linsen: { name: "Rote Linsen", unit: "g", group: "", quiz: "protein" },
  kichererbsen: { name: "Kichererbsen (Dose)", unit: "Dose", group: "", quiz: "protein" },
  bohnen: { name: "Kidneybohnen (Dose)", unit: "Dose", group: "", quiz: "protein" },
  quark: { name: "Magerquark / Skyr", unit: "g", group: "dairy", quiz: "protein" },
  feta: { name: "Feta", unit: "g", group: "dairy", quiz: "protein" },
  kaese: { name: "Geriebener Käse", unit: "g", group: "dairy", quiz: "protein" },
  mozzarella: { name: "Mozzarella light", unit: "Packung", group: "dairy", quiz: "protein" },
  joghurt: { name: "Griechischer Joghurt", unit: "g", group: "dairy" },
  parmesan: { name: "Parmesan", unit: "g", group: "dairy" },

  brokkoli: { name: "Brokkoli", unit: "Stück", quiz: "veg" },
  paprika: { name: "Paprika", unit: "Stück", quiz: "veg" },
  zucchini: { name: "Zucchini", unit: "Stück", quiz: "veg" },
  pilze: { name: "Champignons", unit: "g", quiz: "veg" },
  spinat: { name: "Babyspinat", unit: "g", quiz: "veg" },
  tomate: { name: "Tomaten", unit: "Stück", quiz: "veg" },
  passata: { name: "Passierte Tomaten", unit: "Packung", quiz: "veg", alias: "tomate" },
  zwiebel: { name: "Zwiebel", unit: "Stück", quiz: "veg" },
  knoblauch: { name: "Knoblauch", unit: "Zehe", quiz: "veg" },
  aubergine: { name: "Aubergine", unit: "Stück", quiz: "veg" },
  blumenkohl: { name: "Blumenkohl", unit: "Stück", quiz: "veg" },
  karotte: { name: "Karotten", unit: "Stück", quiz: "veg" },
  erbsen: { name: "Erbsen (TK)", unit: "g", quiz: "veg" },
  mais: { name: "Mais (Dose)", unit: "Dose", quiz: "veg" },
  avocado: { name: "Avocado", unit: "Stück", quiz: "veg" },
  suesskartoffel: { name: "Süßkartoffel", unit: "Stück", quiz: "veg" },
  kartoffel: { name: "Kartoffeln", unit: "g", quiz: "veg" },
  lauch: { name: "Lauch", unit: "Stange", quiz: "veg" },
  gurke: { name: "Gurke", unit: "Stück", quiz: "veg" },
  oliven: { name: "Oliven", unit: "Glas", quiz: "veg" },
  koriander: { name: "Koriander", unit: "Bund", quiz: "veg" },
  bohnen_gruen: { name: "Grüne Bohnen", unit: "g", quiz: "veg" },
  salat: { name: "Salat", unit: "Kopf", quiz: "veg" },
  rucola: { name: "Rucola", unit: "g", quiz: "veg" },

  reis: { name: "Reis", unit: "g", quiz: "carb" },
  nudeln: { name: "Vollkornnudeln", unit: "g", group: "gluten", quiz: "carb" },
  couscous: { name: "Couscous / Bulgur", unit: "g", group: "gluten", quiz: "carb" },
  quinoa: { name: "Quinoa", unit: "g", quiz: "carb" },
  wrap: { name: "Vollkorn-Wraps", unit: "Stück", group: "gluten", quiz: "carb" },
  brot: { name: "Vollkornbrot", unit: "Scheiben", group: "gluten", quiz: "carb" },
  haferflocken: { name: "Haferflocken", unit: "g", group: "gluten", quiz: "carb" },
  kokosmilch: { name: "Kokosmilch (light)", unit: "Dose", quiz: "extra" },
  erdnuss: { name: "Erdnussbutter", unit: "EL", group: "nut", quiz: "extra" },
  sesam: { name: "Sesam", unit: "EL", quiz: "extra" },
  chili: { name: "Chili / scharfe Gewürze", unit: "Prise", quiz: "extra" },
  curry: { name: "Currypaste / Currypulver", unit: "EL", quiz: "extra", pantry: true },
  zitrone: { name: "Zitrone", unit: "Stück" },
  limette: { name: "Limette", unit: "Stück" },

  olivenoel: { name: "Olivenöl", unit: "EL", pantry: true },
  sojasauce: { name: "Sojasauce", unit: "EL", pantry: true },
  honig: { name: "Honig", unit: "TL", group: "honey", pantry: true },
  bruehe: { name: "Gemüsebrühe", unit: "TL", pantry: true },
  gewuerze: { name: "Salz, Pfeffer, Paprikapulver", unit: "", pantry: true },
  kraeuter: { name: "Italienische Kräuter", unit: "TL", pantry: true },
  kreuzkuemmel: { name: "Kreuzkümmel", unit: "TL", pantry: true },
  senf: { name: "Senf", unit: "TL", pantry: true },
};

export const QUIZ_SECTIONS = [
  { id: "protein", title: "Eiweiß-Quellen", hint: "Was esst ihr gern als Hauptzutat?" },
  { id: "veg", title: "Gemüse", hint: "Hier lohnt es sich, ehrlich zu sein 😉" },
  { id: "carb", title: "Beilagen" },
  { id: "extra", title: "Sonstiges" },
];

export const DIETS = [
  { id: "alles", label: "Ich esse alles" },
  { id: "pesce", label: "Kein Fleisch, aber Fisch" },
  { id: "veggie", label: "Vegetarisch" },
  { id: "vegan", label: "Vegan" },
];

export const ALLERGIES = [
  // Laktose: Milchprodukte bleiben erlaubt, werden aber als „laktosefrei“ eingekauft.
  { id: "laktose", label: "Laktose (wir nehmen laktosefreie Produkte)", groups: [] },
  { id: "gluten", label: "Gluten", groups: ["gluten"] },
  { id: "nuesse", label: "Nüsse / Erdnüsse", groups: ["nut"] },
  { id: "ei", label: "Ei", groups: ["egg"] },
  { id: "fisch", label: "Fisch & Meeresfrüchte", groups: ["fish"] },
];

// ------------------------------------------------------------------ Rezepte
// i: [key, Menge für 2 Personen]
const R = (id, emoji, title, minutes, protein, i, steps) => ({ id, emoji, title, minutes, protein, i, steps });

export const RECIPES = [
  R("r-haehnchen-reis-brokkoli", "🍗", "Honig-Senf-Hähnchen mit Reis & Brokkoli", 25, 45,
    [["haehnchen", 400], ["reis", 150], ["brokkoli", 1], ["honig", 2], ["senf", 2], ["olivenoel", 1], ["gewuerze"]],
    ["Reis kochen.", "Hähnchen würfeln, in Öl anbraten, Brokkoli-Röschen dazu.", "Honig und Senf unterrühren, würzen, mit Reis servieren."]),
  R("r-chili-con-carne", "🌶️", "Chili con Carne", 35, 40,
    [["rind", 400], ["bohnen", 1], ["mais", 1], ["passata", 1], ["zwiebel", 1], ["paprika", 1], ["chili"], ["kreuzkuemmel", 1], ["reis", 120], ["gewuerze"]],
    ["Zwiebel und Paprika würfeln, mit dem Hack anbraten.", "Passata, Bohnen, Mais und Gewürze dazu, 20 Min. köcheln.", "Mit Reis servieren."]),
  R("r-sin-carne", "🫘", "Chili sin Carne mit Linsen", 35, 24,
    [["linsen", 150], ["bohnen", 1], ["mais", 1], ["passata", 1], ["zwiebel", 1], ["paprika", 1], ["chili"], ["kreuzkuemmel", 1], ["reis", 120], ["gewuerze"]],
    ["Zwiebel und Paprika anschwitzen.", "Linsen, Passata, Bohnen, Mais und 300 ml Wasser dazu, 20 Min. köcheln.", "Würzen und mit Reis servieren."]),
  R("r-lachs-ofen", "🐟", "Ofenlachs mit Süßkartoffel & grünen Bohnen", 30, 38,
    [["lachs", 300], ["suesskartoffel", 2], ["bohnen_gruen", 300], ["zitrone", 1], ["olivenoel", 2], ["gewuerze"]],
    ["Süßkartoffel in Spalten, mit Öl 15 Min. bei 200 °C backen.", "Lachs und Bohnen aufs Blech, 12 Min. weiter.", "Mit Zitrone beträufeln."]),
  R("r-lachs-bowl", "🍣", "Lachs-Bowl mit Avocado", 20, 35,
    [["lachs", 300], ["reis", 150], ["avocado", 1], ["gurke", 1], ["sojasauce", 3], ["sesam", 1], ["limette", 1]],
    ["Reis kochen.", "Lachs in Würfeln kurz anbraten, mit Sojasauce ablöschen.", "Mit Avocado, Gurke, Sesam und Limette in Schalen anrichten."]),
  R("r-thunfisch-nudeln", "🍝", "Vollkornnudeln mit Thunfisch-Tomatensauce", 20, 36,
    [["nudeln", 200], ["thunfisch", 2], ["passata", 1], ["zwiebel", 1], ["knoblauch", 1], ["oliven", 1], ["kraeuter", 1]],
    ["Nudeln kochen.", "Zwiebel und Knoblauch anschwitzen, Passata dazu, 10 Min. köcheln.", "Thunfisch und Oliven unterheben, mit Nudeln mischen."]),
  R("r-garnelen-curry", "🍤", "Garnelen-Kokos-Curry", 25, 30,
    [["garnelen", 300], ["kokosmilch", 1], ["paprika", 1], ["zucchini", 1], ["curry", 2], ["reis", 150], ["koriander", 1]],
    ["Reis kochen.", "Gemüse anbraten, Currypaste kurz mitrösten, Kokosmilch dazu.", "Garnelen 4 Min. darin garen, mit Koriander servieren."]),
  R("r-haehnchen-curry", "🍛", "Hähnchen-Curry mit Spinat", 30, 42,
    [["haehnchen", 400], ["kokosmilch", 1], ["spinat", 150], ["zwiebel", 1], ["curry", 2], ["reis", 150]],
    ["Reis kochen.", "Zwiebel und Hähnchen anbraten, Curry dazu.", "Kokosmilch angießen, 10 Min. köcheln, Spinat unterheben."]),
  R("r-linsen-dal", "🥣", "Rotes Linsen-Dal", 25, 22,
    [["linsen", 200], ["kokosmilch", 1], ["passata", 1], ["zwiebel", 1], ["knoblauch", 2], ["curry", 1], ["spinat", 100], ["reis", 100]],
    ["Zwiebel und Knoblauch anschwitzen, Curry kurz mitrösten.", "Linsen, Passata, Kokosmilch und 300 ml Wasser dazu, 15 Min. köcheln.", "Spinat unterheben, mit Reis servieren."]),
  R("r-puten-wrap", "🌯", "Puten-Wraps mit Joghurt-Dip", 20, 40,
    [["pute", 300], ["wrap", 4], ["salat", 1], ["tomate", 2], ["gurke", 1], ["joghurt", 150], ["gewuerze"]],
    ["Pute in Streifen braten und würzen.", "Joghurt mit Salz, Pfeffer und etwas Gurke verrühren.", "Wraps mit Salat, Tomate, Pute und Dip füllen."]),
  R("r-burrito-bowl", "🥙", "Burrito-Bowl mit Hähnchen", 25, 44,
    [["haehnchen", 350], ["reis", 120], ["bohnen", 1], ["mais", 1], ["avocado", 1], ["tomate", 2], ["limette", 1], ["kreuzkuemmel", 1]],
    ["Reis kochen.", "Hähnchen mit Kreuzkümmel würzen und braten.", "Alles mit Bohnen, Mais, Avocado, Tomate und Limette in Schalen anrichten."]),
  R("r-tofu-stirfry", "🥢", "Tofu-Gemüse-Pfanne mit Erdnusssauce", 25, 26,
    [["tofu", 400], ["brokkoli", 1], ["paprika", 1], ["karotte", 2], ["erdnuss", 2], ["sojasauce", 3], ["reis", 150]],
    ["Reis kochen. Tofu würfeln und knusprig braten.", "Gemüse dazu, 5 Min. braten.", "Erdnussbutter mit Sojasauce und 4 EL Wasser verrühren, unterheben."]),
  R("r-shakshuka", "🍳", "Shakshuka mit Feta", 25, 26,
    [["ei", 6], ["passata", 1], ["paprika", 2], ["zwiebel", 1], ["feta", 100], ["kreuzkuemmel", 1], ["brot", 4]],
    ["Zwiebel und Paprika anbraten, Passata und Gewürze dazu, 10 Min. köcheln.", "Mulden formen, Eier hineinschlagen, zugedeckt 6 Min. stocken lassen.", "Feta darüberbröseln, mit Brot servieren."]),
  R("r-omelett", "🥚", "Protein-Omelett mit Spinat & Pilzen", 15, 30,
    [["ei", 6], ["spinat", 100], ["pilze", 200], ["kaese", 50], ["brot", 2], ["gewuerze"]],
    ["Pilze anbraten, Spinat zusammenfallen lassen.", "Verquirlte Eier darübergießen, Käse drauf.", "Bei kleiner Hitze stocken lassen, zusammenklappen."]),
  R("r-rinder-pfanne", "🥩", "Rindfleisch-Brokkoli-Pfanne", 20, 42,
    [["rind", 350], ["brokkoli", 1], ["knoblauch", 2], ["sojasauce", 3], ["honig", 1], ["sesam", 1], ["reis", 150]],
    ["Reis kochen.", "Rindfleisch in Streifen scharf anbraten, herausnehmen.", "Brokkoli und Knoblauch braten, Fleisch, Sojasauce und Honig dazu, mit Sesam bestreuen."]),
  R("r-schwein-ofengemuese", "🍖", "Schweinefilet mit Ofengemüse", 35, 40,
    [["schwein", 400], ["kartoffel", 500], ["paprika", 1], ["zucchini", 1], ["zwiebel", 1], ["olivenoel", 2], ["kraeuter", 1]],
    ["Kartoffeln und Gemüse würfeln, mit Öl und Kräutern 25 Min. bei 200 °C backen.", "Filet rundum anbraten, die letzten 12 Min. aufs Blech legen.", "In Scheiben schneiden."]),
  R("r-haehnchen-salat", "🥗", "Hähnchen-Salat mit Quinoa", 20, 40,
    [["haehnchen", 300], ["quinoa", 100], ["rucola", 100], ["tomate", 2], ["gurke", 1], ["feta", 80], ["olivenoel", 2], ["zitrone", 1]],
    ["Quinoa kochen.", "Hähnchen braten und in Streifen schneiden.", "Alles mischen, mit Öl und Zitrone anmachen."]),
  R("r-greek-bowl", "🫒", "Griechische Kichererbsen-Bowl", 15, 22,
    [["kichererbsen", 2], ["gurke", 1], ["tomate", 2], ["oliven", 1], ["feta", 100], ["zwiebel", 1], ["joghurt", 150], ["couscous", 120]],
    ["Couscous mit heißem Wasser übergießen, 5 Min. ziehen lassen.", "Gemüse würfeln, Kichererbsen abspülen.", "Alles anrichten, Feta und Joghurt darauf."]),
  R("r-falafel-bowl", "🧆", "Ofen-Kichererbsen mit Süßkartoffel & Joghurt", 30, 20,
    [["kichererbsen", 2], ["suesskartoffel", 2], ["spinat", 100], ["joghurt", 150], ["kreuzkuemmel", 1], ["olivenoel", 2]],
    ["Süßkartoffel würfeln, mit Kichererbsen, Öl und Kreuzkümmel 25 Min. bei 200 °C backen.", "Auf Spinat anrichten.", "Mit gewürztem Joghurt servieren."]),
  R("r-lasagne-zucchini", "🍅", "Zucchini-Hack-Auflauf", 40, 44,
    [["rind", 400], ["zucchini", 2], ["passata", 1], ["zwiebel", 1], ["mozzarella", 1], ["kraeuter", 1]],
    ["Zucchini in Scheiben schneiden.", "Hack mit Zwiebel anbraten, Passata und Kräuter dazu.", "Abwechselnd schichten, Mozzarella drauf, 25 Min. bei 200 °C backen."]),
  R("r-bolognese-linsen", "🍝", "Linsen-Bolognese", 30, 26,
    [["linsen", 150], ["nudeln", 200], ["passata", 1], ["karotte", 2], ["zwiebel", 1], ["knoblauch", 1], ["kraeuter", 1], ["parmesan", 30]],
    ["Zwiebel, Karotte und Knoblauch fein würfeln und anschwitzen.", "Linsen, Passata und 250 ml Wasser dazu, 15 Min. köcheln.", "Mit Nudeln und Parmesan servieren."]),
  R("r-puten-geschnetzeltes", "🍄", "Puten-Geschnetzeltes mit Pilzen", 25, 42,
    [["pute", 400], ["pilze", 250], ["zwiebel", 1], ["joghurt", 150], ["senf", 1], ["reis", 150]],
    ["Reis kochen.", "Pute in Streifen anbraten, Pilze und Zwiebel dazu.", "Vom Herd nehmen, Joghurt und Senf unterrühren."]),
  R("r-ofenkartoffel-quark", "🥔", "Ofenkartoffel mit Kräuterquark & Lachs", 40, 38,
    [["kartoffel", 700], ["quark", 300], ["lachs", 200], ["gurke", 1], ["kraeuter", 1], ["gewuerze"]],
    ["Kartoffeln halbieren, 35 Min. bei 200 °C backen.", "Quark mit Kräutern, Salz und geriebener Gurke verrühren.", "Lachs kurz braten, alles zusammen servieren."]),
  R("r-eier-curry", "🥚", "Eier-Curry mit Erbsen", 25, 24,
    [["ei", 6], ["kokosmilch", 1], ["erbsen", 200], ["zwiebel", 1], ["curry", 2], ["reis", 150]],
    ["Eier 8 Min. kochen und pellen. Reis kochen.", "Zwiebel und Curry anbraten, Kokosmilch und Erbsen dazu.", "Eier halbieren, in die Sauce legen."]),
  R("r-blumenkohl-curry", "🥦", "Blumenkohl-Kichererbsen-Curry", 30, 18,
    [["blumenkohl", 1], ["kichererbsen", 1], ["kokosmilch", 1], ["passata", 1], ["curry", 2], ["reis", 120]],
    ["Blumenkohl in Röschen teilen und anbraten.", "Curry, Passata, Kokosmilch und Kichererbsen dazu, 15 Min. köcheln.", "Mit Reis servieren."]),
  R("r-haehnchen-kartoffel-blech", "🍗", "Hähnchen-Blech mit Kartoffeln & Karotten", 40, 44,
    [["haehnchen", 400], ["kartoffel", 500], ["karotte", 3], ["zwiebel", 1], ["olivenoel", 2], ["gewuerze"]],
    ["Gemüse würfeln, mit Öl und Gewürzen aufs Blech.", "Hähnchen würzen und dazulegen.", "35 Min. bei 200 °C backen."]),
  R("r-tofu-bowl", "🥗", "Teriyaki-Tofu-Bowl", 25, 24,
    [["tofu", 400], ["reis", 150], ["karotte", 2], ["gurke", 1], ["sojasauce", 3], ["honig", 1], ["sesam", 1]],
    ["Reis kochen. Tofu würfeln und knusprig braten.", "Sojasauce und Honig dazu, einkochen lassen.", "Mit Gemüse und Sesam in Schalen anrichten."]),
  R("r-auberginen-hack", "🍆", "Auberginen-Hack-Pfanne mit Joghurt", 30, 40,
    [["rind", 350], ["aubergine", 1], ["tomate", 3], ["zwiebel", 1], ["knoblauch", 2], ["joghurt", 150], ["couscous", 120]],
    ["Couscous ziehen lassen.", "Aubergine würfeln, kräftig anbraten, Hack und Zwiebel dazu.", "Tomaten und Knoblauch 5 Min. mitgaren, mit Joghurt servieren."]),
  R("r-lauch-quiche", "🥧", "Lauch-Feta-Frittata", 30, 28,
    [["ei", 6], ["lauch", 1], ["feta", 100], ["kartoffel", 300], ["gewuerze"]],
    ["Kartoffeln in dünne Scheiben, mit Lauch 10 Min. braten.", "Verquirlte Eier darübergießen, Feta drauf.", "Zugedeckt 10 Min. stocken lassen."]),
  R("r-kuerbis-suppe", "🥕", "Karotten-Linsen-Suppe", 30, 18,
    [["karotte", 5], ["linsen", 120], ["zwiebel", 1], ["kokosmilch", 1], ["bruehe", 2], ["brot", 4]],
    ["Karotten und Zwiebel würfeln, anschwitzen.", "Linsen, 800 ml Brühe dazu, 20 Min. köcheln.", "Kokosmilch dazu, pürieren, mit Brot servieren."]),
];

// ------------------------------------------------------------------ Auswahl

/** Zutaten-Schlüssel eines Rezepts (inklusive Aliasse, z. B. passata -> tomate). */
function keysOf(r) {
  const out = new Set();
  for (const [k] of r.i) { out.add(k); if (ING[k]?.alias) out.add(ING[k].alias); }
  return out;
}

const DIET_BLOCK = {
  alles: [],
  pesce: ["meat"],
  veggie: ["meat", "fish"],
  vegan: ["meat", "fish", "dairy", "egg", "honey"],
};

// Kleine Zutaten, die man weglassen kann. Mag jemand sie nicht, bleibt das
// Rezept erlaubt und die Zutat fällt weg.
export const OPTIONAL = new Set(["zwiebel", "knoblauch", "koriander", "chili", "sesam", "kreuzkuemmel", "oliven", "senf"]);

/** Zutatenliste angepasst an eure Profile: Weglassbares raus, laktosefrei markiert. */
export function adaptIngredients(r, profiles) {
  const dislikes = new Set(profiles.flatMap(p => p.dislikes ?? []));
  const lactoseFree = profiles.some(p => (p.allergies ?? []).includes("laktose"));
  const out = [];
  const left = [];
  for (const [k, amount] of r.i) {
    if (OPTIONAL.has(k) && dislikes.has(k)) { left.push(ING[k].name); continue; }
    const name = lactoseFree && ING[k].group === "dairy" ? `${ING[k].name} (laktosefrei)` : ING[k].name;
    out.push({ key: k, amount, name, unit: ING[k].unit, pantry: ING[k].pantry });
  }
  return { list: out, left };
}

/** Darf dieses Rezept für alle Profile auf den Tisch? */
export function allowed(r, profiles) {
  const keys = keysOf(r);
  for (const p of profiles) {
    const blocked = new Set(DIET_BLOCK[p.diet ?? "alles"] ?? []);
    for (const a of p.allergies ?? []) for (const g of ALLERGIES.find(x => x.id === a)?.groups ?? []) blocked.add(g);
    for (const k of keys) {
      if ((p.dislikes ?? []).includes(k) && !OPTIONAL.has(k)) return false;
      if (blocked.has(ING[k]?.group)) return false;
    }
  }
  return true;
}

function score(r, profiles) {
  const keys = keysOf(r);
  let s = 1;
  for (const p of profiles) for (const k of p.likes ?? []) if (keys.has(k)) s += 1;
  return s;
}

/** Wählt ein Rezept, bevorzugt Gemochtes, vermeidet bereits geplante. */
export function pickRecipe(profiles, exclude = []) {
  const pool = RECIPES.filter(r => allowed(r, profiles));
  if (!pool.length) return null;
  const fresh = pool.filter(r => !exclude.includes(r.id));
  const list = fresh.length ? fresh : pool;
  const total = list.reduce((a, r) => a + score(r, profiles), 0);
  let x = Math.random() * total;
  for (const r of list) { x -= score(r, profiles); if (x <= 0) return r; }
  return list[list.length - 1];
}

export function makeWeekPlan(profiles) {
  const days = {};
  const used = [];
  for (let d = 1; d <= 7; d++) {
    const r = pickRecipe(profiles, used);
    if (!r) break;
    days[d] = r.id;
    used.push(r.id);
  }
  return days;
}

export const recipeById = (id) => RECIPES.find(r => r.id === id);

/** Summiert die Zutaten aller Rezepte der Woche. */
export function shoppingFor(recipeIds, profiles = []) {
  const sum = {};
  for (const id of recipeIds) {
    const r = recipeById(id);
    if (!r) continue;
    for (const x of adaptIngredients(r, profiles).list) {
      sum[x.key] ??= { ...x, amount: 0, uses: 0 };
      sum[x.key].amount += x.amount ?? 0;
      sum[x.key].uses += 1;
    }
  }
  return Object.values(sum)
    .sort((a, b) => (a.pantry === b.pantry ? a.name.localeCompare(b.name, "de") : a.pantry ? 1 : -1));
}

export function amountText(x) {
  if (!x.amount || !x.unit) return "";
  return `${String(x.amount).replace(".", ",")} ${x.unit}`;
}

export function weekKey(date = new Date()) {
  const d = new Date(date);
  const wd = d.getDay() === 0 ? 7 : d.getDay();
  d.setDate(d.getDate() - wd + 1);
  const p = n => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
