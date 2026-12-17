// Testi condivisi da tutte le pagine nella versione "Il riparo": le azioni
// sempre a portata di mano (chiama, WhatsApp, primo colloquio, studio), la
// riga di rassicurazione accanto a ogni invito, il comando del movimento.
import { typo } from '../lib/typo';
import type { Lang } from './index';

const it = {
  call: 'Chiama',
  callNow: 'Chiama ora',
  callAria: 'Chiama lo studio',
  emergencyCall: 'Chiama il 112, numero unico di emergenza',
  whatsapp: 'WhatsApp',
  whatsappAria: 'Scrivi su WhatsApp',
  request: 'Richiedi un primo colloquio',
  requestShort: 'Primo colloquio',
  studio: 'Studio',
  studioAria: 'Dove si trova lo studio',
  reassure: 'Non devi preparare nulla. Bastano poche parole.',
  barLabel: 'Azioni rapide',
  stopMotion: 'Ferma il movimento',
  resumeMotion: 'Riprendi il movimento',
  illustrative: 'Immagine illustrativa',
  noData: 'Il sito non salva i tuoi dati.',
  emergency: 'In caso di emergenza chiama il 112.',
  years: 'anni di esperienza',
};

const en: typeof it = {
  call: 'Call',
  callNow: 'Call now',
  callAria: 'Call the practice',
  emergencyCall: 'Call 112, the single emergency number',
  whatsapp: 'WhatsApp',
  whatsappAria: 'Write on WhatsApp',
  request: 'Request a first session',
  requestShort: 'First session',
  studio: 'Practice',
  studioAria: 'Where the practice is',
  reassure: 'You do not need to prepare anything. A few words are enough.',
  barLabel: 'Quick actions',
  stopMotion: 'Stop the movement',
  resumeMotion: 'Resume the movement',
  illustrative: 'Illustrative image',
  noData: 'This website does not save your data.',
  emergency: 'In an emergency call 112.',
  years: 'years of experience',
};

const dict = { it: typo(it), en: typo(en) };

export const ui = (lang: Lang) => dict[lang];
