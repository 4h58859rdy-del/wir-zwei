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

/** Startet die Ortung. onPos bekommt die grobe Position, onError einen Text. */
export function watch(onPos, onError) {
  if (!("geolocation" in navigator)) {
    onError("Dieses Gerät unterstützt keine Ortung.");
    return () => {};
  }
  const id = navigator.geolocation.watchPosition(
    (pos) => onPos(coarse(pos)),
    (err) => onError(err.code === 1
      ? "Ortung nicht erlaubt. In den iPhone-Einstellungen › Datenschutz › Ortungsdienste › Safari-Websites erlauben."
      : "Standort konnte gerade nicht ermittelt werden."),
    { enableHighAccuracy: false, maximumAge: 5 * 60 * 1000, timeout: 20000 });
  return () => navigator.geolocation.clearWatch(id);
}
