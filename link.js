// Persönliche Links und das App-Manifest.
//
// iOS gibt einer Web-App auf dem Home-Bildschirm einen eigenen, leeren Speicher. Die Verbindung
// kommt dort nur an, wenn sie in der Startadresse des Symbols steht. Safari merkt sich diese
// Adresse, sobald es das Manifest zum ersten Mal liest, und das kann vor dem Eintragen der
// Verbindung passieren. Deshalb steht in index.html kein Manifest: Es kommt erst dazu, wenn die
// Verbindung feststeht, und nennt die Startadresse ausdrücklich.

const base = () => `${location.origin}${location.pathname}`;

/** Adresse, die diese Person mit diesem Paar öffnet. Wie die Paar-ID nicht öffentlich teilen. */
export function personalUrl({ coupleId, memberId, name }) {
  return `${base()}#${new URLSearchParams({ c: coupleId, m: memberId, n: name })}`;
}

/** Link zum Wiederherstellen. r=1 heißt: bewusst geöffnet, gilt auch nach „Verbindung trennen“. */
export const restoreUrl = (id) => `${personalUrl(id)}&r=1`;

/** Sucht in einem Text (auch einer ganzen Nachricht) die Verbindung. Sonst null. */
export function parseLink(text) {
  const h = new URLSearchParams(/#(\S+)/.exec(text ?? "")?.[1] ?? "");
  const [coupleId, memberId, name] = ["c", "m", "n"].map(k => h.get(k));
  return coupleId && memberId && name ? { coupleId, memberId, name } : null;
}

let announced = null;   // Startadresse, die Safari auf dieser Seite schon gelesen haben kann

/**
 * Trägt die Verbindung als Startadresse ein, null nimmt sie heraus. Gibt true zurück, wenn vorher
 * schon eine andere drinstand: Safari behält die alte, bis die Seite neu geladen wird.
 */
export function setManifest(id) {
  let link = document.querySelector("link[rel=manifest]");
  if (!id) { link?.remove(); return false; }
  const manifest = {
    name: "Wir zwei",
    short_name: "Wir zwei",
    start_url: personalUrl(id),
    scope: new URL("./", base()).href,
    display: "standalone",
    background_color: "#f2f2f7",
    theme_color: "#f2f2f7",
    lang: "de",
    icons: [192, 512].map(s => ({ src: new URL(`icon-${s}.png`, base()).href, sizes: `${s}x${s}`, type: "image/png" })),
  };
  const href = `data:application/manifest+json,${encodeURIComponent(JSON.stringify(manifest))}`;
  if (link?.getAttribute("href") === href) return false;
  link?.remove();
  link = document.createElement("link");
  link.rel = "manifest";
  link.href = href;
  document.head.append(link);
  const stale = announced !== null && announced !== manifest.start_url;
  announced = manifest.start_url;
  return stale;
}
