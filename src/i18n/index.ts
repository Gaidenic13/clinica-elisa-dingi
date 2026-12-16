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
  privacy: { it: '/privacy/', en: '/en/privacy/' },
} as const;

export type RouteKey = keyof typeof routes;

export const path = (key: RouteKey, lang: Lang) => routes[key][lang];

export const other = (lang: Lang): Lang => (lang === 'it' ? 'en' : 'it');

export const articlePath = (slug: string, lang: Lang) => `${routes.blog[lang]}${slug}/`;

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
