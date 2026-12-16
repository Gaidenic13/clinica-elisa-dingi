// Dati strutturati (JSON-LD, vocabolario schema.org). Servono ai motori di
// ricerca e agli assistenti AI per capire con certezza chi è lo studio, dove
// si trova, che cosa offre e chi ha scritto che cosa.
import { site } from '../data/site';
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

/** Lo studio: un'attività sanitaria locale a Bologna. */
export function practiceSchema(lang: Lang) {
  const { t, terapie } = getContent(lang);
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
