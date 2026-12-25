// Eigene Rezepte: Text aus dem Formular in das Format von recipes.js übersetzen, Fotos verkleinern.
// Gespeichert wird genau das, was ihr eingetippt habt (siehe store.saveOwnRecipe).

import { ING } from "./recipes.js";

export const MAX_PHOTOS = 4;

const UNITS = {
  g: "g", gr: "g", gramm: "g", kg: "kg", ml: "ml", l: "l", liter: "l",
  el: "EL", esslöffel: "EL", tl: "TL", teelöffel: "TL", prise: "Prise", prisen: "Prise",
  stück: "Stück", stk: "Stück", dose: "Dose", dosen: "Dose", glas: "Glas", gläser: "Glas",
  packung: "Packung", packungen: "Packung", pck: "Packung", pkg: "Packung", päckchen: "Packung",
  bund: "Bund", zehe: "Zehe", zehen: "Zehe", kopf: "Kopf", köpfe: "Kopf", stange: "Stange", stangen: "Stange",
  scheibe: "Scheiben", scheiben: "Scheiben", becher: "Becher", tasse: "Tasse", tassen: "Tasse",
};
const FRACTIONS = { "½": 0.5, "¼": 0.25, "¾": 0.75, "⅓": 0.33, "⅔": 0.67 };
const PANTRY = /^(salz|pfeffer|salz (und|&) pfeffer|wasser|öl|zucker|essig|mehl)$/i;

// Bekannte Zutaten nach Name, damit sich Mengen mit den Gerichten der App addieren lassen.
const KNOWN = new Map();
for (const [key, v] of Object.entries(ING)) {
  for (const name of [v.name, v.name.replace(/ \(.*\)/, ""), ...(v.name.includes(",") ? [] : v.name.split(" / "))]) {
    if (!KNOWN.has(name.toLowerCase())) KNOWN.set(name.toLowerCase(), key);
  }
}

/** Kennung einer bekannten Zutat zum Namen, sonst undefined. */
export function knownIngredient(name) {
  const n = name.toLowerCase();
  // Ein- und Mehrzahl: „Zwiebeln“ und „Zwiebel“, „Avocados“ und „Avocado“.
  const forms = [n, `${n}n`, `${n}en`, n.replace(/n$/, ""), n.replace(/en$/, ""), n.replace(/s$/, "")];
  return forms.map(f => KNOWN.get(f)).find(Boolean);
}

function number(text) {
  const t = text.replace(/\s/g, "");
  const mixed = text.match(/^(\d+)\s+(\d+\/\d+)$/);
  if (mixed) return Number(mixed[1]) + number(mixed[2]);
  if (t.includes("/")) { const [a, b] = t.split("/").map(Number); return b ? Math.round(a / b * 100) / 100 : 0; }
  const f = FRACTIONS[t.at(-1)];
  return f ? Number(t.slice(0, -1) || 0) + f : parseFloat(t.replace(",", "."));
}

/** „500 g Kartoffeln“ -> { key, amount: 500, unit: "g", name, said }. Ohne erkennbare Menge bleibt die Zeile der Name. */
export function parseIngredient(line) {
  const text = line.trim().replace(/^[-•*–]\s*/, "").replace(/\s+/g, " ");
  if (!text) return null;
  let name = text, amount = 0, unit = "";
  const m = text.match(/^(\d+\s+\d+\/\d+|\d+\/\d+|\d+[.,]\d+|\d*\s?[½¼¾⅓⅔]|\d+)(?![\d.,]|\s?[-–]\s?\d)\s*(.+)$/);
  if (m && number(m[1]) > 0) {
    amount = number(m[1]);
    const u = m[2].match(/^([a-zäöüß]+)\.?\s+(.+)$/i);
    unit = (u && UNITS[u[1].toLowerCase()]) || "";
    name = unit ? u[2] : m[2];
    unit ||= "Stück";
    if (unit === "kg") { unit = "g"; amount = Math.round(amount * 1000); }
    if (unit === "l") { unit = "ml"; amount = Math.round(amount * 1000); }
  }
  const found = knownIngredient(name);
  // Nur bei gleicher Einheit lässt sich addieren: 250 g Tomaten sind nicht 250 Stück.
  const key = found && ING[found].unit === unit ? found : null;
  const pantry = ING[found]?.pantry || PANTRY.test(name) || undefined;
  return {
    key: key ?? `x:${name.toLowerCase()}|${unit}`, known: !!key,
    amount, unit, pantry, name: key ? ING[key].name : name.slice(0, 60), said: name,
  };
}

const lines = (text) => String(text ?? "").split("\n").map(l => l.trim()).filter(Boolean);

/** Gespeicherter Eintrag -> Rezept, wie es Wochenplan, Rezeptbuch und Einkauf erwarten. */
export function toRecipe(id, e) {
  const own = lines(e.ingredients).map(parseIngredient).filter(Boolean);
  return {
    id, own, title: e.title || "Eigenes Rezept", emoji: "🍽️", style: "own", cheat: false,
    minutes: e.minutes || 0, by: e.by ?? "",
    i: own.filter(x => x.known).map(x => [x.key, x.amount]),   // für die Abwechslung in der Woche
    steps: lines(e.steps).map(s => ["", s.replace(/^(\d{1,2}[.)]|[-•*–])\s+/, "")]),
    photo: null, photos: e.photos ?? [],
  };
}

export const toRecipes = (entries) => Object.entries(entries)
  .filter(([, e]) => e && !e.gone).map(([id, e]) => toRecipe(id, e));

// Ein Firestore-Dokument fasst 1 MB. Mit 700.000 Zeichen bleibt reichlich Abstand.
const MAX_CHARS = 700_000;

/** Verkleinert ein Foto vom Handy auf eine Data-URL (JPEG). Aufnahmeort und andere Metadaten fallen dabei weg. */
export async function shrinkPhoto(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    for (const [size, quality] of [[1280, .75], [1280, .55], [960, .55], [720, .5]]) {
      const scale = Math.min(1, size / Math.max(img.naturalWidth, img.naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
      const c = canvas.getContext("2d");
      c.fillStyle = "#fff";                       // durchsichtige Bilder sonst schwarz
      c.fillRect(0, 0, canvas.width, canvas.height);
      c.drawImage(img, 0, 0, canvas.width, canvas.height);
      const data = canvas.toDataURL("image/jpeg", quality);
      if (data.startsWith("data:image/jpeg") && data.length <= MAX_CHARS) return data;
    }
    throw new Error("Foto zu groß");
  } finally {
    URL.revokeObjectURL(url);
  }
}
