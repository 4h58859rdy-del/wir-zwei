// Trainingsquiz: aus Zielen, Stärken und Schwächen wird ein persönlicher Wochenplan.
//
// Grundregeln (für gesunde Erwachsene, Einstieg an Maschinen), angelehnt an die
// Empfehlungen des American College of Sports Medicine von 2026:
// https://acsm.org/resistance-training-guidelines-update-2026/
// - Jede große Muskelgruppe kommt mindestens zweimal pro Woche dran.
// - Schwächen bekommen eine Zusatzübung, stehen früh im Training und haben 3 Sätze.
// - Stärken bleiben mit 2 Sätzen drin. So bleibt Zeit für die Schwächen.
// - Ausdauer kommt je nach Ziel als eigener Tag oder als Abschluss dazu.

export const GOALS = [
  { id: "muskeln", label: "Muskeln aufbauen", emoji: "💪" },
  { id: "abnehmen", label: "Abnehmen und straffer werden", emoji: "🔥" },
  { id: "kraft", label: "Stärker werden", emoji: "🏋️" },
  { id: "ausdauer", label: "Mehr Ausdauer", emoji: "🏃" },
  { id: "ruecken", label: "Rücken und Haltung", emoji: "🧍" },
  { id: "gesund", label: "Gesund bleiben, Stress abbauen", emoji: "🌿" },
];

export const AREAS = [
  { id: "beine", label: "Beine" },
  { id: "po", label: "Po" },
  { id: "ruecken", label: "Rücken" },
  { id: "brust", label: "Brust" },
  { id: "schultern", label: "Schultern" },
  { id: "arme", label: "Arme" },
  { id: "bauch", label: "Bauch" },
  { id: "ausdauer", label: "Ausdauer" },
  { id: "beweglich", label: "Beweglichkeit" },
];

export const LEVELS = [
  { id: "neu", label: "Ganz neu" },
  { id: "etwas", label: "Schon mal trainiert" },
  { id: "geuebt", label: "Trainiere regelmäßig" },
];

export const TIMES = [45, 60, 75];
export const COUNTS = [2, 3, 4];

export const SPARE = [
  { id: "knie", label: "Knie", part: "Knie" },
  { id: "kreuz", label: "Unterer Rücken", part: "unteren Rücken" },
  { id: "schulter", label: "Schultern", part: "Schultern" },
];

export const DEFAULT_ANSWERS = {
  goals: [], strong: [], weak: [], level: "neu", count: 2, days: [], time: 60, spare: [],
};

// Übungen je Bereich, wichtigste zuerst.
// main = Hauptübung des Bereichs (kommt in jeder Einheit zuerst dran),
// big = große Übung für mehrere Gelenke, hold = Halteübung in Sekunden,
// no = nicht bei diesen Beschwerden.
const EX = {
  beine: [
    { n: "Beinpresse", main: true, big: true, no: ["knie"] },
    { n: "Beinbeuger" },
    { n: "Beinstrecker", no: ["knie"] },
    { n: "Wadenheben" },
    { n: "Adduktoren" },
  ],
  po: [
    { n: "Hip Thrust (Maschine)", main: true, big: true, no: ["kreuz"] },
    { n: "Abduktoren" },
    { n: "Glute Bridge am Boden" },
  ],
  ruecken: [
    { n: "Latzug", main: true, big: true },
    { n: "Rudern sitzend", main: true, big: true },
    { n: "Rudern am Kabel", big: true, no: ["kreuz"] },
    { n: "Rückenstrecker", no: ["kreuz"] },
    { n: "Facepulls" },
  ],
  brust: [
    { n: "Brustpresse", main: true, big: true },
    { n: "Schrägbank-Brustpresse", main: true, big: true, no: ["schulter"] },
    { n: "Butterfly (Maschine)", no: ["schulter"] },
  ],
  schultern: [
    { n: "Schulterdrücken (Maschine)", main: true, big: true, no: ["schulter"] },
    { n: "Seitheben", no: ["schulter"] },
    { n: "Facepulls" },
  ],
  arme: [
    { n: "Bizeps-Curls", main: true },
    { n: "Trizeps am Kabel", main: true },
  ],
  bauch: [
    { n: "Plank", hold: true },
    { n: "Dead Bug" },
    { n: "Seitstütz", hold: true },
  ],
};

// Bereiche je Einheit. Die ersten drei sind Pflicht: Beine oder Po, Drücken, Ziehen.
// Danach kommen die Schwächen und dann der Rest, solange die Zeit reicht.
const CORE = 3;
const SESSIONS = {
  ganz: [
    ["beine", "brust", "ruecken", "po", "bauch", "schultern", "arme", "beine", "ruecken"],
    ["po", "ruecken", "brust", "beine", "bauch", "schultern", "arme", "beine", "ruecken"],
    ["beine", "ruecken", "brust", "po", "schultern", "bauch", "arme", "beine", "ruecken"],
  ],
  oben: [
    ["brust", "ruecken", "schultern", "ruecken", "arme", "arme", "brust", "bauch"],
    ["ruecken", "brust", "schultern", "ruecken", "arme", "arme", "schultern", "bauch"],
  ],
  unten: [
    ["beine", "po", "beine", "beine", "bauch", "po", "beine", "bauch"],
    ["po", "beine", "beine", "bauch", "po", "beine", "bauch", "beine"],
  ],
};
const UPPER = ["ruecken", "brust", "schultern", "arme"];
const LOWER = ["beine", "po"];

// Wiederholungen und Pausen je Hauptziel.
const SCHEME = {
  muskeln: { reps: 10, rest: "60 bis 90 Sek.", why: "10 Wiederholungen mit einem Gewicht, bei dem noch 2 möglich wären, sind ein guter Reiz für Muskelaufbau." },
  abnehmen: { reps: 12, rest: "60 Sek.", why: "Krafttraining erhält beim Abnehmen die Muskeln, dazu kommt Ausdauer. Den größten Teil macht das Essen aus." },
  kraft: { reps: 8, rest: "2 bis 3 Min.", why: "Schwere Gewichte (etwa 80 % von dem, was du einmal schaffst) und lange Pausen machen stärker." },
  ausdauer: { reps: 15, rest: "45 bis 60 Sek.", why: "Leichtere Gewichte mit mehr Wiederholungen, dazu regelmäßig Ausdauer." },
  ruecken: { reps: 12, rest: "60 Sek.", why: "Mehr Übungen für Rücken und Bauch, damit du dich leichter aufrecht hältst." },
  gesund: { reps: 12, rest: "60 Sek.", why: "Ausgewogenes Training für den ganzen Körper ohne Druck." },
};

const PLURAL = ["beine", "schultern", "arme"];
const label = (id) => AREAS.find(a => a.id === id).label;
const and = (list) => list.length < 2 ? list.join("") : `${list.slice(0, -1).join(", ")} und ${list.at(-1)}`;

/** Alle Auswahlen von k Elementen. */
function pick(list, k) {
  if (k === 0) return [[]];
  if (list.length < k) return [];
  const [first, ...rest] = list;
  return [...pick(rest, k - 1).map(x => [first, ...x]), ...pick(rest, k)];
}

/** Kleinster Abstand zwischen zwei Trainingstagen, über das Wochenende hinweg. */
function gap(days) {
  if (days.length < 2) return 7;
  return Math.min(...days.map((d, i) => i + 1 < days.length ? days[i + 1] - d : days[0] + 7 - d));
}

function best(options, score) {
  return options.reduce((a, b) => score(b) > score(a) ? b : a);
}

/** Verteilt die Einheiten möglichst gleichmäßig auf die Wunschtage. */
function chooseDays(wanted, count) {
  const all = [1, 2, 3, 4, 5, 6, 7];
  const own = [...wanted].sort((a, b) => a - b);
  if (own.length >= count) return best(pick(own, count), gap);
  return best(pick(all, count).filter(c => own.every(d => c.includes(d))), gap);
}

/**
 * Baut den Plan. Ergebnis: { days: { "1": { title, notes } }, why: [Text], minutes }
 */
export function buildPlan(answers) {
  const a = { ...DEFAULT_ANSWERS, ...answers };
  const goals = a.goals.length ? a.goals : ["gesund"];
  const main = goals[0];
  const wants = (g) => goals.includes(g);
  const isNew = a.level === "neu";
  const weak = a.weak.filter(x => EX[x]);
  const spare = new Set(a.spare);

  // Wer ganz neu ist, startet auch beim Kraftziel mit 10 Wiederholungen.
  const scheme = { ...SCHEME[main] };
  const softStart = main === "kraft" && isNew;
  if (softStart) Object.assign(scheme, { reps: 10, rest: "90 Sek.", why: "Du startest mit 10 Wiederholungen, um die Technik zu lernen. Danach sind es weniger mit mehr Gewicht." });

  // Wie viele Kraft- und Ausdauertage?
  const enduranceWeak = a.weak.includes("ausdauer");
  const wantsCardio = wants("ausdauer") || wants("abnehmen") || enduranceWeak;
  const cardioDays = a.count === 2 ? 0
    : a.count === 3 ? (main === "ausdauer" || (wantsCardio && isNew) ? 1 : 0)
    : main === "ausdauer" ? 2 : wantsCardio || isNew ? 1 : 0;
  const strengthDays = a.count - cardioDays;
  const split = strengthDays === 4;

  const dayList = chooseDays(a.days, a.count);
  const strengthOn = split ? dayList : best(pick(dayList, strengthDays), gap);

  // Zeit für Aufwärmen, Abschluss und Dehnen. Bei 45 Minuten bleibt alles kürzer.
  const short = a.time <= 45;
  const warmup = short ? 5 : 8;
  const finisher = !wantsCardio ? 0 : cardioDays || short ? 6 : 12;
  const stretch = a.weak.includes("beweglich") ? (short ? 5 : 8) : wants("ruecken") || wants("gesund") ? 5 : 0;
  // Minuten je Satz inklusive Pause.
  const perSet = { kraft: softStart ? 2.2 : 3, muskeln: 2, ausdauer: 1.7 }[main] ?? 1.8;
  const budget = a.time - warmup - finisher - stretch;
  const usualSets = budget < Math.max(38, 19 * perSet) ? 2 : 3;

  const used = {};          // Wie oft kam eine Übung in dieser Woche schon vor?
  const next = (area, taken) => {
    const free = EX[area].filter(x => !taken.has(x.n) && !(x.no ?? []).some(s => spare.has(s)));
    const main = free.filter(x => x.main);
    const options = main.length && !EX[area].some(x => x.main && taken.has(x.n)) ? main : free;
    if (!options.length) return null;
    return options.reduce((m, x) => (used[x.n] ?? 0) < (used[m.n] ?? 0) ? x : m);
  };

  const session = (kind, i) => {
    const base = SESSIONS[kind][i % SESSIONS[kind].length];
    // Schwächen: höchstens 2 je Einheit, bei mehreren im Wechsel.
    const fits = weak.filter(w => kind === "ganz" || w === "bauch" || (kind === "oben" ? UPPER : LOWER).includes(w));
    const focus = fits.length > 2 ? [fits[(2 * i) % fits.length], fits[(2 * i + 1) % fits.length]] : fits;
    const extra = [...focus, ...(main === "ruecken" && !focus.includes("ruecken") ? ["ruecken"] : [])];

    let left = budget;
    const taken = new Set();
    const chosen = [];
    // Reihenfolge der Auswahl nach Wichtigkeit, slot = Platz im Training.
    const wishes = [
      ...base.slice(0, CORE).map((area, n) => ({ area, slot: n ? n + 1 : 0 })),
      ...extra.map(area => ({ area, slot: 1 })),
      ...base.slice(CORE).map((area, n) => ({ area, slot: CORE + 1 + n })),
    ];
    for (const { area, slot } of wishes) {
      const x = next(area, taken);
      if (!x) continue;
      const repeat = chosen.some(c => c.area === area);
      const must = slot <= CORE && slot !== 1;
      const sets = must && usualSets === 2 && main === "kraft" ? 2 : weak.includes(area) ? 3 : a.strong.includes(area) || (isNew && repeat) ? 2 : usualSets;
      const cost = sets * (x.hold ? 1.2 : perSet) + 1;
      if (cost > left) continue;
      left -= cost;
      taken.add(x.n);
      used[x.n] = (used[x.n] ?? 0) + 1;
      const reps = x.hold ? `${isNew ? 20 : 40} Sek.` : x.big ? scheme.reps : Math.max(12, scheme.reps);
      chosen.push({ area, slot, line: `${x.n} ${sets}×${reps}` });
    }
    chosen.sort((p, q) => p.slot - q.slot);
    const notes = [
      `Aufwärmen: ${warmup} Min. ${["Crosstrainer", "Rad", "Rudergerät"][i % 3]}`,
      ...chosen.map(c => c.line),
      ...(finisher ? [`Zum Schluss: ${finisher} Min. zügig Laufband, Rad oder Crosstrainer`] : []),
      ...(stretch ? [`Dehnen: ${stretch} Min. Hüfte, Brust und Beinrückseite`] : []),
    ].join("\n");
    const name = { ganz: "Ganzkörper", oben: "Oberkörper", unten: "Unterkörper" }[kind];
    return {
      title: focus.length ? `${name} mit Fokus ${focus.map(label).join(" & ")}` : `${name}, Einheit ${i + 1}`,
      notes, used: a.time - left,
    };
  };

  const days = {};
  const lengths = [];
  let s = 0, c = 0;
  for (const d of dayList) {
    if (strengthOn.includes(d)) {
      const x = split ? session(s % 2 ? "unten" : "oben", Math.floor(s / 2)) : session("ganz", s);
      s++;
      days[d] = { title: x.title, notes: x.notes };
      lengths.push(x.used);
    } else {
      days[d] = cardio(c++, a, isNew);
    }
  }

  const why = [scheme.why];
  if (isNew && a.count === 4) why.push(`Für den Einstieg sind es ${strengthDays} Krafttage und ${cardioDays === 1 ? "ein lockerer Ausdauertag" : "zwei Ausdauertage"}. So kann sich dein Körper gut erholen.`);
  if (a.weak.length) {
    const parts = [];
    if (weak.length) parts.push(`${and(weak.map(label))} ${weak.length === 1 && !PLURAL.includes(weak[0]) ? "bekommt" : "bekommen"} Zusatzübungen früh im Training, wenn du noch frisch bist.`);
    if (enduranceWeak) parts.push("Ausdauer trainierst du jede Woche mit.");
    if (a.weak.includes("beweglich")) parts.push("Für mehr Beweglichkeit dehnst du nach jedem Krafttraining.");
    why.push(parts.join(" "));
  }
  const strong = a.strong.filter(x => EX[x]);
  if (strong.length) why.push(`${and(strong.map(label))}: Das kannst du schon gut. 2 Sätze pro Übung reichen, um dranzubleiben.`);
  if (spare.size) why.push(`Übungen, die ${and(SPARE.filter(x => spare.has(x.id)).map(x => x.part))} stark belasten, sind nicht dabei. Bei Schmerzen bitte vorher ärztlich abklären.`);
  why.push(`Pause zwischen den Sätzen: ${scheme.rest} Wenn alle Sätze sauber klappen, nimm beim nächsten Mal etwas mehr Gewicht.`);

  return { days, why, minutes: Math.round(Math.max(...lengths) / 5) * 5 };
}

function cardio(i, a, isNew) {
  const minutes = Math.min(a.time, isNew ? 35 : 45);
  if (i === 0 || isNew) {
    return { title: "Ausdauer locker", notes: `${minutes} Min. locker: Laufband (schräg gehen), Rad oder Crosstrainer\nTempo: Du kannst dich dabei noch unterhalten\nDanach 10 Min. Dehnen` };
  }
  return { title: "Ausdauer mit Tempowechsel", notes: "10 Min. locker einrollen\n6 Runden: 1 Min. zügig, 2 Min. locker\n5 Min. locker ausrollen\nDanach 10 Min. Dehnen" };
}
