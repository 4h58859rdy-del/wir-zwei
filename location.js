// Entfernung zwischen euch.
//
// Datenschutz:
//  - Jede Person schaltet das Teilen auf dem eigenen Handy selbst ein und aus.
//  - Gespeichert wird nur eine grob gerundete Position (2 Nachkommastellen,
//    etwa 1 km Raster) und nur der letzte Stand. Beim Ausschalten wird sie gelöscht.
//  - Lesen kann sie nur, wer euren Paar-Schlüssel aus dem QR-Code hat.
//  - Die App zeigt keine Karte, nur die Entfernung.
//  - Ortung läuft nur, solange die App offen ist (Web-Apps dürfen nicht im Hintergrund orten).

export const MAX_AGE_MS = 12 * 60 * 60 * 1000;   // ältere Standorte gelten als veraltet

export function coarse(pos) {
  const r = (x) => Math.round(x * 100) / 100;
  return { lat: r(pos.coords.latitude), lng: r(pos.coords.longitude), at: Date.now() };
}

export function distanceKm(a, b) {
  const R = 6371;
  const rad = (d) => d * Math.PI / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function formatDistance(km) {
  // Wegen der Rundung auf ~1 km ist alles darunter "zusammen".
  if (km < 1.5) return null;
  if (km < 10) return `ca. ${Math.round(km)} km`;
  if (km < 100) return `ca. ${Math.round(km / 5) * 5} km`;
  return `ca. ${Math.round(km / 10) * 10} km`;
}

export function ago(ms) {
  const min = Math.round((Date.now() - ms) / 60000);
  if (min < 2) return "gerade eben";
  if (min < 60) return `vor ${min} Min.`;
  const h = Math.round(min / 60);
  return h < 48 ? `vor ${h} Std.` : `vor ${Math.round(h / 24)} Tagen`;
}

/** Abstand der beiden Figuren im Widget in Prozent: 2 km = 22, 10 km = 45, 100 km = 78, ab 500 km = 100. */
export function closeness(km) {
  return Math.round(Math.min(100, Math.max(12, 12 + 33 * Math.log10(Math.max(1, km)))));
}

export const REFRESH_MS = 60 * 1000;         // so oft wird geortet, solange die App zu sehen ist
export const HEARTBEAT_MS = 5 * 60 * 1000;   // so oft wird auch ohne Bewegung gespeichert, damit der Stand frisch bleibt
const LIVE_MS = 7 * 60 * 1000;

/** Hat die andere Person die App gerade offen? Dann kommt ihr Standort laufend nach. */
export const isLive = (loc) => Date.now() - loc.at < LIVE_MS;

/** Lohnt sich das Speichern? Nur bei neuer (grober) Position oder wenn der letzte Stand alt wird. */
export function worthSaving(old, loc) {
  return !old || old.lat !== loc.lat || old.lng !== loc.lng || loc.at - old.at >= HEARTBEAT_MS;
}

/**
 * Ortet sofort und danach jede Minute, solange wanted() zutrifft. Einzelne grobe
 * Ortungen statt Dauer-Ortung: das spart Akku und läuft auf dem iPhone auch nach
 * dem Zurückkehren in die App zuverlässig weiter.
 *  onPos(loc): grobe Position, onDenied(text): Ortung nicht erlaubt,
 *  onMiss(): hat diesmal nicht geklappt, der nächste Versuch folgt von selbst.
 */
export function poll({ onPos, onDenied, onMiss, wanted }) {
  if (!("geolocation" in navigator)) {
    onDenied("Dieses Gerät unterstützt keine Ortung.");
    return () => {};
  }
  let stopped = false;
  const once = () => navigator.geolocation.getCurrentPosition(
    (pos) => { if (!stopped) onPos(coarse(pos)); },
    (err) => {
      if (stopped) return;
      if (err.code === 1) {
        onDenied("Ortung nicht erlaubt. In den iPhone-Einstellungen › Datenschutz › Ortungsdienste › Safari-Websites erlauben.");
      } else onMiss();
    },
    { enableHighAccuracy: false, maximumAge: 30 * 1000, timeout: 20 * 1000 });
  once();
  const timer = setInterval(() => { if (wanted()) once(); }, REFRESH_MS);
  return () => { stopped = true; clearInterval(timer); };
}
