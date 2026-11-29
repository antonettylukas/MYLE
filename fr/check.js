/*
  Le bilan maison myle.life/fr/haushalts-check : cinq questions courtes, puis les appareils adaptés avec leur gain par an.
  Ce fichier ne contient que les textes. La réponse qui mène à tel appareil se trouve dans app.js (CHECK_HELFER, clé = première entrée de la réponse).
  typ "eins" = une seule réponse (start = présélectionnée), typ "mehrere" = autant que l’on veut.
*/
const CHECK = {
  eyebrow: "Bilan maison",
  titel: "Quels appareils valent le coup pour vous ?",
  einstieg: [
    "Cinq questions courtes, environ une minute. Vous voyez ensuite quels appareils conviennent à votre foyer et combien de temps et d’argent ils vous font gagner par an."
  ],
  fragen: [
    { id: "personen", typ: "eins", start: "1", frage: "Combien de personnes vivent chez vous ?",
      optionen: [["0", "1 personne"], ["1", "2 personnes"], ["2", "3 personnes"], ["3", "4 ou plus"]] },
    { id: "arbeit", typ: "mehrere", frage: "Que faites-vous encore vous-même à la maison ?", hinweis: "Touchez tout ce qui vous concerne.",
      optionen: [["saugen", "Passer l’aspirateur et laver le sol"], ["waesche", "Étendre et repasser le linge"], ["abwasch", "Faire la vaisselle à la main"], ["kochen", "Cuisiner devant les plaques"], ["backen", "Pétrir la pâte à la main"], ["bad", "Frotter la salle de bain et le carrelage"]] },
    { id: "kaufen", typ: "mehrere", frage: "Qu’achetez-vous régulièrement ?",
      optionen: [["wasser", "De l’eau pétillante en bouteilles"], ["kaffee", "Des capsules de café ou du café à emporter"], ["buecher", "Des livres papier"]] },
    { id: "kosten", typ: "mehrere", frage: "Quels frais voulez-vous réduire ?",
      optionen: [["heizen", "Le chauffage"], ["strom", "L’électricité (j’ai un balcon, une terrasse ou un jardin)"], ["warmwasser", "L’eau chaude de la douche"]] },
    { id: "ziel", typ: "eins", start: "beides", frage: "Qu’est-ce qui compte le plus pour vous ?",
      optionen: [["zeit", "Plus de temps libre"], ["geld", "Plus d’économies"], ["beides", "Les deux autant"]] }
  ],
  ergebnisTitel: "Votre résultat",
  leer: "Touchez ci-dessus ce qui vous concerne. Les appareils qui vous conviennent apparaissent alors ici, avec ce qu’ils vous font gagner par an.",
  passtEiner: "Cet appareil correspond à vos réponses. Voici ce qu’il vous apporte par an :",
  passen: "Ces {n} appareils correspondent à vos réponses. Voici ce qu’ils vous apportent ensemble par an :",
  auch: "Convient aussi :",
  insKonto: "Ajouter le résultat au compte-temps",
  hinweis: "Estimation avec les valeurs de départ des calculateurs et la taille de votre foyer. Dans le compte-temps, vous choisissez le bon modèle pour chaque appareil et calculez avec vos propres chiffres.",
  faq: [
    { f: "D’où viennent les chiffres ?", a: "Des calculateurs des pages des appareils. Le bilan utilise leurs valeurs de départ et, lorsqu’il existe des moyennes selon la taille du foyer, la valeur pour votre foyer. Sur la page de chaque appareil, vous calculez plus précisément avec vos propres chiffres." },
    { f: "Est-ce que quelque chose est enregistré ?", a: "Vos réponses restent dans votre navigateur et ne sont envoyées nulle part. C’est seulement quand vous ajoutez votre résultat au compte-temps que votre navigateur retient les appareils choisis." },
    { f: "Pourquoi un seul appareil compte-t-il dans le total pour certaines réponses ?", a: "Pour ne pas compter deux fois le même travail. Pour l’aspirateur, par exemple, seul le robot aspirateur laveur compte. L’aspirateur balai sans fil figure en dessous comme autre possibilité." }
  ]
};
