// Avvisa Bing e gli altri motori che usano IndexNow che le pagine del sito sono
// nuove o cambiate. Da lanciare DOPO che il dominio punta al nuovo sito:
//
//   node scripts/indexnow.mjs
//
// Legge l'elenco delle pagine dalla mappa del sito pubblicata.
const HOST = 'psicologadingi.com';
const KEY = '0157ca56a8e6be0fe150ed90333459b8';

const sitemap = await fetch(`https://${HOST}/sitemap.xml`).then((response) => response.text());
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (!urlList.length) {
  console.error('Nessun indirizzo trovato nella mappa del sito: il dominio punta già al nuovo sito?');
  process.exit(1);
}

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${response.status} ${response.statusText} (${urlList.length} indirizzi)`);
