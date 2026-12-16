// Lo studio: dove si trova e come arrivarci. Testi in italiano e in inglese,
// collegamenti alle app di mappe e le cifre dei percorsi a piedi.
//
// Le cifre (metri, minuti) NON si scrivono qui: arrivano da
// src/data/studio-map.ts, generato da scripts/build-studio-map.mjs, e sono
// sempre presentate come stime. I dati che mancano ancora (campanello, piano,
// autobus, parcheggio, orari) stanno in src/data/site.ts: finché sono vuoti,
// nella pagina compare [DA COMPLETARE: …].
import { typo } from '../lib/typo';
import { site } from './site';
import { studioMap, type WalkRoute } from './studio-map';
import type { Lang } from '../i18n';

const { street, postalCode, city, province, neighbourhood, district, latitude, longitude } = site.address;

/** L'indirizzo pubblico dello studio, come lo capisce un servizio di mappe. */
const query = encodeURIComponent(`${street}, ${postalCode} ${city} ${province}, Italia`);

/**
 * Collegamenti che aprono l'app o il sito di mappe di chi naviga. Contengono
 * solo l'indirizzo pubblico dello studio o le sue coordinate: nessun dato su
 * chi li apre.
 */
export const mapLinks = {
  google: `https://www.google.com/maps/search/?api=1&query=${query}`,
  apple: `https://maps.apple.com/?address=${query}`,
  waze: `https://www.waze.com/ul?ll=${latitude}%2C${longitude}&navigate=yes`,
  /** Indicazioni a piedi fino all'indirizzo (Google Maps). */
  walk: `https://www.google.com/maps/dir/?api=1&destination=${query}&travelmode=walking`,
  osm: `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=18/${latitude}/${longitude}`,
};

/**
 * Il segnaposto è messo sulle coordinate che OpenStreetMap dà al numero
 * civico. Diventa true quando qualcuno ha controllato sul posto che cada
 * davvero sull'ingresso: fino ad allora, accanto alla nota sul segnaposto,
 * compare [DA COMPLETARE: verificare che il segnaposto sia sull'ingresso].
 */
export const pinChecked = false;

const it = {
  label: 'Lo studio',
  title: 'Dove si trova lo studio',
  address: `${street}, ${postalCode} ${city}, zona ${neighbourhood}, quartiere ${district}.`,
  addressShort: `${street}, ${postalCode} ${city}`,
  map: {
    region: `Mappa dello studio: ${street}, ${postalCode} ${city}, zona ${neighbourhood}, quartiere ${district}.`,
    hint: 'Con la tastiera: più e meno ingrandiscono e riducono la mappa, le frecce la spostano quando è ingrandita, zero torna alla vista iniziale.',
    zoomIn: 'Ingrandisci la mappa',
    zoomOut: 'Riduci la mappa',
    reset: 'Torna alla vista iniziale',
    gate: 'Porta Saragozza',
    legendPin: 'Il segnaposto indica lo studio.',
    legendRoute: 'La linea verde è il percorso da Porta Saragozza',
    own: 'La mappa è disegnata da questo sito: guardarla non invia nulla a nessuno. I collegamenti qui sopra aprono invece il servizio di mappe che scegli.',
    linksLabel: 'Apri l’indirizzo in un’app di mappe',
    walk: 'Indicazioni a piedi (Google Maps)',
    google: 'Google Maps',
    apple: 'Apple Maps',
    waze: 'Waze',
    osm: 'OpenStreetMap',
  },
  how: {
    title: 'Come arrivare',
    entrance: 'Ingresso',
    access: 'Accessibilità',
    walk: 'A piedi',
    bus: 'Autobus',
    car: 'Auto',
    hours: 'Orari',
    fromGate: 'Da Porta Saragozza',
    fromStation: 'Dalla stazione di Bologna Centrale',
    about: 'circa',
    minutes: 'minuti a piedi',
    estimate: 'Stime calcolate su dati OpenStreetMap il',
  },
  photo: {
    caption: 'L’ingresso dello studio',
    alt: `L’ingresso dello studio in ${street}`,
  },
  pinNote: 'Il segnaposto indica l’indirizzo così come è registrato su OpenStreetMap.',
  reach: {
    lead: 'Se non trovi l’ingresso, chiamami o scrivimi.',
    phone: 'Telefono',
    whatsapp: 'WhatsApp',
    whatsappText: 'Invia un messaggio',
    email: 'Email',
  },
  more: 'Come arrivare, in dettaglio',
};

const en: typeof it = {
  label: 'The practice',
  title: 'Where the practice is',
  address: `${street}, ${postalCode} ${city}, in the ${neighbourhood} area (${district} district).`,
  addressShort: `${street}, ${postalCode} ${city}`,
  map: {
    region: `Map of the practice: ${street}, ${postalCode} ${city}, in the ${neighbourhood} area (${district} district).`,
    hint: 'With the keyboard: plus and minus zoom the map in and out, the arrow keys move it once it is zoomed in, zero goes back to the first view.',
    zoomIn: 'Zoom in on the map',
    zoomOut: 'Zoom out of the map',
    reset: 'Back to the first view',
    gate: 'Porta Saragozza',
    legendPin: 'The pin marks the practice.',
    legendRoute: 'The green line is the route from Porta Saragozza',
    own: 'This map is drawn by this website: looking at it sends nothing to anyone. The links above open the map service you choose instead.',
    linksLabel: 'Open the address in a map app',
    walk: 'Walking directions (Google Maps)',
    google: 'Google Maps',
    apple: 'Apple Maps',
    waze: 'Waze',
    osm: 'OpenStreetMap',
  },
  how: {
    title: 'How to get there',
    entrance: 'Entrance',
    access: 'Accessibility',
    walk: 'On foot',
    bus: 'Bus',
    car: 'By car',
    hours: 'Hours',
    fromGate: 'From Porta Saragozza',
    fromStation: 'From Bologna Centrale railway station',
    about: 'about',
    minutes: 'minutes on foot',
    estimate: 'Estimates calculated from OpenStreetMap data on',
  },
  photo: {
    caption: 'The entrance to the practice',
    alt: `The entrance to the practice in ${street}`,
  },
  pinNote: 'The pin marks the address as it is recorded on OpenStreetMap.',
  reach: {
    lead: 'If you cannot find the entrance, call me or write to me.',
    phone: 'Phone',
    whatsapp: 'WhatsApp',
    whatsappText: 'Send a message',
    email: 'Email',
  },
  more: 'How to get there, in detail',
};

const dict = { it: typo(it), en: typo(en) };

export const studio = (lang: Lang) => dict[lang];

/** "1,6 km" in italiano, "1.6 km" in inglese; sotto il chilometro, metri arrotondati a 50. */
export function walkDistance(metres: number, lang: Lang) {
  if (metres < 950) return `${Math.round(metres / 50) * 50} m`;
  const km = (Math.round(metres / 100) / 10).toFixed(1);
  return `${lang === 'it' ? km.replace('.', ',') : km} km`;
}

/** I minuti interi più vicini alla durata restituita dal servizio di percorsi. */
export const walkMinutes = (seconds: number) => Math.round(seconds / 60);

/** I due percorsi a piedi calcolati: da Porta Saragozza e dalla stazione. */
export const walks: { gate: WalkRoute | null; station: WalkRoute | null } = studioMap.routes;
