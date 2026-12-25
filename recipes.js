// Essensplan: Zutaten, Quiz und Rezepte (Mengen für 2 Personen).

import { COOKING } from "./cooking.js";
import { COOKING2 } from "./cooking2.js";
import { COOKING_CHEAT } from "./cooking-cheat.js";
import { PHOTOS } from "./photos.js";

// ------------------------------------------------------------------ Zutaten
// key -> { name, unit, group, quiz?, pantry?, alias?, check? }
//  group: "meat" | "fish" | "dairy" | "egg" | "gluten" | "nut" | "honey" | "" (oder eine Liste davon)
//  alias: zählt beim Quiz wie diese andere Zutat
//  check: Fertigprodukt, bei Allergien die Zutatenliste auf der Packung prüfen
//  quiz:  in welchem Quiz-Abschnitt die Zutat abgefragt wird
//  pantry: typischer Vorrat, beim Einkauf standardmäßig „haben wir“
export const ING = {
  haehnchen: { name: "Hähnchenbrust", unit: "g", group: "meat", quiz: "protein" },
  pute: { name: "Putenbrust", unit: "g", group: "meat", quiz: "protein" },
  rind: { name: "Rinderhack / Rindfleisch", unit: "g", group: "meat", quiz: "protein" },
  schwein: { name: "Schweinefilet", unit: "g", group: "meat", quiz: "protein" },
  lachs: { name: "Lachsfilet", unit: "g", group: "fish", quiz: "protein" },
  thunfisch: { name: "Thunfisch (Dose)", unit: "Dose", group: "fish", quiz: "protein" },
  kabeljau: { name: "Kabeljau / Seelachs", unit: "g", group: "fish", quiz: "protein" },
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
  curry: { name: "Currypaste / Currypulver", unit: "EL", quiz: "extra", pantry: true, check: true },
  zitrone: { name: "Zitrone", unit: "Stück" },
  limette: { name: "Limette", unit: "Stück" },

  olivenoel: { name: "Olivenöl", unit: "EL", pantry: true },
  sojasauce: { name: "Sojasauce", unit: "EL", pantry: true, check: true },
  honig: { name: "Honig", unit: "TL", group: "honey", pantry: true },
  bruehe: { name: "Gemüsebrühe", unit: "TL", pantry: true, check: true },
  gewuerze: { name: "Salz, Pfeffer, Paprikapulver", unit: "", pantry: true },
  kraeuter: { name: "Italienische Kräuter", unit: "TL", pantry: true },
  kreuzkuemmel: { name: "Kreuzkümmel", unit: "TL", pantry: true },
  senf: { name: "Senf", unit: "TL", pantry: true },

  // Für den Cheat Day
  schnitzel: { name: "Schweineschnitzel", unit: "g", group: "meat", alias: "schwein" },
  fluegel: { name: "Hähnchenflügel", unit: "g", group: "meat", alias: "haehnchen" },
  bratwurst: { name: "Bratwurst", unit: "Stück", group: "meat", check: true },
  salami: { name: "Salami in Scheiben", unit: "g", group: "meat", check: true },
  speck: { name: "Speckwürfel", unit: "g", group: "meat", check: true },
  cheddar: { name: "Cheddar", unit: "Scheiben", group: "dairy", alias: "kaese" },
  pizza_mozzarella: { name: "Mozzarella", unit: "Packung", group: "dairy", alias: "mozzarella" },
  butter: { name: "Butter", unit: "g", group: "dairy", pantry: true },
  milch: { name: "Milch", unit: "ml", group: "dairy" },
  broetchen: { name: "Burger-Brötchen", unit: "Stück", group: ["gluten", "egg", "dairy"], check: true },
  fladenbrot: { name: "Fladenbrot", unit: "Stück", group: "gluten", check: true },
  pizzateig: { name: "Pizzateig (Kühlregal)", unit: "Packung", group: "gluten", check: true },
  lasagneplatten: { name: "Lasagneplatten", unit: "g", group: ["gluten", "egg"] },
  spaghetti: { name: "Spaghetti", unit: "g", group: "gluten" },
  makkaroni: { name: "Makkaroni", unit: "g", group: "gluten" },
  spaetzle: { name: "Spätzle (Kühlregal)", unit: "g", group: ["gluten", "egg"] },
  mehl: { name: "Mehl", unit: "g", group: "gluten", pantry: true },
  semmelbroesel: { name: "Semmelbrösel", unit: "g", group: "gluten" },
  pommes: { name: "Pommes frites (TK)", unit: "g", alias: "kartoffel", check: true },
  tortillachips: { name: "Tortilla-Chips (natur)", unit: "g", check: true },
  hummus: { name: "Hummus", unit: "g", alias: "kichererbsen", check: true },
  mayo: { name: "Mayonnaise", unit: "EL", group: "egg", check: true },
  ketchup: { name: "Ketchup", unit: "EL", pantry: true, check: true },
  bbq: { name: "BBQ-Sauce", unit: "EL", check: true },
  gewuerzgurken: { name: "Gewürzgurken", unit: "Glas" },
  apfelmus: { name: "Apfelmus", unit: "Glas" },
  staerke: { name: "Speisestärke", unit: "EL", pantry: true },
  backpulver: { name: "Backpulver", unit: "TL", pantry: true, check: true },
  zucker: { name: "Zucker", unit: "EL", pantry: true },
  oel: { name: "Rapsöl", unit: "EL", pantry: true },
};

/** Gruppen einer Zutat als Liste, z. B. ["gluten", "egg"]. */
const groupsOf = (k) => [].concat(ING[k]?.group || []);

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
// i: [key, Menge für 2 Personen]. Eiweiß pro Person, aus den Zutaten geschätzt und auf 5 g abgerundet.
// Zeit, Schritte und Tipp stehen in cooking.js, cooking2.js und cooking-cheat.js, die Fotos in photos.js.
// Kennungen nie ändern oder löschen: Rezeptbuch und Wochenpläne verweisen darauf.
const COOK = { ...COOKING, ...COOKING2, ...COOKING_CHEAT };
const R = (id, emoji, title, protein, i) => ({
  id, emoji, title, protein, i, style: styleOf(id), cheat: styleOf(id) === "cheat",
  minutes: COOK[id].min, steps: COOK[id].steps.map(s => s.split("|")), tip: COOK[id].tip, photo: PHOTOS[id] ?? null,
});

// Küchenrichtung: sorgt für Abwechslung in der Woche und für die Filter im Rezeptbuch.
export const STYLES = {
  pasta: { label: "Pasta", ids: "thunfisch-nudeln bolognese-linsen lachs-lauch-pasta garnelen-pasta" },
  curry: { label: "Curry", ids: "garnelen-curry haehnchen-curry linsen-dal eier-curry blumenkohl-curry butter-chicken kartoffel-curry-ei" },
  asia: { label: "Asiatisch", ids: "lachs-bowl tofu-stirfry rinder-pfanne tofu-bowl thai-hack teriyaki-lachs bibimbap erdnuss-haehnchen-nudeln" },
  mexiko: { label: "Mexikanisch", ids: "chili-con-carne sin-carne burrito-bowl haehnchen-fajitas quinoa-paprika-pfanne" },
  orient: { label: "Orientalisch", ids: "shakshuka falafel-bowl auberginen-hack kichererbsen-spinat hackbaellchen-linsen" },
  ofen: { label: "Aus dem Ofen", ids: "lachs-ofen schwein-ofengemuese lasagne-zucchini ofenkartoffel-quark haehnchen-kartoffel-blech paprika-gefuellt moussaka-leicht pute-suesskartoffel-blech kabeljau-tomate" },
  salat: { label: "Salate", ids: "haehnchen-salat greek-bowl thunfisch-salat linsensalat-feta caesar-salat lachs-quinoa-salat" },
  suppe: { label: "Suppen", ids: "kuerbis-suppe minestrone ramen tofu-kokos-suppe" },
  hand: { label: "Wraps & Burger", ids: "puten-wrap spinat-feta-wraps veggie-burger thunfisch-toast" },
  pfanne: { label: "Pfanne & Topf", ids: "haehnchen-reis-brokkoli omelett puten-geschnetzeltes lauch-quiche gyros-pfanne quark-pfannkuchen pilz-risotto rinder-gulasch" },
  // Genussgerichte: kommen nur am Cheat Day auf den Plan.
  own: { label: "Eigene", ids: "" },   // selbst eingetragen, siehe own-recipes.js
  cheat: { label: "Cheat Day", ids: "cheat-burger cheat-pizza cheat-lasagne cheat-carbonara cheat-kaesespaetzle cheat-schnitzel cheat-wings cheat-mac-cheese cheat-nachos cheat-currywurst cheat-fish-chips cheat-kaiserschmarrn cheat-loaded-fries cheat-tofu-doener" },
};
function styleOf(id) {
  return Object.keys(STYLES).find(k => STYLES[k].ids.split(" ").includes(id.slice(2)));
}

export const RECIPES = [
  R("r-haehnchen-reis-brokkoli", "🍗", "Honig-Senf-Hähnchen mit Reis & Brokkoli", 55,
    [["haehnchen", 400], ["reis", 150], ["brokkoli", 1], ["honig", 2], ["senf", 2], ["olivenoel", 1], ["gewuerze"]]),
  R("r-chili-con-carne", "🌶️", "Chili con Carne", 60,
    [["rind", 400], ["bohnen", 1], ["mais", 1], ["passata", 1], ["zwiebel", 1], ["paprika", 1], ["chili"], ["kreuzkuemmel", 1], ["reis", 120], ["gewuerze"]]),
  R("r-sin-carne", "🫘", "Chili sin Carne mit Linsen", 40,
    [["linsen", 150], ["bohnen", 1], ["mais", 1], ["passata", 1], ["zwiebel", 1], ["paprika", 1], ["chili"], ["kreuzkuemmel", 1], ["reis", 120], ["gewuerze"]]),
  R("r-lachs-ofen", "🐟", "Ofenlachs mit Süßkartoffel & grünen Bohnen", 35,
    [["lachs", 300], ["suesskartoffel", 2], ["bohnen_gruen", 300], ["zitrone", 1], ["olivenoel", 2], ["gewuerze"]]),
  R("r-lachs-bowl", "🍣", "Lachs-Bowl mit Avocado", 35,
    [["lachs", 300], ["reis", 150], ["avocado", 1], ["gurke", 1], ["sojasauce", 3], ["sesam", 1], ["limette", 1]]),
  R("r-thunfisch-nudeln", "🍝", "Vollkornnudeln mit Thunfisch-Tomatensauce", 40,
    [["nudeln", 200], ["thunfisch", 2], ["passata", 1], ["zwiebel", 1], ["knoblauch", 1], ["oliven", 1], ["kraeuter", 1]]),
  R("r-garnelen-curry", "🍤", "Garnelen-Kokos-Curry", 35,
    [["garnelen", 300], ["kokosmilch", 1], ["paprika", 1], ["zucchini", 1], ["curry", 2], ["reis", 150], ["koriander", 1]]),
  R("r-haehnchen-curry", "🍛", "Hähnchen-Curry mit Spinat", 55,
    [["haehnchen", 400], ["kokosmilch", 1], ["spinat", 150], ["zwiebel", 1], ["curry", 2], ["reis", 150]]),
  R("r-linsen-dal", "🥣", "Rotes Linsen-Dal", 35,
    [["linsen", 200], ["kokosmilch", 1], ["passata", 1], ["zwiebel", 1], ["knoblauch", 2], ["curry", 1], ["spinat", 100], ["reis", 100]]),
  R("r-puten-wrap", "🌯", "Puten-Wraps mit Joghurt-Dip", 50,
    [["pute", 300], ["wrap", 4], ["salat", 1], ["tomate", 2], ["gurke", 1], ["joghurt", 150], ["gewuerze"]]),
  R("r-burrito-bowl", "🥙", "Burrito-Bowl mit Hähnchen", 60,
    [["haehnchen", 350], ["reis", 120], ["bohnen", 1], ["mais", 1], ["avocado", 1], ["tomate", 2], ["limette", 1], ["kreuzkuemmel", 1]]),
  R("r-tofu-stirfry", "🥢", "Tofu-Gemüse-Pfanne mit Erdnusssauce", 40,
    [["tofu", 400], ["brokkoli", 1], ["paprika", 1], ["karotte", 2], ["erdnuss", 2], ["sojasauce", 3], ["reis", 150]]),
  R("r-shakshuka", "🍳", "Shakshuka mit Feta", 40,
    [["ei", 6], ["passata", 1], ["paprika", 2], ["zwiebel", 1], ["feta", 100], ["kreuzkuemmel", 1], ["brot", 4]]),
  R("r-omelett", "🥚", "Protein-Omelett mit Spinat & Pilzen", 35,
    [["ei", 6], ["spinat", 100], ["pilze", 200], ["kaese", 50], ["brot", 2], ["gewuerze"]]),
  R("r-rinder-pfanne", "🥩", "Rindfleisch-Brokkoli-Pfanne", 45,
    [["rind", 350], ["brokkoli", 1], ["knoblauch", 2], ["sojasauce", 3], ["honig", 1], ["sesam", 1], ["reis", 150]]),
  R("r-schwein-ofengemuese", "🍖", "Schweinefilet mit Ofengemüse", 50,
    [["schwein", 400], ["kartoffel", 500], ["paprika", 1], ["zucchini", 1], ["zwiebel", 1], ["olivenoel", 2], ["kraeuter", 1]]),
  R("r-haehnchen-salat", "🥗", "Hähnchen-Salat mit Quinoa", 50,
    [["haehnchen", 300], ["quinoa", 100], ["rucola", 100], ["tomate", 2], ["gurke", 1], ["feta", 80], ["olivenoel", 2], ["zitrone", 1]]),
  R("r-greek-bowl", "🫒", "Griechische Kichererbsen-Bowl", 35,
    [["kichererbsen", 2], ["gurke", 1], ["tomate", 2], ["oliven", 1], ["feta", 100], ["zwiebel", 1], ["joghurt", 150], ["couscous", 120]]),
  R("r-falafel-bowl", "🧆", "Ofen-Kichererbsen mit Süßkartoffel & Joghurt", 25,
    [["kichererbsen", 2], ["suesskartoffel", 2], ["spinat", 100], ["joghurt", 150], ["kreuzkuemmel", 1], ["olivenoel", 2]]),
  R("r-lasagne-zucchini", "🍅", "Zucchini-Hack-Auflauf", 55,
    [["rind", 400], ["zucchini", 2], ["passata", 1], ["zwiebel", 1], ["mozzarella", 1], ["kraeuter", 1]]),
  R("r-bolognese-linsen", "🍝", "Linsen-Bolognese", 40,
    [["linsen", 150], ["nudeln", 200], ["passata", 1], ["karotte", 2], ["zwiebel", 1], ["knoblauch", 1], ["kraeuter", 1], ["parmesan", 30]]),
  R("r-puten-geschnetzeltes", "🍄", "Puten-Geschnetzeltes mit Pilzen", 60,
    [["pute", 400], ["pilze", 250], ["zwiebel", 1], ["joghurt", 150], ["senf", 1], ["reis", 150]]),
  R("r-ofenkartoffel-quark", "🥔", "Ofenkartoffel mit Kräuterquark & Lachs", 45,
    [["kartoffel", 700], ["quark", 300], ["lachs", 200], ["gurke", 1], ["kraeuter", 1], ["gewuerze"]]),
  R("r-eier-curry", "🥚", "Eier-Curry mit Erbsen", 30,
    [["ei", 6], ["kokosmilch", 1], ["erbsen", 200], ["zwiebel", 1], ["curry", 2], ["reis", 150]]),
  R("r-blumenkohl-curry", "🥦", "Blumenkohl-Kichererbsen-Curry", 25,
    [["blumenkohl", 1], ["kichererbsen", 1], ["kokosmilch", 1], ["passata", 1], ["curry", 2], ["reis", 120]]),
  R("r-haehnchen-kartoffel-blech", "🍗", "Hähnchen-Blech mit Kartoffeln & Karotten", 50,
    [["haehnchen", 400], ["kartoffel", 500], ["karotte", 3], ["zwiebel", 1], ["olivenoel", 2], ["gewuerze"]]),
  R("r-tofu-bowl", "🥗", "Teriyaki-Tofu-Bowl", 30,
    [["tofu", 400], ["reis", 150], ["karotte", 2], ["gurke", 1], ["sojasauce", 3], ["honig", 1], ["sesam", 1]]),
  R("r-auberginen-hack", "🍆", "Auberginen-Hack-Pfanne mit Joghurt", 50,
    [["rind", 350], ["aubergine", 1], ["tomate", 3], ["zwiebel", 1], ["knoblauch", 2], ["joghurt", 150], ["couscous", 120]]),
  R("r-lauch-quiche", "🥧", "Lauch-Feta-Frittata", 30,
    [["ei", 6], ["lauch", 1], ["feta", 100], ["kartoffel", 300], ["gewuerze"]]),
  R("r-kuerbis-suppe", "🥕", "Karotten-Linsen-Suppe", 25,
    [["karotte", 5], ["linsen", 120], ["zwiebel", 1], ["kokosmilch", 1], ["bruehe", 2], ["brot", 4]]),
  R("r-lachs-lauch-pasta", "🍝", "Lachs-Lauch-Pasta mit Zitrone", 40,
    [["lachs", 250], ["nudeln", 200], ["lauch", 1], ["joghurt", 100], ["zitrone", 1], ["olivenoel", 1]]),
  R("r-haehnchen-fajitas", "🌮", "Hähnchen-Fajitas mit Avocado", 55,
    [["haehnchen", 350], ["wrap", 4], ["paprika", 2], ["zwiebel", 1], ["avocado", 1], ["joghurt", 150], ["limette", 1], ["kreuzkuemmel", 1], ["gewuerze"]]),
  R("r-thai-hack", "🌶️", "Thai-Hackpfanne mit grünen Bohnen", 45,
    [["rind", 350], ["bohnen_gruen", 250], ["paprika", 1], ["knoblauch", 2], ["chili"], ["sojasauce", 3], ["honig", 1], ["limette", 1], ["reis", 150]]),
  R("r-gyros-pfanne", "🥙", "Gyros-Pfanne mit Zaziki", 55,
    [["schwein", 400], ["kartoffel", 500], ["joghurt", 200], ["gurke", 1], ["zwiebel", 1], ["knoblauch", 2], ["kraeuter", 1], ["olivenoel", 4], ["gewuerze"]]),
  R("r-paprika-gefuellt", "🫑", "Gefüllte Paprika mit Feta", 50,
    [["rind", 350], ["paprika", 3], ["reis", 80], ["passata", 1], ["feta", 80], ["zwiebel", 1], ["kraeuter", 1], ["gewuerze"]]),
  R("r-teriyaki-lachs", "🐟", "Teriyaki-Lachs mit Brokkoli", 40,
    [["lachs", 300], ["brokkoli", 1], ["reis", 150], ["sojasauce", 3], ["honig", 2], ["limette", 1], ["sesam", 1]]),
  R("r-minestrone", "🍲", "Minestrone mit Bohnen & Parmesan", 30,
    [["bohnen", 1], ["nudeln", 120], ["karotte", 2], ["zucchini", 1], ["passata", 1], ["zwiebel", 1], ["knoblauch", 1], ["parmesan", 40], ["bruehe", 2], ["kraeuter", 1], ["olivenoel", 2]]),
  R("r-thunfisch-salat", "🥗", "Thunfisch-Salat nach Nizza-Art", 45,
    [["thunfisch", 2], ["ei", 4], ["bohnen_gruen", 200], ["salat", 1], ["tomate", 2], ["oliven", 1], ["zitrone", 1], ["senf", 1], ["olivenoel", 3], ["brot", 2]]),
  R("r-butter-chicken", "🍛", "Leichtes Butter Chicken", 55,
    [["haehnchen", 400], ["joghurt", 150], ["passata", 1], ["zwiebel", 1], ["knoblauch", 2], ["curry", 2], ["zitrone", 1], ["reis", 150]]),
  R("r-kichererbsen-spinat", "🥬", "Kichererbsen mit Spinat & Feta", 35,
    [["kichererbsen", 2], ["spinat", 200], ["passata", 1], ["feta", 100], ["zwiebel", 1], ["knoblauch", 2], ["kreuzkuemmel", 1], ["zitrone", 1], ["couscous", 120], ["olivenoel", 2]]),
  R("r-garnelen-pasta", "🍤", "Knoblauch-Garnelen-Pasta mit Rucola", 40,
    [["garnelen", 300], ["nudeln", 200], ["tomate", 3], ["rucola", 60], ["knoblauch", 3], ["chili"], ["zitrone", 1], ["olivenoel", 2]]),
  R("r-ramen", "🍜", "Hähnchen-Ramen mit Ei", 50,
    [["haehnchen", 250], ["ei", 2], ["nudeln", 150], ["pilze", 150], ["karotte", 1], ["spinat", 60], ["knoblauch", 2], ["sojasauce", 3], ["bruehe", 2], ["sesam", 1]]),
  R("r-moussaka-leicht", "🍆", "Leichte Moussaka", 55,
    [["rind", 350], ["aubergine", 1], ["kartoffel", 300], ["passata", 1], ["joghurt", 200], ["ei", 1], ["kaese", 50], ["zwiebel", 1], ["knoblauch", 1], ["kraeuter", 1], ["olivenoel", 3]]),
  R("r-linsensalat-feta", "🥗", "Linsensalat mit Feta", 35,
    [["linsen", 150], ["feta", 120], ["paprika", 1], ["gurke", 1], ["tomate", 2], ["rucola", 60], ["zwiebel", 1], ["zitrone", 1], ["senf", 1], ["honig", 1], ["olivenoel", 3], ["brot", 2]]),
  R("r-pute-suesskartoffel-blech", "🍠", "Puten-Blech mit Süßkartoffel & Quark-Dip", 55,
    [["pute", 350], ["suesskartoffel", 2], ["paprika", 1], ["zwiebel", 1], ["quark", 200], ["zitrone", 1], ["kraeuter", 1], ["olivenoel", 3], ["gewuerze"]]),
  R("r-bibimbap", "🍚", "Bibimbap mit Rind & Ei", 45,
    [["rind", 300], ["ei", 2], ["reis", 150], ["karotte", 2], ["pilze", 150], ["spinat", 100], ["gurke", 1], ["sojasauce", 2], ["honig", 1], ["knoblauch", 1], ["sesam", 1], ["chili"]]),
  R("r-spinat-feta-wraps", "🌯", "Knusprige Spinat-Feta-Wraps", 35,
    [["ei", 4], ["feta", 120], ["spinat", 200], ["wrap", 4], ["tomate", 2], ["zwiebel", 1]]),
  R("r-kabeljau-tomate", "🐟", "Kabeljau auf Tomaten-Oliven-Gemüse", 40,
    [["kabeljau", 400], ["kartoffel", 500], ["tomate", 4], ["oliven", 1], ["zwiebel", 1], ["knoblauch", 1], ["zitrone", 1], ["kraeuter", 1], ["olivenoel", 2]]),
  R("r-kartoffel-curry-ei", "🥔", "Kartoffel-Blumenkohl-Curry mit Ei", 30,
    [["ei", 4], ["kartoffel", 400], ["blumenkohl", 1], ["erbsen", 200], ["zwiebel", 1], ["joghurt", 150], ["curry", 2], ["kreuzkuemmel", 1], ["olivenoel", 2]]),
  R("r-quark-pfannkuchen", "🥞", "Herzhafte Quark-Pfannkuchen mit Pilzen", 40,
    [["quark", 200], ["ei", 4], ["haferflocken", 80], ["pilze", 200], ["spinat", 100], ["kaese", 50], ["olivenoel", 2]]),
  R("r-tofu-kokos-suppe", "🥥", "Thai-Kokossuppe mit Tofu", 30,
    [["tofu", 400], ["kokosmilch", 1], ["pilze", 150], ["paprika", 1], ["karotte", 2], ["curry", 1], ["bruehe", 2], ["sojasauce", 2], ["limette", 1], ["koriander", 1]]),
  R("r-hackbaellchen-linsen", "🧆", "Hackbällchen auf Tomaten-Linsen", 55,
    [["rind", 300], ["linsen", 120], ["ei", 1], ["haferflocken", 20], ["passata", 1], ["karotte", 2], ["zwiebel", 1], ["joghurt", 150], ["kreuzkuemmel", 1], ["zitrone", 1]]),
  R("r-pilz-risotto", "🍚", "Pilz-Risotto mit Erbsen", 25,
    [["reis", 160], ["pilze", 300], ["erbsen", 200], ["parmesan", 60], ["zwiebel", 1], ["knoblauch", 1], ["bruehe", 2], ["olivenoel", 2]]),
  R("r-caesar-salat", "🥗", "Caesar Salad mit Hähnchen", 55,
    [["haehnchen", 350], ["salat", 1], ["tomate", 2], ["brot", 2], ["joghurt", 150], ["parmesan", 40], ["senf", 1], ["knoblauch", 1], ["zitrone", 1], ["olivenoel", 2]]),
  R("r-thunfisch-toast", "🥪", "Überbackener Thunfisch-Toast", 55,
    [["thunfisch", 2], ["quark", 100], ["mais", 1], ["kaese", 80], ["brot", 4], ["tomate", 2], ["gurke", 1], ["senf", 1], ["zitrone", 1]]),
  R("r-erdnuss-haehnchen-nudeln", "🥜", "Erdnuss-Nudeln mit Hähnchen", 50,
    [["haehnchen", 300], ["nudeln", 180], ["paprika", 1], ["karotte", 2], ["erdnuss", 2], ["sojasauce", 3], ["honig", 1], ["limette", 1], ["sesam", 1]]),
  R("r-quinoa-paprika-pfanne", "🥘", "Mexikanische Quinoa-Pfanne", 35,
    [["bohnen", 1], ["quinoa", 150], ["mais", 1], ["paprika", 1], ["zucchini", 1], ["passata", 1], ["zwiebel", 1], ["kaese", 60], ["kreuzkuemmel", 1], ["olivenoel", 2]]),
  R("r-rinder-gulasch", "🍲", "Rindergulasch mit Kartoffeln", 50,
    [["rind", 400], ["zwiebel", 3], ["paprika", 2], ["passata", 1], ["kartoffel", 500], ["bruehe", 1], ["olivenoel", 2], ["gewuerze"]]),
  R("r-veggie-burger", "🍔", "Bohnen-Burger mit Süßkartoffel-Pommes", 30,
    [["bohnen", 1], ["ei", 1], ["haferflocken", 60], ["zwiebel", 1], ["kreuzkuemmel", 1], ["brot", 4], ["salat", 1], ["tomate", 1], ["joghurt", 100], ["suesskartoffel", 2], ["olivenoel", 3]]),
  R("r-lachs-quinoa-salat", "🥗", "Quinoa-Salat mit Lachs & Avocado", 40,
    [["lachs", 300], ["quinoa", 120], ["avocado", 1], ["gurke", 1], ["spinat", 80], ["zitrone", 1], ["honig", 1], ["senf", 1], ["olivenoel", 2]]),

  // Cheat Day
  R("r-cheat-burger", "🍔", "Cheeseburger mit Pommes", 40,
    [["rind", 300], ["broetchen", 2], ["cheddar", 2], ["pommes", 400], ["salat", 1], ["tomate", 1], ["zwiebel", 1], ["gewuerzgurken", 1], ["mayo", 2], ["ketchup", 1], ["senf", 1], ["oel", 1], ["gewuerze"]]),
  R("r-cheat-pizza", "🍕", "Salami-Pizza vom Blech", 40,
    [["pizzateig", 1], ["passata", 1], ["pizza_mozzarella", 1], ["kaese", 50], ["salami", 80], ["knoblauch", 1], ["kraeuter", 1], ["olivenoel", 1]]),
  R("r-cheat-lasagne", "🍝", "Klassische Lasagne", 65,
    [["rind", 300], ["lasagneplatten", 150], ["passata", 1], ["karotte", 1], ["zwiebel", 1], ["knoblauch", 1], ["milch", 400], ["butter", 30], ["mehl", 30], ["kaese", 100], ["parmesan", 30], ["kraeuter", 1], ["olivenoel", 1], ["gewuerze"]]),
  R("r-cheat-carbonara", "🍝", "Spaghetti Carbonara", 45,
    [["ei", 3], ["spaghetti", 250], ["speck", 120], ["parmesan", 60], ["gewuerze"]]),
  R("r-cheat-kaesespaetzle", "🧀", "Käsespätzle mit Röstzwiebeln", 40,
    [["kaese", 200], ["spaetzle", 500], ["zwiebel", 2], ["butter", 30], ["salat", 1], ["zitrone", 1], ["olivenoel", 2], ["gewuerze"]]),
  R("r-cheat-schnitzel", "🍽️", "Schnitzel mit Pommes & Gurkensalat", 50,
    [["schnitzel", 300], ["ei", 1], ["mehl", 40], ["semmelbroesel", 80], ["pommes", 400], ["gurke", 1], ["joghurt", 100], ["zitrone", 1], ["oel", 10], ["gewuerze"]]),
  R("r-cheat-wings", "🍗", "BBQ-Chicken-Wings mit Pommes", 50,
    [["fluegel", 1000], ["pommes", 400], ["bbq", 5], ["honig", 1], ["staerke", 2], ["joghurt", 150], ["knoblauch", 1], ["karotte", 2], ["oel", 1], ["gewuerze"]]),
  R("r-cheat-mac-cheese", "🧀", "Mac and Cheese aus dem Ofen", 50,
    [["kaese", 200], ["makkaroni", 250], ["milch", 400], ["butter", 30], ["mehl", 30], ["semmelbroesel", 30], ["senf", 1], ["tomate", 2], ["olivenoel", 1], ["gewuerze"]]),
  R("r-cheat-nachos", "🌮", "Überbackene Nachos mit Guacamole", 40,
    [["bohnen", 1], ["tortillachips", 200], ["kaese", 150], ["mais", 1], ["tomate", 2], ["avocado", 2], ["limette", 1], ["zwiebel", 1], ["joghurt", 100], ["chili"], ["koriander", 1]]),
  R("r-cheat-currywurst", "🌭", "Currywurst mit Pommes", 30,
    [["bratwurst", 4], ["pommes", 500], ["ketchup", 8], ["curry", 1], ["zwiebel", 1], ["bruehe", 1], ["honig", 1], ["gurke", 1], ["oel", 2], ["gewuerze"]]),
  R("r-cheat-fish-chips", "🐟", "Fish and Chips mit Remoulade", 50,
    [["kabeljau", 400], ["mehl", 130], ["backpulver", 1], ["pommes", 500], ["erbsen", 200], ["mayo", 3], ["gewuerzgurken", 1], ["zitrone", 1], ["oel", 20], ["gewuerze"]]),
  R("r-cheat-kaiserschmarrn", "🥞", "Kaiserschmarrn mit Apfelmus", 25,
    [["ei", 4], ["mehl", 150], ["milch", 250], ["butter", 40], ["zucker", 2], ["apfelmus", 1]]),
  R("r-cheat-loaded-fries", "🍟", "Loaded Fries mit Chili & Guacamole", 20,
    [["bohnen", 1], ["pommes", 600], ["mais", 1], ["passata", 1], ["paprika", 1], ["zwiebel", 1], ["avocado", 1], ["limette", 1], ["kreuzkuemmel", 1], ["chili"], ["koriander", 1], ["oel", 1], ["gewuerze"]]),
  R("r-cheat-tofu-doener", "🥙", "Knuspriger Tofu-Döner", 45,
    [["tofu", 400], ["fladenbrot", 1], ["hummus", 200], ["salat", 1], ["tomate", 2], ["gurke", 1], ["zwiebel", 1], ["zitrone", 1], ["sojasauce", 3], ["staerke", 3], ["kreuzkuemmel", 1], ["oel", 4], ["gewuerze"]]),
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

/** Zutatenliste angepasst an eure Profile: Weglassbares raus, laktosefrei markiert, Fertigprodukte für Allergien gemerkt. */
export function adaptIngredients(r, profiles) {
  // Eigene Rezepte bleiben, wie ihr sie geschrieben habt.
  if (r.own) return { list: r.own, left: [], check: [] };
  const dislikes = new Set(profiles.flatMap(p => p.dislikes ?? []));
  const lactoseFree = profiles.some(p => (p.allergies ?? []).includes("laktose"));
  const allergic = profiles.some(p => (p.allergies ?? []).length);
  const out = [];
  const left = [];
  const check = [];
  for (const [k, amount] of r.i) {
    if (OPTIONAL.has(k) && dislikes.has(k)) { left.push(ING[k].name); continue; }
    const name = lactoseFree && groupsOf(k).includes("dairy") ? `${ING[k].name} (laktosefrei)` : ING[k].name;
    out.push({ key: k, amount, name, unit: ING[k].unit, pantry: ING[k].pantry });
    if (allergic && ING[k].check) check.push(ING[k].name);
  }
  return { list: out, left, check };
}

/** Darf dieses Rezept für alle Profile auf den Tisch? */
export function allowed(r, profiles) {
  if (r.own) return true;   // selbst eingetragen, also gewollt
  const keys = keysOf(r);
  for (const p of profiles) {
    const blocked = new Set(DIET_BLOCK[p.diet ?? "alles"] ?? []);
    for (const a of p.allergies ?? []) for (const g of ALLERGIES.find(x => x.id === a)?.groups ?? []) blocked.add(g);
    for (const k of keys) {
      if ((p.dislikes ?? []).includes(k) && !OPTIONAL.has(k)) return false;
      if (groupsOf(k).some(g => blocked.has(g))) return false;
    }
  }
  return true;
}

/** Hauptzutat und Beilage, um Ähnliches in derselben Woche zu vermeiden. */
const baseKeys = (r) => r.i.map(([k]) => ING[k].alias ?? k);
const mainOf = (r) => baseKeys(r).find(k => ING[k].quiz === "protein");
const sideOf = (r) => baseKeys(r).find(k => ING[k].quiz === "carb" || k === "kartoffel" || k === "suesskartoffel");
const weeksBetween = (a, b) => Math.round((new Date(b) - new Date(a)) / 6048e5);

/**
 * Gewicht eines Rezepts. Gemochtes zählt mehr, Neues viel mehr, Ähnliches weniger.
 *  info: { [rezeptId]: { last, taken } } mit Wochenschlüsseln (zuletzt gezeigt / gegessen)
 *  week: aktuelle Woche, plan: { [Tag]: rezeptId } schon verplante Tage, day: gesuchter Tag
 */
function score(r, profiles, { info = {}, week = weekKey(), plan = {}, day = 0 } = {}) {
  const keys = keysOf(r);
  let likes = 0;
  for (const p of profiles) for (const k of p.likes ?? []) if (keys.has(k)) likes += 1;
  let s = 1 + Math.min(likes, 6) / 3;

  // Noch nie gezeigt: zuerst. Kürzlich gegessen: fast nie. Danach steigt die Chance wieder.
  const seen = info[r.id];
  if (seen?.taken) s *= Math.min(0.5, 0.01 + 0.06 * Math.max(0, weeksBetween(seen.taken, week) - 1));
  else if (seen?.last) s *= Math.min(0.5, 0.08 + 0.1 * Math.max(0, weeksBetween(seen.last, week)));
  else s *= 5;

  // Abwechslung in der Woche: Hauptzutat, Küchenrichtung und Beilage.
  for (const [d, id] of Object.entries(plan)) {
    const other = recipeById(id);
    if (!other || Number(d) === Number(day)) continue;
    const near = Math.abs(d - day) === 1 ? 0.1 : 1;
    if (mainOf(r) && mainOf(other) === mainOf(r)) s *= 0.15 * near;
    if (other.style === r.style) s *= 0.12 * near;
    if (sideOf(other) && sideOf(other) === sideOf(r)) s *= 0.6;
  }
  return s;
}

/**
 * Wählt ein Rezept, das zum Rest der Woche passt. exclude: diese auf keinen Fall.
 * context.cheat: true = nur Genussgerichte für den Cheat Day, sonst nur die gesunden.
 */
export function pickRecipe(profiles, exclude = [], context = {}) {
  const pool = RECIPES.filter(r => r.cheat === !!context.cheat && allowed(r, profiles));
  if (!pool.length) return null;
  const fresh = pool.filter(r => !exclude.includes(r.id));
  const list = fresh.length ? fresh : pool;
  const weights = list.map(r => score(r, profiles, context));
  let x = Math.random() * weights.reduce((a, w) => a + w, 0);
  for (let i = 0; i < list.length; i++) { x -= weights[i]; if (x <= 0) return list[i]; }
  return list[list.length - 1];
}

/** Sieben Gerichte, eins davon ein Genussgericht am cheatDay (1 = Montag). */
export function makeWeekPlan(profiles, info = {}, week = weekKey(), cheatDay = 6) {
  const days = {};
  const treat = pickRecipe(profiles, [], { info, week, cheat: true });
  if (treat) days[cheatDay] = treat.id;   // sonst passt keins zu euren Angaben: normales Gericht
  for (let d = 1; d <= 7; d++) {
    if (days[d]) continue;
    const r = pickRecipe(profiles, Object.values(days), { info, week, plan: days, day: d });
    if (!r) break;
    days[d] = r.id;
  }
  return days;
}

// Für die Suche: klein geschrieben, Umlaute als „ae“ und als „a“, damit beide Schreibweisen treffen.
const plain = (s) => s.toLowerCase().replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const spelled = (s) => plain(s.normalize("NFC").toLowerCase().replace(/[äöü]/g, c => ({ ä: "ae", ö: "oe", ü: "ue" })[c]));

/** Passt das Rezept zur Suche? Jedes Wort muss in Name, Küchenrichtung oder Zutaten vorkommen. */
export function matchesSearch(r, query) {
  const text = [r.title, STYLES[r.style].label, ...r.i.map(([k]) => ING[k].name)].join(" ");
  const hay = ` ${plain(text)} ${spelled(text)}`.replace(/[^a-z0-9]+/g, " ");
  // Ganz kurze Wörter nur am Wortanfang, sonst findet „Ei“ auch jeden Reis.
  return plain(query).split(/[^a-z0-9]+/).filter(Boolean).every(w => hay.includes(w.length < 3 ? ` ${w}` : w));
}

// Eigene Rezepte kommen aus der Datenbank dazu. Von selbst vorgeschlagen werden sie nicht.
let ownRecipes = [];
export function setOwnRecipes(list) { ownRecipes = list; }
export const allRecipes = () => [...ownRecipes, ...RECIPES];

export const recipeById = (id) => RECIPES.find(r => r.id === id) ?? ownRecipes.find(r => r.id === id);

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
  return `${String(Math.round(x.amount * 100) / 100).replace(".", ",")} ${x.unit}`;
}

export function weekKey(date = new Date()) {
  const d = new Date(date);
  const wd = d.getDay() === 0 ? 7 : d.getDay();
  d.setDate(d.getDate() - wd + 1);
  const p = n => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
