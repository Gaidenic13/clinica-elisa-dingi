// English version of training and experience. Same facts and order as percorso.ts.
// Italian institution names are kept, with a short gloss where it helps.
import { typo } from '../lib/typo';
import type { Tappa } from './percorso';

export const formazione: Tappa[] = typo([
  {
    when: '1995',
    title: 'Degree in Clinical and Community Psychology',
    text: 'University of Bologna.',
  },
  {
    when: '2002',
    title: 'Specialisation in Psychotherapy',
    text: 'Istituto di Analisi Immaginativa, Cremona.',
  },
  {
    when: '2021',
    title: 'Family mediation expert',
    text: 'Title of “Esperto della Mediazione Familiare” from UNIPEGASO. In the same year, registration in the list of mediators of the Camera di Mediazione Nazionale.',
  },
]);

export const esperienza: Tappa[] = typo([
  {
    when: 'The beginning',
    title: 'Internship and training in the field',
    text: 'Post-graduate internship at the Comunità di Transito of the juvenile detention institute of Bologna. Then training at the family counselling service of the Poliambulatorio Mazzacorati in Bologna, the mental health centre (CSM) of via dello Scalo, and the child and adolescent neuropsychiatry unit (UONPIA) of the Ospedale Maggiore in Bologna.',
  },
  {
    when: 'Since 2001',
    title: 'Private practice',
    text: 'In my own practice.',
  },
  {
    // Two periods at the same court. The non-breaking spaces keep each period
    // together, so the label only wraps between the two.
    when: '2013\u00a0–\u00a02016, since\u00a02026',
    title: 'Honorary judge',
    text: 'At the Juvenile Court of Bologna (Tribunale dei Minori), from 2013 to 2016 and again since January 2026.',
  },
  {
    when: '2015 – 2020',
    title: 'President of the Associazione Includendo',
    text: 'The association ran several projects on school inclusion and on the prevention of bullying and cyberbullying in schools in the Bologna area, in collaboration with the Porto-Saragozza district and with funding from the Fondazione del Monte and the Emilia-Romagna Region.',
  },
  {
    when: '2017 – 2018',
    title: 'Psychologist, expert under art. 80',
    text: 'At the Casa Circondariale (prison) of Ferrara.',
  },
  {
    when: '2021 – 2024',
    title: 'Court-appointed expert (CTU)',
    text: 'Registered in the list of court-appointed experts (Albo dei CTU) of the Court of Bologna from April 2021 to 2024.',
  },
  {
    when: 'Since 2022',
    title: 'Addiction service and mental health centre, Cremona',
    text: 'Freelance work at the addiction service (Ser.D) since September 2022 and at the mental health centre (CPS) of Cremona since September 2023.',
  },
  {
    when: 'Since 2022',
    title: 'Research project “Vivere Meglio” with ENPAP',
    text: 'Freelance collaboration with ENPAP, the national pension and welfare body for psychologists. The project offered about 10,000 citizens with mild to moderate anxiety and depression a free psychological or psychotherapeutic path, following a structured protocol with the scientific advice of the University of Padua.',
  },
  {
    when: '2023 – 2027',
    title: 'University of Bologna, SAP desk',
    text: 'Freelance collaboration with the university’s psychological support service from May 2023 to January 2027.',
  },
  {
    when: '2025 – 2027',
    title: 'Addiction service, Modena',
    text: 'Work at the addiction service (Ser.D) of the Modena local health authority (Azienda USL di Modena), from May 2025 to May 2027.',
  },
  {
    when: 'Today',
    title: 'Honorary judge, juvenile section',
    text: 'At the Court of Appeal of Florence.',
  },
]);
