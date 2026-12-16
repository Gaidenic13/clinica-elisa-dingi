// Contenuti dell'esploratore a "bolle" in home page.
// Ogni area si apre su tre livelli: l'area → un approfondimento → il primo passo.
//
// NOTA: "short" riprende i testi del sito precedente. "intro", "segnali" e
// "insieme" sono BOZZE scritte per il nuovo sito: vanno rilette e approvate
// dalla Dott.ssa Dingi prima della pubblicazione.

import { typo } from '../lib/typo';

export type Tint = 'sage' | 'mist' | 'blush' | 'sand' | 'lichen' | 'sky';

export type IconName = 'onda' | 'luna-sole' | 'spirale' | 'foglia' | 'luna' | 'casa' | 'bussola';

export interface Area {
  id: string;
  title: string;
  short: string;
  tint: Tint;
  icon: IconName;
  intro: string;
  segnali: string[];
  insieme: string;
}

export const aree: Area[] = typo([
  {
    id: 'ansia-e-panico',
    title: 'Ansia e panico',
    short:
      'Supporto per gestire i sintomi di ansia e i periodi di panico attraverso tecniche di rilassamento e accoglienza.',
    tint: 'mist',
    icon: 'onda',
    intro:
      "L'ansia è un segnale, non un difetto. Quando però diventa costante, o esplode in momenti di panico, può restringere la vita di ogni giorno.",
    segnali: [
      'Una preoccupazione continua, difficile da spegnere',
      'Tachicardia, respiro corto, senso di oppressione',
      'Una paura improvvisa e intensa, senza un motivo apparente',
      'Evitare luoghi o situazioni per timore di stare male',
    ],
    insieme:
      "Partiamo da ciò che senti, con accoglienza e con tecniche di rilassamento per ritrovare un po' di calma. Accanto al lavoro sui sintomi, cerchiamo di capire insieme che cosa l'ansia sta provando a dire, per sviluppare risorse personali più stabili nel tempo.",
  },
  {
    id: 'umore-e-personalita',
    title: 'Umore e personalità',
    short:
      "Interventi mirati per l'equilibrio emotivo e il supporto alle personalità più complesse e vulnerabili.",
    tint: 'blush',
    icon: 'luna-sole',
    intro:
      'Ci sono periodi in cui tutto pesa di più, e modi di sentire e di reagire che si ripetono e fanno soffrire.',
    segnali: [
      'Tristezza, vuoto o perdita di interesse che non passano',
      "Sbalzi d'umore difficili da prevedere",
      'Emozioni molto intense, faticose da regolare',
      'Relazioni vissute come instabili o troppo dolorose',
    ],
    insieme:
      'Costruiamo uno spazio stabile e senza giudizio, in cui dare un nome a ciò che provi. Nel tempo, la relazione terapeutica aiuta a riconoscere gli schemi che si ripetono e a ritrovare un equilibrio emotivo più solido.',
  },
  {
    id: 'fobie-e-doc',
    title: 'Fobie e DOC',
    short:
      'Trattamento integrato per superare le fobie e i disturbi ossessivo-compulsivi con un approccio graduale.',
    tint: 'sand',
    icon: 'spirale',
    intro:
      'Paure molto specifiche, pensieri che tornano, gesti da ripetere: possono occupare tanto spazio e tanta energia.',
    segnali: [
      'Una paura intensa di oggetti, luoghi o situazioni precise',
      'Pensieri intrusivi che si ripresentano contro la tua volontà',
      "Rituali o controlli ripetuti per calmare l'ansia",
      'Rinunce sempre più frequenti per evitare il disagio',
    ],
    insieme:
      'Procediamo per gradi, rispettando i tuoi tempi. Un trattamento integrato affianca il lavoro sui sintomi alla comprensione di ciò che li alimenta, per ridurre poco alla volta lo spazio che occupano.',
  },
  {
    id: 'disturbi-alimentari',
    title: 'Disturbi alimentari',
    short:
      'Accompagnamento per il recupero della salute e il ripristino del rapporto armonioso con il proprio corpo.',
    tint: 'lichen',
    icon: 'foglia',
    intro:
      'Il rapporto con il cibo e con il corpo può diventare un luogo di fatica, di controllo e di solitudine.',
    segnali: [
      'Pensieri costanti su cibo, peso e forma del corpo',
      'Restrizioni, abbuffate o comportamenti di compenso',
      'Senso di colpa o vergogna legati al mangiare',
      "Un'immagine di sé che dipende molto dal corpo",
    ],
    insieme:
      'Ti accompagno nel recupero di un rapporto più sereno con il cibo e con il tuo corpo, dando spazio alle emozioni che spesso si nascondono dietro il sintomo.',
  },
  {
    id: 'sessualita-e-sonno',
    title: 'Sessualità e sonno',
    short:
      'Supporto per la salute sessuale e il riposo profondo, promuovendo un benessere globale e ripristinato.',
    tint: 'sky',
    icon: 'luna',
    intro:
      "Il desiderio, l'intimità e il riposo sono parti delicate del benessere, e spesso le più difficili di cui parlare.",
    segnali: [
      "Difficoltà nel desiderio o nel vivere l'intimità",
      'Disagio o preoccupazione legati alla sessualità',
      'Fatica ad addormentarsi o risvegli frequenti',
      'Una stanchezza che non passa nonostante il riposo',
    ],
    insieme:
      "Ne parliamo con riservatezza e senza imbarazzo. Esploriamo insieme che cosa disturba il riposo o l'intimità, per ritrovare gradualmente un benessere più pieno.",
  },
  {
    id: 'supporto-familiare',
    title: 'Supporto familiare',
    short:
      'Mediazione e consulenza per coppie e genitori, focalizzati sulla comunicazione e sulla costruzione di relazioni sane.',
    tint: 'sage',
    icon: 'casa',
    intro:
      'Le relazioni più importanti sono anche quelle in cui è più facile ferirsi e non capirsi.',
    segnali: [
      'Discussioni che si ripetono senza arrivare a un punto',
      'Distanza, silenzi o sfiducia nella coppia',
      'Dubbi e fatiche nel ruolo di genitori',
      'Separazioni o cambiamenti da affrontare insieme',
    ],
    insieme:
      'Lavoriamo sulla comunicazione, perché ciascuno possa sentirsi ascoltato. Attraverso la consulenza e la mediazione familiare cerchiamo modi più sani di stare in relazione, come coppia e come genitori.',
  },
]);

// La bolla centrale: per chi non sa ancora dare un nome a ciò che sente.
export const inizio = typo({
  id: 'non-so-da-dove-cominciare',
  title: 'Non so da dove cominciare',
  intro: 'Va bene così. Non serve avere già le parole giuste, né sapere di che cosa si tratta.',
  body: 'Molte persone arrivano con una sensazione confusa: qualcosa non va, ma è difficile dire che cosa. Il primo colloquio serve proprio a questo: capire insieme, con calma, di che cosa hai bisogno.',
});

// Ultimo livello, uguale per tutte le aree.
export const primoPasso = typo({
  title: 'Il primo passo',
  body: 'Puoi chiamarmi o scrivermi un messaggio: ci accordiamo per un primo colloquio nel mio studio a Bologna. Non devi preparare nulla.',
  note: 'In genere le sedute sono settimanali, oppure ogni due settimane per le terapie di coppia.',
});
