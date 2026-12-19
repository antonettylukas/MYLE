/*
  Die Ratgeber von MYLE (myle.life/ratgeber und myle.life/ratgeber-<id>). Jeder Eintrag beantwortet eine Frage.
  frage, seitenTitel, beschreibung  Überschrift, Titel und Beschreibung für Suchmaschinen
  kurzantwort   die Antwort in 2–3 Sätzen, steht oben im Kasten „Kurz gesagt“
  abschnitte    [{ titel, absaetze, punkte? }]; art: "erfahrung" zeigt den Abschnitt als Zitat-Kasten von Lukas
  wannNicht, fragen, quellen   wie auf den Produktseiten; Quellen ohne url stehen nur als Text da
  produkt, verweis   Kasten mit Link auf die passende Produktseite und ihren Rechner
  verweis.weitere   optional: weitere Knöpfe [{ knopf, link }] zu anderen Produktseiten (link ohne Sprachordner, z. B. "akkusauger")
  weitereProdukte   optional: weitere Produktseiten, die den Ratgeber unter „Passende Ratgeber“ zeigen
  geprueft      Datum der letzten Prüfung (JJJJ-MM-TT)
  Neue Seite: Eintrag hier (und in en/fr/it) anlegen, dann python3 .github/pruefung/ratgeber_seiten.py,
  python3 .github/pruefung/sitemap.py und node .github/pruefung/vorrendern.js.
  Texte und Faktencheck: Thread „Produktrecherche“ (Ablage online-stellen/ratgeber/).
*/
const RATGEBER = [
  {
    id: "saugroboter-kleine-wohnung",
    produkt: "saugroboter",
    titel: "Lohnt sich ein Saugroboter für eine kleine Wohnung?",
    frage: "Lohnt sich ein Saugroboter für eine kleine Wohnung?",
    beschreibung: "Was ein Saug- und Wischroboter auf 30 bis 60 m² wirklich spart, wie laut er ist, wie viel Platz die Station braucht und wann er nichts für dich ist.",
    kurzantwort: "Ja, auch auf 30 bis 60 m² lohnt er sich für die meisten, und oft reicht schon ein Modell aus der Einstiegs- oder Mittelklasse. Saugst du sonst zweimal pro Woche und wischst einmal, sparst du laut meinem Rechner eine halbe bis knapp eine ganze Stunde pro Woche. Nichts für dich ist er, wenn die Station keinen Platz hat oder du vor dem Start nicht kurz aufräumen willst.",
    abschnitte: [
      {
        titel: "So viel Zeit sparst du auf 30 bis 60 m²",
        absaetze: [
          "Mein Rechner setzt fürs Saugen samt Vorbereitung etwa 5 Minuten plus 0,2 Minuten pro m² an, fürs Wischen 8 Minuten plus 0,25 Minuten pro m². Für die Pflege des Roboters zieht er 5 Minuten pro Woche ab.",
          "Bei zweimal Saugen und einmal Wischen pro Woche sparst du so auf 30 m² rund 33 Minuten pro Woche, auf 60 m² rund 52 Minuten. Das sind etwa 28 bis 45 Stunden im Jahr.",
          "Was der Rechner nicht zeigt: Mit einem Zeitplan fährt der Roboter, während du arbeitest, auf Wunsch jeden Tag. Deine Wohnung ist dann öfter sauber, als wenn du zweimal pro Woche selbst saugst."
        ]
      },
      {
        titel: "Meine Erfahrung nach 14 Jahren",
        absaetze: [
          "Ich nutze seit 14 Jahren Saugroboter und musste seitdem so gut wie nie mehr selbst saugen oder wischen. Der wichtigste Kniff: Zeitplan einstellen. Dann putzt er, während ich arbeite, und ich komme jeden Abend in eine saubere Wohnung."
        ],
        art: "erfahrung"
      },
      {
        titel: "Was schon ein günstiger Roboter kann",
        absaetze: [
          "Für eine kleine Wohnung brauchst du kein Spitzenmodell. Laser-Navigation gibt es schon in der unteren Preisklasse: Der Roboter legt eine Karte an und fährt in Bahnen. In der App stellst du den Zeitplan ein, lässt einzelne Räume putzen und sperrst Bereiche, etwa einen empfindlichen Teppich.",
          "Wenn du mehr ausgeben willst, achte vor allem auf zwei Dinge. Mit Kamera erkennt ein Roboter Kabel, Socken und Schuhe meist und fährt drumherum. Ohne Kamera fährt er eher darüber oder bleibt hängen: Bei smarthomeassistent.de erkannte ein günstiges Modell keins von 53 Hindernissen. Und willst du gründlich wischen lassen, nimm ein Modell, dessen Station auch die Mopps oder die Walze wäscht."
        ]
      },
      {
        titel: "Wie laut er ist",
        absaetze: [
          "Beim Saugen sind die meisten Roboter etwa 55 bis 70 Dezibel laut, ungefähr wie ein normales Gespräch. Ein klassischer Staubsauger kommt meist auf 70 bis 85 Dezibel. Richtig laut wird nur die Station, wenn sie ihn leer saugt: etwa 75 bis 90 Dezibel, aber nur ein paar Sekunden lang. In einer kleinen Wohnung lohnt sich der Zeitplan deshalb doppelt: Lass ihn fahren, wenn du nicht da bist."
        ]
      },
      {
        titel: "Platz für die Station",
        absaetze: [
          "Eine Station ist oft rund 40 cm breit und bis zu 60 cm hoch. Davor braucht der Roboter Platz, um einzufahren und anzudocken: Je nach Modell sollen vorne 0,8 bis 1,5 m frei bleiben und an den Seiten 5 bis 50 cm. Miss das vorher aus, gerade im Flur oder in einem kleinen Zimmer."
        ]
      },
      {
        titel: "Passt er unter Sofa und Bett?",
        absaetze: [
          "Die meisten Roboter sind etwa 9 bis 12 cm hoch, flache Modelle um 8 cm. Miss, wie viel Platz unter Sofa, Bett und Schränken ist, und plane etwas Luft ein. Wird es nur knapp, kommt er dort nicht zuverlässig drunter."
        ]
      },
      {
        titel: "Teppiche, Fransen und Kabel",
        absaetze: [
          "Hochflor und Teppiche mit Fransen bringen viele Roboter an ihre Grenzen: Fransen wickeln sich um die Bürste, und auf hohem Flor fahren sich manche fest. Schlag die Fransen unter den Teppich oder sperr ihn in der App. Kabel und Socken räumst du vor dem Start besser weg, bei Modellen ohne Kamera erst recht."
        ]
      },
      {
        titel: "Wie viel Strom er braucht",
        absaetze: [
          "Eine Putzrunde braucht nur wenige Hundertstel Kilowattstunden. Mehr macht die Station aus, die rund um die Uhr am Strom hängt: etwa 1 bis 4 Watt, also bis zu rund 35 kWh im Jahr. Beispielrechnungen kommen für Roboter und Station zusammen auf etwa 30 bis 60 kWh im Jahr.",
          "Beim Strom nehmen sich Roboter und Staubsauger mit Kabel nicht viel. Der Roboter spart dir also Zeit, nicht Strom."
        ]
      }
    ],
    verweis: {
      text: "Welche Modelle ich empfehle und wie viel Zeit du mit deinen eigenen Zahlen sparst, siehst du auf meiner Seite zum Saug- und Wischroboter.",
      knopf: "Zum Saug- und Wischroboter mit Rechner"
    },
    wannNicht: [
      "Für die Station fehlt der Platz: rund 40 cm an der Wand und davor 0,8 bis 1,5 m frei.",
      "Bei dir liegen viele Hochflor-Teppiche oder Teppiche mit Fransen, die du weder umschlagen noch sperren willst.",
      "Auf deinem Boden liegt oft viel herum, und du willst vor dem Start nicht kurz aufräumen.",
      "Deine Möbel stehen so tief, dass auch ein flaches Modell mit etwa 8 cm nicht drunter passt, und genau dort willst du sauber machen.",
      "Deine Türschwellen sind höher als etwa 2 cm: Das schaffen meist nur Modelle mit Kletterhilfe.",
      "Du saugst nur einmal pro Woche, wischst kaum und bist damit zufrieden: Dann spart er dir bei 30 m² laut meinem Rechner nur ein paar Minuten pro Woche."
    ],
    fragen: [
      {
        f: "Reicht ein günstiger Roboter für eine kleine Wohnung?",
        a: "Meist ja, wenn er per Laser navigiert. Dann fährt er in Bahnen, und du stellst in der App Zeitplan, Räume und Sperrzonen ein. Ohne Kamera räumst du Kabel und Socken vorher weg."
      },
      {
        f: "Kann er fahren, während ich im Homeoffice arbeite?",
        a: "Ja, aber du hörst ihn, ungefähr so laut wie ein Gespräch. Lass ihn lieber in der Mittagspause fahren, oder schick ihn in der App nur in die Räume, in denen du gerade nicht sitzt."
      },
      {
        f: "Brauche ich die Wischfunktion?",
        a: "Bei viel Hartboden wie Fliesen, Laminat oder Parkett auf jeden Fall: Der Boden bleibt sauber, und den Wischeimer brauchst du kaum noch. Hast du vor allem Teppich, oder wischt du ohnehin gern selbst, reicht ein Roboter, der nur saugt. Der kostet oft nur die Hälfte."
      },
      {
        f: "Schafft er Türschwellen?",
        a: "Die meisten Modelle schaffen Schwellen bis etwa 2 cm. Höhere schaffen Modelle mit Kletterhilfe, einige inzwischen mehr als 5 cm."
      },
      {
        f: "Was muss ich noch selbst machen?",
        a: "Alle paar Wochen den Staubbeutel wechseln und ab und zu die Bürste sauber machen. Beim Wischroboter füllst du Frischwasser nach und leerst das Schmutzwasser, sobald er Bescheid sagt. Lass es aber nicht tagelang stehen, sonst fängt es an zu riechen."
      }
    ],
    quellen: [
      {
        name: "Mein Rechner auf der Seite zum Saug- und Wischroboter",
        text: "die Zeiten für 30 und 60 m², die Annahmen stehen dort unter „So rechne ich“"
      },
      {
        name: "Stiftung Warentest: Saugroboter im Test (Juni 2026)",
        text: "Bauhöhe, Türschwellen, Größe der Stationen, Kabel vor dem Start hochlegen und Teppiche per App ausschließen"
      },
      {
        name: "Stiftung Warentest: Saug-Wisch-Roboter im Test (Dezember 2025)",
        text: "zwölf Roboter mit Station, auf Teppich überzeugen die meisten nicht"
      },
      {
        name: "ÖKO-TEST: „Saugroboter: Was kostet das pro Jahr?“ (August 2023)",
        text: "Akku rund 31 Wattstunden, Station 3 bis 4 Watt rund um die Uhr, Staubsauger mit Kabel fast immer günstiger"
      },
      {
        name: "netzwelt.de: Stromverbrauch von Saugrobotern (Februar 2026)",
        text: "69 Watt beim Saugen, etwa 4 Watt im Stand-by, rund 50 kWh im Jahr bei zwei Stunden täglich"
      },
      {
        name: "t-online: Staubsauger oder Saugroboter, was ist günstiger? (April 2026)",
        text: "35 bis 50 kWh im Jahr mit Station, nur wenig weniger als ein Staubsauger mit Kabel"
      },
      {
        name: "Heidelberg24 (September 2022) und drohnen.de (2019)",
        text: "weitere Rechnungen zum Strom von Saugrobotern im Vergleich zum Staubsauger"
      },
      {
        name: "smarthomeassistent.de: Leiser Saugroboter (August 2026)",
        text: "meist 55 bis 65 dB, Absaugen in der Station kurz 75 bis 80 dB"
      },
      {
        name: "netzwelt.de: Saugroboter-Lautstärke (Februar 2026) und Absaugstationen (März 2026)",
        text: "meist 60 bis 70 dB, 60 dB entsprechen einem normalen Gespräch, die Station für einige Sekunden 80 bis 90 dB"
      },
      {
        name: "testsiegertv.com: Absaugstationen (Juli 2021)",
        text: "Absaugen bis 90 dB, dauert nur wenige Sekunden"
      },
      {
        name: "home&smart: Flache Saugroboter im Test (November 2026)",
        text: "normale Roboter 9 bis 12 cm hoch, flache 7 bis 9 cm"
      },
      {
        name: "home&smart: LiDAR gegen Kamera (November 2026)",
        text: "der Laser baut die Karte, nur die Kamera erkennt ein Kabel als Kabel, sonst wickelt es sich um die Bürste"
      },
      {
        name: "home&smart: Saugroboter-Türschwellen-Test (September 2026)",
        text: "ohne Kletterhilfe meist 2 cm, einzelne Modelle deutlich mehr"
      },
      {
        name: "smarthomeassistent.de: Roborock fährt nicht unter Möbel (Juni 2023)",
        text: "ein paar Millimeter mehr reichen oft nicht, lieber Luft einplanen"
      },
      {
        name: "smarthomeassistent.de: Teppiche mit Fransen (Mai 2023) und Saugroboter für hohe Türschwellen (Juli 2026)",
        text: "Fransen wickeln sich um die Bürste, unter den Teppich schlagen hilft, einige Modelle klettern über 5 cm"
      },
      {
        name: "smarthomeassistent.de: Test Roborock Q10 S5+ (Juli 2026) und Test Roborock Q7 L5+ (Mai 2026)",
        text: "Laser-Navigation in der unteren Preisklasse, auf Hochflor festgefahren, keins von 53 Hindernissen erkannt"
      },
      {
        name: "netzwelt.de: Saugroboter-Navigation und Saugroboter für Teppiche (Februar 2026)",
        text: "Laser schon bei günstigeren Modellen, Karten und Sperrbereiche in der App, Hochflor und Fransen als Grenze"
      },
      {
        name: "Herstellerangaben und Anleitungen",
        text: "Platz vor und neben der Station laut Roborock (Q5 Pro, Q8 Max+), Kärcher (RCV 5) und Ecovacs, Maße der Stationen laut Kärcher und Anker, Lautstärke laut Hoover, Anker und Ecovacs, Strom, Teppichkanten und Türschwellen laut Anker"
      }
    ],
    geprueft: "2026-11-04",
    seitenTitel: "Lohnt sich ein Saugroboter für eine kleine Wohnung?"
  },
  {
    id: "airfryer-oder-backofen",
    produkt: "airfryer",
    geprueft: "2026-11-04",
    titel: "Airfryer oder Backofen: Was ist günstiger?",
    frage: "Airfryer oder Backofen: Was ist günstiger?",
    seitenTitel: "Airfryer oder Backofen: Was ist günstiger?",
    beschreibung: "Wie viel Strom Airfryer und Backofen pro Gericht brauchen, was das in Cent ausmacht und wann der Backofen gleichzieht.",
    kurzantwort: "Für kleine Mengen ist der Airfryer günstiger: In Tests braucht er pro Gericht oft nur die Hälfte des Stroms oder noch weniger. Bei 37 Cent pro kWh sparst du so etwa 13 bis 33 Cent pro Gericht. Brauchst du für eine große Menge mehrere Durchgänge, ist der Backofen gleich gut oder sogar günstiger.",
    abschnitte: [
      {
        titel: "So viel Strom braucht ein Gericht",
        absaetze: [
          "Mehrere Tests und Vergleiche zeigen, wie viel Strom dasselbe Gericht im Airfryer und im Backofen braucht. Die Kosten habe ich mit 37 Cent pro kWh gerechnet, dem Durchschnitt in Deutschland. In Österreich und der Schweiz liegt der Strompreis bei etwa 30 Cent, dort kostet jedes Gericht etwas weniger."
        ],
        tabelle: {
          kopf: ["Gericht","Airfryer","Backofen","Quelle"],
          zeilen: [
            ["Pommes, 2 Portionen","0,29 kWh (11 Cent)","0,86 kWh (32 Cent)","Which?, 2026"],
            ["Pommes, 1 Portion","0,35 kWh (13 Cent)","0,7 kWh (26 Cent)","inside digital, 2025"],
            ["Ofenkartoffel","0,39 kWh (15 Cent)","1,08 kWh (40 Cent)","Which?, 2026"],
            ["Ganzes Hähnchen","0,54 kWh (20 Cent)","1,16 kWh (43 Cent)","Which?, 2026"],
            ["Chicken Wings","0,2 bis 0,3 kWh (7 bis 11 Cent)","1,0 bis 1,2 kWh (37 bis 44 Cent)","stromguide.com über VOL.AT, 2025"]
          ]
        }
      },
      {
        titel: "Warum der Airfryer sparsamer ist",
        absaetze: [
          "Sein Garraum ist klein, und die heiße Luft ist schnell da. Vorheizen musst du meist gar nicht oder nur ein paar Minuten, ein Backofen braucht dafür etwa 10 bis 15 Minuten. Auch das Garen selbst dauert meist kürzer. Laut Stiftung Warentest sind Airfryer schneller als Backöfen und sparsamer im Stromverbrauch."
        ]
      },
      {
        titel: "Wann der Backofen gleichzieht",
        absaetze: [
          "Der Vorteil gilt, solange alles in einem Durchgang in den Korb passt. Kochst du für viele und brauchst zwei oder drei Durchgänge, schrumpft die Ersparnis, und bei großen Mengen ist der Backofen gleich gut oder günstiger.",
          "Für Pizza, Blechkuchen oder einen großen Auflauf bleibt der Ofen ohnehin die bessere Wahl. Dort zählt Fläche, und die hat der Airfryer nicht."
        ]
      },
      {
        titel: "Was das im Jahr ausmacht",
        absaetze: [
          "Machst du viermal pro Woche ein Gericht im Airfryer statt im Backofen, sparst du laut meinem Rechner bei 37 Cent pro kWh rund 42 Euro im Jahr. Bei 30 Cent pro kWh sind es rund 34 Euro. Kochst du nur einmal pro Woche warm, sind es gut 10 Euro.",
          "Nur wegen des Stroms lohnt sich ein Airfryer darum kaum. Mehr gewinnst du an Zeit: kein Vorheizen, kein Blech schrubben und kaum Abwasch, laut meinem Rechner etwa 18 Minuten pro Gericht."
        ]
      },
      {
        titel: "Meine Erfahrung",
        art: "erfahrung",
        absaetze: [
          "Seit ich meinen Airfryer habe, habe ich meine Pfannen nicht mehr benutzt. Und alles schmeckt besser: Gemüse wird knackiger und schmeckt intensiver, Hähnchen wird jedes Mal perfekt zart. Dazu habe ich quasi keinen Abwasch mehr. Es brennt nie etwas an, die Körbe packe ich einfach in die Spülmaschine oder wische sie am Ende mit einem feuchten Lappen aus."
        ]
      },
      {
        titel: "Wenn du beim Backofen bleibst",
        absaetze: [
          "Auch mit dem Ofen kannst du Strom sparen. Für die meisten Gerichte musst du ihn nicht vorheizen, nur bei manchen Teigen wie Biskuit oder Plätzchen. Mit Umluft stellst du die Temperatur etwa 20 Grad niedriger ein als bei Ober- und Unterhitze und sparst so Strom. Und bei langen Garzeiten schaltest du ihn 5 bis 10 Minuten früher aus, die Restwärme gart weiter."
        ]
      }
    ],
    verweis: {
      text: "Wie viel du mit deinem Strompreis und deinen Gerichten sparst und welche Airfryer ich empfehle, siehst du auf meiner Airfryer-Seite.",
      knopf: "Zum Airfryer mit Rechner"
    },
    wannNicht: [
      "Du kochst meist für vier oder mehr Personen auf einmal und müsstest im Airfryer mehrere Durchgänge machen.",
      "Du backst vor allem Pizza, Blechkuchen oder große Aufläufe.",
      "Du willst nur Strom sparen: Pro Gericht sind es Cent-Beträge, und bis sie den Kaufpreis wieder einspielen, dauert es eine Weile.",
      "Du kochst nur selten warm: Dann sparst du im Jahr nur wenige Euro.",
      "Auf deiner Arbeitsfläche ist kein Platz für ein weiteres Gerät."
    ],
    fragen: [
      { f: "Muss ich einen Airfryer vorheizen?", a: "Meist nicht, oder nur ein paar Minuten. Ein Backofen braucht dafür etwa 10 bis 15 Minuten." },
      { f: "Wie viel kostet ein Gericht im Airfryer?", a: "Meist braucht es 0,2 bis 0,5 kWh, bei 37 Cent pro kWh also etwa 7 bis 20 Cent. Im Backofen ist es für die gleiche Menge oft doppelt so viel oder mehr." },
      { f: "Ist Umluft im Backofen genauso sparsam?", a: "Umluft spart gegenüber Ober- und Unterhitze Strom, weil du etwa 20 Grad niedriger einstellen kannst. Für kleine Mengen bleibt der Airfryer trotzdem sparsamer, weil er einen viel kleineren Raum aufheizt." },
      { f: "Lohnt sich ein Airfryer für eine Person?", a: "Gerade dann. Bei kleinen Portionen ist der Unterschied zum Backofen am größten. Machst du meist nur eine Sache auf einmal, reicht ein Gerät mit einem Korb." }
    ],
    quellen: [
      { name: "Which?: „Air fryer vs oven“ (Oktober 2026)", text: "Strom pro Gericht gemessen, Pommes, Ofenkartoffel und ganzes Hähnchen, im Airfryer weniger als die Hälfte, bei mehreren Durchgängen schrumpft der Vorteil" },
      { name: "Choice: Air fryer gegen Backofen (Oktober 2023)", text: "drei Gerichte im Vergleich, im Airfryer etwa halb so viel Strom pro Stunde, der Backofen mit 15 Minuten Vorheizen" },
      { name: "inside digital: Mythen rund um den Airfryer (November 2025)", text: "Pommes im Airfryer etwa 0,35 kWh, im Backofen etwa 0,7 kWh, für große Mengen eher den Backofen" },
      { name: "VOL.AT mit Zahlen von stromguide.com (Oktober 2025)", text: "Chicken Wings im Backofen 1,0 bis 1,2 kWh, im Airfryer 0,2 bis 0,3 kWh, für Familien mit großen Mengen der Backofen" },
      { name: "testundtipps.de: Heißluftfritteuse oder Backofen (August 2026)", text: "Vorheizen 2 bis 3 Minuten statt 10 bis 15, je Durchgang Pommes 0,3 bis 0,5 kWh, bei großen Mengen etwa gleichauf" },
      { name: "home&smart (November 2026) und Utopia (August 2026)", text: "mehrere Durchgänge schmälern die Ersparnis, nur wegen des Stroms lohnt sich ein Airfryer kaum" },
      { name: "Stiftung Warentest: Heißluftfritteusen im Test (September 2026)", text: "Airfryer garen schneller als Backöfen und sind sparsamer, eine große Pommes-Portion garen viele nicht gleichmäßig" },
      { name: "ÖKO-TEST: Energie sparen beim Backofen (Januar 2026)", text: "Vorheizen meist unnötig, mit Umluft 20 Grad weniger, bei langen Garzeiten 10 Minuten früher ausschalten" },
      { name: "Bundeszentrum für Ernährung, über dpa und Utopia (August 2024)", text: "mit Umluft 20 bis 30 Grad weniger, ohne Vorheizen über 20 Prozent weniger Energie, 5 bis 10 Minuten früher ausschalten" },
      { name: "oesterreich.gv.at: Herde und Backöfen (März 2025)", url: "https://www.oesterreich.gv.at/de/themen/umwelt_und_klima/energie_und_ressourcen_sparen/2/Seite.2430150", text: "mit Umluft bis zu 20 Prozent weniger Energie, rechtzeitig abschalten und die Restwärme nutzen" },
      { name: "Mein Rechner auf der Airfryer-Seite", text: "Backofen etwa 1,0 kWh und Airfryer etwa 0,45 kWh pro Gericht, gegenüber dem Backofen 18 Minuten weniger für Vorheizen, Blech und Abwasch, die Annahmen stehen dort unter „So rechne ich“" },
      { name: "BDEW (Bundesverband der Energie- und Wasserwirtschaft): Strompreisanalyse August 2026", url: "https://www.bdew.de/media/documents/BDEW_Strompreisanalyse_082026.pdf", text: "37 Cent pro kWh für Haushalte in Deutschland" },
      { name: "E-Control (österreichische Regulierungsbehörde): Strompreismonitor Januar 2026", url: "https://www.e-control.at/documents/1785851/1811582/preismonitor_jan_26.pdf/b2376bf8-3337-4ba0-ad26-f98a443ab871?t=1767782911898", text: "im Schnitt etwa 30 Cent pro kWh bei den Landesversorgern in Österreich" },
      { name: "ElCom (Eidgenössische Elektrizitätskommission): Newsletter 9/2025", url: "https://www.elcom.admin.ch/dam/de/sd-web/znXqHISH0pFP/Newsletter_09-2025_D.pdf", text: "27,7 Rappen pro kWh für einen typischen Haushalt in der Schweiz 2026" },
      { name: "Herstellerangaben", text: "Vorheizen und Programme laut Cosori" }
    ]
  },
  {
    id: "saugroboter-haustiere",
    produkt: "saugroboter",
    geprueft: "2026-11-04",
    titel: "Saugroboter mit Haustieren: Worauf kommt es an?",
    frage: "Saugroboter mit Haustieren: Worauf kommt es an?",
    seitenTitel: "Saugroboter mit Haustieren: Worauf kommt es an?",
    beschreibung: "Welche Bürste, Station und Kamera ein Saug- und Wischroboter mit Hund oder Katze braucht, wie sich dein Tier gewöhnt und wann er nichts für dich ist.",
    kurzantwort: "Auf drei Dinge: eine Bürste, um die sich Tierhaare kaum wickeln, eine Station, die ihn leer saugt, und eine Kamera, die Hundehaufen meist erkennt und umfährt. In der App sperrst du dazu Napf, Katzenklo und Schlafplatz. Gerade mit Tier lohnt er sich: Saugst du wegen der Haare täglich, spart er dir bei 60 m² laut meinem Rechner rund zwei Stunden pro Woche.",
    abschnitte: [
      {
        titel: "So viel Zeit sparst du mit Tier",
        absaetze: [
          "Saugst du wegen der Haare jeden Tag, spart er dir bei 60 m² laut meinem Rechner knapp zwei Stunden pro Woche, samt Vorbereitung. Wischst du dazu einmal pro Woche, sind es gut zwei. Im Jahr kommen so 99 bis 119 Stunden zusammen, bei zweimal Saugen und einmal Wischen sind es 45.",
          "Der Roboter fährt dagegen jeden Tag nach Zeitplan, und du musst dafür so gut wie nichts tun."
        ]
      },
      {
        titel: "Meine Erfahrung mit Kater",
        art: "erfahrung",
        absaetze: [
          "Meinen ersten Saugroboter habe ich mir unter anderem wegen meines Katers gekauft, den ich zu der Zeit hatte. Der hat ständig Katzenstreu in der Wohnung verteilt, und das hat mich wahnsinnig gemacht. In meiner ersten und zweiten Wohnung damals hat mir der Roboter mit dem Katzenstreu sehr geholfen."
        ]
      },
      {
        titel: "Eine Bürste, um die sich Haare kaum wickeln",
        absaetze: [
          "Gummi statt Borsten hilft schon etwas. Entscheidend ist aber, wie die Hauptbürste gebaut und gelagert ist.",
          "Dreame zum Beispiel setzt bei einigen Robotern zwei Walzen ein, die nur auf einer Seite befestigt sind, die andere Seite ist offen. Drehung und Luftstrom schieben die Haare zu diesem offenen Ende, und dort werden sie abgesaugt. In Tests verfing sich so selbst langes Haar kaum.",
          "Ähnlich arbeiten andere Hersteller: Narwal hängt eine kegelförmige Bürste nur an einer Seite auf. Roborock teilt die Bürste in der Mitte, dort werden die Haare abgesaugt.",
          "Auf Hartboden putzen viele Roboter gut, auf Teppich zeigt sich der Unterschied. Wichtig für Tierhalter ist laut Stiftung Warentest das Urteil „Aufnehmen von Fasern“ auf Teppich. Dort reichen die Noten von gut bis mangelhaft."
        ]
      },
      {
        titel: "Eine Station, die ihn leer saugt",
        absaetze: [
          "Der Behälter im Roboter ist klein und mit Fell schnell voll. Ohne Station leerst du ihn mit Tier oft jeden Tag selbst. Eine Station saugt ihn nach dem Putzen leer, und du wechselst nur noch ab und zu den Beutel.",
          "Das ist je nach Modell alle paar Wochen bis Monate fällig, mit haarendem Tier eher früher. Meist schließt sich der Beutel beim Herausnehmen, so kommst du mit Staub und Haaren kaum in Berührung."
        ]
      },
      {
        titel: "Eine Kamera, die Hundehaufen erkennt",
        absaetze: [
          "Fährt ein Roboter durch einen Hundehaufen oder Erbrochenes, verteilt er es in der ganzen Wohnung. Ohne Kamera erkennt er so etwas in der Regel nicht. Modelle mit Kamera und KI erkennen es meist und fahren drumherum: In Tests mit nachgebauten Hundehaufen umfuhren gute Modelle fast alle.",
          "Eine Garantie gibt es aber nicht. Je flüssiger und flacher ein Malheur ist, desto eher übersieht es auch eine Kamera. Ist dein Tier noch jung, schon alt oder gerade krank, wirf vor dem Start kurz einen Blick auf den Boden."
        ]
      },
      {
        titel: "Napf, Katzenklo und Schlafplatz sperren",
        absaetze: [
          "Leg in der App Sperrzonen um Futter- und Wassernapf, Katzenklo und Schlafplatz an. So lässt der Roboter die Näpfe stehen, und dein Tier hat Plätze, an denen es ungestört bleibt."
        ]
      },
      {
        titel: "So gewöhnst du dein Tier an den Roboter",
        absaetze: [
          "Mit etwa 55 bis 70 Dezibel ist ein Roboter leiser als ein normaler Staubsauger. Kurz laut wird nur die Station, wenn sie ihn leer saugt. Gewöhn dein Tier trotzdem in kleinen Schritten an ihn.",
          "Lass dein Tier den Roboter zuerst ausgeschaltet beschnuppern. Danach startest du ihn in einem anderen Raum, auf leiser Stufe und während du zu Hause bist. Bleibt dein Tier ruhig oder wird es neugierig, gibt es ein Leckerli. Zwing es nie zum Roboter hin.",
          "Wichtig ist ein Rückzugsort, an den der Roboter nicht kommt. Erst wenn dein Tier entspannt bleibt, lässt du ihn nach Zeitplan fahren, während du unterwegs bist, beim Hund zum Beispiel während der Gassirunde."
        ]
      },
      {
        titel: "Ab und zu nachsehen: Bürste und Räder",
        absaetze: [
          "Bei einfachen Bürsten ziehst du mit Tier etwa einmal pro Woche aufgewickelte Haare ab, manche Hersteller nennen alle zwei Wochen. Bürsten gegen Verheddern brauchen das deutlich seltener. Haare sammeln sich außerdem an Seitenbürste und Rädern."
        ]
      }
    ],
    verweis: {
      text: "Welche Modelle ich empfehle, auch für Haushalte mit Haustieren, und wie viel Zeit du mit deinen eigenen Zahlen sparst, siehst du auf meiner Seite zum Saug- und Wischroboter.",
      knopf: "Zum Saug- und Wischroboter mit Rechner"
    },
    wannNicht: [
      "Deinem Tier passiert öfter ein Malheur, etwa weil es noch nicht stubenrein ist, und du willst kein Modell mit Kamera.",
      "Dein Tier gerät auch nach Wochen behutsamer Gewöhnung noch in Panik, sobald der Roboter fährt.",
      "Für die Station fehlt der Platz: Ohne sie leerst du den Behälter mit Tier oft jeden Tag selbst.",
      "Bei dir liegt vor allem Hochflor-Teppich: Dort holen viele Roboter Haare nicht gut heraus, und manche fahren sich fest.",
      "Näpfe, Körbchen und Spielzeug liegen jeden Tag woanders, und du willst sie weder wegräumen noch in der App sperren."
    ],
    fragen: [
      { f: "Erkennt der Roboter Hundekot?", a: "Mit Kamera und KI meist ja, ohne Kamera in der Regel nicht. Eine Garantie gibt es aber nicht, vor allem bei Flüssigem wie Erbrochenem." },
      { f: "Hat mein Hund oder meine Katze Angst vor dem Roboter?", a: "Manche Tiere anfangs schon, auch wenn er leiser ist als ein normaler Staubsauger. Mit Geduld und in kleinen Schritten gewöhnen sich viele daran." },
      { f: "Kann er Katzenstreu aufsaugen?", a: "Lose, trockene Streu kann er aufsaugen. Klumpen und feuchte Streu gehören aber nicht in den Roboter. Sperr darum eine kleine Zone ums Katzenklo, dann fährt er dort gar nicht erst hin." },
      { f: "Worauf achte ich, wenn ich auf Tierhaare allergisch bin?", a: "Auf einen echten HEPA-Filter und eine Station mit Beutel: Dann bleibt der feine Staub im Gerät, und beim Wechseln kommst du mit ihm kaum in Berührung. Eine Allergie behandeln kann ein Saugroboter aber nicht. Was dagegen hilft, lässt du am besten ärztlich abklären." },
      { f: "Wie viel Saugkraft brauche ich für Tierhaare?", a: "Die Empfehlungen gehen weit auseinander, von ein paar tausend bis über 20.000 Pascal. Verlässlicher ist das Testergebnis auf Teppich, denn dort zeigen sich die Unterschiede. Mindestens genauso wichtig ist eine Bürste, um die sich Haare gar nicht erst wickeln." }
    ],
    quellen: [
      { name: "Mein Rechner auf der Seite zum Saug- und Wischroboter", text: "die Zeiten für 60 m² bei täglichem Saugen mit und ohne Wischen und bei zweimal Saugen und einmal Wischen, die Annahmen stehen dort unter „So rechne ich“" },
      { name: "Stiftung Warentest: Saugroboter im Test (Juni 2026)", text: "Hindernistest mit einer Hundekot-Attrappe, für Tierhalter zählt das Aufnehmen von Fasern auf Teppich (von gut bis mangelhaft), Abwertung bei Störung durch lange Haare, für Hartboden gibt es deutlich mehr gute Roboter als für Teppich" },
      { name: "Stiftung Warentest: Saug-Wisch-Roboter im Test (Dezember 2025)", text: "auf Teppich überzeugen die meisten Roboter nicht" },
      { name: "c't (heise): Saugroboter mit Hinderniserkennung im Test (Dezember 2021)", text: "drei Roboter mit KI-Kamera umfuhren Attrappen von Hunde- und Katzenkot stets sicher" },
      { name: "Reviewed: iRobot Roomba j7+ gegen Samsung Jetbot AI+ (Juni 2023)", text: "Test mit nachgebauten Hundehaufen, der Roomba ohne eine Panne, der Jetbot stieß einen Haufen kurz an und wich dann aus" },
      { name: "smarthomeassistent.de: Erkennt ein Saugroboter Katzenkotze? (Mai 2023)", text: "Kot-Attrappen umfahren, keine Garantie bei Erbrochenem, flaches, flüssiges erkennt kein bekannter Roboter, sonst verteilt er das Malheur in der Wohnung" },
      { name: "smarthomeassistent.de: Saugroboter für Tierhaare (August 2026) und Absaugstation mit oder ohne Staubbeutel (Juni 2023)", text: "verhedderte Haare entfernst du von Hand, ein Beutel hält einen bis mehrere Monate und schließt sich beim Herausnehmen, so bleibt der Staub drin" },
      { name: "netzwelt.de: Saugroboter für Tierhaare (Februar 2026)", text: "in Borsten verfangen sich Haare, Gummibürsten und Bürsten gegen Verheddern sind besser, ohne Station mehrfach täglich leeren, Beutel nach etwa zwei Monaten, KI-Erkennung für Tiere, die nicht stubenrein sind, HEPA-Filter, Lauf in der Gassizeit, Sperrzonen am Schlafplatz" },
      { name: "netzwelt.de: Saugroboter für Teppiche (Februar 2026)", text: "Hochflor bringt selbst Oberklasse-Modelle an ihre Grenzen" },
      { name: "saugroboter-portal.de: Welche Hauptbürsten gibt es bei Saugrobotern? (September 2026)", text: "um Borsten wickeln sich lange Haare schneller, an Gummibürsten verfangen sie sich deutlich weniger, mit Tieren die bessere Wahl" },
      { name: "home&smart: Saugroboter gegen Tierhaare und Saugroboter für Allergiker (beide Oktober 2026)", text: "gummierte Hauptbürsten und Systeme gegen Verheddern, kleine Staubbehälter im Roboter, Saugkraft ab 20.000 Pa bei mehreren Tieren, HEPA-Filter ab Klasse H13, Staub im Beutel luftdicht verschlossen" },
      { name: "testundtipps.de: Saugroboter-Wartung (Oktober 2026)", text: "Hauptbürste je nach Hersteller jede Woche oder alle zwei Wochen reinigen, mit Tieren und langen Haaren kann das zu selten sein, Beutel alle 2 bis 4 Monate" },
      { name: "tink: Saugroboter mit Hund und Katze (Oktober 2026)", text: "erst ausgeschaltet kennenlernen lassen, im Nebenraum starten, anfangs nur, wenn du da bist, Rückzugsorte, Leckerli und Geduld" },
      { name: "robo-freunde.de: Katze und Saugroboter, Saugroboter für Katzenstreu und Saugroboter und Katzenkotze (2023)", text: "Gewöhnung in kleinen Schritten, nie zwingen, Sperrzonen um Napf und Katzenklo, Boden vor dem Start prüfen, je flüssiger, desto schwerer erkennt er es" },
      { name: "Mähroboter Guru: Katze an Saugroboter gewöhnen (Juli 2024)", text: "ausgeschaltet beschnuppern lassen, im Nebenraum auf leiser Stufe starten, Leckerli, nie zwingen, erst unter Aufsicht, dann nach Zeitplan" },
      { name: "netzwelt.de: Saugroboter-Lautstärke (Februar 2026) und Absaugstationen (März 2026)", text: "meist 60 bis 70 dB, die Station einige Sekunden 80 bis 90 dB, Beutel schließen sich bei der Entnahme selbst und halten zwei bis drei Monate, mit Tierhaaren fällt besonders viel Schmutz an" },
      { name: "smarthomeassistent.de: Leiser Saugroboter (August 2026) und testsiegertv.com: Absaugstationen (Juli 2021)", text: "meist 55 bis 65 dB, Absaugen in der Station ein paar Sekunden lang bis 90 dB" },
      { name: "Vacuum Wars: Dreame X50 Ultra Review (März 2025, aktualisiert September 2026)", text: "Doppelwalze an einem Ende verjüngt, die Haare wandern zu dieser Seite, im Test mit 18 cm langen Haaren verhedderte sich nichts" },
      { name: "home&smart: Dreame X50 Ultra Complete im Test (April 2026) und Dreame X60 Pro Ultra (September 2026)", text: "kein einziges langes Haar in den Walzen, deutlich weniger Wartung, beim X60 setzten sich selbst 1 m lange Haare nicht fest" },
      { name: "smarthomeassistent.de: Dreame X50 Ultra Complete (Juli 2026)", text: "im Haartest alle Haare aufgenommen, ohne Aufwicklung an Haupt- und Seitenbürste" },
      { name: "winfuture: Narwal Freo Z10 im Test (Juli 2025) und china-gadgets: Narwal Freo Z10 Ultra (Mai 2025)", text: "kegelförmige Hauptbürste, nur auf einer Seite aufgehängt, nach mehreren Läufen mit langen Haaren und Tierhaaren nahezu frei, die offene Walze verhindert Haarverwicklungen" },
      { name: "netzwelt.de: Roborock Qrevo Curv im Test (September 2024)", text: "zweigeteilte Hauptbürste, die Haare landen über die Lücke in der Mitte im Saugschacht" },
      { name: "testsiegertv.com: Roborock Qrevo Curv im Test (Februar 2025)", text: "zwei kleinere Bürsten bringen die Haare zur Mitte, dort werden sie abgesaugt, mit 5, 10 und 20 cm langen Haaren keine Einwicklungen, 38 cm lange wickelten sich erst auf und wurden dann abgesaugt" },
      { name: "Herstellerangaben und Ratgeber der Hersteller", text: "Ecovacs (keine Garantie bei Tierkot, Sperrzonen um Körbchen und Katzenklo, nasse oder verklumpte Streu nie aufsaugen, trockene Streu schon), Dreame (flache, feuchte Malheurs schwer zu erkennen, Sperrzonen um Katzenklo, Körbchen und Näpfe, Boden kurz prüfen), MOVA (Beutel mit Haustieren schneller voll, Haare an Bürsten und Rädern eventuell jede Woche entfernen), Roborock (Haare um die Radachsen und an der Seitenbürste regelmäßig entfernen), Ecovacs (Tierhaare wickeln sich um die Radachse), Dreame (HyperStream Detangling DuoBrush: zwei Walzen an einem Arm, nur auf einer Seite befestigt, Haare wandern zum freien Ende und werden dort abgesaugt, bis 30 cm ohne Verheddern, bei sehr vielen Haaren trotzdem säubern), Narwal (kegelförmige Walze an einem einzigen Arm), Roborock (DuoDivide: geteilte Bürste, Haare werden in der Mitte abgesaugt)" }
    ]
  },
  {
    id: "waschtrockner-oder-waschmaschine-und-trockner",
    produkt: "waschtrockner",
    geprueft: "2026-11-04",
    titel: "Waschtrockner oder Waschmaschine und Trockner: Was ist besser?",
    frage: "Waschtrockner oder Waschmaschine und Trockner: Was ist besser?",
    seitenTitel: "Waschtrockner oder Waschmaschine und Trockner?",
    beschreibung: "Platz, Strom, Wasser und Zeit im Vergleich: wann ein Waschtrockner besser passt, wann Waschmaschine und Wärmepumpentrockner, und was das im Monat ausmacht.",
    kurzantwort: "Hast du wenig Platz, ist der Waschtrockner die bequemere Wahl: ein Gerät, kein Umräumen, morgens rein und abends trocken. Hast du Platz für zwei Geräte und wäschst viel, sind Waschmaschine und Wärmepumpentrockner besser. Sie trocknen mehr auf einmal und brauchen fürs Trocknen oft nur die Hälfte des Stroms oder weniger.",
    abschnitte: [
      {
        titel: "Platz: ein Gerät oder zwei",
        absaetze: [
          "Ein Waschtrockner passt genau dorthin, wo sonst die Waschmaschine steht, und braucht dieselben Anschlüsse. Zwei Geräte nebeneinander brauchen doppelt so viel Stellfläche.",
          "Es geht aber auch platzsparend: Mit einem Zwischenbausatz stellst du den Trockner auf die Waschmaschine, nie umgekehrt. Dann brauchen beide nur die Fläche einer Waschmaschine, dafür Platz nach oben. Ohne Bausatz kann der Trockner beim Schleudern verrutschen."
        ]
      },
      {
        titel: "Wie viel du auf einmal trocknen kannst",
        absaetze: [
          "Ein Waschtrockner wäscht meist 7 bis 10 kg, trocknet aber nur 4 bis 6 kg. Eine volle Waschladung braucht also bis zu zwei Trockengänge, oder du hängst den Rest auf. Willst du in einem Rutsch waschen und trocknen, füllst du ihn darum nur gut halb.",
          "Ein eigener Trockner trocknet dagegen eine volle Ladung auf einmal. Und während er trocknet, wäscht die Maschine schon die nächste."
        ]
      },
      {
        titel: "Strom und Wasser",
        absaetze: [
          "Den größten Unterschied macht das Trocknen. Ein Wärmepumpentrockner braucht für eine volle Ladung meist etwa 1 bis 2 kWh. Ein Waschtrockner ohne Wärmepumpe braucht gut 2 kWh, und das für nur 6 kg. Für dieselbe Wäsche braucht der Wärmepumpentrockner darum oft nur die Hälfte des Stroms oder weniger.",
          "Viele Waschtrockner kühlen beim Trocknen außerdem mit Leitungswasser. Deshalb brauchen sie mehr Wasser als Waschmaschine und Trockner zusammen.",
          "Es gibt auch Waschtrockner mit Wärmepumpe. Sie brauchen weniger Strom und Wasser, und im Test von Stiftung Warentest mit vier Geräten war 2023 ein solches Modell Testsieger."
        ]
      },
      {
        titel: "Zeit: Was schneller fertig ist",
        absaetze: [
          "Gegenüber dem Wäscheständer sparen dir beide Lösungen Zeit: Aufhängen und Abnehmen kosten bei drei Wäschen pro Woche laut meinem Rechner rund eine halbe Stunde pro Woche.",
          "Waschen und Trocknen dauern im Waschtrockner mit voller Ladung oft 8 Stunden und mehr. Im Test von Konsument brauchten Wärmepumpentrockner für eine volle Ladung gut 2 bis gut 3 Stunden, dazu kommt das Waschen davor.",
          "Das muss dich aber nicht stören: Mit der Endzeit startet der Waschtrockner so, dass er fertig ist, wenn du heimkommst. Willst du an einem Tag mehrere Ladungen schaffen, sind zwei Geräte schneller."
        ]
      },
      {
        titel: "Meine Erfahrung",
        art: "erfahrung",
        absaetze: [
          "Ich habe einen Waschtrockner von Haier und will nie wieder ohne. Morgens kommt die Wäsche rein, und wenn ich von der Arbeit komme, ist sie gewaschen und getrocknet. Bügeln muss ich auch nicht mehr: Das Dampfprogramm i-⁠Refresh macht die Kleidung frisch, und sie kommt vor allem faltenfrei raus."
        ]
      },
      {
        titel: "Was es kostet",
        absaetze: [
          "In der Anschaffung ist ein Waschtrockner oft günstiger als Waschmaschine und Trockner zusammen. Dafür kostet das Trocknen mehr Strom: Bei drei Ladungen pro Woche und 37 Cent pro kWh sind es laut meinem Rechner gut 10 € im Monat, bei 30 Cent knapp 9 €.",
          "Ein Wärmepumpentrockner käme für dieselbe Wäsche oft mit der Hälfte oder weniger aus. Laut Stiftung Warentest können die höheren Betriebskosten den günstigeren Kaufpreis eines Waschtrockners über die Jahre wieder aufzehren."
        ]
      }
    ],
    verweis: {
      text: "Welchen Waschtrockner ich empfehle und was er dir mit deinen eigenen Zahlen an Zeit spart und an Strom kostet, siehst du auf meiner Waschtrockner-Seite.",
      knopf: "Zum Waschtrockner mit Rechner"
    },
    wannNicht: [
      "Du wäschst für eine große Familie mehrere Ladungen am Tag.",
      "Du willst volle Ladungen in einem Rutsch waschen und trocknen.",
      "Du hast Platz für zwei Geräte, nebeneinander oder gestapelt, und willst möglichst wenig Strom und Wasser verbrauchen.",
      "Du brauchst die Wäsche oft schnell wieder: Waschen und Trocknen dauern zusammen meist 8 Stunden und mehr.",
      "Dir ist besonders gleichmäßig trockene Wäsche wichtig: Viele Waschtrockner trocknen nicht so gut wie ein eigener Trockner."
    ],
    fragen: [
      { f: "Kann ich den Trockner auf die Waschmaschine stellen?", a: "Ja, mit einem passenden Zwischenbausatz und immer mit dem Trockner oben. Der Rahmen hält ihn fest und fängt die Vibrationen beim Schleudern ab. Am einfachsten klappt das mit zwei Geräten derselben Marke und Größe." },
      { f: "Trocknet ein Waschtrockner so gut wie ein Trockner?", a: "Meist nicht ganz: In Tests trocknen viele Waschtrockner ungleichmäßiger, und manchmal bleibt die Wäsche etwas feucht. Die besten Modelle schneiden aber gut ab. Wichtig ist, dass du ihn zum Trocknen nicht zu voll machst." },
      { f: "Warum braucht ein Waschtrockner beim Trocknen Wasser?", a: "Viele kühlen den warmen, feuchten Dampf mit Leitungswasser ab, damit er kondensiert und abläuft. Das sind je nach Gerät etliche Liter pro Trockengang. Es gibt aber auch Modelle, die dafür kein Wasser brauchen, etwa mit Wärmepumpe." },
      { f: "Lohnt sich ein Waschtrockner mit Wärmepumpe?", a: "Wenn du oft trocknest, ja. Er braucht weniger Strom und Wasser: Stiftung Warentest rechnete beim Testsieger von 2023 mit rund 760 € weniger Betriebskosten in zehn Jahren als bei den getesteten Geräten von Bosch und Siemens. Dafür kostet er in der Anschaffung deutlich mehr." }
    ],
    quellen: [
      { name: "Mein Rechner auf der Seite zum Waschtrockner", text: "die Stromkosten fürs Trocknen bei drei Ladungen pro Woche mit 2,2 kWh pro Ladung und die Zeit fürs Aufhängen und Abnehmen, die Annahmen stehen dort unter „So rechne ich“" },
      { name: "Verbraucherzentrale: Waschtrockner, Kombigeräte sind platzsparende Stromfresser (August 2026)", url: "https://www.verbraucherzentrale.de/wissen/energie/strom-sparen/waschtrockner-kombigeraete-sind-platzsparende-stromfresser-37060", text: "mehr Strom und Wasser als Waschmaschine und Trockner, Kühlen mit Wasser, wäscht 7 bis 9 kg und trocknet 4 bis 6 kg, sinnvoll vor allem in sehr kleinen Wohnungen" },
      { name: "Umweltbundesamt: Wäschetrockner (März 2026)", url: "https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/elektrogeraete/waeschetrockner", text: "Wärmepumpentrockner 73 bis 97 kWh pro 100 Trocknungen, ältere Geräte rund 340 kWh, Waschtrockner weniger effizient als zwei Einzelgeräte" },
      { name: "co2online: Stromverbrauch von Trockner und Waschmaschine (April 2023)", url: "https://www.co2online.de/energie-sparen/strom-sparen/strom-sparen-stromspartipps/waschmaschine-trockner/", text: "sparsamste Wärmepumpentrockner um 156 kWh im Jahr bei 7 kg, bis zu 80 % weniger Strom als ein Kondenstrockner" },
      { name: "HEA (Fachgemeinschaft für effiziente Energieanwendung): Waschtrockner", text: "Kühlwasser je nach Gerät 9 bis 35 Liter pro Trockengang, zum Trocknen nur die Hälfte bis zwei Drittel der Waschladung, eine volle Waschladung braucht bis zu zwei Trockengänge, Wärmepumpe spart Strom und Kühlwasser" },
      { name: "Stiftung Warentest: Waschtrockner im Test (Oktober 2023, aktualisiert Oktober 2026)", text: "ein Programm dauerte über neun Stunden, in der Anschaffung oft günstiger als zwei Geräte, die Betriebskosten können das mit der Zeit aufzehren" },
      { name: "t-online (Oktober 2023) und desired.de (Februar 2025) zum Waschtrockner-Test von Stiftung Warentest (Heft 11/2023)", text: "vier Geräte im Test, Testsieger AEG mit Wärmepumpe, niedrigster Strom- und Wasserverbrauch, rund 760 € weniger Betriebskosten in zehn Jahren als die Geräte von Bosch und Siemens" },
      { name: "Stiftung Warentest: Wäschetrockner im Test (September 2026)", text: "die Wärmepumpe senkt den Stromverbrauch erheblich, Kondens- und Ablufttrockner sind überholte Stromfresser" },
      { name: "Konsument (VKI): Wäschetrockner-Test (September 2026)", text: "Wärmepumpentrockner für 8 kg Baumwolle schranktrocken 0,90 bis 1,82 kWh, Programmdauer 136 bis 192 Minuten" },
      { name: "Which?: Washer-dryer or washing machine and tumble dryer (Oktober 2026)", text: "im Jahr 216 Pfund Strom für einen Waschtrockner gegen 118 Pfund für Waschmaschine und Wärmepumpentrockner, 7,5 Liter Wasser pro kg beim Trocknen, die meisten Waschtrockner trocknen schlechter als ein Trockner" },
      { name: "T3: Do washer dryers work as well as separates? (Februar 2022)", text: "trocknen schlechter, Wäsche bleibt oft feucht, mit zwei Geräten wäscht die nächste Ladung, während die erste trocknet" },
      { name: "Trusted Reviews: Washer dryer vs separates", text: "zwei Geräte brauchen etwa doppelt so viel Stellfläche und laufen gleichzeitig, Waschtrockner trocknen oft ungleichmäßig" },
      { name: "Utopia: Waschtrockner, das sind die Vor- und Nachteile (März 2023)", text: "trocknet meist nur 4 bis 6 kg, mehr Strom und Wasser, eher für kleine Haushalte" },
      { name: "Waschmaschinen-Kompass: Trockner auf Waschmaschine stellen (Oktober 2026)", text: "Verbindungsrahmen nötig, Trockner immer oben, ohne Rahmen kann er verrutschen" },
      { name: "Herstellerangaben und Energielabel", text: "Stapeln laut Siemens und Samsung (Trockner oben, passender Bausatz, gleiche Marke), Fassungsvermögen, Programmdauer und Strom fürs Waschen und Trocknen laut Energielabel von Haier, Hisense, Bosch und AEG" }
    ]
  },
  {
    id: "smarte-thermostate-mietwohnung",
    produkt: "thermostate",
    geprueft: "2026-11-04",
    titel: "Lohnen sich smarte Thermostate in der Mietwohnung?",
    frage: "Lohnen sich smarte Thermostate in der Mietwohnung?",
    seitenTitel: "Lohnen sich smarte Thermostate in der Mietwohnung?",
    beschreibung: "Was du als Mieter mit smarten Thermostaten sparst, was davon auf der Heizkostenabrechnung ankommt, ob du sie einbauen darfst und wann sie weniger bringen.",
    kurzantwort: "Meistens ja: Du schraubst sie ohne Handwerker an und beim Auszug wieder ab, und du kommst jeden Tag in eine warme Wohnung. Mit einem Heizplan sparst du außerdem rund 10 Prozent Heizenergie. Bei einer Zentralheizung kommt davon auf deiner Abrechnung meist die Hälfte bis gut zwei Drittel an, weil nur ein Teil der Kosten nach Verbrauch verteilt wird.",
    abschnitte: [
      {
        titel: "Was du mit einem Heizplan sparst",
        absaetze: [
          "Smarte Thermostate heizen nach deinem Plan: warm, wenn du da bist, und runtergedreht, wenn du schläfst oder arbeitest. Laut Umweltbundesamt und co2online sparst du damit rund 10 Prozent Heizenergie. Der ADAC rechnet in der Praxis mit 5 bis 8 Prozent.",
          "Wie viel es bei dir ist, hängt davon ab, wie oft du weg bist und wie du bisher heizt. Als Faustregel spart jedes Grad weniger rund 6 Prozent Heizenergie. Läuft deine Heizung bisher meist durch, sparst du mehr. Drehst du schon jeden Heizkörper zuverlässig selbst runter, sparst du weniger."
        ]
      },
      {
        titel: "Was davon auf deiner Abrechnung ankommt",
        absaetze: [
          "Hast du eine eigene Gastherme in der Wohnung, zahlst du dein Gas meist direkt beim Versorger. Dann kommt die ganze Ersparnis bei dir an.",
          "Bei einer Zentralheizung wird dagegen nur ein Teil der Kosten nach deinem Verbrauch verteilt, der Rest nach der Fläche. In Deutschland sind es 50 bis 70 Prozent, in Österreich mindestens 55 Prozent der Energiekosten. In der Schweiz sind es meist 50 bis 70 Prozent, wenn dein Haus nach Verbrauch abrechnet. Wie es bei dir aufgeteilt ist, siehst du auf deiner Heizkostenabrechnung an den Grund- und Verbrauchskosten.",
          "Ein Beispiel: Zahlst du 1.000 € im Jahr fürs Heizen, sind 10 Prozent davon 100 €. Werden bei dir 50 bis 70 Prozent nach Verbrauch verteilt, kommen davon etwa 50 bis 70 € bei dir an. In meinem Rechner wählst du dafür „Zentralheizung mit Abrechnung“, dann rechne ich mit 60 Prozent.",
          "In manchen Häusern wird gar nicht nach Verbrauch abgerechnet, sondern nur nach Fläche, in der Schweiz zum Beispiel oft in älteren Häusern. Dann spart vor allem das ganze Haus, und bei dir kommt nur wenig an."
        ]
      },
      {
        titel: "So siehst du, ob es wirkt",
        absaetze: [
          "In Deutschland müssen die Zähler für die Heizkosten ab 2027 aus der Ferne ablesbar sein. Sobald sie das sind, bekommst du jeden Monat eine Verbrauchsinfo. So siehst du Monat für Monat, ob dein Heizplan wirkt."
        ]
      },
      {
        titel: "Darfst du sie als Mieter einbauen?",
        absaetze: [
          "In Deutschland in der Regel ja, auch ohne Zustimmung deines Vermieters. Du tauschst nur den Drehregler am Ventil gegen das smarte Thermostat. Wasser musst du dafür nicht ablassen, und einen Handwerker brauchst du nicht.",
          "Heb die alten Regler gut auf und schraub sie beim Auszug wieder dran. Deine smarten Thermostate nimmst du dann in die nächste Wohnung mit. In Österreich und der Schweiz fragst du am besten kurz deinen Vermieter."
        ]
      },
      {
        titel: "Passen sie auf deine Heizkörper?",
        absaetze: [
          "Auf fast alle normalen Heizkörper. Die meisten Ventile haben ein Gewinde nach dem Standard M30 x 1,5. Für andere, zum Beispiel von Danfoss, liegen oft Adapter bei. Für eine Fußbodenheizung brauchst du dagegen ein Raumthermostat an der Wand."
        ]
      },
      {
        titel: "Bequemer als von Hand",
        absaetze: [
          "Dazu kommt die Bequemlichkeit: Kurz bevor du heimkommst, ist die Wohnung schon warm. Während du arbeitest, drehen die Thermostate selbstständig runter, und vergessen kannst du es auch nicht mehr.",
          "Drehst du bisher jeden Heizkörper morgens runter und abends wieder hoch, sparst du bei vier Heizkörpern laut meinem Rechner rund eine Viertelstunde pro Woche.",
          "Für den Anfang reicht ein Plan für die Werktage und einer fürs Wochenende. Stell zum Beispiel morgens und abends 21 Grad ein, 16 bis 17 Grad, wenn du weg bist, und nachts im Schlafzimmer 16 bis 18 Grad. Kälter als 16 Grad sollte es nicht werden, sonst steigt das Risiko für Schimmel."
        ]
      }
    ],
    verweis: {
      text: "Welche Thermostate ich empfehle, mit und ohne Zentrale, und was sie dir mit deinen eigenen Zahlen sparen, siehst du auf meiner Seite zu den smarten Heizkörper-Thermostaten.",
      knopf: "Zu den Thermostaten mit Rechner"
    },
    wannNicht: [
      "Du hast eine Fußbodenheizung: Dafür brauchst du ein Raumthermostat an der Wand.",
      "In deinem Haus werden die Heizkosten nur nach Fläche verteilt: Dann kommt von der Ersparnis bei dir nur wenig an.",
      "Du drehst schon jetzt jeden Heizkörper zuverlässig runter, wenn du gehst: Dann sparst du vor allem Mühe und weniger Geld.",
      "Du bist tagsüber fast immer zu Hause: Dann senkt der Heizplan vor allem nachts ab, und du sparst weniger."
    ],
    fragen: [
      { f: "Was mache ich beim Auszug?", a: "Du schraubst die smarten Thermostate ab und die alten Drehregler wieder dran. Das geht pro Heizkörper in wenigen Minuten. Die smarten Thermostate nimmst du mit, sie passen auch in der neuen Wohnung auf die meisten Heizkörper." },
      { f: "Stören sie den Heizkostenverteiler?", a: "Nein. Der Heizkostenverteiler sitzt auf dem Heizkörper und misst, wie viel Wärme der Heizkörper abgibt. Das Thermostat kommt dagegen ans Ventil. Heizt du weniger, zeigt der Verteiler einfach weniger an. Abnehmen oder verdecken solltest du ihn nicht." },
      { f: "Brauche ich eine Zentrale?", a: "Nicht unbedingt. Manche Thermostate gehen direkt ins WLAN, und mit einer FRITZ!Box ist dein Router schon die Zentrale. Am besten schneiden in Tests aber Modelle mit Zentrale ab. Die Zentrale kostet einmal extra, und beim Umzug nimmst du sie einfach mit." },
      { f: "Wann habe ich den Kaufpreis wieder drin?", a: "Das hängt davon ab, wie viele Heizkörper du ausstattest und was bei dir ankommt. Laut Stiftung Warentest rechnet sich die Anschaffung erst langfristig, der ADAC kommt in seinem Beispiel mit fünf Thermostaten auf knapp vier Jahre. Bei einer Zentralheizung dauert es länger, weil nur ein Teil der Ersparnis bei dir ankommt. Die Bequemlichkeit hast du dagegen ab dem ersten Tag." }
    ],
    quellen: [
      { name: "Umweltbundesamt: Heizen, Raumtemperatur (Oktober 2023)", url: "https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/heizen-bauen/heizen-raumtemperatur", text: "programmierbare Thermostate sparen etwa 10 % Energie, bei einigen Stunden Abwesenheit und nachts absenken, im Schlafzimmer 17 °C" },
      { name: "Verbraucherzentrale Hamburg: Gut geheizt durch den Winter (Dezember 2025)", url: "https://www.vzhh.de/themen/bauen-wohnen-energie/heizung/gut-geheizt-durch-den-winter", text: "jedes Grad weniger spart etwa 6 Prozent Heizenergie, kälter als 16 °C sollte es nicht sein, sonst kann sich Schimmel bilden, smarte Thermostate lassen sich auch in Mietwohnungen nachrüsten" },
      { name: "co2online: Pressemitteilung zu programmierbaren Thermostaten (Oktober 2023)", text: "rund zehn Prozent weniger Heizkosten, Mieter brauchen keine Genehmigung des Vermieters, die alten Thermostate vor dem Auszug wieder anbringen" },
      { name: "ADAC: Smarte Heizkörperthermostate (Oktober 2026)", text: "in der Praxis 5 bis 8 Prozent weniger Heizkosten, Mieter können sie in der Regel selbst einbauen, alte Thermostate aufheben und beim Auszug zurückbauen, Fußbodenheizung braucht ein Raumthermostat, im Beispiel mit fünf Thermostaten nach knapp vier Jahren bezahlt" },
      { name: "ista: Smarte Thermostate zwischen Energieeffizienz und Datenschutz (Oktober 2026)", text: "nur den Thermostatkopf zu tauschen braucht in der Regel keine Zustimmung des Vermieters, beim Auszug den ursprünglichen Zustand wiederherstellen" },
      { name: "Heizkostenverordnung, § 7 und § 6a", url: "https://www.gesetze-im-internet.de/heizkostenv/__7.html", text: "mindestens 50 und höchstens 70 Prozent der Kosten einer zentralen Heizung nach Verbrauch, der Rest nach Fläche, mit fernablesbaren Zählern seit 2022 jeden Monat eine Verbrauchsinformation" },
      { name: "mein-nebenkostenrechner.de: § 7 Heizkostenverordnung (September 2026)", text: "der Vermieter wählt zwischen 50 und 70 Prozent nach Verbrauch, zum Beispiel 50/50 oder 30/70, in manchen älteren Häusern mit Öl oder Gas sind 70 Prozent Pflicht" },
      { name: "mietrecht.org: Aufteilung von Grund- und Verbrauchskosten", text: "50 bis 70 Prozent nach Verbrauch, die Grundkosten nach Wohnfläche oder umbautem Raum" },
      { name: "Arbeiterkammer Wien: Heizkostenabrechnung nach dem HeizKG", url: "https://wien.arbeiterkammer.at/beratung/Wohnen/Heizkostenabrechnung/Heizkostenabrechnung_nach_dem_HeizKG.html", text: "gilt für Häuser ab vier Wohnungen mit gemeinsamer Heizung, nicht für Gasetagenheizungen, 55 bis 85 Prozent der Energiekosten nach Verbrauch, die übrigen Kosten nach Fläche" },
      { name: "Heizkostenabrechnungsgesetz, § 10 (jusline.at)", text: "mindestens 55 und höchstens 85 Prozent der Energiekosten nach Verbrauch, der Rest nach Nutzfläche" },
      { name: "ista Österreich und Techem Österreich zum Heizkostenabrechnungsgesetz", text: "mindestens 55 Prozent der Energiekosten nach Verbrauch, die Grundkosten also höchstens 45 Prozent, gilt nicht für Etagenheizungen" },
      { name: "WEKA Schweiz: Verteilschlüssel für Nebenkosten (Juni 2025)", text: "Grundkosten meist 30 bis 50 Prozent der Heizkosten, nach Verbrauch abrechnen müssen vor allem Neubauten und gesamtsanierte Häuser, sonst meist nach Fläche verteilt" },
      { name: "ista Schweiz: Broschüre zur Heizkostenabrechnung", text: "Grundkosten 30 bis 50 Prozent nach Wohnfläche, der Rest nach Verbrauch" },
      { name: "Bundesamt für Energie: Abrechnungsmodell für die verbrauchsabhängige Heizkostenabrechnung (2004)", text: "Grundkosten 30 bis 50 Prozent, verbrauchsabhängige Kosten 50 bis 70 Prozent" },
      { name: "Konferenz Kantonaler Energiedirektoren: Vollzugshilfe EN-113 (Dezember 2018)", text: "Abrechnung nach Verbrauch Pflicht bei Neubauten und Gesamterneuerungen ab fünf Wohnungen, einige Kantone haben die Nachrüstpflicht für bestehende Häuser aufgehoben" },
      { name: "Blick: Heizkostenabrechnung in alten Liegenschaften (Oktober 2022) und Kostenabrechnung sorgt für Ärger (Dezember 2022)", text: "in älteren Häusern ohne Wärmezähler oft nach Quadratmetern oder Kubikmetern verteilt, egal wie viel jemand heizt" },
      { name: "Berliner Mieterverein: Gasversorgung (BGH, Juni 2018) und Erfassungsgeräte für die Heizkostenabrechnung (September 2025)", text: "bei eigenem Gasanschluss kommt der Liefervertrag zwischen Versorger und Mieter zustande, Heizkostenverteiler sitzen direkt am Heizkörper, die Anzeige hängt auch von den Thermostatventilen ab, Manipulation ist strafbar" },
      { name: "Berliner MieterGemeinschaft: Heizkostenverteiler", text: "sitzt mittig auf dem Heizkörper, elektronische Geräte messen den Unterschied zwischen Heizkörper und Raumluft, Verkleidungen und Vorhänge verfälschen die Anzeige" },
      { name: "Gewobag: Informationen zum Heizkostenverteiler (August 2025)", text: "misst direkt am Heizkörper Raum- und Heizkörpertemperatur, ist verplombt" },
      { name: "ista: Monatliche Verbrauchsinformation (Oktober 2026), Haufe und Haus & Grund Chemnitz", text: "nicht fernablesbare Zähler bis 31.12.2026 nachrüsten oder tauschen, ab dem Einbau fernablesbarer Zähler jeden Monat eine Verbrauchsinformation" },
      { name: "Stiftung Warentest: Smarte Heizkörperthermostate im Test (Heft 9/2023)", text: "die Anschaffung rechnet sich erst langfristig, Modelle mit Zentrale vorn, das FRITZ!-Modell fast so gut wie der Testsieger" },
      { name: "smarthomeassistent.de: Bestenliste Heizkörperthermostate (Oktober 2026)", text: "Platz 1 und 2 mit Zentrale, kein Modell, das direkt ins WLAN geht, unter den ersten zehn" },
      { name: "homeandsmart: Thermostat tauschen", text: "die meisten Ventile mit Gewinde M30 x 1,5, Adapter für andere, kein Wasser ablassen, kein Handwerker, in wenigen Minuten erledigt, Fußbodenheizung braucht ein Raumthermostat" },
      { name: "Herstellerangaben", text: "Gewinde M30 x 1,5 und beiliegende Adapter, zum Beispiel für Danfoss-Ventile, laut eQ-3 (Homematic IP), AVM (FRITZ!) und Bosch, Montage ohne Wasser ablassen und ohne Spezialwerkzeug laut eQ-3" }
    ]
  },
  {
    id: "saugroboter-oder-akkusauger",
    produkt: "saugroboter",
    geprueft: "2026-11-13",
    weitereProdukte: ["akkusauger"],
    titel: "Saugroboter oder Akku-Staubsauger: Was passt zu mir?",
    frage: "Saugroboter oder Akku-Staubsauger: Was passt zu mir?",
    seitenTitel: "Saugroboter oder Akku-Staubsauger: Was passt zu mir?",
    beschreibung: "Was ein Saug- und Wischroboter und ein Akku-Staubsauger besser können, wie viel Zeit sie sparen und warum oft beides zusammen am besten passt.",
    kurzantwort: "Ein Saug- und Wischroboter passt, wenn deine Böden ohne dich sauber werden sollen, ein Akku-Staubsauger, wenn du schnell selbst saugen willst, auch auf Treppe, Sofa und im Auto. Laut meinem Rechner spart dir der Roboter bei 70 m² rund eine Stunde pro Woche, wenn du sonst zweimal saugst und einmal wischst. Mit dem Akku-Staubsauger saugst du weiter selbst, nur schneller. Für viele Wohnungen ist beides zusammen am bequemsten: der Roboter für die Böden und ein günstiger Akku-Staubsauger für die Stellen, an die er nicht kommt.",
    abschnitte: [
      {
        titel: "Was jeder am besten kann",
        absaetze: [
          "Der Saug- und Wischroboter nimmt dir das Saugen und Wischen ab. In der App stellst du einen Zeitplan ein, und er putzt, während du bei der Arbeit bist. Danach fährt er in seine Station. Bei vielen Modellen saugt sie ihn leer und wäscht auch die Wischwalze oder die Mopps.",
          "Den Akku-Staubsauger führst du selbst, aber ohne Kabel und Umstecken. Du nimmst ihn von der Wand, saugst die Krümel unterm Esstisch weg und hängst ihn zurück. Mit einem Handgriff wird er zum Handsauger für Sofa, Treppe und Auto."
        ]
      },
      {
        titel: "So viel Zeit sparst du",
        absaetze: [
          "Mein Rechner setzt fürs Saugen auf 70 m² samt Vorbereitung rund 19 Minuten an, fürs Wischen rund 26 Minuten. Für die Pflege des Roboters zieht er 5 Minuten pro Woche ab. Saugst du zweimal pro Woche und wischst einmal, spart dir der Roboter so rund eine Stunde pro Woche, gut 50 Stunden im Jahr.",
          "Mit dem Akku-Staubsauger saugst du weiter selbst. Er spart dir das Herausholen, Einstecken und Umstecken: laut meinem Rechner auf 70 m² gut 5 Minuten pro Mal und 2 Minuten, wenn du schnell Krümel wegsaugst. Saugst du zweimal pro Woche und dreimal schnell zwischendurch, ist das gut eine Viertelstunde."
        ]
      },
      {
        titel: "Wo der Roboter an Grenzen kommt",
        absaetze: [
          "Treppen schaffen gängige Roboter nicht, und die Station bleibt an einem Ort. Wohnst du auf zwei Etagen, trägst du ihn hoch, oder du saugst die Treppe und das obere Stockwerk mit dem Akku-Staubsauger.",
          "Ecken, Kanten und den Streifen direkt an der Fußleiste putzt er meist weniger gründlich. Auf hohem Teppich saugt ein Sauger, den du führst, gründlicher. Laut Stiftung Warentest kommen selbst die besten Roboter an Leistung und Filterwirkung eines guten Staubsaugers nicht heran.",
          "Außerdem braucht er einen freien Boden: Kabel, Socken und Spielzeug räumst du vor dem Start kurz weg. Dafür kommt er unter Bett und Sofa, wenn dort genug Platz ist.",
          "Große Wohnungen schafft er trotzdem: Im Test von Stiftung Warentest kamen die besten Roboter mit einer Akkuladung auf bis zu 193 m². Reicht der Akku nicht, fahren viele zum Laden in die Station und putzen danach weiter."
        ]
      },
      {
        titel: "Worauf du beim Akku-Staubsauger achten solltest",
        absaetze: [
          "Im gemeinsamen Test von Stiftung Warentest und Konsument saugten die besten Akku-Staubsauger so gut wie Bodenstaubsauger mit Kabel. Achten solltest du vor allem auf den Akku: Was Hersteller als Laufzeit angeben, gilt meist für die schwächste Stufe. Auf höchster Stufe halten viele nur 10 bis 15 Minuten durch.",
          "Für eine große Wohnung lohnt sich darum ein Modell mit Wechselakku. Einen zweiten Akku musst du laut Konsument aber meist extra kaufen. Der Staubbehälter ist klein, und beim Leeren staubt es etwas. Nach einigen Jahren lässt der Akku nach, achte deshalb darauf, dass es Ersatz-Akkus gibt."
        ]
      },
      {
        titel: "Beides zusammen: So teilen sie sich die Arbeit",
        absaetze: [
          "Für viele Wohnungen ist das die bequemste Lösung. Der Roboter fährt nach Zeitplan und hält die Böden sauber, auf Wunsch jeden Tag. Den Akku-Staubsauger nimmst du nur noch für Krümel nach dem Essen, für Treppe, Sofa und Auto und ab und zu für Ecken und Fußleisten."
        ]
      },
      {
        titel: "Meine Erfahrung",
        absaetze: [
          "Hast du einen Saugroboter, brauchst du den Akkusauger sowieso nur sehr selten. Dafür reicht ein günstiges Modell. Ich habe zum Beispiel den Bulelink Zenith G10 und bin damit sehr zufrieden."
        ],
        art: "erfahrung"
      },
      {
        titel: "Was es kostet",
        absaetze: [
          "In der Anschaffung kostet ein Saug- und Wischroboter mit Station meist deutlich mehr als ein guter Akku-Staubsauger. Ein Roboter, der nur saugt, ist günstiger, wischen musst du dann aber weiter selbst.",
          "Im Unterhalt kosten Bürsten, Filter, Beutel, Mopps und Strom bei einem Saug- und Wischroboter mit Station laut meinem Rechner rund 135 € im Jahr, bei einem Roboter, der nur saugt, rund 90 €. Beim Akku-Staubsauger kaufst du keine Beutel, dafür brauchst du nach einigen Jahren vielleicht einen neuen Akku."
        ]
      }
    ],
    verweis: {
      text: "Welche Saug- und Wischroboter ich empfehle und wie viel Zeit du mit deinen eigenen Zahlen sparst, siehst du auf meiner Seite zum Saug- und Wischroboter. Meine Tipps für den passenden Akku-Staubsauger stehen auf meiner Seite zum Akku-Staubsauger. Fürs Bad und die Fugen gibt es meine Seite zur elektrischen Reinigungsbürste.",
      knopf: "Zum Saug- und Wischroboter mit Rechner",
      weitere: [{ knopf: "Zum Akku-Staubsauger", link: "akkusauger" }, { knopf: "Zur elektrischen Reinigungsbürste", link: "reinigungsbuerste" }]
    },
    wannNichtTitel: "Wann eher kein Saug- und Wischroboter",
    wannNicht: [
      "Du wohnst auf mehreren Etagen und willst den Roboter nicht hin und her tragen: Treppen schaffen gängige Roboter nicht.",
      "Auf deinem Boden liegt oft viel herum, und du willst vor dem Start nicht kurz aufräumen.",
      "Du hast vor allem hohe Teppiche: Dort saugt ein Sauger, den du führst, gründlicher.",
      "Du saugst vor allem Sofa, Treppe oder Auto: Dafür brauchst du einen Akku-Staubsauger.",
      "Für die Station fehlt dir der Platz: Sie braucht rund 40 cm an der Wand und davor 0,8 bis 1,5 m frei."
    ],
    fragen: [
      { f: "Ersetzt ein Saug- und Wischroboter den Staubsauger ganz?", a: "Für die Böden im Alltag oft ja, ganz aber selten. Treppe, Sofa und Auto schafft er nicht, und in Ecken und auf hohem Teppich putzt er weniger gründlich. Dafür reicht ein Akku-Staubsauger, den du nur ab und zu brauchst." },
      { f: "Reicht der Akku eines Akku-Staubsaugers für eine große Wohnung?", a: "Auf höchster Stufe oft nicht: Dann halten viele nur 10 bis 15 Minuten durch. Nimm für eine große Wohnung ein Modell mit Wechselakku. Oder du lässt die Böden vom Roboter saugen und nimmst den Akku-Staubsauger nur für kurze Einsätze." },
      { f: "Gibt es Roboter und Akku-Staubsauger im Set?", a: "Ja, einige Hersteller bieten Sets an, bei denen sich ein Roboter und ein Akku-Staubsauger eine Station teilen. Die saugt dann beide leer, auch den Staubbehälter des Akku-Staubsaugers." },
      { f: "Was passt besser, wenn ich Haustiere habe?", a: "Am bequemsten ist beides: Der Roboter saugt die Haare nach Zeitplan vom Boden, auf Wunsch jeden Tag, und fürs Sofa nimmst du den Akku-Staubsauger. Worauf es beim Roboter mit Tier ankommt, steht in meinem Ratgeber zum Saugroboter mit Haustieren." }
    ],
    quellen: [
      { name: "Mein Rechner auf der Seite zum Saug- und Wischroboter", text: "die Zeit für 70 m² bei zweimal Saugen und einmal Wischen pro Woche und die Kosten für Ersatzteile und Strom, die Annahmen stehen dort unter „So rechne ich“" },
      { name: "Mein Rechner auf der Seite zum Akku-Staubsauger", text: "die Zeit gegenüber einem Sauger mit Kabel bei 70 m², zweimal Saugen und dreimal Krümeln pro Woche, die Annahmen stehen dort unter „So rechne ich“" },
      { name: "Stiftung Warentest: Saugroboter im Test (Juni 2026)", text: "selbst die besten Roboter halten bei Leistung und Filterwirkung nicht mit einem guten Staubsauger mit, Stärken auf Hartboden, mit einer Akkuladung etwa 33 bis 193 m², Größe der Stationen" },
      { name: "Stiftung Warentest: Saug-Wisch-Roboter im Test (Dezember 2025)", text: "auf Teppich überzeugen die meisten nicht" },
      { name: "Stiftung Warentest: Akku-Staubsauger im Test (Heft 2/2026)", text: "die besten Akkusauger halten mit klassischen Bodenstaubsaugern mit, auf höchster Stufe 10 bis 17 Minuten Laufzeit" },
      { name: "Konsument (VKI): Akku-Staubsauger im Test, Pressemitteilung (Februar 2026)", url: "https://vki.at/system/files/2026-02/2026-02-18_PA_Akkusauger_0.pdf", text: "14 Geräte gemeinsam mit Stiftung Warentest getestet, gute Akkusauger halten bei der Saugleistung mit Geräten mit Kabel mit, auf höchster Stufe auf Teppich bei zwei Geräten nach 6 und 9 Minuten Schluss, Wechselakku meist nicht im Lieferumfang" },
      { name: "Consumer NZ: Which type of vacuum is best for cleaning your home? (März 2024)", text: "Roboter auf Hartboden gut, auf Teppich schwach, keine Treppen, saugen auch unter Möbeln, Akkusauger mit begrenzter Laufzeit" },
      { name: "TechRadar: Robot vacuum vs cordless vacuum (November 2023)", text: "Roboter bequemer, Akkusauger gründlicher und vielseitiger an Kanten, auf Treppen, Polstern und im Auto, vor dem Roboter aufräumen, beides zu haben ist ideal" },
      { name: "T3: Cordless or robot, which is the best vacuum cleaner for you? (August 2023)", text: "Akkusauger für schnelle Einsätze, Treppe und Auto, auch als Handsauger, Wandhalterung, Roboter spart Zeit, bleibt aber mal hängen" },
      { name: "testundtipps.de: Saugroboter oder Akkustaubsauger (Juli 2026)", text: "Treppen nur mit geführtem Gerät, Kanten, Ecken und Fußleisten saugt der Roboter schwächer, auf Hochflor weniger gründlich, Boden vorher frei räumen, beide teilen sich die Arbeit" },
      { name: "home&smart: Vor- und Nachteile von Saug- und Wischrobotern (November 2026) und Saugroboter, die Treppen steigen (Februar 2026)", text: "nicht für Polster und Treppen, enge Ecken und niedrige Möbel, lose Gegenstände vorher wegräumen, für gründliches Saugen weiter ein klassischer Staubsauger, Roboter für Treppen bisher Prototypen" },
      { name: "Weitere Tests zu Akku-Staubsaugern", text: "home&smart, ETM Testmagazin, t-online und produkte-im-test.de zur Laufzeit auf schwächster und höchster Stufe, SRF Kassensturz und Apotheken Umschau zum Staub beim Leeren" },
      { name: "Nachladen und Weiterputzen", text: "Roboter fahren zum Laden in die Station und putzen danach weiter, laut Anker (Juli 2026), der Hilfe von Ecovacs („Reinigung fortsetzen“) und smarthomeassistent.de zu Neato (Juni 2022)" },
      { name: "Sets mit gemeinsamer Station", text: "SwitchBot K10+ Pro Combo (testsiegertv.com, Dezember 2025), Yeedi C12 Combo (notebookcheck.com, Oktober 2024) und Ecovacs Deebot X2 Combo (netzwelt.de, April 2024)" },
      { name: "Herstellerangaben und Anleitungen", text: "Platz vor und neben der Station laut Roborock, Kärcher und Ecovacs, Maße der Stationen laut Kärcher und Anker" }
    ]
  },
  {
    id: "black-friday-echte-angebote",
    produkt: "kaffeevollautomat",
    geprueft: "2026-11-13",
    weitereProdukte: ["saugroboter", "airfryer"],
    titel: "Black Friday bei Haushaltsgeräten: Woran erkenne ich ein echtes Angebot?",
    frage: "Black Friday bei Haushaltsgeräten: Woran erkenne ich ein echtes Angebot?",
    seitenTitel: "Black Friday: Woran erkenne ich ein echtes Angebot?",
    beschreibung: "Wie du am Black Friday echte Angebote erkennst: Preisverlauf statt UVP, Vorjahresmodelle, Sets, Lieferzeit und Rückgabe in DE, AT und CH.",
    kurzantwort: "Ein echtes Angebot erkennst du am Preisverlauf: Liegt der Preis klar unter dem, was das Gerät in den letzten Monaten gekostet hat, ist es eins. Der durchgestrichene Preis allein sagt wenig, vor allem wenn es die UVP des Herstellers ist, die kaum ein Shop verlangt. Prüf außerdem die genaue Modellbezeichnung, die Lieferzeit und die Rückgabe. Viele Geräte gibt es vor und nach dem Black Friday genauso günstig, du kannst also in Ruhe vergleichen.",
    abschnitte: [
      {
        titel: "Der Preisverlauf zeigt, ob es ein Angebot ist",
        absaetze: [
          "Black Friday ist 2026 am 27. November, viele Aktionen beginnen aber schon Tage oder Wochen vorher. Ob ein Preis wirklich gut ist, siehst du am Preisverlauf der letzten Monate. Den zeigen viele Preisvergleichsseiten, oft mit Preisalarm für deinen Wunschpreis.",
          "Die britische Verbraucherorganisation Which? hat 175 Geräte aus Haushalt, Technik und Gesundheit ein Jahr lang verfolgt. 83 Prozent davon gab es außerhalb der Black-Friday-Wochen mindestens einmal gleich günstig oder günstiger. Am Black Friday selbst war keines am günstigsten."
        ]
      },
      {
        titel: "Was der durchgestrichene Preis bedeutet",
        absaetze: [
          "In Deutschland, Österreich und der übrigen EU muss ein Shop bei einer Preissenkung den niedrigsten Preis der letzten 30 Tage nennen. Ein Rabatt in Prozent muss sich laut Europäischem Gerichtshof auf genau diesen Preis beziehen.",
          "Das hilft, ersetzt aber nicht den Blick auf den Preisverlauf. War das Gerät vor diesen 30 Tagen günstiger, sparst du weniger, als der Rabatt verspricht. Und nicht jeder hält sich an die Regel: Bei einer Prüfung der EU-Verbraucherschutzbehörden gaben 30 Prozent von 314 Online-Shops ihre Rabatte falsch an."
        ]
      },
      {
        titel: "Die UVP sagt wenig",
        absaetze: [
          "Oft vergleicht ein Shop mit der UVP, der unverbindlichen Preisempfehlung des Herstellers. Die verlangt kaum ein Händler, darum ist ein Rabatt darauf meist kleiner, als er aussieht. Ob die 30-Tage-Regel auch für die UVP gilt, ist in Deutschland noch nicht entschieden, die Gerichte urteilen bisher unterschiedlich.",
          "Vergleiche deshalb mit dem Preis, den das Gerät gerade in mehreren Shops kostet."
        ]
      },
      {
        titel: "In der Schweiz gelten eigene Regeln",
        absaetze: [
          "In der Schweiz darf ein Shop einen früheren Preis nur nennen, wenn er das Gerät vorher wirklich zu diesem Preis angeboten hat. Einen Preis des Herstellers darf er nur als Vergleich zeigen, wenn die meisten anderen Shops das Gerät tatsächlich zu diesem Preis anbieten."
        ]
      },
      {
        titel: "Vorjahresmodell oder neues Modell",
        absaetze: [
          "Ältere Modelle werden günstiger, sobald Nachfolger kommen, nicht nur am Black Friday. Ein Vorjahresmodell ist oft das bessere Angebot, wenn es kann, was du brauchst.",
          "Vergleiche dafür die genaue Modellbezeichnung. Ähnliche Namen stehen manchmal für ein anderes Gerät, etwa mit einer Station, die weniger kann, oder mit schwächeren Werten im Test. Steht „Testsieger“ dabei, prüf, ob genau dieses Modell getestet wurde."
        ]
      },
      {
        titel: "Sets und Zubehör",
        absaetze: [
          "Rechne bei Sets nach: Brauchst du das Zubehör wirklich, und was kostet das Gerät allein? Ein Set ist nur dann ein Angebot, wenn du die Teile sonst auch gekauft hättest.",
          "Schau auch in den Warenkorb, bevor du bestellst. Bei der EU-Prüfung versuchte gut jeder dritte Shop, zusätzliche Artikel in den Warenkorb zu legen."
        ]
      },
      {
        titel: "Lieferzeit, Händler und Zeitdruck",
        absaetze: [
          "Prüf vor dem Kauf, wer verkauft und wann das Gerät ankommt. Kommt die Ware von einem Händler aus Fernost, etwa über den Marktplatz eines Shops, ist sie oft länger unterwegs, und die Rücksendung wird teuer oder schwierig. Brauchst du das Gerät zu Weihnachten, plane die Lieferzeit mit ein. Bei unbekannten Shops prüf Impressum und Bewertungen, und sei bei reiner Vorkasse vorsichtig.",
          "Countdowns und Hinweise wie „fast ausverkauft“ sollen dich unter Zeitdruck setzen. Bei der EU-Prüfung nutzte fast jeder fünfte Shop solche Mittel. Lass dir Zeit: Viele Geräte sind auch in den Adventswochen genauso günstig."
        ]
      },
      {
        titel: "Rückgabe in Deutschland, Österreich und der Schweiz",
        absaetze: [
          "In Deutschland, Österreich und der übrigen EU kannst du online gekaufte Geräte innerhalb von 14 Tagen nach Erhalt ohne Grund zurückgeben, auch reduzierte Ware am Black Friday. Die Rücksendung kann dich etwas kosten, wenn der Shop vorher darauf hinweist. Im Laden gekaufte Ware ohne Mangel tauscht ein Shop dagegen nur freiwillig um.",
          "Viele große Shops in Deutschland verlängern die Rückgabe über die Feiertage freiwillig, praktisch für Geschenke. Prüf, ob das auch für Marktplatz-Händler gilt.",
          "In der Schweiz gibt es kein gesetzliches Rückgaberecht, auch nicht online. Viele Shops gewähren freiwillig eines, lies darum vor dem Kauf die Bedingungen."
        ]
      },
      {
        titel: "Vorher entscheiden, dann vergleichen",
        absaetze: [
          "Am entspanntesten ist der Black Friday, wenn du vorher weißt, welches Gerät zu dir passt. Dann prüfst du am Tag selbst nur noch den Preis. Auf meinen Seiten zum Kaffeevollautomaten, zum Saug- und Wischroboter und zum Airfryer findest du meine Empfehlungen nach Preisklassen und einen Rechner für deinen Haushalt."
        ]
      }
    ],
    verweis: {
      text: "Welche Kaffeevollautomaten ich empfehle und was du gegenüber Kapseln sparst, siehst du auf meiner Seite zum Kaffeevollautomaten. Meine Tipps für Saug- und Wischroboter und Airfryer findest du auf den Seiten dazu.",
      knopf: "Zum Kaffeevollautomaten mit Rechner",
      weitere: [
        { knopf: "Zum Saug- und Wischroboter", link: "saugroboter" },
        { knopf: "Zum Airfryer", link: "airfryer" }
      ]
    },
    wannNichtTitel: "Wann du lieber wartest",
    wannNicht: [
      "Der Preis liegt nicht unter dem, was das Gerät in den letzten Monaten gekostet hat.",
      "Der Rabatt bezieht sich nur auf die UVP.",
      "Die Modellbezeichnung weicht vom Gerät ab, das du dir angesehen hast.",
      "Die Lieferzeit ist lang, und du brauchst das Gerät bald.",
      "Der Shop nennt keine klaren Bedingungen für die Rückgabe.",
      "Ohne Rabatt hättest du das Gerät gar nicht gekauft."
    ],
    fragen: [
      { f: "Ist der Black Friday der günstigste Tag im Jahr?", a: "Meist nicht. In der Auswertung von Which? war kein Gerät am Black Friday selbst am günstigsten. Ein Angebot ist es, wenn der Preis klar unter dem der letzten Monate liegt." },
      { f: "Darf ein Shop mit der UVP werben?", a: "In Deutschland ja, wenn klar dabeisteht, dass es die UVP ist. Ob dann auch die 30-Tage-Regel gilt, sehen die Gerichte bisher unterschiedlich. In der Schweiz darf ein Shop die UVP nur als Vergleich zeigen, wenn die meisten anderen Shops das Gerät wirklich zu diesem Preis anbieten." },
      { f: "Kann ich ein Black-Friday-Schnäppchen zurückgeben?", a: "In der EU ja, online innerhalb von 14 Tagen nach Erhalt, auch bei reduzierter Ware. In der Schweiz nur, wenn der Shop es freiwillig anbietet. Lies dort vor dem Kauf die Bedingungen." },
      { f: "Was bringt ein Preisalarm?", a: "Du gibst auf einer Preisvergleichsseite deinen Wunschpreis ein und bekommst eine Nachricht, sobald das Gerät so günstig ist. So kaufst du, wenn der Preis passt, egal an welchem Tag." }
    ],
    quellen: [
      { name: "Preisangabenverordnung (Deutschland), § 11", url: "https://www.gesetze-im-internet.de/pangv_2022/__11.html", text: "bei einer Preisermäßigung den niedrigsten Gesamtpreis der letzten 30 Tage angeben" },
      { name: "Bundesministerium für Wirtschaft, Energie und Tourismus (Österreich): Preisauszeichnung", url: "https://www.bmwet.gv.at/Themen/Europa/Wettbewerbspolitik/Preisauszeichnung.html", text: "§ 9a Preisauszeichnungsgesetz nach Artikel 6a der EU-Preisangabenrichtlinie, niedrigster Preis der letzten 30 Tage, Urteil des Europäischen Gerichtshofs C-330/23" },
      { name: "Europäischer Gerichtshof, Urteil C-330/23 (26.09.2024), laut beck-aktuell und dem österreichischen Wirtschaftsministerium", text: "ein Rabatt in Prozent muss vom niedrigsten Preis der letzten 30 Tage ausgehen, so auch WKO (September 2023) und Arbeiterkammer Wien" },
      { name: "SECO: Fragen und Antworten zur Preisbekanntgabe (Schweiz)", url: "https://www.seco.admin.ch/de/faq-pbv", text: "Selbstvergleich nur mit tatsächlich verlangtem Preis, Herstellerpreis nur als Konkurrenzvergleich, dazu das Merkblatt zum Selbstvergleich (zeitliche Grenzen, 30-Tage-Regel seit 2025), die FAQ zum Konkurrenzvergleich, die Wegleitung des Kantons Aargau (2025) und Handelsverband.swiss (November 2024)" },
      { name: "Europäische Kommission: EU-Prüfung zu Rabatten am Black Friday und Cyber Monday (26.03.2026)", url: "https://commission.europa.eu/news-and-media/news/eu-check-reveals-misleading-sales-practices-online-2026-03-26_de", text: "314 Online-Shops aus 25 Ländern geprüft, 30 Prozent mit falschen Rabatten, 36 Prozent mit zusätzlichen Artikeln im Warenkorb, 18 Prozent mit Countdowns oder Knappheit" },
      { name: "Which?: Black-Friday-Auswertung (November 2025)", text: "175 Geräte aus Haushalt, Technik und Gesundheit von Mai 2024 bis Mai 2025 verfolgt, 83 Prozent außerhalb der Aktionswochen mindestens einmal gleich günstig oder günstiger, keines am Black Friday am günstigsten" },
      { name: "Verbraucherzentralen: verbraucherzentrale.de (Oktober 2026), Niedersachsen (Mai 2026) und Hamburg (November 2025)", text: "UVP kaum verlangt, 30-Tage-Regel seit Mai 2022, Gerichte uneinig bei der UVP, Preisverlauf eines ganzen Jahres, Impressum und Vorkasse, 14 Tage Widerrufsrecht, Rücksendekosten" },
      { name: "Arbeiterkammer Wien: Black Friday (2026)", text: "Black Friday am 27. November 2026, niedrigster Preis der letzten 30 Tage, Preisalarm, 14 Tage Rücktrittsrecht, im Laden nur freiwillig, teure Rücksendungen nach Asien" },
      { name: "Europäisches Verbraucherzentrum Deutschland: Black Friday (2026)", text: "Termine, Preisentwicklung prüfen, UVP, Lieferzeiten, Vorkasse, Dark Patterns wie „fast ausverkauft“, 14 Tage Widerrufsrecht in ganz Europa, Rücksendekosten" },
      { name: "Stiftung Warentest: Tipps zur Rabattschlacht Black Friday (November 2025)", text: "UVP, der kaum ein Händler folgt, Preisalarm, ähnlich aussehende Geräte mit schlechteren Werten, lange Lieferfristen bei unbekannten Shops, Adventswochen oft genauso günstig" },
      { name: "Urteile zur durchgestrichenen UVP", text: "Händlerbund (August 2026), beck-aktuell zum Urteil des Oberlandesgerichts Köln (Mai 2026, Revision zum Bundesgerichtshof zugelassen) und IT-Recht Kanzlei zu Urteilen der Landgerichte Düsseldorf und München I (August 2025): Vergleich mit der UVP erlaubt, wenn klar gekennzeichnet, Gerichte uneinig bei der 30-Tage-Regel" },
      { name: "Rückgabe in der Schweiz", url: "https://www.ch.ch/de/sicherheit-und-recht/waren-zuruckgeben-oder-umtauschen/", text: "kein gesetzliches Rückgabe- oder Umtauschrecht, Shops regeln das selbst, dazu moneyland.ch (November 2026) und SRF (November 2020)" },
      { name: "Verlängerte Rückgabe zu Weihnachten", text: "t3n (Dezember 2025), e-recht24 (Dezember 2025) und GIGA (November 2025, auch zum Umtausch im Laden)" },
      { name: "Vorjahresmodelle, Modellnamen und Sets", text: "Anker (November 2025) und Stiftung Warentest zu Smartphone-Preisen (Juli 2026) zu sinkenden Preisen nach dem Marktstart, TechRadar (November 2024), netzwelt.de (März 2023) zu ähnlichen Namen mit anderer Station, Which? (November 2023) und CHOICE (November 2026) zu Sets" },
      { name: "Weitere Ratgeber zum Black Friday", text: "Utopia (November 2025) mit der WISO-Auswertung, Verbraucherzentrale Südtirol (November 2023) zu Ware aus Fernost, ZDFheute (November 2025) zum Preisalarm, heise online zur EU-Prüfung und GIGA (November 2026) zu den Terminen und früheren Aktionen" }
    ]
  },
  {
    "id": "smarte-thermostate-ersparnis",
    "produkt": "thermostate",
    "titel": "Wie viel sparen smarte Thermostate wirklich?",
    "frage": "Wie viel sparen smarte Thermostate wirklich?",
    "beschreibung": "Was Tests und Studien zur Ersparnis mit smarten Thermostaten sagen, wovon sie bei dir abhängt, was sie in Euro bringt und wann sie wenig sparen.",
    "kurzantwort": "Meist 5 bis 10 Prozent deiner Heizkosten, wenn sie nach einem Heizplan runterdrehen, während du weg bist oder schläfst. Mehr ist drin, wenn deine Heizung bisher meist durchläuft und deine Wohnung schlecht gedämmt ist. Drehst du schon zuverlässig selbst runter, sparst du weniger, und Herstellerangaben von bis zu 30 Prozent werden laut ADAC selten erreicht.",
    "abschnitte": [
      {
        "titel": "Was Tests und Studien sagen",
        "absaetze": [
          "Unabhängige Stellen kommen auf ähnliche Werte. Das Umweltbundesamt schreibt, dass programmierbare Thermostate etwa 10 Prozent Energie sparen können, co2online nennt rund 10 Prozent weniger Heizkosten. Der ADAC rechnet in der Praxis mit 5 bis 8 Prozent.",
          "Die Stiftung Warentest hat 2023 elf smarte Thermostate getestet. Für eine eher schlecht gedämmte Wohnung mit 70 m² rechnete sie mit rund 100 € Ersparnis im Jahr.",
          "Höher lag eine Feldstudie des Karlsruher Instituts für Technologie (KIT): In Mehrfamilienhäusern, in denen ein Teil der Wohnungen smarte Thermostate bekam, wurden in drei Wintermonaten rund 15,5 Prozent Wärme eingespart, bereinigt um das Wetter. Untersucht wurden aber nur wenige Wohnungen, und ein Industriepartner hat die Studie unterstützt."
        ],
        "tabelle": {
          "kopf": [
            "Quelle",
            "Ersparnis",
            "Gilt für"
          ],
          "zeilen": [
            [
              "Umweltbundesamt",
              "etwa 10 % Energie",
              "programmierbare Thermostate"
            ],
            [
              "co2online",
              "rund 10 % Heizkosten",
              "programmierbare Thermostate"
            ],
            [
              "ADAC",
              "5 bis 8 % Heizkosten",
              "smarte Thermostate im Alltag"
            ],
            [
              "Stiftung Warentest",
              "rund 100 € im Jahr",
              "70 m², eher schlecht gedämmt"
            ],
            [
              "KIT-Feldstudie",
              "rund 15,5 % Wärme",
              "drei Wintermonate, kleine Stichprobe"
            ],
            [
              "Herstellerangaben",
              "bis zu 30 %",
              "laut ADAC selten erreicht"
            ]
          ]
        }
      },
      {
        "titel": "Wovon es bei dir abhängt",
        "absaetze": [
          "Gespart wird nur, wenn die Thermostate die Temperatur senken, während du weg bist oder schläfst. Als Faustregel spart jedes Grad weniger rund 6 Prozent Heizenergie.",
          "Am meisten bringt es, wenn deine Heizung bisher meist durchläuft, du tagsüber oft weg bist und deine Wohnung schlecht gedämmt ist. In einer gut gedämmten Wohnung bringt das Absenken weniger. Drehst du schon jetzt jeden Heizkörper zuverlässig selbst runter, sparen dir die Thermostate vor allem Mühe.",
          "Wichtig ist auch, wie du deine Heizung bezahlst. Bei einer Zentralheizung im Mehrfamilienhaus wird nur ein Teil der Kosten nach Verbrauch verteilt. Dann kommt meist nur die Hälfte bis gut zwei Drittel der Ersparnis bei dir an. Wie das genau geht, erkläre ich im Ratgeber „Lohnen sich smarte Thermostate in der Mietwohnung?“."
        ]
      },
      {
        "titel": "Was das in Euro heißt",
        "absaetze": [
          "Zahlst du 1.000 € im Jahr fürs Heizen, sind 5 bis 10 Prozent davon 50 bis 100 € im Jahr. Bei 2.000 € sind es 100 bis 200 €.",
          "Mein Rechner rechnet mit 12 Prozent, wenn deine Heizung bisher meist durchläuft. Drehst du manchmal selbst runter, sind es 8 Prozent, drehst du immer selbst runter, 4 Prozent. Für die Batterien zieht er etwa 1 € pro Thermostat und Jahr ab.",
          "Ob sich der Kaufpreis schnell bezahlt macht, hängt vor allem davon ab, wie viele Heizkörper du ausstattest und wie viel du sparst. Der ADAC kommt in seinem Beispiel mit fünf Thermostaten auf knapp vier Jahre, laut Stiftung Warentest rechnet sich die Anschaffung erst langfristig. Die Bequemlichkeit hast du dagegen vom ersten Tag an."
        ]
      },
      {
        "titel": "Warum manche weniger sparen als gedacht",
        "absaetze": [
          "Ein Thermostat spart nur, wenn du es arbeiten lässt. Das zeigt ein Feldversuch in den USA mit 1.385 Haushalten: Dort sparten smarte Thermostate im Schnitt keine Energie, weil viele die geplanten Temperaturen immer wieder von Hand übersteuerten.",
          "Auch Forschende der TH Köln schreiben, dass die Thermostate nur sparen, wenn sie wie vorgesehen genutzt werden. Und der ADAC sieht in ihnen vor allem einen Gewinn an Komfort, weniger ein Sparwunder."
        ]
      },
      {
        "titel": "So holst du mehr heraus",
        "absaetze": [
          "Stell einen Heizplan für die Werktage und einen fürs Wochenende ein und lass ihn laufen. Kommst du einmal früher heim, drehst du kurz höher, danach geht es wieder nach Plan weiter.",
          "Senk die Temperatur ab, wenn du weg bist oder schläfst, aber nicht zu weit: Unter 16 Grad sollte es nicht fallen, sonst steigt das Risiko für Schimmel.",
          "Viele Thermostate merken, wenn beim Lüften die Temperatur plötzlich fällt, und drehen dann eine Weile runter. Das Umweltbundesamt rät außerdem, Heizkörper und Thermostate nicht mit Möbeln oder Vorhängen zu verdecken.",
          "Dazu kommt der Komfort: Kurz bevor du heimkommst, ist es schon warm, während du arbeitest, ist die Heizung runtergedreht, und vergessen kannst du es auch nicht mehr."
        ]
      }
    ],
    "verweis": {
      "text": "Was dir smarte Thermostate mit deinen eigenen Heizkosten bringen, rechnest du auf meiner Seite zu den Heizkörper-Thermostaten aus. Dort findest du auch meine Empfehlungen, mit und ohne Zentrale.",
      "knopf": "Zu den Thermostaten mit Rechner",
      "link": "/thermostate"
    },
    "wannNicht": [
      "Du drehst schon jeden Heizkörper zuverlässig runter, wenn du gehst und nachts: Dann sparst du vor allem Mühe.",
      "Du bist fast den ganzen Tag zu Hause: Dann senkt der Plan vor allem nachts ab, und es bleibt wenig übrig.",
      "Deine Wohnung ist modern und gut gedämmt: Dann bringt das Absenken weniger.",
      "Du hast eine Fußbodenheizung: Dafür brauchst du ein Raumthermostat an der Wand, Thermostate für den Heizkörper passen nicht.",
      "In deinem Haus werden die Heizkosten nur nach Fläche verteilt: Dann kommt von der Ersparnis kaum etwas bei dir an."
    ],
    "fragen": [
      {
        "f": "Sparen smarte Thermostate mehr als programmierbare ohne App?",
        "a": "Gespart wird vor allem durch den Heizplan. Den können auch einfache programmierbare Thermostate, und auf sie beziehen sich die rund 10 Prozent von Umweltbundesamt und co2online. Smarte Modelle machen es bequemer: Du änderst den Plan in der App, und viele merken, wenn ein Fenster offen ist."
      },
      {
        "f": "Was kosten die Thermostate im Betrieb?",
        "a": "Wenig. Sie laufen mit Batterien, meist zwei AA pro Gerät, die laut Herstellern bis zu zwei Jahre halten. Mein Rechner zieht dafür etwa 1 € pro Thermostat und Jahr ab. Bei manchen Herstellern, zum Beispiel tado, kosten einzelne Funktionen ein Abo. Das prüfst du am besten vor dem Kauf."
      },
      {
        "f": "Lohnt sich das Absenken auch mit einer Wärmepumpe?",
        "a": "Nur in Maßen: Bei Wärmepumpen sollte die Nachtabsenkung laut ADAC moderat ausfallen. Heizt die Wärmepumpe über eine Fußbodenheizung, brauchst du ohnehin ein Raumthermostat an der Wand statt Thermostaten am Heizkörper."
      },
      {
        "f": "Wie merke ich, ob ich wirklich spare?",
        "a": "Vergleich deinen Verbrauch mit dem Vorjahr, am besten Monat für Monat. Hast du in Deutschland eine Zentralheizung mit fernablesbaren Zählern, bekommst du dafür jeden Monat eine Verbrauchsinfo. Denk daran, dass ein milder Winter auch ohne Thermostate spart. Ein einzelner Winter ist darum noch kein sicherer Beweis."
      }
    ],
    "quellen": [
      {
        "name": "Umweltbundesamt: Richtiges Heizen schützt das Klima und den Geldbeutel (November 2026)",
        "url": "https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/richtiges-heizen-schuetzt-das-klima-den-geldbeutel",
        "text": "programmierbare Thermostate können etwa 10 % Energie sparen, je schlechter ein Haus gedämmt ist, desto mehr lohnt sich das Herunterdrehen, zu wenig heizen erhöht die Schimmelgefahr, Möbel und Vorhänge gehören nicht vor Heizkörper und Thermostatventile"
      },
      {
        "name": "co2online: Pressemitteilung zu programmierbaren Thermostaten (Oktober 2023)",
        "url": "https://www.co2online.de/presse/heizkosten-senken-10-prozent-weniger-durch-programmierbare-thermostate/",
        "text": "rund zehn Prozent weniger Heizkosten mit programmierbaren Thermostaten, Mieter brauchen dafür keine Genehmigung des Vermieters"
      },
      {
        "name": "ADAC: Smarte Heizkörperthermostate (Oktober 2026)",
        "text": "in der Praxis 5 bis 8 Prozent weniger Heizkosten, vor allem sinnvoll, wenn Räume zeitweise leer stehen oder der Heizbedarf hoch ist, Herstellerangaben von bis zu 30 Prozent selten erreicht, bei Wärmepumpen nur moderat absenken, Fußbodenheizung braucht Raum- oder Wandthermostate, im Beispiel mit fünf Thermostaten nach knapp vier Jahren bezahlt, zwei AA-Batterien, Abo bei tado, vor allem ein Komfort-Gewinn"
      },
      {
        "name": "Stiftung Warentest: Smarte Heizkörperthermostate im Test (Heft 9/2023), dazu Berichte von IKZ und t-online",
        "text": "elf Thermostate getestet, für eine eher schlecht gedämmte Wohnung mit 70 m² rund 100 € Ersparnis im Jahr, die Anschaffung rechnet sich erst langfristig, in gut gedämmten Wohnungen bringt das Drosseln weniger"
      },
      {
        "name": "Karlsruher Institut für Technologie (KIT): Heizkosten sparen durch intelligente Steuerung (April 2023) und Working Paper von Lennerts und Kropp",
        "url": "https://www.kit.edu/kit/32405.php",
        "text": "rund 15,5 Prozent weniger Wärmeverbrauch in drei Wintermonaten, verglichen mit dem nach den Vorjahren erwarteten Verbrauch, Mehrfamilienhäuser der Effizienzklasse D, kleine Stichprobe, unterstützt von einem Industriepartner"
      },
      {
        "name": "Becker Friedman Institute, University of Chicago: The Human Perils of Scaling Smart Technologies (September 2022)",
        "url": "https://bfi.uchicago.edu/insight/research-summary/the-human-perils-of-scaling-smart-technologies-evidence-from-field-experiments/",
        "text": "Feldversuch mit 1.385 Haushalten, kein messbarer Effekt auf den Energieverbrauch, weil die Nutzer die geplanten Temperaturen oft von Hand übersteuerten (auf Englisch)"
      },
      {
        "name": "TH Köln und Universität Luxemburg: Datenerhebung und Analyse der Heizenergieeffizienz mit Smart Home Technologien (Symposium Energieinnovation, Graz, Februar 2024)",
        "text": "Einsparungen nur, wenn die Thermostate wie vorgesehen genutzt werden, für genauere Aussagen braucht es längere Beobachtungen"
      },
      {
        "name": "Verbraucherzentrale Hamburg: Gut geheizt durch den Winter (Dezember 2025)",
        "url": "https://www.vzhh.de/themen/bauen-wohnen-energie/heizung/gut-geheizt-durch-den-winter",
        "text": "jedes Grad weniger spart etwa 6 Prozent Heizenergie, kälter als 16 °C sollte es nicht sein, sonst kann sich Schimmel bilden"
      },
      {
        "name": "Deutsche Energie-Agentur (dena) und Stiftung Warentest",
        "text": "rund 6 Prozent weniger Heizenergie pro Grad"
      },
      {
        "name": "Utopia: Smarte Thermostate, so viel kannst du sparen (aktualisiert 2025)",
        "text": "die Ersparnis hängt davon ab, wie gewissenhaft du schon ohne smarte Thermostate heizt, und von der Dämmung, zwei AA-Batterien pro Thermostat"
      },
      {
        "name": "Heizkostenverordnung, § 7",
        "url": "https://www.gesetze-im-internet.de/heizkostenv/__7.html",
        "text": "50 bis 70 Prozent der Kosten einer zentralen Heizung nach Verbrauch, der Rest nach Fläche, Details für Österreich und die Schweiz im Ratgeber zur Mietwohnung"
      },
      {
        "name": "Mein Rechner",
        "text": "12, 8 oder 4 Prozent Ersparnis, je nachdem, wie du bisher heizt, Batterien etwa 1 € pro Thermostat und Jahr, die Annahmen stehen auf der Thermostat-Seite unter dem Rechner"
      },
      {
        "name": "Herstellerangaben",
        "text": "Batterien bis zu zwei Jahre und Erkennung offener Fenster laut eQ-3 (Homematic IP), AVM (FRITZ!), Aqara und Eurotronic"
      }
    ],
    "geprueft": "2026-12-02"
  },
  {
    "id": "balkonkraftwerk-winter",
    "produkt": "balkonkraftwerk",
    "titel": "Lohnt sich ein Balkonkraftwerk im Winter?",
    "frage": "Lohnt sich ein Balkonkraftwerk im Winter?",
    "beschreibung": "Wie viel Strom ein Balkonkraftwerk im Winter liefert, warum du ihn fast ganz selbst nutzt, was Schnee und Frost ausmachen und ob sich ein Speicher lohnt.",
    "kurzantwort": "Ja, es liefert auch im Winter Strom, an einem Wintertag aber meist nur etwa eine halbe bis anderthalb Kilowattstunden. Von November bis Februar kommen bei Solaranlagen nur etwa 10 bis 18 Prozent des Jahresertrags zusammen, senkrecht am Balkon etwas mehr. Dafür nutzt du den Winterstrom fast ganz selbst, und ob sich dein Set lohnt, entscheidet das ganze Jahr.",
    "abschnitte": [
      {
        "titel": "So viel Strom kommt im Winter",
        "absaetze": [
          "Im Winter steht die Sonne tief, die Tage sind kurz und oft trüb. Ein Set mit rund 800 Watt liefert an einem Wintertag darum meist nur etwa eine halbe bis anderthalb Kilowattstunden. An einem sonnigen Sommertag ist es ein Vielfaches.",
          "Über die Monate gerechnet kommen bei Solaranlagen in Deutschland von November bis Februar nur etwa 10 bis 18 Prozent des Jahresertrags zusammen, je nach Region und Ausrichtung. Dezember und Januar sind die schwächsten Monate mit je nur etwa 2 bis 4 Prozent. Den größten Teil liefert eine Solaranlage von April bis September."
        ]
      },
      {
        "titel": "Was das in Euro heißt",
        "absaetze": [
          "Bei einem Strompreis von 37 Cent pro Kilowattstunde, dem Schnitt in Deutschland, sind eine halbe bis anderthalb Kilowattstunden etwa 20 bis 55 Cent am Tag. Im Monat sind das grob 5 bis 17 €.",
          "Das klingt wenig, aber im Winter zählt fast jede Kilowattstunde voll. Denn was dein Set liefert, verbrauchen Kühlschrank, Router und die übrigen Geräte im Haushalt meist sofort. Ins Netz geht im Winter kaum etwas, und davon hättest du in Deutschland meist ohnehin nichts."
        ]
      },
      {
        "titel": "Senkrecht am Balkon hat im Winter einen Vorteil",
        "absaetze": [
          "Die tiefe Wintersonne trifft steil stehende Module fast im rechten Winkel. Senkrecht am Balkongeländer holst du darum im Winter mehr heraus als mit flach liegenden Modulen, und Schnee bleibt an senkrechten Modulen kaum liegen.",
          "Übers ganze Jahr liefern senkrechte Module aber weniger als schräg aufgestellte. Mein Rechner rechnet bei einem Set mit rund 900 Watt Modulen nach Süden mit rund 600 Kilowattstunden im Jahr am Balkon und rund 850 schräg aufgestellt."
        ]
      },
      {
        "titel": "Schnee, Frost und Sturm",
        "absaetze": [
          "Kälte schadet den Modulen nicht, sie arbeiten bei Kälte sogar etwas besser als im heißen Sommer. Schnee ist das größere Problem: Liegt eine geschlossene Schneedecke auf den Modulen, liefern sie fast nichts.",
          "Kratz Schnee nie mit Schabern oder Schaufeln ab, das kann die Zellen beschädigen. Kommst du gefahrlos dran, schieb ihn vorsichtig mit einem weichen Besen herunter, sonst lass ihn liegen, bis er abrutscht oder taut. Auf ein verschneites Dach steigst du nicht.",
          "Prüf vor dem Winter, ob die Halterung fest sitzt. Im Test der Stiftung Warentest knickten bei fünf von acht Sets die Halterungen im simulierten Sturm ein oder brachen.",
          "Achte auch auf Schatten: Bei tiefer Sonne werfen Nachbarhäuser, Mauern und Bäume im Winter deutlich längere Schatten als im Sommer."
        ]
      },
      {
        "titel": "Lohnt sich ein Speicher für den Winter?",
        "absaetze": [
          "Kaum. Im Winter bleibt tagsüber selten Strom übrig, den ein Speicher aufnehmen könnte, darum wird er an vielen Tagen nicht voll. Steht er draußen, lädt er bei Frost je nach Modell langsamer oder macht eine Pause.",
          "Dazu kommt sein eigener Verbrauch: Mein Rechner zieht dafür 35 Kilowattstunden im Jahr ab, weil ein Speicher rund um die Uhr ein paar Watt braucht. Seinen Nutzen hat er vor allem im Sommerhalbjahr, wenn mittags viel übrig bleibt."
        ]
      }
    ],
    "verweis": {
      "text": "Was dir ein Balkonkraftwerk übers ganze Jahr bringt, mit und ohne Speicher, rechnest du auf meiner Seite zum Balkonkraftwerk mit deinem eigenen Verbrauch aus.",
      "knopf": "Zum Balkonkraftwerk mit Rechner",
      "link": "/balkonkraftwerk"
    },
    "wannNicht": [
      "Du willst vor allem im Winter Strom sparen: Dafür ist ein Balkonkraftwerk zu klein, den meisten Strom liefert es im Sommer.",
      "Deine Module stehen im Winter im Schatten von Nachbarhäusern oder Bäumen: Dann kommt bei tiefer Sonne kaum Licht an.",
      "Du überlegst, nur für den Winter einen Speicher zu kaufen: Im Winter bleibt kaum Strom übrig, den er speichern könnte.",
      "Dein Balkon zeigt nach Norden: Dann lohnt es sich das ganze Jahr kaum."
    ],
    "fragen": [
      {
        "f": "Muss ich das Balkonkraftwerk im Winter abbauen?",
        "a": "Nein. Frost schadet den Modulen nicht, und auch im Winter liefert es Strom, den du fast ganz selbst nutzt. Prüf vor dem Winter nur, ob die Halterung fest sitzt."
      },
      {
        "f": "Soll ich Schnee von den Modulen räumen?",
        "a": "Am Balkongeländer ist das meist nicht nötig, weil an senkrechten Modulen kaum Schnee liegen bleibt. Liegt doch welcher drauf und kommst du gefahrlos dran, nimm einen weichen Besen. Harte Werkzeuge können die Zellen beschädigen."
      },
      {
        "f": "Warum liefert mein Set im Winter so wenig?",
        "a": "Die Sonne steht tief, die Tage sind kurz, und oft ist es bewölkt oder neblig. Dazu kommen längere Schatten und manchmal Schnee. Das ist normal und kein Defekt. Ab März steigt der Ertrag wieder deutlich."
      },
      {
        "f": "Gilt das auch in Österreich und der Schweiz?",
        "a": "Die Zahlen hier stammen aus Deutschland. In Österreich und der Schweiz gelten außerdem andere Regeln für Leistung und Anmeldung. Die stehen auf meiner Seite zum Balkonkraftwerk."
      }
    ],
    "quellen": [
      {
        "name": "Verbraucherzentrale: Balkonkraftwerk, Solarstrom vom Balkon direkt in die Steckdose (Juli 2026)",
        "url": "https://www.verbraucherzentrale.de/wissen/energie/erneuerbare-energien/balkonkraftwerk-solarstrom-vom-balkon-direkt-in-die-steckdose-44715",
        "text": "senkrechte Module kappen die Spitzen im Sommer und erhöhen im Winterhalbjahr die nutzbaren Erträge, das Modul darf durch Wind nicht beschädigt oder gelöst werden"
      },
      {
        "name": "Energieagentur Ebersberg-München: Fachgespräch Balkonkraftwerke (Juli 2025)",
        "url": "https://energieagentur-ebe-m.de/data/dokumente/Fachgespraeche_ab2021/2025_07_08_Stecker_Solar_BH.pdf",
        "text": "900 Watt nach Süden senkrecht rund 720 kWh im Jahr, schräg rund 1.020 kWh, der Strom wird weitgehend im Haus verbraucht, bei schlechtem Wetter geringer Überschuss, mit ein bis zwei Modulen wird ein Speicher selten voll"
      },
      {
        "name": "Stadtwerke Düsseldorf: PV im Winter (Oktober 2025)",
        "text": "Oktober bis März rund 23 Prozent des Jahresertrags einer Dachanlage, Dezember rund 1,5 und Januar rund 2,2 Prozent, je kälter die Luft, desto effizienter, eine geschlossene Schneedecke stoppt die Erzeugung fast ganz, an steilen Dächern rutscht Schnee meist ab"
      },
      {
        "name": "Ökovolt (Solarfachbetrieb): Photovoltaik im Winter (September 2026)",
        "text": "November bis Februar rund 18 Prozent beim Süddach in Süddeutschland, Dezember und Januar je knapp 4 Prozent, steile Module liefern im Winter mehr, Module verlieren je Grad über 25 °C rund 0,3 bis 0,4 Prozent Leistung, Schnee liegen lassen, keine Schaufeln oder Schaber, im Winter wird ein Speicher an vielen Tagen nicht voll, bei Kälte laden viele Speicher langsamer"
      },
      {
        "name": "Solantiq: Solarertrag im Winter (März 2026)",
        "text": "im Dezember 0,5 bis 1 kWh pro kWp und Tag, im Diagramm November bis Februar rund 12 Prozent des Jahres, für den Winter wären steile Module ideal, Kälte erhöht den Wirkungsgrad leicht, Frost schadet den Modulen nicht, Schnee blockiert fast ganz, nie ein verschneites Dach betreten, im Winter wird der Speicher seltener voll"
      },
      {
        "name": "balkon-kraft-werke.de: Balkonkraftwerk im Winter (Oktober 2026) und Speicher im Winter laden (Juni 2026)",
        "text": "800-Watt-Set an einem trüben Januartag 0,8 bis 1,5 kWh, an einem sonnigen Julitag 4 bis 5 kWh, Dezember und Januar je rund 2 bis 3 Prozent des Jahres, steile oder senkrechte Module treffen die tiefe Sonne fast im rechten Winkel und Schnee bleibt kaum liegen, Eigenverbrauch im Winter fast immer nahe 100 Prozent, nicht abkratzen, viele Speicher laden um den Gefrierpunkt langsamer oder pausieren"
      },
      {
        "name": "netzwelt: Balkonkraftwerke im Winter (Mai 2025)",
        "text": "600-Watt-Set im Winter meist 0,3 bis 0,8 kWh am Tag, niedrige Temperaturen verbessern die Effizienz, eine Schneeschicht blockiert das Licht, vorsichtig mit einem weichen Besen räumen, im Winter längere Schatten von Mauern, Nachbarhäusern und Bäumen"
      },
      {
        "name": "Stiftung Warentest: Balkonkraftwerke im Test (Heft 6/2025)",
        "text": "am Balkongeländer 600 bis 720 kWh im Jahr, bei fünf von acht Sets knickten die Halterungen im simulierten Sturm ein oder brachen"
      },
      {
        "name": "BDEW (Bundesverband der Energie- und Wasserwirtschaft): Strompreisanalyse August 2026",
        "url": "https://www.bdew.de/media/documents/BDEW_Strompreisanalyse_082026.pdf",
        "text": "37 Cent pro kWh für Haushalte in Deutschland"
      },
      {
        "name": "Mein Rechner",
        "text": "Set mit rund 900 Watt Modulen und 800-Watt-Wechselrichter: nach Süden senkrecht am Balkon rund 600 kWh im Jahr, schräg aufgestellt rund 850 kWh, ein Speicher braucht selbst rund 35 kWh im Jahr, die Annahmen stehen auf der Balkonkraftwerk-Seite unter dem Rechner"
      }
    ],
    "geprueft": "2026-12-02"
  },
  {
    "id": "kaffeevollautomat-ab-wann",
    "produkt": "kaffeevollautomat",
    "titel": "Ab wann lohnt sich ein Kaffeevollautomat?",
    "frage": "Ab wann lohnt sich ein Kaffeevollautomat?",
    "beschreibung": "Ab wie vielen Tassen am Tag sich ein Kaffeevollautomat gegenüber Kapseln rechnet, was eine Tasse kostet und wie lange es dauert, bis er bezahlt ist.",
    "kurzantwort": "Ein Kaffeevollautomat lohnt sich ab etwa zwei Tassen am Tag, wenn du bisher Markenkapseln trinkst. Dann sparst du laut meinem Rechner rund 10 € im Monat, bei drei Tassen rund 18 €. Trinkst du günstige Kapseln vom Discounter oder Filterkaffee, rechnet er sich beim Geld kaum. Am schnellsten lohnt er sich, wenn du dir sonst oft Kaffee unterwegs kaufst.",
    "abschnitte": [
      {
        "titel": "Was eine Tasse kostet",
        "absaetze": [
          "Eine Markenkapsel kostet rund 40 Cent. Günstige Kapseln vom Discounter liegen um 20 Cent, im Kapseltest der Stiftung Warentest 2025 kosteten sie zum Beispiel 17 und 19 Cent.",
          "Aus dem Vollautomaten kostet eine Tasse mit Bohnen, Wasser und Strom je nach Bohnen etwa 10 bis 20 Cent. Mein Rechner nimmt 15 Cent. Filterkaffee ist noch günstiger, laut Stiftung Warentest rund 11 Cent pro Tasse.",
          "Gegenüber einer Markenkapsel sparst du also rund 25 Cent pro Tasse, gegenüber einer günstigen Kapsel nur etwa 5 Cent. Davon gehen noch Entkalker, Reiniger und Wasserfilter ab. Mein Rechner zieht dafür 5 € im Monat ab."
        ]
      },
      {
        "titel": "Ab wie vielen Tassen es sich rechnet",
        "absaetze": [
          "So viel bleibt laut meinem Rechner im Monat übrig, wenn du statt Kapseln oder Kaffee unterwegs den Vollautomaten nimmst. Die Pflege ist schon abgezogen. Milch rechnet er nicht mit, weil du sie bei beiden brauchst."
        ],
        "tabelle": {
          "kopf": [
            "Was du bisher trinkst",
            "Ersparnis im Monat laut meinem Rechner"
          ],
          "zeilen": [
            [
              "1 Tasse Markenkapseln am Tag",
              "rund 3 €"
            ],
            [
              "2 Tassen Markenkapseln am Tag",
              "rund 10 €"
            ],
            [
              "3 Tassen Markenkapseln am Tag",
              "rund 18 €"
            ],
            [
              "2 Tassen günstige Kapseln am Tag",
              "nichts"
            ],
            [
              "5 Kaffees pro Woche unterwegs",
              "rund 68 €"
            ]
          ]
        }
      },
      {
        "titel": "Bis der Kaufpreis wieder drin ist",
        "absaetze": [
          "Bei einer Tasse am Tag bleibt also kaum etwas übrig, und der Kaufpreis kommt kaum wieder herein. Ab zwei Tassen Markenkapseln wird es spürbar, ab drei deutlich. Zum selben Schluss kommen mehrere Kostenratgeber im Netz.",
          "Stiftung Warentest hat auch den Gerätepreis auf jede Tasse umgelegt. Bei Wenigtrinkern kostet eine Tasse aus dem Vollautomaten so im Schnitt 39 Cent, fast so viel wie eine Markenkapsel. Bei Vieltrinkern sind es 19 Cent.",
          "Bis der Kaufpreis wieder drin ist, vergehen laut diesen Ratgebern bei zwei bis drei Tassen am Tag etwa anderthalb bis drei Jahre. Mein Rechner ist vorsichtiger: Er zieht den ganzen Kaufpreis ab, nicht nur den Aufpreis zu einer Kapselmaschine, und dazu die Pflege.",
          "Mit den Geräten auf meiner Seite dauert es so bei zwei Tassen am Tag etwa dreieinhalb bis sechseinhalb Jahre, bei drei Tassen etwa zwei bis knapp vier. Mit guter Pflege hält ein Vollautomat oft rund zehn Jahre. Ab zwei Tassen am Tag holst du den Kaufpreis also meist herein, bevor er ersetzt werden muss."
        ]
      },
      {
        "titel": "Kaffee unterwegs zählt am meisten",
        "absaetze": [
          "Kaufst du dir öfter einen Kaffee beim Bäcker oder im Café, rechnet sich ein Vollautomat viel schneller. Ein Cappuccino kostete im Juni 2026 in zehn deutschen Großstädten im Schnitt 3,80 €, laut einer Studie des Kaffeehändlers Coffee Friend. Mein Rechner nimmt vorsichtig 3,50 €.",
          "Machst du dir fünf davon pro Woche zu Hause, sparst du laut meinem Rechner rund 68 € im Monat. Zähl aber nur die Kaffees, die du wirklich zu Hause trinken würdest, nicht das Treffen mit Freunden im Café.",
          "Nimmst du deinen Kaffee im eigenen Becher mit, fallen auch die Einwegbecher weg."
        ]
      },
      {
        "titel": "Was du sonst bedenken solltest",
        "absaetze": [
          "Ein Vollautomat braucht jeden Tag ein paar Handgriffe: Kaffeesatz und Tropfschale leeren und nach Milchgetränken das Milchsystem spülen. Dazu kommt regelmäßig das Entkalken, das Gerät zeigt dir an, wann es so weit ist.",
          "Er braucht auch Platz: Die Geräte auf meiner Seite sind 44 bis 47 Zentimeter tief. Miss vorher nach, ob er auf deine Arbeitsfläche passt.",
          "Muss nach Jahren die Pumpe, das Mahlwerk oder die Brühgruppe repariert werden, kann das teuer werden. Regelmäßige Pflege und Entkalken helfen, dass es nicht so weit kommt.",
          "Dafür mahlt er jede Tasse frisch, macht dir Espresso und Cappuccino auf Knopfdruck, und der Kapselmüll fällt weg. Bei zwei Tassen am Tag sind das 730 Kapseln im Jahr."
        ]
      }
    ],
    "verweis": {
      "text": "Was dir ein Vollautomat bei deinen Tassen bringt und wann der Kaufpreis wieder drin ist, rechnest du auf meiner Seite zum Kaffeevollautomaten für jedes Gerät aus.",
      "knopf": "Zum Kaffeevollautomaten mit Rechner",
      "link": "/kaffeevollautomat"
    },
    "wannNicht": [
      "Du trinkst höchstens eine Tasse am Tag: Dann bleibt laut meinem Rechner kaum etwas übrig.",
      "Du trinkst günstige Kapseln vom Discounter oder Filterkaffee: Dann sparst du mit einem Vollautomaten kaum Geld.",
      "Du willst dich nicht jeden Tag um die Maschine kümmern: Kaffeesatz, Tropfschale und Milchsystem brauchen ein paar Handgriffe.",
      "Deine Arbeitsfläche ist knapp: Die Geräte auf meiner Seite sind 44 bis 47 Zentimeter tief."
    ],
    "fragen": [
      {
        "f": "Lohnt sich ein Vollautomat auch gegenüber Filterkaffee?",
        "a": "Beim Geld nicht. Filterkaffee ist laut Stiftung Warentest die günstigste Art, Kaffee zu machen, auch weil die Maschine wenig kostet. Dafür mahlt ein Vollautomat jede Tasse frisch und macht dir Espresso und Cappuccino auf Knopfdruck."
      },
      {
        "f": "Ich habe schon eine Kapselmaschine. Lohnt sich der Umstieg?",
        "a": "Ab etwa zwei Tassen Markenkapseln am Tag ja, nur brauchst du etwas Geduld: Bis der Kaufpreis wieder drin ist, dauert es laut meinem Rechner einige Jahre. Gibt deine Kapselmaschine ohnehin bald auf, geht es schneller, weil du dir eine neue sparst."
      },
      {
        "f": "Was kostet die Pflege?",
        "a": "Mein Rechner zieht für Entkalker, Reiniger und Wasserfilter 5 € im Monat ab. Je nach Gerät und Filter sind es etwa 30 bis 120 € im Jahr, mit Wasserfilter eher mehr."
      },
      {
        "f": "Muss ich die Milch mitrechnen?",
        "a": "Nein. Für einen Cappuccino brauchst du bei beiden Maschinen Milch, darum lässt mein Rechner sie weg. Machst du Cappuccino bisher mit Milchkapseln, sparst du etwas mehr als angezeigt."
      },
      {
        "f": "Gilt das auch in Österreich und der Schweiz?",
        "a": "Die Preise hier gelten für Deutschland, in Österreich und der Schweiz können sie anders liegen. Für die Schweiz nennt der Ratgeber geldalltag.ch 45 bis 90 Rappen pro Kapsel und 15 bis 30 Rappen pro Tasse aus Bohnen. Auch dort ist die Tasse aus dem Vollautomaten also deutlich günstiger."
      }
    ],
    "quellen": [
      {
        "name": "Stiftung Warentest: Pressemitteilung vom 23. November 2023 (Heft 12/2023)",
        "text": "Filterkaffee ist am günstigsten, rund 11 Cent pro Tasse, ein Vollautomat lohnt sich erst bei viel Kaffee: mit Gerätepreis im Schnitt 39 Cent pro Tasse für Wenigtrinker und 19 Cent für Vieltrinker"
      },
      {
        "name": "Stiftung Warentest: Kaffeekapseln im Test (Heft 9/2025)",
        "text": "Discounter-Kapseln für 17 und 19 Cent pro Kapsel"
      },
      {
        "name": "Coffee Friend (Kaffeehändler): Cappuccino-Preise in zehn deutschen Großstädten (Juni 2026)",
        "text": "im Schnitt 3,80 Euro"
      },
      {
        "name": "geldalltag.ch: Kapsel oder Vollautomat? (August 2026)",
        "text": "Kapsel 45 bis 90 Rappen, Tasse aus Bohnen 15 bis 30 Rappen, ab rund zwei bis drei Tassen am Tag ist der Vollautomat in zwei bis drei Jahren bezahlt, Pflege 60 bis 120 Franken im Jahr, Reparaturen an Brüheinheit oder Mahlwerk können dreistellig werden, mit Entkalkung und Reinigung acht bis zwölf Jahre"
      },
      {
        "name": "testranking.de: Kaffee-Kostenrechner (Juli 2026)",
        "text": "ab etwa zwei bis drei Tassen am Tag gewinnt der Kaffee aus Bohnen, bei drei Tassen ist der Aufpreis nach etwa anderthalb Jahren drin, bei einer Tasse dauert es deutlich länger, Kapsel 39 Cent"
      },
      {
        "name": "kaffeebewertung.de: Kapselmaschine, Kosten im Vergleich (Mai 2026)",
        "text": "Nespresso-Kapsel rund 42 Cent, Bohnen rund 9 Cent pro Tasse, Filterkaffee 8 Cent, bei zwei Tassen am Tag nach etwa 18 Monaten bezahlt, bei einer Tasse nach vier Jahren"
      },
      {
        "name": "kostenlupe.de: Kaffeevollautomat Kosten (Juli 2026)",
        "text": "Bohnen rund 12 Cent pro Tasse, Pflege 30 bis 60 Euro im Jahr, Filterkaffee nur wenige Cent, eine typische Reparatur rund 118 Euro, mit guter Pflege rund zehn Jahre"
      },
      {
        "name": "haltbarkeitsinfo.de: Haltbarkeit von Kaffeevollautomaten (Mai 2026)",
        "text": "bei sachgerechter Pflege im Schnitt 8 bis 15 Jahre, Mittelklasse 8 bis 12, die Lebensdauer hängt an Entkalkung und Reinigung, Reparaturen je nach Defekt 50 bis 250 Euro"
      },
      {
        "name": "Ippen Media (leinetal24): Was ein Kaffee zu Hause kostet (August 2026)",
        "text": "Kapsel im Schnitt 30 bis 45 Cent, aus dem Vollautomaten etwas über zehn Cent pro Tasse, beim Vollautomaten der größte Pflegeaufwand und viel Platzbedarf"
      },
      {
        "name": "vollebohne.de, vollbohne.de und reparaturoderneu.de (2026)",
        "text": "Preise für Kapseln, Bohnen, Entkalker, Reiniger und Wasserfilter, unter etwa anderthalb Tassen am Tag rechnet sich ein Vollautomat kaum"
      },
      {
        "name": "Herstellerangaben und Anleitungen",
        "text": "tägliche Pflege, Anzeige zum Entkalken und Maße laut De'Longhi, Melitta, Siemens und Nivona"
      },
      {
        "name": "Mein Rechner",
        "text": "Markenkapsel 40 Cent, Discounter-Kapsel 20 Cent, Tasse aus dem Vollautomaten 15 Cent, Pflege 5 Euro im Monat, Kaffee unterwegs 3,50 Euro, Milch nicht mitgerechnet, die Annahmen stehen auf der Kaffeevollautomat-Seite unter dem Rechner"
      }
    ],
    "geprueft": "2026-12-02"
  },
  {
    "id": "kindle-lohnt-sich",
    "produkt": "kindle",
    "titel": "Lohnt sich ein Kindle?",
    "frage": "Lohnt sich ein Kindle?",
    "beschreibung": "Wie viel du mit einem Kindle beim Bücherkauf sparst, wann er bezahlt ist, was er sonst bringt und für wen ein anderer E-Reader besser passt.",
    "kurzantwort": "Ein Kindle lohnt sich, wenn du regelmäßig liest, etwa ab einem Buch im Monat. Dann sparst du laut meinem Rechner rund 34 bis 56 € im Jahr, je nachdem, ob auch kostenlose Klassiker dabei sind. So ist der einfache Kindle nach etwa drei bis viereinhalb Jahren bezahlt, bei zwei Büchern im Monat nach etwa zwei. Leihst du gern in der Stadtbücherei, nimm einen anderen E-Reader: Die Onleihe läuft auf dem Kindle nicht.",
    "abschnitte": [
      {
        "titel": "Was du beim Bücherkauf sparst",
        "absaetze": [
          "E-Books sind in Deutschland im Schnitt etwa 20 Prozent günstiger als das gedruckte Buch. Mein Rechner nimmt 14 € pro Buch, eine Mischung aus Taschenbüchern und gebundenen Büchern. Das sind knapp 3 € weniger pro Buch.",
          "Mehr bringen Bücher, die du gratis liest. Viele Klassiker gibt es kostenlos, zum Beispiel im Kindle-Shop und bei Project Gutenberg, und jedes davon spart den vollen Preis.",
          "So viel spart dir ein Kindle laut meinem Rechner im Jahr, und so lange dauert es, bis der einfache Kindle bezahlt ist. Gerechnet ist mit 14 € pro Buch."
        ],
        "tabelle": {
          "kopf": [
            "Was du liest",
            "Ersparnis im Jahr laut meinem Rechner",
            "Einfacher Kindle bezahlt nach"
          ],
          "zeilen": [
            [
              "6 Bücher im Jahr",
              "rund 17 €",
              "gut 9 Jahren"
            ],
            [
              "12 Bücher im Jahr",
              "rund 34 €",
              "rund 4,5 Jahren"
            ],
            [
              "12 Bücher, davon 2 gratis",
              "rund 56 €",
              "knapp 3 Jahren"
            ],
            [
              "24 Bücher, davon 2 gratis",
              "rund 90 €",
              "knapp 2 Jahren"
            ]
          ]
        }
      },
      {
        "titel": "Wann er sich beim Geld kaum rechnet",
        "absaetze": [
          "Liest du nur ein paar Bücher im Jahr, dauert es laut meinem Rechner viele Jahre, bis der Kindle bezahlt ist. Dann kaufst du ihn eher wegen des Komforts als wegen des Geldes.",
          "Paperwhite und Colorsoft kosten mehr, bei ihnen dauert es entsprechend länger. Bei einem Buch im Monat mit zwei kostenlosen Klassikern ist der Paperwhite laut meinem Rechner nach knapp vier Jahren bezahlt.",
          "Ein Abo wie Kindle Unlimited brauchst du dafür nicht. Es lohnt sich nur, wenn du viel liest und dir die Auswahl gefällt."
        ]
      },
      {
        "titel": "Was ein Kindle sonst bringt",
        "absaetze": [
          "Ein neues Buch ist in Sekunden auf dem Gerät, ohne Weg in den Laden. Mein Rechner zählt dafür 15 Minuten pro Buch.",
          "Der einfache Kindle ist leichter als ein Taschenbuch und fasst tausende Bücher. Im Urlaub bleibt dein Koffer so leichter, und dein Regal bleibt frei: Bei zwölf Büchern im Jahr sind das laut meinem Rechner 30 Zentimeter und 3,6 Kilo weniger.",
          "Die Schrift stellst du so groß ein, wie du willst. Mit dem Licht liest du abends im Bett, ohne die Lampe anzumachen, warmes Licht hat aber erst der Paperwhite.",
          "E-Ink liest sich ähnlich wie Papier. In einer Studie im Fachjournal PLOS ONE ermüdete ein LCD-Bildschirm die Augen stärker als E-Ink.",
          "Der Akku hält laut Amazon je nach Modell 6 bis 12 Wochen, wenn du etwa eine halbe Stunde am Tag liest und das WLAN aus ist."
        ]
      },
      {
        "titel": "Was du vorher wissen solltest",
        "absaetze": [
          "Bücher aus der Stadtbücherei laufen auf dem Kindle nicht, denn die Onleihe unterstützt ihn nicht. Leihst du dort viel, ist ein anderer E-Reader die bessere Wahl.",
          "E-Books kannst du nicht an Freunde verleihen oder weiterverkaufen. Teilen geht nur über die Familienbibliothek im eigenen Haushalt.",
          "E-Books aus anderen Shops gehen nur ohne Kopierschutz, die schickst du mit „Send to Kindle“ per App oder E-Mail aufs Gerät.",
          "Bilder und Comics sehen in Graustufen nicht gut aus. Dafür gibt es Geräte mit Farbe, die aber mehr kosten.",
          "Achte beim Kauf darauf, ob „mit Werbung“ dabeisteht. Diese Version zeigt Angebote auf dem Sperrbildschirm und auf der Startseite und ist etwas günstiger."
        ]
      }
    ],
    "verweis": {
      "text": "Was dir ein Kindle bei deinen Büchern bringt und wann er bezahlt ist, rechnest du auf meiner Seite zum Kindle mit deinem eigenen Buchpreis aus.",
      "knopf": "Zum Kindle mit Rechner",
      "link": "/kindle"
    },
    "wannNicht": [
      "Du leihst deine Bücher in der Stadtbücherei: Die Onleihe läuft auf dem Kindle nicht, mit einem PocketBook oder Tolino schon.",
      "Du liest nur ein paar Bücher im Jahr: Dann ist der Kindle laut meinem Rechner erst nach vielen Jahren bezahlt.",
      "Du gibst gelesene Bücher gern weiter oder verkaufst sie: Das geht mit E-Books nicht.",
      "Du liest vor allem Comics oder Bücher mit vielen Bildern: In Graustufen sehen sie nicht gut aus."
    ],
    "fragen": [
      {
        "f": "Kann ich Bücher aus der Bücherei auf dem Kindle lesen?",
        "a": "Nein, die Onleihe der Stadtbüchereien funktioniert auf dem Kindle nicht. Mit PocketBook und Tolino leihst du direkt am Gerät, mit Kobo über den Computer."
      },
      {
        "f": "Gibt es kostenlose Bücher für den Kindle?",
        "a": "Ja, vor allem Klassiker, deren Urheberrecht abgelaufen ist. Du findest sie kostenlos im Kindle-Shop und bei Project Gutenberg, dort ohne Anmeldung und ohne Kopierschutz."
      },
      {
        "f": "Brauche ich Kindle Unlimited?",
        "a": "Nein. Das ist ein freiwilliges Abo mit einer großen Auswahl an Büchern. Es lohnt sich nur, wenn du viel liest und dir die Auswahl gefällt. Teste es vorher, oft gibt es einen kostenlosen Probemonat."
      },
      {
        "f": "Wie lange hält der Akku?",
        "a": "Laut Amazon hält ein Kindle je nach Modell 6 bis 12 Wochen, wenn du etwa eine halbe Stunde am Tag liest und das WLAN aus ist. Mit viel Licht und WLAN ist der Akku früher leer."
      },
      {
        "f": "Gilt die Rechnung auch in Österreich und der Schweiz?",
        "a": "Die 20 Prozent gelten für Deutschland, in Österreich und der Schweiz kann der Abstand anders sein. Den Buchpreis stellst du im Rechner selbst ein."
      }
    ],
    "quellen": [
      {
        "name": "ZDFheute: E-Book-Reader im Test, mit Kaufberatung (August 2025)",
        "url": "https://www.zdfheute.de/ratgeber/buch-ebook-reader-test-kaufberatung-100.html",
        "text": "E-Books sind im Schnitt 20 Prozent günstiger als gedruckte Ausgaben, die Onleihe funktioniert nur mit Tolino und PocketBook, das E-Paper ist augenfreundlich"
      },
      {
        "name": "Perlentaucher und Statista (2016)",
        "text": "Faustregel der Verlage: das E-Book etwa 20 Prozent unter dem gedruckten Buch, Bestseller-E-Books 2016 im Schnitt 19 Prozent unter dem Hardcover"
      },
      {
        "name": "Onleihe: Kompatibilitätsliste für E-Book-Reader (Stand August 2017)",
        "url": "https://cms.onleihe.de/opencms/sites/default/divibib-customer/common/de/eBookReaderKompatibilitaetsliste_Onleihe.pdf",
        "text": "Kindle-Reader sind ein geschlossenes System und nicht kompatibel, am Tolino leihst du direkt"
      },
      {
        "name": "Kurzanleitung „Onleihe 3 auf dem PocketBook“ (ekz)",
        "url": "https://medienwelten.ekz.de/_files_media/downloads/kurzleitung_-_onleihe_3_auf_dem_pocketbook_2319.pdf",
        "text": "die PocketBook-E-Reader haben direkten Zugriff auf die Onleihe"
      },
      {
        "name": "GIGA (Oktober 2025), bluepick und testberichte.de",
        "text": "die Onleihe läuft auf keinem Kindle, weil die Kindle-Reader ihren Kopierschutz nicht unterstützen, mit PocketBook leihst du ohne Umweg über den Computer"
      },
      {
        "name": "Gerichtshof der Europäischen Union: Pressemitteilung 159/19 zum Urteil Tom Kabinet (Dezember 2019)",
        "url": "https://curia.europa.eu/site/upload/docs/application/pdf/2019-12/cp190159de.pdf",
        "text": "wer gebrauchte E-Books weiterverkauft, braucht die Zustimmung der Urheber"
      },
      {
        "name": "GIGA und Macwelt",
        "text": "Kindle-Bücher kannst du nicht einfach an Freunde weitergeben, teilen geht nur über die Familienbibliothek im eigenen Haushalt"
      },
      {
        "name": "PLOS ONE: Benedetto u. a., E-Readers and Visual Fatigue (Dezember 2013)",
        "url": "https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0083676",
        "text": "E-Ink liest sich ähnlich wie Papier, ein LCD-Bildschirm ermüdete die Augen stärker (auf Englisch)"
      },
      {
        "name": "Project Gutenberg: Hilfe zu Tablets, Handys und E-Readern",
        "url": "https://www.gutenberg.org/help/mobile.html",
        "text": "kostenlose E-Books ohne Anmeldung und ohne Kopierschutz, auch für den Kindle (auf Englisch)"
      },
      {
        "name": "GIGA und schieb.de",
        "text": "gemeinfreie Klassiker gibt es im Kindle-Shop kostenlos"
      },
      {
        "name": "GIGA (August 2025), GSMArena, Liliputing, The eBook Reader, netzwelt und mobiflip",
        "text": "mit Send to Kindle kommen E-Books ohne Kopierschutz per App oder E-Mail aufs Gerät, die Version mit Werbung zeigt Angebote auf Sperrbildschirm und Startseite, Kindle Unlimited gibt es immer wieder mit Gratis-Monaten zum Testen"
      },
      {
        "name": "Tests und Berichte zu den Kindle-Modellen: Notebookcheck, WinFuture, t-online, t3n, TechRadar, Gizmodo, Tom's Guide, allesebook und ComputerBase",
        "text": "Größe und Gewicht, warmes Licht erst ab dem Paperwhite"
      },
      {
        "name": "Tests der Farb-E-Reader: Der Standard, Galaxus, netzwelt, PC Games Hardware, TechRadar, Expert Reviews, homeandsmart, bluepick, ifun.de, GamePro und mobiflip",
        "text": "sie kosten mehr, gut für Comics, Kinderbücher und Bilder, für reine Romane reicht ein Gerät ohne Farbe"
      },
      {
        "name": "GameStar (August 2024) und SlashGear (Oktober 2025)",
        "text": "ein E-Book hat meist 1 bis 5 MB, auf 16 GB passen also einige tausend Bücher"
      },
      {
        "name": "Verlagsangaben bei Thalia (Oktober 2026)",
        "text": "Taschenbücher mit 384 bis 400 Seiten wiegen 301 bis 318 g und sind 2,5 cm dick, für den Rechner"
      },
      {
        "name": "Herstellerangaben",
        "text": "Akku, Licht, Werbung und Familienbibliothek laut Amazon, Ausleihe über den Computer laut Kobo, Onleihe am Tolino laut einer Pressemitteilung von Tolino (April 2026)"
      },
      {
        "name": "Mein Rechner",
        "text": "14 € pro Buch geschätzt, E-Books 20 Prozent günstiger, kostenlose Bücher sparen den vollen Preis, 15 Minuten pro Buch für Laden oder Bestellung, Taschenbuch 300 g und 2,5 cm, die Annahmen stehen auf der Kindle-Seite unter dem Rechner"
      }
    ],
    "geprueft": "2026-12-02"
  },
  {
    "id": "balkonkraftwerk-mit-speicher",
    "produkt": "balkonkraftwerk",
    "titel": "Lohnt sich ein Balkonkraftwerk mit Speicher?",
    "frage": "Lohnt sich ein Balkonkraftwerk mit Speicher?",
    "beschreibung": "Wie viel mehr Solarstrom du mit einem Speicher selbst nutzt, nach wie vielen Jahren er bezahlt ist und wann du ohne Speicher besser fährst.",
    "kurzantwort": "Mit zwei Modulen rechnet sich ein Speicher viel langsamer als das Balkonkraftwerk selbst, kann sich aber lohnen, wenn er wenig kostet und mittags viel Strom übrig bleibt. Laut meinem Rechner nutzen zwei Personen damit gut drei Viertel ihres Solarstroms selbst statt rund der Hälfte. Ein günstiger Speicher ist dann nach etwa sieben Jahren bezahlt. Braucht ihr tagsüber ohnehin viel Strom oder ist der Speicher teuer, fährst du ohne ihn meist besser.",
    "abschnitte": [
      {
        "titel": "Was ein Speicher ändert",
        "absaetze": [
          "Ohne Speicher nutzt du den Solarstrom nur in dem Moment, in dem er entsteht. Was Kühlschrank, Router und die übrigen Geräte gerade nicht brauchen, geht ins Netz, und dafür bekommst du in Deutschland meist kein Geld.",
          "Ein Speicher nimmt diesen Überschuss mittags auf und gibt ihn abends und nachts wieder ab. Die Speicher auf meiner Seite haben den Wechselrichter schon eingebaut: Die Module kommen an den Speicher, und nur er kommt in die Steckdose. Damit er weiß, wie viel Strom ihr gerade braucht, misst ein kleines Gerät am Stromzähler mit. Am einfachsten ist ein Lesekopf: Er liest den Verbrauch am digitalen Zähler mit und hält mit einem Magneten."
        ]
      },
      {
        "titel": "So viel mehr Strom nutzt du selbst",
        "absaetze": [
          "Mein Rechner geht von einem Set mit rund 900 Watt Modulen aus, das senkrecht am Balkon nach Süden rund 600 Kilowattstunden im Jahr liefert. Ein Haushalt mit zwei Personen und 1.900 Kilowattstunden Verbrauch nutzt davon ohne Speicher rund 300 selbst. Mit einem Speicher mit rund 2 Kilowattstunden sind es rund 470.",
          "Bei 37 Cent pro Kilowattstunde, dem Schnitt in Deutschland, spart ihr so ohne Speicher rund 110 € im Jahr und mit Speicher rund 175 €. Der Speicher allein bringt also rund 64 € im Jahr. Darin stecken schon die Verluste beim Laden und Entladen und der Strom, den der Speicher selbst braucht. Der ADAC kommt in zwei Beispielrechnungen auf ähnliche Anteile."
        ]
      },
      {
        "titel": "Nach wie vielen Jahren der Speicher bezahlt ist",
        "absaetze": [
          "Ein günstiger Speicher wie der Zendure SolarFlow 800 Plus von meiner Seite ist laut meinem Rechner nach etwa sechs bis neun Jahren bezahlt. Das gilt für einen Haushalt mit einer bis vier Personen und Module senkrecht am Balkon nach Süden. Stehen sie schräg nach Süden, liefern sie mehr, und es bleibt mehr übrig: Dann sind es etwa vier bis fünf Jahre. Hängen sie am Balkon nach Osten oder Westen, sind es bei zwei Personen schon rund zehn.",
          "Kostet dein Speicher doppelt so viel, dauert es auch doppelt so lange. Brauchst du noch einen Lesekopf für den Stromzähler, rechne ihn zum Preis dazu.",
          "Das ist wichtig, weil ein Speicher nicht ewig hält. Der ADAC rechnet mit 10 bis 15 Jahren, die HTW Berlin mit einem neuen Akku nach zehn Jahren. Laut Verbraucherzentrale Niedersachsen geben die Hersteller meist zehn Jahre Garantie. Mein Rechner zeigt dir darum, ob sich dein Speicher innerhalb von zehn Jahren bezahlt macht."
        ]
      },
      {
        "titel": "Wann sich ein Speicher eher lohnt",
        "absaetze": [
          "Am meisten bringt er, wenn bei euch mittags viel Strom übrig bleibt: wenn ihr tagsüber kaum zu Hause seid und den Strom vor allem abends braucht, oder wenn die Module schräg stehen und viel liefern. Braucht ihr tagsüber ohnehin viel Strom, etwa im Homeoffice, nutzt ihr den Solarstrom auch ohne Speicher zum großen Teil selbst.",
          "Mit mehr Modulen bleibt mehr übrig. In Deutschland sind Module mit zusammen bis zu 2.000 Watt erlaubt, solange der Wechselrichter höchstens 800 Watt abgibt. Über 960 Watt Modulleistung gehört das Set aber an eine spezielle Einspeisesteckdose (zum Beispiel von Wieland), die eine Elektrofachkraft einbaut. Laut Verbraucherzentrale, ADAC und TÜV-Verband lohnt sich ein Speicher eher bei solchen größeren Anlagen.",
          "Willst du ohne Speicher mehr selbst nutzen, lass Spülmaschine und Waschmaschine mittags laufen, wenn nötig mit der Zeitvorwahl. Das kostet nichts."
        ]
      },
      {
        "titel": "Worauf du beim Speicher achten solltest",
        "absaetze": [
          "Stiftung Warentest hat im März 2026 fünf Speicher getestet. Am besten war der Anker SOLIX Solarbank 3 Pro, aber auch er nur befriedigend. Drei waren mangelhaft, weil sie zu starke Störsignale aussendeten, die zum Beispiel das WLAN stören können. Bei vier von fünf drang im Starkregen Wasser in die Steckdose am Gerät. Stell den Speicher darum geschützt auf, etwa unter einem Vordach.",
          "Beim Laden und Entladen gehen in Tests rund ein Sechstel bis ein Fünftel des Stroms verloren, und rund um die Uhr braucht der Speicher selbst ein paar Watt. Beides ist in meinem Rechner schon eingerechnet.",
          "Für zwei Module reicht meist ein Speicher mit 1 bis 2 Kilowattstunden. Die Verbraucherzentrale Niedersachsen rät zu etwa 1 Kilowattstunde je 1.000 Kilowattstunden Jahresverbrauch, der ADAC für zwei Module zu 1 bis 1,5. Ein größerer Speicher wird an vielen Tagen nicht voll.",
          "In Deutschland trägst du den Speicher im Marktstammdatenregister mit ein, dem amtlichen Register der Bundesnetzagentur für Stromanlagen, und viele Netzbetreiber wollen ihn zusätzlich gemeldet haben. Eine eigene Norm für steckerfertige Speicher gibt es noch nicht, und manche Netzbetreiber verlangen, dass ein Elektriker ihn anschließt. Frag darum vor dem Kauf bei deinem Netzbetreiber nach."
        ]
      }
    ],
    "verweis": {
      "text": "Ob sich ein Speicher bei dir lohnt, rechnest du auf meiner Seite zum Balkonkraftwerk aus. Stell im Rechner „Mit Speicher“ und den Preis deines Speichers ein, dann siehst du, nach wie vielen Jahren er bezahlt ist.",
      "knopf": "Zum Balkonkraftwerk mit Rechner",
      "link": "/balkonkraftwerk"
    },
    "wannNichtTitel": "Wann du ohne Speicher besser fährst",
    "wannNicht": [
      "Ihr braucht tagsüber viel Strom, etwa im Homeoffice: Dann nutzt ihr den Solarstrom auch ohne Speicher zum großen Teil selbst.",
      "Der Speicher kostet doppelt so viel wie ein günstiger, und ihr habt zwei Module am Balkon: Dann ist er laut meinem Rechner bei zwei Personen erst nach rund 14 Jahren bezahlt.",
      "Deine Module hängen am Balkon nach Osten oder Westen: Dann bleibt mittags weniger übrig, und selbst ein günstiger Speicher braucht laut meinem Rechner bei zwei Personen rund zehn Jahre, bis er bezahlt ist.",
      "Du willst vor allem im Winter mehr Strom selbst nutzen: Im Winter bleibt kaum Strom übrig, den ein Speicher aufnehmen könnte."
    ],
    "fragen": [
      {
        "f": "Habe ich mit Speicher Strom bei einem Stromausfall?",
        "a": "Nur an einer eigenen Notstrom-Steckdose am Speicher, wie sie der Solakon ONE und der Anker auf meiner Seite haben. Dort läuft dann weiter, was direkt eingesteckt ist. Über die Steckdosen in der Wohnung kommt kein Solarstrom, denn der Wechselrichter schaltet sich ab, sobald das Netz ausfällt. Ein Set ohne Speicher liefert dann gar nichts."
      },
      {
        "f": "Kann ich einen Speicher nachrüsten?",
        "a": "Ja. Hast du schon ein Set, kannst du seine Module meist an einen der Speicher auf meiner Seite anschließen, denn sie haben den Wechselrichter schon eingebaut. Trag den Speicher dann im Marktstammdatenregister nach und frag deinen Netzbetreiber, ob er ihn gemeldet haben will."
      },
      {
        "f": "Lohnt sich ein Speicher im Winter?",
        "a": "Kaum. Im Winter bleibt tagsüber selten Strom übrig, darum wird er an vielen Tagen nicht voll. Seinen Nutzen hat er vor allem im Sommerhalbjahr, wenn mittags viel übrig bleibt."
      },
      {
        "f": "Gilt das auch in Österreich und der Schweiz?",
        "a": "Die Zahlen hier stammen aus Deutschland. In Österreich dürfen Set und Speicher zusammen höchstens 800 Watt abgeben, und manchen Netzbetreibern reicht eine Drosselung per App nicht. In der Schweiz sind es höchstens 600 Watt, und für das ganze Set mit Speicher braucht es eine Konformitätserklärung. Die Speicher auf meiner Seite sind für 800 Watt oder mehr gebaut und in der Schweiz so nicht erlaubt. Mehr dazu steht auf meiner Seite zum Balkonkraftwerk."
      }
    ],
    "quellen": [
      {
        "name": "Mein Rechner",
        "text": "Set mit rund 900 Watt Modulen und 800-Watt-Wechselrichter, senkrecht am Balkon nach Süden rund 600 kWh im Jahr, schräg rund 850 kWh, bei 1.900 kWh Verbrauch ohne Speicher rund 300 kWh selbst genutzt, mit einem Speicher mit rund 2 kWh rund 470 kWh, der Speicher braucht selbst rund 35 kWh im Jahr, die Annahmen stehen auf der Balkonkraftwerk-Seite unter dem Rechner"
      },
      {
        "name": "HTW Berlin, Forschungsgruppe Solarspeichersysteme: Stecker-Solar-Simulator",
        "url": "https://solar.htw-berlin.de/stecker-solar-simulator/",
        "text": "Eigenverbrauch mit und ohne Speicher für viele Verbräuche, mit den Verlusten beim Laden und Entladen, der Akku wird nach zehn Jahren getauscht, Grundlage für meinen Rechner"
      },
      {
        "name": "ADAC: Speicher für Balkonkraftwerk (Dezember 2026)",
        "text": "mit Speicher rentiert sich die Anlage mitunter später als ohne, eher bei größeren Anlagen, in zwei Beispielen 73 statt 33 und 88 statt 51 Prozent des Solarstroms selbst genutzt, für zwei Module 1 bis 1,5 kWh, Lebensdauer 10 bis 15 Jahre, eine eigene Produktnorm für Steckersolargeräte mit Speicher gibt es noch nicht"
      },
      {
        "name": "Verbraucherzentrale Niedersachsen: „Batteriespeicher für Balkonkraftwerke: Lohnt sich das?“ (Juli 2026)",
        "url": "https://www.verbraucherzentrale-niedersachsen.de/wissen/energie/erneuerbare-energien/batteriespeicher-fuer-balkonkraftwerke-lohnt-sich-das-123659",
        "text": "mit zwei Modulen wirtschaftlich nicht so attraktiv, eher bei größeren Anlagen, rund 1 kWh Speicher je 1.000 kWh Jahresverbrauch, meist zehn Jahre Garantie, den Speicher im Marktstammdatenregister anmelden"
      },
      {
        "name": "Verbraucherzentrale: „FAQ zu Steckersolar-Geräten“ (November 2026)",
        "url": "https://www.verbraucherzentrale.de/wissen/energie/erneuerbare-energien/faq-zu-steckersolargeraeten-das-sind-die-haeufigsten-fragen-86652",
        "text": "ohne Netz arbeitet der Wechselrichter nicht, manche Speicher dienen bei Stromausfall als Notstromquelle, ein Speicher wird finanziell umso interessanter, je höher der Stromverbrauch und je größer das Gerät, erlaubt sind bis zu 2 Kilowattpeak"
      },
      {
        "name": "Verbraucherzentrale: „Gesetze und Normen für Steckersolar“ (Oktober 2026)",
        "url": "https://www.verbraucherzentrale.de/wissen/energie/erneuerbare-energien/gesetze-und-normen-fuer-steckersolar-was-gilt-was-gilt-noch-nicht-90740",
        "text": "800 Watt am Wechselrichter und bis 2.000 Watt Module, über 960 Watt Modulleistung ein spezieller Einspeise-Stecker, einen Speicher zusätzlich beim Netzbetreiber melden, eine Produktnorm für Geräte mit Speicher ist erst in Arbeit"
      },
      {
        "name": "Verbraucherzentrale NRW: „Steckersolar: Solarstrom vom Balkon direkt in die Steckdose“ (Juli 2026)",
        "url": "https://www.verbraucherzentrale.nrw/wissen/energie/erneuerbare-energien/steckersolar-solarstrom-vom-balkon-direkt-in-die-steckdose-44715",
        "text": "eingespeister Strom wird nicht vergütet"
      },
      {
        "name": "TÜV-Verband (über dpa bei Öko-Test, 2024)",
        "text": "bei ein oder zwei Modulen lohnt sich ein Speicher oft nicht, bei vier oder fünf Modulen kann es anders aussehen"
      },
      {
        "name": "Energieagentur Ebersberg-München: Fachgespräch Balkonkraftwerke (Juli 2025)",
        "url": "https://energieagentur-ebe-m.de/data/dokumente/Fachgespraeche_ab2021/2025_07_08_Stecker_Solar_BH.pdf",
        "text": "mit ein bis zwei Modulen wird ein Speicher selten voll"
      },
      {
        "name": "Stiftung Warentest: Speicher für Balkonkraftwerke im Test (Heft 4/2026)",
        "text": "fünf Speicher, nur der Anker SOLIX Solarbank 3 Pro befriedigend, drei mangelhaft wegen zu starker Störsignale, bei vier drang im Starkregen Wasser in die Steckdose am Gerät"
      },
      {
        "name": "smartzone.de (Januar 2026) und techtest.org (Juni 2026): Tests Zendure SolarFlow 800 Plus und Solakon ONE",
        "text": "beim Laden und Entladen rund 16 Prozent Verlust und rund 4 Watt Eigenverbrauch beim Zendure (smartzone.de), von Steckdose zu Steckdose kommen beim Solakon rund 81 Prozent wieder heraus (techtest.org)"
      },
      {
        "name": "balkon-kraft-werke.de: Speicher als Notstrom (Dezember 2026) und Einspeisung und Eigenverbrauch (Oktober 2026)",
        "text": "ohne Speicher bei Stromausfall kein Strom, der Wechselrichter schaltet sich absichtlich ab, Notstrom nur an der Steckdose am Gerät, beim Anker und beim Solakon ONE bis 1.200 Watt, Wasch- und Spülmaschine mittags statt abends laufen lassen, viele Geräte haben einen Timer"
      },
      {
        "name": "Photovoltaik.info: Balkonkraftwerk als Notstrom (November 2025)",
        "text": "bei Stromausfall schaltet der Wechselrichter nach VDE-AR-N 4105 ab, Notstrom gibt es nur mit Akku und eigener Steckdose"
      },
      {
        "name": "Solaranlage.BLOG: Eigenverbrauch steigern ohne Speicher (November 2025)",
        "text": "Spülmaschine und Waschmaschine zwischen 10 und 16 Uhr laufen lassen, Zeitschaltuhren und Timer nutzen"
      },
      {
        "name": "BSW-Solar (Bundesverband Solarwirtschaft): Pressemitteilung zur Norm DIN VDE V 0126-95 (November 2025)",
        "url": "https://www.solarwirtschaft.de/datawall/uploads/2025/11/251112_Steckersolar-VDE-Norm.pdf",
        "text": "Schuko-Stecker bis 960 Watt Modulleistung und 800 Watt am Wechselrichter, eine Norm für steckerfertige Speicher soll erst noch erarbeitet werden"
      },
      {
        "name": "C.A.R.M.E.N. e.V.: Marktübersicht Stecker-Speicher (August 2026), utopia.de (Juli 2026) und pv magazine (Juni 2026)",
        "text": "der Speicher zählt im Marktstammdatenregister als eigene Einheit, viele Netzbetreiber wollen ihn zusätzlich gemeldet haben, manche verlangen einen Elektriker, „kein Elektriker nötig“ ist bei Speicher-Sets über 960 Watt laut zwei Landgerichten irreführend"
      },
      {
        "name": "Ratgeber zum Lesekopf am Stromzähler",
        "text": "von techtest.org, PC-WELT und Notebookcheck: der Lesekopf hält mit einem Magneten am digitalen Zähler und braucht keinen Elektriker"
      },
      {
        "name": "oesterreich.gv.at: Selbsterzeugung von Strom mit erneuerbaren Energieträgern (Oktober 2026)",
        "url": "https://www.oesterreich.gv.at/de/themen/umwelt_und_klima/energie_und_ressourcen_sparen/selbsterzeugung-von-strom-mit-erneuerbaren-energietraegern",
        "text": "höchstens 800 Watt, Meldung beim Netzbetreiber; mit Speicher zählt laut Netzbetreibern wie Energie Klagenfurt und LINZ NETZ alles zusammen laut Datenblatt"
      },
      {
        "name": "Eidgenössisches Starkstrominspektorat ESTI: Mitteilung „Plug-&-Play-Photovoltaikanlagen“ (Bulletin 7/2014)",
        "url": "https://www.esti.admin.ch/inhalte/pdf/MUB/Deutsch/Mitteilungen/2014_2013/2014-07_plug-play_d.pdf",
        "text": "höchstens 600 Watt pro Anschluss, Konformitätserklärung für das ganze Set, ein Akku gehört dazu"
      },
      {
        "name": "BDEW (Bundesverband der Energie- und Wasserwirtschaft): Strompreisanalyse August 2026",
        "url": "https://www.bdew.de/media/documents/BDEW_Strompreisanalyse_082026.pdf",
        "text": "37 Cent pro kWh für Haushalte in Deutschland"
      },
      {
        "name": "Herstellerangaben",
        "text": "eingebauter Wechselrichter, Anschlüsse für Module und Steckdose für Stromausfälle laut Zendure, Solakon und Anker"
      }
    ],
    "geprueft": "2026-12-12"
  },
  {
    "id": "wassersprudler-ab-wann",
    "produkt": "wassersprudler",
    "titel": "Ab wann lohnt sich ein Wassersprudler?",
    "frage": "Ab wann lohnt sich ein Wassersprudler?",
    "beschreibung": "Ab wie vielen Litern pro Woche sich ein Wassersprudler rechnet, was ein Liter Sprudel kostet und wann der Kaufpreis wieder drin ist.",
    "kurzantwort": "Kaufst du bisher Markenwasser, lohnt sich ein Wassersprudler schon ab etwa zwei Litern Sprudel pro Woche. Zwei Personen, die so viel Sprudel trinken wie der Durchschnitt, haben ihn laut meinem Rechner nach etwa zehn Monaten bis anderthalb Jahren bezahlt. Gegenüber günstigem Wasser vom Discounter sparst du dagegen kaum Geld. Dafür tragt ihr im Jahr rund 180 Kilo Wasser weniger nach Hause.",
    "abschnitte": [
      {
        "titel": "Was ein Liter Sprudel kostet",
        "absaetze": [
          "Selbst gesprudelt zahlst du vor allem das Gas. Ein voller Tauschzylinder kostet je nach Anbieter etwa 6 bis 10 € und reicht für etwa 40 bis 60 Liter. Ein Liter Sprudel kostet so etwa 10 bis 20 Cent, mein Rechner nimmt 15 Cent. Das Leitungswasser fällt kaum ins Gewicht: Laut Umweltbundesamt bekommst du für einen Cent rund fünf Liter.",
          "Sprudel vom Discounter kostet um 20 Cent pro Liter, die 1,5-Liter-Flasche Quellbrunn Classic bei Aldi Süd zum Beispiel 19 Cent pro Liter im Dezember 2026. Markenwasser kostet oft 50 Cent bis über einen Euro pro Liter, mein Rechner nimmt 60 Cent.",
          "Gegenüber Markenwasser sparst du also rund 45 Cent pro Liter, gegenüber dem Discounter nur etwa 5 Cent."
        ]
      },
      {
        "titel": "Ab wie vielen Litern es sich rechnet",
        "absaetze": [
          "In Deutschland trinkt jeder im Schnitt knapp zwei Liter Sprudel pro Woche, so die Zahlen des Verbands Deutscher Mineralbrunnen. So viel spart ihr damit laut meinem Rechner im Monat, und so lange dauert es, bis eines der drei Geräte auf meiner Seite bezahlt ist. Das günstigste ist am schnellsten bezahlt, das teuerste am langsamsten."
        ],
        "tabelle": {
          "kopf": [
            "Was ihr bisher kauft",
            "Ersparnis im Monat laut meinem Rechner",
            "Gerät bezahlt nach"
          ],
          "zeilen": [
            [
              "1 Person, Markenwasser (2 Liter pro Woche)",
              "rund 4 €",
              "etwa anderthalb bis drei Jahren"
            ],
            [
              "2 Personen, Markenwasser (3,5 Liter pro Woche)",
              "rund 7 €",
              "etwa 10 bis 19 Monaten"
            ],
            [
              "4 Personen, Markenwasser (7 Liter pro Woche)",
              "rund 14 €",
              "etwa 5 bis 10 Monaten"
            ],
            [
              "2 Personen, Discounter (3,5 Liter pro Woche)",
              "unter 1 €",
              "etwa 7 bis 14 Jahren"
            ],
            [
              "4 Personen, Discounter (7 Liter pro Woche)",
              "rund 1,50 €",
              "etwa 3,5 bis 7 Jahren"
            ]
          ]
        }
      },
      {
        "titel": "Markenwasser oder Discounter macht den Unterschied",
        "absaetze": [
          "Gegenüber Markenwasser rechnet sich ein Sprudler also schnell. ÖKO-TEST kam 2023 auf ein ähnliches Ergebnis: Wer vom Kasten mit Glasflaschen auf den Sprudler umsteigt, spart bei gut fünf Litern pro Woche mindestens 90 € im Jahr. Darin ist das Gerät schon eingerechnet, verteilt auf acht Jahre.",
          "Kaufst du bisher beim Discounter, bleiben pro Liter nur etwa 5 Cent übrig. Bei zwei Personen ist ein Gerät dann laut meinem Rechner erst nach sieben bis 14 Jahren bezahlt.",
          "Etwas mehr bleibt mit günstigen Tauschzylindern. Zylinder von Drogerie- und Handelsmarken kosten oft weniger als die von SodaStream. Damit kommst du auf etwa 10 Cent pro Liter und sparst gegenüber dem Discounter doppelt so viel, aber immer noch wenig. Achte darauf, dass der Zylinder zu deinem Gerät passt."
        ]
      },
      {
        "titel": "Der größte Gewinn: nichts mehr schleppen",
        "absaetze": [
          "Bei zwei Personen tragt ihr laut meinem Rechner rund 180 Kilo Wasser im Jahr weniger nach Hause, das Leergut nicht mitgerechnet. Stiftung Warentest hat es so ausgedrückt: Ein Zylinder, der 48 Liter schafft, erspart dir 32 Flaschen mit 1,5 Litern.",
          "Statt Kästen zu tragen und Leergut zum Automaten zu bringen, tauschst du alle paar Wochen einen Zylinder. Der Vorrat in Küche oder Keller fällt weg, ein Zylinder und ein paar Flaschen reichen. Gerade in einer kleinen Wohnung oder ohne Aufzug macht das viel aus.",
          "Zeit sparst du dabei kaum, denn jede Flasche sprudelst du selbst. Mein Rechner zählt darum nur das Geld."
        ]
      },
      {
        "titel": "Was du sonst bedenken solltest",
        "absaetze": [
          "Auf Kunststoffflaschen steht ein Datum, bis zu dem du sie ersetzen musst, weil der Kunststoff altert. Bei SodaStream sind das rund drei Jahre. Glasflaschen nutzt du, solange sie keine Risse haben, und sie dürfen in die Spülmaschine. Neue Kunststoffflaschen rechnet mein Rechner nicht mit.",
          "Halte alles sauber: Füll das Wasser zum Trinken am besten in ein Glas oder eine Karaffe um, statt aus der Sprudelflasche zu trinken, und reinige regelmäßig die Düse. Lass Flaschen und Gerät nach dem Spülen trocknen. Sirup gibst du laut Verbraucherzentrale NRW besser erst ins Glas.",
          "Magst du es sehr spritzig, ist der Zylinder schneller leer. Und schau vor dem Kauf, wo du in deiner Nähe Zylinder tauschen kannst, denn manche Läden nehmen nur ihre eigene Marke."
        ]
      }
    ],
    "verweis": {
      "text": "Wie viel dir ein Wassersprudler bei eurer Menge bringt und wann der Kaufpreis wieder drin ist, rechnest du auf meiner Seite zum Wassersprudler aus. Dort findest du auch meine Empfehlung für kleines, mittleres und großes Budget.",
      "knopf": "Zum Wassersprudler mit Rechner",
      "link": "/wassersprudler"
    },
    "wannNichtTitel": "Wann du ohne Sprudler besser fährst",
    "wannNicht": [
      "Du kaufst bisher günstiges Wasser vom Discounter und trinkst wenig Sprudel: Dann ist das Gerät laut meinem Rechner erst nach vielen Jahren bezahlt.",
      "Du trinkst lieber stilles Wasser: Dann ist Leitungswasser pur am günstigsten, laut ÖKO-TEST rund einen Euro im Jahr.",
      "Du nimmst dein Wasser meist mit: Glasflaschen sind laut Stiftung Warentest mehr als doppelt so schwer wie Kunststoffflaschen und für unterwegs weniger geeignet."
    ],
    "fragen": [
      {
        "f": "Was kostet ein Liter selbst gesprudeltes Wasser?",
        "a": "Vor allem das Gas, etwa 10 bis 20 Cent pro Liter, je nach Zylinder und wie kräftig du sprudelst. Das Leitungswasser kostet weniger als einen halben Cent pro Liter. Dazu kommen das Gerät und mit der Zeit neue Kunststoffflaschen."
      },
      {
        "f": "Wie oft muss ich den Zylinder tauschen?",
        "a": "Das hängt von eurer Menge ab. Mein Rechner geht von 45 Litern pro Zylinder aus. Bei zwei Personen mit rund 3,5 Litern Sprudel pro Woche tauschst du dann etwa alle drei Monate, bei vier Personen etwa alle sechs Wochen. Sprudelst du kräftig, geht es schneller."
      },
      {
        "f": "Ist Leitungswasser so gut wie Mineralwasser?",
        "a": "In Deutschland ja. Trinkwasser gehört zu den am strengsten kontrollierten Lebensmitteln. Mineralwasser kann mehr Mineralstoffe enthalten, viele enthalten aber kaum mehr als Leitungswasser, das zeigen Tests der Stiftung Warentest. Hat das Wasser länger als vier Stunden in der Leitung gestanden, lass es laufen, bis es merklich kühler aus dem Hahn kommt. Das rät das Umweltbundesamt."
      },
      {
        "f": "Wie viele Plastikflaschen spare ich?",
        "a": "Bei zwei Personen mit rund 3,5 Litern Sprudel pro Woche sind es rund 120 Flaschen mit 1,5 Litern im Jahr. Ganz ohne Kunststoff geht es aber nicht: Auch die Kunststoffflaschen des Sprudlers musst du nach einigen Jahren ersetzen."
      },
      {
        "f": "Gilt das auch in Österreich und der Schweiz?",
        "a": "Die Preise hier gelten für Deutschland, in Österreich und der Schweiz können sie anders liegen. In der Schweiz hat der Kassensturz von SRF 2024 mit einem Liter am Tag, 50 Rappen pro Liter gekauftem Sprudel und 12,50 Franken pro Zylinder gerechnet. Die günstigen Geräte waren danach in sieben bis acht Monaten bezahlt. Zylinder tauschen dort auch Migros, Coop und Lidl, oft günstiger als SodaStream."
      }
    ],
    "quellen": [
      {
        "name": "Mein Rechner",
        "text": "Gas 15 Cent pro Liter, Sprudel vom Discounter 20 Cent, Markenwasser 60 Cent, 45 Liter pro Zylinder, die Geräte auf meiner Seite mit ihrem Kaufpreis, die Annahmen stehen auf der Wassersprudler-Seite unter dem Rechner"
      },
      {
        "name": "Stiftung Warentest: Wassersprudler im Test und „Fünf Tipps für Selbersprudler“ (Heft 7/2025)",
        "text": "37 bis 61 Liter pro Zylinder, ein Zylinder mit 48 Litern erspart 32 Flaschen mit 1,5 Litern, Kunststoffflaschen bis zum aufgedruckten Datum ersetzen, Glas mehr als doppelt so schwer, Wasser umfüllen und die Düse reinigen, Zylinder anderer Anbieter oft günstiger, manche Läden tauschen nur eine Marke"
      },
      {
        "name": "Stiftung Warentest: Leitungs- und Mineralwasser (Heft 8/2016) und „Leitungswasser oder Mineralwasser: Was ist besser?“",
        "text": "Leitungswasser ist das am strengsten kontrollierte Lebensmittel, nur 8 von 30 stillen Mineralwässern enthielten mehr Mineralstoffe als das mineralstoffreichste Leitungswasser im Test"
      },
      {
        "name": "Verbraucherzentrale NRW: „Wassersprudler – das sollten Sie darüber wissen“ (Juli 2026)",
        "url": "https://www.verbraucherzentrale.nrw/wissen/lebensmittel/gesund-ernaehren/wassersprudler-das-sollten-sie-darueber-wissen-13872",
        "text": "Leitungswasser rund 100-mal günstiger, Mineralstoffe im Flaschensprudel oft kaum höher, Flaschen trocken lagern, Sirup erst im Glas, Zylinder leicht nachkaufen können"
      },
      {
        "name": "Hessen VerbraucherFenster: „Trinkwassersprudler – Nachhaltige Alternative zu Wasserflaschen?“ (März 2026)",
        "url": "https://verbraucherfenster.hessen.de/digitales-technik/sichere-produkte/trinkwassersprudler-nachhaltige-alternative-zu-wasserflaschen",
        "text": "Tauschkartusche etwa 5 bis 8 Euro, selbst gesprudelt etwa 10 bis 18 Cent pro Liter, Discounter 15 bis 20 Cent, Markenwasser 50 Cent bis über einen Euro, Düse reinigen, Kunststoffflaschen mit Verfallsdatum, auch ein Sprudler kommt nicht ganz ohne Plastik aus"
      },
      {
        "name": "Umweltbundesamt: „Trinkwasser aus der Leitung: nachhaltig, gesund, günstig“ (April 2026)",
        "url": "https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/trinkwasser-aus-der-leitung-nachhaltig-gesund",
        "text": "für einen Cent etwa 5 Liter, nach über 4 Stunden in der Leitung erst ablaufen lassen"
      },
      {
        "name": "ÖKO-TEST: „Was kostet 1 Jahr Wassertrinken?“ (Juni 2023)",
        "text": "275 Liter im Jahr, Leitungswasser rund 0,4 Cent pro Liter und rund ein Euro im Jahr, der Gerätepreis auf acht Jahre verteilt, Zylinder etwa sechs Euro, wer vom Glasflaschen-Kasten umsteigt, spart mindestens 90 Euro im Jahr, Markenwasser 45 Cent bis über einen Euro"
      },
      {
        "name": "Verband Deutscher Mineralbrunnen (2025 und 2026)",
        "text": "knapp 130 Liter Mineralwasser pro Kopf im Jahr, gut 70 Prozent davon mit Kohlensäure"
      },
      {
        "name": "Preise im Handel (Dezember 2026)",
        "text": "Aldi Süd Quellbrunn Classic 1,5 Liter 19 Cent pro Liter, Gerolsteiner 1,5 Liter regulär 1,09 Euro im Aldi-Nord-Prospekt, also rund 73 Cent pro Liter"
      },
      {
        "name": "ROSSMANN: „SodaStream-Zylinder tauschen“",
        "text": "der Tausch kostet zwischen sieben und zehn Euro, bei Rossmann 6,99 Euro, die Füllung reicht je nach Sprudelstärke für 60 bis 130 Liter"
      },
      {
        "name": "IMTEST: „Lohnt sich ein Wassersprudler?“ (August 2026)",
        "text": "Tauschzylinder einer Drogerie-Eigenmarke für 5,55 und 5,75 Euro, rund 9 bis 10 Cent Gas pro Liter, wer preiswertes Mineralwasser kauft, spart nicht automatisch"
      },
      {
        "name": "F.A.Z. Kaufkompass: Wassersprudler im Test (Dezember 2026)",
        "text": "eine Füllung kostet meist 7 bis 9 Euro, Standardzylinder mit 425 Gramm CO₂ für circa 60 Liter"
      },
      {
        "name": "ETM Testmagazin: „Wann lohnt sich ein Wassersprudler?“ (August 2026)",
        "text": "wer nur gelegentlich Sprudel trinkt, spart wenig, statt Getränkekisten braucht man vor allem einen Zylinder und einige Flaschen, gerade in kleinen Wohnungen"
      },
      {
        "name": "SRF Kassensturz und RTS „A Bon Entendeur“: Wassersprudler im Test (Februar 2024)",
        "text": "ein Liter am Tag, 50 Rappen pro Liter Mineralwasser, 12,50 Franken pro Zylinder, günstige Geräte nach 7 bis 8 Monaten amortisiert, Zylinder bei Migros, Coop und Lidl auch von der Konkurrenz"
      },
      {
        "name": "Herstellerangaben",
        "text": "laut SodaStream können die Kunststoffflaschen bis zu drei Jahre lang für Sprudelwasser verwendet werden"
      }
    ],
    "geprueft": "2026-12-19"
  }
];
