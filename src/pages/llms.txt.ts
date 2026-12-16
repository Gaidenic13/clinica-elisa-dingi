// llms.txt: una scheda del sito scritta per gli assistenti AI. In poche righe
// dice chi è lo studio, dove si trova, che cosa offre e dove trovare ogni
// contenuto, con il collegamento alla versione Markdown degli articoli.
import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { getContent } from '../i18n/content';
import { categories } from '../data/categories';
import { articlePath, categoryPath, routes } from '../i18n';
import { getArticles, slugOf } from '../lib/blog';

const abs = (p: string) => new URL(p, site.url).href;

export const GET: APIRoute = async () => {
  const it = getContent('it');
  const en = getContent('en');
  const [articlesIt, articlesEn] = await Promise.all([getArticles('it'), getArticles('en')]);

  const lines = [
    `# ${site.name} - psicologa e psicoterapeuta a Bologna`,
    '',
    `> ${it.t.home.description}`,
    '',
    'Fatti essenziali (in italiano, lingua principale del sito):',
    '',
    `- Chi: ${site.name}, psicologa e psicoterapeuta. Laurea in Psicologia Clinica e di Comunità (Università di Bologna, 1995), specializzazione in Psicoterapia (Istituto di Analisi Immaginativa di Cremona, 2002), libera professione dal 2001.`,
    `- Dove: ${site.address.street}, ${site.address.postalCode} ${site.address.city} (zona ${site.address.neighbourhood}, quartiere ${site.address.district}), Italia.`,
    `- Contatti: telefono e WhatsApp ${site.phone}, email ${site.email}.`,
    '- Approccio: psicodinamico. Sedute in genere settimanali; ogni due settimane per le terapie di coppia.',
    `- Percorsi: ${it.terapie.map((item) => item.title).join(', ')}, mediazione familiare.`,
    `- Aree di intervento: ${it.aree.map((area) => area.title).join(', ')}, dipendenze.`,
    '- Primo contatto: per telefono, WhatsApp o email; segue un primo colloquio in studio. Non serve la richiesta del medico.',
    '',
    'Il sito non pubblica tariffe, orari, durata delle sedute né testimonianze: per queste informazioni occorre contattare lo studio.',
    '',
    '## Pagine',
    '',
    `- [Home](${abs(routes.home.it)}): presentazione dello studio, aree di intervento, domande frequenti, contatti.`,
    `- [Mi presento](${abs(routes.about.it)}): formazione ed esperienza professionale.`,
    `- [Terapie e supporto](${abs(routes.therapies.it)}): i percorsi proposti, uno per uno.`,
    ...(site.blogPublished
      ? [
          `- [Articoli](${abs(routes.blog.it)}): elenco degli articoli, per categoria.`,
          ...categories.map(
            (category) => `- [Articoli: ${category.name.it}](${abs(categoryPath(category.slug.it, 'it'))}): ${category.description.it}`
          ),
        ]
      : []),
    `- [Contatti](${abs(routes.contact.it)}): telefono, WhatsApp, email, indirizzo dello studio, mappa e come arrivare.`,
    `- [Primo colloquio](${abs(routes.firstSession.it)}): richiesta di primo colloquio in sei passi, inviata dall'app WhatsApp o email di chi scrive; che cosa aspettarsi dal primo incontro.`,
    `- [Aiuto urgente](${abs(routes.urgent.it)}): lo studio non è un servizio di emergenza; numeri nazionali (112, 1522).`,
    `- [Privacy](${abs(routes.privacy.it)}), [Cookie](${abs(routes.cookies.it)}), [Note legali](${abs(routes.legal.it)}), [Accessibilità](${abs(routes.accessibility.it)})`,
    '',
  ];

  if (articlesIt.length) {
    lines.push('## Articoli (italiano)', '');
    articlesIt.forEach((article) => {
      const url = abs(articlePath(slugOf(article), 'it')).replace(/\/$/, '.md');
      lines.push(`- [${article.data.title}](${url}): ${article.data.description}`);
    });
    lines.push('');
  }

  lines.push(
    '## English',
    '',
    `> ${en.t.home.description}`,
    '',
    `- [Home](${abs(routes.home.en)})`,
    `- [About](${abs(routes.about.en)})`,
    `- [Therapies](${abs(routes.therapies.en)})`,
    ...(site.blogPublished ? [`- [Articles](${abs(routes.blog.en)})`] : []),
    `- [Contact](${abs(routes.contact.en)})`,
    `- [First session](${abs(routes.firstSession.en)})`,
    `- [Urgent help](${abs(routes.urgent.en)})`,
    `- [Privacy](${abs(routes.privacy.en)}), [Cookies](${abs(routes.cookies.en)}), [Legal notice](${abs(routes.legal.en)}), [Accessibility](${abs(routes.accessibility.en)})`,
    ''
  );

  if (articlesEn.length) {
    lines.push('## Articles (English)', '');
    articlesEn.forEach((article) => {
      const url = abs(articlePath(slugOf(article), 'en')).replace(/\/$/, '.md');
      lines.push(`- [${article.data.title}](${url}): ${article.data.description}`);
    });
    lines.push('');
  }

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
