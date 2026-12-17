// Testi aggiunti con le categorie degli articoli, la pagina contatti, il
// piè di pagina esteso e i "prossimi passi" in fondo alle pagine.
import { typo } from '../lib/typo';
import type { Lang } from './index';

const it = {
  blog: {
    all: 'Tutti',
    filterLabel: 'Articoli per categoria',
    featured: 'Da dove partire',
    readFeatured: 'Leggi l’articolo',
    latest: 'Gli altri articoli',
    categoriesTitle: 'Le categorie',
    openCategory: 'Apri la categoria',
    backToAll: 'Tutti gli articoli',
    categoryLabel: 'Categoria',
    count: (n: number) => (n === 1 ? '1 articolo' : `${n} articoli`),
    inCategory: 'Nella stessa categoria',
    moreIn: 'Tutti gli articoli di questa categoria',
    read: 'Leggi',
    homeTitle: 'Articoli',
    homeLead: 'Risposte chiare alle domande più frequenti, con le fonti.',
    homeAll: 'Tutti gli articoli',
  },
  next: {
    title: 'Continua da qui',
    about: { label: 'Mi presento', text: 'Formazione, esperienza e modo di lavorare.' },
    therapies: { label: 'Terapie e supporto', text: 'I percorsi proposti, uno per uno.' },
    blog: { label: 'Articoli', text: 'Risposte chiare alle domande più frequenti, con le fonti.' },
    explorer: { label: 'Da dove vuoi cominciare?', text: 'Parti da ciò che senti più vicino, un passo alla volta.' },
    contact: { label: 'Contatti', text: 'Telefono, WhatsApp o email per un primo colloquio.' },
    home: { label: 'Home', text: 'Lo studio, le aree di intervento e le domande frequenti.' },
  },
  spotlight: {
    voice: 'Da più di 25 anni accompagno persone, coppie e famiglie in uno spazio di ascolto autentico.',
  },
  paths: {
    all: 'Tutti i percorsi, uno per uno',
  },
  faq: {
    note: 'Non trovi la tua domanda? Puoi farmela direttamente.',
    link: 'Scrivimi o chiamami',
  },
  contactPage: {
    title: 'Contatti | Dott.ssa Elisa Dingi, psicologa a Bologna',
    description:
      'Contatti dello studio della Dott.ssa Elisa Dingi, psicologa e psicoterapeuta a Bologna: telefono, WhatsApp, email e indirizzo in Via Valdossola 20, zona Saragozza.',
    label: 'Contatti',
    h1: 'Scrivimi o chiamami',
    lead: 'Il primo passo è un breve contatto: per telefono, su WhatsApp o per email. Ci accordiamo per un primo colloquio nel mio studio a Bologna.',
    detailsTitle: 'I recapiti',
    notesTitle: 'Prima di scrivere',
    notes: [
      { title: 'Bastano poche parole', text: 'Non serve spiegare tutto nel primo messaggio. Dei dettagli parliamo, se vorrai, di persona e in modo riservato.' },
      { title: 'Non serve la richiesta del medico', text: 'Per un colloquio nel mio studio puoi contattarmi direttamente.' },
      { title: 'Non è un servizio di emergenza', text: 'Se tu o un’altra persona siete in pericolo immediato, chiama il 112 o vai al pronto soccorso più vicino.' },
    ],
    urgentLink: 'Numeri per un aiuto urgente',
  },
  form: {
    done: 'Se la tua app di posta si è aperta, il messaggio è pronto: per inviarlo premi «Invia» lì.',
    fallback: 'Se non si è aperto nulla, scrivi direttamente a',
    or: 'oppure chiama il',
  },
  footer: {
    info: 'Informazioni',
    cookies: 'Cookie',
    legal: 'Note legali',
    accessibility: 'Accessibilità',
    privacy: 'Privacy',
    urgent: 'Aiuto urgente',
    urgentNote: 'Questo studio non è un servizio di emergenza. In caso di pericolo immediato chiama il 112.',
    urgentLink: 'Numeri utili',
    readAlso: 'Altri documenti',
    updated: 'Aggiornato il',
    onThisPage: 'In questa pagina',
  },
  notFound: {
    pagesTitle: 'Pagine principali',
    english: 'Looking for the English site?',
    englishLink: 'Go to the English home page',
  },
};

const en: typeof it = {
  blog: {
    all: 'All',
    filterLabel: 'Articles by category',
    featured: 'Where to start',
    readFeatured: 'Read the article',
    latest: 'More articles',
    categoriesTitle: 'Categories',
    openCategory: 'Open the category',
    backToAll: 'All articles',
    categoryLabel: 'Category',
    count: (n: number) => (n === 1 ? '1 article' : `${n} articles`),
    inCategory: 'In the same category',
    moreIn: 'All articles in this category',
    read: 'Read',
    homeTitle: 'Articles',
    homeLead: 'Clear answers to common questions, with their sources.',
    homeAll: 'All articles',
  },
  next: {
    title: 'Continue from here',
    about: { label: 'About', text: 'Training, experience and way of working.' },
    therapies: { label: 'Therapies', text: 'The kinds of therapy offered, one by one.' },
    blog: { label: 'Articles', text: 'Clear answers to common questions, with their sources.' },
    explorer: { label: 'Where would you like to begin?', text: 'Start from what feels closest, one step at a time.' },
    contact: { label: 'Contact', text: 'Phone, WhatsApp or email to arrange a first session.' },
    home: { label: 'Home', text: 'The practice, the areas of help and common questions.' },
  },
  spotlight: {
    voice: 'For more than 25 years I have worked with individuals, couples and families in Bologna.',
  },
  paths: {
    all: 'All the paths, one by one',
  },
  faq: {
    note: 'Can’t find your question? You can ask me directly.',
    link: 'Write to me or call',
  },
  contactPage: {
    title: 'Contact | Dott.ssa Elisa Dingi, psychologist in Bologna',
    description:
      'Contact Dott.ssa Elisa Dingi, psychologist and psychotherapist in Bologna: phone, WhatsApp, email and address at Via Valdossola 20, Saragozza area.',
    label: 'Contact',
    h1: 'Write to me or call',
    lead: 'The first step is to get in touch: by phone, on WhatsApp or by email. We then arrange a first session at my practice in Bologna. The practice works in Italian: if you need another language, ask when you write.',
    detailsTitle: 'Contact details',
    notesTitle: 'Before you write',
    notes: [
      { title: 'A few words are enough', text: 'There is no need to explain everything in a first message. We can talk about the details in person and in confidence, if you wish.' },
      { title: 'No doctor’s referral needed', text: 'For a session at my practice you can contact me directly.' },
      { title: 'This is not an emergency service', text: 'If you or someone else is in immediate danger, call 112 or go to the nearest emergency department.' },
    ],
    urgentLink: 'Numbers for urgent help',
  },
  form: {
    done: 'If your email app opened, the message is ready: press “Send” there to send it.',
    fallback: 'If nothing opened, write directly to',
    or: 'or call',
  },
  footer: {
    info: 'Information',
    cookies: 'Cookies',
    legal: 'Legal notice',
    accessibility: 'Accessibility',
    privacy: 'Privacy',
    urgent: 'Urgent help',
    urgentNote: 'This practice is not an emergency service. If you are in immediate danger, call 112.',
    urgentLink: 'Useful numbers',
    readAlso: 'Other documents',
    updated: 'Updated on',
    onThisPage: 'On this page',
  },
  notFound: {
    pagesTitle: 'Main pages',
    english: 'Looking for the English site?',
    englishLink: 'Go to the English home page',
  },
};

const dict = { it: typo(it), en: typo(en) };

export const more = (lang: Lang) => dict[lang];
