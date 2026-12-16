// Le copertine degli articoli: un'immagine SVG per articolo, generata alla
// costruzione del sito. Ognuna è un ramo diverso dello stesso albero
// dell'apertura (stesso generatore, seme diverso), su un fondo del colore
// della categoria. Nessuna immagine esterna, nessuna fotografia d'archivio.
import type { APIRoute, GetStaticPaths } from 'astro';
import { categoryOf } from '../../data/categories';
import { ORDER } from '../../lib/blog';
import { buildTree, LEAF_COLORS, LEAF_PATH } from '../../lib/tree';

// Il riquadro ritagliato dall'albero (16:10): stretto, così rami e foglie riempiono la copertina.
const COVER_W = 416;
const COVER_H = 260;

// Oltre alle copertine, due rami senza fondo per l'apertura delle pagine
// interne: sfumano verso il bordo, così non hanno un taglio netto.
const BRANCHES = [
  { key: 'ramo-a', index: 12 },
  { key: 'ramo-b', index: 17 },
];

export const getStaticPaths: GetStaticPaths = () => [
  ...ORDER.map((key, index) => ({ params: { key }, props: { index, bare: false } })),
  ...BRANCHES.map((branch) => ({ params: { key: branch.key }, props: { index: branch.index, bare: true } })),
];

export const GET: APIRoute = ({ params, props }) => {
  const key = params.key as string;
  const index = props.index as number;
  const bare = props.bare as boolean;
  // Ogni copertina ha la sua scala: da un ramo con poche foglie a una chioma intera.
  const scale = [1.5, 0.62, 1.9, 0.8, 1.15, 0.55, 1.7, 0.95, 0.68, 1.35][index % 10];
  const W = bare ? 560 : Math.round(COVER_W * scale);
  const H = bare ? 420 : Math.round(COVER_H * scale);
  const tree = buildTree(21 + index * 13);
  const tint = categoryOf(key)?.tint ?? '#efe5d3';

  // Il riquadro: centrato su un punto della chioma, diverso per ogni articolo.
  const byX = [...tree.leaves].sort((a, b) => a.x - b.x);
  const quantile = bare ? 0.5 : [0.5, 0.3, 0.68, 0.42, 0.6, 0.24, 0.76, 0.36, 0.54, 0.7][index % 10];
  const cx = byX[Math.floor(byX.length * quantile)].x;
  const near = tree.leaves.filter((leaf) => Math.abs(leaf.x - cx) < W / 2).sort((a, b) => a.y - b.y);
  // un po' sotto il centro delle foglie, così si vedono anche i rami
  const cy = near[Math.floor(near.length * [0.58, 0.7, 0.5, 0.64, 0.74, 0.54, 0.66, 0.6, 0.72, 0.52][index % 10])].y;
  const x = Math.round(cx - W / 2);
  const y = Math.round(cy - H / 2);

  const margin = 40;
  const groups = LEAF_COLORS.map((color, colorIndex) => {
    const uses = tree.leaves
      .filter(
        (leaf) =>
          leaf.c === colorIndex &&
          leaf.x > x - margin &&
          leaf.x < x + W + margin &&
          leaf.y > y - margin &&
          leaf.y < y + H + margin
      )
      .map((leaf) => `<use href="#l" transform="translate(${leaf.x} ${leaf.y})rotate(${leaf.r})scale(${leaf.s})"/>`)
      .join('');
    return `<g fill="${color}">${uses}</g>`;
  }).join('');

  if (bare) {
    const paper = '#f6f0e4';
    const bareSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${W} ${H}" width="${W * 2}" height="${H * 2}"><defs><path id="l" d="${LEAF_PATH}"/><radialGradient id="f" gradientUnits="userSpaceOnUse" cx="${x + W}" cy="${y}" r="${W}"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="m" maskUnits="userSpaceOnUse" x="${x}" y="${y}" width="${W}" height="${H}"><rect x="${x}" y="${y}" width="${W}" height="${H}" fill="url(#f)"/></mask></defs><g mask="url(#m)"><path d="${tree.wood}" fill="#2b2a24"/><path d="${tree.rings}" fill="none" stroke="${paper}" stroke-width="2.4" stroke-linecap="round"/>${groups}</g></svg>`;
    return new Response(bareSvg, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } });
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${W} ${H}" width="640" height="400"><defs><path id="l" d="${LEAF_PATH}"/></defs><rect x="${x}" y="${y}" width="${W}" height="${H}" fill="${tint}"/><path d="${tree.wood}" fill="#2b2a24"/><path d="${tree.rings}" fill="none" stroke="${tint}" stroke-width="2.4" stroke-linecap="round"/>${groups}</svg>`;

  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } });
};
