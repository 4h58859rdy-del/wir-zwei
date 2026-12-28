// Mitteilungen auf diesem Handy. Verschickt werden sie vom Worker bei Cloudflare (cloudflare/worker.js),
// angezeigt vom Service Worker (sw.js). Auf dem iPhone geht das nur in der App vom Home-Bildschirm, ab iOS 16.4.

export const DEFAULT_DAYS = 2;   // wie in cloudflare/worker.js
export const MAX_DAYS = 14;

const WORKER = "https://wir-zwei-alexa.zrv56896hz.workers.dev/mitteilungen";

export const supported = () => "PushManager" in window && "Notification" in window && "serviceWorker" in navigator;

/** Fehler mit einem Text, den man so anzeigen kann. */
export class PushError extends Error {}

const OFFLINE = "Der Mitteilungsdienst antwortet nicht. Bist du online?";
const PROBLEMS = {
  "paar-id": "Beim Mitteilungsdienst steht noch eine alte Paar-ID. Trag bei Cloudflare die aktuelle ein (PAAR_ID).",
  "nicht-eingerichtet": "Der Mitteilungsdienst ist noch nicht fertig eingerichtet.",
};

async function ask(options) {
  const res = await fetch(WORKER, options).catch(() => { throw new PushError(OFFLINE); });
  const data = await res.json().catch(() => ({}));   // ältere Fassungen des Workers antworten mit Text
  if (!res.ok) throw new PushError(PROBLEMS[data.fehler] ?? (res.status === 404 ? PROBLEMS["nicht-eingerichtet"] : "Die Probe-Mitteilung ging nicht raus. Versuch es gleich noch einmal."));
  return data;
}

// Safari fragt nur direkt nach dem Antippen um Erlaubnis. Der Schlüssel muss dann schon da sein.
let key = null;
export async function prepare() {
  key ??= (await ask()).key;
}

const toBytes = (b64) => Uint8Array.from(atob(b64.replaceAll("-", "+").replaceAll("_", "/")), c => c.charCodeAt(0));

async function current() {
  return (await navigator.serviceWorker.getRegistration())?.pushManager.getSubscription() ?? null;
}

/** Adresse, unter der dieses Handy gerade erreichbar ist, sonst null. */
export async function endpoint() {
  return supported() ? (await current())?.endpoint ?? null : null;
}

/** Fragt um Erlaubnis und meldet das Handy an. Ergebnis: { endpoint, p256dh, auth } */
export async function subscribe() {
  if (await Notification.requestPermission() !== "granted") {
    throw new PushError("Mitteilungen sind für diese App ausgeschaltet. Erlaube sie in den iPhone-Einstellungen unter „Mitteilungen“ bei „Wir zwei“.");
  }
  await prepare();
  await (await current())?.unsubscribe();   // eine alte Anmeldung kann zu einem früheren Schlüssel gehören
  const reg = await navigator.serviceWorker.ready;
  const sub = (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: toBytes(key) })).toJSON();
  return { endpoint: sub.endpoint, p256dh: sub.keys.p256dh, auth: sub.keys.auth };
}

export const unsubscribe = async () => { await (await current())?.unsubscribe(); };

/**
 * Meldet dem anderen Handy eine Änderung. Wirft nur ohne Netz.
 * Als einfacher Text und mit keepalive, damit es auch klappt, während die App gerade geschlossen wird.
 */
export async function sendChange({ coupleId, memberId }, { text, view }) {
  const res = await fetch(`${WORKER}/aenderung`, {
    method: "POST",
    keepalive: true,
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify({ paar: coupleId, person: memberId, text, view }),
  });
  if (!res.ok) console.error(`Änderung nicht gemeldet: ${res.status}`);
}

/** Schickt eine Probe-Mitteilung an diese Person. */
export const sendTest = ({ coupleId, memberId }) => ask({
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ paar: coupleId, person: memberId }),
});
