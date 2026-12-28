// Programm für „Wir zwei“ bei Cloudflare (Worker wir-zwei-alexa). Es macht drei Dinge:
//  - Alexa-Skill: schreibt Gesprochenes auf den gemeinsamen Einkaufszettel und fragt nach dem Laden
//  - Änderungen: sagt dem anderen Handy, wer in der App was geändert hat
//  - Erinnerungen: erinnert euch an Matches, die nach ein paar Tagen noch keinen Tag haben
//
// Nach einer Änderung hier den Inhalt bei Cloudflare unter „Edit code“ einsetzen und „Deploy“ drücken.
// Für die Erinnerungen braucht der Worker unter Settings › Trigger Events den Cron-Trigger: 0 16,17 * * *
//
// Drei Werte stehen als geheime Variablen im Worker, nie in dieser Datei:
//   PAAR_ID   Schlüssel zu euren Daten (steht in der App in der Siri-Adresse nach /couples/)
//   GEHEIM    beliebiges langes Wort; nur Alexa-Aufrufe an https://…workers.dev/<GEHEIM> zählen
//   SKILL_ID  Kennung des Skills aus der Alexa-Konsole (amzn1.ask.skill.…)

const COUPLE = (pairId) => `https://firestore.googleapis.com/v1/projects/wir-zwei-5ca39/databases/(default)/documents/couples/${pairId}`;
const ITEMS = (pairId) => `${COUPLE(pairId)}/items`;
const APP = "https://4h58859rdy-del.github.io/wir-zwei/";
const MAX_AGE_MS = 150 * 1000;   // Vorgabe von Amazon: ältere Anfragen ablehnen

export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    if (pathname === "/mitteilungen") return pushRequest(request, env);
    if (pathname === "/mitteilungen/aenderung") return changeRequest(request, env);
    if (!env.PAAR_ID || !env.GEHEIM || !env.SKILL_ID) return new Response("Nicht eingerichtet", { status: 503 });
    if (request.method !== "POST" || pathname !== `/${env.GEHEIM}`) {
      return new Response("Nicht gefunden", { status: 404 });
    }
    const body = await request.json().catch(() => null);
    const skillId = body?.context?.System?.application?.applicationId ?? body?.session?.application?.applicationId;
    const age = Math.abs(Date.now() - Date.parse(body?.request?.timestamp));
    if (skillId !== env.SKILL_ID || !(age <= MAX_AGE_MS)) return new Response("Abgelehnt", { status: 400 });
    return Response.json(await answer(body, env, ctx));
  },

  // Der Cron-Trigger rechnet in UTC und läuft deshalb zweimal. Nur einer der Läufe ist 18 Uhr bei euch.
  async scheduled({ scheduledTime }, env) {
    const { day, hour } = berlin(scheduledTime);
    if (hour === REMIND_HOUR) await remind(day, env);
  },
};

// ---------------------------------------------------------------- Alexa

async function answer({ request, session }, env, ctx) {
  if (request.type === "LaunchRequest") return say("Was fehlt?", true);
  if (request.type !== "IntentRequest") return { version: "1.0", response: {} };   // Sitzung beendet
  if (session?.attributes?.open?.length) return answerShop(request.intent, session.attributes, env);

  switch (request.intent.name) {
    case "EintragIntent": {
      if (DONE.test(request.intent.slots?.artikel?.value?.trim() ?? "")) return say("Alles klar.", false);
      const items = itemsFrom(request.intent.slots?.artikel);
      if (!items.length) return say("Das habe ich nicht verstanden. Was fehlt?", true);
      const lookup = readPlaces(env).catch(err => { console.error("Läden fehlen:", err); return null; });
      try {
        await Promise.all(items.map(text => addItem(text, env)));
      } catch (err) {
        console.error(err);
        return say("Das hat gerade nicht geklappt. Versuch es bitte gleich noch einmal.", false);
      }
      // Wer gesprochen hat, weiß Alexa nicht, deshalb erfahren es beide. Die Antwort wartet nicht darauf.
      ctx.waitUntil(tellChange("Alexa", null, { text: `Neu auf dem Einkaufszettel: ${items.join(", ")}`, view: "shop" }, env)
        .catch(err => console.error(err)));
      const done = `${list(items)} ${items.length > 1 ? "stehen" : "steht"} auf dem Zettel.`;
      const once = !!session?.new;   // in einem Satz gesagt: danach nicht fragen, was noch fehlt
      const places = await lookup;
      if (!places) return finish(`${done} Eure Läden konnte ich gerade nicht abrufen.`, once);
      return askShop(items.length > 1 ? `${done} ${whichShop(items[0])}` : `${done} Für welchen Laden?`, { open: items, once }, places.shops);
    }
    case "AMAZON.HelpIntent":
      return say("Sag einfach, was fehlt, zum Beispiel: Klopapier. Was fehlt?", true);
    case "AMAZON.FallbackIntent":
      return say("Das habe ich nicht verstanden. Sag zum Beispiel: Milch fehlt.", true);
    default:   // Nein, Stopp, Abbrechen
      return say("Alles klar.", false);
  }
}

/** Manchmal hält Alexa auch die Antwort auf „Noch etwas?“ für einen Artikel. */
const DONE = /^(nein|nee?|nö|nein danke|nichts( mehr)?|nein nichts( mehr)?|fertig|das war('?s| es| alles)|das ist alles)$/i;

/** „klopapier und zwei liter milch“ wird zu [„Klopapier“, „Zwei liter milch“]. Bekannte Artikel behalten ihre Schreibweise. */
function itemsFrom(slot) {
  const spoken = slot?.value?.trim();
  if (!spoken || spoken === "?") return [];
  const known = (slot.resolutions?.resolutionsPerAuthority ?? [])
    .filter(r => r.status?.code === "ER_SUCCESS_MATCH")
    .flatMap(r => r.values.map(v => v.value.name))
    .find(name => name.toLowerCase() === spoken.toLowerCase());
  if (known) return [known];
  return spoken.split(/\s*,\s*|\s+und\s+/i).map(t => t.trim()).filter(Boolean)
    .map(t => (t[0].toUpperCase() + t.slice(1)).slice(0, 80));
}

const list = (items) => items.length < 2 ? items[0] : `${items.slice(0, -1).join(", ")} und ${items.at(-1)}`;

async function addItem(text, env) {
  const res = await fetch(ITEMS(env.PAAR_ID), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fields: {
      text: { stringValue: text },
      done: { booleanValue: false },
      by: { stringValue: "Alexa" },
      at: { integerValue: String(Date.now()) },
    } }),
  });
  if (!res.ok) throw new Error(`Firestore ${res.status}: ${await res.text()}`);
}

const finish = (text, once) => once ? say(text, false) : say(`${text} Noch etwas?`, true);

function say(text, keepOpen, reprompt = "Fehlt noch etwas?") {
  const speech = { type: "PlainText", text };
  return {
    version: "1.0",
    // Muss ausdrücklich dastehen: Ohne Angabe behält Alexa die alten Werte und die Frage nach dem Laden bliebe offen.
    sessionAttributes: { open: [], again: null },
    response: {
      outputSpeech: speech,
      ...(keepOpen ? { reprompt: { outputSpeech: { type: "PlainText", text: reprompt } } } : {}),
      shouldEndSession: !keepOpen,
    },
  };
}

// ---------------------------------------------------------------- Läden
//
// Der Artikel steht schon auf dem Zettel, bevor Alexa fragt. Gefragt wird jedes Mal, auch wenn das Produkt
// schon einen Laden hat. Solange etwas offen ist, merkt sich die Sitzung { open: [Artikel], once, again }.
// again = der unbekannte Laden, nach dem Alexa schon einmal zurückgefragt hat („“, wenn nichts zu verstehen war).
// Wird er noch einmal genannt, legt Alexa ihn an. Gibt es noch gar keinen Laden, gleich beim ersten Mal.

const whichShop = (text) => `Welcher Laden für ${text}?`;

/** Hilft Alexa beim Verstehen von Läden, die ihr noch nicht angelegt habt. Diese Schreibweise gilt auch beim Anlegen. */
const COMMON = ["Rewe", "Edeka", "Aldi", "Lidl", "Penny", "Netto", "Norma", "Kaufland", "dm", "Rossmann", "Müller", "Apotheke", "Baumarkt", "Ikea", "Bäcker", "Metzger", "Getränkemarkt", "Wochenmarkt"];

/** Stellt die Frage und sagt Alexa vorher eure Läden an, damit sie die Namen besser versteht. */
function askShop(text, attributes, shops) {
  const hints = [...shops, ...COMMON.map((name, i) => ({ id: `neu${i}`, name })).filter(c => !shops.some(s => plain(s.name) === plain(c.name)))];
  const names = hints.map(c => ({ id: c.id, name: { value: plain(c.name) } })).filter(v => v.name.value).slice(0, 100);
  const out = say(text, true, whichShop(attributes.open[0]));
  out.sessionAttributes = { again: null, ...attributes };
  if (names.length) out.response.directives = [
    { type: "Dialog.UpdateDynamicEntities", updateBehavior: "REPLACE", types: [{ name: "ARTIKEL", values: names }] },
  ];
  return out;
}

/** Antwort auf „Für welchen Laden?“. Was gesagt wurde, steht wie sonst der Artikel im Feld artikel. */
async function answerShop(intent, { open, once, again }, env) {
  if (["AMAZON.StopIntent", "AMAZON.CancelIntent", "AMAZON.NavigateHomeIntent"].includes(intent.name)) return say("Alles klar.", false);
  const [text, ...rest] = open;
  const said = intent.slots?.artikel?.value?.trim() ?? "";
  let places;
  try {
    places = await readPlaces(env);
  } catch (err) {
    console.error(err);
    return finish("Das Einordnen hat nicht geklappt, auf dem Zettel steht es aber.", once);
  }
  const { shops, shopOf, keyOf } = places;
  const next = (reply) => rest.length
    ? askShop(`${reply} ${whichShop(rest[0])}`, { open: rest, once }, shops)
    : finish(reply, once);

  // Ohne Auswahl bleibt es, wie es ist.
  const old = shopOf(text);
  const unchanged = old ? `bleibt bei ${spoken(old.name)}` : "ohne Laden";
  if (intent.name === "AMAZON.NoIntent" || NO_SHOP.test(said) || DONE.test(said)) return next(`Okay, ${unchanged}.`);
  let shop = findShop(said, shops);
  const name = shop ? "" : shopName(said);
  const create = !shop && name && (!shops.length || plain(name) === again);
  if (create) {
    shop = { id: newId(), name, pos: (shops.at(-1)?.pos ?? 0) + 1 };
  } else if (!shop) {
    if (again != null) return next(`Das habe ich nicht verstanden, ${unchanged}.`);
    const choice = shops.length ? `Zur Wahl stehen: ${list(shops.map(c => spoken(c.name)))}.` : `${whichShop(text)} Zum Beispiel Rewe oder Aldi.`;
    return askShop(name
      ? `Den Laden ${name} gibt es noch nicht. ${choice} Oder sag noch einmal ${name}, dann lege ich ihn an.`
      : `Das habe ich nicht verstanden. ${choice} Oder sag: keiner.`, { open, once, again: plain(name) }, shops);
  }
  try {
    await saveShop(keyOf(text), shop, create, env);
  } catch (err) {
    console.error(err);
    return next("Das Einordnen hat nicht geklappt, auf dem Zettel steht es aber.");
  }
  if (create) {
    shops.push(shop);
    return next(`Okay, neuer Laden ${name}.`);
  }
  return next(`Okay, bei ${spoken(shop.name)}.`);
}

const NO_SHOP = /^((gar )?kein(e[rnms]?)?|ohne|egal|überall|(das )?weiß (ich )?nicht|überspringen|weiter|wie immer|bleibt( so)?|passt( so)?)( laden)?$/i;

/** Name zum Vorlesen, ohne Emojis. */
const spoken = (name) => name.replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, "").trim() || name;

/** Nur Buchstaben, Ziffern und Leerzeichen: „🛒 Müller & Co.“ wird „müller und co“, und Buchstabiertes wie „d. m.“ wird „dm“. */
const plain = (name) => name.normalize("NFC").toLowerCase().replace(/[&+/]/g, " und ").replace(/[^\p{L}\p{N}]+/gu, " ").trim()
  .replace(/(?<=(^| )\p{L}) (?=\p{L}( |$))/gu, "");

const LEAD = /^((in|im|zu|zum|zur|bei|beim|vom|von|für|auf|ins|die|der|das|den|dem|neuer|neuen|laden) )+/i;
const TAIL = / (bitte|rein)$/i;

/** Name für einen neuen Laden: „beim edeka bitte“ wird „Edeka“. */
function shopName(said) {
  const name = said.normalize("NFC").replace(/\s+/g, " ").replace(LEAD, "").replace(TAIL, "").slice(0, 40).trim();
  const common = COMMON.find(c => plain(c) === plain(name));
  if (common) return common;
  // Alexa liefert alles klein: „hof müller“ wird „Hof Müller“.
  return plain(name) ? name.replace(/(?<=^| )(?!(und|oder|für|mit|von) )\p{Ll}/gu, c => c.toUpperCase()) : "";
}

const newId = () => [...crypto.getRandomValues(new Uint8Array(4))].map(b => b.toString(16).padStart(2, "0")).join("");

/** Laden zum Gesprochenen: erst der ganze Name, dann ein eindeutiger Teil davon („Rewe“ für „Rewe Bahnhof“). */
function findShop(said, shops) {
  const words = plain(said);
  const short = words.replace(LEAD, "").replace(TAIL, "");
  if (!short) return undefined;
  const exact = shops.find(c => plain(c.name) === words) ?? shops.find(c => plain(c.name) === short);
  if (exact) return exact;
  const split = (text) => text.split(" ").filter(w => w !== "und");
  const asked = split(short);
  const hits = shops.filter(c => {
    const own = split(plain(c.name));
    return own.length && asked.length && (asked.every(w => own.includes(w)) || own.every(w => asked.includes(w)));
  });
  return hits.length === 1 ? hits[0] : undefined;
}

/** Eure Läden in eurer Reihenfolge und was die App schon einsortiert hat, Aufbau siehe shopping.js. */
async function readPlaces(env) {
  const [res, known] = await Promise.all([fetch(`${COUPLE(env.PAAR_ID)}?mask.fieldPaths=shopping`), readIngredients()]);
  if (!res.ok) throw new Error(`Firestore ${res.status}: ${await res.text()}`);
  const { shops = {}, places = {} } = unpackFields((await res.json()).fields).shopping ?? {};
  const keyOf = (text) => productKey(text, known);
  return {
    keyOf,
    shops: Object.entries(shops).filter(([, c]) => c?.name).map(([id, c]) => ({ id, name: c.name, pos: c.pos ?? 0 }))
      .sort((a, b) => a.pos - b.pos || a.id.localeCompare(b.id)),
    shopOf: (text) => shops[places[keyOf(text)]?.shop],
  };
}

/** Ordnet das Produkt ein wie die App und legt den Laden vorher an, wenn er neu ist. Alles andere am Paar bleibt unverändert. */
async function saveShop(key, { id, name, pos }, create, env) {
  const map = (fields) => ({ mapValue: { fields } });
  const paths = [`shopping.places.\`${key.replace(/[\\`]/g, "\\$&")}\`.shop`, ...(create ? [`shopping.shops.\`${id}\``] : [])];
  const mask = paths.map(p => `updateMask.fieldPaths=${encodeURIComponent(p)}`).join("&");
  const res = await fetch(`${COUPLE(env.PAAR_ID)}?${mask}&currentDocument.exists=true&mask.fieldPaths=shopping.shops`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fields: { shopping: map({
      places: map({ [key]: map({ shop: { stringValue: id } }) }),
      ...(create ? { shops: map({ [id]: map({ name: { stringValue: name }, pos: { integerValue: String(Math.floor(pos)) } }) }) } : {}),
    }) } }),
  });
  if (!res.ok) throw new Error(`Firestore ${res.status}: ${await res.text()}`);
}

// Die App merkt sich Läden unter einem Schlüssel je Produkt. Die drei Funktionen hier müssen
// dasselbe ergeben wie productKey in shopping.js, sonst findet die App die Einordnung nicht.

/** Zutaten aus der veröffentlichten App: { name in Kleinbuchstaben: Kennung }, wie KNOWN in own-recipes.js. */
async function readIngredients() {
  const res = await fetch(`${APP}recipes.js`);
  if (!res.ok) throw new Error(`Zutaten: HTTP ${res.status}`);
  const block = (await res.text()).match(/export const ING = \{([\s\S]*?)\n\};/)?.[1] ?? "";
  const known = new Map();
  for (const [, key, name] of block.matchAll(/^\s*(\w+): \{ name: "([^"]+)"/gm)) {
    for (const n of [name, name.replace(/ \(.*\)/, ""), ...(name.includes(",") ? [] : name.split(" / "))]) {
      if (!known.has(n.toLowerCase())) known.set(n.toLowerCase(), key);
    }
  }
  if (!known.size) throw new Error("Zutaten: keine gefunden");
  return known;
}

const UNIT = /^(g|gr|gramm|kg|ml|l|liter|el|esslöffel|tl|teelöffel|prisen?|stück|stk|dosen?|glas|gläser|packung|packungen|pck|pkg|päckchen|bund|zehen?|kopf|köpfe|stangen?|scheiben?|becher|tassen?)\.?\s+(.+)$/i;

function withoutAmount(line) {
  const text = line.trim().replace(/^[-•*–]\s*/, "").replace(/\s+/g, " ");
  const m = text.match(/^(\d+\s+\d+\/\d+|\d+\/\d+|\d+[.,]\d+|\d*\s?[½¼¾⅓⅔]|\d+)(?![\d.,]|\s?[-–]\s?\d)\s*(.+)$/);
  if (!m || !/[1-9½¼¾⅓⅔]/.test(m[1]) || /\/0+$/.test(m[1])) return text || line;
  return m[2].match(UNIT)?.[2] ?? m[2];
}

function productKey(text, known) {
  const bare = text.normalize("NFC").trim().replace(/\s+/g, " ")
    .replace(/ – [\d.,]+ .+$/, "")
    .replace(/^\d+\s?[x×]\s?(?=\D)/i, "")
    .replace(/ (\d+\s?[x×]|[x×]\s?\d+)$/i, "");
  const n = withoutAmount(bare).toLowerCase();
  const forms = [n, `${n}n`, `${n}en`, n.replace(/n$/, ""), n.replace(/en$/, ""), n.replace(/s$/, "")];
  return forms.map(f => known.get(f)).find(Boolean) ?? n;
}

// ---------------------------------------------------------------- Mitteilungen

const REMIND_HOUR = 18;
const DEFAULT_DAYS = 2;   // wie in push.js

/** Datum und Stunde in Deutschland: { day: "2026-12-25", hour: 18 } */
function berlin(time) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Berlin", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23",
  }).formatToParts(time);
  const get = (type) => parts.find(p => p.type === type).value;
  return { day: `${get("year")}-${get("month")}-${get("day")}`, hour: Number(get("hour")) };
}

function addDays(day, n) {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/**
 * Jedes Handy bekommt je Match eine Mitteilung, und zwar genau so viele Tage danach, wie dort
 * eingestellt sind. Deshalb muss sich der Worker nichts merken.
 */
async function remind(today, env) {
  const { activities, push } = await readCouple(env);
  const phones = Object.values(push).filter(p => p && p.days !== 0);   // null = ganz abgemeldet, 0 = ohne Erinnerung
  if (!phones.length) return;
  const titles = await readTitles();
  const results = await Promise.allSettled(phones.map(async (phone) => {
    const days = phone.days ?? DEFAULT_DAYS;
    const day = addDays(today, -days);
    const ids = undistributed(await readVotes(day, env), activities, day, today);
    if (ids.length) await sendPush(phone, reminderText(ids, titles), env);
  }));
  const failed = results.filter(r => r.status === "rejected");
  if (failed.length) throw new Error(failed.map(r => r.reason.message).join("; "));
}

/**
 * Matches vom Tag day, die noch auf keinen Tag gelegt wurden. Aufbau der Einträge siehe week.js.
 * Was schon einmal einen Tag hatte, zählt als verteilt, auch wenn dieser Tag vorbei ist.
 */
function undistributed(votes, activities, day, today) {
  const yes = {};
  for (const v of votes) if (v.value === 1) (yes[v.suggestionId] ??= new Set()).add(v.memberId);
  const monday = addDays(today, -((new Date(`${today}T00:00:00Z`).getUTCDay() + 6) % 7));
  return Object.keys(yes).filter(id => {
    if (yes[id].size < 2) return false;
    const e = activities[id];
    if (!e) return true;
    if (e.done || e.gone) return day > e.match;   // das neue Match holt die Idee zurück
    return !(e.on && (e.match >= day || e.on >= monday));
  });
}

function reminderText(ids, titles) {
  const names = ids.map(id => titles[id]).filter(Boolean).map(name => `„${name}“`);
  const what = ids.length === 1
    ? `${names[0] ?? "Euer Match"} hat`
    : `${names.length === ids.length ? list(names) : `${ids.length} Matches`} haben`;
  return { title: "Da wartet noch was auf euch 💕", body: `${what} noch keinen Tag. Wann habt ihr Lust?` };
}

/** Titel der Vorschläge aus der veröffentlichten App. Fehlen sie, kommt die Mitteilung ohne Namen. */
async function readTitles() {
  try {
    const res = await fetch(`${APP}suggestions.js`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rows = (await res.text()).matchAll(/\bS\("([^"]+)",\s*"[^"]*",\s*"([^"]+)"/g);
    return Object.fromEntries(Array.from(rows, ([, id, title]) => [id, title]));
  } catch (err) {
    console.error("Titel fehlen:", err);
    return {};
  }
}

// Firestore verpackt jeden Wert mit seinem Typ: { stringValue: "…" }
function unpack(value) {
  if ("mapValue" in value) return unpackFields(value.mapValue.fields);
  if ("integerValue" in value) return Number(value.integerValue);
  return Object.values(value)[0];
}
const unpackFields = (fields = {}) => Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, unpack(v)]));

async function readCouple(env) {
  const res = await fetch(`${COUPLE(env.PAAR_ID)}?mask.fieldPaths=members&mask.fieldPaths=activities&mask.fieldPaths=push`);
  if (!res.ok) throw new Error(`Firestore ${res.status}: ${await res.text()}`);
  const { members = {}, activities = {}, push = {} } = unpackFields((await res.json()).fields);
  return { members, activities, push };
}

async function readVotes(day, env) {
  const res = await fetch(`${COUPLE(env.PAAR_ID)}:runQuery`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ structuredQuery: {
      from: [{ collectionId: "votes" }],
      where: { fieldFilter: { field: { fieldPath: "day" }, op: "EQUAL", value: { stringValue: day } } },
    } }),
  });
  if (!res.ok) throw new Error(`Firestore ${res.status}: ${await res.text()}`);
  return (await res.json()).filter(r => r.document).map(r => unpackFields(r.document.fields));
}

const CORS = {
  "Access-Control-Allow-Origin": new URL(APP).origin,
  "Access-Control-Allow-Headers": "Content-Type",
};
const reply = (status, data) => Response.json(data, { status, headers: CORS });

/** Die App meldet { paar, person, text, view }: Diese Person hat etwas geändert, siehe changes.js. */
async function changeRequest(request, env) {
  if (request.method !== "POST") return reply(405, { fehler: "methode" });
  const { paar, person, text, view } = await request.json().catch(() => ({}));
  if (!env.PAAR_ID || paar !== env.PAAR_ID) return reply(403, { fehler: "paar-id" });
  if (typeof text !== "string" || !text.trim()) return reply(400, { fehler: "text" });
  try {
    await tellChange(null, person, { text, view }, env);
    return reply(200, { ok: true });
  } catch (err) {
    console.error(err);
    return reply(502, { fehler: "versand" });
  }
}

const MAX_TEXT = 900;   // Zeichen. Eine Mitteilung darf verschlüsselt höchstens 4096 Byte haben.

/** Mitteilung an alle außer person, sofern dort Mitteilungen bei Änderungen an sind. Ohne who steht der Name der Person da. */
async function tellChange(who, person, { text, view }, env) {
  const { members, push } = await readCouple(env);
  const name = who ?? members[person];
  if (!name) throw new Error("Unbekannte Person");
  const chars = [...text];
  const message = {
    title: `${name} hat etwas geändert`,
    body: chars.length > MAX_TEXT ? `${chars.slice(0, MAX_TEXT).join("")} …` : text,
    view: typeof view === "string" ? view : "today",
    change: true,
  };
  const phones = Object.entries(push).filter(([id, p]) => id !== person && p && p.changes !== false).map(([, p]) => p);
  const failed = (await Promise.allSettled(phones.map(p => sendPush(p, message, env)))).filter(r => r.status === "rejected");
  if (failed.length) throw new Error(failed.map(r => r.reason.message).join("; "));
}

/**
 * Anfragen der App. GET liefert den öffentlichen Schlüssel zum Anmelden, POST { paar, person }
 * schickt dieser Person eine Probe-Mitteilung.
 */
async function pushRequest(request, env) {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (!env.PAAR_ID) return reply(503, { fehler: "nicht-eingerichtet" });
  if (request.method === "GET") return reply(200, { key: (await vapidKeys(env)).publicKey });
  if (request.method !== "POST") return reply(405, { fehler: "methode" });

  const { paar, person } = await request.json().catch(() => ({}));
  if (paar !== env.PAAR_ID) return reply(403, { fehler: "paar-id" });
  try {
    const phone = (await readCouple(env)).push[person];
    if (!phone) return reply(404, { fehler: "nicht-angemeldet" });
    await sendPush(phone, { title: "Mitteilungen sind an", body: "Ab jetzt hörst du hier von eurer App." }, env);
    return reply(200, { ok: true });
  } catch (err) {
    console.error(err);
    return reply(502, { fehler: "versand" });
  }
}

// Web-Push: Ausweis nach RFC 8292 (VAPID), Verschlüsselung nach RFC 8291 und 8188.

const utf8 = (text) => new TextEncoder().encode(text);
const toB64 = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes)))
  .replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
const fromB64 = (text) => Uint8Array.from(atob(text.replaceAll("-", "+").replaceAll("_", "/")), c => c.charCodeAt(0));

function concat(...parts) {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) { out.set(p, at); at += p.length; }
  return out;
}

async function hkdf(secret, salt, info, length) {
  const key = await crypto.subtle.importKey("raw", secret, "HKDF", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt, info }, key, length * 8));
}

// Kopf eines privaten P-256-Schlüssels im Format PKCS #8, danach folgen die 32 Byte des Schlüssels.
const PKCS8_P256 = Uint8Array.from("3041020100301306072a8648ce3d020106082a8648ce3d030107042730250201010420".match(/../g), h => parseInt(h, 16));

/**
 * Das Schlüsselpaar entsteht aus der Paar-ID (24 Zufallszeichen), damit kein weiterer geheimer Wert
 * eingetragen werden muss. Nach einem neuen Koppeln melden sich die Handys ohnehin neu an.
 */
async function vapidKeys(env) {
  const secret = await hkdf(utf8(env.PAAR_ID), new Uint8Array(), utf8("wir-zwei mitteilungen"), 32);
  secret[0] &= 0x7f;   // hält den Wert sicher unter der Ordnung der Kurve
  const privateKey = await crypto.subtle.importKey("pkcs8", concat(PKCS8_P256, secret),
    { name: "ECDSA", namedCurve: "P-256" }, true, ["sign"]);
  const { x, y } = await crypto.subtle.exportKey("jwk", privateKey);
  return { privateKey, publicKey: toB64(concat(Uint8Array.of(4), fromB64(x), fromB64(y))) };
}

async function sendPush({ endpoint, p256dh, auth }, message, env) {
  const { privateKey, publicKey } = await vapidKeys(env);
  const claims = { aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: APP };
  const unsigned = `${toB64(utf8('{"typ":"JWT","alg":"ES256"}'))}.${toB64(utf8(JSON.stringify(claims)))}`;
  const signature = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, privateKey, utf8(unsigned));

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `vapid t=${unsigned}.${toB64(signature)}, k=${publicKey}`,
      "Content-Encoding": "aes128gcm",
      "Content-Type": "application/octet-stream",
      TTL: String(24 * 3600),
      Urgency: "normal",
    },
    body: await encrypt(utf8(JSON.stringify(message)), fromB64(p256dh), fromB64(auth)),
  });
  if (!res.ok) throw new Error(`Mitteilung ${res.status}: ${await res.text()}`);
}

async function encrypt(plain, phoneKey, auth) {
  const curve = { name: "ECDH", namedCurve: "P-256" };
  const own = await crypto.subtle.generateKey(curve, true, ["deriveBits"]);
  const ownKey = new Uint8Array(await crypto.subtle.exportKey("raw", own.publicKey));
  const phone = await crypto.subtle.importKey("raw", phoneKey, curve, false, []);
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: phone }, own.privateKey, 256));

  const secret = await hkdf(shared, auth, concat(utf8("WebPush: info\0"), phoneKey, ownKey), 32);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const contentKey = await hkdf(secret, salt, utf8("Content-Encoding: aes128gcm\0"), 16);
  const iv = await hkdf(secret, salt, utf8("Content-Encoding: nonce\0"), 12);

  const aes = await crypto.subtle.importKey("raw", contentKey, "AES-GCM", false, ["encrypt"]);
  // Die 2 am Ende markiert das letzte (und einzige) Stück.
  const sealed = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, aes, concat(plain, Uint8Array.of(2))));
  const recordSize = Uint8Array.of(0, 0, 16, 0);   // 4096
  return concat(salt, recordSize, Uint8Array.of(ownKey.length), ownKey, sealed);
}
