// Formazione ed esperienza (pagina "Mi presento").
// Tutti i fatti arrivano dal testo del sito precedente, riorganizzati per anno.

import { typo } from '../lib/typo';

export interface Tappa {
  when: string;
  title: string;
  text?: string;
}

export const formazione: Tappa[] = typo([
  {
    when: '1995',
    title: 'Laurea in Psicologia Clinica e di Comunità',
    text: 'Università di Bologna.',
  },
  {
    when: '2002',
    title: 'Specializzazione in Psicoterapia',
    text: 'Istituto di Analisi Immaginativa di Cremona.',
  },
  {
    when: '2021',
    title: 'Esperto della Mediazione Familiare',
    text: "Titolo conseguito presso l'Istituto UNIPEGASO. Nello stesso anno, iscrizione all'elenco dei Mediatori della Camera di Mediazione Nazionale.",
  },
]);

export const esperienza: Tappa[] = typo([
  {
    when: 'Gli inizi',
    title: 'Tirocinio e formazione sul campo',
    text: "Tirocinio post lauream presso la Comunità di Transito dell'Istituto Penitenziario Minorile di Bologna. Successivamente, formazione presso il Consultorio Familiare del Poliambulatorio Mazzacorati di Bologna, il CSM di via dello Scalo e l'UONPIA dell'Ospedale Maggiore di Bologna.",
  },
  {
    when: 'Dal 2001',
    title: 'Libera professione',
    text: 'Nel mio studio privato e presso il Poliambulatorio Cavour di Sasso Marconi (Bologna).',
  },
  {
    when: '2013 – 2016',
    title: 'Giudice Onorario',
    text: 'Presso il Tribunale dei Minori di Bologna.',
  },
  {
    when: '2015 – 2020',
    title: "Presidente dell'Associazione Includendo",
    text: "L'associazione ha realizzato diversi progetti sull'inclusione scolastica e sulla prevenzione del bullismo e del cyberbullismo presso scuole del territorio bolognese, in collaborazione con il Quartiere Porto-Saragozza e con il finanziamento della Fondazione del Monte e della Regione Emilia-Romagna.",
  },
  {
    when: '2017 – 2018',
    title: 'Psicologa, Esperto ex art. 80',
    text: 'Presso la Casa Circondariale di Ferrara.',
  },
  {
    when: 'Dal 2021',
    title: 'Consulente Tecnico d’Ufficio (CTU)',
    text: "Iscritta all'Albo dei CTU del Tribunale di Bologna dall'aprile 2021.",
  },
  {
    when: 'Dal 2022',
    title: 'Ser.D e CPS di Cremona',
    text: 'Attività libero professionale presso il Ser.D da settembre 2022 e presso il CPS di Cremona da settembre 2023.',
  },
  {
    when: 'Dal 2022',
    title: 'Progetto di ricerca “Vivere Meglio” con ENPAP',
    text: "Collaborazione come libera professionista con l'ENPAP (Ente Nazionale di Previdenza ed Assistenza per gli Psicologi). Il progetto ha offerto a circa 10.000 cittadini con disturbi di ansia e depressione lieve e moderata un percorso psicologico o psicoterapeutico gratuito, secondo un protocollo strutturato con la consulenza scientifica dell'Università di Padova.",
  },
  {
    when: 'Dal 2023',
    title: 'Università di Bologna, sportello SAP',
    text: 'Collaborazione come libera professionista da maggio 2023.',
  },
  {
    when: 'Oggi',
    title: 'Giudice Onorario, sezione minorile',
    text: "Presso la Corte d'Appello di Firenze.",
  },
]);
