// Le pagine informative: note legali, cookie, accessibilità, aiuto urgente.
//
// BOZZE: descrivono il sito com'è costruito e riportano solo fatti verificati
// (vedi docs/linee-guida-contenuti.md). Vanno rilette dalla titolare o dal suo
// consulente prima di considerarle definitive. Fonti controllate il 16.12.2026:
// - D.Lgs. 70/2003, art. 7 (informazioni generali obbligatorie), Normattiva;
// - Garante privacy, Linee guida cookie del 10 giugno 2021, §§ 5 e 7.1;
// - Codice Deontologico degli Psicologi Italiani, art. 40 (testo vigente, psy.it).
// Il numero di iscrizione all'Albo e la partita IVA compaiono solo quando sono
// compilati in src/data/site.ts (campi albo e partitaIva).
import { site } from './site';
import { routes, type Lang, type RouteKey } from '../i18n';
import { typo } from '../lib/typo';

export interface DocSection {
  id: string;
  title: string;
  html: string[];
}

export interface Doc {
  route: RouteKey;
  title: string;
  description: string;
  label: string;
  h1: string;
  lead: string;
  /** Azioni in evidenza sotto l'apertura (solo aiuto urgente: i numeri da chiamare). */
  actions?: { href: string; label: string }[];
  sections: DocSection[];
}

export const DOCS_UPDATED = new Date('2026-12-16T00:00:00Z');

// Un dato professionale che manca: in anteprima compare come [DA COMPLETARE: …].
const todo = (what: string, lang: Lang) =>
  site.showPlaceholders ? [`<span class="todo">[${lang === 'it' ? 'DA COMPLETARE' : 'TO BE COMPLETED'}: ${what}]</span>`] : [];

const mail = `<a href="mailto:${site.email}">${site.email}</a>`;
const tel = `<a href="${site.phoneHref}">${site.phone}</a>`;
const address = `${site.address.street}, ${site.address.postalCode} ${site.address.city}`;
const CODE_URL = 'https://www.psy.it/la-professione-psicologica/codice-deontologico-degli-psicologi-italiani/';
const GARANTE_COOKIE_URL = 'https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/9677876';

const it = (): Record<'legal' | 'cookies' | 'accessibility' | 'urgent', Doc> => ({
  legal: {
    route: 'legal',
    title: 'Note legali | Dott.ssa Elisa Dingi',
    description:
      'Note legali del sito della Dott.ssa Elisa Dingi, psicologa e psicoterapeuta a Bologna: titolare, dati professionali, natura delle informazioni e contenuti.',
    label: 'Informazioni',
    h1: 'Note legali',
    lead: 'Chi c’è dietro questo sito, a che cosa serve e come usare ciò che trovi qui.',
    sections: [
      {
        id: 'titolare',
        title: 'Titolare del sito',
        html: [
          `Dott.ssa Elisa Dingi, psicologa e psicoterapeuta<br />Studio: ${address}, Italia<br />Telefono: ${tel} · Email: ${mail}`,
        ],
      },
      {
        id: 'professione',
        title: 'Dati professionali',
        html: [
          'Titolo professionale: psicologa, psicoterapeuta. Titolo rilasciato in Italia.',
          ...(site.albo ? [`Ordine professionale e numero di iscrizione: ${site.albo}.`] : todo('Ordine professionale e numero di iscrizione all’Albo', 'it')),
          ...(site.partitaIva ? [`Partita IVA: ${site.partitaIva}.`] : todo('partita IVA', 'it')),
          `La professione di psicologo è regolata dalla legge 18 febbraio 1989, n. 56 e dal Codice Deontologico degli Psicologi Italiani, consultabile sul sito del <a href="${CODE_URL}" rel="noopener">Consiglio Nazionale dell’Ordine degli Psicologi</a>.`,
        ],
      },
      {
        id: 'scopo',
        title: 'A che cosa serve questo sito',
        html: [
          'Il sito presenta lo studio e l’attività professionale: formazione, esperienza, percorsi proposti e contatti. Le informazioni sono date secondo criteri di trasparenza e veridicità, come richiede il Codice Deontologico.',
          ...(site.blogPublished
            ? ['Gli articoli hanno scopo informativo. Non sostituiscono un colloquio, una valutazione o una diagnosi e non sono un consiglio rivolto alla tua situazione personale. Ogni articolo indica le fonti e la data in cui è stato verificato.']
            : []),
          'Il sito non pubblica testimonianze di pazienti e non promette risultati.',
        ],
      },
      {
        id: 'emergenze',
        title: 'Non è un servizio di emergenza',
        html: [
          `I messaggi inviati allo studio non vengono letti in tempo reale. Se pensi di essere in pericolo immediato, chiama il 112, il numero unico di emergenza, oppure vai al pronto soccorso più vicino. Altri riferimenti sono nella pagina <a href="${routes.urgent.it}">Aiuto urgente</a>.`,
        ],
      },
      {
        id: 'servizi',
        title: 'Nessuna vendita online',
        html: [
          'Attraverso questo sito non si acquista nulla, non si prenota e non si paga. Il primo contatto avviene per telefono, WhatsApp o email; l’appuntamento e le condizioni del percorso, compreso il compenso, si concordano direttamente con la professionista.',
          'Per questo il sito non ha condizioni generali di vendita.',
        ],
      },
      {
        id: 'contenuti',
        title: 'Testi e immagini',
        html: [
          'I testi e l’impostazione grafica del sito appartengono alla titolare. È possibile citarne brevi parti indicando la fonte e il collegamento alla pagina; ogni altro utilizzo richiede un’autorizzazione scritta.',
          'Il ritratto della Dott.ssa Dingi è una fotografia reale. Il film dell’apertura e le immagini d’atmosfera (l’albero, i portici, le stanze con le poltrone, le foglie, il cielo e le immagini che accompagnano le aree di intervento) sono generati con strumenti di intelligenza artificiale: non ritraggono lo studio né persone o luoghi reali, e dove serve portano la dicitura «Immagine illustrativa».',
          'La mappa dello studio è un disegno realizzato per questo sito e usa dati © OpenStreetMap contributors.',
        ],
      },
      {
        id: 'collegamenti',
        title: 'Collegamenti ad altri siti',
        html: [
          `${site.blogPublished ? 'Gli articoli rimandano alle fonti (enti pubblici, linee guida, ordini professionali). ' : ''}Alcune pagine rimandano a WhatsApp, a OpenStreetMap e, per le indicazioni stradali, a Google Maps, Apple Maps e Waze. Questi servizi sono gestiti da altri soggetti, con i propri contenuti e le proprie informative: la titolare non ne è responsabile.`,
        ],
      },
      {
        id: 'correzioni',
        title: 'Aggiornamenti e correzioni',
        html: [
          `Le pagine vengono aggiornate quando cambiano le informazioni. Se trovi un errore o un collegamento che non funziona, puoi segnalarlo a ${mail}.`,
          'A questo sito e al suo utilizzo si applica la legge italiana.',
        ],
      },
    ],
  },

  cookies: {
    route: 'cookies',
    title: 'Cookie | Dott.ssa Elisa Dingi',
    description:
      'Informativa sui cookie del sito della Dott.ssa Elisa Dingi: il sito non installa cookie, non fa statistiche sulle visite e non usa strumenti di tracciamento.',
    label: 'Informativa',
    h1: 'Cookie',
    lead: 'In breve: questo sito non installa cookie e non usa strumenti di tracciamento. Per questo non trovi un banner da accettare.',
    sections: [
      {
        id: 'cosa-sono',
        title: 'Che cosa sono i cookie',
        html: [
          'I cookie sono piccoli file che un sito può salvare nel tuo browser per riconoscerti alla visita successiva. Alcuni servono al funzionamento del sito (cookie tecnici); altri servono a misurare le visite o a mostrare pubblicità mirata (cookie di analisi e di profilazione).',
        ],
      },
      {
        id: 'questo-sito',
        title: 'Che cosa fa questo sito',
        html: [
          'Questo sito non installa cookie di alcun tipo. Non usa strumenti di analisi delle visite, pubblicità, pulsanti dei social network, né mappe o video di altri servizi.',
          'I caratteri tipografici, le immagini, il film dell’apertura, la mappa dello studio e le animazioni sono file del sito stesso e funzionano nel tuo browser, senza richieste a servizi esterni.',
          'L’unica cosa che il sito ricorda è la scelta «Ferma il movimento»: resta nel tuo browser fino alla chiusura della scheda (memoria di sessione), non contiene dati personali e non viene inviata a nessuno.',
          `Secondo le <a href="${GARANTE_COOKIE_URL}" rel="noopener">Linee guida del Garante per la protezione dei dati personali del 10 giugno 2021</a>, il banner per il consenso serve quando un sito usa cookie o strumenti diversi da quelli tecnici. Qui non ce ne sono, quindi il banner non c’è.`,
        ],
      },
      {
        id: 'terze-parti',
        title: 'Collegamenti a servizi esterni',
        html: [
          `Alcuni collegamenti aprono servizi gestiti da altri: WhatsApp, la mappa di OpenStreetMap, le indicazioni stradali di Google Maps, Apple Maps e Waze${site.blogPublished ? ', i siti delle fonti citate negli articoli' : ''}. Questi servizi possono usare cookie propri, ma solo dopo che hai scelto di aprirli; valgono le loro informative.`,
        ],
      },
      {
        id: 'browser',
        title: 'Come gestire i cookie nel browser',
        html: [
          'Puoi vedere, bloccare o cancellare i cookie di qualsiasi sito dalle impostazioni del tuo browser, alla voce dedicata alla privacy. Su questo sito non cambia nulla: funziona allo stesso modo con i cookie bloccati.',
        ],
      },
      {
        id: 'modifiche',
        title: 'Se qualcosa cambia',
        html: [
          `Se in futuro il sito userà strumenti che richiedono il consenso (per esempio statistiche sulle visite o contenuti incorporati), questa pagina verrà aggiornata e il consenso verrà chiesto prima di attivarli. Come vengono trattati i dati che comunichi quando scrivi o telefoni è spiegato nella pagina <a href="${routes.privacy.it}">Privacy</a>.`,
        ],
      },
    ],
  },

  accessibility: {
    route: 'accessibility',
    title: 'Accessibilità | Dott.ssa Elisa Dingi',
    description:
      'Come è costruito il sito della Dott.ssa Elisa Dingi per essere usato da tutti: tastiera, contrasto, animazioni che si possono fermare, limiti noti e segnalazioni.',
    label: 'Informazioni',
    h1: 'Accessibilità',
    lead: 'Questo sito è pensato per essere letto e usato da più persone possibile, con qualsiasi dispositivo. Qui trovi che cosa è stato fatto e che cosa resta da verificare.',
    sections: [
      {
        id: 'obiettivo',
        title: 'L’obiettivo',
        html: [
          'Il riferimento sono le linee guida internazionali WCAG 2.1, livello AA. Il sito non è stato sottoposto a una verifica formale da parte di un ente esterno: questa pagina descrive lo stato attuale, senza dichiarare una conformità certificata.',
        ],
      },
      {
        id: 'fatto',
        title: 'Che cosa è stato fatto',
        html: [
          '<strong>Tastiera.</strong> Tutte le pagine si possono percorrere con la sola tastiera; l’elemento attivo è sempre evidenziato e un collegamento iniziale permette di saltare al contenuto.',
          '<strong>Contrasto e testo.</strong> Il contrasto dei testi è controllato con uno strumento automatico sulle pagine principali. Il testo si può ingrandire dal browser senza perdere contenuti.',
          '<strong>Movimento.</strong> Le animazioni hanno un comando per fermarle. Se nel tuo dispositivo è attiva l’opzione «riduci movimento», le animazioni non partono.',
          '<strong>Senza JavaScript.</strong> I contenuti restano leggibili anche se JavaScript non è disponibile. Il modulo di contatto, in quel caso, indica l’indirizzo email a cui scrivere; la richiesta di primo colloquio mostra telefono, WhatsApp ed email.',
          '<strong>Lingue.</strong> Il sito è in italiano e in inglese, e ogni pagina dichiara la propria lingua.',
        ],
      },
      {
        id: 'limiti',
        title: 'Limiti noti',
        html: [
          'Il sito non è ancora stato provato con i lettori di schermo più diffusi né su un’ampia varietà di telefoni e tablet.',
          `Il film dell’albero nella pagina iniziale, le fotografie d’atmosfera${site.blogPublished ? ' e le copertine degli articoli' : ''} sono decorativi: non contengono informazioni e sono nascosti alle tecnologie assistive.`,
        ],
      },
      {
        id: 'segnalazioni',
        title: 'Segnalare un problema',
        html: [
          `Se una pagina o una funzione ti crea difficoltà, scrivi a ${mail} o chiama il ${tel}: indicami la pagina e che cosa non ha funzionato. Se ti serve un’informazione del sito in un’altra forma, te la fornisco direttamente.`,
        ],
      },
    ],
  },

  urgent: {
    route: 'urgent',
    title: 'Aiuto urgente: a chi rivolgersi | Dott.ssa Elisa Dingi',
    description:
      'Questo studio non è un servizio di emergenza. In caso di pericolo immediato chiama il 112 o vai al pronto soccorso. Altri riferimenti nazionali per un aiuto urgente.',
    label: 'Aiuto urgente',
    h1: 'Se hai bisogno di aiuto adesso',
    lead: 'Se tu o un’altra persona siete in pericolo, chiama subito il 112, il numero unico di emergenza, oppure vai al pronto soccorso più vicino. Questo studio non è un servizio di emergenza: i messaggi non vengono letti in tempo reale.',
    actions: [
      { href: 'tel:112', label: 'Chiama il 112' },
      { href: 'tel:1522', label: 'Chiama il 1522 (antiviolenza)' },
    ],
    sections: [
      {
        id: 'pericolo',
        title: 'Pericolo immediato',
        html: [
          'Chiama il <a href="tel:112"><strong>112</strong></a>, il numero unico di emergenza, oppure vai al pronto soccorso più vicino.',
        ],
      },
      {
        id: 'violenza',
        title: 'Violenza e stalking',
        html: [
          'Il <a href="tel:1522"><strong>1522</strong></a> è il numero nazionale antiviolenza e stalking: è gratuito e attivo 24 ore su 24. Informazioni e chat sul sito <a href="https://www.1522.eu" rel="noopener">1522.eu</a>.',
        ],
      },
      {
        id: 'minori',
        title: 'Bambini e adolescenti',
        html: [
          'Telefono Azzurro offre ascolto e aiuto a bambini, adolescenti e agli adulti che se ne prendono cura. I recapiti aggiornati sono sul sito <a href="https://azzurro.it" rel="noopener">azzurro.it</a>.',
        ],
      },
      {
        id: 'ascolto',
        title: 'Bisogno di parlare con qualcuno',
        html: [
          'Telefono Amico Italia è un servizio di ascolto anonimo, gestito da volontari. Numeri e orari sono sul sito <a href="https://www.telefonoamico.it" rel="noopener">telefonoamico.it</a>.',
          'Puoi rivolgerti anche al tuo medico di medicina generale.',
        ],
      },
      {
        id: 'studio',
        title: 'Per tutto il resto',
        html: [
          `Se non c’è un’urgenza e vuoi iniziare a parlarne, puoi contattare lo studio per un primo colloquio: trovi telefono, WhatsApp ed email nella pagina <a href="${routes.contact.it}">Contatti</a>.`,
        ],
      },
    ],
  },
});

const en = (): Record<'legal' | 'cookies' | 'accessibility' | 'urgent', Doc> => ({
  legal: {
    route: 'legal',
    title: 'Legal notice | Dott.ssa Elisa Dingi',
    description:
      'Legal notice for the website of Dott.ssa Elisa Dingi, psychologist and psychotherapist in Bologna: owner, professional details, content and links.',
    label: 'Information',
    h1: 'Legal notice',
    lead: 'Who is behind this website, what it is for, and how to use what you find here.',
    sections: [
      {
        id: 'owner',
        title: 'Owner of the website',
        html: [
          `Dott.ssa Elisa Dingi, psychologist and psychotherapist<br />Practice: ${address}, Italy<br />Phone: ${tel} · Email: ${mail}`,
        ],
      },
      {
        id: 'profession',
        title: 'Professional details',
        html: [
          'Professional title: psychologist (psicologa), psychotherapist (psicoterapeuta). Title awarded in Italy.',
          ...(site.albo ? [`Professional body and registration number: ${site.albo}.`] : todo('Ordine professionale e numero di iscrizione all’Albo', 'en')),
          ...(site.partitaIva ? [`VAT number (partita IVA): ${site.partitaIva}.`] : todo('partita IVA', 'en')),
          `The profession of psychologist in Italy is governed by Law no. 56 of 18 February 1989 and by the Code of Ethics of Italian Psychologists, available in Italian on the website of the <a href="${CODE_URL}" rel="noopener">National Council of the Order of Psychologists</a>.`,
        ],
      },
      {
        id: 'purpose',
        title: 'What this website is for',
        html: [
          'The website presents the practice and its professional activity: training, experience, the kinds of therapy offered and contact details. The information is given according to the criteria of transparency and truthfulness that the Code of Ethics requires.',
          ...(site.blogPublished
            ? ['The articles are for information. They do not replace a session, an assessment or a diagnosis, and they are not advice about your personal situation. Each article lists its sources and the date it was checked.']
            : []),
          'The website does not publish patient testimonials and does not promise results.',
        ],
      },
      {
        id: 'emergencies',
        title: 'This is not an emergency service',
        html: [
          `Messages sent to the practice are not read in real time. If you think you are in immediate danger, call 112, the single emergency number, or go to the nearest emergency department. Other references are on the <a href="${routes.urgent.en}">Urgent help</a> page.`,
        ],
      },
      {
        id: 'services',
        title: 'Nothing is sold online',
        html: [
          'Nothing can be bought, booked or paid for through this website. First contact is by phone, WhatsApp or email; the appointment and the terms of the work, including the fee, are agreed directly with the professional.',
          'For this reason the website has no terms and conditions of sale.',
        ],
      },
      {
        id: 'content',
        title: 'Text and images',
        html: [
          'The text and the design of the website belong to the owner. Short passages may be quoted with the source and a link to the page; any other use requires written permission.',
          'The portrait of Dott.ssa Dingi is a real photograph. The opening film and the atmospheric images (the tree, the porticoes, the rooms with armchairs, the leaves, the sky and the pictures that accompany the areas of help) are generated with artificial intelligence tools: they do not show the practice or any real person or place, and where it matters they carry the caption “Illustrative image”.',
          'The map of the practice is a drawing made for this website and uses data © OpenStreetMap contributors.',
        ],
      },
      {
        id: 'links',
        title: 'Links to other websites',
        html: [
          `${site.blogPublished ? 'The articles link to their sources (public bodies, guidelines, professional orders). ' : ''}Some pages link to WhatsApp, to OpenStreetMap and, for directions, to Google Maps, Apple Maps and Waze. Those services are run by others, with their own content and privacy notices: the owner is not responsible for them.`,
        ],
      },
      {
        id: 'corrections',
        title: 'Updates and corrections',
        html: [
          `Pages are updated when the information changes. If you find a mistake or a link that does not work, you can report it to ${mail}.`,
          'This website and its use are governed by Italian law.',
        ],
      },
    ],
  },

  cookies: {
    route: 'cookies',
    title: 'Cookies | Dott.ssa Elisa Dingi',
    description:
      'Cookie notice for the website of Dott.ssa Elisa Dingi: the site sets no cookies, keeps no visitor statistics and uses no tracking tools.',
    label: 'Notice',
    h1: 'Cookies',
    lead: 'In short: this website sets no cookies and uses no other tracking tools. That is why there is no banner to accept.',
    sections: [
      {
        id: 'what',
        title: 'What cookies are',
        html: [
          'Cookies are small files a website can save in your browser to recognise you on your next visit. Some are needed for a site to work (technical cookies); others measure visits or show targeted advertising (analytics and profiling cookies).',
        ],
      },
      {
        id: 'this-site',
        title: 'What this website does',
        html: [
          'This website sets no cookies of any kind. It uses no visitor analytics, advertising, social network buttons, and no maps or videos from other services.',
          'Fonts, images, the opening film, the map of the practice and the animations are files of the site itself and run in your browser, with no requests to outside services.',
          'The only thing the site remembers is the “Stop the movement” choice: it stays in your browser until you close the tab (session storage), contains no personal data and is sent to no one.',
          `Under the <a href="${GARANTE_COOKIE_URL}" rel="noopener">guidelines of the Italian data protection authority (Garante) of 10 June 2021</a>, a consent banner is needed when a site uses cookies or tools other than technical ones. There are none here, so there is no banner.`,
        ],
      },
      {
        id: 'third-parties',
        title: 'Links to outside services',
        html: [
          `Some links open services run by others: WhatsApp, the OpenStreetMap map, directions in Google Maps, Apple Maps and Waze${site.blogPublished ? ', the websites of the sources cited in the articles' : ''}. Those services may use their own cookies, but only after you choose to open them; their own notices apply.`,
        ],
      },
      {
        id: 'browser',
        title: 'Managing cookies in your browser',
        html: [
          'You can view, block or delete cookies from any site in your browser settings, under privacy. Nothing changes on this website: it works the same with cookies blocked.',
        ],
      },
      {
        id: 'changes',
        title: 'If something changes',
        html: [
          `If the website later uses tools that need consent (visitor statistics or embedded content, for example), this page will be updated and consent will be asked before they are switched on. How the details you share when you write or call are handled is explained on the <a href="${routes.privacy.en}">Privacy</a> page.`,
        ],
      },
    ],
  },

  accessibility: {
    route: 'accessibility',
    title: 'Accessibility | Dott.ssa Elisa Dingi',
    description:
      'How the website of Dott.ssa Elisa Dingi is built to be usable by everyone: keyboard, contrast, animations you can stop, known limits and how to report a problem.',
    label: 'Information',
    h1: 'Accessibility',
    lead: 'This website is meant to be read and used by as many people as possible, on any device. Here is what has been done and what still needs checking.',
    sections: [
      {
        id: 'aim',
        title: 'The aim',
        html: [
          'The reference is the international WCAG 2.1 guidelines, level AA. The website has not had a formal audit by an outside body: this page describes its current state and does not claim certified conformance.',
        ],
      },
      {
        id: 'done',
        title: 'What has been done',
        html: [
          '<strong>Keyboard.</strong> Every page can be used with the keyboard alone; the active element is always highlighted and an opening link lets you skip to the content.',
          '<strong>Contrast and text.</strong> Text contrast is checked with an automatic tool on the main pages. Text can be enlarged in the browser without losing content.',
          '<strong>Movement.</strong> Animations have a control to stop them. If “reduce motion” is switched on in your device, the animations do not start.',
          '<strong>Without JavaScript.</strong> Content stays readable when JavaScript is not available. In that case the contact form shows the email address to write to, and the first-session request shows phone, WhatsApp and email.',
          '<strong>Languages.</strong> The website is in Italian and English, and each page declares its language.',
        ],
      },
      {
        id: 'limits',
        title: 'Known limits',
        html: [
          'The website has not yet been tried with the most common screen readers, nor on a wide range of phones and tablets.',
          `The film of the tree on the home page, the atmospheric photographs${site.blogPublished ? ' and the article covers' : ''} are decorative: they carry no information and are hidden from assistive technology.`,
        ],
      },
      {
        id: 'report',
        title: 'Reporting a problem',
        html: [
          `If a page or a function gives you trouble, write to ${mail} or call ${tel}: tell me the page and what did not work. If you need information from the site in another form, I will give it to you directly.`,
        ],
      },
    ],
  },

  urgent: {
    route: 'urgent',
    title: 'Urgent help in Italy: who to call | Dott.ssa Elisa Dingi',
    description:
      'This practice is not an emergency service. If you are in immediate danger in Italy, call 112 or go to the nearest emergency department. Other national references.',
    label: 'Urgent help',
    h1: 'If you need help now',
    lead: 'If you or someone else is in danger, call 112 now, the single emergency number, or go to the nearest emergency department. This practice is not an emergency service: messages are not read in real time.',
    actions: [
      { href: 'tel:112', label: 'Call 112' },
      { href: 'tel:1522', label: 'Call 1522 (violence and stalking)' },
    ],
    sections: [
      {
        id: 'danger',
        title: 'Immediate danger',
        html: [
          'Call <a href="tel:112"><strong>112</strong></a>, the single emergency number, or go to the nearest emergency department (pronto soccorso).',
        ],
      },
      {
        id: 'violence',
        title: 'Violence and stalking',
        html: [
          '<a href="tel:1522"><strong>1522</strong></a> is the Italian national helpline against violence and stalking: it is free and open 24 hours a day. Information and chat at <a href="https://www.1522.eu" rel="noopener">1522.eu</a>.',
        ],
      },
      {
        id: 'children',
        title: 'Children and teenagers',
        html: [
          'Telefono Azzurro offers listening and help to children, teenagers and the adults who care for them. Current contact details are at <a href="https://azzurro.it" rel="noopener">azzurro.it</a> (in Italian).',
        ],
      },
      {
        id: 'listening',
        title: 'If you need someone to talk to',
        html: [
          'Telefono Amico Italia is an anonymous listening service run by volunteers. Numbers and hours are at <a href="https://www.telefonoamico.it" rel="noopener">telefonoamico.it</a> (in Italian).',
          'You can also speak to your general practitioner.',
        ],
      },
      {
        id: 'practice',
        title: 'For everything else',
        html: [
          `If there is no emergency and you would like to start talking about it, you can contact the practice to arrange a first session: phone, WhatsApp and email are on the <a href="${routes.contact.en}">Contact</a> page.`,
        ],
      },
    ],
  },
});

export const docs = (lang: Lang) => typo(lang === 'it' ? it() : en());

export type DocKey = keyof ReturnType<typeof docs>;
