// Sammelt, was auf diesem Handy geändert wird, und meldet es dem anderen Handy (Versand: cloudflare/worker.js).
// Mehrere Änderungen kurz hintereinander werden eine Mitteilung, sonst klingelt es beim Einkaufszettel für jede Zeile.

const QUIET_MS = 15 * 1000;       // so lange muss Ruhe sein, bevor es losgeht
const LONGEST_MS = 2 * 60 * 1000; // spätestens dann, auch wenn noch weiter geändert wird
const MAX_WAITING = 50;           // ohne Netz nicht endlos sammeln

/** [{ label: "Abgehakt", what: "Milch" }, …] wird zu „Abgehakt: Milch, Brot“, eine Zeile je Art. */
export function changeText(changes) {
  const lines = new Map();
  for (const { label, what } of changes) lines.set(label, [...(lines.get(label) ?? []), ...(what ? [what] : [])]);
  return [...lines].map(([label, whats]) => whats.length ? `${label}: ${whats.join(", ")}` : label).join("\n");
}

/** send({ text, view }) verschickt und wirft nur, wenn es sich später noch einmal lohnt (kein Netz). */
export function collectChanges(send) {
  let waiting = new Map();   // key -> { label, what, view }
  let since = 0;
  let timer;

  async function flush() {
    clearTimeout(timer);
    if (!waiting.size) return;
    const sent = waiting;
    waiting = new Map();
    const changes = [...sent.values()];
    try {
      await send({ text: changeText(changes), view: changes.at(-1).view });
    } catch (err) {
      console.error(err);
      // Kommt mit der nächsten Änderung, beim Verlassen der App oder sobald wieder Netz da ist.
      waiting = new Map([...sent, ...waiting].slice(-MAX_WAITING));
    }
  }

  /** key steht für die geänderte Sache: Ändert sie sich gleich noch einmal, zählt nur der letzte Stand. */
  function tell(key, view, label, what = "") {
    if (!waiting.size) since = Date.now();
    waiting.delete(key);
    waiting.set(key, { label, what, view });
    clearTimeout(timer);
    timer = setTimeout(flush, Math.max(0, Math.min(QUIET_MS, since + LONGEST_MS - Date.now())));
  }

  return { tell, flush };
}
