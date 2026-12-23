// Trainingspläne. Wochentage nach ISO: 1 = Montag … 7 = Sonntag.

export const WEEKDAYS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
export const WEEKDAY_LONG = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];

export function isoWeekday(date = new Date()) {
  const d = date.getDay();
  return d === 0 ? 7 : d;
}

// Einsteigerpläne fürs Fitnessstudio. Alle Übungen gibt es in fast jedem Studio
// als Maschine. Sätze × Wiederholungen. Gewicht so wählen, dass die letzten
// 2 Wiederholungen schwer sind, aber sauber gehen.
const GK_A = "Aufwärmen: 10 Min. Crosstrainer\nBeinpresse 3×12\nBrustpresse 3×12\nLatzug 3×12\nRudern sitzend 3×12\nSchulterdrücken (Maschine) 2×12\nPlank 3×30 Sek.";
const GK_B = "Aufwärmen: 10 Min. Rad\nBeinbeuger 3×12\nBeinstrecker 3×12\nSchrägbank-Brustpresse 3×12\nRudern am Kabel 3×12\nSeitheben 2×15\nRückenstrecker 3×12";
const CARDIO = "30–40 Min. locker: Laufband (schräg gehen), Rad oder Crosstrainer\nDanach 10 Min. Dehnen";

// Einzelne Trainingseinheiten zur Auswahl im Dropdown.
const OK1 = "Brustpresse 3×10\nLatzug 3×10\nSchulterdrücken 3×10\nRudern sitzend 3×10\nBizeps-Curls 2×12\nTrizeps am Kabel 2×12";
const UK1 = "Beinpresse 4×10\nBeinbeuger 3×12\nBeinstrecker 3×12\nHip Thrust (Maschine) 3×12\nWadenheben 3×15\nPlank 3×40 Sek.";
const OK2 = "Schrägbank-Brustpresse 3×10\nRudern am Kabel 3×10\nSeitheben 3×15\nKlimmzug-Maschine 3×8\nFacepulls 2×15";
const UK2 = "Kniebeuge an der Multipresse 3×10\nAusfallschritte 3×10 je Bein\nAbduktoren 2×15\nAdduktoren 2×15\nRückenstrecker 3×12";

export const WORKOUTS = [
  { id: "gk-a", title: "Ganzkörper A", notes: GK_A },
  { id: "gk-b", title: "Ganzkörper B", notes: GK_B },
  { id: "ok-1", title: "Oberkörper 1", notes: OK1 },
  { id: "ok-2", title: "Oberkörper 2", notes: OK2 },
  { id: "uk-1", title: "Unterkörper 1", notes: UK1 },
  { id: "uk-2", title: "Unterkörper 2", notes: UK2 },
  { id: "cardio", title: "Ausdauer", notes: CARDIO },
];

const W = (id) => { const w = WORKOUTS.find(x => x.id === id); return { title: w.title, notes: w.notes }; };

/** Welche Einheit aus der Liste ist das? "rest" = Ruhetag, "custom" = eigenes Training. */
export function workoutIdFor(day) {
  if (!day || (!day.title && !day.notes)) return "rest";
  // Auch mit angepassten Übungen bleibt es dieselbe Einheit, solange der Name passt.
  const w = WORKOUTS.find(x => x.notes.trim() === String(day.notes ?? "").trim())
    ?? WORKOUTS.find(x => x.title === day.title);
  return w ? w.id : "custom";
}

export const TEMPLATES = [
  {
    id: "gk2", name: "Ganzkörper 2× pro Woche",
    info: "Ideal zum Start. 45–60 Minuten, viel Pause dazwischen.",
    days: { 1: W("gk-a"), 4: W("gk-a") },
  },
  {
    id: "gk3", name: "Ganzkörper 3× pro Woche (A/B)",
    info: "Wenn 2× gut klappt. Zwei Varianten im Wechsel.",
    days: { 1: W("gk-a"), 3: W("gk-b"), 5: W("gk-a") },
  },
  {
    id: "kc3", name: "Kraft + Ausdauer 3× pro Woche",
    info: "Zwei Krafttage und ein Ausdauertag für Kondition.",
    days: { 2: W("gk-a"), 4: W("cardio"), 6: W("gk-b") },
  },
  {
    id: "ou4", name: "Oberkörper / Unterkörper 4×",
    info: "Für später, wenn ihr ein paar Monate dabei seid.",
    days: { 1: W("ok-1"), 2: W("uk-1"), 4: W("ok-2"), 5: W("uk-2") },
  },
];

export const TEMPLATE_NOTE = "Lasst euch die Geräte beim ersten Mal von einem Trainer im Studio einstellen und zeigen.";

// ------------------------------------------------------------------ Gewichte
//
// Vorsichtige Startgewichte für Einsteiger an Maschinen (kg). Lieber zu leicht
// anfangen: Nach dem Training mit „Zu leicht“ / „Zu schwer“ passt die App das
// Gewicht fürs nächste Mal an. Maschinen sind je nach Hersteller verschieden,
// deshalb kann jede Person ihr Gewicht auch direkt eintragen.
export const START_WEIGHTS = {
  "Beinpresse": 40,
  "Brustpresse": 15,
  "Schrägbank-Brustpresse": 10,
  "Latzug": 20,
  "Rudern sitzend": 20,
  "Rudern am Kabel": 15,
  "Schulterdrücken (Maschine)": 10,
  "Schulterdrücken": 10,
  "Beinbeuger": 15,
  "Beinstrecker": 15,
  "Seitheben": 2,               // Kurzhantel je Hand
  "Bizeps-Curls": 5,            // Kurzhantel je Hand
  "Trizeps am Kabel": 10,
  "Hip Thrust (Maschine)": 20,
  "Wadenheben": 20,
  "Facepulls": 7.5,
  "Kniebeuge an der Multipresse": 10,   // zusätzlich zur Stange
  "Abduktoren": 20,
  "Adduktoren": 20,
  "Butterfly (Maschine)": 10,
};

// Übungen mit Körpergewicht oder Zeit: kein Gewicht.
const NO_WEIGHT = /^(aufwärmen|plank|rückenstrecker|ausfallschritte|crunches|dead bug|seitstütz|glute bridge|zum schluss|klimmzug|yoga|dehnen)|sek\.|min\b|min\.|locker/i;

/** "Beinpresse 3×12" -> { name: "Beinpresse", sets: "3×12" } */
export function parseExercise(line) {
  const m = line.match(/^(.*?)\s+(\d+\s*[×x]\s*[\d–-]+(?:\s*\S+)?(?:\s+je Bein)?)\s*$/);
  return m ? { name: m[1].trim(), sets: m[2] } : { name: line.trim(), sets: "" };
}

export function hasWeight(ex, weights) {
  if (weights?.[ex.name] !== undefined) return true;
  if (START_WEIGHTS[ex.name] !== undefined) return true;
  return !!ex.sets && !NO_WEIGHT.test(`${ex.name} ${ex.sets}`);
}

export function weightFor(ex, weights) {
  return weights?.[ex.name] ?? START_WEIGHTS[ex.name] ?? null;
}

/** Schrittweite: große Übungen 5 kg, Kurzhanteln 1 kg, sonst 2,5 kg. */
export function stepFor(name) {
  if (/beinpresse|hip thrust|wadenheben|kniebeuge/i.test(name)) return 5;
  if (/seitheben|bizeps/i.test(name)) return 1;
  return 2.5;
}

export function adjust(kg, name, direction) {
  const next = (kg ?? 0) + direction * stepFor(name);
  return Math.max(0, Math.round(next * 2) / 2);
}

export function fmtKg(kg) {
  return kg === null || kg === undefined ? "" : String(kg).replace(".", ",");
}
