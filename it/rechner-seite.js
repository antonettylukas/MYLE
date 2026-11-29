/*
  La panoramica dei calcolatori myle.life/it/rechner («Conviene?»).
  app.js costruisce da solo le schede: per ogni calcolatore la domanda (campo frage in rechner.js) e il risultato con i valori iniziali.
  Questo file contiene solo i testi della pagina. {n} è il numero dei calcolatori.
*/
const RECHNER_SEITE = {
  eyebrow: "Calcolatori",
  titel: "Conviene? Fai i conti",
  einstieg: [
    "Se un apparecchio conviene dipende da come vivi. Per questo quasi ogni consiglio su MYLE ha il suo calcolatore.",
    "Qui trovi tutti i {n} calcolatori in un colpo d’occhio. I numeri sulle schede sono calcolati con i valori iniziali. Nel calcolatore imposti come vivi. Poi vedi quanto tempo e denaro risparmi all’anno e dopo quanti mesi l’acquisto si è ripagato."
  ],
  check: "Check di casa: che cosa fa per me?",
  gruppen: {
    zeit: { kurz: "Risparmia tempo", titel: "Questi apparecchi fanno risparmiare soprattutto tempo", text: "Ordinati per le ore che si sommano in un anno." },
    geld: { kurz: "Risparmia denaro", titel: "Questi apparecchi fanno risparmiare soprattutto denaro", text: "Ordinati per gli euro che si sommano in un anno." },
    muehe: { kurz: "Risparmia fatica", titel: "Questi apparecchi fanno risparmiare soprattutto fatica", text: "In ore ed euro rendono poco. In compenso ti tolgono un lavoro." }
  },
  spartStd: "fa risparmiare circa {n} h all’anno",
  spartGeld: "fa risparmiare circa {geld} all’anno",
  knopf: "Fai i conti",
  hinweis: "Le ore e gli euro sono stime con i valori iniziali dei calcolatori. Con che cosa calcolo è scritto sotto ogni calcolatore.",
  fragen: [
    { f: "Come funzionano i calcolatori?", a: "Ogni calcolatore confronta quanto tempo e denaro ti costa oggi un lavoro con l’impegno quando lo fa l’apparecchio. Per alcuni apparecchi conta anche i costi correnti come la corrente. Con che cosa calcolo è scritto sotto ogni calcolatore." },
    { f: "Per quale famiglia valgono i valori iniziali?", a: "I valori iniziali sono valori tipici. Sotto alcuni cursori ci sono piccoli numeri: la media per famiglie di 1, 2, 3 e 4 o più persone. Toccane uno per usare quel valore." },
    { f: "Quando un apparecchio si è ripagato?", a: "Il calcolatore divide il prezzo d’acquisto per quello che risparmi al mese. Il tempo risparmiato conta solo se imposti quanto vale per te un’ora di tempo libero. Con 0 € conta solo il denaro vero." }
  ]
};
