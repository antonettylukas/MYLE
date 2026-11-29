/*
  The calculator overview myle.life/en/rechner ("Is it worth it?").
  app.js builds the cards itself: per calculator the question (field frage in rechner.js) and the result with the starting values.
  This file only holds the texts of the page. {n} is the number of calculators.
*/
const RECHNER_SEITE = {
  eyebrow: "Calculators",
  titel: "Is it worth it? Work it out yourself",
  einstieg: [
    "Whether a helper is worth it depends on how you live. That's why almost every recommendation on MYLE has its own calculator.",
    "Here you'll find all {n} calculators at a glance. The numbers on the cards are worked out with the starting values. In the calculator you set how you live. Then you see how much time and money you save a year and after how many months the purchase has paid for itself."
  ],
  check: "Household check: what suits me?",
  gruppen: {
    zeit: { kurz: "Saves time", titel: "These helpers mainly save time", text: "Sorted by the hours that add up over a year." },
    geld: { kurz: "Saves money", titel: "These helpers mainly save money", text: "Sorted by the euros that add up over a year." },
    muehe: { kurz: "Saves effort", titel: "These helpers mainly save effort", text: "In hours and euros they don't add up to much. But they take work off your hands." }
  },
  spartStd: "saves approx. {n} h a year",
  spartGeld: "saves approx. {geld} a year",
  knopf: "Work it out yourself",
  hinweis: "The hours and euros are estimates using the calculators' starting values. What I calculate with is listed under each calculator.",
  fragen: [
    { f: "How do the calculators work?", a: "Each calculator compares how much time and money a job costs you today with the effort when the device takes it over. For some devices it also includes running costs such as electricity. What I calculate with is listed under each calculator." },
    { f: "Which household do the starting values fit?", a: "The starting values are typical values. Under some sliders there are small numbers: the average for households with 1, 2, 3 and 4 or more people. Tap one to use that value." },
    { f: "When has a device paid for itself?", a: "The calculator divides the purchase price by what you save per month. Time saved only counts if you set what an hour of free time is worth to you. At €0, only real money counts." }
  ]
};
