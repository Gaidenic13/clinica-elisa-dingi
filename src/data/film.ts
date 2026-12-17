// Il film dell'apertura: una ripresa unica (generata con Higgsfield) che parte
// da un grande albero visto per intero, nella nebbia dell'alba, e si avvicina
// lentamente fino a riempire lo schermo. (La ripresa originale proseguiva fin sotto la chioma: l'ultimo
// terzo mostrava un difetto dell'immagine accanto al tronco e non si usa.) Per poterla far scorrere
// avanti e indietro con la pagina è salvata come sequenza di fotogrammi in
// public/film/ (vedi scripts/film-frames.mjs): "d" per gli schermi larghi,
// "m" per i telefoni (ritagliata in verticale, 4:5, attorno al tronco).
// Qui il numero di fotogrammi di ciascuna serie.
export const film = {
  desktop: { prefix: 'd', count: 33 },
  mobile: { prefix: 'm', count: 17 },
  /** Proporzioni dei fotogrammi. */
  ratio: 16 / 9,
};
