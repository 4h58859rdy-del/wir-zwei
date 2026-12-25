// Wunschliste: Ordnen der Wünsche und Prüfen des Weblinks.
// Aufbau: { [memberId oder SHARED]: { [wunschId]: { title, note, link, photos: [fotoId], by, at } } }, gelöscht = null (siehe store.saveWish).

/** Schlüssel der gemeinsamen Liste, neben den Personen. */
export const SHARED = "both";

/** Wünsche einer Liste, neueste zuerst. */
export const wishList = (wishes, owner) => Object.entries(wishes[owner] ?? {})
  .filter(([, w]) => w).map(([id, w]) => ({ ...w, id })).sort((a, b) => b.at - a.at);

/**
 * Eingefügter Text -> vollständige Webadresse. "" ohne Eingabe, null, wenn keine Adresse zu erkennen ist.
 * Shops teilen oft einen ganzen Satz mit der Adresse darin, dann zählt nur die Adresse.
 */
export function cleanLink(text) {
  const t = text.trim();
  if (!t) return "";
  const found = /https?:\/\/\S+/i.exec(t)?.[0] ?? (/\s|^[a-z]+:(?!\d)/i.test(t) ? null : `https://${t}`);
  try {
    const url = new URL(found);
    return url.hostname.includes(".") ? url.href : null;
  } catch { return null; }
}

/** Name der Seite für den Knopf. Andere Adressen als http(s) werden nie zum Link. */
export function linkHost(link) {
  try {
    const url = new URL(link);
    return ["http:", "https:"].includes(url.protocol) ? url.hostname.replace(/^www\./, "") : "";
  } catch { return ""; }
}
