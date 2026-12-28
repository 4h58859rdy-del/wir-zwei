# Wir zwei – Web-App für zwei iPhones (kostenlos)

Eine Web-App, die ihr auf beiden iPhones wie eine normale App auf den Home-Bildschirm legt. Kein App Store, kein Apple-Developer-Account, keine laufenden Kosten.

## Funktionen

- **Einmalige Kopplung per QR-Code:** Person A tippt „QR-Code erstellen“, Person B scannt ihn mit der iPhone-Kamera. Fertig, ab dann bleibt ihr verbunden.
- **3 Vorschläge pro Tag**, passend zur Jahreszeit, mindestens einer aus der Region Wermelskirchen / Remscheid. Beide Handys sehen dieselben.
- **Weblink zu jeder Idee:** offizielle Seite, Anbieter in der Nähe, Anleitung oder eine Karten-Suche. Ändern in `links.js` (Adresse und Beschriftung je Idee).
- **Abstimmen** mit 👍 / 👎. Die Stimme des anderen wird erst sichtbar, wenn du selbst abgestimmt hast. Doppeltes Ja = **Match** 🎉.
- **Wochenplan:** Unter *Heute › Wochenplan* sammeln sich eure Matches. Ihr zieht sie am Griff auf einen Tag dieser oder der nächsten Woche, oder tippt sie an und wählt den Tag. Der Plan ist gemeinsam, jede Änderung erscheint sofort auf dem anderen Handy. Erledigtes abhaken; was in einer vergangenen Woche nicht abgehakt wurde, liegt wieder bei „Noch ohne Tag“ (Regeln in `week.js`).
- **Wunschliste:** Unter *Heute › Wunschliste* führt jede Person ihre eigene Liste: Name, dazu auf Wunsch Notiz, bis zu 4 Fotos und ein Weblink. Die Liste der anderen Person ist nur zum Ansehen. Unter „Gemeinsam“ stehen Wünsche, die ihr beide eintragen, ändern und löschen könnt. Fotos werden wie bei den Rezepten verkleinert und ohne Aufnahmeort gespeichert (`wishes.js`).
- **Lernt eure Vorlieben:** Aus euren bisherigen Stimmen merkt sich die App, welche Arten von Unternehmungen ihr mögt (z. B. Gemütlich, Aktiv, Kultur), und schlägt davon mehr vor. Gemeinsam abgelehnte Ideen kommen kaum noch, Matches dürfen wiederkommen. Etwas Zufall bleibt immer. Die Übersicht steht im Tab *Mehr* unter „Das mögt ihr“.
- **Neue Vorschläge holen:** Per Knopf gibt's jederzeit drei neue, für beide gleich. Matches bleiben im Wochenplan. Sobald eins auf einem Tag liegt, verschwindet es aus *Heute*.
- **Entfernung zwischen euch:** eigenes Widget auf *Heute*; je näher ihr euch seid, desto näher rücken die Figuren zusammen. Freiwillig, jede Person schaltet es auf dem eigenen Handy ein (im Widget oder im Tab *Mehr*). Gespeichert wird nur eine grobe Position (ca. 1 km) und nur der letzte Stand, beim Ausschalten wird sie gelöscht. Keine Karte, kein Verlauf. Haben beide sie eingeschaltet, aktualisiert sie sich beim Öffnen und danach jede Minute von selbst, solange die App offen ist (grüner Punkt „Aktuell“). Bei geschlossener App bleibt der letzte Standort stehen, sein Alter steht dabei.
- **Training:** Das *Trainingsquiz* fragt Ziele, Stärken, Schwächen, freie Tage und Beschwerden ab und baut daraus einen eigenen Wochenplan (Regeln in `trainingquiz.js`). Alternativ übernimmt jede Person einen von vier Einsteigerplänen oder trägt den Plan selbst ein. Jede Übung hat ein vorsichtiges Startgewicht, das jede Person direkt ändern oder nach dem Training mit „Zu leicht“ / „Zu schwer“ anpassen kann (große Übungen ±5 kg, Kurzhanteln ±1 kg, sonst ±2,5 kg). Im Tab *Training* seht ihr, wer heute was trainiert, könnt euer Training abhaken und habt die Woche im Überblick.
- **Bilder zu den Übungen:** Neben jeder Übung steht ein kleines Bild, Antippen zeigt Start und Endposition. Rot ist, was bei der Übung arbeitet, blasser, was mithilft. Die Zuordnung läuft über den Text der Zeile (`exercise-images.js`), deshalb bekommen auch viele selbst eingetragene Übungen ein Bild. Alle Bilder in `exercises/` sind eigens für diese App modelliert und gerendert (Blender).
- **Essen:** Jede Person macht ein kurzes Geschmacks-Quiz (Ernährungsform, Eiweiß-Quellen, Gemüse, Beilagen, Allergien), jederzeit änderbar. Daraus entsteht ein Wochenplan aus 60 gesunden, eiweißreichen Rezepten (Zutaten für 2, Schritt-für-Schritt). Was eine Person nicht mag, kommt nicht auf den Plan; kleine Zutaten wie Zwiebel oder Knoblauch werden stattdessen weggelassen, bei Laktose gibt's laktosefreie Produkte. Ihr wählt aus, welche Gerichte ihr nehmt, und holt für die offenen Tage neue Vorschläge, bis die Woche voll ist. Nur ausgewählte Gerichte werden zur Einkaufsliste, Mengen werden addiert: abhaken, was schon zu Hause ist, der Rest landet auf dem Einkaufszettel.
- **Cheat Day:** Einmal pro Woche steht ein Genussgericht auf dem Plan (14 zur Auswahl), beim Erstellen am Samstag. Der Tag lässt sich im Tab *Essen* verschieben, die beiden Tage tauschen dann ihre Gerichte. Quiz und Allergien gelten auch hier. Neue Gerichte: Kennung unter `cheat` in `STYLES`, Rezept in `recipes.js`, Zubereitung in `cooking-cheat.js`.
- **Rezeptbuch:** Mit dem Herz speichert ihr Gerichte gemeinsam und plant sie später wieder auf einen Tag ein. Die Suchleiste über den gespeicherten Gerichten findet Namen, Küchenrichtungen und Zutaten. Unter *Alle Gerichte* könnt ihr nach Küchenrichtung stöbern. Vorschläge bevorzugen Gerichte, die ihr noch nicht hattet, und vermeiden in einer Woche ähnliche Hauptzutaten und Küchenrichtungen (`score` in `recipes.js`). Neue Rezepte: Eintrag in `recipes.js` (Zutaten, Küchenrichtung in `STYLES`) und Zubereitung in `cooking2.js`. Bestehende Kennungen nie ändern oder löschen.
- **Eigene Rezepte:** Das Plus oben rechts bei *Essen* und im Rezeptbuch legt ein eigenes Rezept an: Name, Dauer, Zutaten, Schritte und bis zu 4 Fotos. Es landet im Rezeptbuch (Filter „Eigene“) und auf Wunsch gleich an einem Tag im Wochenplan und auf dem Einkaufszettel. Bearbeiten und löschen könnt ihr beide. Zutaten stehen eine pro Zeile („500 g Kartoffeln“); bekannte Zutaten in gleicher Einheit werden beim Einkauf mit den anderen Gerichten addiert (`own-recipes.js`). Von selbst schlägt die App eigene Rezepte nicht vor, und das Quiz prüft sie nicht. Fotos werden auf dem Handy verkleinert und ohne Aufnahmeort in eurer Datenbank gespeichert.
- **Beispielfotos:** Zu jedem Gericht gibt es ein Foto von Wikimedia Commons in `photos/`, auf 16:9 zugeschnitten. Urheber, Lizenz und Quelle stehen in `photos.js` und in der App unter dem geöffneten Rezept. Bei einem neuen Foto den Nachweis immer mit eintragen. Gerichte ohne Foto zeigen ihr Emoji.
- **Gemeinsamer Einkaufszettel:** hinzufügen, abhaken, löschen. Änderungen erscheinen sofort auf dem anderen Handy.
- **Läden und Kategorien:** Beides legt ihr selbst an, über das Etikett oben rechts auf dem Einkaufszettel, samt Reihenfolge. Der Zettel gruppiert sich nach Laden und darin nach Kategorie. Das Etikett neben einer Sache ordnet sie ein, und die App merkt sich das je Produkt (ohne Menge). Deshalb landet auch richtig, was über Siri, Alexa oder aus Rezepten kommt. Noch nicht Eingeordnetes steht oben unter „Ohne Laden“ (`shopping.js`).
- **Laden per Alexa:** Nach jedem Eintragen fragt Alexa „Für welchen Laden?“. Die Antwort wird wie in der App je Produkt gemerkt und ersetzt die bisherige, die Kategorie bleibt. Bei „Keiner“ oder „Wie immer“ bleibt es, wie es ist. Einen unbekannten Laden legt Alexa an, wenn ihr ihn ein zweites Mal nennt, und den allerersten sofort. `productKey` in `cloudflare/worker.js` muss dasselbe ergeben wie in `shopping.js`.
- **Einkaufszettel mit Siri:** „Hey Siri, Einkaufszettel“, Siri fragt „Was fehlt?“, die Antwort landet auf dem Zettel. Dafür baut jede Person einmal einen Kurzbefehl auf dem eigenen iPhone, die bebilderte Anleitung führt Schritt für Schritt durch und steht im Tab *Mehr* (Texte und Bilder in `siri-guide.js`, Adresse und Inhalt in `siri.js`). Der Kurzbefehl enthält die Paar-ID, also nicht öffentlich teilen.
- **Mitteilungen bei Änderungen:** Ändert eine Person etwas, bekommt die andere eine Mitteilung mit Name und Änderung, zum Beispiel „Lena hat etwas geändert – Neu auf dem Einkaufszettel: Milch, Brot“. Was kurz hintereinander passiert, kommt zusammen (15 Sekunden Ruhe oder beim Verlassen der App). Antippen öffnet die passende Ansicht. Bei Stimmen steht nur dabei, dass abgestimmt wurde, bis ihr beide abgestimmt habt. Nie gemeldet werden der Standort und die eigenen Mitteilungs-Einstellungen. Bei Einträgen über Alexa erfahren es beide. Einschalten unter *Mehr*, jede Person auf dem eigenen Handy. Neue Funktionen melden ihre Änderungen mit `tell(…)` in `app.js` (`changes.js`).
- **Erinnerung an Matches:** Um 18 Uhr, so viele Tage nach dem Match, wie unter *Mehr* eingestellt (Standard 2, 0 = aus), je Match einmal.
- **Updates von selbst:** Beim Öffnen holt die App eine neue Version automatisch, auch wenn das iPhone sie nur aus dem Hintergrund zurückholt. Steckt man gerade in einer Eingabe, wird nichts unterbrochen, dann zeigt ein roter Punkt am Zahnrad das Update an. Erkannt wird es an der Nummer in `sw.js` (`CACHE`), sie muss bei jeder Veröffentlichung steigen.
- **App aktualisieren:** Vom Home-Bildschirm aus gibt es kein Neuladen, dafür den Knopf „Jetzt aktualisieren“ im Tab *Mehr*. Er holt die neueste Version, Verbindung und Daten bleiben erhalten. Darunter steht, welche Version gerade läuft (die Nummer aus `sw.js`).
- **Verbindung wiederherstellen:** Fragt ein Handy wieder nach dem Namen, kopiert man in der App unter *Mehr* den Link für diese Person (in Safari oder auf dem anderen Handy) und fügt ihn dort ein. Paar-ID und Daten bleiben dieselben, Siri und Alexa laufen weiter. Neu koppeln würde ein leeres Paar mit neuer ID anlegen.
- Live-Synchronisierung, funktioniert offline (zeigt dann den letzten Stand).

## Was kostenlos ist und warum

| Teil | Dienst | Kosten |
|---|---|---|
| Datenbank (Stimmen, Einkaufszettel) | Google Firebase Firestore, „Spark“-Tarif | 0 € (50.000 Lesezugriffe/Tag, ihr braucht ca. 1 %) |
| Webseite | Netlify, Firebase Hosting oder GitHub Pages | 0 € |

Für Firebase reicht ein Google-Konto. Eine Kreditkarte ist im Spark-Tarif nicht nötig.

## Sofort ausprobieren (ohne Einrichtung)

Die App ist fertig mit dem Firebase-Projekt `wir-zwei-5ca39` verbunden. Leert man in `firebase-config.js` den Wert `apiKey`, läuft sie im **Testmodus**: Alles bleibt in einem Browser, zwei Tabs spielen zwei Handys.

```bash
cd PaarWeb
python3 -m http.server 8000
```
Dann `http://localhost:8000` öffnen, Namen eingeben, QR-Code erstellen. Den Link unter „Link teilen“ (oder in der Adresszeile nach `#join=`) in einem **neuen Tab** öffnen, zweiten Namen eingeben. Ab jetzt könnt ihr in beiden Tabs abstimmen und den Einkaufszettel benutzen.

## So wurde es eingerichtet

Die Schritte 1 bis 3 sind erledigt (Datenbank in Frankfurt, kostenloser Spark-Tarif, Webseite auf GitHub Pages unter https://4h58859rdy-del.github.io/wir-zwei/). Sie stehen hier nur, falls ihr einmal umziehen wollt. Für euch bleibt Schritt 4.

### 1. Firebase-Projekt anlegen
1. [console.firebase.google.com](https://console.firebase.google.com) öffnen, mit Google-Konto anmelden.
2. **Projekt erstellen**, Name z. B. `wir-zwei`. Google Analytics kannst du ausschalten.
3. Links **Build › Firestore Database › Datenbank erstellen**. Standort `europe-west3 (Frankfurt)`, Modus **Produktion**.
4. Reiter **Regeln**: den Inhalt von `firestore.rules` hineinkopieren und **Veröffentlichen**.

### 2. Web-App registrieren
1. Projektübersicht › Zahnrad › **Projekteinstellungen** › unten **App hinzufügen** › Web-Symbol `</>`.
2. Name `Wir zwei`, Hosting-Haken weglassen, **Registrieren**.
3. Firebase zeigt ein `firebaseConfig = { apiKey: ..., ... }`. Diese Werte in `firebase-config.js` eintragen und speichern.

### 3. Online stellen
**Einfachster Weg, Netlify Drop (ohne Terminal):**
1. [app.netlify.com/drop](https://app.netlify.com/drop) öffnen, kostenloses Konto anlegen.
2. Den ganzen Ordner `PaarWeb` in das Feld ziehen.
3. Du bekommst eine Adresse wie `https://wir-zwei-123.netlify.app`. Unter *Site configuration › Change site name* kannst du sie umbenennen.

**Alternative, Firebase Hosting (alles bei Google, braucht Node.js):**
```bash
npm install -g firebase-tools
firebase login
cd PaarWeb
firebase init hosting     # vorhandenes Projekt wählen, Public directory: .  ,  Single-page: No
firebase deploy
```

### 4. Auf beiden iPhones einrichten
1. **iPhone 1:** Adresse in **Safari** öffnen, Namen eingeben, **QR-Code erstellen**.
2. **iPhone 2:** Kamera-App öffnen, auf den QR-Code halten, Link antippen, Namen eingeben. Beide Handys springen auf „Heute“.
3. **Auf beiden:** In Safari unten **Teilen** › **„Zum Home-Bildschirm“**. Erst *nach* dem Koppeln machen, dann nimmt die Home-Bildschirm-App die Verbindung mit (sie steht in der Startadresse des Symbols, siehe `link.js`).

## Annahmen und Grenzen

- **Sicherheit:** Die Paar-ID im QR-Code ist ein 24-stelliger Zufallsschlüssel. Wer ihn nicht hat, kommt nicht an eure Daten, und niemand kann eine Liste aller Paare abrufen. Es gibt aber keine Passwörter. Den QR-Code also nicht öffentlich posten. Gespeichert werden Vornamen, Stimmen, Einkaufszettel, Trainings- und Essenspläne, Gewichte und Essensvorlieben (auch Unverträglichkeiten), eigene Rezepte, Wunschlisten und die Fotos dazu. Der Standort kommt nur dazu, wenn man ihn einschaltet, grob gerundet und ohne Verlauf.
- **Mitteilungen** gehen auf dem iPhone nur in der App vom Home-Bildschirm, ab iOS 16.4. Verschickt werden sie vom kostenlosen Cloudflare-Worker, der auch Alexa bedient (`cloudflare/worker.js`, Einrichtung steht oben in der Datei). Nach einem neuen Koppeln dort `PAAR_ID` erneuern und die Mitteilungen wieder einschalten. Was per Siri dazukommt, wird erst gemeldet, wenn die Person, die gesprochen hat, die App das nächste Mal öffnet (vorausgesetzt, das andere Handy hat den Eintrag bis dahin nicht schon selbst geladen).
- **Vorschläge** kommen aus einer festen Liste (73 Ideen: 60 allgemeine, 13 aus eurer Gegend; pro Tag 1 aus der Gegend + 2 allgemeine). Öffnungszeiten vorher kurz prüfen. KI-Vorschläge aus aktuellen Web-Trends sind der nächste Schritt.
- Getestet mit zwei getrennten Chrome-Browsern an der echten Datenbank (Kopplung, Abstimmung, Match, Entfernung, Einkaufszettel, Trainingsplan, dritte Person wird abgelehnt). Auf echten iPhones noch nicht getestet.

## Dateien

```
index.html            Startseite
app.js                Oberfläche und Ablauf
store.js              Datenspeicher (Firebase oder Testmodus)
siri.js               Adresse und Text für den Siri-Kurzbefehl
siri-guide.js         Bebilderte Anleitung für den Siri-Kurzbefehl
suggestions.js        Vorschlagskatalog und Tagesauswahl
push.js               Mitteilungen auf diesem Handy ein- und ausschalten
changes.js            Änderungen sammeln und dem anderen Handy melden
week.js               Wochenplan aus den Matches, Ziehen auf die Tage
shopping.js           Einkaufszettel nach Läden und Kategorien
wishes.js             Wunschlisten: Reihenfolge und Weblinks
own-recipes.js        Eigene Rezepte: Zutaten lesen, Fotos verkleinern
links.js              Weblink zu jedem Vorschlag
link.js               Persönliche Links und Manifest für den Home-Bildschirm
firebase-config.js    Werte des Firebase-Projekts
firestore.rules       Sicherheitsregeln für die Datenbank
styles.css, sw.js, icon-*.png
cloudflare/worker.js  Programm bei Cloudflare: Alexa und Mitteilungen
vendor/               QR-Code-Bibliothek und Firebase-SDK (lokal, kein CDN nötig)
```
