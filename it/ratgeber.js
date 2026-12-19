/*
  Le guide di MYLE (myle.life/it/ratgeber e myle.life/it/ratgeber-<id>). Stessa struttura di ratgeber.js in tedesco.
*/
const RATGEBER = [
  {
    id: "saugroboter-kleine-wohnung",
    produkt: "saugroboter",
    geprueft: "2026-11-04",
    titel: "Un robot aspirapolvere conviene in una casa piccola?",
    frage: "Un robot aspirapolvere conviene in una casa piccola?",
    seitenTitel: "Un robot aspirapolvere conviene in una casa piccola?",
    beschreibung: "Quanto fa davvero risparmiare un robot aspirapolvere lavapavimenti su 30–60 m², quanto è rumoroso, quanto spazio serve alla base e quando non fa per te.",
    kurzantwort: "Sì, anche su 30–60 m² conviene alla maggior parte delle persone, e spesso basta già un modello di fascia base o media. Se di solito passi l’aspirapolvere due volte a settimana e lavi i pavimenti una volta, secondo il mio calcolatore risparmi tra mezz’ora e quasi un’ora a settimana. Non fa per te se la base non ha spazio o se non vuoi dare una rapida sistemata prima che parta.",
    abschnitte: [
      {
        titel: "Quanto tempo risparmi su 30–60 m²",
        absaetze: [
          "Per passare l’aspirapolvere, preparazione compresa, il mio calcolatore conta circa 5 minuti più 0,2 minuti per m², per lavare i pavimenti 8 minuti più 0,25 minuti per m². Toglie 5 minuti a settimana per la cura del robot.",
          "Con due passate di aspirapolvere e un lavaggio a settimana risparmi così circa 33 minuti a settimana su 30 m² e circa 52 minuti su 60 m². Sono circa 28–45 ore all’anno.",
          "Quello che il calcolatore non mostra: con una programmazione il robot pulisce mentre lavori, se vuoi ogni giorno. La tua casa è quindi pulita più spesso che se passassi tu l’aspirapolvere due volte a settimana."
        ]
      },
      {
        titel: "La mia esperienza dopo 14 anni",
        art: "erfahrung",
        absaetze: [
          "Uso robot aspirapolvere da 14 anni e da allora non ho quasi più dovuto passare l’aspirapolvere o lavare i pavimenti da solo. Il trucco più importante: impostare una programmazione. Così pulisce mentre lavoro, e ogni sera torno in una casa pulita."
        ]
      },
      {
        titel: "Cosa sa fare già un robot economico",
        absaetze: [
          "Per una casa piccola non ti serve un modello top. La navigazione laser c’è già nella fascia di prezzo più bassa: il robot crea una mappa e pulisce a corsie. Nell’app imposti la programmazione, fai pulire singole stanze e blocchi delle zone, per esempio un tappeto delicato.",
          "Se vuoi spendere di più, guarda soprattutto due cose. Con una telecamera un robot di solito riconosce cavi, calzini e scarpe e ci gira intorno. Senza telecamera tende a passarci sopra o a bloccarsi: in un test di smarthomeassistent.de un modello economico non ha riconosciuto nessuno dei 53 ostacoli. E se vuoi un lavaggio accurato, scegli un modello la cui base lavi anche i panni o il rullo."
        ]
      },
      {
        titel: "Quanto è rumoroso",
        absaetze: [
          "Mentre aspira, la maggior parte dei robot fa circa 55–70 decibel, più o meno come una normale conversazione. Un aspirapolvere classico arriva di solito a 70–85 decibel. Diventa davvero rumorosa solo la base quando svuota il robot: circa 75–90 decibel, ma solo per pochi secondi. In una casa piccola la programmazione conviene quindi due volte: fallo partire quando non ci sei."
        ]
      },
      {
        titel: "Spazio per la base",
        absaetze: [
          "Una base è spesso larga circa 40 cm e alta fino a 60 cm. Davanti il robot ha bisogno di spazio per entrare e agganciarsi: a seconda del modello vanno lasciati liberi 0,8–1,5 m davanti e 5–50 cm ai lati. Misura prima, soprattutto in corridoio o in una stanza piccola."
        ]
      },
      {
        titel: "Passa sotto divano e letto?",
        absaetze: [
          "La maggior parte dei robot è alta circa 9–12 cm, i modelli piatti circa 8 cm. Misura quanto spazio c’è sotto divano, letto e mobili e calcola un po’ di margine. Se è appena sufficiente, non ci passerà sotto in modo affidabile."
        ]
      },
      {
        titel: "Tappeti, frange e cavi",
        absaetze: [
          "I tappeti a pelo lungo e quelli con le frange mettono in difficoltà molti robot: le frange si avvolgono intorno alla spazzola, e alcuni si impantanano nel pelo lungo. Ripiega le frange sotto il tappeto o bloccalo nell’app. Cavi e calzini è meglio toglierli prima della partenza, soprattutto con i modelli senza telecamera."
        ]
      },
      {
        titel: "Quanta corrente consuma",
        absaetze: [
          "Un giro di pulizia consuma solo pochi centesimi di chilowattora. Pesa di più la base, attaccata alla corrente giorno e notte: circa 1–4 watt, quindi fino a circa 35 kWh all’anno. Alcuni calcoli di esempio arrivano a circa 30–60 kWh all’anno per robot e base insieme.",
          "Per la corrente, robot e aspirapolvere con filo si equivalgono più o meno. Il robot ti fa quindi risparmiare tempo, non corrente."
        ]
      }
    ],
    verweis: {
      text: "Quali modelli consiglio e quanto tempo risparmi con i tuoi numeri lo trovi nella mia pagina sul robot aspirapolvere lavapavimenti.",
      knopf: "Al robot aspirapolvere lavapavimenti con calcolatore"
    },
    wannNicht: [
      "Manca lo spazio per la base: circa 40 cm lungo la parete e davanti 0,8–1,5 m liberi.",
      "Hai molti tappeti a pelo lungo o con le frange che non vuoi né ripiegare né bloccare.",
      "Sul pavimento c’è spesso molta roba in giro, e non vuoi dare una rapida sistemata prima che parta.",
      "I tuoi mobili sono così bassi che nemmeno un modello piatto di circa 8 cm ci passa sotto, ed è proprio lì che vuoi pulire.",
      "Le tue soglie sono più alte di circa 2 cm: di solito ci riescono solo i modelli con aiuto per salire.",
      "Passi l’aspirapolvere solo una volta a settimana, lavi i pavimenti quasi mai e ti va bene così: allora, secondo il mio calcolatore, su 30 m² ti fa risparmiare solo pochi minuti a settimana."
    ],
    fragen: [
      { f: "Un robot economico basta per una casa piccola?", a: "Di solito sì, se ha la navigazione laser. Così pulisce a corsie, e nell’app imposti programmazione, stanze e zone vietate. Senza telecamera, togli prima cavi e calzini." },
      { f: "Può pulire mentre lavoro da casa?", a: "Sì, ma lo senti, più o meno forte come una conversazione. Meglio farlo partire durante la pausa pranzo, o mandarlo dall’app solo nelle stanze dove non sei." },
      { f: "Mi serve la funzione lavapavimenti?", a: "Con molti pavimenti duri come piastrelle, laminato o parquet, assolutamente sì: il pavimento resta pulito e il secchio non ti serve quasi più. Se hai soprattutto moquette, o ti piace comunque lavare da solo, basta un robot che aspira e basta. Spesso costa la metà." },
      { f: "Supera le soglie delle porte?", a: "La maggior parte dei modelli supera soglie fino a circa 2 cm. Quelle più alte le superano i modelli con aiuto per salire, alcuni ormai più di 5 cm." },
      { f: "Cosa devo ancora fare da solo?", a: "Cambiare il sacchetto ogni qualche settimana e pulire ogni tanto la spazzola. Con un robot lavapavimenti aggiungi acqua pulita e svuoti l’acqua sporca appena te lo segnala. Non lasciarla lì per giorni, però, altrimenti comincia a puzzare." }
    ],
    quellen: [
      { name: "Il mio calcolatore nella pagina del robot aspirapolvere lavapavimenti", text: "i tempi per 30 e 60 m², le ipotesi sono lì sotto „Come calcolo“" },
      { name: "Stiftung Warentest: test dei robot aspirapolvere (giugno 2026)", text: "altezza, soglie, dimensioni delle basi, sollevare i cavi prima della partenza ed escludere i tappeti nell’app" },
      { name: "Stiftung Warentest: test dei robot aspirapolvere lavapavimenti (dicembre 2025)", text: "dodici robot con base, sui tappeti la maggior parte non convince" },
      { name: "ÖKO-TEST: quanto costa all’anno un robot aspirapolvere (agosto 2023)", text: "batteria di circa 31 wattora, base 3–4 watt giorno e notte, aspirapolvere con filo quasi sempre più economico" },
      { name: "netzwelt.de: consumo dei robot aspirapolvere (febbraio 2026)", text: "69 watt mentre aspira, circa 4 watt in standby, circa 50 kWh all’anno con due ore al giorno" },
      { name: "t-online: aspirapolvere o robot, cosa costa meno? (aprile 2026)", text: "35–50 kWh all’anno con base, solo poco meno di un aspirapolvere con filo" },
      { name: "Heidelberg24 (settembre 2022) e drohnen.de (2019)", text: "altri calcoli sul consumo dei robot rispetto all’aspirapolvere" },
      { name: "smarthomeassistent.de: robot aspirapolvere silenziosi (agosto 2026)", text: "di solito 55–65 dB, svuotamento nella base per poco 75–80 dB" },
      { name: "netzwelt.de: rumorosità dei robot aspirapolvere (febbraio 2026) e basi di svuotamento (marzo 2026)", text: "di solito 60–70 dB, 60 dB corrispondono a una normale conversazione, la base 80–90 dB per qualche secondo" },
      { name: "testsiegertv.com: basi di svuotamento (luglio 2021)", text: "svuotamento fino a 90 dB, dura solo pochi secondi" },
      { name: "home&smart: test dei robot aspirapolvere piatti (novembre 2026)", text: "robot normali alti 9–12 cm, quelli piatti 7–9 cm" },
      { name: "home&smart: LiDAR contro telecamera (novembre 2026)", text: "il laser crea la mappa, solo la telecamera riconosce un cavo come cavo, altrimenti si avvolge intorno alla spazzola" },
      { name: "home&smart: test delle soglie (settembre 2026)", text: "senza aiuto per salire di solito 2 cm, alcuni modelli molto di più" },
      { name: "smarthomeassistent.de: il Roborock non passa sotto i mobili (giugno 2023)", text: "pochi millimetri in più spesso non bastano, meglio calcolare margine" },
      { name: "smarthomeassistent.de: tappeti con frange (maggio 2023) e robot per soglie alte (luglio 2026)", text: "le frange si avvolgono intorno alla spazzola, ripiegarle aiuta, alcuni modelli superano 5 cm" },
      { name: "smarthomeassistent.de: test del Roborock Q10 S5+ (luglio 2026) e del Roborock Q7 L5+ (maggio 2026)", text: "navigazione laser nella fascia di prezzo più bassa, bloccato sul pelo lungo, nessuno dei 53 ostacoli riconosciuto" },
      { name: "netzwelt.de: navigazione dei robot aspirapolvere e robot per tappeti (febbraio 2026)", text: "laser già su modelli più economici, mappe e zone vietate nell’app, pelo lungo e frange come limite" },
      { name: "Dati dei produttori e istruzioni", text: "spazio davanti e accanto alla base secondo Roborock (Q5 Pro, Q8 Max+), Kärcher (RCV 5) ed Ecovacs, dimensioni delle basi secondo Kärcher e Anker, rumorosità secondo Hoover, Anker ed Ecovacs, corrente, bordi dei tappeti e soglie secondo Anker" }
    ]
  },
  {
    id: "airfryer-oder-backofen",
    produkt: "airfryer",
    geprueft: "2026-11-04",
    titel: "Friggitrice ad aria o forno: cosa costa meno?",
    frage: "Friggitrice ad aria o forno: cosa costa meno?",
    seitenTitel: "Friggitrice ad aria o forno: cosa costa meno?",
    beschreibung: "Quanta corrente consumano friggitrice ad aria e forno per ogni piatto, quanto fa in centesimi e quando il forno la raggiunge.",
    kurzantwort: "Per piccole quantità la friggitrice ad aria costa meno: nei test consuma spesso solo metà della corrente per piatto, o anche meno. A 37 centesimi per kWh risparmi così circa 13–33 centesimi a piatto. Se per una grande quantità servono più giri, il forno va altrettanto bene o costa persino meno.",
    abschnitte: [
      {
        titel: "Quanta corrente consuma un piatto",
        absaetze: [
          "Diversi test e confronti mostrano quanta corrente consuma lo stesso piatto nella friggitrice ad aria e nel forno. Ho calcolato i costi a 37 centesimi per kWh, la media in Germania. In Austria e in Svizzera la corrente costa circa 30 centesimi, quindi lì ogni piatto costa un po’ meno."
        ],
        tabelle: {
          kopf: ["Piatto","Friggitrice ad aria","Forno","Fonte"],
          zeilen: [
            ["Patatine, 2 porzioni","0,29 kWh (11 centesimi)","0,86 kWh (32 centesimi)","Which?, 2026"],
            ["Patatine, 1 porzione","0,35 kWh (13 centesimi)","0,7 kWh (26 centesimi)","inside digital, 2025"],
            ["Patata al forno","0,39 kWh (15 centesimi)","1,08 kWh (40 centesimi)","Which?, 2026"],
            ["Pollo intero","0,54 kWh (20 centesimi)","1,16 kWh (43 centesimi)","Which?, 2026"],
            ["Ali di pollo","0,2–0,3 kWh (7–11 centesimi)","1,0–1,2 kWh (37–44 centesimi)","stromguide.com tramite VOL.AT, 2025"]
          ]
        }
      },
      {
        titel: "Perché la friggitrice ad aria consuma meno",
        absaetze: [
          "La sua camera di cottura è piccola, e l’aria calda arriva in fretta. Di solito non devi preriscaldare, o solo per qualche minuto, mentre un forno ci mette circa 10–15 minuti. Anche la cottura vera e propria di solito dura meno. Secondo Stiftung Warentest le friggitrici ad aria sono più veloci dei forni e consumano meno corrente."
        ]
      },
      {
        titel: "Quando il forno la raggiunge",
        absaetze: [
          "Il vantaggio vale finché tutto entra nel cestello in un solo giro. Se cucini per tante persone e ti servono due o tre giri, il risparmio si riduce, e per grandi quantità il forno va altrettanto bene o costa meno.",
          "Per pizza, torte in teglia o un grande gratin il forno resta comunque la scelta migliore. Lì conta la superficie, e la friggitrice ad aria non ce l’ha."
        ]
      },
      {
        titel: "Quanto fa in un anno",
        absaetze: [
          "Se quattro volte a settimana prepari un piatto nella friggitrice ad aria invece che nel forno, secondo il mio calcolatore risparmi circa 42 euro all’anno a 37 centesimi per kWh. A 30 centesimi per kWh sono circa 34 euro. Se cucini un pasto caldo solo una volta a settimana, sono poco più di 10 euro.",
          "Solo per la corrente, quindi, una friggitrice ad aria conviene poco. Guadagni di più in tempo: niente preriscaldamento, niente teglie da strofinare e quasi niente da lavare, secondo il mio calcolatore circa 18 minuti a piatto."
        ]
      },
      {
        titel: "La mia esperienza",
        art: "erfahrung",
        absaetze: [
          "Da quando ho la mia friggitrice ad aria non ho più usato le padelle. E tutto è più buono: le verdure sono più croccanti e hanno più sapore, il pollo viene perfettamente tenero ogni volta. In più non ho praticamente più niente da lavare. Non si attacca mai niente, i cestelli li metto semplicemente in lavastoviglie o alla fine li passo con un panno umido."
        ]
      },
      {
        titel: "Se resti con il forno",
        absaetze: [
          "Anche con il forno puoi risparmiare corrente. Per la maggior parte dei piatti non devi preriscaldarlo, solo per alcuni impasti come il pan di Spagna o i biscotti. Con la funzione ventilata imposti la temperatura circa 20 gradi più bassa che con il calore statico, e così consumi meno. E con le cotture lunghe spegnilo 5–10 minuti prima: il calore residuo continua a cuocere."
        ]
      }
    ],
    verweis: {
      text: "Quanto risparmi con il tuo prezzo della corrente e i tuoi piatti, e quali friggitrici ad aria consiglio, lo trovi nella mia pagina sulla friggitrice ad aria.",
      knopf: "Alla friggitrice ad aria con calcolatore"
    },
    wannNicht: [
      "Di solito cucini per quattro o più persone alla volta e nella friggitrice ad aria dovresti fare più giri.",
      "Prepari soprattutto pizza, torte in teglia o grandi gratin.",
      "Vuoi solo risparmiare corrente: sono pochi centesimi a piatto, e ci vuole un po’ prima di recuperare il prezzo d’acquisto.",
      "Cucini caldo solo di rado: allora in un anno risparmi solo pochi euro.",
      "Sul piano di lavoro non c’è spazio per un altro apparecchio."
    ],
    fragen: [
      { f: "Devo preriscaldare la friggitrice ad aria?", a: "Di solito no, o solo per qualche minuto. Un forno ci mette circa 10–15 minuti." },
      { f: "Quanto costa un piatto nella friggitrice ad aria?", a: "Di solito consuma 0,2–0,5 kWh, quindi a 37 centesimi per kWh circa 7–20 centesimi. Nel forno la stessa quantità consuma spesso il doppio o di più." },
      { f: "Il forno ventilato è altrettanto parsimonioso?", a: "La funzione ventilata consuma meno del calore statico, perché puoi impostare circa 20 gradi in meno. Per piccole quantità la friggitrice ad aria resta comunque più parsimoniosa, perché scalda uno spazio molto più piccolo." },
      { f: "Una friggitrice ad aria conviene per una persona sola?", a: "Proprio in quel caso. Con porzioni piccole la differenza rispetto al forno è massima. Se di solito prepari una cosa alla volta, basta un modello con un solo cestello." }
    ],
    quellen: [
      { name: "Which?: „Air fryer vs oven“ (ottobre 2026)", text: "corrente misurata per piatto, patatine, patata al forno e pollo intero, nella friggitrice ad aria meno della metà, con più giri il vantaggio si riduce" },
      { name: "Choice: friggitrice ad aria contro forno (ottobre 2023)", text: "tre piatti a confronto, nella friggitrice ad aria circa metà della corrente all’ora, il forno con 15 minuti di preriscaldamento" },
      { name: "inside digital: falsi miti sulla friggitrice ad aria (novembre 2025)", text: "patatine circa 0,35 kWh nella friggitrice ad aria, circa 0,7 kWh nel forno, per grandi quantità meglio il forno" },
      { name: "VOL.AT con dati di stromguide.com (ottobre 2025)", text: "ali di pollo 1,0–1,2 kWh nel forno, 0,2–0,3 kWh nella friggitrice ad aria, il forno per famiglie con grandi quantità" },
      { name: "testundtipps.de: friggitrice ad aria o forno (agosto 2026)", text: "preriscaldamento 2–3 minuti invece di 10–15, patatine 0,3–0,5 kWh a giro, per grandi quantità più o meno alla pari" },
      { name: "home&smart (novembre 2026) e Utopia (agosto 2026)", text: "più giri riducono il risparmio, solo per la corrente una friggitrice ad aria conviene poco" },
      { name: "Stiftung Warentest: test delle friggitrici ad aria (settembre 2026)", text: "le friggitrici ad aria cuociono più in fretta dei forni e consumano meno, molte non cuociono in modo uniforme una grande porzione di patatine" },
      { name: "ÖKO-TEST: risparmiare energia con il forno (gennaio 2026)", text: "preriscaldamento di solito inutile, 20 gradi in meno con il ventilato, con cotture lunghe spegnere 10 minuti prima" },
      { name: "Centro federale tedesco per l’alimentazione, tramite dpa e Utopia (agosto 2024)", text: "20–30 gradi in meno con il ventilato, senza preriscaldamento oltre il 20 per cento di energia in meno, spegnere 5–10 minuti prima" },
      { name: "oesterreich.gv.at: piani cottura e forni (marzo 2025)", url: "https://www.oesterreich.gv.at/de/themen/umwelt_und_klima/energie_und_ressourcen_sparen/2/Seite.2430150", text: "con il ventilato fino al 20 per cento di energia in meno, spegnere in tempo e sfruttare il calore residuo" },
      { name: "Il mio calcolatore nella pagina della friggitrice ad aria", text: "forno circa 1,0 kWh e friggitrice ad aria circa 0,45 kWh per piatto, 18 minuti in meno rispetto al forno per preriscaldamento, teglia e piatti da lavare, le ipotesi sono lì sotto „Come calcolo“" },
      { name: "BDEW (associazione tedesca dell’energia e dell’acqua): analisi dei prezzi della corrente agosto 2026", url: "https://www.bdew.de/media/documents/BDEW_Strompreisanalyse_082026.pdf", text: "37 centesimi per kWh per le famiglie in Germania" },
      { name: "E-Control (autorità di regolazione austriaca): monitor dei prezzi della corrente gennaio 2026", url: "https://www.e-control.at/documents/1785851/1811582/preismonitor_jan_26.pdf/b2376bf8-3337-4ba0-ad26-f98a443ab871?t=1767782911898", text: "in media circa 30 centesimi per kWh presso i fornitori regionali in Austria" },
      { name: "ElCom (Commissione federale dell’energia elettrica): newsletter 9/2025", url: "https://www.elcom.admin.ch/dam/de/sd-web/znXqHISH0pFP/Newsletter_09-2025_D.pdf", text: "27,7 centesimi per kWh per una famiglia tipo in Svizzera nel 2026" },
      { name: "Dati dei produttori", text: "preriscaldamento e programmi secondo Cosori" }
    ]
  },
  {
    id: "saugroboter-haustiere",
    produkt: "saugroboter",
    geprueft: "2026-11-04",
    titel: "Robot aspirapolvere con animali: cosa conta?",
    frage: "Robot aspirapolvere con animali: cosa conta?",
    seitenTitel: "Robot aspirapolvere con animali: cosa conta?",
    beschreibung: "Quale spazzola, base e telecamera servono a un robot aspirapolvere lavapavimenti con cane o gatto, come si abitua il tuo animale e quando non fa per te.",
    kurzantwort: "Tre cose: una spazzola intorno a cui i peli si avvolgono poco, una base che lo svuota e una telecamera che di solito riconosce la cacca del cane e ci gira intorno. Nell’app blocchi anche ciotola, lettiera e cuccia. Proprio con un animale conviene: se passi l’aspirapolvere ogni giorno per via dei peli, secondo il mio calcolatore su 60 m² ti fa risparmiare circa due ore a settimana.",
    abschnitte: [
      {
        titel: "Quanto tempo risparmi con un animale",
        absaetze: [
          "Se passi l’aspirapolvere ogni giorno per via dei peli, secondo il mio calcolatore su 60 m² ti fa risparmiare poco meno di due ore a settimana, preparazione compresa. Se lavi anche i pavimenti una volta a settimana, sono poco più di due. In un anno fanno 99–119 ore; con due passate di aspirapolvere e un lavaggio a settimana sono 45.",
          "Il robot invece pulisce ogni giorno secondo la programmazione, e tu non devi fare quasi niente."
        ]
      },
      {
        titel: "La mia esperienza con il mio gatto",
        art: "erfahrung",
        absaetze: [
          "Il mio primo robot aspirapolvere l’ho comprato anche per il gatto che avevo allora. Spargeva di continuo la lettiera per casa, e questo mi faceva impazzire. All’epoca, nella mia prima e seconda casa, il robot mi ha aiutato tantissimo con la lettiera."
        ]
      },
      {
        titel: "Una spazzola intorno a cui i peli si avvolgono poco",
        absaetze: [
          "La gomma al posto delle setole aiuta già un po’. Ma ciò che conta davvero è come è costruita e fissata la spazzola principale.",
          "Dreame, per esempio, su alcuni robot usa due rulli fissati da un solo lato, mentre l’altro lato è aperto. Rotazione e flusso d’aria spingono i peli verso questa estremità aperta, dove vengono aspirati. Nei test così si sono impigliati a malapena anche i peli lunghi.",
          "Altri produttori fanno in modo simile: Narwal fissa una spazzola conica da un solo lato. Roborock divide la spazzola a metà, dove i peli vengono aspirati.",
          "Sui pavimenti duri molti robot puliscono bene, sui tappeti si vede la differenza. Secondo Stiftung Warentest, per chi ha animali conta il voto per la raccolta delle fibre sui tappeti. Lì i voti vanno da buono a insufficiente."
        ]
      },
      {
        titel: "Una base che lo svuota",
        absaetze: [
          "Il contenitore nel robot è piccolo e con il pelo si riempie in fretta. Senza base, con un animale spesso lo svuoti da solo ogni giorno. Una base lo svuota dopo la pulizia, e tu cambi solo ogni tanto il sacchetto.",
          "A seconda del modello va fatto ogni qualche settimana o mese, prima con un animale che perde molto pelo. Di solito il sacchetto si chiude quando lo estrai, così non tocchi quasi polvere e peli."
        ]
      },
      {
        titel: "Una telecamera che riconosce la cacca del cane",
        absaetze: [
          "Se un robot passa sopra la cacca del cane o del vomito, lo spande per tutta la casa. Senza telecamera, di norma non riconosce cose del genere. I modelli con telecamera e IA di solito le riconoscono e ci girano intorno: nei test con cacche finte, i modelli buoni le hanno evitate quasi tutte.",
          "Una garanzia però non c’è. Più un incidente è liquido e piatto, più è facile che sfugga anche a una telecamera. Se il tuo animale è ancora giovane, già anziano o in questo momento malato, dai una rapida occhiata al pavimento prima della partenza."
        ]
      },
      {
        titel: "Bloccare ciotola, lettiera e cuccia",
        absaetze: [
          "Nell’app crea delle zone vietate intorno alle ciotole di cibo e acqua, alla lettiera e alla cuccia. Così il robot lascia stare le ciotole, e il tuo animale ha dei posti dove nessuno lo disturba."
        ]
      },
      {
        titel: "Come abituare il tuo animale al robot",
        absaetze: [
          "Con circa 55–70 decibel un robot è più silenzioso di un normale aspirapolvere. Diventa rumorosa per un attimo solo la base, quando lo svuota. Abitua comunque il tuo animale a piccoli passi.",
          "Prima lascia che il tuo animale annusi il robot spento. Poi fallo partire in un’altra stanza, a potenza bassa e mentre sei in casa. Se il tuo animale resta tranquillo o si incuriosisce, dagli un premio. Non costringerlo mai ad avvicinarsi al robot.",
          "È importante un rifugio dove il robot non arriva. Solo quando il tuo animale resta rilassato lo fai partire con la programmazione mentre sei fuori, con un cane per esempio durante la passeggiata."
        ]
      },
      {
        titel: "Ogni tanto controllare: spazzola e ruote",
        absaetze: [
          "Con una spazzola semplice e un animale, togli i peli avvolti circa una volta a settimana; alcuni produttori indicano ogni due settimane. Le spazzole anti-groviglio ne hanno bisogno molto più di rado. I peli si accumulano anche sulla spazzola laterale e sulle ruote."
        ]
      }
    ],
    verweis: {
      text: "Quali modelli consiglio, anche per le case con animali, e quanto tempo risparmi con i tuoi numeri lo trovi nella mia pagina sul robot aspirapolvere lavapavimenti.",
      knopf: "Al robot aspirapolvere lavapavimenti con calcolatore"
    },
    wannNicht: [
      "Al tuo animale capitano spesso incidenti, per esempio perché non sa ancora fare i bisogni fuori, e non vuoi un modello con telecamera.",
      "Il tuo animale va ancora nel panico appena il robot si muove, anche dopo settimane di abitudine graduale.",
      "Manca lo spazio per la base: senza, con un animale spesso svuoti il contenitore da solo ogni giorno.",
      "In casa hai soprattutto moquette a pelo lungo: lì molti robot non tirano fuori bene i peli, e alcuni si impantanano.",
      "Ciotole, cucce e giochi sono ogni giorno in un posto diverso, e non vuoi né metterli via né bloccarli nell’app."
    ],
    fragen: [
      { f: "Il robot riconosce la cacca del cane?", a: "Con telecamera e IA di solito sì, senza telecamera di norma no. Una garanzia però non c’è, soprattutto con cose liquide come il vomito." },
      { f: "Il mio cane o il mio gatto avrà paura del robot?", a: "Alcuni animali all’inizio sì, anche se è più silenzioso di un normale aspirapolvere. Con pazienza e a piccoli passi molti si abituano." },
      { f: "Può aspirare la lettiera del gatto?", a: "La lettiera asciutta e sparsa la può aspirare. Grumi e lettiera umida però non devono finire nel robot. Blocca quindi una piccola zona intorno alla lettiera, così non ci va proprio." },
      { f: "A cosa devo fare attenzione se sono allergico al pelo degli animali?", a: "A un vero filtro HEPA e a una base con sacchetto: così la polvere fine resta nell’apparecchio, e quando cambi il sacchetto non la tocchi quasi. Curare un’allergia, però, un robot aspirapolvere non può. Per sapere cosa ti aiuta, chiedi a un medico." },
      { f: "Quanta potenza di aspirazione serve per i peli degli animali?", a: "I consigli sono molto diversi, da qualche migliaio a oltre 20.000 pascal. Più affidabile è il risultato dei test sui tappeti, perché lì si vedono le differenze. Almeno altrettanto importante è una spazzola intorno a cui i peli non si avvolgono proprio." }
    ],
    quellen: [
      { name: "Il mio calcolatore nella pagina del robot aspirapolvere lavapavimenti", text: "i tempi per 60 m² con aspirapolvere ogni giorno con e senza lavaggio e con due passate e un lavaggio, le ipotesi sono lì sotto „Come calcolo“" },
      { name: "Stiftung Warentest: test dei robot aspirapolvere (giugno 2026)", text: "test degli ostacoli con una cacca di cane finta, per chi ha animali conta la raccolta delle fibre sui tappeti (da buono a insufficiente), voto più basso per problemi con i peli lunghi, molti più robot buoni per pavimenti duri che per tappeti" },
      { name: "Stiftung Warentest: test dei robot aspirapolvere lavapavimenti (dicembre 2025)", text: "sui tappeti la maggior parte dei robot non convince" },
      { name: "c’t (heise): test dei robot aspirapolvere con riconoscimento degli ostacoli (dicembre 2021)", text: "tre robot con telecamera IA hanno sempre evitato con sicurezza cacche finte di cane e gatto" },
      { name: "Reviewed: iRobot Roomba j7+ contro Samsung Jetbot AI+ (giugno 2023)", text: "test con cacche di cane finte, il Roomba senza nessun incidente, il Jetbot ne ha toccata una per un attimo e poi l’ha evitata" },
      { name: "smarthomeassistent.de: un robot aspirapolvere riconosce il vomito di gatto? (maggio 2023)", text: "evita le cacche finte, nessuna garanzia con il vomito, nessun robot conosciuto riconosce incidenti piatti e liquidi, altrimenti spande il disastro per casa" },
      { name: "smarthomeassistent.de: robot aspirapolvere per peli di animali (agosto 2026) e base di svuotamento con o senza sacchetto (giugno 2023)", text: "i peli aggrovigliati si tolgono a mano, un sacchetto dura da uno a più mesi e si chiude quando lo estrai, così la polvere resta dentro" },
      { name: "netzwelt.de: robot aspirapolvere per peli di animali (febbraio 2026)", text: "i peli si impigliano nelle setole, meglio spazzole in gomma e anti-groviglio, senza base svuotare più volte al giorno, sacchetto dopo circa due mesi, riconoscimento IA per animali che non sanno ancora fare i bisogni fuori, filtro HEPA, pulizia durante la passeggiata, zone vietate alla cuccia" },
      { name: "netzwelt.de: robot aspirapolvere per tappeti (febbraio 2026)", text: "il pelo lungo mette in difficoltà anche i modelli di fascia alta" },
      { name: "saugroboter-portal.de: quali spazzole principali hanno i robot aspirapolvere? (settembre 2026)", text: "i peli lunghi si avvolgono più in fretta intorno alle setole, sulle spazzole in gomma si impigliano molto meno, la scelta migliore con animali" },
      { name: "home&smart: robot aspirapolvere contro i peli di animali e robot aspirapolvere per allergici (entrambi ottobre 2026)", text: "spazzole principali gommate e sistemi anti-groviglio, piccoli contenitori della polvere nel robot, aspirazione da 20.000 Pa con più animali, filtro HEPA dalla classe H13, polvere chiusa ermeticamente nel sacchetto" },
      { name: "testundtipps.de: manutenzione dei robot aspirapolvere (ottobre 2026)", text: "pulire la spazzola principale ogni settimana o ogni due settimane a seconda del produttore, con animali e peli lunghi può essere troppo poco, sacchetto ogni 2–4 mesi" },
      { name: "tink: robot aspirapolvere con cane e gatto (ottobre 2026)", text: "prima conoscerlo spento, farlo partire nella stanza accanto, all’inizio solo quando ci sei, rifugi, premi e pazienza" },
      { name: "robo-freunde.de: gatto e robot aspirapolvere, robot aspirapolvere per la lettiera e robot aspirapolvere e vomito di gatto (2023)", text: "abitudine a piccoli passi, mai costringere, zone vietate intorno a ciotola e lettiera, controllare il pavimento prima della partenza, più è liquido, più è difficile riconoscerlo" },
      { name: "Mähroboter Guru: abituare un gatto al robot aspirapolvere (luglio 2024)", text: "farlo annusare spento, partire nella stanza accanto a potenza bassa, premi, mai costringere, prima sotto controllo, poi con la programmazione" },
      { name: "netzwelt.de: rumorosità dei robot aspirapolvere (febbraio 2026) e basi di svuotamento (marzo 2026)", text: "di solito 60–70 dB, la base 80–90 dB per qualche secondo, i sacchetti si chiudono da soli quando li estrai e durano due o tre mesi, con i peli degli animali si accumula molto sporco" },
      { name: "smarthomeassistent.de: robot aspirapolvere silenziosi (agosto 2026) e testsiegertv.com: basi di svuotamento (luglio 2021)", text: "di solito 55–65 dB, svuotamento nella base fino a 90 dB per qualche secondo" },
      { name: "Vacuum Wars: recensione del Dreame X50 Ultra (marzo 2025, aggiornata a settembre 2026)", text: "doppio rullo assottigliato a un’estremità, i peli migrano da quel lato, nel test con peli lunghi 18 cm non si è aggrovigliato niente" },
      { name: "home&smart: test del Dreame X50 Ultra Complete (aprile 2026) e Dreame X60 Pro Ultra (settembre 2026)", text: "nemmeno un pelo lungo nei rulli, molta meno manutenzione, sull’X60 non si sono impigliati nemmeno peli lunghi 1 m" },
      { name: "smarthomeassistent.de: Dreame X50 Ultra Complete (luglio 2026)", text: "nel test dei peli raccolti tutti, senza avvolgimenti sulla spazzola principale e laterale" },
      { name: "winfuture: test del Narwal Freo Z10 (luglio 2025) e china-gadgets: Narwal Freo Z10 Ultra (maggio 2025)", text: "spazzola principale conica, fissata da un solo lato, quasi pulita dopo diversi giri con capelli lunghi e peli di animali, il rullo aperto evita i grovigli" },
      { name: "netzwelt.de: test del Roborock Qrevo Curv (settembre 2024)", text: "spazzola principale divisa in due, i peli finiscono nel condotto di aspirazione attraverso lo spazio al centro" },
      { name: "testsiegertv.com: test del Roborock Qrevo Curv (febbraio 2025)", text: "due spazzole più piccole portano i peli al centro, dove vengono aspirati, nessun avvolgimento con peli di 5, 10 e 20 cm, quelli di 38 cm prima si sono avvolti e poi sono stati aspirati" },
      { name: "Dati e guide dei produttori", text: "Ecovacs (nessuna garanzia con gli escrementi, zone vietate intorno a cucce e lettiera, mai aspirare lettiera bagnata o agglomerata, quella asciutta sì), Dreame (incidenti piatti e umidi difficili da riconoscere, zone vietate intorno a lettiera, cucce e ciotole, controllare rapidamente il pavimento), MOVA (sacchetti pieni prima con animali, togliere i peli da spazzole e ruote anche ogni settimana), Roborock (togliere regolarmente i peli dagli assi delle ruote e dalla spazzola laterale), Ecovacs (i peli si avvolgono intorno all’asse della ruota), Dreame (HyperStream Detangling DuoBrush: due rulli su un braccio, fissati da un solo lato, i peli migrano verso l’estremità libera e lì vengono aspirati, fino a 30 cm senza grovigli, con moltissimi peli comunque da pulire), Narwal (rullo conico su un solo braccio), Roborock (DuoDivide: spazzola divisa, i peli vengono aspirati al centro)" }
    ]
  },
  {
    id: "waschtrockner-oder-waschmaschine-und-trockner",
    produkt: "waschtrockner",
    geprueft: "2026-11-04",
    titel: "Lavasciuga o lavatrice e asciugatrice: cosa è meglio?",
    frage: "Lavasciuga o lavatrice e asciugatrice: cosa è meglio?",
    seitenTitel: "Lavasciuga o lavatrice e asciugatrice: cosa è meglio?",
    beschreibung: "Spazio, corrente, acqua e tempo a confronto: quando conviene una lavasciuga, quando lavatrice e asciugatrice a pompa di calore, e quanto fa al mese.",
    kurzantwort: "Se hai poco spazio, la lavasciuga è la scelta più comoda: un solo apparecchio, niente bucato da spostare, dentro la mattina e asciutto la sera. Se hai spazio per due apparecchi e lavi molto, lavatrice e asciugatrice a pompa di calore sono meglio. Asciugano di più in una volta e per asciugare consumano spesso solo metà della corrente, o anche meno.",
    abschnitte: [
      {
        titel: "Spazio: un apparecchio o due",
        absaetze: [
          "Una lavasciuga va esattamente dove altrimenti starebbe la lavatrice e richiede gli stessi attacchi. Due apparecchi uno accanto all’altro occupano il doppio della superficie.",
          "Si può però anche risparmiare spazio: con un kit di sovrapposizione metti l’asciugatrice sopra la lavatrice, mai il contrario. Così occupano solo la superficie di una lavatrice, ma serve spazio in altezza. Senza kit l’asciugatrice può spostarsi durante la centrifuga."
        ]
      },
      {
        titel: "Quanto puoi asciugare in una volta",
        absaetze: [
          "Una lavasciuga di solito lava 7–10 kg, ma ne asciuga solo 4–6. Un carico di lavaggio pieno richiede quindi fino a due asciugature, oppure stendi il resto. Se vuoi lavare e asciugare in un colpo solo, riempila quindi poco più di metà.",
          "Un’asciugatrice separata invece asciuga un carico pieno in una volta. E mentre asciuga, la lavatrice sta già lavando il successivo."
        ]
      },
      {
        titel: "Corrente e acqua",
        absaetze: [
          "La differenza più grande la fa l’asciugatura. Un’asciugatrice a pompa di calore consuma di solito circa 1–2 kWh per un carico pieno. Una lavasciuga senza pompa di calore consuma poco più di 2 kWh, e solo per 6 kg. Per lo stesso bucato l’asciugatrice a pompa di calore consuma quindi spesso solo metà della corrente, o anche meno.",
          "Molte lavasciuga durante l’asciugatura raffreddano inoltre con l’acqua del rubinetto. Per questo consumano più acqua di lavatrice e asciugatrice insieme.",
          "Esistono anche lavasciuga con pompa di calore. Consumano meno corrente e acqua, e in un test di Stiftung Warentest su quattro apparecchi nel 2023 un modello di questo tipo è stato il migliore."
        ]
      },
      {
        titel: "Tempo: cosa è pronto prima",
        absaetze: [
          "Rispetto allo stendibiancheria, entrambe le soluzioni ti fanno risparmiare tempo: con tre lavatrici a settimana, stendere e ritirare il bucato richiede circa mezz’ora a settimana secondo il mio calcolatore.",
          "Lavare e asciugare in una lavasciuga a pieno carico richiede spesso 8 ore e più. Nel test di Konsument le asciugatrici a pompa di calore hanno impiegato da poco più di 2 a poco più di 3 ore per un carico pieno, più il lavaggio prima.",
          "Questo però non deve disturbarti: con la funzione ora di fine la lavasciuga parte in modo da finire quando torni a casa. Se vuoi fare più carichi nello stesso giorno, due apparecchi sono più veloci."
        ]
      },
      {
        titel: "La mia esperienza",
        art: "erfahrung",
        absaetze: [
          "Ho una lavasciuga Haier e non voglio mai più farne a meno. La mattina metto dentro il bucato, e quando torno dal lavoro è lavato e asciugato. Non devo più nemmeno stirare: il programma a vapore i-⁠Refresh rinfresca i vestiti e soprattutto escono senza pieghe."
        ]
      },
      {
        titel: "Quanto costa",
        absaetze: [
          "All’acquisto una lavasciuga costa spesso meno di lavatrice e asciugatrice insieme. In compenso asciugare consuma più corrente: con tre carichi a settimana a 37 centesimi per kWh, secondo il mio calcolatore sono poco più di 10 € al mese, a 30 centesimi poco meno di 9 €.",
          "Un’asciugatrice a pompa di calore se la caverebbe spesso con metà o meno per lo stesso bucato. Secondo Stiftung Warentest, i costi di esercizio più alti possono annullare negli anni il prezzo d’acquisto più basso di una lavasciuga."
        ]
      }
    ],
    verweis: {
      text: "Quale lavasciuga consiglio, quanto tempo ti fa risparmiare e quanta corrente costa con i tuoi numeri lo trovi nella mia pagina sulla lavasciuga.",
      knopf: "Alla lavasciuga con calcolatore"
    },
    wannNicht: [
      "Fai più lavatrici al giorno per una famiglia numerosa.",
      "Vuoi lavare e asciugare carichi pieni in un colpo solo.",
      "Hai spazio per due apparecchi, affiancati o sovrapposti, e vuoi consumare meno corrente e acqua possibile.",
      "Ti serve spesso il bucato in fretta: lavare e asciugare insieme richiedono di solito 8 ore e più.",
      "Per te conta molto un bucato asciugato in modo uniforme: molte lavasciuga asciugano meno bene di un’asciugatrice separata."
    ],
    fragen: [
      { f: "Posso mettere l’asciugatrice sopra la lavatrice?", a: "Sì, con un kit di sovrapposizione adatto e sempre con l’asciugatrice sopra. Il telaio la tiene ferma e assorbe le vibrazioni durante la centrifuga. È più semplice con due apparecchi della stessa marca e misura." },
      { f: "Una lavasciuga asciuga bene come un’asciugatrice?", a: "Di solito non del tutto: nei test molte lavasciuga asciugano in modo meno uniforme, e a volte il bucato resta un po’ umido. I modelli migliori però vanno bene. L’importante è non riempirla troppo per asciugare." },
      { f: "Perché una lavasciuga ha bisogno di acqua per asciugare?", a: "Molte raffreddano il vapore caldo e umido con l’acqua del rubinetto, così condensa e scorre via. A seconda dell’apparecchio sono parecchi litri per asciugatura. Ci sono però anche modelli che non ne hanno bisogno, per esempio quelli con pompa di calore." },
      { f: "Conviene una lavasciuga con pompa di calore?", a: "Se asciughi spesso, sì. Consuma meno corrente e acqua: per il migliore del test 2023 Stiftung Warentest ha calcolato circa 760 € di costi di esercizio in meno in dieci anni rispetto agli apparecchi di Bosch e Siemens testati. In compenso costa decisamente di più all’acquisto." }
    ],
    quellen: [
      { name: "Il mio calcolatore nella pagina della lavasciuga", text: "il costo della corrente per asciugare con tre carichi a settimana a 2,2 kWh per carico e il tempo per stendere e ritirare il bucato, le ipotesi sono lì sotto „Come calcolo“" },
      { name: "Verbraucherzentrale: lavasciuga, apparecchi combinati salvaspazio ma energivori (agosto 2026)", url: "https://www.verbraucherzentrale.de/wissen/energie/strom-sparen/waschtrockner-kombigeraete-sind-platzsparende-stromfresser-37060", text: "più corrente e acqua di lavatrice e asciugatrice, raffreddamento ad acqua, lava 7–9 kg e asciuga 4–6 kg, utile soprattutto in case molto piccole" },
      { name: "Agenzia federale tedesca per l’ambiente (Umweltbundesamt): asciugatrici (marzo 2026)", url: "https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/elektrogeraete/waeschetrockner", text: "asciugatrici a pompa di calore 73–97 kWh per 100 asciugature, apparecchi vecchi circa 340 kWh, lavasciuga meno efficienti di due apparecchi separati" },
      { name: "co2online: consumo di asciugatrice e lavatrice (aprile 2023)", url: "https://www.co2online.de/energie-sparen/strom-sparen/strom-sparen-stromspartipps/waschmaschine-trockner/", text: "le asciugatrici a pompa di calore più parsimoniose intorno a 156 kWh all’anno per 7 kg, fino all’80 % di corrente in meno rispetto a un’asciugatrice a condensazione" },
      { name: "HEA (associazione tedesca per l’uso efficiente dell’energia): lavasciuga", text: "acqua di raffreddamento 9–35 litri per asciugatura a seconda dell’apparecchio, si può asciugare solo da metà a due terzi del carico di lavaggio, un carico pieno richiede fino a due asciugature, la pompa di calore risparmia corrente e acqua di raffreddamento" },
      { name: "Stiftung Warentest: test delle lavasciuga (ottobre 2023, aggiornato a ottobre 2026)", text: "un programma è durato oltre nove ore, all’acquisto spesso meno cara di due apparecchi, i costi di esercizio possono annullarlo nel tempo" },
      { name: "t-online (ottobre 2023) e desired.de (febbraio 2025) sul test delle lavasciuga di Stiftung Warentest (numero 11/2023)", text: "quattro apparecchi testati, migliore del test AEG con pompa di calore, consumo di corrente e acqua più basso, circa 760 € di costi di esercizio in meno in dieci anni rispetto agli apparecchi di Bosch e Siemens" },
      { name: "Stiftung Warentest: test delle asciugatrici (settembre 2026)", text: "la pompa di calore riduce molto il consumo, le asciugatrici a condensazione e a evacuazione sono energivore superate" },
      { name: "Konsument (VKI): test delle asciugatrici (settembre 2026)", text: "asciugatrici a pompa di calore per 8 kg di cotone asciutto da armadio 0,90–1,82 kWh, durata del programma 136–192 minuti" },
      { name: "Which?: lavasciuga o lavatrice e asciugatrice (ottobre 2026)", text: "216 sterline di corrente all’anno per una lavasciuga contro 118 sterline per lavatrice e asciugatrice a pompa di calore, 7,5 litri d’acqua per kg in asciugatura, la maggior parte delle lavasciuga asciuga peggio di un’asciugatrice" },
      { name: "T3: le lavasciuga funzionano bene come due apparecchi separati? (febbraio 2022)", text: "asciugano peggio, il bucato resta spesso umido, con due apparecchi il carico successivo si lava mentre il primo asciuga" },
      { name: "Trusted Reviews: lavasciuga contro apparecchi separati", text: "due apparecchi occupano circa il doppio dello spazio e funzionano contemporaneamente, le lavasciuga asciugano spesso in modo non uniforme" },
      { name: "Utopia: lavasciuga, vantaggi e svantaggi (marzo 2023)", text: "di solito asciuga solo 4–6 kg, più corrente e acqua, piuttosto per famiglie piccole" },
      { name: "Waschmaschinen-Kompass: mettere l’asciugatrice sopra la lavatrice (ottobre 2026)", text: "serve un telaio di collegamento, asciugatrice sempre sopra, senza telaio può spostarsi" },
      { name: "Dati dei produttori ed etichette energetiche", text: "sovrapposizione secondo Siemens e Samsung (asciugatrice sopra, kit adatto, stessa marca), capacità, durata dei programmi e corrente per lavare e asciugare secondo le etichette energetiche di Haier, Hisense, Bosch e AEG" }
    ]
  },
  {
    id: "smarte-thermostate-mietwohnung",
    produkt: "thermostate",
    geprueft: "2026-11-04",
    titel: "Le valvole termostatiche smart convengono in una casa in affitto?",
    frage: "Le valvole termostatiche smart convengono in una casa in affitto?",
    seitenTitel: "Valvole termostatiche smart in affitto: convengono?",
    beschreibung: "Quanto risparmi da inquilino con le valvole termostatiche smart, quanto arriva sul conteggio del riscaldamento, se puoi montarle e quando rendono meno.",
    kurzantwort: "Di solito sì: le avviti senza artigiano e le smonti quando traslochi, e ogni giorno torni in una casa calda. Con un programma di riscaldamento risparmi anche circa il 10 per cento di energia per il riscaldamento. Con un riscaldamento centralizzato, sul tuo conteggio ne arriva di solito da metà a poco più di due terzi, perché solo una parte dei costi viene ripartita in base al consumo.",
    abschnitte: [
      {
        titel: "Quanto risparmi con un programma di riscaldamento",
        absaetze: [
          "Le valvole termostatiche smart riscaldano secondo il tuo programma: caldo quando ci sei, abbassato quando dormi o lavori. Secondo l’Agenzia federale tedesca per l’ambiente e co2online risparmi così circa il 10 per cento di energia per il riscaldamento. L’ADAC nella pratica calcola dal 5 all’8 per cento.",
          "Quanto sia nel tuo caso dipende da quanto spesso sei fuori e da come riscaldi finora. Come regola pratica, ogni grado in meno fa risparmiare circa il 6 per cento di energia. Se finora il riscaldamento va quasi sempre senza sosta, risparmi di più. Se abbassi già tu ogni termosifone in modo affidabile, risparmi meno."
        ]
      },
      {
        titel: "Quanto arriva sul tuo conteggio",
        absaetze: [
          "Se hai una caldaia a gas tua nell’appartamento, di solito paghi il gas direttamente al fornitore. Allora il risparmio arriva tutto a te.",
          "Con un riscaldamento centralizzato, invece, solo una parte dei costi viene ripartita in base al tuo consumo, il resto in base alla superficie. In Germania è dal 50 al 70 per cento, in Austria almeno il 55 per cento dei costi dell’energia. In Svizzera è di solito dal 50 al 70 per cento, se il tuo stabile conteggia in base al consumo. Come è ripartito da te lo vedi sul conteggio del riscaldamento, alle spese di base e alle spese di consumo.",
          "Un esempio: se paghi 1.000 € all’anno per il riscaldamento, il 10 per cento sono 100 €. Se da te dal 50 al 70 per cento viene ripartito in base al consumo, te ne arrivano circa 50–70 €. Nel mio calcolatore scegli per questo „Centralizzato con conteggio“, e conto con il 60 per cento.",
          "In alcuni stabili non si ripartisce affatto in base al consumo, ma solo in base alla superficie, in Svizzera per esempio spesso negli stabili più vecchi. Allora risparmia soprattutto l’intero stabile, e a te arriva poco."
        ]
      },
      {
        titel: "Come vedi se funziona",
        absaetze: [
          "In Germania i contatori del riscaldamento devono essere leggibili a distanza dal 2027. Appena lo sono, ricevi ogni mese un’informazione sui consumi. Così vedi mese per mese se il tuo programma funziona."
        ]
      },
      {
        titel: "Da inquilino puoi montarle?",
        absaetze: [
          "In Germania di regola sì, anche senza il consenso del locatore. Sostituisci solo la manopola sulla valvola con la valvola termostatica smart. Non devi svuotare l’acqua e non ti serve un artigiano.",
          "Conserva bene le vecchie manopole e riavvitale quando traslochi. Le valvole smart le porti poi nella casa successiva. In Austria e in Svizzera è meglio chiedere brevemente al locatore."
        ]
      },
      {
        titel: "Vanno bene sui tuoi termosifoni?",
        absaetze: [
          "Su quasi tutti i termosifoni normali. La maggior parte delle valvole ha una filettatura secondo lo standard M30 x 1,5. Per le altre, per esempio Danfoss, spesso ci sono adattatori inclusi. Per il riscaldamento a pavimento ti serve invece un termostato ambiente a parete."
        ]
      },
      {
        titel: "Più comodo che a mano",
        absaetze: [
          "In più c’è la comodità: poco prima che torni a casa, l’appartamento è già caldo. Mentre lavori, le valvole abbassano in autonomia, e non puoi più nemmeno dimenticartene.",
          "Se finora abbassi ogni termosifone la mattina e lo rialzi la sera, con quattro termosifoni secondo il mio calcolatore risparmi circa un quarto d’ora a settimana.",
          "Per iniziare bastano un programma per i giorni feriali e uno per il fine settimana. Imposta per esempio 21 gradi la mattina e la sera, 16–17 gradi quando sei fuori, e di notte 16–18 gradi in camera da letto. Non dovrebbe scendere sotto i 16 gradi, altrimenti aumenta il rischio di muffa."
        ]
      }
    ],
    verweis: {
      text: "Quali valvole termostatiche consiglio, con e senza centralina, e quanto ti fanno risparmiare con i tuoi numeri lo trovi nella mia pagina sulle valvole termostatiche smart.",
      knopf: "Alle valvole termostatiche con calcolatore"
    },
    wannNicht: [
      "Hai il riscaldamento a pavimento: ti serve un termostato ambiente a parete.",
      "Nel tuo stabile i costi del riscaldamento vengono ripartiti solo in base alla superficie: allora del risparmio ti arriva poco.",
      "Abbassi già ogni termosifone in modo affidabile quando esci: allora risparmi soprattutto fatica e meno soldi.",
      "Di giorno sei quasi sempre a casa: allora il programma abbassa soprattutto di notte, e risparmi meno."
    ],
    fragen: [
      { f: "Cosa faccio quando trasloco?", a: "Sviti le valvole smart e rimonti le vecchie manopole. Ci vogliono pochi minuti per termosifone. Le valvole smart le porti con te, vanno bene anche sulla maggior parte dei termosifoni della nuova casa." },
      { f: "Disturbano il ripartitore dei costi di riscaldamento?", a: "No. Il ripartitore è sul termosifone e misura quanto calore emette. La valvola termostatica invece va sulla valvola. Se riscaldi meno, il ripartitore segna semplicemente meno. Non dovresti toglierlo né coprirlo." },
      { f: "Mi serve una centralina?", a: "Non per forza. Alcune valvole si collegano direttamente al Wi-Fi, e con una FRITZ!Box il tuo router fa già da centralina. Nei test però vanno meglio i modelli con centralina. La centralina costa una volta in più, e quando traslochi la porti semplicemente con te." },
      { f: "Quando recupero il prezzo d’acquisto?", a: "Dipende da quanti termosifoni equipaggi e da quanto ti arriva. Secondo Stiftung Warentest l’acquisto conviene solo a lungo termine; nel suo esempio con cinque valvole l’ADAC arriva a poco meno di quattro anni. Con un riscaldamento centralizzato ci vuole di più, perché ti arriva solo una parte del risparmio. La comodità invece ce l’hai dal primo giorno." }
    ],
    quellen: [
      { name: "Agenzia federale tedesca per l’ambiente (Umweltbundesamt): riscaldamento, temperatura ambiente (ottobre 2023)", url: "https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/heizen-bauen/heizen-raumtemperatur", text: "i termostati programmabili fanno risparmiare circa il 10 % di energia, abbassare durante alcune ore di assenza e di notte, 17 °C in camera da letto" },
      { name: "Verbraucherzentrale Hamburg: ben riscaldati per tutto l’inverno (dicembre 2025)", url: "https://www.vzhh.de/themen/bauen-wohnen-energie/heizung/gut-geheizt-durch-den-winter", text: "ogni grado in meno fa risparmiare circa il 6 per cento di energia, non sotto i 16 °C altrimenti si può formare muffa, le valvole smart si possono montare anche in affitto" },
      { name: "co2online: comunicato sui termostati programmabili (ottobre 2023)", text: "circa il dieci per cento di costi di riscaldamento in meno, gli inquilini non hanno bisogno del permesso del locatore, rimontare le vecchie valvole prima del trasloco" },
      { name: "ADAC: valvole termostatiche smart (ottobre 2026)", text: "nella pratica dal 5 all’8 per cento di costi di riscaldamento in meno, gli inquilini di regola possono montarle da soli, conservare le vecchie valvole e rimontarle al trasloco, il riscaldamento a pavimento richiede un termostato ambiente, nell’esempio con cinque valvole ripagate dopo poco meno di quattro anni" },
      { name: "ista: valvole smart tra efficienza energetica e protezione dei dati (ottobre 2026)", text: "sostituire solo la testa termostatica di regola non richiede il consenso del locatore, al trasloco ripristinare lo stato originale" },
      { name: "Ordinanza tedesca sui costi di riscaldamento (Heizkostenverordnung), § 7 e § 6a", url: "https://www.gesetze-im-internet.de/heizkostenv/__7.html", text: "almeno il 50 e al massimo il 70 per cento dei costi di un riscaldamento centralizzato in base al consumo, il resto in base alla superficie, con contatori leggibili a distanza dal 2022 un’informazione mensile sui consumi" },
      { name: "mein-nebenkostenrechner.de: § 7 dell’ordinanza sui costi di riscaldamento (settembre 2026)", text: "il locatore sceglie tra il 50 e il 70 per cento in base al consumo, per esempio 50/50 o 30/70, in alcuni stabili vecchi a gasolio o gas il 70 per cento è obbligatorio" },
      { name: "mietrecht.org: ripartizione tra spese di base e di consumo", text: "dal 50 al 70 per cento in base al consumo, le spese di base in base alla superficie abitabile o al volume" },
      { name: "Arbeiterkammer Wien: conteggio del riscaldamento secondo la HeizKG", url: "https://wien.arbeiterkammer.at/beratung/Wohnen/Heizkostenabrechnung/Heizkostenabrechnung_nach_dem_HeizKG.html", text: "vale per stabili con almeno quattro appartamenti e riscaldamento comune, non per le caldaie a gas autonome, dal 55 all’85 per cento dei costi dell’energia in base al consumo, le altre spese in base alla superficie" },
      { name: "Legge austriaca sul conteggio dei costi di riscaldamento (Heizkostenabrechnungsgesetz), § 10 (jusline.at)", text: "almeno il 55 e al massimo l’85 per cento dei costi dell’energia in base al consumo, il resto in base alla superficie utile" },
      { name: "ista Austria e Techem Austria sulla legge sul conteggio dei costi di riscaldamento", text: "almeno il 55 per cento dei costi dell’energia in base al consumo, quindi spese di base al massimo il 45 per cento, non vale per il riscaldamento autonomo" },
      { name: "WEKA Svizzera: chiavi di ripartizione delle spese accessorie (giugno 2025)", text: "spese di base di solito dal 30 al 50 per cento dei costi di riscaldamento, il conteggio in base al consumo è obbligatorio soprattutto per edifici nuovi e risanati completamente, altrimenti di solito ripartito in base alla superficie" },
      { name: "ista Svizzera: opuscolo sul conteggio del riscaldamento", text: "spese di base dal 30 al 50 per cento in base alla superficie abitabile, il resto in base al consumo" },
      { name: "Ufficio federale dell’energia: modello di conteggio individuale delle spese di riscaldamento (2004)", text: "spese di base dal 30 al 50 per cento, spese in base al consumo dal 50 al 70 per cento" },
      { name: "Conferenza dei direttori cantonali dell’energia: aiuto all’esecuzione EN-113 (dicembre 2018)", text: "conteggio in base al consumo obbligatorio per edifici nuovi e rinnovi completi da cinque appartamenti, alcuni cantoni hanno abolito l’obbligo di adeguamento per gli edifici esistenti" },
      { name: "Blick: conteggio del riscaldamento negli stabili vecchi (ottobre 2022) e un conteggio che fa arrabbiare (dicembre 2022)", text: "negli stabili vecchi senza contatori di calore spesso ripartito per metri quadrati o cubi, indipendentemente da quanto si riscalda" },
      { name: "Berliner Mieterverein: fornitura di gas (Corte federale di giustizia, giugno 2018) e apparecchi di misura per il conteggio del riscaldamento (settembre 2025)", text: "con un allacciamento al gas proprio il contratto di fornitura è tra fornitore e inquilino, i ripartitori sono direttamente sul termosifone, la lettura dipende anche dalle valvole termostatiche, la manomissione è un reato" },
      { name: "Berliner MieterGemeinschaft: ripartitori dei costi di riscaldamento", text: "è al centro del termosifone, gli apparecchi elettronici misurano la differenza tra termosifone e aria ambiente, rivestimenti e tende falsano la lettura" },
      { name: "Gewobag: informazioni sui ripartitori dei costi di riscaldamento (agosto 2025)", text: "misura direttamente sul termosifone la temperatura ambiente e quella del termosifone, è piombato" },
      { name: "ista: informazione mensile sui consumi (ottobre 2026), Haufe e Haus & Grund Chemnitz", text: "adeguare o sostituire entro il 31.12.2026 i contatori non leggibili a distanza, dall’installazione di contatori leggibili a distanza un’informazione mensile sui consumi" },
      { name: "Stiftung Warentest: test delle valvole termostatiche smart (numero 9/2023)", text: "l’acquisto conviene solo a lungo termine, i modelli con centralina in testa, il modello FRITZ! quasi buono quanto il migliore del test" },
      { name: "smarthomeassistent.de: classifica delle valvole termostatiche (ottobre 2026)", text: "posti 1 e 2 con centralina, nessun modello Wi-Fi diretto tra i primi dieci" },
      { name: "homeandsmart: sostituire una valvola termostatica", text: "la maggior parte delle valvole con filettatura M30 x 1,5, adattatori per le altre, niente acqua da svuotare, niente artigiano, fatto in pochi minuti, il riscaldamento a pavimento richiede un termostato ambiente" },
      { name: "Dati dei produttori", text: "filettatura M30 x 1,5 e adattatori inclusi, per esempio per valvole Danfoss, secondo eQ-3 (Homematic IP), AVM (FRITZ!) e Bosch, montaggio senza svuotare l’acqua e senza attrezzi speciali secondo eQ-3" }
    ]
  },
  {
    id: "saugroboter-oder-akkusauger",
    produkt: "saugroboter",
    geprueft: "2026-11-13",
    weitereProdukte: ["akkusauger"],
    titel: "Robot aspirapolvere o aspirapolvere senza fili: cosa fa per me?",
    frage: "Robot aspirapolvere o aspirapolvere senza fili: cosa fa per me?",
    seitenTitel: "Robot o aspirapolvere senza fili: cosa fa per me?",
    beschreibung: "Cosa sanno fare meglio un robot aspirapolvere e un aspirapolvere senza fili, quanto tempo risparmi e perché spesso conviene averli entrambi.",
    kurzantwort: "Un robot aspirapolvere lavapavimenti fa per te se vuoi pavimenti puliti senza muovere un dito, un aspirapolvere senza fili se vuoi aspirare in fretta da solo, anche scale, divano e auto. Secondo il mio calcolatore, su 70 m² il robot ti fa risparmiare circa un’ora a settimana se di solito passi l’aspirapolvere due volte e lavi i pavimenti una volta. Con l’aspirapolvere senza fili continui ad aspirare da solo, solo più in fretta. Per molte case la soluzione più comoda è averli entrambi: il robot per i pavimenti e un aspirapolvere senza fili economico per i punti dove lui non arriva.",
    abschnitte: [
      {
        titel: "Cosa sa fare meglio ciascuno",
        absaetze: [
          "Il robot aspirapolvere lavapavimenti ti toglie il lavoro di aspirare e lavare i pavimenti. Nell’app imposti una programmazione, e lui pulisce mentre sei al lavoro. Poi torna alla sua base. In molti modelli la base lo svuota e lava anche il rullo o i panni lavapavimenti.",
          "L’aspirapolvere senza fili lo guidi tu, ma senza cavo e senza cambiare presa. Lo stacchi dal muro, aspiri le briciole sotto il tavolo e lo riappendi. Con un gesto diventa un aspirapolvere portatile per divano, scale e auto."
        ]
      },
      {
        titel: "Quanto tempo risparmi",
        absaetze: [
          "Il mio calcolatore conta circa 19 minuti per aspirare 70 m², preparazione compresa, e circa 26 minuti per lavare i pavimenti. Per la manutenzione del robot toglie 5 minuti a settimana. Se passi l’aspirapolvere due volte a settimana e lavi una volta, il robot ti fa risparmiare circa un’ora a settimana, più di 50 ore all’anno.",
          "Con l’aspirapolvere senza fili continui ad aspirare da solo. Ti risparmia di tirarlo fuori, attaccarlo alla presa e cambiare presa: secondo il mio calcolatore, su 70 m² più di 5 minuti ogni volta, e 2 minuti quando aspiri al volo qualche briciola. Se aspiri due volte a settimana e tre volte al volo nel mezzo, fa più di un quarto d’ora."
        ]
      },
      {
        titel: "Dove il robot arriva ai suoi limiti",
        absaetze: [
          "I robot comuni non fanno le scale, e la base resta in un posto. Se abiti su due piani, lo porti di sopra, oppure aspiri le scale e il piano di sopra con l’aspirapolvere senza fili.",
          "Angoli, bordi e la striscia proprio lungo il battiscopa di solito li pulisce meno a fondo. Sui tappeti a pelo lungo un aspirapolvere che guidi tu aspira più a fondo. Secondo Stiftung Warentest, anche i robot migliori non arrivano alla potenza e alla filtrazione di un buon aspirapolvere.",
          "Gli serve anche un pavimento libero: prima che parta metti via in fretta cavi, calzini e giocattoli. In cambio passa sotto letto e divano, se c’è abbastanza spazio.",
          "Le case grandi le gestisce comunque: nel test di Stiftung Warentest i robot migliori hanno coperto fino a 193 m² con una carica. Se la batteria non basta, molti tornano alla base a ricaricarsi e poi continuano a pulire."
        ]
      },
      {
        titel: "A cosa fare attenzione con l’aspirapolvere senza fili",
        absaetze: [
          "Nel test comune di Stiftung Warentest e Konsument, i migliori aspirapolvere senza fili aspiravano bene quanto gli aspirapolvere a traino con cavo. Guarda soprattutto la batteria: l’autonomia indicata dai produttori di solito vale per il livello più basso. Al livello massimo molti durano solo 10–15 minuti.",
          "Per una casa grande conviene quindi un modello con batteria estraibile. Secondo Konsument, però, la seconda batteria di solito va comprata a parte. Il contenitore della polvere è piccolo, e svuotarlo solleva un po’ di polvere. Dopo qualche anno la batteria cala, quindi controlla che esistano batterie di ricambio."
        ]
      },
      {
        titel: "Entrambi insieme: come si dividono il lavoro",
        absaetze: [
          "Per molte case è la soluzione più comoda. Il robot parte secondo la programmazione e tiene puliti i pavimenti, anche ogni giorno se vuoi. L’aspirapolvere senza fili lo prendi solo per le briciole dopo mangiato, per scale, divano e auto e ogni tanto per angoli e battiscopa."
        ]
      },
      {
        titel: "La mia esperienza",
        absaetze: [
          "Se hai un robot aspirapolvere, l’aspirapolvere senza fili ti serve comunque solo molto di rado. Per questo basta un modello economico. Io ad esempio ho il Bulelink Zenith G10 e ne sono molto soddisfatto."
        ],
        art: "erfahrung"
      },
      {
        titel: "Quanto costa",
        absaetze: [
          "All’acquisto un robot aspirapolvere lavapavimenti con base costa di solito molto più di un buon aspirapolvere senza fili. Un robot che aspira soltanto costa meno, ma poi i pavimenti li devi ancora lavare tu.",
          "Nei costi di gestione, secondo il mio calcolatore spazzole, filtri, sacchetti, panni e corrente costano circa 135 € all’anno per un robot aspirapolvere e lavapavimenti con base, e circa 90 € per un robot che aspira soltanto. Con l’aspirapolvere senza fili non compri sacchetti, ma dopo qualche anno ti servirà forse una batteria nuova."
        ]
      }
    ],
    verweis: {
      text: "Quali robot aspirapolvere lavapavimenti consiglio e quanto tempo risparmi con i tuoi numeri lo vedi nella mia pagina sul robot aspirapolvere lavapavimenti. I miei consigli per l’aspirapolvere senza fili giusto sono nella mia pagina sull’aspirapolvere senza fili. Per il bagno e le fughe c’è la mia pagina sulla spazzola elettrica per la pulizia.",
      knopf: "Al robot aspirapolvere lavapavimenti con calcolatore",
      weitere: [{ knopf: "All’aspirapolvere senza fili", link: "akkusauger" }, { knopf: "Alla spazzola elettrica per la pulizia", link: "reinigungsbuerste" }]
    },
    wannNichtTitel: "Quando un robot aspirapolvere lavapavimenti non fa per te",
    wannNicht: [
      "Abiti su più piani e non vuoi portare il robot su e giù: i robot comuni non fanno le scale.",
      "Sul pavimento c’è spesso tanta roba in giro, e non vuoi mettere in ordine in fretta prima che parta.",
      "Hai soprattutto tappeti a pelo lungo: lì un aspirapolvere che guidi tu aspira più a fondo.",
      "Aspiri soprattutto divano, scale o auto: per questo ti serve un aspirapolvere senza fili.",
      "Non hai spazio per la base: le servono circa 40 cm contro il muro e da 0,8 a 1,5 m liberi davanti."
    ],
    fragen: [
      { f: "Un robot aspirapolvere lavapavimenti sostituisce del tutto l’aspirapolvere?", a: "Per i pavimenti di tutti i giorni spesso sì, del tutto raramente. Scale, divano e auto non li fa, e negli angoli e sui tappeti a pelo lungo pulisce meno a fondo. Per questo basta un aspirapolvere senza fili che usi solo ogni tanto." },
      { f: "La batteria di un aspirapolvere senza fili basta per una casa grande?", a: "Al livello massimo spesso no: allora molti durano solo 10–15 minuti. Per una casa grande scegli un modello con batteria estraibile. Oppure lasci aspirare i pavimenti al robot e usi l’aspirapolvere senza fili solo per brevi passate." },
      { f: "Esistono set con robot e aspirapolvere senza fili?", a: "Sì, alcuni produttori offrono set in cui un robot e un aspirapolvere senza fili condividono la stessa base. La base svuota entrambi, anche il contenitore della polvere dell’aspirapolvere senza fili." },
      { f: "Cosa è meglio se ho animali?", a: "La cosa più comoda è averli entrambi: il robot aspira i peli dal pavimento secondo la programmazione, anche ogni giorno se vuoi, e per il divano prendi l’aspirapolvere senza fili. Cosa conta in un robot con animali lo trovi nella mia guida sul robot aspirapolvere con animali." }
    ],
    quellen: [
      { name: "Il mio calcolatore nella pagina sul robot aspirapolvere lavapavimenti", text: "il tempo per 70 m² con due passate di aspirapolvere e un lavaggio a settimana e il costo dei ricambi e della corrente, le ipotesi sono lì sotto „Come calcolo“" },
      { name: "Il mio calcolatore nella pagina sull’aspirapolvere senza fili", text: "il tempo rispetto a un aspirapolvere con cavo su 70 m², due passate e tre volte briciole a settimana, le ipotesi sono lì sotto „Come calcolo“" },
      { name: "Stiftung Warentest: test dei robot aspirapolvere (giugno 2026)", text: "anche i robot migliori non tengono il passo di un buon aspirapolvere in potenza e filtrazione, punti forti sui pavimenti duri, circa 33–193 m² con una carica, dimensioni delle basi" },
      { name: "Stiftung Warentest: test dei robot aspirapolvere lavapavimenti (dicembre 2025)", text: "sui tappeti la maggior parte non convince" },
      { name: "Stiftung Warentest: test degli aspirapolvere senza fili (numero 2/2026)", text: "i migliori aspirapolvere senza fili tengono il passo dei classici aspirapolvere a traino, 10–17 minuti di autonomia al livello massimo" },
      { name: "Konsument (VKI): test degli aspirapolvere senza fili, comunicato stampa (febbraio 2026)", url: "https://vki.at/system/files/2026-02/2026-02-18_PA_Akkusauger_0.pdf", text: "14 apparecchi testati insieme a Stiftung Warentest, i buoni aspirapolvere senza fili tengono il passo di quelli con cavo nell’aspirazione, al livello massimo sul tappeto due apparecchi si sono fermati dopo 6 e 9 minuti, batteria estraibile di solito non inclusa" },
      { name: "Consumer NZ: Which type of vacuum is best for cleaning your home? (marzo 2024)", text: "robot buoni sui pavimenti duri, deboli sui tappeti, niente scale, aspirano anche sotto i mobili, aspirapolvere senza fili con autonomia limitata" },
      { name: "TechRadar: Robot vacuum vs cordless vacuum (novembre 2023)", text: "robot più comodo, aspirapolvere senza fili più accurato e versatile su bordi, scale, imbottiti e in auto, mettere in ordine prima del robot, averli entrambi è l’ideale" },
      { name: "T3: Cordless or robot, which is the best vacuum cleaner for you? (agosto 2023)", text: "aspirapolvere senza fili per passate veloci, scale e auto, anche come portatile, supporto a muro, il robot fa risparmiare tempo ma a volte si blocca" },
      { name: "testundtipps.de: robot aspirapolvere o aspirapolvere senza fili (luglio 2026)", text: "scale solo con un apparecchio guidato, il robot aspira peggio bordi, angoli e battiscopa, meno a fondo sul pelo lungo, liberare prima il pavimento, i due si dividono il lavoro" },
      { name: "home&smart: pro e contro dei robot aspirapolvere lavapavimenti (novembre 2026) e robot che salgono le scale (febbraio 2026)", text: "non per imbottiti e scale, angoli stretti e mobili bassi, mettere via prima gli oggetti, per aspirare a fondo serve ancora un aspirapolvere classico, robot per le scale finora prototipi" },
      { name: "Altri test sugli aspirapolvere senza fili", text: "home&smart, ETM Testmagazin, t-online e produkte-im-test.de sull’autonomia al livello più basso e più alto, SRF Kassensturz e Apotheken Umschau sulla polvere quando si svuota" },
      { name: "Ricaricare e continuare", text: "i robot tornano alla base a ricaricarsi e poi continuano a pulire, secondo Anker (luglio 2026), la guida di Ecovacs („riprendi la pulizia“) e smarthomeassistent.de su Neato (giugno 2022)" },
      { name: "Set con base in comune", text: "SwitchBot K10+ Pro Combo (testsiegertv.com, dicembre 2025), Yeedi C12 Combo (notebookcheck.com, ottobre 2024) ed Ecovacs Deebot X2 Combo (netzwelt.de, aprile 2024)" },
      { name: "Indicazioni dei produttori e manuali", text: "spazio davanti e accanto alla base secondo Roborock, Kärcher ed Ecovacs, dimensioni delle basi secondo Kärcher e Anker" }
    ]
  },
  {
    id: "black-friday-echte-angebote",
    produkt: "kaffeevollautomat",
    geprueft: "2026-11-13",
    weitereProdukte: ["saugroboter", "airfryer"],
    titel: "Black Friday sugli elettrodomestici: come riconosco una vera offerta?",
    frage: "Black Friday sugli elettrodomestici: come riconosco una vera offerta?",
    seitenTitel: "Black Friday: come riconosco una vera offerta?",
    beschreibung: "Come riconoscere le vere offerte del Black Friday: storico dei prezzi invece del prezzo consigliato, modelli vecchi, set, consegna e resi.",
    kurzantwort: "Una vera offerta la riconosci dallo storico dei prezzi: se il prezzo è chiaramente sotto quello che l’apparecchio è costato negli ultimi mesi, lo è. Il prezzo barrato da solo dice poco, soprattutto se è il prezzo consigliato dal produttore, che quasi nessun negozio applica. Controlla anche il nome esatto del modello, i tempi di consegna e il reso. Molti apparecchi costano altrettanto poco prima e dopo il Black Friday, quindi puoi confrontare con calma.",
    abschnitte: [
      {
        titel: "Lo storico dei prezzi mostra se è un’offerta",
        absaetze: [
          "Nel 2026 il Black Friday cade il 27 novembre, ma molte promozioni iniziano giorni o settimane prima. Se un prezzo è davvero buono lo vedi dallo storico dei prezzi degli ultimi mesi. Molti siti di confronto prezzi lo mostrano, spesso con un avviso di prezzo per il prezzo che vuoi.",
          "L’organizzazione britannica dei consumatori Which? ha seguito per un anno 175 prodotti per la casa, la tecnologia e la salute. L’83% di questi, fuori dalle settimane del Black Friday, è stato almeno una volta allo stesso prezzo o meno caro. Nessuno è stato al prezzo più basso proprio il giorno del Black Friday."
        ]
      },
      {
        titel: "Cosa significa il prezzo barrato",
        absaetze: [
          "In Germania, in Austria e nel resto dell’UE un negozio che abbassa un prezzo deve indicare il prezzo più basso degli ultimi 30 giorni. Secondo la Corte di giustizia dell’Unione europea, uno sconto in percentuale deve riferirsi proprio a questo prezzo.",
          "Questo aiuta, ma non sostituisce uno sguardo allo storico dei prezzi. Se l’apparecchio costava meno prima di quei 30 giorni, risparmi meno di quanto promette lo sconto. E non tutti rispettano la regola: in un controllo delle autorità europee per la tutela dei consumatori, il 30% di 314 negozi online indicava gli sconti in modo sbagliato."
        ]
      },
      {
        titel: "Il prezzo consigliato dice poco",
        absaetze: [
          "Spesso un negozio confronta con il prezzo consigliato dal produttore. Quasi nessun rivenditore lo applica, per questo uno sconto calcolato su di esso di solito è più piccolo di quanto sembri. In Germania non è ancora deciso se la regola dei 30 giorni valga anche per il prezzo consigliato, finora i tribunali hanno deciso in modo diverso.",
          "Confronta quindi con il prezzo a cui l’apparecchio è venduto in questo momento in più negozi."
        ]
      },
      {
        titel: "In Svizzera valgono regole proprie",
        absaetze: [
          "In Svizzera un negozio può indicare un prezzo precedente solo se ha davvero offerto l’apparecchio a quel prezzo prima. Un prezzo del produttore può mostrarlo come confronto solo se la maggior parte degli altri negozi offre davvero l’apparecchio a quel prezzo."
        ]
      },
      {
        titel: "Modello dell’anno prima o modello nuovo",
        absaetze: [
          "I modelli più vecchi calano di prezzo appena arrivano i successori, non solo al Black Friday. Il modello dell’anno prima è spesso l’offerta migliore, se fa quello che ti serve.",
          "Per questo confronta il nome esatto del modello. Nomi simili a volte indicano un altro apparecchio, per esempio con una base che fa meno o con risultati peggiori nei test. Se c’è scritto „vincitore del test“, controlla che sia stato testato proprio questo modello."
        ]
      },
      {
        titel: "Set e accessori",
        absaetze: [
          "Con i set fai i conti: ti servono davvero gli accessori, e quanto costa l’apparecchio da solo? Un set è un’offerta solo se quei pezzi li avresti comprati comunque.",
          "Guarda anche nel carrello prima di ordinare. Nel controllo dell’UE, più di un negozio su tre cercava di aggiungere articoli in più al carrello."
        ]
      },
      {
        titel: "Tempi di consegna, venditore e fretta",
        absaetze: [
          "Prima di comprare controlla chi vende e quando arriva l’apparecchio. Se la merce arriva da un venditore dell’Estremo Oriente, per esempio tramite il marketplace di un negozio, spesso ci mette di più, e il reso diventa caro o complicato. Se ti serve l’apparecchio per Natale, tieni conto dei tempi di consegna. Con i negozi sconosciuti controlla le note legali e le recensioni, e fai attenzione al solo pagamento anticipato.",
          "Conti alla rovescia e scritte come „quasi esaurito“ servono a metterti fretta. Nel controllo dell’UE quasi un negozio su cinque usava questi mezzi. Prenditi il tuo tempo: molti apparecchi costano altrettanto poco anche nelle settimane di Avvento."
        ]
      },
      {
        titel: "Resi in Germania, Austria e Svizzera",
        absaetze: [
          "In Germania, in Austria e nel resto dell’UE puoi restituire senza motivo gli apparecchi comprati online entro 14 giorni dal ricevimento, anche la merce scontata al Black Friday. La spedizione di reso può costarti qualcosa, se il negozio te l’ha detto prima. La merce senza difetti comprata in negozio, invece, un negozio la cambia solo se vuole.",
          "Molti grandi negozi in Germania allungano volontariamente il reso durante le feste, comodo per i regali. Controlla se vale anche per i venditori del marketplace.",
          "In Svizzera non esiste un diritto di reso per legge, nemmeno online. Molti negozi lo concedono volontariamente, quindi leggi le condizioni prima di comprare."
        ]
      },
      {
        titel: "Prima decidi, poi confronta",
        absaetze: [
          "Il Black Friday è più rilassato se sai già quale apparecchio fa per te. Il giorno stesso controlli solo il prezzo. Nelle mie pagine sulla macchina da caffè automatica, sul robot aspirapolvere lavapavimenti e sulla friggitrice ad aria trovi i miei consigli per fascia di prezzo e un calcolatore per la tua casa."
        ]
      }
    ],
    verweis: {
      text: "Quali macchine da caffè automatiche consiglio e quanto risparmi rispetto alle capsule lo vedi nella mia pagina sulla macchina da caffè automatica. I miei consigli per robot aspirapolvere lavapavimenti e friggitrici ad aria sono nelle pagine dedicate.",
      knopf: "Alla macchina da caffè con calcolatore",
      weitere: [
        { knopf: "Al robot aspirapolvere lavapavimenti", link: "saugroboter" },
        { knopf: "Alla friggitrice ad aria", link: "airfryer" }
      ]
    },
    wannNichtTitel: "Quando conviene aspettare",
    wannNicht: [
      "Il prezzo non è sotto quello che l’apparecchio è costato negli ultimi mesi.",
      "Lo sconto si riferisce solo al prezzo consigliato.",
      "Il nome del modello è diverso dall’apparecchio che hai guardato.",
      "I tempi di consegna sono lunghi, e l’apparecchio ti serve presto.",
      "Il negozio non indica condizioni di reso chiare.",
      "Senza lo sconto l’apparecchio non l’avresti proprio comprato."
    ],
    fragen: [
      { f: "Il Black Friday è il giorno più conveniente dell’anno?", a: "Di solito no. Nell’analisi di Which? nessun prodotto era al prezzo più basso proprio il giorno del Black Friday. È un’offerta se il prezzo è chiaramente sotto quello degli ultimi mesi." },
      { f: "Un negozio può fare pubblicità con il prezzo consigliato?", a: "In Germania sì, se è indicato chiaramente che si tratta del prezzo consigliato. Se in quel caso valga anche la regola dei 30 giorni, finora i tribunali lo vedono in modo diverso. In Svizzera un negozio può mostrare il prezzo consigliato come confronto solo se la maggior parte degli altri negozi offre davvero l’apparecchio a quel prezzo." },
      { f: "Posso restituire un affare del Black Friday?", a: "Nell’UE sì, online entro 14 giorni dal ricevimento, anche per la merce scontata. In Svizzera solo se il negozio lo offre volontariamente. Lì leggi le condizioni prima di comprare." },
      { f: "A cosa serve un avviso di prezzo?", a: "Su un sito di confronto prezzi inserisci il prezzo che vuoi e ricevi un messaggio appena l’apparecchio costa così poco. Così compri quando il prezzo è giusto, qualunque sia il giorno." }
    ],
    quellen: [
      { name: "Regolamento tedesco sull’indicazione dei prezzi (PAngV), § 11", url: "https://www.gesetze-im-internet.de/pangv_2022/__11.html", text: "in caso di riduzione di prezzo indicare il prezzo complessivo più basso degli ultimi 30 giorni" },
      { name: "Ministero federale austriaco dell’Economia, dell’Energia e del Turismo: indicazione dei prezzi", url: "https://www.bmwet.gv.at/Themen/Europa/Wettbewerbspolitik/Preisauszeichnung.html", text: "§ 9a della legge austriaca sull’indicazione dei prezzi secondo l’articolo 6 bis della direttiva UE sull’indicazione dei prezzi, prezzo più basso degli ultimi 30 giorni, sentenza della Corte di giustizia dell’Unione europea C-330/23" },
      { name: "Corte di giustizia dell’Unione europea, sentenza C-330/23 (26.09.2024), secondo beck-aktuell e il ministero austriaco dell’Economia", text: "uno sconto in percentuale deve partire dal prezzo più basso degli ultimi 30 giorni, così anche WKO (settembre 2023) e Arbeiterkammer Wien" },
      { name: "SECO: domande e risposte sull’indicazione dei prezzi (Svizzera, in tedesco)", url: "https://www.seco.admin.ch/de/faq-pbv", text: "confronto con il proprio prezzo precedente solo se davvero applicato, prezzo del produttore solo come confronto con la concorrenza, oltre al promemoria sull’autoconfronto (limiti di tempo, regola dei 30 giorni dal 2025), alle FAQ sul confronto con la concorrenza, alla guida del Cantone Argovia (2025) e a Handelsverband.swiss (novembre 2024)" },
      { name: "Commissione europea: controllo dell’UE sugli sconti del Black Friday e del Cyber Monday (26.03.2026)", url: "https://commission.europa.eu/news-and-media/news/eu-check-reveals-misleading-sales-practices-online-2026-03-26_it", text: "314 negozi online di 25 paesi controllati, il 30% con sconti sbagliati, il 36% con articoli in più nel carrello, il 18% con conti alla rovescia o finta scarsità" },
      { name: "Which?: analisi del Black Friday (novembre 2025)", text: "175 prodotti per la casa, la tecnologia e la salute seguiti da maggio 2024 a maggio 2025, l’83% almeno una volta allo stesso prezzo o meno caro fuori dalle settimane di promozione, nessuno al prezzo più basso il giorno del Black Friday" },
      { name: "Centri tedeschi per i consumatori: verbraucherzentrale.de (ottobre 2026), Bassa Sassonia (maggio 2026) e Amburgo (novembre 2025)", text: "prezzo consigliato quasi mai applicato, regola dei 30 giorni da maggio 2022, tribunali divisi sul prezzo consigliato, storico dei prezzi di un anno intero, note legali e pagamento anticipato, diritto di recesso di 14 giorni, costi di reso" },
      { name: "Arbeiterkammer Wien: Black Friday (2026)", text: "Black Friday il 27 novembre 2026, prezzo più basso degli ultimi 30 giorni, avviso di prezzo, 14 giorni di recesso, in negozio solo su base volontaria, resi costosi verso l’Asia" },
      { name: "Centro europeo dei consumatori Germania: Black Friday (2026)", text: "date, controllare l’andamento dei prezzi, prezzo consigliato, tempi di consegna, pagamento anticipato, dark pattern come „quasi esaurito“, 14 giorni di recesso in tutta Europa, costi di reso" },
      { name: "Stiftung Warentest: consigli per la battaglia degli sconti del Black Friday (novembre 2025)", text: "prezzo consigliato che quasi nessun rivenditore segue, avviso di prezzo, apparecchi dall’aspetto simile con risultati peggiori, lunghi tempi di consegna nei negozi sconosciuti, settimane di Avvento spesso altrettanto convenienti" },
      { name: "Sentenze sul prezzo consigliato barrato", text: "Händlerbund (agosto 2026), beck-aktuell sulla sentenza della Corte d’appello di Colonia (maggio 2026, ricorso alla Corte federale di giustizia ammesso) e IT-Recht Kanzlei su sentenze dei tribunali regionali di Düsseldorf e Monaco I (agosto 2025): confronto con il prezzo consigliato ammesso se indicato chiaramente, tribunali divisi sulla regola dei 30 giorni" },
      { name: "Resi in Svizzera", url: "https://www.ch.ch/it/sicurezza-e-diritto/restituire-o-sostituire-merci-acquistate/", text: "nessun diritto di reso o di cambio per legge, i negozi decidono le proprie regole, oltre a moneyland.ch (novembre 2026) e SRF (novembre 2020)" },
      { name: "Reso prolungato a Natale", text: "t3n (dicembre 2025), e-recht24 (dicembre 2025) e GIGA (novembre 2025, anche sul cambio in negozio)" },
      { name: "Modelli dell’anno prima, nomi dei modelli e set", text: "Anker (novembre 2025) e Stiftung Warentest sui prezzi degli smartphone (luglio 2026) sul calo dei prezzi dopo il lancio, TechRadar (novembre 2024), netzwelt.de (marzo 2023) su nomi simili con un’altra base, Which? (novembre 2023) e CHOICE (novembre 2026) sui set" },
      { name: "Altre guide sul Black Friday", text: "Utopia (novembre 2025) con l’analisi di WISO, Verbraucherzentrale Südtirol (novembre 2023) sulla merce dall’Estremo Oriente, ZDFheute (novembre 2025) sull’avviso di prezzo, heise online sul controllo dell’UE e GIGA (novembre 2026) sulle date e le promozioni precedenti" }
    ]
  },
  {
    "id": "smarte-thermostate-ersparnis",
    "seitenTitel": "Valvole smart: quanto fanno risparmiare?",
    "produkt": "thermostate",
    "titel": "Quanto fanno risparmiare davvero le valvole termostatiche smart?",
    "frage": "Quanto fanno risparmiare davvero le valvole termostatiche smart?",
    "beschreibung": "Cosa dicono test e studi sul risparmio con le valvole termostatiche smart, da cosa dipende, cosa significa in euro e quando si risparmia poco.",
    "kurzantwort": "Di solito dal 5 al 10 per cento dei tuoi costi di riscaldamento, se abbassano la temperatura secondo un programma mentre sei fuori o dormi. Si può risparmiare di più se il tuo riscaldamento finora è quasi sempre acceso e la casa è isolata male. Se già abbassi tu a mano in modo affidabile, risparmi meno, e le promesse dei produttori fino al 30 per cento secondo l’ADAC si raggiungono di rado.",
    "abschnitte": [
      {
        "titel": "Cosa dicono test e studi",
        "absaetze": [
          "Enti indipendenti arrivano a valori simili. L’Agenzia federale tedesca per l’ambiente (Umweltbundesamt) scrive che i termostati programmabili possono far risparmiare circa il 10 per cento di energia, co2online parla di circa il 10 per cento di costi di riscaldamento in meno. L’ADAC calcola nella pratica dal 5 all’8 per cento.",
          "Nel 2023 la Stiftung Warentest ha testato undici valvole termostatiche smart. Per un appartamento di 70 m² piuttosto mal isolato ha calcolato un risparmio di circa 100 € all’anno.",
          "Più alto è il risultato di uno studio sul campo del Karlsruher Institut für Technologie (KIT): in condomìni in cui una parte degli appartamenti ha ricevuto valvole smart, in tre mesi invernali si è risparmiato circa il 15,5 per cento di calore, corretto in base al meteo. Sono stati però esaminati pochi appartamenti, e lo studio è stato sostenuto da un partner industriale."
        ],
        "tabelle": {
          "kopf": [
            "Fonte",
            "Risparmio",
            "Vale per"
          ],
          "zeilen": [
            [
              "Umweltbundesamt",
              "circa 10 % di energia",
              "termostati programmabili"
            ],
            [
              "co2online",
              "circa 10 % di costi di riscaldamento",
              "termostati programmabili"
            ],
            [
              "ADAC",
              "dal 5 all’8 % di costi di riscaldamento",
              "valvole smart nella vita di tutti i giorni"
            ],
            [
              "Stiftung Warentest",
              "circa 100 € all’anno",
              "70 m², piuttosto mal isolato"
            ],
            [
              "Studio sul campo del KIT",
              "circa 15,5 % di calore",
              "tre mesi invernali, campione piccolo"
            ],
            [
              "Promesse dei produttori",
              "fino al 30 %",
              "raramente raggiunto secondo l’ADAC"
            ]
          ]
        }
      },
      {
        "titel": "Da cosa dipende a casa tua",
        "absaetze": [
          "Si risparmia solo se le valvole abbassano la temperatura mentre sei fuori o dormi. Come regola pratica, ogni grado in meno fa risparmiare circa il 6 per cento di energia per il riscaldamento.",
          "Si risparmia di più se il riscaldamento finora è quasi sempre acceso, se di giorno sei spesso fuori e se la casa è isolata male. In una casa ben isolata abbassare porta meno. Se già adesso abbassi in modo affidabile ogni termosifone da solo, le valvole ti risparmiano soprattutto fatica.",
          "Conta anche come paghi il riscaldamento. Con un riscaldamento centralizzato in un condominio, solo una parte dei costi viene ripartita in base al consumo. In questo caso a te arriva di solito solo dalla metà a ben due terzi del risparmio. Come funziona lo spiego nella guida “Le valvole termostatiche smart convengono in una casa in affitto?”."
        ]
      },
      {
        "titel": "Cosa significa in euro",
        "absaetze": [
          "Se spendi 1.000 € all’anno di riscaldamento, dal 5 al 10 per cento sono da 50 a 100 € all’anno. Con 2.000 € sono da 100 a 200 €.",
          "Il mio calcolatore usa il 12 per cento se il tuo riscaldamento finora è quasi sempre acceso. Se a volte abbassi tu, è l’8 per cento, se abbassi sempre tu, il 4 per cento. Per le batterie sottrae circa 1 € per valvola all’anno.",
          "Se il prezzo d’acquisto si ripaga in fretta dipende soprattutto da quanti termosifoni equipaggi e da quanto risparmi. Nel suo esempio con cinque valvole l’ADAC arriva a poco meno di quattro anni, e secondo la Stiftung Warentest l’acquisto si ripaga solo a lungo termine. La comodità, invece, ce l’hai dal primo giorno."
        ]
      },
      {
        "titel": "Perché alcuni risparmiano meno del previsto",
        "absaetze": [
          "Una valvola risparmia solo se la lasci lavorare. Lo mostra un esperimento sul campo negli USA con 1.385 famiglie: lì le valvole smart in media non hanno fatto risparmiare energia, perché molti correggevano continuamente a mano le temperature programmate.",
          "Anche i ricercatori della TH Köln scrivono che le valvole fanno risparmiare solo se vengono usate come previsto. E l’ADAC le vede soprattutto come un guadagno di comfort, meno come un miracolo di risparmio."
        ]
      },
      {
        "titel": "Come ottenere di più",
        "absaetze": [
          "Imposta un programma di riscaldamento per i giorni feriali e uno per il fine settimana e lascialo andare. Se una volta torni prima, alza un attimo, poi si riprende secondo il programma.",
          "Abbassa la temperatura quando sei fuori o dormi, ma non troppo: non dovrebbe scendere sotto i 16 gradi, altrimenti aumenta il rischio di muffa.",
          "Molte valvole notano quando la temperatura cala all’improvviso mentre arieggi, e abbassano per un po’. L’Umweltbundesamt consiglia inoltre di non coprire termosifoni e valvole con mobili o tende.",
          "A questo si aggiunge il comfort: poco prima che torni a casa è già caldo, mentre lavori il riscaldamento è abbassato, e non puoi più dimenticartene."
        ]
      }
    ],
    "verweis": {
      "text": "Cosa ti portano le valvole termostatiche smart con i tuoi costi di riscaldamento lo calcoli sulla mia pagina delle valvole per termosifoni. Lì trovi anche i miei consigli, con e senza centralina.",
      "knopf": "Alle valvole termostatiche con calcolatore"
    },
    "wannNicht": [
      "Abbassi già in modo affidabile ogni termosifone quando esci e di notte: allora risparmi soprattutto fatica.",
      "Sei a casa quasi tutto il giorno: allora il programma abbassa soprattutto di notte e resta poco.",
      "La tua casa è moderna e ben isolata: allora abbassare porta meno.",
      "Hai il riscaldamento a pavimento: ti serve un termostato ambiente a parete, le valvole per termosifoni non vanno bene.",
      "Nel tuo palazzo i costi di riscaldamento sono ripartiti solo in base alla superficie: allora del risparmio ti arriva quasi nulla."
    ],
    "fragen": [
      {
        "f": "Le valvole smart fanno risparmiare più di quelle programmabili senza app?",
        "a": "Si risparmia soprattutto grazie al programma di riscaldamento. Lo fanno anche semplici valvole programmabili, ed è a loro che si riferisce il circa 10 per cento di Umweltbundesamt e co2online. I modelli smart lo rendono più comodo: modifichi il programma nell’app, e molti notano quando una finestra è aperta."
      },
      {
        "f": "Quanto costano le valvole in esercizio?",
        "a": "Poco. Funzionano a batterie, di solito due AA per dispositivo, che secondo i produttori durano fino a due anni. Il mio calcolatore sottrae per questo circa 1 € per valvola all’anno. Presso alcuni produttori, per esempio tado, singole funzioni costano un abbonamento. Conviene controllarlo prima dell’acquisto."
      },
      {
        "f": "Abbassare conviene anche con una pompa di calore?",
        "a": "Solo con moderazione: con le pompe di calore l’abbassamento notturno dovrebbe essere moderato, secondo l’ADAC. Se la pompa di calore riscalda con un riscaldamento a pavimento, ti serve comunque un termostato ambiente a parete invece delle valvole sui termosifoni."
      },
      {
        "f": "Come capisco se risparmio davvero?",
        "a": "Confronta il tuo consumo con l’anno precedente, meglio mese per mese. Se in Germania hai un riscaldamento centralizzato con contatori leggibili da remoto, ricevi ogni mese un’informazione sul consumo. Ricorda che un inverno mite fa risparmiare anche senza valvole. Un singolo inverno non è quindi ancora una prova sicura."
      }
    ],
    "quellen": [
      {
        "name": "Umweltbundesamt: Richtiges Heizen schützt das Klima und den Geldbeutel (novembre 2026)",
        "url": "https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/richtiges-heizen-schuetzt-das-klima-den-geldbeutel",
        "text": "i termostati programmabili possono far risparmiare circa il 10 % di energia, quanto peggio è isolata una casa, tanto più conviene abbassare, riscaldare troppo poco aumenta il rischio di muffa, mobili e tende non vanno davanti a termosifoni e valvole termostatiche"
      },
      {
        "name": "co2online: comunicato stampa sui termostati programmabili (ottobre 2023)",
        "url": "https://www.co2online.de/presse/heizkosten-senken-10-prozent-weniger-durch-programmierbare-thermostate/",
        "text": "circa dieci per cento di costi di riscaldamento in meno con termostati programmabili, gli inquilini non hanno bisogno del permesso del proprietario"
      },
      {
        "name": "ADAC: valvole smart per termosifoni (ottobre 2026)",
        "text": "nella pratica dal 5 all’8 per cento di costi di riscaldamento in meno, utili soprattutto se le stanze restano a volte vuote o il fabbisogno di calore è alto, promesse dei produttori fino al 30 per cento raramente raggiunte, con le pompe di calore abbassare solo moderatamente, il riscaldamento a pavimento richiede termostati ambiente o a parete, nell’esempio con cinque valvole ripagate dopo poco meno di quattro anni, due batterie AA, abbonamento da tado, soprattutto un guadagno di comfort"
      },
      {
        "name": "Stiftung Warentest: valvole smart per termosifoni in prova (numero 9/2023), con articoli di IKZ e t-online",
        "text": "undici valvole testate, per un appartamento di 70 m² piuttosto mal isolato circa 100 € di risparmio all’anno, l’acquisto si ripaga solo a lungo termine, negli appartamenti ben isolati ridurre porta meno"
      },
      {
        "name": "Karlsruher Institut für Technologie (KIT): risparmiare riscaldamento con un controllo intelligente (aprile 2023) e working paper di Lennerts e Kropp",
        "url": "https://www.kit.edu/kit/32405.php",
        "text": "circa 15,5 per cento di consumo di calore in meno in tre mesi invernali, rispetto al consumo atteso in base agli anni precedenti, condomìni di classe di efficienza D, campione piccolo, sostenuto da un partner industriale"
      },
      {
        "name": "Becker Friedman Institute, University of Chicago: The Human Perils of Scaling Smart Technologies (settembre 2022)",
        "url": "https://bfi.uchicago.edu/insight/research-summary/the-human-perils-of-scaling-smart-technologies-evidence-from-field-experiments/",
        "text": "esperimento sul campo con 1.385 famiglie, nessun effetto misurabile sul consumo di energia, perché gli utenti correggevano spesso a mano le temperature programmate (in inglese)"
      },
      {
        "name": "TH Köln e Università del Lussemburgo: raccolta dati e analisi dell’efficienza energetica del riscaldamento con tecnologie smart home (Symposium Energieinnovation, Graz, febbraio 2024)",
        "text": "risparmi solo se le valvole vengono usate come previsto, per affermazioni più precise servono osservazioni più lunghe"
      },
      {
        "name": "Verbraucherzentrale Hamburg: Gut geheizt durch den Winter (dicembre 2025)",
        "url": "https://www.vzhh.de/themen/bauen-wohnen-energie/heizung/gut-geheizt-durch-den-winter",
        "text": "ogni grado in meno fa risparmiare circa il 6 per cento di energia per il riscaldamento, non dovrebbe fare più freddo di 16 °C, altrimenti può formarsi muffa"
      },
      {
        "name": "Deutsche Energie-Agentur (dena) e Stiftung Warentest",
        "text": "circa 6 per cento di energia per il riscaldamento in meno per grado"
      },
      {
        "name": "Utopia: Smarte Thermostate, so viel kannst du sparen (aggiornato 2025)",
        "text": "il risparmio dipende da quanto scrupolosamente già riscaldi senza valvole smart, e dall’isolamento, due batterie AA per valvola"
      },
      {
        "name": "Heizkostenverordnung (regolamento tedesco sui costi di riscaldamento), § 7",
        "url": "https://www.gesetze-im-internet.de/heizkostenv/__7.html",
        "text": "dal 50 al 70 per cento dei costi di un riscaldamento centralizzato in base al consumo, il resto in base alla superficie, dettagli per Austria e Svizzera nella guida sull’affitto"
      },
      {
        "name": "Il mio calcolatore",
        "text": "12, 8 o 4 per cento di risparmio, a seconda di come hai riscaldato finora, batterie circa 1 € per valvola all’anno, le ipotesi sono nella pagina dei termostati sotto il calcolatore"
      },
      {
        "name": "Indicazioni dei produttori",
        "text": "batterie fino a due anni e riconoscimento della finestra aperta secondo eQ-3 (Homematic IP), AVM (FRITZ!), Aqara ed Eurotronic"
      }
    ],
    "geprueft": "2026-12-02"
  },
  {
    "id": "balkonkraftwerk-winter",
    "produkt": "balkonkraftwerk",
    "titel": "Un impianto solare da balcone conviene in inverno?",
    "frage": "Un impianto solare da balcone conviene in inverno?",
    "beschreibung": "Quanta corrente produce in inverno un impianto solare da balcone, perché la usi quasi tutta tu, cosa cambiano neve e gelo e se una batteria conviene.",
    "kurzantwort": "Sì, produce corrente anche in inverno, ma in una giornata invernale di solito solo da mezzo a un chilowattora e mezzo. Da novembre a febbraio gli impianti solari producono solo circa il 10–18 per cento della resa annua, un po’ di più in verticale sul balcone. In compenso la corrente invernale la usi quasi tutta tu, e se il tuo kit conviene lo decide l’intero anno.",
    "abschnitte": [
      {
        "titel": "Quanta corrente arriva in inverno",
        "absaetze": [
          "In inverno il sole è basso, le giornate sono corte e spesso grigie. Un kit da circa 800 watt produce perciò di solito solo da mezzo a un chilowattora e mezzo in una giornata invernale. In una giornata estiva di sole è un multiplo.",
          "Sull’arco dei mesi, in Germania gli impianti solari producono da novembre a febbraio solo circa il 10–18 per cento della resa annua, a seconda della regione e dell’orientamento. Dicembre e gennaio sono i mesi più deboli con solo circa il 2–4 per cento ciascuno. La maggior parte la produce un impianto solare da aprile a settembre."
        ]
      },
      {
        "titel": "Cosa significa in euro",
        "absaetze": [
          "Con un prezzo dell’elettricità di 37 centesimi per chilowattora, la media tedesca, da mezzo a un chilowattora e mezzo sono circa 20–55 centesimi al giorno. Al mese sono grosso modo 5–17 €.",
          "Sembra poco, ma in inverno quasi ogni chilowattora conta per intero. Perché quello che produce il tuo kit, frigorifero, router e gli altri apparecchi di casa lo consumano di solito subito. In inverno quasi nulla va in rete, e in Germania di solito non ne avresti comunque niente."
        ]
      },
      {
        "titel": "In verticale sul balcone c’è un vantaggio in inverno",
        "absaetze": [
          "Il sole basso d’inverno colpisce i moduli molto inclinati quasi ad angolo retto. In verticale sulla ringhiera del balcone d’inverno ne ricavi quindi di più che con moduli piatti, e sui moduli verticali la neve quasi non resta.",
          "Su tutto l’anno, però, i moduli verticali producono meno di quelli inclinati. Per un kit con circa 900 watt di moduli rivolti a sud, il mio calcolatore conta circa 600 chilowattora all’anno sul balcone e circa 850 se inclinato."
        ]
      },
      {
        "titel": "Neve, gelo e tempesta",
        "absaetze": [
          "Il freddo non danneggia i moduli, anzi con il freddo lavorano un po’ meglio che nella calda estate. Il problema più grande è la neve: se uno strato chiuso di neve copre i moduli, producono quasi nulla.",
          "Non raschiare mai la neve con raschietti o pale, può danneggiare le celle. Se ci arrivi in sicurezza, spingila giù con delicatezza con una scopa morbida, altrimenti lasciala finché non scivola o si scioglie. Non salire su un tetto innevato.",
          "Prima dell’inverno controlla che il supporto sia ben saldo. Nel test della Stiftung Warentest i supporti di cinque kit su otto si sono piegati o rotti in una tempesta simulata.",
          "Fai attenzione anche all’ombra: con il sole basso, case vicine, muri e alberi d’inverno proiettano ombre molto più lunghe che d’estate."
        ]
      },
      {
        "titel": "Una batteria conviene per l’inverno?",
        "absaetze": [
          "Poco. In inverno di giorno resta raramente corrente che una batteria potrebbe accogliere, perciò in molti giorni non si riempie. Se sta all’aperto, con il gelo carica più lentamente o si ferma, a seconda del modello.",
          "A questo si aggiunge il suo consumo: il mio calcolatore sottrae per questo 35 chilowattora all’anno, perché una batteria ha bisogno di qualche watt giorno e notte. La sua utilità sta soprattutto nel semestre estivo, quando a mezzogiorno ne avanza molta."
        ]
      }
    ],
    "verweis": {
      "text": "Cosa ti porta un impianto solare da balcone su tutto l’anno, con e senza batteria, lo calcoli sulla mia pagina dell’impianto da balcone con il tuo consumo.",
      "knopf": "All’impianto solare da balcone con calcolatore"
    },
    "wannNicht": [
      "Vuoi risparmiare corrente soprattutto in inverno: per questo un impianto da balcone è troppo piccolo, la maggior parte della corrente la produce d’estate.",
      "I tuoi moduli d’inverno stanno all’ombra di case vicine o di alberi: allora con il sole basso arriva quasi nessuna luce.",
      "Pensi di comprare una batteria solo per l’inverno: in inverno avanza quasi nessuna corrente da immagazzinare.",
      "Il tuo balcone è rivolto a nord: allora non conviene quasi in nessun periodo dell’anno."
    ],
    "fragen": [
      {
        "f": "Devo smontare l’impianto da balcone in inverno?",
        "a": "No. Il gelo non danneggia i moduli, e anche in inverno produce corrente che usi quasi tutta tu. Prima dell’inverno controlla solo che il supporto sia ben saldo."
      },
      {
        "f": "Devo togliere la neve dai moduli?",
        "a": "Sulla ringhiera del balcone di solito non serve, perché sui moduli verticali la neve quasi non resta. Se ce n’è comunque e ci arrivi in sicurezza, usa una scopa morbida. Gli attrezzi duri possono danneggiare le celle."
      },
      {
        "f": "Perché il mio kit in inverno produce così poco?",
        "a": "Il sole è basso, le giornate sono corte e spesso è nuvoloso o c’è nebbia. A questo si aggiungono ombre più lunghe e a volte neve. È normale e non è un difetto. Da marzo la resa risale nettamente."
      },
      {
        "f": "Vale anche in Austria e in Svizzera?",
        "a": "I numeri qui vengono dalla Germania. In Austria e in Svizzera valgono inoltre regole diverse per potenza e registrazione. Sono nella mia pagina sull’impianto da balcone."
      }
    ],
    "quellen": [
      {
        "name": "Verbraucherzentrale: Balkonkraftwerk, Solarstrom vom Balkon direkt in die Steckdose (luglio 2026)",
        "url": "https://www.verbraucherzentrale.de/wissen/energie/erneuerbare-energien/balkonkraftwerk-solarstrom-vom-balkon-direkt-in-die-steckdose-44715",
        "text": "i moduli verticali tagliano i picchi d’estate e aumentano le rese utilizzabili nel semestre invernale, il modulo non deve essere danneggiato né staccato dal vento"
      },
      {
        "name": "Energieagentur Ebersberg-München: Fachgespräch Balkonkraftwerke (luglio 2025)",
        "url": "https://energieagentur-ebe-m.de/data/dokumente/Fachgespraeche_ab2021/2025_07_08_Stecker_Solar_BH.pdf",
        "text": "900 watt a sud in verticale circa 720 kWh all’anno, inclinato circa 1.020 kWh, la corrente viene in gran parte consumata in casa, con maltempo poco surplus, con uno o due moduli una batteria si riempie di rado"
      },
      {
        "name": "Stadtwerke Düsseldorf: PV im Winter (ottobre 2025)",
        "text": "da ottobre a marzo circa 23 per cento della resa annua di un impianto sul tetto, dicembre circa 1,5 e gennaio circa 2,2 per cento, più l’aria è fredda, più è efficiente, uno strato chiuso di neve ferma quasi del tutto la produzione, sui tetti ripidi la neve di solito scivola via"
      },
      {
        "name": "Ökovolt (installatore solare): Photovoltaik im Winter (settembre 2026)",
        "text": "da novembre a febbraio circa 18 per cento per un tetto a sud nel sud della Germania, dicembre e gennaio ciascuno poco meno del 4 per cento, i moduli ripidi producono di più in inverno, i moduli perdono circa 0,3–0,4 per cento di potenza per ogni grado sopra i 25 °C, lasciare la neve, niente pale né raschietti, in inverno una batteria in molti giorni non si riempie, con il freddo molte batterie caricano più lentamente"
      },
      {
        "name": "Solantiq: Solarertrag im Winter (marzo 2026)",
        "text": "a dicembre da 0,5 a 1 kWh per kWp al giorno, nel grafico da novembre a febbraio circa 12 per cento dell’anno, per l’inverno sarebbero ideali moduli ripidi, il freddo aumenta leggermente il rendimento, il gelo non danneggia i moduli, la neve blocca quasi del tutto, non salire mai su un tetto innevato, in inverno la batteria si riempie più di rado"
      },
      {
        "name": "balkon-kraft-werke.de: Balkonkraftwerk im Winter (ottobre 2026) e Speicher im Winter laden (giugno 2026)",
        "text": "kit da 800 watt in una giornata grigia di gennaio da 0,8 a 1,5 kWh, in una giornata di sole di luglio da 4 a 5 kWh, dicembre e gennaio ciascuno circa 2–3 per cento dell’anno, moduli ripidi o verticali ricevono il sole basso quasi ad angolo retto e la neve quasi non resta, autoconsumo in inverno quasi sempre vicino al 100 per cento, non raschiare, molte batterie caricano più lentamente o si fermano intorno allo zero"
      },
      {
        "name": "netzwelt: Balkonkraftwerke im Winter (maggio 2025)",
        "text": "kit da 600 watt in inverno di solito da 0,3 a 0,8 kWh al giorno, le basse temperature migliorano il rendimento, uno strato di neve blocca la luce, togliere con cautela con una scopa morbida, ombre più lunghe di muri, case vicine e alberi in inverno"
      },
      {
        "name": "Stiftung Warentest: impianti solari da balcone in prova (numero 6/2025)",
        "text": "alla ringhiera del balcone da 600 a 720 kWh all’anno, in cinque kit su otto i supporti si sono piegati o rotti in una tempesta simulata"
      },
      {
        "name": "BDEW (Federazione tedesca dell’energia e dell’acqua): Strompreisanalyse agosto 2026",
        "url": "https://www.bdew.de/media/documents/BDEW_Strompreisanalyse_082026.pdf",
        "text": "37 centesimi per kWh per le famiglie in Germania"
      },
      {
        "name": "Il mio calcolatore",
        "text": "kit con circa 900 watt di moduli e un inverter da 800 watt: a sud in verticale sul balcone circa 600 kWh all’anno, inclinato circa 850 kWh, una batteria consuma essa stessa circa 35 kWh all’anno, le ipotesi sono nella pagina dell’impianto da balcone sotto il calcolatore"
      }
    ],
    "geprueft": "2026-12-02"
  },
  {
    "id": "kaffeevollautomat-ab-wann",
    "seitenTitel": "Macchina a chicchi: da quando conviene?",
    "produkt": "kaffeevollautomat",
    "titel": "Da quando conviene una macchina da caffè automatica a chicchi?",
    "frage": "Da quando conviene una macchina da caffè automatica a chicchi?",
    "beschreibung": "Da quante tazze al giorno una macchina da caffè a chicchi conviene rispetto alle capsule, quanto costa una tazza e quando si ripaga.",
    "kurzantwort": "Una macchina da caffè automatica a chicchi conviene da circa due tazze al giorno, se finora bevi capsule di marca. Secondo il mio calcolatore risparmi allora circa 10 € al mese, con tre tazze circa 18 €. Se bevi capsule economiche del discount o caffè filtro, a livello di soldi non conviene quasi. Si ripaga più in fretta se altrimenti compri spesso il caffè fuori casa.",
    "abschnitte": [
      {
        "titel": "Quanto costa una tazza",
        "absaetze": [
          "Una capsula di marca costa circa 40 centesimi. Le capsule economiche del discount stanno intorno ai 20 centesimi; nel test sulle capsule della Stiftung Warentest del 2025 costavano per esempio 17 e 19 centesimi.",
          "Da una macchina automatica a chicchi, una tazza con chicchi, acqua e corrente costa circa 10–20 centesimi, a seconda dei chicchi. Il mio calcolatore usa 15 centesimi. Il caffè filtro è ancora più economico, circa 11 centesimi a tazza secondo la Stiftung Warentest.",
          "Rispetto a una capsula di marca risparmi quindi circa 25 centesimi a tazza, rispetto a una capsula economica solo circa 5 centesimi. Da questo vanno ancora tolti decalcificante, detergente e filtro dell’acqua. Il mio calcolatore sottrae per questo 5 € al mese."
        ]
      },
      {
        "titel": "Da quante tazze conviene",
        "absaetze": [
          "Questo è quanto resta al mese secondo il mio calcolatore se usi la macchina a chicchi invece di capsule o caffè fuori casa. La manutenzione è già sottratta. Il latte non lo conta, perché serve in entrambi i casi."
        ],
        "tabelle": {
          "kopf": [
            "Cosa bevi finora",
            "Risparmio al mese secondo il mio calcolatore"
          ],
          "zeilen": [
            [
              "1 tazza di capsule di marca al giorno",
              "circa 3 €"
            ],
            [
              "2 tazze di capsule di marca al giorno",
              "circa 10 €"
            ],
            [
              "3 tazze di capsule di marca al giorno",
              "circa 18 €"
            ],
            [
              "2 tazze di capsule economiche al giorno",
              "niente"
            ],
            [
              "5 caffè a settimana fuori casa",
              "circa 68 €"
            ]
          ]
        }
      },
      {
        "titel": "Finché il prezzo d’acquisto è recuperato",
        "absaetze": [
          "Con una tazza al giorno resta quindi quasi niente, e il prezzo d’acquisto non rientra quasi. Da due tazze di capsule di marca si nota, da tre chiaramente. A questa conclusione arrivano diverse guide ai costi in rete.",
          "La Stiftung Warentest ha anche ripartito il prezzo dell’apparecchio su ogni tazza. Per chi beve poco, una tazza dalla macchina a chicchi costa così in media 39 centesimi, quasi quanto una capsula di marca. Per chi beve molto sono 19 centesimi.",
          "Per recuperare il prezzo d’acquisto, secondo queste guide ci vogliono con due o tre tazze al giorno circa un anno e mezzo – tre anni. Il mio calcolatore è più prudente: sottrae l’intero prezzo d’acquisto, non solo la differenza rispetto a una macchina a capsule, e in più la manutenzione.",
          "Con gli apparecchi sulla mia pagina ci vogliono così con due tazze al giorno circa tre anni e mezzo – sei anni e mezzo, con tre tazze circa due – poco meno di quattro. Con una buona cura una macchina automatica dura spesso circa dieci anni. Da due tazze al giorno recuperi quindi di solito il prezzo d’acquisto prima di doverla sostituire."
        ]
      },
      {
        "titel": "Il caffè fuori casa conta di più",
        "absaetze": [
          "Se compri spesso un caffè dal fornaio o al bar, una macchina a chicchi si ripaga molto più in fretta. A giugno 2026 un cappuccino costava in media 3,80 € in dieci grandi città tedesche, secondo uno studio del rivenditore di caffè Coffee Friend. Il mio calcolatore usa con prudenza 3,50 €.",
          "Se a casa ne fai cinque alla settimana, secondo il mio calcolatore risparmi circa 68 € al mese. Conta però solo i caffè che berresti davvero a casa, non l’incontro con gli amici al bar.",
          "Se porti il tuo caffè nella tua tazza, spariscono anche i bicchieri usa e getta."
        ]
      },
      {
        "titel": "Cos’altro considerare",
        "absaetze": [
          "Una macchina automatica richiede ogni giorno qualche gesto: svuotare i fondi e la vaschetta raccogligocce e sciacquare il sistema del latte dopo le bevande al latte. A questo si aggiunge regolarmente la decalcificazione, l’apparecchio ti indica quando è il momento.",
          "Richiede anche spazio: gli apparecchi sulla mia pagina sono profondi da 44 a 47 centimetri. Misura prima se sta sul tuo piano di lavoro.",
          "Se dopo anni bisogna riparare la pompa, il macinacaffè o il gruppo di infusione, può costare caro. Una cura regolare e la decalcificazione aiutano a non arrivarci.",
          "In compenso macina ogni tazza fresca, ti prepara espresso e cappuccino con la pressione di un tasto, e i rifiuti delle capsule spariscono. Con due tazze al giorno sono 730 capsule all’anno."
        ]
      }
    ],
    "verweis": {
      "text": "Cosa ti porta una macchina automatica a chicchi con le tue tazze e quando il prezzo d’acquisto è recuperato lo calcoli per ogni apparecchio sulla mia pagina della macchina a chicchi.",
      "knopf": "Alla macchina a chicchi con calcolatore"
    },
    "wannNicht": [
      "Bevi al massimo una tazza al giorno: allora secondo il mio calcolatore resta quasi niente.",
      "Bevi capsule economiche del discount o caffè filtro: allora con una macchina a chicchi risparmi quasi nulla.",
      "Non vuoi occuparti ogni giorno della macchina: fondi, vaschetta raccogligocce e sistema del latte richiedono qualche gesto.",
      "Il tuo piano di lavoro è stretto: gli apparecchi sulla mia pagina sono profondi da 44 a 47 centimetri."
    ],
    "fragen": [
      {
        "f": "Una macchina a chicchi conviene anche rispetto al caffè filtro?",
        "a": "A livello di soldi no. Secondo la Stiftung Warentest il caffè filtro è il modo più economico di fare il caffè, anche perché la macchina costa poco. In compenso una macchina a chicchi macina ogni tazza fresca e ti prepara espresso e cappuccino con la pressione di un tasto."
      },
      {
        "f": "Ho già una macchina a capsule. Conviene passare?",
        "a": "Da circa due tazze di capsule di marca al giorno sì, ma serve un po’ di pazienza: per recuperare il prezzo d’acquisto ci vogliono secondo il mio calcolatore alcuni anni. Se la tua macchina a capsule sta comunque per smettere, è più veloce, perché risparmi l’acquisto di una nuova."
      },
      {
        "f": "Quanto costa la manutenzione?",
        "a": "Il mio calcolatore sottrae 5 € al mese per decalcificante, detergente e filtro dell’acqua. A seconda dell’apparecchio e del filtro sono circa 30–120 € all’anno, più o meno con filtro dell’acqua."
      },
      {
        "f": "Devo contare anche il latte?",
        "a": "No. Per un cappuccino serve il latte con entrambe le macchine, perciò il mio calcolatore lo omette. Se finora facevi il cappuccino con capsule di latte, risparmi un po’ più di quanto indicato."
      },
      {
        "f": "Vale anche in Austria e in Svizzera?",
        "a": "I prezzi qui valgono per la Germania, in Austria e in Svizzera possono essere diversi. Per la Svizzera la guida geldalltag.ch indica da 45 a 90 centesimi per capsula e da 15 a 30 centesimi per tazza da chicchi. Anche lì la tazza dalla macchina a chicchi è quindi nettamente più economica."
      }
    ],
    "quellen": [
      {
        "name": "Stiftung Warentest: comunicato stampa del 23 novembre 2023 (numero 12/2023)",
        "text": "il caffè filtro è il più economico, circa 11 centesimi a tazza, una macchina a chicchi conviene solo con molto caffè: con il prezzo dell’apparecchio in media 39 centesimi a tazza per chi beve poco e 19 centesimi per chi beve molto"
      },
      {
        "name": "Stiftung Warentest: capsule di caffè in prova (numero 9/2025)",
        "text": "capsule da discount a 17 e 19 centesimi a capsula"
      },
      {
        "name": "Coffee Friend (rivenditore di caffè): prezzi del cappuccino in dieci grandi città tedesche (giugno 2026)",
        "text": "in media 3,80 euro"
      },
      {
        "name": "geldalltag.ch: Kapsel oder Vollautomat? (agosto 2026)",
        "text": "capsula da 45 a 90 centesimi, tazza da chicchi da 15 a 30 centesimi, da circa due-tre tazze al giorno la macchina a chicchi è ripagata in due-tre anni, manutenzione da 60 a 120 franchi all’anno, riparazioni al gruppo di infusione o al macinacaffè possono arrivare a tre cifre, da otto a dodici anni con decalcificazione e pulizia"
      },
      {
        "name": "testranking.de: Kaffee-Kostenrechner (luglio 2026)",
        "text": "da circa due-tre tazze al giorno vince il caffè da chicchi, con tre tazze la differenza di prezzo rientra dopo circa un anno e mezzo, con una tazza ci vuole molto di più, capsula 39 centesimi"
      },
      {
        "name": "kaffeebewertung.de: Kapselmaschine, Kosten im Vergleich (maggio 2026)",
        "text": "capsula Nespresso circa 42 centesimi, chicchi circa 9 centesimi a tazza, caffè filtro 8 centesimi, con due tazze al giorno ripagata dopo circa 18 mesi, con una tazza dopo quattro anni"
      },
      {
        "name": "kostenlupe.de: Kaffeevollautomat Kosten (luglio 2026)",
        "text": "chicchi circa 12 centesimi a tazza, manutenzione da 30 a 60 euro all’anno, caffè filtro solo pochi centesimi, una riparazione tipica circa 118 euro, con una buona cura circa dieci anni"
      },
      {
        "name": "haltbarkeitsinfo.de: Haltbarkeit von Kaffeevollautomaten (maggio 2026)",
        "text": "con una cura adeguata in media da 8 a 15 anni, fascia media da 8 a 12, la durata dipende da decalcificazione e pulizia, riparazioni da 50 a 250 euro a seconda del guasto"
      },
      {
        "name": "Ippen Media (leinetal24): Was ein Kaffee zu Hause kostet (agosto 2026)",
        "text": "capsula in media da 30 a 45 centesimi, dalla macchina a chicchi poco più di dieci centesimi a tazza, la macchina a chicchi richiede più manutenzione e molto spazio"
      },
      {
        "name": "vollebohne.de, vollbohne.de e reparaturoderneu.de (2026)",
        "text": "prezzi di capsule, chicchi, decalcificante, detergente e filtro dell’acqua, sotto circa una tazza e mezza al giorno una macchina a chicchi conviene quasi no"
      },
      {
        "name": "Indicazioni dei produttori e istruzioni",
        "text": "cura quotidiana, indicazione per la decalcificazione e dimensioni secondo De'Longhi, Melitta, Siemens e Nivona"
      },
      {
        "name": "Il mio calcolatore",
        "text": "capsula di marca 40 centesimi, capsula da discount 20 centesimi, tazza dalla macchina a chicchi 15 centesimi, manutenzione 5 euro al mese, caffè fuori casa 3,50 euro, latte non conteggiato, le ipotesi sono nella pagina della macchina a chicchi sotto il calcolatore"
      }
    ],
    "geprueft": "2026-12-02"
  },
  {
    "id": "kindle-lohnt-sich",
    "produkt": "kindle",
    "titel": "Un Kindle conviene?",
    "frage": "Un Kindle conviene?",
    "beschreibung": "Quanto risparmi con un Kindle sull’acquisto dei libri, quando si ripaga, cos’altro porta e per chi un altro e-reader è più adatto.",
    "kurzantwort": "Un Kindle conviene se leggi con regolarità, da circa un libro al mese. Secondo il mio calcolatore risparmi allora circa 34–56 € all’anno, a seconda che ci siano anche classici gratuiti. Il Kindle base si ripaga così dopo circa tre – quattro anni e mezzo, con due libri al mese dopo circa due. Se ti piace prendere in prestito alla biblioteca comunale, scegli un altro e-reader: l’Onleihe, il servizio di prestito di e-book delle biblioteche tedesche, sul Kindle non funziona.",
    "abschnitte": [
      {
        "titel": "Cosa risparmi comprando libri",
        "absaetze": [
          "In Germania gli e-book costano in media circa il 20 per cento in meno del libro stampato. Il mio calcolatore usa 14 € a libro, un mix di tascabili e libri rilegati. Sono poco meno di 3 € in meno a libro.",
          "Di più fanno risparmiare i libri che leggi gratis. Molti classici sono gratuiti, per esempio nello store Kindle e su Project Gutenberg, e ciascuno fa risparmiare il prezzo intero.",
          "Tanto ti fa risparmiare un Kindle all’anno secondo il mio calcolatore, e tanto ci vuole perché il Kindle base si ripaghi. Il calcolo usa 14 € a libro."
        ],
        "tabelle": {
          "kopf": [
            "Cosa leggi",
            "Risparmio all’anno secondo il mio calcolatore",
            "Kindle base ripagato dopo"
          ],
          "zeilen": [
            [
              "6 libri all’anno",
              "circa 17 €",
              "ben 9 anni"
            ],
            [
              "12 libri all’anno",
              "circa 34 €",
              "circa 4,5 anni"
            ],
            [
              "12 libri, di cui 2 gratuiti",
              "circa 56 €",
              "poco meno di 3 anni"
            ],
            [
              "24 libri, di cui 2 gratuiti",
              "circa 90 €",
              "poco meno di 2 anni"
            ]
          ]
        }
      },
      {
        "titel": "Quando a livello di soldi conviene poco",
        "absaetze": [
          "Se leggi solo pochi libri all’anno, secondo il mio calcolatore ci vogliono molti anni perché il Kindle si ripaghi. Allora lo compri più per la comodità che per i soldi.",
          "Paperwhite e Colorsoft costano di più, perciò ci vuole più tempo. Con un libro al mese e due classici gratuiti, il Paperwhite si ripaga secondo il mio calcolatore dopo poco meno di quattro anni.",
          "Per questo non ti serve un abbonamento come Kindle Unlimited. Conviene solo se leggi molto e ti piace la scelta."
        ]
      },
      {
        "titel": "Cos’altro porta un Kindle",
        "absaetze": [
          "Un nuovo libro è sull’apparecchio in pochi secondi, senza andare in libreria. Il mio calcolatore conta per questo 15 minuti a libro.",
          "Il Kindle base è più leggero di un tascabile e contiene migliaia di libri. In vacanza la valigia resta più leggera e la tua libreria resta libera: con dodici libri all’anno sono secondo il mio calcolatore 30 centimetri e 3,6 chili in meno.",
          "Imposti il carattere grande quanto vuoi. Con la luce leggi la sera a letto senza accendere la lampada, ma la luce calda c’è solo con il Paperwhite.",
          "L’inchiostro elettronico si legge in modo simile alla carta. In uno studio sulla rivista PLOS ONE, uno schermo LCD affaticava gli occhi più dell’inchiostro elettronico.",
          "Secondo Amazon la batteria dura da 6 a 12 settimane a seconda del modello, se leggi circa mezz’ora al giorno e il Wi-Fi è spento."
        ]
      },
      {
        "titel": "Cosa sapere prima",
        "absaetze": [
          "I libri della biblioteca comunale sul Kindle non funzionano, perché l’Onleihe non lo supporta. Se lì prendi in prestito molto, un altro e-reader è la scelta migliore.",
          "Gli e-book non puoi prestarli agli amici né rivenderli. Condividere si può solo tramite la biblioteca familiare nella tua famiglia.",
          "Gli e-book di altri negozi funzionano solo senza protezione anticopia, li invii all’apparecchio con “Send to Kindle” tramite app o e-mail.",
          "Immagini e fumetti in scala di grigi non rendono bene. Per questo ci sono apparecchi a colori, che però costano di più.",
          "Quando compri, controlla se c’è scritto “con pubblicità”. Questa versione mostra offerte nella schermata di blocco e nella home ed è un po’ più economica."
        ]
      }
    ],
    "verweis": {
      "text": "Cosa ti porta un Kindle con i tuoi libri e quando si ripaga lo calcoli sulla mia pagina del Kindle con il tuo prezzo dei libri.",
      "knopf": "Al Kindle con calcolatore"
    },
    "wannNicht": [
      "Prendi in prestito i libri dalla biblioteca comunale: l’Onleihe sul Kindle non funziona, con un PocketBook o un Tolino sì.",
      "Leggi solo pochi libri all’anno: allora il Kindle si ripaga secondo il mio calcolatore solo dopo molti anni.",
      "Ti piace passare i libri letti o venderli: con gli e-book non si può.",
      "Leggi soprattutto fumetti o libri con molte immagini: in scala di grigi non rendono bene."
    ],
    "fragen": [
      {
        "f": "Posso leggere sul Kindle i libri della biblioteca?",
        "a": "No, l’Onleihe delle biblioteche comunali sul Kindle non funziona. Con PocketBook e Tolino prendi in prestito direttamente sull’apparecchio, con Kobo tramite il computer."
      },
      {
        "f": "Ci sono libri gratuiti per il Kindle?",
        "a": "Sì, soprattutto classici il cui diritto d’autore è scaduto. Li trovi gratis nello store Kindle e su Project Gutenberg, lì senza registrazione e senza protezione anticopia."
      },
      {
        "f": "Mi serve Kindle Unlimited?",
        "a": "No. È un abbonamento facoltativo con una vasta scelta di libri. Conviene solo se leggi molto e ti piace la scelta. Provalo prima, spesso c’è un mese di prova gratuito."
      },
      {
        "f": "Quanto dura la batteria?",
        "a": "Secondo Amazon un Kindle dura da 6 a 12 settimane a seconda del modello, se leggi circa mezz’ora al giorno e il Wi-Fi è spento. Con molta luce e Wi-Fi la batteria si scarica prima."
      },
      {
        "f": "Il calcolo vale anche in Austria e in Svizzera?",
        "a": "Il 20 per cento vale per la Germania, in Austria e in Svizzera la differenza può essere diversa. Il prezzo del libro lo imposti tu nel calcolatore."
      }
    ],
    "quellen": [
      {
        "name": "ZDFheute: E-Book-Reader im Test, mit Kaufberatung (agosto 2025)",
        "url": "https://www.zdfheute.de/ratgeber/buch-ebook-reader-test-kaufberatung-100.html",
        "text": "gli e-book costano in media il 20 per cento in meno delle edizioni stampate, l’Onleihe funziona solo con Tolino e PocketBook, la carta elettronica è delicata per gli occhi"
      },
      {
        "name": "Perlentaucher e Statista (2016)",
        "text": "regola empirica degli editori: l’e-book circa il 20 per cento sotto il libro stampato, e-book bestseller nel 2016 in media il 19 per cento sotto il rilegato"
      },
      {
        "name": "Onleihe: elenco di compatibilità degli e-reader (aggiornato ad agosto 2017)",
        "url": "https://cms.onleihe.de/opencms/sites/default/divibib-customer/common/de/eBookReaderKompatibilitaetsliste_Onleihe.pdf",
        "text": "gli e-reader Kindle sono un sistema chiuso e non compatibili, sul Tolino prendi in prestito direttamente"
      },
      {
        "name": "Guida rapida “Onleihe 3 auf dem PocketBook” (ekz)",
        "url": "https://medienwelten.ekz.de/_files_media/downloads/kurzleitung_-_onleihe_3_auf_dem_pocketbook_2319.pdf",
        "text": "gli e-reader PocketBook hanno accesso diretto all’Onleihe"
      },
      {
        "name": "GIGA (ottobre 2025), bluepick e testberichte.de",
        "text": "l’Onleihe non funziona su nessun Kindle, perché gli e-reader Kindle non supportano la sua protezione anticopia, con PocketBook prendi in prestito senza passare dal computer"
      },
      {
        "name": "Corte di giustizia dell’Unione europea: comunicato stampa 159/19 sulla sentenza Tom Kabinet (dicembre 2019)",
        "url": "https://curia.europa.eu/site/upload/docs/application/pdf/2019-12/cp190159de.pdf",
        "text": "chi rivende e-book usati ha bisogno del consenso degli autori"
      },
      {
        "name": "GIGA e Macwelt",
        "text": "i libri Kindle non si possono semplicemente passare agli amici, condividere si può solo tramite la biblioteca familiare nella propria famiglia"
      },
      {
        "name": "PLOS ONE: Benedetto e altri, E-Readers and Visual Fatigue (dicembre 2013)",
        "url": "https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0083676",
        "text": "l’inchiostro elettronico si legge in modo simile alla carta, uno schermo LCD affaticava di più gli occhi (in inglese)"
      },
      {
        "name": "Project Gutenberg: aiuto per tablet, telefoni ed e-reader",
        "url": "https://www.gutenberg.org/help/mobile.html",
        "text": "e-book gratuiti senza registrazione e senza protezione anticopia, anche per il Kindle (in inglese)"
      },
      {
        "name": "GIGA e schieb.de",
        "text": "i classici di pubblico dominio sono gratuiti nello store Kindle"
      },
      {
        "name": "GIGA (agosto 2025), GSMArena, Liliputing, The eBook Reader, netzwelt e mobiflip",
        "text": "con Send to Kindle gli e-book senza protezione anticopia arrivano all’apparecchio tramite app o e-mail, la versione con pubblicità mostra offerte nella schermata di blocco e nella home, Kindle Unlimited offre di continuo mesi gratuiti per provare"
      },
      {
        "name": "Test e articoli sui modelli Kindle: Notebookcheck, WinFuture, t-online, t3n, TechRadar, Gizmodo, Tom's Guide, allesebook e ComputerBase",
        "text": "dimensioni e peso, luce calda solo dal Paperwhite"
      },
      {
        "name": "Test degli e-reader a colori: Der Standard, Galaxus, netzwelt, PC Games Hardware, TechRadar, Expert Reviews, homeandsmart, bluepick, ifun.de, GamePro e mobiflip",
        "text": "costano di più, ottimi per fumetti, libri per bambini e immagini, per semplici romanzi basta un apparecchio senza colore"
      },
      {
        "name": "GameStar (agosto 2024) e SlashGear (ottobre 2025)",
        "text": "un e-book ha di solito da 1 a 5 MB, su 16 GB ci stanno quindi alcune migliaia di libri"
      },
      {
        "name": "Indicazioni degli editori da Thalia (ottobre 2026)",
        "text": "i tascabili da 384 a 400 pagine pesano da 301 a 318 g e sono spessi 2,5 cm, per il calcolatore"
      },
      {
        "name": "Indicazioni dei produttori",
        "text": "batteria, luce, pubblicità e biblioteca familiare secondo Amazon, prestito tramite il computer secondo Kobo, Onleihe sul Tolino secondo un comunicato stampa di Tolino (aprile 2026)"
      },
      {
        "name": "Il mio calcolatore",
        "text": "14 € a libro stimati, e-book il 20 per cento più economici, i libri gratuiti fanno risparmiare il prezzo intero, 15 minuti a libro per negozio o ordine, tascabile 300 g e 2,5 cm, le ipotesi sono nella pagina del Kindle sotto il calcolatore"
      }
    ],
    "geprueft": "2026-12-02"
  },
  {
    "id": "balkonkraftwerk-mit-speicher",
    "produkt": "balkonkraftwerk",
    "titel": "Un impianto da balcone con accumulo conviene?",
    "frage": "Un impianto da balcone con accumulo conviene?",
    "beschreibung": "Quanta corrente solare in più usi con un accumulo, dopo quanti anni si ripaga e quando stai meglio senza.",
    "kurzantwort": "Con due moduli un accumulo si ripaga molto più lentamente dell’impianto da balcone stesso, ma può convenire se costa poco e a mezzogiorno avanza molta corrente. Secondo il mio calcolatore, due persone usano allora ben tre quarti della loro corrente solare invece di circa la metà. Un accumulo economico si ripaga così dopo circa sette anni. Se di giorno consumate comunque molta corrente o se l’accumulo è caro, di solito stai meglio senza.",
    "abschnitte": [
      {
        "titel": "Cosa cambia un accumulo",
        "absaetze": [
          "Senza accumulo usi la corrente solare solo nel momento in cui viene prodotta. Quello che frigorifero, router e gli altri apparecchi non usano in quel momento va in rete, e in Germania di solito non ricevi soldi per questo.",
          "Un accumulo raccoglie questo surplus a mezzogiorno e lo restituisce la sera e di notte. Gli accumuli sulla mia pagina hanno già l’inverter integrato: i moduli si collegano all’accumulo, e solo lui va nella presa. Perché sappia quanta corrente usate in quel momento, un piccolo apparecchio misura al contatore. La soluzione più semplice è una testina di lettura: legge il consumo sul contatore digitale e si fissa con un magnete."
        ]
      },
      {
        "titel": "Quanta corrente in più usi tu stesso",
        "absaetze": [
          "Il mio calcolatore parte da un kit con circa 900 watt di moduli che produce circa 600 chilowattora all’anno, in verticale su un balcone esposto a sud. Una famiglia di due persone con 1.900 chilowattora di consumo ne usa senza accumulo circa 300 da sola. Con un accumulo da circa 2 chilowattora sono circa 470.",
          "A 37 centesimi per chilowattora, la media tedesca, risparmiate così circa 110 € all’anno senza accumulo e circa 175 € con. L’accumulo da solo porta quindi circa 64 € all’anno. Ci sono già dentro le perdite in carica e scarica e la corrente di cui l’accumulo stesso ha bisogno. L’ADAC arriva a quote simili in due esempi di calcolo."
        ]
      },
      {
        "titel": "Dopo quanti anni l’accumulo si ripaga",
        "absaetze": [
          "Un accumulo economico come lo Zendure SolarFlow 800 Plus della mia pagina si ripaga secondo il mio calcolatore dopo circa sei – nove anni. Vale per una famiglia da una a quattro persone con moduli in verticale su un balcone esposto a sud. Se sono inclinati verso sud, producono di più e ne avanza di più: allora sono circa quattro – cinque anni. Se stanno appesi al balcone a est o a ovest, per due persone sono già circa dieci.",
          "Se il tuo accumulo costa il doppio, ci vuole il doppio del tempo. Se ti serve anche una testina di lettura per il contatore, aggiungila al prezzo.",
          "È importante perché un accumulo non dura per sempre. L’ADAC calcola da 10 a 15 anni, la HTW Berlin una nuova batteria dopo dieci anni. Secondo la Verbraucherzentrale Niedersachsen i produttori danno di solito dieci anni di garanzia. Il mio calcolatore ti mostra quindi se il tuo accumulo si ripaga entro dieci anni."
        ]
      },
      {
        "titel": "Quando un accumulo conviene di più",
        "absaetze": [
          "Porta di più se a mezzogiorno da voi avanza molta corrente: se di giorno siete a malapena a casa e usate la corrente soprattutto la sera, oppure se i moduli sono inclinati e producono molto. Se di giorno usate comunque molta corrente, per esempio lavorando da casa, usate gran parte della corrente solare da soli anche senza accumulo.",
          "Con più moduli ne avanza di più. In Germania sono ammessi moduli per un totale fino a 2.000 watt, finché l’inverter eroga al massimo 800 watt. Oltre i 960 watt di potenza dei moduli, però, il kit va collegato a una speciale presa di immissione (per esempio di Wieland), che installa un elettricista qualificato. Secondo la Verbraucherzentrale, l’ADAC e l’associazione TÜV, un accumulo conviene di più con impianti più grandi.",
          "Se senza accumulo vuoi usarne di più da solo, fai andare lavastoviglie e lavatrice a mezzogiorno, se serve con la partenza ritardata. Non costa nulla."
        ]
      },
      {
        "titel": "A cosa fare attenzione con un accumulo",
        "absaetze": [
          "A marzo 2026 la Stiftung Warentest ha testato cinque accumuli. Il migliore era l’Anker SOLIX Solarbank 3 Pro, ma anche lui solo “discreto”. Tre erano insufficienti perché emettevano segnali di disturbo troppo forti, che possono per esempio disturbare il Wi-Fi. In quattro su cinque, con pioggia forte l’acqua è entrata nella presa dell’apparecchio. Installa quindi l’accumulo al riparo, per esempio sotto una tettoia.",
          "In carica e scarica nei test si perde circa da un sesto a un quinto della corrente, e giorno e notte l’accumulo stesso ha bisogno di qualche watt. Entrambe le cose sono già considerate nel mio calcolatore.",
          "Per due moduli di solito basta un accumulo da 1 a 2 chilowattora. La Verbraucherzentrale Niedersachsen consiglia circa 1 chilowattora ogni 1.000 chilowattora di consumo annuo, l’ADAC da 1 a 1,5 per due moduli. Un accumulo più grande in molti giorni non si riempie.",
          "In Germania registri l’accumulo anche nel Marktstammdatenregister, il registro ufficiale dell’Agenzia federale delle reti per gli impianti elettrici, e molti gestori di rete lo vogliono inoltre segnalato. Non esiste ancora una norma propria per gli accumuli plug-in, e alcuni gestori di rete richiedono che lo colleghi un elettricista. Chiedi quindi al tuo gestore di rete prima dell’acquisto."
        ]
      }
    ],
    "verweis": {
      "text": "Se un accumulo conviene a te, lo calcoli sulla mia pagina dell’impianto da balcone. Imposta nel calcolatore “Con accumulo” e il prezzo del tuo accumulo, e vedi dopo quanti anni si ripaga.",
      "knopf": "All’impianto da balcone con calcolatore"
    },
    "wannNichtTitel": "Quando stai meglio senza accumulo",
    "wannNicht": [
      "Di giorno usi molta corrente, per esempio lavorando da casa: allora usi gran parte della corrente solare da solo anche senza accumulo.",
      "L’accumulo costa il doppio di uno economico e hai due moduli al balcone: allora secondo il mio calcolatore per due persone si ripaga solo dopo circa 14 anni.",
      "I tuoi moduli sono appesi al balcone a est o a ovest: allora a mezzogiorno avanza meno, e anche un accumulo economico per due persone ha bisogno secondo il mio calcolatore di circa dieci anni per ripagarsi.",
      "Vuoi usare più corrente da solo soprattutto in inverno: in inverno avanza quasi nulla che un accumulo possa raccogliere."
    ],
    "fragen": [
      {
        "f": "Con un accumulo ho corrente durante un blackout?",
        "a": "Solo a una presa di emergenza propria dell’accumulo, come quelle del Solakon ONE e dell’Anker sulla mia pagina. Quello che è collegato direttamente lì continua a funzionare. Dalle prese di casa non arriva corrente solare, perché l’inverter si spegne appena cade la rete. Un kit senza accumulo allora non eroga proprio nulla."
      },
      {
        "f": "Posso aggiungere un accumulo dopo?",
        "a": "Sì. Se hai già un kit, di solito puoi collegare i suoi moduli a uno degli accumuli sulla mia pagina, perché hanno già l’inverter integrato. Poi registra l’accumulo nel Marktstammdatenregister e chiedi al tuo gestore di rete se lo vuole segnalato."
      },
      {
        "f": "Un accumulo conviene in inverno?",
        "a": "Poco. In inverno di giorno avanza raramente corrente, perciò in molti giorni non si riempie. La sua utilità sta soprattutto nel semestre estivo, quando a mezzogiorno ne avanza molta."
      },
      {
        "f": "Vale anche in Austria e in Svizzera?",
        "a": "I numeri qui vengono dalla Germania. In Austria kit e accumulo insieme possono erogare al massimo 800 watt, e ad alcuni gestori di rete non basta una limitazione tramite app. In Svizzera sono al massimo 600 watt, e per tutto il kit con accumulo serve una dichiarazione di conformità. Gli accumuli sulla mia pagina sono costruiti per 800 watt o più e così in Svizzera non sono ammessi. Di più si trova sulla mia pagina dell’impianto da balcone."
      }
    ],
    "quellen": [
      {
        "name": "Il mio calcolatore",
        "text": "kit con circa 900 watt di moduli e inverter da 800 watt, in verticale su un balcone a sud circa 600 kWh all’anno, inclinato circa 850 kWh, con 1.900 kWh di consumo senza accumulo circa 300 kWh usati da soli, con un accumulo da circa 2 kWh circa 470 kWh, l’accumulo stesso consuma circa 35 kWh all’anno, le ipotesi sono nella pagina dell’impianto da balcone sotto il calcolatore"
      },
      {
        "name": "HTW Berlin, gruppo di ricerca sui sistemi di accumulo solare: Stecker-Solar-Simulator",
        "url": "https://solar.htw-berlin.de/stecker-solar-simulator/",
        "text": "autoconsumo con e senza accumulo per molti consumi, con le perdite in carica e scarica, la batteria viene sostituita dopo dieci anni, base del mio calcolatore"
      },
      {
        "name": "ADAC: Speicher für Balkonkraftwerk (dicembre 2026)",
        "text": "con l’accumulo l’impianto si ripaga a volte più tardi che senza, più con impianti più grandi, in due esempi 73 invece di 33 e 88 invece di 51 per cento della corrente solare usata da soli, per due moduli da 1 a 1,5 kWh, durata da 10 a 15 anni, non esiste ancora una norma di prodotto propria per i dispositivi solari plug-in con accumulo"
      },
      {
        "name": "Verbraucherzentrale Niedersachsen: “Batteriespeicher für Balkonkraftwerke: Lohnt sich das?” (luglio 2026)",
        "url": "https://www.verbraucherzentrale-niedersachsen.de/wissen/energie/erneuerbare-energien/batteriespeicher-fuer-balkonkraftwerke-lohnt-sich-das-123659",
        "text": "con due moduli non molto attraente economicamente, più con impianti più grandi, circa 1 kWh di accumulo ogni 1.000 kWh di consumo annuo, di solito dieci anni di garanzia, registrare l’accumulo nel Marktstammdatenregister"
      },
      {
        "name": "Verbraucherzentrale: “FAQ zu Steckersolar-Geräten” (novembre 2026)",
        "url": "https://www.verbraucherzentrale.de/wissen/energie/erneuerbare-energien/faq-zu-steckersolargeraeten-das-sind-die-haeufigsten-fragen-86652",
        "text": "senza rete l’inverter non funziona, alcuni accumuli servono da fonte di emergenza in un blackout, un accumulo diventa finanziariamente più interessante quanto più alto è il consumo e più grande l’apparecchio, sono ammessi fino a 2 kilowatt di picco"
      },
      {
        "name": "Verbraucherzentrale: “Gesetze und Normen für Steckersolar” (ottobre 2026)",
        "url": "https://www.verbraucherzentrale.de/wissen/energie/erneuerbare-energien/gesetze-und-normen-fuer-steckersolar-was-gilt-was-gilt-noch-nicht-90740",
        "text": "800 watt all’inverter e fino a 2.000 watt di moduli, oltre 960 watt di potenza dei moduli una spina di immissione speciale, segnalare l’accumulo anche al gestore di rete, una norma di prodotto per apparecchi con accumulo è ancora in preparazione"
      },
      {
        "name": "Verbraucherzentrale NRW: “Steckersolar: Solarstrom vom Balkon direkt in die Steckdose” (luglio 2026)",
        "url": "https://www.verbraucherzentrale.nrw/wissen/energie/erneuerbare-energien/steckersolar-solarstrom-vom-balkon-direkt-in-die-steckdose-44715",
        "text": "la corrente immessa non viene retribuita"
      },
      {
        "name": "Associazione TÜV (tramite dpa su Öko-Test, 2024)",
        "text": "con uno o due moduli un accumulo spesso non conviene, con quattro o cinque moduli può essere diverso"
      },
      {
        "name": "Energieagentur Ebersberg-München: Fachgespräch Balkonkraftwerke (luglio 2025)",
        "url": "https://energieagentur-ebe-m.de/data/dokumente/Fachgespraeche_ab2021/2025_07_08_Stecker_Solar_BH.pdf",
        "text": "con uno o due moduli un accumulo si riempie di rado"
      },
      {
        "name": "Stiftung Warentest: accumuli per impianti da balcone in prova (numero 4/2026)",
        "text": "cinque accumuli, solo l’Anker SOLIX Solarbank 3 Pro “discreto”, tre insufficienti per segnali di disturbo troppo forti, in quattro con pioggia forte è entrata acqua nella presa dell’apparecchio"
      },
      {
        "name": "smartzone.de (gennaio 2026) e techtest.org (giugno 2026): test dello Zendure SolarFlow 800 Plus e del Solakon ONE",
        "text": "circa 16 per cento di perdita in carica e scarica e circa 4 watt di consumo proprio per lo Zendure (smartzone.de), da presa a presa dal Solakon esce circa l’81 per cento (techtest.org)"
      },
      {
        "name": "balkon-kraft-werke.de: Speicher als Notstrom (dicembre 2026) e Einspeisung und Eigenverbrauch (ottobre 2026)",
        "text": "senza accumulo in un blackout niente corrente, l’inverter si spegne di proposito, corrente di emergenza solo alla presa dell’apparecchio, con l’Anker e il Solakon ONE fino a 1.200 watt, far andare lavatrice e lavastoviglie a mezzogiorno invece che la sera, molti apparecchi hanno un timer"
      },
      {
        "name": "Photovoltaik.info: Balkonkraftwerk als Notstrom (novembre 2025)",
        "text": "in un blackout l’inverter si spegne secondo VDE-AR-N 4105, corrente di emergenza solo con una batteria e una presa propria"
      },
      {
        "name": "Solaranlage.BLOG: Eigenverbrauch steigern ohne Speicher (novembre 2025)",
        "text": "far andare lavastoviglie e lavatrice tra le 10 e le 16, usare timer e temporizzatori"
      },
      {
        "name": "BSW-Solar (Federazione tedesca dell’industria solare): comunicato sulla norma DIN VDE V 0126-95 (novembre 2025)",
        "url": "https://www.solarwirtschaft.de/datawall/uploads/2025/11/251112_Steckersolar-VDE-Norm.pdf",
        "text": "spina Schuko fino a 960 watt di potenza dei moduli e 800 watt all’inverter, una norma per gli accumuli plug-in deve ancora essere elaborata"
      },
      {
        "name": "C.A.R.M.E.N. e.V.: Marktübersicht Stecker-Speicher (agosto 2026), utopia.de (luglio 2026) e pv magazine (giugno 2026)",
        "text": "l’accumulo conta come unità propria nel Marktstammdatenregister, molti gestori di rete lo vogliono inoltre segnalato, alcuni richiedono un elettricista, “nessun elettricista necessario” è fuorviante per kit con accumulo sopra i 960 watt secondo due tribunali regionali"
      },
      {
        "name": "Guide sulla testina di lettura del contatore",
        "text": "di techtest.org, PC-WELT e Notebookcheck: la testina di lettura si fissa al contatore digitale con un magnete e non richiede un elettricista"
      },
      {
        "name": "oesterreich.gv.at: Selbsterzeugung von Strom mit erneuerbaren Energieträgern (ottobre 2026)",
        "url": "https://www.oesterreich.gv.at/de/themen/umwelt_und_klima/energie_und_ressourcen_sparen/selbsterzeugung-von-strom-mit-erneuerbaren-energietraegern",
        "text": "al massimo 800 watt, comunicazione al gestore di rete; con accumulo, secondo gestori come Energie Klagenfurt e LINZ NETZ, conta tutto insieme secondo la scheda tecnica"
      },
      {
        "name": "Ispettorato federale svizzero degli impianti a corrente forte ESTI: comunicazione “Plug-&-Play-Photovoltaikanlagen” (Bulletin 7/2014)",
        "url": "https://www.esti.admin.ch/inhalte/pdf/MUB/Deutsch/Mitteilungen/2014_2013/2014-07_plug-play_d.pdf",
        "text": "al massimo 600 watt per allacciamento, dichiarazione di conformità per tutto il kit, un accumulo ne fa parte"
      },
      {
        "name": "BDEW (Federazione tedesca dell’energia e dell’acqua): Strompreisanalyse agosto 2026",
        "url": "https://www.bdew.de/media/documents/BDEW_Strompreisanalyse_082026.pdf",
        "text": "37 centesimi per kWh per le famiglie in Germania"
      },
      {
        "name": "Indicazioni dei produttori",
        "text": "inverter integrato, collegamenti per i moduli e presa per i blackout secondo Zendure, Solakon e Anker"
      }
    ],
    "geprueft": "2026-12-12"
  },
  {
    "id": "wassersprudler-ab-wann",
    "produkt": "wassersprudler",
    "titel": "A partire da quando conviene un gasatore d’acqua?",
    "frage": "A partire da quando conviene un gasatore d’acqua?",
    "beschreibung": "Da quanti litri a settimana conviene un gasatore d’acqua, quanto costa un litro di acqua frizzante e quando il prezzo d’acquisto è ripagato.",
    "kurzantwort": "Se oggi compri acqua di marca, un gasatore d’acqua conviene già da circa due litri di acqua frizzante a settimana. Secondo il mio calcolatore, due persone che bevono tanta acqua frizzante quanto la media lo hanno ripagato dopo circa dieci mesi fino a un anno e mezzo. Rispetto all’acqua economica di un discount come Aldi o Lidl, invece, non risparmi quasi niente. In compenso portate a casa circa 180 chili d’acqua in meno all’anno.",
    "abschnitte": [
      {
        "titel": "Quanto costa un litro di acqua frizzante",
        "absaetze": [
          "Se la gasi tu, paghi soprattutto il gas. Un cilindro di scambio pieno costa circa 6-10 € a seconda del fornitore e basta per circa 40-60 litri. Cilindro di scambio vuol dire: consegni in negozio il cilindro di CO₂ vuoto e paghi solo la nuova ricarica. Un litro di acqua frizzante costa così circa 10-20 centesimi, il mio calcolatore conta 15 centesimi. L’acqua del rubinetto pesa pochissimo: secondo l’Agenzia federale tedesca per l’ambiente (Umweltbundesamt), con un centesimo hai circa cinque litri.",
          "L’acqua frizzante del discount costa circa 20 centesimi al litro, per esempio la bottiglia da 1,5 litri di Quellbrunn Classic da Aldi Süd a 19 centesimi al litro a dicembre 2026. L’acqua di marca è l’acqua minerale di marche note, spesso in bottiglie di vetro a casse. Costa spesso da 50 centesimi a più di un euro al litro, il mio calcolatore conta 60 centesimi.",
          "Rispetto all’acqua di marca risparmi quindi circa 45 centesimi al litro, rispetto al discount solo circa 5 centesimi."
        ]
      },
      {
        "titel": "Da quanti litri conviene",
        "absaetze": [
          "In Germania ognuno beve in media poco meno di due litri di acqua frizzante a settimana. Lo dicono i dati del Verband Deutscher Mineralbrunnen, l’associazione tedesca dei produttori di acqua minerale. La tabella mostra quanto risparmiate così al mese secondo il mio calcolatore, e quanto ci vuole perché uno dei tre apparecchi sulla mia pagina sia ripagato. Il più economico si ripaga più in fretta, il più caro più lentamente."
        ],
        "tabelle": {
          "kopf": [
            "Cosa comprate oggi",
            "Risparmio al mese secondo il mio calcolatore",
            "Apparecchio ripagato dopo"
          ],
          "zeilen": [
            [
              "1 persona, acqua di marca (2 litri a settimana)",
              "circa 4 €",
              "da circa un anno e mezzo a tre anni"
            ],
            [
              "2 persone, acqua di marca (3,5 litri a settimana)",
              "circa 7 €",
              "circa 10-19 mesi"
            ],
            [
              "4 persone, acqua di marca (7 litri a settimana)",
              "circa 14 €",
              "circa 5-10 mesi"
            ],
            [
              "2 persone, discount (3,5 litri a settimana)",
              "meno di 1 €",
              "circa 7-14 anni"
            ],
            [
              "4 persone, discount (7 litri a settimana)",
              "circa 1,50 €",
              "circa 3,5-7 anni"
            ]
          ]
        }
      },
      {
        "titel": "Acqua di marca o discount: è qui che si decide",
        "absaetze": [
          "Rispetto all’acqua di marca, quindi, un gasatore si ripaga in fretta. ÖKO-TEST nel 2023 è arrivato a un risultato simile. Chi passa dalle casse di bottiglie di vetro al gasatore risparmia almeno 90 € all’anno con poco più di cinque litri a settimana. L’apparecchio è già compreso, distribuito su otto anni.",
          "Se oggi compri al discount, restano solo circa 5 centesimi al litro. Per due persone, secondo il mio calcolatore un apparecchio si ripaga allora solo dopo 7-14 anni.",
          "Resta un po’ di più con cilindri di scambio economici. I cilindri delle marche delle drogherie e dei supermercati costano spesso meno di quelli di SodaStream. Così arrivi a circa 10 centesimi al litro e rispetto al discount risparmi il doppio, ma sempre poco. Controlla che il cilindro sia adatto al tuo apparecchio."
        ]
      },
      {
        "titel": "Il guadagno più grande: niente più pesi da portare",
        "absaetze": [
          "Per due persone, secondo il mio calcolatore portate a casa circa 180 chili d’acqua in meno all’anno, senza contare i vuoti. Stiftung Warentest l’ha detto così: un cilindro che fa 48 litri ti risparmia 32 bottiglie da 1,5 litri.",
          "Invece di portare casse e riportare i vuoti alla macchinetta, cambi un cilindro ogni poche settimane. In Germania le bottiglie vuote si riportano a una macchinetta che restituisce il deposito. Spariscono le scorte in cucina o in cantina, bastano un cilindro e qualche bottiglia. Soprattutto in un appartamento piccolo o senza ascensore fa una grande differenza.",
          "Tempo invece ne risparmi poco, perché ogni bottiglia la gasi tu. Per questo il mio calcolatore conta solo i soldi."
        ]
      },
      {
        "titel": "Cos’altro tenere presente",
        "absaetze": [
          "Sulle bottiglie di plastica c’è una data entro cui devi sostituirle, perché la plastica invecchia. Per SodaStream sono circa tre anni. Le bottiglie di vetro le usi finché non hanno crepe, e vanno in lavastoviglie. Il mio calcolatore non conta nuove bottiglie di plastica.",
          "Tieni tutto pulito: per bere, versa l’acqua preferibilmente in un bicchiere o in una caraffa invece di bere dalla bottiglia del gasatore, e pulisci regolarmente l’ugello. Dopo il lavaggio lascia asciugare bottiglie e apparecchio. Lo sciroppo, secondo la Verbraucherzentrale NRW, è meglio aggiungerlo solo nel bicchiere.",
          "Se ti piace molto frizzante, il cilindro finisce prima. E prima dell’acquisto guarda dove puoi cambiare i cilindri vicino a te, perché alcuni negozi accettano solo la propria marca."
        ]
      }
    ],
    "verweis": {
      "text": "Quanto ti fa risparmiare un gasatore d’acqua con le vostre quantità e quando il prezzo d’acquisto è ripagato, lo calcoli sulla mia pagina del gasatore d’acqua. Lì trovi anche la mia raccomandazione per budget piccolo, medio e grande.",
      "knopf": "Al gasatore d’acqua con calcolatore"
    },
    "wannNichtTitel": "Quando stai meglio senza gasatore",
    "wannNicht": [
      "Oggi compri acqua economica del discount e bevi poca acqua frizzante: allora, secondo il mio calcolatore, l’apparecchio si ripaga solo dopo molti anni.",
      "Preferisci l’acqua naturale: allora l’acqua del rubinetto così com’è costa meno di tutto, circa un euro all’anno secondo ÖKO-TEST.",
      "Porti l’acqua soprattutto con te: secondo Stiftung Warentest le bottiglie di vetro pesano più del doppio di quelle di plastica e sono meno adatte fuori casa."
    ],
    "fragen": [
      {
        "f": "Quanto costa un litro di acqua gasata in casa?",
        "a": "Soprattutto il gas, circa 10-20 centesimi al litro, a seconda del cilindro e di quanto la gasi. L’acqua del rubinetto costa meno di mezzo centesimo al litro. Poi ci sono l’apparecchio e, col tempo, nuove bottiglie di plastica."
      },
      {
        "f": "Ogni quanto devo cambiare il cilindro?",
        "a": "Dipende dalle vostre quantità. Il mio calcolatore parte da 45 litri per cilindro. Per due persone con circa 3,5 litri di acqua frizzante a settimana lo cambi allora circa ogni tre mesi, per quattro persone circa ogni sei settimane. Se gasi forte, va più in fretta."
      },
      {
        "f": "L’acqua del rubinetto è buona come l’acqua minerale?",
        "a": "In Germania sì. L’acqua potabile è tra gli alimenti più controllati. L’acqua minerale può contenere più sali minerali, ma molte ne contengono poco più dell’acqua del rubinetto, come mostrano i test di Stiftung Warentest. Se l’acqua è rimasta ferma nel tubo per più di quattro ore, lasciala scorrere finché esce dal rubinetto sensibilmente più fresca. Lo consiglia l’Agenzia federale tedesca per l’ambiente."
      },
      {
        "f": "Quante bottiglie di plastica risparmio?",
        "a": "Per due persone con circa 3,5 litri di acqua frizzante a settimana sono circa 120 bottiglie da 1,5 litri all’anno. Del tutto senza plastica però non si può: anche le bottiglie di plastica del gasatore vanno sostituite dopo qualche anno."
      },
      {
        "f": "Vale anche in Austria e in Svizzera?",
        "a": "I prezzi qui valgono per la Germania, in Austria e in Svizzera possono essere diversi. In Svizzera nel 2024 ha fatto i conti il Kassensturz, la trasmissione per i consumatori della televisione SRF. Ha calcolato con un litro al giorno, 50 centesimi al litro di acqua frizzante comprata e 12,50 franchi per cilindro. Secondo questo calcolo, gli apparecchi economici erano ripagati in sette-otto mesi. In Svizzera i cilindri li cambiano anche Migros, Coop e Lidl, spesso a meno di SodaStream."
      }
    ],
    "quellen": [
      {
        "name": "Il mio calcolatore",
        "text": "gas 15 centesimi al litro, acqua frizzante del discount 20 centesimi, acqua di marca 60 centesimi, 45 litri per cilindro, gli apparecchi sulla mia pagina con il loro prezzo d’acquisto; le ipotesi sono sulla pagina del gasatore d’acqua sotto il calcolatore"
      },
      {
        "name": "Stiftung Warentest: Wassersprudler im Test e “Fünf Tipps für Selbersprudler” (numero 7/2025)",
        "text": "37-61 litri per cilindro, un cilindro da 48 litri risparmia 32 bottiglie da 1,5 litri, sostituire le bottiglie di plastica entro la data stampata, il vetro pesa più del doppio, versare l’acqua in un bicchiere e pulire l’ugello, cilindri di altri fornitori spesso più economici, alcuni negozi cambiano una sola marca"
      },
      {
        "name": "Stiftung Warentest: Leitungs- und Mineralwasser (numero 8/2016) e “Leitungswasser oder Mineralwasser: Was ist besser?”",
        "text": "l’acqua del rubinetto è l’alimento più controllato, solo 8 acque minerali naturali su 30 contenevano più sali minerali dell’acqua del rubinetto più ricca di minerali del test"
      },
      {
        "name": "Verbraucherzentrale NRW: “Wassersprudler – das sollten Sie darüber wissen” (luglio 2026)",
        "url": "https://www.verbraucherzentrale.nrw/wissen/lebensmittel/gesund-ernaehren/wassersprudler-das-sollten-sie-darueber-wissen-13872",
        "text": "acqua del rubinetto circa 100 volte più economica, sali minerali dell’acqua frizzante in bottiglia spesso appena più alti, conservare le bottiglie asciutte, sciroppo solo nel bicchiere, cilindri facili da ricomprare"
      },
      {
        "name": "Hessen VerbraucherFenster: “Trinkwassersprudler – Nachhaltige Alternative zu Wasserflaschen?” (marzo 2026)",
        "url": "https://verbraucherfenster.hessen.de/digitales-technik/sichere-produkte/trinkwassersprudler-nachhaltige-alternative-zu-wasserflaschen",
        "text": "cartuccia di scambio circa 5-8 euro, gasata in casa circa 10-18 centesimi al litro, discount 15-20 centesimi, acqua di marca da 50 centesimi a più di un euro, pulire l’ugello, bottiglie di plastica con data di scadenza, anche un gasatore non fa del tutto a meno della plastica"
      },
      {
        "name": "Agenzia federale tedesca per l’ambiente (Umweltbundesamt): “Trinkwasser aus der Leitung: nachhaltig, gesund, günstig” (aprile 2026)",
        "url": "https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/trinkwasser-aus-der-leitung-nachhaltig-gesund",
        "text": "circa 5 litri per un centesimo, dopo più di 4 ore nel tubo prima lasciar scorrere"
      },
      {
        "name": "ÖKO-TEST: “Was kostet 1 Jahr Wassertrinken?” (giugno 2023)",
        "text": "275 litri all’anno, acqua del rubinetto circa 0,4 centesimi al litro e circa un euro all’anno, prezzo dell’apparecchio distribuito su otto anni, cilindro circa sei euro, chi passa dalle casse di bottiglie di vetro risparmia almeno 90 euro all’anno, acqua di marca da 45 centesimi a più di un euro"
      },
      {
        "name": "Verband Deutscher Mineralbrunnen, associazione tedesca dei produttori di acqua minerale (2025 e 2026)",
        "text": "poco meno di 130 litri di acqua minerale a persona all’anno, di cui poco più del 70 per cento frizzante"
      },
      {
        "name": "Prezzi nei negozi (dicembre 2026)",
        "text": "Aldi Süd Quellbrunn Classic 1,5 litri a 19 centesimi al litro, Gerolsteiner 1,5 litri a 1,09 euro a prezzo pieno nel volantino di Aldi Nord, cioè circa 73 centesimi al litro"
      },
      {
        "name": "ROSSMANN: “SodaStream-Zylinder tauschen”",
        "text": "lo scambio costa tra sette e dieci euro, da Rossmann 6,99 euro, la ricarica basta per 60-130 litri a seconda di quanto gasi"
      },
      {
        "name": "IMTEST: “Lohnt sich ein Wassersprudler?” (agosto 2026)",
        "text": "cilindri di scambio di una marca di drogheria a 5,55 e 5,75 euro, circa 9-10 centesimi di gas al litro, chi compra acqua minerale economica non risparmia automaticamente"
      },
      {
        "name": "F.A.Z. Kaufkompass: Wassersprudler im Test (dicembre 2026)",
        "text": "una ricarica costa di solito 7-9 euro, cilindro standard con 425 grammi di CO₂ per circa 60 litri"
      },
      {
        "name": "ETM Testmagazin: “Wann lohnt sich ein Wassersprudler?” (agosto 2026)",
        "text": "chi beve acqua frizzante solo ogni tanto risparmia poco, invece delle casse di bibite servono soprattutto un cilindro e qualche bottiglia, in particolare negli appartamenti piccoli"
      },
      {
        "name": "SRF Kassensturz e RTS “A Bon Entendeur”: Wassersprudler im Test (febbraio 2024)",
        "text": "un litro al giorno, 50 centesimi al litro di acqua minerale, 12,50 franchi per cilindro, apparecchi economici ripagati dopo 7-8 mesi, Migros, Coop e Lidl cambiano anche i cilindri della concorrenza"
      },
      {
        "name": "Indicazioni del produttore",
        "text": "secondo SodaStream le bottiglie di plastica si possono usare per l’acqua frizzante fino a tre anni"
      }
    ],
    "geprueft": "2026-12-19"
  }
];
