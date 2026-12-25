// Wochenplan: eure Matches auf Tage verteilt, dazu das Ziehen mit dem Finger.
//
// Welche Aktivitäten es gibt, ergibt sich aus den Stimmen. Gespeichert wird nur, was ihr damit
// macht, je Idee ein Eintrag am Paar: { on: "2026-12-27" | "", match, done, gone }
//  on    = geplanter Tag, leer = noch offen
//  match = Tag des Matches, zu dem der Eintrag gehört. Ein neueres Match holt Erledigtes zurück.

import { ALL, dayKey, inSeason } from "./suggestions.js";

const toDate = (key) => { const [y, m, d] = key.split("-").map(Number); return new Date(y, m - 1, d); };

export function addDays(key, n) {
  const d = toDate(key);
  d.setDate(d.getDate() + n);
  return dayKey(d);
}

export const mondayOf = (key) => addDays(key, -((toDate(key).getDay() + 6) % 7));

/** "2026-12-25" wird zu "Freitag, 25. Dezember", mit short zu "Fr., 25.12." */
export const dayLabel = (key, short = false) => toDate(key).toLocaleDateString("de-DE", short
  ? { weekday: "short", day: "numeric", month: "numeric" }
  : { weekday: "long", day: "numeric", month: "long" });

/** Letztes Match je Idee: { [suggestionId]: Tag }. Match = beide haben am selben Tag Ja gesagt. */
export function matchesFrom(votes) {
  const yes = {};
  for (const v of votes) if (v.value === 1) (yes[`${v.day}|${v.suggestionId}`] ??= new Set()).add(v.memberId);
  const last = {};
  for (const [key, who] of Object.entries(yes)) {
    const [day, id] = key.split("|");
    if (who.size >= 2 && !(last[id] > day)) last[id] = day;
  }
  return last;
}

/**
 * Plan für diese und nächste Woche.
 * open = Matches ohne Tag, neueste zuerst. Was in einer früheren Woche geplant war und nicht
 * abgehakt wurde, liegt wieder hier (was = damaliger Tag).
 * days = [{ day, past, items }]. Vergangene Tage nur, wenn dort etwas steht.
 */
export function weekPlan(votes, activities, today) {
  const monday = mondayOf(today);
  const open = [];
  const byDay = {};
  for (const [id, match] of Object.entries(matchesFrom(votes))) {
    const s = ALL.find(x => x.id === id);
    if (!s) continue;
    let e = activities[id];
    if (e && (e.done || e.gone) && match > e.match) e = null;
    if (e?.gone) continue;
    if (e?.on >= monday) (byDay[e.on] ??= []).push({ s, match, on: e.on, done: !!e.done });
    else if (!e?.done && inSeason(s, toDate(today))) open.push({ s, match, was: e?.on ?? "" });
  }
  const byTitle = (a, b) => a.s.title.localeCompare(b.s.title, "de");
  open.sort((a, b) => b.match.localeCompare(a.match) || byTitle(a, b));
  const days = Array.from({ length: 14 }, (_, i) => addDays(monday, i))
    .map(day => ({ day, past: day < today, items: (byDay[day] ?? []).sort(byTitle) }))
    .filter(d => !d.past || d.items.length);
  return { open, days, nextMonday: addDays(monday, 7) };
}

const START_PX = 6;       // darunter ist es ein Antippen
const EDGE_PX = 90;       // so nah am Rand rollt die Seite mit (unten liegt die Tab-Leiste)

/**
 * Ziehen am Griff (grip), bewegt wird die ganze Zeile (row). Ziele sind Elemente mit data-drop.
 * onStart/onEnd umklammern das Ziehen, onDrop bekommt den Wert von data-drop.
 */
export function makeDraggable(grip, row, { onStart, onDrop, onEnd }) {
  // Ältere iPhones rollen sonst die Seite, statt die Zeile zu bewegen.
  grip.addEventListener("touchstart", (e) => e.preventDefault(), { passive: false });
  grip.onpointerdown = (down) => {
    if (down.button) return;
    grip.setPointerCapture(down.pointerId);
    let ghost = null, target = null, frame = 0;
    let { clientX: x, clientY: y } = down;
    const box = row.getBoundingClientRect();
    const middle = box.left + box.width / 2;   // nur die Höhe entscheidet über den Tag

    const follow = () => {
      ghost.style.transform = `translateY(${y - down.clientY}px)`;
      const next = document.elementFromPoint(middle, y)?.closest("[data-drop]") ?? null;
      if (next === target) return;
      target?.classList.remove("over");
      next?.classList.add("over");
      target = next;
    };
    const scroll = () => {
      const speed = y < EDGE_PX ? y - EDGE_PX : Math.max(0, y - (innerHeight - EDGE_PX));
      if (speed) { window.scrollBy(0, Math.max(-14, Math.min(14, speed / 5))); follow(); }
      frame = requestAnimationFrame(scroll);
    };

    grip.onpointermove = (e) => {
      ({ clientX: x, clientY: y } = e);
      if (!ghost) {
        if (Math.hypot(x - down.clientX, y - down.clientY) < START_PX) return;
        onStart();
        ghost = row.cloneNode(true);
        ghost.classList.add("ghost-row");
        Object.assign(ghost.style, { left: `${box.left}px`, top: `${box.top}px`, width: `${box.width}px` });
        document.body.append(ghost);
        row.classList.add("dragged");
        frame = requestAnimationFrame(scroll);
      }
      follow();
    };
    const finish = (dropped) => {
      grip.onpointermove = grip.onpointerup = grip.onpointercancel = null;
      cancelAnimationFrame(frame);
      if (!ghost) {
        if (dropped) grip.dispatchEvent(new CustomEvent("tap"));
        return;
      }
      ghost.remove();
      row.classList.remove("dragged");
      target?.classList.remove("over");
      onEnd();
      if (dropped && target) onDrop(target.dataset.drop);
    };
    grip.onpointerup = () => finish(true);
    grip.onpointercancel = () => finish(false);
  };
}
