/*
  La vue d’ensemble des calculateurs myle.life/fr/rechner (« Ça vaut le coup ? »).
  app.js construit lui-même les cartes : pour chaque calculateur la question (champ frage dans rechner.js) et le résultat avec les valeurs de départ.
  Ce fichier ne contient que les textes de la page. {n} est le nombre de calculateurs.
*/
const RECHNER_SEITE = {
  eyebrow: "Calculateurs",
  titel: "Ça vaut le coup ? Faites le calcul",
  einstieg: [
    "Qu’un appareil vaille le coup dépend de votre façon de vivre. C’est pourquoi presque chaque conseil sur MYLE a son propre calculateur.",
    "Voici les {n} calculateurs en un coup d’œil. Les chiffres sur les cartes sont calculés avec les valeurs de départ. Dans le calculateur, vous réglez votre façon de vivre. Vous voyez alors combien de temps et d’argent vous gagnez par an et au bout de combien de mois l’achat est amorti."
  ],
  check: "Bilan maison : qu’est-ce qui me convient ?",
  gruppen: {
    zeit: { kurz: "Gain de temps", titel: "Ces appareils font surtout gagner du temps", text: "Classés selon les heures gagnées sur une année." },
    geld: { kurz: "Économies", titel: "Ces appareils font surtout économiser de l’argent", text: "Classés selon les euros économisés sur une année." },
    muehe: { kurz: "Moins d’efforts", titel: "Ces appareils épargnent surtout des efforts", text: "En heures et en euros, ils rapportent peu. En revanche, ils vous déchargent d’une tâche." }
  },
  spartStd: "fait gagner env. {n} h par an",
  spartGeld: "fait économiser env. {geld} par an",
  knopf: "Faire le calcul",
  hinweis: "Les heures et les euros sont des estimations avec les valeurs de départ des calculateurs. Les hypothèses de calcul figurent sous chaque calculateur.",
  fragen: [
    { f: "Comment les calculateurs fonctionnent-ils ?", a: "Chaque calculateur compare le temps et l’argent qu’une tâche vous coûte aujourd’hui avec l’effort quand l’appareil s’en charge. Pour certains appareils, il compte aussi les frais courants comme l’électricité. Les hypothèses de calcul figurent sous chaque calculateur." },
    { f: "À quel foyer correspondent les valeurs de départ ?", a: "Les valeurs de départ sont des valeurs typiques. Sous certains curseurs figurent de petits chiffres : la moyenne pour les foyers de 1, 2, 3 et 4 personnes ou plus. Touchez-en un pour reprendre la valeur." },
    { f: "Quand un appareil est-il amorti ?", a: "Le calculateur divise le prix d’achat par ce que vous économisez par mois. Le temps gagné ne compte que si vous réglez ce que vaut pour vous une heure de temps libre. À 0 €, seul l’argent réel compte." }
  ]
};
