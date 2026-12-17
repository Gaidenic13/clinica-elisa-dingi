// Dati dello studio. Modificare qui per aggiornare tutto il sito.
// Nome, indirizzo e telefono devono essere scritti ovunque nello stesso identico
// modo (sito, Google Business Profile, elenchi): è ciò che permette ai motori di
// ricerca e agli assistenti AI di riconoscere lo studio come un'unica entità.

// Numero di iscrizione all'Albo degli Psicologi dell'Emilia-Romagna, comunicato
// dallo studio il 17.12.2026. Lo usano `albo` e `alboNumber` qui sotto.
const ALBO_NUMBER = '2504';

export const site = {
  url: 'https://psicologadingi.com',
  // Dove il sito risponde davvero oggi. Finché il dominio punta ancora al
  // vecchio sito, l'anteprima dei link incollati in chat e sui social
  // (og:image e og:url) usa questo indirizzo: sul dominio l'immagine non c'è
  // ancora. Quando il dominio punta qui, lasciare vuoto (''): l'anteprima
  // torna a usare `url`.
  linkPreviewBase: 'https://clinica-elisa-dingi.vercel.app',
  name: 'Dott.ssa Elisa Dingi',
  personName: 'Elisa Dingi',
  honorific: 'Dott.ssa',

  phone: '+39 347 312 6647',
  phoneHref: 'tel:+393473126647',
  phoneE164: '+393473126647',
  whatsappHref: 'https://wa.me/393473126647',
  email: 'elisa.dingi@gmail.com',

  address: {
    street: 'Via Valdossola 20',
    postalCode: '40134',
    city: 'Bologna',
    province: 'BO',
    region: 'Emilia-Romagna',
    countryCode: 'IT',
    neighbourhood: 'Saragozza',
    district: 'Porto-Saragozza',
    // Coordinate dell'indirizzo secondo OpenStreetMap (verificate il 16.12.2026).
    latitude: 44.49628,
    longitude: 11.31657,
    mapHref: 'https://www.openstreetmap.org/search?query=Via%20Valdossola%2020%2C%2040134%20Bologna',
  },

  // Ordine professionale e numero di iscrizione: compaiono nel piè di pagina e
  // nelle note legali (D.Lgs. 70/2003, art. 7). Il nome dell'Ordine è scritto
  // come sul suo sito (letto il 17.12.2026); la forma va bene nelle due lingue.
  albo: `Ordine degli Psicologi dell’Emilia-Romagna, n.\u00a0${ALBO_NUMBER}`,
  // DA COMPLETARE con il dato reale: finché resta vuota non compare nel sito.
  // (Sul vecchio sito Wix c'erano valori di esempio: "n. 12345" e "01234567890".)
  partitaIva: '',

  // Profili ufficiali dello studio su altri siti (Google Business Profile,
  // scheda dell'Albo, elenchi professionali). Aggiungere qui gli indirizzi
  // quando esistono: finiscono nei dati strutturati come "sameAs".
  profiles: [] as string[],

  // ----- Dati ancora da fornire ("Il riparo", dicembre 2026) -----------------
  // Finché una voce è vuota, nel sito compare al suo posto [DA COMPLETARE: …]
  // (solo se showPlaceholders è true). Nessuno di questi dati va inventato.
  // Nota: hours e firstSessionFee compaiono così come sono scritti anche nelle
  // pagine inglesi: quando si compilano, scriverli in una forma che vada bene
  // nelle due lingue (es. "80 €") o aggiungere la versione inglese.
  // firstSessionMinutes: solo il numero.
  alboNumber: ALBO_NUMBER, // numero di iscrizione all'Albo degli Psicologi dell'Emilia-Romagna
  hours: '', // giorni e orari di ricevimento, es. "lunedì–venerdì, 9–19"
  days: [] as string[], // giorni in cui riceve, es. ['lun', 'mar', 'mer', 'gio', 'ven']
  // Durata di una seduta: lo studio ha indicato un'ora (17.12.2026).
  sessionLength: { it: '1 ora', en: '1 hour' },
  firstSessionMinutes: '', // durata del primo colloquio, in minuti
  // (L'onorario di una seduta non si pubblica: lo studio ha chiesto di
  // togliere la riga "Onorario" il 17.12.2026.)
  firstSessionFee: '', // costo del primo colloquio
  // Sedute online: la frase italiana è quella indicata dallo studio il
  // 17.12.2026, l'inglese ne è la traduzione.
  online: {
    it: 'È possibile effettuare le sedute online ma è preferibile farle in presenza.',
    en: 'Online sessions are possible, but meeting in person is preferable.',
  },
  // Lingua delle sedute: la frase italiana è quella indicata dallo studio il
  // 17.12.2026, l'inglese ne è la traduzione. Senza punto finale: lo aggiunge
  // la pagina dove la frase sta in un paragrafo.
  languages: {
    it: 'Le sedute si svolgeranno in lingua italiana',
    en: 'Sessions are held in Italian',
  },
  // (Nome sul campanello, piano e scala non si pubblicano: lo studio ha chiesto
  // di togliere la riga "Ingresso" il 17.12.2026.)
  // Accessibilità: lo studio ha indicato solo che c'è l'ascensore (17.12.2026).
  // Di gradini o altro non ha detto nulla: non aggiungere dettagli a memoria.
  access: {
    it: 'C’è l’ascensore.',
    en: 'There is a lift.',
  },
  // (Autobus, parcheggio e fotografia dell'ingresso non si pubblicano: lo
  // studio ha chiesto di togliere quelle parti il 17.12.2026.)

  // true: i dati mancanti compaiono come [DA COMPLETARE: …]. Deve essere false
  // quando il sito risponde sul dominio vero: lì lo vedono i pazienti.
  // false dal 18.12.2026, in vista del collegamento del dominio. Mancano ancora
  // (e finché mancano non compaiono): orari, durata e costo del primo
  // colloquio, partita IVA.
  showPlaceholders: false,

  // Il blog compare nel sito solo quando questo valore è true. Spento il
  // 17.12.2026: gli articoli restano in src/content/blog e tornano online
  // rimettendo true.
  blogPublished: false,

  // Diventa true quando la Dott.ssa Dingi ha letto e approvato gli articoli:
  // solo allora compare la riga "Revisione clinica" e lei figura come revisore
  // nei dati strutturati.
  articlesReviewed: false,
};
