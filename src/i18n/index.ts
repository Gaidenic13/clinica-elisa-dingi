// Lingue e indirizzi del sito. L'italiano è la lingua principale (alla
// radice); l'inglese vive sotto /en/ con indirizzi propri, così i motori di
// ricerca e gli assistenti AI vedono due pagine vere, collegate tra loro.

export type Lang = 'it' | 'en';
export const LANGS: Lang[] = ['it', 'en'];
export const DEFAULT_LANG: Lang = 'it';

export const routes = {
  home: { it: '/', en: '/en/' },
  about: { it: '/mi-presento/', en: '/en/about/' },
  therapies: { it: '/terapie-e-supporto/', en: '/en/therapies/' },
  blog: { it: '/blog/', en: '/en/blog/' },
  firstSession: { it: '/primo-colloquio/', en: '/en/first-session/' },
  contact: { it: '/contatti/', en: '/en/contact/' },
  urgent: { it: '/aiuto-urgente/', en: '/en/urgent-help/' },
  privacy: { it: '/privacy/', en: '/en/privacy/' },
  cookies: { it: '/cookie/', en: '/en/cookies/' },
  legal: { it: '/note-legali/', en: '/en/legal-notice/' },
  accessibility: { it: '/accessibilita/', en: '/en/accessibility/' },
} as const;

export type RouteKey = keyof typeof routes;

export const path = (key: RouteKey, lang: Lang) => routes[key][lang];

export const other = (lang: Lang): Lang => (lang === 'it' ? 'en' : 'it');

export const articlePath = (slug: string, lang: Lang) => `${routes.blog[lang]}${slug}/`;

/** La pagina di una categoria di articoli. */
export const categoryPath = (slug: string, lang: Lang) =>
  `${routes.blog[lang]}${lang === 'it' ? 'categoria' : 'category'}/${slug}/`;

/**
 * Il collegamento alla richiesta di primo colloquio, già compilata con l'area
 * e il percorso da cui si arriva. I valori viaggiano nel frammento (#…), che
 * il browser non invia mai al server: nessun dato sulla salute lascia il
 * dispositivo di chi naviga.
 */
export function appointmentHref(lang: Lang, context: { area?: string; percorso?: string; per?: string } = {}) {
  const parts = Object.entries(context)
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}=${encodeURIComponent(value as string)}`);
  return `${routes.firstSession[lang]}${parts.length ? `#${parts.join('&')}` : ''}`;
}

export const htmlLang = { it: 'it', en: 'en' } as const;
export const ogLocale = { it: 'it_IT', en: 'en_GB' } as const;

export function formatDate(date: Date, lang: Lang) {
  return new Intl.DateTimeFormat(lang === 'it' ? 'it-IT' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
