import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
const FS = (px) => `font-size:max(calc(${px}px * var(--fs, 1)), var(--fmin, 0px))`;
const D = Math.PI / 180;

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const gauss = (u) => Math.sqrt(-2 * Math.log(u() + 1e-12)) * Math.cos(2 * Math.PI * u());
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const CLS = ['fl-blue', 'fl-coral', 'fl-teal', 'fl-amber', 'fl-violet', 'fl-pink'];
const COLV = ['var(--blue)', 'var(--coral)', 'var(--teal)', 'var(--amber)', 'var(--violet)', 'var(--pink)'];
const dots = ({ plot, s }, pts, { r: rad = 6.5, hollow = false } = {}) => pts.map(([x, y, c]) => s('circle', { cx: plot.X(x), cy: plot.Y(y), r: rad, class: hollow ? '' : CLS[c], fill: hollow ? 'var(--card)' : null, stroke: hollow ? COLV[c] : 'var(--card)', 'stroke-width': hollow ? 3 : 2 }));

// ---------- nearest neighbours: two kinds of fruit (sweetness x, crunchiness y) ----------
const FRUIT = (() => {
  const u = rng(77), pts = [];
  for (let i = 0; i < 14; i++) pts.push([3 + 1.1 * gauss(u), 4.2 + 0.9 * gauss(u), 0]);
  for (let i = 0; i < 14; i++) pts.push([7 + 1.1 * gauss(u), 2.6 + 0.9 * gauss(u), 1]);
  pts.push([3.55, 4.6, 1]); // a mislabelled (or unusual) coral fruit inside the blue cluster
  return pts.map(([x, y, c]) => [Math.min(9.6, Math.max(0.4, x)), Math.min(6.6, Math.max(0.4, y)), c]);
})();
const STAR = [3.85, 4.85];
function knn(pts, q, k) {
  const near = pts.map((p) => [dist(p, q), p]).sort((a, b) => a[0] - b[0]).slice(0, k);
  const votes = [0, 0];
  near.forEach(([, p]) => votes[p[2]]++);
  return { near, votes, cls: votes[0] >= votes[1] ? 0 : 1 };
}
function knnRegions({ plot, s }, pts, k, nx = 50, ny = 35, x1 = 10, y1 = 7) {
  const els = [], cw = x1 / nx, ch = y1 / ny;
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const c = knn(pts, [(i + 0.5) * cw, (j + 0.5) * ch], k).cls;
    els.push(s('rect', { x: plot.X(i * cw), y: plot.Y((j + 1) * ch), width: plot.X(cw) - plot.X(0) + 0.5, height: plot.Y(0) - plot.Y(ch) + 0.5, class: CLS[c], opacity: 0.13 }));
  }
  return els;
}

// ---------- decision trees ----------
const TREE_DATA = (() => {
  const u = rng(31), pts = [];
  for (let i = 0; i < 40; i++) {
    const x = 0.3 + 9.4 * u(), y = 0.3 + 6.4 * u();
    // true rule: coral if x > 5.5, or if x > 2.5 and y < 2.5; a few labels flipped as noise
    let c = x > 5.5 || (x > 2.5 && y < 2.5) ? 1 : 0;
    if (u() < 0.07) c = 1 - c;
    pts.push([x, y, c]);
  }
  return pts;
})();
const gini = (n0, n1) => { const n = n0 + n1; return n ? 1 - (n0 / n) ** 2 - (n1 / n) ** 2 : 0; };
function grow(pts, box, depth) {
  const n1 = pts.filter((p) => p[2]).length, n0 = pts.length - n1;
  const leaf = { box, cls: n1 > n0 ? 1 : 0, n0, n1 };
  if (depth === 0 || !n0 || !n1) return [leaf];
  let best = null;
  for (const ax of [0, 1]) {
    const vals = [...new Set(pts.map((p) => p[ax]))].sort((a, b) => a - b);
    for (let i = 0; i + 1 < vals.length; i++) {
      const t = (vals[i] + vals[i + 1]) / 2, L = pts.filter((p) => p[ax] <= t), R = pts.filter((p) => p[ax] > t);
      const sc = (L.length * gini(L.length - L.filter((p) => p[2]).length, L.filter((p) => p[2]).length) + R.length * gini(R.length - R.filter((p) => p[2]).length, R.filter((p) => p[2]).length)) / pts.length;
      if (!best || sc < best.sc - 1e-12) best = { sc, ax, t, L, R };
    }
  }
  if (!best || best.sc >= gini(n0, n1) - 1e-12) return [leaf];
  const [x0, y0, x1, y1] = box;
  const bl = best.ax ? [x0, y0, x1, best.t] : [x0, y0, best.t, y1], br = best.ax ? [x0, best.t, x1, y1] : [best.t, y0, x1, y1];
  return [...grow(best.L, bl, depth - 1), ...grow(best.R, br, depth - 1)];
}
const TREES = Array.from({ length: 7 }, (_, d) => grow(TREE_DATA, [0, 0, 10, 7], d));
const treeErrors = (leaves) => leaves.reduce((a, l) => a + (l.cls ? l.n0 : l.n1), 0);
// fresh points from the same rule, to test the trees
const TREE_TEST = (() => { const u = rng(913), pts = []; for (let i = 0; i < 200; i++) { const x = 0.3 + 9.4 * u(), y = 0.3 + 6.4 * u(); let c = x > 5.5 || (x > 2.5 && y < 2.5) ? 1 : 0; if (u() < 0.07) c = 1 - c; pts.push([x, y, c]); } return pts; })();
const treePredict = (leaves, p) => leaves.find((l) => p[0] >= l.box[0] && p[0] <= l.box[2] && p[1] >= l.box[1] && p[1] <= l.box[3])?.cls ?? 0;
const treeTestErr = (leaves) => TREE_TEST.filter((p) => treePredict(leaves, p) !== p[2]).length / TREE_TEST.length;

// ---------- k-means ----------
const BLOBS = (() => {
  const u = rng(5), C = [[2.2, 5], [7.5, 5.3], [3.4, 1.6], [7.8, 1.5]], pts = [];
  C.forEach(([cx, cy]) => { for (let i = 0; i < 15; i++) pts.push([cx + 0.75 * gauss(u), cy + 0.6 * gauss(u)]); });
  return pts;
})();
function kmeans(pts, centres, iters) {
  let C = centres.map((c) => c.slice()), lab = [];
  for (let it = 0; it <= iters; it++) {
    lab = pts.map((p) => { let b = 0; C.forEach((c, j) => { if (dist(p, c) < dist(p, C[b])) b = j; }); return b; });
    if (it === iters) break;
    C = C.map((c, j) => { const mine = pts.filter((_, i) => lab[i] === j); return mine.length ? [mine.reduce((a, p) => a + p[0], 0) / mine.length, mine.reduce((a, p) => a + p[1], 0) / mine.length] : c; });
  }
  const inertia = pts.reduce((a, p, i) => a + dist(p, C[lab[i]]) ** 2, 0);
  return { C, lab, inertia };
}
// best inertia for each k from many starts (for the elbow plot)
const ELBOW = (() => { let e = null; return () => { if (e) return e; e = []; for (let k = 1; k <= 7; k++) { let best = Infinity; const u = rng(100 + k); for (let tr = 0; tr < 30; tr++) { const st = Array.from({ length: k }, () => BLOBS[Math.floor(u() * BLOBS.length)]); best = Math.min(best, kmeans(BLOBS, st, 15).inertia); } e.push(best); } return e; }; })();

// ---------- scores for a medical test ----------
const phi = (z) => 0.5 * (1 + erf(z / Math.SQRT2));
function erf(x) { const t = 1 / (1 + 0.3275911 * Math.abs(x)); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x >= 0 ? y : -y; }
const normal = (x, m, sd) => Math.exp(-((x - m) ** 2) / (2 * sd * sd)) / (sd * Math.sqrt(2 * Math.PI));
function confusion(t, prev = 0.1, N = 1000) {
  const sick = N * prev, well = N - sick;
  const TP = sick * (1 - phi((t - 6) / 1.2)), FN = sick - TP, FP = well * (1 - phi((t - 3) / 1.2)), TN = well - FP;
  return { TP, FN, FP, TN, recall: TP / sick, precision: TP + FP ? TP / (TP + FP) : 1 };
}

// ---------- polynomial fitting: training and test points from y = sin(x) + noise ----------
const POLY = (() => {
  const u = rng(21), f = (x) => Math.sin(1.4 * x) + 0.4 * x;
  const train = Array.from({ length: 10 }, (_, i) => { const x = 0.25 + i * 0.6; return [x, f(x) + 0.28 * gauss(u)]; });
  const test = Array.from({ length: 20 }, (_, i) => { const x = 0.2 + i * 0.29; return [x, f(x) + 0.28 * gauss(u)]; });
  return { train, test, f };
})();
function polyfit(pts, deg) {
  const sx = (x) => (x - 2.95) / 2.9; // scale x into about [−1, 1]
  const n = deg + 1, A = Array.from({ length: n }, () => new Array(n + 1).fill(0));
  for (const [x, y] of pts) { const v = Array.from({ length: n }, (_, k) => sx(x) ** k); for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) A[i][j] += v[i] * v[j]; A[i][n] += v[i] * y; } }
  for (let i = 0; i < n; i++) A[i][i] += 1e-10;
  for (let c = 0; c < n; c++) { let p = c; for (let r2 = c + 1; r2 < n; r2++) if (Math.abs(A[r2][c]) > Math.abs(A[p][c])) p = r2; [A[c], A[p]] = [A[p], A[c]]; for (let r2 = 0; r2 < n; r2++) if (r2 !== c) { const f = A[r2][c] / A[c][c]; for (let k = c; k <= n; k++) A[r2][k] -= f * A[c][k]; } }
  const coef = A.map((row, i) => row[n] / row[i]);
  return (x) => coef.reduce((a, c, k) => a + c * sx(x) ** k, 0);
}
const FITS = Array.from({ length: 10 }, (_, d) => polyfit(POLY.train, d));
const mse = (f, pts) => pts.reduce((a, [x, y]) => a + (f(x) - y) ** 2, 0) / pts.length;
const ERR = FITS.map((f) => [mse(f, POLY.train), mse(f, POLY.test)]);
const BEST_DEG = ERR.reduce((b, e, d) => (e[1] < ERR[b][1] ? d : b), 0);

// ---------- naive Bayes spam filter ----------
const WORDS = [["gratis", 0.6, 0.05], ["ganador", 0.3, 0.01], ["reunión", 0.05, 0.4], ["mañana", 0.1, 0.3]];
function spamProb(present, prior = 0.4) {
  let ls = prior, lh = 1 - prior;
  WORDS.forEach(([, ps, ph], i) => { ls *= present[i] ? ps : 1 - ps; lh *= present[i] ? ph : 1 - ph; });
  return ls / (ls + lh);
}

// ---------- PCA ----------
const CLOUD = (() => { const u = rng(8), a = 30 * D, pts = []; for (let i = 0; i < 70; i++) { const s1 = 1.8 * gauss(u), s2 = 0.55 * gauss(u); pts.push([s1 * Math.cos(a) - s2 * Math.sin(a), s1 * Math.sin(a) + s2 * Math.cos(a)]); } const mx = pts.reduce((s, p) => s + p[0], 0) / pts.length, my = pts.reduce((s, p) => s + p[1], 0) / pts.length; return pts.map(([x, y]) => [x - mx, y - my]); })();
const COV = (() => { let xx = 0, yy = 0, xy = 0; for (const [x, y] of CLOUD) { xx += x * x; yy += y * y; xy += x * y; } const n = CLOUD.length; return { xx: xx / n, yy: yy / n, xy: xy / n }; })();
const varAlong = (deg) => { const c = Math.cos(deg * D), s2 = Math.sin(deg * D); return COV.xx * c * c + 2 * COV.xy * c * s2 + COV.yy * s2 * s2; };
const PC_ANGLE = ((0.5 * Math.atan2(2 * COV.xy, COV.xx - COV.yy)) / D + 180) % 180;
const TOTAL_VAR = COV.xx + COV.yy;

// ---------- recommendations ----------
const MOVIES = ["Saga Espacial", "Guerras de robots", "Amor en París", "risa alboroto", "Búsqueda de estrellas"];
const RATINGS = { You: [5, 4, 1, 2, null], Ana: [4, 5, 2, 1, 5], Ben: [1, 2, 5, 4, 2], Cy: [3, 3, 3, 3, 3], Dee: [5, 5, 1, 1, 4] };
const OTHERS = ['Ana', 'Ben', 'Cy', 'Dee'];
function cosine(a, b) { let d = 0, na = 0, nb = 0; for (let i = 0; i < 4; i++) { d += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i]; } return d / Math.sqrt(na * nb); }
function centred(v) { const m = v.slice(0, 4).reduce((a, b) => a + b, 0) / 4; return v.slice(0, 4).map((x) => x - m); }
const corrSim = (a, b) => { const x = centred(a), y = centred(b), nx = Math.hypot(...x), ny = Math.hypot(...y); return nx && ny ? x.reduce((s, v, i) => s + v * y[i], 0) / (nx * ny) : 0; };

// standard normal: density and cumulative (Abramowitz and Stegun 7.1.26, error below 1.5e-7)
const rocPdf = (z) => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
const rocCdf = (z) => { const x = Math.abs(z) / Math.SQRT2, t = 1 / (1 + 0.3275911 * x), e = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return z >= 0 ? (1 + e) / 2 : (1 - e) / 2; };
const rocTau = (t) => 4.6 - Math.min(7.2, Math.max(0, t - 0.5));

export default {
  id: 'ml',
  subject: 'math',
  title: "Aprendizaje automático",
  level: "Avanzado",
  cover: 'ml',
  tagline: "Cómo aprenden las computadoras a partir de ejemplos: vecinos, árboles, clústeres, filtros de spam y recomendaciones.",
  description: r`El aprendizaje automático permite que una computadora aprenda patrones a partir de ejemplos en lugar de seguir reglas escritas a mano. Clasifique con vecinos más cercanos y árboles de decisión, encuentre grupos con k-medias, mida errores con precisión y recuerde, vea por qué los modelos deben probarse con datos que no han visto, cree un filtro de spam con la regla de Bayes, comprima los datos en sus direcciones principales y recomiende películas a partir de calificaciones.`,
  prereq: "Estadística, y Vectores y matrices",
  chapters: [
    {
      title: "Aprender de los ejemplos",
      summary: "Clasificar cosas nuevas.",
      lessons: [
        {
          id: 'knn',
          title: "Vecinos más cercanos",
          summary: "Adivina a partir de los ejemplos más similares.",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "¿Qué tipo de fruta?",
              body: r`Cada punto es una fruta que ya hemos etiquetado, medida por su dulzor (a lo ancho) y lo crujiente (arriba): {blue:blue} para un tipo, {coral:coral} para el otro. Llega un nuevo fruto (violeta). La suposición más simple: dale la etiqueta de la fruta **más cercana** conocida. Arrastra la nueva fruta; el sombreado muestra lo que se predeciría en todas partes.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 10, ymin: 0, ymax: 7, grid: false, axes: { xlabel: "dulzura", ylabel: "crujiente", xticks: 2, yticks: 2 }, maxWidth: 560,
                params: { qx: { min: 0.2, max: 9.8, step: 0.1, value: 5, slider: false }, qy: { min: 0.2, max: 6.8, step: 0.1, value: 3.5, slider: false } },
                under: (ctx) => knnRegions(ctx, FRUIT, 1),
                extra: (ctx) => { const { near } = knn(FRUIT, [ctx.p.qx, ctx.p.qy], 1); return [ctx.s('line', { x1: ctx.plot.X(ctx.p.qx), y1: ctx.plot.Y(ctx.p.qy), x2: ctx.plot.X(near[0][1][0]), y2: ctx.plot.Y(near[0][1][1]), stroke: 'var(--violet)', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }), ...dots(ctx, FRUIT)]; },
                points: [{ x: (p) => p.qx, y: (p) => p.qy, drag: { x: 'qx', y: 'qy' }, color: 'violet' }],
                readout: (p) => { const { near, cls } = knn(FRUIT, [p.qx, p.qy], 1); return `fruta conocida más cercana: ${fix(near[0][0], 2)} de distancia · predicción: **${cls ? 'coral' : 'blue'}**`; },
              },
              after: r`Este es el clasificador **vecino más cercano**: sin fórmulas, sin entrenamiento, solo recordando ejemplos. El sombreado revela el **límite de decisión**. Observa la isla de coral dentro de la región azul: una fruta de coral inusual (quizás mal etiquetada) reclama un territorio propio.`,
            },
            {
              type: 'numeric',
              title: "¿A qué distancia?",
              prompt: r`Dos frutas tienen (dulzor, crujiente) de $(2, 1)$ y $(5, 5)$. ¿A qué distancia están?`,
              hint: r`Al otro lado de la diferencia está $5 - 2 = 3$, arriba está $5 - 1 = 4$. La distancia en línea recta es la hipotenusa: $\sqrt{3^2 + 4^2}$.`,
              answer: 5,
              wrong: [{ v: 7, why: "Eso suma las diferencias (3+4). La distancia utiliza Pitágoras." }, { v: 25, why: "Esa es la distancia al cuadrado. Saca la raíz cuadrada." }],
              explain: r`$\sqrt{(5 - 2)^2 + (5 - 1)^2} = \sqrt{9 + 16} = 5$. Con más características (por ejemplo, color, peso y tamaño también), la misma fórmula agrega más diferencias al cuadrado bajo la raíz.`,
            },
            {
              type: 'interactive',
              title: "Pregunta a más vecinos",
              prompt: r`El método **k-vecinos-más cercanos** permite votar los ejemplos más cercanos de $k$. La estrella violeta se encuentra entre frutas azules, justo al lado de alguna que otra coral. Elige el $k$ **más pequeño** para el cual se predice la estrella **azul**.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 10, ymin: 0, ymax: 7, grid: false, axes: { xlabel: "dulzura", ylabel: "crujiente", xticks: 2, yticks: 2 }, maxWidth: 560,
                params: { k: { min: 1, max: 9, step: 2, value: 1, label: '$k$', color: 'violet' } },
                under: (ctx) => knnRegions(ctx, FRUIT, ctx.p.k),
                extra: (ctx) => { const { near } = knn(FRUIT, STAR, ctx.p.k); return [...near.map(([, q]) => ctx.s('line', { x1: ctx.plot.X(STAR[0]), y1: ctx.plot.Y(STAR[1]), x2: ctx.plot.X(q[0]), y2: ctx.plot.Y(q[1]), stroke: 'var(--violet)', 'stroke-width': 2 })), ...dots(ctx, FRUIT), ctx.s('path', { d: `M${ctx.plot.X(STAR[0])} ${ctx.plot.Y(STAR[1]) - 11} l3.2 7 7.6 .8 -5.7 5.1 1.6 7.5 -6.7 -3.9 -6.7 3.9 1.6 -7.5 -5.7 -5.1 7.6 -.8 z`, class: 'fl-violet', stroke: 'var(--card)', 'stroke-width': 1.5 })]; },
                readout: (p) => { const { votes, cls } = knn(FRUIT, STAR, p.k); return `votos: ${votes[0]} azul, ${votes[1]} coral · predicción: **${cls ? 'coral' : 'blue'}**`; },
                goal: (p) => p.k === 3,
                solution: { k: 3 },
                hint: "Con k = 1, la fruta de coral impar decide sola. ¿Cuántos votantes se necesitan para ganarle en votos?",
              },
              explain: r`Con $k = 3$, dos vecinos azules superan en votación al extraño. El $k$ más grande suaviza la isla de coral en el sombreado, lo que hace que las predicciones sean menos sensibles a ejemplos únicos e inusuales. El uso de un $k$ impar evita vínculos entre dos clases.`,
            },
            {
              type: 'mcq',
              title: "Demasiados vecinos",
              prompt: r`Con 29 frutas en total, ¿qué pasa si configuras $k = 29$?`,
              choices: [
                { t: "Cada fruta nueva recibe la misma predicción: la que sea más común en general", ok: true },
                { t: "Las predicciones se vuelven perfectas.", why: "Las 29 frutas votan siempre, dondequiera que esté la nueva fruta, por lo que su posición deja de importar." },
                { t: "El método deja de funcionar.", why: "Todavía da una respuesta, pero inútil." },
              ],
              explain: r`Con cada ejemplo de votación, la predicción ignora dónde está la nueva fruta. El pequeño $k$ sigue cada peculiaridad de los datos (demasiado inestable); El enorme $k$ ignora la forma de los datos (demasiado suave). Elegir $k$ es una compensación que volveremos a encontrar como **sobreadaptación** versus **infraadaptación**.`,
            },
            {
              type: 'mcq',
              title: "Diferentes unidades",
              prompt: "Un modelo k-NN para personas utiliza la altura en metros (entre 1,5 y 2) y el peso en gramos (entre 50.000 y 100.000). ¿Qué sale mal?",
              choices: [
                { t: "Las distancias están dominadas por el peso; la altura apenas cuenta", ok: true },
                { t: "Nada: la fórmula de distancia maneja cualquier unidad.", why: "Agrega diferencias al cuadrado, por lo que una característica medida en grandes números inunda a las demás." },
                { t: "La altura domina porque es más importante.", why: "La fórmula no conoce importancia; simplemente ve números mucho más grandes en gramos." },
              ],
              explain: r`¡Una diferencia de 1.000 g (1 kg) equivale a una diferencia de 1.000 m de altura! Antes de usar distancias, las entidades generalmente se **escalan** a rangos similares (por ejemplo, restando la media y dividiéndola por la desviación estándar).`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El costo de recordar",
              prompt: "k-NN no necesita ningún tipo de formación. ¿Cuál es su principal inconveniente con millones de ejemplos?",
              choices: [
                { t: "Cada predicción debe comparar el nuevo punto con todos los ejemplos almacenados, lo cual es lento.", ok: true },
                { t: "No puede manejar más de dos clases.", why: "La votación funciona para cualquier número de clases." },
                { t: "Se olvida viejos ejemplos", why: "Mantiene cada ejemplo; eso es exactamente lo que hace que las predicciones sean lentas." },
              ],
              explain: r`Todo el trabajo está en el momento de la predicción: medir la distancia hasta cada ejemplo almacenado. Las estructuras de datos inteligentes (como los árboles k-d) y la búsqueda aproximada aceleran esto, y los motores de búsqueda modernos de imágenes y texto utilizan la búsqueda del vecino más cercano en miles de millones de elementos.`,
            },
          ],
          recap: [
            "k-NN predice por mayoría de votos los k ejemplos más similares.",
            "La k pequeña sigue peculiaridades; k grande se suaviza demasiado.",
            "Escale características antes de medir distancias.",
          ],
        },
        {
          id: 'trees',
          title: "Árboles de decisión",
          summary: "Veinte preguntas con datos",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Un diagrama de flujo de preguntas",
              body: r`Un **árbol de decisión** clasifica haciendo una secuencia de preguntas de sí/no: "¿El dulzor está por encima de 5,5? Si no, ¿el crujiente está por debajo de 2,5?" Cada respuesta lleva a otra pregunta, hasta que un cuadro final (una **hoja**) da la predicción.

Los árboles se aprenden a partir de datos eligiendo, en cada paso, la pregunta que mejor separa las clases. Son populares porque la gente puede leerlos, a diferencia de la mayoría de los modelos de aprendizaje automático.`,
            },
            {
              type: 'interactive',
              title: "La primera pregunta",
              prompt: r`Elige un umbral $t$: las frutas con un dulzor superior a $t$ se predicen como coral, el resto azul. Encuentra el $t$ que comete **menos errores**.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 10, ymin: 0, ymax: 7, grid: false, axes: { xlabel: "dulzura", ylabel: "crujiente", xticks: 2, yticks: 2 }, maxWidth: 560,
                params: { t: { min: 0.5, max: 9.5, step: 0.5, value: 8, label: "umbral $t$", color: 'violet', format: (v) => fix(v, 1) } },
                under: ({ plot, p, s }) => [s('rect', { x: plot.X(0), y: plot.Y(7), width: plot.X(p.t) - plot.X(0), height: plot.Y(0) - plot.Y(7), class: 'fl-blue', opacity: 0.12 }), s('rect', { x: plot.X(p.t), y: plot.Y(7), width: plot.X(10) - plot.X(p.t), height: plot.Y(0) - plot.Y(7), class: 'fl-coral', opacity: 0.12 })],
                extra: (ctx) => [ctx.s('line', { x1: ctx.plot.X(ctx.p.t), x2: ctx.plot.X(ctx.p.t), y1: ctx.plot.Y(0), y2: ctx.plot.Y(7), stroke: 'var(--violet)', 'stroke-width': 3 }), ...dots(ctx, TREE_DATA)],
                readout: (p) => `errores: **${TREE_DATA.filter(([x, , c]) => (x > p.t ? 1 : 0) !== c).length}** de ${TREE_DATA.length}`,
                goal: (p) => { const m = (t) => TREE_DATA.filter(([x, , c]) => (x > t ? 1 : 0) !== c).length; let best = Infinity; for (let t = 0.5; t <= 9.5; t += 0.5) best = Math.min(best, m(t)); return m(p.t) === best; },
                solution: { t: 5.5 },
                hint: "Observa el recuento de errores a medida que se desliza: desciende al mínimo.",
              },
              explain: r`Alrededor de $t = 5$ a $5.5$ el recuento es mínimo: 5 errores. Un solo corte vertical no puede funcionar mejor, porque algunos frutos de coral se encuentran en la parte baja a la izquierda. Eso requiere una segunda pregunta, formulada sólo sobre los frutos a la izquierda del primer corte.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Profundizando",
              body: r`Un algoritmo de cultivo de árboles sigue dividiendo cajas, eligiendo cada corte para hacer que las cajas sean lo más puras (de un solo color) posible. Añade profundidad y observe cómo caen los errores de entrenamiento y los errores en 200 frutas **nuevas** de la misma fuente.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 10, ymin: 0, ymax: 7, grid: false, axes: { xlabel: "dulzura", ylabel: "crujiente", xticks: 2, yticks: 2 }, maxWidth: 560,
                params: { d: { min: 0, max: 6, step: 1, value: 1, label: "profundidad", color: 'violet' } },
                under: ({ plot, p, s }) => TREES[p.d].map((l) => s('rect', { x: plot.X(l.box[0]), y: plot.Y(l.box[3]), width: plot.X(l.box[2]) - plot.X(l.box[0]), height: plot.Y(l.box[1]) - plot.Y(l.box[3]), class: CLS[l.cls], opacity: 0.14, stroke: 'var(--ink-3)', 'stroke-width': 1 })),
                extra: (ctx) => dots(ctx, TREE_DATA),
                readout: (p) => `profundidad ${p.d}: ${TREES[p.d].length} hojas · errores de entrenamiento **${treeErrors(TREES[p.d])}** de 40 · errores en frutos nuevos **${fix(100 * treeTestErr(TREES[p.d]), 0)}%**`,
              },
              after: r`Los errores de entrenamiento disminuyen constantemente, llegando a cero en la profundidad 4. Los errores en las frutas nuevas dejan de mejorar después de la profundidad 3 (alrededor del 15%) y luego vuelven a aumentar, a medida que el árbol talla pequeñas cajas alrededor de puntos ruidosos individuales. Más allá de ese punto, el árbol memoriza ruido: **sobreajuste**. (Incluso el mejor árbol se equivoca con algunas frutas nuevas: el 7% de las etiquetas son ruidos aleatorios que ninguna regla puede predecir).`,
            },
            {
              type: 'numeric',
              title: "Impureza de gini",
              prompt: r`La **impureza Gini** de una caja es $1 - p_1^2 - p_2^2$, donde $p_1, p_2$ son las fracciones de cada clase. Una caja contiene 3 frutas azules y 1 coral. ¿Cuál es su impureza?`,
              answer: 0.375,
              tol: 0.001,
              wrong: [{ v: 0.25, why: r`$p_{\text{corales}} = 0.25$, pero la impureza es $1 - 0.75^2 - 0.25^2$.` }, { v: 0.625, why: r`$0.75^2 + 0.25^2 = 0.625$. Réstalo de 1.` }],
              explain: r`$1 - 0.75^2 - 0.25^2 = 1 - 0.5625 - 0.0625 = 0.375$. Una caja pura puntúa 0; una casilla 50/50 obtiene una puntuación de 0,5 (la peor para dos clases). Es la posibilidad de que dos frutas extraídas al azar de la caja tengan etiquetas diferentes.`,
            },
            {
              type: 'numeric',
              title: "Anotando una división",
              prompt: r`Una división envía 4 frutos a la izquierda (todos azules, impureza 0) y 6 a la derecha (3 azules, 3 corales, impureza 0,5). La puntuación de la división es la impureza promedio, ponderada por el tamaño de la caja. ¿Qué es?`,
              hint: r`Pese cada caja según su porción de las 10 frutas: $\frac{4}{10} \times 0 + \frac{6}{10} \times 0.5$.`,
              answer: 0.3,
              tol: 0.001,
              wrong: [{ v: 0.25, why: r`Ese es el promedio simple de 0 y 0,5. Peso por talla: $\frac{4}{10} \times 0 + \frac{6}{10} \times 0.5$.` }, { v: 0.5, why: "El cuadro de izquierda pura baja la media." }],
              explain: r`$\frac{4}{10} \times 0 + \frac{6}{10} \times 0.5 = 0.3$. El algoritmo de crecimiento de árboles prueba todos los cortes posibles en cada característica y mantiene el que tiene la impureza ponderada más baja.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Bosques",
              prompt: "En un **bosque aleatorio** crecen cientos de árboles, cada uno de ellos a partir de una muestra aleatoria de datos, y les permite votar. ¿Por qué ayuda eso?",
              choices: [
                { t: "Los árboles individuales se adaptan de diferentes maneras; sus errores se cancelan en parte cuando votan", ok: true },
                { t: "Más árboles significa que cada uno puede ser más profundo", why: "La profundidad no es el punto. La ganancia proviene de promediar muchos árboles diferentes e imperfectos." },
                { t: "Corre más rápido que un solo árbol.", why: "Es más lento: cientos de árboles en lugar de uno. Es más preciso." },
              ],
              explain: r`Cada árbol se aferra a diferentes peculiaridades de su propia muestra aleatoria; el patrón real es la parte en la que están de acuerdo. Promediar muchas conjeturas ruidosas pero independientes es la idea de la "sabiduría de las multitudes", y los bosques aleatorios se encuentran entre las herramientas más confiables para datos tabulares.`,
            },
          ],
          recap: [
            "Un árbol de decisión clasifica con una secuencia de preguntas de umbral.",
            "Las divisiones se eligen para minimizar la impureza ponderada de Gini.",
            "Los árboles profundos se adaptan demasiado; Los bosques de árboles votan para reducirlo.",
          ],
        },
        {
          id: 'kmeans',
          title: "Encontrar grupos",
          summary: 'k-means',
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Sin etiquetas en absoluto",
              body: r`Hasta ahora, cada ejemplo venía con una etiqueta. A menudo no hay ninguno: registros de clientes, posiciones de estrellas, mediciones genéticas. **La agrupación** busca grupos naturales por sí misma (esto es aprendizaje **no supervisado**).

El algoritmo **k-means** encuentra grupos $k$:
1. Coloque los centros $k$ en algún lugar.
2. **Asigna** cada punto a su centro más cercano.
3. **Mueve** cada centro al promedio (media) de sus puntos.
4. Repita los pasos 2 y 3 hasta que nada cambie.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Míralo correr",
              body: r`Cuatro centros comienzan en lugares pobres. Pase por las iteraciones.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 10, ymin: 0, ymax: 7, grid: false, axes: false, maxWidth: 560,
                params: { it: { min: 0, max: 8, step: 1, value: 0, label: "iteración", color: 'violet' } },
                extra: (ctx) => {
                  const { C, lab, inertia } = kmeans(BLOBS, [[1, 1], [2, 1.5], [1.5, 0.6], [2.5, 0.8]], ctx.p.it);
                  void inertia;
                  return [...BLOBS.map((q, i) => ctx.s('circle', { cx: ctx.plot.X(q[0]), cy: ctx.plot.Y(q[1]), r: 6, class: CLS[lab[i]], stroke: 'var(--card)', 'stroke-width': 2 })), ...C.map((c, j) => ctx.s('path', { d: `M${ctx.plot.X(c[0]) - 9} ${ctx.plot.Y(c[1]) - 9} l18 18 m0 -18 l-18 18`, stroke: COLV[j], 'stroke-width': 5, 'stroke-linecap': 'round' }))];
                },
                readout: (p) => `iteración ${p.it} · distancia total al cuadrado a los centros: **${fix(kmeans(BLOBS, [[1, 1], [2, 1.5], [1.5, 0.6], [2.5, 0.8]], p.it).inertia, 1)}**`,
              },
              after: r`Las cruces persiguen sus puntos a través del plano y se asientan en unas pocas iteraciones. Cada paso solo puede reducir la distancia total al cuadrado desde los puntos hasta sus centros (la **inercia**), por lo que el algoritmo siempre se estabiliza. Pero se decide por un mejor nivel **local**, que depende de dónde comenzaron los centros.`,
            },
            {
              type: 'numeric',
              title: "Mover el centro",
              prompt: r`El grupo de un centro contiene los puntos $(1, 2)$, $(3, 4)$ y $(5, 0)$. ¿Hacia dónde se mueve el centro? Indique la coordenada $x$.`,
              hint: r`El centro se mueve hacia la media de sus puntos. Promediar las coordenadas $x$: $\frac{1 + 3 + 5}{3}$.`,
              answer: 3,
              wrong: [{ v: 2, why: "Esa es la coordenada y de la media. Las coordenadas x son 1, 3 y 5." }, { v: 9, why: "Esa es la suma. Dividir por los 3 puntos." }],
              explain: r`La media es $\left(\frac{1 + 3 + 5}{3}, \frac{2 + 4 + 0}{3}\right) = (3, 2)$. La media es exactamente el punto que minimiza la distancia total al cuadrado al grupo, razón por la cual k-means mueve los centros allí.`,
            },
            {
              type: 'interactive',
              title: "¿Cuántos grupos?",
              prompt: r`El gráfico muestra la mejor inercia encontrada para cada número de clusters $k$. Más grupos siempre lo reducen, pero en algún momento las ganancias se vuelven pequeñas: el **codo**. Elige el $k$ en el codo.`,
              widget: {
                kind: 'graph', xmin: 0.5, xmax: 7.5, ymin: 0, ymax: 1, grid: false, height: 300, axes: { xlabel: 'k', ylabel: "inercia (escalada)", xticks: 1, yticks: 0.25, xAt: 0.5 },
                params: { k: { min: 1, max: 7, step: 1, value: 2, label: '$k$', color: 'violet' } },
                extra: ({ plot, p, s }) => { const e = ELBOW(), m = e[0]; return [s('path', { d: 'M' + e.map((v, i) => `${plot.X(i + 1)} ${plot.Y(v / m)}`).join('L'), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2.5 }), ...e.map((v, i) => s('circle', { cx: plot.X(i + 1), cy: plot.Y(v / m), r: i + 1 === p.k ? 9 : 6, class: i + 1 === p.k ? 'fl-violet' : 'fl-muted' }))]; },
                readout: (p) => { const e = ELBOW(); return `k = ${p.k}: inercia ${fix(e[p.k - 1], 1)}${p.k > 1 ? ` · caer de k = ${p.k - 1}: ${fix(e[p.k - 2] - e[p.k - 1], 1)}` : ''}`; },
                goal: (p) => p.k === 4,
                solution: { k: 4 },
                hint: "Busca el punto después del cual agregar un clúster apenas ayuda.",
              },
              explain: r`En $k = 4$ la curva se dobla bruscamente: los datos realmente tienen 4 grupos. Dividir aún más sólo divide a los grupos reales en dos, ahorrando poco. El codo es una regla general, no una ley: los datos reales a menudo no tienen un codo claro, y elegir $k$ requiere juicio sobre para qué sirven los grupos.`,
            },
            {
              type: 'mcq',
              title: "Comienzos desafortunados",
              prompt: "Dos centros comienzan dentro del mismo grupo real y ninguno dentro de otro. ¿Qué suele pasar?",
              choices: [
                { t: "k-means puede dividir un grupo en dos y fusionar otros dos: una mala solución local", ok: true },
                { t: "Siempre se desenreda y encuentra el mejor agrupamiento.", why: "Cada paso solo realiza mejoras locales, por lo que puede atascarse." },
                { t: "corre para siempre", why: "Siempre se detiene: la inercia sólo puede disminuir y hay un número finito de tareas." },
              ],
              explain: r`Se garantiza que k-means se resolverá, pero no con la mejor respuesta. En la práctica, se ejecuta muchas veces desde inicios aleatorios (o con la inteligente regla de inicio "k-means++"), manteniendo el resultado con la inercia más baja.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Inercia a mano",
              prompt: r`Un grupo tiene puntos $(0, 0)$, $(2, 0)$ y $(1, 3)$, con su centro en su media. ¿Cuál es la inercia del cúmulo (la suma de las distancias al cuadrado desde los puntos hasta el centro)?`,
              hint: r`El centro es el punto medio, $(1, 1)$. Distancias al cuadrado: de $(0, 0)$ es $1^2 + 1^2$, de $(2, 0)$ también 2, de $(1, 3)$ es $0^2 + 2^2$. Agréguelos.`,
              answer: 8,
              wrong: [{ v: 6, why: r`El centro es $(1, 1)$. Distancias al cuadrado: $1 + 1 = 2$, $1 + 1 = 2$, $0 + 4 = 4$.` }, { v: 2.83, tol: 0.02, why: "Suma las distancias al cuadrado, no las distancias." }],
              explain: r`La media es $(1, 1)$. Distancias al cuadrado: $(0-1)^2 + (0-1)^2 = 2$, $(2-1)^2 + (0-1)^2 = 2$, $(1-1)^2 + (3-1)^2 = 4$. Total: 8. Este es el número que k-means intenta hacer pequeño, sumando todos los grupos.`,
            },
          ],
          recap: [
            "k-medias: asigna puntos al centro más cercano, mueve los centros a las medias, repite.",
            "Siempre se estabiliza, pero posiblemente en un óptimo local: reinicie varias veces.",
            "Elige k con cuidado; el codo de la curva de inercia es una guía.",
          ],
        },
      ],
    },
    {
      title: "Juzgar un modelo",
      summary: "Errores, pruebas y probabilidad.",
      lessons: [
        {
          id: 'metrics',
          title: "Errores de medición",
          summary: "Precisión y recuperación",
          icon: 'check',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Un detector perezoso",
              prompt: "Una enfermedad rara afecta al 1% de las personas. Una “prueba” simplemente dice “saludable” para todos. ¿Qué tan preciso es?",
              choices: [
                { t: "99% preciso y completamente inútil.", ok: true },
                { t: "1% exacto", why: "Es correcto para todos los que están sanos, que es el 99% de las personas." },
                { t: "50% exacto", why: "La precisión cuenta la proporción de respuestas correctas: 99 de cada 100." },
              ],
              explain: r`Nunca encuentra a una sola persona enferma, pero acierta el 99% de las veces. Cuando las clases están desequilibradas, la **precisión** induce a error. Necesitamos medidas que analicen la clase rara por separado.`,
            },
            {
              type: 'explain',
              title: "Cuatro tipos de resultados",
              body: r`Comparar las predicciones con la verdad arroja cuatro puntos, la **matriz de confusión**:

| | realmente enfermo | realmente saludable |
|---|---|---|
| la prueba dice enfermo | verdaderos positivos (TP) | falsos positivos (FP) |
| la prueba dice saludable | falsos negativos (FN) | verdaderos negativos (TN) |

Dos medidas clave:
- **Recuerda** $= \frac{TP}{TP + FN}$: de los enfermos, ¿qué fracción atrapamos?
- **Precisión** $= \frac{TP}{TP + FP}$: de las personas que señalamos, ¿qué fracción está realmente enferma?`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Moviendo el umbral",
              body: r`Una prueba le da a cada persona una puntuación. Las personas enfermas (coral) tienden a obtener puntuaciones más altas que las personas sanas (azul), pero ambas se superponen. Todos los que superen el umbral serán marcados. Aquí se hacen pruebas a 1.000 personas, el 10% de ellas enfermas.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 0.36, grid: false, height: 300, axes: { xlabel: "puntuación", xticks: 1, yticks: 0 },
                params: { t: { min: 1, max: 9, step: 0.1, value: 5, label: "umbral", color: 'violet', format: (v) => fix(v, 1) } },
                under: ({ plot, p, s }) => {
                  const area = (m, k, from, to) => { let d = `M${plot.X(from)} ${plot.Y(0)}`; for (let x = from; x <= to + 1e-9; x += 0.05) d += `L${plot.X(x).toFixed(1)} ${plot.Y(k * normal(x, m, 1.2)).toFixed(1)}`; return d + `L${plot.X(to)} ${plot.Y(0)}Z`; };
                  return [s('path', { d: area(3, 0.9, p.t, 10), class: 'fl-blue', opacity: 0.3 }), s('path', { d: area(6, 0.1 * 3, p.t, 10), class: 'fl-coral', opacity: 0.45 })];
                },
                curves: [{ f: (x) => 0.9 * normal(x, 3, 1.2), color: 'blue', width: 3 }, { f: (x) => 0.3 * normal(x, 6, 1.2), color: 'coral', width: 3 }],
                extra: ({ plot, p, s }) => [s('line', { x1: plot.X(p.t), x2: plot.X(p.t), y1: plot.Y(0), y2: plot.Y(0.36), stroke: 'var(--violet)', 'stroke-width': 3 })],
                readout: (p) => { const c = confusion(p.t); return `TP ${fix(c.TP, 0)} · FN ${fix(c.FN, 0)} · FP ${fix(c.FP, 0)} · TN ${fix(c.TN, 0)} · recuperación **${fix(100 * c.recall, 0)}%** · precisión **${fix(100 * c.precision, 0)}%**`; },
              },
              after: r`(La curva de coral se dibuja tres veces más alta que su proporción real, por lo que es fácil de ver). Reducir el umbral atrapa a más personas enfermas (recuperación hacia arriba), pero también señala a más personas sanas (precisión hacia abajo). Criarlo hace lo contrario. Ningún umbral lleva a ambos al 100%: la superposición obliga a un equilibrio.`,
            },
            {
              type: 'interactive',
              title: "Captura 90%",
              prompt: r`Los médicos quieren detectar al menos el **90%** de los enfermos. Elige el umbral que logre esto con la **mayor precisión posible**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 1, grid: false, height: 280, axes: { xlabel: "umbral", ylabel: "tarifa", xticks: 1, yticks: 0.25 },
                params: { t: { min: 1, max: 9, step: 0.1, value: 6, label: "umbral", color: 'violet', format: (v) => fix(v, 1) } },
                curves: [{ f: (x) => confusion(x).recall, color: 'coral', width: 3 }, { f: (x) => confusion(x).precision, color: 'teal', width: 3 }, { f: () => 0.9, color: 'muted', dash: true }],
                extra: ({ plot, p, s }) => [s('line', { x1: plot.X(p.t), x2: plot.X(p.t), y1: plot.Y(0), y2: plot.Y(1), stroke: 'var(--violet)', 'stroke-width': 2.5 }), s('text', { x: plot.X(0.3), y: plot.Y(0.96), class: 'lbl halo-text', style: `fill:var(--coral);${FS(14)}`, text: "recordar" }), s('text', { x: plot.X(9.7), y: plot.Y(0.96), 'text-anchor': 'end', class: 'lbl halo-text', style: `fill:var(--teal);${FS(14)}`, text: "precisión" })],
                readout: (p) => { const c = confusion(p.t); return `recuperación **${fix(100 * c.recall, 1)}%** · precisión **${fix(100 * c.precision, 1)}%**`; },
                goal: (p) => { const c = confusion(p.t); if (c.recall < 0.9) return { ok: false, msg: "La recuperación es inferior al 90%: se pasa por alto a demasiadas personas enfermas." }; return confusion(Math.round((p.t + 0.1) * 10) / 10).recall < 0.9 ? true : { ok: false, msg: "La recuperación está bien, pero podrías elevar un poco el umbral y ganar precisión." }; },
                solution: { t: 4.4 },
                hint: "Aumente el umbral lo más que pueda mientras la recuperación se mantenga en 90% o más.",
              },
              explain: r`En 4.4, el recuerdo es de poco más del 90% y la precisión es de sólo alrededor del 45%: más de la mitad de las personas marcadas están sanas. Detectar cosas raras con una prueba imperfecta siempre produce muchas falsas alarmas, razón por la cual a los resultados positivos de las pruebas les siguen pruebas más precisas.`,
            },
            { /*anim:ml*/
              type: 'explain',
              kicker: "Explora",
              title: "Trazando la curva ROC",
              body: r`Decenas de personas {blue:healthy} (centradas en 0) y {coral:sick} personas (centradas en 2). Todo aquel que obtenga una puntuación superior al umbral será marcado. A medida que el umbral desciende, el gráfico de la derecha registra la **tasa de verdaderos positivos** (personas enfermas detectadas) frente a la **tasa de falsos positivos** (personas sanas marcadas erróneamente).`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.2, xmax: 9.8, ymin: -0.9, ymax: 4.3, grid: false, axes: false, maxWidth: 640,
                animate: { param: 't', speed: 1, max: 10, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const tau = rocTau(p.t), H = 7, els = [];
                  // left: the two score distributions on z from -3 to 5, squeezed into x from -3 to 4
                  const X = (z) => plot.X(-3 + (7 * (z + 3)) / 8), Y = (d) => plot.Y(H * d);
                  for (const [m, col] of [[0, 'blue'], [2, 'coral']]) {
                    const shade = [`M${X(tau)} ${Y(0)}`], line = [];
                    for (let i = 0; i <= 120; i++) { const z = -3 + (8 * i) / 120; line.push(`${i ? 'L' : 'M'}${X(z).toFixed(1)} ${Y(rocPdf(z - m)).toFixed(1)}`); if (z >= tau) shade.push(`L${X(z).toFixed(1)} ${Y(rocPdf(z - m)).toFixed(1)}`); }
                    shade.push(`L${X(5)} ${Y(0)}Z`);
                    if (tau < 5) els.push(s('path', { d: shade.join(''), class: `fl-${col}`, opacity: 0.35 }));
                    els.push(s('path', { d: line.join(''), fill: 'none', stroke: `var(--${col})`, 'stroke-width': 2.5 }));
                  }
                  els.push(s('line', { x1: X(-3), x2: X(5), y1: Y(0), y2: Y(0), stroke: 'var(--axis)', 'stroke-width': 1.3 }));
                  els.push(s('line', { x1: X(tau), x2: X(tau), y1: Y(0) + 6, y2: Y(0.45), stroke: 'var(--ink)', 'stroke-width': 2.5 }));
                  els.push(s('text', { x: X(tau), y: Y(0.45) - 6, 'text-anchor': 'middle', class: 'halo-text', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));fill:var(--ink-2)', text: "umbral" }));
                  // right: the ROC square, FPR across and TPR up, from (5.6, 0) to (9.6, 4)
                  const RX = (f) => plot.X(5.6 + 4 * f), RY = (f) => plot.Y(4 * f);
                  els.push(s('rect', { x: RX(0), y: RY(1), width: RX(1) - RX(0), height: RY(0) - RY(1), fill: 'none', stroke: 'var(--axis)', 'stroke-width': 1.3 }));
                  els.push(s('line', { x1: RX(0), y1: RY(0), x2: RX(1), y2: RY(1), stroke: 'var(--ink-3)', 'stroke-width': 1.2, 'stroke-dasharray': '5 4' }));
                  const roc = [];
                  for (let q = 4.6; q >= tau - 1e-9; q -= 0.05) roc.push(`${roc.length ? 'L' : 'M'}${RX(1 - rocCdf(q)).toFixed(1)} ${RY(1 - rocCdf(q - 2)).toFixed(1)}`);
                  roc.push(`L${RX(1 - rocCdf(tau)).toFixed(1)} ${RY(1 - rocCdf(tau - 2)).toFixed(1)}`);
                  els.push(s('path', { d: roc.join(''), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3, 'stroke-linejoin': 'round' }));
                  els.push(s('circle', { cx: RX(1 - rocCdf(tau)), cy: RY(1 - rocCdf(tau - 2)), r: 5.5, class: 'fl-violet' }));
                  els.push(s('text', { x: RX(0.5), y: RY(0) + 17, 'text-anchor': 'middle', class: 'tick', text: "tasa de falsos positivos" }));
                  els.push(s('text', { x: RX(0) - 8, y: RY(0.5), 'text-anchor': 'middle', class: 'tick', transform: `rotate(-90 ${RX(0) - 8} ${RY(0.5)})`, text: "tasa positiva verdadera" }));
                  return els;
                },
                readout: (p) => { const tau = rocTau(p.t); return `umbral ${fix(tau, 2)} · {coral:sick atrapado ${fix(100 * (1 - rocCdf(tau - 2)), 1)}%} · {blue:healthy marcado ${fix(100 * (1 - rocCdf(tau)), 1)}%}`; },
              },
              after: r`Un umbral estricto (extrema derecha) no alerta a casi nadie: no hay falsas alarmas, pero se detectan pocos enfermos. Una actitud laxa señala a casi todo el mundo. La **curva ROC** muestra todas las compensaciones a la vez. Una prueba inútil, que puntuara tanto a personas sanas como a enfermas, trazaría la diagonal discontinua; uno perfecto abrazaría la esquina superior izquierda. El área bajo esta curva es aproximadamente 0,92: la probabilidad de que una persona enferma elegida al azar obtenga una puntuación más alta que una sana elegida al azar.`,
            },
            {
              type: 'numeric',
              title: "Precisión de los recuentos",
              prompt: r`Un filtro de spam marca 50 correos electrónicos. 45 de ellos son realmente spam. Mientras tanto, 15 correos electrónicos no deseados llegaron a la bandeja de entrada. ¿Cuál es la precisión del filtro?`,
              hint: r`Precisión = (correos electrónicos marcados que realmente son spam) ÷ (todos los correos electrónicos marcados).`,
              answer: 0.9,
              tol: 0.001,
              wrong: [{ v: 0.75, why: r`Ese es el retiro: $\frac{45}{45 + 15}$. Precision pregunta cuántos de los correos electrónicos **marcados** son spam.` }],
              explain: r`Precisión $= \frac{45}{50} = 0.9$; recuperar $= \frac{45}{45 + 15} = 0.75$. Para el spam, la alta precisión es lo más importante: un correo electrónico real perdido en la carpeta de spam (un falso positivo) es peor que un poco de spam en la bandeja de entrada.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un numero para ambos",
              prompt: r`La **puntuación F1** combina la precisión $P$ y la recuperación $R$ como su media armónica, $\frac{2PR}{P + R}$. ¿Cuál es la puntuación F1 para el filtro de spam anterior ($P = 0.9$, $R = 0.75$)? (3 decimales).`,
              answer: (2 * 0.9 * 0.75) / 1.65,
              tol: 0.001,
              wrong: [{ v: 0.825, tol: 0.001, why: "Ese es el promedio ordinario. La media armónica se acerca al valor más pequeño." }],
              explain: r`$\frac{2 \times 0.9 \times 0.75}{0.9 + 0.75} = \frac{1.35}{1.65} \approx 0.818$. La media armónica castiga el desequilibrio: un filtro con precisión 1 y recuperación 0,01 tiene un promedio ordinario de aproximadamente 0,5 pero una F1 de sólo aproximadamente 0,02.`,
            },
          ],
          recap: [
            "La precisión induce a error cuando una clase es rara.",
            "Recuperar = TP/(TP + FN); precisión = TP/(TP + FP).",
            "Mover un umbral intercambia la recuperación contra la precisión.",
          ],
        },
        {
          id: 'testing',
          title: "Entrenar y probar",
          summary: "Señal de ajuste, no ruido.",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Curvas más onduladas",
              body: r`Diez puntos de entrenamiento (llenos) provienen de una tendencia suave más ruido. Ajustamos polinomios de grado creciente. Los puntos huecos son datos de **prueba** de la misma fuente y nunca se muestran al conector.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 6, ymin: -1.5, ymax: 4.5, grid: false, height: 320, axes: { xlabel: 'x', ylabel: 'y', xticks: 1, yticks: 1, yAt: -1.5 },
                params: { d: { min: 0, max: 9, step: 1, value: 1, label: "grado", color: 'violet' } },
                curves: [{ f: (x, p) => FITS[p.d](x), color: 'violet', width: 3, from: 0.15, to: 5.85, n: 400 }],
                extra: (ctx) => [...dots(ctx, POLY.test.map(([x, y]) => [x, y, 2]), { r: 5, hollow: true }), ...dots(ctx, POLY.train.map(([x, y]) => [x, y, 0]))],
                readout: (p) => `error de entrenamiento **${fix(ERR[p.d][0], 3)}** · error de prueba **${fix(ERR[p.d][1], 3)}**`,
              },
              after: r`Una línea recta (grado 1) no llega a la curva: **underfitting**. Un grado moderado sigue la tendencia. El grado 9 pasa exactamente por los diez puntos de entrenamiento (¡error de entrenamiento 0!), pero oscila violentamente entre ellos y su error de prueba se dispara hasta aproximadamente siete veces el mejor: **sobreajuste**. Ha memorizado el ruido.`,
            },
            {
              type: 'interactive',
              title: "El mejor grado",
              prompt: r`Elige el grado del polinomio con el **error de prueba más bajo**.`,
              widget: {
                kind: 'graph', xmin: -0.5, xmax: 9.5, ymin: 0, ymax: 0.6, grid: false, height: 300, axes: { xlabel: "grado", ylabel: 'error', xticks: 1, yticks: 0.1, xAt: -0.5 },
                params: { d: { min: 0, max: 9, step: 1, value: 9, label: "grado", color: 'violet' } },
                extra: ({ plot, p, s }) => {
                  const line = (k, col) => s('path', { d: 'M' + ERR.map((e, i) => `${plot.X(i)} ${plot.Y(Math.min(0.6, e[k]))}`).join('L'), fill: 'none', stroke: col, 'stroke-width': 3 });
                  return [line(0, 'var(--blue)'), line(1, 'var(--coral)'), s('line', { x1: plot.X(p.d), x2: plot.X(p.d), y1: plot.Y(0), y2: plot.Y(0.6), stroke: 'var(--violet)', 'stroke-width': 2, 'stroke-dasharray': '5 4' }), s('text', { x: plot.X(9.3), y: plot.Y(0.04), 'text-anchor': 'end', class: 'lbl halo-text', style: `fill:var(--blue);${FS(14)}`, text: "entrenamiento" }), s('text', { x: plot.X(9.3), y: plot.Y(0.56), 'text-anchor': 'end', class: 'lbl halo-text', style: `fill:var(--coral);${FS(14)}`, text: "prueba" })];
                },
                readout: (p) => `grado ${p.d}: entrenamiento ${fix(ERR[p.d][0], 3)} · prueba **${fix(ERR[p.d][1], 3)}**`,
                goal: (p) => p.d === BEST_DEG,
                solution: { d: BEST_DEG },
                hint: "El error de entrenamiento sigue cayendo. En cambio, observe el error de la prueba: cae y luego sube.",
              },
              explain: r`El error de prueba es más bajo en el grado ${BEST_DEG}. El error de entrenamiento siempre disminuye a medida que el modelo se vuelve más flexible; El error de prueba cae y luego sube, en forma de U. La parte inferior de la U tiene la complejidad adecuada. Juzgar un modelo sólo por su error de entrenamiento premia la memorización.`,
            },
            {
              type: 'mcq',
              title: "Una puntuación perfecta",
              prompt: r`Un clasificador de 1 vecino más cercano obtiene **100%** de precisión en sus propios datos de entrenamiento. ¿Por qué no es eso impresionante?`,
              choices: [
                { t: "El vecino más cercano de cada punto de entrenamiento es él mismo, por lo que no puede equivocarse con los datos que ha almacenado.", ok: true },
                { t: "Es impresionante: la modelo ha aprendido el patrón a la perfección.", why: "Ha memorizado los ejemplos. Eso no dice nada sobre nuevos datos." },
                { t: "1-NN no se puede medir en datos de entrenamiento", why: "Se puede medir; la medida simplemente no tiene sentido." },
              ],
              explain: r`Un modelo debe ser juzgado por datos que no ha visto: un **conjunto de prueba** mantenido aparte desde el principio. Un refinamiento común, la **validación cruzada**, divide los datos en (digamos) 5 partes, entrena en 4 y prueba en la quinta, cinco veces y promedia.`,
            },
            {
              type: 'mcq',
              title: "Mirando a escondidas",
              prompt: "Un investigador prueba 200 modelos, verifica cada uno de ellos en el conjunto de pruebas y reporta la mejor puntuación. ¿Qué ocurre?",
              choices: [
                { t: "El conjunto de prueba se ha utilizado para elegir el modelo, por lo que ya no mide el rendimiento con datos invisibles.", ok: true },
                { t: "Nada: los datos de la prueba nunca se utilizaron para el entrenamiento.", why: "Elegir al ganador según la puntuación del examen es una especie de entrenamiento. Con 200 intentos, uno puede ganar por suerte." },
                { t: "200 modelos son muy pocos", why: "El problema es reutilizar el conjunto de prueba, no la cantidad de modelos." },
              ],
              explain: r`Elegir entre muchos modelos según la puntuación de la prueba se adapta al **conjunto de pruebas**. La solución: un **conjunto de validación** separado para elegir modelos y un conjunto de prueba que se toca solo una vez, al final. Este tipo de filtración es uno de los errores más comunes en los resultados publicados de aprendizaje automático.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Suficientes puntos para pasar",
              prompt: r`Un polinomio de grado $d$ tiene coeficientes ajustables $d + 1$. ¿Cuál es el grado más pequeño que puede pasar exactamente por 10 puntos (con diferentes valores de $x$), por muy ruidosos que sean?`,
              answer: 9,
              wrong: [{ v: 10, why: "El grado 10 tiene 11 coeficientes: más de lo necesario para 10 puntos." }, { v: 2, why: "Una parábola tiene sólo 3 coeficientes: no puede pasar por 10 puntos arbitrarios." }],
              explain: r`El grado 9 tiene 10 coeficientes, suficientes para satisfacer exactamente 10 ecuaciones. Un modelo con tantos números ajustables como puntos de datos puede adaptarse a cualquier cosa, incluido el ruido puro, razón por la cual no aprende nada. Las redes neuronales modernas tienen más parámetros que puntos de datos y aún así se generalizan, un enigma que los investigadores todavía están trabajando para comprender.`,
            },
          ],
          recap: [
            "Juzgue los modelos basándose en datos de prueba que nunca vieron durante el entrenamiento.",
            "El error de entrenamiento disminuye con la complejidad; El error de prueba tiene forma de U.",
            "La elección de modelos según la puntuación de la prueba filtra información: utilice un conjunto de validación.",
          ],
        },
        {
          id: 'bayes',
          title: "Un filtro de spam",
          summary: "Bayes ingenuo",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "Evidencia de palabras",
              body: r`Algunas palabras son mucho más comunes en el spam que en el correo electrónico normal ("ham"). A partir de miles de correos electrónicos etiquetados, estimamos la frecuencia con la que aparece cada palabra en cada uno:

| palabra | en spam | en jamon |
|---|---|---|
| gratis | 60% | 5% |
| ganador | 30% | 1% |
| reunión | 5% | 40% |
| mañana | 10% | 30% |

Antes de leer el correo electrónico, el 40% del correo es spam. La **regla de Bayes** actualiza esto utilizando la evidencia: la posibilidad de que aparezca spam es proporcional a (antes) × (probabilidad de ver estas palabras si es spam).`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Alternar las palabras",
              body: r`Elige qué palabras aparecen en un correo electrónico. Un filtro **ingenuo de Bayes** multiplica la probabilidad de que cada palabra esté presente (o ausente) como si fueran independientes.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 1, grid: false, axes: false, height: 120,
                params: Object.fromEntries(WORDS.map(([w], i) => [`w${i}`, { min: 0, max: 1, step: 1, value: i === 0 ? 1 : 0, label: `“${w}”`, color: ['coral', 'amber', 'teal', 'blue'][i], format: (v) => (v ? "presente" : "ausente") }])),
                extra: ({ plot, p, s }) => { const v = spamProb([0, 1, 2, 3].map((i) => p[`w${i}`])); return [s('rect', { x: plot.X(0.5), y: plot.Y(0.75), width: plot.X(9.5) - plot.X(0.5), height: plot.Y(0.25) - plot.Y(0.75), rx: 10, class: 'fl-surface' }), s('rect', { x: plot.X(0.5), y: plot.Y(0.75), width: (plot.X(9.5) - plot.X(0.5)) * v, height: plot.Y(0.25) - plot.Y(0.75), rx: 10, class: 'fl-coral' })]; },
                readout: (p) => `Posibilidad de que este correo electrónico sea spam: **${fix(100 * spamProb([0, 1, 2, 3].map((i) => p[`w${i}`])), 1)}%**`,
              },
              after: r`"gratis" por sí solo aumenta la probabilidad del 40% a aproximadamente el 92% (las palabras ausentes también cuentan: faltar a "reunión" es una leve evidencia de spam). Añade "ganador" y es casi seguro. "reunión" tira fuertemente hacia el otro lado. Cada palabra multiplica las probabilidades por su **ratio de probabilidad**, la relación de sus dos porcentajes.`,
            },
            {
              type: 'numeric',
              title: "Una palabra, a mano",
              widget: {
                kind: 'figure', h: 230, label: "De 1.000 correos electrónicos: 400 spam, de los cuales 240 contienen “gratis”; 600 jamones, de los cuales 30 contienen “libres”", maxWidth: 560,
                draw: () => {
                  const node = (x, y, t1, t2, col) => [Dw.box(x - 70, y - 26, 140, 52, col, { soft: true, stroke: col === 'surface' ? 'ink-3' : col }), Dw.label(x, y - 4, t1, { size: 14, weight: 700 }), Dw.label(x, y + 17, t2, { size: 13, color: 'ink-2' })];
                  return [Dw.seg([150, 115], [210, 60], { color: 'ink-3', width: 2 }), Dw.seg([150, 115], [210, 175], { color: 'ink-3', width: 2 }), Dw.seg([350, 60], [400, 60], { color: 'ink-3', width: 2 }), Dw.seg([350, 175], [400, 175], { color: 'ink-3', width: 2 }),
                    ...node(80, 115, "1000 correos", "todo el correo", 'surface'), ...node(280, 60, '400 spam', "40% del correo", 'coral'), ...node(280, 175, '600 ham', "60% del correo", 'blue'),
                    ...node(470, 60, "240 dicen \"gratis\"", "60% del spam", 'coral'), ...node(470, 175, "30 dicen “gratis”", "5% de jamón", 'blue'),
                    Dw.label(400, 222, "De los que dicen «gratis», ¿qué fracción es spam?", { size: 13, color: 'ink-2' })];
                },
              },
              prompt: r`Ignore todas las palabras excepto "gratis". La probabilidad previa de spam es 0,4; "gratis" aparece en el 60% del spam y en el 5% del jamón. Si un correo electrónico contiene "gratis", ¿cuál es la probabilidad de que sea spam? (3 decimales).`,
              hint: r`Imagínese 1000 correos electrónicos, como en el dibujo: $240 + 30 = 270$ de ellos contienen "gratis". ¿Qué fracción de esos 270 son spam?`,
              answer: (0.4 * 0.6) / (0.4 * 0.6 + 0.6 * 0.05),
              tol: 0.001,
              wrong: [{ v: 0.6, why: "Ésa es la posibilidad de la palabra, dado el spam. La regla de Bayes le da la vuelta a la situación." }, { v: 0.24, tol: 0.001, why: r`Ese es sólo el numerador, $0.4 \times 0.6$. Divide por la probabilidad total de ver "gratis": $0.24 + 0.6 \times 0.05$.` }],
              explain: r`$P(\text{spam} \mid \text{libre}) = \dfrac{0.4 \times 0.6}{0.4 \times 0.6 + 0.6 \times 0.05} = \dfrac{0.24}{0.27} \approx 0.889$. Una palabra aumenta la probabilidad del 40% a aproximadamente el 89%.`,
            },
            {
              type: 'interactive',
              title: "Parece jamon",
              prompt: r`Encuentra la combinación de palabras que hace que el correo electrónico tenga **menos** probabilidades de ser spam.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 1, grid: false, axes: false, height: 120,
                params: Object.fromEntries(WORDS.map(([w], i) => [`w${i}`, { min: 0, max: 1, step: 1, value: i < 2 ? 1 : 0, label: `“${w}”`, color: ['coral', 'amber', 'teal', 'blue'][i], format: (v) => (v ? "presente" : "ausente") }])),
                extra: ({ plot, p, s }) => { const v = spamProb([0, 1, 2, 3].map((i) => p[`w${i}`])); return [s('rect', { x: plot.X(0.5), y: plot.Y(0.75), width: plot.X(9.5) - plot.X(0.5), height: plot.Y(0.25) - plot.Y(0.75), rx: 10, class: 'fl-surface' }), s('rect', { x: plot.X(0.5), y: plot.Y(0.75), width: (plot.X(9.5) - plot.X(0.5)) * v, height: plot.Y(0.25) - plot.Y(0.75), rx: 10, class: 'fl-coral' })]; },
                readout: (p) => `Posibilidad de spam: **${fix(100 * spamProb([0, 1, 2, 3].map((i) => p[`w${i}`])), 2)}%**`,
                goal: (p) => p.w0 === 0 && p.w1 === 0 && p.w2 === 1 && p.w3 === 1,
                solution: { w0: 0, w1: 0, w2: 1, w3: 1 },
                hint: "Incluye las palabras que son más comunes en el jamón y omite las que contienen spam.",
              },
              explain: r`"reunión" y "mañana" presentes, "libre" y "ganador" ausentes: menos del 1%. Cada palabra cuyo porcentaje de jamón supera su porcentaje de spam empuja hacia el jamón cuando está presente; cada palabra spam empuja hacia el jamón cuando está **ausente**.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué “ingenuo”?",
              prompt: "¿Cuál es la suposición ingenua en un filtro Bayes ingenuo?",
              choices: [
                { t: "Que las palabras aparezcan independientemente unas de otras, dependiendo de si el correo electrónico es spam", ok: true },
                { t: "Que todos los correos electrónicos tienen la misma probabilidad de ser spam", why: "El filtro utiliza un valor previo (aquí 40%), que no tiene por qué ser 50%." },
                { t: "Que los spammers nunca cambien su redacción", why: "Ésa es una debilidad práctica, pero no es una suposición \"ingenua\"." },
              ],
              explain: r`En realidad, "libre" y "ganador" tienden a aparecer juntos, por lo que multiplicar sus probabilidades cuenta dos veces la evidencia y hace que el filtro se vuelva demasiado confiado. Sin embargo, los ingenuos filtros Bayes funcionan notablemente bien en la práctica y alimentaron los primeros filtros de spam eficaces a principios de la década de 2000.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Las probabilidades se multiplican",
              prompt: r`Las probabilidades iniciales de spam son $0.4 : 0.6$ (es decir, $\frac23$). La palabra "ganador" tiene un índice de probabilidad $\frac{0.30}{0.01} = 30$. Si un correo electrónico contiene "ganador" (ignore otras palabras), ¿cuáles son las nuevas probabilidades de que aparezca spam?`,
              hint: r`Nuevas probabilidades = probabilidades antiguas × índice de probabilidad $= \frac23 \times 30$.`,
              answer: 20,
              wrong: [{ v: 30, why: "Multiplica las probabilidades anteriores (2/3) por la razón de probabilidad." }, { v: 45, why: r`Las probabilidades anteriores son $\frac{0.4}{0.6} = \frac23$, no $\frac32$.` }],
              explain: r`Nuevas probabilidades $= \frac23 \times 30 = 20$, es decir $20 : 1$, una probabilidad de $\frac{20}{21} \approx 95\%$. En forma de probabilidades, la regla de Bayes es simplemente una multiplicación: cada pista independiente multiplica las probabilidades por su razón de verosimilitud.`,
            },
          ],
          recap: [
            "Bayes: posterior ∝ anterior × probabilidad de la evidencia.",
            "Naive Bayes multiplica las probabilidades de las palabras como si fueran independientes.",
            "En forma de probabilidades, cada pista multiplica las probabilidades por su índice de probabilidad.",
          ],
        },
      ],
    },
    {
      title: "Encontrar estructura",
      summary: "Direcciones y similitudes.",
      lessons: [
        {
          id: 'pca',
          title: "La dirección principal",
          summary: "Análisis de componentes principales",
          icon: 'right',
          steps: [
            {
              type: 'explain',
              title: "Demasiadas medidas",
              body: r`Los datos a menudo vienen con muchas mediciones correlacionadas: altura y extensión de brazos, o miles de niveles de actividad genética. Gran parte de esto es redundante. El **Análisis de componentes principales** (PCA) encuentra las direcciones en las que los datos varían más, por lo que podemos describir cada punto con unos pocos números en lugar de muchos.

El primer **componente principal** es la dirección en la que los datos están más dispersos: proyecte cada punto en una línea que pasa por el centro y elija la línea que haga que las proyecciones estén lo más dispersas (mayor variación) posible.`,
            },
            {
              type: 'interactive',
              title: "Encuentra la extensión",
              prompt: r`Gire la línea que pasa por el centro de la nube. Las marcas de coral son la proyección de cada punto sobre la línea. Encuentra el ángulo que hace que su **varianza** sea lo más grande posible.`,
              widget: {
                kind: 'graph', equal: true, xmin: -6, xmax: 6, ymin: -4.3, ymax: 4.3, grid: false, axes: false, maxWidth: 560, clipExtra: true,
                params: { a: { min: 0, max: 179, step: 1, value: 120, label: "ángulo", color: 'violet', format: (v) => `${v}°` } },
                extra: ({ plot, p, s }) => {
                  const c = Math.cos(p.a * D), sn = Math.sin(p.a * D), els = [s('line', { x1: plot.X(-6 * c), y1: plot.Y(-6 * sn), x2: plot.X(6 * c), y2: plot.Y(6 * sn), stroke: 'var(--violet)', 'stroke-width': 3 })];
                  for (const [x, y] of CLOUD) { const t = x * c + y * sn; els.push(s('line', { x1: plot.X(x), y1: plot.Y(y), x2: plot.X(t * c), y2: plot.Y(t * sn), stroke: 'var(--ink-3)', 'stroke-width': 1, opacity: 0.5 })); }
                  for (const [x, y] of CLOUD) els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 4.5, class: 'fl-blue' }));
                  for (const [x, y] of CLOUD) { const t = x * c + y * sn; els.push(s('circle', { cx: plot.X(t * c), cy: plot.Y(t * sn), r: 3, class: 'fl-coral' })); }
                  return els;
                },
                readout: (p) => `variación a lo largo de la línea: **${fix(varAlong(p.a), 2)}** del total de ${fix(TOTAL_VAR, 2)} (${fix((100 * varAlong(p.a)) / TOTAL_VAR, 0)}%)`,
                goal: (p) => Math.abs(((p.a - PC_ANGLE + 90 + 180) % 180) - 90) <= 2,
                solution: { a: Math.round(PC_ANGLE) },
                hint: "Alinéalo con el eje largo de la nube.",
              },
              explain: r`A lo largo del eje largo de la nube (alrededor de ${Math.round(PC_ANGLE)}°) las proyecciones se extienden más, capturando aproximadamente ${fix((100 * varAlong(PC_ANGLE)) / TOTAL_VAR, 0)}% de la variación total. Describir cada punto por su posición a lo largo de esta línea pierde poca información: dos números se convierten en uno. Matemáticamente, esta dirección es el vector propio superior de la matriz de covarianza de los datos.`,
            },
            {
              type: 'numeric',
              title: "Spread más corto",
              prompt: r`Para esta nube, ¿en qué ángulo (entre $0°$ y $180°$) la varianza de las proyecciones es **más pequeña**? (Grado más cercano).`,
              hint: r`La dirección más estrecha está en ángulo recto con la más ancha que encontraste en la última diapositiva: suma o resta $90°$.`,
              unit: '°',
              answer: Math.round((PC_ANGLE + 90) % 180),
              tol: 2.5,
              wrong: [{ v: Math.round(PC_ANGLE), tol: 2.5, why: "Ahí es donde la variación es mayor. El más pequeño es perpendicular a él." }],
              explain: r`Perpendicular al primer componente: aproximadamente ${Math.round((PC_ANGLE + 90) % 180)}°. Ese es el **segundo componente principal**. En 2D, los dos componentes forman ángulos rectos y sus variaciones suman la variación total.`,
            },
            {
              type: 'numeric',
              title: "Varianza explicada",
              prompt: r`Un conjunto de datos de 10 mediciones tiene una varianza total de 50. Los dos primeros componentes principales tienen varianzas de 30 y 12. ¿Qué fracción de la varianza explican juntos?`,
              answer: 0.84,
              tol: 0.001,
              wrong: [{ v: 0.6, why: "Ese es sólo el primer componente. Agrega el segundo." }, { v: 42, why: "Divide por la varianza total, 50." }],
              explain: r`$\frac{30 + 12}{50} = 0.84$: dos números por ítem mantienen el 84% de la información (medida por la varianza) de los diez originales. Es por eso que PCA se utiliza para comprimir datos y dibujar datos de alta dimensión en 2D.`,
            },
            {
              type: 'mcq',
              title: "Caras propias",
              prompt: "Las imágenes de rostros tienen miles de píxeles cada una. La aplicación de PCA a una colección de caras genera \"caras propias\". ¿Cuáles son?",
              choices: [
                { t: "Los principales patrones de variación entre rostros; cada cara es aproximadamente una mezcla de algunas de ellas", ok: true },
                { t: "La cara media de la colección.", why: "Primero se resta el promedio. Los componentes describen en qué se diferencian las caras de él." },
                { t: "El rostro más típico de la colección.", why: "Los componentes son direcciones de variación, no caras individuales." },
              ],
              explain: r`Cada componente principal es en sí mismo una imagen, como un rostro fantasmal. Cualquier cara es aproximadamente la cara promedio más una suma ponderada de unas pocas docenas de caras propias, por lo que unas pocas docenas de números la describen. Este fue uno de los primeros métodos de reconocimiento facial que funcionaron (1991).`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Unidades nuevamente",
              prompt: "Ejecuta PCA según la altura (en mm) y la edad (en años) de las personas. El primer componente apunta casi exactamente a lo largo de la altura. ¿Por qué podría ser engañoso?",
              choices: [
                { t: "La altura en mm tiene una variación mucho mayor en los números brutos, por lo que domina; los datos deben estandarizarse primero", ok: true },
                { t: "Significa que la edad no importa", why: "Significa que los números de altura son mayores, lo que depende de la elección de las unidades." },
                { t: "PCA solo funciona para una variable a la vez", why: "PCA trabaja en todas las variables juntas; el problema son sus diferentes escalas." },
              ],
              explain: r`Cambiar la altura a metros reduciría su varianza un millón de veces y cambiaría el resultado. Al igual que k-NN, PCA depende de unidades, por lo que las características generalmente se estandarizan primero (media 0, desviación estándar 1), a menos que ya estén en unidades comparables.`,
            },
          ],
          recap: [
            "PCA encuentra las direcciones de mayor variación en los datos.",
            "Los componentes son perpendiculares; sus variaciones se suman al total.",
            "Mantener algunos componentes comprime los datos con poca pérdida.",
          ],
        },
        {
          id: 'recommend',
          title: "Recomendaciones",
          summary: "A la gente como tú le gustaba...",
          icon: 'star',
          steps: [
            {
              type: 'explain',
              title: "Calificaciones como vectores",
              body: r`Un servicio de streaming sabe cómo los usuarios califican las películas (de 1 a 5 estrellas):

| | Saga Espacial | Guerras de robots | Amor en París | risa alboroto | Búsqueda de estrellas |
|---|---|---|---|---|---|
| **tú** | 5 | 4 | 1 | 2 | ? |
| ana | 4 | 5 | 2 | 1 | 5 |
| ben | 1 | 2 | 5 | 4 | 2 |
| cy | 3 | 3 | 3 | 3 | 3 |
| Dee | 5 | 5 | 1 | 1 | 4 |

¿Te gustará *Star Quest*? **Filtrado colaborativo** busca usuarios con gustos similares y utiliza sus calificaciones. Las calificaciones de cada usuario forman un vector, y usuarios similares tienen vectores que apuntan en direcciones similares.`,
            },
            {
              type: 'numeric',
              title: "Similitud del coseno",
              prompt: r`La **similitud del coseno** de dos vectores de clasificación es $\frac{\mathbf a \cdot \mathbf b}{|\mathbf a|\,|\mathbf b|}$, el coseno del ángulo entre ellos. Usando las primeras cuatro películas, calcule para You $(5, 4, 1, 2)$ y Ben $(1, 2, 5, 4)$. (3 decimales).`,
              hint: r`Producto escalar: $5 \cdot 1 + 4 \cdot 2 + 1 \cdot 5 + 2 \cdot 4 = 26$. Cada longitud es $\sqrt{25 + 16 + 1 + 4} = \sqrt{46}$.`,
              answer: cosine(RATINGS.You, RATINGS.Ben),
              tol: 0.002,
              wrong: [{ v: 26, why: r`Ese es el producto escalar. Dividir por las longitudes: $|\mathbf a| = |\mathbf b| = \sqrt{46}$.` }, { v: 0, why: "Todas las calificaciones son positivas, por lo que el coseno no puede ser 0 ni negativo aquí." }],
              explain: r`$\mathbf a \cdot \mathbf b = 5 + 8 + 5 + 8 = 26$, y ambas longitudes son $\sqrt{25 + 16 + 1 + 4} = \sqrt{46}$. Entonces la similitud es $\frac{26}{46} \approx 0.565$. Eso parece bastante similar, ¡aunque el gusto de Ben es opuesto al tuyo! Las calificaciones brutas son todas positivas, lo que hace que cada par se parezca un poco.`,
            },
            {
              type: 'explain',
              title: "Centrar las calificaciones",
              body: r`Algunas personas valoran todo con generosidad, otras con dureza. Resta primero la calificación promedio de cada usuario, de modo que una calificación signifique "me gustó **más** o **menos** de lo habitual". El coseno de estos vectores **centrados** es la **correlación**: $+1$ para gustos idénticos, $-1$ para gustos opuestos, $0$ para gustos no relacionados.

Tu $(5, 4, 1, 2)$ tiene promedio 3, así que centrado: $(2, 1, -2, -1)$.`,
            },
            {
              type: 'interactive',
              title: "Tu gusto gemelo",
              prompt: r`Elige el usuario cuyas calificaciones (centradas) se correlacionen **más** con las suyas.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 4, ymin: -1, ymax: 1, grid: false, height: 260, axes: { ylabel: "correlación contigo", yticks: 0.5, xticks: 0 },
                params: { k: { min: 0, max: 3, step: 1, value: 2, label: "usuario", color: 'violet', format: (v) => OTHERS[v] } },
                under: ({ plot, p, s }) => OTHERS.map((u, i) => { const v = corrSim(RATINGS.You, RATINGS[u]); return s('rect', { x: plot.X(i + 0.2), y: plot.Y(Math.max(0, v)), width: plot.X(0.6) - plot.X(0), height: Math.abs(plot.Y(0) - plot.Y(v)), rx: 4, class: i === p.k ? 'fl-violet' : 'fl-surface', stroke: i === p.k ? 'none' : 'var(--line-2)' }); }),
                extra: ({ plot, s }) => OTHERS.map((u, i) => s('text', { x: plot.X(i + 0.5), y: plot.Y(-1) + 20, 'text-anchor': 'middle', class: 'lbl', style: FS(14), text: u })),
                readout: (p) => `correlación de ${OTHERS[p.k]} contigo: **${fix(corrSim(RATINGS.You, RATINGS[OTHERS[p.k]]), 2)}**`,
                goal: (p) => OTHERS[p.k] === 'Dee',
                solution: { k: 3 },
                hint: "Busca a alguien a quien le encantaran las películas que usted amaba y no le gustaran las que a usted no le gustaban.",
              },
              explain: r`Dee se correlaciona contigo sobre $0.95$: ama la ciencia ficción, no le gusta el romance y la comedia. Ana le sigue de cerca ($0.8$). Ben obtiene exactamente $-1$: sus calificaciones centradas son suyas con cada signo invertido, gustos perfectamente opuestos. Cy califica todo con 3, por lo que, centrado, el vector de Cy es todo ceros y no nos dice nada (la correlación no está definida, se muestra como 0).`,
            },
            {
              type: 'numeric',
              title: "Predecir la calificación",
              prompt: r`Predice tu calificación de *Star Quest* como el promedio de las calificaciones de Ana y Dee (tus dos usuarios más similares), ponderando cada una según su correlación contigo: Ana 0,8 (calificada con 5), Dee 0,95 (calificada con 4). (2 decimales.)`,
              hint: r`Promedio ponderado: $\frac{0.8 \times 5 + 0.95 \times 4}{0.8 + 0.95}$.`,
              unit: "estrellas",
              answer: (0.8 * 5 + 0.95 * 4) / 1.75,
              tol: 0.01,
              wrong: [{ v: 4.5, why: "Ese es el promedio simple. Pondere cada calificación según la similitud: Dee cuenta un poco más." }, { v: 7.8, tol: 0.01, why: "Dividir por el peso total, 0,8 + 0,95." }],
              explain: r`Estrellas $\frac{0.8 \times 5 + 0.95 \times 4}{0.8 + 0.95} = \frac{7.8}{1.75} \approx 4.46$: ¡lo recomiendo! Los sistemas reales hacen lo mismo con millones de usuarios, y a menudo encuentran "dimensiones gustativas" ocultas (como un eje de ciencia ficción versus romance) con técnicas relacionadas con PCA.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El comienzo en frio",
              prompt: "Una película nueva aún no tiene calificaciones. ¿A qué problema se enfrenta el filtrado colaborativo?",
              choices: [
                { t: "No se pueden utilizar las calificaciones de nadie para recomendarlo, por lo que es posible que nunca se recomiende ni se califique.", ok: true },
                { t: "Será recomendado a todos.", why: "Sin calificaciones, no hay evidencia de que a alguien le guste." },
                { t: "Ninguno: la similitud entre usuarios todavía funciona", why: "La similitud del usuario necesita calificaciones de la película en sí para hacer una predicción." },
              ],
              explain: r`Este es el **problema del arranque en frío**. Los servicios combinan filtrado colaborativo con información de **contenido** (género, actores, descripciones) y muestran deliberadamente algunos elementos nuevos para recopilar calificaciones: un equilibrio entre explotar lo que se sabe y explorar lo que no se conoce.`,
            },
          ],
          recap: [
            "Las calificaciones de los usuarios son vectores; gusto similar significa direcciones similares.",
            "Primero las calificaciones del centro; el coseno entonces se convierte en una correlación.",
            "Predice las calificaciones como promedios ponderados por similitud de usuarios similares.",
          ],
        },
      ],
    },
  ],
};
