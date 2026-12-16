// I dati pratici di ogni percorso (pagina "Terapie e supporto"): per chi è,
// come si svolge, frequenza. Più la frase sulla detrazione fiscale, una sola
// per tutta la pagina.
//
// "Per chi è" e "Come si svolge" riprendono SOLO ciò che è già scritto in
// terapie.ts / terapie.en.ts: dove il testo non lo dice, la riga manca (non si
// inventa). La frequenza arriva dal sito precedente: "In genere le sedute
// sono settimanali. Per le terapie di coppia la frequenza è di solito ogni due
// settimane".
//
// Durata della seduta, sedute online e onorario non sono qui: arrivano da
// src/data/site.ts (sessionMinutes, online, fee) e, finché sono vuoti, nel
// sito compaiono come [DA COMPLETARE: …].

import { typo } from '../lib/typo';
import type { Lang } from '../i18n';
import type { Tint } from './aree';

export interface TherapyDetail {
  /** Per chi è. */
  who?: string;
  /** Come si svolge. */
  how?: string;
  frequency: 'weekly' | 'fortnightly';
}

// Le tinte che esistono come classi (tint-…): le stesse delle aree. Un
// percorso mostra il suo segno colorato solo se la tinta indicata in
// terapie.ts è una di queste.
export const knownTints: Tint[] = ['sage', 'mist', 'blush', 'sand', 'lichen', 'sky'];

const it = {
  factsLabel: 'In pratica',
  labels: {
    who: 'Per chi è',
    how: 'Come si svolge',
    length: 'Durata della seduta',
    frequency: 'Frequenza',
    where: 'Dove',
    fee: 'Onorario',
  },
  frequency: {
    weekly: 'In genere settimanale',
    fortnightly: 'Di solito ogni due settimane',
  },
  minutes: 'minuti',
  inStudio: 'In studio a Bologna',
  online: 'Online',
  details: {
    'terapia-individuale': {
      who: 'Per chiunque viva situazioni di disagio emotivo o psicologico, anche senza una diagnosi specifica.',
      frequency: 'weekly',
    },
    'terapia-di-coppia': {
      who: 'Per i partner che desiderano comprendere e migliorare le dinamiche della relazione e il dialogo, e rafforzare il legame affettivo. Non solo nelle crisi profonde.',
      frequency: 'fortnightly',
    },
    'consulenza-sulla-genitorialita': {
      who: "Per madri e padri, nei momenti di dubbio o di fatica: i primi anni di vita di un figlio, l'adolescenza, una separazione, un cambiamento in famiglia.",
      frequency: 'weekly',
    },
    'terapia-con-adolescenti': {
      who: 'Per ragazze e ragazzi che vivono ansia, difficoltà a scuola o con i coetanei, isolamento, conflitti in famiglia.',
      how: 'In uno spazio riservato. Quando è utile, il percorso prevede anche momenti di confronto con i genitori.',
      frequency: 'weekly',
    },
    dipendenze: {
      who: "Per chi usa una sostanza o attiva un comportamento problematico, come il gaming o il gioco d'azzardo patologico.",
      how: "All'inizio si lavora per riconoscere il motivo dell'uso o del comportamento e per capire come gestire le situazioni che vi portano, attraverso l'analisi della storia personale e degli obiettivi terapeutici.",
      frequency: 'weekly',
    },
  } as Record<string, TherapyDetail>,

  // Detrazione fiscale. Verificata il 16.12.2026 sul documento dell'Agenzia
  // delle Entrate indicato in taxSource: art. 15, comma 1, lett. c) del TUIR
  // (19% delle spese sanitarie oltre 129,11 euro); prestazioni di psicologi e
  // psicoterapeuti per finalità terapeutiche detraibili senza prescrizione
  // medica (circolare 20/E del 18.05.2011, risposta 5.15); dal 2020 pagamento
  // tracciabile (legge di bilancio 2020, art. 1, commi 679 e 680); ricevuta
  // fiscale o fattura del professionista. Le regole cambiano: ricontrollare
  // ogni anno e aggiornare data e collegamento.
  tax: {
    title: 'Detrazione fiscale',
    text: "Le sedute con uno psicologo o uno psicoterapeuta, quando hanno finalità terapeutica, sono spese sanitarie: nella dichiarazione dei redditi è possibile detrarre dall'IRPEF il 19% delle spese sanitarie dell'anno, per la parte che supera 129,11 euro, senza prescrizione medica. Servono la fattura e un pagamento tracciabile, per esempio bonifico o carta.",
    sourceLabel: 'Fonte',
    sourceName: 'Agenzia delle Entrate, «Tutte le agevolazioni della dichiarazione 2026. Spese sanitarie»',
    sourceNote: '(PDF). Letta il 16 dicembre 2026: le regole fiscali possono cambiare.',
  },
};

const en: typeof it = {
  factsLabel: 'In practice',
  labels: {
    who: 'Who it is for',
    how: 'How it works',
    length: 'Session length',
    frequency: 'Frequency',
    where: 'Where',
    fee: 'Fee',
  },
  frequency: {
    weekly: 'Usually weekly',
    fortnightly: 'Usually every two weeks',
  },
  minutes: 'minutes',
  inStudio: 'At the practice in Bologna',
  online: 'Online',
  details: {
    'terapia-individuale': {
      who: 'Anyone living through emotional or psychological distress, even without a specific diagnosis.',
      frequency: 'weekly',
    },
    'terapia-di-coppia': {
      who: 'Partners who wish to understand and improve the dynamics of their relationship and their dialogue, and to strengthen their bond. Not only in deep crises.',
      frequency: 'fortnightly',
    },
    'consulenza-sulla-genitorialita': {
      who: "Mothers and fathers, in moments of doubt or strain: a child's first years, adolescence, a separation, a change in the family.",
      frequency: 'weekly',
    },
    'terapia-con-adolescenti': {
      who: 'Teenagers living with anxiety, difficulties at school or with peers, isolation, conflict in the family.',
      how: 'In a confidential space. When it is useful, the path also includes moments with the parents.',
      frequency: 'weekly',
    },
    dipendenze: {
      who: 'Anyone who uses a substance or engages in a problematic behaviour, such as gaming or pathological gambling.',
      how: 'At the start the work is to recognise why the substance is used or the behaviour takes place, and how to manage the situations that lead to it, through the analysis of personal history and of the therapeutic goals.',
      frequency: 'weekly',
    },
  } as Record<string, TherapyDetail>,

  tax: {
    title: 'Tax deduction in Italy',
    text: 'In Italy, sessions with a psychologist or psychotherapist that have a therapeutic purpose count as health expenses: in the Italian tax return, 19% of the year’s health expenses above 129.11 euros can be deducted from income tax (IRPEF), with no need for a doctor’s prescription. You need the invoice and a traceable payment, for example a bank transfer or a card.',
    sourceLabel: 'Source',
    sourceName: 'Agenzia delle Entrate (the Italian revenue agency), “Tutte le agevolazioni della dichiarazione 2026. Spese sanitarie”',
    sourceNote: '(PDF, in Italian). Read on 16 December 2026: tax rules can change.',
  },
};

const dict = { it: typo(it), en: typo(en) };

export const therapyDetails = (lang: Lang) => dict[lang];

// Che cosa manca, per <Todo what="…">: resta in italiano in entrambe le lingue.
export const therapyTodo = {
  length: 'durata di una seduta, in minuti',
  online: 'sedute online: sì, no o a quali condizioni',
  fee: 'onorario di una seduta',
};

// Agenzia delle Entrate, "Tutte le agevolazioni della dichiarazione 2026 -
// Spese sanitarie" (ultima modifica del file: 26.06.2026). Aperto e letto il
// 16.12.2026.
export const taxSourceUrl =
  'https://www.agenziaentrate.gov.it/portale/documents/20143/10186910/Spese_sanitarie.pdf/13188590-40b3-8e92-c766-bbc1f24e1ba7';
