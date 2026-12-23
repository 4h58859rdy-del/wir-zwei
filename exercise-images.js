// Bilder zu den Übungen, eigens für diese App modelliert und gerendert.
// Dateien: exercises/<key>-1.webp (Start), -2.webp (Endposition) und -klein.webp für die Liste.
// Rot eingefärbt ist, was arbeitet (`works`), blasser, was mithilft (`helps`).
//
// Gefunden wird ein Bild über den Text der Zeile, damit auch selbst eingetragene
// Übungen eins bekommen. Der erste Treffer zählt, Genaueres steht deshalb weiter oben.
const IMAGES = [
  { key: "schraegbank", re: /schrägbank/i, works: "obere Brust", helps: "Schultern, Trizeps" },
  { key: "butterfly", re: /butterfly|fliegende/i, works: "Brust", helps: "vordere Schultern" },
  { key: "brustpresse", re: /brustpresse/i, works: "Brust", helps: "Trizeps, vordere Schultern" },
  { key: "bankdruecken", re: /bankdrücken/i, works: "Brust", helps: "Trizeps, vordere Schultern" },
  { key: "beinpresse", re: /beinpresse/i, works: "vordere Oberschenkel, Po" },
  { key: "beinbeuger", re: /beinbeuge/i, works: "hintere Oberschenkel" },
  { key: "beinstrecker", re: /beinstreck/i, works: "vordere Oberschenkel" },
  { key: "latzug", re: /latzug|latziehen/i, works: "breiter Rücken", helps: "Bizeps" },
  { key: "klimmzug", re: /klimmz[uü]g/i, works: "breiter Rücken", helps: "Bizeps",
    note: "Du kniest auf dem Polster, es hilft dir beim Hochziehen. Je mehr Gewicht du an der Maschine einstellst, desto leichter wird es." },
  { key: "facepulls", re: /face\s?-?pull/i, works: "hintere Schultern", helps: "oberer Rücken" },
  { key: "dips", re: /\bdips?\b/i, works: "Trizeps", helps: "Brust, vordere Schultern" },
  { key: "trizeps", re: /trizeps/i, works: "Trizeps" },
  { key: "bizeps", re: /bizeps|\bcurls?\b/i, works: "Bizeps" },
  { key: "schulterdruecken", re: /schulter(drücken|presse)/i, works: "Schultern", helps: "Trizeps" },
  { key: "seitheben", re: /seitheben/i, works: "Schultern" },
  { key: "hip-thrust", re: /hip\s?-?thrust|hüftheben/i, works: "Po", helps: "hintere Oberschenkel" },
  { key: "bridge", re: /bridge|brücke|beckenheben/i, works: "Po", helps: "hintere Oberschenkel" },
  { key: "wadenheben", re: /wadenheben/i, works: "Waden" },
  { key: "multipresse", re: /multipresse/i, works: "vordere Oberschenkel, Po" },
  { key: "kniebeugen", re: /kniebeuge/i, works: "vordere Oberschenkel, Po", helps: "hintere Oberschenkel" },
  { key: "ausfallschritte", re: /ausfallschritt|lunges/i, works: "vordere Oberschenkel, Po", helps: "hintere Oberschenkel", note: "Nach jedem Schritt oder nach einem Satz das Bein wechseln." },
  { key: "abduktoren", re: /abduktor/i, works: "äußere Hüfte" },
  { key: "adduktoren", re: /adduktor/i, works: "innere Oberschenkel" },
  { key: "rueckenstrecker", re: /rückenstreck|hyperextension/i, works: "unterer Rücken", helps: "Po, hintere Oberschenkel" },
  { key: "kreuzheben", re: /kreuzheben/i, works: "Po, hintere Oberschenkel, unterer Rücken" },
  { key: "dead-bug", re: /dead\s?-?bug/i, works: "Bauch", note: "Der untere Rücken bleibt am Boden. Danach die Seite wechseln." },
  { key: "seitstuetz", re: /seitstütz|side\s?-?plank/i, works: "seitlicher Bauch", helps: "Schulter", frames: 1, note: "Danach die Seite wechseln." },
  { key: "plank", re: /plank|unterarmstütz/i, works: "Bauch", helps: "Schultern", frames: 1 },
  { key: "crunches", re: /crunch|sit-?ups?/i, works: "Bauch" },
  { key: "liegestuetze", re: /liegestütz|push-?ups?/i, works: "Brust", helps: "Trizeps, vordere Schultern" },
];

// Ausdauergeräte und Dehnen. Stehen mehrere in einer Zeile, zählt das zuerst genannte.
const DEVICES = [
  { key: "laufband", re: /laufband|joggen|gehen/i, works: "vordere Oberschenkel, Waden", helps: "Po", title: "Laufband", frames: 1 },
  { key: "crosstrainer", re: /crosstrainer/i, works: "vordere Oberschenkel, Po", helps: "Waden", title: "Crosstrainer", frames: 1 },
  { key: "rad", re: /\brad\b|fahrrad|radfahren|ergometer|einrollen|ausrollen/i, works: "vordere Oberschenkel", helps: "Po, Waden", title: "Rad", frames: 1 },
  { key: "rudergeraet", re: /rudergerät|rudermaschine/i, works: "breiter Rücken, vordere Oberschenkel", helps: "Bizeps", title: "Rudergerät" },
  { key: "dehnen", re: /dehnen|stretching|yoga/i, works: "hintere Oberschenkel", verb: "Gedehnt", title: "Dehnen" },
];

// Erst nach den Geräten prüfen: „Rudergerät“ ist keine Kraftübung.
const ROWING = { key: "rudern", re: /rudern/i, works: "breiter Rücken", helps: "Bizeps" };

/** Bild zu einer Zeile des Trainingsplans oder null. */
export function exerciseImage(line) {
  const text = String(line ?? "");
  const hit = IMAGES.find(x => x.re.test(text))
    ?? DEVICES.map(x => ({ x, at: text.search(x.re) })).filter(d => d.at >= 0).sort((a, b) => a.at - b.at)[0]?.x
    ?? (ROWING.re.test(text) ? ROWING : null);
  if (!hit) return null;
  const files = Array.from({ length: hit.frames ?? 2 }, (_, i) => `exercises/${hit.key}-${i + 1}.webp`);
  return { key: hit.key, title: hit.title ?? null, note: hit.note ?? "", verb: hit.verb ?? "Arbeitet", works: hit.works, helps: hit.helps ?? "", files, thumb: `exercises/${hit.key}-klein.webp` };
}
