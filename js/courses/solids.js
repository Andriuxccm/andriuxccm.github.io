import { fix } from '../lib/svg.js';
const r = String.raw;
const PHI = (1 + Math.sqrt(5)) / 2;

// Platonic solids: vertices and edges (edges computed as pairs at minimum distance)
function solid(name) {
  let V;
  if (name === 'tetrahedron') V = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]];
  if (name === 'cube') { V = []; for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) V.push([x, y, z]); }
  if (name === 'octahedron') V = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map((p) => p.map((c) => c * 1.4));
  if (name === 'icosahedron') { V = []; for (const a of [-1, 1]) for (const b of [-PHI, PHI]) V.push([0, a, b], [a, b, 0], [b, 0, a]); V = V.map((p) => p.map((c) => c * 0.8)); }
  if (name === 'dodecahedron') {
    V = [];
    for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) V.push([x, y, z]);
    for (const a of [-1, 1]) for (const b of [-1, 1]) V.push([0, a / PHI, b * PHI], [a / PHI, b * PHI, 0], [b * PHI, 0, a / PHI]);
    V = V.map((p) => p.map((c) => c * 0.85));
  }
  let min = Infinity;
  const d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  for (let i = 0; i < V.length; i++) for (let j = i + 1; j < V.length; j++) min = Math.min(min, d(V[i], V[j]));
  const E = [];
  for (let i = 0; i < V.length; i++) for (let j = i + 1; j < V.length; j++) if (Math.abs(d(V[i], V[j]) - min) < 1e-6) E.push([i, j]);
  return { V, E };
}
const NAMES = ['tetrahedron', 'cube', 'octahedron', 'dodecahedron', 'icosahedron'];
export const SOLIDS = NAMES.map(solid);
const FACES = { tetrahedron: 4, cube: 6, octahedron: 8, dodecahedron: 12, icosahedron: 20 };

const NOMBRES = ['tetraedro', 'cubo', 'octaedro', 'dodecaedro', 'icosaedro'];

// fixed oblique view: rotate about the vertical axis by a, then tilt by b
const view = (a, b) => ([x, y, z]) => {
  const x1 = x * Math.cos(a) - y * Math.sin(a), y1 = x * Math.sin(a) + y * Math.cos(a);
  return [x1, z * Math.cos(b) + y1 * Math.sin(b), z * Math.sin(b) - y1 * Math.cos(b)];
};
const CUBE_V = [];
for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) CUBE_V.push([x, y, z]);
const CUBE_E = [];
for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) if (CUBE_V[i].filter((c, k) => c !== CUBE_V[j][k]).length === 1) CUBE_E.push([i, j]);
// plane n·x = d through the cube [-1,1]^3: the cross-section polygon, in order
function cubeSlice(th, ph, d) {
  const t = (th * Math.PI) / 180, f = (ph * Math.PI) / 180;
  const n = [Math.sin(t) * Math.cos(f), Math.sin(t) * Math.sin(f), Math.cos(t)];
  const dot = (p) => p[0] * n[0] + p[1] * n[1] + p[2] * n[2];
  const pts = [];
  for (const [i, j] of CUBE_E) {
    const A = CUBE_V[i], B = CUBE_V[j], da = dot(A) - d, db = dot(B) - d;
    if ((da < 0 && db < 0) || (da > 0 && db > 0) || da === db) continue;
    const u = da / (da - db), P = A.map((c, k) => c + u * (B[k] - c));
    if (!pts.some((q) => Math.hypot(q[0] - P[0], q[1] - P[1], q[2] - P[2]) < 1e-6)) pts.push(P);
  }
  if (pts.length < 3) return { n, pts: [] };
  const c = [0, 1, 2].map((k) => pts.reduce((a, p) => a + p[k], 0) / pts.length);
  const e1 = Math.abs(n[2]) < 0.9 ? [n[1], -n[0], 0] : [0, n[2], -n[1]];
  const L = Math.hypot(...e1), u1 = e1.map((v) => v / L);
  const u2 = [n[1] * u1[2] - n[2] * u1[1], n[2] * u1[0] - n[0] * u1[2], n[0] * u1[1] - n[1] * u1[0]];
  const ang = (p) => { const w = p.map((v, k) => v - c[k]); return Math.atan2(w[0] * u2[0] + w[1] * u2[1] + w[2] * u2[2], w[0] * u1[0] + w[1] * u1[1] + w[2] * u1[2]); };
  pts.sort((a, b) => ang(a) - ang(b));
  return { n, pts };
}
const POLY = ['', '', '', "triangulo", "cuadrilátero", "pentágono", 'hexagon'];
// faces of a cube net folding up by angle al (radians); each face is 4 corners
function netFaces(al) {
  const c = Math.cos(al), s = Math.sin(al), c2 = Math.cos(2 * al), s2 = Math.sin(2 * al);
  const sq = (f) => [[0, -1], [2, -1], [2, 1], [0, 1]].map(([u, v]) => f(u, v));
  return [
    { cls: 'blue', pts: sq((u, v) => [u - 1, v, 0]) },
    { cls: 'coral', pts: sq((u, v) => [1 + u * c, v, u * s]) },
    { cls: 'teal', pts: sq((u, v) => [-1 - u * c, v, u * s]) },
    { cls: 'amber', pts: sq((u, v) => [v, -1 - u * c, u * s]) },
    { cls: 'violet', pts: sq((u, v) => [v, 1 + u * c, u * s]) },
    { cls: 'pink', pts: sq((u, v) => [v, 1 + 2 * c + u * c2, 2 * s + u * s2]) },
  ];
}
// truncated cube: cut each corner a fraction t (0..1) of the way to the edge midpoints
function truncCube(t) {
  const V = [], E = [];
  if (t === 0) return { V: CUBE_V, E: CUBE_E, F: 6 };
  const key = (p) => p.map((v) => v.toFixed(4)).join();
  const idx = new Map();
  const add = (p) => { const k = key(p); if (!idx.has(k)) { idx.set(k, V.length); V.push(p); } return idx.get(k); };
  for (const [i, j] of CUBE_E) {
    const A = CUBE_V[i], B = CUBE_V[j];
    const a = add(A.map((c, k) => c + (t / 2) * (B[k] - c))), b = add(B.map((c, k) => c + (t / 2) * (A[k] - c)));
    if (a !== b) E.push([a, b]);
  }
  // triangle edges at each corner
  CUBE_V.forEach((A, i) => {
    const nb = CUBE_E.filter((e) => e.includes(i)).map(([p, q]) => (p === i ? q : p));
    const pts = nb.map((j) => add(A.map((c, k) => c + (t / 2) * (CUBE_V[j][k] - c))));
    for (let x = 0; x < 3; x++) for (let y = x + 1; y < 3; y++) if (!E.some(([p, q]) => (p === pts[x] && q === pts[y]) || (p === pts[y] && q === pts[x]))) E.push([pts[x], pts[y]]);
  });
  return { V, E, F: 14 };
}

const V0 = view(0.55, 0.42);
// draw a cube's edges, dashing the three hidden ones (those at the farthest corner)
function cubeEdges(plot, s, P) {
  const far = P.reduce((m, p, i) => (p[2] < P[m][2] ? i : m), 0);
  return CUBE_E.map(([i, j]) => s('line', { x1: plot.X(P[i][0]), y1: plot.Y(P[i][1]), x2: plot.X(P[j][0]), y2: plot.Y(P[j][1]), stroke: 'var(--ink)', 'stroke-width': i === far || j === far ? 1.5 : 2.5, 'stroke-dasharray': i === far || j === far ? '5 5' : null, opacity: i === far || j === far ? 0.5 : 1 }));
}

// squares (column, row) of four candidate cube nets
const NETS = [
  [[0, 0], [1, 0], [2, 0], [3, 0], [1, 1], [2, 1]],
  [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]],
  [[0, 2], [1, 2], [1, 1], [2, 1], [2, 0], [3, 0]],
  [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [2, 0]],
];

// n-cube drawn by projecting each vertex (a string of n bits) onto n directions spread over half a turn
const nCube = (n) => { const V = [], E = []; for (let m = 0; m < 2 ** n; m++) { let x = 0, y = 0; for (let k = 0; k < n; k++) if ((m >> k) & 1) { x += Math.cos((Math.PI * k) / n + 0.3); y += Math.sin((Math.PI * k) / n + 0.3); } V.push([x, y]); for (let k = 0; k < n; k++) if (!((m >> k) & 1)) E.push([m, m | (1 << k)]); } return { V, E }; };
// tesseract (±1 in four coordinates) rotated by angle a in the x–w plane, then shown in perspective
const tesseract = (a) => { const V = [], E = []; for (let m = 0; m < 16; m++) { const p = [0, 1, 2, 3].map((k) => ((m >> k) & 1 ? 1 : -1)); const x = p[0] * Math.cos(a) - p[3] * Math.sin(a), w = p[0] * Math.sin(a) + p[3] * Math.cos(a), f = 2.2 / (3.2 - w); let X = x * f, Y = p[1] * f, Z = p[2] * f; const c = Math.cos(0.6), s = Math.sin(0.6); [X, Z] = [X * c - Z * s, X * s + Z * c]; const c2 = Math.cos(0.35), s2 = Math.sin(0.35); [Y, Z] = [Y * c2 - Z * s2, Y * s2 + Z * c2]; V.push([X, Y, w]); for (let k = 0; k < 4; k++) if (!((m >> k) & 1)) E.push([m, m | (1 << k)]); } return { V, E }; };

export default {
  id: 'solids',
  subject: 'math',
  title: "Cuerpos geométricos",
  level: "Intermedio",
  cover: 'solids',
  tagline: "Sólidos platónicos, fórmula de Euler, volúmenes, secciones y redes.",
  description: r`Entra en tres dimensiones. Conozca los cinco sólidos platónicos perfectos, descubra la sorprendente fórmula de Euler que une vértices, aristas y caras, aprenda por qué un cono contiene exactamente un tercio de un cilindro y una esfera dos tercios, corte un cubo en hexágonos, despliegue sólidos para encontrar los caminos más cortos, apile esferas lo más apretadas posible y entre en la cuarta dimensión.`,
  prereq: "Geometría: demostraciones visuales",
  chapters: [
    {
      title: "Poliedros",
      summary: "Sólidos de caras planas.",
      lessons: [
        {
          id: 'platonic',
          title: "Sólidos platónicos",
          summary: "Las cinco formas perfectas",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Los cinco sólidos",
              body: r`Elige un sólido y observe cómo gira.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.4, xmax: 2.4, ymin: -2.1, ymax: 2.1, grid: false, axes: false, maxWidth: 460,
                animate: { param: 't', speed: 1, autoplay: true },
                params: { k: { min: 0, max: 4, step: 1, value: 1, label: "sólido", color: 'violet', format: (v) => NOMBRES[v] } },
                extra: ({ plot, p, s }) => {
                  const { V, E } = SOLIDS[p.k];
                  const a = p.t * 0.6, b = 0.5 + 0.3 * Math.sin(p.t * 0.3);
                  const P = V.map(([x, y, z]) => {
                    const x1 = x * Math.cos(a) + z * Math.sin(a), z1 = -x * Math.sin(a) + z * Math.cos(a);
                    const y2 = y * Math.cos(b) - z1 * Math.sin(b), z2 = y * Math.sin(b) + z1 * Math.cos(b);
                    return [x1, y2, z2];
                  });
                  const els = E.map(([i, j]) => {
                    const depth = (P[i][2] + P[j][2]) / 2;
                    return s('line', { x1: plot.X(P[i][0]), y1: plot.Y(P[i][1]), x2: plot.X(P[j][0]), y2: plot.Y(P[j][1]), stroke: 'var(--violet)', 'stroke-width': depth > 0 ? 3.5 : 1.5, opacity: depth > 0 ? 1 : 0.35, 'stroke-linecap': 'round' });
                  });
                  P.forEach(([x, y, z]) => els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: z > 0 ? 4 : 2.5, class: 'fl-violet', opacity: z > 0 ? 1 : 0.4 })));
                  return els;
                },
                readout: (p) => { const { V, E } = SOLIDS[p.k]; const F = FACES[NAMES[p.k]]; return r`${NOMBRES[p.k]}: $V = ${V.length}$, $E = ${E.length}$, $F = ${F}$`; },
              },
            },
            {
              type: 'mcq',
              title: "Dados perfectos",
              prompt: "Un dado \"justo\" tiene caras regulares idénticas, con el mismo número en cada esquina. ¿Cuál de estos números de caras es posible para tal dado?",
              cols: 2,
              choices: [
                { t: '20', ok: true },
                { t: '10', why: "Existe un dado de 10 caras, pero sus caras no son polígonos regulares. Sólo existen 5 sólidos perfectamente regulares: 4, 6, 8, 12 y 20 caras." },
                { t: '7', why: "No existe un sólido perfectamente regular con 7 caras." },
                { t: '16', why: "No existe un sólido perfectamente regular con 16 caras." },
              ],
              explain: r`Sólo cinco sólidos convexos tienen caras poligonales regulares idénticas con el mismo número de confluencias en cada esquina: los **sólidos platónicos**, con 4, 6, 8, 12 y 20 caras. Los jugadores de mesa los conocen a todos como dados.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué sólo cinco?",
              prompt: "¿Por qué no pueden encontrarse seis o más triángulos equiláteros en una esquina de un sólido convexo?",
              choices: [
                { t: "Los ángulos de seis triángulos suman 360°, por lo que quedan planos y no se pueden doblar en una esquina.", ok: true },
                { t: "Los triángulos serían demasiado pequeños.", why: "El tamaño no importa. Los ángulos a la vuelta de la esquina sí lo hacen." },
                { t: "Pueden: eso hace que otro sea sólido", why: r`$6 \times 60° = 360°$ crea un mosaico plano, no una esquina. Una esquina necesita menos de 360°.` },
              ],
              explain: r`Para doblarlo en una esquina, los ángulos de la cara que se encuentran allí deben sumar **menos de 360°**. Triángulos (60°): Se pueden juntar 3, 4 o 5, dando el tetraedro, el octaedro y el icosaedro. Cuadrados (90°): sólo 3, dando el cubo. Pentágonos (108°): sólo 3, dando el dodecaedro. Hexágonos (120°): $3 \times 120° = 360°$ ya es plano. Entonces hay exactamente cinco.`,
            },
            {
              type: 'mcq',
              title: "Sólidos duales",
              prompt: "Coloca un punto en el centro de cada cara de un cubo y une los puntos de las caras vecinas. ¿Qué sólido forman los puntos y las líneas?",
              cols: 2,
              choices: [
                { t: "Un octaedro", ok: true },
                { t: "un cubo mas pequeño", why: "Un cubo tiene 6 caras, por lo que obtienes 6 puntos, pero un cubo tiene 8 esquinas." },
                { t: "Un tetraedro", why: "Un cubo tiene 6 caras, por lo que hay 6 puntos. Un tetraedro tiene sólo 4 vértices." },
                { t: "Un icosaedro", why: "Un icosaedro tiene 12 vértices, pero un cubo sólo tiene 6 puntos." },
              ],
              explain: r`6 puntos, cada uno unido a 4 vecinos: un octaedro (6 vértices, 8 caras), el **dual** del cubo (8 vértices, 6 caras). Los duales intercambian el número de vértices y caras y mantienen las aristas. El dodecaedro y el icosaedro también son duales, y el tetraedro es su propio dual. Por eso la tabla de sólidos platónicos tiene esas filas en forma de imagen especular.`,
            },
            {
              type: 'numeric',
              title: "Ángulos faltantes",
              body: r`En cada esquina de un cubo se encuentran tres ángulos de 90°, lo que suma 270°. El **defecto de ángulo** es lo que le falta a un plano de 360°: aquí 90°. Sumando los defectos de las 8 esquinas da $8 \times 90° = 720°$.`,
              prompt: "Tres pentágonos regulares (ángulos de 108°) se encuentran en cada una de las 20 esquinas de un dodecaedro. ¿Cuál es el defecto del ángulo total?",
              unit: '°',
              answer: 720,
              wrong: [{ v: 36, why: "Ese es el defecto en una esquina. Suma las 20 esquinas." }, { v: 6480, why: r`Ese es el total de los ángulos de la cara, $20 \times 324°$. El defecto es lo que falta: $360° - 324°$ en cada esquina.` }],
              explain: r`A cada esquina le falta $360° - 3 \times 108° = 36°$ y nuevamente $20 \times 36° = 720°$. **Descartes** descubrió que todo poliedro convexo tiene un defecto total exactamente $720°$, dos vueltas completas. Es la fórmula de Euler disfrazada: el tetraedro ($4 \times 180°$), el octaedro ($6 \times 120°$) y el icosaedro ($12 \times 60°$) también dan 720°.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Contando bordes",
              prompt: "Un icosaedro tiene 20 caras triangulares. ¿Cuántas aristas tiene? (Pista: cada arista es compartida por 2 caras).",
              answer: 30,
              wrong: [{ v: 60, why: r`$20 \times 3 = 60$ cuenta cada arista dos veces, una por cada cara que la comparte.` }],
              explain: r`$20$ enfrenta los bordes $\times 3$ cada $= 60$, pero cada borde pertenece a 2 caras, por lo que hay bordes $60 / 2 = 30$.`,
            },
          ],
          recap: [
            "Hay exactamente cinco sólidos platónicos: 4, 6, 8, 12 y 20 caras.",
            "Los ángulos en una esquina deben sumar menos de 360°, lo que limita las posibilidades.",
            "Cuenta los bordes contando los bordes de las caras y dividiéndolos por la mitad.",
          ],
        },
        {
          id: 'euler-formula',
          title: "Fórmula de Euler",
          summary: 'V − E + F = 2',
          icon: 'sigma',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Los números de un cubo",
              prompt: "Un cubo tiene 8 vértices, 12 aristas y 6 caras. ¿Qué es V − E + F?",
              answer: 2,
              wrong: [{ v: 26, why: "Resta las aristas: 8 − 12 + 6." }],
              explain: r`$8 - 12 + 6 = 2$. Prueba los otros sólidos de la lección anterior. ¡Siempre obtienes 2!`,
            },
            {
              type: 'explain',
              title: "Fórmula del poliedro de Euler",
              body: r`::: key
Para cualquier poliedro convexo (sin agujeros): $V - E + F = 2$.
:::

| Sólido | V | E | F | V − E + F |
|---|---|---|---|---|
| tetraedro | 4 | 6 | 4 | 2 |
| cubo | 8 | 12 | 6 | 2 |
| Octaedro | 6 | 12 | 8 | 2 |
| dodecaedro | 20 | 30 | 12 | 2 |
| icosaedro | 12 | 30 | 20 | 2 |

Euler se dio cuenta de esto en 1750. Esto es válido para **todos** poliedros convexos: un prisma, una pirámide e incluso un balón de fútbol (12 pentágonos y 20 hexágonos).`,
            },
            {
              type: 'numeric',
              title: "Balón de fútbol",
              prompt: "Un balón de fútbol clásico tiene 12 pentágonos y 20 hexágonos (32 caras) y 90 aristas. ¿Cuántos vértices tiene?",
              answer: 60,
              wrong: [{ v: 56, why: r`$V = 2 + E - F = 2 + 90 - 32$.` }, { v: 124, why: "Utiliza V − E + F = 2, lo que da V = 2 + E − F." }],
              explain: r`$V = 2 + E - F = 2 + 90 - 32 = 60$. (La molécula de carbono C₆₀, una "buckybola", tiene exactamente esta forma, con 60 átomos de carbono).`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Cortar esquinas",
              body: r`Corta las esquinas de un cubo. Cada corte añade una cara triangular y convierte las caras cuadradas en octágonos, que se reducen a cuadrados más pequeños, inclinados a 45°, cuando los cortes se encuentran. Mira los recuentos.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.1, xmax: 2.1, ymin: -1.9, ymax: 1.9, grid: false, axes: false, maxWidth: 440,
                animate: { param: 't', speed: 1, autoplay: true },
                params: { cut: { min: 0, max: 1, step: 0.05, value: 0.4, label: "profundidad de corte", color: 'teal' } },
                extra: ({ plot, p, s }) => {
                  const { V, E } = truncCube(p.cut);
                  const P = V.map(view(p.t * 0.5, 0.45));
                  const els = E.map(([i, j]) => {
                    const front = P[i][2] + P[j][2] > 0;
                    return s('line', { x1: plot.X(P[i][0]), y1: plot.Y(P[i][1]), x2: plot.X(P[j][0]), y2: plot.Y(P[j][1]), stroke: 'var(--teal)', 'stroke-width': front ? 3.5 : 1.5, opacity: front ? 1 : 0.35, 'stroke-linecap': 'round' });
                  });
                  P.forEach(([x, y, z]) => els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: z > 0 ? 4 : 2.5, class: 'fl-teal', opacity: z > 0 ? 1 : 0.4 })));
                  return els;
                },
                readout: (p) => { const { V, E, F } = truncCube(p.cut); return r`$V = ${V.length}$, $E = ${E.length}$, $F = ${F}$, entonces $V - E + F = ${V.length - E.length + F}$`; },
              },
              after: r`Cada corte reemplaza 1 vértice por 3 y agrega 3 aristas y 1 cara: $+2 - 3 + 1 = 0$, por lo que $V - E + F$ no puede cambiar. En toda su profundidad, los cortes se encuentran y el cubo se convierte en un **cuboctaedro**, con 12 vértices, 24 aristas y 14 caras.`,
            },
            {
              type: 'numeric',
              title: "De dónde vienen los balones de fútbol",
              prompt: "Un icosaedro tiene 20 caras triangulares y 5 se juntan en cada una de sus 12 esquinas. Corta cada esquina un tercio del camino a lo largo de cada borde: cada corte forma un nuevo pentágono y cada triángulo se convierte en un hexágono. ¿Cuántas caras tiene el nuevo sólido?",
              answer: 32,
              wrong: [{ v: 20, why: "Las 20 caras antiguas sobreviven (como hexágonos), pero cada uno de los 12 cortes añade un pentágono." }, { v: 12, why: "Esos son solo los nuevos pentágonos. Las viejas caras siguen ahí, como hexágonos." }],
              explain: r`$20$ hexágonos $+ 12$ pentágonos $= 32$ caras: el **icosaedro truncado**, el clásico balón de fútbol y la forma de la molécula C₆₀. Es uno de los 13 **sólidos de Arquímedes**, construido a partir de polígonos regulares de más de un tipo con todas las esquinas iguales.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Con un agujero",
              prompt: "Para un poliedro con forma de marco de cuadro (un anillo con un agujero), ¿a cuánto resulta V − E + F?",
              cols: 2,
              choices: [
                { t: '0', ok: true },
                { t: '2', why: "La fórmula cambia para formas con agujeros. Cada hoyo resta 2." },
                { t: '4', why: "Un agujero reduce el valor. No lo plantea." },
              ],
              explain: r`Para una superficie con agujeros $g$, $V - E + F = 2 - 2g$. Un anillo tiene un orificio, por lo que el valor es 0. Este número, la **característica de Euler**, no se puede cambiar estirándolo o doblándolo, lo que lo convierte en una idea fundamental de la **topología**.`,
            },
          ],
          recap: [
            r`Euler: $V - E + F = 2$ para todo poliedro convexo.`,
            "Úselo para encontrar una cuenta faltante (como los vértices de un balón de fútbol).",
            "En cambio, las formas con agujeros dan 2 − 2g, una primera muestra de la topología.",
          ],
        },
      ],
    },
    {
      title: "Volumen",
      summary: "Conos, cilindros y esferas.",
      lessons: [
        {
          id: 'volume',
          title: "Conos, Cilindros, Esferas",
          summary: "El resultado favorito de Arquímedes",
          icon: 'layers',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Cilindro",
              prompt: r`Una lata tiene un radio de 3 cm y una altura de 10 cm. ¿Cuál es su volumen, como múltiplo de π?`,
              unit: r`$\times\,\pi$cm³`,
              answer: 90,
              wrong: [{ v: 30, why: r`$V = \pi r^2 h = \pi \times 9 \times 10$. Recuerda elevar el radio al cuadrado.` }, { v: 60, why: r`Cuadre el radio: $3^2 = 9$, no 6.` }],
              hint: r`Un cilindro es una pila de círculos idénticos, por lo que su volumen es (área del círculo) × (altura) $= \pi r^2 h$.`,
              explain: r`Un cilindro es una pila de círculos: $V = \pi r^2 h = \pi \times 9 \times 10 = 90\pi \approx 283$ cm³.`,
            },
            {
              type: 'explain',
              title: "Un cono es un tercio.",
              body: r`Un cono con la misma base y altura que un cilindro contiene exactamente **un tercio** de lo que contiene:
$$V_\text{cono} = \tfrac13 \pi r^2 h$$
Puedes comprobarlo llenando un cono con agua tres veces hasta llenar el cilindro correspondiente. Lo mismo $\tfrac13$ se aplica a todas las pirámides, en comparación con el prisma que tiene la misma base y altura.`,
            },
            {
              type: 'mcq',
              title: "El principio de Cavalieri",
              body: r`Dos fajos de 20 monedas tienen la misma altura. Uno está limpio y recto, el otro está inclinado y torcido.`,
              prompt: "¿Cómo se comparan sus volúmenes?",
              choices: [
                { t: "son iguales", ok: true },
                { t: "La pila inclinada tiene más volumen.", why: "Parece más grande, pero cada rebanada horizontal (una moneda) tiene exactamente la misma área en ambas pilas." },
                { t: "La pila recta tiene más volumen.", why: "Cada corte horizontal coincide, por lo que los volúmenes también coinciden." },
              ],
              explain: r`**Principio de Cavalieri:** si dos sólidos tienen áreas de sección transversal iguales en cada altura, tienen volúmenes iguales. Inclinar una pila no cambia ningún segmento. (Esta es la versión 3D del truco de deslizamiento de triángulos del curso de Geometría).`,
            },
            {
              type: 'explain',
              title: "La esfera",
              body: r`Arquímedes descubrió que una esfera cabe dentro de un cilindro (con el mismo radio $r$ y altura $2r$) y ocupa exactamente **dos tercios** de su volumen:
$$V_\text{esfera} = \tfrac23 \times \pi r^2 (2r) = \tfrac43 \pi r^3$$
Estaba tan orgulloso de esto que pidió que se tallara en su tumba una esfera dentro de un cilindro. Cicerón informó haber encontrado la tumba, con la talla, unos 140 años después.

Usando el principio de Cavalieri: a cada altura, una porción del hemisferio tiene la misma área que una porción de un cilindro al que se le ha quitado un cono. Entonces hemisferio = cilindro − cono $= \pi r^3 - \tfrac13 \pi r^3 = \tfrac23 \pi r^3$.`,
            },
            { /*anim:solids*/
              type: 'explain',
              kicker: "Explora",
              title: "Los cortes de Arquímedes",
              body: r`Una esfera de radio 1, un cilindro a su alrededor y un cono doble con sus dos puntas en el centro. Deslice un cuchillo horizontal a través de los tres a la altura $z$. A la derecha están las rodajas, vistas desde arriba.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.4, xmax: 5.0, ymin: -1.35, ymax: 1.35, grid: false, axes: false, maxWidth: 600,
                animate: { param: 't', speed: 0.5, max: 2 * Math.PI, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const z = -0.98 * Math.cos(p.t), rs = Math.sqrt(1 - z * z), rc = Math.abs(z), R = (r) => plot.X(r) - plot.X(0), els = [];
                  // side view
                  els.push(s('rect', { x: plot.X(-1), y: plot.Y(1), width: R(2), height: plot.Y(-1) - plot.Y(1), class: 'fl-amber-soft', stroke: 'var(--amber)', 'stroke-width': 2 }));
                  els.push(s('path', { d: `M${plot.X(-1)} ${plot.Y(1)}L${plot.X(1)} ${plot.Y(-1)}M${plot.X(1)} ${plot.Y(1)}L${plot.X(-1)} ${plot.Y(-1)}`, stroke: 'var(--coral)', 'stroke-width': 2 }));
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: R(1), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 2.5 }));
                  els.push(s('line', { x1: plot.X(-1.3), x2: plot.X(1.3), y1: plot.Y(z), y2: plot.Y(z), stroke: 'var(--ink)', 'stroke-width': 2.5 }));
                  // the slices from above
                  const c1 = 2.3, c2 = 4.1, T = (x, y, text, col) => s('text', { x: plot.X(x), y: plot.Y(y), 'text-anchor': 'middle', class: 'halo-text', style: `font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));font-weight:700;fill:var(--${col})`, text });
                  els.push(s('circle', { cx: plot.X(c1), cy: plot.Y(0), r: R(0.8 * rs), class: 'fl-blue', opacity: 0.7 }));
                  els.push(s('circle', { cx: plot.X(c1), cy: plot.Y(0), r: R(0.8), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }));
                  els.push(T(c1, -1.1, "esfera", 'blue'));
                  els.push(s('circle', { cx: plot.X(c2), cy: plot.Y(0), r: R(0.8), class: 'fl-amber', opacity: 0.6 }));
                  els.push(s('circle', { cx: plot.X(c2), cy: plot.Y(0), r: R(0.8 * rc), class: 'fl-coral', opacity: 0.85 }));
                  els.push(T(c2, -1.1, "cilindro (cono en el interior)", 'amber'));
                  return els;
                },
                readout: (p) => { const z = -0.98 * Math.cos(p.t); return `$z = ${fix(z, 2)}$ · {blue:esfera} **${fix(Math.PI * (1 - z * z), 2)}** + {coral:cono} **${fix(Math.PI * z * z, 2)}** = {amber:cilindro} **3.14**`; },
              },
              after: r`A cada altura, el corte de la esfera (radio $\sqrt{1 - z^2}$) más el corte del cono (radio $|z|$) tienen área $\pi(1 - z^2) + \pi z^2 = \pi$: exactamente el corte del cilindro. Apila todas las rodajas y los volúmenes también deben coincidir: esfera + doble cono = cilindro. El cilindro es $2\pi$ y el doble cono es un tercio del mismo, $\frac{2\pi}{3}$, por lo que la esfera es $2\pi - \frac{2\pi}{3} = \frac43\pi$. Este era el argumento del propio Arquímedes (con una balanza en lugar de rodajas), y una esfera dentro de un cilindro es la figura que quería en su tumba.`,
            },
            {
              type: 'numeric',
              title: "Volumen de bola",
              prompt: "¿Cuál es el volumen de una pelota de 3 cm de radio, como múltiplo de π?",
              unit: r`$\times\,\pi$cm³`,
              answer: 36,
              wrong: [{ v: 27, why: r`No te olvides del $\tfrac43$: $\tfrac43 \times 27$.` }, { v: 12, why: r`Eleve el radio al cubo: $3^3 = 27$, luego multiplíquelo por $\tfrac43$.` }],
              explain: r`$\tfrac43 \pi \times 3^3 = \tfrac43 \times 27\pi = 36\pi \approx 113$cm³.`,
            },
            {
              type: 'interactive',
              title: "El favorito de Arquímedes",
              body: r`Una esfera de radio 1 encaja perfectamente en un cilindro de radio 1 y altura 2. Llene el cilindro con agua hasta la altura $h$, de modo que el agua tenga un volumen $\pi h$. Encuentra la altura a la que el volumen del agua **es igual al de la esfera**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.6, xmax: 1.6, ymin: -0.15, ymax: 2.15, grid: false, axes: false, maxWidth: 280,
                params: { h: { min: 0, max: 2, step: 0.01, value: 1, label: "altura del agua", color: 'blue', format: (v) => v.toFixed(2) } },
                extra: ({ plot, p, s }) => [s('rect', { x: plot.X(-1), y: plot.Y(p.h), width: plot.X(1) - plot.X(-1), height: plot.Y(0) - plot.Y(p.h), class: 'fl-blue-soft' }), s('rect', { x: plot.X(-1), y: plot.Y(2), width: plot.X(1) - plot.X(-1), height: plot.Y(0) - plot.Y(2), fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 2.5 }), s('circle', { cx: plot.X(0), cy: plot.Y(1), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' })],
                readout: (p) => `agua **${(Math.PI * p.h).toFixed(3)}** · esfera ${((4 / 3) * Math.PI).toFixed(3)} · cilindro ${(2 * Math.PI).toFixed(3)}`,
                goal: (p) => Math.abs(p.h - 4 / 3) < 0.006,
                hint: "Resuelva πh = 4π/3.",
                solution: { h: 1.33 },
              },
              explain: r`$h = \frac43$, dos tercios de la altura: la esfera está exactamente **dos tercios** de su cilindro. Arquímedes estaba tan orgulloso de esto que pidió que le tallaran en su tumba una esfera dentro de un cilindro.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Ampliando",
              prompt: "El radio de un globo esférico se duplica. ¿En qué factor aumenta su volumen?",
              answer: 8,
              wrong: [{ v: 4, why: r`Ese es el factor de superficie ($r^2$). El volumen crece a medida que $r^3$.` }, { v: 2, why: r`El volumen depende de $r^3$: $2^3 = 8$.` }],
              explain: r`$V \propto r^3$, por lo que al duplicar el radio se multiplica el volumen por $2^3 = 8$ (y el área de superficie por $2^2 = 4$). Ésa es otra vez la ley del cuadrado-cubo, del curso de Geometría.`,
            },
          ],
          recap: [
            r`Cilindro $\pi r^2 h$. Cono (y pirámide) $\tfrac13$ del prisma correspondiente.`,
            "Cavalieri: rebanadas iguales en cada altura significan volúmenes iguales.",
            r`Esfera: $\tfrac43\pi r^3$, dos tercios de su cilindro circundante (Arquímedes).`,
          ],
        },
      ],
    },
    {
      title: "Cortar y desplegar",
      summary: "Secciones, redes y caminos más cortos.",
      lessons: [
        {
          id: 'slices',
          title: "Secciones transversales",
          summary: "¿Qué hay dentro de un cubo?",
          icon: 'layers',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Cortar una esquina",
              prompt: "Viste una pequeña esquina de un cubo de madera con un corte recto. ¿Qué forma tiene la nueva cara plana?",
              cols: 2,
              choices: [
                { t: "un triangulo", ok: true },
                { t: "un cuadrado", why: "El corte atraviesa sólo las tres caras que se encuentran en esa esquina." },
                { t: "un circulo", why: "Un corte plano a través de caras planas siempre da lados rectos." },
                { t: "un pentágono", why: "El corte cruza sólo las tres caras que se encuentran en la esquina, por lo que tiene tres lados." },
              ],
              hint: "Tres caras del cubo se encuentran en una esquina. Un corte plano cruza cada una de esas caras en línea recta. ¿Cuántos lados rectos tiene la nueva cara?",
              explain: r`Tres caras se encuentran en la esquina y el corte cruza cada una de ellas en línea recta: un triángulo. En general, cada lado de una sección transversal es donde el plano cruza una cara del sólido.`,
            },
            {
              type: 'interactive',
              title: "Cortar un cubo",
              body: r`Incline y deslice el plano de corte. La región coloreada es donde corta el cubo. Encuentra una rebanada con **seis** lados.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2, xmax: 2, ymin: -1.8, ymax: 1.8, grid: false, axes: false, maxWidth: 440,
                params: {
                  th: { min: 0, max: 90, step: 1, value: 15, label: "inclinar", color: 'blue', format: (v) => `${v}°` },
                  ph: { min: 0, max: 90, step: 1, value: 60, label: "girar", color: 'violet', format: (v) => `${v}°` },
                  d: { min: -1.7, max: 1.7, step: 0.05, value: 0.4, label: "compensar", color: 'coral' },
                },
                extra: ({ plot, p, s }) => {
                  const P = CUBE_V.map(V0);
                  const { pts } = cubeSlice(p.th, p.ph, p.d);
                  const Q = pts.map(V0);
                  return [
                    ...cubeEdges(plot, s, P),
                    Q.length ? s('polygon', { points: Q.map(([x, y]) => `${plot.X(x)},${plot.Y(y)}`).join(' '), class: 'fl-coral-soft', stroke: 'var(--coral)', 'stroke-width': 3, opacity: 0.9 }) : null,
                  ];
                },
                readout: (p) => { const k = cubeSlice(p.th, p.ph, p.d).pts.length; return k ? `El corte es un **${POLY[k]}** (lados ${k}).` : "El avión no alcanza el cubo."; },
                goal: (p) => cubeSlice(p.th, p.ph, p.d).pts.length === 6,
                hint: "Inclina el avión para que se incline en las tres direcciones, luego deslízalo por el centro del cubo.",
                solution: { th: 55, ph: 45, d: 0 },
              },
              explain: r`Un plano inclinado hacia una esquina, que pasa cerca del centro, cruza las seis caras y forma un hexágono. Con una inclinación de aproximadamente 55° y un giro de 45°, es perpendicular a la diagonal larga que une las esquinas opuestas, y a través del centro el hexágono es **regular**. Deslizar ese mismo plano hacia una esquina reduce el hexágono a un triángulo.`,
            },
            {
              type: 'mcq',
              title: "¿Siete lados?",
              prompt: "¿Puede un corte plano de un cubo tener 7 lados?",
              cols: 2,
              choices: [
                { t: 'No', ok: true },
                { t: "Sí, en el ángulo correcto.", why: "Cada lado de la rebanada se encuentra en una cara diferente del cubo, y un cubo tiene solo 6 caras." },
              ],
              hint: "Cada lado del corte es la línea donde el plano cruza una cara del cubo, y un plano puede cruzar una cara plana como máximo una vez. ¿Cuántas caras tiene un cubo?",
              explain: r`Un plano se encuentra con cada cara plana en como máximo un segmento recto, por lo que cada lado del corte proviene de una cara diferente. Un cubo tiene 6 caras, por lo que 6 lados es el máximo. Un dodecaedro, con 12 caras, se puede dividir en un decágono.`,
            },
            {
              type: 'numeric',
              title: "El hexágono regular",
              body: r`Corta un cubo de lado 1 por su centro, perpendicular a la diagonal larga. El avión corta seis aristas exactamente en sus puntos medios, dando un hexágono regular.`,
              prompt: "¿Cuál es el área del hexágono? (3 decimales).",
              answer: (3 * Math.sqrt(3)) / 4,
              tol: 0.003,
              wrong: [{ v: Math.sqrt(3) / 4 * 6, tol: 0.003, why: r`Eso es para un hexágono con lado 1. El lado aquí une dos puntos medios de borde en una cara: $\sqrt{0.5^2 + 0.5^2}$.` }, { v: 1, tol: 0.01, why: "El hexágono es un poco más grande que una cara del cubo. Encuentra su lado primero." }],
              hint: r`Cada lado une los puntos medios de dos aristas vecinas de una cara, por lo que tiene una longitud $\frac{\sqrt2}{2}$. Un hexágono regular está formado por 6 triángulos equiláteros, cada uno con área $\frac{\sqrt3}{4}s^2$.`,
              explain: r`Lado $s = \frac{\sqrt2}{2}$, entonces $s^2 = \frac12$. Área $= 6 \times \frac{\sqrt3}{4} \times \frac12 = \frac{3\sqrt3}{4} \approx 1.299$, aproximadamente un 30% más que una cara. Es el corte más grande perpendicular a esa diagonal.`,
            },
            {
              type: 'explain',
              title: "Rebanadas por todas partes",
              body: r`Las secciones transversales son cómo vemos el interior de las cosas sólidas:

- **Las esferas** siempre se cortan en círculos. **Cilindros** dan círculos, elipses o rectángulos; **conos** dan todas las secciones cónicas (ver el curso Cónicas).
- **Los escáneres CT y MRI** toman imágenes del cuerpo corte por corte y las computadoras apilan los cortes nuevamente en un modelo 3D.
- **El principio de Cavalieri**, de la lección de Volumen, dice que si dos sólidos tienen cortes iguales en cada altura, tienen volúmenes iguales. Los cortes contienen toda la información sobre el volumen.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Un pentágono regular?",
              body: r`Las rebanadas de un cubo pueden ser pentágonos, como habrás visto.`,
              prompt: "¿Puede una porción de un cubo ser un pentágono *regular* (todos los lados y ángulos iguales)?",
              choices: [
                { t: "No: un corte pentagonal siempre tiene dos pares de lados paralelos", ok: true },
                { t: "Sí, con la inclinación justa", why: "Piensa en las caras opuestas del cubo, que son paralelas. ¿Qué fuerza eso sobre el corte?" },
                { t: "No: los cortes pentagonales no existen", why: "Lo hacen: inclinan el avión en dos direcciones y cortan cerca de una esquina." },
              ],
              explain: r`Un corte pentagonal cruza 5 de las 6 caras. Las caras vienen en 3 pares paralelos, por lo que al menos 2 pares de caras opuestas están cruzadas. Un plano corta dos caras paralelas en rectas paralelas, por lo que el pentágono tiene dos pares de lados paralelos. Un pentágono regular **no** tiene ningún lado paralelo, por lo que es imposible.`,
            },
          ],
          recap: [
            "Cada lado de una sección transversal se encuentra en una cara diferente, por lo que las rebanadas de un cubo tienen de 3 a 6 lados.",
            "Un corte que pasa por el centro perpendicular a una diagonal larga es un hexágono regular.",
            "Las caras paralelas dan lados paralelos, lo que descarta un pentágono regular.",
          ],
        },
        {
          id: 'nets',
          title: "Redes y caminos más cortos",
          summary: "Desplegar un sólido para entenderlo",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Doblarlo",
              body: r`Una **red** es un patrón plano que se pliega formando un sólido. Dobla esta red en forma de cruz y observa cómo se convierte en un cubo.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.4, xmax: 3.4, ymin: -2.6, ymax: 3.2, grid: false, axes: false, maxWidth: 480,
                params: { f: { min: 0, max: 90, step: 1, value: 0, label: "doblar", color: 'blue', format: (v) => `${v}°` } },
                extra: ({ plot, p, s }) => {
                  const V = view(0.5, 0.75);
                  const faces = netFaces((p.f * Math.PI) / 180).map((fc) => { const P = fc.pts.map((q) => V([q[0], q[1] - 0.6, q[2] - 0.8])); return { ...fc, P, z: P.reduce((a, q) => a + q[2], 0) / 4 }; });
                  faces.sort((a, b) => a.z - b.z);
                  return faces.map(({ cls, P }) => s('polygon', { points: P.map(([x, y]) => `${plot.X(x)},${plot.Y(y)}`).join(' '), class: `fl-${cls}-soft`, stroke: `var(--${cls})`, 'stroke-width': 2.5, opacity: 0.92 }));
                },
                readout: (p) => (p.f === 90 ? "¡Un cubo cerrado!" : `Cada solapa se pliega ${p.f}° hacia arriba desde una posición plana.`),
              },
              after: r`El cuadrado rosa está unido a la solapa violeta, por lo que gira el doble de distancia y cierra la tapa. Los diseñadores de envases trabajan con redes todo el día: cada caja de cereales comienza como una cartulina plana.`,
            },
            {
              type: 'mcq',
              title: "¿Cuál se pliega?",
              widget: {
                kind: 'figure', w: 600, h: 170, label: "Cuatro disposiciones de seis cuadrados, etiquetados de la A a la D.",
                draw: ({ s }) => NETS.flatMap((net, k) => [
                  ...net.map(([c, rw]) => s('rect', { x: 14 + 150 * k + 24 * c, y: 30 + 24 * rw, width: 24, height: 24, class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 2 })),
                  s('text', { x: 14 + 150 * k + 60, y: 160, class: 'lbl', 'text-anchor': 'middle', text: 'ABCD'[k] }),
                ]),
              },
              prompt: "¿Cuál de estos patrones se pliega formando un cubo?",
              cols: 2,
              choices: [
                { t: 'C', ok: true },
                { t: 'A', why: "Envuelve la fila de cuatro en un bucle: ambos cuadrados de arriba caen en la misma cara, dejando la parte inferior abierta." },
                { t: 'B', why: "Cuatro cuadrados que se encuentran en un punto no pueden plegarse formando una esquina: sólo tres caras se encuentran en cada esquina de un cubo." },
                { t: 'D', why: "Cinco cuadrados seguidos: envueltos en un bucle, el quinto se superpone al primero." },
              ],
              explain: r`C, la "escalera", se pliega perfectamente. A pone dos cuadrados en la misma cara, B tiene cuatro cuadrados alrededor de un punto (la esquina de un cubo tiene solo tres) y D tiene cinco en fila, que se superponen cuando se envuelven. Consejo: cuatro cuadrados seguidos forman siempre las cuatro paredes; luego debe haber exactamente un cuadrado a cada lado de la fila, para formar la parte superior e inferior.`,
            },
            {
              type: 'mcq',
              title: "¿Cuántas redes?",
              prompt: "Contando rotaciones y reflexiones como iguales, ¿cuántas redes diferentes tiene un cubo?",
              cols: 2,
              choices: [
                { t: '11', ok: true },
                { t: '6', why: "Hay más. Intenta enumerarlos por la fila de cuadrados más larga (4, 3 o 2)." },
                { t: '20', why: "Menos que eso. Una vez que se combinan las rotaciones y las reflexiones, quedan 11." },
                { t: '35', why: "Ese es el número de hexominós (formas formadas por seis cuadrados). Sólo algunos de ellos se pliegan formando un cubo." },
              ],
              explain: r`Hay 35 formas de unir seis cuadrados de borde a borde (los hexominós), pero solo **11** de ellos se pliegan formando un cubo: 6 con una fila de cuatro, 4 con la fila más larga de tres y la escalera. Si cada poliedro convexo puede cortarse a lo largo de sus bordes y desplegarse sin superponerse es un famoso problema abierto, planteado en su forma moderna en 1975.`,
            },
            {
              type: 'numeric',
              title: "Envolver una caja",
              prompt: "Una caja mide 30 cm de largo, 20 cm de ancho y 10 cm de alto. ¿Cuánta tarjeta usa su red, ignorando las solapas de pegamento?",
              unit: 'cm²',
              answer: 2200,
              wrong: [{ v: 6000, why: "Ese es el volumen en cm³. La red consta de seis rectángulos: dos de cada tamaño." }, { v: 1100, why: "Cada rectángulo aparece dos veces: arriba y abajo, adelante y atrás, dos extremos." }],
              explain: r`La red son tres pares de rectángulos: $2 \times (30 \times 20 + 30 \times 10 + 20 \times 10) = 2 \times 1100 = 2200$ cm². El área de superficie de cualquier poliedro es simplemente el área de su red.`,
            },
            {
              type: 'numeric',
              title: "El atajo de una hormiga",
              body: r`Una hormiga en un cubo de 1 m de lado quiere arrastrarse de una esquina a la esquina opuesta, caminando sólo sobre la superficie.`,
              widget: {
                kind: 'figure', w: 600, h: 200, label: "Dos caras del cubo desplegadas en un rectángulo de 2 por 1, con un camino recto a través de él.",
                draw: ({ s }) => [
                  s('rect', { x: 180, y: 40, width: 120, height: 120, class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 2 }),
                  s('rect', { x: 300, y: 40, width: 120, height: 120, class: 'fl-teal-soft', stroke: 'var(--teal)', 'stroke-width': 2 }),
                  s('line', { x1: 180, y1: 160, x2: 420, y2: 40, stroke: 'var(--coral)', 'stroke-width': 4, 'stroke-dasharray': '8 6' }),
                  s('circle', { cx: 180, cy: 160, r: 7, class: 'fl-coral' }), s('circle', { cx: 420, cy: 40, r: 7, class: 'fl-coral' }),
                  s('text', { x: 240, y: 185, class: 'lbl', 'text-anchor': 'middle', text: "cara superior" }), s('text', { x: 360, y: 185, class: 'lbl', 'text-anchor': 'middle', text: "cara lateral" }),
                ],
              },
              prompt: "Desdobla dos caras como se muestra. ¿Cuánto dura el rastreo más corto, en metros? (3 decimales).",
              unit: 'm',
              answer: Math.sqrt(5),
              tol: 0.002,
              wrong: [{ v: 2, tol: 0.002, why: "Eso va por dos aristas. Cortar en diagonal a través de las caras desplegadas es más corto." }, { v: Math.sqrt(3), tol: 0.002, why: "Esa es la línea recta que pasa por el interior del cubo. La hormiga debe permanecer en la superficie." }, { v: 1 + Math.SQRT2, tol: 0.002, why: "Eso es un borde más una cara diagonal. Una sola línea recta que cruza las caras desplegadas es más corta." }],
              explain: r`Desplegadas, las dos caras forman un rectángulo $2 \times 1$, y el camino más corto es su diagonal: $\sqrt{2^2 + 1^2} = \sqrt5 \approx 2.236$ m. Cruza el borde compartido en su punto medio. Al desplegarlo, un difícil problema 3D se convierte en líneas rectas sobre papel.`,
            },
            {
              type: 'explain',
              title: "La superficie de una esfera.",
              body: r`Una esfera no se puede desplegar de forma plana (por eso cada mapa distorsiona algo), pero Arquímedes encontró su área de otra manera. Corta la bola en una gran cantidad de pirámides delgadas, cada una con su punta en el centro y una pequeña porción de la superficie como base. Cada uno tiene una altura $r$, por lo que los volúmenes suman
$$V = \tfrac13 \times (\text{área total de la base}) \times r = \tfrac13 A r.$$
Con $V = \tfrac43 \pi r^3$, esto da la superficie
$$A = \frac{3V}{r} = 4\pi r^2,$$
exactamente cuatro veces el área del círculo más ancho de la esfera.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "La araña y la mosca.",
              body: r`Un rompecabezas de Henry Dudeney (1903). Una habitación mide 30 pies de largo, 12 pies de ancho y 12 pies de alto. Una araña se posa en una pared del extremo, centrada de izquierda a derecha, a 1 pie por debajo del techo. Una mosca se posa en la pared del extremo opuesto, centrada, a 1 pie sobre el suelo. La araña debe arrastrarse por las paredes, el suelo o el techo.`,
              prompt: "¿Cuál es la ruta más corta, en pies?",
              unit: "pies",
              answer: 40,
              wrong: [{ v: 42, why: "Esa es la ruta obvia: arriba 1, a través del techo 30, abajo 11. Un despliegue inteligente cruza cinco caras en diagonal y ahorra 2 pies." }, { v: 30, why: "La araña no puede volar directamente por la habitación." }],
              hint: r`Despliegue la pared del extremo, el techo, una pared lateral, el piso y la otra pared del extremo en una pieza plana para que la ruta sea una línea recta. Luego encuentra los dos catetos del triángulo rectángulo.`,
              explain: r`La ruta obvia es $1 + 30 + 11 = 42$ pies. En su lugar, coloque el techo, una pared lateral y el piso uno al lado del otro como una tira, con la pared del extremo de la araña desplegada del techo y la pared del extremo de la mosca separada del piso. En esta imagen plana, la araña y la mosca están separadas $1 + 30 + 1 = 32$ pies a lo largo de la habitación y $6 + 12 + 6 = 24$ pies a lo largo de ella, por lo que la ruta recta es $\sqrt{32^2 + 24^2} = 40$ pies. Cruza cinco de las seis caras (pared del extremo, techo, pared lateral, piso, pared del extremo), pero es 2 pies más corta.`,
            },
          ],
          recap: [
            "Una red es un patrón plano que se pliega formando un sólido: un cubo tiene 11 de ellos.",
            "El área de superficie es el área de la red.",
            "Al desplegarse, los caminos más cortos sobre una superficie se convierten en líneas rectas (√5 a lo largo de un cubo; 40 pies para la araña de Dudeney).",
            "Una esfera no se puede desplegar, pero las pirámides delgadas dan su área: 4πr².",
          ],
        },
      ],
    },
    {
      title: "Embalaje y dimensiones superiores",
      summary: "Apilamiento de esferas y cubos más allá de las tres dimensiones.",
      lessons: [
        {
          id: 'packing',
          title: "Esferas de embalaje",
          summary: "El problema del verdulero",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Naranjas apiladas",
              body: r`¿Cómo se deben apilar bolas idénticas para desperdiciar el menor espacio posible? En 1611, Johannes Kepler adivinó que la pirámide de naranjas del verdulero es la mejor posible. La calidad de un embalaje es su **densidad**: la fracción de espacio que ocupan las bolas.

Es útil empezar en dos dimensiones: círculos sobre una mesa.`,
            },
            {
              type: 'numeric',
              title: "Una cuadrícula cuadrada",
              prompt: r`Las monedas de diámetro 1 se encuentran en una cuadrícula, cada una en su propio cuadrado $1 \times 1$. ¿Qué fracción de la mesa cubren? (3 decimales).`,
              answer: Math.PI / 4,
              tol: 0.001,
              explain: r`Cada cuadrado del área 1 contiene un círculo de área $\pi \left(\tfrac12\right)^2 = \frac{\pi}{4} \approx 0.785$. Alrededor del 21,5% de la tabla son lagunas.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Cambiar las filas",
              prompt: r`Deslice cada fila de monedas de lado con respecto a la de abajo, y las filas podrán caer más juntas en los huecos. Encuentra el desplazamiento que proporcione el embalaje **más denso**.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 8, ymin: 0, ymax: 6, grid: false, axes: false, maxWidth: 440, pad: 6,
                params: { sft: { min: 0, max: 1, step: 0.05, value: 0, label: "cambio de fila", color: 'violet', format: (v) => `Diámetros ${v.toFixed(2)}` } },
                extra: ({ plot, p, s }) => { const off = Math.min(p.sft, 1 - p.sft), hh = Math.sqrt(1 - off * off), out = []; for (let r = 0; r * hh < 5.5; r++) for (let c = -1; c < 9; c++) { const x = 0.5 + c + ((r * p.sft) % 1), y = 0.5 + r * hh; if (x < 0.4 || x > 7.6) continue; out.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: plot.X(0.5) - plot.X(0) - 0.5, class: r % 2 ? 'fl-amber-soft' : 'fl-coral-soft', stroke: r % 2 ? 'var(--amber)' : 'var(--coral)', 'stroke-width': 1.5 })); } return out; },
                readout: (p) => { const off = Math.min(p.sft, 1 - p.sft), hh = Math.sqrt(1 - off * off); return `espacio entre hileras **${hh.toFixed(3)}** · densidad **${((100 * Math.PI) / 4 / hh).toFixed(1)}%**`; },
                goal: (p) => Math.abs(p.sft - 0.5) < 0.01,
                hint: "Cada moneda debe quedar exactamente en el hueco entre dos monedas de abajo.",
                solution: { sft: 0.5 },
              },
              explain: r`Un desplazamiento de medio diámetro permite que cada moneda se aloje entre dos de abajo. Las filas están entonces separadas por sólo $\frac{\sqrt3}{2} \approx 0.866$, y la densidad aumenta a $\frac{\pi}{2\sqrt3} \approx 90.7\%$: el embalaje **hexagonal**, donde cada moneda toca otras seis. Es lo mejor posible en dos dimensiones, como lo demostró László Fejes Tóth en 1940 (con trabajos anteriores de Axel Thue).`,
            },
            {
              type: 'numeric',
              title: "La densidad de la frutería",
              prompt: r`En tres dimensiones, el apilamiento del verdulero (el embalaje cúbico centrado en las caras) encaja exactamente 4 bolas de radio $r$ en un cubo de lado $2\sqrt2\,r$. ¿Qué fracción del espacio llenan las bolas? (3 decimales).`,
              answer: Math.PI / (3 * Math.sqrt(2)),
              tol: 0.001,
              hint: r`Compara $4 \times \frac43\pi r^3$ con $(2\sqrt2\,r)^3 = 16\sqrt2\,r^3$.`,
              explain: r`$\frac{4 \times \frac43 \pi r^3}{16\sqrt2\,r^3} = \frac{\pi}{3\sqrt2} \approx 0.740$. Incluso el mejor apilamiento deja vacío el 26% del espacio. Sacudir bolas en un frasco al azar da sólo alrededor del 64%.`,
            },
            {
              type: 'mcq',
              title: "La conjetura de Kepler",
              prompt: r`La suposición de Kepler de que ningún empaquetamiento de esferas iguales supera el 74,05% permaneció sin demostrarse durante siglos. ¿Qué finalmente lo resolvió?`,
              choices: [
                { t: "Una prueba de Thomas Hales (1998) basada en enormes cálculos informáticos, posteriormente comprobados completamente por computadora (2014)", ok: true },
                { t: "Gauss lo demostró en 1831.", why: "Gauss lo demostró sólo para empaquetaduras regulares en forma de celosía. Los embalajes irregulares fueron la parte difícil." },
                { t: "todavia esta abierto", why: "Se resolvió, aunque la prueba era tan larga que los árbitros no pudieron comprobarla manualmente." },
              ],
              explain: r`Hales redujo el problema a comprobar miles de configuraciones especiales por computadora. Los árbitros estaban "99% seguros" pero no pudieron verificar todo, por lo que Hales dirigió el proyecto Flyspeck, que completó una prueba formal verificada por computadora en 2014.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Besando esferas",
              prompt: r`En el embalaje hexagonal cada moneda toca otras 6, la mayor cantidad posible en 2D. En el empaque de la verdulería, ¿cuántas bolas tocan cada bola?`,
              answer: 12,
              wrong: [{ v: 6, why: "Cuenta también las capas de arriba y de abajo, no solo las bolas en la misma capa." }, { v: 8, why: "Cada bola toca 6 en su propia capa, más 3 en la capa de arriba y 3 de abajo." }],
              explain: r`6 en su propia capa, 3 ubicados arriba y 3 debajo: **12**. Isaac Newton y David Gregory discutieron en 1694 sobre si un 13.º podría entrar (hay un poco de espacio de sobra). Newton tenía razón al decir que 12 es el máximo, pero esto no se demostró hasta 1953.`,
            },
          ],
          recap: [
            "El empaquetamiento hexagonal de círculos llena π/(2√3) ≈ 90,7% del plano, lo mejor posible.",
            "El apilamiento de esferas del verdulero llena π/(3√2) ≈ 74%.",
            "La conjetura de Kepler de que nada es mejor que ella fue demostrada por Hales con ayuda de una computadora.",
          ],
        },
        {
          id: 'fourth-dimension',
          title: "La cuarta dimensión",
          summary: "Hipercubos por analogía",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Arrastrándose hacia nuevas direcciones",
              body: r`Toma un punto y arrástrelo: barre un **segmento**. Arrastra el segmento en ángulo recto: un **cuadrado**. Arrastra el cuadrado en una tercera dirección: un **cubo**.

Nada impide que el álgebra continúe. Un punto en cuatro dimensiones tiene cuatro coordenadas $(x, y, z, w)$; Al arrastrar un cubo en la dirección $w$, se obtiene un **teseracto** o 4 cubos. No podemos imaginarlo directamente, pero podemos contar sus partes y dibujar sus sombras, del mismo modo que el dibujo de un cubo en papel es una sombra 2D de un objeto 3D.`,
            },
            {
              type: 'numeric',
              title: "Esquinas de un teseracto",
              prompt: r`Cada vez que arrastras, cada esquina deja una copia, por lo que el número de esquinas se duplica: 1, 2, 4, 8,… ¿Cuántas esquinas tiene un teseracto?`,
              answer: 16,
              explain: r`$2^4 = 16$. En coordenadas, son todos los puntos con cada uno de $x, y, z, w$ igual a 0 o 1.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Cubos de todas las dimensiones.",
              prompt: r`Cada imagen es una sombra de un cubo de dimensión $n$: las esquinas son cuerdas de ceros $n$ y unos, y los bordes unen esquinas que difieren en un lugar. Encuentra la dimensión cuyo cubo tiene exactamente **80 edges**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.2, xmax: 2.2, ymin: -2.2, ymax: 2.2, grid: false, axes: false, maxWidth: 360, pad: 6,
                params: { n: { min: 1, max: 7, step: 1, value: 3, label: "dimensión sustantivo, femenino—", color: 'violet' } },
                extra: ({ plot, p, s }) => { const { V, E } = nCube(p.n), xs = V.map((v) => v[0]), ys = V.map((v) => v[1]), mx = (Math.min(...xs) + Math.max(...xs)) / 2, my = (Math.min(...ys) + Math.max(...ys)) / 2, sc = 4 / Math.max(1, Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)), cx = (x) => plot.X((x - mx) * sc), cy = (y) => plot.Y((y - my) * sc), out = E.map(([a, b]) => s('line', { x1: cx(V[a][0]), y1: cy(V[a][1]), x2: cx(V[b][0]), y2: cy(V[b][1]), stroke: 'var(--violet)', 'stroke-width': p.n > 5 ? 0.8 : 1.6, opacity: 0.8 })); if (p.n <= 6) V.forEach(([x, y]) => out.push(s('circle', { cx: cx(x), cy: cy(y), r: p.n > 4 ? 2.5 : 4, class: 'fl-coral' }))); return out; },
                readout: (p) => `Cubo ${p.n}: **${2 ** p.n}** esquinas · **${p.n * 2 ** (p.n - 1)}** bordes${p.n >= 2 ? ` · Caras cuadradas ${(p.n * (p.n - 1) / 2) * 2 ** (p.n - 2)}` : ''}`,
                goal: (p) => p.n === 5,
                hint: r`Cada una de las esquinas $2^n$ tiene bordes $n$ y cada borde tiene dos extremos.`,
                solution: { n: 5 },
              },
              explain: r`Cada esquina tiene aristas $n$ (una por dirección) y cada arista es compartida por 2 esquinas, por lo que hay aristas $\frac{n \cdot 2^n}{2} = n\,2^{n-1}$. Para $n = 5$: $5 \times 16 = 80$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Un teseracto giratorio",
              body: r`Aquí un teseracto gira en el plano de sus direcciones $x$ y $w$, una rotación sin equivalente 3D, y luego se dibuja en perspectiva. Las esquinas más adelante en $w$ se dibujan más pequeñas (coral) y las más cercanas, más grandes (violeta).`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.4, xmax: 2.4, ymin: -2.1, ymax: 2.1, grid: false, axes: false, maxWidth: 380, pad: 6,
                params: { a: { min: 0, max: 90, step: 1, value: 0, label: "rotación en el plano x – w", color: 'violet', format: (v) => `${v}°` } },
                extra: ({ plot, p, s }) => { const { V, E } = tesseract((p.a * Math.PI) / 180), out = E.map(([a, b]) => s('line', { x1: plot.X(V[a][0]), y1: plot.Y(V[a][1]), x2: plot.X(V[b][0]), y2: plot.Y(V[b][1]), stroke: 'var(--ink-3)', 'stroke-width': 1.8 })); V.forEach(([x, y, w]) => out.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 4 + 1.6 * w, class: w > 0 ? 'fl-violet' : 'fl-coral' }))); return out; },
                readout: (p) => (p.a === 0 || p.a === 90 ? "un cubo dentro de un cubo: el interior simplemente está más lejos en la dirección w" : "Los cubos interior y exterior intercambian lugares a medida que gira el teseracto."),
              },
              after: r`A 0° ves la imagen clásica: un cubo pequeño dentro de uno grande, unido de esquina a esquina. Al girar, el cubo interior se hincha y el exterior se contrae hasta que, a 90°, se intercambian. En realidad, nada se distorsiona: la sombra cambia porque el objeto 4D gira, del mismo modo que la sombra de un cubo giratorio cambia de forma en una pared.`,
            },
            {
              type: 'mcq',
              title: "Visitantes de 4D",
              prompt: r`En la novela *Flatland* (1884), una esfera pasa a través de un mundo 2D y sus habitantes ven un punto que crece hasta convertirse en un círculo, luego se encoge y desaparece. ¿Qué veríamos si una hiperesfera 4D atravesara nuestro espacio 3D?`,
              choices: [
                { t: "Un punto que crece hasta convertirse en una esfera, luego se encoge y desaparece", ok: true },
                { t: "Una forma extraña que no pudimos entender.", why: "Sus secciones transversales por nuestro espacio son simplemente esferas ordinarias." },
                { t: "Nada en absoluto", why: "Donde se cruza con nuestro espacio, vemos esa porción: una esfera de tamaño cambiante." },
              ],
              explain: r`Cada segmento 3D de una bola 4D es una bola ordinaria, por lo que veríamos aparecer una esfera desde un punto, crecer y encogerse. Razonar por analogía con las dimensiones inferiores es la principal herramienta para pensar en las superiores.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Caras de un teseracto",
              prompt: r`Un cubo tiene 6 caras cuadradas. Arrastrar un cubo a la cuarta dimensión deja un cubo inicial y un cubo final, y cada una de las 12 aristas del cubo barre un nuevo cuadrado. Cuenta todas las **caras cuadradas** de un teseracto.`,
              answer: 24,
              wrong: [{ v: 18, why: "Recuerda el cubo al principio y la copia al final: ambos tienen 6 cuadrados, más un cuadrado nuevo de cada una de las 12 aristas." }, { v: 12, why: "Cada una de las 12 aristas da un nuevo cuadrado, pero los cubos inicial y final también aportan 6 cada uno." }],
              hint: "Cuenta los cuadrados del cubo inicial, del cubo final y los nuevos cuadrados barridos por cada arista.",
              explain: r`6 cuadrados en el cubo inicial, 6 en el cubo final y 12 nuevos cuadrados barridos por las 12 aristas: $6 + 6 + 12 = 24$. La fórmula $\binom{n}{2}2^{n-2}$ concuerda: $6 \times 4 = 24$. (El teseracto también tiene 8 celdas cúbicas).`,
            },
          ],
          recap: [
            "Un n-cubo tiene 2ⁿ esquinas y n·2ⁿ⁻¹ aristas.",
            "Un teseracto tiene 16 esquinas, 32 aristas, 24 cuadrados y 8 cubos.",
            "Estudiamos objetos 4D a través de sus sombras y cortes, por analogía con dimensiones inferiores.",
          ],
        },
      ],
    },
  ],
};
