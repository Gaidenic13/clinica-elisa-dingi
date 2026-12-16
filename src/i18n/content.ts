// Un solo punto da cui prendere testi e dati nella lingua giusta.
import type { Lang } from './index';
import { it } from './it';
import { en } from './en';
import * as areeIt from '../data/aree';
import * as areeEn from '../data/aree.en';
import { terapie as terapieIt } from '../data/terapie';
import { terapie as terapieEn } from '../data/terapie.en';
import * as percorsoIt from '../data/percorso';
import * as percorsoEn from '../data/percorso.en';

export function getContent(lang: Lang) {
  const isIt = lang === 'it';
  return {
    t: isIt ? it : en,
    aree: isIt ? areeIt.aree : areeEn.aree,
    inizio: isIt ? areeIt.inizio : areeEn.inizio,
    primoPasso: isIt ? areeIt.primoPasso : areeEn.primoPasso,
    terapie: isIt ? terapieIt : terapieEn,
    formazione: isIt ? percorsoIt.formazione : percorsoEn.formazione,
    esperienza: isIt ? percorsoIt.esperienza : percorsoEn.esperienza,
  };
}
