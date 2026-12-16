// Percorsi terapeutici (pagina "Terapie e supporto").
// I testi con bozza: false arrivano dal sito precedente.
// I testi con bozza: true sono BOZZE da far rileggere alla Dott.ssa Dingi:
// sul vecchio sito queste sezioni avevano solo il titolo.

import type { Tint } from './aree';
import { typo } from '../lib/typo';

export interface Terapia {
  id: string;
  title: string;
  summary: string;
  tint: Tint;
  bozza: boolean;
  paragraphs: string[];
  detail?: { title: string; paragraphs: string[] };
}

export const terapie: Terapia[] = typo([
  {
    id: 'terapia-individuale',
    title: 'Terapia individuale',
    summary: 'Uno spazio tutto per te, per comprendere emozioni, pensieri e comportamenti che fanno soffrire.',
    tint: 'mist',
    bozza: false,
    paragraphs: [
      'La psicoterapia individuale è un trattamento psicologico che si concentra sul singolo paziente, aiutandolo a comprendere e gestire emozioni, pensieri e comportamenti che generano disagio o sofferenza psicologica. Questo percorso mira a ristabilire un equilibrio psichico favorendo la consapevolezza di sé e lo sviluppo di strategie funzionali per affrontare conflitti e difficoltà quotidiane.',
      'È indicata per chiunque viva situazioni di disagio emotivo o psicologico, anche senza una diagnosi specifica. Tra i principali motivi di ricorso vi sono ansia, depressione, attacchi di panico, stress, disturbi alimentari, dipendenze, insonnia, fobie, traumi e difficoltà relazionali. Può essere utile anche per affrontare cambiamenti di vita, lutti, problemi lavorativi o conflitti.',
    ],
  },
  {
    id: 'terapia-di-coppia',
    title: 'Terapia di coppia',
    summary: 'Per ritrovare il dialogo, comprendere le dinamiche che fanno male e rafforzare il legame.',
    tint: 'blush',
    bozza: false,
    paragraphs: [
      "La psicoterapia di coppia è un intervento psicologico rivolto ai partner che desiderano comprendere e migliorare le dinamiche relazionali disfunzionali, il dialogo e rafforzare il legame affettivo. Non è utile solo nelle crisi profonde, ma anche per prevenire l'escalation dei problemi e favorire una relazione più consapevole.",
    ],
    detail: {
      title: 'Crisi di coppia',
      paragraphs: [
        "Molte delle principali difficoltà relazionali derivano spesso da una cattiva comunicazione nel rapporto. La qualità della comunicazione può influenzare positivamente o negativamente le emozioni, i vissuti e gli stati d'animo. Può incidere anche sui nostri comportamenti e sul modo di interagire con l'altro e, a lungo andare, può creare situazioni spiacevoli, ferire i sentimenti dell'altro, compromettere l'equilibrio della relazione e portare a una possibile interruzione.",
        "Una crisi di coppia può insorgere se si verifica una mancanza nell'area dell'intimità, se manca il senso di appartenenza o di sicurezza che è alla base di una relazione sentimentale, o se il rapporto non consente più ai partner di sentirsi compresi e di soddisfare i propri bisogni all'interno della coppia. È così che le persone non riescono più a svilupparsi e a crescere all'interno della relazione, ma ne restano bloccate.",
        "Se manca il senso di appartenenza e di sicurezza alla base della relazione di coppia, dopo un po' ci si perde, ci si allontana.",
      ],
    },
  },
  {
    id: 'consulenza-sulla-genitorialita',
    title: 'Consulenza sulla genitorialità',
    summary: 'Un sostegno per madri e padri nei momenti di dubbio, di fatica o di cambiamento.',
    tint: 'lichen',
    bozza: true,
    paragraphs: [
      "La consulenza sulla genitorialità offre a madri e padri uno spazio per fermarsi e riflettere sul proprio ruolo. Può essere utile nei momenti di dubbio o di fatica: i primi anni di vita di un figlio, l'adolescenza, una separazione, un cambiamento in famiglia.",
      "L'obiettivo non è dare ricette, ma sostenere le risorse che ogni genitore già possiede e migliorare la comunicazione in famiglia.",
    ],
  },
  {
    id: 'terapia-con-adolescenti',
    title: 'Terapia con adolescenti',
    summary: 'Uno spazio riservato in cui ragazze e ragazzi possono dire ciò che provano.',
    tint: 'sky',
    bozza: true,
    paragraphs: [
      "L'adolescenza è un periodo di grandi cambiamenti, in cui può essere difficile capire e farsi capire. La terapia offre a ragazze e ragazzi uno spazio riservato in cui esprimere ciò che provano: ansia, difficoltà a scuola o con i coetanei, isolamento, conflitti in famiglia.",
      'Quando è utile, il percorso prevede anche momenti di confronto con i genitori.',
    ],
  },
  {
    id: 'dipendenze',
    title: 'Dipendenze',
    summary: 'Un lavoro senza giudizio per capire che cosa c’è dietro una sostanza o un comportamento.',
    tint: 'sand',
    bozza: false,
    paragraphs: [
      "La psicoterapia richiede la formazione di una solida alleanza terapeutica e la comprensione profonda del caso da parte del professionista, senza alcun tipo di giudizio, unitamente all'accettazione di qualsiasi cosa emerga all'interno delle sedute di terapia.",
      "Inizialmente è importante aiutare i pazienti a riconoscere il motivo per cui utilizzano un determinato tipo di droga o attivano un comportamento problematico (gaming, gioco d'azzardo patologico, ecc.) e stabilire quali potrebbero essere le azioni per imparare a gestire le situazioni che portano a usare la sostanza.",
      "Tutti questi elementi possono essere indagati attraverso l'analisi della storia personale del paziente, che l'ha portato a sviluppare una o più dipendenze, e degli obiettivi terapeutici che egli si prefigge.",
    ],
  },
]);
