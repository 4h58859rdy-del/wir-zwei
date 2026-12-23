// Ausführliche Zubereitung zu jedem Rezept (Mengen für 2 Personen).
// steps: "Überschrift|Beschreibung", tip: kleiner Hinweis zum Schluss.
// min: Gesamtzeit in Minuten, inklusive Schneiden und Backen.
// Öl, Salz, Pfeffer und Wasser werden vorausgesetzt.

export const rice = (g) => `Reis kochen|${g} g Reis in einem Sieb abspülen, mit ${g * 2} ml Wasser und einer Prise Salz aufkochen. Deckel drauf, kleinste Hitze, 12–15 Minuten quellen lassen (Vollkornreis braucht 30–35). Danach 5 Minuten ohne Hitze stehen lassen.`;
export const couscous = (g) => `Couscous ziehen lassen|${g} g Couscous mit einer Prise Salz in eine Schüssel geben, 150 ml kochendes Wasser darübergießen, abdecken und 5 Minuten stehen lassen. Mit einer Gabel auflockern. Bulgur stattdessen 10–12 Minuten kochen.`;

export const COOKING = {
  "r-haehnchen-reis-brokkoli": { min: 30, steps: [
    rice(150),
    "Vorbereiten|Hähnchen in 2–3 cm große Würfel schneiden, salzen und pfeffern. Brokkoli in kleine Röschen teilen, den Strunk schälen und in dünne Scheiben schneiden.",
    "Sauce anrühren|2 TL Honig, 2 TL Senf und 3 EL Wasser in einer Tasse verrühren.",
    "Hähnchen braten|1 EL Öl in einer großen Pfanne stark erhitzen. Hähnchen nebeneinander hineinlegen, 2 Minuten nicht bewegen, dann weitere 4–5 Minuten rundum goldbraun braten. Herausnehmen.",
    "Brokkoli garen|Brokkoli in dieselbe Pfanne geben, 5 EL Wasser dazu, Deckel drauf und 4–5 Minuten dünsten. Er soll noch leicht Biss haben.",
    "Zusammenbringen|Hähnchen zurück in die Pfanne, Sauce darübergeben und 1–2 Minuten einkochen lassen, bis alles glänzt. Mit dem Reis servieren.",
  ], tip: "Das Hähnchen ist fertig, wenn das dickste Stück innen weiß und nicht mehr glasig ist." },

  "r-chili-con-carne": { min: 40, steps: [
    "Schneiden|Zwiebel fein würfeln, Paprika entkernen und in 1 cm große Stücke schneiden. Bohnen und Mais in ein Sieb gießen und abspülen.",
    "Hack anbraten|1 EL Öl in einem großen Topf stark erhitzen. Hackfleisch hineingeben, 2 Minuten liegen lassen, dann krümelig braten, bis es nach 6–8 Minuten kräftig braun ist.",
    "Gemüse dazu|Zwiebel und Paprika einrühren und 4 Minuten mitbraten. 1 TL Kreuzkümmel, Paprikapulver und eine Prise Chili dazugeben und 1 Minute mitrösten.",
    "Köcheln|Passierte Tomaten und 150 ml Wasser angießen. Halb zugedeckt bei kleiner Hitze 15 Minuten köcheln lassen, gelegentlich umrühren.",
    rice(120),
    "Fertig machen|Bohnen und Mais ins Chili geben und 5 Minuten heiß werden lassen. Mit Salz, Pfeffer und Chili abschmecken und zum Reis servieren.",
  ], tip: "Schmeckt am nächsten Tag noch besser. Ihr könnt direkt die doppelte Menge kochen und einfrieren." },

  "r-sin-carne": { min: 40, steps: [
    "Schneiden|Zwiebel fein würfeln, Paprika in 1 cm große Stücke schneiden. Linsen, Bohnen und Mais getrennt abspülen.",
    "Anschwitzen|1 EL Öl in einem großen Topf bei mittlerer Hitze erwärmen. Zwiebel und Paprika 5 Minuten braten, bis die Zwiebel glasig ist.",
    "Würzen|1 TL Kreuzkümmel, Paprikapulver und eine Prise Chili einrühren und 1 Minute mitrösten, bis es duftet.",
    "Linsen kochen|150 g Linsen, passierte Tomaten und 350 ml Wasser dazugeben. Aufkochen, dann bei kleiner Hitze 15 Minuten köcheln lassen. Öfter umrühren, Linsen setzen gern an.",
    rice(120),
    "Fertig machen|Bohnen und Mais unterheben, 5 Minuten erwärmen und erst jetzt kräftig salzen. Mit Reis servieren.",
  ], tip: "Wird das Chili zu dick, einfach einen Schluck Wasser einrühren." },

  "r-lachs-ofen": { min: 45, steps: [
    "Ofen vorheizen|Backofen auf 200 °C Ober-/Unterhitze stellen und ein Blech mit Backpapier auslegen.",
    "Süßkartoffeln backen|Süßkartoffeln schälen und in 1–2 cm dicke Spalten schneiden. Mit 1 EL Öl, Salz und Paprikapulver mischen, nebeneinander aufs Blech legen und 20 Minuten backen.",
    "Bohnen kochen|Enden der grünen Bohnen abschneiden. Bohnen in kochendem Salzwasser 10 Minuten garen und abgießen. Roh sind sie giftig, deshalb die Zeit nicht abkürzen.",
    "Lachs vorbereiten|Lachs trocken tupfen, mit 1 TL Öl einreiben, salzen und pfeffern. Eine halbe Zitrone in Scheiben schneiden und darauflegen.",
    "Zusammen backen|Süßkartoffeln wenden. Lachs und Bohnen mit aufs Blech legen und alles weitere 12–14 Minuten backen.",
    "Servieren|Mit dem Saft der anderen Zitronenhälfte beträufeln.",
  ], tip: "Der Lachs ist gar, wenn er sich mit einer Gabel leicht in Stücke teilen lässt." },

  "r-lachs-bowl": { min: 25, steps: [
    rice(150),
    "Gemüse schneiden|Gurke in dünne Scheiben schneiden. Avocado halbieren, den Kern entfernen, das Fruchtfleisch in Streifen schneiden und mit etwas Limettensaft beträufeln, damit es nicht braun wird.",
    "Lachs braten|Haut vom Lachs entfernen, Fisch in 2–3 cm große Würfel schneiden. In 1 EL heißem Öl 4–5 Minuten rundum braten, bis er auch innen nicht mehr glasig ist.",
    "Glasieren|Pfanne vom Herd nehmen, 3 EL Sojasauce und 1 EL Limettensaft dazugeben und den Lachs vorsichtig darin wenden.",
    "Anrichten|Reis auf zwei Schalen verteilen, Lachs, Gurke und Avocado daraufsetzen, mit der Sauce aus der Pfanne beträufeln und mit Sesam bestreuen.",
  ], tip: "Sesam vorher 2 Minuten ohne Öl in der Pfanne rösten, das bringt viel Aroma." },

  "r-thunfisch-nudeln": { min: 25, steps: [
    "Wasser aufsetzen|Einen großen Topf mit 2 Litern Wasser und 2 TL Salz zum Kochen bringen.",
    "Sauce beginnen|Zwiebel und Knoblauch fein würfeln. In 1 EL Öl bei mittlerer Hitze 4 Minuten glasig braten, der Knoblauch darf nicht braun werden.",
    "Köcheln|Passierte Tomaten und 1 TL Kräuter dazugeben und offen 10 Minuten köcheln lassen.",
    "Nudeln kochen|200 g Nudeln nach Packungsangabe bissfest kochen, bei Vollkorn meist 8–10 Minuten. Vor dem Abgießen eine Tasse Kochwasser aufheben.",
    "Thunfisch dazu|Thunfisch abtropfen lassen und grob zerpflücken. Oliven halbieren. Beides in die Sauce geben und 2 Minuten erwärmen.",
    "Mischen|Nudeln in die Sauce geben, mit einem Schluck Kochwasser cremig rühren, mit Pfeffer und wenig Salz abschmecken.",
  ], tip: "Oliven und Thunfisch sind schon salzig, deshalb erst am Ende nachsalzen." },

  "r-garnelen-curry": { min: 30, steps: [
    "Garnelen vorbereiten|Tiefgekühlte Garnelen in einem Sieb unter kaltem Wasser auftauen lassen und mit Küchenpapier gut trocken tupfen.",
    rice(150),
    "Gemüse schneiden|Paprika in Streifen, Zucchini in halbe Scheiben schneiden.",
    "Anbraten|1 EL Öl in einer tiefen Pfanne erhitzen, Gemüse 4 Minuten braten. 2 EL Currypaste (oder 1 EL Currypulver) dazugeben und 1 Minute mitrösten.",
    "Kokosmilch dazu|Kokosmilch angießen, umrühren und 5 Minuten leicht köcheln lassen.",
    "Garnelen garen|Garnelen in die Sauce legen und 3–4 Minuten ziehen lassen, bis sie durchgehend rosa sind. Mit gehacktem Koriander bestreuen und mit Reis servieren.",
  ], tip: "Garnelen zum Schluss dazugeben. Kochen sie zu lange, werden sie zäh." },

  "r-haehnchen-curry": { min: 35, steps: [
    rice(150),
    "Schneiden|Zwiebel fein würfeln, Hähnchen in 2–3 cm große Stücke schneiden und salzen.",
    "Hähnchen anbraten|1 EL Öl in einer tiefen Pfanne stark erhitzen. Hähnchen 4–5 Minuten rundum anbraten, bis es außen Farbe hat, und herausnehmen.",
    "Curry anrösten|Zwiebel im Bratfett 4 Minuten glasig braten. 2 EL Currypaste (oder 1 EL Currypulver) dazugeben und 1 Minute rühren, bis es duftet.",
    "Köcheln|Kokosmilch angießen und den Bratensatz lösen. Hähnchen zurückgeben und 8–10 Minuten sanft köcheln lassen, bis es durch ist.",
    "Spinat unterheben|Spinat waschen, handvollweise einrühren und 1 Minute zusammenfallen lassen. Abschmecken und mit Reis servieren.",
  ], tip: "Ist das Curry zu scharf, hilft ein Löffel Joghurt oder etwas mehr Kokosmilch." },

  "r-linsen-dal": { min: 30, steps: [
    rice(100),
    "Vorbereiten|200 g Linsen im Sieb abspülen, bis das Wasser klar ist. Zwiebel und Knoblauch fein würfeln.",
    "Anschwitzen|1 EL Öl in einem Topf erwärmen. Zwiebel 5 Minuten goldgelb braten, Knoblauch und 1 EL Curry dazugeben und 1 Minute mitrösten.",
    "Kochen|Linsen, passierte Tomaten, Kokosmilch und 300 ml Wasser einrühren. Aufkochen und bei kleiner Hitze 15 Minuten köcheln lassen, dabei regelmäßig umrühren.",
    "Spinat dazu|Spinat waschen, unterheben und 1–2 Minuten zusammenfallen lassen. Kräftig mit Salz abschmecken und mit Reis servieren.",
  ], tip: "Das Dal dickt beim Stehen nach. Mit etwas heißem Wasser wird es wieder cremig." },

  "r-puten-wrap": { min: 25, steps: [
    "Dip rühren|Ein Viertel der Gurke grob reiben und mit den Händen ausdrücken. Mit dem Joghurt, Salz und Pfeffer verrühren und kalt stellen.",
    "Gemüse schneiden|Salat waschen, trocken schütteln und in Streifen schneiden. Tomaten und restliche Gurke in kleine Stücke schneiden.",
    "Pute braten|Pute in 1 cm dicke Streifen schneiden und mit Salz, Pfeffer und Paprikapulver würzen. In 1 EL heißem Öl 5–6 Minuten braten, bis sie innen nicht mehr rosa ist.",
    "Wraps erwärmen|Wraps nacheinander in einer trockenen Pfanne je 20–30 Sekunden pro Seite erwärmen, dann reißen sie beim Rollen nicht.",
    "Füllen und rollen|Dip auf die Mitte streichen, Salat, Gemüse und Pute darauflegen. Die Seiten einklappen und von unten fest aufrollen.",
  ], tip: "Den Rest für die Arbeit in Alufolie wickeln, Dip dann extra mitnehmen." },

  "r-burrito-bowl": { min: 30, steps: [
    rice(120),
    "Hähnchen würzen|Hähnchen in Streifen schneiden und mit 1 TL Kreuzkümmel, Salz, Pfeffer und 1 EL Öl mischen.",
    "Braten|Eine Pfanne stark erhitzen und das Hähnchen 6–7 Minuten rundum braun braten, bis es durch ist.",
    "Bohnen und Mais|Beides abspülen und abtropfen lassen. Für die letzten 2 Minuten mit in die Pfanne geben, damit es warm wird.",
    "Salsa machen|Tomaten klein würfeln, mit dem Saft einer halben Limette, Salz und Pfeffer mischen. Avocado in Scheiben schneiden.",
    "Anrichten|Reis auf zwei Schalen verteilen und alles nebeneinander daraufsetzen. Mit Limettenspalten servieren.",
  ], tip: "Ideal zum Vorbereiten: ohne Avocado hält sich die Bowl 2 Tage im Kühlschrank." },

  "r-tofu-stirfry": { min: 30, steps: [
    rice(150),
    "Tofu vorbereiten|Tofu in Küchenpapier wickeln und kräftig ausdrücken, dann in 2 cm große Würfel schneiden. Je trockener, desto knuspriger.",
    "Sauce rühren|2 EL Erdnussbutter, 3 EL Sojasauce und 4–5 EL heißes Wasser glatt rühren.",
    "Tofu braten|2 EL Öl in einer großen Pfanne stark erhitzen. Tofu 8 Minuten braten, dabei nur alle 2 Minuten wenden, bis er rundum goldbraun ist. Herausnehmen.",
    "Gemüse braten|Brokkoli in kleine Röschen, Paprika in Streifen, Karotten in dünne Scheiben schneiden. 5–6 Minuten bei starker Hitze braten, nach der Hälfte 3 EL Wasser dazugeben.",
    "Mischen|Tofu und Sauce unterheben, 1 Minute erwärmen und sofort mit Reis servieren.",
  ], tip: "Wird die Sauce zu fest, einen Löffel Wasser einrühren." },

  "r-shakshuka": { min: 30, steps: [
    "Schneiden|Zwiebel in feine Streifen, Paprika in dünne Streifen schneiden.",
    "Gemüse braten|1 EL Öl in einer großen Pfanne mit Deckel erwärmen. Zwiebel und Paprika 8 Minuten weich braten. 1 TL Kreuzkümmel und etwas Paprikapulver 1 Minute mitrösten.",
    "Sauce köcheln|Passierte Tomaten dazugeben, salzen, pfeffern und offen 8–10 Minuten einkochen, bis die Sauce dick ist.",
    "Eier hineingeben|Mit einem Löffel 6 Mulden in die Sauce drücken und in jede vorsichtig ein Ei schlagen. Eiweiß leicht salzen.",
    "Stocken lassen|Deckel drauf und bei kleiner Hitze 6–8 Minuten garen. Das Eiweiß soll fest sein, das Eigelb je nach Geschmack weich oder fest.",
    "Servieren|Feta darüberbröseln, direkt aus der Pfanne mit geröstetem Brot essen.",
  ], tip: "Erst wenn die Sauce richtig dick ist, halten die Mulden für die Eier." },

  "r-omelett": { min: 20, steps: [
    "Pilze braten|Champignons putzen und in Scheiben schneiden. In 1 EL Öl bei starker Hitze 5 Minuten braten, bis das Wasser verdampft ist und sie braun sind. Erst dann salzen.",
    "Spinat dazu|Spinat waschen, zu den Pilzen geben und 1 Minute zusammenfallen lassen. Alles auf einen Teller geben.",
    "Eier verquirlen|6 Eier mit 2 EL Wasser, Salz und Pfeffer mit einer Gabel verschlagen.",
    "Omelett stocken lassen|Pfanne auswischen, 1 TL Öl bei mittlerer bis kleiner Hitze erwärmen und die Hälfte der Eier hineingießen. 3–4 Minuten stocken lassen, bis die Oberfläche fast fest ist.",
    "Füllen|Die Hälfte vom Gemüse und Käse auf eine Seite geben, die andere Seite darüberklappen und 1 Minute ziehen lassen. Mit dem Rest das zweite Omelett backen.",
    "Servieren|Mit je einer Scheibe Brot servieren.",
  ], tip: "Kleine Hitze ist der Trick, dann wird es saftig statt trocken." },

  "r-rinder-pfanne": { min: 30, steps: [
    rice(150),
    "Sauce rühren|Knoblauch fein hacken und mit 3 EL Sojasauce, 1 TL Honig und 3 EL Wasser verrühren.",
    "Fleisch schneiden|Rindfleisch trocken tupfen und quer zur Faser in sehr dünne Streifen schneiden. Mit Rinderhack klappt es genauso.",
    "Scharf anbraten|1 EL Öl in der Pfanne sehr heiß werden lassen. Fleisch in zwei Portionen je 1–2 Minuten braun braten und herausnehmen. Hack braucht 6–8 Minuten und muss ganz durch sein.",
    "Brokkoli garen|Brokkoli in kleine Röschen teilen, in die Pfanne geben, 5 EL Wasser dazu und zugedeckt 4 Minuten dünsten.",
    "Fertig machen|Fleisch und Sauce dazugeben und 1–2 Minuten einkochen lassen. Mit Sesam bestreuen und mit Reis servieren.",
  ], tip: "Als Fleisch passt Hüfte oder Minutensteak. Immer in kleinen Portionen braten, sonst kocht es." },

  "r-schwein-ofengemuese": { min: 50, steps: [
    "Ofen vorheizen|Backofen auf 200 °C Ober-/Unterhitze stellen, ein Blech mit Backpapier auslegen.",
    "Gemüse schneiden|Kartoffeln in 2 cm große Würfel, Paprika und Zucchini in grobe Stücke, Zwiebel in Spalten schneiden.",
    "Kartoffeln zuerst|Kartoffeln mit 1 EL Öl, Kräutern und Salz mischen, aufs Blech geben und 15 Minuten vorbacken.",
    "Filet anbraten|Schweinefilet trocken tupfen, salzen und pfeffern. In 1 EL heißem Öl rundum 4–5 Minuten braun anbraten.",
    "Zusammen backen|Restliches Gemüse unter die Kartoffeln mischen, Filet darauflegen und weitere 18–20 Minuten backen.",
    "Ruhen lassen|Filet 5 Minuten in Alufolie ruhen lassen, dann in Scheiben schneiden und mit dem Gemüse servieren.",
  ], tip: "Mit einem Fleischthermometer seid ihr sicher: In der Mitte sollten es 70 °C sein." },

  "r-haehnchen-salat": { min: 30, steps: [
    "Quinoa kochen|100 g Quinoa im Sieb heiß abspülen, sonst schmeckt sie bitter. Mit 200 ml Wasser und etwas Salz 15 Minuten zugedeckt köcheln, dann abkühlen lassen.",
    "Hähnchen braten|Hähnchen salzen und pfeffern. In 1 EL Öl bei mittlerer Hitze je Seite 6–7 Minuten braten, bis es innen durch ist. 3 Minuten ruhen lassen und in Streifen schneiden.",
    "Gemüse vorbereiten|Rucola waschen und trocken schleudern. Tomaten in Spalten, Gurke in halbe Scheiben schneiden.",
    "Dressing rühren|2 EL Olivenöl, 2 EL Zitronensaft, Salz und Pfeffer in einem Glas schütteln.",
    "Mischen|Quinoa, Gemüse und Dressing mischen, auf Teller verteilen, Hähnchen und zerbröselten Feta daraufgeben.",
  ], tip: "Dressing erst kurz vor dem Essen dazugeben, dann bleibt der Rucola knackig." },

  "r-greek-bowl": { min: 20, steps: [
    couscous(120),
    "Kichererbsen vorbereiten|Kichererbsen abspülen und gut abtropfen lassen. Wer mag, röstet sie 5 Minuten in 1 EL Öl an.",
    "Gemüse schneiden|Gurke und Tomaten würfeln, Zwiebel in sehr feine Ringe schneiden, Oliven abtropfen lassen.",
    "Joghurt würzen|Joghurt mit Salz, Pfeffer und 1 TL Olivenöl glatt rühren.",
    "Anrichten|Couscous auf zwei Schalen verteilen, Gemüse und Kichererbsen daraufgeben, Feta darüberbröseln und mit dem Joghurt servieren.",
  ], tip: "Die Zwiebelringe 5 Minuten in kaltes Wasser legen, dann sind sie milder." },

  "r-falafel-bowl": { min: 40, steps: [
    "Ofen vorheizen|Backofen auf 200 °C Ober-/Unterhitze stellen, ein Blech mit Backpapier auslegen.",
    "Vorbereiten|Süßkartoffeln schälen und in 2 cm große Würfel schneiden. Kichererbsen abspülen und mit einem Tuch trocken reiben.",
    "Würzen|Beides mit 2 EL Öl, 1 TL Kreuzkümmel, Salz und Pfeffer mischen und nebeneinander aufs Blech legen.",
    "Backen|25–30 Minuten backen, nach der Hälfte einmal wenden. Die Süßkartoffeln sollen weich, die Kichererbsen knusprig sein.",
    "Anrichten|Spinat waschen und trocken schleudern, auf zwei Schalen verteilen. Alles vom Blech daraufgeben und mit gesalzenem Joghurt servieren.",
  ], tip: "Nur trockene Kichererbsen werden knusprig, das Abreiben lohnt sich." },

  "r-lasagne-zucchini": { min: 50, steps: [
    "Ofen vorheizen|Backofen auf 200 °C Ober-/Unterhitze stellen.",
    "Zucchini vorbereiten|Zucchini in 3–4 mm dünne Scheiben schneiden, salzen, 10 Minuten stehen lassen und trocken tupfen. So wird der Auflauf nicht wässrig.",
    "Hack anbraten|Zwiebel würfeln. Hack in 1 EL Öl 6–8 Minuten krümelig und braun braten, Zwiebel die letzten 3 Minuten mitbraten.",
    "Sauce kochen|Passierte Tomaten, 1 TL Kräuter, Salz und Pfeffer dazugeben und offen 8 Minuten einkochen.",
    "Schichten|In einer Auflaufform Zucchini und Hacksauce abwechselnd schichten, mit Sauce abschließen. Mozzarella in Scheiben darauflegen.",
    "Backen|20–25 Minuten backen, bis der Käse goldbraun ist. 5 Minuten stehen lassen, dann lässt er sich gut portionieren.",
  ], tip: "Lässt sich morgens vorbereiten. Aus dem Kühlschrank braucht der Auflauf 10 Minuten länger." },

  "r-bolognese-linsen": { min: 35, steps: [
    "Schneiden|Zwiebel, Karotten und Knoblauch sehr fein würfeln oder grob raspeln.",
    "Anschwitzen|In 1 EL Öl bei mittlerer Hitze 6–7 Minuten braten, bis das Gemüse weich ist und leicht Farbe hat.",
    "Sauce kochen|150 g abgespülte Linsen, passierte Tomaten, 1 TL Kräuter und 300 ml Wasser dazugeben. 15 Minuten bei kleiner Hitze köcheln lassen und öfter umrühren.",
    "Nudeln kochen|200 g Nudeln in reichlich Salzwasser nach Packungsangabe bissfest kochen. Eine Tasse Kochwasser aufheben.",
    "Abschmecken|Die Sauce mit Salz und Pfeffer abschmecken, bei Bedarf mit Kochwasser verdünnen.",
    "Servieren|Mit den Nudeln mischen und mit geriebenem Parmesan bestreuen.",
  ], tip: "Je feiner das Gemüse geschnitten ist, desto mehr erinnert die Sauce an klassische Bolognese." },

  "r-puten-geschnetzeltes": { min: 30, steps: [
    rice(150),
    "Schneiden|Pute in 1 cm dicke Streifen, Champignons in Scheiben, Zwiebel in feine Würfel schneiden.",
    "Pute anbraten|1 EL Öl stark erhitzen. Pute in zwei Portionen je 3–4 Minuten goldbraun braten, salzen, pfeffern und herausnehmen.",
    "Pilze braten|Pilze in derselben Pfanne 5 Minuten kräftig braten, Zwiebel 3 Minuten mitbraten. Mit 100 ml Wasser ablöschen und den Bratensatz lösen.",
    "Sauce binden|Pute zurückgeben und 3 Minuten köcheln, bis sie durch ist. Pfanne vom Herd ziehen, kurz abkühlen lassen, dann Joghurt und 1 TL Senf einrühren.",
    "Servieren|Abschmecken und mit dem Reis servieren.",
  ], tip: "Den Joghurt nicht mehr kochen lassen, sonst flockt er aus." },

  "r-ofenkartoffel-quark": { min: 50, steps: [
    "Kartoffeln backen|Ofen auf 200 °C Ober-/Unterhitze heizen. Kartoffeln gründlich waschen, längs halbieren, mit 1 EL Öl und Salz einreiben und mit der Schnittfläche nach unten 35–40 Minuten backen.",
    "Quark anrühren|Die halbe Gurke grob reiben und ausdrücken. Mit 300 g Quark, 1 TL Kräutern, 2–3 EL Wasser, Salz und Pfeffer cremig rühren.",
    "Lachs würzen|Lachs trocken tupfen, salzen und pfeffern. Restliche Gurke in Scheiben schneiden.",
    "Lachs braten|1 EL Öl in der Pfanne erhitzen. Lachs auf der Hautseite 4–5 Minuten braten, wenden und weitere 2–3 Minuten garen.",
    "Servieren|Kartoffeln mit einer Gabel leicht eindrücken, Quark daraufgeben, Lachs und Gurke dazulegen.",
  ], tip: "Mit einem Messer in die dickste Kartoffel stechen: Gleitet es leicht hinein, sind sie gar." },

  "r-eier-curry": { min: 30, steps: [
    "Eier kochen|6 Eier in kochendes Wasser legen und 9 Minuten kochen. Kalt abschrecken und pellen.",
    rice(150),
    "Basis braten|Zwiebel fein würfeln und in 1 EL Öl 5 Minuten goldgelb braten. 2 EL Currypaste (oder 1 EL Currypulver) 1 Minute mitrösten.",
    "Sauce kochen|Kokosmilch einrühren und 5 Minuten leicht köcheln lassen.",
    "Erbsen dazu|Gefrorene Erbsen direkt in die Sauce geben und 4 Minuten mitgaren. Mit Salz abschmecken.",
    "Servieren|Eier halbieren, mit der Schnittfläche nach oben in die Sauce legen, 1 Minute erwärmen und mit Reis servieren.",
  ], tip: "Ältere Eier lassen sich besser pellen als ganz frische." },

  "r-blumenkohl-curry": { min: 35, steps: [
    rice(120),
    "Blumenkohl vorbereiten|Blumenkohl in kleine, gleich große Röschen teilen und waschen. Kichererbsen abspülen.",
    "Anbraten|1 EL Öl in einem weiten Topf erhitzen. Blumenkohl 5–6 Minuten braten, bis er braune Stellen bekommt.",
    "Würzen|2 EL Currypaste (oder 1 EL Currypulver) dazugeben und 1 Minute mitrösten.",
    "Köcheln|Passierte Tomaten, Kokosmilch und Kichererbsen einrühren. Halb zugedeckt 12–15 Minuten köcheln, bis der Blumenkohl weich ist, aber nicht zerfällt.",
    "Servieren|Mit Salz und Pfeffer abschmecken und mit Reis servieren.",
  ], tip: "Die Röststellen am Blumenkohl geben das meiste Aroma, also nicht zu früh umrühren." },

  "r-haehnchen-kartoffel-blech": { min: 50, steps: [
    "Ofen vorheizen|Backofen auf 200 °C Ober-/Unterhitze stellen, ein Blech mit Backpapier auslegen.",
    "Gemüse schneiden|Kartoffeln in 2 cm große Würfel, Karotten in 1 cm dicke Scheiben, Zwiebel in Spalten schneiden.",
    "Vorbacken|Gemüse mit 1 EL Öl, Salz, Pfeffer und Paprikapulver mischen, auf dem Blech verteilen und 15 Minuten backen.",
    "Hähnchen würzen|Hähnchenbrust trocken tupfen und mit 1 EL Öl, Salz und Paprikapulver einreiben.",
    "Fertig backen|Gemüse wenden, Hähnchen dazulegen und weitere 20–25 Minuten backen.",
    "Ruhen lassen|Hähnchen 3 Minuten ruhen lassen, dann aufschneiden und mit dem Gemüse servieren.",
  ], tip: "Beim Einstechen muss klarer Saft austreten. Ist er rosa, noch 5 Minuten weiterbacken." },

  "r-tofu-bowl": { min: 30, steps: [
    rice(150),
    "Tofu vorbereiten|Tofu in Küchenpapier ausdrücken und in 2 cm große Würfel schneiden.",
    "Gemüse schneiden|Karotten in feine Streifen schneiden oder raspeln, Gurke in dünne Scheiben schneiden.",
    "Tofu braten|2 EL Öl stark erhitzen und den Tofu 8 Minuten rundum goldbraun braten, dabei nur ab und zu wenden.",
    "Teriyaki einkochen|3 EL Sojasauce, 1 TL Honig und 3 EL Wasser verrühren, zum Tofu geben und 1–2 Minuten einkochen, bis die Sauce klebrig glänzt.",
    "Anrichten|Reis in Schalen geben, Tofu und Gemüse daraufsetzen, restliche Sauce darüber und mit Sesam bestreuen.",
  ], tip: "Die Sauce wird schnell dunkel, beim Einkochen dabeibleiben." },

  "r-auberginen-hack": { min: 35, steps: [
    couscous(120),
    "Schneiden|Aubergine in 1,5 cm große Würfel schneiden und leicht salzen. Zwiebel und Knoblauch fein hacken, Tomaten würfeln.",
    "Aubergine braten|2 EL Öl stark erhitzen. Aubergine 7–8 Minuten braten, bis sie weich und braun ist. Herausnehmen.",
    "Hack braten|Hack in derselben Pfanne 6–8 Minuten krümelig und braun braten, Zwiebel und Knoblauch die letzten 3 Minuten dazugeben.",
    "Zusammen garen|Tomaten und Aubergine unterheben, salzen, pfeffern und 5 Minuten schmoren lassen.",
    "Servieren|Auf dem Couscous anrichten und mit einem großen Klecks gesalzenem Joghurt servieren.",
  ], tip: "Auberginen saugen viel Öl auf. Lieber einen Schluck Wasser dazugeben als mehr Öl." },

  "r-lauch-quiche": { min: 35, steps: [
    "Kartoffeln braten|Kartoffeln schälen und in 3 mm dünne Scheiben schneiden. In 1 EL Öl bei mittlerer Hitze zugedeckt 12 Minuten braten, zwischendurch wenden, bis sie weich sind.",
    "Lauch dazu|Lauch längs halbieren, gründlich waschen und in Ringe schneiden. Zu den Kartoffeln geben und offen 5 Minuten mitbraten.",
    "Eier verquirlen|6 Eier mit 2 EL Wasser, Pfeffer und wenig Salz verschlagen. Feta ist schon salzig.",
    "Stocken lassen|Eier gleichmäßig über das Gemüse gießen, Feta darüberbröseln und zugedeckt bei kleiner Hitze 10–12 Minuten stocken lassen, bis die Oberfläche fest ist.",
    "Servieren|Mit einem Pfannenwender lösen, auf ein Brett gleiten lassen und in Stücke schneiden.",
  ], tip: "Schmeckt auch kalt, zum Beispiel am nächsten Tag zur Arbeit." },

  "r-kuerbis-suppe": { min: 35, steps: [
    "Schneiden|Karotten schälen und in dünne Scheiben schneiden, Zwiebel würfeln, Linsen abspülen.",
    "Anschwitzen|Zwiebel und Karotten in 1 EL Öl 5 Minuten bei mittlerer Hitze braten.",
    "Kochen|Linsen, 700 ml Wasser und 2 TL Gemüsebrühe dazugeben. Aufkochen und 18–20 Minuten köcheln, bis die Karotten ganz weich sind.",
    "Pürieren|Kokosmilch dazugeben und alles mit dem Stabmixer fein pürieren. Ist die Suppe zu dick, etwas Wasser einrühren.",
    "Servieren|Noch einmal kurz erwärmen, mit Salz und Pfeffer abschmecken und mit geröstetem Brot servieren.",
  ], tip: "Beim Pürieren den Topf vom Herd nehmen, heiße Suppe spritzt." },
};
