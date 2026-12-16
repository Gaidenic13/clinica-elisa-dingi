// Una frase per articolo, per le schede: dice che cosa si trova nell'articolo
// senza ripetere il titolo. (La "description" dell'articolo resta quella per i
// motori di ricerca.) Le chiavi sono le "key" degli articoli.
import type { Lang } from '../i18n';
import { typo } from '../lib/typo';

const excerpts: Record<string, Record<Lang, string>> = typo({
  'scegliere-psicologo-bologna': {
    it: 'Che cosa verificare prima del primo appuntamento, quali criteri contano davvero e quali strade esistono in città, pubbliche e private.',
    en: 'What to check before a first appointment, which criteria really matter, and the public and private routes available in the city.',
  },
  'psicologo-psicoterapeuta-psichiatra': {
    it: 'Tre figure diverse per formazione e per ciò che possono fare: chi può fare psicoterapia e chi può prescrivere farmaci.',
    en: 'Three professions that differ in training and in what they may do: who can offer psychotherapy and who can prescribe medication.',
  },
  'primo-colloquio': {
    it: 'Che cosa succede nel primo incontro, che cosa dire, come prepararsi e che cosa fare se non ti trovi a tuo agio.',
    en: 'What happens in a first meeting, what to say, how to prepare, and what to do if it does not feel right.',
  },
  'psicoterapia-psicodinamica': {
    it: 'Come si svolge una seduta, in che cosa è diversa dalla terapia cognitivo-comportamentale, che cosa dice la ricerca e quanto può durare.',
    en: 'How a session works, how it differs from cognitive behavioural therapy, what the research says and how long it can last.',
  },
  ansia: {
    it: 'Come distinguere la preoccupazione di ogni giorno da quella che pesa troppo, i segnali del corpo e che cosa si può fare, da soli e con un aiuto.',
    en: 'How to tell everyday worry from worry that weighs too much, the physical signs, and what can be done alone and with help.',
  },
  'attacchi-di-panico': {
    it: 'Che cosa sono, quanto durano, che cosa fare sul momento e quando parlarne con un medico o con uno psicologo.',
    en: 'What they are, how long they last, what to do in the moment, and when to talk to a doctor or a psychologist.',
  },
  'doc-pensieri-intrusivi': {
    it: 'Che cosa sono ossessioni e compulsioni, quando un pensiero che torna diventa un problema e quali cure sono indicate.',
    en: 'What obsessions and compulsions are, when a recurring thought becomes a problem, and which treatments are recommended.',
  },
  'terapia-di-coppia': {
    it: 'In quali momenti può essere utile, come si svolge una seduta e che cosa fare se il partner non vuole venire.',
    en: 'When it can be useful, how a session works, and what to do if your partner does not want to come.',
  },
  'mediazione-familiare': {
    it: 'A che cosa serve durante una separazione, come si svolge, se è obbligatoria e quando non è la strada adatta.',
    en: 'What it is for during a separation, how it works, whether it is compulsory, and when it is not the right path.',
  },
  'adolescenti-disagio': {
    it: 'Quali segnali osservare, come parlare con un figlio che si chiude e quando rivolgersi a uno psicologo.',
    en: 'Which signs to watch for, how to talk with a teenager who withdraws, and when to turn to a psychologist.',
  },
});

/** La frase della scheda; se manca, la descrizione dell'articolo. */
export const excerptOf = (key: string, lang: Lang, fallback: string) => excerpts[key]?.[lang] ?? fallback;
