// Dati strutturati (JSON-LD, vocabolario schema.org). Servono ai motori di
// ricerca e agli assistenti AI per capire con certezza chi è lo studio, dove
// si trova, che cosa offre e chi ha scritto che cosa.
import { credentials } from '../data/credentials';
import { site } from '../data/site';
import { mapLinks } from '../data/studio';
import { getContent } from '../i18n/content';
import { path, type Lang } from '../i18n';

const abs = (p: string) => new URL(p, site.url).href;

export const PRACTICE_ID = `${site.url}/#studio`;
export const PERSON_ID = `${site.url}/#elisa-dingi`;
export const WEBSITE_ID = `${site.url}/#website`;

const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress: site.address.street,
  postalCode: site.address.postalCode,
  addressLocality: site.address.city,
  addressRegion: site.address.province,
  addressCountry: site.address.countryCode,
};

// I giorni come li scrive site.days ('lun', 'mar'… oppure per esteso).
const DAYS: Record<string, string> = {
  lun: 'Monday',
  mar: 'Tuesday',
  mer: 'Wednesday',
  gio: 'Thursday',
  ven: 'Friday',
  sab: 'Saturday',
  dom: 'Sunday',
};

/**
 * Gli orari di ricevimento, solo quando in site.ts ci sono sia i giorni
 * (days) sia gli orari (hours, es. "9–19" oppure "9–13 e 15–19": gli stessi
 * per tutti i giorni indicati). Finché uno dei due è vuoto, o non si lascia
 * leggere con certezza, non esce nulla: nessun orario viene mai dedotto o
 * inventato.
 */
export function openingHours(days: string[] = site.days, hours: string = site.hours) {
  if (!days.length || !hours.trim()) return undefined;

  const dayOfWeek = days.map((day) => DAYS[day.trim().toLowerCase().slice(0, 3)]);
  if (dayOfWeek.some((day) => !day)) return undefined;

  // Tutte le ore scritte nel testo, a coppie: apertura e chiusura.
  const times = [...hours.matchAll(/(?<!\d|\d[:.])(\d{1,2})(?:[:.](\d{2}))?(?!\d|[:.]\d)/g)].map((match) => ({
    h: Number(match[1]),
    m: Number(match[2] ?? 0),
  }));
  if (!times.length || times.length % 2 !== 0) return undefined;
  // Più fasce orarie e nomi di giorni nello stesso testo ("lun–ven 9–19, sab
  // 9–13"): gli orari cambiano da un giorno all'altro e non si lasciano
  // attribuire con certezza. Meglio nessun dato che un dato sbagliato.
  if (times.length > 2 && /(^|[^a-zà-ù])(lun|mar|mer|gio|ven|sab|dom)/i.test(hours)) return undefined;
  if (times.some((time) => time.h > 24 || time.m > 59 || (time.h === 24 && time.m > 0))) return undefined;

  const hhmm = (time: { h: number; m: number }) =>
    `${String(time.h).padStart(2, '0')}:${String(time.m).padStart(2, '0')}`;

  const spans: { '@type': 'OpeningHoursSpecification'; dayOfWeek: string[]; opens: string; closes: string }[] = [];
  for (let index = 0; index < times.length; index += 2) {
    const opens = hhmm(times[index]);
    const closes = hhmm(times[index + 1]);
    if (opens >= closes) return undefined;
    spans.push({ '@type': 'OpeningHoursSpecification', dayOfWeek, opens, closes });
  }
  return spans;
}

/** Lo studio: un'attività sanitaria locale a Bologna. */
export function practiceSchema(lang: Lang) {
  const { t, terapie } = getContent(lang);
  const hours = openingHours();
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    '@id': PRACTICE_ID,
    name: `${site.name} - ${t.role}`,
    description: t.home.description,
    url: abs(path('home', lang)),
    image: abs('/images/elisa-dingi.jpg'),
    telephone: site.phoneE164,
    email: site.email,
    address: postalAddress,
    geo: { '@type': 'GeoCoordinates', latitude: site.address.latitude, longitude: site.address.longitude },
    // La mappa: OpenStreetMap con il segnaposto sulle coordinate dello studio.
    hasMap: mapLinks.osm,
    ...(hours ? { openingHoursSpecification: hours } : {}),
    areaServed: { '@type': 'City', name: 'Bologna' },
    founder: { '@id': PERSON_ID },
    employee: { '@id': PERSON_ID },
    ...(site.profiles.length ? { sameAs: site.profiles } : {}),
    availableService: terapie.map((item) => ({
      '@type': 'MedicalTherapy',
      name: item.title,
      description: item.summary,
      url: abs(`${path('therapies', lang)}#${item.id}`),
    })),
    // Gli stessi percorsi come catalogo di servizi: ognuno con il suo
    // indirizzo (l'ancora nella pagina delle terapie) e lo studio come
    // fornitore. Nessun prezzo: l'onorario non è ancora un dato del sito.
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: t.therapies.label,
      url: abs(path('therapies', lang)),
      itemListElement: terapie.map((item) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: item.title,
          description: item.summary,
          url: abs(`${path('therapies', lang)}#${item.id}`),
          provider: { '@id': PRACTICE_ID },
        },
      })),
    },
  };
}

/** La persona: titoli, studi, ambiti di lavoro. */
export function personSchema(lang: Lang) {
  const { t, aree, terapie } = getContent(lang);
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: site.personName,
    honorificPrefix: site.honorific,
    jobTitle: t.role,
    description: t.about.lead,
    url: abs(path('about', lang)),
    image: abs('/images/elisa-dingi.jpg'),
    telephone: site.phoneE164,
    email: site.email,
    address: postalAddress,
    worksFor: { '@id': PRACTICE_ID },
    workLocation: { '@type': 'Place', address: postalAddress },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Università di Bologna' },
      { '@type': 'EducationalOrganization', name: 'Istituto di Analisi Immaginativa, Cremona' },
    ],
    // I titoli: laurea (1995), specializzazione (2002), mediazione familiare
    // (2021). Solo ciò che dice percorso.ts, attraverso credentials.ts.
    hasCredential: credentials(lang)
      .items.filter((item) => item.schema)
      .map((item) => ({
        '@type': 'EducationalOccupationalCredential',
        name: item.title,
        credentialCategory: item.schema!.category,
        ...(item.schema!.level ? { educationalLevel: item.schema!.level } : {}),
        recognizedBy: { '@type': item.schema!.issuer.type, name: item.schema!.issuer.name },
        dateCreated: String(item.year),
      })),
    // L'iscrizione all'Albo compare solo quando in site.ts c'è il numero vero.
    ...(site.alboNumber
      ? {
          identifier: {
            '@type': 'PropertyValue',
            propertyID: "Albo degli Psicologi dell'Emilia-Romagna",
            name: "Numero di iscrizione all'Albo degli Psicologi dell'Emilia-Romagna",
            value: site.alboNumber,
          },
        }
      : {}),
    knowsLanguage: ['it'],
    knowsAbout: [...aree.map((a) => a.title), ...terapie.map((item) => item.title)],
    ...(site.profiles.length ? { sameAs: site.profiles } : {}),
  };
}

export function websiteSchema(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: site.url,
    name: site.name,
    inLanguage: ['it', 'en'],
    publisher: { '@id': PRACTICE_ID },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function faqSchema(faq: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

export function articleSchema(input: {
  lang: Lang;
  title: string;
  description: string;
  path: string;
  date: Date;
  keyword?: string;
  sources: { title: string; url: string }[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: input.title,
    description: input.description,
    inLanguage: input.lang,
    mainEntityOfPage: abs(input.path),
    url: abs(input.path),
    datePublished: input.date.toISOString().slice(0, 10),
    dateModified: input.date.toISOString().slice(0, 10),
    image: abs('/images/natura-colline.jpg'),
    // Finché gli articoli non sono riletti dalla Dott.ssa Dingi, l'autore è lo
    // studio; dopo la revisione lei figura come autrice e revisore.
    author: site.articlesReviewed ? { '@id': PERSON_ID } : { '@id': PRACTICE_ID },
    ...(site.articlesReviewed ? { reviewedBy: { '@id': PERSON_ID } } : {}),
    publisher: { '@id': PRACTICE_ID },
    ...(input.keyword ? { keywords: input.keyword } : {}),
    citation: input.sources.map((source) => ({ '@type': 'CreativeWork', name: source.title, url: source.url })),
  };
}

export const absoluteUrl = abs;
