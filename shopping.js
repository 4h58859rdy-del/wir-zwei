// Einkaufszettel nach Läden und Kategorien. Beides legt ihr selbst an.
//
// Gespeichert am Paar unter „shopping“, dafür reichen die vorhandenen Sicherheitsregeln:
//  shops  = { [id]: { name, pos } | null }     null = gelöscht
//  cats   = { [id]: { name, pos } | null }
//  places = { [Produkt]: { shop, cat } }       leer = ohne Laden bzw. ohne Kategorie
//
// Die Zuordnung hängt am Produkt und nicht an der Zeile auf dem Zettel. So landet auch das
// richtig, was über Siri, Alexa oder aus einem Rezept kommt, und die App merkt es sich.

import { knownIngredient, parseIngredient } from "./own-recipes.js";

export const EMPTY = { shops: {}, cats: {}, places: {} };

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

/** Läden oder Kategorien in eurer Reihenfolge: [{ id, name, pos }] */
export const groupList = (entries) => Object.entries(entries ?? {})
  .filter(([, g]) => g?.name)
  .map(([id, g]) => ({ id, name: g.name, pos: g.pos ?? 0 }))
  .sort((a, b) => a.pos - b.pos || a.id.localeCompare(b.id));

/** Wohin gehört das Produkt? Gelöschte Läden und Kategorien zählen als keine. */
export function placeOf(shopping, text) {
  const p = shopping.places[productKey(text)] ?? {};
  return { shop: shopping.shops[p.shop] ? p.shop : "", cat: shopping.cats[p.cat] ? p.cat : "" };
}

/**
 * Offene Sachen gruppiert: [{ id, name, cats: [{ id, name, items }] }], nur was nicht leer ist.
 * Ohne Laden steht oben, damit Neues auffällt. Ohne Kategorie steht im Laden zuerst.
 */
export function groupItems(items, shopping) {
  const none = { id: "", name: "" };
  const placed = items.map(item => ({ item, ...placeOf(shopping, item.text) }));
  return [none, ...groupList(shopping.shops)].map(shop => ({
    ...shop,
    cats: [none, ...groupList(shopping.cats)].map(cat => ({
      ...cat,
      items: placed.filter(p => p.shop === shop.id && p.cat === cat.id).map(p => p.item),
    })).filter(c => c.items.length),
  })).filter(s => s.cats.length);
}
