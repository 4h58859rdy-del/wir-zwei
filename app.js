import { createStore, randomId, PairError } from "./store.js";
import { suggestionsFor, dayKey, learnPreferences, NO_PREFS } from "./suggestions.js";
import { linkFor } from "./links.js";
import { weekPlan, dayLabel, makeDraggable } from "./week.js";
import { EMPTY as NO_SHOPPING, mergeShopping, productKey, groupList, placeOf, groupItems } from "./shopping.js";
import { FIGURES, figureFor } from "./figures.js";
import { personalUrl, restoreUrl, parseLink, setManifest } from "./link.js";
import * as geo from "./location.js";
import * as siri from "./siri.js";
import * as mitteilungen from "./push.js";
import { collectChanges } from "./changes.js";
import { GUIDE as siriGuide } from "./siri-guide.js";
import { ING, STYLES, allRecipes, setOwnRecipes, matchesSearch, QUIZ_SECTIONS, DIETS, ALLERGIES, makeWeekPlan, pickRecipe, recipeById, shoppingFor,
  amountText, weekKey, allowed, adaptIngredients } from "./recipes.js";
import { toRecipes, shrinkPhoto, MAX_PHOTOS } from "./own-recipes.js";
import { WEEKDAYS, WEEKDAY_LONG, isoWeekday, TEMPLATES, TEMPLATE_NOTE, WORKOUTS, workoutIdFor,
  parseExercise, hasWeight, weightFor, adjust, fmtKg } from "./training.js";
import { SHARED, wishList, cleanLink, linkHost } from "./wishes.js";
import { exerciseImage } from "./exercise-images.js";
import { GOALS, AREAS, LEVELS, TIMES, COUNTS, SPARE, DEFAULT_ANSWERS, buildPlan } from "./trainingquiz.js";

const $app = document.getElementById("app");
const store = await createStore();

// ------------------------------------------------------------------ Identität
// Im echten Modus: localStorage. Im Testmodus: sessionStorage, damit jeder Tab
// eine eigene Person ist. Zusätzlich steckt die Identität in der URL (#c=..&m=..),
// weil iOS einer Web-App auf dem Home-Bildschirm einen eigenen Speicher gibt (siehe link.js).
const idStore = store.isLocal ? sessionStorage : localStorage;
const KEY = "paar-identity";
// Beendete Verbindungen. Ein altes Symbol auf dem Home-Bildschirm trägt sie noch in
// der Adresse und würde sonst bei jedem Öffnen dorthin zurückspringen.
const ENDED_KEY = "paar-beendet";

function endedCouples() {
  try { return JSON.parse(idStore.getItem(ENDED_KEY)) || []; } catch { return []; }
}

function loadIdentity() {
  const h = new URLSearchParams(location.hash.slice(1));
  const id = parseLink(location.hash);
  if (id && (h.get("r") || !endedCouples().includes(id.coupleId))) {
    saveIdentity(id);
    return id;
  }
  try {
    const id = JSON.parse(idStore.getItem(KEY)) || {};
    // Auch die Adresse auffrischen, aber einen gerade gescannten Code nicht überschreiben.
    if (id.coupleId && !h.get("join")) saveIdentity(id);
    return id;
  } catch { return {}; }
}

function saveIdentity(id) {
  idStore.setItem(KEY, JSON.stringify(id));
  if (id.coupleId) idStore.setItem(ENDED_KEY, JSON.stringify(endedCouples().filter(c => c !== id.coupleId)));
  // Identität in die Adresse schreiben, damit "Zum Home-Bildschirm" sie mitnimmt.
  if (id.coupleId && id.memberId && id.name) {
    history.replaceState(null, "", personalUrl(id));
    if (setManifest(id)) location.reload();
  }
}

// Aus einer Mitteilung geöffnet (sw.js). Vor loadIdentity lesen, das schreibt die Adresse um.
const askedView = new URLSearchParams(location.hash.slice(1)).get("ansicht");
let me = loadIdentity();
const pendingJoin = new URLSearchParams(location.hash.slice(1)).get("join");

// ------------------------------------------------------------------ Zustand
let members = null;           // { memberId: name } oder null
let loadedCouple = null;      // Paar-ID, zu der die Datenbank schon geantwortet hat
let votes = [];
let items = [];
let shopping = NO_SHOPPING;     // Läden, Kategorien und was wohin gehört, siehe shopping.js
let pastVotes = [];             // alle Stimmen vor heute
let activities = {};           // Wochenplan je Idee, siehe week.js
let push = {};                 // angemeldete Handys, siehe push.js
let pushHere = null;           // Adresse dieses Handys für Mitteilungen
let pushBusy = false;
let pushNote = "";
let dragging = false;          // gerade wird eine Aktivität gezogen
let allOpen = false;           // Wochenplan: auch ältere offene Matches zeigen
let prefs = NO_PREFS;          // gelernt aus allen Stimmen vor heute
let locations = {};            // { memberId: { lat, lng, at } }, grob gerundet
let sharingLocation = false;   // nur dieses Handy, siehe loadSharing()
let stopGeo = null;
let geoMissed = false;         // letzte Ortung hat nicht geklappt
let plans = {};                // { memberId: { days: { "1": {title, notes} } } }
let workouts = [];
let weights = {};
let foodPrefs = {};            // { memberId: { diet, likes, dislikes, allergies } }
let mealPlan = null;           // { "1": recipeId, … } für diese Woche
let accepted = {};             // { "1": true } = Gericht ausgewählt
let shopped = {};              // { "1": recipeId } = Zutaten stehen schon auf dem Zettel
let seenMeals = new Set();     // schon gezeigte Gerichte, damit wirklich Neues kommt
let currentWeek = weekKey();
let mealInfo = {};             // Rezeptbuch und Verlauf je Rezept, siehe store.saveMealInfo
let bookTab = "saved";         // Rezeptbuch: "saved" oder "all"
let bookStyle = "";            // Filter nach Küchenrichtung
let bookQuery = "";            // Suche in den gespeicherten Rezepten
let openBookRecipe = null;     // im Rezeptbuch aufgeklapptes Rezept
let openRecipes = new Set();
let ownEntries = {};           // eigene Rezepte, wie eingetippt, siehe store.saveOwnRecipe
let editing = null;            // offenes Formular (Rezept oder Wunsch): { id, photos: [fotoId], from }
let wishes = {};               // Wunschlisten je Person, siehe wishes.js
let wishTab = "mine";          // Wunschliste: "mine", "theirs" oder "shared"
let shopOnly = null;           // Zutaten nur für dieses Rezept einkaufen, sonst für die ganze Woche
let have = {};                 // Einkaufsliste aus dem Plan: { key: true } = haben wir schon              // { memberId: { "Beinpresse": 45 } }             // heutige erledigte Trainings
let shuffles = {};             // { "2026-12-21": 2 } = heute zweimal neu gemischt
let view = "today";           // "today" | "week" | "shop" | "settings"
let today = dayKey();
let unsub = [];
let errorText = "";
let updateReady = false;       // es gibt eine neuere Version, siehe checkForUpdate()
const OFFLINE = "Keine Verbindung zum Internet. Sobald du online bist, geht es weiter.";

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Kleine runde Figur zum Namen, sonst ein Kreis mit Anfangsbuchstaben.
function avatar(name, cls = "") {
  const f = figureFor(name);
  if (f) return `<img class="avatar ${cls}" src="${f.img}" alt="${esc(name)}">`;
  return `<span class="avatar initial ${cls}">${esc(String(name ?? "?").trim().charAt(0).toUpperCase())}</span>`;
}

function duo(a, b, cls = "") {
  return `<span class="duo ${cls}">${avatar(a)}${avatar(b)}</span>`;
}

function partner() {
  if (!members) return null;
  const id = Object.keys(members).find(k => k !== me.memberId);
  return id ? { id, name: members[id] } : null;
}

function joinUrl(coupleId) {
  return `${location.origin}${location.pathname}#join=${coupleId}`;
}

// ------------------------------------------------------------------ Ansichten

function render() {
  if (dragging) return;         // sonst verschwindet die Zeile unter dem Finger, danach wird neu gezeichnet
  if (!me.name) return renderWelcome();
  if (!me.coupleId) return renderPairing();
  if (loadedCouple !== me.coupleId) return renderConnecting();
  if (!partner()) return renderWaiting();
  if (view === "settings") return renderSettings();
  if (view === "siri") {
    if (!document.getElementById("siriSteps")) renderSiri();
    return;
  }
  if (view === "week") return renderWeek();
  if (view === "wishes") return renderWishes();
  if (view === "wish-edit") {
    // Formular nicht neu zeichnen, während getippt wird.
    if (!document.getElementById("wishForm")) renderWishForm();
    return;
  }
  if (view === "shop") return renderShopping();
  if (view === "shop-edit") return renderShopEdit();
  if (view === "training") return renderTraining();
  if (view === "food") return renderFood();
  if (view === "food-shop") return renderFoodShop();
  if (view === "cookbook") return renderCookbook();
  if (view === "recipe-edit") {
    // Formular nicht neu zeichnen, während getippt wird.
    if (!document.getElementById("recipeForm")) renderRecipeForm();
    return;
  }
  if (view === "quiz") {
    if (!document.getElementById("quizForm")) renderQuiz();
    return;
  }
  if (view === "plan-quiz") {
    if (!document.getElementById("trainQuiz")) renderTrainQuiz();
    return;
  }
  if (view === "plan-result") return renderPlanResult();
  if (view === "plan-edit") {
    // Editor nicht neu zeichnen, während getippt wird.
    if (!document.getElementById("planForm")) renderPlanEditor();
    return;
  }
  renderToday();
}

// Tab-Symbole im Stil der iOS-Systemsymbole (Linien, 24px).
const svg = (d) => `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONS = {
  today: svg('<path d="M12 3.2c-3.4 0-6 2.6-6 5.9 0 2.2 1.2 3.7 2.3 4.8.7.7 1.2 1.5 1.2 2.4v.7h5v-.7c0-.9.5-1.7 1.2-2.4 1.1-1.1 2.3-2.6 2.3-4.8 0-3.3-2.6-5.9-6-5.9z"/><path d="M9.8 19.5h4.4M10.6 21.5h2.8"/>'),
  food: svg('<path d="M7 3v7.5M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 10.5V21"/><path d="M17.5 21V3c-2 1.2-3 3.8-3 7 0 1.5.8 2.5 3 2.5"/>'),
  shop: svg('<path d="M3 4h2.2l2.3 11h10.2l2-8H6.3"/><circle cx="9.5" cy="19" r="1.4"/><circle cx="16.5" cy="19" r="1.4"/>'),
  heart: svg('<path d="M12 20.2S3.8 15.4 3.8 9.3A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8.2 2.3c0 6.1-8.2 10.9-8.2 10.9z"/>'),
  training: svg('<path d="M6.5 7v10M17.5 7v10M3.8 9.5v5M20.2 9.5v5M6.5 12h11"/>'),
  shuffle: svg('<path d="M3 7h3.5c4.5 0 6.5 10 11 10H21M3 17h3.5c1.6 0 2.8-1.3 3.9-3M14 10c1-1.7 2.2-3 3.5-3H21M18.5 4.5 21 7l-2.5 2.5M18.5 14.5 21 17l-2.5 2.5"/>'),
  link: svg('<path d="M9 5H6.5A2.5 2.5 0 0 0 4 7.5v10A2.5 2.5 0 0 0 6.5 20h10a2.5 2.5 0 0 0 2.5-2.5V15M13.5 4H20v6.5M20 4l-9 9"/>'),
  plus: svg('<path d="M12 5v14M5 12h14"/>'),
  tag: svg('<path d="M3.5 4.5v7l8.6 8.6a1.6 1.6 0 0 0 2.3 0l5.7-5.7a1.6 1.6 0 0 0 0-2.3L11.5 3.5h-7a1 1 0 0 0-1 1z"/><circle cx="8" cy="8" r="1.3"/>'),
  search: svg('<circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.6 15.6 4.6 4.6"/>'),
  grip: svg('<path d="M5 9h14M5 15h14"/>'),
  more: svg('<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M21.2 12h-2.4M5.2 12H2.8M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7M18.5 18.5l-1.7-1.7M7.2 7.2 5.5 5.5"/>'),
};

function tabBar() {
  const open = items.filter(i => !i.done).length;
  return `
    <nav class="tabbar">
      <button data-view="today" class="${["today", "week", "wishes", "wish-edit"].includes(view) ? "on" : ""}">${ICONS.today}<span>Heute</span></button>
      <button data-view="food" class="${["food", "quiz", "food-shop", "cookbook", "recipe-edit"].includes(view) ? "on" : ""}">${ICONS.food}<span>Essen</span></button>
      <button data-view="shop" class="${["shop", "shop-edit"].includes(view) ? "on" : ""}">${ICONS.shop}${open ? `<b class="badge">${open}</b>` : ""}<span>Einkauf</span></button>
      <button data-view="training" class="${["training", "plan-edit", "plan-quiz", "plan-result"].includes(view) ? "on" : ""}">${ICONS.training}<span>Training</span></button>
      <button data-view="settings" class="${["settings", "siri"].includes(view) ? "on" : ""}">${ICONS.more}${updateReady ? UPDATE_DOT : ""}<span>Mehr</span></button>
    </nav>`;
}

function bindTabBar() {
  $app.querySelectorAll(".tabbar button").forEach(b => b.onclick = () => {
    view = b.dataset.view;
    render();
    if (view === "settings") checkPush();
    window.scrollTo(0, 0);
  });
}

function banner() {
  const mode = store.isLocal
    ? `<div class="mode"><b>Testmodus</b> · Daten bleiben in diesem Browser. Zweite Person: Kopplungs-Link in neuem Tab öffnen.</div>`
    : "";
  const err = errorText ? `<div class="error">${esc(errorText)}</div>` : "";
  return mode + err;
}

function renderWelcome() {
  $app.innerHTML = `
    ${banner()}
    <section class="center">
      <div class="figures">
        ${FIGURES.map(f => `<button type="button" class="figure" data-name="${esc(f.name)}" aria-label="${esc(f.name)}"><img src="${f.img}" alt=""></button>`).join("")}
      </div>
      <h1>Wir zwei</h1>
      <p class="muted">Jeden Tag drei Ideen für euch. Ihr stimmt beide ab, und bei einem doppelten Ja habt ihr ein Match.</p>
      <form id="nameForm">
        <input id="name" placeholder="Dein Vorname" autocomplete="given-name" maxlength="30" required>
        <button class="primary">${pendingJoin ? "Verbinden" : "Los geht's"}</button>
      </form>
      ${pendingJoin ? "" : restoreBox()}
    </section>`;
  bindRestoreBox();
  $app.querySelectorAll(".figure").forEach(b => b.onclick = () => {
    $app.querySelectorAll(".figure").forEach(x => x.classList.toggle("picked", x === b));
    document.getElementById("name").value = b.dataset.name;
  });
  document.getElementById("nameForm").onsubmit = async (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    if (!name) return;
    me = { name, memberId: randomId(16) };
    if (pendingJoin) {
      await join(pendingJoin);
    } else {
      saveIdentity(me);
      render();
    }
  };
}

// Wer schon verbunden war, holt sich dasselbe Paar zurück, statt ein neues anzulegen.
// An der Paar-ID hängen alle Daten und außerdem Siri und Alexa.
function restoreBox() {
  return `
    <form id="restoreForm" class="card restore">
      <strong>Schon verbunden gewesen?</strong>
      <p class="muted small">Hol dir den Link in der App unter <b>Mehr</b>, in Safari oder auf dem Handy deines Schatzes, und füge ihn hier ein. Alle Daten sind dann wieder da.</p>
      <input id="restoreLink" placeholder="Link einfügen" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Link einfügen" required>
      <button class="soft">Verbindung wiederherstellen</button>
      <p id="restoreNote" class="muted small" role="status"></p>
    </form>`;
}

function bindRestoreBox() {
  const form = document.getElementById("restoreForm");
  if (!form) return;
  form.onsubmit = (e) => {
    e.preventDefault();
    const id = parseLink(document.getElementById("restoreLink").value);
    if (!id) {
      document.getElementById("restoreNote").textContent = "Das ist nicht der richtige Link. Er steht unter „Mehr“ bei „Verbindung wiederherstellen“.";
      return;
    }
    me = id;
    saveIdentity(me);
    errorText = "";
    start();
  };
}

async function copyLink(button, url) {
  const label = button.textContent;
  try {
    await navigator.clipboard.writeText(url);
    button.textContent = "Kopiert ✓";
    setTimeout(() => { button.textContent = label; }, 2000);
  } catch {
    prompt("Link kopieren:", url);
  }
}

async function join(coupleId) {
  try {
    await store.joinCouple(coupleId, { id: me.memberId, name: me.name });
    me.coupleId = coupleId;
    saveIdentity(me);
    errorText = "";
    start();
  } catch (err) {
    errorText = err instanceof PairError ? err.message : "Verbindung fehlgeschlagen. Bitte nochmal versuchen.";
    console.error(err);
    saveIdentity(me);
    render();
  }
}

function renderPairing() {
  $app.innerHTML = `
    ${banner()}
    <section class="center">
      ${avatar(me.name, "lg")}
      <h1>Hallo ${esc(me.name)} 👋</h1>
      <p class="muted">Verbinde dich mit deinem Schatz. Du erstellst einen QR-Code, dein Schatz scannt ihn mit der iPhone-Kamera. Das macht ihr nur einmal.</p>
      <button class="primary" id="create">QR-Code erstellen</button>
      ${restoreBox()}
    </section>`;
  bindRestoreBox();
  document.getElementById("create").onclick = async (e) => {
    e.target.disabled = true;
    try {
      me.coupleId = await store.createCouple({ id: me.memberId, name: me.name });
      saveIdentity(me);
      errorText = "";
      start();
    } catch (err) {
      console.error(err);
      errorText = "Konnte keinen Code erstellen. Ist die Firebase-Konfiguration richtig?";
      e.target.disabled = false;
      render();
    }
  };
}

function renderConnecting() {
  $app.innerHTML = `
    ${banner()}
    <section class="center">
      ${avatar(me.name, "lg")}
      <h1>Verbinde …</h1>
    </section>`;
}

function renderWaiting() {
  const url = joinUrl(me.coupleId);
  const qr = qrcode(0, "M");
  qr.addData(url);
  qr.make();
  $app.innerHTML = `
    ${banner()}
    <section class="center">
      <h1>Fast geschafft</h1>
      <p class="muted">Dein Schatz öffnet die iPhone-Kamera und scannt diesen Code.</p>
      <div class="qr">${qr.createSvgTag({ cellSize: 6, margin: 2, scalable: true })}</div>
      <p class="muted small">Oder den Link schicken:</p>
      <button id="share">Link teilen</button>
      <p class="muted small">Diese Seite wechselt automatisch, sobald ihr verbunden seid.</p>
    </section>`;
  document.getElementById("share").onclick = async () => {
    if (navigator.share) {
      try { await navigator.share({ title: "Wir zwei", text: "Verbinde dich mit mir:", url }); } catch {}
    } else {
      await navigator.clipboard?.writeText(url);
      alert("Link kopiert");
    }
  };
}

/** Die drei Vorschläge, die gerade auf „Heute“ stehen. */
const currentIdeas = () => suggestionsFor(today, me.coupleId, shuffles[today] ?? 0, new Date(), prefs);

function renderToday() {
  const p = partner();
  const list = currentIdeas().map(s => {
    const mine = votes.find(v => v.suggestionId === s.id && v.memberId === me.memberId)?.value;
    const theirs = votes.find(v => v.suggestionId === s.id && v.memberId === p.id)?.value;
    return { s, mine, theirs, match: mine === 1 && theirs === 1 };
  });
  // Matches von heute ohne Tag, auch aus schon weggemischten Vorschlägen. Was auf einen Tag
  // gelegt ist, verschwindet hier und steht nur noch im Wochenplan.
  const { open: matches, days } = weekPlan(votes, activities, today);
  const planned = new Set(days.flatMap(d => d.items.map(a => a.s.id)));
  const visible = list.filter(r => !planned.has(r.s.id));

  const partnerLine = (r) => {
    const n = esc(p.name);
    const a = avatar(p.name, "xs");
    if (r.theirs === undefined) return `${a} ${n} hat noch nicht abgestimmt.`;
    if (r.mine === undefined) return `${a} ${n} hat schon abgestimmt 🤫 Stimm ab, um es zu sehen.`;
    return r.theirs === 1 ? `${a} ${n}: 👍 Bin dabei` : `${a} ${n}: 👎 Lieber nicht`;
  };

  const webLink = (id) => {
    const l = linkFor(id);
    return l ? `<a class="idea-link" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${ICONS.link}<span>${esc(l.label)}</span></a>` : "";
  };

  $app.innerHTML = `
    ${banner()}
    <header class="top">
      <div>
        <div class="muted small">${new Date().toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" })}</div>
        <h1>Heute für euch</h1>
      </div>
    </header>
    ${todaySwitch()}
    ${distanceWidget(p)}
    ${matches.length ? `
      <div class="match-banner">
        ${duo(me.name, p.name, "on-banner")}
        <strong>🎉 ${matches.length > 1 ? `Ihr habt ${matches.length} Matches!` : "Ihr habt ein Match!"}</strong>
        <div>${matches.map(m => esc(m.s.title)).join(" · ")}</div>
        <div class="small saved">✓ Im Wochenplan gespeichert</div>
        <button id="planMatch">Tag aussuchen</button>
      </div>` : ""}
    ${visible.length ? "" : `<div class="card center"><strong>Alles eingeplant 🎉</strong>
      <p class="muted small">Die heutigen Ideen stehen im Wochenplan. Holt euch neue, wenn ihr mögt.</p></div>`}
    ${visible.map(r => `
      <article class="card ${r.match ? "is-match" : ""}">
        <div class="card-head">
          <span class="emoji">${r.s.emoji}</span>
          <div>
            <h2>${esc(r.s.title)}</h2>
            <div class="muted small">${esc(r.s.category)}${r.s.local ? " · 📍 Bei euch in der Nähe" : ""}</div>
          </div>
          ${r.match ? `<span class="pill">Match!</span>` : ""}
        </div>
        <p>${esc(r.s.detail)}</p>
        ${webLink(r.s.id)}
        <div class="votes">
          <button class="yes ${r.mine === 1 ? "on" : ""}" data-sid="${r.s.id}" data-v="1">👍 Bin dabei</button>
          <button class="no ${r.mine === 0 ? "on" : ""}" data-sid="${r.s.id}" data-v="0">👎 Lieber nicht</button>
        </div>
        <div class="muted small partner">${partnerLine(r)}</div>
      </article>`).join("")}
    <button id="reshuffle" class="ghost shuffle">🔀 Neue Vorschläge holen</button>
    <p class="muted small center">Was euch beiden gefällt, bleibt im Wochenplan.</p>
    ${tabBar()}`;

  $app.querySelectorAll(".votes button").forEach(b => b.onclick = () =>
    vote(b.dataset.sid, Number(b.dataset.v)));
  document.getElementById("reshuffle").onclick = reshuffle;
  document.getElementById("planMatch")?.addEventListener("click", () => openTodayView("week"));
  bindTodaySwitch();
  bindDistance();
  bindTabBar();
}

function openTodayView(to) {
  view = to;
  allOpen = false;
  render();
  window.scrollTo(0, 0);
}

/** Umschalter zwischen den Vorschlägen von heute, dem Wochenplan und der Wunschliste. */
function todaySwitch() {
  const tab = (to, label) => `<button data-today="${to}" class="${view === to ? "on" : ""}" aria-pressed="${view === to}">${label}</button>`;
  return `<div class="segmented three" role="group">${tab("today", "Vorschläge")}${tab("week", "Wochenplan")}${tab("wishes", "Wunschliste")}</div>`;
}
const bindTodaySwitch = () => $app.querySelectorAll("[data-today]").forEach(b => b.onclick = () => openTodayView(b.dataset.today));

const OPEN_SHOWN = 6;

function renderWeek() {
  const { open, days, nextMonday } = weekPlan([...pastVotes, ...votes], activities, today);
  const row = (a, sub = "") => `
    <div class="act ${a.done ? "is-done" : ""}" data-act="${a.s.id}">
      ${a.on ? `<button class="act-check" role="checkbox" aria-checked="${a.done}" aria-label="${esc(a.s.title)} erledigt"></button>` : ""}
      <button class="act-title"><span class="act-emoji">${a.s.emoji}</span><span><b>${esc(a.s.title)}</b>${sub ? `<span class="muted small">${sub}</span>` : ""}</span></button>
      <button class="grip" aria-label="${esc(a.s.title)} verschieben">${ICONS.grip}</button>
    </div>`;
  const shown = allOpen ? open : open.slice(0, OPEN_SHOWN);
  const dayRow = ({ day, past, items: acts }) => `
    ${day === nextMonday ? `<h2 class="section">Nächste Woche</h2>` : ""}
    <section class="card plan-day ${day === today ? "is-today" : ""} ${past ? "past" : ""}" ${past ? "" : `data-drop="${day}"`} data-day="${day}">
      <h3>${dayLabel(day)}${day === today ? " · heute" : ""}</h3>
      ${acts.map(a => row(a)).join("")}
    </section>`;
  const nothing = !open.length && !days.some(d => d.items.length);

  $app.innerHTML = `
    ${banner()}
    <header class="top">
      <div>
        <div class="muted small">Eure Matches</div>
        <h1>Wochenplan</h1>
      </div>
    </header>
    ${todaySwitch()}
    ${nothing ? `
      <div class="card empty">${duo(me.name, partner().name)}
        <p><strong>Noch keine Matches</strong></p>
        <p class="muted small">Sagt beide Ja zu einem Vorschlag. Dann erscheint er hier und ihr könnt ihn auf einen Tag legen.</p>
      </div>` : `
      <p class="muted small">Zieht eine Aktivität am Griff auf einen Tag, oder tippt sie an und wählt den Tag aus.</p>
      <section class="card plan-day open-acts" data-drop="">
        <h3>Noch ohne Tag</h3>
        ${shown.map(a => row(a, a.was ? `war geplant: ${dayLabel(a.was, true)}` : `Match vom ${dayLabel(a.match, true)}`)).join("")
          || `<p class="muted small">Alles verplant 🎉</p>`}
        ${open.length > shown.length ? `<button class="ghost" id="moreOpen">${open.length - shown.length} weitere anzeigen</button>` : ""}
      </section>
      <h2 class="section">Diese Woche</h2>
      ${days.map(dayRow).join("")}`}
    ${tabBar()}`;

  const all = [...open, ...days.flatMap(d => d.items)];
  $app.querySelectorAll("[data-act]").forEach(el => {
    const a = all.find(x => x.s.id === el.dataset.act);
    const grip = el.querySelector(".grip");
    const choose = () => showDayPicker(a, days.filter(d => !d.past).map(d => d.day));
    el.querySelector(".act-title").onclick = choose;
    grip.onclick = (e) => { if (!e.detail) choose(); };   // Tastatur und VoiceOver
    grip.addEventListener("tap", choose);
    makeDraggable(grip, el, {
      onStart: () => { dragging = true; },
      onEnd: () => { dragging = false; render(); },
      onDrop: (day) => { if (day !== (a.on ?? "")) saveActivity(a, { on: day }); },
    });
    el.querySelector(".act-check")?.addEventListener("click", () => saveActivity(a, { on: a.on, done: !a.done }));
  });
  document.getElementById("moreOpen")?.addEventListener("click", () => { allOpen = true; render(); });
  bindTodaySwitch();
  bindTabBar();
}

function saveActivity(a, { on = "", done = false, gone = false }) {
  const entry = { on, match: a.match, done, gone };
  activities = { ...activities, [a.s.id]: entry };
  render();
  store.setActivity(me.coupleId, a.s.id, entry).catch(fail);
  const label = gone ? "Vom Wochenplan gestrichen" : done ? "Erledigt" : !on ? "Wieder ohne Tag" : a.done ? "Doch noch nicht erledigt" : "Im Wochenplan";
  tell(`act-${a.s.id}`, "week", label, on && !done && !a.done ? `${a.s.title} am ${dayLabel(on, true)}` : a.s.title);
}

// Liegt wie das Übungsbild außerhalb von $app, damit ein Update vom anderen Handy es nicht schließt.
function showDayPicker(a, days) {
  document.getElementById("daySheet")?.remove();
  const link = linkFor(a.s.id);
  const sheet = document.createElement("dialog");
  sheet.id = "daySheet";
  sheet.className = "sheet";
  sheet.innerHTML = `
    <h2 tabindex="-1" autofocus>${a.s.emoji} ${esc(a.s.title)}</h2>
    <p class="small muted">${esc(a.s.detail)}</p>
    ${link ? `<a class="idea-link" href="${esc(link.url)}" target="_blank" rel="noopener noreferrer">${ICONS.link}<span>${esc(link.label)}</span></a>` : ""}
    <div class="day-choice">
      ${days.map(d => `<button data-pick="${d}" class="${d === a.on ? "on" : ""}" aria-pressed="${d === a.on}">${d === today ? "Heute" : dayLabel(d, true)}</button>`).join("")}
    </div>
    ${a.on ? `<button class="ghost" id="unplan">Wieder ohne Tag</button>` : ""}
    <button class="ghost" id="dropAct">Vom Plan streichen</button>
    <button class="primary wide" id="closeDay">Schließen</button>`;
  document.body.append(sheet);
  const save = (patch) => { sheet.close(); saveActivity(a, patch); };
  sheet.onclose = () => sheet.remove();
  sheet.onclick = (e) => { if (e.target === sheet) sheet.close(); };
  sheet.querySelectorAll("[data-pick]").forEach(b => b.onclick = () => save({ on: b.dataset.pick }));
  sheet.querySelector("#unplan")?.addEventListener("click", () => save({}));
  sheet.querySelector("#dropAct").onclick = () => {
    if (confirm(`„${a.s.title}“ vom Plan streichen? Beim nächsten Match kommt es wieder.`)) save({ gone: true });
  };
  sheet.querySelector("#closeDay").onclick = () => sheet.close();
  sheet.showModal();
}

/** Speichert Läden, Kategorien oder Zuordnungen, auf diesem Handy sofort sichtbar. */
function saveShopping(patch) {
  shopping = mergeShopping(shopping, patch);
  store.saveShopping(me.coupleId, patch).catch(fail);
}

const SHOP_KINDS = [
  { kind: "shops", field: "shop", title: "Läden", one: "Laden", none: "Ohne Laden", placeholder: "Neuer Laden, z. B. Rewe" },
  { kind: "cats", field: "cat", title: "Kategorien", one: "Kategorie", none: "Ohne Kategorie", placeholder: "Neue Kategorie, z. B. Obst" },
];

/** Legt einen Laden oder eine Kategorie an und gibt die Kennung zurück. Gibt es den Namen schon, dessen Kennung. */
function addGroup(kind, name) {
  const list = groupList(shopping[kind]);
  const same = list.find(g => g.name.toLowerCase() === name.toLowerCase());
  if (same) return same.id;
  const id = randomId(8);
  saveShopping({ [kind]: { [id]: { name, pos: (list.at(-1)?.pos ?? 0) + 1 } } });
  tell(`group-${id}`, "shop-edit", kind === "shops" ? "Neuer Laden" : "Neue Kategorie", name);
  return id;
}

function renderShopping() {
  // Eingabe und Fokus über das Neuzeichnen retten (Partner ändert gleichzeitig etwas).
  const old = document.getElementById("newItem");
  const draft = old?.value ?? "";
  const hadFocus = old && document.activeElement === old;
  const kinds = SHOP_KINDS.map(k => ({ ...k, list: groupList(shopping[k.kind]) }));
  const used = kinds.filter(k => k.list.length);
  // Selbst gewählter Laden und selbst gewählte Kategorie für den nächsten Eintrag, sonst gilt das Gemerkte.
  const picked = Object.fromEntries(kinds.map(k => [k.field, document.getElementById(`new-${k.field}`)])
    .filter(([, el]) => el?.dataset.touched).map(([f, el]) => [f, el.value]));

  const byTime = [...items].sort((a, b) => a.at - b.at);
  const groups = groupItems(byTime.filter(i => !i.done), shopping);
  const done = byTime.filter(i => i.done);
  const row = (i) => `
        <li class="${i.done ? "done" : ""}">
          <label>
            <input type="checkbox" data-id="${esc(i.id)}" ${i.done ? "checked" : ""}>
            <span class="text">${esc(i.text)}</span>
          </label>
          <span class="by" title="${esc(i.by)}">${avatar(i.by, "xs")}</span>
          ${i.done ? "" : `<button class="place" data-id="${esc(i.id)}" aria-label="${esc(i.text)} einordnen">${ICONS.tag}</button>`}
          <button class="del" data-id="${esc(i.id)}" aria-label="Löschen">✕</button>
        </li>`;
  const shopBlock = (s) => `
    ${kinds[0].list.length ? `<h2 class="shop-name">${esc(s.name || "Ohne Laden")}</h2>` : ""}
    ${s.cats.map(c => `
      ${c.name || s.cats.length > 1 ? `<h3 class="cat-name">${esc(c.name || "Ohne Kategorie")}</h3>` : ""}
      <ul class="list">${c.items.map(row).join("")}</ul>`).join("")}`;

  $app.innerHTML = `
    ${banner()}
    <header class="top"><h1>Einkaufszettel</h1>
      <button class="icon-btn edit-shops" data-edit-shops aria-label="Läden und Kategorien bearbeiten">${ICONS.tag}</button></header>
    <form id="addForm">
      <div class="add-row">
        <input id="newItem" placeholder="Was fehlt? z. B. Milch" maxlength="80" autocomplete="off" enterkeyhint="done">
        <button class="primary" aria-label="Hinzufügen">+</button>
      </div>
      ${used.length ? `<div class="add-place">
        ${used.map(k => `<select id="new-${k.field}" class="workout-select" aria-label="${k.title}">
          <option value="">${k.none}</option>
          ${k.list.map(g => `<option value="${esc(g.id)}">${esc(g.name)}</option>`).join("")}
        </select>`).join("")}</div>` : ""}
    </form>
    ${used.length ? "" : `<section class="card">
      <strong>Nach Läden sortieren</strong>
      <p class="muted small">Legt eure Läden und eigene Kategorien an, dann gruppiert sich der Zettel danach. Was wohin gehört, merkt sich die App.</p>
      <button class="soft" data-edit-shops>Läden und Kategorien anlegen</button>
    </section>`}
    ${items.length === 0 ? `<div class="empty">${duo(me.name, partner()?.name)}<p class="muted">Der Zettel ist leer. Alles da!</p></div>` : ""}
    ${groups.map(shopBlock).join("")}
    ${done.length ? `
      ${used.length && groups.length ? `<h2 class="shop-name">Erledigt</h2>` : ""}
      <ul class="list ${groups.length ? "done-list" : ""}">${done.map(row).join("")}</ul>
      <button id="clearDone" class="ghost">Erledigte entfernen (${done.length})</button>` : ""}
    ${tabBar()}`;

  const input = document.getElementById("newItem");
  input.value = draft;
  if (hadFocus) input.focus();

  // Beim Tippen zeigt die Auswahl, was für das Produkt gemerkt ist.
  const selects = used.map(k => ({ field: k.field, el: document.getElementById(`new-${k.field}`) }));
  const showPlace = () => {
    const known = placeOf(shopping, input.value);
    for (const { field, el } of selects) if (!el.dataset.touched) el.value = known[field];
  };
  for (const { field, el } of selects) {
    if (field in picked) {
      el.value = picked[field];
      if (el.value === picked[field]) el.dataset.touched = "1";   // sonst wurde es inzwischen gelöscht
    }
    el.onchange = () => { el.dataset.touched = "1"; };
  }
  showPlace();
  input.oninput = showPlace;

  document.getElementById("addForm").onsubmit = (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    const place = selects.some(({ el }) => el.dataset.touched)
      && Object.fromEntries(selects.map(({ field, el }) => [field, el.value]));
    input.value = "";   // vor dem Speichern leeren, denn das kann schon neu zeichnen
    selects.forEach(({ el }) => delete el.dataset.touched);
    const item = { id: randomId(12), text, done: false, by: me.name, at: Date.now() };
    items = [...items, item];
    if (place) setPlace(text, place);
    renderShopping();
    document.getElementById("newItem").focus();
    store.addItem(me.coupleId, item).catch(fail);
    tell(`item-${item.id}`, "shop", NEW_ITEM, text);
  };
  $app.querySelectorAll("[data-edit-shops]").forEach(b => b.onclick = () => { view = "shop-edit"; render(); window.scrollTo(0, 0); });
  $app.querySelectorAll(".list input[type=checkbox]").forEach(cb => cb.onchange = () => {
    items = items.map(i => i.id === cb.dataset.id ? { ...i, done: cb.checked } : i);
    renderShopping();
    store.setItemDone(me.coupleId, cb.dataset.id, cb.checked).catch(fail);
    tell(`item-${cb.dataset.id}`, "shop", cb.checked ? "Abgehakt" : "Wieder offen auf dem Einkaufszettel", items.find(i => i.id === cb.dataset.id)?.text);
  });
  $app.querySelectorAll(".list .place").forEach(b => b.onclick = () => showPlaceSheet(items.find(i => i.id === b.dataset.id)));
  $app.querySelectorAll(".list .del").forEach(b => b.onclick = () => {
    tell(`item-${b.dataset.id}`, "shop", "Vom Einkaufszettel gelöscht", items.find(i => i.id === b.dataset.id)?.text);
    items = items.filter(i => i.id !== b.dataset.id);
    renderShopping();
    store.deleteItem(me.coupleId, b.dataset.id).catch(fail);
  });
  document.getElementById("clearDone")?.addEventListener("click", () => {
    const gone = items.filter(i => i.done);
    items = items.filter(i => !i.done);
    renderShopping();
    gone.forEach(i => store.deleteItem(me.coupleId, i.id).catch(fail));
    tell("clear-done", "shop", "Erledigte vom Einkaufszettel entfernt", gone.map(i => i.text).join(", "));
  });
  bindTabBar();
}

function setPlace(text, change) {
  saveShopping({ places: { [productKey(text)]: { ...placeOf(shopping, text), ...change } } });
}

// Blatt zum Einordnen. Liegt außerhalb von $app, damit ein Update vom anderen Handy es nicht schließt.
function showPlaceSheet(item) {
  document.getElementById("placeSheet")?.remove();
  const sheet = document.createElement("dialog");
  sheet.id = "placeSheet";
  sheet.className = "sheet";
  const draw = () => {
    const place = placeOf(shopping, item.text);
    sheet.innerHTML = `
      <h2 tabindex="-1" autofocus>${esc(item.text)}</h2>
      ${SHOP_KINDS.map(k => `
        <h3>${k.title}</h3>
        <div class="chips">
          ${[{ id: "", name: k.none }, ...groupList(shopping[k.kind])].map(g => `
            <button class="chip ${place[k.field] === g.id ? "on" : ""}" data-field="${k.field}" data-pick="${esc(g.id)}"
              aria-pressed="${place[k.field] === g.id}">${esc(g.name)}</button>`).join("")}
        </div>
        <form class="add-row" data-kind="${k.kind}" data-field="${k.field}">
          <input placeholder="${esc(k.placeholder)}" aria-label="${esc(k.placeholder)}" maxlength="40" autocomplete="off" enterkeyhint="done">
          <button class="soft" aria-label="Anlegen">+</button>
        </form>`).join("")}
      <p class="muted small">Die App merkt sich das für das nächste Mal, auch bei Siri, Alexa und Rezepten.</p>
      <button class="primary wide" id="closePlace">Fertig</button>`;
    const choose = (change) => {
      setPlace(item.text, change);
      const now = placeOf(shopping, item.text);
      const names = SHOP_KINDS.map(k => shopping[k.kind][now[k.field]]?.name).filter(Boolean);
      tell(`place-${productKey(item.text)}`, "shop", "Einsortiert", `${item.text} (${names.join(", ") || "ohne Laden"})`);
      draw();
      render();
    };
    sheet.querySelectorAll("[data-pick]").forEach(b => b.onclick = () => choose({ [b.dataset.field]: b.dataset.pick }));
    // Auch ein getippter Name, der noch nicht mit + bestätigt ist, soll nicht verloren gehen.
    const adopt = (form) => {
      const name = form.querySelector("input").value.trim();
      if (name) choose({ [form.dataset.field]: addGroup(form.dataset.kind, name) });
      return !!name;
    };
    sheet.querySelectorAll("form").forEach(f => f.onsubmit = (e) => { e.preventDefault(); adopt(f); });
    sheet.querySelector("#closePlace").onclick = () => {
      const open = [...sheet.querySelectorAll("form")];
      open.forEach(adopt);
      sheet.close();
    };
  };
  draw();
  document.body.append(sheet);
  sheet.onclose = () => sheet.remove();
  sheet.onclick = (e) => { if (e.target === sheet) sheet.close(); };
  sheet.showModal();
}

/** Läden und Kategorien anlegen, umbenennen, ordnen und löschen. */
function renderShopEdit() {
  const old = Object.fromEntries(SHOP_KINDS.map(k => [k.kind, document.getElementById(`add-${k.kind}`)]));
  const drafts = Object.fromEntries(Object.entries(old).map(([k, el]) => [k, el?.value ?? ""]));
  const focused = SHOP_KINDS.find(k => old[k.kind] && old[k.kind] === document.activeElement)?.kind;
  const section = (k) => {
    const list = groupList(shopping[k.kind]);
    return `
      <h2 class="section">${k.title}</h2>
      ${list.length ? `<ul class="list groups">
        ${list.map((g, n) => `
          <li>
            <button class="group-name" data-kind="${k.kind}" data-id="${esc(g.id)}">${esc(g.name)}</button>
            <button class="move" data-kind="${k.kind}" data-n="${n}" data-by="-1" ${n ? "" : "disabled"} aria-label="${esc(g.name)} nach oben">↑</button>
            <button class="move" data-kind="${k.kind}" data-n="${n}" data-by="1" ${n < list.length - 1 ? "" : "disabled"} aria-label="${esc(g.name)} nach unten">↓</button>
          </li>`).join("")}
      </ul>` : ""}
      <form class="add-row" data-kind="${k.kind}">
        <input id="add-${k.kind}" placeholder="${esc(k.placeholder)}" aria-label="${esc(k.placeholder)}" maxlength="40" autocomplete="off" enterkeyhint="done">
        <button class="primary" aria-label="Anlegen">+</button>
      </form>`;
  };
  $app.innerHTML = `
    ${banner()}
    <header class="top"><h1>Läden und Kategorien</h1></header>
    <p class="muted small">In dieser Reihenfolge steht alles auf dem Zettel. Tippt auf einen Namen, um ihn zu ändern oder zu löschen.</p>
    ${SHOP_KINDS.map(section).join("")}
    <button class="wide soft" id="backShop">Zum Einkaufszettel</button>
    ${tabBar()}`;
  for (const { kind } of SHOP_KINDS) document.getElementById(`add-${kind}`).value = drafts[kind];
  if (focused) document.getElementById(`add-${focused}`).focus();

  $app.querySelectorAll("form[data-kind]").forEach(f => f.onsubmit = (e) => {
    e.preventDefault();
    const input = f.querySelector("input");
    const name = input.value.trim();
    if (!name) return;
    input.value = "";
    addGroup(f.dataset.kind, name);
    render();
    document.getElementById(`add-${f.dataset.kind}`)?.focus();
  });
  $app.querySelectorAll(".move").forEach(b => b.onclick = () => {
    const { kind } = b.dataset;
    const list = groupList(shopping[kind]);
    const n = Number(b.dataset.n);
    const [moved] = list.splice(n, 1);
    list.splice(n + Number(b.dataset.by), 0, moved);
    saveShopping({ [kind]: Object.fromEntries(list.map((g, pos) => [g.id, { pos: pos + 1 }])) });
    tell(`order-${kind}`, "shop-edit", "Neue Reihenfolge", SHOP_KINDS.find(k => k.kind === kind).title);
    render();
  });
  $app.querySelectorAll(".group-name").forEach(b => b.onclick = () => showGroupSheet(b.dataset.kind, b.dataset.id));
  document.getElementById("backShop").onclick = () => { view = "shop"; render(); window.scrollTo(0, 0); };
  bindTabBar();
}

function showGroupSheet(kind, id) {
  const { name } = shopping[kind][id];
  document.getElementById("groupSheet")?.remove();
  const sheet = document.createElement("dialog");
  sheet.id = "groupSheet";
  sheet.className = "sheet";
  sheet.innerHTML = `
    <h2 tabindex="-1" autofocus>${kind === "shops" ? "Laden" : "Kategorie"} ändern</h2>
    <form>
      <input value="${esc(name)}" aria-label="Name" maxlength="40" autocomplete="off" enterkeyhint="done" required>
      <button class="primary wide">Speichern</button>
    </form>
    <button class="ghost" id="dropGroup">Löschen</button>
    <button class="ghost" id="closeGroup">Abbrechen</button>`;
  document.body.append(sheet);
  const save = (entry) => {
    sheet.close();
    // Inzwischen auf dem anderen Handy gelöscht? Dann nicht halb wiederbeleben.
    if (shopping[kind][id]) {
      saveShopping({ [kind]: { [id]: entry } });
      const { one } = SHOP_KINDS.find(k => k.kind === kind);
      if (!entry) tell(`group-${id}`, "shop-edit", `${one} gelöscht`, name);
      else if (entry.name !== name) tell(`group-${id}`, "shop-edit", `${one} umbenannt`, `${name} in ${entry.name}`);
    }
    render();
  };
  sheet.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    const next = sheet.querySelector("input").value.trim();
    if (next) save({ name: next });
  };
  sheet.querySelector("#dropGroup").onclick = () => {
    if (confirm(`„${name}“ löschen? Eure Sachen bleiben auf dem Zettel.`)) save(null);
  };
  sheet.querySelector("#closeGroup").onclick = () => sheet.close();
  sheet.onclose = () => sheet.remove();
  sheet.onclick = (e) => { if (e.target === sheet) sheet.close(); };
  sheet.showModal();
}

function fail(err) {
  console.error(err);
  errorText = "Änderung konnte nicht gespeichert werden. Bist du online?";
  render();
}

// ------------------------------------------------------------------ Wunschliste

/** Unter welchem Schlüssel die gezeigte Liste liegt, siehe wishes.js. */
const wishOwner = () => ({ mine: me.memberId, theirs: partner().id, shared: SHARED })[wishTab];

/** Die eigene und die gemeinsame Liste lassen sich bearbeiten, die der anderen Person ist zum Ansehen. */
function renderWishes() {
  const p = partner();
  const canEdit = wishTab !== "theirs";
  const list = wishList(wishes, wishOwner());
  const tab = (to, id, label, name) => `<button class="chip ${wishTab === to ? "on" : ""}" data-wishes="${to}" aria-pressed="${wishTab === to}">
    ${name ? avatar(name, "xs") : ""}<span>${label}</span><span class="count">${wishList(wishes, id).length}</span></button>`;
  const empty = {
    mine: { who: avatar(me.name), title: "Noch keine Wünsche", text: `Was du hier einträgst, sieht auch ${esc(p.name)}.` },
    theirs: { who: avatar(p.name), title: `${esc(p.name)} hat noch keine Wünsche eingetragen`, text: "Neue Wünsche erscheinen hier von selbst." },
    shared: { who: duo(me.name, p.name), title: "Noch keine gemeinsamen Wünsche", text: "Was wünscht ihr euch zusammen? Diese Liste könnt ihr beide bearbeiten." },
  }[wishTab];
  const card = (w) => {
    const [first, ...more] = w.photos ?? [];
    const host = linkHost(w.link);
    return `
      <article class="card wish" data-wish="${esc(w.id)}">
        ${first ? `<button class="wish-photo" data-zoom="${esc(first)}" aria-label="Foto von ${esc(w.title)} groß ansehen">${ownPhoto(first)}</button>` : ""}
        ${more.length ? `<div class="own-photos">${more.map((id, n) => `
          <button data-zoom="${esc(id)}" aria-label="Foto ${n + 2} groß ansehen">${ownPhoto(id)}</button>`).join("")}</div>` : ""}
        <h2>${esc(w.title)}</h2>
        ${w.note ? `<p class="wish-note">${esc(w.note)}</p>` : ""}
        ${wishTab === "shared" && w.by ? `<p class="wish-by muted small">${avatar(w.by, "xs")} Eingetragen von ${esc(w.by)}</p>` : ""}
        ${host || canEdit ? `<div class="wish-foot">
          ${host ? `<a class="idea-link" href="${esc(w.link)}" target="_blank" rel="noopener noreferrer">${ICONS.link}<span>${esc(host)}</span></a>` : ""}
          ${canEdit ? `<button class="edit-wish" data-edit-wish="${esc(w.id)}" aria-label="${esc(w.title)} bearbeiten">Bearbeiten</button>` : ""}
        </div>` : ""}
      </article>`;
  };

  $app.innerHTML = `
    ${banner()}
    <header class="top"><h1>Wunschliste</h1>
      ${canEdit ? `<button class="plus" id="addWish" aria-label="Wunsch hinzufügen">${ICONS.plus}</button>` : ""}</header>
    ${todaySwitch()}
    <div class="chips wish-tabs" role="group" aria-label="Wessen Wünsche">
      ${tab("mine", me.memberId, "Meine", me.name)}${tab("theirs", p.id, esc(p.name), p.name)}${tab("shared", SHARED, "Gemeinsam")}
    </div>
    ${list.map(card).join("") || `
      <div class="card empty">${empty.who}
        <p><strong>${empty.title}</strong></p>
        <p class="muted small">${empty.text}</p>
        ${canEdit ? `<button class="soft" id="firstWish">Wunsch hinzufügen</button>` : ""}
      </div>`}
    ${tabBar()}`;

  for (const id of ["addWish", "firstWish"]) document.getElementById(id)?.addEventListener("click", () => openWishForm());
  $app.querySelectorAll("[data-wishes]").forEach(b => b.onclick = () => { wishTab = b.dataset.wishes; render(); window.scrollTo(0, 0); });
  $app.querySelectorAll("[data-edit-wish]").forEach(b => b.onclick = () => openWishForm(b.dataset.editWish));
  $app.querySelectorAll("[data-zoom]").forEach(b => b.onclick = () => showPhoto(b.dataset.zoom));
  bindTodaySwitch();
  bindTabBar();
}

function openWishForm(id = null) {
  const owner = wishOwner();
  editing = { id, owner, photos: [...(wishes[owner]?.[id]?.photos ?? [])], from: "wishes" };
  view = "wish-edit";
  render();
  window.scrollTo(0, 0);
}

function closeWishForm() {
  view = "wishes";
  render();
  window.scrollTo(0, 0);
}

function renderWishForm() {
  const { id, owner } = editing;
  const shared = owner === SHARED;
  const w = wishes[owner]?.[id] ?? {};
  $app.innerHTML = `
    ${banner()}
    <header class="top"><h1>${id ? "Wunsch bearbeiten" : shared ? "Neuer gemeinsamer Wunsch" : "Neuer Wunsch"}</h1></header>
    <form id="wishForm" novalidate>
      <div class="card fields">
        <label for="wTitle">${shared ? "Was wünscht ihr euch?" : "Was wünschst du dir?"}</label>
        <input type="text" id="wTitle" maxlength="80" autocomplete="off" placeholder="z. B. Kopfhörer" value="${esc(w.title)}">
        <p class="error" id="titleError" role="alert" hidden>Gib deinem Wunsch noch einen Namen.</p>
        <label for="wNote">Notiz <span class="muted">(freiwillig)</span></label>
        <textarea id="wNote" rows="2" maxlength="500" placeholder="Größe, Farbe, Preis …">${esc(w.note)}</textarea>
        <label for="wLink">Link <span class="muted">(freiwillig)</span></label>
        <input type="text" id="wLink" inputmode="url" autocapitalize="off" autocorrect="off" spellcheck="false" autocomplete="off" maxlength="2000" placeholder="Adresse aus dem Shop einfügen" value="${esc(w.link)}">
        <p class="error" id="linkError" role="alert" hidden>Das sieht nicht nach einer Webadresse aus. Kopiere sie am besten direkt aus dem Browser.</p>
      </div>
      <div class="card fields">
        <strong>Fotos <span class="muted optional">(freiwillig)</span></strong>
        <p class="muted small">Bis zu ${MAX_PHOTOS}, das erste wird groß gezeigt.</p>
        <div class="own-photos" id="rPhotos"></div>
        <p class="error" id="photoError" role="alert" hidden></p>
      </div>
      <button class="primary wide">Speichern</button>
      <button type="button" class="ghost" id="cancelWish">Abbrechen</button>
      ${id ? `<button type="button" class="danger" id="deleteWish">Wunsch löschen</button>` : ""}
    </form>
    ${tabBar()}`;

  drawFormPhotos();
  const field = (name) => document.getElementById(name);
  field("cancelWish").onclick = closeWishForm;
  field("wTitle").oninput = () => { field("titleError").hidden = true; };
  field("wLink").oninput = () => { field("linkError").hidden = true; };
  field("deleteWish")?.addEventListener("click", () => {
    if (!confirm(`„${w.title}“ ${shared ? "für euch beide " : ""}löschen?`)) return;
    dropPhotos(wishes[owner]?.[id]?.photos ?? []);
    saveWish(owner, id, null);
  });
  field("wishForm").onsubmit = (e) => {
    e.preventDefault();
    if (editing.busy) return;
    const title = field("wTitle").value.trim();
    const link = cleanLink(field("wLink").value);
    field("titleError").hidden = !!title;
    field("linkError").hidden = link !== null;
    if (!title || link === null) return field(title ? "wLink" : "wTitle").focus();
    // Mit dem aktuellen Stand vergleichen: Gemeinsame Wünsche kann das andere Handy inzwischen geändert haben.
    storePhotos(editing.photos, wishes[owner]?.[id]?.photos);
    saveWish(owner, id ?? randomId(12), { title, link, note: field("wNote").value.trim(), photos: editing.photos, by: w.by ?? me.name, at: w.at ?? Date.now() });
  };
  bindTabBar();
}

/** entry = null löscht den Wunsch. */
function saveWish(owner, id, entry) {
  errorText = "";
  const old = wishes[owner]?.[id];
  const kind = owner === SHARED ? "gemeinsamer Wunsch" : "Wunsch";
  tell(`wish-${id}`, "wishes", !entry ? `${kind[0].toUpperCase()}${kind.slice(1)} gelöscht` : old ? `${kind[0].toUpperCase()}${kind.slice(1)} geändert` : `Neuer ${kind}`, (entry ?? old)?.title);
  wishes = { ...wishes, [owner]: { ...wishes[owner], [id]: entry } };
  store.saveWish(me.coupleId, owner, id, entry).catch(fail);
  closeWishForm();
}

/** Entfernungs-Widget auf „Heute“. Je näher ihr euch seid, desto näher rücken die Figuren zusammen. */
function distanceWidget(p) {
  const mine = locations[me.memberId];
  const theirs = locations[p.id];
  const fresh = (l) => l && Date.now() - l.at < geo.MAX_AGE_MS;
  const frame = (state, gap, big, text, extra = "") => `
    <section class="card distance ${state}" id="distance" aria-label="Entfernung zwischen euch">
      <div class="distance-track" style="--gap:${gap}">
        ${avatar(me.name)}<span class="distance-line">${ICONS.heart}</span>${avatar(p.name)}
      </div>
      <div class="distance-big">${big}</div>
      <p class="muted small">${text}</p>
      ${extra}
    </section>`;

  if (!sharingLocation) {
    return frame("off", 40, "Wie weit seid ihr auseinander?", "Geteilt wird nur ein grober Standort (ca. 1 km).",
      `<button id="shareLoc" class="soft">Entfernung einschalten</button>`);
  }
  if (!fresh(mine)) {
    return frame("waiting", 40, "Standort wird ermittelt …", geoMissed
      ? "Das hat gerade nicht geklappt. Der nächste Versuch startet von selbst."
      : "Das dauert meist nur ein paar Sekunden.");
  }
  if (!theirs) {
    return frame("waiting", 40, `Warten auf ${esc(p.name)}`, `${esc(p.name)} muss die Entfernung noch einschalten.`);
  }
  const km = geo.distanceKm(mine, theirs);
  const text = geo.formatDistance(km);
  const state = fresh(theirs) ? "" : "stale";
  // Bei geschlossener App kann sich ein Standort nicht ändern, deshalb steht das Alter dabei.
  const when = geo.isLive(theirs)
    ? `<span class="live">Aktuell</span>`
    : `Standort von ${esc(p.name)}: ${geo.ago(theirs.at)}`;
  return text
    ? frame(state, geo.closeness(km), text, `Luftlinie · ${when}`)
    : frame(`together ${state}`, 0, state ? "Ihr wart zuletzt zusammen" : "Ihr seid zusammen", when);
}

/** Zeichnet nur das Widget neu. Der Rest der Seite bleibt, wie er ist, auch beim Tippen. */
function refreshDistance() {
  const el = document.getElementById("distance");
  if (!el || !partner()) return;
  const next = document.createElement("template");
  next.innerHTML = distanceWidget(partner()).trim();
  if (next.innerHTML === el.outerHTML) return;
  el.replaceWith(next.content);
  bindDistance();
}

function bindDistance() {
  document.getElementById("shareLoc")?.addEventListener("click", () => setSharing(true));
}

function locationCard() {
  return `<div class="card">
    <label class="switch-row">
      <span><strong>Entfernung teilen</strong></span>
      <input type="checkbox" id="locToggle" ${sharingLocation ? "checked" : ""}>
    </label>
    <p class="muted small">Zeigt euch, wie weit ihr voneinander entfernt seid. Jede Person schaltet das auf dem eigenen Handy selbst ein. Gespeichert wird nur eine grobe Position (ca. 1 km genau) und nur der letzte Stand. Beim Ausschalten wird sie gelöscht. Keine Karte, kein Verlauf. Solange die App offen ist, aktualisiert sich die Entfernung etwa jede Minute von selbst.</p>
  </div>`;
}

const SHARE_KEY = "paar-share-location";
function loadSharing() { sharingLocation = idStore.getItem(SHARE_KEY) === "on"; }

function startLocation() {
  stopGeo?.();
  stopGeo = geo.poll({
    onPos: async (loc) => {
      geoMissed = false;
      if (!geo.worthSaving(locations[me.memberId], loc)) return;
      locations = { ...locations, [me.memberId]: loc };
      refreshDistance();
      try { await store.setLocation(me.coupleId, me.memberId, loc); } catch (err) { console.error(err); }
    },
    onDenied: (msg) => {
      errorText = msg;
      setSharing(false);
    },
    onMiss: () => {
      geoMissed = true;
      refreshDistance();
    },
    // Regelmäßig nur, wenn beide teilen. Vorher reicht die eine Ortung beim Öffnen.
    wanted: () => !locations[me.memberId] || !!locations[partner()?.id],
  });
}

async function setSharing(on) {
  sharingLocation = on;
  idStore.setItem(SHARE_KEY, on ? "on" : "off");
  if (on) {
    errorText = "";
    startLocation();
  } else {
    stopGeo?.();
    stopGeo = null;
    const { [me.memberId]: _, ...rest } = locations;
    locations = rest;
    try { await store.setLocation(me.coupleId, me.memberId, null); } catch (err) { console.error(err); }
  }
  render();
}

// ------------------------------------------------------------------ Mitteilungen

const pushOn = () => !!pushHere && push[me.memberId]?.endpoint === pushHere;

/** Was auf diesem Handy eingeschaltet ist: { changes, days }, days = 0 heißt ohne Erinnerung an Matches. */
function pushOptions() {
  if (!pushOn()) return { changes: false, days: 0 };
  const { changes = true, days = mitteilungen.DEFAULT_DAYS } = push[me.memberId];
  return { changes, days };
}

/** Schalter umlegen. An- oder abmelden muss sich das Handy nur beim ersten und letzten. */
function setPushOptions(patch) {
  const next = { ...pushOptions(), ...patch };
  if (!next.changes && !next.days) return setPush(null);
  if (!pushOn()) return setPush(next);
  push = { ...push, [me.memberId]: { ...push[me.memberId], ...next } };
  pushNote = "";
  render();
  store.setPush(me.coupleId, me.memberId, push[me.memberId]).catch(fail);
}

const changes = collectChanges(async (change) => {
  const phone = push[partner()?.id];
  if (phone && phone.changes !== false) await mitteilungen.sendChange(me, change);
});

/** Meldet der anderen Person eine Änderung: tell(Kennung der Sache, Ansicht zum Öffnen, was passiert ist, womit). */
function tell(...change) {
  if (!store.isLocal) changes.tell(...change);
}

const NEW_ITEM = "Neu auf dem Einkaufszettel";

function pushCard() {
  if (store.isLocal) return "";
  const p = esc(partner().name);
  const intro = `Jede Person schaltet das auf dem eigenen Handy selbst ein.`;
  if (!mitteilungen.supported()) return `<div class="card">
    <strong>Mitteilungen</strong>
    <p class="muted small">Du erfährst, was ${p} in der App ändert, und wirst an Matches ohne Tag erinnert. ${intro} Auf dem iPhone geht das nur in der App vom Home-Bildschirm.</p>
  </div>`;
  const { changes, days } = pushOptions();
  const lock = pushBusy ? "disabled" : "";
  return `<div class="card">
    <label class="switch-row">
      <span><strong>Änderungen melden</strong></span>
      <input type="checkbox" id="changesToggle" ${changes ? "checked" : ""} ${lock}>
    </label>
    <p class="muted small">Du bekommst eine Mitteilung, wenn ${p} etwas in der App ändert, und siehst, was es war. Mehreres kurz hintereinander kommt zusammen. Der Standort wird nie gemeldet.</p>
    <label class="switch-row">
      <span><strong>An Matches erinnern</strong></span>
      <input type="checkbox" id="pushToggle" ${days ? "checked" : ""} ${lock}>
    </label>
    ${days ? `<div class="stepper" role="group" aria-label="Tage bis zur Mitteilung">
      <button data-step="-1" aria-label="Weniger Tage" ${lock}>−</button>
      <span aria-live="polite">nach <b>${days}</b> ${days === 1 ? "Tag" : "Tagen"}</span>
      <button data-step="1" aria-label="Mehr Tage" ${lock || (days >= mitteilungen.MAX_DAYS ? "disabled" : "")}>+</button>
    </div>` : ""}
    <p class="muted small">Du bekommst um 18 Uhr eine Mitteilung, wenn ein Match noch auf keinem Tag im Wochenplan liegt. Bei 0 Tagen ist die Erinnerung aus.</p>
    <p class="muted small">${intro}</p>
    <p class="muted small" role="status">${esc(pushNote)}</p>
  </div>`;
}

/** Beim Öffnen von „Mehr“: Schlüssel holen und nachsehen, ob dieses Handy angemeldet ist. */
async function checkPush() {
  if (store.isLocal || !mitteilungen.supported()) return;
  mitteilungen.prepare().catch(console.error);   // klappt es nicht, meldet es das Einschalten
  pushHere = await mitteilungen.endpoint();
  if (view === "settings") render();
}

/** options = { changes, days } meldet dieses Handy an, null meldet es ab. */
async function setPush(options) {
  const { coupleId, memberId } = me;
  const on = !!options;
  pushBusy = true;
  pushNote = on ? "Wird eingeschaltet …" : "";
  try {
    // Zuerst anmelden, ohne vorher neu zu zeichnen oder zu warten: Safari verlangt es direkt nach dem Antippen.
    const phone = on ? { ...await mitteilungen.subscribe(), ...options } : null;
    if (!on) await mitteilungen.unsubscribe();
    pushHere = phone?.endpoint ?? null;
    await store.setPush(coupleId, memberId, phone);
    if (on) {
      await mitteilungen.sendTest({ coupleId, memberId });
      pushNote = "✓ Eingeschaltet. Gleich kommt eine Probe-Mitteilung.";
    }
  } catch (err) {
    console.error(err);
    // Halb eingeschaltet hieße: Der Schalter steht auf an, aber es kommt nie etwas.
    if (on && pushHere) {
      pushHere = null;
      mitteilungen.unsubscribe().catch(console.error);
      store.setPush(coupleId, memberId, null).catch(console.error);
    }
    pushNote = err instanceof mitteilungen.PushError ? err.message : "Das hat nicht geklappt. Versuch es gleich noch einmal.";
  }
  pushBusy = false;
  render();
}

// ------------------------------------------------------------------ Essen

function profiles() {
  return Object.values(foodPrefs);
}

const planDays = () => Object.keys(mealPlan ?? {}).filter(d => recipeById(mealPlan[d]));
const takenDays = () => planDays().filter(d => accepted[d]);
/** Tage ohne ausgewähltes Gericht, auch wenn dort noch gar kein Vorschlag steht. */
const openDays = () => ["1", "2", "3", "4", "5", "6", "7"].filter(d => !accepted[d] || !recipeById(mealPlan?.[d]));

/** Merkt sich etwas zu Gerichten (gezeigt, ausgewählt, gespeichert), für euch beide. */
function rememberMeals(patch) {
  const next = { ...mealInfo };
  for (const [id, v] of Object.entries(patch)) next[id] = { ...(next[id] ?? {}), ...v };
  mealInfo = next;
  store.saveMealInfo(me.coupleId, patch).catch(fail);
}
const markShown = (days) => rememberMeals(Object.fromEntries(Object.values(days).map(id => [id, { last: currentWeek }])));

function toggleSaved(id) {
  const saved = !mealInfo[id]?.saved;
  rememberMeals({ [id]: { saved, by: me.name } });
  tell(`saved-${id}`, "cookbook", saved ? "Im Rezeptbuch gespeichert" : "Aus dem Rezeptbuch genommen", recipeById(id).title);
  render();
}
const savedRecipes = () => allRecipes().filter(r => mealInfo[r.id]?.saved);
/** Ausgewählte Tage, deren Zutaten noch nicht auf dem Einkaufszettel stehen. */
const daysToShop = () => takenDays().filter(d => shopped[d] !== mealPlan[d]);

/** Tage mit einem Genussgericht. Normalerweise genau einer pro Woche. */
const cheatDays = () => planDays().filter(d => recipeById(mealPlan[d]).cheat);

/**
 * Neue Vorschläge für die genannten Tage. Ausgewählte Gerichte bleiben unberührt.
 * cheat: true = Genussgericht, false = gesundes Gericht, weglassen = wie bisher an diesem Tag.
 */
function suggestMeals(days, cheat) {
  planDays().forEach(d => seenMeals.add(mealPlan[d]));
  const patch = {};
  for (const d of days) {
    // Der Rest der Woche zählt mit, damit sich nichts ähnelt. Tage, die gerade
    // selbst neu vorgeschlagen werden, zählen erst mit ihrem neuen Gericht.
    const plan = { ...mealPlan, ...patch };
    const others = Object.fromEntries(Object.entries(plan).filter(([x]) => patch[x] || !days.includes(x)));
    const inPlan = Object.values(plan);
    const treat = cheat ?? !!recipeById(mealPlan?.[d])?.cheat;
    const context = { info: mealInfo, week: currentWeek, plan: others, day: Number(d), cheat: treat };
    let r = pickRecipe(profiles(), [...seenMeals, ...inPlan], context);
    if (r && (seenMeals.has(r.id) || inPlan.includes(r.id))) {
      // Alles schon einmal gezeigt: von vorn, aber nichts doppelt in der Woche.
      seenMeals = new Set([...seenMeals].filter(id => recipeById(id)?.cheat !== treat));
      r = pickRecipe(profiles(), inPlan, context);
      if (inPlan.includes(r.id)) r = null;
    }
    if (!r) continue;
    patch[d] = r.id;
    seenMeals.add(r.id);
  }
  if (!Object.keys(patch).length) {
    errorText = cheat
      ? "Zu euren Angaben im Quiz passt gerade kein Cheat-Day-Gericht."
      : "Mehr passende Gerichte gibt es gerade nicht. Lockert im Quiz etwas auf, dann kommen neue dazu.";
    return render();
  }
  errorText = "";
  Object.keys(patch).forEach(d => openRecipes.delete(Number(d)));
  mealPlan = { ...mealPlan, ...patch };
  markShown(patch);
  render();
  store.saveMealPlan(me.coupleId, currentWeek, { days: patch }).catch(fail);
  for (const d of Object.keys(patch)) tell(`meal-${d}`, "food", "Neuer Essensvorschlag", mealOn(d));
}

/**
 * Legt den Cheat Day auf einen anderen Tag. Die beiden Tage tauschen ihre Gerichte
 * samt Auswahl, es geht also nichts verloren. Leer = diese Woche ohne Cheat Day.
 */
function setCheatDay(to) {
  const from = cheatDays()[0];
  if (to === (from ?? "")) return;
  if (!from) return suggestMeals([to], true);
  const hadMeal = !!recipeById(mealPlan[to]);
  const patch = to ? {
    days: { [to]: mealPlan[from], ...(hadMeal ? { [from]: mealPlan[to] } : {}) },
    accepted: { [to]: !!accepted[from], [from]: hadMeal && !!accepted[to] },
    shopped: { [to]: shopped[from] ?? "", [from]: shopped[to] ?? "" },
  } : { accepted: { [from]: false } };
  mealPlan = { ...mealPlan, ...patch.days };
  accepted = { ...accepted, ...patch.accepted };
  shopped = { ...shopped, ...patch.shopped };
  openRecipes.delete(Number(from));
  openRecipes.delete(Number(to));
  store.saveMealPlan(me.coupleId, currentWeek, patch).catch(fail);
  if (to) tell("cheat", "food", "Cheat Day verschoben", mealOn(to));
  else tell("cheat", "food", "Diese Woche ohne Cheat Day");
  if (hadMeal) return render();
  suggestMeals([from], false);
}

/** „Chili am Montag“, für Mitteilungen */
const mealOn = (d) => `${recipeById(mealPlan[d]).title} am ${WEEKDAY_LONG[d - 1]}`;

/** Zutaten, Schritte, Tipp und Bildnachweis eines Rezepts. */
function recipeBody(r) {
  const { list, left, check } = adaptIngredients(r, profiles());
  const p = r.photo;
  return `
    <div class="meal-body">
      ${r.photos?.length ? `<div class="own-photos">${r.photos.map((id, n) => `
        <button data-zoom="${esc(id)}" aria-label="Foto ${n + 1} groß ansehen">${ownPhoto(id)}</button>`).join("")}</div>` : ""}
      ${list.length ? `<strong class="small">Zutaten für 2</strong>
      <ul class="exercises">${list.map(x => `<li>${esc(x.said ?? x.name)}${amountText(x) ? ` · ${esc(amountText(x))}` : ""}</li>`).join("")}</ul>` : ""}
      ${left.length ? `<p class="muted small">Lasst ihr weg: ${esc(left.join(", "))}. Im Rezept einfach überspringen.</p>` : ""}
      ${check.length ? `<p class="muted small">Wegen eurer Allergien bitte kurz die Zutatenliste auf der Packung prüfen: ${esc(check.join(", "))}.</p>` : ""}
      ${r.own ? "" : `<p class="muted small">Öl, Salz und Pfeffer setzen wir immer voraus.</p>`}
      ${r.steps.length ? `<strong class="small">So geht's</strong>
      <ol class="steps">${r.steps.map(([head, text]) => `<li>${head ? `<b>${esc(head)}</b>` : ""}<span>${esc(text)}</span></li>`).join("")}</ol>` : ""}
      ${r.tip ? `<p class="tip"><b>Tipp:</b> ${esc(r.tip)}</p>` : ""}
      ${r.own ? `<button class="soft edit-own" data-edit="${esc(r.id)}">Rezept bearbeiten</button>` : ""}
      ${p ? `<p class="muted small credit">Beispielbild: <a href="${esc(p.source)}" target="_blank" rel="noopener">${esc(p.author)}</a>, ${p.licenseUrl
        ? `<a href="${esc(p.licenseUrl)}" target="_blank" rel="noopener">${esc(p.license)}</a>` : esc(p.license)}, zugeschnitten</p>` : ""}
    </div>`;
}

const recipeFacts = (r) => r.own
  ? `${r.minutes ? `⏱ ${r.minutes} Min. · ` : ""}Eigenes Rezept${r.by ? ` von ${esc(r.by)}` : ""}`
  : `⏱ ${r.minutes} Min. · 💪 ca. ${r.protein} g Eiweiß pro Person`;
const cheatPill = (r) => r.cheat ? ` <span class="cheat-pill">🍔 Cheat Day</span>` : "";
const heartButton = (r) => {
  const on = !!mealInfo[r.id]?.saved;
  return `<button class="heart ${on ? "on" : ""}" data-save="${r.id}" aria-pressed="${on}" aria-label="${on ? "Aus dem Rezeptbuch entfernen" : "Im Rezeptbuch speichern"}">${ICONS.heart}</button>`;
};
const bindHearts = () => $app.querySelectorAll("[data-save]").forEach(b => b.onclick = () => toggleSaved(b.dataset.save));

// ------------------------------------------------------------------ Eigene Rezepte

const PLUS_BUTTON = `<button class="plus" id="addRecipe" aria-label="Eigenes Rezept hinzufügen">${ICONS.plus}</button>`;

function showOwn(entries) {
  ownEntries = entries;
  setOwnRecipes(toRecipes(entries));
}

// Fotos werden erst geladen, wenn sie zu sehen sind, und danach auf dem Handy behalten.
// Eine Kennung gehört immer zum selben Bild, deshalb müssen sie nie aufgefrischt werden.
const PHOTO_CACHE = "wir-zwei-fotos";   // steht auch in sw.js
const NO_PHOTO = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
const photoData = new Map();
const photoTries = new Map();
const photoKey = (id) => `./eigene-fotos/${id}`;

async function keepPhoto(id, data) {
  try { await (await caches.open(PHOTO_CACHE)).put(photoKey(id), new Response(data)); } catch { /* dann eben jedes Mal laden */ }
}

async function fetchPhoto(id) {
  try {
    const kept = await (await caches.open(PHOTO_CACHE)).match(photoKey(id));
    if (kept) return await kept.text();
  } catch { /* ohne Zwischenspeicher weiter */ }
  const data = await store.getPhoto(me.coupleId, id);
  if (!data?.startsWith("data:image/")) return null;
  keepPhoto(id, data);
  return data;
}

async function loadPhoto(id) {
  const tries = photoTries.get(id) ?? 0;
  if (photoData.has(id) || tries < 0 || tries >= 5) return;
  photoTries.set(id, -1);   // lädt gerade
  const data = await fetchPhoto(id).catch(() => null);
  if (data) {
    photoTries.delete(id);
    photoData.set(id, data);
    document.querySelectorAll(`[data-photo="${CSS.escape(id)}"]`).forEach(img => { img.src = data; });
    return;
  }
  // Vielleicht lädt das andere Handy es gerade erst hoch.
  setTimeout(() => {
    photoTries.set(id, tries + 1);
    if (document.querySelector(`[data-photo="${CSS.escape(id)}"]`)) loadPhoto(id);
  }, 8000);
}

function ownPhoto(id, cls = "", attrs = "") {
  loadPhoto(id);
  return `<img class="${cls}" data-photo="${esc(id)}" src="${esc(photoData.get(id) ?? NO_PHOTO)}" alt="" ${attrs}>`;
}

const hasPhoto = (r) => !!(r.photo || r.photos?.length);
const mealPhoto = (r, attrs = "") => r.photo
  ? `<img class="meal-photo" src="${r.photo.file}" alt="Beispielbild: ${esc(r.title)}" loading="lazy" width="800" height="450" ${attrs}>`
  : r.photos?.length ? ownPhoto(r.photos[0], "meal-photo", attrs) : "";
const thumb = (r) => r.photo
  ? `<img class="thumb" src="${r.photo.file}" alt="" loading="lazy" width="64" height="64">`
  : ownPhoto(r.photos[0], "thumb");

function bindRecipeBody() {
  $app.querySelectorAll("[data-edit]").forEach(b => b.onclick = () => openRecipeForm(b.dataset.edit));
  $app.querySelectorAll("[data-zoom]").forEach(b => b.onclick = () => showPhoto(b.dataset.zoom));
}

// Ganzes Foto, zum Beispiel eine abfotografierte Kochbuchseite. Liegt außerhalb von $app wie das Übungsbild.
function showPhoto(id) {
  document.getElementById("photoSheet")?.remove();
  const sheet = document.createElement("dialog");
  sheet.id = "photoSheet";
  sheet.className = "sheet";
  sheet.innerHTML = `
    <div class="photo-full" tabindex="-1" autofocus>${ownPhoto(id)}</div>
    <button class="primary wide" id="closePhoto">Fertig</button>`;
  document.body.append(sheet);
  sheet.onclose = () => sheet.remove();
  sheet.onclick = (e) => { if (e.target === sheet) sheet.close(); };
  sheet.querySelector("#closePhoto").onclick = () => sheet.close();
  sheet.showModal();
}

const dayOptions = (selected) => MEAL_DAYS.map((name, i) => {
  const d = String(i + 1);
  const now = accepted[d] ? recipeById(mealPlan?.[d]) : null;
  return `<option value="${d}" ${d === selected ? "selected" : ""}>${name}${now ? ` (statt ${esc(now.title)})` : ""}</option>`;
}).join("");

function openRecipeForm(id = null) {
  editing = { id, photos: [...(ownEntries[id]?.photos ?? [])], from: view };
  view = "recipe-edit";
  render();
  window.scrollTo(0, 0);
}

function renderRecipeForm() {
  const { id } = editing;
  const e = ownEntries[id] ?? {};
  $app.innerHTML = `
    ${banner()}
    <header class="top"><h1>${id ? "Rezept bearbeiten" : "Eigenes Rezept"}</h1></header>
    <form id="recipeForm">
      <div class="card fields">
        <label for="rTitle">Name</label>
        <input type="text" id="rTitle" maxlength="80" required autocomplete="off" placeholder="z. B. Omas Kartoffelsuppe" value="${esc(e.title)}">
        <label for="rMinutes">Dauer in Minuten <span class="muted">(freiwillig)</span></label>
        <input type="text" id="rMinutes" inputmode="numeric" maxlength="3" autocomplete="off" placeholder="30" value="${e.minutes || ""}">
      </div>
      <div class="card fields">
        <strong>Fotos</strong>
        <p class="muted small">Bis zu ${MAX_PHOTOS}, das erste wird das Titelbild. Auch eine abfotografierte Kochbuchseite geht.</p>
        <div class="own-photos" id="rPhotos"></div>
        <p class="error" id="photoError" role="alert" hidden></p>
      </div>
      <div class="card fields">
        <label for="rIngredients">Zutaten für 2 Personen</label>
        <p class="muted small">Eine Zutat pro Zeile, am besten mit Menge.</p>
        <textarea id="rIngredients" rows="6" maxlength="3000" placeholder="500 g Kartoffeln&#10;2 Zwiebeln&#10;1 EL Butter">${esc(e.ingredients)}</textarea>
        <label for="rSteps">Zubereitung <span class="muted">(freiwillig)</span></label>
        <p class="muted small">Ein Schritt pro Zeile.</p>
        <textarea id="rSteps" rows="6" maxlength="8000" placeholder="Kartoffeln schälen und würfeln&#10;Zwiebeln in Butter anbraten">${esc(e.steps)}</textarea>
      </div>
      ${id ? "" : `<div class="card fields">
        <strong>Wohin damit?</strong>
        <p class="muted small">Ins Rezeptbuch kommt es immer.</p>
        <label for="rDay">Wochenplan</label>
        <select id="rDay" class="workout-select">
          <option value="" selected>Nicht einplanen</option>
          ${dayOptions("")}
        </select>
        <label class="switch-row"><span>Zutaten einkaufen</span><input type="checkbox" id="rShop"></label>
      </div>`}
      <button class="primary wide" id="saveRecipe">Speichern</button>
      <button type="button" class="ghost" id="cancelRecipe">Abbrechen</button>
      ${id ? `<button type="button" class="danger" id="deleteRecipe">Rezept löschen</button>` : ""}
    </form>
    ${tabBar()}`;

  drawFormPhotos();
  const field = (name) => document.getElementById(name).value.trim();
  document.getElementById("cancelRecipe").onclick = () => { view = editing.from; render(); window.scrollTo(0, 0); };
  document.getElementById("deleteRecipe")?.addEventListener("click", () => {
    if (confirm(`„${e.title}“ für euch beide löschen?`)) deleteRecipe(id);
  });
  document.getElementById("recipeForm").onsubmit = (ev) => {
    ev.preventDefault();
    if (!field("rTitle") || editing.busy) return;
    saveRecipe({
      title: field("rTitle"),
      minutes: Math.max(0, parseInt(field("rMinutes"), 10) || 0),
      ingredients: field("rIngredients"),
      steps: field("rSteps"),
    }, id ? "" : field("rDay"), !id && document.getElementById("rShop").checked);
  };
  bindTabBar();
}

/** Nur die Fotozeile neu zeichnen, die Textfelder bleiben unberührt. */
function drawFormPhotos() {
  const form = editing;
  const box = document.getElementById("rPhotos");
  box.innerHTML = `
    ${form.photos.map((id, n) => `<div class="own-photo">${ownPhoto(id)}
      <button type="button" data-drop="${esc(id)}" aria-label="Foto ${n + 1} entfernen">✕</button></div>`).join("")}
    ${form.photos.length < MAX_PHOTOS ? `<label class="photo-add ${form.busy ? "busy" : ""}">${form.busy ? "…" : ICONS.plus}<span>${form.busy ? "Lädt" : "Foto"}</span>
      <input type="file" id="rFile" accept="image/*" multiple aria-label="Foto hinzufügen" ${form.busy ? "disabled" : ""}></label>` : ""}`;
  box.closest("form").querySelector("button.primary").disabled = !!form.busy;
  box.querySelectorAll("[data-drop]").forEach(b => b.onclick = () => {
    form.photos = form.photos.filter(id => id !== b.dataset.drop);
    drawFormPhotos();
  });
  document.getElementById("rFile")?.addEventListener("change", async (ev) => {
    const files = [...ev.target.files];
    const free = MAX_PHOTOS - form.photos.length;
    const problems = files.length > free ? [`Mehr als ${MAX_PHOTOS} Fotos gehen nicht.`] : [];
    form.busy = true;
    drawFormPhotos();
    for (const file of files.slice(0, free)) {
      try {
        const id = randomId(12);
        photoData.set(id, await shrinkPhoto(file));
        form.photos = [...form.photos, id];
      } catch (err) {
        console.error(err);
        problems.push("Ein Foto ließ sich nicht öffnen. Versuch es mit einem anderen.");
      }
    }
    form.busy = false;
    if (editing !== form || !document.getElementById("rPhotos")) return;   // inzwischen abgebrochen
    drawFormPhotos();
    const error = document.getElementById("photoError");
    error.textContent = problems.join(" ");
    error.hidden = !problems.length;
  });
}

function saveRecipe(input, day, shop) {
  const { photos } = editing;
  const id = editing.id ?? `own-${randomId(12)}`;
  const old = ownEntries[id];
  const entry = { ...input, photos, by: old?.by ?? me.name, at: old?.at ?? Date.now(), gone: false };
  storePhotos(photos, old?.photos);
  errorText = "";
  showOwn({ ...ownEntries, [id]: entry });
  store.saveOwnRecipe(me.coupleId, id, entry).catch(fail);
  if (!old) rememberMeals({ [id]: { saved: true, by: me.name } });
  tell(`recipe-${id}`, "cookbook", old ? "Rezept geändert" : "Neues Rezept", entry.title);
  if (day) planRecipe(id, day);
  if (shop && adaptIngredients(recipeById(id), profiles()).list.length) return openFoodShop(id);
  if (day) return;
  // Neues Rezept: im Rezeptbuch zeigen. Beim Bearbeiten dorthin zurück, wo man herkam.
  view = old ? editing.from : "cookbook";
  if (view === "cookbook") {
    if (!old) { bookTab = "saved"; bookStyle = ""; bookQuery = ""; }
    openBookRecipe = id;
  }
  render();
  window.scrollTo(0, 0);
  $app.querySelector(`[data-recipe="${id}"]`)?.scrollIntoView({ block: "start" });
}

/** Neue Fotos hochladen, entfernte leeren. */
function storePhotos(photos, before = []) {
  for (const p of photos) if (!before.includes(p)) {
    store.savePhoto(me.coupleId, p, photoData.get(p)).catch(fail);
    keepPhoto(p, photoData.get(p));
  }
  dropPhotos(before.filter(p => !photos.includes(p)));
}

function dropPhotos(ids) {
  for (const p of ids) {
    store.savePhoto(me.coupleId, p, null).catch(fail);
    globalThis.caches?.open(PHOTO_CACHE).then(c => c.delete(photoKey(p))).catch(() => {});
  }
}

function deleteRecipe(id) {
  const entry = { ...ownEntries[id], photos: [], gone: true };
  dropPhotos(ownEntries[id]?.photos ?? []);
  // Tage mit diesem Gericht sind wieder offen.
  const freed = Object.fromEntries(takenDays().filter(d => mealPlan[d] === id).map(d => [d, false]));
  if (Object.keys(freed).length) {
    accepted = { ...accepted, ...freed };
    store.saveMealPlan(me.coupleId, currentWeek, { accepted: freed }).catch(fail);
  }
  showOwn({ ...ownEntries, [id]: entry });
  store.saveOwnRecipe(me.coupleId, id, entry).catch(fail);
  rememberMeals({ [id]: { saved: false } });
  tell(`recipe-${id}`, "cookbook", "Rezept gelöscht", entry.title);
  openBookRecipe = null;
  view = editing.from;
  render();
  window.scrollTo(0, 0);
}

const MEAL_DAYS = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];

function renderCookbook() {
  const all = allRecipes().filter(r => allowed(r, profiles()));
  const base = bookTab === "saved" ? savedRecipes() : all;
  const styles = Object.keys(STYLES).filter(k => base.some(r => r.style === k));
  if (!styles.includes(bookStyle)) bookStyle = "";
  const query = bookTab === "saved" ? bookQuery.trim() : "";
  const list = base.filter(r => (!bookStyle || r.style === bookStyle) && matchesSearch(r, query)).sort((a, b) => a.title.localeCompare(b.title, "de"));
  const card = (r) => {
    const isOpen = openBookRecipe === r.id;
    const info = mealInfo[r.id] ?? {};
    return `
      <article class="card meal" data-recipe="${r.id}">
        ${isOpen ? mealPhoto(r) : ""}
        <div class="meal-head">
          ${hasPhoto(r) ? (isOpen ? "" : thumb(r)) : `<span class="emoji">${r.emoji}</span>`}
          <button class="meal-title" data-open="${r.id}" aria-expanded="${isOpen}">
            ${r.cheat ? `<span>${cheatPill(r)}</span>` : ""}
            <b>${esc(r.title)}</b>
            <span class="muted small">${recipeFacts(r)}</span>
            ${info.saved && info.by && !r.own ? `<span class="muted small">Gespeichert von ${esc(info.by)}</span>` : ""}
            ${allowed(r, profiles()) ? "" : `<span class="muted small">⚠️ passt nicht mehr zum Quiz</span>`}
          </button>
          ${heartButton(r)}
        </div>
        ${isOpen ? `
          <div class="to-week">
            <select id="bookDay" aria-label="Tag auswählen">
              ${dayOptions(openDays()[0] ?? "1")}
            </select>
            <button class="primary" id="bookPlan">Einplanen</button>
          </div>
          ${adaptIngredients(r, profiles()).list.length ? `<button class="soft to-list" id="bookShop">Zutaten auf den Einkaufszettel</button>` : ""}
          ${recipeBody(r)}` : ""}
      </article>`;
  };
  const empty = query
    ? `<div class="card center"><strong>Nichts gefunden</strong>
      <p class="muted small">Kein gespeichertes Rezept${bookStyle ? ` unter „${esc(STYLES[bookStyle].label)}“` : ""} passt zu „${esc(query)}“.</p></div>`
    : `<div class="card center"><strong>Noch nichts gespeichert</strong>
      <p class="muted small">Tippt bei einem Gericht auf das Herz. Dann findet ihr es hier wieder und könnt es jederzeit einplanen. Eigene Rezepte legt ihr oben mit dem Plus an.</p></div>`;

  // Das Suchfeld bleibt beim Neuzeichnen stehen, sonst geht beim Tippen die Tastatur zu.
  if (!document.getElementById("bookResults")) {
    $app.innerHTML = `
      <div id="bookBanner"></div>
      <header class="top"><h1>Rezeptbuch</h1>${PLUS_BUTTON}</header>
      <div class="segmented" id="bookTabs" role="group"></div>
      <div class="search" id="bookSearchRow">
        ${ICONS.search}
        <input type="text" id="bookSearch" placeholder="Rezept oder Zutat suchen" aria-label="Gespeicherte Rezepte durchsuchen"
          maxlength="60" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search">
        <button id="clearSearch" aria-label="Suche löschen">✕</button>
      </div>
      <div id="bookResults"></div>
      <button class="ghost" id="backFood">Zurück zur Woche</button>
      <div id="bookTabBar"></div>`;
    const input = document.getElementById("bookSearch");
    input.value = bookQuery;
    const search = (text) => { bookQuery = text; openBookRecipe = null; render(); };
    input.oninput = () => search(input.value);
    input.onkeydown = (e) => { if (e.key === "Enter") input.blur(); };
    document.getElementById("clearSearch").onclick = () => { input.value = ""; search(""); input.focus(); };
    document.getElementById("backFood").onclick = () => { view = "food"; render(); window.scrollTo(0, 0); };
    document.getElementById("addRecipe").onclick = () => openRecipeForm();
  }
  document.getElementById("bookBanner").innerHTML = banner();
  document.getElementById("bookTabs").innerHTML = `
    <button data-tab="saved" class="${bookTab === "saved" ? "on" : ""}" aria-pressed="${bookTab === "saved"}">Unsere Lieblinge (${savedRecipes().length})</button>
    <button data-tab="all" class="${bookTab === "all" ? "on" : ""}" aria-pressed="${bookTab === "all"}">Alle Gerichte (${all.length})</button>`;
  document.getElementById("bookSearchRow").hidden = bookTab !== "saved" || !(base.length || bookQuery);
  document.getElementById("clearSearch").hidden = !bookQuery;
  document.getElementById("bookResults").innerHTML = `
    ${styles.length > 1 ? `<div class="chips filter">
      <button class="chip ${bookStyle ? "" : "on"}" data-style="">Alle</button>
      ${styles.map(k => `<button class="chip ${bookStyle === k ? "on" : ""}" data-style="${k}">${esc(STYLES[k].label)}</button>`).join("")}
    </div>` : ""}
    ${list.map(card).join("") || empty}`;
  document.getElementById("bookTabBar").innerHTML = tabBar();

  bindHearts();
  $app.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { bookTab = b.dataset.tab; openBookRecipe = null; render(); });
  $app.querySelectorAll("[data-style]").forEach(b => b.onclick = () => { bookStyle = b.dataset.style; openBookRecipe = null; render(); });
  $app.querySelectorAll("[data-open]").forEach(b => b.onclick = () => {
    openBookRecipe = openBookRecipe === b.dataset.open ? null : b.dataset.open;
    render();
    if (openBookRecipe) $app.querySelector(`[data-recipe="${openBookRecipe}"]`)?.scrollIntoView({ block: "start" });
  });
  bindRecipeBody();
  document.getElementById("bookShop")?.addEventListener("click", () => openFoodShop(openBookRecipe));
  document.getElementById("bookPlan")?.addEventListener("click", () => planRecipe(openBookRecipe, document.getElementById("bookDay").value));
  bindTabBar();
}

/** Legt ein Gericht aus dem Rezeptbuch fest auf einen Tag dieser Woche. */
function planRecipe(id, d) {
  // Stand das Gericht nur als offener Vorschlag an einem anderen Tag, wird der Tag wieder frei.
  // Genauso ein offener Cheat Day, wenn ihr hier ein Genussgericht einplant: einer pro Woche reicht.
  const treat = recipeById(id).cheat;
  const twin = planDays().find(x => x !== d && !accepted[x] && (treat ? recipeById(mealPlan[x]).cheat : mealPlan[x] === id));
  mealPlan = { ...mealPlan, [d]: id };
  accepted = { ...accepted, [d]: true };
  rememberMeals({ [id]: { last: currentWeek, taken: currentWeek } });
  store.saveMealPlan(me.coupleId, currentWeek, { days: { [d]: id }, accepted: { [d]: true } }).catch(fail);
  tell(`meal-${d}`, "food", "Gericht eingeplant", mealOn(d));
  view = "food";
  openBookRecipe = null;
  if (twin) suggestMeals([twin], false);
  render();
  $app.querySelector(`[data-meal="${d}"]`)?.scrollIntoView({ block: "center" });
}

function renderFood() {
  const p = partner();
  const people = [{ id: me.memberId, name: me.name, mine: true }, { id: p.id, name: p.name }];
  const quizDone = (id) => !!foodPrefs[id];

  const quizCard = `
    <div class="card">
      <strong>Geschmacks-Quiz</strong>
      <p class="muted small">Damit nur Essen vorgeschlagen wird, das euch beiden schmeckt. Was eine Person nicht mag, kommt nicht auf den Plan.</p>
      ${people.map(x => `
        <div class="who">${avatar(x.name, "sm")} ${esc(x.name)}:
          <strong>${quizDone(x.id) ? "✓ erledigt" : "noch offen"}</strong>
          ${x.mine ? `<button class="adj" id="startQuiz">${quizDone(x.id) ? "Ändern" : "Quiz starten"}</button>` : ""}
        </div>`).join("")}
    </div>`;

  const cheatDay = cheatDays()[0] ?? "";
  const cheatCard = `
    <div class="card cheat-card">
      <span class="emoji">🍔</span>
      <label for="cheatDay"><strong>Cheat Day</strong>
        <span class="muted small">Einmal pro Woche</span></label>
      <select id="cheatDay" class="workout-select">
        <option value="" ${cheatDay ? "" : "selected"}>${cheatDay ? "Ohne" : "Tag wählen"}</option>
        ${MEAL_DAYS.map((name, i) => {
          const d = String(i + 1);
          const taken = !cheatDay && accepted[d] && recipeById(mealPlan?.[d]);   // Ausgewähltes nicht überschreiben
          return `<option value="${d}" ${d === cheatDay ? "selected" : ""} ${taken ? "disabled" : ""}>${name}${taken ? " (belegt)" : ""}</option>`;
        }).join("")}
      </select>
    </div>`;

  const todayWd = isoWeekday();
  const planHtml = mealPlan ? MEAL_DAYS.map((name, i) => {
    const d = i + 1;
    const r = recipeById(mealPlan[d]);
    if (!r) return `
      <article class="card meal" data-meal="${d}">
        <div class="meal-head"><div class="meal-title"><span class="muted small">${name}${d === todayWd ? " · heute" : ""}</span><b>Noch offen</b></div>
        <button class="adj" data-reroll="${d}">Vorschlag holen</button></div>
      </article>`;
    const fits = allowed(r, profiles());
    const isOpen = openRecipes.has(d);
    return `
      <article class="card meal ${accepted[d] ? "is-taken" : ""}" data-meal="${d}">
        ${mealPhoto(r, `data-toggle="${d}"`)}
        <div class="meal-head">
          ${hasPhoto(r) ? "" : `<span class="emoji">${r.emoji}</span>`}
          <button class="meal-title" data-day="${d}" aria-expanded="${isOpen}">
            <span class="muted small">${name}${d === todayWd ? " · heute" : ""}${cheatPill(r)}</span>
            <b>${esc(r.title)}</b>
            <span class="muted small">${recipeFacts(r)}${fits ? "" : " · ⚠️ passt nicht mehr zum Quiz"}</span>
            <span class="more">${isOpen ? "Rezept schließen" : "Rezept ansehen"}</span>
          </button>
        </div>
        <div class="meal-actions">
          <button class="take ${accepted[d] ? "on" : ""}" data-take="${d}" aria-pressed="${!!accepted[d]}">${accepted[d] ? "✓ Ausgewählt" : "Nehmen"}</button>
          ${accepted[d] ? "" : `<button class="other" data-reroll="${d}">${ICONS.shuffle} Anderes</button>`}
          ${heartButton(r)}
        </div>
        ${accepted[d] && shopped[d] === r.id ? `<p class="muted small">Zutaten stehen auf dem Einkaufszettel.</p>` : ""}
        ${isOpen ? recipeBody(r) : ""}
      </article>`;
  }).join("") : "";

  const nDays = 7;
  const nTaken = takenDays().length;
  const nOpen = nDays - nTaken;
  const nShop = daysToShop().length;

  $app.innerHTML = `
    ${banner()}
    <header class="top">
      <div>
        <div class="muted small">Gesund, mit Cheat Day</div>
        <h1>Essen diese Woche</h1>
      </div>
      ${PLUS_BUTTON}
    </header>
    ${quizCard}
    <button class="card book-link" id="openBook">
      <span class="emoji">📖</span>
      <span class="grow"><strong>Rezeptbuch</strong>
        <span class="muted small">${savedRecipes().length ? `${savedRecipes().length} ${savedRecipes().length === 1 ? "Lieblingsgericht" : "Lieblingsgerichte"} gespeichert` : "Tippt auf das Herz, um Gerichte zu speichern"}</span></span>
      <span class="chevron" aria-hidden="true">›</span>
    </button>
    ${mealPlan ? `
      <div class="card progress-card">
        <strong>${nTaken === nDays ? "Eure Woche ist voll 🎉" : `${nTaken} von ${nDays} Tagen ausgewählt`}</strong>
        <div class="progress"><span style="width:${nDays ? Math.round(nTaken / nDays * 100) : 0}%"></span></div>
        <p class="muted small">Nehmt, was euch gefällt. Für den Rest holt ihr neue Vorschläge, bis die Woche voll ist.</p>
      </div>
      ${cheatCard}
      ${planHtml}
      ${nOpen ? `<button class="wide suggest" id="suggestOpen">${ICONS.shuffle} Neue Vorschläge für ${nOpen === 1 ? "den offenen Tag" : `${nOpen} offene Tage`}</button>` : ""}
      <button class="primary wide" id="toShop" ${nShop ? "" : "disabled"}>${nShop
        ? `Zutaten von ${nShop} ${nShop === 1 ? "Gericht" : "Gerichten"} einkaufen`
        : nTaken ? "Alles steht auf dem Einkaufszettel" : "Erst Gerichte auswählen"}</button>
      <button class="ghost" id="newPlan">Ganze Woche neu planen</button>` : `
      <button class="primary wide" id="newPlan">Wochenplan erstellen</button>
      ${profiles().length < 2 ? `<p class="muted small center">Tipp: Wenn ihr beide das Quiz macht, passt der Plan besser.</p>` : ""}`}
    ${tabBar()}`;

  document.getElementById("openBook").onclick = () => { view = "cookbook"; bookTab = savedRecipes().length ? "saved" : "all"; bookStyle = ""; bookQuery = ""; openBookRecipe = null; render(); window.scrollTo(0, 0); };
  document.getElementById("addRecipe").onclick = () => openRecipeForm();
  bindHearts();
  bindRecipeBody();
  document.getElementById("startQuiz")?.addEventListener("click", () => { view = "quiz"; render(); window.scrollTo(0, 0); });
  document.getElementById("cheatDay")?.addEventListener("change", (e) => setCheatDay(e.target.value));
  document.getElementById("newPlan").onclick = () => {
    if (mealPlan && !confirm("Ganze Woche neu planen? Eure Auswahl geht dabei verloren. Der Einkaufszettel bleibt, wie er ist.")) return;
    // Cheat Day am Samstag. Wird erst am Sonntag geplant, dann gleich heute.
    const days = makeWeekPlan(profiles(), mealInfo, currentWeek, isoWeekday() === 7 ? 7 : 6);
    if (!Object.keys(days).length) { errorText = "Mit euren Angaben passt kein Rezept. Vielleicht im Quiz etwas lockerer sein?"; return render(); }
    mealPlan = days;
    markShown(days);
    accepted = {};
    shopped = {};
    seenMeals = new Set();
    openRecipes = new Set();
    render();
    store.saveMealPlan(me.coupleId, currentWeek, { days, accepted, shopped }, true).catch(fail);
    tell("meal-week", "food", "Neuer Essensplan für die ganze Woche");
  };
  document.getElementById("toShop")?.addEventListener("click", () => openFoodShop());
  $app.querySelectorAll(".meal-title, .meal-photo").forEach(b => b.onclick = () => {
    const d = Number(b.dataset.day ?? b.dataset.toggle);
    openRecipes.has(d) ? openRecipes.delete(d) : openRecipes.add(d);
    render();
  });
  $app.querySelectorAll("[data-reroll]").forEach(b => b.onclick = () => suggestMeals([b.dataset.reroll]));
  $app.querySelectorAll("[data-take]").forEach(b => b.onclick = () => {
    const d = b.dataset.take;
    const on = !accepted[d];
    accepted = { ...accepted, [d]: on };
    if (on) rememberMeals({ [mealPlan[d]]: { taken: currentWeek } });
    render();
    store.saveMealPlan(me.coupleId, currentWeek, { accepted: { [d]: on } }).catch(fail);
    tell(`meal-${d}`, "food", on ? "Gericht ausgewählt" : "Gericht wieder abgewählt", mealOn(d));
  });
  document.getElementById("suggestOpen")?.addEventListener("click", () => {
    const first = openDays()[0];
    suggestMeals(openDays());
    $app.querySelector(`[data-meal="${first}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  bindTabBar();
}

function renderQuiz() {
  const mine = foodPrefs[me.memberId] ?? { diet: "alles", likes: [], dislikes: [], allergies: [] };
  const state = (k) => mine.likes.includes(k) ? "like" : mine.dislikes.includes(k) ? "dislike" : "";
  const label = { "": "", like: "👍", dislike: "👎" };
  $app.innerHTML = `
    ${banner()}
    <header class="top"><h1>Was magst du?</h1></header>
    <form id="quizForm">
      <div class="card">
        <strong>So geht's</strong>
        <p class="muted small">Tippe einmal = 👍 mag ich sehr, zweimal = 👎 mag ich nicht, dreimal = egal. Alles ohne Markierung ist okay.</p>
      </div>
      <div class="card">
        <strong>Wie isst du?</strong>
        <div class="radios">
          ${DIETS.map(d => `<label><input type="radio" name="diet" value="${d.id}" ${mine.diet === d.id ? "checked" : ""}> ${esc(d.label)}</label>`).join("")}
        </div>
      </div>
      ${QUIZ_SECTIONS.map(sec => `
        <div class="card">
          <strong>${esc(sec.title)}</strong>
          ${sec.hint ? `<p class="muted small">${esc(sec.hint)}</p>` : ""}
          <div class="chips">
            ${Object.entries(ING).filter(([, v]) => v.quiz === sec.id && !v.alias).map(([k, v]) =>
              `<button type="button" class="chip ${state(k)}" data-k="${k}">${label[state(k)]} ${esc(v.name.replace(/ \(.*\)/, ""))}</button>`).join("")}
          </div>
        </div>`).join("")}
      <div class="card">
        <strong>Allergien & Unverträglichkeiten</strong>
        <div class="radios">
          ${ALLERGIES.map(a => `<label><input type="checkbox" name="allergy" value="${a.id}" ${mine.allergies.includes(a.id) ? "checked" : ""}> ${esc(a.label)}</label>`).join("")}
        </div>
      </div>
      <button class="primary wide">Speichern</button>
      <button type="button" class="ghost" id="cancelQuiz">Abbrechen</button>
    </form>
    ${tabBar()}`;

  $app.querySelectorAll(".chip").forEach(c => c.onclick = () => {
    const next = { "": "like", like: "dislike", dislike: "" }[c.classList.contains("like") ? "like" : c.classList.contains("dislike") ? "dislike" : ""];
    c.classList.remove("like", "dislike");
    if (next) c.classList.add(next);
    c.textContent = `${label[next]} ${ING[c.dataset.k].name.replace(/ \(.*\)/, "")}`.trim();
  });
  document.getElementById("cancelQuiz").onclick = () => { view = "food"; render(); };
  document.getElementById("quizForm").onsubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const prefs = {
      diet: String(f.get("diet") ?? "alles"),
      likes: [...$app.querySelectorAll(".chip.like")].map(c => c.dataset.k),
      dislikes: [...$app.querySelectorAll(".chip.dislike")].map(c => c.dataset.k),
      allergies: f.getAll("allergy").map(String),
      at: Date.now(),
    };
    foodPrefs = { ...foodPrefs, [me.memberId]: prefs };
    view = "food";
    render();
    window.scrollTo(0, 0);
    store.saveFoodPrefs(me.coupleId, me.memberId, prefs).catch(fail);
    tell("food-quiz", "food", "Angaben im Essens-Quiz geändert");
  };
  bindTabBar();
}

/** Zutaten für den Einkauf durchgehen: für ein einzelnes Rezept oder für alles Ausgewählte der Woche. */
function openFoodShop(id = null) {
  shopOnly = id;
  have = {};
  view = "food-shop";
  render();
  window.scrollTo(0, 0);
}

/** Menge eines Eintrags auf dem Zettel, z. B. „Reis – 150 g“. Null, wenn es nicht um diese Zutat geht. */
function listedAmount(text, name) {
  if (text.toLowerCase() === name.toLowerCase()) return { amount: 0, unit: "" };
  if (!text.toLowerCase().startsWith(`${name.toLowerCase()} – `)) return null;
  const m = text.slice(name.length + 3).match(/^([\d.,]+) (.+)$/);
  return m ? { amount: parseFloat(m[1].replace(",", ".")), unit: m[2] } : null;
}

function renderFoodShop() {
  const days = shopOnly ? takenDays().filter(d => mealPlan[d] === shopOnly) : daysToShop();
  const ids = (shopOnly ? [shopOnly] : days.map(d => mealPlan[d])).filter(recipeById);
  const list = shoppingFor(ids, profiles());
  // Steht die Zutat schon offen auf dem Zettel? Dann wird die Menge dort erhöht, aber nur bei gleicher Einheit.
  const onList = (x, all = items) => all.find(i => {
    const old = i.done ? null : listedAmount(i.text, x.name);
    return old && (!old.amount || !x.amount || old.unit === x.unit);
  });
  for (const x of list) if (have[x.key] === undefined) have[x.key] = !!x.pantry;
  const toBuy = list.filter(x => !have[x.key]);
  $app.innerHTML = `
    ${banner()}
    <header class="top"><h1>Zutaten einkaufen</h1></header>
    <p class="muted small">Für ${ids.map(id => esc(recipeById(id).title)).join(", ")}.</p>
    <p class="muted small">Hake ab, was ihr schon zu Hause habt. Der Rest kommt auf euren gemeinsamen Einkaufszettel.</p>
    <ul class="list">
      ${list.map(x => `
        <li class="${have[x.key] ? "done" : ""}">
          <label>
            <input type="checkbox" data-k="${esc(x.key)}" ${have[x.key] ? "checked" : ""}>
            <span class="text">${esc(x.name)}</span>
          </label>
          <span class="muted small">${esc(amountText(x))}${onList(x) ? " · kommt dazu" : x.pantry ? " · Vorrat" : ""}</span>
        </li>`).join("")}
    </ul>
    <p class="muted small">Abgehakt = haben wir schon</p>
    <button class="primary wide" id="addToList" ${ids.length ? "" : "disabled"}>${toBuy.length
      ? `${toBuy.length} ${toBuy.length === 1 ? "Sache" : "Sachen"} auf den Einkaufszettel` : "Fertig, wir haben alles da"}</button>
    <button class="ghost" id="backFood">${shopOnly ? "Nichts übernehmen" : "Zurück zum Plan"}</button>
    ${tabBar()}`;
  $app.querySelectorAll(".list input[type=checkbox]").forEach(cb => cb.onchange = () => {
    have[cb.dataset.k] = cb.checked;
    render();
  });
  document.getElementById("backFood").onclick = () => { view = shopOnly && !days.length ? "cookbook" : "food"; render(); window.scrollTo(0, 0); };
  document.getElementById("addToList").onclick = () => {
    const now = Date.now();
    const changed = new Map();
    let next = items;
    toBuy.forEach((x, n) => {
      const old = onList(x, next);
      const before = old ? listedAmount(old.text, x.name) : { amount: 0, unit: "" };
      const label = amountText({ amount: (x.amount || 0) + before.amount, unit: x.amount ? x.unit : before.unit });
      const text = `${x.name}${label ? ` – ${label}` : ""}`.slice(0, 80);
      const item = old ? { ...old, text } : { id: randomId(12), text, done: false, by: me.name, at: now + n };
      changed.set(item.id, item);
      tell(`item-${item.id}`, "shop", old ? "Menge auf dem Einkaufszettel geändert" : NEW_ITEM, text);
      next = [...next.filter(i => i.id !== item.id), item];
    });
    items = next;
    changed.forEach(it => store.addItem(me.coupleId, it).catch(fail));
    const marks = Object.fromEntries(days.map(d => [d, mealPlan[d]]));
    shopped = { ...shopped, ...marks };
    if (days.length) store.saveMealPlan(me.coupleId, currentWeek, { shopped: marks }).catch(fail);
    view = "shop";
    render();
    window.scrollTo(0, 0);
  };
  bindTabBar();
}

// ------------------------------------------------------------------ Training

function planDay(memberId, wd) {
  const d = plans[memberId]?.days?.[wd];
  return d && (d.title || d.notes) ? d : null;
}

function renderTraining() {
  const p = partner();
  const wd = isoWeekday();
  const people = [{ id: me.memberId, name: me.name, mine: true }, { id: p.id, name: p.name, mine: false }];
  const doneBy = (id) => workouts.some(w => w.memberId === id && w.done);

  const personCard = (x) => {
    const d = planDay(x.id, wd);
    const done = doneBy(x.id);
    const hasPlan = !!plans[x.id];
    return `
      <article class="card training ${done ? "is-done" : ""}">
        <div class="card-head">
          ${avatar(x.name, "sm")}
          <div>
            <h2>${esc(x.name)}${d ? `: ${esc(d.title || "Training")}` : ""}</h2>
            <div class="muted small">${!hasPlan ? "Noch kein Plan eingetragen" : d ? (done ? "✅ Erledigt" : "Steht heute an") : "Ruhetag 😌"}</div>
          </div>
        </div>
        ${d?.notes ? exerciseList(d.notes, x) : ""}
        ${x.mine && d ? `<button class="${done ? "" : "primary"} done-btn" id="toggleDone">${done ? "Doch nicht erledigt" : "✓ Training erledigt"}</button>` : ""}
      </article>`;
  };

  const week = `
    <div class="card week">
      <table>
        <tr><th></th>${WEEKDAYS.map((w, i) => `<th class="${i + 1 === wd ? "today" : ""}">${w}</th>`).join("")}</tr>
        ${people.map(x => `<tr><td>${avatar(x.name, "xs")}</td>${WEEKDAYS.map((_, i) => {
          const d = planDay(x.id, i + 1);
          return `<td class="${i + 1 === wd ? "today" : ""}" title="${esc(d?.title ?? "")}">${d ? "🏋️" : "·"}</td>`;
        }).join("")}</tr>`).join("")}
      </table>
    </div>`;

  $app.innerHTML = `
    ${banner()}
    <header class="top">
      <div>
        <div class="muted small">${WEEKDAY_LONG[wd - 1]}</div>
        <h1>Training heute</h1>
      </div>
    </header>
    ${people.map(personCard).join("")}
    ${planDay(me.memberId, wd) ? `<p class="muted small">Gewichte sind vorsichtige Startwerte. Nach dem Training einfach „Zu leicht“ oder „Zu schwer“ tippen, dann passt die App sie fürs nächste Mal an.</p>` : ""}
    <h2 class="section">Eure Woche</h2>
    ${week}
    ${plans[me.memberId] ? "" : `<p class="muted small">Noch kein Plan? Das Quiz fragt nach deinen Zielen, Stärken und Schwächen und stellt daraus deine Woche zusammen.</p>`}
    <button class="${plans[me.memberId] ? "" : "primary "}wide" id="openTrainQuiz">Trainingsquiz ${plans[me.memberId]?.quiz ? "wiederholen" : "machen"}</button>
    <button class="${plans[me.memberId] ? "primary " : ""}wide" id="editPlan">${plans[me.memberId] ? "Meinen Plan bearbeiten" : "Plan selbst anlegen"}</button>
    ${tabBar()}`;

  document.getElementById("toggleDone")?.addEventListener("click", async () => {
    const done = !doneBy(me.memberId);
    workouts = [...workouts.filter(w => w.memberId !== me.memberId), { day: today, memberId: me.memberId, done }];
    render();
    store.setWorkoutDone(me.coupleId, today, me.memberId, done).catch(fail);
    tell("workout", "training", done ? "Training erledigt" : "Training doch noch offen", planDay(me.memberId, isoWeekday())?.title);
  });
  $app.querySelectorAll(".kg-input").forEach(inp => inp.onchange = () => {
    const v = parseFloat(String(inp.value).replace(",", "."));
    if (!Number.isNaN(v) && v >= 0) setWeight(inp.dataset.ex, Math.round(v * 2) / 2);
  });
  $app.querySelectorAll(".adj").forEach(b => b.onclick = () => {
    const name = b.dataset.ex;
    const current = weightFor({ name }, weights[me.memberId]) ?? 0;
    setWeight(name, adjust(current, name, Number(b.dataset.dir)));
    render();
    const el = $app.querySelector(`.kg-input[data-ex="${CSS.escape(name)}"]`);
    el?.classList.add("bump");
  });
  bindExercisePics();
  document.getElementById("openTrainQuiz").onclick = openTrainQuiz;
  document.getElementById("editPlan").onclick = () => { view = "plan-edit"; render(); window.scrollTo(0, 0); };
  bindTabBar();
}

function exerciseList(notes, person) {
  const w = weights[person.id] ?? {};
  return `<ul class="exercises with-pics">${notes.split("\n").map(l => l.trim()).filter(Boolean).map(line => {
    const ex = parseExercise(line);
    if (!hasWeight(ex, w)) return `<li>${exercisePic(line)}<div>${esc(line)}</div></li>`;
    const kg = weightFor(ex, w);
    if (!person.mine) {
      return `<li>${exercisePic(line)}<div><span class="ex">${esc(line)}</span><span class="kg">${kg === null ? "" : `${fmtKg(kg)} kg`}</span></div></li>`;
    }
    return `
      <li class="weighted">
        ${exercisePic(line)}
        <div>
        <span class="ex">${esc(line)}</span>
        <span class="kg-row">
          <input class="kg-input" type="text" inputmode="decimal" maxlength="6" data-ex="${esc(ex.name)}"
            value="${fmtKg(kg)}" placeholder="–" aria-label="Gewicht ${esc(ex.name)}"> kg
          <button class="adj" data-ex="${esc(ex.name)}" data-dir="1" title="War zu leicht, nächstes Mal mehr">Zu leicht</button>
          <button class="adj" data-ex="${esc(ex.name)}" data-dir="-1" title="War zu schwer, nächstes Mal weniger">Zu schwer</button>
        </span>
        </div>
      </li>`;
  }).join("")}</ul>`;
}

/** Kleines Bild links neben der Übung. Antippen zeigt es groß. */
function exercisePic(line) {
  const img = exerciseImage(line);
  if (!img) return `<span class="ex-pic none"></span>`;
  return `<button class="ex-pic" data-pic="${esc(line)}" aria-label="Bild zu ${esc(img.title ?? parseExercise(line).name)}">
    <img src="${img.thumb}" alt="" width="56" height="56" loading="lazy"></button>`;
}

function bindExercisePics() {
  $app.querySelectorAll("[data-pic]").forEach(b => b.onclick = () => showExercise(b.dataset.pic));
}

// Liegt außerhalb von $app, damit ein Update vom anderen Handy das Bild nicht schließt.
function showExercise(line) {
  const img = exerciseImage(line);
  if (!img) return;
  document.getElementById("exSheet")?.remove();
  const sheet = document.createElement("dialog");
  sheet.id = "exSheet";
  sheet.className = "sheet";
  const captions = img.files.length > 1 ? ["Start", "Endposition"] : [""];
  sheet.innerHTML = `
    <h2 tabindex="-1" autofocus>${esc(img.title ?? parseExercise(line).name)}</h2>
    <div class="ex-big">${img.files.map((f, i) => `
      <figure><img src="${f}" alt="${captions[i]}" width="400" height="400">${captions[i] ? `<figcaption class="muted small">${captions[i]}</figcaption>` : ""}</figure>`).join("")}
    </div>
    <p class="small ex-muscles"><span class="works">${img.verb}: ${esc(img.works)}</span>${img.helps ? `<span class="helps">Hilft mit: ${esc(img.helps)}</span>` : ""}</p>
    ${img.note ? `<p class="small">${esc(img.note)}</p>` : ""}
    <button class="primary wide" id="closeSheet">Fertig</button>`;
  document.body.append(sheet);
  sheet.onclose = () => sheet.remove();
  sheet.onclick = (e) => { if (e.target === sheet) sheet.close(); };   // Tippen neben das Blatt
  sheet.querySelector("#closeSheet").onclick = () => sheet.close();
  sheet.showModal();
}

function setWeight(name, kg) {
  const mine = { ...(weights[me.memberId] ?? {}), [name]: kg };
  weights = { ...weights, [me.memberId]: mine };
  store.saveWeights(me.coupleId, me.memberId, mine).catch(fail);
  tell(`weight-${name}`, "training", "Neues Gewicht beim Training", `${name} ${fmtKg(kg)} kg`);
}

// Passt ein Einsteigerplan zu den eingestellten Tagen? Geänderte Übungen
// innerhalb eines Tages zählen nicht, nur welches Training an welchem Tag liegt.
function matchingTemplate(ids) {
  return TEMPLATES.find(t => ids.every((id, i) => id === workoutIdFor(t.days[i + 1] ?? {})))?.id;
}

function renderPlanEditor(days = plans[me.memberId]?.days ?? {}, justPicked = false) {
  $app.innerHTML = `
    ${banner()}
    <header class="top"><h1>Mein Plan</h1></header>
    <div class="card">
      <strong>Plan aus dem Trainingsquiz</strong>
      <div class="templates">
        <button type="button" class="template" id="quizPlan" aria-pressed="false"><b>${plans[me.memberId]?.quiz ? "Quiz wiederholen" : "Quiz machen"}</b><span class="muted small">Ziele, Stärken und Schwächen beantworten, dann bekommst du einen eigenen Plan.</span></button>
      </div>
    </div>
    <div class="card">
      <strong>Einsteigerplan übernehmen</strong>
      <p class="muted small">Füllt die Tage unten aus. Danach kannst du alles anpassen. ${TEMPLATE_NOTE}</p>
      <div class="templates">
        ${TEMPLATES.map(t => `<button type="button" class="template" data-id="${t.id}" aria-pressed="false"><b>${esc(t.name)}</b><span class="muted small">${esc(t.info)}</span></button>`).join("")}
      </div>
      <p class="template-ok hidden" role="status">Unten eingetragen. Zum Schluss noch auf „Speichern“ tippen.</p>
    </div>
    <form id="planForm">
      ${WEEKDAY_LONG.map((name, i) => {
        const d = days[i + 1] ?? {};
        const sel = workoutIdFor(d);
        return `
          <div class="card day" data-day="${i + 1}">
            <label class="muted small" for="s${i + 1}">${name}</label>
            <select id="s${i + 1}" name="s${i + 1}" class="workout-select">
              <option value="rest" ${sel === "rest" ? "selected" : ""}>😌 Ruhetag</option>
              ${WORKOUTS.map(w => `<option value="${w.id}" ${sel === w.id ? "selected" : ""}>🏋️ ${esc(w.title)}</option>`).join("")}
              <option value="custom" ${sel === "custom" ? "selected" : ""}>✏️ Eigenes Training</option>
            </select>
            <input name="t${i + 1}" class="${sel === "custom" ? "" : "hidden"}" placeholder="Name, z. B. Yoga" value="${esc(sel === "custom" ? d.title ?? "" : "")}" maxlength="40">
            <textarea name="n${i + 1}" class="${sel === "rest" ? "hidden" : ""}" rows="${d.notes ? Math.min(8, d.notes.split("\n").length + 1) : 3}" placeholder="Übungen, eine pro Zeile (z. B. Beinpresse 3×12)" maxlength="1000">${esc(d.notes ?? "")}</textarea>
          </div>`;
      }).join("")}
      <button class="primary wide">Speichern</button>
      <button type="button" class="ghost" id="cancelPlan">Abbrechen</button>
    </form>
    ${tabBar()}`;

  const markTemplate = (picked) => {
    const active = matchingTemplate([...$app.querySelectorAll(".workout-select")].map(s => s.value));
    $app.querySelectorAll(".template[data-id]").forEach(b => {
      b.classList.toggle("on", b.dataset.id === active);
      b.setAttribute("aria-pressed", String(b.dataset.id === active));
    });
    $app.querySelector(".template-ok").classList.toggle("hidden", !(picked && active));
  };
  markTemplate(justPicked);
  document.getElementById("quizPlan").onclick = openTrainQuiz;
  $app.querySelectorAll(".template[data-id]").forEach(b => b.onclick = () => {
    const t = TEMPLATES.find(x => x.id === b.dataset.id);
    renderPlanEditor(t.days, true);
  });
  $app.querySelectorAll(".workout-select").forEach(sel => sel.onchange = () => {
    const card = sel.closest(".day");
    const i = card.dataset.day;
    const title = card.querySelector(`[name=t${i}]`);
    const notes = card.querySelector(`[name=n${i}]`);
    const w = WORKOUTS.find(x => x.id === sel.value);
    title.classList.toggle("hidden", sel.value !== "custom");
    notes.classList.toggle("hidden", sel.value === "rest");
    if (w) { notes.value = w.notes; notes.rows = Math.min(8, w.notes.split("\n").length + 1); }
    if (sel.value === "custom") { title.focus(); }
    markTemplate(false);
  });
  document.getElementById("cancelPlan").onclick = () => { view = "training"; render(); };
  document.getElementById("planForm").onsubmit = async (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const out = {};
    for (let i = 1; i <= 7; i++) {
      const sel = String(f.get(`s${i}`) ?? "rest");
      if (sel === "rest") continue;
      const w = WORKOUTS.find(x => x.id === sel);
      const notes = String(f.get(`n${i}`) ?? "").trim();
      const title = w ? w.title : (String(f.get(`t${i}`) ?? "").trim() || "Training");
      out[i] = { title, notes };
    }
    const quiz = plans[me.memberId]?.quiz;
    const plan = quiz ? { days: out, quiz } : { days: out };
    plans = { ...plans, [me.memberId]: plan };
    view = "training";
    render();
    window.scrollTo(0, 0);
    store.savePlan(me.coupleId, me.memberId, plan).catch(fail);
    tell("plan", "training", "Eigenen Trainingsplan geändert");
  };
  bindTabBar();
}

// ------------------------------------------------------------------ Trainingsquiz

let trainAnswers = null;   // Antworten, solange der neue Plan noch nicht übernommen ist

function openTrainQuiz() {
  trainAnswers = null;
  view = "plan-quiz";
  render();
  window.scrollTo(0, 0);
}

function renderTrainQuiz() {
  const a = { ...DEFAULT_ANSWERS, ...(trainAnswers ?? plans[me.memberId]?.quiz ?? {}) };
  const state = (id) => a.strong.includes(id) ? "strong" : a.weak.includes(id) ? "weak" : "";
  const mark = { "": "", strong: "💪", weak: "🎯" };
  const chip = (group, id, label, on) =>
    `<button type="button" class="chip ${on ? "on" : ""}" data-group="${group}" data-id="${id}" aria-pressed="${on}">${esc(label)}</button>`;
  $app.innerHTML = `
    ${banner()}
    <header class="top"><h1>Trainingsquiz</h1></header>
    <form id="trainQuiz">
      <div class="card">
        <strong>Was ist dein Ziel?</strong>
        <p class="muted small">Wähle bis zu zwei. Das erste zählt am meisten.</p>
        <div class="chips">${GOALS.map(g => chip("goals", g.id, `${g.emoji} ${g.label}`, a.goals.includes(g.id))).join("")}</div>
      </div>
      <div class="card">
        <strong>Stärken und Schwächen</strong>
        <p class="muted small">Einmal tippen = 💪 kann ich gut, zweimal = 🎯 daran will ich arbeiten, dreimal = neutral.</p>
        <div class="chips">${AREAS.map(x =>
          `<button type="button" class="chip area ${state(x.id)}" data-id="${x.id}">${mark[state(x.id)]} ${esc(x.label)}</button>`).join("")}</div>
      </div>
      <div class="card">
        <strong>Wie viel Erfahrung hast du im Studio?</strong>
        <div class="chips">${LEVELS.map(x => chip("level", x.id, x.label, a.level === x.id)).join("")}</div>
      </div>
      <div class="card">
        <strong>Wie oft pro Woche?</strong>
        <p class="muted small">Zum Einstieg reichen 2 bis 3 Tage.</p>
        <div class="chips">${COUNTS.map(n => chip("count", n, `${n}×`, a.count === n)).join("")}</div>
      </div>
      <div class="card">
        <strong>Welche Tage passen dir?</strong>
        <p class="muted small">Ohne Auswahl verteilt die App die Tage selbst.</p>
        <div class="chips">${WEEKDAYS.map((w, i) => chip("days", i + 1, w, a.days.includes(i + 1))).join("")}</div>
      </div>
      <div class="card">
        <strong>Wie lange pro Training?</strong>
        <div class="chips">${TIMES.map(n => chip("time", n, `${n} Min.`, a.time === n)).join("")}</div>
      </div>
      <div class="card">
        <strong>Musst du etwas schonen?</strong>
        <p class="muted small">Übungen, die das stark belasten, lässt der Plan weg. Bei Schmerzen bitte vorher ärztlich abklären.</p>
        <div class="chips">${SPARE.map(x => chip("spare", x.id, x.label, a.spare.includes(x.id))).join("")}</div>
      </div>
      <button class="primary wide">Meinen Plan erstellen</button>
      <button type="button" class="ghost" id="cancelTrainQuiz">Abbrechen</button>
    </form>
    ${tabBar()}`;

  const max = { goals: 2 };
  const single = ["level", "count", "time"];
  const picked = { goals: [...a.goals] };   // Reihenfolge der Ziele merken
  const setOn = (c, on) => { c.classList.toggle("on", on); c.setAttribute("aria-pressed", String(on)); };
  $app.querySelectorAll(".chip[data-group]").forEach(c => c.onclick = () => {
    const g = c.dataset.group;
    const all = [...$app.querySelectorAll(`.chip[data-group="${g}"]`)];
    if (single.includes(g)) return all.forEach(x => setOn(x, x === c));
    const on = !c.classList.contains("on");
    setOn(c, on);
    if (!max[g]) return;
    picked[g] = on ? [...picked[g], c.dataset.id] : picked[g].filter(id => id !== c.dataset.id);
    if (picked[g].length > max[g]) picked[g].splice(1, 1);   // das zuletzt gewählte Zweitziel ersetzen
    all.forEach(x => setOn(x, picked[g].includes(x.dataset.id)));
  });
  $app.querySelectorAll(".chip.area").forEach(c => c.onclick = () => {
    const next = c.classList.contains("strong") ? "weak" : c.classList.contains("weak") ? "" : "strong";
    c.classList.remove("strong", "weak");
    if (next) c.classList.add(next);
    c.textContent = `${mark[next]} ${AREAS.find(x => x.id === c.dataset.id).label}`.trim();
  });
  document.getElementById("cancelTrainQuiz").onclick = () => { view = "training"; render(); window.scrollTo(0, 0); };
  document.getElementById("trainQuiz").onsubmit = (e) => {
    e.preventDefault();
    const on = (g) => [...$app.querySelectorAll(`.chip.on[data-group="${g}"]`)].map(c => c.dataset.id);
    const areas = (cls) => [...$app.querySelectorAll(`.chip.area.${cls}`)].map(c => c.dataset.id);
    trainAnswers = {
      goals: picked.goals, strong: areas("strong"), weak: areas("weak"), level: on("level")[0],
      count: Number(on("count")[0]), days: on("days").map(Number), time: Number(on("time")[0]), spare: on("spare"),
    };
    view = "plan-result";
    render();
    window.scrollTo(0, 0);
  };
  bindTabBar();
}

function renderPlanResult() {
  const plan = buildPlan(trainAnswers);
  $app.innerHTML = `
    ${banner()}
    <header class="top"><h1>Dein Plan</h1></header>
    <div class="card">
      <strong>${Object.keys(plan.days).length}× pro Woche, bis zu ${plan.minutes} Minuten</strong>
      <ul class="why">${plan.why.map(w => `<li>${esc(w)}</li>`).join("")}</ul>
    </div>
    ${Object.entries(plan.days).map(([d, x]) => `
      <div class="card">
        <div class="muted small">${WEEKDAY_LONG[d - 1]}</div>
        <strong>${esc(x.title)}</strong>
        <ul class="exercises with-pics">${x.notes.split("\n").map(l => `<li>${exercisePic(l)}<div>${esc(l)}</div></li>`).join("")}</ul>
      </div>`).join("")}
    <p class="muted small">${TEMPLATE_NOTE} Nach etwa 8 Wochen lohnt es sich, das Quiz zu wiederholen.</p>
    <button class="primary wide" id="takePlan">Diesen Plan übernehmen</button>
    ${plans[me.memberId] ? `<p class="muted small center">Ersetzt deinen bisherigen Plan.</p>` : ""}
    <button class="ghost" id="changeAnswers">Antworten ändern</button>
    ${tabBar()}`;
  bindExercisePics();
  document.getElementById("changeAnswers").onclick = () => { view = "plan-quiz"; render(); window.scrollTo(0, 0); };
  document.getElementById("takePlan").onclick = () => {
    const next = { days: plan.days, quiz: trainAnswers };
    plans = { ...plans, [me.memberId]: next };
    trainAnswers = null;
    view = "training";
    render();
    window.scrollTo(0, 0);
    store.savePlan(me.coupleId, me.memberId, next).catch(fail);
    tell("plan", "training", "Neuer Trainingsplan aus dem Trainingsquiz");
  };
  bindTabBar();
}

function tasteCard() {
  const entries = Object.entries(prefs.catScore ?? {}).sort((a, b) => b[1] - a[1]);
  if (!entries.length) {
    return `<div class="card"><strong>Das mögt ihr</strong>
      <p class="muted small">Stimmt ein paar Tage ab, dann lernt die App, was euch gefällt, und schlägt mehr davon vor.</p></div>`;
  }
  const max = Math.max(...entries.map(([, v]) => Math.abs(v)), 1);
  return `<div class="card"><strong>Das mögt ihr</strong>
    <p class="muted small">Gelernt aus ${prefs.votes} Stimmen. Beliebtes kommt öfter, Unbeliebtes seltener.</p>
    ${entries.map(([c, v]) => `
      <div class="taste">
        <span>${esc(c)}</span>
        <span class="bar"><span class="${v >= 0 ? "pos" : "neg"}" style="width:${Math.round(Math.abs(v) / max * 100)}%"></span></span>
        <span class="muted small">${v > 0 ? "👍" : v < 0 ? "👎" : "·"}</span>
      </div>`).join("")}
  </div>`;
}

function renderSettings() {
  const p = partner();
  $app.innerHTML = `
    ${banner()}
    <section>
      <h1>Mehr</h1>
      <div class="card">
        <div class="who">${avatar(me.name, "sm")} Ich: <strong>${esc(me.name)}</strong></div>
        <div class="who">${p ? avatar(p.name, "sm") : ""} Partner: <strong>${esc(p?.name ?? "noch nicht verbunden")}</strong></div>
      </div>
      <div class="card">
        <strong id="updateTitle">${updateReady ? UPDATE_TITLE : "App aktualisieren"}</strong>
        <p class="muted small">Lädt die App neu und holt die neueste Version. Eure Verbindung und alle Daten bleiben erhalten.</p>
        <button id="refreshApp" class="soft">Jetzt aktualisieren</button>
        <p id="refreshNote" class="muted small" role="status">${justRefreshed ? `✓ Aktualisiert um ${loadedAt} Uhr` : ""}</p>
        <p id="version" class="muted small"></p>
      </div>
      ${locationCard()}
      ${pushCard()}
      <div class="card">
        <strong>Einkaufszettel mit Siri</strong>
        <p class="muted small">„Hey Siri, ${siri.SHORTCUT_NAME}“ sagen, Siri fragt „Was fehlt?“, du antwortest zum Beispiel „Klopapier“, und es steht auf eurem Zettel.</p>
        <button id="openSiri" class="soft">${loadSiriStep() ? "Weiter einrichten" : "Schritt für Schritt einrichten"}</button>
      </div>
      ${tasteCard()}
      <div class="card">
        <strong>Auf den Home-Bildschirm legen</strong>
        <p class="muted small">In Safari unten auf <b>Teilen</b> tippen, dann <b>„Zum Home-Bildschirm“</b>. Danach öffnet sich die App wie eine normale App und bleibt verbunden.</p>
      </div>
      <div class="card">
        <strong>Verbindung wiederherstellen</strong>
        <p class="muted small">Fragt die App auf einem Handy wieder nach dem Namen? Dann dort den passenden Link einfügen. Es bleibt dieselbe Verbindung, mit allen Daten. Die Links nur untereinander teilen.</p>
        <button id="copyMine" class="soft">Meinen Link kopieren</button>
        <button id="copyTheirs" class="soft">Link für ${esc(p.name)} kopieren</button>
      </div>
      <button id="unpair" class="danger">Verbindung trennen</button>
    </section>
    ${tabBar()}`;
  bindTabBar();
  document.getElementById("locToggle").onchange = (e) => setSharing(e.target.checked);
  document.getElementById("pushToggle")?.addEventListener("change", (e) => setPushOptions({ days: e.target.checked ? mitteilungen.DEFAULT_DAYS : 0 }));
  document.getElementById("changesToggle")?.addEventListener("change", (e) => setPushOptions({ changes: e.target.checked }));
  $app.querySelectorAll("[data-step]").forEach(b => b.onclick = () => setPushOptions({ days: pushOptions().days + Number(b.dataset.step) }));
  document.getElementById("refreshApp").onclick = refreshApp;
  showVersion();
  document.getElementById("openSiri").onclick = () => openSiriStep(loadSiriStep() ?? 0);
  document.getElementById("copyMine").onclick = (e) => copyLink(e.target, restoreUrl(me));
  document.getElementById("copyTheirs").onclick = (e) =>
    copyLink(e.target, restoreUrl({ coupleId: me.coupleId, memberId: p.id, name: p.name }));
  document.getElementById("unpair").onclick = () => {
    if (!confirm("Wirklich trennen? Ihr müsst euch danach neu verbinden.")) return;
    if (sharingLocation) setSharing(false);
    if (pushOn()) setPush(null);
    endCouple();
  };
}

// Vom Home-Bildschirm aus hat die App keinen Neu-laden-Knopf, deshalb gibt es einen unter „Mehr“.
// Die Identität steht in der Adresse und im Speicher und übersteht das Neuladen.
const REFRESHED_KEY = "paar-aktualisiert";
const justRefreshed = sessionStorage.getItem(REFRESHED_KEY) === "1";
sessionStorage.removeItem(REFRESHED_KEY);
// Nach einem Update von selbst: wieder dort weitermachen, wo man war.
const VIEW_KEY = "paar-ansicht";
const resumeView = sessionStorage.getItem(VIEW_KEY);
sessionStorage.removeItem(VIEW_KEY);
const loadedAt = new Date().toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });

const wait = (ms) => new Promise(done => setTimeout(done, ms));

// Holt einen neuen Service Worker und wartet, bis er übernommen hat. Ohne Netz: Fehler.
async function updateWorker() {
  const reg = await navigator.serviceWorker?.getRegistration();
  if (!reg) return;
  await reg.update();
  const worker = reg.installing ?? reg.waiting;
  if (!worker) return;
  await new Promise(done => {
    const check = () => { if (["activated", "redundant"].includes(worker.state)) done(); };
    worker.addEventListener("statechange", check);
    check();
  });
}

async function refreshApp() {
  // Die Seite kann währenddessen neu gezeichnet werden, deshalb jedes Mal frisch suchen.
  const show = (busy, note) => {
    const button = document.getElementById("refreshApp");
    if (!button) return;
    button.disabled = busy;
    button.textContent = busy ? "Wird aktualisiert …" : "Jetzt aktualisieren";
    document.getElementById("refreshNote").textContent = note;
  };
  show(true, "");
  try {
    await Promise.race([updateWorker(), wait(10000)]);
  } catch (err) {
    console.error(err);
    show(false, "Das hat nicht geklappt. Bist du online?");
    return;
  }
  sessionStorage.setItem(REFRESHED_KEY, "1");
  location.reload();
}

// Updates von selbst holen. Beim Neustart lädt die App immer die neueste Version. Meist holt das
// iPhone sie aber nur aus dem Hintergrund zurück, dann läuft noch die alte. Deshalb wird beim
// Zurückkehren die Versionsnummer in sw.js mit der vom Laden der Seite verglichen.
const UPDATE_DOT = `<b class="dot" role="img" aria-label="Neue Version verfügbar"></b>`;
const UPDATE_TITLE = "Neue Version verfügbar";
const UPDATE_CHECK_MS = 15 * 60 * 1000;
// Hier geht beim Neuladen nichts verloren. Quiz, Planeditor, Rezept- und Wunschformular und Siri-Anleitung fehlen absichtlich.
const RELOAD_VIEWS = ["today", "week", "wishes", "food", "cookbook", "shop", "shop-edit", "training", "settings"];
let touchedAt = 0;

async function latestVersion() {
  try {
    const res = await fetch("sw.js", { cache: "no-store" });
    return res.ok ? /CACHE = "(.+?)"/.exec(await res.text())?.[1] ?? null : null;
  } catch { return null; }   // ohne Netz: nächstes Mal
}

const loadedVersion = store.isLocal ? null : latestVersion();

function canReload() {
  const typing = [...$app.querySelectorAll("input, textarea")]
    .some(el => el === document.activeElement || (!["checkbox", "radio"].includes(el.type) && el.value !== el.defaultValue));
  return me.coupleId && loadedCouple === me.coupleId && partner() && RELOAD_VIEWS.includes(view) && !typing && !dragging && !store.pending;
}

/** Die Version, mit der diese Seite geladen wurde. Null, wenn sie (auch teilweise) offline startete. */
async function runningVersion() {
  const atStart = await loadedVersion;
  return globalThis.loadedFromCache ? null : atStart;
}

async function showVersion() {
  const number = /\d+$/.exec(await runningVersion() ?? "")?.[0];
  const el = document.getElementById("version");
  if (el) el.textContent = number ? `Version ${number}` : "Version unbekannt (offline gestartet)";
}

/** opened: Die App kam gerade nach vorn. Nur dann, und nur vor dem ersten Antippen, lädt sie von selbst neu. */
async function checkForUpdate(opened) {
  const since = Date.now();
  const [loaded, latest] = await Promise.all([runningVersion(), latestVersion()]);
  if (!latest || loaded === latest) return;
  if (opened && touchedAt < since && document.visibilityState === "visible" && canReload()) {
    sessionStorage.setItem(VIEW_KEY, view);
    location.reload();
    return;
  }
  if (!loaded) return;   // unbekannt, also nichts behaupten
  updateReady = true;
  // Nur ergänzen statt neu zeichnen, damit keine Eingabe verloren geht.
  const tab = $app.querySelector('.tabbar [data-view="settings"]');
  if (tab && !tab.querySelector(".dot")) tab.insertAdjacentHTML("beforeend", UPDATE_DOT);
  const title = document.getElementById("updateTitle");
  if (title) title.textContent = UPDATE_TITLE;
}

// Anleitung für den Siri-Kurzbefehl: ein Schritt pro Seite. Der Stand wird gemerkt, weil man
// ständig zwischen den Apps wechselt und das iPhone diese hier dabei neu laden kann.
const SIRI_KEY = "paar-siri-schritt";
const SIRI_KEEP_MS = 60 * 60 * 1000;
let siriStep = 0;
let siriArrived = null;        // letzter Eintrag, der während der Anleitung per Siri ankam

function loadSiriStep() {
  const saved = JSON.parse(idStore.getItem(SIRI_KEY) ?? "null");
  return saved && Date.now() - saved.at < SIRI_KEEP_MS && siriGuide[saved.step] ? saved.step : null;
}

function openSiriStep(step) {
  siriStep = step;
  view = "siri";
  idStore.setItem(SIRI_KEY, JSON.stringify({ step, at: Date.now() }));
  renderSiri();
  window.scrollTo(0, 0);
}

function closeSiri(to) {
  idStore.removeItem(SIRI_KEY);
  siriArrived = null;
  view = to;
  render();
  window.scrollTo(0, 0);
}

function siriResult() {
  if (!siriArrived) return `<p class="siri-wait muted">Warte auf deinen ersten Eintrag …</p>`;
  if (siri.isPlaceholder(siriArrived)) {
    return `<p class="siri-bad"><b>Fast!</b> Angekommen ist nur das Wort ${siri.PLACEHOLDER}. Deine Antwort fehlt noch im Text.</p>
      <button type="button" class="soft" id="siriFix">Zeig mir den Schritt</button>`;
  }
  return `<p class="siri-ok"><b>✓ Es klappt!</b> „${esc(siri.tidySpoken(siriArrived).text)}“ steht auf eurem Zettel.</p>`;
}

function showSiriResult() {
  const el = document.getElementById("siriResult");
  if (!el) return;
  el.innerHTML = siriResult();
  document.getElementById("siriFix")?.addEventListener("click", () => {
    store.deleteItem(me.coupleId, siriArrived.id).catch(console.error);   // „HIER“ will niemand kaufen
    siriArrived = null;
    openSiriStep(siriGuide.findIndex(g => g.title === "Deine Antwort einsetzen"));
  });
}

function renderSiri() {
  const g = siriGuide[siriStep];
  const last = siriStep === siriGuide.length - 1;
  // Der Knopf steht direkt beim ersten Punkt, zu dem er gehört.
  const button = g.copy ? `<button type="button" class="soft copy" data-copy="${g.copy[0]}">${g.copy[1]}</button>`
    : g.open ? `<a class="button soft copy" href="shortcuts://create-shortcut">Kurzbefehle öffnen</a>` : "";
  $app.innerHTML = `
    ${banner()}
    <div class="guide-head">
      <span class="muted small">Siri einrichten · Schritt ${siriStep + 1} von ${siriGuide.length}</span>
      <button type="button" class="guide-close" id="siriClose">Schließen</button>
    </div>
    <div class="guide-progress"><span style="width:${(siriStep + 1) / siriGuide.length * 100}%"></span></div>
    <h1 class="guide-title">${g.title}</h1>
    ${g.image}
    <div class="card">
      <ol class="steps" id="siriSteps">${g.steps.map((t, i) => `<li><span>${t}</span>${i ? "" : button}</li>`).join("")}</ol>
      ${g.test ? `<div id="siriResult" aria-live="polite"></div>` : ""}
    </div>
    ${g.tip ? `<p class="tip">${g.tip}</p>` : ""}
    <div class="guide-nav">
      <button type="button" id="siriBack" ${siriStep ? "" : "disabled"}>Zurück</button>
      <button type="button" class="primary" id="siriNext">${last ? "Zum Einkaufszettel" : "Weiter"}</button>
    </div>
    ${siriStep === 0 ? `<p class="muted small center">Die Bilder sind nachgezeichnet. Je nach iOS-Version sieht es bei dir etwas anders aus.</p>` : ""}
    ${tabBar()}`;
  const values = { text: siri.shortcutText(me.name), url: siri.shortcutUrl(me.coupleId) };
  $app.querySelectorAll("[data-copy]").forEach(b => b.onclick = async () => {
    const label = b.textContent;
    try {
      await navigator.clipboard.writeText(values[b.dataset.copy]);
      b.textContent = "Kopiert ✓";
      setTimeout(() => { b.textContent = label; }, 2000);
    } catch {
      // Kopieren nicht erlaubt: Text zum Markieren anzeigen.
      const box = document.createElement("textarea");
      box.readOnly = true;
      box.rows = 4;
      box.value = values[b.dataset.copy];
      b.replaceWith(box);
      box.select();
    }
  });
  if (g.test) showSiriResult();
  document.getElementById("siriBack").onclick = () => openSiriStep(siriStep - 1);
  document.getElementById("siriNext").onclick = () => last ? closeSiri("shop") : openSiriStep(siriStep + 1);
  document.getElementById("siriClose").onclick = () => closeSiri("settings");
  bindTabBar();
}

// ------------------------------------------------------------------ Aktionen

async function vote(suggestionId, value) {
  // Wie du gestimmt hast, bleibt geheim, bis die andere Person auch abgestimmt hat.
  const theirs = votes.find(x => x.suggestionId === suggestionId && x.memberId !== me.memberId);
  tell(`vote-${suggestionId}`, "today", !theirs ? "Hat abgestimmt, jetzt fehlst noch du" : !value ? "Nein zu" : theirs.value === 1 ? "Match 🎉" : "Ja zu",
    currentIdeas().find(s => s.id === suggestionId)?.title);
  const v = { day: today, suggestionId, memberId: me.memberId, name: me.name, value };
  votes = [...votes.filter(x => !(x.suggestionId === suggestionId && x.memberId === me.memberId)), v];
  render();
  try {
    await store.setVote(me.coupleId, v);
    errorText = "";
  } catch (err) {
    console.error(err);
    errorText = "Stimme konnte nicht gespeichert werden. Bist du online?";
    render();
  }
}

async function reshuffle() {
  // Matches bleiben im Wochenplan. Nachfragen nur, wenn eine Stimme noch auf die andere wartet.
  const waiting = currentIdeas().some(s => votes.filter(v => v.suggestionId === s.id).length === 1);
  if (waiting && !confirm("Neue Vorschläge holen? Ihr habt noch nicht beide über alles abgestimmt. In den Wochenplan kommt nur, wozu ihr beide Ja gesagt habt.")) return;
  const next = (shuffles[today] ?? 0) + 1;
  shuffles = { ...shuffles, [today]: next };
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
  try {
    tell("shuffle", "today", "Neue Vorschläge für heute geholt");
    await store.setShuffle(me.coupleId, today, next);
  } catch (err) { fail(err); }
}

function stop() {
  unsub.forEach(u => u());
  unsub = [];
  stopGeo?.();
  stopGeo = null;
}

// Verbindung auf diesem Handy beenden. Der Name bleibt, danach kann man neu koppeln.
function endCouple() {
  changes.flush();
  stop();
  idStore.setItem(ENDED_KEY, JSON.stringify([...new Set([...endedCouples(), me.coupleId])]));
  me = { name: me.name, memberId: me.memberId };
  idStore.setItem(KEY, JSON.stringify(me));
  history.replaceState(null, "", location.pathname);
  setManifest(null);
  members = null;
  votes = [];
  pastVotes = [];
  activities = {};
  push = {};
  pushNote = "";
  items = [];
  shopping = NO_SHOPPING;
  showOwn({});
  wishes = {};
  wishTab = "mine";
  photoData.clear();
  globalThis.caches?.delete(PHOTO_CACHE).catch(() => {});
  view = "today";
  render();
}

function start() {
  stop();
  today = dayKey();
  const coupleId = me.coupleId;
  if (loadedCouple !== coupleId) render();
  let gone;
  unsub.push(store.watchCouple(coupleId, (c) => {
    clearTimeout(gone);
    if (c === null) {
      // Das Paar gibt es nicht, zum Beispiel weil es noch aus dem Testmodus stammt.
      // Kurz warten, damit ein einzelner Aussetzer niemanden trennt.
      gone = setTimeout(() => {
        if (me.coupleId !== coupleId) return;
        errorText = "Diese Verbindung gibt es nicht mehr. Erstelle einmal einen neuen QR-Code.";
        endCouple();
      }, 1500);
      return;
    }
    loadedCouple = coupleId;
    if (errorText === OFFLINE) errorText = "";
    members = c.members;
    shuffles = c.shuffles ?? {};
    activities = c.activities ?? {};
    push = c.push ?? {};
    shopping = { ...NO_SHOPPING, ...c.shopping };
    render();
  }, () => {
    errorText = OFFLINE;
    render();
  }));
  unsub.push(store.watchVotes(me.coupleId, today, (list) => {
    votes = list;
    render();
  }));
  unsub.push(store.watchHistory(me.coupleId, today, (list) => {
    pastVotes = list;
    prefs = learnPreferences(list);
    render();
  }));
  unsub.push(store.watchPlans(me.coupleId, (p) => { plans = p; render(); }));
  unsub.push(store.watchWorkouts(me.coupleId, today, (w) => { workouts = w; render(); }));
  currentWeek = weekKey();
  unsub.push(store.watchFoodPrefs(me.coupleId, (fp) => { foodPrefs = fp; render(); }));
  unsub.push(store.watchMealPlan(me.coupleId, currentWeek, (plan) => {
    mealPlan = plan?.days ?? null;
    accepted = plan?.accepted ?? {};
    shopped = plan?.shopped ?? {};
    render();
  }));
  unsub.push(store.watchMealInfo(me.coupleId, (r) => { mealInfo = r; render(); }));
  unsub.push(store.watchOwnRecipes(me.coupleId, (r) => { showOwn(r); render(); }));
  unsub.push(store.watchWishes(me.coupleId, (w) => { wishes = w; render(); }));
  unsub.push(store.watchWeights(me.coupleId, (w) => {
    weights = w;
    // Nicht neu zeichnen, während jemand gerade ein Gewicht eintippt.
    if (!document.activeElement?.classList?.contains("kg-input")) render();
  }));
  unsub.push(store.watchLocations(me.coupleId, (locs) => {
    locations = locs;
    refreshDistance();
  }));
  loadSharing();
  if (sharingLocation) startLocation();
  unsub.push(store.watchItems(me.coupleId, (list) => {
    items = list.map(i => {
      if (!siri.isSpoken(i)) return i;
      siriArrived = i;
      const patch = siri.tidySpoken(i);
      store.completeItem(me.coupleId, i.id, patch).catch(console.error);
      if (i.by === me.name && !siri.isPlaceholder(i)) tell(`item-${i.id}`, "shop", NEW_ITEM, patch.text);
      return { ...i, ...patch };
    });
    render();
    if (view === "siri") showSiriResult();
  }));
}

setInterval(refreshDistance, 60 * 1000);

// Beim Verlassen sofort melden: Im Hintergrund hält das iPhone die App nach wenigen Sekunden an.
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") changes.flush(); });
window.addEventListener("pagehide", () => changes.flush());
window.addEventListener("online", () => changes.flush());

// Neuer Tag, während die App offen ist? Beim Zurückkehren neu laden.
document.addEventListener("visibilitychange", () => {
  if (!me.coupleId) return;
  if (document.visibilityState === "visible") {
    if (dayKey() !== today || weekKey() !== currentWeek) start();
    else if (sharingLocation && !stopGeo) startLocation();
  } else {
    stopGeo?.();          // im Hintergrund nicht orten
    stopGeo = null;
  }
});

// ------------------------------------------------------------------ Start

if (pendingJoin && me.name && me.memberId && me.coupleId !== pendingJoin) {
  await join(pendingJoin);
} else if (me.coupleId) {
  siriStep = loadSiriStep() ?? 0;
  if (RELOAD_VIEWS.includes(askedView)) view = askedView;
  else if (justRefreshed) view = "settings";
  else if (RELOAD_VIEWS.includes(resumeView)) view = resumeView;
  else if (siriStep) view = "siri";   // mitten in der Anleitung: dort weitermachen
  start();
  if (view === "settings") checkPush();
} else {
  render();
}

if ("serviceWorker" in navigator && !store.isLocal) {
  // Mitteilung angetippt, während die App offen ist. Aus einem Formular wird niemand herausgerissen.
  navigator.serviceWorker.addEventListener("message", (e) => {
    if (RELOAD_VIEWS.includes(e.data?.view) && RELOAD_VIEWS.includes(view)) openTodayView(e.data.view);
  });
  navigator.serviceWorker.register("./sw.js").catch(() => {});
  document.addEventListener("pointerdown", () => { touchedAt = Date.now(); }, true);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") checkForUpdate(true);
  });
  setInterval(() => { if (document.visibilityState === "visible") checkForUpdate(false); }, UPDATE_CHECK_MS);
}
