/*
  The household check myle.life/en/haushalts-check: five short questions, then the matching helpers with what they save a year.
  This file only holds the texts. Which answer leads to which helper is in app.js (CHECK_HELFER, key = first entry of the answer).
  typ "eins" = exactly one answer (start = preselected), typ "mehrere" = any number.
*/
const CHECK = {
  eyebrow: "Household check",
  titel: "Which helpers are worth it for you?",
  einstieg: [
    "Five short questions, about a minute. Then you see which helpers suit your household and how much time and money they save you a year."
  ],
  fragen: [
    { id: "personen", typ: "eins", start: "1", frage: "How many people live in your home?",
      optionen: [["0", "1 person"], ["1", "2 people"], ["2", "3 people"], ["3", "4 or more"]] },
    { id: "arbeit", typ: "mehrere", frage: "What do you still do yourself around the house?", hinweis: "Tap everything that applies to you.",
      optionen: [["saugen", "Vacuuming and mopping"], ["waesche", "Hanging up and ironing laundry"], ["abwasch", "Washing up by hand"], ["kochen", "Standing at the hob and cooking"], ["backen", "Kneading dough by hand"], ["bad", "Scrubbing bathroom and tiles"]] },
    { id: "kaufen", typ: "mehrere", frage: "What do you buy regularly?",
      optionen: [["wasser", "Sparkling water in bottles"], ["kaffee", "Coffee capsules or coffee to go"], ["buecher", "Printed books"]] },
    { id: "kosten", typ: "mehrere", frage: "Which costs do you want to cut?",
      optionen: [["heizen", "Heating costs"], ["strom", "Electricity (I have a balcony, patio or garden)"], ["warmwasser", "Hot water for showers"]] },
    { id: "ziel", typ: "eins", start: "beides", frage: "What matters more to you?",
      optionen: [["zeit", "More free time"], ["geld", "Saving more money"], ["beides", "Both equally"]] }
  ],
  ergebnisTitel: "Your result",
  leer: "Tap what applies to you above. Then the helpers that suit you appear here, with what they save you a year.",
  passtEiner: "This helper matches your answers. This is what it gives you a year:",
  passen: "These {n} helpers match your answers. This is what they give you together a year:",
  auch: "Also a good fit:",
  insKonto: "Add result to time account",
  hinweis: "Estimated with the calculators' starting values and your household size. In the time account you pick the right model for each helper and work it out with your own numbers.",
  faq: [
    { f: "Where do the numbers come from?", a: "From the calculators on the helpers' pages. The check uses their starting values and, where there are averages by household size, the value for your household. On each helper's page you can work it out more precisely with your own numbers." },
    { f: "Is anything stored?", a: "Your answers stay in your browser and are not sent anywhere. Only when you add your result to the time account does your browser remember the chosen helpers." },
    { f: "Why does only one helper count towards the total for some answers?", a: "So that no job is counted twice. For vacuuming, for example, only the robot vacuum and mop counts. The cordless vacuum is listed below it as another option." }
  ]
};
