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

export const TEMPLATES = [
  {
    id: "gk2", name: "Ganzkörper 2× pro Woche",
    info: "Ideal zum Start. 45–60 Minuten, viel Pause dazwischen.",
    days: { 1: { title: "Ganzkörper", notes: GK_A }, 4: { title: "Ganzkörper", notes: GK_A } },
  },
  {
    id: "gk3", name: "Ganzkörper 3× pro Woche (A/B)",
    info: "Wenn 2× gut klappt. Zwei Varianten im Wechsel.",
    days: { 1: { title: "Ganzkörper A", notes: GK_A }, 3: { title: "Ganzkörper B", notes: GK_B },
            5: { title: "Ganzkörper A", notes: GK_A } },
  },
  {
    id: "kc3", name: "Kraft + Ausdauer 3× pro Woche",
    info: "Zwei Krafttage und ein Ausdauertag für Kondition.",
    days: { 2: { title: "Kraft", notes: GK_A }, 4: { title: "Ausdauer", notes: CARDIO },
            6: { title: "Kraft", notes: GK_B } },
  },
  {
    id: "ou4", name: "Oberkörper / Unterkörper 4×",
    info: "Für später, wenn ihr ein paar Monate dabei seid.",
    days: {
      1: { title: "Oberkörper", notes: "Brustpresse 3×10\nLatzug 3×10\nSchulterdrücken 3×10\nRudern sitzend 3×10\nBizeps-Curls 2×12\nTrizeps am Kabel 2×12" },
      2: { title: "Unterkörper", notes: "Beinpresse 4×10\nBeinbeuger 3×12\nBeinstrecker 3×12\nHip Thrust (Maschine) 3×12\nWadenheben 3×15\nPlank 3×40 Sek." },
      4: { title: "Oberkörper", notes: "Schrägbank-Brustpresse 3×10\nRudern am Kabel 3×10\nSeitheben 3×15\nKlimmzug-Maschine 3×8\nFacepulls 2×15" },
      5: { title: "Unterkörper", notes: "Kniebeuge an der Multipresse 3×10\nAusfallschritte 3×10 je Bein\nAbduktoren 2×15\nAdduktoren 2×15\nRückenstrecker 3×12" },
    },
  },
];

export const TEMPLATE_NOTE = "Lasst euch die Geräte beim ersten Mal von einem Trainer im Studio einstellen und zeigen.";
