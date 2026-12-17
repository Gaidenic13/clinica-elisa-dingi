// Dati dello studio. Modificare qui per aggiornare tutto il sito.
// Nome, indirizzo e telefono devono essere scritti ovunque nello stesso identico
// modo (sito, Google Business Profile, elenchi): è ciò che permette ai motori di
// ricerca e agli assistenti AI di riconoscere lo studio come un'unica entità.

export const site = {
  url: 'https://psicologadingi.com',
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

  // Il blog compare nel sito solo quando questo valore è true. Spento il
  // 17.12.2026: gli articoli restano in src/content/blog e tornano online
  // rimettendo true.
  blogPublished: false,

  // Diventa true quando la Dott.ssa Dingi ha letto e approvato gli articoli:
  // solo allora compare la riga "Revisione clinica" e lei figura come revisore
  // nei dati strutturati.
  articlesReviewed: false,
};
