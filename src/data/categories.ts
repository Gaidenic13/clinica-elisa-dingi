// Le categorie degli articoli. Ogni categoria ha una pagina propria
// (/blog/categoria/<indirizzo>/ e /en/blog/category/<address>/) che raccoglie
// i suoi articoli. "keys" usa la chiave "key" degli articoli, uguale nelle due lingue.
import type { Lang } from '../i18n';

type Text = Record<Lang, string>;

export interface Category {
  id: string;
  slug: Text;
  name: Text;
  /** Una riga, per elenchi e schede. */
  description: Text;
  /** Il paragrafo d'apertura della pagina della categoria. */
  intro: Text;
  metaTitle: Text;
  metaDescription: Text;
  keys: string[];
  /** Colore di fondo delle copertine (un passo della palette). */
  tint: string;
}

export const categories: Category[] = [
  {
    id: 'orientarsi',
    slug: { it: 'orientarsi', en: 'getting-started' },
    name: { it: 'Orientarsi', en: 'Getting started' },
    description: {
      it: 'A chi rivolgersi, che cosa succede al primo colloquio, come funziona una psicoterapia.',
      en: 'Who to turn to, what happens in a first session, how psychotherapy works.',
    },
    intro: {
      it: 'Prima ancora di iniziare un percorso ci sono domande pratiche: che differenza c’è tra psicologo, psicoterapeuta e psichiatra, come si sceglie un professionista, che cosa aspettarsi dal primo incontro. Questi articoli rispondono a una domanda alla volta e indicano le fonti.',
      en: 'Before starting any kind of therapy there are practical questions: how a psychologist, a psychotherapist and a psychiatrist differ, how to choose a professional, what to expect from a first meeting. These articles answer one question at a time and list their sources.',
    },
    metaTitle: {
      it: 'Orientarsi: scegliere uno psicologo e iniziare | Dott.ssa Elisa Dingi',
      en: 'Getting started with therapy in Bologna | Dott.ssa Elisa Dingi',
    },
    metaDescription: {
      it: 'Articoli per orientarsi: come scegliere uno psicologo a Bologna, differenze tra psicologo, psicoterapeuta e psichiatra, primo colloquio, psicoterapia psicodinamica.',
      en: 'Articles to help you get started: choosing a psychologist in Bologna, psychologist vs psychotherapist vs psychiatrist, the first session, psychodynamic therapy.',
    },
    keys: ['scegliere-psicologo-bologna', 'psicologo-psicoterapeuta-psichiatra', 'primo-colloquio', 'psicoterapia-psicodinamica'],
    tint: '#e2eae0',
  },
  {
    id: 'ansia',
    slug: { it: 'ansia-e-panico', en: 'anxiety-and-panic' },
    name: { it: 'Ansia, panico e ossessioni', en: 'Anxiety, panic and OCD' },
    description: {
      it: 'Riconoscere i segnali, capire quando chiedere aiuto e a chi.',
      en: 'Recognising the signs, and knowing when to ask for help and from whom.',
    },
    intro: {
      it: 'L’ansia, gli attacchi di panico e i pensieri intrusivi sono tra i motivi più frequenti per cui si cerca uno psicologo. Qui trovi che cosa sono, come si distinguono da una preoccupazione normale e quando è il caso di parlarne con un professionista.',
      en: 'Anxiety, panic attacks and intrusive thoughts are among the most common reasons people look for a psychologist. Here you will find what they are, how they differ from ordinary worry, and when it makes sense to talk to a professional.',
    },
    metaTitle: {
      it: 'Ansia, attacchi di panico e DOC: articoli | Dott.ssa Elisa Dingi',
      en: 'Anxiety, panic attacks and OCD: articles | Dott.ssa Elisa Dingi',
    },
    metaDescription: {
      it: 'Articoli con le fonti su ansia, attacchi di panico, disturbo ossessivo-compulsivo e pensieri intrusivi: sintomi, quando chiedere aiuto, a chi rivolgersi a Bologna.',
      en: 'Sourced articles on anxiety, panic attacks, obsessive-compulsive disorder and intrusive thoughts: symptoms, when to seek help, who to turn to in Bologna.',
    },
    keys: ['ansia', 'attacchi-di-panico', 'doc-pensieri-intrusivi'],
    tint: '#efe5d3',
  },
  {
    id: 'relazioni',
    slug: { it: 'coppia-e-famiglia', en: 'couples-and-family' },
    name: { it: 'Coppia e famiglia', en: 'Couples and family' },
    description: {
      it: 'Quando la difficoltà riguarda una relazione: la coppia, una separazione, un figlio adolescente.',
      en: 'When the difficulty is in a relationship: a couple, a separation, a teenage child.',
    },
    intro: {
      it: 'Non tutte le difficoltà riguardano una persona sola. Questi articoli parlano di terapia di coppia, di mediazione familiare e dei segnali di disagio negli adolescenti: che cosa sono, a che cosa servono e quando possono essere utili.',
      en: 'Not every difficulty belongs to one person alone. These articles cover couples therapy, family mediation and signs of distress in teenagers: what they are, what they are for and when they can help.',
    },
    metaTitle: {
      it: 'Coppia e famiglia: articoli | Dott.ssa Elisa Dingi, Bologna',
      en: 'Couples and family: articles | Dott.ssa Elisa Dingi, Bologna',
    },
    metaDescription: {
      it: 'Articoli con le fonti su terapia di coppia, mediazione familiare e segnali di disagio negli adolescenti, a cura dello studio della Dott.ssa Elisa Dingi a Bologna.',
      en: 'Sourced articles on couples therapy, family mediation in Italy and signs of distress in teenagers, from the practice of Dott.ssa Elisa Dingi in Bologna.',
    },
    keys: ['terapia-di-coppia', 'mediazione-familiare', 'adolescenti-disagio'],
    tint: '#f9f5ed',
  },
];

export const categoryOf = (key: string) => categories.find((category) => category.keys.includes(key));

