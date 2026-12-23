// Zubereitung der neueren Rezepte. Aufbau wie in cooking.js.
import { rice, couscous } from "./cooking.js";

const pasta = (g) => `Nudeln kochen|${g} g Nudeln in reichlich Salzwasser nach Packungsangabe bissfest kochen (meist 8–11 Minuten). Vor dem Abgießen eine Tasse Nudelwasser aufheben.`;
const quinoa = (g) => `Quinoa kochen|${g} g Quinoa heiß abspülen, mit ${g * 2} ml Wasser und einer Prise Salz aufkochen. Zugedeckt bei kleiner Hitze 15 Minuten garen, dann 5 Minuten offen ausdampfen lassen.`;

export const COOKING2 = {
  "r-lachs-lauch-pasta": { min: 25, steps: [
    pasta(200),
    "Vorbereiten|Lauch längs halbieren, gründlich waschen und in feine Ringe schneiden. Lachs trocken tupfen und in 3 cm große Würfel schneiden. Zitrone heiß abwaschen, etwas Schale abreiben, eine Hälfte auspressen.",
    "Lauch dünsten|1 EL Öl in einer großen Pfanne bei mittlerer Hitze erwärmen. Lauch mit einer Prise Salz 6 Minuten weich dünsten.",
    "Lachs garen|Lachswürfel zum Lauch geben und 3–4 Minuten vorsichtig wenden, bis sie außen hell sind und innen gerade durch.",
    "Sauce rühren|Pfanne vom Herd ziehen. 100 g Joghurt mit 6 EL Nudelwasser und 1 EL Zitronensaft glatt rühren und unterheben. Nicht mehr kochen, sonst flockt der Joghurt.",
    "Mischen|Nudeln dazugeben, durchschwenken, mit Zitronenschale, Salz und viel Pfeffer abschmecken.",
  ], tip: "Wird die Sauce zu dick, löst ein Schluck Nudelwasser sie wieder." },

  "r-haehnchen-fajitas": { min: 30, steps: [
    "Marinieren|Hähnchen in 1 cm breite Streifen schneiden. Mit 1 EL Öl, 1 TL Kreuzkümmel, Paprikapulver, Salz und dem Saft einer halben Limette mischen.",
    "Gemüse schneiden|Paprika und Zwiebel in Streifen schneiden. Avocado mit einer Gabel zerdrücken, mit etwas Limettensaft und Salz verrühren.",
    "Hähnchen braten|Pfanne stark erhitzen. Hähnchen in zwei Portionen je 4–5 Minuten kräftig braten, bis es innen weiß ist. Herausnehmen.",
    "Gemüse braten|1 EL Öl in dieselbe Pfanne geben. Paprika und Zwiebel 5–6 Minuten braten, sie sollen Farbe bekommen und noch Biss haben. Hähnchen untermischen.",
    "Wraps wärmen|Wraps einzeln in einer trockenen Pfanne 20 Sekunden je Seite erwärmen und in ein Küchentuch einschlagen.",
    "Füllen|Avocado aufstreichen, Hähnchen und Gemüse darauf verteilen, 150 g Joghurt als Dip dazu.",
  ], tip: "Stellt alles auf den Tisch, dann füllt sich jeder seine Fajita selbst." },

  "r-thai-hack": { min: 25, steps: [
    rice(150),
    "Vorbereiten|Knoblauch fein hacken, Paprika in schmale Streifen schneiden, grüne Bohnen in 2 cm lange Stücke. 3 EL Sojasauce mit 1 TL Honig und 3 EL Wasser verrühren.",
    "Bohnen vorgaren|Bohnen 8 Minuten in kochendem Salzwasser garen und abgießen. Roh sind sie unverträglich.",
    "Hack braten|1 EL Öl in einer großen Pfanne stark erhitzen. Hack 5–6 Minuten krümelig und braun braten.",
    "Würzen|Knoblauch und eine Prise Chili 1 Minute mitbraten. Paprika und Bohnen dazu, 3 Minuten unter Rühren braten.",
    "Ablöschen|Sauce angießen und 1 Minute einkochen lassen. Mit Reis und Limettensaft servieren.",
  ], tip: "Ein Spiegelei obendrauf ist in Thailand der Klassiker und bringt noch mehr Eiweiß." },

  "r-gyros-pfanne": { min: 35, steps: [
    "Marinieren|Schweinefilet in dünne Streifen schneiden. Mit 2 EL Öl, 1 TL Kräutern, Paprikapulver, Salz, Pfeffer und dem gehackten Knoblauch mischen.",
    "Kartoffeln vorbereiten|Kartoffeln schälen oder gut waschen und in 1,5 cm große Würfel schneiden.",
    "Kartoffeln braten|2 EL Öl in einer großen Pfanne erhitzen. Kartoffeln zugedeckt 10 Minuten bei mittlerer Hitze braten, dann offen weitere 6–8 Minuten, bis sie goldbraun sind. Salzen.",
    "Zaziki rühren|Gurke grob raspeln, salzen, 5 Minuten stehen lassen und ausdrücken. Mit 200 g Joghurt, Salz und Pfeffer verrühren.",
    "Fleisch braten|Zweite Pfanne stark erhitzen. Fleisch mit Zwiebelringen in zwei Portionen je 4 Minuten kräftig anbraten.",
    "Anrichten|Fleisch auf die Kartoffeln geben, Zaziki dazu.",
  ], tip: "Das Fleisch portionsweise braten. Liegt zu viel in der Pfanne, kocht es und wird nicht knusprig." },

  "r-paprika-gefuellt": { min: 55, steps: [
    "Vorbereiten|Ofen auf 200 °C Ober-/Unterhitze vorheizen. Paprika längs halbieren und entkernen. Zwiebel fein würfeln.",
    rice(80),
    "Füllung mischen|Hack mit Zwiebel, dem gekochten Reis, 1 TL Kräutern, Salz und Pfeffer gut verkneten.",
    "Sauce einfüllen|Passierte Tomaten mit 100 ml Wasser, Salz und einer Prise Paprikapulver in eine Auflaufform geben.",
    "Füllen und backen|Hackmasse in die Paprikahälften drücken, in die Sauce setzen und 25 Minuten backen.",
    "Überbacken|Feta darüberbröseln und weitere 10 Minuten backen. Das Hack muss innen ganz durch und nicht mehr rosa sein.",
  ], tip: "Reste schmecken am nächsten Tag kalt oder kurz aufgewärmt." },

  "r-teriyaki-lachs": { min: 25, steps: [
    rice(150),
    "Sauce anrühren|3 EL Sojasauce, 2 TL Honig, 3 EL Wasser und den Saft einer halben Limette verrühren.",
    "Brokkoli garen|Brokkoli in Röschen teilen. In einem Topf mit 2 cm kochendem Salzwasser zugedeckt 4–5 Minuten garen, abgießen.",
    "Lachs braten|1 EL Öl in einer Pfanne erhitzen. Lachs 4 Minuten auf der Hautseite braten, wenden und 2 Minuten weitergaren.",
    "Glasieren|Sauce in die Pfanne gießen, aufkochen und den Lachs 1–2 Minuten damit übergießen, bis sie dicklich glänzt.",
    "Anrichten|Lachs auf Reis und Brokkoli setzen, restliche Sauce darübergeben, mit Sesam bestreuen.",
  ], tip: "Der Lachs ist fertig, wenn er sich leicht in Lamellen teilen lässt." },

  "r-minestrone": { min: 40, steps: [
    "Schneiden|Zwiebel, Karotten und Zucchini in 1 cm große Würfel schneiden, Knoblauch hacken.",
    "Anschwitzen|2 EL Öl in einem großen Topf erwärmen. Zwiebel und Karotten 5 Minuten anschwitzen, Knoblauch 1 Minute mitgaren.",
    "Aufgießen|Passierte Tomaten, 800 ml Wasser, 2 TL Gemüsebrühe und 1 TL Kräuter dazugeben. 10 Minuten köcheln lassen.",
    "Nudeln dazu|120 g Nudeln und die Zucchini in die Suppe geben und 8–10 Minuten kochen, bis die Nudeln bissfest sind. Ab und zu umrühren.",
    "Bohnen erwärmen|Abgespülte Bohnen dazugeben und 3 Minuten heiß werden lassen. Abschmecken.",
    "Servieren|In Schalen füllen und mit 40 g geriebenem Parmesan bestreuen.",
  ], tip: "Wollt ihr Reste aufheben, kocht die Nudeln getrennt. Sonst saugen sie die Suppe auf." },

  "r-thunfisch-salat": { min: 20, steps: [
    "Eier kochen|Eier in kochendes Wasser legen, 9 Minuten kochen, kalt abschrecken und pellen.",
    "Bohnen garen|Grüne Bohnen putzen und 10 Minuten in Salzwasser kochen. Abgießen und kalt abspülen.",
    "Gemüse schneiden|Salat waschen und zupfen, Tomaten in Spalten schneiden.",
    "Dressing rühren|3 EL Olivenöl, 2 EL Zitronensaft, 1 TL Senf, Salz und Pfeffer verrühren.",
    "Anrichten|Salat, Bohnen und Tomaten mit dem Dressing mischen. Abgetropften Thunfisch, Oliven und geviertelte Eier darauf verteilen. Brot dazu.",
  ], tip: "Schmeckt lauwarm am besten: Bohnen und Eier direkt nach dem Kochen dazugeben." },

  "r-butter-chicken": { min: 40, steps: [
    "Marinieren|Hähnchen in 3 cm große Würfel schneiden. Mit 100 g Joghurt, 1 EL Curry, Salz und dem Saft einer halben Zitrone mischen. 10 Minuten stehen lassen.",
    rice(150),
    "Hähnchen anbraten|1 EL Öl in einer großen Pfanne stark erhitzen. Hähnchen 5 Minuten rundum bräunen und herausnehmen.",
    "Sauce ansetzen|Zwiebel fein würfeln und 5 Minuten in derselben Pfanne braten. Gehackten Knoblauch und 1 EL Curry 1 Minute mitrösten.",
    "Köcheln|Passierte Tomaten und 100 ml Wasser dazu, 10 Minuten köcheln lassen. Hähnchen zurückgeben und 6 Minuten bei kleiner Hitze gar ziehen lassen.",
    "Verfeinern|Vom Herd nehmen, 50 g Joghurt unterrühren und abschmecken. Mit Reis servieren.",
  ], tip: "Mit Joghurt statt Sahne wird es leichter und liefert mehr Eiweiß." },

  "r-kichererbsen-spinat": { min: 25, steps: [
    couscous(120),
    "Vorbereiten|Zwiebel würfeln, Knoblauch hacken, Kichererbsen abspülen und abtropfen lassen.",
    "Anbraten|2 EL Öl in einer großen Pfanne erhitzen. Zwiebel 4 Minuten braten, dann Knoblauch und 1 TL Kreuzkümmel 1 Minute mitrösten.",
    "Köcheln|Kichererbsen und passierte Tomaten dazugeben, 8 Minuten bei mittlerer Hitze köcheln lassen.",
    "Spinat unterheben|Spinat nach und nach einrühren, bis er zusammenfällt. Mit Zitronensaft, Salz und Pfeffer abschmecken.",
    "Servieren|Auf dem Couscous anrichten und mit zerbröseltem Feta bestreuen.",
  ], tip: "Einen Teil der Kichererbsen zerdrücken, dann wird die Sauce schön sämig." },

  "r-garnelen-pasta": { min: 20, steps: [
    pasta(200),
    "Vorbereiten|Garnelen auftauen, abspülen und sehr gut trocken tupfen. Knoblauch in Scheiben schneiden, Tomaten würfeln.",
    "Garnelen braten|2 EL Öl in einer großen Pfanne stark erhitzen. Garnelen 1–2 Minuten je Seite braten, bis sie rosa sind. Herausnehmen.",
    "Sauce machen|Hitze reduzieren. Knoblauch und eine Prise Chili 30 Sekunden braten, Tomaten dazu und 4 Minuten schmoren.",
    "Mischen|Nudeln, einen Schluck Nudelwasser und Rucola unterheben. Garnelen dazugeben, mit Zitronensaft abschmecken.",
  ], tip: "Garnelen nur kurz braten. Rollen sie sich zu einem engen Kringel, waren sie zu lange in der Pfanne." },

  "r-ramen": { min: 30, steps: [
    "Eier kochen|Eier 7 Minuten in kochendem Wasser garen, kalt abschrecken und pellen. Das Eigelb bleibt wachsweich.",
    "Brühe ansetzen|1 EL Öl in einem Topf erhitzen. Gehackten Knoblauch 30 Sekunden braten, 900 ml Wasser, 2 TL Gemüsebrühe und 3 EL Sojasauce angießen, 5 Minuten köcheln.",
    "Hähnchen garen|Hähnchen in dünne Scheiben schneiden, in die Brühe geben und 6 Minuten leise köcheln lassen, bis es durch ist.",
    "Gemüse dazu|Pilze in Scheiben und Karotte in feine Streifen schneiden. In die Brühe geben und 4 Minuten mitgaren.",
    "Nudeln kochen|150 g Nudeln getrennt bissfest kochen und auf zwei Schalen verteilen.",
    "Anrichten|Spinat in die Schalen legen, heiße Brühe mit Einlage darübergießen. Eier halbieren, dazugeben und mit Sesam bestreuen.",
  ], tip: "Dünne Vollkornspaghetti passen gut, wenn ihr keine Ramen-Nudeln habt." },

  "r-moussaka-leicht": { min: 60, steps: [
    "Vorbereiten|Ofen auf 200 °C vorheizen. Aubergine und Kartoffeln in 1 cm dicke Scheiben schneiden, mit 2 EL Öl und Salz mischen und auf einem Blech verteilen.",
    "Gemüse backen|20 Minuten backen, bis die Scheiben weich sind.",
    "Hacksauce kochen|Zwiebel würfeln und mit dem Hack in 1 EL Öl 8 Minuten braun braten. Knoblauch, 1 TL Kräuter und passierte Tomaten dazugeben und 10 Minuten einkochen.",
    "Guss rühren|200 g Joghurt mit 1 Ei, der Hälfte des Käses, Salz und Pfeffer verrühren.",
    "Schichten|Gemüse und Hacksauce abwechselnd in eine Auflaufform schichten, den Guss darauf verstreichen, restlichen Käse darüberstreuen.",
    "Backen|20 Minuten backen, bis die Oberfläche goldbraun ist. 5 Minuten ruhen lassen.",
  ], tip: "Lässt sich morgens vorbereiten. Kalt aus dem Kühlschrank braucht der Auflauf 10 Minuten länger." },

  "r-linsensalat-feta": { min: 25, steps: [
    "Linsen kochen|150 g rote Linsen abspülen und in 400 ml Wasser 7–8 Minuten kochen. Sie sollen noch Biss haben. Abgießen und kalt abspülen.",
    "Gemüse schneiden|Paprika, Gurke und Tomaten klein würfeln, Zwiebel sehr fein hacken.",
    "Dressing rühren|3 EL Olivenöl, 2 EL Zitronensaft, 1 TL Senf, 1 TL Honig, Salz und Pfeffer verrühren.",
    "Mischen|Linsen und Gemüse mit dem Dressing vermengen und 5 Minuten ziehen lassen.",
    "Servieren|Rucola unterheben, Feta darüberbröseln und Brot dazu reichen.",
  ], tip: "Rote Linsen zerfallen schnell. Probiert ab Minute 6." },

  "r-pute-suesskartoffel-blech": { min: 45, steps: [
    "Vorheizen|Ofen auf 200 °C Umluft vorheizen, Blech mit Backpapier belegen.",
    "Schneiden|Süßkartoffeln schälen und in 2 cm große Würfel schneiden, Zwiebel in Spalten, Paprika in Stücke.",
    "Gemüse backen|Mit 2 EL Öl, Paprikapulver, Salz und Pfeffer mischen, verteilen und 15 Minuten backen.",
    "Pute dazu|Putenbrust in 3 cm große Stücke schneiden, mit 1 EL Öl und Kräutern mischen, zwischen das Gemüse legen und 15 Minuten mitbacken.",
    "Dip rühren|200 g Quark mit 3 EL Wasser, Zitronensaft, Salz und Pfeffer glatt rühren.",
    "Servieren|Prüfen, ob die Pute innen weiß ist. Mit dem Dip anrichten.",
  ], tip: "Das Gemüse nicht übereinanderlegen, dann röstet es, statt zu dämpfen." },

  "r-bibimbap": { min: 40, steps: [
    rice(150),
    "Fleisch marinieren|Hack mit 2 EL Sojasauce, 1 TL Honig und gehacktem Knoblauch mischen.",
    "Gemüse vorbereiten|Karotten in feine Streifen schneiden, Pilze in Scheiben, Gurke in dünne Scheiben.",
    "Gemüse braten|Karotten und Pilze nacheinander in etwas Öl je 3–4 Minuten braten und salzen. Spinat 1 Minute in der Pfanne zusammenfallen lassen.",
    "Fleisch braten|Hack bei starker Hitze 6 Minuten krümelig und braun braten.",
    "Eier braten|2 Spiegeleier braten, bis das Eiweiß fest ist.",
    "Anrichten|Reis in Schalen geben, alles nebeneinander darauflegen, Ei in die Mitte, mit Sesam und einer Prise Chili bestreuen. Erst am Tisch mischen.",
  ], tip: "Die Zutaten dürfen lauwarm sein. Wichtig ist nur, dass Reis und Ei heiß auf den Tisch kommen." },

  "r-spinat-feta-wraps": { min: 20, steps: [
    "Füllung braten|Zwiebel würfeln und in 1 EL Öl 4 Minuten braten. Spinat dazugeben und zusammenfallen lassen, Flüssigkeit verdampfen lassen.",
    "Eier stocken|4 Eier verquirlen, salzen, pfeffern und zum Spinat gießen. 3 Minuten unter Rühren stocken lassen.",
    "Feta dazu|Pfanne vom Herd nehmen, Feta darüberbröseln.",
    "Wraps füllen|Tomaten in Scheiben schneiden. Wraps mit Tomate und Füllung belegen, Seiten einschlagen und fest aufrollen.",
    "Rösten|Wraps mit der Naht nach unten in einer trockenen Pfanne 2 Minuten je Seite knusprig rösten.",
  ], tip: "Gut zum Mitnehmen: in Alufolie wickeln und halbieren." },

  "r-kabeljau-tomate": { min: 35, steps: [
    "Vorheizen|Ofen auf 200 °C vorheizen. Kartoffeln waschen und in dünne Spalten schneiden.",
    "Kartoffeln backen|Mit 1 EL Öl und Salz mischen, auf ein Blech geben und 15 Minuten backen.",
    "Tomaten schmoren|Tomaten würfeln, Zwiebel in Ringe schneiden. In 1 EL Öl mit Knoblauch und Kräutern 6 Minuten schmoren, Oliven dazugeben.",
    "Fisch dazu|Tomatengemüse in eine Auflaufform geben, Fisch trocken tupfen, salzen, darauflegen und mit Zitronensaft beträufeln.",
    "Backen|Form neben die Kartoffeln stellen und 12–15 Minuten backen. Der Fisch ist fertig, wenn er weiß ist und sich leicht zerteilen lässt.",
  ], tip: "Tiefgekühlter Fisch geht auch. Vorher im Kühlschrank auftauen lassen und gut abtupfen." },

  "r-kartoffel-curry-ei": { min: 35, steps: [
    "Vorbereiten|Kartoffeln schälen und in 2 cm große Würfel schneiden, Zwiebel würfeln, Blumenkohl in kleine Röschen teilen.",
    "Anrösten|2 EL Öl in einem großen Topf erhitzen. Zwiebel 4 Minuten braten, 2 EL Curry und 1 TL Kreuzkümmel 1 Minute mitrösten.",
    "Garen|Kartoffeln, Blumenkohl und 300 ml Wasser dazugeben, salzen und zugedeckt 15 Minuten garen.",
    "Eier kochen|Inzwischen 4 Eier 9 Minuten kochen, abschrecken und pellen.",
    "Erbsen dazu|Erbsen einrühren und 4 Minuten offen köcheln lassen, bis kaum noch Flüssigkeit da ist.",
    "Servieren|Eier halbieren, auf das Curry legen und mit 150 g Joghurt servieren.",
  ], tip: "Ohne Eier und Joghurt ist es ein indisches Aloo Gobi." },

  "r-quark-pfannkuchen": { min: 25, steps: [
    "Teig rühren|80 g Haferflocken fein mixen. Mit 200 g Quark, 4 Eiern und einer Prise Salz glatt rühren und 5 Minuten quellen lassen.",
    "Gemüse braten|Pilze in Scheiben schneiden und in 1 EL Öl 6 Minuten kräftig braten. Spinat dazugeben und zusammenfallen lassen, salzen und pfeffern.",
    "Pfannkuchen backen|Wenig Öl in einer beschichteten Pfanne bei mittlerer Hitze erwärmen. Je 3 EL Teig hineingeben und 2–3 Minuten je Seite goldbraun backen.",
    "Belegen|Pilze und Spinat auf die Pfannkuchen geben, 50 g Käse darüberstreuen.",
    "Schmelzen|Deckel auflegen und 1 Minute warten, bis der Käse geschmolzen ist.",
  ], tip: "Erst wenden, wenn sich der Rand von selbst löst. Sonst reißen sie." },

  "r-tofu-kokos-suppe": { min: 25, steps: [
    "Tofu braten|Tofu trocken tupfen und in 2 cm große Würfel schneiden. In 1 EL Öl 6–8 Minuten rundum goldbraun braten.",
    "Gemüse schneiden|Paprika in Streifen, Pilze in Scheiben, Karotten in dünne Scheiben schneiden.",
    "Suppe ansetzen|1 EL Currypaste in einem Topf mit etwas Öl 1 Minute anrösten. Kokosmilch, 500 ml Wasser und 2 TL Gemüsebrühe angießen und aufkochen.",
    "Garen|Karotten 4 Minuten kochen, dann Paprika und Pilze dazugeben und weitere 4 Minuten garen.",
    "Abschmecken|2 EL Sojasauce und den Saft einer Limette einrühren. Tofu dazugeben und mit Koriander bestreuen.",
  ], tip: "Wer es sättigender mag, legt gekochten Reis in die Schale." },

  "r-hackbaellchen-linsen": { min: 40, steps: [
    "Bällchen formen|Hack mit 1 Ei, 3 EL Haferflocken, Salz, Pfeffer und 1 TL Kreuzkümmel verkneten. Walnussgroße Bällchen formen.",
    "Bällchen braten|1 EL Öl in einer tiefen Pfanne erhitzen und die Bällchen 6–8 Minuten rundum bräunen. Herausnehmen.",
    "Linsen ansetzen|Zwiebel und Karotten klein würfeln und in der Pfanne 5 Minuten braten. 120 g Linsen, passierte Tomaten und 300 ml Wasser dazugeben.",
    "Schmoren|Bällchen hineinsetzen und zugedeckt 12 Minuten leise köcheln lassen. Ab und zu umrühren, damit nichts ansetzt.",
    "Servieren|Abschmecken und mit 150 g Joghurt und etwas Zitronensaft anrichten.",
  ], tip: "Mit feuchten Händen lassen sich die Bällchen leichter formen." },

  "r-pilz-risotto": { min: 40, steps: [
    "Vorbereiten|Zwiebel und Knoblauch fein hacken, Pilze in Scheiben schneiden. 700 ml Wasser mit 2 TL Gemüsebrühe heiß halten.",
    "Pilze braten|1 EL Öl stark erhitzen, Pilze 6 Minuten braun braten, salzen und beiseitestellen.",
    "Reis anrösten|1 EL Öl in einem Topf erwärmen, Zwiebel 3 Minuten glasig dünsten. 160 g Reis (am besten Risottoreis) 1 Minute mitrösten.",
    "Rühren|Eine Kelle Brühe angießen und rühren, bis sie aufgenommen ist. So weitermachen, insgesamt etwa 18–20 Minuten.",
    "Erbsen dazu|Erbsen in den letzten 4 Minuten mitgaren.",
    "Cremig rühren|Vom Herd nehmen, 60 g Parmesan und die Pilze unterheben, 2 Minuten zugedeckt ruhen lassen.",
  ], tip: "Das Risotto soll langsam vom Löffel fließen. Ist es zu fest, hilft ein Schluck Brühe." },

  "r-caesar-salat": { min: 25, steps: [
    "Croûtons rösten|Brot würfeln und in 1 EL Öl 4–5 Minuten knusprig rösten. Herausnehmen.",
    "Hähnchen braten|Hähnchen flach schneiden, salzen und pfeffern. In 1 EL Öl 5–6 Minuten je Seite braten, 3 Minuten ruhen lassen und in Streifen schneiden.",
    "Dressing rühren|150 g Joghurt, 1 TL Senf, 2 EL Zitronensaft, die Hälfte des Parmesans, eine kleine gepresste Knoblauchzehe, Salz und Pfeffer verrühren.",
    "Salat mischen|Salat waschen, trocken schleudern und zupfen. Mit dem Dressing mischen.",
    "Anrichten|Hähnchen, Croûtons, Tomaten und restlichen Parmesan darauf verteilen.",
  ], tip: "Der Salat muss trocken sein, sonst rutscht das Dressing ab." },

  "r-thunfisch-toast": { min: 15, steps: [
    "Vorheizen|Backofen auf 220 °C Grill oder Oberhitze stellen.",
    "Masse rühren|Thunfisch abtropfen lassen. Mit 100 g Quark, 1 TL Senf, Zitronensaft, Salz und Pfeffer verrühren. Mais unterheben.",
    "Belegen|Brote auf ein Blech legen, Tomatenscheiben und Thunfischmasse darauf verteilen, mit 80 g Käse bestreuen.",
    "Überbacken|6–8 Minuten backen, bis der Käse goldbraun ist.",
    "Dazu|Gurke in Scheiben schneiden, mit etwas Salz und Öl als Salat dazu reichen.",
  ], tip: "Schnellstes Gericht der Woche. Passt gut an Trainingstagen." },

  "r-erdnuss-haehnchen-nudeln": { min: 25, steps: [
    pasta(180),
    "Sauce rühren|2 EL Erdnussbutter, 3 EL Sojasauce, 1 TL Honig, Saft einer halben Limette und 6 EL heißes Nudelwasser glatt rühren.",
    "Hähnchen braten|Hähnchen in dünne Streifen schneiden und in 1 EL Öl bei starker Hitze 5–6 Minuten braten. Herausnehmen.",
    "Gemüse braten|Paprika und Karotten in feine Streifen schneiden und 4 Minuten unter Rühren braten.",
    "Mischen|Nudeln, Hähnchen und Sauce dazugeben und 1 Minute durchschwenken. Mit Sesam bestreuen.",
  ], tip: "Die Sauce dickt schnell nach. Nudelwasser bereithalten." },

  "r-quinoa-paprika-pfanne": { min: 35, steps: [
    "Vorbereiten|Zwiebel würfeln, Paprika und Zucchini in Stücke schneiden. Bohnen und Mais abspülen.",
    "Anbraten|2 EL Öl in einer großen, tiefen Pfanne erhitzen. Zwiebel, Paprika und Zucchini 5 Minuten braten.",
    "Quinoa dazu|150 g Quinoa heiß abspülen. Mit 1 TL Kreuzkümmel in die Pfanne geben, passierte Tomaten und 300 ml Wasser angießen.",
    "Garen|Zugedeckt bei kleiner Hitze 18–20 Minuten garen, bis die Flüssigkeit aufgenommen ist. Zwischendurch umrühren.",
    "Fertig machen|Bohnen und Mais unterheben und 3 Minuten erhitzen. Käse darüberstreuen und zugedeckt schmelzen lassen.",
  ], tip: "Alles aus einer Pfanne, also kaum Abwasch." },

  "r-rinder-gulasch": { min: 100, steps: [
    "Vorbereiten|Rindfleisch (am besten Gulasch aus der Schulter) in 3 cm große Würfel schneiden und trocken tupfen. Zwiebeln und Paprika würfeln.",
    "Anbraten|2 EL Öl in einem Schmortopf stark erhitzen. Fleisch in zwei Portionen je 5 Minuten rundum dunkel anbraten.",
    "Rösten|Zwiebeln und Paprika dazugeben und 6 Minuten mitbraten. Reichlich Paprikapulver einrühren und 30 Sekunden mitrösten.",
    "Schmoren|Passierte Tomaten, 300 ml Wasser und 1 TL Gemüsebrühe angießen. Zugedeckt bei kleiner Hitze etwa 75 Minuten schmoren, bis das Fleisch zart ist.",
    "Kartoffeln kochen|Kartoffeln schälen und die letzten 20–25 Minuten in Salzwasser gar kochen.",
    "Servieren|Gulasch abschmecken und zu den Kartoffeln reichen.",
  ], tip: "Etwas fürs Wochenende. Das Fleisch wird von allein zart, es braucht nur Zeit." },

  "r-veggie-burger": { min: 35, steps: [
    "Masse zubereiten|Kidneybohnen abspülen, gut abtropfen lassen und mit einer Gabel zerdrücken. Mit 1 Ei, 60 g Haferflocken, fein gehackter Zwiebel, 1 TL Kreuzkümmel, Salz und Pfeffer verkneten.",
    "Ruhen lassen|10 Minuten stehen lassen, damit die Haferflocken quellen. Dann vier flache Pattys formen.",
    "Süßkartoffel rösten|Süßkartoffeln in Stifte schneiden, mit 1 EL Öl und Salz mischen und bei 220 °C 25 Minuten backen, einmal wenden.",
    "Pattys braten|2 EL Öl in einer Pfanne erhitzen und die Pattys 4–5 Minuten je Seite braten. Vorsichtig wenden.",
    "Belegen|Brot toasten, mit 100 g Joghurt bestreichen und mit Salat, Tomate und Patty belegen.",
  ], tip: "Den Ofen zuerst anschalten, dann werden Pommes und Pattys gleichzeitig fertig." },

  "r-lachs-quinoa-salat": { min: 30, steps: [
    quinoa(120),
    "Lachs garen|Ofen auf 180 °C vorheizen. Lachs salzen, mit Zitronensaft beträufeln und 12–14 Minuten backen.",
    "Gemüse schneiden|Gurke und Avocado würfeln, Babyspinat waschen und trocken schleudern.",
    "Dressing rühren|2 EL Olivenöl, 2 EL Zitronensaft, 1 TL Honig, 1 TL Senf, Salz und Pfeffer verrühren.",
    "Mischen|Quinoa, Gemüse und Spinat mit dem Dressing mischen. Lachs in große Stücke zupfen und darauflegen.",
  ], tip: "Bleibt etwas übrig, ist es ein gutes Mittagessen für den nächsten Tag." },
};
