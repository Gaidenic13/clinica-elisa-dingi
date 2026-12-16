#!/usr/bin/env node
// Costruisce src/data/studio-map.ts: la mappa dello studio DISEGNATA DA NOI a
// partire dai dati di OpenStreetMap, e i due percorsi a piedi (da Porta
// Saragozza e dalla stazione di Bologna Centrale).
//
// Si lancia a mano, non durante la build del sito:
//
//   node scripts/build-studio-map.mjs
//   node scripts/build-studio-map.mjs --cache /percorso/di/una/cartella
//
// Con --cache le risposte dei servizi vengono salvate in quella cartella e
// riusate alle esecuzioni successive: si può ritoccare il disegno senza
// interrogare di nuovo i servizi (per aggiornare i dati basta svuotarla).
// Con STUDIO_MAP_DEBUG=1 elenca anche le vie rimaste senza nome.
//
// Che cosa esce da questo computer: UNA richiesta a Overpass (le strade, il
// verde e gli edifici attorno alle coordinate pubbliche dello studio, la porta
// storica e la stazione, cercate per nome) e DUE richieste al servizio di
// percorsi a piedi (solo coordinate). Nessun nome di persona, nessuna email.
// Chi guarda la mappa sul sito non fa nessuna richiesta a terzi: il disegno è
// dentro la pagina.
//
// Le cifre dei percorsi (metri, secondi) si scrivono così come le restituisce
// il servizio, con il suo nome e la data. Se il servizio non risponde, per
// Porta Saragozza si calcola il percorso più breve sulle strade scaricate
// (solo la distanza: la durata non si inventa) e la stazione resta senza
// cifre: nel sito comparirà [DA COMPLETARE: …].
//
// Nessuna dipendenza: serve solo Node 18 o più recente.

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE_FILE = path.join(ROOT, 'src/data/site.ts');
const OUT_FILE = path.join(ROOT, 'src/data/studio-map.ts');

const USER_AGENT = 'studio-map-builder/1.0';
const OVERPASS_URL = 'https://overpass-api.de/api/interpreter';
const OVERPASS_NAME = 'Overpass API (overpass-api.de)';
const ROUTER_URL = 'https://routing.openstreetmap.de/routed-foot/route/v1/foot/';
const ROUTER_NAME = 'routing.openstreetmap.de (OSRM, profilo a piedi)';
const ATTRIBUTION = '© OpenStreetMap contributors';
const ATTRIBUTION_HREF = 'https://www.openstreetmap.org/copyright';

// ---- Il riquadro della mappa ------------------------------------------------
// In metri dal segnaposto: x verso est, y verso sud (come nell'SVG).
// Porta Saragozza è a circa 1,2 km a sud-est dello studio: il riquadro non è
// centrato sul segnaposto, lo tiene in alto a sinistra e arriva fino alla
// porta, così il percorso a piedi si vede per intero.
const FRAME = { x0: -420, y0: -340, x1: 1180, y1: 900 };
// Margine in più nella richiesta, perché le linee arrivino fino al bordo.
const FETCH_MARGIN = 40;
// Gli edifici si prendono solo attorno allo studio: servono a riconoscere
// l'isolato quando si ingrandisce, non a riempire tutto il quartiere.
const BUILDINGS_RADIUS = 130;
// Raggio in cui si cercano i numeri civici, per controllare il segnaposto.
const ADDRESS_RADIUS = 120;

// ---- Semplificazione ---------------------------------------------------------
// Il percorso si semplifica di più: i piccoli scarti degli attraversamenti
// pedonali, a questa scala, sarebbero solo tremolii.
const TOLERANCE = { main: 0.5, minor: 0.8, green: 3, buildings: 0.8, route: 4 };
// Superfici minime (m²): sotto queste soglie il verde è solo rumore.
const MIN_AREA = { park: 600, garden: 2500, grass: 2500, building: 50 };

const MAIN = new Set(['motorway', 'trunk', 'primary', 'secondary', 'tertiary']);
const MINOR = new Set(['unclassified', 'residential', 'living_street', 'pedestrian', 'footway']);

// ---- Etichette ----------------------------------------------------------------
// Tre livelli: 0 si vede sempre (anche sul telefono, a mappa intera), 1 quando
// c'è più spazio (schermo largo o primo ingrandimento), 2 da vicino.
// ppm = pixel per metro a cui il livello deve stare senza sovrapposizioni.
const TIERS = [
  { ppm: 0.215, total: 5 },
  { ppm: 0.4, total: 13 },
  { ppm: 0.8, total: 30 },
];
const LABEL_PX = 11.5; // corpo del testo, in pixel sullo schermo
const CHAR_EM = 0.5; // larghezza media di un carattere di Source Sans 3
const LABEL_GAP_PX = 3; // distanza fra il nome e la linea della strada

// =============================================================================

const args = process.argv.slice(2);
const cacheDir = args.includes('--cache') ? path.resolve(args[args.indexOf('--cache') + 1] ?? '') : null;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const round1 = (n) => Math.round(n * 10) / 10;

/** Una risposta JSON, dalla cartella di cache se c'è, altrimenti dalla rete. */
async function cached(name, load) {
  if (cacheDir) {
    try {
      return JSON.parse(await readFile(path.join(cacheDir, name), 'utf8'));
    } catch {}
  }
  const data = await load();
  if (cacheDir) {
    await mkdir(cacheDir, { recursive: true });
    await writeFile(path.join(cacheDir, name), JSON.stringify(data));
  }
  return data;
}

async function fetchJson(url, options = {}, tries = 6) {
  let lastError;
  for (let attempt = 1; attempt <= tries; attempt++) {
    try {
      const response = await fetch(url, {
        ...options,
        headers: { 'User-Agent': USER_AGENT, Accept: 'application/json', ...(options.headers ?? {}) },
        signal: AbortSignal.timeout(120000),
      });
      if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
      return await response.json();
    } catch (error) {
      lastError = error;
      // Con calma: se il servizio è occupato si aspetta, ogni volta il doppio
      // (10, 20, 40, 80, 160 secondi), come chiede Overpass.
      if (attempt < tries) {
        const wait = 10000 * 2 ** (attempt - 1);
        console.log(`  ${error.message}: nuovo tentativo fra ${wait / 1000} s`);
        await sleep(wait);
      }
    }
  }
  throw lastError;
}

// ---- Geometria -----------------------------------------------------------------

const EARTH = 6371008.8;
const RAD = Math.PI / 180;

/** Proiezione equirettangolare attorno al segnaposto: metri, y verso sud. */
function projector(lat0, lon0) {
  const kx = Math.cos(lat0 * RAD) * EARTH * RAD;
  const ky = EARTH * RAD;
  const project = (lat, lon) => [(lon - lon0) * kx, -(lat - lat0) * ky];
  project.inverse = (x, y) => [lat0 - y / ky, lon0 + x / kx];
  return project;
}

const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

function lineLength(points) {
  let total = 0;
  for (let i = 1; i < points.length; i++) total += dist(points[i - 1], points[i]);
  return total;
}

function ringArea(points) {
  let sum = 0;
  for (let i = 0; i < points.length; i++) {
    const a = points[i];
    const b = points[(i + 1) % points.length];
    sum += a[0] * b[1] - b[0] * a[1];
  }
  return Math.abs(sum) / 2;
}

function pointToSegment(p, a, b) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len2 = dx * dx + dy * dy;
  let t = len2 ? ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / len2 : 0;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy));
}

function pointToLine(p, points) {
  let best = Infinity;
  for (let i = 1; i < points.length; i++) best = Math.min(best, pointToSegment(p, points[i - 1], points[i]));
  return best;
}

/** Douglas–Peucker. */
function simplify(points, tolerance) {
  if (points.length < 3) return points.slice();
  const keep = new Uint8Array(points.length);
  keep[0] = keep[points.length - 1] = 1;
  const stack = [[0, points.length - 1]];
  while (stack.length) {
    const [first, last] = stack.pop();
    let worst = 0;
    let index = -1;
    for (let i = first + 1; i < last; i++) {
      const d = pointToSegment(points[i], points[first], points[last]);
      if (d > worst) {
        worst = d;
        index = i;
      }
    }
    if (index > -1 && worst > tolerance) {
      keep[index] = 1;
      stack.push([first, index], [index, last]);
    }
  }
  return points.filter((_, i) => keep[i]);
}

/** Un anello chiuso (senza il punto finale ripetuto), semplificato. */
function simplifyRing(ring, tolerance) {
  if (ring.length < 5) return ring;
  // Si taglia l'anello nel punto più lontano dal primo e si semplificano le due metà.
  let far = 0;
  let farDist = -1;
  for (let i = 1; i < ring.length; i++) {
    const d = dist(ring[0], ring[i]);
    if (d > farDist) {
      farDist = d;
      far = i;
    }
  }
  const a = simplify(ring.slice(0, far + 1), tolerance);
  const b = simplify([...ring.slice(far), ring[0]], tolerance);
  return [...a.slice(0, -1), ...b.slice(0, -1)];
}

/** Taglia un segmento sul riquadro (Liang–Barsky). */
function clipSegment(a, b, f) {
  let t0 = 0;
  let t1 = 1;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const checks = [
    [-dx, a[0] - f.x0],
    [dx, f.x1 - a[0]],
    [-dy, a[1] - f.y0],
    [dy, f.y1 - a[1]],
  ];
  for (const [p, q] of checks) {
    if (p === 0) {
      if (q < 0) return null;
    } else {
      const r = q / p;
      if (p < 0) {
        if (r > t1) return null;
        if (r > t0) t0 = r;
      } else {
        if (r < t0) return null;
        if (r < t1) t1 = r;
      }
    }
  }
  return [
    [a[0] + t0 * dx, a[1] + t0 * dy],
    [a[0] + t1 * dx, a[1] + t1 * dy],
    t1 < 1,
  ];
}

/** Taglia una linea spezzata sul riquadro: può dividersi in più pezzi. */
function clipLine(points, f) {
  const pieces = [];
  let current = null;
  for (let i = 1; i < points.length; i++) {
    const clipped = clipSegment(points[i - 1], points[i], f);
    if (!clipped) {
      current = null;
      continue;
    }
    const [a, b, cutAtEnd] = clipped;
    if (current && dist(current[current.length - 1], a) < 1e-6) current.push(b);
    else {
      current = [a, b];
      pieces.push(current);
    }
    if (cutAtEnd) current = null;
  }
  return pieces.filter((piece) => lineLength(piece) > 0.5);
}

/** Taglia un poligono sul riquadro (Sutherland–Hodgman). */
function clipRing(ring, f) {
  const edges = [
    [(p) => p[0] >= f.x0, (a, b) => [f.x0, a[1] + ((b[1] - a[1]) * (f.x0 - a[0])) / (b[0] - a[0])]],
    [(p) => p[0] <= f.x1, (a, b) => [f.x1, a[1] + ((b[1] - a[1]) * (f.x1 - a[0])) / (b[0] - a[0])]],
    [(p) => p[1] >= f.y0, (a, b) => [a[0] + ((b[0] - a[0]) * (f.y0 - a[1])) / (b[1] - a[1]), f.y0]],
    [(p) => p[1] <= f.y1, (a, b) => [a[0] + ((b[0] - a[0]) * (f.y1 - a[1])) / (b[1] - a[1]), f.y1]],
  ];
  let output = ring;
  for (const [inside, cross] of edges) {
    const input = output;
    output = [];
    for (let i = 0; i < input.length; i++) {
      const current = input[i];
      const previous = input[(i + input.length - 1) % input.length];
      if (inside(current)) {
        if (!inside(previous)) output.push(cross(previous, current));
        output.push(current);
      } else if (inside(previous)) output.push(cross(previous, current));
    }
    if (!output.length) return [];
  }
  return output;
}

/**
 * Unisce le vie che si toccano testa a testa (dove si incontrano solo due
 * estremi): meno pezzi, un disegno più pulito e più leggero.
 */
function chain(ways) {
  const ends = new Map();
  const inner = new Set();
  const open = [];
  const closed = [];
  for (const way of ways) {
    if (way.nodes[0] === way.nodes[way.nodes.length - 1]) {
      closed.push(way);
      continue;
    }
    open.push(way);
    for (const node of [way.nodes[0], way.nodes[way.nodes.length - 1]]) {
      if (!ends.has(node)) ends.set(node, []);
      ends.get(node).push(way);
    }
    for (const node of way.nodes.slice(1, -1)) inner.add(node);
  }
  for (const way of closed) for (const node of way.nodes) inner.add(node);
  const joinable = (node) => ends.get(node)?.length === 2 && !inner.has(node);

  const used = new Set();
  const result = closed.map((way) => ({ nodes: way.nodes.slice(), points: way.points.slice() }));
  for (const start of open) {
    if (used.has(start)) continue;
    used.add(start);
    let nodes = start.nodes.slice();
    let points = start.points.slice();
    // In avanti, poi all'indietro.
    for (const forward of [true, false]) {
      for (;;) {
        const tip = forward ? nodes[nodes.length - 1] : nodes[0];
        if (!joinable(tip)) break;
        const next = ends.get(tip).find((way) => !used.has(way));
        if (!next) break;
        used.add(next);
        let addNodes = next.nodes;
        let addPoints = next.points;
        const startsAtTip = addNodes[0] === tip;
        if (forward) {
          if (!startsAtTip) {
            addNodes = addNodes.slice().reverse();
            addPoints = addPoints.slice().reverse();
          }
          nodes = nodes.concat(addNodes.slice(1));
          points = points.concat(addPoints.slice(1));
        } else {
          if (startsAtTip) {
            addNodes = addNodes.slice().reverse();
            addPoints = addPoints.slice().reverse();
          }
          nodes = addNodes.slice(0, -1).concat(nodes);
          points = addPoints.slice(0, -1).concat(points);
        }
      }
    }
    result.push({ nodes, points });
  }
  return result;
}

/** Il punto a una certa distanza lungo una linea, con la direzione in quel punto. */
function along(points, distance) {
  let left = distance;
  for (let i = 1; i < points.length; i++) {
    const step = dist(points[i - 1], points[i]);
    if (left <= step || i === points.length - 1) {
      const t = step ? Math.max(0, Math.min(1, left / step)) : 0;
      return [
        points[i - 1][0] + (points[i][0] - points[i - 1][0]) * t,
        points[i - 1][1] + (points[i][1] - points[i - 1][1]) * t,
      ];
    }
    left -= step;
  }
  return points[points.length - 1];
}

// ---- Dati -------------------------------------------------------------------------

async function readPin() {
  const source = await readFile(SITE_FILE, 'utf8');
  const lat = Number(source.match(/latitude:\s*(-?[\d.]+)/)?.[1]);
  const lon = Number(source.match(/longitude:\s*(-?[\d.]+)/)?.[1]);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) throw new Error('Coordinate non trovate in src/data/site.ts');
  return { lat, lon };
}

function overpassQuery(pin, project) {
  const [north, west] = project.inverse(FRAME.x0 - FETCH_MARGIN, FRAME.y0 - FETCH_MARGIN);
  const [south, east] = project.inverse(FRAME.x1 + FETCH_MARGIN, FRAME.y1 + FETCH_MARGIN);
  const box = [south, west, north, east].map((n) => n.toFixed(5)).join(',');
  const at = `${pin.lat},${pin.lon}`;
  return `[out:json][timeout:120];
(
  way["highway"~"^(motorway|trunk|primary|secondary|tertiary|unclassified|residential|living_street|pedestrian)(_link)?$"](${box});
  way["highway"="footway"]["name"](${box});
  way["leisure"~"^(park|garden)$"](${box});
  relation["leisure"~"^(park|garden)$"](${box});
  way["landuse"="grass"](${box});
  way["building"](around:${BUILDINGS_RADIUS + 30},${at});
  node["addr:housenumber"](around:${ADDRESS_RADIUS},${at});
  nwr["historic"="city_gate"]["name"="Porta Saragozza"](around:3000,${at});
  node["railway"="station"]["name"="Bologna Centrale"](around:6000,${at});
);
out geom;`;
}

async function loadOverpass(query) {
  return cached('overpass.json', async () => {
    console.log('Overpass: una richiesta…');
    const data = await fetchJson(OVERPASS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `data=${encodeURIComponent(query)}`,
    });
    data.fetchedAt = new Date().toISOString();
    return data;
  });
}

async function loadRoute(name, from, to) {
  try {
    return await cached(`route-${name}.json`, async () => {
      console.log(`Percorso a piedi (${name}): una richiesta…`);
      await sleep(1500);
      const coordinates = `${from.lon},${from.lat};${to.lon},${to.lat}`;
      const data = await fetchJson(`${ROUTER_URL}${coordinates}?overview=full&geometries=geojson&steps=false`);
      if (data.code !== 'Ok' || !data.routes?.length) throw new Error(`risposta ${data.code}`);
      data.fetchedAt = new Date().toISOString();
      return data;
    });
  } catch (error) {
    console.warn(`Il servizio di percorsi non ha risposto per "${name}": ${error.message}`);
    return null;
  }
}

/**
 * Riserva: il percorso più breve sul grafo delle strade scaricate (Dijkstra).
 * Dà solo la distanza: la durata non si inventa.
 */
function shortestOnGraph(streets, from, to) {
  const nodes = new Map();
  const edges = new Map();
  const link = (a, b, length) => {
    if (!edges.has(a)) edges.set(a, []);
    edges.get(a).push([b, length]);
  };
  for (const way of streets) {
    for (let i = 0; i < way.nodes.length; i++) {
      nodes.set(way.nodes[i], way.points[i]);
      if (i) {
        const length = dist(way.points[i - 1], way.points[i]);
        link(way.nodes[i - 1], way.nodes[i], length);
        link(way.nodes[i], way.nodes[i - 1], length);
      }
    }
  }
  const nearest = (point) => {
    let best = null;
    let bestDist = Infinity;
    for (const [id, p] of nodes) {
      const d = dist(point, p);
      if (d < bestDist) {
        bestDist = d;
        best = id;
      }
    }
    return [best, bestDist];
  };
  const [start, snapFrom] = nearest(from);
  const [goal, snapTo] = nearest(to);
  const best = new Map([[start, 0]]);
  const previous = new Map();
  const queue = [[0, start]];
  while (queue.length) {
    queue.sort((a, b) => a[0] - b[0]);
    const [cost, node] = queue.shift();
    if (node === goal) break;
    if (cost > (best.get(node) ?? Infinity)) continue;
    for (const [next, length] of edges.get(node) ?? []) {
      const total = cost + length;
      if (total < (best.get(next) ?? Infinity)) {
        best.set(next, total);
        previous.set(next, node);
        queue.push([total, next]);
      }
    }
  }
  if (!best.has(goal)) return null;
  const line = [];
  for (let node = goal; node !== undefined; node = previous.get(node)) line.unshift(nodes.get(node));
  return { distance: best.get(goal), line, snapFrom, snapTo };
}

// ---- Etichette ----------------------------------------------------------------------

function labelWidthPx(text) {
  return text.length * LABEL_PX * CHAR_EM + 4;
}

/** I cerchi che approssimano l'ingombro di un'etichetta, in metri. */
function labelCircles(label, ppm, factor = 0.6) {
  const height = (LABEL_PX * 1.15) / ppm;
  const width = labelWidthPx(label.name) / ppm;
  const angle = label.angle * RAD;
  const ux = Math.cos(angle);
  const uy = Math.sin(angle);
  // Il testo sta accanto alla linea (sopra se side è 1, sotto se è -1): il suo
  // centro è spostato lungo la normale.
  const offset = (label.side * (LABEL_PX * 0.5 + LABEL_GAP_PX + (label.side < 0 ? 1.5 : 0))) / ppm;
  const cx = label.x + uy * offset;
  const cy = label.y - ux * offset;
  const radius = height * factor;
  const count = Math.max(1, Math.ceil(width / height));
  const circles = [];
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0 : (i / (count - 1) - 0.5) * (width - height);
    circles.push([cx + ux * t, cy + uy * t, radius]);
  }
  return circles;
}

/** Un rettangolo sullo schermo (in pixel attorno a un punto) reso come cerchi in metri. */
function boxCircles(x, y, box, ppm) {
  const [left, top, right, bottom] = box.map((n) => n / ppm);
  const height = bottom - top;
  const width = right - left;
  const radius = Math.min(width, height) * 0.6;
  const cols = Math.max(1, Math.ceil(width / Math.min(width, height)));
  const rows = Math.max(1, Math.ceil(height / Math.min(width, height)));
  const circles = [];
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++)
      circles.push([x + left + ((i + 0.5) * width) / cols, y + top + ((j + 0.5) * height) / rows, radius]);
  return circles;
}

const collide = (a, b) => a.some((p) => b.some((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < p[2] + q[2]));

function placeLabels(streets, fixed, pinStreet, routeLine, mainLines) {
  // Per ogni nome: i pezzi dentro il riquadro, la classe, la lunghezza, la distanza dallo studio.
  const byName = new Map();
  for (const street of streets) {
    if (!street.name) continue;
    if (!byName.has(street.name)) byName.set(street.name, { name: street.name, main: false, ways: [] });
    const entry = byName.get(street.name);
    entry.main = entry.main || street.main;
    entry.ways.push(street);
  }
  // Il percorso a piedi, a campioni: i nomi non lo devono coprire, e le vie
  // lungo cui passa sono le prime a ricevere il nome.
  const ROUTE_STEP = 10;
  const routeSamples = [];
  if (routeLine) for (let d = 0; d <= lineLength(routeLine); d += ROUTE_STEP) routeSamples.push(along(routeLine, d));
  const routeCircles = (ppm) => routeSamples.map((p) => [p[0], p[1], 2 / ppm]);
  // Anche le strade principali, a campioni: un nome non deve finire sopra la
  // linea di un'altra principale (i viali hanno due carreggiate vicine).
  const mainSamples = [];
  for (const line of mainLines) for (let d = 0; d <= lineLength(line); d += 8) mainSamples.push(along(line, d));
  const mainCircles = (ppm) => mainSamples.map((p) => [p[0], p[1], 1 / ppm]);

  const candidates = [];
  for (const entry of byName.values()) {
    const pieces = chain(entry.ways)
      .flatMap((line) => clipLine(line.points, FRAME))
      .map((piece) => simplify(piece, 1));
    if (!pieces.length) continue;
    entry.pieces = pieces;
    entry.length = pieces.reduce((sum, piece) => sum + lineLength(piece), 0);
    entry.distance = Math.min(...pieces.map((piece) => pointToLine([0, 0], piece)));
    // Quanti metri del percorso a piedi corrono lungo questa via.
    entry.onRoute = routeSamples.filter((p) => pieces.some((piece) => pointToLine(p, piece) < 14)).length * ROUTE_STEP;
    if (entry.name === pinStreet) continue; // il nome della via dello studio sta nel cartellino del segnaposto
    candidates.push(entry);
  }

  const placed = [];
  const inset = (ppm) => 10 / ppm;

  /** Cerca un posto per il nome lungo la via, senza sovrapposizioni a quella scala. */
  function tryPlace(entry, tier, focus) {
    const ppm = TIERS[tier].ppm;
    const width = labelWidthPx(entry.name) / ppm;
    const height = (LABEL_PX * 1.15) / ppm;
    const options = [];
    for (const piece of entry.pieces) {
      const length = lineLength(piece);
      if (length < width * 0.72) continue;
      const span = Math.min(width, length);
      const step = Math.max(12, height * 0.5);
      for (let d = span / 2; d <= length - span / 2 + 0.01; d += step) {
        const a = along(piece, d - span / 2);
        const b = along(piece, d + span / 2);
        const mid = along(piece, d);
        // Quanto la via si discosta dalla corda: i nomi stanno sui tratti dritti.
        let bend = pointToSegment(mid, a, b);
        for (const k of [0.25, 0.75]) bend = Math.max(bend, pointToSegment(along(piece, d - span / 2 + span * k), a, b));
        if (bend > height * 0.3) continue;
        let angle = Math.atan2(b[1] - a[1], b[0] - a[0]) / RAD;
        if (angle > 90) angle -= 180;
        if (angle <= -90) angle += 180;
        const x = (a[0] + b[0]) / 2;
        const y = (a[1] + b[1]) / 2;
        options.push({ x, y, angle, score: dist([x, y], focus) + bend * 6 + Math.abs(angle) * 0.6 });
      }
    }
    options.sort((p, q) => p.score - q.score);
    const obstacles = fixed(tier);
    // Lungo le vie del percorso il nome sta per forza accanto alla linea verde:
    // lì basta che non la tocchi.
    const walkedStreet = entry.onRoute >= 60;
    const path = walkedStreet ? mainCircles(ppm) : [...routeCircles(ppm), ...mainCircles(ppm)];
    const walkedPath = routeSamples.map((p) => [p[0], p[1], 1 / ppm]);
    for (const option of options) {
      // Prima sopra la linea, poi sotto.
      for (const side of [1, -1]) {
        const label = { name: entry.name, x: option.x, y: option.y, angle: option.angle, side, tier, main: entry.main };
        const circles = labelCircles(label, ppm);
        const m = inset(ppm);
        if (circles.some(([cx, cy, r]) => cx - r < FRAME.x0 + m || cx + r > FRAME.x1 - m || cy - r < FRAME.y0 + m || cy + r > FRAME.y1 - m))
          continue;
        if (obstacles.some((other) => collide(circles, other))) continue;
        if (collide(labelCircles(label, ppm, 0.45), path)) continue;
        if (walkedStreet && collide(labelCircles(label, ppm, 0.34), walkedPath)) continue;
        if (placed.some((other) => collide(circles, labelCircles(other, ppm)))) continue;
        placed.push(label);
        return true;
      }
    }
    return false;
  }

  const centre = [(FRAME.x0 + FRAME.x1) / 2, (FRAME.y0 + FRAME.y1) / 2];
  const mains = candidates.filter((entry) => entry.main).sort((a, b) => b.length - a.length);
  const minors = candidates.filter((entry) => !entry.main);
  const walked = candidates.filter((entry) => entry.onRoute >= 60).sort((a, b) => b.onRoute - a.onRoute);

  // Livello 0: le vie lungo cui passa il percorso a piedi, poi le strade
  // principali più lunghe nel riquadro.
  for (const entry of [...walked.filter((entry) => entry.onRoute >= 250), ...mains]) {
    if (placed.length >= TIERS[0].total) break;
    if (entry.done || entry.length < 260) continue;
    if (tryPlace(entry, 0, centre)) entry.done = true;
  }
  // Livello 1: le altre vie del percorso e le altre principali (prima quelle
  // lunghe e vicine allo studio), poi le vie più vicine allo studio.
  const weight = (entry) => entry.length / (120 + entry.distance);
  const mainsNear = mains.slice().sort((a, b) => weight(b) - weight(a));
  for (const entry of [...walked, ...mainsNear]) {
    if (placed.length >= TIERS[1].total - 3) break;
    if (!entry.done && (entry.length >= 160 || entry.onRoute >= 60) && tryPlace(entry, 1, [0, 0])) entry.done = true;
  }
  const near = minors.slice().sort((a, b) => a.distance - b.distance);
  for (const entry of near) {
    if (placed.length >= TIERS[1].total) break;
    if (entry.distance > 320 || entry.length < 110) continue;
    if (tryPlace(entry, 1, [0, 0])) entry.done = true;
  }
  // Livello 2: da vicino, le vie del percorso, tutte le vie attorno allo studio e le principali rimaste.
  for (const entry of [...walked, ...mainsNear.filter((entry) => entry.distance < 450), ...near, ...mainsNear]) {
    if (placed.length >= TIERS[2].total) break;
    if (entry.done) continue;
    if (!entry.main && (entry.distance > 420 || entry.length < 60)) continue;
    if (tryPlace(entry, 2, [0, 0])) entry.done = true;
  }
  if (process.env.STUDIO_MAP_DEBUG) {
    // Per chi ritocca le regole: le vie rimaste senza nome, le più vicine per prime.
    const rows = candidates
      .filter((entry) => !entry.done)
      .sort((p, q) => p.distance - q.distance)
      .slice(0, 24)
      .map((entry) => `${entry.main ? 'principale' : 'minore'} ${entry.name}: ${Math.round(entry.length)} m nel riquadro, a ${Math.round(entry.distance)} m dallo studio`);
    console.log('Senza nome:\n  ' + rows.join('\n  '));
  }
  return placed;
}

// ---- Uscita ---------------------------------------------------------------------------

const flat = (points) => points.flatMap(([x, y]) => [round1(x), round1(y)]);

function writeLines(lines) {
  return `[\n${lines.map((line) => `    [${flat(line).join(',')}],`).join('\n')}\n  ]`;
}

async function main() {
  const pin = await readPin();
  const project = projector(pin.lat, pin.lon);
  const query = overpassQuery(pin, project);
  const osm = await loadOverpass(query);
  const fetchedAt = (osm.fetchedAt ?? new Date().toISOString()).slice(0, 10);
  const toPoints = (geometry) => geometry.map((p) => project(p.lat, p.lon));

  // ---- Strade ----
  const streets = [];
  for (const element of osm.elements) {
    if (element.type !== 'way' || !element.tags?.highway || !element.geometry) continue;
    const kind = element.tags.highway.replace(/_link$/, '');
    if (!MAIN.has(kind) && !MINOR.has(kind)) continue;
    if (element.tags.area === 'yes') continue; // le piazze pedonali disegnate come superfici
    streets.push({
      nodes: element.nodes,
      points: toPoints(element.geometry),
      name: element.tags.name ?? '',
      main: MAIN.has(kind),
    });
  }
  const drawLines = (main, tolerance) =>
    chain(streets.filter((street) => street.main === main))
      .flatMap((line) => clipLine(line.points, FRAME))
      .map((piece) => simplify(piece, tolerance))
      .filter((piece) => lineLength(piece) > 4);
  const mainLines = drawLines(true, TOLERANCE.main);
  const minorLines = drawLines(false, TOLERANCE.minor);

  // ---- Verde ----
  const rings = [];
  const addRing = (points, kind) => {
    const ring = points.slice();
    if (ring.length > 2 && dist(ring[0], ring[ring.length - 1]) < 0.01) ring.pop();
    if (ring.length < 3) return;
    const clipped = clipRing(ring, FRAME);
    if (clipped.length < 3 || ringArea(clipped) < MIN_AREA[kind]) return;
    const simple = simplifyRing(clipped, TOLERANCE.green);
    if (simple.length >= 3) rings.push(simple);
  };
  const greenKind = (tags) => (tags.leisure === 'park' ? 'park' : tags.leisure === 'garden' ? 'garden' : tags.landuse === 'grass' ? 'grass' : null);
  for (const element of osm.elements) {
    const kind = element.tags && greenKind(element.tags);
    if (!kind) continue;
    if (element.type === 'way' && element.geometry) addRing(toPoints(element.geometry), kind);
    if (element.type === 'relation') {
      // Multipoligoni: si uniscono i tratti esterni fino a chiudere gli anelli.
      const parts = element.members
        .filter((member) => member.type === 'way' && member.role !== 'inner' && member.geometry)
        .map((member) => toPoints(member.geometry));
      while (parts.length) {
        let ring = parts.shift();
        for (let joined = true; joined && dist(ring[0], ring[ring.length - 1]) > 0.01; ) {
          joined = false;
          for (let i = 0; i < parts.length; i++) {
            const part = parts[i];
            const tail = ring[ring.length - 1];
            if (dist(tail, part[0]) < 0.01) ring = ring.concat(part.slice(1));
            else if (dist(tail, part[part.length - 1]) < 0.01) ring = ring.concat(part.slice(0, -1).reverse());
            else continue;
            parts.splice(i, 1);
            joined = true;
            break;
          }
        }
        addRing(ring, kind);
      }
    }
  }

  // ---- Edifici (solo attorno allo studio) ----
  const buildings = [];
  for (const element of osm.elements) {
    if (element.type !== 'way' || !element.tags?.building || !element.geometry) continue;
    const ring = toPoints(element.geometry);
    if (dist(ring[0], ring[ring.length - 1]) < 0.01) ring.pop();
    if (ring.length < 3 || ringArea(ring) < MIN_AREA.building) continue;
    const centre = ring.reduce((sum, p) => [sum[0] + p[0] / ring.length, sum[1] + p[1] / ring.length], [0, 0]);
    if (Math.hypot(centre[0], centre[1]) > BUILDINGS_RADIUS) continue;
    const clipped = clipRing(ring, FRAME);
    if (clipped.length < 3) continue;
    const simple = simplifyRing(clipped, TOLERANCE.buildings);
    if (simple.length >= 3) buildings.push(simple);
  }

  // ---- Porta Saragozza e stazione ----
  const centreOf = (element) => {
    if (element.type === 'node') return { lat: element.lat, lon: element.lon };
    const geometry = element.geometry ?? element.members?.flatMap((member) => member.geometry ?? []) ?? [];
    const lats = geometry.map((p) => p.lat);
    const lons = geometry.map((p) => p.lon);
    return { lat: (Math.min(...lats) + Math.max(...lats)) / 2, lon: (Math.min(...lons) + Math.max(...lons)) / 2 };
  };
  const gateElement = osm.elements.find((e) => e.tags?.historic === 'city_gate' && e.tags?.name === 'Porta Saragozza');
  if (!gateElement) throw new Error('Porta Saragozza non trovata nei dati');
  const gate = centreOf(gateElement);
  const stationElement =
    osm.elements.find((e) => e.tags?.railway === 'station' && e.tags?.name === 'Bologna Centrale' && e.tags?.train === 'yes') ??
    osm.elements.find((e) => e.tags?.railway === 'station' && e.tags?.name === 'Bologna Centrale' && !e.tags?.monorail);
  const station = stationElement ? centreOf(stationElement) : null;
  const gateXY = project(gate.lat, gate.lon);

  // ---- Il numero civico: il segnaposto è dove OpenStreetMap mette l'indirizzo? ----
  const nearestStreet = streets
    .filter((street) => street.name)
    .map((street) => ({ name: street.name, distance: pointToLine([0, 0], street.points) }))
    .sort((a, b) => a.distance - b.distance)[0];
  const pinStreet = nearestStreet?.name ?? '';
  const siteSource = await readFile(SITE_FILE, 'utf8');
  const streetField = siteSource.match(/street:\s*'([^']+)'/)?.[1] ?? '';
  const houseNumber = streetField.match(/(\d+\w*)\s*$/)?.[1] ?? '';
  const addressNode = osm.elements
    .filter((e) => e.tags?.['addr:housenumber'] === houseNumber && (e.tags?.['addr:street'] ?? '') === pinStreet)
    .map((e) => ({ type: e.type, id: e.id, point: project(centreOf(e).lat, centreOf(e).lon) }))
    .sort((a, b) => Math.hypot(...a.point) - Math.hypot(...b.point))[0];

  // ---- Percorsi a piedi ----
  const routes = {};
  const gateRoute = await loadRoute('porta-saragozza', gate, pin);
  if (gateRoute) {
    const route = gateRoute.routes[0];
    const line = route.geometry.coordinates.map(([lon, lat]) => project(lat, lon));
    const inFrame = clipLine(line, FRAME).sort((a, b) => lineLength(b) - lineLength(a));
    routes.gate = {
      distanceM: route.distance,
      durationS: route.duration,
      service: ROUTER_NAME,
      date: (gateRoute.fetchedAt ?? new Date().toISOString()).slice(0, 10),
      snapFromM: round1(gateRoute.waypoints[0].distance),
      snapToM: round1(gateRoute.waypoints[1].distance),
      line: simplify(inFrame[0] ?? line, TOLERANCE.route),
      whole: inFrame.length === 1 && Math.abs(lineLength(inFrame[0]) - lineLength(line)) < 1,
    };
  } else {
    // Riserva: il percorso più breve sulle strade scaricate. Solo la distanza.
    const fallback = shortestOnGraph(streets, gateXY, [0, 0]);
    if (fallback)
      routes.gate = {
        distanceM: round1(fallback.distance),
        durationS: null,
        service: 'percorso più breve sul grafo delle strade scaricate da OpenStreetMap (calcolo di questo script)',
        date: fetchedAt,
        snapFromM: round1(fallback.snapFrom),
        snapToM: round1(fallback.snapTo),
        line: simplify(fallback.line, TOLERANCE.route),
        whole: true,
      };
  }
  const stationRoute = station ? await loadRoute('bologna-centrale', station, pin) : null;
  if (stationRoute) {
    const route = stationRoute.routes[0];
    routes.station = {
      distanceM: route.distance,
      durationS: route.duration,
      service: ROUTER_NAME,
      date: (stationRoute.fetchedAt ?? new Date().toISOString()).slice(0, 10),
      snapFromM: round1(stationRoute.waypoints[0].distance),
      snapToM: round1(stationRoute.waypoints[1].distance),
    };
  }

  // ---- Etichette ----
  // Ciò che i nomi non devono coprire, a ogni scala: il segnaposto con il suo
  // cartellino, la porta con il suo nome, i comandi negli angoli del riquadro.
  const fixed = (tier) => {
    const ppm = TIERS[tier].ppm;
    const items = [
      boxCircles(0, 0, [-14, -36, 14, 3], ppm), // il segnaposto
      boxCircles(0, 0, [-60, -68, 60, -36], ppm), // il cartellino con l'indirizzo, sopra
      boxCircles(gateXY[0], gateXY[1], [-10, -10, 10, 10], ppm), // la porta
      boxCircles(gateXY[0], gateXY[1], [-86, 11, 16, 30], ppm), // il suo nome, sotto
    ];
    if (tier < 2) {
      // Gli angoli occupati dai comandi, a mappa intera. I pulsanti stanno sul
      // disegno solo dove c'è spazio (dai 480 pixel in su): si misurano lì.
      items.push(boxCircles(FRAME.x1, FRAME.y0, [-58, 0, 0, 152], Math.max(ppm, 0.3))); // zoom, in alto a destra
      items.push(boxCircles(FRAME.x0, FRAME.y1, [0, -36, 126, 0], ppm)); // scala, in basso a sinistra
      items.push(boxCircles(FRAME.x1, FRAME.y1, [-186, -24, 0, 0], ppm)); // attribuzione, in basso a destra
    }
    return items;
  };
  const labels = placeLabels(streets, fixed, pinStreet, routes.gate?.line, mainLines);

  // ---- Scrittura ----
  const frame = { x: FRAME.x0, y: FRAME.y0, width: FRAME.x1 - FRAME.x0, height: FRAME.y1 - FRAME.y0 };
  const counts = {
    osmElements: osm.elements.length,
    streetWays: streets.length,
    mainLines: mainLines.length,
    minorLines: minorLines.length,
    green: rings.length,
    buildings: buildings.length,
    labels: labels.length,
    points: [...mainLines, ...minorLines, ...rings, ...buildings].reduce((sum, line) => sum + line.length, 0),
  };
  const routeOut = (route, withLine) =>
    route
      ? `{
      distanceM: ${route.distanceM},
      durationS: ${route.durationS},
      service: ${JSON.stringify(route.service)},
      date: '${route.date}',
      snapFromM: ${route.snapFromM},
      snapToM: ${route.snapToM},${withLine ? `\n      whole: ${route.whole},\n      line: [${flat(route.line).join(',')}],` : ''}
    }`
      : 'null';

  const file = `// GENERATO da scripts/build-studio-map.mjs: non modificare a mano.
// Per aggiornarlo: node scripts/build-studio-map.mjs
//
// La mappa dello studio, disegnata dal sito a partire dai dati di
// OpenStreetMap (${ATTRIBUTION}, licenza ODbL). Coordinate in metri dal
// segnaposto: x verso est, y verso sud. Ogni linea è una fila di numeri
// x0,y0,x1,y1… con un decimale.

/** Una linea o un contorno: x0, y0, x1, y1, … in metri dal segnaposto. */
export type Line = number[];

export interface StreetLabel {
  name: string;
  /** Il punto sulla via attorno a cui sta il nome. */
  x: number;
  y: number;
  /** Gradi, in senso orario, fra -90 e 90: il nome segue la via. */
  angle: number;
  /** 1: il nome sta sopra la linea della via. -1: sotto. */
  side: 1 | -1;
  /** 0: sempre visibile. 1: quando c'è più spazio. 2: da vicino. */
  tier: 0 | 1 | 2;
  main: boolean;
}

export interface WalkRoute {
  /** Metri, come restituiti dal servizio. */
  distanceM: number;
  /** Secondi, come restituiti dal servizio (null: non calcolata). */
  durationS: number | null;
  service: string;
  /** Giorno del calcolo (AAAA-MM-GG). */
  date: string;
  /** Di quanti metri il servizio ha spostato partenza e arrivo per portarli su una via. */
  snapFromM: number;
  snapToM: number;
  /** true se il percorso sta tutto dentro il riquadro. */
  whole?: boolean;
  line?: Line;
}

export const studioMap = {
  fetchedAt: '${fetchedAt}',
  osmBase: ${JSON.stringify(osm.osm3s?.timestamp_osm_base ?? '')},
  source: ${JSON.stringify(OVERPASS_NAME)},
  attribution: ${JSON.stringify(ATTRIBUTION)},
  attributionHref: ${JSON.stringify(ATTRIBUTION_HREF)},
  /** Il riquadro, in metri dal segnaposto. */
  frame: ${JSON.stringify(frame)},
  pin: {
    lat: ${pin.lat},
    lon: ${pin.lon},
    x: 0,
    y: 0,
    /** La via più vicina al segnaposto secondo i dati. */
    street: ${JSON.stringify(pinStreet)},
    streetDistanceM: ${round1(nearestStreet?.distance ?? 0)},
    /** Il numero civico ${houseNumber} di quella via in OpenStreetMap, e quanto dista dal segnaposto. */
    address: ${addressNode ? `{ osm: '${addressNode.type}/${addressNode.id}', offsetM: ${round1(Math.hypot(...addressNode.point))} }` : 'null'} as { osm: string; offsetM: number } | null,
  },
  gate: { name: 'Porta Saragozza', lat: ${gate.lat}, lon: ${gate.lon}, x: ${round1(gateXY[0])}, y: ${round1(gateXY[1])} },
  station: ${station ? `{ name: 'Bologna Centrale', lat: ${station.lat}, lon: ${station.lon} }` : 'null'},
  counts: ${JSON.stringify(counts)},
  routes: {
    /** Da Porta Saragozza allo studio: è il tratto disegnato sulla mappa. */
    gate: ${routeOut(routes.gate, true)} as WalkRoute | null,
    /** Dalla stazione di Bologna Centrale: solo le cifre, nel testo. */
    station: ${routeOut(routes.station, false)} as WalkRoute | null,
  },
  labels: [
${labels.map((label) => `    { name: ${JSON.stringify(label.name)}, x: ${round1(label.x)}, y: ${round1(label.y)}, angle: ${round1(label.angle)}, side: ${label.side}, tier: ${label.tier}, main: ${label.main} },`).join('\n')}
  ] as StreetLabel[],
  /** Strade principali (primarie, secondarie, terziarie). */
  main: ${writeLines(mainLines)} as Line[],
  /** Strade minori (residenziali, pedonali, percorsi con un nome). */
  minor: ${writeLines(minorLines)} as Line[],
  /** Parchi, giardini, prati: contorni chiusi. */
  green: ${writeLines(rings)} as Line[],
  /** Edifici entro ${BUILDINGS_RADIUS} m dallo studio: contorni chiusi. */
  buildings: ${writeLines(buildings)} as Line[],
};
`;
  await writeFile(OUT_FILE, file);

  console.log(`\nScritto ${path.relative(ROOT, OUT_FILE)} (${(file.length / 1024).toFixed(1)} KB)`);
  console.log('Dati OSM del', osm.osm3s?.timestamp_osm_base, '· scaricati il', fetchedAt);
  console.log('Conteggi:', counts);
  console.log('Via del segnaposto:', pinStreet, `(${round1(nearestStreet?.distance ?? 0)} m)`, '· civico in OSM:', addressNode ?? 'non trovato');
  console.log('Porta Saragozza:', gate, '→', gateXY.map(round1));
  console.log('Stazione:', station);
  for (const [name, route] of Object.entries(routes))
    console.log(`Percorso ${name}: ${route.distanceM} m, ${route.durationS} s (${route.durationS ? (route.durationS / 60).toFixed(1) : '?'} min), agganci ${route.snapFromM} m / ${route.snapToM} m`);
  console.log('Etichette:', labels.map((label) => `${label.tier}:${label.name}`).join(' · '));

  // Ciò che va guardato prima di usare il risultato.
  if (!addressNode) console.warn(`ATTENZIONE: in OpenStreetMap non trovo il civico ${houseNumber} di ${pinStreet} vicino al segnaposto.`);
  else if (Math.hypot(...addressNode.point) > 25) console.warn('ATTENZIONE: il segnaposto è a più di 25 m dal civico registrato in OpenStreetMap: controllare le coordinate in src/data/site.ts.');
  if (routes.gate && !routes.gate.whole) console.warn('ATTENZIONE: il percorso da Porta Saragozza esce dal riquadro: allargare FRAME.');
  if (!routes.gate?.durationS) console.warn('ATTENZIONE: manca la durata del percorso da Porta Saragozza: nel sito comparirà un [DA COMPLETARE].');
  if (!routes.station) console.warn('ATTENZIONE: mancano le cifre del percorso dalla stazione: nel sito comparirà un [DA COMPLETARE].');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
