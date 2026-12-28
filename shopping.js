// Einkaufszettel nach Läden. Die legt ihr selbst an.
//
// Gespeichert am Paar unter „shopping“, dafür reichen die vorhandenen Sicherheitsregeln:
//  shops  = { [id]: { name, pos } | null }     null = gelöscht
//  places = { [Produkt]: { shop } }            leer = ohne Laden
//
// Früher gab es auch Kategorien („cats“ und „cat“). Was davon noch gespeichert ist, bleibt unbeachtet.
//
// Die Zuordnung hängt am Produkt und nicht an der Zeile auf dem Zettel. So landet auch das
// richtig, was über Siri, Alexa oder aus einem Rezept kommt, und die App merkt es sich.

import { knownIngredient, parseIngredient } from "./own-recipes.js";

export const EMPTY = { shops: {}, places: {} };

/** Wie setDoc mit merge: nur die genannten Einträge ändern sich. */
export function mergeShopping(old, patch) {
  const next = { ...EMPTY, ...old };
  for (const [kind, entries] of Object.entries(patch)) {
    next[kind] = { ...next[kind] };
    for (const [id, v] of Object.entries(entries)) next[kind][id] = v && { ...(next[kind][id] ?? {}), ...v };
  }
  return next;
}

/** Produkt ohne Menge: „2 Zwiebeln“, „Zwiebel – 3 Stück“ und „zwiebel“ sind dasselbe. */
export function productKey(text) {
  const bare = text.normalize("NFC").trim().replace(/\s+/g, " ")
    .replace(/ – [\d.,]+ .+$/, "")              // Menge aus einem Rezept
    .replace(/^\d+\s?[x×]\s?(?=\D)/i, "")       // „2x Milch“
    .replace(/ (\d+\s?[x×]|[x×]\s?\d+)$/i, ""); // „Milch 2x“
  const name = parseIngredient(bare)?.said ?? bare;
  return knownIngredient(name) ?? name.toLowerCase();
}

/** Läden in eurer Reihenfolge: [{ id, name, pos }] */
export const shopList = (entries) => Object.entries(entries ?? {})
  .filter(([, g]) => g?.name)
  .map(([id, g]) => ({ id, name: g.name, pos: g.pos ?? 0 }))
  .sort((a, b) => a.pos - b.pos || a.id.localeCompare(b.id));

/** Kennung vom Laden des Produkts. Ein gelöschter Laden zählt als keiner („“). */
export function placeOf(shopping, text) {
  const { shop } = shopping.places[productKey(text)] ?? {};
  return shopping.shops[shop] ? shop : "";
}

/** Offene Sachen gruppiert: [{ id, name, items }], nur was nicht leer ist. Ohne Laden steht oben, damit Neues auffällt. */
export function groupItems(items, shopping) {
  const placed = items.map(item => ({ item, shop: placeOf(shopping, item.text) }));
  return [{ id: "", name: "" }, ...shopList(shopping.shops)]
    .map(shop => ({ ...shop, items: placed.filter(p => p.shop === shop.id).map(p => p.item) }))
    .filter(s => s.items.length);
}
