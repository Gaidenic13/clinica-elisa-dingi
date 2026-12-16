// Tutti i testi italiani dell'interfaccia e delle pagine.
// Le parti scritte dalla Dott.ssa Dingi (approccio, terapie, percorso) arrivano
// dal suo sito precedente. Il resto è scritto per questo sito e va riletto da lei.
import { typo } from '../lib/typo';

export const it = typo({
  role: 'Psicologa e psicoterapeuta',
  roleLong: 'psicologa e psicoterapeuta a Bologna',
  area: 'zona Saragozza',

  nav: {
    home: 'Home',
    about: 'Mi presento',
    therapies: 'Terapie e supporto',
    blog: 'Articoli',
    contact: 'Contatti',
    cta: 'Avvia il tuo percorso',
    menu: 'Menu',
    skip: 'Vai al contenuto',
    main: 'Principale',
    switchTo: 'English',
    switchLabel: 'Read this page in English',
  },

  footer: {
    studio: 'Studio',
    contacts: 'Contatti',
    site: 'Sito',
    map: 'Apri la mappa',
    privacy: 'Privacy e cookie',
    rights: 'Tutti i diritti riservati.',
    country: 'Italia',
  },

  portrait: {
    alt: 'Ritratto della Dott.ssa Elisa Dingi',
    caption: 'Dott.ssa Elisa Dingi, psicologa e psicoterapeuta',
  },

  home: {
    title: 'Psicologa e psicoterapeuta a Bologna | Dott.ssa Elisa Dingi',
    description:
      'Dott.ssa Elisa Dingi, psicologa e psicoterapeuta a Bologna, zona Saragozza. Psicoterapia individuale, di coppia e con adolescenti, approccio psicodinamico.',
    label: 'Psicologa e psicoterapeuta a Bologna',
    h1: 'Uno spazio di ascolto <em>autentico</em>, a Bologna.',
    lead: 'Sono la Dott.ssa Elisa Dingi, psicologa e psicoterapeuta. Nel mio studio a Bologna, in zona Saragozza, accompagno adulti, coppie, genitori e adolescenti con un approccio psicodinamico. Insieme, esploreremo il tuo percorso personale con empatia e professionalità.',
    cta: 'Avvia il tuo percorso',
    ctaSecondary: 'Da dove cominciare',
    note: 'Esperta da più di 25 anni',
    quoteLabel: 'Citazione',
    quote: "Anche nell'ultimo istante della nostra vita abbiamo la possibilità di cambiare il nostro destino.",
    quoteCredit: 'Foto: Jonny Gios / Unsplash',

    explorerTitle: 'Da dove vuoi cominciare?',

    approachTitle: 'Approccio terapeutico',
    approachLead:
      "L'approccio psicodinamico prevede, accanto al trattamento dei sintomi, un intervento più ampio finalizzato allo sviluppo delle risorse personali.",
    approachText: [
      "L'essenza della psicoterapia psicodinamica consiste nell'esplorazione dei diversi aspetti del Sé che non sono completamente conosciuti dal paziente e delle conseguenze comportamentali che ne derivano, in special modo nelle relazioni affettive e negli eventuali sintomi psicopatologici.",
      'Attraverso la relazione terapeutica il paziente può riconoscere e comprendere i propri schemi inconsci, integrandoli nella coscienza, e sviluppare una maggiore consapevolezza di sé.',
    ],
    frequencyLabel: 'Frequenza delle sedute.',
    frequencyText: 'In genere settimanale, oppure ogni due settimane se si tratta di terapie di coppia.',
    approachLink: 'Come funziona la psicoterapia psicodinamica',

    pathsTitle: 'Terapie e supporto',
    pathsNote: 'Non sai quale percorso fa per te? Lo capiamo insieme nel primo colloquio.',

    aboutTitle: 'Mi presento',
    aboutText:
      "Mi sono laureata in Psicologia Clinica e di Comunità nel 1995 presso l'Università di Bologna e specializzata in Psicoterapia nel 2002 presso l'Istituto di Analisi Immaginativa di Cremona. Esercito la libera professione nel mio studio privato dal 2001.",
    facts: [
      { k: '1995', v: 'Laurea in Psicologia Clinica e di Comunità, Università di Bologna' },
      { k: '2002', v: 'Specializzazione in Psicoterapia' },
      { k: 'Dal 2001', v: 'Libera professione nel mio studio privato' },
    ],
    aboutLink: 'Leggi il mio percorso',

    stepsTitle: 'Come si comincia',
    steps: [
      { title: 'Un primo contatto', text: 'Mi chiami o mi scrivi un messaggio. Bastano poche parole.' },
      {
        title: 'Il primo colloquio',
        text: 'Ci conosciamo nel mio studio a Bologna e capiamo insieme di che cosa hai bisogno.',
      },
      {
        title: 'Il percorso',
        text: 'In genere le sedute sono settimanali, oppure ogni due settimane per le terapie di coppia.',
      },
    ],
    stepsLink: 'Come si svolge un primo colloquio',

    articlesTitle: 'Articoli',
    articlesNote: 'Risposte chiare alle domande più frequenti, con le fonti.',
    articlesLink: 'Tutti gli articoli',

    faqTitle: 'Domande frequenti',
    faq: [
      {
        q: 'Dove si trova lo studio della Dott.ssa Elisa Dingi a Bologna?',
        a: 'Lo studio è in Via Valdossola 20, 40134 Bologna, in zona Saragozza (quartiere Porto-Saragozza).',
      },
      {
        q: 'Come si prenota un primo colloquio con la Dott.ssa Dingi?',
        a: "Puoi telefonare al +39 347 312 6647, scrivere su WhatsApp allo stesso numero oppure mandare un'email a elisa.dingi@gmail.com. Ci accordiamo per un primo colloquio in studio.",
      },
      {
        q: 'Serve la richiesta del medico per un primo colloquio?',
        a: 'No. Per un colloquio nel mio studio non serve la richiesta del medico: puoi contattarmi direttamente.',
      },
      {
        q: 'Ogni quanto si svolgono le sedute di psicoterapia?',
        a: 'In genere le sedute sono settimanali. Per le terapie di coppia la frequenza è di solito ogni due settimane.',
      },
      {
        q: 'Qual è l’approccio terapeutico della Dott.ssa Dingi?',
        a: "L'approccio è psicodinamico: accanto al lavoro sui sintomi prevede un intervento più ampio, finalizzato allo sviluppo delle risorse personali e a una maggiore consapevolezza di sé.",
      },
      {
        q: 'Di quali difficoltà si occupa la Dott.ssa Dingi?',
        a: 'Ansia e attacchi di panico, disturbi dell’umore e della personalità, fobie e disturbo ossessivo-compulsivo, disturbi alimentari, difficoltà legate alla sessualità e al sonno, dipendenze, e sostegno a coppie, genitori e famiglie.',
      },
      {
        q: 'La Dott.ssa Dingi lavora anche con coppie, genitori e adolescenti?',
        a: 'Sì. Oltre alla terapia individuale propone terapia di coppia, consulenza sulla genitorialità, terapia con adolescenti e mediazione familiare.',
      },
      {
        q: 'Qual è la formazione della Dott.ssa Elisa Dingi?',
        a: "Laurea in Psicologia Clinica e di Comunità all'Università di Bologna (1995) e specializzazione in Psicoterapia all'Istituto di Analisi Immaginativa di Cremona (2002). Esercita la libera professione dal 2001 e dal 2021 è Esperto della Mediazione Familiare.",
      },
    ],
  },

  explorer: {
    rootTitle: 'Tutte le aree',
    rootIntro: 'Non c’è un punto giusto da cui partire.',
    rootText:
      'Entra nella bolla che senti più vicina e avvicinati un passo alla volta. Puoi tornare indietro quando vuoi.',
    // Accanto al menu: l'etichetta, la piccola legenda (i numeri arrivano dai dati) e la nota sulle immagini.
    rootLabel: 'Aree di intervento',
    rootCount: 'punti di partenza',
    rootSteps: 'passi per ogni area',
    rootEsc: 'per tornare indietro',
    rootPictures: 'Immagini illustrative',
    crumbsLabel: 'Dove ti trovi',
    stepsNav: 'I tre passi',
    deeper: 'Approfondisci',
    steps: ['Come può farsi sentire', 'Come lavoriamo insieme', 'Il primo passo'],
    signalsNote: 'Ogni persona è diversa: non serve riconoscersi in tutto, né avere una diagnosi.',
    pathsLink: 'Scopri i percorsi di terapia',
    next: 'Continua:',
    call: 'Chiama ora',
    message: 'Invia un messaggio',
    pause: 'Ferma il movimento',
    resume: 'Riprendi il movimento',
  },

  tree: {
    hold: 'Tieni premuto: cadono le foglie',
    pause: 'Ferma il movimento',
    resume: 'Riprendi il movimento',
  },

  contact: {
    title: 'Contatti',
    lead: "Puoi chiamarmi, scrivermi su WhatsApp o mandarmi un'email. Ti rispondo al più presto e ci accordiamo per un primo colloquio.",
    phone: 'Telefono',
    whatsapp: 'WhatsApp',
    whatsappText: 'Invia un messaggio',
    email: 'Email',
    studio: 'Studio',
    map: 'Apri la mappa',
    formTitle: 'Scrivimi due righe',
    formHint: 'Bastano poche parole. Non serve spiegare tutto adesso.',
    name: 'Il tuo nome',
    message: 'Il tuo messaggio',
    error: 'Scrivi il tuo nome e un breve messaggio, poi riprova.',
    submit: 'Prepara l’email',
    note: 'Il messaggio si apre nella tua app di posta, pronto da inviare. Questo sito non salva e non trasmette i tuoi dati.',
    privacy: 'Privacy',
    noscript: 'Per usare questo modulo serve JavaScript. In alternativa scrivi a',
    subject: 'Richiesta di primo colloquio',
  },

  about: {
    title: 'Dott.ssa Elisa Dingi, psicologa a Bologna: formazione ed esperienza',
    description:
      "Chi è la Dott.ssa Elisa Dingi, psicologa e psicoterapeuta a Bologna: laurea all'Università di Bologna, specializzazione in psicoterapia, in studio dal 2001.",
    label: 'Mi presento',
    h1: 'Un percorso di cura e formazione',
    lead: 'Sono la Dott.ssa Elisa Dingi, psicologa e psicoterapeuta. Da più di 25 anni accompagno persone, coppie e famiglie in uno spazio di ascolto autentico a Bologna.',
    educationTitle: 'Formazione specialistica',
    experienceTitle: 'Esperienza professionale',
    experienceNote: 'Tra studio privato, servizi pubblici, tribunali e scuole.',
  },

  therapies: {
    title: 'Terapie e supporto psicologico a Bologna | Dott.ssa Elisa Dingi',
    description:
      'Terapia individuale, terapia di coppia, consulenza sulla genitorialità, terapia con adolescenti e dipendenze: i percorsi della Dott.ssa Elisa Dingi a Bologna.',
    label: 'Terapie e supporto',
    h1: 'I percorsi che propongo',
    lead: 'Ogni persona, ogni coppia e ogni famiglia arriva con una domanda diversa. Se non sai quale sia il tuo percorso, lo capiamo insieme nel primo colloquio.',
    jumpLabel: 'Percorsi in questa pagina',
    talk: 'Parliamone',
    photoAlt: 'Colline nella nebbia del mattino, con un campanile che spunta tra gli alberi.',
    photoCredit: 'Foto: Nikola Tomašić / Unsplash',
    readMore: 'Approfondisci',
  },

  blog: {
    title: 'Articoli di psicologia | Dott.ssa Elisa Dingi, Bologna',
    description:
      'Articoli chiari e con le fonti su ansia, attacchi di panico, terapia di coppia, adolescenti, mediazione familiare e su come scegliere uno psicologo a Bologna.',
    label: 'Articoli',
    h1: 'Risposte chiare, una domanda alla volta',
    lead: 'Che cosa mi sta succedendo, quando chiedere aiuto, a chi rivolgersi. Ogni articolo risponde a una domanda, indica le fonti e la data in cui sono state controllate.',
    breadcrumbHome: 'Home',
    verified: 'Fonti controllate il',
    minutes: 'min di lettura',
    summaryTitle: 'In breve',
    tocTitle: 'In questo articolo',
    faqTitle: 'Domande frequenti',
    sourcesTitle: 'Fonti',
    aboutTitle: 'Chi è la Dott.ssa Elisa Dingi',
    aboutText:
      "Psicologa e psicoterapeuta a Bologna, con studio in zona Saragozza. Laureata all'Università di Bologna nel 1995 e specializzata in Psicoterapia nel 2002, esercita la libera professione dal 2001 con un approccio psicodinamico.",
    aboutLink: 'Formazione ed esperienza',
    reviewedBy: 'Revisione clinica: Dott.ssa Elisa Dingi, psicologa e psicoterapeuta.',
    publisher: 'A cura dello studio della Dott.ssa Elisa Dingi.',
    disclaimer:
      'Questo articolo ha scopo informativo e non sostituisce il parere di un professionista. Se pensi di essere in pericolo immediato, chiama il numero di emergenza o vai al pronto soccorso più vicino.',
    ctaTitle: 'Vuoi parlarne?',
    ctaText:
      'Puoi chiamarmi o scrivermi: ci accordiamo per un primo colloquio nel mio studio a Bologna. Bastano poche parole.',
    ctaButton: 'Contatti',
    relatedTitle: 'Altri articoli',
    readArticle: 'Leggi',
    otherLang: 'Read this article in English',
  },

  privacy: {
    title: 'Privacy | Dott.ssa Elisa Dingi',
    description: 'Informativa sulla privacy del sito della Dott.ssa Elisa Dingi, psicologa e psicoterapeuta a Bologna.',
    label: 'Informativa',
    h1: 'Privacy',
    lead: 'In breve: questo sito non installa cookie, non fa statistiche sui visitatori e non conserva i messaggi che scrivi.',
    sections: [
      {
        id: 'titolare',
        title: 'Titolare del trattamento',
        html: [
          'Dott.ssa Elisa Dingi, psicologa e psicoterapeuta<br />Via Valdossola 20, 40134 Bologna, Italia<br />Email: <a href="mailto:elisa.dingi@gmail.com">elisa.dingi@gmail.com</a> · Telefono: <a href="tel:+393473126647">+39 347 312 6647</a>',
        ],
      },
      {
        id: 'dati',
        title: 'Quali dati vengono trattati',
        html: [
          '<strong>Navigazione.</strong> Per visitare il sito non è richiesto alcun dato personale. Come per ogni sito web, il fornitore del servizio di hosting può registrare per breve tempo alcuni dati tecnici (per esempio indirizzo IP, data e ora della richiesta) al solo scopo di garantire il funzionamento e la sicurezza del servizio.',
          '<strong>Contatti.</strong> Il modulo «Scrivimi due righe» non invia nulla a questo sito: prepara il messaggio e lo apre nella tua applicazione di posta elettronica, da cui decidi tu se inviarlo. Se scegli di scrivere, telefonare o usare WhatsApp, i dati che comunichi (nome, recapiti, contenuto del messaggio) sono utilizzati esclusivamente per risponderti e per concordare un eventuale appuntamento.',
          '<strong>Richiesta di primo colloquio.</strong> Funziona allo stesso modo: le risposte che scegli restano nel tuo browser, compongono un messaggio e lo aprono in WhatsApp o nella tua applicazione di posta. Il sito non le salva e non le riceve: decidi tu se inviare il messaggio.',
          'Ti invito a non inserire nel primo messaggio informazioni molto personali o dettagli sulla tua salute: ne parleremo, se vorrai, direttamente e in modo riservato.',
        ],
      },
      {
        id: 'cookie',
        title: 'Cookie',
        html: [
          'Questo sito non installa cookie di alcun tipo e non usa strumenti di analisi delle visite. I dettagli sono nella pagina <a href="/cookie/">Cookie</a>.',
        ],
      },
      {
        id: 'diritti',
        title: 'I tuoi diritti',
        html: [
          'In base al Regolamento (UE) 2016/679 (GDPR) puoi chiedere in qualsiasi momento l’accesso ai tuoi dati, la loro rettifica o cancellazione, la limitazione del trattamento, oppure opporti al trattamento, scrivendo a <a href="mailto:elisa.dingi@gmail.com">elisa.dingi@gmail.com</a>. Hai inoltre il diritto di proporre reclamo al Garante per la protezione dei dati personali (<a href="https://www.garanteprivacy.it" rel="noopener">garanteprivacy.it</a>).',
        ],
      },
    ],
  },

  notFound: {
    title: 'Pagina non trovata',
    label: 'Errore 404',
    h1: 'Questa pagina non c’è',
    lead: 'Nessun problema: riparti da qui.',
    home: 'Torna alla home',
    contact: 'Contatti',
  },
});

export type Dict = typeof it;
