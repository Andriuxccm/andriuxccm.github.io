import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
// live readouts keep a fixed 3 decimals, so they never change length (DESIGN.md, Live numbers)
const f3 = (v) => fix(v, 3);

// Sierpinski triangle to depth n, as SVG triangles
function sierpinski(plot, s, n) {
  const out = [];
  const rec = (a, b, c, d) => {
    if (d === 0) {
      out.push(s('path', { d: `M${plot.X(a[0])} ${plot.Y(a[1])} L${plot.X(b[0])} ${plot.Y(b[1])} L${plot.X(c[0])} ${plot.Y(c[1])} Z`, class: 'fl-violet', opacity: 0.85 }));
      return;
    }
    const m = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    const ab = m(a, b), bc = m(b, c), ca = m(c, a);
    rec(a, ab, ca, d - 1); rec(ab, b, bc, d - 1); rec(ca, bc, c, d - 1);
  };
  rec([0, 0], [2, 0], [1, Math.sqrt(3)], n);
  return out;
}
// Koch curve points from p to q at depth n
function koch(p, q, n) {
  if (n === 0) return [p, q];
  const d = [(q[0] - p[0]) / 3, (q[1] - p[1]) / 3];
  const a = [p[0] + d[0], p[1] + d[1]], b = [p[0] + 2 * d[0], p[1] + 2 * d[1]];
  const ang = Math.PI / 3;
  const peak = [a[0] + d[0] * Math.cos(ang) - d[1] * Math.sin(ang), a[1] + d[0] * Math.sin(ang) + d[1] * Math.cos(ang)];
  return [...koch(p, a, n - 1).slice(0, -1), ...koch(a, peak, n - 1).slice(0, -1), ...koch(peak, b, n - 1).slice(0, -1), ...koch(b, q, n - 1)];
}
const logistic = (rr, x0, n) => { const xs = [x0]; for (let i = 0; i < n; i++) xs.push(rr * xs[xs.length - 1] * (1 - xs[xs.length - 1])); return xs; };

// a fractal tree as one SVG path: trunk from (0,0) up, each branch splits in two
function treePath(plot, ang, ratio, depth) {
  let d = '';
  const rec = (x, y, dir, len, k) => {
    const x2 = x + len * Math.cos(dir), y2 = y + len * Math.sin(dir);
    d += `M${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}L${plot.X(x2).toFixed(1)} ${plot.Y(y2).toFixed(1)}`;
    if (k > 0) { rec(x2, y2, dir + ang, len * ratio, k - 1); rec(x2, y2, dir - ang, len * ratio, k - 1); }
  };
  rec(0, 0, Math.PI / 2, 1, depth);
  return d;
}
// densely sampled Koch curve on [0, 1], for box counting
let KOCH_PTS = null;
const kochPts = () => {
  if (KOCH_PTS) return KOCH_PTS;
  const P = koch([0, 0], [1, 0], 6), out = [];
  for (let i = 0; i < P.length - 1; i++) for (let t = 0; t < 4; t++) out.push([P[i][0] + ((P[i + 1][0] - P[i][0]) * t) / 4, P[i][1] + ((P[i + 1][1] - P[i][1]) * t) / 4]);
  out.push(P[P.length - 1]);
  return (KOCH_PTS = out);
};
const kochBoxes = (k) => { const e = 1 / 2 ** k, set = new Map(); for (const [x, y] of kochPts()) { const i = Math.floor(x / e - 1e-9), j = Math.floor(y / e + 1e-9); set.set(`${i},${j}`, [i, j]); } return [...set.values()]; };
// seeded random numbers, so pictures don't flicker when redrawn
const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
// chaos game: n corners of a regular polygon; each move shrinks the distance to a random corner by factor sc
function chaosPath(plot, n, sc, N) {
  const R = rng(7), V = Array.from({ length: n }, (_, k) => [Math.cos(Math.PI / 2 + (2 * Math.PI * k) / n), Math.sin(Math.PI / 2 + (2 * Math.PI * k) / n)]);
  let x = 0.1, y = 0.05, d = '';
  for (let i = 0; i < N + 20; i++) {
    const v = V[Math.floor(R() * n)];
    x = v[0] + sc * (x - v[0]); y = v[1] + sc * (y - v[1]);
    if (i >= 20) d += `M${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}h0`;
  }
  return { d, V };
}
// logistic map: cobweb path, and the long-run cycle length
function cobweb(plot, rr, x0, n) {
  let x = x0, d = `M${plot.X(x)} ${plot.Y(0)}`;
  for (let i = 0; i < n; i++) { const y = rr * x * (1 - x); d += `L${plot.X(x)} ${plot.Y(y)}L${plot.X(y)} ${plot.Y(y)}`; x = y; }
  return d;
}
function period(rr) {
  let x = 0.2;
  for (let i = 0; i < 3000; i++) x = rr * x * (1 - x);
  const x0 = x;
  for (let k = 1; k <= 64; k++) { x = rr * x * (1 - x); if (Math.abs(x - x0) < 1e-6) return k; }
  return 0;
}
let BIF = null;
const bifurcation = () => {
  if (BIF) return BIF;
  const cols = [];
  for (let c = 0; c <= 480; c++) {
    const rr = 2.8 + (1.2 * c) / 480;
    let x = 0.3;
    for (let i = 0; i < 400; i++) x = rr * x * (1 - x);
    const ys = [];
    for (let i = 0; i < 120; i++) { x = rr * x * (1 - x); ys.push(x); }
    cols.push([rr, ys]);
  }
  return (BIF = cols);
};
// Lorenz system: two runs starting 1e-5 apart (RK4, dt = 0.01)
let LORENZ = null;
const lorenz = () => {
  if (LORENZ) return LORENZ;
  const f = ([x, y, z]) => [10 * (y - x), x * (28 - z) - y, x * y - (8 / 3) * z];
  const run = (p) => {
    const out = [p];
    for (let i = 0; i < 4000; i++) {
      const h = 0.01, k1 = f(p), k2 = f(p.map((v, j) => v + (h / 2) * k1[j])), k3 = f(p.map((v, j) => v + (h / 2) * k2[j])), k4 = f(p.map((v, j) => v + h * k3[j]));
      p = p.map((v, j) => v + (h / 6) * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
      out.push(p);
    }
    return out;
  };
  return (LORENZ = [run([1, 1, 20]), run([1 + 1e-5, 1, 20])]);
};

// points of the Koch curve from a to b, only where they can be seen in the window [x0, x1] (to the given depth)
function kochZoomPts(a, b, depth, x0, x1, out) {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (Math.max(a[0], b[0]) + len * 0.3 < x0 || Math.min(a[0], b[0]) - len * 0.3 > x1) { if (out[out.length - 1]) out.push(null); return; } // nothing visible here: break the line
  if (depth === 0) { out.push(b); return; }
  const dx = (b[0] - a[0]) / 3, dy = (b[1] - a[1]) / 3, p1 = [a[0] + dx, a[1] + dy], p3 = [a[0] + 2 * dx, a[1] + 2 * dy];
  const p2 = [p1[0] + dx / 2 - (Math.sqrt(3) / 2) * dy, p1[1] + dy / 2 + (Math.sqrt(3) / 2) * dx];
  kochZoomPts(a, p1, depth - 1, x0, x1, out); kochZoomPts(p1, p2, depth - 1, x0, x1, out); kochZoomPts(p2, p3, depth - 1, x0, x1, out); kochZoomPts(p3, b, depth - 1, x0, x1, out);
}

export default {
  id: 'fractals',
  subject: 'math',
  title: "Fractales y caos",
  level: "Intermedio",
  cover: 'fractals',
  tagline: "Detalles infinitos, dimensiones fraccionarias, el efecto mariposa y el camino al caos.",
  description: r`Explore formas con infinitos detalles, mida dimensiones que no son números enteros, observe cómo una regla simple explota en el caos, amplíe el conjunto de Mandelbrot y sus conjuntos de Julia, siga la duplicación del período hasta convertirse en caos y dibuje fractales perfectos con movimientos aleatorios.`,
  prereq: "Sucesiones y series, y Números complejos (para las lecciones sobre los conjuntos de Mandelbrot y Julia)",
  chapters: [
    {
      title: "Fractales",
      summary: "Formas autosemejantes.",
      lessons: [
        {
          id: 'self-similar',
          title: "Detalle infinito",
          summary: "Sierpinski y Koch",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "El triángulo de Sierpinski",
              body: r`Comienza con un triángulo. Recorta el cuarto del medio, dejando 3 triángulos más pequeños. Repita en cada uno de ellos, para siempre.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.1, xmax: 2.1, ymin: -0.1, ymax: 1.85, grid: false, axes: false, maxWidth: 460,
                params: { n: { min: 0, max: 7, step: 1, value: 3, label: "pasos", color: 'violet', format: (v) => `${v}` } },
                extra: ({ plot, p, s }) => sierpinski(plot, s, p.n),
                readout: (p) => r`Triángulos $3^{${p.n}} = ${3 ** p.n}$, que cubren $\left(\tfrac34\right)^{${p.n}} = ${f3(0.75 ** p.n)}$ del área original`,
              },
              after: r`Acércate a cualquier esquina y verás una copia de la forma completa. Eso es **auto-semejanza**, el sello distintivo de un **fractal**. El área restante se reduce hacia cero, pero la forma nunca desaparece.`,
            },
            {
              type: 'numeric',
              title: "Área izquierda",
              widget: {
                kind: 'figure', h: 210, label: "El triángulo de Sierpinski al inicio, después de 1 paso y después de 2 pasos", maxWidth: 560,
                draw: () => {
                  const tri = (x, y, s) => [[x, y], [x + s, y], [x + s / 2, y - s * 0.866]];
                  const sier = (x, y, s, k) => k === 0 ? [Dw.poly(tri(x, y, s), { fill: 'teal', stroke: 'teal', width: 1.5 })] : [...sier(x, y, s / 2, k - 1), ...sier(x + s / 2, y, s / 2, k - 1), ...sier(x + s / 4, y - s * 0.433, s / 2, k - 1)];
                  const S = 150, Y = 160;
                  return [0, 1, 2].flatMap((k) => [Dw.poly(tri(15 + k * 200, Y, S), { stroke: 'ink-3', width: 1.5 }), ...sier(15 + k * 200, Y, S, k),
                    Dw.label(90 + k * 200, Y + 28, ["empezar: todo", "después de 1 paso: ¾ izquierda", "¿después de 2 pasos: ?"][k], { size: 14, color: k === 2 ? 'teal' : null, weight: k === 2 ? 700 : null })]);
                },
              },
              prompt: "¿Qué fracción del área original queda después de 2 pasos? (Una fracción como 16/9 está bien).",
              hint: "Cada paso corta cada triángulo verde azulado en 4 piezas iguales y se queda con 3 de ellas. Entonces cada paso se queda con ¾ de lo que había.",
              answer: 9 / 16,
              tol: 0.001,
              wrong: [{ v: 0.5, why: r`Cada paso mantiene $\tfrac34$ del área: $\left(\tfrac34\right)^2$.` }, { v: 0.75, why: "Eso es después de 1 paso. Multiplica por ¾ nuevamente." }],
              explain: r`Cada paso mantiene 3 de 4 piezas iguales: $\left(\tfrac34\right)^2 = \tfrac{9}{16}$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "El copo de nieve de Koch",
              body: r`Comienza con un triángulo. En cada lado, reemplaza el tercio medio con una púa (dos lados de un triángulo equilátero más pequeño). Repetir.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.75, xmax: 0.75, ymin: -0.62, ymax: 0.8, grid: false, axes: false, maxWidth: 440,
                params: { n: { min: 0, max: 5, step: 1, value: 2, label: "pasos", color: 'blue', format: (v) => `${v}` } },
                extra: ({ plot, p, s }) => {
                  const R = 0.6, A = [-R * Math.sin(Math.PI / 3), -R / 2], B = [R * Math.sin(Math.PI / 3), -R / 2], C = [0, R];
                  const pts = [...koch(A, C, p.n).slice(0, -1), ...koch(C, B, p.n).slice(0, -1), ...koch(B, A, p.n)];
                  return [s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x)} ${plot.Y(y)}`).join('') + 'Z', class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 2, 'stroke-linejoin': 'round' })];
                },
                readout: (p) => r`perímetro $\times \left(\tfrac43\right)^{${p.n}} = ${f3((4 / 3) ** p.n)}$`,
              },
            },
            { /*anim:fractals*/
              type: 'explain',
              kicker: "Explora",
              title: "Zoom para siempre",
              body: r`Aquí está el borde del copo de nieve (una curva de Koch), y seguimos acercándonos a su extremo izquierdo. Observa atentamente: cada vez que el zoom llega a 3 veces, la imagen es exactamente la misma que cuando empezamos.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.02, xmax: 1.0, ymin: -0.05, ymax: 0.32, grid: false, axes: false, clipExtra: true,
                animate: { param: 't', speed: 0.3, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const z = 3 ** (p.t % 1), out = [[0, 0]];
                  // drawing the curve scaled by z about the left end = viewing the window [0, 1/z]
                  kochZoomPts([0, 0], [z, 0], z < 1.7 ? 6 : 7, -0.05, 1.05, out); // about a pixel per segment
                  return [s('path', { d: out.map((q, i) => (q ? `${i && out[i - 1] ? 'L' : 'M'}${plot.X(q[0]).toFixed(1)} ${plot.Y(q[1]).toFixed(1)}` : '')).join(''), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 2, 'stroke-linejoin': 'round' })];
                },
                readout: (p) => `${Math.floor(p.t)} zooms ×3 completos hasta el momento, más ×${fix(3 ** (p.t % 1), 2)} · la imagen se repite cada ×3`,
              },
              after: r`El tercio izquierdo de una curva de Koch es una copia de toda la curva, reducida por un factor de 3, y su tercio izquierdo también es una copia, y así sucesivamente. Entonces, al hacer un zoom de 3, se obtiene exactamente la misma imagen, sin importar lo lejos que se vaya: nunca hay una parte suave, razón por la cual la curva no tiene tangente en ninguna parte y tiene una longitud infinita. Las costas reales, las nubes y los helechos también son autosimilares, aunque sólo de manera aproximada y en un rango limitado de zoom.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Árboles fractales",
              body: r`Un árbol también es autosemejante: cada rama parece un árbol más pequeño. Aquí cada rama se divide en dos, girada en un ángulo y encogida en una proporción. Cambia las reglas.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.2, xmax: 2.2, ymin: -0.1, ymax: 3.3, grid: false, axes: false, maxWidth: 460,
                params: {
                  ang: { min: 10, max: 90, step: 1, value: 28, label: "ángulo", color: 'green', format: (v) => `${v}°` },
                  ratio: { min: 0.4, max: 0.75, step: 0.01, value: 0.68, label: "proporción", color: 'amber' },
                },
                extra: ({ plot, p, s }) => [s('path', { d: treePath(plot, (p.ang * Math.PI) / 180, p.ratio, 10), fill: 'none', stroke: 'var(--success)', 'stroke-width': 1.6, 'stroke-linecap': 'round' })],
                readout: (p) => `Cada rama es ${p.ratio.toFixed(2)} veces su padre, girada ±${p.ang}°.`,
              },
              after: r`Dos números producen todo un bosque de formas. Los pulmones, los vasos sanguíneos, los ríos y los relámpagos se ramifican así, porque las ramificaciones abarcan una superficie enorme o alcanzan un volumen pequeño. Las vías respiratorias ramificadas de los pulmones terminan en unos 70 metros cuadrados de superficie para el intercambio de gases.`,
            },
            {
              type: 'numeric',
              title: "Longitud total",
              widget: {
                kind: 'figure', h: 270, label: "Un árbol ramificado: un tronco de 1 m, luego 2 ramas de 0,4 m, luego 4 ramas de 0,16 m", maxWidth: 520,
                draw: () => {
                  const els = [], tot = ['1 × 1 = 1', '2 × 0.4 = 0.8', '4 × 0.16 = 0.64', '8 × 0.064 = 0.512'];
                  const grow = (x, y, ang, len, k) => {
                    if (k > 3) return;
                    const x2 = x + len * Math.sin(ang), y2 = y - len * Math.cos(ang);
                    els.push(Dw.seg([x, y], [x2, y2], { color: ['ink', 'teal', 'blue', 'violet'][k], width: 7 - k * 1.5 }));
                    grow(x2, y2, ang - 0.6, len * 0.62, k + 1); grow(x2, y2, ang + 0.6, len * 0.62, k + 1);
                  };
                  grow(170, 255, 0, 95, 0);
                  tot.forEach((t, k) => els.push(Dw.label(360, 230 - k * 52, t, { size: 15, anchor: 'start', color: ['ink', 'teal', 'blue', 'violet'][k], weight: 700 })));
                  els.push(Dw.label(360, 26, "... y así para siempre. ¿Total: ?", { size: 14, anchor: 'start', color: 'ink-2' }));
                  return els;
                },
              },
              prompt: r`El tronco de un árbol mide 1 m de largo y cada rama se divide en 2 ramas, cada una $0.4$ veces más larga. Si se ramificara para siempre, ¿cuál sería la longitud total de todas sus ramas (incluido el tronco)?`,
              unit: 'm',
              answer: 5,
              tol: 0.01,
              wrong: [{ v: 1.6667, tol: 0.01, why: r`Eso es $\frac{1}{1 - 0.4}$, una sola línea de ramas. Cada nivel tiene el doble de ramas: los niveles suman $1, 0.8, 0.64, \ldots$` }, { v: 1.8, tol: 0.01, why: "Esos son solo los dos primeros niveles. Sigue sumando: es una serie geométrica." }],
              hint: r`Cada nivel es $0.8$ veces más largo que el anterior: $1 + 0.8 + 0.64 + \cdots$. Una suma interminable $1 + q + q^2 + \cdots$ con $q$ por debajo de 1 suma $\frac{1}{1 - q}$.`,
              explain: r`Los niveles suman $1 + 0.8 + 0.64 + \cdots = \frac{1}{1 - 0.8} = 5$ m. Con una proporción superior a $0.5$, cada nivel sería más largo que el anterior y la longitud total sería infinita, aunque el árbol siga teniendo un tamaño finito.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Costa infinita",
              prompt: "Cada paso multiplica el perímetro del copo de nieve por 4/3. ¿Qué sucede con su perímetro y área a medida que los escalones continúan sin fin?",
              choices: [
                { t: "Perímetro infinito, pero área finita.", ok: true },
                { t: "Ambos permanecen finitos", why: r`$(\tfrac43)^n$ crece sin límite. El perímetro es infinito.` },
                { t: "Ambos se vuelven infinitos", why: "El copo de nieve siempre cabe dentro de un círculo, por lo que su área es finita: se aproxima a 8/5 del triángulo inicial." },
              ],
              explain: r`El perímetro crece como $(\tfrac43)^n \to \infty$, pero toda la forma cabe dentro de un círculo, por lo que su área permanece finita (se aproxima a $\tfrac85$ del triángulo original). Las costas reales se comportan así: cuanto más fina sea la regla, más larga será la costa.`,
            },
          ],
          recap: [
            "Los fractales repiten su patrón en todas las escalas (autosemejanza).",
            "Sierpinski: el área se reduce a cero, pero la forma persiste.",
            "Copo de nieve de Koch: perímetro infinito que encierra un área finita.",
          ],
        },
        {
          id: 'dimension',
          title: "Dimensión fractal",
          summary: "Entre 1 y 2",
          icon: 'layers',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Copias a escala",
              prompt: "Duplica el lado de un cubo. ¿Cuántas copias del cubo original caben dentro del nuevo?",
              answer: 8,
              wrong: [{ v: 4, why: "Eso es para un cuadrado (2D). Un cubo es 3D: 2 × 2 × 2." }],
              explain: r`$2^3 = 8$. Para una línea son copias $2^1 = 2$ y para un cuadrado $2^2 = 4$. El exponente es la **dimensión**: el escalado por $s$ genera copias $N = s^D$.`,
            },
            {
              type: 'explain',
              title: "Dimensión a partir de escala",
              body: r`Si al reducir una forma en un factor $s$ se obtienen copias $N$ que la reconstruyen, entonces $N = s^D$, entonces
$$D = \frac{\log N}{\log s}.$$

**Triángulo de Sierpinski:** divídelo a la mitad ($s = 2$) y obtendrás copias $N = 3$:
$$D = \frac{\log 3}{\log 2} \approx 1.585$$
Es más que una línea, pero menos que un área rellena. Una dimensión fraccionaria es lo que lo convierte en un fractal.`,
            },
            {
              type: 'numeric',
              title: "Dimensión de Koch",
              prompt: "La curva de Koch está formada por 4 copias de sí misma, cada una reducida en un factor de 3. ¿Cuál es su dimensión? (Dé un decimal).",
              answer: Math.log(4) / Math.log(3),
              tol: 0.005,
              wrong: [{ v: Math.log(3) / Math.log(4), tol: 0.005, why: r`$D = \frac{\log N}{\log s} = \frac{\log 4}{\log 3}$, no al revés.` }, { v: 4 / 3, tol: 0.005, why: r`Utiliza logaritmos: D = log 4 ÷ log 3.` }],
              explain: r`$D = \frac{\log 4}{\log 3} \approx 1.262$. La curva de Koch es "más rugosa" que una línea, pero ocupa menos espacio que el triángulo de Sierpinski.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Conteo de cajas",
              body: r`La mayoría de los fractales no están hechos de copias exactas, entonces, ¿cómo medimos su dimensión? Cubre la forma con una cuadrícula de cajas y cuenta cuántas cajas toca. Reduce a la mitad el tamaño de la caja y observa cómo crece el recuento.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.03, xmax: 1.03, ymin: -0.03, ymax: 0.53, grid: false, axes: false, maxWidth: 600,
                params: { k: { min: 2, max: 7, step: 1, value: 3, label: "tamaño de la caja", color: 'teal', format: (v) => `1/${2 ** v}` } },
                extra: ({ plot, p, s }) => {
                  const e = 1 / 2 ** p.k, w = plot.X(e) - plot.X(0);
                  const boxes = kochBoxes(p.k).map(([i, j]) => `M${plot.X(i * e).toFixed(1)} ${plot.Y((j + 1) * e).toFixed(1)}h${w.toFixed(1)}v${w.toFixed(1)}h${(-w).toFixed(1)}Z`).join('');
                  const P = koch([0, 0], [1, 0], 5);
                  return [
                    s('path', { d: boxes, class: 'fl-teal-soft', stroke: 'var(--teal)', 'stroke-width': 1 }),
                    s('path', { d: P.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 1.5 }),
                  ];
                },
                readout: (p) => { const N = kochBoxes(p.k).length; return r`$N = ${N}$ cajas de tamaño $\frac{1}{${2 ** p.k}}$ · estimación $D \approx \frac{\log ${N}}{\log ${2 ** p.k}} = ${(Math.log(N) / Math.log(2 ** p.k)).toFixed(2)}$`; },
              },
              after: r`Para una línea, dividir las casillas por la mitad duplica el recuento ($N \propto 1/\varepsilon$); para un área se cuadriplica ($N \propto 1/\varepsilon^2$). En general $N \propto 1/\varepsilon^D$. Para la curva de Koch, las estimaciones oscilan entre 1,26 y 1,30, cerca del $\log 4 / \log 3 \approx 1.262$ exacto. Los científicos utilizan exactamente este método en fotografías de costas, nubes y pulmones.`,
            },
            {
              type: 'numeric',
              title: "La alfombra de Sierpinski",
              widget: {
                kind: 'figure', h: 220, label: "La alfombra de Sierpinski: un cuadrado al que se le ha quitado el noveno del medio y luego lo mismo en cada uno de los 8 cuadrados pequeños", maxWidth: 560,
                draw: () => {
                  const els = [], S = 170, Y = 20;
                  const carpet = (x, y, s, k) => {
                    if (k === 0) { els.push(Dw.box(x, y, s, s, 'violet', { rx: 0, soft: true })); return; }
                    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (i !== 1 || j !== 1) carpet(x + i * s / 3, y + j * s / 3, s / 3, k - 1);
                  };
                  [0, 1, 2].forEach((k) => { els.push(Dw.box(15 + k * 195, Y, S, S, 'surface', { rx: 0, stroke: 'ink-3' })); carpet(15 + k * 195, Y, S, k); });
                  return [...els, ...['start', "1 paso: quedan 8 de 9", "2 pasos"].map((t, k) => Dw.label(100 + k * 195, Y + S + 24, t, { size: 14 }))];
                },
              },
              prompt: r`Divide un cuadrado en una cuadrícula $3 \times 3$ y elimina el cuadrado del medio, dejando 8. Repita en cada cuadrado restante para siempre. ¿Cuál es la dimensión de la alfombra resultante? (3 decimales).`,
              hint: r`Utiliza $D = \frac{\log N}{\log s}$ de antes en esta lección. Cada paso hace copias $N = 8$, cada $\frac13$ tiene el mismo ancho, por lo que el factor de escala es $s = 3$.`,
              answer: Math.log(8) / Math.log(3),
              tol: 0.003,
              wrong: [{ v: Math.log(3) / Math.log(8), tol: 0.003, why: r`Al revés: $D = \frac{\log(\text{copias})}{\log(\text{factor de escala})} = \frac{\log 8}{\log 3}$.` }, { v: 2, tol: 0.003, why: "Eliminar cuadrados en cada escala hace que sea menos que un área completa." }, { v: 8 / 3, tol: 0.003, why: "Utiliza logaritmos: D = log 8 ÷ log 3." }],
              explain: r`8 copias, cada una escalada por $\frac13$: $D = \frac{\log 8}{\log 3} \approx 1.893$, casi un área completa, pero no del todo. La versión 3D, la **esponja Menger** (20 cubos de 27), tiene $D = \frac{\log 20}{\log 3} \approx 2.727$: superficie infinita con volumen cero.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Cuánto mide la costa de Gran Bretaña?",
              body: r`En 1967, Benoît Mandelbrot preguntó: "¿Cuánto mide la costa de Gran Bretaña?" Medir con una regla más corta siempre da una respuesta más larga, porque la regla sigue cada vez más bahías y ensenadas.`,
              prompt: "¿Qué sugiere esto sobre las costas?",
              choices: [
                { t: "Se comportan como fractales, con una dimensión un poco superior a 1", ok: true },
                { t: "La medición es simplemente inexacta", why: "El efecto es un error sistemático, no aleatorio: la longitud medida sigue creciendo a medida que la regla se encoge." },
                { t: "La costa británica es infinitamente larga en realidad", why: "Físicamente existe un límite en la escala de rocas y granos individuales. Pero en una amplia gama de escalas, las costas se comportan como fractales." },
              ],
              explain: r`En una amplia gama de escalas, las costas parecen estadísticamente autosimilares. La costa oeste de Gran Bretaña tiene una dimensión fractal de aproximadamente 1,25. Por eso la "longitud de una costa" depende de cómo se mide.`,
            },
          ],
          recap: [
            r`Dimensión $D$: escalar por $s$ da copias $N = s^D$, por lo tanto $D = \log N / \log s$.`,
            "Sierpinski ≈ 1,585, Koch ≈ 1,262: los fractales no tienen dimensiones enteras.",
            "Las costas, las nubes y los helechos son aproximadamente fractales.",
          ],
        },
      ],
    },
    {
      title: "Caos",
      summary: "Reglas simples, resultados impredecibles.",
      lessons: [
        {
          id: 'logistic',
          title: "El mapa logístico",
          summary: "Del orden al caos",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Un modelo de población simple",
              body: r`Una población (como fracción de su máximo, $x$) cambia cada año según la regla
$$x_{\text{siguiente}} = r\,x\,(1 - x).$$
Las poblaciones pequeñas crecen (por el factor $r$), pero el hacinamiento $(1 - x)$ las frena. Cambia la tasa de crecimiento $r$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 50, ymin: 0, ymax: 1, grid: 5, gridY: 0.25, height: 300, axes: { xlabel: "año", ylabel: 'x' },
                params: { rr: { min: 1, max: 4, step: 0.01, value: 2.8, label: '$r$', color: 'coral', format: (v) => v.toFixed(2) } },
                extra: ({ plot, p, s }) => {
                  const xs = logistic(p.rr, 0.2, 50);
                  return [
                    s('path', { d: xs.map((x, i) => `${i ? 'L' : 'M'}${plot.X(i)} ${plot.Y(x)}`).join(''), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2 }),
                    ...xs.map((x, i) => s('circle', { cx: plot.X(i), cy: plot.Y(x), r: 2.5, class: 'fl-coral' })),
                  ];
                },
                readout: (p) => (p.rr < 3 ? "Se establece en un único valor estable." : p.rr < 3.449 ? "Voltea hacia adelante y hacia atrás entre 2 valores." : p.rr < 3.57 ? "Pasa por los valores 4, luego 8, 16... a medida que r crece." : "Caos: nunca se calma ni se repite."),
              },
              after: r`Por debajo de $r = 3$ la población se asienta. Justo por encima de 3 oscila entre **dos** valores, luego 4, 8, 16… (duplicación del período). Más allá de $r \approx 3.57$, el comportamiento se vuelve **caótico**: completamente determinista, pero nunca se repite.`,
            },
            {
              type: 'numeric',
              title: "Estado estacionario",
              prompt: r`Para $r = 2$, la población se estabiliza en un valor estable donde $x = 2x(1 - x)$. ¿Cuál es ese valor (aparte de 0)?`,
              hint: r`Ambos lados tienen un factor $x$. Divide ambos lados por $x$ para obtener $1 = 2(1 - x)$, luego resuelve para $x$.`,
              answer: 0.5,
              wrong: [{ v: 1, why: r`Verificar: $2 \times 1 \times 0 = 0 \ne 1$.` }],
              explain: r`$x = 2x(1 - x)$. Divide por $x$: $1 = 2(1 - x)$, entonces $x = \tfrac12$. En general, el estado estacionario es $x^* = 1 - \frac1r$.`,
            },
            {
              type: 'numeric',
              title: "Una población más sana",
              prompt: r`El estado estacionario es $x^* = 1 - \frac1r$. ¿Qué es para $r = 2.5$?`,
              answer: 0.6,
              tol: 0.001,
              wrong: [{ v: 0.4, tol: 0.001, why: r`Ese es $\frac1r$. Réstalo de 1.` }],
              explain: r`$1 - \frac{1}{2.5} = 0.6$. Verificar: $2.5 \times 0.6 \times 0.4 = 0.6$ ✓. Una especie de crecimiento más rápido se asienta en un nivel superior, hasta el punto ($r = 3$) en el que comienza a sobrepasarse.`,
            },
            {
              type: 'mcq',
              title: "Criadores lentos",
              prompt: r`¿Qué pasa a largo plazo si $r = 0.8$?`,
              choices: [
                { t: "La población se extingue", ok: true },
                { t: "Se establece en un pequeño valor positivo.", why: r`La fórmula $1 - \frac1r$ da $-0.25$, lo cual es imposible para una población. Cada año se multiplica $x$ por como máximo $0.8$.` },
                { t: "oscila", why: "Con r por debajo de 1, cada año se reduce la población." },
              ],
              explain: r`Cada año se multiplica $x$ por $r(1 - x) < 0.8$, por lo que la población se reduce hacia 0. Una especie necesita $r > 1$ (más de una descendencia superviviente por adulto) sólo para persistir.`,
            },
            {
              type: 'numeric',
              title: "Un paso",
              prompt: r`Aplique el mapa logístico $x \to 2.5x(1 - x)$ una vez a $x = 0.5$. ¿Qué obtienes?`,
              answer: 0.625,
              tol: 0.0001,
              explain: r`$2.5 \times 0.5 \times 0.5 = 0.625$. Continúe y los valores se estabilizarán en el punto fijo $1 - \frac{1}{2.5} = 0.6$.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Determinista pero impredecible",
              prompt: "En r = 4, la regla no tiene ninguna aleatoriedad. ¿Por qué la predicción a largo plazo sigue siendo prácticamente imposible?",
              choices: [
                { t: "Pequeñas diferencias en el valor inicial crecen exponencialmente, por lo que cualquier error de medición arruina el pronóstico", ok: true },
                { t: "La regla utiliza en secreto números aleatorios.", why: "No hay aleatoriedad: el mismo valor inicial siempre da exactamente la misma secuencia." },
                { t: "Las computadoras no pueden multiplicar con precisión", why: "Las computadoras multiplican con mucha precisión. El problema es que cualquier pequeña incertidumbre crece explosivamente." },
              ],
              explain: r`Esta es una **dependencia sensible de las condiciones iniciales**. En la próxima lección, verá dos valores iniciales casi idénticos que se separan.`,
            },
          ],
          recap: [
            r`Mapa logístico: $x \to rx(1 - x)$, un modelo de población unilineal.`,
            "A medida que r aumenta: un valor estable, luego ciclos de 2, 4, 8…, luego caos (r ≳ 3,57).",
            "El caos es determinista, pero impredecible en la práctica.",
          ],
        },
        {
          id: 'butterfly',
          title: "El efecto mariposa",
          summary: "Pequeñas causas, grandes efectos.",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Dos salidas casi idénticas",
              body: r`Ejecute el mapa logístico en $r = 4$ a partir de dos valores iniciales que difieren en una pequeña cantidad $\delta$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 40, ymin: 0, ymax: 1, grid: 5, gridY: 0.25, height: 300, axes: { xlabel: "paso", ylabel: 'x' },
                params: { e: { min: 1, max: 9, step: 1, value: 6, label: r`$\delta = 10^{-?}$`, color: 'violet', format: (v) => `10⁻${v}` } },
                extra: ({ plot, p, s }) => {
                  const a = logistic(4, 0.2, 40), b = logistic(4, 0.2 + 10 ** -p.e, 40);
                  return [
                    s('path', { d: a.map((x, i) => `${i ? 'L' : 'M'}${plot.X(i)} ${plot.Y(x)}`).join(''), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 2.5 }),
                    s('path', { d: b.map((x, i) => `${i ? 'L' : 'M'}${plot.X(i)} ${plot.Y(x)}`).join(''), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2, 'stroke-dasharray': '5 4' }),
                  ];
                },
                readout: (p) => {
                  const a = logistic(4, 0.2, 60), b = logistic(4, 0.2 + 10 ** -p.e, 60);
                  const k = a.findIndex((x, i) => Math.abs(x - b[i]) > 0.3);
                  return r`Las dos ejecuciones se separan después de aproximadamente ${k} pasos`;
                },
              },
              after: r`Los caminos coinciden durante un tiempo y de repente se separan por completo. Hacer la diferencia 1000 veces más pequeña sólo compra unos 10 pasos más. En $r = 4$, los errores aproximadamente **se duplican** en cada paso, y en $2^{10} \approx 1000$.`,
            },
            {
              type: 'explain',
              title: "El descubrimiento de Lorenz",
              body: r`En 1961, el meteorólogo Edward Lorenz volvió a ejecutar una simulación meteorológica, escribiendo un valor redondeado de 0,506127 a 0,506. El nuevo pronóstico pronto dejó de parecerse al original.

Más tarde preguntó si el aleteo de una mariposa en Brasil podría provocar un tornado en Texas: el **efecto mariposa**. Por eso las previsiones meteorológicas detalladas pierden su eficacia al cabo de aproximadamente una o dos semanas, por muy buenos que sean los ordenadores.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "El atractor de Lorenz",
              body: r`Lorenz redujo el tiempo a tres ecuaciones para el aire que circula en una capa calentada:
$$\dot x = 10(y - x), \quad \dot y = x(28 - z) - y, \quad \dot z = xy - \tfrac83 z.$$
Aquí hay dos recorridos cuyos puntos de partida difieren en $0.00001$. Ejecute el tiempo hacia adelante.`,
              widget: {
                kind: 'graph', equal: true, xmin: -24, xmax: 24, ymin: 0, ymax: 52, grid: false, axes: false, maxWidth: 440,
                params: { T: { min: 1, max: 40, step: 0.5, value: 8, label: "tiempo", color: 'violet' } },
                extra: ({ plot, p, s }) => {
                  const n = Math.round(p.T * 100), [A, B] = lorenz();
                  const path = (L) => L.slice(0, n + 1).map(([x, , z], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(z).toFixed(1)}`).join('');
                  return [
                    s('path', { d: path(A), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 1.2, opacity: 0.8 }),
                    s('path', { d: path(B), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 1.2, opacity: 0.8 }),
                    s('circle', { cx: plot.X(A[n][0]), cy: plot.Y(A[n][2]), r: 6, class: 'fl-blue' }),
                    s('circle', { cx: plot.X(B[n][0]), cy: plot.Y(B[n][2]), r: 6, class: 'fl-coral' }),
                  ];
                },
                readout: (p) => { const n = Math.round(p.T * 100), [A, B] = lorenz(), d = Math.hypot(...A[n].map((v, j) => v - B[n][j])); return `Distancia entre las dos carreras: **${d < 0.01 ? d.toExponential(1) : d.toFixed(2)}**`; },
              },
              after: r`Ambas carreras trazan el mismo **atractor extraño** en forma de mariposa, girando alrededor de dos lóbulos, pero una vez que la pequeña diferencia ha crecido, aproximadamente en el momento 13, cambian de lóbulos en diferentes momentos y toman caminos separados. El atractor en sí es un fractal, con una dimensión de aproximadamente 2,06.`,
            },
            {
              type: 'mcq',
              title: "Tiempo versus clima",
              prompt: "Si el clima es caótico e impredecible más allá de dos semanas, ¿cómo pueden los científicos predecir el clima en las próximas décadas?",
              choices: [
                { t: "El clima son las estadísticas del tiempo (promedios, rangos), y éstas pueden ser predecibles incluso cuando la trayectoria del día a día no lo es.", ok: true },
                { t: "No pueden: las predicciones climáticas son conjeturas", why: "Las estadísticas de un sistema caótico pueden ser bastante estables. En el sistema de Lorenz, los caminos individuales divergen, pero ambos permanecen en el mismo atractor." },
                { t: "El clima no es caótico porque es más lento", why: "La velocidad no es el punto. Los promedios de largo plazo son predecibles aunque las trayectorias individuales no lo sean." },
              ],
              explain: r`En el sistema Lorenz, no se puede decir en qué lóbulo estará la trayectoria el próximo mes, pero sí se puede decir cuánto tiempo pasará en cada lóbulo a largo plazo. De manera similar, nadie puede pronosticar el tiempo en un día de 2050, pero la temperatura promedio de la década de 2040 responde de manera predecible a cambios como más gases de efecto invernadero.`,
            },
            {
              type: 'numeric',
              title: "De un susurro a una tormenta",
              prompt: r`Supongamos que un pequeño error crece en un factor $e$ cada día (un exponente de Lyapunov de 1 por día). Partiendo de un error de una millonésima, ¿después de cuántos días llega al tamaño 1? (1 decimal).`,
              hint: r`Resuelva $10^{-6} e^{t} = 1$, entonces $e^t = 10^6$. Toma el tronco natural: $t = \ln(10^6) = 6 \ln 10$.`,
              unit: "dias",
              answer: Math.log(1e6),
              tol: 0.1,
              explain: r`$\ln(10^6) \approx 13.8$ días. Mejorar mil veces la medición inicial permitiría ganar solo $\ln 1000 \approx 6.9$ días.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Ganando tiempo",
              prompt: "Si los errores se duplican cada día, ¿cuántos días adicionales de buen pronóstico se gana midiendo el tiempo inicial 1000 veces más precisamente?",
              hint: r`Cada día que se duplica se multiplica el error por 2 y $2^{10} = 1024 \approx 1000$.`,
              unit: "dias",
              answer: 10,
              tol: 0.5,
              wrong: [{ v: 1000, why: r`Los errores crecen exponencialmente, por lo que la precisión solo permite ganar tiempo de forma logarítmica: $2^{10} \approx 1000$.` }],
              explain: r`Un error 1000 veces más pequeño requiere $\log_2 1000 \approx 10$ más duplicaciones para crecer al mismo tamaño: unos 10 días adicionales. Una gran mejora en la medición compra sólo una modesta ganancia en el tiempo de pronóstico. Ésa es la frustrante aritmética del caos.`,
            },
          ],
          recap: [
            "En los sistemas caóticos, las pequeñas diferencias iniciales crecen exponencialmente (el efecto mariposa).",
            "Las mediciones más precisas sólo añaden tiempo de forma logarítmica.",
            "El clima es caótico, lo que limita los pronósticos detallados a aproximadamente una o dos semanas.",
          ],
        },
        {
          id: 'mandelbrot',
          title: "El conjunto de Mandelbrot",
          summary: "Complejidad infinita desde z² + c",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              title: "Una regla sencilla",
              body: r`Elige un número complejo $c$. Comience en $z = 0$ y repita
$$z \to z^2 + c.$$
Si $z$ permanece acotado para siempre, $c$ pertenece al **conjunto de Mandelbrot**. Si $z$ vuela hasta el infinito, no es así.

Por ejemplo, $c = -1$: $0 \to -1 \to 0 \to -1 \to \cdots$ permanece acotado, por lo que está dentro. Pero $c = 1$: $0 \to 1 \to 2 \to 5 \to 26 \to \cdots$ escapa, por lo que está fuera.`,
            },
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "¿Dentro o fuera?",
              prompt: r`¿Está $c = i$ en el conjunto de Mandelbrot? (Iterar: $0 \to i \to i^2 + i \to \cdots$)`,
              cols: 2,
              choices: [
                { t: "si", ok: true },
                { t: 'No', why: r`Computar: $0 \to i \to -1 + i \to (-1 + i)^2 + i = -i \to (-i)^2 + i = -1 + i \to \cdots$ Cicla para siempre sin escapar.` },
              ],
              hint: r`Utiliza $i^2 = -1$. Los primeros pasos son $0 \to 0^2 + i = i \to i^2 + i = -1 + i$. Cuadre $-1 + i$ (obtendrá $-2i$) y agregue $i$. ¿Las cifras siguen creciendo o se repiten?`,
              explain: r`$0 \to i \to -1 + i \to -i \to -1 + i \to -i \to \cdots$ cae en un ciclo repetitivo y permanece acotado, por lo que $c = i$ está en el conjunto.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Acercar",
              body: r`Los puntos negros están en el set. Los colores muestran lo rápido que se escapan los puntos exteriores. **Toca en cualquier lugar para ampliar** (×3). Prueba los bordes y aumente los detalles cuando haga zoom profundo.`,
              widget: { kind: 'mandel', iter: 80, needZooms: 2 },
              gate: true,
              after: r`Por mucho que te acerques al límite, aparecen nuevos detalles, incluidas pequeñas copias de todo el conjunto. Una línea de álgebra produce una complejidad infinita. Las imágenes obtenidas por computadora por Benoît Mandelbrot, tomadas alrededor de 1980, ayudaron a iniciar el estudio de los fractales.`,
            },
            {
              type: 'numeric',
              title: "¿A qué velocidad se escapa?",
              prompt: r`Para $c = 1$, la secuencia es $0 \to 1 \to 2 \to 5 \to \cdots$. ¿Después de cuántos pasos $|z|$ es el primero **mayor que** 2?`,
              unit: "pasos",
              answer: 3,
              wrong: [{ v: 2, why: r`Después de 2 pasos $z = 2$, que no es *mayor* que 2.` }],
              explain: r`Paso 1: 1. Paso 2: 2. Paso 3: 5, que es mayor que 2, por lo que el escape es seguro de aquí en adelante. Las imágenes del conjunto colorean cada punto exterior según este conteo de escape, produciendo las bandas de colores alrededor del conjunto negro.`,
            },
            {
              type: 'mcq',
              title: "Área y borde",
              prompt: "¿Qué es cierto para el conjunto de Mandelbrot?",
              choices: [
                { t: "Su área es finita (alrededor de 1,5), pero su límite es tan ondulado que su dimensión es 2", ok: true },
                { t: "Su área es infinita", why: r`Cabe dentro del círculo $|c| \le 2$, por lo que su área es finita: aproximadamente 1,506.` },
                { t: "Su límite tiene dimensión 1, como una curva suave.", why: "El límite es tan ondulado como puede serlo una curva: en 1991 Mitsuhiro Shishikura demostró que su dimensión es 2." },
              ],
              explain: r`El conjunto cabe dentro de $|c| \le 2$ y su área se estima en aproximadamente 1.506. En 1991, Mitsuhiro Shishikura demostró que su límite tiene una dimensión fractal exactamente 2: una curva tan arrugada que es tan "gruesa" como un área.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Prueba de escape",
              prompt: r`Una vez $|z| > 2$, se garantiza que la secuencia escapará al infinito. ¿Está $c = -2$ en el set?`,
              choices: [
                { t: r`Sí: 0 → −2 → 2 → 2 → 2… permanece en 2`, ok: true },
                { t: "No: llega a 2", why: r`Alcanzando |z| = 2 no es suficiente para escapar: tiene que pasar estrictamente de 2. Aquí permanece exactamente en 2 para siempre.` },
              ],
              explain: r`$0 \to -2 \to 4 - 2 = 2 \to 4 - 2 = 2 \to \cdots$ Se queda en 2, por lo que está acotado y $c = -2$ está en el conjunto: es el extremo más a la izquierda del conjunto de Mandelbrot.`,
            },
          ],
          recap: [
            r`Conjunto de Mandelbrot: los valores $c$ para los cuales $z \to z^2 + c$ (comenzando desde 0) permanece acotado.`,
            r`Si $|z|$ alguna vez excede 2, la secuencia se escapa.`,
            "Su delimitación tiene un sinfín de detalles, con minúsculas copias de todo el conjunto.",
          ],
        },
      ],
    },
    {
      title: "Más profundo en el caos",
      summary: "Duplicación del período, el juego del caos y los sets de Julia.",
      lessons: [
        {
          id: 'doubling',
          title: "Duplicación del período",
          summary: "El camino al caos",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Telarañas",
              body: r`Un **diagrama de telaraña** muestra el mapa logístico en acción. Desde $x$, suba a la curva $y = rx(1 - x)$ para obtener el siguiente valor, luego a la diagonal $y = x$ para usarla como nueva entrada. Repetir. Cambia $r$ y mira la web.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 1, ymin: 0, ymax: 1, grid: 0.25, maxWidth: 420, axes: { xlabel: 'x', ylabel: "siguiente x" },
                params: { rr: { min: 1, max: 4, step: 0.01, value: 2.8, label: '$r$', color: 'coral', format: (v) => v.toFixed(2) } },
                curves: [{ f: (x, p) => p.rr * x * (1 - x), color: 'blue', width: 2.5 }, { f: (x) => x, color: 'muted', dash: true }],
                extra: ({ plot, p, s }) => [s('path', { d: cobweb(plot, p.rr, 0.2, 80), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 1.3, opacity: 0.85 })],
                readout: (p) => { const k = period(p.rr); return k === 1 ? "La red gira en espiral hasta un punto: un **estado estable**." : k ? `La web forma un bucle: un ciclo de valores **${k}**.` : "La web nunca se calma: **caos**."; },
              },
              after: r`El estado estacionario es donde la curva cruza la diagonal. Si la red gira en espiral **hacia** ese punto o **alejándose** de él, depende de qué tan pronunciada sea la curva allí.`,
            },
            {
              type: 'numeric',
              title: "¿Cuándo se tambalea?",
              body: r`Un estado estacionario $x^*$ es estable cuando la pendiente de la curva está entre $-1$ y $1$. Para el mapa logístico, la pendiente en $x^* = 1 - \frac1r$ resulta ser $2 - r$.`,
              prompt: r`¿A qué valor de $r$ la pendiente llega a $-1$, de modo que el estado estacionario deja de ser estable?`,
              answer: 3,
              wrong: [{ v: 1, why: r`En $r = 1$ la pendiente es $+1$: ahí es donde la población sobrevive por primera vez. Resuelve $2 - r = -1$.` }, { v: 4, why: r`En $r = 4$ la pendiente es $-2$, muy por encima del límite. Resuelve $2 - r = -1$.` }],
              explain: r`$2 - r = -1$ da $r = 3$. Más allá de él, cada exceso es mayor que el anterior, por lo que la población no puede estabilizarse: en lugar de eso, rebota entre dos valores. Ahí es exactamente donde ocurre la primera **duplicación del período**.`,
            },
            {
              type: 'interactive',
              title: "El diagrama de bifurcación",
              body: r`Para cada $r$ (de izquierda a derecha), los puntos muestran los valores que la población sigue visitando a largo plazo. Una rama significa un estado estacionario; dos significa 2 ciclos, y así sucesivamente. Escondidas en el caos hay **ventanas** de calma. Mueve el marcador para encontrar uno en el que la población recorra exactamente **3** valores.`,
              widget: {
                kind: 'graph', xmin: 2.8, xmax: 4, ymin: 0, ymax: 1, grid: false, height: 320, axes: { xlabel: 'r', ylabel: 'x', xticks: 0.2, yticks: 0.5 },
                params: { rr: { min: 2.8, max: 4, step: 0.001, value: 3.2, label: '$r$', color: 'coral', format: (v) => v.toFixed(3) } },
                extra: ({ plot, p, s }) => {
                  let d = '';
                  for (const [rr, ys] of bifurcation()) for (const y of ys) d += `M${plot.X(rr).toFixed(1)} ${plot.Y(y).toFixed(1)}h0`;
                  return [
                    s('path', { d, stroke: 'var(--blue)', 'stroke-width': 1.3, 'stroke-linecap': 'round', opacity: 0.6 }),
                    s('line', { x1: plot.X(p.rr), x2: plot.X(p.rr), y1: plot.Y(0), y2: plot.Y(1), stroke: 'var(--coral)', 'stroke-width': 2 }),
                  ];
                },
                readout: (p) => { const k = period(p.rr); return k ? `En $r = ${p.rr.toFixed(3)}$: un ciclo de **${k}**` : `En $r = ${p.rr.toFixed(3)}$: caos`; },
                goal: (p) => period(p.rr) === 3,
                hint: "Busca la brecha blanca más amplia en la región caótica, un poco por encima de r = 3,8.",
                solution: { rr: 3.835 },
              },
              explain: r`La ventana del periodo 3 se abre en $r = 1 + \sqrt8 \approx 3.828$. En su interior, el período de 3 ciclos se duplica (6, 12,…) volviendo al caos. Si hace zoom en cualquier ventana, encontrará una copia en miniatura del diagrama completo: el diagrama de bifurcación también es un fractal.`,
            },
            {
              type: 'explain',
              title: "El tercer período implica caos",
              body: r`En 1975, Tien-Yien Li y James Yorke demostraron un teorema sorprendente en un artículo titulado *El período tres implica caos*: si un mapa como este tiene un ciclo de longitud 3, tiene ciclos de **toda** longitud, y también un comportamiento caótico. (El matemático ucraniano Oleksandr Sharkovsky había demostrado en 1964 un resultado aún más contundente, desconocido en Occidente.)

El artículo también le dio su nombre al campo: aquí es donde la palabra **caos** entró en las matemáticas.`,
            },
            {
              type: 'numeric',
              title: "El borde del caos",
              prompt: r`Las duplicaciones de períodos en el mapa logístico se producen cada vez más rápido y se acumulan en $r_\infty \approx 3.5699$. Más allá de eso, el caos es común. ¿Qué es $r_\infty$ con 2 decimales?`,
              answer: 3.57,
              tol: 0.005,
              explain: r`$r_\infty \approx 3.57$. Las brechas entre duplicaciones sucesivas se reducen cada vez según el factor de Feigenbaum, 4,669, por lo que una infinidad de duplicaciones caben antes de 3,57.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "La constante de Feigenbaum",
              body: r`Las duplicaciones de período ocurren en $r_1 = 3$ (inicio de 2 ciclos), $r_2 = 3.4495$ (4 ciclos) y $r_3 = 3.5441$ (8 ciclos), acercándose cada vez más.`,
              prompt: r`Calcula la relación de espacios sucesivos, $\dfrac{r_2 - r_1}{r_3 - r_2}$. (2 decimales.)`,
              answer: (3.4495 - 3) / (3.5441 - 3.4495),
              tol: 0.02,
              wrong: [{ v: 0.21, tol: 0.02, why: "Esa es la proporción al revés. Divide el espacio más grande por el más pequeño." }],
              explain: r`$\frac{0.4495}{0.0946} \approx 4.75$. Las proporciones posteriores se aproximan a $\delta = 4.6692\ldots$, que Mitchell Feigenbaum descubrió en 1975 con una calculadora de bolsillo. Sorprendentemente, la **misma** constante aparece en cada mapa fluido de una sola joroba, e incluso en experimentos con grifos que gotean, circuitos electrónicos y fluidos convectivos. Es tan universal en el caos como lo es $\pi$ en la geometría.`,
            },
          ],
          recap: [
            "Un estado estacionario es estable mientras la pendiente se encuentre entre −1 y 1; para el mapa logístico que falla en r = 3.",
            "La duplicación del período (2, 4, 8,…) genera caos en r ≈ 3,57, con ventanas de calma en el interior.",
            "El tercer período implica caos (Li y Yorke, 1975).",
            "Las duplicaciones se acercan según la razón universal de Feigenbaum, δ ≈ 4,669.",
          ],
        },
        {
          id: 'chaosgame',
          title: "El juego del caos",
          summary: "Movimientos aleatorios, fractales perfectos",
          icon: 'sparkle',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Un paseo aleatorio",
              body: r`Marca las tres esquinas de un triángulo y pon un punto en cualquier lugar. Ahora repite: elige una de las tres esquinas al azar y mueve el punto **hasta la mitad** hacia ella, dejando una marca.`,
              widget: {
                kind: 'figure', h: 275, label: "Un movimiento del juego: desde el punto, salta hasta la mitad hacia una esquina elegida al azar", maxWidth: 500,
                draw: () => {
                  const A = [300, 25], B = [80, 240], Cc = [520, 240], P = [230, 190], Q = Dw.mid(P, Cc);
                  return [Dw.poly([A, B, Cc], { stroke: 'ink-3', width: 2 }), ...Dw.point(A, "esquina 1", { dy: -6, dx: 14, anchor: 'start' }), ...Dw.point(B, "esquina 2", { dy: -14 }), ...Dw.point(Cc, "esquina 3", { dy: -14 }),
                    Dw.seg(P, Cc, { color: 'ink-3', width: 2, dash: '5 5' }), Dw.pointer(P[0], P[1], Q[0] - 4, Q[1] + 1, 'coral', 3),
                    ...Dw.point(P, "punto", { dy: -14, color: 'blue', r: 6 }), ...Dw.point(Q, "nueva marca", { dy: -14, color: 'coral', r: 6 }),
                    Dw.label((P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2 + 24, "a mitad de camino", { size: 13, color: 'ink-2' }), Dw.label(400, 266, "la esquina 3 fue elegida al azar", { size: 13, color: 'ink-2' })];
                },
              },
              prompt: "Después de miles de movimientos, ¿qué imagen forman las marcas?",
              choices: [
                { t: "Un triángulo de Sierpinski", ok: true },
                { t: "Una dispersión aleatoria que llena el triángulo.", why: "Sorprendentemente, nunca se visitan grandes regiones. Pruébelo en la siguiente pantalla." },
                { t: "Tres grupos, uno cerca de cada esquina.", why: "El punto nunca se sitúa cerca de una esquina: cada movimiento es hacia una esquina aleatoria." },
                { t: "un circulo", why: "¡Pruébalo en la siguiente pantalla!" },
              ],
              explain: r`Los movimientos aleatorios dibujan un triángulo de Sierpinski perfecto. Michael Barnsley popularizó este "juego del caos" en 1988. Vea cómo sucede a continuación.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Juega el juego del caos",
              body: r`Cada punto es un movimiento del juego. Añade más movimientos.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.05, xmax: 1.05, ymin: -0.6, ymax: 1.08, grid: false, axes: false, maxWidth: 440,
                params: { N: { min: 100, max: 20000, step: 100, value: 1000, label: "se mueve", color: 'violet' } },
                extra: ({ plot, p, s }) => {
                  const { d, V } = chaosPath(plot, 3, 0.5, p.N);
                  return [s('path', { d, stroke: 'var(--violet)', 'stroke-width': 1.6, 'stroke-linecap': 'round' }), ...V.map(([x, y]) => s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 5, class: 'fl-coral' }))];
                },
                readout: (p) => `movimientos ${p.N.toLocaleString()}`,
              },
              after: r`La aleatoriedad decide el **orden** en el que aparecen los puntos, pero no la imagen final. Ese es siempre el mismo triángulo de Sierpinski.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué los agujeros?",
              prompt: "¿Por qué el punto nunca aterriza en el gran triángulo vacío del medio (después de los primeros movimientos)?",
              choices: [
                { t: "Reducir a la mitad la distancia hasta una esquina siempre termina en el triángulo de la mitad del tamaño de esa esquina, nunca en el medio.", ok: true },
                { t: "Aterriza allí, pero rara vez.", why: "Una vez que el punto está en el triángulo, un movimiento a mitad de camino hacia una esquina siempre aterriza en el triángulo de tamaño medio en esa esquina. Nunca se llega al medio." },
                { t: "Los números aleatorios lo evitan.", why: "Cada rincón se elige de forma justa. La geometría de la reducción a la mitad es lo que evita el medio." },
              ],
              explain: r`Moverse hasta la mitad de la esquina A reduce todo el triángulo en $\frac12$ hacia A, hasta el triángulo de la esquina en A. Entonces, cada movimiento aterriza en uno de los tres triángulos de las esquinas, nunca en el del medio. Aplicar el mismo argumento a los triángulos más pequeños explica cada agujero, en cada escala.`,
            },
            {
              type: 'interactive',
              title: "Otras formas",
              body: r`Ahora elija el número de esquinas y el **factor de reducción** (cuánta distancia a la esquina elegida queda después de un movimiento: $0.5$ significa la mitad del camino). Haz un patrón de **cinco copias separadas** alrededor de un pentágono, con espacios claros entre ellas.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.1, xmax: 1.1, ymin: -1.1, ymax: 1.1, grid: false, axes: false, maxWidth: 440,
                params: {
                  n: { min: 3, max: 6, step: 1, value: 4, label: "esquinas", color: 'blue' },
                  sc: { min: 0.3, max: 0.7, step: 0.01, value: 0.5, label: "factor de contracción", color: 'coral' },
                },
                extra: ({ plot, p, s }) => {
                  const { d, V } = chaosPath(plot, p.n, p.sc, 15000);
                  return [s('path', { d, stroke: 'var(--blue)', 'stroke-width': 1.4, 'stroke-linecap': 'round' }), ...V.map(([x, y]) => s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 5, class: 'fl-coral' }))];
                },
                readout: (p) => `Esquinas ${p.n}, factor de contracción ${p.sc.toFixed(2)}`,
                goal: (p) => p.n === 5 && p.sc <= 0.4,
                hint: "Elige 5 esquinas, luego reduzca el factor de reducción hasta que las cinco copias dejen de superponerse.",
                solution: { n: 5, sc: 0.38 },
              },
              explain: r`Con 5 esquinas y un factor de contracción de aproximadamente $0.38$ o menos, las cinco copias se separan en un fractal pentagonal de encaje. El valor $0.382 = 1/\varphi^2$ (con $\varphi$ la proporción áurea) hace que las copias vecinas apenas se toquen. Los factores más grandes hacen que las copias se superpongan y se desdibujen.`,
            },
            {
              type: 'mcq',
              title: "Cuatro esquinas, a mitad de camino",
              prompt: "¿Qué produce el juego del caos con 4 esquinas (un cuadrado) y un factor de contracción de exactamente 0,5?",
              choices: [
                { t: "Los puntos llenan todo el cuadrado de manera uniforme.", ok: true },
                { t: "Una versión cuadrada del triángulo de Sierpinski, con agujeros.", why: "Cuatro cuadrados de tamaño medio encajan exactamente en el cuadrado grande, sin dejar ningún agujero para repetir." },
                { t: "Cuatro puntos en las esquinas", why: "El punto sigue moviéndose; nunca se pega a una esquina." },
              ],
              explain: r`Cuatro copias de tamaño medio de un mosaico cuadrado encajan perfectamente sin espacios, por lo que nunca falta nada: los puntos llenan el cuadrado, con dimensión $\frac{\log 4}{\log 2} = 2$. Un fractal necesita que las copias dejen espacios (o se superpongan de una manera especial).`,
            },
            {
              type: 'explain',
              title: "Helecho de Barnsley",
              body: r`El juego del caos puede utilizar cualquier movimiento de reducción, no sólo "hacia una esquina". Barnsley descubrió que **cuatro** movimientos simples (cada uno de los cuales es estirar, encoger, rotar y desplazar), elegidos al azar con probabilidades del 85%, 7%, 7% y 1%, dibujan un helecho sorprendentemente realista.

Este es un **sistema de funciones iteradas**. Cada movimiento asigna todo el helecho a una parte de sí mismo: uno a todo lo que está encima del par de hojas más bajo, dos a esas hojas y uno lo aplasta contra el tallo. En la década de 1990, esta idea impulsó la "compresión de imágenes fractales", que almacenaba imágenes como un puñado de movimientos.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un fractal pentagonal",
              prompt: r`El patrón de cinco esquinas con factor de contracción $0.382$ está formado por 5 copias de sí mismo, cada una escalada por $0.382$. ¿Cuál es su dimensión? (2 decimales.)`,
              hint: r`Utiliza $D = \frac{\log N}{\log s}$ con copias de $N = 5$. Reducir por $0.382$ significa que el factor de escala es $s = \frac{1}{0.382} \approx 2.618$.`,
              answer: Math.log(5) / Math.log(1 / 0.382),
              tol: 0.01,
              wrong: [{ v: Math.log(0.382) / Math.log(5), tol: 0.01, why: r`Utiliza $D = \frac{\log N}{\log s}$ con copias $N = 5$ y factor de escala $s = \frac{1}{0.382}$.` }, { v: 5 * 0.382, tol: 0.01, why: "La dimensión utiliza logaritmos: log 5 ÷ log(1/0,382)." }],
              explain: r`$D = \frac{\log 5}{\log (1/0.382)} = \frac{\log 5}{\log 2.618} \approx 1.67$. Ocupa un poco más espacio que el triángulo de Sierpinski (1,585), como se esperaría de 5 copias, cada una de las cuales es un poco más pequeña que la mitad del tamaño.`,
            },
          ],
          recap: [
            "El juego del caos: salta parte del camino hasta una esquina aleatoria, una y otra vez.",
            "Orden aleatorio, pero siempre el mismo fractal final (Sierpinski por 3 esquinas, a mitad de camino).",
            "Las copias deben dejar espacios: 4 esquinas a la mitad llenan el cuadrado.",
            "Los sistemas de funciones iterados dibujan helechos y otras formas naturales.",
          ],
        },
        {
          id: 'julia',
          title: "Conjuntos julia",
          summary: "La familia del conjunto Mandelbrot",
          icon: 'eye',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "El caso más simple",
              body: r`En lugar de comenzar en $0$ y variar $c$, arregle $c$ y varíe el **punto de partida** $z$. Con $c = 0$, la regla es solo $z \to z^2$: comenzar en $0.9$ da $0.81, 0.66, 0.43, \ldots$ (reduciéndose a 0), mientras que $1.1$ da $1.21, 1.46, 2.14, \ldots$ (escapar).`,
              prompt: r`Para $z \to z^2$, los puntos de partida que permanecen delimitados forman un disco. ¿Cuál es su radio?`,
              answer: 1,
              wrong: [{ v: 2, why: r`Cuadrar un número mayor que 1 lo hace más grande, por lo que se escapan los puntos de partida con $|z| > 1$.` }],
              hint: r`Cuadrar un número menor que 1 lo hace más pequeño ($0.5^2 = 0.25$); elevar al cuadrado uno mayor que 1 lo hace más grande ($2^2 = 4$). ¿Dónde está el límite?`,
              explain: r`Los puntos con $|z| < 1$ se reducen hacia 0, los puntos con $|z| > 1$ escapan y los puntos con $|z| = 1$ permanecen en el círculo unitario para siempre. Ese círculo es el **conjunto de Julia** de $z^2$: el límite entre quedarse y escapar. Para otros valores de $c$ el límite se convierte en un fractal.`,
            },
            {
              type: 'interactive',
              title: "Elige tu c",
              body: r`Cada punto $c$ tiene su propio conjunto Julia. Elige $c$ en el pequeño mapa del conjunto de Mandelbrot y observe cómo cambia el conjunto de Julia. Los puntos negros permanecen acotados para siempre. Encuentra un $c$ cuyo conjunto de Julia se hace añicos **polvo**.`,
              widget: { kind: 'julia', c: [-0.123, 0.745], goal: "polvo", solution: [0.4, 0.4] },
              hint: "Prueba los puntos justo fuera de la región negra del mapa.",
              explain: r`Para $c$ dentro del conjunto de Mandelbrot, el conjunto de Julia es una pieza conectada; para $c$ afuera se rompe en infinitas motas, un "polvo de Cantor". El conjunto de Mandelbrot es exactamente un mapa del cual los conjuntos de Julia se mantienen unidos. Cerca de su límite, los conjuntos de Julia se parecen a la parte cercana del propio conjunto de Mandelbrot.`,
            },
            {
              type: 'mcq',
              title: "Un diccionario",
              prompt: "¿Qué afirmación vincula el conjunto de Mandelbrot con los conjuntos de Julia?",
              choices: [
                { t: "c está en el conjunto de Mandelbrot exactamente cuando el conjunto de Julia de z² + c está conectado", ok: true },
                { t: "El conjunto de Mandelbrot es el conjunto de Julia para c = 0", why: "El conjunto de Julia para c = 0 es simplemente un círculo. El conjunto de Mandelbrot vive en el espacio de los valores c, no en los valores z." },
                { t: "No están relacionados: uno varía c, el otro z", why: "Están profundamente relacionados. Probar si 0 permanece acotado decide si el conjunto de Julia está conexo." },
              ],
              hint: "Piensa en la última tarea. ¿En qué parte del mapa de Mandelbrot tuviste que poner c para obtener polvo: dentro del conjunto negro o fuera de él? ¿Cómo se veían los decorados de Julia cuando c estaba dentro?",
              explain: r`Pierre Fatou y Gaston Julia demostraron alrededor de 1919 que el conjunto de Julia de $z^2 + c$ está conexo exactamente cuando la órbita de $0$ permanece acotada, que es la definición del conjunto de Mandelbrot. Lo resolvieron a mano, sesenta años antes de que las computadoras pudieran hacer los dibujos.`,
            },
            {
              type: 'explain',
              title: "Una galeria",
              body: r`Algunos conjuntos de Julia tienen apodos:

- $c = -1$: la **basílica**, una cadena infinita de burbujas (ciclo de puntos $0 \to -1 \to 0$).
- $c = -0.123 + 0.745i$: **Conejo de Douady**, con burbujas de tres orejas (de 3 ciclos).
- $c = i$: una **dendrita**, todas las ramas y sin ningún interior.
- $c = 0.25$, en la cúspide del conjunto de Mandelbrot: la **coliflor**.

Gastón Julia resultó gravemente herido en la Primera Guerra Mundial y escribió gran parte de su obra premiada mientras se recuperaba. El interés se desvaneció hasta que las imágenes por computadora de Mandelbrot lo revivieron alrededor de 1980.`,
            },
            {
              type: 'numeric',
              title: "Un ciclo corto",
              prompt: r`Para $z \to z^2 - 1$, comience en $z = 0$: obtendrá $0, -1, 0, -1, \dots$ ¿Cuál es el período de este ciclo?`,
              answer: 2,
              explain: r`$0 \to -1 \to 0$: período 2. Debido a que el punto crítico 0 permanece acotado, el conjunto de Julia de $z^2 - 1$ es conexo (es la "basílica") y $c = -1$ se encuentra en el conjunto de Mandelbrot.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El intervalo",
              body: r`Para $c = -2$ la regla es $z \to z^2 - 2$.`,
              prompt: r`¿El punto de partida real $z = 1.5$ permanece acotado?`,
              choices: [
                { t: r`Sí: para cualquier $x$ entre $-2$ y $2$, $x^2 - 2$ vuelve a estar entre $-2$ y $2$`, ok: true },
                { t: r`No: se escapa después de unos pocos pasos.`, why: r`$1.5 \to 0.25 \to -1.94 \to 1.75 \to 1.08 \to \ldots$: rebota dentro de $[-2, 2]$ para siempre.` },
                { t: "Depende del redondeo", why: "Matemáticamente permanece en [−2, 2] para siempre: si −2 ≤ x ≤ 2 entonces 0 ≤ x² ≤ 4, entonces −2 ≤ x² − 2 ≤ 2." },
              ],
              explain: r`Si $-2 \le x \le 2$ entonces $0 \le x^2 \le 4$, entonces $-2 \le x^2 - 2 \le 2$: el intervalo se asigna a sí mismo y nada en él se escapa. De hecho, todo el conjunto de Julia de $z^2 - 2$ es exactamente este intervalo, el conjunto de Julia conectado más delgado posible. ($c = -2$ es el extremo izquierdo del conjunto de Mandelbrot). Los valores rebotan caóticamente, al igual que el mapa logístico en $r = 4$, que es el mismo mapa disfrazado.`,
            },
          ],
          recap: [
            r`Corrija $c$, varíe el punto de partida: el conjunto de Julia es el límite entre los puntos acotados y de escape.`,
            "c en el conjunto de Mandelbrot ⇔ su conjunto de Julia es conexo; afuera es polvo.",
            r`$z^2$ da un círculo, $z^2 - 2$ un intervalo y otros valores de $c$ dan fractales.`,
          ],
        },
      ],
    },
  ],
};
