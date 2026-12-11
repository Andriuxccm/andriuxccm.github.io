import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
const FS = (px) => `font-size:max(calc(${px}px * var(--fs, 1)), var(--fmin, 0px))`;

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const matVec = (x, P) => P[0].map((_, j) => x.reduce((s, xi, i) => s + xi * P[i][j], 0));
const step = (x, P, n) => { let y = x; for (let k = 0; k < n; k++) y = matVec(y, P); return y; };

// ---------- drawing chains: nodes in plot coordinates, curved arrows with probabilities ----------
const NR = 26; // node radius in px
function arrowHead(s, x, y, ux, uy, col, size = 11) {
  const bx = x - ux * size, by = y - uy * size, hw = size * 0.55;
  return s('path', { d: `M${x} ${y} L${bx - uy * hw} ${by + ux * hw} L${bx + uy * hw} ${by - ux * hw} Z`, style: `fill:${col}` });
}
function edge(s, A, B, { bend = 0.25, col = 'var(--ink-3)', w = 2.5, label = '', lcol = 'var(--ink-2)' } = {}) {
  const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
  const mx = (A[0] + B[0]) / 2 - uy * bend * L, my = (A[1] + B[1]) / 2 + ux * bend * L;
  // start and end points pulled back from the node centres along the curve's end tangents
  const t0x = mx - A[0], t0y = my - A[1], t0 = Math.hypot(t0x, t0y);
  const t1x = B[0] - mx, t1y = B[1] - my, t1 = Math.hypot(t1x, t1y);
  const sx = A[0] + (t0x / t0) * NR, sy = A[1] + (t0y / t0) * NR;
  const ex = B[0] - (t1x / t1) * (NR + 2), ey = B[1] - (t1y / t1) * (NR + 2);
  const els = [
    s('path', { d: `M${sx.toFixed(1)} ${sy.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${(ex - (t1x / t1) * 8).toFixed(1)} ${(ey - (t1y / t1) * 8).toFixed(1)}`, fill: 'none', stroke: col, 'stroke-width': w }),
    arrowHead(s, ex, ey, t1x / t1, t1y / t1, col),
  ];
  if (label) {
    const lx = 0.25 * A[0] + 0.5 * mx + 0.25 * B[0], ly = 0.25 * A[1] + 0.5 * my + 0.25 * B[1];
    // push the label outwards, on the side the curve bulges towards
    const sg = bend < 0 ? -1 : 1;
    els.push(s('text', { x: lx - uy * 15 * sg, y: ly + ux * 15 * sg + 5, 'text-anchor': 'middle', class: 'lbl halo-text', style: `fill:${lcol};${FS(15)}`, text: label }));
  }
  return els;
}
function loop(s, A, { dir = -1, col = 'var(--ink-3)', w = 2.5, label = '', lcol = 'var(--ink-2)' } = {}) {
  // a self-loop above (dir = −1) or below (dir = 1) the node
  const sx = A[0] - 14, sy = A[1] + dir * (NR - 6), ex = A[0] + 14, ey = A[1] + dir * (NR - 6);
  const els = [
    s('path', { d: `M${sx} ${sy} C ${A[0] - 40} ${A[1] + dir * (NR + 44)}, ${A[0] + 40} ${A[1] + dir * (NR + 44)}, ${ex + 3} ${ey + dir * 9}`, fill: 'none', stroke: col, 'stroke-width': w }),
    arrowHead(s, ex, ey, -0.15, -dir * 1, col, 10),
  ];
  if (label) els.push(s('text', { x: A[0], y: A[1] + dir * (NR + 42) + (dir < 0 ? -6 : 18), 'text-anchor': 'middle', class: 'lbl halo-text', style: `fill:${lcol};${FS(15)}`, text: label }));
  return els;
}
function node(s, A, label, { fill = 'var(--card)', stroke = 'var(--ink)', weight = null } = {}) {
  const els = [s('circle', { cx: A[0], cy: A[1], r: NR, fill, stroke, 'stroke-width': 3 })];
  els.push(s('text', { x: A[0], y: A[1] + 6, 'text-anchor': 'middle', class: 'lbl', style: FS(17), text: label }));
  if (weight != null) els.push(s('text', { x: A[0], y: A[1] + NR + 22, 'text-anchor': 'middle', class: 'lbl halo-text', style: `fill:var(--violet);${FS(15)}`, text: weight }));
  return els;
}
// probability bars inside a figure: values in [0, 1]
function probBars(s, x0, y0, w, h, vals, labels, cols) {
  const n = vals.length, bw = w / n, els = [];
  vals.forEach((v, i) => {
    const bh = v * h;
    els.push(s('rect', { x: x0 + i * bw + bw * 0.2, y: y0 - bh, width: bw * 0.6, height: bh, rx: 4, class: `fl-${cols[i % cols.length]}` }));
    els.push(s('text', { x: x0 + i * bw + bw / 2, y: y0 - bh - 7, 'text-anchor': 'middle', class: 'lbl halo-text', style: FS(14), text: fix(v, 2) }));
    els.push(s('text', { x: x0 + i * bw + bw / 2, y: y0 + 19, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-2);${FS(14)}`, text: labels[i] }));
  });
  els.push(s('line', { x1: x0, x2: x0 + w, y1: y0, y2: y0, stroke: 'var(--axis)', 'stroke-width': 1.6 }));
  return els;
}

// ---------- weather ----------
const SUN = 'var(--amber)', RAIN = 'var(--blue)';
function weatherDays(pSS, pRS, seed, n = 60) {
  const u = rng(seed * 7919 + 13), days = [1];
  for (let i = 1; i < n; i++) days.push(days[i - 1] ? (u() < pSS ? 1 : 0) : (u() < pRS ? 1 : 0));
  return days;
}
function weatherDiagram(s, pSS, pRS, A = [190, 95], B = [410, 95]) {
  return [
    ...edge(s, A, B, { bend: -0.28, label: fix(1 - pSS, 2) }),
    ...edge(s, B, A, { bend: -0.28, label: fix(pRS, 2) }),
    ...loop(s, A, { label: fix(pSS, 2) }),
    ...loop(s, B, { label: fix(1 - pRS, 2) }),
    ...node(s, A, '☀', { fill: 'var(--amber-soft)', stroke: SUN }),
    ...node(s, B, '☂', { fill: 'var(--blue-soft)', stroke: RAIN }),
  ];
}
function dayStrip(s, days, y, x0 = 30, w = 540) {
  const cw = w / days.length;
  return days.map((d, i) => s('rect', { x: x0 + i * cw + 0.5, y, width: cw - 1, height: 26, rx: 2, fill: d ? SUN : RAIN, opacity: 0.85 }));
}
const runsOf = (days) => { const runs = []; let k = 1; for (let i = 1; i < days.length; i++) { if (days[i] === days[i - 1]) k++; else { if (days[i - 1]) runs.push(k); k = 1; } } if (days[days.length - 1]) runs.push(k); return runs; };

// ---------- lily pads (3 states) ----------
const PADS = [[0.5, 0.5, 0], [0.25, 0.5, 0.25], [0, 0.5, 0.5]];
const PAD_XY = [[150, 95], [300, 95], [450, 95]];
// a 3-cycle where each step either stays (probability s) or moves on
const cyc = (st) => [[st, 1 - st, 0], [0, st, 1 - st], [1 - st, 0, st]];

// ---------- a board game: squares 0..12, move 1 or 2 by coin toss, snake 10 → 3, optional ladder ----------
const BOARD_N = 12;
function boardJumps(ladder) { const j = { 10: 3 }; if (ladder) j[ladder] = ladder + 4; return j; }
function landOn(sq, jumps) { if (sq >= BOARD_N) return BOARD_N; return jumps[sq] != null ? landOn(jumps[sq], jumps) : sq; }
function expectedTurns(ladder) {
  const jumps = boardJumps(ladder);
  let E = new Array(BOARD_N + 1).fill(0);
  for (let it = 0; it < 3000; it++) {
    const E2 = E.slice();
    for (let sq = BOARD_N - 1; sq >= 0; sq--) E2[sq] = jumps[sq] != null ? 0 : 1 + 0.5 * E[landOn(sq + 1, jumps)] + 0.5 * E[landOn(sq + 2, jumps)];
    E2[BOARD_N] = 0;
    E = E2;
  }
  return E[0];
}
// probability of finishing on each turn 1..T
function finishDist(ladder, T = 40) {
  const jumps = boardJumps(ladder);
  let x = new Array(BOARD_N + 1).fill(0);
  x[0] = 1;
  const out = [];
  for (let t = 1; t <= T; t++) {
    const y = new Array(BOARD_N + 1).fill(0);
    for (let sq = 0; sq < BOARD_N; sq++) if (x[sq]) { y[landOn(sq + 1, jumps)] += x[sq] / 2; y[landOn(sq + 2, jumps)] += x[sq] / 2; }
    out.push(y[BOARD_N]);
    y[BOARD_N] = 0;
    x = y;
  }
  return out;
}
function boardDraw(s, ladder, { snake = true, y = 112 } = {}) {
  const els = [], cw = 42, x0 = 300 - (13 * cw) / 2;
  const cx = (sq) => x0 + sq * cw + cw / 2;
  for (let sq = 0; sq <= BOARD_N; sq++) {
    els.push(s('rect', { x: x0 + sq * cw + 2, y: y - 18, width: cw - 4, height: 36, rx: 6, class: sq === BOARD_N ? 'fl-teal-soft' : 'fl-card', stroke: 'var(--line-2)', 'stroke-width': 2 }));
    els.push(s('text', { x: cx(sq), y: y + 6, 'text-anchor': 'middle', class: 'lbl', style: FS(14), text: sq === BOARD_N ? '★' : String(sq) }));
  }
  // snake 10 → 3 (below the row), ladder (above it)
  if (snake) {
    const a = cx(10), b = cx(3);
    els.push(s('path', { d: `M${a} ${y + 18} C ${a - 40} ${y + 80}, ${b + 40} ${y + 30}, ${b} ${y + 18}`, fill: 'none', stroke: 'var(--coral)', 'stroke-width': 5, 'stroke-linecap': 'round' }));
    els.push(s('path', { d: `M${a - 6} ${y + 22} a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0`, class: 'fl-coral' })); // the snake's head
  }
  if (ladder) {
    const l0 = cx(ladder), l1 = cx(ladder + 4), top = y - 95;
    for (const off of [-5, 5]) els.push(s('path', { d: `M${l0 + off} ${y - 18} Q ${(l0 + l1) / 2} ${top + off} ${l1 + off} ${y - 18}`, fill: 'none', stroke: 'var(--success)', 'stroke-width': 3 }));
    for (let k = 1; k < 6; k++) { const t = k / 6, xx = (1 - t) ** 2 * l0 + 2 * t * (1 - t) * ((l0 + l1) / 2) + t * t * l1, yy = (1 - t) ** 2 * (y - 18) + 2 * t * (1 - t) * top + t * t * (y - 18); els.push(s('line', { x1: xx - 6, x2: xx + 6, y1: yy - 1, y2: yy + 1, stroke: 'var(--success)', 'stroke-width': 3 })); }
  }
  return els;
}

// ---------- coin patterns ----------
function waitFor(pattern, seed) {
  const u = rng(seed), seq = [];
  while (seq.length < 400) { seq.push(u() < 0.5 ? 'H' : 'T'); if (seq.slice(-pattern.length).join('') === pattern) return seq.length; }
  return seq.length;
}
const AVG = (() => { let c = null; return () => { if (c) return c; c = {}; for (const pt of ['HH', 'HT']) { let t = 0; for (let k = 1; k <= 4000; k++) t += waitFor(pt, k * 31 + 7); c[pt] = t / 4000; } return c; }; })();
function flipsOf(seed, n = 24) { const u = rng(seed * 104729 + 3); return Array.from({ length: n }, () => (u() < 0.5 ? 'H' : 'T')); }
const firstAt = (flips, pt) => { for (let i = pt.length; i <= flips.length; i++) if (flips.slice(i - pt.length, i).join('') === pt) return i; return null; };
// probability that pattern a turns up before pattern b (3 flips each)
function penney(a, b) {
  const suff = ['', 'H', 'T', 'HH', 'HT', 'TH', 'TT'];
  let P = Object.fromEntries(suff.map((x) => [x, 0.5]));
  for (let it = 0; it < 400; it++) {
    const P2 = {};
    for (const st of suff) { let v = 0; for (const c of 'HT') { const t = st + c; v += 0.5 * (t.endsWith(a) ? 1 : t.endsWith(b) ? 0 : P[t.slice(-2)]); } P2[st] = v; }
    P = P2;
  }
  return P[''];
}
const PATS = ['HHT', 'HTH', 'HTT', 'THH', 'THT', 'TTH', 'TTT'];

// ---------- a tiny web ----------
const WEB = { names: ['A', 'B', 'C', 'D', 'E'], xy: [[130, 80], [300, 40], [240, 200], [440, 190], [510, 90]], links: [[1, 2], [2], [0], [2, 4], [3]] };
function pagerank(links, d = 0.85) {
  const n = links.length;
  let rk = new Array(n).fill(1 / n);
  for (let it = 0; it < 200; it++) {
    const r2 = new Array(n).fill((1 - d) / n);
    for (let i = 0; i < n; i++) for (const j of links[i]) r2[j] += (d * rk[i]) / links[i].length;
    rk = r2;
  }
  return rk;
}
function webDraw(s, links, ranks, hi = -1) {
  const els = [];
  links.forEach((out, i) => out.forEach((j) => { const both = links[j].includes(i); els.push(...edge(s, WEB.xy[i], WEB.xy[j], { bend: both ? 0.18 : 0.12, col: i === hi && j === 4 ? 'var(--coral)' : 'var(--ink-3)', w: i === hi && j === 4 ? 3.5 : 2.2 })); }));
  WEB.xy.forEach((xy, i) => els.push(...node(s, xy, WEB.names[i], { fill: i === 4 ? 'var(--violet-soft)' : 'var(--card)', weight: fix(ranks[i], 3) })));
  return els;
}

// ---------- text from a chain ----------
const CORPUS = "el tren pasa sobre el puente . el coche pasa sobre el túnel . el tren sigue el coche .";
const BIGRAMS = (() => { const w = CORPUS.split(' '), m = {}; for (let i = 0; i + 1 < w.length; i++) (m[w[i]] ||= []).push(w[i + 1]); return m; })();
const SENTENCES = new Set(CORPUS.split(' . ').map((x) => x.replace(/ \.$/, '').trim()));
function babble(seed) {
  const u = rng(seed * 5779 + 11), out = ["el"];
  while (out.length < 16) { const nx = BIGRAMS[out[out.length - 1]]; const w = nx[Math.floor(u() * nx.length)]; if (w === '.') return out.join(' '); out.push(w); }
  return out.join(' ') + ' …';
}
const shown = (b) => (b.endsWith('…') ? b : b + ' .');
// a sentence as up to three centred lines of text
function sentence({ plot, s }, str) {
  const lines = [], words = str.split(' ');
  let cur = '';
  for (const w of words) { if ((cur + ' ' + w).trim().length > 34 && cur) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }
  if (cur) lines.push(cur);
  const y0 = plot.Y(0.5) + 8 - ((lines.length - 1) * 30) / 2;
  return lines.map((t, i) => s('text', { x: plot.X(5), y: y0 + i * 30, 'text-anchor': 'middle', class: 'lbl', style: FS(22), text: t }));
}

// one long random surf with d = 0.85: follow a random link, or (15% of the time) jump to a random page
let SURF = null;
const surfRun = () => {
  if (SURF) return SURF;
  let seed = 5;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pages = [2], counts = [[0, 0, 1, 0, 0]];
  for (let k = 0; k < 12000; k++) {
    const at = pages[k], out = WEB.links[at];
    const nx = rnd() < 0.85 ? out[Math.floor(rnd() * out.length)] : Math.floor(rnd() * 5);
    pages.push(nx);
    const c = counts[k].slice(); c[nx]++; counts.push(c);
  }
  return (SURF = { pages, counts });
};
// slow hops at first, then faster and faster
const surfHop = (t) => (t < 12 ? t / 0.6 : Math.min(12000, 20 + 25 * (t - 12) ** 2));

export default {
  id: 'markov',
  subject: 'math',
  title: "Cadenas de Márkov",
  level: "Avanzado",
  cover: 'markov',
  tagline: "Procesos aleatorios con poca memoria: clima, juegos de mesa, patrones de monedas, búsqueda en la web y texto balbuceado.",
  description: r`Una cadena de Markov salta entre estados al azar, donde el siguiente paso depende sólo de dónde se encuentra ahora. Esa simple regla modela el clima, los juegos de mesa y las colas, predice el largo plazo con una matriz, explica por qué algunos patrones de monedas tardan más en aparecer que otros, clasifica la primera web para Google y genera textos sin sentido sorprendentemente plausibles.`,
  prereq: "Probabilidad, y Álgebra lineal",
  chapters: [
    {
      title: "Saltando entre estados",
      summary: "Transiciones y matrices.",
      lessons: [
        {
          id: 'states',
          title: "Estados y transiciones",
          summary: "Un recuerdo de un día.",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "El clima de mañana",
              body: r`Un modelo meteorológico de juguete: si hoy está **soleado**, mañana estará soleado con probabilidad $0.8$; si hoy está **lluvioso**, mañana estará soleado con probabilidad $0.4$. El diagrama muestra cada cambio posible (**transición**) con su probabilidad. A continuación, dos meses simulados; Prueba diferentes ejecuciones aleatorias.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 600, ymin: 0, ymax: 280, grid: false, axes: false, height: 280,
                params: { seed: { min: 1, max: 30, step: 1, value: 1, label: "nueva carrera", color: 'blue', format: (v) => `#${v}` } },
                extra: ({ p, s }) => { const days = weatherDays(0.8, 0.4, p.seed); return [...weatherDiagram(s, 0.8, 0.4), ...dayStrip(s, days, 200)]; },
                readout: (p) => { const days = weatherDays(0.8, 0.4, p.seed), sunny = days.reduce((a, b) => a + b, 0), runs = runsOf(days); return `soleado en ${sunny} de 60 días · hechizo soleado promedio ${fix(runs.reduce((a, b) => a + b, 0) / runs.length, 1)} días`; },
              },
              after: r`Las flechas que salen de cada estado suman 1: algo debe suceder mañana. La suposición clave es que el mañana depende **sólo del hoy**, no de toda la historia. Esa es la **propiedad de Markov**, que lleva el nombre de Andrey Markov, quien comenzó a estudiar este tipo de cadenas en 1906. (Una de sus primeras aplicaciones, en 1913, fue el patrón de vocales y consonantes en la novela en verso de Pushkin *Eugene Onegin*).`,
            },
            {
              type: 'numeric',
              title: "Lluvia mañana",
              prompt: r`En este modelo, hoy hace sol. ¿Cuál es la probabilidad de que llueva mañana?`,
              answer: 0.2,
              tol: 0.001,
              wrong: [{ v: 0.4, why: "Ésa es la posibilidad de que salga el sol después de un día lluvioso." }, { v: 0.6, why: "Esa es la posibilidad de que la lluvia continúe después de un día lluvioso." }],
              explain: r`De soleado sólo hay dos posibilidades: soleado (0,8) o lluvioso. Entonces la lluvia tiene probabilidad $1 - 0.8 = 0.2$.`,
            },
            {
              type: 'numeric',
              title: "Una semana soleada",
              prompt: r`Hoy hace sol. ¿Cuál es la probabilidad de que los próximos **3** días también sean soleados? (3 decimales).`,
              hint: r`Cada día permanece soleado con probabilidad de 0,8, independientemente de los días anteriores: $0.8 \times 0.8 \times 0.8$.`,
              answer: 0.512,
              tol: 0.001,
              wrong: [{ v: 2.4, why: "Las probabilidades de una secuencia se multiplican, no se suman." }, { v: 0.8, why: "Eso es sólo mañana. Cada uno de los tres días debe permanecer soleado." }],
              explain: r`Cada día permanece soleado con una probabilidad de 0,8, dado que el día anterior estuvo soleado, por lo que la probabilidad es $0.8^3 = 0.512$. Multiplicar a lo largo de un camino a través del diagrama es el cálculo básico de las cadenas de Markov.`,
            },
            {
              type: 'interactive',
              title: "Rachas más largas",
              prompt: r`Una racha de sol termina el primer día que cambia el clima, por lo que su duración promedio es $\dfrac{1}{1 - p}$, donde $p$ es la probabilidad de que el sol continúe. Configura $p$ para que los períodos de sol duren **5 días** en promedio.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 600, ymin: 0, ymax: 280, grid: false, axes: false, height: 280,
                params: { p: { min: 0.05, max: 0.95, step: 0.05, value: 0.5, label: "sol → sol", color: 'amber', format: (v) => fix(v, 2) } },
                extra: ({ p, s }) => [...weatherDiagram(s, p.p, 0.4), ...dayStrip(s, weatherDays(p.p, 0.4, 3), 200)],
                readout: (p) => `hechizo soleado promedio: $\\frac{1}{1 - ${fix(p.p, 2)}} = ${fix(1 / (1 - p.p), 2)}$ días`,
                goal: (p) => Math.abs(p.p - 0.8) < 1e-9,
                solution: { p: 0.8 },
                hint: r`Necesitas $1 - p = \frac15$.`,
              },
              explain: r`$\frac{1}{1 - p} = 5$ da $p = 0.8$. Cada día el hechizo termina con probabilidad $0.2$, por lo que la duración es una variable aleatoria geométrica con media $\frac{1}{0.2} = 5$. La tira muestra hechizos que se hacen más largos a medida que crece $p$.`,
            },
            {
              type: 'mcq',
              title: "¿Es Markov?",
              prompt: "¿Cuál de estas **no** es una cadena de Markov (donde el siguiente estado depende sólo del actual)?",
              choices: [
                { t: "Sacar cartas de una baraja sin reemplazo, donde el estado es la última carta extraída", ok: true },
                { t: "Tu posición en un tablero de serpientes y escaleras, moviéndote mediante tiradas de dados.", why: "Adónde vas a continuación depende sólo de tu casilla y de la tirada: Markov." },
                { t: "Un paseo aleatorio sobre una cuadrícula", why: "Cada paso depende sólo de dónde te encuentres: Markov." },
              ],
              explain: r`Lo que queda en la baraja depende de **todas** las cartas extraídas hasta el momento, no solo de la última. Se puede convertir en Markov eligiendo un estado mayor: todo el juego de cartas robado. Elegir lo que incluye el "Estado" es la principal decisión de modelización.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Lluvia, luego sol",
              prompt: r`Hoy está lluvioso. ¿Cuál es la probabilidad de que mañana llueva y pasado haga sol? (2 decimales.)`,
              hint: r`Lluvioso permanece lluvioso con probabilidad $1 - 0.4 = 0.6$, luego lluvioso se vuelve soleado con probabilidad 0,4. Multiplicar.`,
              answer: 0.6 * 0.4,
              tol: 0.002,
              wrong: [{ v: 0.4, why: "Ese es sólo el segundo paso. Primero debe seguir lloviendo (0,6)." }, { v: 0.12, tol: 0.002, why: r`Desde la lluvia, permanecer lluvioso es $0.6$ (no $0.2$ o $0.3$), y lluvia → sol es $0.4$.` }],
              explain: r`Sigue el camino lluvia → lluvia → sol: $0.6 \times 0.4 = 0.24$. Debido a la propiedad de Markov, la probabilidad de cada paso depende sólo del estado desde el que comienza, por lo que la probabilidad de un camino es simplemente el producto de sus flechas.`,
            },
          ],
          recap: [
            "Una cadena de Markov se mueve entre estados con probabilidades de transición fijas.",
            "Propiedad de Markov: el siguiente estado depende sólo del actual.",
            "La probabilidad de una trayectoria es el producto de sus probabilidades de transición.",
          ],
        },
        {
          id: 'matrices',
          title: "Matrices de transición",
          summary: "Muchos pasos a la vez",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "La cadena como matriz.",
              body: r`Recopile las probabilidades de transición en una **matriz de transición** $P$: fila = hoy, columna = mañana. Para el clima (estados soleados, lluviosos):
$$P = \begin{pmatrix} 0.8 & 0.2 \\ 0.4 & 0.6 \end{pmatrix}$$
Cada fila suma 1. Si las probabilidades de hoy son un vector de fila $x = (x_S, x_R)$, las de mañana son
$$x P = (0.8x_S + 0.4x_R,\ 0.2x_S + 0.6x_R)$$
y los del día siguiente son $xP^2$. La multiplicación de matrices suma todos los caminos automáticamente.`,
            },
            {
              type: 'numeric',
              title: "Dos días por delante",
              prompt: r`Hoy es soleado. Cuál es la probabilidad de que esté soleado ** dos** días a partir de ahora? (Añadir los dos caminos: sol, sol y sol, lluvia y sol.)`,
              answer: 0.72,
              tol: 0.001,
              wrong: [{ v: 0.64, tol: 0.001, why: r`Ése es sólo el camino que permanece soleado. También podría llover mañana y aclarar: $0.2 \times 0.4$.` }, { v: 0.8, why: "Eso es un día por delante." }],
              explain: r`$0.8 \times 0.8 + 0.2 \times 0.4 = 0.64 + 0.08 = 0.72$. Esa es la entrada superior izquierda de $P^2$: fila "soleado" multiplicado por columna "soleado".`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Olvidando el comienzo",
              body: r`Las barras muestran la probabilidad de sol y lluvia $n$ días a partir de ahora, comenzando desde un día soleado (par izquierdo) o un día lluvioso (par derecho).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 600, ymin: 0, ymax: 250, grid: false, axes: false, height: 250,
                params: { n: { min: 0, max: 10, step: 1, value: 1, label: "días por delante $n$", color: 'violet' } },
                extra: ({ p, s }) => {
                  const P = [[0.8, 0.2], [0.4, 0.6]], a = step([1, 0], P, p.n), b = step([0, 1], P, p.n);
                  return [...probBars(s, 40, 200, 240, 150, a, ['☀', '☂'], ['amber', 'blue']), ...probBars(s, 320, 200, 240, 150, b, ['☀', '☂'], ['amber', 'blue']),
                    s('text', { x: 160, y: 236, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-3);${FS(13)}`, text: "comenzando soleado" }), s('text', { x: 440, y: 236, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-3);${FS(13)}`, text: "comenzando lluvioso" })];
                },
                readout: (p) => { const P = [[0.8, 0.2], [0.4, 0.6]]; return `Probabilidad de sol en días ${p.n}: ${fix(step([1, 0], P, p.n)[0], 3)} (por el sol) vs ${fix(step([0, 1], P, p.n)[0], 3)} (por lluvia)`; },
              },
              after: r`Después de una semana, los dos puntos de partida dan casi el mismo pronóstico: alrededor de $\frac23$ soleado. La cadena **olvida** dónde empezó. La brecha se reduce en un factor de $0.4$ cada día: ese es el segundo valor propio de $P$ ($0.8 - 0.4 = 0.4$).`,
            },
            {
              type: 'interactive',
              title: "Sintoniza la lluvia",
              prompt: r`Mantenga los días soleados como antes ($0.8$ permanece soleado), pero cambie la persistencia de la lluvia: $q$ = probabilidad de que a un día lluvioso le siga otro. Elige $q$ para que, a partir de un día lluvioso, la probabilidad de lluvia **dos días después** sea exactamente **0,44**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 600, ymin: 0, ymax: 200, grid: false, axes: false, height: 200,
                params: { q: { min: 0, max: 0.95, step: 0.05, value: 0.3, label: "$q$ (lluvia → lluvia)", color: 'blue', format: (v) => fix(v, 2) } },
                extra: ({ p, s }) => weatherDiagram(s, 0.8, 1 - p.q, [190, 110], [410, 110]),
                readout: (p) => r`$P(\text{lluvia dentro de 2 días} \mid \text{lluvia}) = q^2 + (1 - q)(0.2) = ${fix(p.q * p.q + (1 - p.q) * 0.2, 4)}$`,
                goal: (p) => Math.abs(p.q * p.q + (1 - p.q) * 0.2 - 0.44) < 1e-6,
                solution: { q: 0.6 },
                hint: "Dos caminos terminan en lluvia: lluvia → lluvia → lluvia y lluvia → sol → lluvia.",
              },
              explain: r`$q^2 + 0.2(1 - q) = 0.44$ da $q^2 - 0.2q - 0.24 = 0$, por lo que $q = 0.6$: volvemos a nuestro modelo original. En términos matriciales, estaba configurando la entrada inferior derecha de $P^2$.`,
            },
            {
              type: 'mcq',
              title: "Filas y columnas",
              prompt: r`En una matriz de transición, ¿qué debe ser cierto para cada **fila**?`,
              choices: [
                { t: "Sus entradas suman 1", ok: true },
                { t: "Sus entradas son todas iguales.", why: "Algunas transiciones pueden ser mucho más probables que otras." },
                { t: "Sus entradas suman el número de estados.", why: "Una fila enumera las probabilidades de todos los siguientes estados posibles, que deben sumar 1." },
              ],
              explain: r`La fila $i$ enumera dónde puede ir la cadena desde el estado $i$, por lo que sus probabilidades suman 1. Las columnas no tienen esa regla: un estado popular puede recibir más de 1 en total de todos los demás.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Inicio mixto",
              prompt: r`El pronóstico para hoy es 50% soleado, 50% lluvioso. ¿Usando el modelo original, cuál es la probabilidad de sol **maña**?`,
              hint: r`$0.5 \times 0.8$ (comienza soleado, permanece soleado) $+\ 0.5 \times 0.4$ (comienza lluvioso, se vuelve soleado).`,
              answer: 0.6,
              tol: 0.001,
              wrong: [{ v: 0.5, why: "La cadena mueve las probabilidades: calcula xP." }, { v: 1.2, why: "Pondere cada fila según la probabilidad de hoy: 0,5 × 0,8 + 0,5 × 0,4." }],
              explain: r`$xP = (0.5, 0.5)\begin{pmatrix} 0.8 & 0.2 \\ 0.4 & 0.6\end{pmatrix} = (0.6, 0.4)$. Mañana hay un 60% de sol: un promedio ponderado de las filas, ponderado por la incertidumbre de hoy.`,
            },
          ],
          recap: [
            "La matriz de transición P tiene filas que suman 1.",
            "Las probabilidades de mañana son xP; n días por delante, xPⁿ.",
            "Las entradas de Pⁿ suman todas las rutas de n pasos.",
          ],
        },
        {
          id: 'longrun',
          title: "El largo plazo",
          summary: "Distribuciones estacionarias",
          icon: 'clock',
          steps: [
            {
              type: 'interactive',
              title: "Un pronóstico que nunca cambia",
              prompt: r`Elige la probabilidad de que salga el sol hoy $x$ para que **la probabilidad de que salga el sol mañana sea la misma**. (Modelo original: soleado → soleado 0,8, lluvioso → soleado 0,4).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 600, ymin: 0, ymax: 240, grid: false, axes: false, height: 240,
                params: { x: { min: 0, max: 1, step: 0.01, value: 0.4, label: "hoy: probabilidad de sol", color: 'amber', format: (v) => fix(v, 2) } },
                extra: ({ p, s }) => { const t = matVec([p.x, 1 - p.x], [[0.8, 0.2], [0.4, 0.6]]); return [...probBars(s, 40, 190, 240, 150, [p.x, 1 - p.x], ['☀', '☂'], ['amber', 'blue']), ...probBars(s, 320, 190, 240, 150, t, ['☀', '☂'], ['amber', 'blue']), s('text', { x: 160, y: 226, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-3);${FS(13)}`, text: "hoy" }), s('text', { x: 440, y: 226, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-3);${FS(13)}`, text: "mañana" })]; },
                readout: (p) => `mañana: probabilidad de sol $0.8x + 0.4(1 - x) = ${fix(0.4 + 0.4 * p.x, 3)}$`,
                goal: (p) => Math.abs(0.4 + 0.4 * p.x - p.x) < 0.005,
                solution: { x: 0.67 },
                hint: r`Resuelve $0.4 + 0.4x = x$.`,
              },
              explain: r`$0.8x + 0.4(1 - x) = x$ da $x = \frac23$. La distribución $\pi = (\frac23, \frac13)$ satisface a $\pi P = \pi$: es la **distribución estacionaria**. También es donde termina cada pronóstico después de muchos días, sea cual sea el comienzo.`,
            },
            {
              type: 'numeric',
              title: "Un clima más seco",
              prompt: r`En un clima más seco, los días soleados permanecen soleados con una probabilidad de 0,9 y los días lluviosos se vuelven soleados con una probabilidad de 0,3. ¿Qué fracción de días son soleados a largo plazo?`,
              answer: 0.75,
              tol: 0.001,
              wrong: [{ v: 0.9, why: r`Esa es una transición. Equilibrar los flujos: $\pi_S \times 0.1 = \pi_R \times 0.3$.` }, { v: 0.6, why: r`Resuelve $\pi_S = 0.9\pi_S + 0.3(1 - \pi_S)$.` }],
              hint: r`Haz lo que hiciste en la última diapositiva: encuentra la probabilidad de que el sol $x$ permanezca igual de un día para otro. La oportunidad de mañana es $0.9x + 0.3(1 - x)$; configúrelo igual a $x$ y resuelva.`,
              explain: r`A largo plazo, el flujo del sol a la lluvia debe equilibrar el flujo de la lluvia al sol: $0.1\,\pi_S = 0.3\,\pi_R$. Entonces $\pi_S = 3\pi_R$, dando $\pi_S = \frac34$. Para una cadena de dos estados, $\pi_S = \frac{a}{a + b}$ donde $a$ = P(lluvia → sol) y $b$ = P(sol → lluvia).`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una rana sobre tres nenúfares",
              body: r`Una rana sobre tres nenúfares seguidos permanece quieta la mitad del tiempo; de lo contrario, salta a un pad vecino (desde el pad central, izquierdo o derecho por igual). Inícielo en cualquier plataforma y observe dónde es probable que esté después de que $n$ salte.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 600, ymin: 0, ymax: 330, grid: false, axes: false, height: 330,
                params: {
                  st: { min: 0, max: 2, step: 1, value: 0, label: "empezar", color: 'teal', format: (v) => ['left', 'middle', 'right'][v] },
                  n: { min: 0, max: 12, step: 1, value: 1, label: "salta $n$", color: 'violet' },
                },
                extra: ({ p, s }) => {
                  const x = step([0, 1, 2].map((i) => (i === p.st ? 1 : 0)), PADS, p.n), els = [];
                  els.push(...edge(s, PAD_XY[0], PAD_XY[1], { bend: -0.25, label: '0.5' }), ...edge(s, PAD_XY[1], PAD_XY[0], { bend: -0.25, label: '0.25' }), ...edge(s, PAD_XY[1], PAD_XY[2], { bend: -0.25, label: '0.25' }), ...edge(s, PAD_XY[2], PAD_XY[1], { bend: -0.25, label: '0.5' }));
                  PAD_XY.forEach((xy, i) => els.push(...loop(s, xy, { label: '0.5' }), ...node(s, xy, ['L', 'M', 'R'][i], { fill: 'var(--teal-soft)', stroke: 'var(--teal)' })));
                  els.push(...probBars(s, 90, 300, 420, 120, x, ['left', 'middle', 'right'], ['teal']));
                  return els;
                },
                readout: (p) => { const x = step([0, 1, 2].map((i) => (i === p.st ? 1 : 0)), PADS, p.n); return `después de que ${p.n} salte: ${x.map((v) => fix(v, 3)).join(' · ')}`; },
              },
              after: r`Cualquiera que sea el comienzo, las probabilidades se estabilizan en $\left(\frac14, \frac12, \frac14\right)$: la rana pasa la mitad de su tiempo en la plataforma del medio, que es más fácil de alcanzar. Comprueba: $\pi P = \pi$ para $\pi = \left(\frac14, \frac12, \frac14\right)$.`,
            },
            {
              type: 'numeric',
              title: "Consultar el saldo",
              prompt: r`Para la rana, verifique que la plataforma del medio esté estacionaria: a largo plazo, la probabilidad de estar en la plataforma del medio **siguiente** paso es $\frac14 \times 0.5 + \frac12 \times 0.5 + \frac14 \times 0.5$. ¿Qué es eso?`,
              answer: 0.5,
              tol: 0.001,
              wrong: [{ v: 0.25, why: r`Añade las tres contribuciones: $0.125 + 0.25 + 0.125$.` }],
              explain: r`$0.125 + 0.25 + 0.125 = 0.5 = \pi_M$ ✓. La probabilidad fluye hacia la plataforma central exactamente tan rápido como sale, que es lo que significa "estacionario": la distribución está en equilibrio, aunque la rana nunca deja de saltar.`,
            },
            {
              type: 'mcq',
              title: "Promedios de tiempo",
              prompt: "Observas una rana durante mucho tiempo y registras en qué plataforma se encuentra después de cada salto. ¿Qué fracción de los saltos terminan en la plataforma del medio?",
              choices: [
                { t: "Aproximadamente la mitad: la probabilidad estacionaria", ok: true },
                { t: "Aproximadamente un tercio: hay tres almohadillas", why: "Las almohadillas no son igualmente fáciles de alcanzar. La plataforma del medio tiene dos vecinos alimentándola." },
                { t: "Depende de dónde empezó la rana.", why: "Con el tiempo, el punto de partida se olvida." },
              ],
              explain: r`El **teorema ergódico** para las cadenas de Markov: para una cadena que se comporta bien, la fracción de tiempo a largo plazo que pasa en cada estado es igual a su probabilidad estacionaria. Así que puedes aprender $\pi$ viendo una carrera larga o resolviendo $\pi P = \pi$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Días de lluvia al año",
              prompt: r`En el modelo meteorológico original ($\pi = \frac23$ soleado, $\frac13$ lluvioso), ¿aproximadamente cuántos días de lluvia hay en un año de 365 días? (Número entero más cercano).`,
              unit: "dias",
              answer: 365 / 3,
              tol: 0.6,
              wrong: [{ v: 73, why: "Eso es 365 × 0,2, la probabilidad de lluvia después de un día soleado. Utilice la fracción de largo plazo, 1/3." }, { v: 243, why: "Ésa es la cantidad de días soleados." }],
              explain: r`$365 \times \frac13 \approx 122$ días de lluvia. La fracción de largo plazo ignora por completo el tiempo actual: al cabo de un año, el comienzo se olvida.`,
            },
          ],
          recap: [
            "Una distribución estacionaria satisface πP = π.",
            "Dos estados: π_S = a/(a + b), equilibrando los flujos.",
            "Fracción de tiempo a largo plazo en cada estado = su probabilidad estacionaria.",
          ],
        },
        {
          id: 'settle',
          title: "Cuando las cadenas no se asientan",
          summary: "Ciclos y trampas",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Dando vueltas en círculos",
              body: r`Una ficha se mueve alrededor de tres estados A → B → C → A. En cada paso **permanece** (probabilidad $s$) o sigue adelante. Comience en A y cambie $s$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 600, ymin: 0, ymax: 360, grid: false, axes: false, height: 360,
                params: {
                  sv: { min: 0, max: 0.9, step: 0.05, value: 0, label: "quédate $s$", color: 'teal', format: (v) => fix(v, 2) },
                  n: { min: 0, max: 20, step: 1, value: 4, label: "pasos $n$", color: 'violet' },
                },
                extra: ({ p, s }) => {
                  const xy = [[300, 50], [400, 160], [200, 160]], els = [];
                  for (let i = 0; i < 3; i++) els.push(...edge(s, xy[i], xy[(i + 1) % 3], { bend: 0.12, label: fix(1 - p.sv, 2) }));
                  const x = step([1, 0, 0], cyc(p.sv), p.n);
                  xy.forEach((q, i) => els.push(...node(s, q, 'ABC'[i], { fill: 'var(--violet-soft)', stroke: 'var(--violet)' })));
                  els.push(...probBars(s, 120, 330, 360, 100, x, ['A', 'B', 'C'], ['violet']));
                  return els;
                },
                readout: (p) => { const x = step([1, 0, 0], cyc(p.sv), p.n); return `después de los pasos ${p.n}: ${x.map((v) => fix(v, 3)).join(' · ')}`; },
              },
              after: r`Con $s = 0$, el token realiza un ciclo A, B, C, A,… con certeza, y la distribución nunca se estabiliza: gira para siempre. Esta cadena es **periódica**. Cualquier posibilidad de quedarse quieto rompe el ritmo y la distribución se aplana hasta $\left(\frac13, \frac13, \frac13\right)$.`,
            },
            {
              type: 'interactive',
              title: "Resolver rápidamente",
              prompt: r`Elige la probabilidad de permanencia $s$ de modo que después de **20 pasos** desde A, la probabilidad de cada estado esté dentro de **0,01** de $\frac13$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 20, ymin: 0, ymax: 1, grid: false, height: 280, axes: { xlabel: "pasos", ylabel: "P(en A)", xticks: 5, yticks: 0.25 },
                params: { sv: { min: 0, max: 0.95, step: 0.05, value: 0.95, label: "quédate $s$", color: 'teal', format: (v) => fix(v, 2) } },
                curves: [{ f: () => 1 / 3, color: 'muted', dash: true }],
                extra: ({ plot, p, s }) => Array.from({ length: 21 }, (_, n) => s('circle', { cx: plot.X(n), cy: plot.Y(step([1, 0, 0], cyc(p.sv), n)[0]), r: 5, class: 'fl-violet' })),
                readout: (p) => { const x = step([1, 0, 0], cyc(p.sv), 20); return `después de 20 pasos: la brecha más grande desde 1/3 es **${fix(Math.max(...x.map((v) => Math.abs(v - 1 / 3))), 4)}**`; },
                goal: (p) => Math.max(...step([1, 0, 0], cyc(p.sv), 20).map((v) => Math.abs(v - 1 / 3))) < 0.01,
                solution: { sv: 0.5 },
                hint: "Nunca quedarse mantiene el ciclo en marcha; Casi siempre quedarse hace que el token sea demasiado lento. Prueba algo intermedio.",
              },
              explain: r`Cualquier cosa, desde $s = 0.15$ hasta $0.85$, funciona, y $s = 0.5$ es el más rápido. Si se queda muy poco, la rotación se extingue lentamente; demasiado y la ficha apenas se mueve. Barajar cartas, tomar muestras con computadoras y mezclar pintura necesita cadenas que olviden su comienzo rápidamente, y **qué tan rápido** se mezcla una cadena es una pregunta de investigación profunda.`,
            },
            {
              type: 'mcq',
              title: "Dos mundos separados",
              prompt: "Una cadena tiene los estados {1, 2} y {3, 4}, sin flechas entre los dos grupos. ¿Qué pasa a largo plazo?",
              choices: [
                { t: "Depende del inicio: una cadena que comienza en {1, 2} permanece ahí para siempre", ok: true },
                { t: "Se distribuye uniformemente en los cuatro estados.", why: "Nunca puede cruzar entre los grupos, por lo que no puede llegar a los otros dos estados." },
                { t: "Termina en el grupo {3, 4}", why: "Sin flechas de {1, 2} a {3, 4}, una cadena en {1, 2} nunca podrá llegar allí." },
              ],
              explain: r`La cadena es **reducible**: en realidad son dos cadenas separadas. Cada uno tiene su propia distribución estacionaria y el largo plazo depende de dónde se empieza. Una cadena se ajusta a una distribución única a largo plazo cuando cada estado puede alcanzar a los demás (**irreducible**) y no está estancada en un ritmo fijo (**aperiódico**).`,
            },
            {
              type: 'mcq',
              title: "Un estado absorbente",
              prompt: "En un juego de mesa, la casilla final no tiene salida: una vez allí, te quedas. ¿Cuál es la distribución a largo plazo?",
              choices: [
                { t: "Toda la probabilidad acaba en la casilla final.", ok: true },
                { t: "Distribuir uniformemente sobre el tablero.", why: "La probabilidad fluye hacia el cuadrado final y nunca sale, por lo que se acumula allí." },
                { t: "nunca se calma", why: "Se asienta en la casilla final." },
              ],
              explain: r`Un estado que no puedes abandonar es **absorbente**. Si se puede alcanzar desde todas partes, la cadena termina allí con probabilidad 1. Las preguntas interesantes son: ¿cuánto tiempo lleva y (con varios estados absorbentes) cuál gana? Esa es la siguiente lección.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Periódico pero justo",
              prompt: r`Un token se alterna de forma determinista: A, B, A, B,… Su distribución nunca se estabiliza. Pero durante mucho tiempo, ¿qué **fracción de pasos** pasa en A?`,
              answer: 0.5,
              tol: 0.001,
              wrong: [{ v: 1, why: "Está en A sólo cada dos pasos." }, { v: 0, why: "Visita A cada dos pasos." }],
              explain: r`Exactamente la mitad. Incluso cuando la distribución oscila, los promedios temporales aún pueden converger, aquí a la distribución estacionaria $\left(\frac12, \frac12\right)$, que satisface $\pi P = \pi$. La periodicidad arruina la convergencia de las probabilidades, no de las fracciones de largo plazo.`,
            },
          ],
          recap: [
            "Las cadenas periódicas giran en lugar de asentarse; un poco de pereza soluciona eso.",
            "Cadenas reducibles divididas en partes separadas; el comienzo importa.",
            "Los estados absorbentes atrapan al final todas las probabilidades.",
          ],
        },
      ],
    },
    {
      title: "Cadenas en el trabajo",
      summary: "Juegos, patrones, búsqueda y texto.",
      lessons: [
        {
          id: 'absorbing',
          title: "¿Cuánto falta para…?",
          summary: "Análisis del primer paso",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Análisis del primer paso",
              body: r`¿Cuántos lanzamientos se necesitan, en promedio, para sacar cara? Llame a la respuesta $E$. Lanza una vez: con probabilidad $\frac12$ sale cara y listo; de lo contrario, volverás al punto de partida y necesitarás más $E$ en promedio. Entonces
$$E = 1 + \tfrac12 \cdot 0 + \tfrac12 E \quad\Rightarrow\quad E = 2$$
Este truco, **análisis del primer paso**, funciona para cualquier cadena de Markov absorbente: escribe una ecuación por estado ("un paso, más el promedio de dónde aterrizas") y resuelve.`,
            },
            {
              type: 'numeric',
              title: "Esperando un seis",
              prompt: r`En promedio, ¿cuántas tiradas de un dado justo se necesitan para obtener un seis?`,
              unit: "rollos",
              answer: 6,
              wrong: [{ v: 3.5, why: "Ese es el valor promedio de un rollo, no el tiempo de espera." }, { v: 5, why: r`Resuelve $E = 1 + \frac56 E$.` }],
              explain: r`$E = 1 + \frac56 E$ da $\frac16 E = 1$, entonces $E = 6$. En general, esperar un evento de probabilidad $p$ requiere en promedio intentos $\frac1p$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Un juego de mesa",
              body: r`Un juego de mesa corto: empieza en la casilla 0 y lanza una moneda en cada turno: cara, mueve 1; cruz, mueve 2. Llega al cuadrado 12 (★) para terminar. Aterrizar en 10 te envía por la serpiente hasta 3. Las barras muestran la probabilidad de terminar en cada turno, y con el análisis del primer paso obtenemos el promedio exacto.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 40, ymin: 0, ymax: 0.35, grid: false, height: 420, padT: 190, axes: { xlabel: "girar", ylabel: "P(terminar)", xticks: 5, yticks: 0.1 },
                params: { lad: { min: 0, max: 1, step: 1, value: 0, label: "serpiente", color: 'coral', format: (v) => (v ? "eliminado" : "en el cuadrado 10") } },
                under: ({ plot, p, s }) => {
                  const dist = p.lad ? finishDistNoSnake() : finishDist(0);
                  return dist.map((v, i) => s('rect', { x: plot.X(i + 0.65), y: plot.Y(Math.min(v, 0.35)), width: plot.X(0.7) - plot.X(0), height: plot.Y(0) - plot.Y(Math.min(v, 0.35)), class: 'fl-blue', opacity: 0.8 }));
                },
                extra: ({ p, s }) => boardDraw(s, 0, { snake: !p.lad }),
                readout: (p) => `longitud media: **${fix(p.lad ? expectedNoSnake() : expectedTurns(0), 2)}** vueltas`,
              },
              after: r`Sin la serpiente, el juego dura unos 8,2 turnos. La serpiente duplica con creces la media hasta aproximadamente 17,6 y extiende una larga cola de partidas muy largas: los jugadores desafortunados pueden deslizarse hacia abajo una y otra vez.`,
            },
            {
              type: 'interactive',
              title: "Coloca la escalera",
              prompt: r`Puedes agregar una **escalera** que suba 4 casillas (desde la casilla $a$ hasta $a + 4$). ¿Dónde debería ir su pie para que el juego sea **lo más corto posible** en promedio?`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 40, ymin: 0, ymax: 0.5, grid: false, height: 420, padT: 190, axes: { xlabel: "girar", ylabel: "P(terminar)", xticks: 5, yticks: 0.1 },
                params: { a: { min: 1, max: 7, step: 1, value: 1, label: "pie de escalera $a$", color: 'green' } },
                under: ({ plot, p, s }) => finishDist(p.a).map((v, i) => s('rect', { x: plot.X(i + 0.65), y: plot.Y(Math.min(v, 0.5)), width: plot.X(0.7) - plot.X(0), height: plot.Y(0) - plot.Y(Math.min(v, 0.5)), class: 'fl-blue', opacity: 0.8 })),
                extra: ({ p, s }) => boardDraw(s, p.a),
                readout: (p) => `escalera ${p.a} → ${p.a + 4}: juego promedio **${fix(expectedTurns(p.a), 2)}** turnos`,
                goal: (p) => p.a === 7,
                solution: { a: 7 },
                hint: "Mira lo que la escalera te permite saltar y dónde te lleva.",
              },
              explain: r`La escalera del 7 al 11 es la mejor (unas 7,5 vueltas), porque salta limpiamente sobre la serpiente del 10. La escalera del 6 aterriza **en** el cuadrado 10, directamente sobre la serpiente: ¡la peor opción, más de 25 vueltas! Valores esperados como estos provienen de resolver las ecuaciones del primer paso, una por cuadrado.`,
            },
            {
              type: 'numeric',
              title: "Dos hits",
              prompt: r`Un jefe de videojuego necesita **dos** golpes. Cada turno aciertas con una probabilidad de 0,3. ¿En promedio cuantos turnos dura la pelea? (2 decimales.)`,
              hint: r`Cada golpe toma en promedio $\frac{1}{0.3}$ turnos, como esperar un seis toma 6 tiradas. Necesitas dos hits, así que dos de esas esperas, una tras otra.`,
              unit: "vueltas",
              answer: 2 / 0.3,
              tol: 0.01,
              wrong: [{ v: 3.33, tol: 0.01, why: "Esa es la espera de un golpe. Necesitas dos, uno tras otro." }, { v: 0.6, tol: 0.01, why: "Ese es el número esperado de aciertos en dos turnos. Los tiempos de espera utilizan 1/p." }],
              explain: r`Estados: "0 aciertos" y "1 acierto". De cada uno, la espera para el siguiente golpe es $\frac{1}{0.3} \approx 3.33$ turnos. Total: vueltas $\frac{2}{0.3} \approx 6.67$. El análisis del primer paso arroja $E_1 = 1 + 0.7E_1$ y $E_0 = 1 + 0.7E_0 + 0.3E_1$, con la misma respuesta.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "De vuelta al comienzo",
              widget: {
                kind: 'figure', h: 200, label: "Tres estados seguidos: de 0 siempre a 1; de 1 a 2 o de regreso a 0, cada uno con probabilidad la mitad; 2 es el final", maxWidth: 500,
                draw: () => {
                  const S = [[110, 100], [300, 100], [490, 100]];
                  return [Dw.pointer(140, 88, 268, 88, 'blue', 3), Dw.label(205, 72, "siempre", { size: 13, color: 'blue' }),
                    Dw.pointer(268, 114, 140, 114, 'coral', 3), Dw.label(205, 140, '½', { size: 16, color: 'coral', weight: 700 }),
                    Dw.pointer(332, 100, 458, 100, 'teal', 3), Dw.label(395, 86, '½', { size: 16, color: 'teal', weight: 700 }),
                    ...S.map((p, k) => Dw.circle(p, 28, { fill: k === 2 ? 'teal' : 'surface', stroke: 'ink', width: 2.5 })), ...S.map((p, k) => Dw.label(p[0], p[1] + 6, String(k), { size: 18, weight: 700, halo: false })),
                    Dw.label(110, 160, "empezar", { size: 13, color: 'ink-2' }), Dw.label(490, 160, "fin", { size: 13, color: 'ink-2' })];
                },
              },
              prompt: r`Una ficha se mueve en los estados 0, 1, 2: de 0 siempre pasa a 1; de 1 pasa a 2 o regresa a 0 con probabilidad $\frac12$ cada uno; El estado 2 es el final. A partir de 0, ¿cuántos movimientos se necesitan en promedio para llegar a 2?`,
              hint: r`Sean $E_0$ y $E_1$ los movimientos promedio que aún se necesitan de 0 y 1. Luego $E_0 = 1 + E_1$ y $E_1 = 1 + \frac12 \cdot 0 + \frac12 E_0$. Sustituye y resuelve.`,
              unit: "se mueve",
              answer: 4,
              wrong: [{ v: 2, why: "Ese es el camino más corto. La mitad del tiempo, el token se envía de regreso a 0 desde el estado 1." }, { v: 3, why: r`Configura las ecuaciones: $E_0 = 1 + E_1$ y $E_1 = 1 + \frac12 E_0$.` }],
              explain: r`$E_0 = 1 + E_1$ y $E_1 = 1 + \frac12 \cdot 0 + \frac12 E_0$. Sustituyendo: $E_1 = 1 + \frac12(1 + E_1)$, entonces $E_1 = 3$ y $E_0 = 4$. Dos ecuaciones reemplazan una suma infinita sobre todas las historias posibles.`,
            },
          ],
          recap: [
            "Análisis del primer paso: E = 1 + el promedio de los valores E donde aterrizas.",
            "Esperar un evento de probabilidad p requiere 1/p intentos en promedio.",
            "Una ecuación por estado proporciona los tiempos exactos esperados de absorción.",
          ],
        },
        {
          id: 'patterns',
          title: "Esperando patrones",
          summary: "HH, HT y el juego de Penney",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "¿Cuál ocupa el primer lugar en promedio?",
              body: r`Lanza una moneda hasta que veas **dos caras seguidas** (HH). Por separado, revuelva hasta que vea **cara y luego cruz** (HT). Ambos patrones tienen una probabilidad $\frac14$ en cualquier punto determinado, por lo que se podría esperar la misma espera promedio. Aquí hay algunas secuencias, con el primer HH y HT marcados.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 600, ymin: 0, ymax: 120, grid: false, axes: false, height: 120,
                params: { seed: { min: 1, max: 40, step: 1, value: 1, label: "nuevos lanzamientos", color: 'blue', format: (v) => `#${v}` } },
                extra: ({ p, s }) => {
                  const f = flipsOf(p.seed), hh = firstAt(f, 'HH'), ht = firstAt(f, 'HT'), cw = 24, x0 = 12, els = [];
                  f.forEach((c, i) => {
                    els.push(s('rect', { x: x0 + i * cw + 1, y: 40, width: cw - 2, height: 30, rx: 5, class: c === 'H' ? 'fl-amber-soft' : 'fl-surface', stroke: 'var(--line-2)' }));
                    els.push(s('text', { x: x0 + i * cw + cw / 2, y: 61, 'text-anchor': 'middle', class: 'lbl', style: FS(14), text: c }));
                  });
                  if (hh) els.push(s('rect', { x: x0 + (hh - 2) * cw, y: 36, width: 2 * cw, height: 38, rx: 7, fill: 'none', stroke: 'var(--coral)', 'stroke-width': 3 }), s('text', { x: x0 + (hh - 1) * cw, y: 26, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--coral);${FS(13)}`, text: `HH en ${hh}` }));
                  if (ht) els.push(s('rect', { x: x0 + (ht - 2) * cw, y: 34, width: 2 * cw, height: 42, rx: 7, fill: 'none', stroke: 'var(--teal)', 'stroke-width': 3, 'stroke-dasharray': '5 4' }), s('text', { x: x0 + (ht - 1) * cw, y: 96, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--teal);${FS(13)}`, text: `HT en ${ht}` }));
                  return els;
                },
                readout: () => { const a = AVG(); return `Más de 4000 juegos simulados: HH realiza lanzamientos **${fix(a.HH, 2)}** en promedio, HT **${fix(a.HT, 2)}**`; },
              },
              after: r`¡HH toma alrededor de **6** lanzamientos en promedio, HT solo alrededor de **4**! Los patrones se superponen de manera diferente. Después de un cabezazo, un fallo para HT (otro cabezazo) todavía te deja a un paso; un fallo de HH (una cola) te envía de regreso al principio.`,
            },
            {
              type: 'numeric',
              title: "Esperando HT",
              prompt: r`Usa la cadena: para obtener HT, primero espera una H (2 lanzamientos en promedio). Después de eso, estás en el estado "tener H": cada lanzamiento da T (hecho) o H (aún en el estado "tener H"). ¿Cuántos lanzamientos se necesitan en promedio durante toda la espera?`,
              unit: "lanza",
              answer: 4,
              wrong: [{ v: 6, why: "Eso es HH. Para HT, una segunda cabeza no te hace retroceder." }, { v: 3, why: "Desde el estado \"tener H\", esperar la T requiere 2 lanzamientos en promedio, no 1." }],
              explain: r`Espere a H: 2 lanzamientos. Luego espera a T, ignorando más caras: otras 2. Total $2 + 2 = 4$.`,
            },
            {
              type: 'numeric',
              title: "Esperando a HH",
              prompt: r`Para HH, sea $E_0$ = promedio de lanzamientos desde cero y $E_1$ = promedio del estado "acabo de tener H". Luego $E_0 = 1 + \frac12 E_1 + \frac12 E_0$ y $E_1 = 1 + \frac12 \cdot 0 + \frac12 E_0$. Resuelva para $E_0$.`,
              unit: "lanza",
              answer: 6,
              wrong: [{ v: 4, why: "Eso es HT. Aquí una cola después de H te devuelve al inicio." }, { v: 3, why: r`Sustituye $E_1 = 1 + \frac12E_0$ en la primera ecuación: $\frac12E_0 = 1 + \frac12 + \frac14E_0$.` }],
              explain: r`De la primera ecuación, $\frac12E_0 = 1 + \frac12E_1$, entonces $E_0 = 2 + E_1$. Sustituyendo $E_1 = 1 + \frac12E_0$: $E_0 = 3 + \frac12E_0$, dando $E_0 = 6$ y $E_1 = 4$. (Para HHH el mismo método da 14.)`,
            },
            {
              type: 'interactive',
              title: "El juego de Penney",
              prompt: r`Tu oponente elige **HHH**. Eliges un patrón diferente de tres lanzamientos y se lanza la moneda hasta que aparezca uno de los dos patrones. Elige el patrón que le brinde la **mejor** oportunidad de ganar.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 7, ymin: 0, ymax: 1, grid: false, height: 260, axes: { ylabel: "tu oportunidad de ganar", yticks: 0.25, xticks: 0 },
                params: { k: { min: 0, max: 6, step: 1, value: 0, label: "tu patrón", color: 'violet', format: (v) => PATS[v] } },
                under: ({ plot, p, s }) => PATS.flatMap((pt, i) => { const v = penney(pt, 'HHH'); return [s('rect', { x: plot.X(i + 0.2), y: plot.Y(v), width: plot.X(0.6) - plot.X(0), height: plot.Y(0) - plot.Y(v), rx: 4, class: i === p.k ? 'fl-violet' : 'fl-surface', stroke: i === p.k ? 'none' : 'var(--line-2)' })]; }),
                extra: ({ plot, s }) => PATS.map((pt, i) => s('text', { x: plot.X(i + 0.5), y: plot.Y(0) + 20, 'text-anchor': 'middle', class: 'lbl', style: FS(13), text: pt })),
                readout: (p) => `${PATS[p.k]} vence a HHH con probabilidad **${fix(penney(PATS[p.k], 'HHH'), 3)}**`,
                goal: (p) => PATS[p.k] === 'THH',
                solution: { k: 3 },
                hint: "Piensa en cómo puede suceder HHH. A menos que suceda en los primeros tres lanzamientos, ¿qué debe ocurrir justo antes?",
              },
              explain: r`**THH** gana con probabilidad $\frac78$. A menos que los primeros tres lanzamientos sean HHH (probabilidad $\frac18$), el primer HHH debe estar precedido por una T, y esa T seguida de HH completa THH **primero**. La superposición, no la frecuencia, decide estas carreras.`,
            },
            {
              type: 'mcq',
              title: "Piedra, papel, tijera",
              prompt: "En el juego de Penney, ¿hay un patrón que supere a todos los demás?",
              choices: [
                { t: "No: elijas el patrón que elijas, hay otro que lo supera más de la mitad de las veces.", ok: true },
                { t: "Sí: THH supera a todo", why: "THH vence a HHH, pero TTH vence a THH (con probabilidad 2/3)." },
                { t: "Sí: todos los patrones son igualmente probables, por lo que empatan", why: "Tener la misma probabilidad en cualquier posición no significa tener la misma probabilidad de quedar primero en una carrera." },
              ],
              explain: r`El juego de Penney es **no transitivo**, como piedra, papel y tijera: THH vence a HHT, HHT vence a HTT, HTT vence a TTH y TTH vence a THH. Así que el segundo jugador siempre tiene la ventaja, y es por eso que este juego de monedas puede estafar a las personas que eligen primero.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Contra la THH",
              prompt: r`Si tu oponente elige **HHT**, la mejor respuesta es **THH**. ¿Cuál es la probabilidad de que THH aparezca primero? (2 decimales.)`,
              hint: r`HHT sólo puede ganar si los dos primeros lanzamientos salen cara (posibilidad $\frac14$). De lo contrario, una T aparece antes de cualquier HH y, a partir de ese momento, THH seguramente aparecerá primero.`,
              answer: penney('THH', 'HHT'),
              tol: 0.006,
              wrong: [{ v: 0.875, tol: 0.006, why: "Eso va en contra de HHH. Contra HHT, THH gana con menos frecuencia." }, { v: 0.5, why: "La carrera no es pareja: las superposiciones favorecen un patrón." }],
              explain: r`$\frac34$. HHT solo puede ganar si los lanzamientos **comienzan** con HH (probabilidad $\frac14$): entonces es seguro que HHT vendrá antes que THH, ya que la serie de caras termina en HHT. De lo contrario, el primer HH va precedido de una T, por lo que THH se completa primero. Hay un encantador método general de John Conway para cualquier par de patrones.`,
            },
          ],
          recap: [
            "Esperas promedio: HT toma 4 lanzamientos, HH 6, HHH 14.",
            "La forma en que un patrón se superpone decide cuánto tiempo tarda en aparecer.",
            "El juego de Penney no es transitivo: cada patrón puede ser superado.",
          ],
        },
        {
          id: 'pagerank',
          title: "El algoritmo PageRank",
          summary: "El surfista aleatorio",
          icon: 'star',
          steps: [
            {
              type: 'explain',
              title: "Clasificación de la web",
              body: r`En 1998, Sergey Brin y Larry Page clasificaron las páginas web imaginando a un **navegador aleatorio**. En cada página, el internauta hace clic en uno de sus enlaces al azar. Con probabilidad $1 - d$ (normalmente $d = 0.85$), se aburren y saltan a una página aleatoria en cualquier lugar.

Esa es una cadena de Markov en las páginas web. El **PageRank** de una página es su probabilidad estacionaria: la fracción de tiempo que el navegante pasa allí. Las páginas enlazadas desde muchas páginas, o desde páginas importantes, ocupan un lugar destacado. Sobre esta base se construyó el primer motor de búsqueda de Google.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una web de cinco páginas",
              body: r`Las flechas son enlaces. El número violeta debajo de cada página es su PageRank. Cambia el factor de amortiguación $d$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 600, ymin: 0, ymax: 260, grid: false, axes: false, height: 260,
                params: { d: { min: 0.05, max: 0.95, step: 0.05, value: 0.85, label: "amortiguación $d$", color: 'violet', format: (v) => fix(v, 2) } },
                extra: ({ p, s }) => webDraw(s, WEB.links, pagerank(WEB.links, p.d)),
                readout: (p) => { const rk = pagerank(WEB.links, p.d); return `más alto: página **${WEB.names[rk.indexOf(Math.max(...rk))]}** · los rangos suman ${fix(rk.reduce((a, b) => a + b, 0), 2)}`; },
              },
              after: r`C ocupa el puesto más alto: tres páginas enlazan con él. A está muy cerca con solo **un** enlace entrante, porque es de C, la página superior, que no enlaza con ningún otro lugar: C pasa todo su rango a A. Con baja amortiguación, el navegante salta principalmente al azar, y cada página se acerca a $\frac15$.`,
            },
            { /*anim:markov*/
              type: 'explain',
              kicker: "Explora",
              title: "El surfista aleatorio",
              body: r`Un {coral:surfer} navega por la misma web: en cada paso, el 85% de las veces hace clic en un enlace aleatorio de su página y el 15% de las veces salta a una página aleatoria. El número debajo de cada página ahora es la **fracción de sus visitas** hasta el momento. Comienza lentamente y luego se acelera.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 600, ymin: 0, ymax: 260, grid: false, axes: false, height: 260,
                animate: { param: 't', speed: 1, max: 34, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const { pages, counts } = surfRun(), h = surfHop(p.t), k = Math.floor(h), c = counts[k], tot = k + 1;
                  const els = webDraw(s, WEB.links, c.map((v) => v / tot));
                  const a = WEB.xy[pages[k]], b = WEB.xy[pages[Math.min(12000, k + 1)]], f = k < 20 ? Math.min(1, Math.max(0, ((h - k) - 0.3) / 0.5)) : 0;
                  // the surfer rides just above its page, but never above the top of the drawing (page B is near the top)
                  els.push(s('circle', { cx: a[0] + (b[0] - a[0]) * f, cy: Math.max(plot.Y(260) + 9, a[1] + (b[1] - a[1]) * f - 30), r: 8, class: 'fl-coral' }));
                  return els;
                },
                readout: (p) => { const { counts } = surfRun(), k = Math.floor(surfHop(p.t)), rk = pagerank(WEB.links, 0.85); let gap = 0; counts[k].forEach((v, i) => { gap = Math.max(gap, Math.abs(v / (k + 1) - rk[i])); }); return `Clics ${k} · mayor diferencia con respecto al PageRanks: ${fix(gap, 3)}`; },
              },
              after: r`Al principio, las fracciones de visitas saltan, pero a medida que los clics se acumulan, se asientan exactamente en el PageRanks anterior (C aproximadamente 0,35, A aproximadamente 0,33). Ese es el significado de una distribución estacionaria: la proporción de tiempo a largo plazo que un caminante aleatorio pasa en cada estado, cualquiera que sea la página en la que comenzó.`,
            },
            {
              type: 'interactive',
              title: "Consigue un buen enlace",
              prompt: r`Ejecute la página **E**. Puedes persuadir a **una** de las páginas A, B o C para que te agregue un enlace. ¿Cuál aumenta más el PageRank de E?`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 600, ymin: 0, ymax: 260, grid: false, axes: false, height: 260,
                params: { k: { min: 0, max: 2, step: 1, value: 0, label: "enlace de", color: 'coral', format: (v) => 'ABC'[v] } },
                extra: ({ p, s }) => { const L = WEB.links.map((x) => x.slice()); L[p.k].push(4); return webDraw(s, L, pagerank(L), p.k); },
                readout: (p) => { const L = WEB.links.map((x) => x.slice()); L[p.k].push(4); return `PageRank de E: **${fix(pagerank(L)[4], 3)}** (antes ${fix(pagerank(WEB.links)[4], 3)})`; },
                goal: (p) => p.k === 2,
                solution: { k: 2 },
                hint: "Un enlace vale más desde una página de alto ranking que tiene pocos enlaces más.",
              },
              explain: r`Un enlace desde **C** eleva E de aproximadamente 0,067 a 0,248. C es la página mejor clasificada y sólo tiene otro enlace, por lo que E obtiene la mitad del voto de C. Un vínculo de B es más débil: B ocupa un lugar bajo. Esta es la razón por la que los enlaces de sitios respetados son tan valiosos y por eso la gente intenta falsificarlos.`,
            },
            {
              type: 'numeric',
              title: "Una página a la que nadie enlaza",
              prompt: r`Con las páginas de $n = 5$ y amortiguación $d = 0.85$, una página con **no** enlaces entrantes sólo se puede alcanzar por un salto aleatorio. Cuál es su PageRank? (Cada salto selige una de las páginas de $n$; los saltos ocurren una fracción $1 - d$ de la época.)`,
              answer: 0.15 / 5,
              tol: 0.0005,
              wrong: [{ v: 0, why: "Los saltos aleatorios pueden aterrizar en cualquier lugar, incluso en páginas sin enlaces." }, { v: 0.15, tol: 0.001, why: "Esa es la probabilidad total de salto, compartida entre las 5 páginas." }],
              explain: r`$\frac{1 - d}{n} = \frac{0.15}{5} = 0.03$, el PageRank mínimo posible. El salto aleatorio garantiza que se pueda acceder a todas las páginas, lo que hace que la cadena sea irreductible y aperiódica: existe una distribución estacionaria única.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué saltar?",
              prompt: "¿Qué le iría mal a un surfista cualquiera que nunca salta ($d = 1$)?",
              choices: [
                { t: "Podrían quedarse atrapados en un grupo de páginas que sólo enlazan entre sí o en una página sin enlaces.", ok: true },
                { t: "Nada: las clasificaciones simplemente serían más precisas.", why: "Sin saltos, la cadena puede ser reducible o tener callejones sin salida, y es posible que los rangos no estén bien definidos." },
                { t: "El internauta visitaría todas las páginas con la misma frecuencia.", why: "Los enlaces son desiguales, por lo que las visitas también lo son y es posible que nunca se llegue a algunas páginas." },
              ],
              explain: r`Las webs reales tienen **callejones sin salida** y **trampas** (grupos sin enlaces). Sin saltos aleatorios, toda la probabilidad puede concentrarse en ellos: exactamente el problema de la cadena reducible de antes. La amortiguación mantiene la cadena con un buen comportamiento y unas filas únicas.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Granjas de enlaces",
              prompt: "Un spammer crea 1.000 páginas que enlazan a su tienda. ¿Por qué esto no compra un PageRank alto?",
              choices: [
                { t: "Las páginas falsas casi no tienen clasificación (nadie enlaza con ellas), por lo que sus votos casi no valen nada.", ok: true },
                { t: "PageRank solo cuenta el primer enlace a cada página", why: "Cada enlace cuenta, ponderado por la clasificación de la página de donde proviene." },
                { t: "Los motores de búsqueda ignoran las páginas con muchos enlaces.", why: "Las páginas populares tienen muchos enlaces. La defensa está en cómo se ponderan los enlaces." },
              ],
              explain: r`Cada página falsa obtiene sólo el rango mínimo $\frac{1 - d}{n}$ de saltos aleatorios y pasa una fracción $d$ del mismo. Entonces, una granja de enlaces agrega un poco, no mucho. (Los motores de búsqueda reales agregaron muchas más señales a lo largo de los años, en parte porque los spammers siguieron encontrando trucos más inteligentes).`,
            },
          ],
          recap: [
            "PageRank = distribución estacionaria de un navegante aleatorio.",
            "Los enlaces de páginas de alto ranking con pocos enlaces son los que más valen.",
            "Los saltos aleatorios (amortiguación) hacen que la cadena sea irreductible: rangos únicos.",
          ],
        },
        {
          id: 'text',
          title: "Escribiendo con cadenas",
          summary: "Palabras que siguen a palabras",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              title: "Una cadena de palabras",
              body: r`En 1948, Claude Shannon generó texto con una cadena de Márkov basada en **palabras**. A partir de cada palabra, la cadena elige la siguiente al azar, según la frecuencia con que aparecen juntas en el texto de entrenamiento. Prueba con este pequeño ejemplo:

*el tren pasa sobre el puente . el coche pasa sobre el túnel . el tren sigue el coche .*

Después de «el» aparecen «tren» (2 veces), «coche» (2), «puente» (1) y «túnel» (1). Después de «pasa» siempre viene «sobre».`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una máquina que encadena palabras",
              body: r`Cada frase empieza por «el». La cadena va añadiendo palabras hasta que llega a un punto. Genera unas cuantas y compáralas.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 1, grid: false, axes: false, height: 150,
                params: { seed: { min: 1, max: 60, step: 1, value: 1, label: "nueva frase", color: 'blue', format: (v) => `#${v}` } },
                extra: (ctx) => sentence(ctx, shown(babble(ctx.p.seed))),
                readout: (p) => { const b = babble(p.seed); return b.endsWith('…') ? "Sigo después de 16 palabras: cortar aquí" : SENTENCES.has(b) ? "esta frase está en el texto de formación" : "**Nueva**: esta frase no aparece en el texto de entrenamiento"; },
              },
              after: r`Cada par de palabras consecutivas aparece en el texto de entrenamiento. Por eso las frases pueden sonar bien por tramos, aunque la cadena llegue a producir «el tren pasa sobre el coche pasa sobre el puente». Solo recuerda una palabra y puede entrar en bucle sin darse cuenta.`,
            },
            {
              type: 'numeric',
              title: "Una probabilidad de transición",
              body: r`Vuelve al texto de entrenamiento:

*el tren pasa sobre el puente . el coche pasa sobre el túnel . el tren sigue el coche .*`,
              prompt: r`En este texto, ¿qué probabilidad hay de que después de «el» venga «tren»?`,
              answer: 1 / 3,
              tol: 0.002,
              wrong: [{ v: 0.5, why: "Cuenta todas las palabras que van justo después de «el»: tren, puente, coche, túnel, tren y coche. Hay seis casos." }, { v: 0.25, why: r`Hay cuatro continuaciones posibles, pero no son igual de frecuentes: «tren» aparece en dos de los seis casos.` }],
              explain: r`«El» tiene seis continuaciones: dos veces «tren», dos veces «coche», una vez «puente» y otra «túnel». Por tanto, $P(\text{tren}\mid\text{el})=\tfrac26=\tfrac13$. Así se entrena esta cadena: contando pares de palabras consecutivas.`,
            },
            {
              type: 'numeric',
              title: "Una frase completa",
              body: r`Vuelve al texto de entrenamiento:

*el tren pasa sobre el puente . el coche pasa sobre el túnel . el tren sigue el coche .*`,
              prompt: r`Si empiezas por «el», ¿qué probabilidad hay de obtener exactamente «el tren pasa sobre el puente .»? Multiplica las probabilidades de cada transición: $P(\text{tren}|\text{el})\cdot P(\text{pasa}|\text{tren})\cdot P(\text{sobre}|\text{pasa})\cdot P(\text{el}|\text{sobre})\cdot P(\text{puente}|\text{el})\cdot P(.|\text{puente})$. Redondea a cuatro decimales.`,
              hint: r`Tras «el» viene «tren» en 2 de 6 casos. Tras «tren», «pasa» en 1 de 2. A «pasa» siempre le sigue «sobre», y a «sobre» siempre le sigue «el». Tras «el» aparece «puente» en 1 de 6 casos, y tras «puente» siempre hay un punto.`,
              answer: 1 / 36,
              tol: 0.0004,
              wrong: [{ v: 1 / 6, tol: 0.001, why: r`Recuerda que $P(\text{pasa}|\text{tren})=\tfrac12$: una vez le sigue «pasa» y otra, «sigue». Además, $P(\text{puente}|\text{el})=\tfrac16$.` }, { v: 1 / 18, tol: 0.001, why: r`«Puente» solo aparece una vez tras las seis apariciones de «el». La probabilidad es $\tfrac16$.` }],
              explain: r`La probabilidad de una frase es el producto de las probabilidades a lo largo de su recorrido: $\tfrac13\times\tfrac12\times1\times1\times\tfrac16\times1=\tfrac1{36}\approx0{,}0278$. Es la misma regla que utilizaste para las secuencias meteorológicas.`,
            },
            {
              type: 'interactive',
              title: "Una frase nueva",
              prompt: r`Busca una frase **nueva** de cuatro a seis palabras que tenga sentido, aunque suene un poco rara. Mueve el control hasta que la frase termine en un punto y veas la indicación **nueva**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 1, grid: false, axes: false, height: 150,
                params: { seed: { min: 1, max: 60, step: 1, value: 7, label: "frase", color: 'blue', format: (v) => `#${v}` } },
                extra: (ctx) => sentence(ctx, shown(babble(ctx.p.seed))),
                readout: (p) => { const b = babble(p.seed), n = b.split(' ').length; return b.endsWith('…') ? "Demasiado larga: la hemos cortado aquí" : `${SENTENCES.has(b) ? "en el texto de entrenamiento" : "**nueva**"} · ${n} palabras`; },
                goal: (p) => { const b = babble(p.seed), n = b.split(' ').length; return !b.endsWith('…') && !SENTENCES.has(b) && n >= 4 && n <= 6; },
                solution: { seed: 4 },
                hint: "Combina partes conocidas: por ejemplo, ¿podría pasar el coche por el puente?",
              },
              explain: r`«El coche pasa sobre el puente» y «el tren pasa sobre el túnel» combinan fragmentos conocidos de formas nuevas. La cadena puede crear frases que no ha visto, aunque no entiende lo que significan.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Recuerdos más largos",
              prompt: "¿Qué sucede si la cadena recuerda las **dos** palabras anteriores en lugar de una, entrenada en este mismo texto pequeño?",
              choices: [
                { t: "Básicamente, simplemente repite las oraciones de entrenamiento: hay muy poco texto para que contextos más largos tengan más de una continuación.", ok: true },
                { t: "Escribe frases más variadas y creativas.", why: "Con una memoria más larga, casi cada contexto de dos palabras tiene sólo una continuación en este pequeño texto." },
                { t: "Ya no puede producir ninguna sentencia.", why: "Cada contexto al que llega apareció en el texto de capacitación, por lo que siempre tiene una palabra siguiente." },
              ],
              explain: r`Una memoria más larga proporciona un texto más coherente, pero necesita muchos más datos de entrenamiento, ya que cada contexto más largo aparece con menos frecuencia. Los teclados de los teléfonos utilizan cadenas cortas para sugerir la siguiente palabra. Los modelos de lenguaje de IA modernos son un descendiente mucho más poderoso del mismo objetivo, prediciendo la siguiente palabra, utilizando redes neuronales que pueden tener en cuenta miles de palabras anteriores.`,
            },
          ],
          recap: [
            "Una cadena de Markov a nivel de palabra selecciona cada palabra de las que siguieron a la última.",
            "Las probabilidades de transición provienen de contar pares de palabras.",
            "Las memorias más largas dan un texto más coherente pero necesitan muchos más datos.",
          ],
        },
      ],
    },
  ],
};

// the board game without its snake, for comparison
function finishDistNoSnake(T = 40) {
  let x = new Array(BOARD_N + 1).fill(0);
  x[0] = 1;
  const out = [];
  for (let t = 1; t <= T; t++) {
    const y = new Array(BOARD_N + 1).fill(0);
    for (let sq = 0; sq < BOARD_N; sq++) if (x[sq]) { y[Math.min(BOARD_N, sq + 1)] += x[sq] / 2; y[Math.min(BOARD_N, sq + 2)] += x[sq] / 2; }
    out.push(y[BOARD_N]);
    y[BOARD_N] = 0;
    x = y;
  }
  return out;
}
function expectedNoSnake() {
  const E = new Array(BOARD_N + 2).fill(0);
  for (let sq = BOARD_N - 1; sq >= 0; sq--) E[sq] = 1 + 0.5 * E[Math.min(BOARD_N, sq + 1)] + 0.5 * E[Math.min(BOARD_N, sq + 2)];
  return E[0];
}
