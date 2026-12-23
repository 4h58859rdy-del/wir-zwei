// Zubereitung der Cheat-Day-Gerichte (Mengen für 2 Personen). Aufbau wie in cooking.js.

const fries = (g) => `Pommes backen|Ofen auf 220 °C (Umluft 200 °C) vorheizen. ${g} g Pommes gefroren und ohne Überlappen auf ein Blech mit Backpapier legen und 20–25 Minuten backen, nach der Hälfte wenden. Erst danach salzen, dann bleiben sie knusprig.`;

export const COOKING_CHEAT = {
  "r-cheat-burger": { min: 40, steps: [
    fries(400),
    "Sauce rühren|2 EL Mayonnaise, 1 EL Ketchup und 1 TL Senf verrühren.",
    "Belag vorbereiten|Tomate und Gewürzgurken in Scheiben, Zwiebel in dünne Ringe schneiden. Vier Salatblätter waschen und trocken tupfen.",
    "Patties formen|Hackfleisch in zwei Portionen teilen und nur kurz zu flachen Talern formen, etwa 1 cm breiter als das Brötchen. In die Mitte eine kleine Mulde drücken, dann bleiben sie beim Braten flach.",
    "Brötchen rösten|Brötchen aufschneiden und mit der Schnittfläche nach unten 1 Minute in einer trockenen Pfanne rösten.",
    "Patties braten|Pfanne mit 1 EL Öl stark erhitzen. Patties von oben salzen und pfeffern, 4 Minuten braten, wenden und weitere 3–4 Minuten durchbraten. In der letzten Minute den Käse auflegen und schmelzen lassen.",
    "Stapeln|Beide Brötchenhälften mit Sauce bestreichen. Salat, Patty, Tomate, Gurke und Zwiebel stapeln und sofort mit den Pommes servieren.",
  ], tip: "Drückt die Patties beim Braten nicht platt, sonst läuft der Saft heraus." },

  "r-cheat-pizza": { min: 35, steps: [
    "Ofen vorheizen|Blech in den Ofen schieben und den Ofen so heiß wie möglich vorheizen, am besten auf 250 °C Ober-/Unterhitze. Pizzateig in der Zeit aus dem Kühlschrank nehmen.",
    "Sauce rühren|Etwa 200 ml passierte Tomaten mit 1 EL Olivenöl, gepresstem Knoblauch, 1 TL Kräutern, Salz und einer Prise Zucker verrühren. Der Rest der Tomaten hält sich im Kühlschrank ein paar Tage.",
    "Teig belegen|Teig auf Backpapier ausrollen und dünn mit Sauce bestreichen, ringsum einen Rand frei lassen. Mozzarella trocken tupfen, zupfen und mit dem geriebenen Käse verteilen. Salami darauflegen.",
    "Backen|Pizza mit dem Backpapier auf das heiße Blech ziehen und auf der unteren Schiene 10–14 Minuten backen, bis der Rand braun ist und der Käse Blasen wirft.",
    "Servieren|2 Minuten stehen lassen, dann schneiden. Wer mag, streut frischen Rucola darüber.",
  ], tip: "Teilt das Blech auf: Jeder belegt eine Hälfte für den anderen." },

  "r-cheat-lasagne": { min: 80, steps: [
    "Gemüse schneiden|Zwiebel, Knoblauch und Karotte sehr fein würfeln.",
    "Hackfleisch braten|1 EL Olivenöl in einem Topf stark erhitzen und das Hackfleisch 5–6 Minuten krümelig braun braten. Gemüse dazugeben und 4 Minuten mitbraten.",
    "Sauce köcheln|Passierte Tomaten, 100 ml Wasser, Kräuter, Salz und Pfeffer dazugeben. 15 Minuten bei kleiner Hitze offen köcheln lassen.",
    "Béchamel kochen|30 g Butter in einem kleinen Topf schmelzen, 30 g Mehl einrühren und 1 Minute anschwitzen. 400 ml Milch nach und nach mit dem Schneebesen einrühren, 4 Minuten unter Rühren köcheln, bis sie dicklich ist. Mit Salz, Pfeffer und etwas Muskat würzen.",
    "Schichten|Ofen auf 200 °C (Umluft 180 °C) vorheizen. In eine Auflaufform abwechselnd Hackfleischsauce, Lasagneplatten und Béchamel schichten, drei- bis viermal. Oben mit Béchamel abschließen und Käse und Parmesan darüberstreuen.",
    "Backen|35–40 Minuten goldbraun backen. 10 Minuten ruhen lassen, dann lässt sie sich sauber schneiden.",
  ], tip: "Die doppelte Menge macht kaum mehr Arbeit, und eine Hälfte lässt sich gut einfrieren." },

  "r-cheat-carbonara": { min: 20, steps: [
    "Nudeln kochen|250 g Spaghetti in reichlich Salzwasser nach Packungsangabe bissfest kochen. Vor dem Abgießen eine Tasse Nudelwasser aufheben.",
    "Ei-Käse-Creme rühren|Zwei ganze Eier und ein Eigelb mit 50 g geriebenem Parmesan und viel schwarzem Pfeffer verquirlen.",
    "Speck auslassen|Speckwürfel ohne Öl in eine kalte Pfanne geben und bei mittlerer Hitze 6–8 Minuten knusprig braten. Pfanne vom Herd nehmen und 1 Minute abkühlen lassen.",
    "Vermengen|Heiße Spaghetti in die Pfanne zum Speck geben. Ei-Käse-Creme und 4 EL Nudelwasser dazugeben und sofort zügig schwenken, bis eine cremige Sauce entsteht. Bei Bedarf mehr Nudelwasser dazugeben.",
    "Servieren|Den restlichen Parmesan darüberstreuen und gleich essen.",
  ], tip: "Der Herd muss dabei aus sein, sonst wird aus der Creme Rührei. Nehmt möglichst frische Eier." },

  "r-cheat-kaesespaetzle": { min: 35, steps: [
    "Zwiebeln rösten|Zwiebeln in dünne Ringe schneiden. Die Hälfte der Butter in einer großen Pfanne schmelzen und die Zwiebeln mit einer Prise Salz bei mittlerer Hitze 15–18 Minuten goldbraun braten, dabei öfter rühren. Herausnehmen.",
    "Salat vorbereiten|Salat waschen und zupfen. 2 EL Olivenöl, 2 EL Zitronensaft, Salz und Pfeffer verrühren und erst kurz vor dem Essen darübergeben.",
    "Spätzle braten|Restliche Butter in derselben Pfanne schmelzen. Spätzle 5–6 Minuten braten, bis sie heiß sind und leicht Farbe haben.",
    "Käse schmelzen|Käse in drei Portionen unterheben und jedes Mal schmelzen lassen. 3–4 EL Wasser dazugeben, damit er schön Fäden zieht. Mit Pfeffer und etwas Muskat würzen.",
    "Servieren|Röstzwiebeln darübergeben und mit dem Salat servieren.",
  ], tip: "Am besten schmeckt eine Mischung aus Bergkäse und Emmentaler." },

  "r-cheat-schnitzel": { min: 40, steps: [
    fries(400),
    "Gurkensalat anrühren|Gurke in dünne Scheiben hobeln, leicht salzen und 10 Minuten ziehen lassen. Wasser abgießen und mit 100 g Joghurt, etwas Zitronensaft und Pfeffer mischen.",
    "Schnitzel klopfen|Schnitzel zwischen Frischhaltefolie etwa 5 mm dünn klopfen, zum Beispiel mit einem kleinen Topf. Von beiden Seiten salzen und pfeffern.",
    "Panieren|Drei Teller vorbereiten: Mehl, verquirltes Ei, Semmelbrösel. Schnitzel nacheinander darin wenden. Die Brösel nur leicht andrücken, dann wird die Panade luftig.",
    "Ausbacken|10 EL Öl in einer großen Pfanne erhitzen, bis an einem Holzlöffel kleine Bläschen aufsteigen. Schnitzel einzeln je 2–3 Minuten pro Seite goldbraun braten und auf Küchenpapier abtropfen lassen.",
    "Servieren|Mit Zitronenspalten, Pommes und Gurkensalat servieren.",
  ], tip: "Bewegt die Pfanne beim Braten leicht hin und her, dann wellt sich die Panade wie im Gasthaus." },

  "r-cheat-wings": { min: 60, steps: [
    "Wings vorbereiten|Ofen auf 200 °C Umluft vorheizen. Hähnchenflügel sehr gut trocken tupfen und mit 2 EL Stärke, 1 EL Öl, Salz, Pfeffer und Paprikapulver mischen.",
    "Backen|Wings nebeneinander auf ein Blech mit Backpapier legen und 25 Minuten auf der mittleren Schiene backen.",
    "Pommes dazu|Wings wenden. Pommes auf einem zweiten Blech darunter einschieben. Beides weitere 15 Minuten backen.",
    "Glasieren|5 EL BBQ-Sauce mit 1 TL Honig verrühren. Wings damit bestreichen und noch 5–8 Minuten backen, bis die Glasur klebt und das Fleisch am Knochen nicht mehr rosa ist. Die Pommes sind dann auch fertig.",
    "Dip und Sticks|Joghurt mit gepresstem Knoblauch, etwas Salz und Pfeffer verrühren. Karotten in Sticks schneiden und dazu reichen.",
  ], tip: "Je trockener die Haut vor dem Backen ist, desto knuspriger werden die Wings." },

  "r-cheat-mac-cheese": { min: 40, steps: [
    "Nudeln kochen|250 g Makkaroni in Salzwasser 2 Minuten kürzer kochen, als auf der Packung steht. Sie garen im Ofen nach. Ofen auf 200 °C (Umluft 180 °C) vorheizen.",
    "Käsesauce kochen|30 g Butter schmelzen, 30 g Mehl einrühren und 1 Minute anschwitzen. 400 ml Milch nach und nach mit dem Schneebesen einrühren und 4 Minuten unter Rühren köcheln, bis sie dicklich ist.",
    "Käse schmelzen|Topf vom Herd nehmen. Drei Viertel vom Käse und 1 TL Senf einrühren, bis alles glatt ist. Mit Salz, Pfeffer und Paprikapulver abschmecken.",
    "Mischen|Makkaroni mit der Sauce mischen und in eine Auflaufform füllen. Restlichen Käse und die Semmelbrösel darüberstreuen.",
    "Überbacken|15–18 Minuten backen, bis die Oberfläche goldbraun ist.",
    "Salat dazu|Tomaten in Scheiben schneiden, salzen und mit etwas Olivenöl dazu servieren.",
  ], tip: "Kräftiger Cheddar bringt am meisten Geschmack." },

  "r-cheat-nachos": { min: 25, steps: [
    "Vorbereiten|Ofen auf 200 °C (Umluft 180 °C) vorheizen. Bohnen und Mais abgießen, abspülen und gut abtropfen lassen. Tomaten klein würfeln.",
    "Schichten|Die Hälfte der Tortilla-Chips auf einem Blech mit Backpapier verteilen. Die Hälfte von Bohnen, Mais und Käse darübergeben und mit dem Rest eine zweite Schicht machen.",
    "Überbacken|8–10 Minuten backen, bis der Käse geschmolzen ist und die Spitzen leicht braun werden.",
    "Guacamole rühren|Avocados mit einer Gabel zerdrücken. Mit Limettensaft, Salz und etwas fein gewürfelter Zwiebel verrühren.",
    "Anrichten|Tomaten, Chili und Koriander über die heißen Nachos geben. Guacamole und Joghurt als Dips dazustellen.",
  ], tip: "Gleich vom Blech essen, solange der Käse noch Fäden zieht." },

  "r-cheat-currywurst": { min: 35, steps: [
    fries(500),
    "Sauce ansetzen|Zwiebel sehr fein würfeln und in 1 EL Öl 4 Minuten glasig dünsten. 1 EL Currypulver einrühren und kurz mitrösten, bis es duftet.",
    "Sauce köcheln|8 EL Ketchup, 100 ml Wasser, 1 TL Brühe, 1 TL Honig und etwas Paprikapulver dazugeben. 8–10 Minuten bei kleiner Hitze köcheln lassen. Wer mag, püriert die Sauce glatt.",
    "Würste braten|Bratwürste in etwas Öl bei mittlerer Hitze rundum 10–12 Minuten goldbraun und durch braten.",
    "Servieren|Würste in Scheiben schneiden, Sauce darübergeben und mit etwas Currypulver bestäuben. Mit Pommes und Gurkenscheiben servieren.",
  ], tip: "Für die scharfe Variante eine Prise Chili mit in die Sauce geben." },

  "r-cheat-fish-chips": { min: 45, steps: [
    fries(500),
    "Remoulade rühren|Gewürzgurken fein würfeln und mit 3 EL Mayonnaise, etwas Zitronensaft und Pfeffer verrühren.",
    "Teig anrühren|100 g Mehl, 1 TL Backpulver und etwas Salz mischen. 150 ml eiskaltes Mineralwasser kurz einrühren, kleine Klümpchen sind in Ordnung.",
    "Fisch vorbereiten|Fisch sehr gut trocken tupfen, in vier Stücke schneiden, salzen und im restlichen Mehl wenden.",
    "Ausbacken|20 EL Öl in einen kleinen, hohen Topf geben und erhitzen, bis an einem Holzlöffel sofort Bläschen aufsteigen. Fischstücke durch den Teig ziehen und in zwei Portionen je 5–6 Minuten goldbraun backen, einmal wenden. Auf Küchenpapier abtropfen lassen.",
    "Erbsen erwärmen|Erbsen mit 3 EL Wasser 4 Minuten dünsten und salzen. Alles mit Zitronenspalten servieren.",
  ], tip: "Bleibt am Herd, solange das Öl heiß ist, und löscht heißes Fett nie mit Wasser." },

  "r-cheat-kaiserschmarrn": { min: 30, steps: [
    "Eier trennen|Eier trennen. Eiweiß mit einer Prise Salz steif schlagen.",
    "Teig rühren|Eigelbe, 150 g Mehl, 250 ml Milch und 1 EL Zucker glatt rühren. Den Eischnee vorsichtig unterheben, damit der Teig luftig bleibt.",
    "Stocken lassen|Die Hälfte der Butter in einer großen Pfanne bei mittlerer Hitze schmelzen. Teig hineingeben, Deckel auflegen und 6–8 Minuten backen, bis die Unterseite goldbraun ist.",
    "Wenden und zerreißen|Teig vierteln, die Stücke wenden und 3–4 Minuten weiterbacken. Mit zwei Pfannenwendern in mundgerechte Stücke zerreißen.",
    "Karamellisieren|Restliche Butter und 1 EL Zucker dazugeben und 2 Minuten schwenken, bis die Stücke glänzen.",
    "Servieren|Mit Apfelmus servieren und nach Belieben mit Puderzucker bestäuben.",
  ], tip: "Wer Rosinen mag, streut sie direkt nach dem Eingießen auf den Teig." },

  "r-cheat-loaded-fries": { min: 40, steps: [
    fries(600),
    "Chili ansetzen|Zwiebel und Paprika fein würfeln und in 1 EL Öl 5 Minuten braten. 1 TL Kreuzkümmel, Paprikapulver und Chili einrühren und kurz mitrösten.",
    "Chili köcheln|Passierte Tomaten, abgespülte Bohnen und abgetropften Mais dazugeben. 15 Minuten offen köcheln lassen, bis das Chili dick ist. Mit Salz und Pfeffer abschmecken.",
    "Guacamole rühren|Avocado mit einer Gabel zerdrücken und mit Limettensaft und Salz verrühren.",
    "Anrichten|Knusprige Pommes auf eine große Platte geben, Chili darüber verteilen und mit Guacamole und Koriander toppen.",
  ], tip: "Das Chili muss richtig dick sein, sonst werden die Pommes weich." },

  "r-cheat-tofu-doener": { min: 35, steps: [
    "Tofu pressen|Tofu in Küchenpapier wickeln und 10 Minuten mit etwas Schwerem belegen. Dann mit einem Sparschäler oder Messer in dünne Streifen schneiden.",
    "Würzen|Tofu mit 3 EL Sojasauce, 1 TL Kreuzkümmel, reichlich Paprikapulver und Pfeffer mischen und 5 Minuten ziehen lassen. 3 EL Stärke darüberstreuen und vorsichtig wenden.",
    "Gemüse schneiden|Salat in feine Streifen, Tomaten und Gurke in Scheiben, Zwiebel in dünne Ringe schneiden.",
    "Sauce rühren|Hummus mit Zitronensaft und 3–4 EL Wasser zu einer cremigen Sauce verrühren.",
    "Tofu braten|4 EL Öl in einer großen Pfanne stark erhitzen. Tofu in zwei Portionen je 5–6 Minuten knusprig braten, zwischendurch nur selten wenden.",
    "Füllen|Fladenbrot halbieren, im Ofen bei 200 °C 4 Minuten aufbacken und jede Hälfte zu einer Tasche aufschneiden. Mit Sauce bestreichen und mit Gemüse und Tofu füllen.",
  ], tip: "Für den Döner-Geschmack etwas Oregano und eine Prise Zimt an den Tofu geben." },
};
