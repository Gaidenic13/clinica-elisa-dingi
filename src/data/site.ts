// Dati dello studio. Modificare qui per aggiornare tutto il sito.

export const site = {
  name: 'Dott.ssa Elisa Dingi',
  role: 'Psicologa e psicoterapeuta',
  city: 'Bologna',
  tagline: 'Uno spazio di ascolto autentico a Bologna',
  description:
    'Dott.ssa Elisa Dingi, psicologa e psicoterapeuta a Bologna. Terapia individuale, di coppia, con adolescenti, consulenza sulla genitorialità e dipendenze. Esperta da più di 25 anni.',

  phone: '+39 347 312 6647',
  phoneHref: 'tel:+393473126647',
  whatsappHref: 'https://wa.me/393473126647',
  email: 'elisa.dingi@gmail.com',

  address: {
    street: 'Via Valdossola 20',
    postalCode: '40134',
    city: 'Bologna',
    country: 'Italia',
    mapHref: 'https://www.openstreetmap.org/search?query=Via%20Valdossola%2020%2C%2040134%20Bologna',
  },

  // DA COMPLETARE con i dati reali: finché restano vuoti non compaiono nel sito.
  // (Sul vecchio sito Wix c'erano valori di esempio: "n. 12345" e "01234567890".)
  albo: '', // es. "Ordine degli Psicologi dell'Emilia-Romagna — Iscrizione n. ..."
  partitaIva: '',
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/mi-presento/', label: 'Mi presento' },
  { href: '/terapie-e-supporto/', label: 'Terapie e supporto' },
  { href: '/#contatti', label: 'Contatti' },
];
