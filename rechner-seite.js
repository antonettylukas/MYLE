/*
  Die Rechner-Übersicht myle.life/rechner („Lohnt sich das?“).
  Die Karten baut app.js selbst: pro Rechner die Frage (Feld frage in rechner.js) und das Ergebnis mit den Startwerten.
  Hier stehen nur die Texte der Seite. {n} ist die Anzahl der Rechner.
*/
const RECHNER_SEITE = {
  eyebrow: "Rechner",
  titel: "Lohnt sich das? Rechne selbst nach",
  einstieg: [
    "Ob sich ein Helfer lohnt, hängt davon ab, wie du lebst. Darum hat fast jede Empfehlung auf MYLE einen eigenen Rechner.",
    "Hier findest du alle {n} Rechner auf einen Blick. Die Zahlen auf den Karten sind mit den Startwerten gerechnet. Im Rechner stellst du ein, wie du lebst. Dann siehst du, wie viel Zeit und Geld du im Jahr sparst und nach wie vielen Monaten sich der Kauf bezahlt macht."
  ],
  check: "Haushalts-Check: Was passt zu mir?",
  gruppen: {
    zeit: { kurz: "Spart Zeit", titel: "Diese Helfer sparen vor allem Zeit", text: "Sortiert nach den Stunden, die im Jahr zusammenkommen." },
    geld: { kurz: "Spart Geld", titel: "Diese Helfer sparen vor allem Geld", text: "Sortiert nach den Euro, die im Jahr zusammenkommen." },
    muehe: { kurz: "Spart Mühe", titel: "Diese Helfer sparen vor allem Mühe", text: "In Stunden und Euro bringen sie wenig. Dafür nehmen sie dir Arbeit ab." }
  },
  spartStd: "spart ca. {n} Std. im Jahr",
  spartGeld: "spart ca. {geld} im Jahr",
  knopf: "Selbst nachrechnen",
  hinweis: "Die Stunden und Euro sind Schätzungen mit den Startwerten der Rechner. Womit ich rechne, steht unter jedem Rechner.",
  fragen: [
    { f: "Wie rechnen die Rechner?", a: "Jeder Rechner vergleicht, wie viel Zeit und Geld dich eine Arbeit heute kostet, mit dem Aufwand, wenn das Gerät sie übernimmt. Bei manchen Geräten rechnet er auch laufende Kosten wie Strom mit ein. Womit ich rechne, steht unter jedem Rechner." },
    { f: "Für welchen Haushalt gelten die Startwerte?", a: "Die Startwerte sind typische Werte. Unter manchen Reglern stehen kleine Zahlen: der Durchschnitt für Haushalte mit 1, 2, 3 und 4 oder mehr Personen. Ein Tipp darauf übernimmt den Wert." },
    { f: "Wann hat sich ein Gerät bezahlt gemacht?", a: "Der Rechner teilt den Kaufpreis durch das, was du pro Monat sparst. Gesparte Zeit zählt dabei nur mit, wenn du einstellst, was dir eine Stunde Freizeit wert ist. Bei 0 € zählt nur echtes Geld." }
  ]
};
