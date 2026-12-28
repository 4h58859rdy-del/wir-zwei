// Datenspeicher mit zwei Umsetzungen:
//  - FirebaseStore: echte Verbindung zwischen zwei Handys (Firestore, kostenloser Spark-Tarif)
//  - LocalStore: Testmodus im Browser, zwei Tabs synchronisieren sich gegenseitig
//
// Datenmodell:
//  couples/{coupleId}                      { members: { memberId: name }, createdAt, shuffles, activities, push, shopping }
//  couples/{coupleId}/votes/{day_sid_mid}  { day, suggestionId, memberId, name, value (1|0) }
//  couples/{coupleId}/items/{itemId}       { text, done, by, at }   (Einkaufszettel)
//
// Die coupleId ist ein langer Zufallswert (24 Zeichen) und steckt nur im QR-Code.
// Wer sie nicht kennt, kann die Daten nicht finden.

import { firebaseConfig } from "./firebase-config.js";
import { mergeShopping } from "./shopping.js";

export function randomId(len = 24) {
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(len));
  return Array.from(bytes, b => abc[b % abc.length]).join("");
}

const voteId = (v) => `${v.day}_${v.suggestionId}_${v.memberId}`;

export class PairError extends Error {}

const FULL = "Dieses Paar hat schon zwei Mitglieder. Warst du schon dabei? Dann nimm deinen Link: auf dem anderen Handy unter „Mehr“ bei „Verbindung wiederherstellen“.";

// ---------------------------------------------------------------- Firebase

class FirebaseStore {
  constructor(fb) {
    // Zählt Änderungen, die der Server noch nicht bestätigt hat. Sie liegen nur im Arbeitsspeicher
    // und gingen beim Neuladen der Seite verloren (siehe checkForUpdate in app.js).
    this.pending = 0;
    const counted = (write) => async (...args) => {
      this.pending++;
      try { return await write(...args); } finally { this.pending--; }
    };
    this.fb = { ...fb };
    for (const name of ["setDoc", "updateDoc", "addDoc", "deleteDoc"]) this.fb[name] = counted(fb[name]);
    const app = fb.initializeApp(firebaseConfig);
    this.db = fb.getFirestore(app);
    this.isLocal = false;
  }

  async createCouple(me) {
    const id = randomId();
    await this.fb.setDoc(this.fb.doc(this.db, "couples", id), {
      members: { [me.id]: me.name },
      createdAt: this.fb.serverTimestamp(),
    });
    return id;
  }

  async joinCouple(coupleId, me) {
    const ref = this.fb.doc(this.db, "couples", coupleId);
    await this.fb.runTransaction(this.db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) throw new PairError("Dieser QR-Code ist ungültig oder abgelaufen.");
      const members = snap.data().members || {};
      if (members[me.id]) return;
      if (Object.keys(members).length >= 2) throw new PairError(FULL);
      tx.update(ref, { [`members.${me.id}`]: me.name });
    });
  }

  // cb bekommt { members, shuffles, activities, push, shopping } oder null (Paar gibt es nicht).
  // offline() kommt, wenn der Server nicht antwortet und nichts zwischengespeichert ist.
  watchCouple(coupleId, cb, offline = () => {}) {
    return this.fb.onSnapshot(this.fb.doc(this.db, "couples", coupleId), { includeMetadataChanges: true },
      (snap) => {
        if (snap.exists()) cb({ members: snap.data().members || {}, shuffles: snap.data().shuffles || {}, activities: snap.data().activities || {}, push: snap.data().push || {}, shopping: snap.data().shopping || {} });
        else if (snap.metadata.fromCache) offline();
        else cb(null);
      },
      (err) => console.error(err));
  }

  // Neu mischen: Zähler pro Tag, beide Handys rechnen daraus dieselben Vorschläge.
  async setShuffle(coupleId, day, round) {
    await this.fb.updateDoc(this.fb.doc(this.db, "couples", coupleId), { [`shuffles.${day}`]: round });
  }

  // Wochenplan: ein Eintrag je Idee, Aufbau siehe week.js. Er steht direkt am Paar, dafür
  // reichen die vorhandenen Sicherheitsregeln.
  async setActivity(coupleId, suggestionId, entry) {
    await this.fb.updateDoc(this.fb.doc(this.db, "couples", coupleId), { [`activities.${suggestionId}`]: entry });
  }

  // Mitteilungen: push.{memberId} = { endpoint, p256dh, auth, days, changes }, siehe push.js. null meldet ab.
  // days = Erinnerung an Matches nach so vielen Tagen, 0 = aus. changes = false: keine Mitteilung bei Änderungen.
  async setPush(coupleId, memberId, phone) {
    await this.fb.updateDoc(this.fb.doc(this.db, "couples", coupleId), { [`push.${memberId}`]: phone });
  }

  // Läden, Kategorien und Zuordnungen, Aufbau siehe shopping.js. Nur die genannten Einträge ändern
  // sich. Produktnamen können Punkte enthalten, deshalb setDoc mit merge statt Feldpfaden.
  async saveShopping(coupleId, patch) {
    await this.fb.setDoc(this.fb.doc(this.db, "couples", coupleId), { shopping: patch }, { merge: true });
  }

  async setVote(coupleId, vote) {
    await this.fb.setDoc(this.fb.doc(this.db, "couples", coupleId, "votes", voteId(vote)), vote);
  }

  watchVotes(coupleId, day, cb) {
    const q = this.fb.query(this.fb.collection(this.db, "couples", coupleId, "votes"),
      this.fb.where("day", "==", day));
    return this.fb.onSnapshot(q, (snap) => cb(snap.docs.map(d => d.data())),
      (err) => console.error(err));
  }

  // Alle Stimmen vor einem Tag (zum Lernen eurer Vorlieben)
  watchHistory(coupleId, beforeDay, cb) {
    const q = this.fb.query(this.fb.collection(this.db, "couples", coupleId, "votes"),
      this.fb.where("day", "<", beforeDay));
    return this.fb.onSnapshot(q, (snap) => cb(snap.docs.map(d => d.data())),
      (err) => console.error(err));
  }

  // Standort (grob, nur der letzte Stand pro Person)
  async setLocation(coupleId, memberId, loc) {
    const ref = this.fb.doc(this.db, "couples", coupleId, "locations", memberId);
    if (loc) await this.fb.setDoc(ref, loc);
    else await this.fb.deleteDoc(ref);
  }

  watchLocations(coupleId, cb) {
    return this.fb.onSnapshot(this.fb.collection(this.db, "couples", coupleId, "locations"),
      (snap) => cb(Object.fromEntries(snap.docs.map(d => [d.id, d.data()]))),
      (err) => console.error(err));
  }

  // Trainingspläne: plans/{memberId} = { days: { "1": {title, notes}, … "7": … } }
  //                 workouts/{day_memberId} = { day, memberId, done }
  async savePlan(coupleId, memberId, plan) {
    await this.fb.setDoc(this.fb.doc(this.db, "couples", coupleId, "plans", memberId), plan);
  }

  watchPlans(coupleId, cb) {
    return this.fb.onSnapshot(this.fb.collection(this.db, "couples", coupleId, "plans"),
      (snap) => cb(Object.fromEntries(snap.docs.map(d => [d.id, d.data()]))),
      (err) => console.error(err));
  }

  // Essen: foodprefs/{memberId} = Quiz-Antworten, mealplans/{weekKey} = { days: { "1": recipeId } }
  async saveFoodPrefs(coupleId, memberId, prefs) {
    await this.fb.setDoc(this.fb.doc(this.db, "couples", coupleId, "foodprefs", memberId), prefs);
  }

  watchFoodPrefs(coupleId, cb) {
    return this.fb.onSnapshot(this.fb.collection(this.db, "couples", coupleId, "foodprefs"),
      (snap) => cb(Object.fromEntries(snap.docs.map(d => [d.id, d.data()]))),
      (err) => console.error(err));
  }

  // plan = { days, accepted, shopped }, jeweils nach Wochentag. Ohne replace werden nur
  // die genannten Tage geändert, damit ihr gleichzeitig auswählen könnt.
  async saveMealPlan(coupleId, week, plan, replace = false) {
    await this.fb.setDoc(this.fb.doc(this.db, "couples", coupleId, "mealplans", week), plan, { merge: !replace });
  }

  watchMealPlan(coupleId, week, cb) {
    return this.fb.onSnapshot(this.fb.doc(this.db, "couples", coupleId, "mealplans", week),
      (snap) => cb(snap.exists() ? snap.data() : null),
      (err) => console.error(err));
  }

  // Rezeptbuch und Verlauf, gemeinsam: mealinfo/all = { r: { [rezeptId]: { last, taken, saved, by } } }
  // last/taken = Woche, in der das Gericht zuletzt vorgeschlagen bzw. ausgewählt wurde.
  async saveMealInfo(coupleId, patch) {
    await this.fb.setDoc(this.fb.doc(this.db, "couples", coupleId, "mealinfo", "all"), { r: patch }, { merge: true });
  }

  watchMealInfo(coupleId, cb) {
    return this.fb.onSnapshot(this.fb.doc(this.db, "couples", coupleId, "mealinfo", "all"),
      (snap) => cb(snap.exists() ? snap.data().r ?? {} : {}),
      (err) => console.error(err));
  }

  // Eigene Rezepte, gemeinsam: mealinfo/own = { r: { [rezeptId]: { title, minutes, ingredients, steps, photos: [fotoId], by, at, gone } } }
  // Fotos einzeln, damit sie nicht bei jedem Öffnen mitgeladen werden: mealinfo/photo-{fotoId} = { r: { data } }
  // Beides liegt unter mealinfo, dafür reichen die vorhandenen Sicherheitsregeln.
  async saveOwnRecipe(coupleId, id, entry) {
    await this.fb.setDoc(this.fb.doc(this.db, "couples", coupleId, "mealinfo", "own"), { r: { [id]: entry } }, { merge: true });
  }

  watchOwnRecipes(coupleId, cb) {
    return this.fb.onSnapshot(this.fb.doc(this.db, "couples", coupleId, "mealinfo", "own"),
      (snap) => cb(snap.exists() ? snap.data().r ?? {} : {}),
      (err) => console.error(err));
  }

  // Wunschlisten: mealinfo/wishes = { r: { [owner]: { [wunschId]: { title, note, link, photos: [fotoId], by, at } } } }, owner = memberId oder "both"
  // Liegt wie die Fotos unter mealinfo, damit die veröffentlichten Sicherheitsregeln reichen. null löscht.
  async saveWish(coupleId, owner, id, entry) {
    await this.fb.setDoc(this.fb.doc(this.db, "couples", coupleId, "mealinfo", "wishes"), { r: { [owner]: { [id]: entry } } }, { merge: true });
  }

  watchWishes(coupleId, cb) {
    return this.fb.onSnapshot(this.fb.doc(this.db, "couples", coupleId, "mealinfo", "wishes"),
      (snap) => cb(snap.exists() ? snap.data().r ?? {} : {}),
      (err) => console.error(err));
  }

  // data = Data-URL. Ohne data wird das Foto geleert (Löschen erlauben die Regeln hier nicht).
  async savePhoto(coupleId, photoId, data) {
    await this.fb.setDoc(this.fb.doc(this.db, "couples", coupleId, "mealinfo", `photo-${photoId}`), { r: data ? { data } : {} });
  }

  async getPhoto(coupleId, photoId) {
    const snap = await this.fb.getDoc(this.fb.doc(this.db, "couples", coupleId, "mealinfo", `photo-${photoId}`));
    return snap.exists() ? snap.data().r?.data ?? null : null;
  }

  // Gewichte pro Person: weights/{memberId} = { w: { "Beinpresse": 45, … } }
  async saveWeights(coupleId, memberId, w) {
    await this.fb.setDoc(this.fb.doc(this.db, "couples", coupleId, "weights", memberId), { w });
  }

  watchWeights(coupleId, cb) {
    return this.fb.onSnapshot(this.fb.collection(this.db, "couples", coupleId, "weights"),
      (snap) => cb(Object.fromEntries(snap.docs.map(d => [d.id, d.data().w || {}]))),
      (err) => console.error(err));
  }

  async setWorkoutDone(coupleId, day, memberId, done) {
    await this.fb.setDoc(this.fb.doc(this.db, "couples", coupleId, "workouts", `${day}_${memberId}`),
      { day, memberId, done });
  }

  watchWorkouts(coupleId, day, cb) {
    const q = this.fb.query(this.fb.collection(this.db, "couples", coupleId, "workouts"),
      this.fb.where("day", "==", day));
    return this.fb.onSnapshot(q, (snap) => cb(snap.docs.map(d => d.data())),
      (err) => console.error(err));
  }

  // Einkaufszettel
  async addItem(coupleId, item) {
    await this.fb.setDoc(this.fb.doc(this.db, "couples", coupleId, "items", item.id), item);
  }

  async setItemDone(coupleId, itemId, done) {
    await this.fb.updateDoc(this.fb.doc(this.db, "couples", coupleId, "items", itemId), { done });
  }

  async deleteItem(coupleId, itemId) {
    await this.fb.deleteDoc(this.fb.doc(this.db, "couples", coupleId, "items", itemId));
  }

  // Per Siri gesprochene Einträge: Uhrzeit nachtragen. Gibt es den Eintrag nicht mehr, passiert nichts.
  async completeItem(coupleId, itemId, patch) {
    await this.fb.updateDoc(this.fb.doc(this.db, "couples", coupleId, "items", itemId), patch);
  }

  // Die Kennung kommt vom Dokument, denn per Siri angelegte Einträge enthalten keine.
  watchItems(coupleId, cb) {
    return this.fb.onSnapshot(this.fb.collection(this.db, "couples", coupleId, "items"),
      (snap) => cb(snap.docs.map(d => ({ ...d.data(), id: d.id }))), (err) => console.error(err));
  }
}

// ---------------------------------------------------------------- Lokal

const LKEY = "paar-local-db";

class LocalStore {
  constructor() {
    this.isLocal = true;
    this.pending = 0;
    this.listeners = new Set();
    this.channel = "BroadcastChannel" in window ? new BroadcastChannel("paar-local") : null;
    this.channel?.addEventListener("message", () => this.emit());
    window.addEventListener("storage", (e) => { if (e.key === LKEY) this.emit(); });
  }

  read() {
    const db = JSON.parse(localStorage.getItem(LKEY) || "{}");
    db.couples ??= {}; db.votes ??= {}; db.items ??= {}; db.locations ??= {}; db.plans ??= {}; db.workouts ??= {}; db.weights ??= {}; db.foodprefs ??= {}; db.mealplans ??= {}; db.mealinfo ??= {}; db.ownrecipes ??= {}; db.photos ??= {}; db.wishes ??= {};
    return db;
  }

  write(db) {
    localStorage.setItem(LKEY, JSON.stringify(db));
    this.channel?.postMessage("changed");
    this.emit();
  }

  emit() { for (const l of this.listeners) l(); }

  listen(fn) {
    this.listeners.add(fn);
    fn();
    return () => this.listeners.delete(fn);
  }

  async createCouple(me) {
    const id = randomId();
    const db = this.read();
    db.couples[id] = { members: { [me.id]: me.name } };
    this.write(db);
    return id;
  }

  async joinCouple(coupleId, me) {
    const db = this.read();
    const c = db.couples[coupleId];
    if (!c) throw new PairError("Dieser QR-Code ist ungültig oder abgelaufen.");
    if (c.members[me.id]) return;
    if (Object.keys(c.members).length >= 2) throw new PairError(FULL);
    c.members[me.id] = me.name;
    this.write(db);
  }

  watchCouple(coupleId, cb) {
    return this.listen(() => {
      const c = this.read().couples[coupleId];
      cb(c ? { members: c.members, shuffles: c.shuffles ?? {}, activities: c.activities ?? {}, push: c.push ?? {}, shopping: c.shopping ?? {} } : null);
    });
  }

  async setShuffle(coupleId, day, round) {
    const db = this.read();
    const c = db.couples[coupleId];
    if (!c) return;
    c.shuffles = { ...(c.shuffles ?? {}), [day]: round };
    this.write(db);
  }

  async setActivity(coupleId, suggestionId, entry) {
    const db = this.read();
    const c = db.couples[coupleId];
    if (!c) return;
    c.activities = { ...(c.activities ?? {}), [suggestionId]: entry };
    this.write(db);
  }

  async setPush(coupleId, memberId, phone) {
    const db = this.read();
    const c = db.couples[coupleId];
    if (!c) return;
    c.push = { ...(c.push ?? {}), [memberId]: phone };
    this.write(db);
  }

  async saveShopping(coupleId, patch) {
    const db = this.read();
    const c = db.couples[coupleId];
    if (!c) return;
    c.shopping = mergeShopping(c.shopping, patch);
    this.write(db);
  }

  async setVote(coupleId, vote) {
    const db = this.read();
    db.votes[`${coupleId}/${voteId(vote)}`] = vote;
    this.write(db);
  }

  watchVotes(coupleId, day, cb) {
    return this.listen(() => {
      const all = this.read().votes;
      cb(Object.entries(all)
        .filter(([k, v]) => k.startsWith(coupleId + "/") && v.day === day)
        .map(([, v]) => v));
    });
  }

  async setLocation(coupleId, memberId, loc) {
    const db = this.read();
    const key = `${coupleId}/${memberId}`;
    if (loc) db.locations[key] = loc; else delete db.locations[key];
    this.write(db);
  }

  watchLocations(coupleId, cb) {
    return this.listen(() => cb(Object.fromEntries(Object.entries(this.read().locations)
      .filter(([k]) => k.startsWith(coupleId + "/"))
      .map(([k, v]) => [k.slice(coupleId.length + 1), v]))));
  }

  async savePlan(coupleId, memberId, plan) {
    const db = this.read();
    db.plans[`${coupleId}/${memberId}`] = plan;
    this.write(db);
  }

  watchPlans(coupleId, cb) {
    return this.listen(() => cb(Object.fromEntries(Object.entries(this.read().plans)
      .filter(([k]) => k.startsWith(coupleId + "/"))
      .map(([k, v]) => [k.slice(coupleId.length + 1), v]))));
  }

  async saveFoodPrefs(coupleId, memberId, prefs) {
    const db = this.read();
    db.foodprefs[`${coupleId}/${memberId}`] = prefs;
    this.write(db);
  }

  watchFoodPrefs(coupleId, cb) {
    return this.listen(() => cb(Object.fromEntries(Object.entries(this.read().foodprefs)
      .filter(([k]) => k.startsWith(coupleId + "/"))
      .map(([k, v]) => [k.slice(coupleId.length + 1), v]))));
  }

  // Ältere Testdaten enthielten nur die Tage selbst.
  mealPlanOf(db, key) {
    const v = db.mealplans[key];
    return v && !v.days ? { days: v } : v ?? null;
  }

  async saveMealPlan(coupleId, week, plan, replace = false) {
    const db = this.read();
    const key = `${coupleId}/${week}`;
    const old = replace ? {} : this.mealPlanOf(db, key) ?? {};
    const next = { ...old };
    for (const [k, v] of Object.entries(plan)) next[k] = { ...(old[k] ?? {}), ...v };
    db.mealplans[key] = next;
    this.write(db);
  }

  watchMealPlan(coupleId, week, cb) {
    return this.listen(() => cb(this.mealPlanOf(this.read(), `${coupleId}/${week}`)));
  }

  async saveMealInfo(coupleId, patch) {
    const db = this.read();
    const all = (db.mealinfo[coupleId] ??= {});
    for (const [id, v] of Object.entries(patch)) all[id] = { ...(all[id] ?? {}), ...v };
    this.write(db);
  }

  watchMealInfo(coupleId, cb) {
    return this.listen(() => cb(this.read().mealinfo[coupleId] ?? {}));
  }

  async saveOwnRecipe(coupleId, id, entry) {
    const db = this.read();
    const all = (db.ownrecipes[coupleId] ??= {});
    all[id] = { ...(all[id] ?? {}), ...entry };
    this.write(db);
  }

  watchOwnRecipes(coupleId, cb) {
    return this.listen(() => cb(this.read().ownrecipes[coupleId] ?? {}));
  }

  async saveWish(coupleId, owner, id, entry) {
    const db = this.read();
    ((db.wishes[coupleId] ??= {})[owner] ??= {})[id] = entry;
    this.write(db);
  }

  watchWishes(coupleId, cb) {
    return this.listen(() => cb(this.read().wishes[coupleId] ?? {}));
  }

  async savePhoto(coupleId, photoId, data) {
    const db = this.read();
    if (data) db.photos[`${coupleId}/${photoId}`] = data; else delete db.photos[`${coupleId}/${photoId}`];
    this.write(db);
  }

  async getPhoto(coupleId, photoId) {
    return this.read().photos[`${coupleId}/${photoId}`] ?? null;
  }

  async saveWeights(coupleId, memberId, w) {
    const db = this.read();
    db.weights[`${coupleId}/${memberId}`] = w;
    this.write(db);
  }

  watchWeights(coupleId, cb) {
    return this.listen(() => cb(Object.fromEntries(Object.entries(this.read().weights)
      .filter(([k]) => k.startsWith(coupleId + "/"))
      .map(([k, v]) => [k.slice(coupleId.length + 1), v]))));
  }

  async setWorkoutDone(coupleId, day, memberId, done) {
    const db = this.read();
    db.workouts[`${coupleId}/${day}_${memberId}`] = { day, memberId, done };
    this.write(db);
  }

  watchWorkouts(coupleId, day, cb) {
    return this.listen(() => cb(Object.entries(this.read().workouts)
      .filter(([k, v]) => k.startsWith(coupleId + "/") && v.day === day).map(([, v]) => v)));
  }

  watchHistory(coupleId, beforeDay, cb) {
    return this.listen(() => {
      const all = this.read().votes;
      cb(Object.entries(all)
        .filter(([k, v]) => k.startsWith(coupleId + "/") && v.day < beforeDay)
        .map(([, v]) => v));
    });
  }

  async addItem(coupleId, item) {
    const db = this.read();
    db.items[`${coupleId}/${item.id}`] = item;
    this.write(db);
  }

  async setItemDone(coupleId, itemId, done) {
    const db = this.read();
    const it = db.items[`${coupleId}/${itemId}`];
    if (it) { it.done = done; this.write(db); }
  }

  async deleteItem(coupleId, itemId) {
    const db = this.read();
    delete db.items[`${coupleId}/${itemId}`];
    this.write(db);
  }

  async completeItem(coupleId, itemId, patch) {
    const db = this.read();
    const it = db.items[`${coupleId}/${itemId}`];
    if (it) { Object.assign(it, patch); this.write(db); }
  }

  watchItems(coupleId, cb) {
    return this.listen(() => cb(Object.entries(this.read().items)
      .filter(([k]) => k.startsWith(coupleId + "/"))
      .map(([k, v]) => ({ ...v, id: k.slice(coupleId.length + 1) }))));
  }
}

export async function createStore() {
  if (firebaseConfig.apiKey) {
    const fb = await import("./vendor/firebase.js");
    return new FirebaseStore(fb);
  }
  return new LocalStore();
}
