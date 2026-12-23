// Bebilderte Anleitung für den Siri-Kurzbefehl, ein kleiner Schritt pro Seite.
// Die Ansichten sind mit HTML nachgezeichnet. Die Zahlen im Bild gehören zu den Zahlen im Text.
// Bezeichnungen nach Apples deutschem Handbuch „Kurzbefehle“ (iOS 26/27).
// Adresse und Schlüssel kommen nie ins Bild, sondern nur über die Kopieren-Knöpfe.

import { SHORTCUT_NAME, PLACEHOLDER } from "./siri.js";

const tap = (n) => `<i class="tap">${n}</i>`;
const token = (t) => `<span class="m-token">${t}</span>`;
const ICON = {
  ask: ["💬", "#5e5ce6"], text: ["≡", "#f5a800"], url: ["🔗", "#0a84ff"], get: ["↓", "#30b158"],
};
const icon = (k) => `<span class="m-icon" style="background:${ICON[k][1]}">${ICON[k][0]}</span>`;

const phone = (label, body, cls = "") => `<div class="mock ${cls}" role="img" aria-label="${label}"><div aria-hidden="true">${body}</div></div>`;
const bar = (title, right = "") => `<div class="m-bar"><span class="m-round">‹</span><span class="m-name">${title}</span><span class="m-round">${right || "✓"}</span></div>`;
const block = (k, title, body = "", extra = "") => `<div class="m-block"><div class="m-head">${icon(k)}<b>${title}</b>${extra}</div>${body}</div>`;
const search = (text, n = "") => `<div class="m-search">🔍 <span class="${text === "Aktionen suchen" ? "m-pale" : ""}">${text}</span>${n && tap(n)}</div>`;
const row = (k, title, n = "") => `<div class="m-row">${icon(k)}<span>${title}</span>${n && tap(n)}</div>`;
const option = (name, value, n = "") => `<div class="m-opt"><span>${name}</span><span class="m-blue">${value}</span>${n && tap(n)}</div>`;

const ASK = block("ask", "Nach Eingabe fragen", `<p>Frage: <span class="m-blue">Was fehlt?</span></p>`);
const code = (item) => `<p class="m-code">{"fields":{<br>"done":{"booleanValue":false},<br>…<br>"${item}"<br>}}}</p>`;
const TEXT = block("text", "Text", code(token("Nach Eingabe fragen")));
const URL_BLOCK = block("url", "URL", `<p class="m-blue">https://firestore.goog…</p>`);
const more = (open, n = "") => `<span class="m-more">${open ? "⌄" : "›"}${n && tap(n)}</span>`;

export const GUIDE = [
  {
    title: "Leeren Kurzbefehl öffnen",
    image: phone("Übersicht der App Kurzbefehle, oben rechts ist das Plus markiert", `
      <div class="m-top"><b>Kurzbefehle</b><span class="m-round">+${tap(2)}</span></div>
      <div class="m-tiles"><span style="background:#ff9f0a"></span><span style="background:#64a8ff"></span><span style="background:#b18cff"></span><span style="background:#5ac8a8"></span></div>`),
    open: true,
    steps: [
      "Tippe auf diesen Knopf. Meist landest du direkt in einem leeren Kurzbefehl, dann ist dieser Schritt schon fertig.",
      "Siehst du stattdessen eine Übersicht mit bunten Kacheln, tippe oben rechts auf das <b>Plus</b>.",
    ],
    tip: "So kommst du hierher zurück: Wisch ganz unten am Bildschirmrand von links nach rechts. Genauso geht es wieder zu „Kurzbefehle“. Die Anleitung merkt sich, wo du bist.",
  },
  {
    title: "Namen geben",
    image: phone("Editor, oben ist der Name markiert, darunter ein Menü mit Umbenennen", `
      <div class="m-bar"><span class="m-round">‹</span><span class="m-name m-on">Neuer Kurzbefehl ⌄${tap(1)}</span><span class="m-round">✓</span></div>
      <div class="m-menu"><span>✏️ Umbenennen${tap(2)}</span><span class="m-pale">Symbol auswählen</span><span class="m-pale">Duplizieren</span></div>`),
    steps: [
      "Tippe ganz oben auf den Namen <b>Neuer Kurzbefehl</b>.",
      `Tippe auf <b>Umbenennen</b>, schreib <b>${SHORTCUT_NAME}</b> und tippe auf <b>Fertig</b>.`,
    ],
    tip: "Auf genau diesen Namen hört Siri später.",
  },
  {
    title: "Ersten Baustein holen",
    image: phone("Suche nach Aktionen, der Treffer Nach Eingabe fragen ist markiert", `
      ${bar(SHORTCUT_NAME)}
      <div class="m-sheet">${search("Nach Eingabe fragen", 1)}${row("ask", "Nach Eingabe fragen", 2)}</div>`),
    steps: [
      "Tippe unten auf <b>Aktionen suchen</b> und schreib: <b>Nach Eingabe fragen</b>",
      "Tippe in der Liste auf <b>Nach Eingabe fragen</b>. Der Baustein erscheint in deinem Kurzbefehl.",
    ],
    tip: "Kein Suchfeld zu sehen? Dann tippe zuerst auf „Aktion hinzufügen“. Den nächsten Baustein holst du später genauso.",
  },
  {
    title: "Siris Frage eintragen",
    image: phone("Baustein Nach Eingabe fragen, das Feld für die Frage ist markiert", `
      ${bar(SHORTCUT_NAME)}
      ${block("ask", "Nach Eingabe fragen", `<p>Frage: <span class="m-field">Was fehlt?</span>${tap(1)}</p>`)}
      ${search("Aktionen suchen")}`),
    steps: [
      "Tippe im Baustein auf die blasse Stelle für die Frage und schreib: <b>Was fehlt?</b>",
    ],
    tip: "Steht im Baustein auch das Wort „Text“, lass es so. Es heißt nur, dass du mit Worten antwortest.",
  },
  {
    title: "Baustein „Text“",
    image: phone("Baustein Text, darin wird der kopierte Text eingesetzt", `
      ${bar(SHORTCUT_NAME)}
      ${block("ask", "Nach Eingabe fragen")}
      ${block("text", "Text", `<p class="m-area"><span><span class="m-pop">Einsetzen</span>${tap(3)}</span></p>`)}
      ${search("Aktionen suchen", 2)}`),
    copy: ["text", "Text kopieren"],
    steps: [
      "Tippe auf diesen Knopf und wechsle dann zurück zu „Kurzbefehle“.",
      "Such unter <b>Aktionen suchen</b> nach <b>Text</b> und tippe auf den Treffer, der nur „Text“ heißt.",
      "Tippe in das leere Feld, dann noch einmal, und wähle <b>Einsetzen</b>.",
    ],
    tip: "Der eingesetzte Text sieht technisch aus. Das ist richtig so.",
  },
  {
    title: "Deine Antwort einsetzen",
    image: phone("Im Text ist das Wort HIER markiert, über der Tastatur steht Variable auswählen", `
      ${block("ask", "Nach Eingabe fragen", `<p>${token("Nach Eingabe fragen")}${tap(3)}</p>`)}
      ${block("text", "Text", `<p class="m-code">…<br>"<mark>${PLACEHOLDER}</mark>"${tap(1)}<br>}}}</p>`)}
      <div class="m-vars"><span class="m-on">Variable auswählen${tap(2)}</span><span>Jedes Mal fragen</span></div>
      <div class="m-keys"><span>Q W E R T Z U I O P</span><span>A S D F G H J K L</span></div>`),
    steps: [
      `Tippe doppelt auf das Wort <b>${PLACEHOLDER}</b>, sodass nur dieses Wort markiert ist.`,
      "Über der Tastatur: Tippe auf <b>Variable auswählen</b>.",
      "Tippe auf das blaue Feld direkt unter dem Baustein <b>Nach Eingabe fragen</b>.",
    ],
    tip: `Jetzt steht statt ${PLACEHOLDER} ein blaues Feld im Text. Die Anführungszeichen links und rechts bleiben stehen.`,
  },
  {
    title: "Baustein „URL“",
    image: phone("Baustein URL, darin wird die kopierte Adresse eingesetzt", `
      ${bar(SHORTCUT_NAME)}
      ${block("text", "Text")}
      ${block("url", "URL", `<p class="m-area"><span><span class="m-pop">Einsetzen</span>${tap(3)}</span></p>`)}
      ${search("Aktionen suchen", 2)}`),
    copy: ["url", "Adresse kopieren"],
    steps: [
      "Tippe auf diesen Knopf und wechsle dann zurück zu „Kurzbefehle“.",
      "Such unter <b>Aktionen suchen</b> nach <b>URL</b> und tippe auf den Treffer, der nur „URL“ heißt.",
      "Tippe in das Feld im Baustein und wähle <b>Einsetzen</b>.",
    ],
    tip: "Die Adresse ist der Schlüssel zu eurem Zettel. Schick sie niemandem, auch nicht auf einem Screenshot.",
  },
  {
    title: "Letzten Baustein holen und aufklappen",
    image: phone("Baustein Inhalte von URL abrufen, der Pfeil zum Aufklappen ist markiert", `
      ${bar(SHORTCUT_NAME)}
      ${block("url", "URL")}
      ${block("get", "Inhalte von " + token("URL") + " abrufen", "", more(false, 2))}
      ${search("Aktionen suchen", 1)}`),
    steps: [
      "Such unter <b>Aktionen suchen</b> nach <b>Inhalte von URL abrufen</b> und tippe auf den Treffer.",
      "Tippe im neuen Baustein auf den kleinen <b>Pfeil</b> oder auf <b>Mehr anzeigen</b>. Er klappt auf.",
    ],
    tip: "Das blaue „URL“ setzt dein iPhone normalerweise selbst ein. Ist die Stelle leer, tippe darauf, dann auf „Variable auswählen“ und auf das blaue Feld unter dem Baustein „URL“.",
  },
  {
    title: "Drei Einstellungen",
    image: phone("Aufgeklappter Baustein mit Methode POST, Haupttext Datei und Datei Text", `
      ${bar(SHORTCUT_NAME)}
      ${block("get", "Inhalte von " + token("URL") + " abrufen", `
        ${option("Methode", "POST", 1)}${option("Header", "›")}${option("Haupttext anfordern", "Datei", 2)}${option("Datei", token("Text"), 3)}`, more(true))}`),
    steps: [
      "Tippe neben <b>Methode</b> auf GET und wähle <b>POST</b>. Achtung: PATCH sieht ähnlich aus, damit klappt es nicht.",
      "Jetzt erscheint <b>Haupttext anfordern</b>. Tippe daneben auf JSON und wähle <b>Datei</b>.",
      "Tippe neben <b>Datei</b> auf die blasse Stelle und dann auf das blaue Feld unter dem Baustein <b>Text</b>.",
    ],
    tip: "„Header“ lässt du, wie es ist.",
  },
  {
    title: "Vergleichen",
    image: phone("Fertiger Kurzbefehl mit vier Bausteinen untereinander", `
      ${bar(SHORTCUT_NAME, "✓" + tap(1))}${ASK}${TEXT}${URL_BLOCK}
      ${block("get", "Inhalte von " + token("URL") + " abrufen", option("Methode", "POST") + option("Haupttext anfordern", "Datei") + option("Datei", token("Text")), more(true))}`),
    steps: [
      "Sieht dein Kurzbefehl so aus, mit diesen vier Bausteinen in dieser Reihenfolge? Dann tippe oben auf <b>Fertig</b> (oder das Häkchen).",
    ],
    tip: "Stimmt die Reihenfolge nicht, halte einen Baustein gedrückt und zieh ihn an die richtige Stelle.",
  },
  {
    title: "Ausprobieren",
    image: phone("Kachel Einkaufszettel und die Frage, ob die Verbindung erlaubt ist", `
      <div class="m-tiles"><span class="m-tile" style="background:#ff5a78">${SHORTCUT_NAME}${tap(1)}</span></div>
      <div class="m-alert"><p>„${SHORTCUT_NAME}“ möchte eine Verbindung herstellen.</p><span class="m-on">Immer erlauben${tap(2)}</span><span>Einmal erlauben</span><span>Nicht erlauben</span></div>`),
    test: true,
    steps: [
      `Tippe in der Übersicht auf die Kachel <b>${SHORTCUT_NAME}</b>, schreib <b>Klopapier</b> und bestätige.`,
      "Fragt dein iPhone nach der Verbindung, tippe auf <b>Immer erlauben</b>.",
      `Komm hierher zurück. Steht unten ein grünes Häkchen, sag ab jetzt einfach: <b>„Hey Siri, ${SHORTCUT_NAME}“</b>`,
    ],
    tip: "Erscheint eine Fehlermeldung, schau zuerst in Schritt 9 nach: Bei „Methode“ muss POST stehen, nicht PATCH. Schick die Meldung niemandem, darin steht der Schlüssel zu euren Daten.",
  },
];
