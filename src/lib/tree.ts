// L'albero dell'apertura: un disegno generato (sempre uguale, grazie a un
// "seme" fisso) fatto di rami pieni con anelli chiari e di molte piccole foglie.
// La stessa funzione serve due volte: quando il sito viene costruito, per
// disegnare l'albero fermo nell'HTML, e nel browser, per animare le foglie.

// Riquadro che contiene tutto l'albero (coordinate del disegno).
export const TREE_VIEW = { x: -60, y: 20, w: 1150, h: 1114 };

// Il seme che dà a questo albero la sua forma. Cambiarlo ne disegna un altro.
export const TREE_SEED = 8;

// Colori delle foglie: i verdi della palette, con qualche foglia color ambra.
export const LEAF_COLORS = ['#35552b', '#4b7a3d', '#7d9f73', '#a9bfa2', '#c9a25a'];
const COLOR_WEIGHTS = [0.24, 0.3, 0.24, 0.13, 0.09];

// Forma di una foglia lunga 1, con la punta verso l'alto.
export const LEAF_PATH = 'M0-.5C.33-.24.33.2 0 .5-.33.2-.33-.24 0-.5Z';

export interface Leaf {
  x: number;
  y: number;
  /** rotazione in gradi */
  r: number;
  /** lunghezza */
  s: number;
  /** indice in LEAF_COLORS */
  c: number;
}

export interface Tree {
  /** un solo tracciato pieno con tutti i rami */
  wood: string;
  /** anelli chiari disegnati sopra i rami */
  rings: string;
  leaves: Leaf[];
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f = (n: number) => Math.round(n * 10) / 10;

export function buildTree(seed = TREE_SEED): Tree {
  // due sequenze separate: una per la forma dei rami, una per foglie e anelli,
  // così ritoccare le foglie non cambia la forma dell'albero
  const rnd = mulberry32(seed);
  const lrnd = mulberry32(seed * 7919 + 13);
  const between = (min: number, max: number) => min + rnd() * (max - min);
  const lbetween = (min: number, max: number) => min + lrnd() * (max - min);
  const wood: string[] = [];
  const rings: string[] = [];
  const leaves: Leaf[] = [];

  const pickColor = () => {
    let roll = lrnd();
    for (let i = 0; i < COLOR_WEIGHTS.length; i++) {
      roll -= COLOR_WEIGHTS[i];
      if (roll <= 0) return i;
    }
    return 0;
  };

  const addLeaf = (x: number, y: number, spread: number) => {
    // due numeri casuali sommati: più foglie vicino al centro del ciuffo
    const dist = ((lrnd() + lrnd()) / 2) * spread;
    const dir = lrnd() * Math.PI * 2;
    leaves.push({
      x: f(x + Math.cos(dir) * dist),
      y: f(y + Math.sin(dir) * dist * 0.85),
      r: Math.round(lrnd() * 360),
      s: f(lbetween(14, 25)),
      c: pickColor(),
    });
  };

  const MAX_DEPTH = 6;

  function grow(x0: number, y0: number, a0: number, len: number, w0: number, depth: number) {
    const last = depth === MAX_DEPTH || len < 34;
    const bend = between(-0.26, 0.26);
    const a1 = a0 + bend;
    const am = a0 + bend / 2;
    const x1 = x0 + Math.cos(am) * len;
    const y1 = y0 + Math.sin(am) * len;
    const cx = x0 + Math.cos(a0) * len * 0.5;
    const cy = y0 + Math.sin(a0) * len * 0.5;
    const w1 = last ? 1.6 : w0 * between(0.6, 0.7);

    const n0x = -Math.sin(a0);
    const n0y = Math.cos(a0);
    const n1x = -Math.sin(a1);
    const n1y = Math.cos(a1);
    const ncx = -Math.sin(am);
    const ncy = Math.cos(am);
    const hc = (w0 + w1) / 4;

    wood.push(
      `M${f(x0 + (n0x * w0) / 2)} ${f(y0 + (n0y * w0) / 2)}` +
        `Q${f(cx + ncx * hc)} ${f(cy + ncy * hc)} ${f(x1 + (n1x * w1) / 2)} ${f(y1 + (n1y * w1) / 2)}` +
        `L${f(x1 - (n1x * w1) / 2)} ${f(y1 - (n1y * w1) / 2)}` +
        `Q${f(cx - ncx * hc)} ${f(cy - ncy * hc)} ${f(x0 - (n0x * w0) / 2)} ${f(y0 - (n0y * w0) / 2)}Z`
    );

    // un cerchio pieno su ogni nodo chiude le fessure tra un ramo e l'altro
    if (!last) {
      const r = w1 / 2;
      wood.push(`M${f(x1 + r)} ${f(y1)}a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0Z`);
    }

    // anelli chiari: su alcuni tratti, come i segni della corteccia
    if (w0 > 7 && lrnd() < 0.55) {
      const from = lbetween(0.08, 0.3);
      const to = lbetween(0.62, 0.94);
      const step = lbetween(9, 12) / len;
      for (let t = from; t < to; t += step) {
        const u = 1 - t;
        const px = u * u * x0 + 2 * u * t * cx + t * t * x1;
        const py = u * u * y0 + 2 * u * t * cy + t * t * y1;
        const at = a0 + bend * t;
        const nx = -Math.sin(at);
        const ny = Math.cos(at);
        const hw = ((w0 + (w1 - w0) * t) / 2) * 0.86;
        const sag = hw * 0.34;
        rings.push(
          `M${f(px - nx * hw)} ${f(py - ny * hw)}` +
            `Q${f(px + Math.cos(at) * sag)} ${f(py + Math.sin(at) * sag)} ${f(px + nx * hw)} ${f(py + ny * hw)}`
        );
      }
    }

    // foglie lungo i rami sottili e a ciuffi sulle punte
    if (depth >= 3) {
      const along = last ? 3 : 1;
      for (let i = 0; i < along; i++) {
        const t = lbetween(0.25, 1);
        addLeaf(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, 34);
      }
    }
    if (last) {
      const tuft = Math.round(lbetween(7, 12));
      for (let i = 0; i < tuft; i++) addLeaf(x1, y1, 62);
      return;
    }

    const count = depth >= 2 && rnd() < 0.3 ? 3 : 2;
    const up = -Math.PI / 2 - 0.12;
    for (let i = 0; i < count; i++) {
      const side = count === 2 ? (i === 0 ? -1 : 1) : i - 1;
      const spread = side * between(0.3, 0.62) + between(-0.08, 0.08);
      // i rami tendono un poco verso l'alto, per una chioma raccolta
      const angle = (a1 + spread) * 0.88 + up * 0.12;
      const childLen = len * between(0.68, 0.8);
      const childW = w1 * (i === 0 ? 1 : between(0.78, 0.95));
      grow(x1, y1, angle, childLen, childW, depth + 1);
    }
  }

  grow(690, TREE_VIEW.y + TREE_VIEW.h + 4, -Math.PI / 2 - 0.16, 318, 74, 0);

  // foglie ordinate per colore: stesso ordine nell'HTML e nell'animazione
  leaves.sort((a, b) => a.c - b.c);

  return { wood: wood.join(''), rings: rings.join(''), leaves };
}
