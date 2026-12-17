// Dati dello studio. Modificare qui per aggiornare tutto il sito.
// Nome, indirizzo e telefono devono essere scritti ovunque nello stesso identico
// modo (sito, Google Business Profile, elenchi): è ciò che permette ai motori di
// ricerca e agli assistenti AI di riconoscere lo studio come un'unica entità.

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

  // DA COMPLETARE con i dati reali: finché restano vuoti non compaiono nel sito.
  // (Sul vecchio sito Wix c'erano valori di esempio: "n. 12345" e "01234567890".)
  albo: '', // es. "Ordine degli Psicologi dell'Emilia-Romagna, iscrizione n. ..."
  partitaIva: '',

  // Profili ufficiali dello studio su altri siti (Google Business Profile,
  // scheda dell'Albo, elenchi professionali). Aggiungere qui gli indirizzi
  // quando esistono: finiscono nei dati strutturati come "sameAs".
  profiles: [] as string[],

  // ----- Dati ancora da fornire ("Il riparo", dicembre 2026) -----------------
  // Finché una voce è vuota, nel sito compare al suo posto [DA COMPLETARE: …]
  // (solo se showPlaceholders è true). Nessuno di questi dati va inventato.
  // Nota: hours, fee, online e languages compaiono così come sono scritti anche
  // nelle pagine inglesi: quando si compilano, aggiungere la versione inglese
  // (o scriverli in una forma che vada bene nelle due lingue, es. "80 €").
  // sessionMinutes e firstSessionMinutes: solo il numero.
  alboNumber: '', // numero di iscrizione all'Albo degli Psicologi dell'Emilia-Romagna
  hours: '', // giorni e orari di ricevimento, es. "lunedì–venerdì, 9–19"
  days: [] as string[], // giorni in cui riceve, es. ['lun', 'mar', 'mer', 'gio', 'ven']
  sessionMinutes: '', // durata di una seduta, in minuti
  firstSessionMinutes: '', // durata del primo colloquio, in minuti
  fee: '', // onorario di una seduta
  firstSessionFee: '', // costo del primo colloquio
  online: '', // "sì" / "no" / condizioni delle sedute online
  languages: '', // lingue in cui riceve
  entrance: '', // nome sul campanello, piano, scala, ascensore
  access: '', // gradini, ascensore, accessibilità dell'ingresso
  transport: '', // linee bus, fermata, minuti a piedi
  parking: '', // parcheggio e ZTL
  entrancePhoto: '', // file in public/images/ con la foto dell'ingresso o del portico

  // true: i dati mancanti compaiono come [DA COMPLETARE: …]. Va messo a false
  // (o i dati vanno compilati) prima di pubblicare sul dominio.
  showPlaceholders: true,

  // Il blog compare nel sito solo quando questo valore è true. Spento il
  // 17.12.2026: gli articoli restano in src/content/blog e tornano online
  // rimettendo true.
  blogPublished: false,

  // Diventa true quando la Dott.ssa Dingi ha letto e approvato gli articoli:
  // solo allora compare la riga "Revisione clinica" e lei figura come revisore
  // nei dati strutturati.
  articlesReviewed: false,
};
