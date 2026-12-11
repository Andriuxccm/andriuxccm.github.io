import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;

// ---- perceptron data (blue = class 1, coral = class 0)
const BLUE = [[1, 4], [2, 5], [1.5, 3], [3, 4.5], [0.5, 2.5]];
const CORAL = [[3, 1], [4, 2.5], [5, 1.5], [4.5, 3.5], [2.5, 0.5]];
const score = (p, [x, y]) => p.w1 * x + p.w2 * y + p.b;
const wrongCount = (p) => BLUE.filter((q) => score(p, q) <= 0).length + CORAL.filter((q) => score(p, q) > 0).length;
// clip the box [0,6]² to the half-plane score ≥ 0
const halfPlane = (p) => {
  let poly = [[0, 0], [6, 0], [6, 6], [0, 6]];
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length], sa = score(p, a), sb = score(p, b);
    if (sa >= 0) out.push(a);
    if ((sa >= 0) !== (sb >= 0)) {
      const t = sa / (sa - sb);
      out.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]);
    }
  }
  return out;
};

// ---- gradient descent on L(w) = (w − 3)²
const L = (w) => (w - 3) ** 2;
const iterates = (eta, n = 6) => {
  const ws = [0];
  for (let i = 0; i < n; i++) ws.push(ws[i] - eta * 2 * (ws[i] - 3));
  return ws;
};

// ---- overfitting: least-squares polynomial fits
const truef = (x) => 1 + 0.5 * x + 0.8 * Math.sin(x * 0.9);
const TRAIN = [0.4, -0.5, 0.45, -0.55, 0.3, 0.5, -0.45, 0.2].map((n, i) => [i, truef(i) + n]);
const TEST = [-0.3, 0.35, -0.2, 0.4, -0.35, 0.25, -0.4].map((n, i) => [i + 0.5, truef(i + 0.5) + n]);
const U = (x) => (x - 3.5) / 3.5;
const FITS = {};
const fit = (deg) => {
  if (FITS[deg]) return FITS[deg];
  const n = deg + 1, A = Array.from({ length: n }, () => Array(n + 1).fill(0));
  for (const [x, y] of TRAIN) {
    const pw = Array.from({ length: n }, (_, k) => U(x) ** k);
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) A[i][j] += pw[i] * pw[j];
      A[i][n] += pw[i] * y;
    }
  }
  for (let c = 0; c < n; c++) {
    let piv = c;
    for (let rr = c + 1; rr < n; rr++) if (Math.abs(A[rr][c]) > Math.abs(A[piv][c])) piv = rr;
    [A[c], A[piv]] = [A[piv], A[c]];
    for (let rr = 0; rr < n; rr++) if (rr !== c) {
      const f = A[rr][c] / A[c][c];
      for (let k = c; k <= n; k++) A[rr][k] -= f * A[c][k];
    }
  }
  const co = A.map((row, i) => row[n] / row[i]);
  return (FITS[deg] = (x) => co.reduce((s, c, k) => s + c * U(x) ** k, 0));
};
const rms = (f, pts) => Math.sqrt(pts.reduce((s, [x, y]) => s + (f(x) - y) ** 2, 0) / pts.length);

// perceptron learning: weights after each correction, cycling through the points (rate 0.1)
const PERC = (() => {
  const data = [];
  BLUE.forEach((b, i) => data.push([b, 1], [CORAL[i], -1]));
  let w = [0, 0, 0];
  const hist = [w];
  for (let ep = 0; ep < 50 && hist.length < 100; ep++) {
    for (const [[x, y], l] of data) if (l * (w[0] * x + w[1] * y + w[2]) <= 0) { w = [w[0] + 0.1 * l * x, w[1] + 0.1 * l * y, w[2] + 0.1 * l]; hist.push(w); }
    if (data.every(([[x, y], l]) => l * (w[0] * x + w[1] * y + w[2]) > 0)) break;
  }
  return hist;
})();
const sig = (z) => 1 / (1 + Math.exp(-z));
const relu = (z) => Math.max(0, z);
const tent = (x) => Math.max(0, 1 - Math.abs(x - 1));
// convolution demo: a 10 × 10 image of a square, and four 3 × 3 filters
const IMG = Array.from({ length: 10 }, (_, r) => Array.from({ length: 10 }, (_, c) => (r >= 2 && r <= 7 && c >= 3 && c <= 6 ? 1 : 0)));
const KERNELS = [
  ["desenfoque", [[1, 1, 1], [1, 1, 1], [1, 1, 1]].map((row) => row.map((v) => v / 9))],
  ["bordes verticales", [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]]],
  ["bordes horizontales", [[-1, -2, -1], [0, 0, 0], [1, 2, 1]]],
  ["afilar", [[0, -1, 0], [-1, 5, -1], [0, -1, 0]]],
];
const conv = (K) => Array.from({ length: 8 }, (_, r) => Array.from({ length: 8 }, (_, c) => { let s = 0; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s += K[i][j] * IMG[r + i][c + j]; return s; }));

// loss L = (x² + 25y²)/2, a long narrow valley; plain steps and momentum (β = 0.7), both with learning rate 0.07
const VALLEY_RUNS = (() => {
  const eta = 0.07, beta = 0.7, P = [[-9, 1.6]], M = [[-9, 1.6]];
  let v = [0, 0];
  for (let n = 0; n < 40; n++) {
    const [x, y] = P[n];
    P.push([x - eta * x, y - eta * 25 * y]);
    const [a, b] = M[n];
    v = [beta * v[0] - eta * a, beta * v[1] - eta * 25 * b];
    M.push([a + v[0], b + v[1]]);
  }
  return { P, M };
})();
const valleyLoss = ([x, y]) => (x * x + 25 * y * y) / 2;

export default {
  id: 'neural',
  subject: 'math',
  title: "Redes neuronales",
  level: "Avanzado",
  cover: 'neural',
  tagline: "Construye neuronas artificiales, conéctelas en redes y observe cómo aprenden y ven.",
  description: r`Las redes neuronales impulsan el reconocimiento de imágenes, la traducción y los chatbots, pero en el fondo están construidas a partir de matemáticas simples: sumas ponderadas, una curva y cálculo. Construye una neurona que separe los datos con una línea, vea por qué se necesitan capas, entrene un modelo con descenso de gradiente y la regla de la cadena, aprenda el peligro del sobreajuste, cree curvas a partir de problemas ReLU y vea cómo las redes convolucionales detectan bordes.`,
  prereq: "Cálculo en varias variables",
  chapters: [
    {
      title: "Neuronas y Redes",
      summary: "De una neurona a muchas.",
      lessons: [
        {
          id: 'neuron',
          title: "Una neurona artificial",
          summary: "Sumas ponderadas y activación",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Una caricatura de una célula cerebral.",
              body: r`En 1943, Warren McCulloch y Walter Pitts propusieron un modelo matemático simple de una célula cerebral. Una neurona artificial moderna:

1. Toma entradas $x_1, x_2, \dots$
2. Multiplica cada uno por un **peso** $w_i$ (cuánto importa esa entrada) y agrega un **sesgo** $b$:
$$z = w_1 x_1 + w_2 x_2 + \dots + b$$
3. Pasa $z$ a través de una **función de activación**, que dobla la salida.

Una activación común es la **sigmoide**, $\sigma(z) = \dfrac{1}{1 + e^{-z}}$, que aplasta cualquier número en el rango de 0 a 1. Otra, muy popular hoy en día, es la **ReLU**: $\max(0, z)$.`,
            },
            {
              type: 'numeric',
              title: "Suma ponderada",
              prompt: r`Una neurona tiene pesos $w_1 = 2$, $w_2 = -1$ y sesgo $b = 0.5$. Las entradas son $x_1 = 3$ y $x_2 = 4$. ¿Qué es $z$?`,
              answer: 2.5,
              wrong: [{ v: 2, why: "No olvides agregar el sesgo, 0,5." }, { v: 10.5, why: r`El segundo peso es $-1$: $2 \times 3 + (-1) \times 4 + 0.5$.` }],
              explain: r`$z = 2 \times 3 + (-1) \times 4 + 0.5 = 6 - 4 + 0.5 = 2.5$.`,
            },
            {
              type: 'numeric',
              title: "A través del sigmoide",
              prompt: r`¿Qué es $\sigma(z)$ para $z = 0$?`,
              hint: r`$\sigma(z) = \frac{1}{1 + e^{-z}}$ y $e^0 = 1$.`,
              answer: 0.5,
              wrong: [{ v: 0, why: r`$e^0 = 1$, entonces $\sigma(0) = \frac{1}{1 + 1}$.` }, { v: 1, why: r`$\sigma(0) = \frac{1}{1 + e^0} = \frac12$.` }],
              explain: r`$\sigma(0) = \frac{1}{1 + 1} = 0.5$: justo en la valla. $z$ positivo grande da salidas cercanas a 1, $z$ negativo grande cerca de 0. Una neurona se puede leer como "¿qué tan seguro estoy de que la respuesta es sí?".`,
            },
            {
              type: 'interactive',
              title: "Un interruptor suave",
              body: r`Una neurona de una entrada genera $\sigma(wx + b)$. Haga que actúe como un interruptor que se enciende **bruscamente** en $x = 2$: casi 0 por debajo de 2, casi 1 por encima.`,
              widget: {
                kind: 'graph', xmin: -4, xmax: 6, ymin: -0.1, ymax: 1.15, grid: false, height: 260, axes: { xlabel: 'x', ylabel: "salida", xticks: 1, yticks: 0.5 },
                params: {
                  w: { min: 0.2, max: 10, step: 0.1, value: 1, label: "peso w", color: 'blue', format: (v) => v.toFixed(1) },
                  b: { min: -20, max: 10, step: 0.5, value: 0, label: "sesgo b", color: 'amber', format: (v) => v.toFixed(1) },
                },
                curves: [{ f: (x, p) => sig(p.w * x + p.b), color: 'violet', width: 3, n: 400 }],
                extra: ({ plot, s }) => [s('line', { x1: plot.X(2), x2: plot.X(2), y1: plot.Y(-0.1), y2: plot.Y(1.15), stroke: 'var(--coral)', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' })],
                readout: (p) => `Conmutadores en $x = ${(-p.b / p.w).toFixed(2)}$ · salida en $x = 1.5$: **${sig(p.w * 1.5 + p.b).toFixed(3)}**, en $x = 2.5$: **${sig(p.w * 2.5 + p.b).toFixed(3)}**`,
                goal: (p) => Math.abs(-p.b / p.w - 2) < 0.05 && sig(p.w * 1.5 + p.b) < 0.05 && sig(p.w * 2.5 + p.b) > 0.95,
                hint: r`El punto de conmutación es donde $wx + b = 0$, en $x = -b/w$. Un peso mayor hace que el cambio sea más pronunciado.`,
                solution: { w: 8, b: -16 },
              },
              explain: r`La salida cruza $\frac12$ donde $wx + b = 0$, en $x = -\frac{b}{w}$, así que configure $b = -2w$. El peso controla la nitidez: con $w = 8$, $b = -16$, la neurona pasa de 0,02 a 0,98 entre $x = 1.5$ y $2.5$. El sesgo mueve el interruptor; el peso determina lo decisivo que es.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué no permanecer lineal?",
              prompt: r`¿Por qué las redes neuronales necesitan una activación no lineal como la sigmoidea o ReLU?`,
              choices: [
                { t: r`Sin él, cualquier pila de capas colapsa en una única función lineal, que sólo puede dibujar límites en línea recta.`, ok: true },
                { t: r`Hace que el cálculo sea más rápido.`, why: r`Las capas lineales por sí solas serían más rápidas; la no linealidad está ahí para el poder expresivo.` },
                { t: r`Mantiene los pesos pequeños`, why: r`Ésa es la tarea de la regularización; Las activaciones proporcionan no linealidad.` },
              ],
              explain: r`Al componer mapas lineales se obtiene otro mapa lineal, por lo que cien capas lineales no son más poderosas que una. Las torceduras y curvas de las funciones de activación son las que permiten a las redes profundas modelar patrones complicados.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: 'ReLU',
              prompt: r`La activación de ReLU es $\max(0, z)$. ¿Qué genera una neurona ReLU cuando $z = -3$ y cuando $z = 2$?`,
              cols: 2,
              choices: [
                { t: "0 y 2", ok: true },
                { t: "−3 y 2", why: "ReLU reemplaza cada entrada negativa con 0." },
                { t: "3 y 2", why: "ReLU no toma valores absolutos: los negativos se convierten en 0." },
                { t: "0 y 1", why: "A diferencia del sigmoide, ReLU no aplasta los valores positivos: los pasa sin cambios." },
              ],
              explain: r`ReLU es 0 para entradas negativas y la identidad para las positivas. Es fácil de calcular y su pendiente es 1 dondequiera que esté activo, lo que ayuda a que los gradientes fluyan a través de redes profundas. Desde aproximadamente 2011 ha sido la opción predeterminada en la mayoría de las redes.`,
            },
          ],
          recap: [
            r`Una neurona calcula una suma ponderada más un sesgo: $z = \sum w_i x_i + b$.`,
            "Una función de activación (sigmoidea, ReLU) modifica el resultado.",
            r`Sigmoide: $\sigma(z) = 1/(1 + e^{-z})$, con $\sigma(0) = 0.5$.`,
          ],
        },
        {
          id: 'perceptron',
          title: "Dibujar una línea",
          summary: "Una neurona como clasificador.",
          icon: 'pencil',
          steps: [
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Separar los puntos",
              prompt: r`Una neurona dice "azul" cuando $w_1 x + w_2 y + b > 0$ y "coral" en caso contrario. El límite es la línea donde esto es igual a cero; el lado sombreado es "azul". Ajusta los pesos y el sesgo hasta que cada punto se clasifique correctamente.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 6, ymin: 0, ymax: 6, grid: 1, equal: true, maxWidth: 360, axes: { xlabel: 'x', ylabel: 'y' },
                params: {
                  w1: { min: -2, max: 2, step: 0.1, value: 1, label: r`$w_1$`, color: 'blue', format: (v) => v.toFixed(1) },
                  w2: { min: -2, max: 2, step: 0.1, value: 1, label: r`$w_2$`, color: 'violet', format: (v) => v.toFixed(1) },
                  b: { min: -5, max: 5, step: 0.5, value: -4, label: r`$b$`, color: 'amber', format: (v) => v.toFixed(1) },
                },
                extra: ({ plot, p, s }) => {
                  const els = [];
                  const hp = halfPlane(p);
                  if (hp.length > 2) els.push(s('path', { d: hp.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(' ') + ' Z', class: 'fl-blue-soft', opacity: 0.7 }));
                  for (const [pts, cls] of [[BLUE, 'blue'], [CORAL, 'coral']]) {
                    for (const q of pts) {
                      const ok = cls === 'blue' ? score(p, q) > 0 : score(p, q) <= 0;
                      els.push(s('circle', { cx: plot.X(q[0]), cy: plot.Y(q[1]), r: 9, class: `fl-${cls}`, stroke: ok ? 'var(--card)' : 'var(--ink)', 'stroke-width': ok ? 2 : 3.5 }));
                      if (!ok) els.push(s('text', { x: plot.X(q[0]) + 11, y: plot.Y(q[1]) - 9, class: 'lbl', text: '✗' }));
                    }
                  }
                  return els;
                },
                readout: (p) => {
                  const k = wrongCount(p);
                  return k ? `puntos mal clasificados: **${k}**` : "¡Los 10 puntos clasificados correctamente!";
                },
                goal: (p) => wrongCount(p) === 0,
                hint: r`Los puntos azules se encuentran por encima de la línea $y = x$. Prueba $w_1 = -1$, $w_2 = 1$ y ajuste $b$.`,
                solution: { w1: -1, w2: 1, b: 0 },
              },
              explain: r`Con $w_1 = -1$, $w_2 = 1$, $b = 0$, la neurona calcula $y - x$: positivo (azul) sobre la línea $y = x$. El **perceptrón** de Frank Rosenblatt (1958) aprendió esos pesos automáticamente empujándolos después de cada error.`,
            },
            {
              type: 'interactive',
              title: "Míralo aprender",
              body: r`La **regla de aprendizaje del perceptrón**: repasa los puntos uno por uno; Siempre que un punto esté mal clasificado, mueva los pesos para hacerlo bien ($w \leftarrow w + 0.1 \times \text{etiqueta} \times \text{entrada}$, con etiqueta $+1$ para azul y $-1$ para coral). Comenzando desde cero en todos los pesos, recorra las correcciones hasta que todos los puntos sean correctos.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 6, ymin: 0, ymax: 6, grid: 1, equal: true, maxWidth: 360, axes: { xlabel: 'x', ylabel: 'y' },
                params: { k: { min: 0, max: PERC.length - 1, step: 1, value: 0, label: "correcciones", color: 'violet' } },
                extra: ({ plot, p, s }) => {
                  const [w1, w2, b] = PERC[p.k], q = { w1, w2, b }, els = [];
                  const hp = halfPlane(q);
                  if (hp.length > 2) els.push(s('path', { d: hp.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(' ') + ' Z', class: 'fl-blue-soft', opacity: 0.7 }));
                  for (const [pts, cls] of [[BLUE, 'blue'], [CORAL, 'coral']]) for (const pt of pts) {
                    const ok = cls === 'blue' ? score(q, pt) > 0 : score(q, pt) <= 0;
                    els.push(s('circle', { cx: plot.X(pt[0]), cy: plot.Y(pt[1]), r: 9, class: `fl-${cls}`, stroke: ok ? 'var(--card)' : 'var(--ink)', 'stroke-width': ok ? 2 : 3.5 }));
                  }
                  return els;
                },
                readout: (p) => { const [w1, w2, b] = PERC[p.k]; const k = wrongCount({ w1, w2, b }); return `$w_1 = ${w1.toFixed(1)}$, $w_2 = ${w2.toFixed(1)}$, $b = ${b.toFixed(1)}$ · clasificado erróneamente: **${k}**`; },
                goal: (p) => { const [w1, w2, b] = PERC[p.k]; return wrongCount({ w1, w2, b }) === 0; },
                hint: "Sigue dando pasos: el progreso no es constante, pero llega.",
                solution: { k: PERC.length - 1 },
              },
              explain: r`Después de 15 correcciones, todos los puntos son correctos. El progreso no es constante (arreglar un punto puede romper otro), pero el **teorema de convergencia del perceptrón** de Rosenblatt garantiza que si alguna línea separa las clases, la regla encuentra una después de un número finito de correcciones.`,
            },
            {
              type: 'numeric',
              title: "Una corrección a mano",
              prompt: r`Los pesos son $w_1 = 0.2$, $w_2 = -0.1$, $b = 0$. El punto azul $(1, 4)$ (etiqueta $+1$) está clasificado erróneamente. Después de una corrección con tasa de 0,1, ¿qué es el nuevo $w_2$?`,
              hint: r`La regla suma $0.1 \times \text{etiqueta} \times \text{entrada}$ a cada peso. Para $w_2$ la entrada es $y = 4$ y la etiqueta es $+1$: $-0.1 + 0.1 \times 4$.`,
              answer: 0.3,
              tol: 0.001,
              wrong: [{ v: -0.5, tol: 0.001, why: r`Para un punto azul (etiqueta $+1$), **agrega**: $w_2 + 0.1 \times 1 \times 4$.` }, { v: 0, tol: 0.001, why: r`La entrada $y = 4$ multiplica el paso: $-0.1 + 0.1 \times 4$.` }],
              explain: r`$w_2 \leftarrow -0.1 + 0.1 \times (+1) \times 4 = 0.3$ (y $w_1 \leftarrow 0.3$, $b \leftarrow 0.1$). Ahora $0.3 + 1.2 + 0.1 = 1.6 > 0$: el punto se clasifica en azul.`,
            },
            {
              type: 'mcq',
              title: "El problema XOR",
              widget: {
                kind: 'figure', h: 250, label: "El patrón XOR: puntos de coral en (0, 0) y (1, 1), puntos azules en (0, 1) y (1, 0)", maxWidth: 480,
                draw: () => {
                  const X = (v) => 210 + v * 180, Y = (v) => 205 - v * 160;
                  return [Dw.seg([X(-0.2), Y(0)], [X(1.3), Y(0)], { width: 2 }), Dw.seg([X(0), Y(-0.15)], [X(0), Y(1.2)], { width: 2 }),
                    Dw.label(X(1.3) + 4, Y(0) + 5, 'x₁', { size: 15, anchor: 'start', italic: true }), Dw.label(X(0) + 12, Y(1.2) + 8, 'x₂', { size: 15, italic: true, anchor: 'start' }),
                    Dw.label(X(1), Y(0) + 34, '1', { size: 13, color: 'ink-2' }), Dw.label(X(0) - 26, Y(1) + 5, '1', { size: 13, color: 'ink-2' }), Dw.label(X(0) - 24, Y(0) + 26, '0', { size: 13, color: 'ink-2' }),
                    Dw.circle([X(0), Y(0)], 13, { fill: 'coral', stroke: 'coral', soft: false }), Dw.circle([X(1), Y(1)], 13, { fill: 'coral', stroke: 'coral', soft: false }),
                    Dw.circle([X(0), Y(1)], 13, { fill: 'blue', stroke: 'blue', soft: false }), Dw.circle([X(1), Y(0)], 13, { fill: 'blue', stroke: 'blue', soft: false }),
                    Dw.label(X(0.5), Y(0.5) + 5, "¿una linea recta?", { size: 14, color: 'ink-2' })];
                },
              },
              prompt: r`Cuatro puntos: $(0,0)$ y $(1,1)$ son corales; $(0,1)$ y $(1,0)$ son azules. (Este es el patrón XOR: azul cuando exactamente una entrada es 1.) ¿Puede una sola neurona clasificarlas?`,
              hint: r`Intenta dibujar una línea recta con ambos puntos azules en un lado y ambos puntos coralinos en el otro. Las dos parejas se sientan en diagonales cruzadas.`,
              choices: [
                { t: "No: ninguna línea recta separa los azules de los corales", ok: true },
                { t: "Sí, con los pesos adecuados.", why: "Pruébalo: cualquier línea que ponga ambos azules a un lado también atrapa un coral. Se sientan en esquinas opuestas de un cuadrado." },
                { t: "Sí, si el sesgo es lo suficientemente grande", why: "El sesgo simplemente cambia la línea. Ninguna línea separa las esquinas diagonales." },
              ],
              explain: r`Una sola neurona dibuja un límite recto y XOR no es **linealmente separable**. Marvin Minsky y Seymour Papert destacaron limitaciones como ésta en su libro de 1969 *Perceptrons*, y el interés en las redes neuronales se enfrió durante años. La solución es apilar neuronas en **capas**.`,
            },
            {
              type: 'numeric',
              title: "Contando pesos",
              prompt: r`Un perceptrón clasifica imágenes de 28 × 28 píxeles, con un peso por píxel más un sesgo. ¿Cuántos números aprende?`,
              answer: 785,
              explain: r`Pesos $28 \times 28 = 784$ más 1 sesgo: 785. Las redes de imágenes modernas tienen millones o miles de millones de parámetros, pero cada neurona aún calcula una suma ponderada como esta.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿De qué lado?",
              prompt: r`Un perceptrón tiene pesos $w = (2, -1)$ y sesgo $b = -1$. Para la entrada $(2, 1)$, ¿cuál es la suma ponderada $w \cdot x + b$? (Da como resultado 1 si la suma es positiva).`,
              answer: 2,
              explain: r`$2 \times 2 + (-1) \times 1 - 1 = 2 > 0$, por lo que genera **1**. El límite $2x_1 - x_2 - 1 = 0$ es una línea recta: un único perceptrón sólo puede separar clases con una línea, razón por la cual XOR lo derrota.`,
            },
          ],
          recap: [
            "Una única neurona con un umbral divide el plano con una línea recta.",
            "El perceptrón (1958) aprende la línea a partir de ejemplos.",
            "XOR no puede estar separado por una línea, por lo que una sola neurona no puede aprenderlo.",
          ],
        },
        {
          id: 'layers',
          title: "Capas",
          summary: "Resolviendo XOR con una capa oculta",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Una capa oculta",
              body: r`Utiliza neuronas que generen 1 si $z > 0$ y 0 en caso contrario. Dos neuronas **ocultas** observan las entradas:

- $h_1$: $z = x_1 + x_2 - 0.5$ (se activa si **al menos una** entrada es 1: O)
- $h_2$: $z = -x_1 - x_2 + 1.5$ (se dispara a menos que **ambos** sean 1: NAND)

Una neurona de **salida** los combina: $z = h_1 + h_2 - 1.5$ (se activa solo si **tanto** $h_1$ como $h_2$ se activan: AND).

Cada neurona oculta traza su propia línea; la neurona de salida combina los dos semiplanos en una tira.`,
            },
            {
              type: 'numeric',
              title: "Rastrea la red",
              prompt: r`Introduce $x_1 = 1$, $x_2 = 1$. ¿Qué da la neurona de salida (0 o 1)?`,
              answer: 0,
              wrong: [{ v: 1, why: r`$h_1$: $1 + 1 - 0.5 > 0$, entonces $h_1 = 1$. $h_2$: $-2 + 1.5 < 0$, entonces $h_2 = 0$. Salida: $1 + 0 - 1.5 < 0$.` }],
              explain: r`$h_1 = 1$ (OR es verdadero), $h_2 = 0$ (NAND es falso), por lo que la salida es $1 + 0 - 1.5 = -0.5 \le 0$: **0**. Tal como requiere XOR: ambas entradas son 1, por lo que "exactamente una" es falsa.`,
            },
            {
              type: 'numeric',
              title: "Parámetros de conteo",
              widget: {
                kind: 'figure', h: 250, label: "Una red con 2 entradas, una capa oculta de 3 neuronas y 1 neurona de salida; Cada neurona está unida a cada neurona en la capa anterior.", maxWidth: 520,
                draw: () => {
                  const I = [[110, 85], [110, 175]], Hd = [[300, 50], [300, 130], [300, 210]], O = [[490, 130]];
                  return [...I.flatMap((a) => Hd.map((b) => Dw.seg(a, b, { color: 'ink-3', width: 2 }))), ...Hd.map((b) => Dw.seg(b, O[0], { color: 'ink-3', width: 2 })),
                    ...I.map((p) => Dw.circle(p, 20, { fill: 'surface', stroke: 'ink-2', width: 2.5 })), ...Hd.map((p) => Dw.circle(p, 20, { fill: 'blue', stroke: 'blue' })), Dw.circle(O[0], 20, { fill: 'coral', stroke: 'coral' }),
                    ...Hd.map((p) => Dw.label(p[0], p[1] + 5, '+b', { size: 13, halo: false })), Dw.label(O[0][0], O[0][1] + 5, '+b', { size: 13, halo: false }),
                    Dw.label(110, 232, "entradas", { size: 13, color: 'ink-2' }), Dw.label(300, 246, "capa oculta", { size: 13, color: 'blue' }), Dw.label(490, 172, "salida", { size: 13, color: 'coral' }),
                    Dw.label(560, 40, "cada línea: un peso", { size: 13, anchor: 'end', color: 'ink-2' }), Dw.label(560, 60, "cada +b: un sesgo", { size: 13, anchor: 'end', color: 'ink-2' })];
                },
              },
              prompt: r`Una red tiene 2 entradas, una capa oculta de 3 neuronas y 1 neurona de salida. Cada neurona está conectada a cada neurona de la capa anterior y cada neurona tiene su propio sesgo. ¿Cuántos pesos y sesgos hay en total?`,
              hint: r`Cuenta las líneas (pesos) y las neuronas que tienen un sesgo: líneas $2 \times 3$ en la capa oculta, $3 \times 1$ en la salida, más un sesgo para cada una de las 4 neuronas que no son de entrada.`,
              answer: 13,
              wrong: [{ v: 9, why: "Esos son solo los pesos (2 × 3 + 3 × 1). Añade un sesgo por neurona: 4 más." }, { v: 6, why: "Cuenta también las conexiones ocultas a la salida y los sesgos." }],
              explain: r`Pesos: $2 \times 3 + 3 \times 1 = 9$. Sesgos: $3 + 1 = 4$. Total 13. Los modelos de lenguaje modernos tienen cientos de miles de millones de estos números, todos ajustados mediante entrenamiento.`,
            },
            {
              type: 'numeric',
              title: "Exactamente uno",
              prompt: r`Alimenta la red XOR $x_1 = 1$, $x_2 = 0$. Calcula $h_1$ y $h_2$ (cada uno 0 o 1), luego la suma ponderada de la neurona de salida $z = h_1 + h_2 - 1.5$. ¿Qué es $z$?`,
              answer: 0.5,
              tol: 0.001,
              wrong: [{ v: -0.5, tol: 0.001, why: r`Comprueba $h_2$: $-1 - 0 + 1.5 = 0.5 > 0$, para que se active NAND. Ambas neuronas ocultas están encendidas.` }, { v: -1.5, tol: 0.001, why: r`Marca $h_1$: $1 + 0 - 0.5 = 0.5 > 0$, entonces OR se activa.` }],
              explain: r`$h_1$: $1 + 0 - 0.5 = 0.5 > 0$, entonces 1. $h_2$: $-1 - 0 + 1.5 = 0.5 > 0$, entonces 1. Salida: $z = 1 + 1 - 1.5 = 0.5 > 0$, entonces la red dice **1**: exactamente una entrada está activada. Las "curvas" del umbral en las neuronas ocultas son las que lo hacen posible; sin ellos, las capas colapsarían en una línea recta.`,
            },
            {
              type: 'interactive',
              title: "Dos curvas forman una V.",
              body: r`Una capa oculta de dos neuronas ReLU (cada una genera $\max(0, wx)$) alimenta una salida que las agrega. Cada neurona aporta una línea doblada. Elige los pesos para que la red calcule $|x|$ (discontinuo).`,
              widget: {
                kind: 'graph', xmin: -3, xmax: 3, ymin: -1, ymax: 4, grid: false, height: 260, axes: { xlabel: 'x', ylabel: "salida", xticks: 1, yticks: 1 },
                params: { w1: { min: -2, max: 2, step: 0.5, value: 0.5, label: "peso de la neurona 1", color: 'coral', format: (v) => v.toFixed(1) }, w2: { min: -2, max: 2, step: 0.5, value: 2, label: "peso de la neurona 2", color: 'blue', format: (v) => v.toFixed(1) } },
                curves: [{ f: (x) => Math.abs(x), color: 'muted', dash: true, width: 3 }, { f: (x, p) => Math.max(0, p.w1 * x), color: 'coral', width: 1.5 }, { f: (x, p) => Math.max(0, p.w2 * x), color: 'blue', width: 1.5 }, { f: (x, p) => Math.max(0, p.w1 * x) + Math.max(0, p.w2 * x), color: 'violet', width: 3.5 }],
                readout: (p) => `salida de red en x = −2: **${(Math.max(0, -2 * p.w1) + Math.max(0, -2 * p.w2)).toFixed(1)}** · en x = 2: **${(Math.max(0, 2 * p.w1) + Math.max(0, 2 * p.w2)).toFixed(1)}** (objetivo 2 y 2)`,
                goal: (p) => (p.w1 === 1 && p.w2 === -1) || (p.w1 === -1 && p.w2 === 1),
                hint: "Una neurona debe manejar la mitad derecha (pendiente +1), la otra la mitad izquierda.",
                solution: { w1: 1, w2: -1 },
              },
              explain: r`$\max(0, x) + \max(0, -x) = |x|$. Cada neurona ReLU agrega una curva; con suficientes, la suma puede aproximarse a cualquier curva continua. Ésa es la idea detrás del teorema de aproximación universal.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Qué tan poderoso?",
              prompt: r`¿Qué puede hacer una red con una capa oculta (utilizando una activación flexible como la sigmoidea), con suficientes neuronas ocultas?`,
              choices: [
                { t: "Aproxima cualquier función continua en una región acotada tan cerca como quieras", ok: true },
                { t: "Dibuja solo límites en línea recta", why: "Esa es una sola neurona. Las capas ocultas combinan muchas líneas en límites curvos." },
                { t: "Calcula cualquier cosa, incluidas funciones no computables", why: "Las redes son cálculos ordinarios. No pueden escapar de los límites de la computabilidad." },
              ],
              explain: r`Este es el **teorema de aproximación universal** (George Cybenko, 1989 y otros). Dice que **existe** una red adecuada, pero no qué tan grande debe ser ni cómo encontrar sus pesos. En la práctica, las redes **profundas** con muchas capas aprenden de manera mucho más eficiente, y encontrar los pesos es tarea del entrenamiento.`,
            },
          ],
          recap: [
            "Las capas ocultas permiten que las redes combinen límites simples en otros complejos.",
            "Dos neuronas ocultas (OR y NAND) más una salida AND calculan XOR.",
            "Con suficientes neuronas, las redes pueden aproximarse a cualquier función continua.",
          ],
        },
      ],
    },
    {
      title: "Aprendizaje",
      summary: "Cómo las redes encuentran sus pesos.",
      lessons: [
        {
          id: 'descent',
          title: "Descenso de gradiente",
          summary: "Rodando cuesta abajo",
          icon: 'down',
          steps: [
            {
              type: 'explain',
              title: "Medir lo incorrecto",
              body: r`Para entrenar una red, primero mida qué tan incorrecta está con una **función de pérdida**: por ejemplo, el promedio de (predicción - respuesta correcta)² sobre los ejemplos de entrenamiento. Entrenar significa encontrar pesos que reduzcan la pérdida.

**Descenso de gradiente** empuja repetidamente cada peso un poco en la dirección que reduce la pérdida más rápidamente:
$$w \leftarrow w - \eta\,\frac{\partial L}{\partial w}$$
La **tasa de aprendizaje** $\eta$ establece el tamaño de cada paso.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Elige una tasa de aprendizaje",
              prompt: r`Aquí, un solo peso $w$ tiene una pérdida $L(w) = (w - 3)^2$, por lo que el mejor valor es $w = 3$. A partir de $w = 0$, los puntos muestran seis pasos de descenso de gradiente. Encuentra la tasa de aprendizaje que llega a $w = 3$ en un **solo paso**.`,
              widget: {
                kind: 'graph', xmin: -2, xmax: 8, ymin: 0, ymax: 12, grid: 1, gridY: 2, height: 300, axes: { xlabel: 'w', ylabel: "pérdida", xAt: -2 },
                params: { eta: { min: 0.05, max: 1.05, step: 0.05, value: 0.1, label: r`tasa de aprendizaje $\eta$`, color: 'coral', format: (v) => v.toFixed(2) } },
                curves: [{ f: (w) => L(w), color: 'violet', width: 3 }],
                extra: ({ plot, p, s }) => {
                  const ws = iterates(p.eta);
                  const inside = (w) => w >= -2 && w <= 8 && L(w) <= 12;
                  const els = [];
                  for (let i = 0; i + 1 < ws.length; i++) {
                    if (!inside(ws[i]) || !inside(ws[i + 1])) break;
                    els.push(s('line', { x1: plot.X(ws[i]), y1: plot.Y(L(ws[i])), x2: plot.X(ws[i + 1]), y2: plot.Y(L(ws[i + 1])), stroke: 'var(--coral)', 'stroke-width': 2, 'stroke-dasharray': '5 4' }));
                  }
                  ws.forEach((w, i) => { if (inside(w)) els.push(s('circle', { cx: plot.X(w), cy: plot.Y(L(w)), r: i ? 6 : 8, class: i ? 'fl-coral' : 'fl-ink' })); });
                  return els;
                },
                readout: (p) => {
                  const ws = iterates(p.eta);
                  const f = 1 - 2 * p.eta;
                  const tag = Math.abs(f) < 1e-9 ? "directo al minimo" : f > 0 ? "arrastrándose hacia 3" : Math.abs(f) < 1 ? "sobrepasándose de un lado a otro, pero convergiendo" : "sobrepasándose cada vez más: **divergente**";
                  return r`después de 6 pasos: $w = ${ws[6].toFixed(3)}$ (${tag})`;
                },
                goal: (p) => Math.abs(p.eta - 0.5) < 1e-6,
                hint: r`Cada paso multiplica la distancia desde 3 por $(1 - 2\eta)$. ¿Cuándo es ese cero?`,
                solution: { eta: 0.5 },
              },
              explain: r`La actualización es $w \leftarrow w - 2\eta(w - 3)$, por lo que la distancia a 3 se multiplica por $1 - 2\eta$ en cada paso. En $\eta = 0.5$ eso es cero: un paso perfecto. Las tasas más bajas suben; tasas entre 0,5 y 1 se sobrepasan pero se estabilizan; arriba de 1 los pasos crecen y el entrenamiento **diverge**. Las redes reales tienen millones de pesos y paisajes de pérdidas accidentados, por lo que elegir la tasa de aprendizaje es un verdadero arte.`,
            },
            {
              type: 'numeric',
              title: "Un pequeño paso",
              prompt: r`Para $L(w) = (w - 3)^2$, la pendiente es $2(w - 3)$. A partir de $w = 0$ con tasa de aprendizaje $\eta = 0.1$, ¿qué es $w$ después de un paso?`,
              answer: 0.6,
              tol: 0.001,
              wrong: [{ v: -0.6, tol: 0.001, why: r`La pendiente en 0 es $-6$, y restando $\eta \times (-6)$ **suma** 0,6.` }, { v: 6, why: r`Multiplica la pendiente por $\eta = 0.1$: el paso es 0,6.` }],
              explain: r`Pendiente a 0: $2(0 - 3) = -6$. Paso: $w = 0 - 0.1 \times (-6) = 0.6$. Cada paso cierra el 20% de la brecha restante a 3, por lo que los pasos se reducen a medida que se acerca el mínimo.`,
            },
            {
              type: 'numeric',
              title: "Un paso demasiado grande",
              prompt: r`Minimizando $f(x) = x^2$ mediante descenso de gradiente, cada paso es $x \leftarrow x - \eta \cdot 2x = (1 - 2\eta)x$. Con la tasa de aprendizaje $\eta = 1.1$, ¿por qué factor se multiplica $x$ en cada paso?`,
              answer: 1 - 2 * 1.1,
              tol: 0.01,
              wrong: [{ v: 1.2, tol: 0.01, why: r`Comprueba el signo: $1 - 2.2$ es negativo, por lo que $x$ invierte los lados en cada paso.` }],
              explain: r`$1 - 2.2 = -1.2$: cada paso se sobrepasa hacia el otro lado y aterriza un 20% más lejos, por lo que el "descenso" gira en espiral hacia afuera y diverge. Cualquier $\eta > 1$ falla aquí; $\eta = 0.5$ saltaría directamente al mínimo en un solo paso.`,
            },
            { /*anim:neural*/
              type: 'explain',
              kicker: "Explora",
              title: "Una pelota con impulso",
              body: r`Los paisajes de pérdidas reales suelen tener valles largos y estrechos. Aquí la pérdida es $L = \frac12(x^2 + 25y^2)$, empinada a lo largo del valle y suave a lo largo del mismo, con el mínimo en el punto. {coral:Descenso de gradiente simple} y {teal:Descenso de gradiente con impulso} comienzan desde el mismo lugar con la misma tasa de aprendizaje.`,
              widget: {
                kind: 'graph', xmin: -10, xmax: 1.5, ymin: -2.2, ymax: 2.2, grid: false, axes: false, height: 340, pad: 16, maxWidth: 640, clipExtra: true,
                animate: { param: 't', speed: 4, max: 46, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const { P, M } = VALLEY_RUNS, n = Math.min(40, Math.floor(p.t)), els = [];
                  for (const c of [0.5, 2, 6, 14, 26, 42]) {
                    const a = Math.sqrt(2 * c), b = Math.sqrt((2 * c) / 25);
                    els.push(s('ellipse', { cx: plot.X(0), cy: plot.Y(0), rx: plot.X(a) - plot.X(0), ry: plot.Y(0) - plot.Y(b), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 1.3 }));
                  }
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 4, class: 'fl-ink' }));
                  for (const [pts, col] of [[P, 'coral'], [M, 'teal']]) {
                    els.push(s('path', { d: pts.slice(0, n + 1).map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(''), fill: 'none', stroke: `var(--${col})`, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
                    els.push(s('circle', { cx: plot.X(pts[n][0]), cy: plot.Y(pts[n][1]), r: 6, class: `fl-${col}` }));
                  }
                  return els;
                },
                readout: (p) => { const { P, M } = VALLEY_RUNS, n = Math.min(40, Math.floor(p.t)); return `paso ${n} · pérdida: {coral:plain ${fix(valleyLoss(P[n]), 3)}} · {teal:momentum ${fix(valleyLoss(M[n]), 3)}}`; },
              },
              after: r`El descenso llano rebota de pared en pared, porque la dirección empinada domina la pendiente, y luego se arrastra por el fondo del valle: después de 40 escalones todavía no ha llegado. El impulso mantiene una suma continua de los pasos pasados: las partes de lado a lado se cancelan mientras el empuje constante a lo largo del valle se acumula, como una bola pesada que rueda cuesta abajo. Se llega al fondo en unos 20 pasos. La mayoría de las redes se entrenan con algún tipo de impulso (el popular optimizador **Adam** también lo usa).`,
            },
            {
              type: 'mcq',
              title: "¿Atrapado en un valle?",
              prompt: r`En una red con millones de pesos, ¿por qué el descenso de gradiente rara vez queda atrapado en un mínimo local incorrecto?`,
              choices: [
                { t: r`En dimensiones muy altas, la mayoría de los puntos planos son sillas de montar: alguna dirección casi siempre conduce cuesta abajo.`, ok: true },
                { t: r`Porque la pérdida tiene sólo un mínimo.`, why: r`Las pérdidas de la red tienen muchos mínimos; El punto es que la mayoría de los puntos planos malos son sillas de montar.` },
                { t: r`Porque la tasa de aprendizaje es muy grande.`, why: r`Las altas tasas de aprendizaje causan otros problemas; la alta dimensión es la razón principal.` },
              ],
              explain: r`Para que un punto sea un verdadero mínimo, la pérdida debe curvarse hacia arriba en cada una de los millones de direcciones. Eso es raro en el caso de soluciones deficientes; mucho más a menudo alguna dirección desciende y el ruido de los minilotes ayuda a encontrarla.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Mini lotes",
              prompt: r`Un conjunto de entrenamiento tiene 10 millones de imágenes. Calcular el gradiente exacto de la pérdida necesitaría los 10 millones en cada paso. ¿Qué hacen los practicantes en su lugar?`,
              choices: [
                { t: "Calcula el gradiente a partir de un pequeño lote aleatorio (digamos 256 imágenes) en cada paso: descenso de gradiente estocástico", ok: true },
                { t: "Calcula el gradiente completo una vez y reutilícelo para siempre", why: "El gradiente cambia a medida que cambian los pesos, por lo que se debe volver a calcular en cada paso." },
                { t: "Entrene con un solo lote fijo", why: "La red sobreadaptaría ese lote. Cada paso utiliza un lote aleatorio nuevo." },
              ],
              explain: r`**Descenso de gradiente estocástico** utiliza un mini lote aleatorio nuevo en cada paso. La estimación es ruidosa, pero barata, por lo que puedes dar miles de pasos en el tiempo que tomaría un paso exacto, y el ruido incluso ayuda a escapar de las regiones planas y defectuosas. Casi todo el aprendizaje profundo se entrena de esta manera.`,
            },
          ],
          recap: [
            "Una función de pérdida mide qué tan equivocada está una red.",
            r`Descenso de gradiente: $w \leftarrow w - \eta\, \partial L / \partial w$.`,
            "Una tasa de aprendizaje demasiado pequeña es lenta; demasiado grandes sobrepasa o diverge.",
          ],
        },
        {
          id: 'backprop',
          title: "Propagación hacia atrás",
          summary: "La regla de la cadena a escala",
          icon: 'left',
          steps: [
            {
              type: 'explain',
              title: "La culpa fluye hacia atrás",
              body: r`El descenso de gradiente necesita $\frac{\partial L}{\partial w}$ para **cada** peso. Una red es una larga cadena de funciones, por lo que la **regla de la cadena** hace el trabajo: comience con la pérdida y pase las derivadas hacia atrás a través de cada capa, reutilizando los resultados a lo largo del camino. Esto es **propagación hacia atrás**, popularizada en 1986 por David Rumelhart, Geoffrey Hinton y Ronald Williams.

Tomemos el ejemplo más pequeño: un peso, predicción $\hat y = w x$, pérdida $L = (\hat y - t)^2$ para el objetivo $t$. Por la regla de la cadena:
$$\frac{\partial L}{\partial w} = \frac{\partial L}{\partial \hat y} \cdot \frac{\partial \hat y}{\partial w} = 2(\hat y - t) \cdot x$$`,
            },
            {
              type: 'numeric',
              title: "Calcular un gradiente",
              prompt: r`Con $w = 2$, ingrese $x = 3$ y apunte a $t = 4$, ¿qué es $\frac{\partial L}{\partial w}$?`,
              hint: r`Con $L = (wx - t)^2$, la regla de la cadena da $\frac{\partial L}{\partial w} = 2(wx - t) \cdot x = 2(6 - 4) \times 3$.`,
              answer: 12,
              wrong: [{ v: 4, why: r`Ese es $2(\hat y - t)$. Multiplica por $\frac{\partial \hat y}{\partial w} = x = 3$.` }, { v: 2, why: r`$\hat y - t = 6 - 4 = 2$, pero el gradiente es $2(\hat y - t) \cdot x$.` }],
              explain: r`$\hat y = 6$, entonces $\frac{\partial L}{\partial w} = 2(6 - 4)(3) = 12$. El gradiente es positivo (aumentar $w$ empeora las cosas), por lo que el descenso del gradiente **disminuirá** $w$.`,
            },
            {
              type: 'numeric',
              title: "A través de dos capas",
              prompt: r`Ahora una cadena de dos capas: $h = w x$, luego $\hat y = v h$, con pérdida $L = (\hat y - t)^2$. Según la regla de la cadena, $\frac{\partial L}{\partial w} = 2(\hat y - t) \cdot v \cdot x$. Con $w = 1$, $v = 2$, $x = 3$, $t = 4$, ¿qué es $\frac{\partial L}{\partial w}$?`,
              answer: 24,
              wrong: [{ v: 12, why: r`$\hat y = v w x = 6$, entonces $2(\hat y - t) = 4$; luego multiplica por $v = 2$ **y** $x = 3$.` }, { v: 8, why: r`No olvides la entrada $x = 3$ al final de la cadena.` }],
              explain: r`$h = 3$, $\hat y = 6$, entonces $\frac{\partial L}{\partial w} = 2(6 - 4) \times 2 \times 3 = 24$. Cada capa contribuye con un factor al producto: la retropropagación calcula estos productos capa por capa, desde la pérdida hacia atrás, reutilizando cada resultado parcial.`,
            },
            {
              type: 'mcq',
              title: "Degradados que desaparecen",
              prompt: r`La pendiente del sigmoide es como máximo $0.25$. En una red de 20 capas de profundidad que utiliza sigmoides, el gradiente que llega a la primera capa es producto de aproximadamente 20 de esas pendientes. ¿Qué sale mal?`,
              choices: [
                { t: "El gradiente se vuelve pequeño (como máximo 0.25²⁰ ≈ 10⁻¹²), por lo que las primeras capas apenas aprenden", ok: true },
                { t: "El gradiente se vuelve enorme y el entrenamiento explota.", why: "Los factores inferiores a 1 encogen el producto. (Los factores superiores a 1 lo explotarían, un problema aparte)." },
                { t: "Nada: la profundidad no afecta los gradientes", why: "Cada capa se multiplica en otro factor, por eso la profundidad importa mucho." },
              ],
              explain: r`$0.25^{20} \approx 10^{-12}$: las primeras capas casi no reciben señal. Este problema de **gradiente de desaparición** detuvo las redes profundas hasta aproximadamente 2010. Las activaciones de ReLU (pendiente 1 cuando está activa), la inicialización cuidadosa del peso y las "conexiones de salto" que permitieron a los gradientes eludir las capas hicieron que las redes muy profundas fueran entrenables.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Elegir el tamaño del paso",
              body: r`Descenso de gradiente sobre la pérdida $L(w) = (w - 3)^2 + 1$, comenzando en $w = -2$: cada paso mueve la pendiente $w$ por $-\eta \times$. Prueba diferentes ritmos de aprendizaje $\eta$ y observe 12 pasos.`,
              widget: {
                kind: 'graph', xmin: -4, xmax: 10, ymin: 0, ymax: 30, grid: false, height: 280, clipExtra: true, axes: { xlabel: "peso w", ylabel: "pérdida", xticks: 2, yticks: 5, xAt: -4 },
                params: { eta: { min: 0.02, max: 1.1, step: 0.01, value: 0.1, label: "tasa de aprendizaje η", color: 'coral', format: (v) => v.toFixed(2) } },
                curves: [{ f: (x) => (x - 3) ** 2 + 1, color: 'violet', width: 3 }],
                extra: ({ plot, p, s }) => { let w = -2; const pts = [w]; for (let k = 0; k < 12; k++) { w = w - p.eta * 2 * (w - 3); pts.push(w); } const L = (w) => (w - 3) ** 2 + 1, vis = pts.filter((w) => Math.abs(w) < 40); return [s('path', { d: vis.map((w, i) => `${i ? 'L' : 'M'}${plot.X(w).toFixed(1)} ${plot.Y(Math.min(L(w), 60)).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }), ...vis.map((w, i) => s('circle', { cx: plot.X(w), cy: plot.Y(Math.min(L(w), 60)), r: i === vis.length - 1 ? 7 : 4.5, class: 'fl-coral', opacity: 0.4 + (0.6 * i) / 12 }))]; },
                readout: (p) => { let w = -2; for (let k = 0; k < 12; k++) w = w - p.eta * 2 * (w - 3); const r = Math.abs(1 - 2 * p.eta); return `después de 12 pasos w = **${Math.abs(w) > 1e4 ? w.toExponential(1) : w.toFixed(3)}** · ${r > 1 ? "divergente: cada paso se sobrepasa más" : p.eta > 0.5 ? "Convergiendo, pero zigzagueando a través del valle." : r > 0.8 ? "convergiendo lentamente" : "convergiendo rápidamente"}`; },
              },
              after: r`Un paso demasiado pequeño se arrastra; un paso demasiado grande se sobrepasa y zigzaguea; por encima de $\eta = 1$ aquí se sobrepasa cada vez más y explota. Para esta cuadrática, $\eta = 0.5$ salta directamente al mínimo. Las redes reales tienen millones de pesos y una curvatura que varía, por lo que elegir la tasa de aprendizaje es una de las opciones prácticas más importantes.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una actualización",
              prompt: r`Volviendo al ejemplo de un peso ($w = 2$, $x = 3$, $t = 4$), cuyo gradiente era 12. Con la tasa de aprendizaje $\eta = 0.01$, ¿cuál es el nuevo peso?`,
              answer: 1.88,
              tol: 0.001,
              wrong: [{ v: 2.12, tol: 0.001, why: "El descenso del gradiente se mueve contra el gradiente: resta." }, { v: -10, why: r`Primero multiplica el gradiente por $\eta = 0.01$: $2 - 0.01 \times 12$.` }],
              explain: r`$w = 2 - 0.01 \times 12 = 1.88$. Ahora $\hat y = 5.64$, más cerca del objetivo 4. Repita millones de veces en miles de millones de pesos (los modelos de lenguaje grandes tienen cientos de miles de millones) y obtendrá un aprendizaje profundo moderno.`,
            },
          ],
          recap: [
            "La retropropagación utiliza la regla de la cadena para encontrar el gradiente de cada peso.",
            r`Para $L = (wx - t)^2$: $\partial L/\partial w = 2(wx - t)x$.`,
            "Cada actualización mueve pesos un pequeño paso contra el gradiente.",
          ],
        },
        {
          id: 'overfitting',
          title: "Sobreajuste",
          summary: "Memorizar versus aprender",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Demasiado flexible",
              body: r`Los puntos rellenos son datos de **entrenamiento**; los puntos huecos son datos de **prueba** que el modelo nunca ve durante el entrenamiento. Ajusta polinomios de grado creciente a los puntos de entrenamiento (por mínimos cuadrados) y compare los errores.`,
              widget: {
                kind: 'graph', xmin: -0.5, xmax: 7.5, ymin: -1, ymax: 6, grid: 1, height: 300, axes: { xlabel: 'x', ylabel: 'y', xAt: -0.5 },
                params: { d: { min: 0, max: 7, step: 1, value: 1, label: "grado polinómico", color: 'violet' } },
                curves: [{ f: (x, p) => fit(p.d)(x), color: 'violet', width: 3 }],
                extra: ({ plot, s }) => [
                  ...TRAIN.map(([x, y]) => s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 7, class: 'fl-blue' })),
                  ...TEST.map(([x, y]) => s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 6, fill: 'var(--card)', stroke: 'var(--coral)', 'stroke-width': 3 })),
                ],
                readout: (p) => r`error de entrenamiento ${rms(fit(p.d), TRAIN).toFixed(2)} $\;\cdot\;$ error de prueba **${rms(fit(p.d), TEST).toFixed(2)}**`,
              },
              after: r`El error de entrenamiento sigue cayendo a medida que aumenta el grado, llegando a cero en el grado 7, donde la curva pasa por cada punto de entrenamiento. Pero el error de prueba es más bajo alrededor del grado 3-4, y luego aumenta: la curva ondulada ha memorizado el ruido en lugar del patrón. Eso es **sobreajuste**.`,
            },
            {
              type: 'mcq',
              title: "Detectándolo",
              prompt: r`Una red obtiene una puntuación del 99 % en sus imágenes de entrenamiento, pero sólo del 70 % en imágenes nuevas. ¿Cuál es el problema más probable?`,
              choices: [
                { t: "Sobreajuste: ha memorizado el conjunto de entrenamiento en lugar de aprender patrones generales.", ok: true },
                { t: "La tasa de aprendizaje es demasiado pequeña.", why: "Una tasa demasiado pequeña también dejaría baja la precisión del entrenamiento. Aquí la formación es excelente; son los nuevos datos los que sufren." },
                { t: "La red es demasiado pequeña para aprender la tarea.", why: "Una red demasiado pequeña también funcionaría mal con los datos de entrenamiento (desajuste)." },
              ],
              explain: r`La brecha entre el entrenamiento y el desempeño en las pruebas es la firma del sobreajuste. Los remedios incluyen más datos de entrenamiento, modelos más simples, detener el entrenamiento temprano y técnicas de **regularización** como el "abandono", que apaga aleatoriamente las neuronas durante el entrenamiento para que nadie pueda memorizar demasiado. Siempre juzgue un modelo por datos que no ha visto.`,
            },
            {
              type: 'numeric',
              title: "¿Por qué el grado 7?",
              prompt: r`¿Cuántos coeficientes ajustables tiene un polinomio de grado 7, $c_0 + c_1 x + \cdots + c_7 x^7$?`,
              answer: 8,
              wrong: [{ v: 7, why: r`No olvide el término constante $c_0$.` }],
              explain: r`8 coeficientes, exactamente tantos como los 8 puntos de entrenamiento, por lo que puede pasar por cada uno de ellos, ruido incluido. Un modelo con tantos parámetros como puntos de datos puede memorizar cualquier cosa, y eso es una señal de advertencia: el modelo es demasiado flexible para la cantidad de datos.`,
            },
            {
              type: 'mcq',
              title: "Regularización",
              prompt: r`Una cura popular para el sobreajuste añade una penalización al error de entrenamiento por tener pesos grandes. ¿Qué hace eso?`,
              choices: [
                { t: r`Empuja el modelo hacia ajustes más suaves y simples que se generalizan mejor.`, ok: true },
                { t: r`Hace que el modelo se ajuste perfectamente a los datos de entrenamiento.`, why: r`La penalización cambia deliberadamente un poco de precisión en el entrenamiento por simplicidad.` },
                { t: r`Elimina la necesidad de datos de prueba.`, why: r`Aún necesitas datos retenidos para comprobar qué tan bien se generaliza el modelo.` },
              ],
              explain: r`Los pesos grandes permiten que el modelo se doble bruscamente para atenuar el ruido. Penalizarlos (llamado **regularización** o disminución de peso) mantiene suave la curva ajustada. Otros remedios incluyen más datos, modelos más simples, detención temprana y "abandono", que ignora aleatoriamente las neuronas durante el entrenamiento.`,
            },
            {
              type: 'mcq',
              title: "El conjunto de prueba",
              prompt: r`Los datos a menudo se dividen en conjuntos de entrenamiento, validación y prueba. ¿Para qué sirve el conjunto de pruebas?`,
              choices: [
                { t: r`Una estimación final y honesta del rendimiento con datos nuevos, que se utiliza sólo una vez después de tomar todas las decisiones.`, ok: true },
                { t: r`Ajustar la tasa de aprendizaje y el tamaño del modelo`, why: r`Ese es el trabajo del conjunto de validación; utilizando el equipo de prueba para ajustar la información sobre fugas.` },
                { t: r`Entrenando el modelo más rápido`, why: r`El entrenamiento utiliza únicamente el conjunto de entrenamiento.` },
              ],
              explain: r`Cada decisión que se toma al observar un conjunto de datos se ajusta ligeramente al modelo. Mantener el conjunto de pruebas guardado bajo llave hasta el final proporciona una verificación imparcial, como un examen cuyas preguntas no has visto.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Parada anticipada",
              prompt: r`Durante el entrenamiento, el error de entrenamiento sigue cayendo, mientras que el error en un conjunto de "validación" retenido cae por un tiempo y luego comienza a aumentar. ¿Cuándo deberías parar?`,
              choices: [
                { t: "Alrededor del punto donde el error de validación es más bajo", ok: true },
                { t: "Cuando el error de entrenamiento llega a cero", why: "Para entonces el modelo probablemente habrá memorizado el ruido. El error de validación le informa sobre nuevos datos." },
                { t: "Lo antes posible, después del primer paso.", why: "La modelo aún no ha aprendido nada. Entonces ambos errores siguen cayendo." },
              ],
              explain: r`El aumento del error de validación significa que el modelo ha comenzado a ajustar el ruido. **La parada anticipada** mantiene los pesos desde el mejor punto de validación. El juicio final utiliza un tercer conjunto de **prueba** intacto, de modo que elegir cuándo detenerse no sobreajusta los datos de validación.`,
            },
          ],
          recap: [
            "Sobreajuste: ajustar el ruido en los datos de entrenamiento en lugar del patrón subyacente.",
            "El error de entrenamiento por sí solo es engañoso; Juzgar modelos basándose en datos de pruebas retenidos.",
            "Más datos, modelos más simples y regularización reducen el sobreajuste.",
          ],
        },
      ],
    },
    {
      title: "Dentro de las redes modernas",
      summary: "Funciones de construcción y cómo se ven las redes.",
      lessons: [
        {
          id: 'relu',
          title: "Funciones de Kinks",
          summary: "Cómo los ReLU construyen cualquier forma",
          icon: 'pencil',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Una torcedura",
              prompt: r`¿Cómo se ve la gráfica de $y = \max(0, x - 1)$?`,
              choices: [
                { t: "Plano en 0 hasta x = 1, luego una línea recta ascendente con pendiente 1", ok: true },
                { t: "Una línea recta que pasa por el origen.", why: "Para x por debajo de 1, la salida se fija en 0." },
                { t: "forma de V", why: "Una V subiría en ambos lados. Aquí el lado izquierdo permanece plano en 0." },
              ],
              explain: r`Una neurona ReLU con entrada $x$, peso 1 y polarización $-1$ da un "palo de hockey" con su torsión en $x = 1$. El sesgo desliza la torcedura, el peso establece la pendiente y el peso de la siguiente capa escala todo el palo.`,
            },
            {
              type: 'interactive',
              title: "Construir una carpa",
              body: r`Tres neuronas ReLU ocultas tienen problemas en $x = 0$, $1$ y $2$. La salida los suma con los pesos $c_1$, $c_2$, $c_3$:
$$y = c_1\,\text{ReLU}(x) + c_2\,\text{ReLU}(x - 1) + c_3\,\text{ReLU}(x - 2).$$
Elige los pesos de salida para construir exactamente la forma discontinua de la tienda.`,
              widget: {
                kind: 'graph', xmin: -0.5, xmax: 3.5, ymin: -1.2, ymax: 2, grid: false, height: 280, axes: { xlabel: 'x', ylabel: 'y', xticks: 1, yticks: 1 },
                params: {
                  c1: { min: -3, max: 3, step: 0.5, value: 0.5, label: 'c₁', color: 'blue' },
                  c2: { min: -3, max: 3, step: 0.5, value: 0, label: 'c₂', color: 'violet' },
                  c3: { min: -3, max: 3, step: 0.5, value: 0, label: 'c₃', color: 'coral' },
                },
                curves: [
                  { f: (x) => tent(x), color: 'muted', dash: true, width: 2.5 },
                  { f: (x, p) => p.c1 * relu(x) + p.c2 * relu(x - 1) + p.c3 * relu(x - 2), color: 'teal', width: 3 },
                ],
                readout: (p) => `Pendientes: **${fix(p.c1, 1)}** después de 0, **${fix(p.c1 + p.c2, 1)}** después de 1, **${fix(p.c1 + p.c2 + p.c3, 1)}** después de 2`,
                goal: (p) => p.c1 === 1 && p.c2 === -2 && p.c3 === 1,
                hint: "La pendiente debe ser +1 de 0 a 1, −1 de 1 a 2 y 0 después de 2. Cada peso cambia la pendiente en su punto de torsión.",
                solution: { c1: 1, c2: -2, c3: 1 },
              },
              explain: r`$c_1 = 1$ inicia una pendiente de $+1$; $c_2 = -2$ lo convierte en $-1$ en la cima; $c_3 = 1$ lo aplana nuevamente a 0. Cada peso de salida es un **cambio de pendiente** en el punto de torsión de esa neurona. Las tiendas colocadas una al lado de la otra, con diferentes alturas, pueden trazar cualquier curva: este es el teorema universal de aproximación hecho concreto.`,
            },
            {
              type: 'numeric',
              title: "Cuenta los problemas",
              prompt: r`Una red de una entrada con una única capa oculta de neuronas ReLU produce una curva formada por piezas rectas. Si necesita seguir una curva ondulada usando 50 piezas rectas, ¿al menos cuántas neuronas ocultas necesita?`,
              answer: 49,
              wrong: [{ v: 50, why: r`Cada neurona añade un problema. 50 piezas necesitan torceduras $50 - 1$.` }, { v: 100, why: "Un pliegue por neurona es suficiente: cada neurona cambia la pendiente en un punto." }],
              hint: "Como en la última diapositiva, cada neurona ReLU oculta agrega un problema. ¿Cuántas torceduras se necesitan para unir 50 piezas rectas de extremo a extremo?",
              explain: r`Se unen 50 piezas rectas en 49 pliegues y cada neurona ReLU proporciona un pliegue. Más neuronas, más piezas, aproximaciones más finas. Las redes profundas hacen esto de manera mucho más eficiente: cada capa puede plegar las piezas de la anterior, por lo que la cantidad de piezas puede crecer **exponencialmente** con la profundidad.`,
            },
            {
              type: 'explain',
              title: "La profundidad se multiplica",
              body: r`La función de tienda $T(x) = 1 - |2x - 1|$ aumenta de 0 a 1 y vuelve a caer sobre $[0, 1]$, y una capa de solo dos o tres ReLU puede construirla. Aplíquelo dos veces, $T(T(x))$, y la salida barre hacia arriba y hacia abajo dos veces: 2 tiendas de campaña. Tres capas dan 4; Las capas $n$ dan tiendas de campaña $2^{n-1}$, hechas de piezas rectas $2^n$, con solo unas pocas neuronas por capa.

::: key
Una red poco profunda necesita tantas neuronas como piezas. Una red profunda puede generar exponencialmente muchas piezas a partir de un número modesto de neuronas.
:::

Esa es una de las razones por las que el aprendizaje **profundo** funciona: las funciones del mundo real (reconocer una cara, traducir una oración) parecen tener este tipo de estructura compositiva en capas.`,
            },
            {
              type: 'numeric',
              title: "Trozos de una línea",
              prompt: r`Una red con una capa oculta de 10 unidades ReLU, que toma un solo número como entrada, genera una función lineal por partes. ¿Cuántas piezas rectas puede tener como máximo?`,
              answer: 11,
              explain: r`Cada ReLU contribuye como máximo con un problema, es decir, como máximo 10 problemas, dividiendo la línea en como máximo 11 partes. Las redes más profundas pueden generar exponencialmente muchas piezas con la misma cantidad de unidades.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Tiendas de campaña",
              prompt: r`Si cada capa de carpa duplica el número de carpas, ¿cuántas piezas rectas produce una pila de 10 capas de carpa?`,
              answer: 1024,
              wrong: [{ v: 512, why: r`10 capas dan tiendas de campaña $2^9 = 512$, pero cada tienda tiene 2 piezas rectas.` }, { v: 20, why: "La composición multiplica las piezas; no los agrega." }],
              hint: r`Las capas $n$ dan tiendas de campaña $2^{n-1}$, cada una con 2 piezas.`,
              explain: r`Carpas $2^9 = 512$, cada una con 2 piezas: Piezas $2^{10} = 1024$, de solo 10 capas pequeñas. Una red de una capa oculta necesitaría alrededor de 1023 neuronas para igualarla.`,
            },
          ],
          recap: [
            "Cada neurona ReLU agrega una torcedura; Los pesos de salida establecen el cambio de pendiente allí.",
            "Las sumas de pliegues (tiendas de campaña) pueden aproximarse a cualquier curva: aproximación universal.",
            "La profundidad compone funciones, por lo que el número de piezas puede crecer exponencialmente.",
          ],
        },
        {
          id: 'convolution',
          title: "Convoluciones",
          summary: "Cómo ven las redes los bordes",
          icon: 'eye',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Demasiados pesos",
              prompt: r`Una fotografía en color de 1000 × 1000 píxeles tiene 3 millones de números. Si la primera capa de una red tuviera 1000 neuronas, cada una conectada a cada número de entrada, ¿cuántos pesos necesitaría esa capa?`,
              choices: [
                { t: "Alrededor de 3 mil millones", ok: true },
                { t: "alrededor de 3 millones", why: "Cada una de las 1.000 neuronas necesita sus propios 3 millones de pesos." },
                { t: "Alrededor de 3000", why: "Cada neurona se conecta a los 3 millones de entradas: 1000 × 3.000.000." },
              ],
              explain: r`Pesas $1000 \times 3{,}000{,}000 = 3 \times 10^9$, para una capa. Peor aún, una neurona que aprendiera a detectar la oreja de un gato en la esquina superior izquierda no sabría nada sobre las orejas en otros lugares. Las redes **convolucionales** solucionan ambos problemas con una idea: deslizar un pequeño filtro por toda la imagen.`,
            },
            {
              type: 'explain',
              title: "Deslizando un filtro",
              body: r`Un **filtro** (o núcleo) es una pequeña cuadrícula de pesos, normalmente $3 \times 3$. Colóquelo sobre un parche $3 \times 3$ de la imagen, multiplique cada píxel por el peso que tiene encima y sume los 9 productos: ese es un píxel de salida. Deslice el filtro un paso y repita en toda la imagen.

Se utilizan los mismos 9 pesos en todas partes, por lo que un filtro que detecta un borde encuentra bordes **en cualquier lugar** de la imagen, con solo 9 números para aprender.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Prueba algunos filtros",
              body: r`La cuadrícula de la izquierda es una pequeña imagen de un cuadrado blanco sobre negro. La cuadrícula de la derecha es el resultado de deslizar el filtro elegido sobre ella: azul para salidas positivas, coral para salidas negativas. Prueba cada filtro.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 21, ymin: 0, ymax: 10.5, grid: false, axes: false, maxWidth: 600,
                params: { k: { min: 0, max: 3, step: 1, value: 1, label: "filtrar", color: 'violet', format: (v) => KERNELS[v][0] } },
                extra: ({ plot, p, s }) => {
                  const els = [], cell = (x, y, cls, op) => s('rect', { x: plot.X(x), y: plot.Y(y + 1), width: plot.X(1) - plot.X(0) - 1, height: plot.Y(0) - plot.Y(1) - 1, class: cls, opacity: op });
                  IMG.forEach((row, r) => row.forEach((v, c) => els.push(cell(c, 9.5 - r, v ? 'fl-card' : 'fl-ink', v ? 1 : 0.85))));
                  const out = conv(KERNELS[p.k][1]), mx = Math.max(...out.flat().map(Math.abs)) || 1;
                  out.forEach((row, r) => row.forEach((v, c) => els.push(cell(12 + c, 8.5 - r, v >= 0 ? 'fl-blue' : 'fl-coral', 0.08 + 0.92 * Math.abs(v) / mx))));
                  els.push(s('text', { x: plot.X(5), y: plot.Y(0.1), class: 'tick', 'text-anchor': 'middle', text: "imagen" }));
                  els.push(s('text', { x: plot.X(16), y: plot.Y(0.1), class: 'tick', 'text-anchor': 'middle', text: "filtrado" }));
                  return els;
                },
                readout: (p) => { const K = KERNELS[p.k][1]; return `Filtro: ${KERNELS[p.k][0]} · pesos ${K.map((row) => '[' + row.map((v) => (Number.isInteger(v) ? v : v.toFixed(2))).join(', ') + ']').join(' ')}`; },
              },
              after: r`El filtro **bordes verticales** responde solo en los lados izquierdo y derecho del cuadrado (con signos opuestos: de oscuro a claro versus de claro a oscuro) e ignora las regiones planas, donde se cancelan sus pesos positivos y negativos. La primera capa de una red de imágenes entrenada aprende filtros notablemente como estos, por sí sola.`,
            },
            {
              type: 'numeric',
              title: "Un píxel de salida",
              body: r`El filtro de borde vertical es $\begin{pmatrix} -1 & 0 & 1 \\ -2 & 0 & 2 \\ -1 & 0 & 1 \end{pmatrix}$. Se encuentra sobre una mancha que es oscura (0) en las dos columnas de la izquierda y brillante (1) en la columna de la derecha.`,
              widget: {
                kind: 'figure', h: 210, label: "El parche de imagen de 3 por 3 (0, 0, 1 en cada fila) al lado del filtro de borde vertical (−1, 0, 1/−2, 0, 2/−1, 0, 1)", maxWidth: 520,
                draw: () => {
                  const P = [[0, 0, 1], [0, 0, 1], [0, 0, 1]], F = [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]], c = 46;
                  const grid = (x0, M, img) => M.flatMap((row, i) => row.map((v, j) => [Dw.box(x0 + j * c, 30 + i * c, c, c, img ? (v ? 'surface' : 'ink-2') : (v > 0 ? 'blue' : v < 0 ? 'coral' : 'surface'), { rx: 0, soft: true, stroke: 'ink-3' }),
                    Dw.label(x0 + j * c + c / 2, 30 + i * c + c / 2 + 6, String(v).replace('-', '−'), { size: 16, weight: 700, color: img && !v ? 'surface' : null, halo: false })]).flat());
                  return [...grid(60, P, true), Dw.label(246, 105, '×', { size: 26 }), ...grid(290, F, false), Dw.label(470, 105, '→ ?', { size: 22, anchor: 'start' }),
                    Dw.label(129, 196, "parche de imagen", { size: 13, color: 'ink-2' }), Dw.label(359, 196, "filtrar", { size: 13, color: 'ink-2' })];
                },
              },
              prompt: "¿Qué produce?",
              hint: r`Multiplica cada número de parche por el número de filtro en la misma posición, luego agregue los nueve productos. Sólo la columna derecha del parche no es cero.`,
              answer: 4,
              wrong: [{ v: 0, why: "La columna de la derecha (todos los 1) cumple con los pesos 1, 2, 1." }, { v: 3, why: r`El peso del medio derecho es 2: $1 + 2 + 1$.` }],
              explain: r`Sólo contribuye la columna de la derecha: $1 \times 1 + 2 \times 1 + 1 \times 1 = 4$. Sobre un parche plano (todos 0 o todos 1), la salida sería 0, ya que los pesos suman cero. Grandes producciones significan que "aquí hay una ventaja".`,
            },
            {
              type: 'mcq',
              title: "Capas de características",
              prompt: r`En una red convolucional profunda, la primera capa encuentra bordes. ¿Qué tienden a detectar las capas posteriores?`,
              choices: [
                { t: "Combinaciones de características anteriores: esquinas y texturas, luego partes como ojos o ruedas, luego objetos completos.", ok: true },
                { t: "Los mismos bordes otra vez, más precisamente.", why: "Las capas posteriores ven combinaciones de los resultados de la capa anterior, por lo que crean funciones más complejas." },
                { t: "Patrones aleatorios sin significado", why: "Las visualizaciones de redes entrenadas muestran características claramente estructuradas en todos los niveles." },
              ],
              explain: r`Cada capa filtra las salidas de la capa anterior, por lo que las características se vuelven más complejas y cubren regiones más grandes: bordes → texturas → partes → objetos. En 2012, una red convolucional llamada AlexNet ganó el desafío de reconocimiento de imágenes de ImageNet por un amplio margen, lanzando el auge del aprendizaje profundo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Pesos compartidos",
              prompt: r`Una capa convolucional utiliza 64 filtros $3 \times 3$ diferentes en una imagen de un solo canal (escala de grises). Haciendo caso omiso de los sesgos, ¿cuántos pesos tiene la capa, sea cual sea el tamaño de la imagen?`,
              answer: 576,
              wrong: [{ v: 64, why: "Cada filtro tiene 3 × 3 = 9 pesos." }, { v: 9, why: "Ese es un filtro. Hay 64." }],
              explain: r`Pesos $64 \times 9 = 576$, en comparación con miles de millones para una capa completamente conectada en una imagen grande. Compartir el mismo pequeño filtro en cada posición es lo que hace que las redes convolucionales sean prácticas y se basa en la suposición sensata de que una característica significa lo mismo dondequiera que aparezca.`,
            },
          ],
          recap: [
            "Una convolución desliza un pequeño filtro sobre la imagen, calculando una suma ponderada en cada posición.",
            "Pesos compartidos: pocos parámetros y características se detectan en cualquier parte de la imagen.",
            "Las capas apiladas crean bordes en texturas, partes y objetos completos.",
          ],
        },
      ],
    },
  ],
};
