// Il film dell'apertura: una ripresa unica (generata con Higgsfield) che sale
// dal tronco di un grande albero fino alla chioma. Per poterla far scorrere
// avanti e indietro con la pagina è salvata come sequenza di fotogrammi in
// public/film/ (vedi scripts/film-frames.mjs): "d" per gli schermi larghi,
// "m" per i telefoni (ritagliata in verticale, 4:5, attorno al tronco).
// Qui il numero di fotogrammi di ciascuna serie.
export const film = {
  desktop: { prefix: 'd', count: 61 },
  mobile: { prefix: 'm', count: 31 },
  /** Proporzioni dei fotogrammi. */
  ratio: 16 / 9,
};
