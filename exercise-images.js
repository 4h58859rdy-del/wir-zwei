// Kleine Zeichnungen zu den Übungen. Dateien: exercises/<key>-1.png (Start), -2.png (Endposition)
// und -klein.png für die Liste (mit kräftigeren Linien).
//
// Mit `source`: Zeichnungen von Everkinetic auf Wikimedia Commons, CC BY-SA 3.0,
// zugeschnitten und verkleinert. Die Fassungen hier stehen unter derselben Lizenz.
// Ohne `source`: eigene Zeichnungen für diese App.
//
// Gefunden wird ein Bild über den Text der Zeile, damit auch selbst eingetragene
// Übungen eins bekommen. Der erste Treffer zählt, Genaueres steht deshalb weiter oben.
export const LICENSE = { author: "Everkinetic", name: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0" };

const IMAGES = [
  { key: "schraegbank", re: /schrägbank/i, source: "Incline_chest_press_1.svg" },
  { key: "butterfly", re: /butterfly|fliegende/i, source: "Butterfly_machine_1.svg" },
  { key: "brustpresse", re: /brustpresse/i, source: "Machine_bench_press_1.svg" },
  { key: "bankdruecken", re: /bankdrücken/i, source: "Bench_press_1.svg" },
  { key: "beinpresse", re: /beinpresse/i, source: "Leg-press-1-1024x670.png" },
  { key: "beinbeuger", re: /beinbeuge/i, source: "Seated_leg_curl_1.svg" },
  { key: "beinstrecker", re: /beinstreck/i, source: "Leg_extensions_1.svg" },
  { key: "latzug", re: /latzug|latziehen/i, source: "Wide_grip_lat_pull_down_1.svg" },
  { key: "klimmzug", re: /klimmz[uü]g/i, source: "Pull_ups_1.svg",
    note: "Die Zeichnung zeigt den freien Klimmzug. An der Klimmzug-Maschine kniest oder stehst du auf einer Stütze, die dir beim Hochziehen hilft." },
  { key: "facepulls", re: /face\s?-?pull/i },
  { key: "dips", re: /\bdips?\b/i, source: "Chest_dips_1.svg" },
  { key: "trizeps", re: /trizeps/i, source: "Triceps_pushdown_with_cable_1.svg" },
  { key: "bizeps", re: /bizeps|\bcurls?\b/i, source: "Biceps_curl_with_dumbbell_1.svg" },
  { key: "schulterdruecken", re: /schulter(drücken|presse)/i, source: "Seated_shoulder_press_machine_1.svg" },
  { key: "seitheben", re: /seitheben/i, source: "Lateral_dumbbell_raises_1.svg" },
  { key: "hip-thrust", re: /hip\s?-?thrust|hüftheben/i },
  { key: "bridge", re: /bridge|brücke|beckenheben/i, source: "Bridging_1.svg" },
  { key: "wadenheben", re: /wadenheben/i, source: "Standing-calf-raises-1.svg" },
  { key: "multipresse", re: /multipresse/i, source: "Smith_machine_squats_1.svg" },
  { key: "kniebeugen", re: /kniebeuge/i, source: "Squats_using_dumbbells_1.svg" },
  { key: "ausfallschritte", re: /ausfallschritt|lunges/i, source: "Lunges-1.png",
    note: "Für den Anfang reicht der Ausfallschritt ohne Stange, die Hände in die Hüfte gestützt." },
  { key: "abduktoren", re: /abduktor/i },
  { key: "adduktoren", re: /adduktor/i },
  { key: "rueckenstrecker", re: /rückenstreck|hyperextension/i, source: "Hyperextensions_1.svg" },
  { key: "kreuzheben", re: /kreuzheben/i, source: "Barbell_dead_lifts_1.svg" },
  { key: "dead-bug", re: /dead\s?-?bug/i, note: "Der untere Rücken bleibt am Boden. Danach die Seite wechseln." },
  { key: "seitstuetz", re: /seitstütz|side\s?-?plank/i, source: "Side_plank_1.svg" },
  { key: "plank", re: /plank|unterarmstütz/i, frames: 1 },
  { key: "crunches", re: /crunch|sit-?ups?/i, source: "Crunches_1.svg" },
  { key: "liegestuetze", re: /liegestütz|push-?ups?/i, source: "Push_ups_1.svg" },
];

// Ausdauergeräte und Dehnen. Stehen mehrere in einer Zeile, zählt das zuerst genannte.
const DEVICES = [
  { key: "laufband", re: /laufband|joggen|gehen/i, title: "Laufband", frames: 1 },
  { key: "crosstrainer", re: /crosstrainer/i, title: "Crosstrainer", frames: 1 },
  { key: "rad", re: /\brad\b|fahrrad|radfahren|ergometer|einrollen|ausrollen/i, title: "Rad", frames: 1 },
  { key: "rudergeraet", re: /rudergerät|rudermaschine/i, title: "Rudergerät" },
  { key: "dehnen", re: /dehnen|stretching|yoga/i, title: "Dehnen" },
];

// Erst nach den Geräten prüfen: „Rudergerät“ ist keine Kraftübung.
const ROWING = { key: "rudern", re: /rudern/i, source: "Seated_cable_rows_1.svg" };

/** Bild zu einer Zeile des Trainingsplans oder null. */
export function exerciseImage(line) {
  const text = String(line ?? "");
  const hit = IMAGES.find(x => x.re.test(text))
    ?? DEVICES.map(x => ({ x, at: text.search(x.re) })).filter(d => d.at >= 0).sort((a, b) => a.at - b.at)[0]?.x
    ?? (ROWING.re.test(text) ? ROWING : null);
  if (!hit) return null;
  const files = Array.from({ length: hit.frames ?? 2 }, (_, i) => `exercises/${hit.key}-${i + 1}.png`);
  return {
    key: hit.key, title: hit.title ?? null, note: hit.note ?? "", files, thumb: `exercises/${hit.key}-klein.png`,
    source: hit.source ? `https://commons.wikimedia.org/wiki/File:${hit.source}` : null,
  };
}
