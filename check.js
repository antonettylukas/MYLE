/*
  Der Haushalts-Check myle.life/haushalts-check: fünf kurze Fragen, danach die passenden Helfer mit ihrer Ersparnis im Jahr.
  Hier stehen nur die Texte. Welche Antwort zu welchem Helfer führt, steht in app.js (CHECK_HELFER, Schlüssel = erster Eintrag der Antwort).
  typ "eins" = genau eine Antwort (start = vorgewählt), typ "mehrere" = beliebig viele.
  Bei „personen“ ist die Antwort die Stelle in den Durchschnittswerten der Rechner (Feld schnitt in rechner.js): 0 = 1 Person … 3 = 4 oder mehr.
*/
const CHECK = {
  eyebrow: "Haushalts-Check",
  titel: "Welche Helfer lohnen sich für dich?",
  einstieg: [
    "Fünf kurze Fragen, etwa eine Minute. Danach siehst du, welche Helfer zu deinem Haushalt passen und wie viel Zeit und Geld sie dir im Jahr sparen."
  ],
  fragen: [
    { id: "personen", typ: "eins", start: "1", frage: "Wie viele Personen leben bei dir?",
      optionen: [["0", "1 Person"], ["1", "2 Personen"], ["2", "3 Personen"], ["3", "4 oder mehr"]] },
    { id: "arbeit", typ: "mehrere", frage: "Was machst du im Haushalt noch selbst?", hinweis: "Tippe alles an, was auf dich zutrifft.",
      optionen: [["saugen", "Saugen und Wischen"], ["waesche", "Wäsche aufhängen und bügeln"], ["abwasch", "Von Hand abwaschen"], ["kochen", "Am Herd stehen und kochen"], ["backen", "Teig von Hand kneten"], ["bad", "Bad und Fliesen schrubben"]] },
    { id: "kaufen", typ: "mehrere", frage: "Was kaufst du regelmäßig?",
      optionen: [["wasser", "Sprudelwasser in Flaschen"], ["kaffee", "Kaffeekapseln oder Kaffee unterwegs"], ["buecher", "Gedruckte Bücher"]] },
    { id: "kosten", typ: "mehrere", frage: "Welche Kosten willst du senken?",
      optionen: [["heizen", "Heizkosten"], ["strom", "Strom (ich habe Balkon, Terrasse oder Garten)"], ["warmwasser", "Warmwasser beim Duschen"]] },
    { id: "ziel", typ: "eins", start: "beides", frage: "Was ist dir wichtiger?",
      optionen: [["zeit", "Mehr freie Zeit"], ["geld", "Mehr Geld sparen"], ["beides", "Beides gleich"]] }
  ],
  ergebnisTitel: "Dein Ergebnis",
  leer: "Tippe oben an, was auf dich zutrifft. Dann stehen hier die Helfer, die zu dir passen, mit ihrer Ersparnis im Jahr.",
  passtEiner: "Dieser Helfer passt zu deinen Antworten. So viel bringt er dir im Jahr:",
  passen: "Diese {n} Helfer passen zu deinen Antworten. So viel bringen sie dir zusammen im Jahr:",
  auch: "Auch passend:",
  insKonto: "Ergebnis ins Zeitkonto übernehmen",
  hinweis: "Geschätzt mit den Startwerten der Rechner und deiner Haushaltsgröße. Im Zeitkonto suchst du dir bei jedem Helfer das passende Modell aus und rechnest mit deinen eigenen Zahlen.",
  faq: [
    { f: "Woher kommen die Zahlen?", a: "Aus den Rechnern auf den Seiten der Helfer. Der Check rechnet mit deren Startwerten und, wo es Durchschnittswerte je Haushaltsgröße gibt, mit dem Wert für deinen Haushalt. Auf der Seite jedes Helfers rechnest du genauer mit deinen eigenen Zahlen." },
    { f: "Wird etwas gespeichert?", a: "Deine Antworten bleiben in deinem Browser und werden nirgendwohin gesendet. Erst wenn du dein Ergebnis ins Zeitkonto übernimmst, merkt sich dein Browser die gewählten Helfer." },
    { f: "Warum zählt bei manchen Antworten nur ein Helfer in die Summe?", a: "Damit keine Arbeit doppelt zählt. Fürs Saugen zählt zum Beispiel nur der Saug- und Wischroboter. Der Akku-Staubsauger steht als weitere Möglichkeit darunter." }
  ]
};
