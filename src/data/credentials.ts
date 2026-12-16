// Titoli e iscrizioni: i dati della linea del tempo (CredentialTimeline.astro)
// e dei dati strutturati (src/lib/seo.ts).
//
// I fatti sono gli stessi di percorso.ts / percorso.en.ts, che restano l'unica
// fonte per formazione e carriera: qui sono solo ordinati per anno e ridotti
// all'essenziale. Non aggiungere nulla che non sia scritto lì.
//
// Ciò che manca (numero di iscrizione all'Albo, lingue, altra formazione) non
// si inventa: nel sito compare come [DA COMPLETARE: …] finché in site.ts il
// dato resta vuoto.

import { typo } from '../lib/typo';
import type { Lang } from '../i18n';
import { formazione as formazioneIt } from './percorso';
import { formazione as formazioneEn } from './percorso.en';

export interface Credential {
  id: 'laurea' | 'libera-professione' | 'specializzazione' | 'mediazione-familiare';
  /** L'anno, come numero: è anche il testo che si legge senza JavaScript. */
  year: number;
  /** Etichetta breve accanto all'anno. */
  badge: string;
  title: string;
  /** Dove: università o istituto. */
  place?: string;
  /** Una riga in più, in piccolo (solo nella versione completa). */
  detail?: string;
  /**
   * Per i dati strutturati (EducationalOccupationalCredential). Manca per la
   * libera professione, che non è un titolo. Solo ciò che percorso.ts dice.
   */
  schema?: {
    category: string;
    level?: string;
    issuer: { type: 'CollegeOrUniversity' | 'EducationalOrganization'; name: string };
  };
}

// La riga sulla mediazione familiare arriva tale e quale da percorso.ts.
const mediazione = (items: typeof formazioneIt) => items.find((item) => item.when === '2021')?.text;

const it = {
  title: 'Formazione e titoli',
  // Il numero della riga "25+ anni di esperienza": è vero perché esercita dal
  // 2001. Il testo accanto arriva da ui(lang).years.
  stat: '25+',
  items: [
    {
      id: 'laurea',
      year: 1995,
      badge: 'Laurea',
      title: 'Laurea in Psicologia Clinica e di Comunità',
      place: 'Università di Bologna',
      schema: {
        category: 'degree',
        level: 'Laurea',
        issuer: { type: 'CollegeOrUniversity', name: 'Università di Bologna' },
      },
    },
    {
      id: 'libera-professione',
      year: 2001,
      badge: 'Libera professione',
      title: 'Libera professione nel proprio studio privato',
    },
    {
      id: 'specializzazione',
      year: 2002,
      badge: 'Specializzazione',
      title: 'Specializzazione in Psicoterapia',
      place: 'Istituto di Analisi Immaginativa, Cremona',
      schema: {
        category: 'specialization',
        issuer: { type: 'EducationalOrganization', name: 'Istituto di Analisi Immaginativa, Cremona' },
      },
    },
    {
      id: 'mediazione-familiare',
      year: 2021,
      badge: 'Mediazione familiare',
      title: 'Esperto della Mediazione Familiare',
      detail: mediazione(formazioneIt),
      schema: {
        category: 'professional title',
        issuer: { type: 'EducationalOrganization', name: 'UNIPEGASO' },
      },
    },
  ] as Credential[],
  albo: {
    label: 'Albo',
    // Il testo è sempre seguito dal numero (o dal suo segnaposto): senza
    // numero la riga non compare.
    text: "Iscrizione all'Albo degli Psicologi dell'Emilia-Romagna n.",
    verify: "Verifica sull'Albo",
    verifyHint: "si apre il sito dell'Ordine degli Psicologi dell'Emilia-Romagna",
  },
  approach: { label: 'Approccio', value: 'Psicodinamico' },
  // Le lingue arrivano da site.languages.
  languages: { label: 'Lingue' },
  // Altra formazione: quando la titolare la indica, va scritta qui (value), in
  // italiano e in inglese. Finché resta vuota compare il segnaposto.
  other: { label: 'Altra formazione', value: '' },
};

const en: typeof it = {
  title: 'Training and qualifications',
  stat: '25+',
  items: [
    {
      id: 'laurea',
      year: 1995,
      badge: 'Degree',
      title: 'Degree in Clinical and Community Psychology',
      place: 'University of Bologna',
      schema: {
        category: 'degree',
        level: 'Laurea (Italian university degree)',
        issuer: { type: 'CollegeOrUniversity', name: 'Università di Bologna' },
      },
    },
    {
      id: 'libera-professione',
      year: 2001,
      badge: 'Private practice',
      title: 'Self-employed, in her own private practice',
    },
    {
      id: 'specializzazione',
      year: 2002,
      badge: 'Specialisation',
      title: 'Specialisation in Psychotherapy',
      place: 'Istituto di Analisi Immaginativa, Cremona',
      schema: {
        category: 'specialization',
        issuer: { type: 'EducationalOrganization', name: 'Istituto di Analisi Immaginativa, Cremona' },
      },
    },
    {
      id: 'mediazione-familiare',
      year: 2021,
      badge: 'Family mediation',
      title: 'Family mediation expert',
      detail: mediazione(formazioneEn),
      schema: {
        category: 'professional title',
        issuer: { type: 'EducationalOrganization', name: 'UNIPEGASO' },
      },
    },
  ] as Credential[],
  albo: {
    label: 'Register',
    text: "Registered with the Albo degli Psicologi dell'Emilia-Romagna (the regional register of psychologists), no.",
    verify: 'Check the register',
    verifyHint: "opens the website of the Ordine degli Psicologi dell'Emilia-Romagna, in Italian",
  },
  approach: { label: 'Approach', value: 'Psychodynamic' },
  languages: { label: 'Languages' },
  other: { label: 'Other training', value: '' },
};

const dict = { it: typo(it), en: typo(en) };

export const credentials = (lang: Lang) => dict[lang];

// Che cosa manca, per <Todo what="…">: resta in italiano in entrambe le lingue
// (è una nota per la titolare).
export const credentialTodo = {
  albo: "numero di iscrizione all'Albo degli Psicologi dell'Emilia-Romagna",
  languages: 'lingue in cui riceve',
  other: 'eventuale altra formazione da indicare',
};

// La ricerca pubblica degli iscritti sul sito dell'Ordine degli Psicologi
// dell'Emilia-Romagna ("Ricerca iscritte e iscritti"). Indirizzo aperto e
// verificato il 16.12.2026. Che l'Ordine di iscrizione sia quello
// dell'Emilia-Romagna va confermato dalla titolare insieme al numero.
export const alboRegisterUrl = 'https://www.ordinepsicologier.it/it/albo';
