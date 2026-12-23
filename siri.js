// Einkaufszettel per Siri: Ein Kurzbefehl auf dem iPhone fragt „Was fehlt?“ und
// schreibt die Antwort über die normale Web-Schnittstelle von Firestore auf den Zettel.
// Apple erlaubt Webseiten nicht, Kurzbefehle anzulegen. Deshalb baut ihn jede Person
// einmal selbst, die App liefert Adresse und Text zum Kopieren.
//
// Beide Texte enthalten zusammen den Schlüssel zu euren Daten (Paar-ID in der Adresse).
// Den fertigen Kurzbefehl also nicht öffentlich teilen.

import { firebaseConfig } from "./firebase-config.js";

export const SHORTCUT_NAME = "Einkaufszettel";
export const PLACEHOLDER = "HIER";   // wird im Kurzbefehl durch die Antwort ersetzt

/** Adresse, an die der Kurzbefehl schreibt. Das $ct sorgt dafür, dass Google den Text als JSON liest, egal was das iPhone angibt. */
export function shortcutUrl(coupleId) {
  return `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents/couples/${coupleId}/items?$ct=application/json`;
}

/**
 * Inhalt der neuen Zeile (JSON). Muss zu den Regeln für items in firestore.rules passen.
 * Der Platzhalter steht allein in seiner Zeile, damit man ihn am Handy leicht trifft.
 */
export function shortcutText(name) {
  return `{"fields":{
"done":{"booleanValue":false},
"by":{"stringValue":${JSON.stringify(name)}},
"text":{"stringValue":
"${PLACEHOLDER}"
}}}`;
}

/** Gesprochene Einträge haben keine Uhrzeit. */
export const isSpoken = (item) => typeof item.at !== "number";

/** Kam nur der Platzhalter an? Dann wurde die Antwort im Kurzbefehl nicht eingesetzt. */
export const isPlaceholder = (item) => item.text.trim() === PLACEHOLDER;

/** Ergänzt die Uhrzeit und räumt die Spracheingabe auf: „ klopapier.“ wird „Klopapier“. */
export function tidySpoken(item) {
  const text = item.text.replace(new RegExp(`\\b${PLACEHOLDER}\\b`), "").trim().replace(/[.!?]+$/, "").trim() || item.text;
  return { text: text[0].toUpperCase() + text.slice(1), at: Date.now() };
}
