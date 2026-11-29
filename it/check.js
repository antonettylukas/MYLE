/*
  Il check di casa myle.life/it/haushalts-check: cinque domande brevi, poi gli apparecchi adatti con il loro risparmio all’anno.
  Questo file contiene solo i testi. Quale risposta porta a quale apparecchio è scritto in app.js (CHECK_HELFER, chiave = prima voce della risposta).
  typ "eins" = una sola risposta (start = preselezionata), typ "mehrere" = quante se ne vuole.
*/
const CHECK = {
  eyebrow: "Check di casa",
  titel: "Quali apparecchi ti convengono?",
  einstieg: [
    "Cinque domande brevi, circa un minuto. Poi vedi quali apparecchi fanno per la tua casa e quanto tempo e denaro ti fanno risparmiare all’anno."
  ],
  fragen: [
    { id: "personen", typ: "eins", start: "1", frage: "Quante persone vivono a casa tua?",
      optionen: [["0", "1 persona"], ["1", "2 persone"], ["2", "3 persone"], ["3", "4 o più"]] },
    { id: "arbeit", typ: "mehrere", frage: "Che cosa fai ancora tu in casa?", hinweis: "Tocca tutto quello che ti riguarda.",
      optionen: [["saugen", "Aspirare e lavare i pavimenti"], ["waesche", "Stendere e stirare il bucato"], ["abwasch", "Lavare i piatti a mano"], ["kochen", "Cucinare ai fornelli"], ["backen", "Impastare a mano"], ["bad", "Strofinare bagno e piastrelle"]] },
    { id: "kaufen", typ: "mehrere", frage: "Che cosa compri regolarmente?",
      optionen: [["wasser", "Acqua frizzante in bottiglia"], ["kaffee", "Capsule di caffè o caffè da asporto"], ["buecher", "Libri di carta"]] },
    { id: "kosten", typ: "mehrere", frage: "Quali spese vuoi ridurre?",
      optionen: [["heizen", "Riscaldamento"], ["strom", "Corrente (ho un balcone, una terrazza o un giardino)"], ["warmwasser", "Acqua calda della doccia"]] },
    { id: "ziel", typ: "eins", start: "beides", frage: "Che cosa conta di più per te?",
      optionen: [["zeit", "Più tempo libero"], ["geld", "Risparmiare di più"], ["beides", "Entrambi allo stesso modo"]] }
  ],
  ergebnisTitel: "Il tuo risultato",
  leer: "Tocca qui sopra quello che ti riguarda. Poi qui compaiono gli apparecchi che fanno per te, con quanto ti fanno risparmiare all’anno.",
  passtEiner: "Questo apparecchio corrisponde alle tue risposte. Ecco quanto ti dà all’anno:",
  passen: "Questi {n} apparecchi corrispondono alle tue risposte. Ecco quanto ti danno insieme all’anno:",
  auch: "Adatto anche:",
  insKonto: "Aggiungi il risultato al conto del tempo",
  hinweis: "Stima con i valori iniziali dei calcolatori e la dimensione della tua famiglia. Nel conto del tempo scegli il modello giusto per ogni apparecchio e calcoli con i tuoi numeri.",
  faq: [
    { f: "Da dove vengono i numeri?", a: "Dai calcolatori nelle pagine degli apparecchi. Il check usa i loro valori iniziali e, dove ci sono medie per dimensione della famiglia, il valore per la tua. Nella pagina di ogni apparecchio calcoli con più precisione con i tuoi numeri." },
    { f: "Viene salvato qualcosa?", a: "Le tue risposte restano nel tuo browser e non vengono inviate da nessuna parte. Solo quando aggiungi il risultato al conto del tempo il tuo browser ricorda gli apparecchi scelti." },
    { f: "Perché per alcune risposte conta un solo apparecchio nel totale?", a: "Per non contare due volte lo stesso lavoro. Per aspirare, per esempio, conta solo il robot aspirapolvere lavapavimenti. L’aspirapolvere senza fili compare sotto come altra possibilità." }
  ]
};
