// La richiesta di primo colloquio: tutte le opzioni e tutti i testi, in
// italiano e in inglese. Li usano il modulo a passi (AppointmentRequest), la
// finestra (AppointmentDialog) e la pagina (/primo-colloquio/, /en/first-session/).
//
// Regole che questo file rispetta:
// - nessun dato inventato: orari, durata e costo non sono qui (sono <Todo> nelle
//   pagine finché mancano in src/data/site.ts);
// - le fasce orarie sono solo "mattina / pomeriggio / sera", senza ore;
// - la versione inglese non dice e non lascia intendere che i colloqui si
//   tengano in inglese.
import { typo } from '../lib/typo';
import type { Lang } from '../i18n';

/** I giorni tra cui scegliere, nell'ordine in cui compaiono (stessi id di site.days). */
export const DAY_IDS = ['lun', 'mar', 'mer', 'gio', 'ven', 'sab'] as const;
export type DayId = (typeof DAY_IDS)[number];

/** Dalla risposta "per chi è" al percorso proposto nel passo 3. */
export const PERCORSO_BY_PER: Record<string, string> = {
  me: 'terapia-individuale',
  coppia: 'terapia-di-coppia',
  genitore: 'consulenza-sulla-genitorialita',
  adolescente: 'terapia-con-adolescenti',
};

/** Il testo vigente del Codice Deontologico sul sito del CNOP (letto il 16.12.2026). */
export const CODICE_URL =
  'https://www.psy.it/la-professione-psicologica/codice-deontologico-degli-psicologi-italiani/codice-deontologico-vigente/';

const it = {
  form: {
    title: 'Richiedi un primo colloquio',
    close: 'Chiudi',
    step: (n: number, total: number) => `Passo ${n} di ${total}`,
    next: 'Continua',
    skip: 'Salta',
    back: 'Indietro',
    voice: 'Preferisci parlarne a voce?',
    optional: 'facoltativo',
    needed: 'serve per inviare',
    noscript: {
      text: 'Questo modulo a passi funziona con JavaScript. Puoi chiedere un primo colloquio anche così, come preferisci:',
      call: 'Chiama il',
      whatsapp: 'Scrivi su WhatsApp',
      email: 'Scrivi a',
    },
  },

  who: {
    title: 'Per chi è?',
    options: [
      { id: 'me', label: 'Per me', msg: 'per me' },
      { id: 'coppia', label: 'Per la coppia', msg: 'per la coppia' },
      { id: 'genitore', label: 'Come genitore', msg: 'come genitore' },
      { id: 'adolescente', label: 'Per un/una adolescente', msg: 'per un/una adolescente' },
    ],
  },

  topic: {
    title: 'Di che cosa vorresti parlare?',
    hint: "Non devi spiegare nulla adesso. Scegli l'area che senti più vicina, oppure lascia vuoto.",
    unsure: { id: 'non-so', label: 'Non so ancora / preferisco dirlo a voce', msg: 'preferisco parlarne a voce' },
  },

  path: {
    title: 'Tipo di percorso',
    // Stesse parole della home (pathsNote).
    hint: 'Non sai quale percorso fa per te? Lo capiamo insieme nel primo colloquio.',
    suggested: 'Un percorso è già indicato in base a ciò che hai scelto finora. Puoi cambiarlo.',
    mediation: { id: 'mediazione-familiare', label: 'Mediazione familiare' },
    unsure: { id: 'non-so', label: 'Non so, decidiamo insieme', msg: 'da decidere insieme' },
  },

  when: {
    title: 'Quando ti è più comodo?',
    note: 'È una preferenza, non un appuntamento già fissato: giorno e ora li confermo io quando ti rispondo.',
    hoursLabel: 'Giorni e orari di ricevimento:',
    daysLegend: 'Giorni preferiti',
    days: {
      lun: 'Lunedì',
      mar: 'Martedì',
      mer: 'Mercoledì',
      gio: 'Giovedì',
      ven: 'Venerdì',
      sab: 'Sabato',
    } as Record<DayId, string>,
    daysShort: { lun: 'Lun', mar: 'Mar', mer: 'Mer', gio: 'Gio', ven: 'Ven', sab: 'Sab' } as Record<DayId, string>,
    windowsLegend: 'Fascia oraria',
    windows: [
      { id: 'mattina', label: 'Mattina' },
      { id: 'pomeriggio', label: 'Pomeriggio' },
      { id: 'sera', label: 'Sera' },
    ],
    fromLabel: 'Dalla settimana del…',
    fromHint: 'Se non hai una data in mente, lascia vuoto.',
  },

  contact: {
    title: 'Come preferisci essere ricontattato/a?',
    channels: [
      { id: 'telefono', label: 'Telefono' },
      { id: 'whatsapp', label: 'WhatsApp' },
      { id: 'email', label: 'Email' },
    ],
    hint: 'Il nome e un recapito servono per inviare la richiesta. Li scrivi qui solo per comporre il messaggio.',
    name: 'Il tuo nome',
    phone: 'Il tuo numero di telefono',
    email: 'La tua email',
    errors: {
      name: 'Scrivi il tuo nome.',
      phone: 'Scrivi il numero a cui ricontattarti.',
      email: 'Scrivi la tua email.',
      emailShape: "Controlla l'indirizzo email: sembra incompleto.",
    },
  },

  summary: {
    title: 'Riepilogo',
    lead: 'Controlla con calma. Puoi cambiare ogni risposta.',
    rows: {
      per: 'Per chi',
      area: 'Di che cosa',
      percorso: 'Percorso',
      quando: 'Giorni e fasce',
      da: 'Da quando',
      canale: 'Canale',
      chi: 'Nome e recapito',
    },
    edit: 'Modifica',
    empty: 'Non indicato',
    missingName: 'Manca il nome: serve per inviare',
    missingContact: 'Manca il recapito: serve per inviare',
    missingBoth: 'Mancano il nome e un recapito: servono per inviare',
    fromWeek: 'Dalla settimana di {v}',
    sendWhatsapp: 'Invia con WhatsApp',
    sendEmail: 'Invia per email',
    privacy: 'Privacy',
    ownApp: 'Il messaggio si apre nella tua app, dove puoi ancora cambiarlo: arriva allo studio solo quando premi «Invia» lì. Su WhatsApp parte senza l’area e il percorso che hai indicato: puoi aggiungerli tu, oppure dirli a voce.',
    sent: {
      whatsapp: 'Il messaggio è pronto in WhatsApp: per inviarlo premi «Invia» lì.',
      email: 'Il messaggio è pronto nella tua app di posta: per inviarlo premi «Invia» lì.',
      fallback: 'Se non si è aperto nulla, scrivi direttamente a',
      or: 'oppure chiama il',
    },
  },

  // Il messaggio che parte dall'app di chi scrive. Le righe senza risposta non compaiono.
  message: {
    subject: 'Richiesta di primo colloquio',
    greeting: 'Gentile Dott.ssa Dingi,',
    opening: 'vorrei chiedere un primo colloquio.',
    per: 'Per chi: {v}',
    area: 'Di che cosa vorrei parlare: {v}',
    percorso: 'Percorso: {v}',
    giorni: 'Giorni preferiti: {v}',
    fasce: 'Fascia oraria: {v}',
    da: 'Dalla settimana di {v}',
    contatto: {
      telefono: 'Può ricontattarmi per telefono: {v}',
      whatsapp: 'Può ricontattarmi su WhatsApp: {v}',
      email: 'Può ricontattarmi per email: {v}',
      none: 'Il mio recapito: {v}',
    },
    thanks: 'Grazie,',
  },

  page: {
    title: 'Richiedi un primo colloquio | Dott.ssa Elisa Dingi, Bologna',
    description:
      'Richiedi un primo colloquio con la Dott.ssa Elisa Dingi, psicologa e psicoterapeuta a Bologna: pochi passi, nessun dato salvato dal sito, che cosa aspettarsi.',
    label: 'Primo colloquio',
    h1: 'Un primo colloquio, un passo alla volta',
    lead: 'Qui prepari la tua richiesta in pochi passi e la invii con WhatsApp o per email. Non serve spiegare tutto adesso: bastano poche parole. Se preferisci, puoi chiamare.',
    requestTitle: 'La tua richiesta',
    requestText: 'Sei brevi passi, e puoi saltarli tutti. Per inviare servono solo il tuo nome e un recapito.',
    expectTitle: 'Il primo colloquio: che cosa aspettarsi',
    what: {
      title: 'Che cosa succede',
      // Dalla home ("Come si comincia"), dall'esploratore (inizio) e dall'articolo sul primo colloquio.
      text: [
        'È un incontro di ascolto, non un esame. Ci conosciamo nel mio studio a Bologna e capiamo insieme, con calma, di che cosa hai bisogno.',
        'In genere si parla di che cosa ti ha portato a chiedere aiuto, di qualcosa della tua storia e di che cosa ti aspetti. Non devi preparare un discorso: puoi cominciare da ciò che ti pesa di più.',
        'Alla fine ci accordiamo su come procedere. Chiedere un primo colloquio non è un impegno a proseguire.',
      ],
    },
    duration: { title: 'Quanto dura', text: 'Il primo colloquio dura', unit: 'minuti' },
    cost: {
      title: 'Quanto costa',
      text: 'Il primo colloquio costa',
      // Art. 23 del Codice Deontologico (testo vigente, letto il 16.12.2026).
      note: 'Come prevede il Codice Deontologico degli Psicologi Italiani (art. 23), il compenso si concorda nella fase iniziale del rapporto.',
    },
    confidentiality: {
      title: 'Riservatezza',
      // Artt. 11, 12, 13 e 24 del Codice Deontologico (testo vigente, letto il 16.12.2026).
      text: "Quello che dici resta riservato. Il Codice Deontologico degli Psicologi Italiani stabilisce che lo psicologo è strettamente tenuto al segreto professionale (art. 11). Il Codice prevede alcune eccezioni, come il tuo consenso (art. 12) e gli obblighi di referto o di denuncia (art. 13); i limiti della riservatezza ti vengono spiegati all'inizio (art. 24).",
      sourceLabel: 'Fonte:',
      sourceLink: 'Codice Deontologico degli Psicologi Italiani, testo vigente',
      sourceNote: '(CNOP), letto il 16.12.2026. Una revisione del Codice è in corso.',
    },
    referral: {
      title: 'Serve la richiesta del medico?',
      // Stesse parole delle domande frequenti in home.
      text: 'No. Per un colloquio nel mio studio non serve la richiesta del medico: puoi contattarmi direttamente.',
    },
    comfort: {
      title: 'Se non ti trovi bene',
      // Solo ciò che dice l'articolo sul primo colloquio (art. 18 del Codice Deontologico).
      text: 'Può servire più di un incontro per capire se ti trovi bene, ed è legittimo cambiare professionista. Se qualcosa non ti convince puoi dirlo apertamente: parlarne fa parte del lavoro. Se poi decidi di cambiare, non devi giustificarti. Il Codice Deontologico chiede allo psicologo di rispettare, per quanto possibile, la tua libertà di scegliere il professionista (art. 18).',
    },
    language: { title: '' },
    notEmergency: 'Lo studio non è un servizio di emergenza.',
    urgentLink: 'Numeri per un aiuto urgente',
  },
};

const en: typeof it = {
  form: {
    title: 'Request a first session',
    close: 'Close',
    step: (n: number, total: number) => `Step ${n} of ${total}`,
    next: 'Continue',
    skip: 'Skip',
    back: 'Back',
    voice: 'Would you rather talk it over by phone?',
    optional: 'optional',
    needed: 'needed to send',
    noscript: {
      text: 'This step-by-step form needs JavaScript. You can also ask for a first session directly, whichever way you prefer:',
      call: 'Call',
      whatsapp: 'Write on WhatsApp',
      email: 'Write to',
    },
  },

  who: {
    title: 'Who is it for?',
    options: [
      { id: 'me', label: 'For me', msg: 'myself' },
      { id: 'coppia', label: 'For us as a couple', msg: 'us as a couple' },
      { id: 'genitore', label: 'As a parent', msg: 'me, as a parent' },
      { id: 'adolescente', label: 'For a teenager', msg: 'a teenager' },
    ],
  },

  topic: {
    title: 'What would you like to talk about?',
    hint: 'Nothing has to be explained now. Choose the area that feels closest, or leave this blank.',
    unsure: { id: 'non-so', label: "I don't know yet / I'd rather say it in person", msg: 'I would rather say it in person' },
  },

  path: {
    title: 'Kind of path',
    hint: 'Not sure which path is yours? We work that out together in the first session.',
    suggested: 'A path is already selected from what you have chosen so far. You can change it.',
    mediation: { id: 'mediazione-familiare', label: 'Family mediation' },
    unsure: { id: 'non-so', label: "I'm not sure, let's decide together", msg: 'to be decided together' },
  },

  when: {
    title: 'When suits you best?',
    note: 'This is a preference, not a booked appointment: I confirm the day and time when I reply.',
    hoursLabel: 'Days and hours of the practice:',
    daysLegend: 'Preferred days',
    days: {
      lun: 'Monday',
      mar: 'Tuesday',
      mer: 'Wednesday',
      gio: 'Thursday',
      ven: 'Friday',
      sab: 'Saturday',
    } as Record<DayId, string>,
    daysShort: { lun: 'Mon', mar: 'Tue', mer: 'Wed', gio: 'Thu', ven: 'Fri', sab: 'Sat' } as Record<DayId, string>,
    windowsLegend: 'Time of day',
    windows: [
      { id: 'mattina', label: 'Morning' },
      { id: 'pomeriggio', label: 'Afternoon' },
      { id: 'sera', label: 'Evening' },
    ],
    fromLabel: 'From the week of…',
    fromHint: 'If you have no date in mind, leave it blank.',
  },

  contact: {
    title: 'How would you like to be contacted?',
    channels: [
      { id: 'telefono', label: 'Phone' },
      { id: 'whatsapp', label: 'WhatsApp' },
      { id: 'email', label: 'Email' },
    ],
    hint: 'Your name and one contact detail are needed to send the request. You write them here only to compose the message.',
    name: 'Your name',
    phone: 'Your phone number',
    email: 'Your email address',
    errors: {
      name: 'Please write your name.',
      phone: 'Please write the number to reach you on.',
      email: 'Please write your email address.',
      emailShape: 'Please check the email address: it looks incomplete.',
    },
  },

  summary: {
    title: 'Summary',
    lead: 'Take your time to check. You can change any answer.',
    rows: {
      per: 'For',
      area: 'About',
      percorso: 'Path',
      quando: 'Days and times',
      da: 'From when',
      canale: 'Contact by',
      chi: 'Name and contact',
    },
    edit: 'Edit',
    empty: 'Not given',
    missingName: 'Name missing: needed to send',
    missingContact: 'Contact detail missing: needed to send',
    missingBoth: 'Name and a contact detail missing: needed to send',
    fromWeek: 'From the week of {v}',
    sendWhatsapp: 'Send with WhatsApp',
    sendEmail: 'Send by email',
    privacy: 'Privacy',
    ownApp: 'The message opens in your own app, where you can still change it: it reaches the practice only when you press “Send” there. On WhatsApp it leaves out the area and the therapy you chose: you can add them yourself, or say them in person. The practice works in Italian: if you need another language, ask in your message.',
    sent: {
      whatsapp: 'Your message is ready in WhatsApp: press “Send” there to send it.',
      email: 'Your message is ready in your email app: press “Send” there to send it.',
      fallback: 'If nothing opened, write directly to',
      or: 'or call',
    },
  },

  message: {
    subject: 'Request for a first session',
    greeting: 'Dear Dott.ssa Dingi,',
    opening: 'I would like to ask for a first session.',
    per: 'Who it is for: {v}',
    area: 'I would like to talk about: {v}',
    percorso: 'Path: {v}',
    giorni: 'Preferred days: {v}',
    fasce: 'Time of day: {v}',
    da: 'From the week of {v}',
    contatto: {
      telefono: 'You can reach me by phone: {v}',
      whatsapp: 'You can reach me on WhatsApp: {v}',
      email: 'You can reach me by email: {v}',
      none: 'My contact detail: {v}',
    },
    thanks: 'Thank you,',
  },

  page: {
    title: 'Request a first session | Dott.ssa Elisa Dingi, Bologna',
    description:
      'Request a first session with Dott.ssa Elisa Dingi, psychologist and psychotherapist in Bologna: a few steps, nothing saved by the site, and what to expect.',
    label: 'First session',
    h1: 'A first session, one step at a time',
    lead: 'Here you prepare your request in a few steps and send it with WhatsApp or by email. You do not need to explain everything now: a few words are enough. If you prefer, you can call.',
    requestTitle: 'Your request',
    requestText: 'Six short steps, and you can skip every one. To send it, only your name and one contact detail are needed.',
    expectTitle: 'The first session: what to expect',
    what: {
      title: 'What happens',
      text: [
        'It is a listening meeting, not an exam. We meet in my practice in Bologna and work out together, calmly, what you need.',
        'Usually you talk about what brought you to ask for help, a little about your history and what you hope for. You do not need to prepare a speech: you can start from whatever weighs on you most.',
        'At the end we agree on how to proceed. Asking for a first session is not a commitment to carry on.',
      ],
    },
    duration: { title: 'How long it lasts', text: 'The first session lasts', unit: 'minutes' },
    cost: {
      title: 'What it costs',
      text: 'The first session costs',
      note: 'As the Codice Deontologico degli Psicologi Italiani, the code of ethics of Italian psychologists, requires (art. 23), the fee is agreed at the start of the relationship.',
    },
    confidentiality: {
      title: 'Confidentiality',
      text: 'What you say stays confidential. The Codice Deontologico degli Psicologi Italiani, the code of ethics that binds every psychologist on the Italian register, says that psychologists are strictly bound by professional secrecy (art. 11). The code sets out some exceptions, such as your own consent (art. 12) and legal duties to report (art. 13); the limits of confidentiality are explained to you at the start (art. 24).',
      sourceLabel: 'Source:',
      sourceLink: 'Codice Deontologico degli Psicologi Italiani, text in force',
      sourceNote: '(CNOP, in Italian), read on 16.12.2026. A revision of the code is under way.',
    },
    referral: {
      title: "Do I need a doctor's referral?",
      text: "No. For a session at my practice you do not need a doctor's referral: you can contact me directly.",
    },
    comfort: {
      title: 'If you do not feel comfortable',
      text: 'It can take more than one meeting to decide whether it is a good fit, and it is legitimate to change professional. If something is not working for you, you can say so openly: talking about it is part of the work. If you then decide to change, you do not owe an explanation. The Codice Deontologico asks psychologists to respect, as far as possible, your freedom to choose who you see (art. 18).',
    },
    // Solo nella pagina inglese: la lingua dei colloqui è un dato ancora da fornire.
    language: { title: 'Language of the sessions' },
    notEmergency: 'The practice is not an emergency service.',
    urgentLink: 'Numbers for urgent help',
  },
};

const dict = { it: typo(it), en: typo(en) };

export const appointment = (lang: Lang) => dict[lang];
