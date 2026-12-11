import { angleAt, wedge, angleLabel, poly, seg, label, rightMark, lerp, ease, rad } from './_geo.js';
import { fix } from '../lib/svg.js';
import * as D from '../lib/draw.js';

// two parallel lines cut by a transversal that crosses the top line at P1 at `tilt` degrees below the horizontal (to the right)
const parallels = (tilt) => {
  const y1 = 90, y2 = 205, P1 = [260, y1], P2 = [260 + (y2 - y1) / Math.tan((tilt * Math.PI) / 180), y2];
  const dx = P2[0] - P1[0], dy = P2[1] - P1[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
  const chev = (x, y) => D.curve([[x - 7, y - 7], [x, y], [x - 7, y + 7]], { color: 'ink-2', width: 2.5 });
  return { P1, P2, y1, y2, els: [
    D.seg([60, y1], [560, y1], { width: 3 }), D.seg([60, y2], [560, y2], { width: 3 }), chev(520, y1), chev(520, y2),
    D.seg([P1[0] - ux * 70, P1[1] - uy * 70], [P2[0] + ux * 70, P2[1] + uy * 70], { color: 'blue', width: 3 }),
  ] };
};

const r = String.raw;
const n0 = (v) => Math.round(v).toString();
const f1 = (v) => (Math.round(v * 10) / 10).toString();

// a draggable triangle on a light canvas
const triParams = (A, B, C) => ({
  ax: { min: 0, max: 10, step: 0.25, value: A[0], slider: false }, ay: { min: 0, max: 7, step: 0.25, value: A[1], slider: false },
  bx: { min: 0, max: 10, step: 0.25, value: B[0], slider: false }, by: { min: 0, max: 7, step: 0.25, value: B[1], slider: false },
  cx: { min: 0, max: 10, step: 0.25, value: C[0], slider: false }, cy: { min: 0, max: 7, step: 0.25, value: C[1], slider: false },
});
const triPts = (p) => [[p.ax, p.ay], [p.bx, p.by], [p.cx, p.cy]];
const triHandles = [
  { x: (p) => p.ax, y: (p) => p.ay, drag: { x: 'ax', y: 'ay' }, color: 'blue', label: 'A', labelDx: -24, labelDy: 18 },
  { x: (p) => p.bx, y: (p) => p.by, drag: { x: 'bx', y: 'by' }, color: 'coral', label: 'B', labelDx: 14, labelDy: 18 },
  { x: (p) => p.cx, y: (p) => p.cy, drag: { x: 'cx', y: 'cy' }, color: 'teal', label: 'C', labelDx: 12, labelDy: -12 },
];
const CANVAS = { kind: 'graph', equal: true, xmin: 0, xmax: 10, ymin: 0, ymax: 7, grid: 1, axes: false };

// Pythagorean rearrangement (a = 3, b = 4, c = 5)
const PA = 3, PB = 4, PS = PA + PB;
// phase: which third of the slider moves this triangle (sequenced so pieces never overlap)
const PY_TRI = [
  { pts: [[0, 0], [PA, 0], [0, PB]], move: [0, PA], phase: 1 },
  { pts: [[PS, 0], [PS, PA], [PA, 0]], move: [0, 0], phase: 0 },
  { pts: [[PS, PS], [PB, PS], [PS, PA]], move: [-PB, 0], phase: 2 },
  { pts: [[0, PS], [0, PB], [PB, PS]], move: [PA, -PB], phase: 0 },
];


// transformations
const LSHAPE = [[1, 0.5], [4, 0.5], [4, 1.5], [2, 1.5], [2, 3.5], [1, 3.5]];
const rot = ([x, y], deg0) => {
  const a = rad(deg0);
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
};
// SSA: AB = 5 along the x-axis, angle A = 30°, C on the 30° ray at distance t
const SSA_C = (t) => [t * Math.cos(rad(30)), t * Math.sin(rad(30))];
const SSA_BC = (t) => Math.hypot(SSA_C(t)[0] - 5, SSA_C(t)[1]);

// a ring of radius r, cut at the top and unrolled about its lowest point: an arc of length 2πr and curvature (1 − u)/r
const ringPts = (r, u, cx) => {
  const L = 2 * Math.PI * r, k = (1 - u) / r, out = [];
  for (let i = 0; i <= 60; i++) {
    const sv = -L / 2 + (L * i) / 60, ph = sv * k;
    out.push(k < 1e-6 ? [cx + sv, -r] : [cx + Math.sin(ph) / k, -r + (1 - Math.cos(ph)) / k]);
  }
  return out;
};
const onionU = (t) => { const v = Math.min(1, Math.max(0, (t - 1) / 4.5)); return v * v * (3 - 2 * v); };

export default {
  id: 'geometry',
  subject: 'math',
  title: "Geometría: demostraciones visuales",
  level: "Básico",
  cover: 'geometry',
  tagline: "Ángulos, áreas, Pitágoras y π, demostrados moviendo formas.",
  description: r`Arrastra triángulos, separa formas y reorganiza las partes de un círculo. Verás **por qué** los datos geométricos clásicos son ciertos, no solo los memorizarás.`,
  chapters: [
    {
      title: "Ángulos",
      summary: "Ángulos entre rectas que se cortan, rectas paralelas y triángulos.",
      lessons: [
        {
          id: 'angles-lines',
          title: "Ángulos entre rectas",
          summary: "Ángulos rectos y rectas paralelas.",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              title: "Dos rectas que se cruzan",
              body: r`Imagina que das media vuelta. Has girado **180°**. Si divides ese giro en dos ángulos, sus medidas suman 180°.

Cuando dos rectas se cruzan, forman cuatro ángulos. Antes de mover el punto azul, predice qué ángulo crecerá con el azul y cuál se hará más pequeño. Arrástralo y comprueba tu predicción.`,
              widget: {
                ...CANVAS, ymax: 6, grid: false,
                params: { t: { min: 15, max: 165, step: 1, value: 60, slider: false } },
                points: [{ x: (p) => 5 + 3.5 * Math.cos(rad(p.t)), y: (p) => 3 + 3.5 * Math.sin(rad(p.t)), color: 'blue', drag: { key: 't', fn: (x, y) => { let a = (Math.atan2(y - 3, x - 5) * 180) / Math.PI; if (a < 0) a += 180; return { t: a }; } }, ariaLabel: "rotar línea" }],
                extra: ({ plot, p, s }) => {
                  const O = [5, 3], u = [Math.cos(rad(p.t)), Math.sin(rad(p.t))];
                  const P1 = [O[0] + 4 * u[0], O[1] + 4 * u[1]], P2 = [O[0] - 4 * u[0], O[1] - 4 * u[1]];
                  const L1 = [1, 3], L2 = [9, 3];
                  return [
                    wedge(plot, s, L2, O, P1, 34, 'fl-blue'), wedge(plot, s, P2, O, L1, 34, 'fl-blue'),
                    wedge(plot, s, P1, O, L1, 26, 'fl-coral'), wedge(plot, s, L2, O, P2, 26, 'fl-coral'),
                    seg(plot, s, L1, L2, { stroke: 'var(--ink)', 'stroke-width': 3 }),
                    seg(plot, s, P1, P2, { stroke: 'var(--ink)', 'stroke-width': 3 }),
                    angleLabel(plot, s, L2, O, P1, `${n0(p.t)}°`, 58, 'lbl fl-blue'), angleLabel(plot, s, P2, O, L1, `${n0(p.t)}°`, 58, 'lbl fl-blue'),
                    angleLabel(plot, s, P1, O, L1, `${n0(180 - p.t)}°`, 52, 'lbl fl-coral'), angleLabel(plot, s, L2, O, P2, `${n0(180 - p.t)}°`, 52, 'lbl fl-coral'),
                  ];
                },
              },
              after: r`Los dos ángulos azules quedan uno frente al otro. Se llaman **opuestos por el vértice** y miden lo mismo. Un ángulo azul y el naranja que tiene al lado completan media vuelta, así que suman 180°.`,
            },
            {
              type: 'numeric',
              title: "Dos ángulos sobre una recta",
              widget: {
                kind: 'figure', w: 600, h: 200, label: "Dos ángulos en una recta.",
                draw: ({ s }) => {
                  // ray at 130° from the right-hand side of the line
                  const O = [300, 160], phi = rad(130);
                  const at = (a, d) => [O[0] + d * Math.cos(a), O[1] - d * Math.sin(a)];
                  const R = at(phi, 190);
                  const c1 = at(0, 58), c2 = at(phi, 58), b1 = at(phi, 44), b2 = at(Math.PI, 44);
                  const cl = at(phi / 2, 86), bl = at((phi + Math.PI) / 2, 76);
                  return [
                    s('path', { d: `M${O[0]} ${O[1]} L${c1[0]} ${c1[1]} A58 58 0 0 0 ${c2[0]} ${c2[1]} Z`, class: 'fl-coral', opacity: 0.3 }),
                    s('path', { d: `M${O[0]} ${O[1]} L${b1[0]} ${b1[1]} A44 44 0 0 0 ${b2[0]} ${b2[1]} Z`, class: 'fl-blue', opacity: 0.3 }),
                    s('line', { x1: 60, y1: 160, x2: 540, y2: 160, stroke: 'var(--ink)', 'stroke-width': 3 }),
                    s('line', { x1: O[0], y1: O[1], x2: R[0], y2: R[1], stroke: 'var(--ink)', 'stroke-width': 3 }),
                    s('text', { x: bl[0], y: bl[1] + 6, 'text-anchor': 'middle', class: 'lbl fl-blue', text: 'x' }),
                    s('text', { x: cl[0], y: cl[1] + 6, 'text-anchor': 'middle', class: 'lbl fl-coral', text: '130°' }),
                  ];
                },
              },
              prompt: r`Encuentra el ángulo $x$.`,
              lhs: r`$x =$`,
              unit: '°',
              answer: 50,
              wrong: [
                { v: 230, why: "Una línea recta mide 180°, no 360°." },
                { v: 130, why: "Los dos ángulos juntos forman una línea recta. No son iguales." },
              ],
              explain: r`Los ángulos en una línea recta suman 180°: $x = 180° - 130° = 50°$.`,
            },
            {
              type: 'numeric',
              title: "Al lado",
              body: r`Se cruzan dos líneas. Uno de los cuatro ángulos mide 70°.`,
              widget: {
                kind: 'figure', h: 230, label: "Dos líneas que se cruzan con un ángulo de 70° y su vecina marcada", maxWidth: 480,
                draw: () => {
                  const O = [300, 125], e = D.onCircle(O, 220, 0), w = D.onCircle(O, 220, 180), ne = D.onCircle(O, 130, 70), sw = D.onCircle(O, 130, 250);
                  return [D.seg(w, e), D.seg(sw, ne), ...D.angle(O, e, ne, { r: 34, text: '70°', color: 'blue', lr: 56 }), ...D.angle(O, ne, w, { r: 28, text: '?', color: 'coral', lr: 50, size: 18 })];
                },
              },
              prompt: "¿Cuál es el ángulo justo al lado (compartiendo uno de sus brazos)?",
              unit: '°',
              answer: 110,
              wrong: [
                { v: 70, why: "Ese es el ángulo *opuesto* a él. El ángulo vecino forma una línea recta con él." },
                { v: 290, why: "Los ángulos vecinos comparten una línea recta, que mide 180°, no 360°." },
              ],
              explain: r`Los vecinos hacen línea recta: $180° - 70° = 110°$. El ángulo opuesto al ángulo de 70° también es de 70° y el último es de 110°.`,
            },
            {
              type: 'explain',
              title: "Líneas paralelas",
              body: r`Dos rectas del mismo plano son **paralelas** si nunca se cortan. Aquí una tercera recta, la *transversal*, corta a ambas. Mueve el punto para cambiar su inclinación.`,
              widget: {
                ...CANVAS, ymax: 6, grid: false,
                params: { k: { min: -3, max: 3, step: 0.1, value: 1.2, slider: false } },
                points: [{ x: (p) => 5 + p.k, y: () => 5.6, drag: { key: 'k', fn: (x) => ({ k: x - 5 }) }, color: 'violet', ariaLabel: "Inclinación transversal" }],
                extra: ({ plot, p, s }) => {
                  const top = [5 + p.k, 5.6], bot = [5 - p.k, 0.4];
                  const at = (y) => [5 + p.k * ((y - 3) / 2.6), y];
                  const I1 = at(4.2), I2 = at(1.8);
                  const els = [
                    seg(plot, s, [0.5, 4.2], [9.5, 4.2], { stroke: 'var(--ink)', 'stroke-width': 3 }),
                    seg(plot, s, [0.5, 1.8], [9.5, 1.8], { stroke: 'var(--ink)', 'stroke-width': 3 }),
                    seg(plot, s, top, bot, { stroke: 'var(--violet)', 'stroke-width': 3 }),
                    wedge(plot, s, [9.5, 4.2], I1, top, 30, 'fl-blue'),
                    wedge(plot, s, [9.5, 1.8], I2, top, 30, 'fl-blue'),
                    wedge(plot, s, [0.5, 1.8], I2, top, 22, 'fl-coral'),
                    wedge(plot, s, [9.5, 4.2], I1, bot, 22, 'fl-coral', 0.0),
                  ];
                  const a = angleAt([9.5, 4.2], I1, top);
                  els.push(angleLabel(plot, s, [9.5, 4.2], I1, top, `${n0(a)}°`, 52, 'lbl fl-blue'));
                  els.push(angleLabel(plot, s, [9.5, 1.8], I2, top, `${n0(a)}°`, 52, 'lbl fl-blue'));
                  els.push(angleLabel(plot, s, [0.5, 1.8], I2, top, `${n0(180 - a)}°`, 44, 'lbl fl-coral'));
                  return els;
                },
              },
              after: r`La transversal cruza ambas líneas en el **mismo ángulo**, porque las líneas apuntan en la misma dirección. Entonces los dos ángulos {blue:blue} (llamados ángulos *correspondientes*) son siempre iguales.

El ángulo {coral:coral} se encuentra en una línea recta con el ángulo azul inferior, por lo que es $180°$ menos el ángulo azul.`,
            },
            {
              type: 'numeric',
              title: "Mismo lado",
              body: r`Una transversal cruza dos rectas paralelas. Entre las rectas paralelas, del mismo lado de la transversal, un ángulo mide 65°.`,
              widget: {
                kind: 'figure', h: 290, label: "Dos rectas paralelas y una transversal: 65° y el ángulo desconocido entre las rectas, del mismo lado",
                draw: () => {
                  const { P1, P2, y1, y2, els } = parallels(65);
                  return [...els, ...D.angle(P1, [560, y1], P2, { r: 36, text: '65°', color: 'amber', lr: 58 }), ...D.angle(P2, [560, y2], P1, { r: 30, text: '?', color: 'coral', lr: 52, size: 18 }),
                    D.label(560, y1 - 12, "paralelo", { size: 13, anchor: 'end', color: 'ink-2' }), D.label(560, y2 + 26, "paralelo", { size: 13, anchor: 'end', color: 'ink-2' })];
                },
              },
              hint: r`Encuentra el ángulo que se encuentra en línea recta con el $65°$, luego usa los ángulos correspondientes para llevarlo hasta la línea inferior.`,
              prompt: "¿Cuál es el otro ángulo entre las líneas, del mismo lado?",
              unit: '°',
              answer: 115,
              wrong: [{ v: 65, why: r`Esos dos ángulos no son iguales. Uno de ellos se sienta en línea recta con una copia del otro.` }],
              explain: r`Estos ángulos *co-interiores* suman 180°. Uno de ellos hace línea recta con la copia correspondiente del otro. Entonces $180° - 65° = 115°$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Cuéntalos",
              body: r`Una transversal cruza dos rectas paralelas formando 8 ángulos. Uno de ellos es de 48°.`,
              widget: {
                kind: 'figure', h: 290, label: "Dos rectas paralelas y una transversal, con un ángulo de 48° marcado",
                draw: () => {
                  const { P1, P2, y1, els } = parallels(48);
                  const up = [P1[0] - (P2[0] - P1[0]), P1[1] - (P2[1] - P1[1])];
                  return [...els, ...D.angle(P1, [60, y1], up, { r: 34, text: '48°', color: 'amber', lr: 56 }), D.label(300, 270, "4 ángulos en cada cruce: 8 en total", { size: 14, color: 'ink-2' })];
                },
              },
              prompt: "¿Cuántos de los 8 ángulos suman 48°?",
              answer: 4,
              wrong: [
                { v: 2, why: "No olvides los ángulos opuestos por el vértice en cada cruce." },
                { v: 1, why: "Aparecen ángulos iguales en ambos cruces y opuestos entre sí en cada cruce." },
              ],
              explain: r`En cada cruce, el ángulo de 48° tiene un ángulo opuesto por el vértice de igual medida. El otro cruce tiene el mismo patrón (ángulos correspondientes). Esos son ángulos $2 \times 2 = 4$ de 48°. Los otros cuatro son $180° - 48° = 132°$.`,
            },
          ],
          recap: [
            "Los ángulos en una línea recta suman 180°. Todo el recorrido alrededor de un punto es de 360°.",
            "Los ángulos opuestos por el vértice son iguales.",
            "En las líneas paralelas, los ángulos correspondientes son iguales y los ángulos interiores del mismo lado de la transversal suman 180°.",
          ],
        },
        {
          id: 'triangle-sum',
          title: "La suma de los ángulos de un triángulo",
          summary: "¿Por qué los ángulos suman 180°?",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Arrastra las esquinas",
              body: r`Arrastra las esquinas del triángulo. Hazlo alto, plano, puntiagudo, lo que sea. Mira el total.`,
              widget: {
                ...CANVAS,
                params: triParams([1.5, 1], [8.5, 1.5], [4, 6]),
                points: triHandles,
                extra: ({ plot, p, s }) => {
                  const [A, B, C] = triPts(p);
                  return [
                    poly(plot, s, [A, B, C], { class: 'fl-card', stroke: 'var(--ink)', 'stroke-width': 3, 'stroke-linejoin': 'round' }),
                    wedge(plot, s, B, A, C, 44, 'fl-blue', 0.4), wedge(plot, s, A, B, C, 44, 'fl-coral', 0.4), wedge(plot, s, A, C, B, 44, 'fl-teal', 0.4),
                  ];
                },
                readout: (p) => {
                  const [A, B, C] = triPts(p);
                  const a = angleAt(B, A, C), b = angleAt(A, B, C), c = angleAt(A, C, B);
                  return isFinite(a + b + c) ? r`$\blue{${n0(a)}°} + \coral{${n0(b)}°} + \teal{${n0(c)}°} = ${n0(a + b + c)}°$` : "Separe las esquinas";
                },
              },
              after: "Independientemente de cómo lo arrastres, los tres ángulos siempre suman 180°. (Los ángulos individuales están redondeados, por lo que los números redondeados ocasionalmente pueden sumar 179° o 181°).",
            },
            {
              type: 'mcq',
              title: "¿Dos ángulos rectos?",
              prompt: "¿Puede un triángulo tener dos ángulos rectos (de 90° cada uno)?",
              choices: [
                { t: 'No', ok: true },
                { t: "Si, si es muy alto.", why: r`$90° + 90° = 180°$ dejaría a $0°$ para el tercer ángulo. Los dos lados serían paralelos y nunca se encontrarían.` },
                { t: "Sólo si es un triángulo isósceles", why: r`Dos ángulos rectos ya ocupan los 180°, sea cual sea la forma del triángulo.` },
              ],
              explain: r`Dos ángulos rectos ocupan los 180°, sin dejar nada para la tercera esquina. Los dos lados que salen de la base serían verticales, lo que significa paralelos, por lo que nunca se juntarían para cerrar el triángulo.`,
            },
            {
              type: 'explain',
              title: "La prueba",
              body: r`Dibuja una línea que pase por C, **paralela** a AB. Entonces:

- el ángulo {blue:blue} en C es igual al ángulo A (ángulos alternos entre líneas paralelas),
- el ángulo {coral:coral} en C es igual al ángulo B (misma razón),
- junto con el ángulo {teal:teal}, llenan una línea recta en C: **180°**.

Arrastra las esquinas. La prueba funciona para todos los triángulos.`,
              widget: {
                ...CANVAS,
                params: triParams([2, 1], [8, 1], [4.5, 5]),
                points: triHandles,
                extra: ({ plot, p, s }) => {
                  const [A, B, C] = triPts(p);
                  const d = [B[0] - A[0], B[1] - A[1]];
                  const L = [C[0] - d[0] * 2, C[1] - d[1] * 2], R = [C[0] + d[0] * 2, C[1] + d[1] * 2];
                  return [
                    poly(plot, s, [A, B, C], { class: 'fl-card', stroke: 'var(--ink)', 'stroke-width': 3, 'stroke-linejoin': 'round' }),
                    seg(plot, s, L, R, { stroke: 'var(--ink-3)', 'stroke-width': 2, 'stroke-dasharray': '7 6' }),
                    wedge(plot, s, B, A, C, 44, 'fl-blue', 0.45), wedge(plot, s, A, B, C, 44, 'fl-coral', 0.45),
                    wedge(plot, s, L, C, A, 50, 'fl-blue', 0.45), wedge(plot, s, B, C, R, 50, 'fl-coral', 0.45),
                    wedge(plot, s, A, C, B, 50, 'fl-teal', 0.45),
                  ];
                },
              },
            },
            {
              type: 'numeric',
              title: "Ángulo faltante",
              prompt: "Un triángulo tiene ángulos de 47° y 68°. ¿Cuál es el tercer ángulo?",
              unit: '°',
              answer: 65,
              wrong: [{ v: 245, why: "Los tres ángulos de un triángulo suman 180°, no 360°." }],
              explain: r`$180° - 47° - 68° = 65°$.`,
            },
            {
              type: 'numeric',
              title: "Isósceles",
              body: r`Un triángulo isósceles tiene dos lados iguales y los dos ángulos opuestos a ellos (los *ángulos base*) también son iguales. El ángulo en la parte superior es de 40°.`,
              widget: {
                kind: 'figure', h: 250, label: "Triángulo isósceles con un ángulo superior de 40°", maxWidth: 460,
                draw: () => {
                  const T = [300, 25], A = [300 - 76, 235], B = [300 + 76, 235];
                  const tick = (P, Q) => { const m = D.mid(P, Q), dx = Q[0] - P[0], dy = Q[1] - P[1], L = Math.hypot(dx, dy); return D.seg([m[0] - (dy / L) * 9, m[1] + (dx / L) * 9], [m[0] + (dy / L) * 9, m[1] - (dx / L) * 9], { width: 2.5 }); };
                  return [D.poly([A, B, T], { fill: 'blue' }), tick(T, A), tick(T, B),
                    ...D.angle(T, A, B, { r: 44, text: '40°', color: 'amber', lr: 64 }), ...D.angle(A, B, T, { r: 26, text: '?', color: 'coral', lr: 44, size: 17 }), ...D.angle(B, T, A, { r: 26, text: '?', color: 'coral', lr: 44, size: 17 })];
                },
              },
              prompt: "¿Cuál es cada ángulo base?",
              unit: '°',
              answer: 70,
              wrong: [
                { v: 140, why: "Son ambos ángulos base juntos. Divídelo entre los dos." },
                { v: 40, why: "El ángulo superior es diferente de los dos ángulos base." },
              ],
              explain: r`Los dos ángulos de la base comparten $180° - 40° = 140°$ por igual: $70°$ cada uno.`,
            },
            {
              type: 'numeric',
              title: "Ángulo exterior",
              body: r`Extiende un lado de un triángulo más allá de una esquina. El ángulo entre la extensión y el siguiente lado es un **ángulo exterior**. Los otros dos ángulos del triángulo miden 50° y 60°.`,
              widget: {
                kind: 'figure', w: 600, h: 230, label: "Ángulo exterior de un triángulo",
                draw: ({ s }) => {
                  // angles: A = 50°, B = 70° (interior), C = 60°
                  const A = [150, 200], B = [330, 200], C = [275.5, 50.4];
                  const e = [B[0] + 46 * Math.cos(rad(110)), B[1] - 46 * Math.sin(rad(110))];
                  return [
                    s('path', { d: `M${B[0]} ${B[1]} L${B[0] + 46} ${B[1]} A46 46 0 0 0 ${e[0]} ${e[1]} Z`, class: 'fl-violet', opacity: 0.35 }),
                    s('path', { d: `M${A} L${B} L${C} Z`, class: 'fl-card', stroke: 'var(--ink)', 'stroke-width': 3, 'stroke-linejoin': 'round' }),
                    s('line', { x1: B[0], y1: B[1], x2: 560, y2: B[1], stroke: 'var(--ink)', 'stroke-width': 3, 'stroke-dasharray': '8 6' }),
                    s('text', { x: B[0] + 34, y: B[1] - 50, class: 'lbl fl-violet', text: '?' }),
                    s('text', { x: A[0] + 50, y: A[1] - 14, class: 'lbl', text: '50°' }),
                    s('text', { x: C[0] - 4, y: C[1] + 52, 'text-anchor': 'middle', class: 'lbl', text: '60°' }),
                  ];
                },
              },
              prompt: "¿Qué tamaño tiene el ángulo exterior?",
              unit: '°',
              answer: 110,
              wrong: [
                { v: 70, why: r`70° es el ángulo interior en esa esquina. El ángulo exterior forma una línea recta con él.` },
                { v: 250, why: "El ángulo exterior y el ángulo interior en esa esquina suman 180°." },
              ],
              explain: r`El ángulo interior en esa esquina es $180° - 50° - 60° = 70°$. El ángulo exterior forma línea recta con él: $180° - 70° = 110°$.

Observa que $110° = 50° + 60°$. **Un ángulo exterior siempre es igual a la suma de los dos ángulos interiores opuestos.**`,
            },
            {
              type: 'explain',
              title: "Más allá de los triángulos",
              body: r`Sabes que los tres ángulos de un triángulo suman 180°. Para obtener una forma con más esquinas, **córtala en triángulos**.

Elige una esquina y dibuja líneas rectas desde ella hasta las otras esquinas. Un cuadrado se convierte en 2 triángulos. Los ángulos de esos 2 triángulos juntos llenan exactamente las 4 esquinas del cuadrado, por lo que los ángulos de un cuadrado suman $2 \times 180° = 360°$. (Comprueba: $4 \times 90° = 360°$.)

Utiliza el control deslizante para agregar lados y cuente los triángulos cada vez.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.25, xmax: 1.25, ymin: -1.15, ymax: 1.25, grid: false, axes: false,
                params: { n: { min: 3, max: 10, step: 1, value: 4, label: "Lados", color: 'violet', format: (v) => `lados ${v}` } },
                extra: ({ plot, p, s }) => {
                  const V = Array.from({ length: p.n }, (_, k) => [Math.cos(Math.PI / 2 + (2 * Math.PI * k) / p.n), Math.sin(Math.PI / 2 + (2 * Math.PI * k) / p.n)]);
                  const cols = ['fl-blue', 'fl-coral', 'fl-teal', 'fl-amber', 'fl-violet', 'fl-pink', 'fl-blue', 'fl-coral'];
                  const els = [];
                  for (let k = 1; k < p.n - 1; k++) els.push(poly(plot, s, [V[0], V[k], V[k + 1]], { class: cols[k - 1], opacity: 0.3, stroke: 'var(--ink-3)', 'stroke-width': 1.5 }));
                  els.push(poly(plot, s, V, { fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3, 'stroke-linejoin': 'round' }));
                  return els;
                },
                readout: (p) => `Lados ${p.n} → Triángulos ${p.n - 2} → los ángulos suman ${p.n - 2} × 180° = ${(p.n - 2) * 180}°`,
              },
              after: r`El patrón: 3 lados dan 1 triángulo, 4 lados dan 2, 5 lados dan 3, 6 lados dan 4. Siempre hay **2 triángulos menos que lados**.

¿Por qué 2 menos? Cada triángulo usa un lado de la forma, el lado opuesto a la esquina elegida. Sólo los 2 lados que tocan la esquina elegida no forman un triángulo propio.

::: key
Una forma con lados $n$ corta en triángulos $n - 2$, por lo que sus ángulos suman $(n - 2) \times 180°$.
:::

Ejemplo: un pentágono tiene 5 lados, por lo que se corta en triángulos $5 - 2 = 3$ y sus ángulos suman $3 \times 180° = 540°$.`,
            },
            {
              type: 'numeric',
              title: "Hexágono",
              prompt: "¿Cuánto suman los ángulos interiores de un hexágono (6 lados)?",
              unit: '°',
              answer: 720,
              wrong: [
                { v: 1080, why: r`Un hexágono se divide en triángulos $6 - 2 = 4$, no en 6.` },
                { v: 360, why: "Ese es el total de un cuadrilátero. Un hexágono tiene más esquinas." },
              ],
              explain: r`$(6 - 2) \times 180° = 4 \times 180° = 720°$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Señal de stop",
              prompt: "Un octágono regular (como una señal de alto) tiene 8 ángulos iguales. ¿Qué tan grande es cada uno?",
              unit: '°',
              answer: 135,
              wrong: [
                { v: 1080, why: "Ese es el total de los ocho ángulos. Dividir por 8." },
                { v: 45, why: r`$360° / 8 = 45°$ es el ángulo *exterior* en cada esquina. El ángulo interior es $180° - 45°$.` },
              ],
              explain: r`Total: $(8 - 2) \times 180° = 1080°$. Cada ángulo: $1080° / 8 = 135°$.`,
            },
          ],
          recap: [
            "Los ángulos de cualquier triángulo suman 180°. La prueba utiliza una línea paralela a un lado.",
            "Un ángulo exterior es igual a la suma de los dos ángulos interiores opuestos.",
            r`Los ángulos interiores de un polígono de lados $n$ suman $(n-2) \times 180°$.`,
          ],
        },
      ],
    },
    {
      title: "Área",
      summary: "Cortar, deslizar y reorganizar.",
      lessons: [
        {
          id: 'area-rearranging',
          title: "Cortar y deslizar",
          summary: "Paralelogramos, triángulos, trapecios.",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Cortar y deslizar",
              body: r`Corta un triángulo en un extremo del paralelogramo y deslízalo hacia el otro extremo. Arrastra el control deslizante.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.5, xmax: 9.5, ymin: -0.8, ymax: 5, grid: 1, axes: false,
                params: { t: { min: 0, max: 1, step: 0.01, value: 0, label: "diapositiva", color: 'coral', format: (v) => `${Math.round(v * 100)}%` } },
                extra: ({ plot, p, s }) => {
                  const k = ease(p.t) * 6;
                  return [
                    poly(plot, s, [[3, 0], [6, 0], [9, 4], [3, 4]], { class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 3 }),
                    poly(plot, s, [[0 + k, 0], [3 + k, 0], [3 + k, 4]], { class: 'fl-coral', opacity: 0.55, stroke: 'var(--coral)', 'stroke-width': 3 }),
                  ];
                },
                readout: (p) => (p.t > 0.98 ? r`Un rectángulo $6 \times 4$: área $= 24$` : r`Mismas piezas, misma zona`),
              },
              after: r`No se agrega ni elimina nada, por lo que el área permanece igual. El paralelogramo se convierte en un rectángulo con la misma base y la misma altura:
$$A = b \times h$$`,
            },
            {
              type: 'numeric',
              title: "Un rectángulo inclinado",
              body: r`Este paralelogramo tiene una base de 6, un lado inclinado de 5 y una altura de 4.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.5, xmax: 9.5, ymin: -0.8, ymax: 5, grid: 1, axes: false,
                extra: ({ plot, s }) => [
                  poly(plot, s, [[0, 0], [6, 0], [9, 4], [3, 4]], { class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 3 }),
                  seg(plot, s, [3, 4], [3, 0], { stroke: 'var(--coral)', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }),
                  rightMark(plot, s, [3, 4], [3, 0], [6, 0]),
                  label(plot, s, [3, 0], '6', 0, 24), label(plot, s, [1.5, 2], '5', -16, 0), label(plot, s, [3, 2], '4', 14, 0, { class: 'lbl fl-coral' }),
                ],
              },
              prompt: "¿Cuál es su área?",
              answer: 24,
              wrong: [
                { v: 30, why: "Eso usa el lado inclinado. El área necesita la altura perpendicular." },
                { v: 20, why: "Base por altura: 6×4." },
                { v: 12, why: "Eso es la mitad. Un paralelogramo no es un triángulo." },
              ],
              explain: r`Área $= \text{base} \times \text{altura} = 6 \times 4 = 24$. El lado inclinado no importa, exactamente como se mostró al cortar y deslizar.`,
            },
            {
              type: 'explain',
              title: "Los triangulos son la mitad",
              body: r`Dos copias idénticas de cualquier triángulo encajan formando un paralelogramo con la misma base y altura. Entonces el área de un triángulo es la mitad de eso:
$$A = \tfrac12\, b\, h$$`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.5, xmax: 10.5, ymin: -0.8, ymax: 5, grid: 1, axes: false,
                params: { t: { min: 0, max: 1, step: 0.01, value: 1, label: "copiar", color: 'teal', format: (v) => `${Math.round(v * 100)}%` } },
                extra: ({ plot, p, s }) => {
                  const e = ease(p.t);
                  // the copy is the triangle rotated 180° about the midpoint of side B–C
                  const A = [0, 0], B = [6, 0], C = [2, 4];
                  const M = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2];
                  const rot = (P) => [2 * M[0] - P[0], 2 * M[1] - P[1]];
                  const copy = [A, B, C].map((P) => { const Q = rot(P); return [lerp(P[0] + 3, Q[0], e), lerp(P[1], Q[1], e) + (1 - e) * 0]; });
                  return [
                    poly(plot, s, [A, B, C], { class: 'fl-teal-soft', stroke: 'var(--teal)', 'stroke-width': 3 }),
                    poly(plot, s, copy, { class: 'fl-amber', opacity: 0.45, stroke: 'var(--amber)', 'stroke-width': 3 }),
                  ];
                },
              },
            },
            {
              type: 'numeric',
              title: "Área del triángulo",
              prompt: "Un triángulo tiene una base de 10 y una altura de 7. ¿Cuál es su área?",
              answer: 35,
              wrong: [{ v: 70, why: r`Ese es el paralelogramo formado a partir de dos copias. El triángulo es la mitad.` }, { v: 17, why: "El área multiplica la base y la altura. No los agregues." }],
              explain: r`$A = \tfrac12 \times 10 \times 7 = 35$.`,
            },
            {
              type: 'mcq',
              title: "Desliza la parte superior",
              body: r`La base de este triángulo es fija. Arrastra la esquina superior hacia la izquierda y hacia la derecha a lo largo de la línea discontinua.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2, xmax: 12, ymin: -0.8, ymax: 5, grid: 1, axes: false,
                params: { cx: { min: -1.5, max: 11.5, step: 0.25, value: 3, slider: false } },
                points: [{ x: (p) => p.cx, y: () => 4, drag: { x: 'cx' }, color: 'violet' }],
                extra: ({ plot, p, s }) => [
                  seg(plot, s, [-2, 4], [12, 4], { stroke: 'var(--ink-3)', 'stroke-width': 2, 'stroke-dasharray': '6 6' }),
                  poly(plot, s, [[3, 0], [7, 0], [p.cx, 4]], { class: 'fl-violet-soft', stroke: 'var(--violet)', 'stroke-width': 3, 'stroke-linejoin': 'round' }),
                ],
              },
              prompt: "¿Qué sucede con el área mientras arrastras?",
              choices: [
                { t: "sigue igual", ok: true },
                { t: "Se hace más grande a medida que el triángulo se inclina más.", why: "El triángulo adquiere lados más largos a medida que se inclina, pero su base y altura no cambian." },
                { t: "Es más grande cuando la parte superior está justo encima del medio.", why: r`El área sólo depende de la base y la altura, y ninguna de esas cambios.` },
              ],
              explain: r`La base permanece en 4 y la altura permanece en 4 (la distancia entre las líneas paralelas), por lo que el área siempre es $\tfrac12 \times 4 \times 4 = 8$. Los triángulos muy estirados siguen teniendo la misma área.`,
            },
            {
              type: 'numeric',
              title: "Trapezoide",
              body: r`Un trapezoide tiene lados paralelos de longitud 5 y 9, y una altura de 4. Dos copias, una volteada, encajan en un paralelogramo con base $5 + 9$.`,
              widget: {
                kind: 'figure', h: 240, label: "Trapecio con lados paralelos 5 y 9 y altura 4", maxWidth: 480,
                draw: () => {
                  const u = 36, A = [300 - 4.5 * u, 200], B = [300 + 4.5 * u, 200], C = [300 + 2.5 * u - 30, 200 - 4 * u], Dd = [300 - 2.5 * u - 30, 200 - 4 * u];
                  return [D.poly([A, B, C, Dd], { fill: 'teal' }), D.sideLabel(A, B, '9', { off: -22, size: 17, color: 'ink' }), D.sideLabel(Dd, C, '5', { off: 16, size: 17, color: 'ink' }),
                    D.seg([C[0] - 40, C[1]], [C[0] - 40, 200], { dash: '6 5', width: 2 }), D.rightAngle([C[0] - 40, 200], [C[0] - 40, C[1]], [A[0], 200], 12), D.label(C[0] - 50, 130, '4', { size: 17, anchor: 'end' })];
                },
              },
              prompt: "¿Cuál es el área del trapezoide?",
              answer: 28,
              wrong: [
                { v: 56, why: r`Ese es el paralelogramo formado por dos copias. El trapezoide es la mitad.` },
                { v: 180, why: "Suma los lados paralelos, no los multipliques." },
              ],
              explain: r`Dos copias forman un paralelogramo con base $5 + 9 = 14$ y altura 4, área 56. Un trapezoide es la mitad: $A = \tfrac12 (a + b) h = \tfrac12 \times 14 \times 4 = 28$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "En la grilla",
              prompt: r`¿Cuál es el área del triángulo con esquinas $(0, 0)$, $(6, 0)$ y $(2, 5)$?`,
              answer: 15,
              wrong: [
                { v: 30, why: "Recuerda la ½ de un triángulo." },
                { v: 6, why: r`La altura es la coordenada $y$ de la esquina superior, 5.` },
              ],
              explain: r`La base corre a lo largo del eje $x$ de 0 a 6, por lo que es 6. La altura es qué tan lejos está la esquina superior por encima de la base: 5. Entonces $A = \tfrac12 \times 6 \times 5 = 15$.`,
            },
          ],
          recap: [
            r`Paralelogramo: $A = bh$, utilizando la altura perpendicular, no el lado inclinado.`,
            r`Triángulo: $A = \tfrac12 bh$. Trapezoide: $A = \tfrac12(a + b)h$.`,
            "Cortar y reorganizar no cambia el área. Es la clave de estas fórmulas.",
          ],
        },
        {
          id: 'pythagoras',
          title: "Pitágoras",
          summary: "La prueba más famosa.",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Cuadrados a los lados",
              body: r`En un triángulo rectángulo, los dos lados que forman el ángulo recto son los **catetos** ($\blue{a}$ y $\coral{b}$). El lado más largo, opuesto al ángulo recto, es la **hipotenusa** ($\teal{c}$).

Construye un cuadrado a cada lado. Los dos cuadrados más pequeños, $\blue{a^2} + \coral{b^2}$, tienen exactamente la misma área total que el grande, $\teal{c^2}$:
$$\blue{a}^2 + \coral{b}^2 = \teal{c}^2$$
Aquí las patas son 3 y 4: $9 + 16 = 25$. Para recuperar la hipotenusa de su cuadrado, pregunta qué número al cuadrado da 25. Esa es la **raíz cuadrada**: $c = \sqrt{25} = 5$.

Pruébelo en la siguiente diapositiva. Después de eso verás **por qué** la regla es cierta.`,
              widget: {
                kind: 'graph', equal: true, xmin: -4.4, xmax: 8.4, ymin: -4.6, ymax: 7.6, grid: false, axes: false,
                extra: ({ plot, s }) => {
                  const A = [0, 0], B = [4, 0], C = [0, 3];
                  return [
                    poly(plot, s, [[0, 0], [4, 0], [4, -4], [0, -4]], { class: 'fl-coral', opacity: 0.35, stroke: 'var(--coral)', 'stroke-width': 2 }),
                    poly(plot, s, [[0, 0], [0, 3], [-3, 3], [-3, 0]], { class: 'fl-blue', opacity: 0.35, stroke: 'var(--blue)', 'stroke-width': 2 }),
                    poly(plot, s, [[4, 0], [0, 3], [3, 7], [7, 4]], { class: 'fl-teal', opacity: 0.35, stroke: 'var(--teal)', 'stroke-width': 2 }),
                    poly(plot, s, [A, B, C], { class: 'fl-card', stroke: 'var(--ink)', 'stroke-width': 3 }),
                    label(plot, s, [-1.5, 1.5], 'a² = 9', 0, 6, { class: 'lbl fl-blue' }),
                    label(plot, s, [2, -2], 'b² = 16', 0, 6, { class: 'lbl fl-coral' }),
                    label(plot, s, [3.5, 3.5], 'c² = 25', 0, 6, { class: 'lbl fl-teal' }),
                  ];
                },
              },
            },
            {
              type: 'numeric',
              title: "El atajo",
              body: r`Caminas 3 cuadras al este y 4 cuadras al norte. Un pájaro vuela directamente desde el principio hasta el final.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.5, xmax: 6, ymin: -0.5, ymax: 4.6, grid: 1, axes: false,
                extra: ({ plot, s }) => [
                  seg(plot, s, [0, 0], [3, 0], { stroke: 'var(--blue)', 'stroke-width': 5, 'stroke-linecap': 'round' }),
                  seg(plot, s, [3, 0], [3, 4], { stroke: 'var(--coral)', 'stroke-width': 5, 'stroke-linecap': 'round' }),
                  seg(plot, s, [0, 0], [3, 4], { stroke: 'var(--teal)', 'stroke-width': 4, 'stroke-dasharray': '8 6' }),
                  rightMark(plot, s, [0, 0], [3, 0], [3, 4]),
                  label(plot, s, [1.5, 0], '3', 0, 24, { class: 'lbl fl-blue' }), label(plot, s, [3, 2], '4', 16, 0, { class: 'lbl fl-coral' }), label(plot, s, [1.5, 2], '?', -16, 0, { class: 'lbl fl-teal' }),
                ],
              },
              prompt: "¿Qué tan lejos vuela el pájaro, en bloques?",
              answer: 5,
              wrong: [
                { v: 7, why: "Esa es la ruta a pie. La línea recta es más corta que doblar la esquina." },
                { v: 3.5, why: "La diagonal es más larga que cualquiera de los dos lados, por lo que debe ser mayor que 4." },
              ],
              hint: r`Los dos paseos son las piernas: $a = 3$ y $b = 4$. Calcula $a^2 + b^2$, luego encuentra el número que lo eleva al cuadrado.`,
              explain: r`Los caminos son los catetos y el camino del pájaro es la hipotenusa: $c^2 = 3^2 + 4^2 = 9 + 16 = 25$. ¿Qué número al cuadrado es 25? Bloques $c = \sqrt{25} = 5$.`,
            },
            {
              type: 'explain',
              title: "Una prueba que puedes ver",
              body: r`Aquí hay un cuadrado grande de lado $a + b$, que contiene cuatro copias del triángulo. El espacio en blanco que queda es el cuadrado inclinado, $\teal{c^2}$.

Ahora **desliza** los triángulos dentro del cuadrado grande. Vigila el espacio sobrante.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.4, xmax: PS + 0.4, ymin: -0.4, ymax: PS + 0.4, grid: false, axes: false,
                params: { t: { min: 0, max: 1, step: 0.01, value: 0, label: "diapositiva", color: 'teal', format: (v) => `${Math.round(v * 100)}%` } },
                extra: ({ plot, p, s }) => {
                  const els = [poly(plot, s, [[0, 0], [PS, 0], [PS, PS], [0, PS]], { class: 'fl-teal', opacity: 0.25, stroke: 'var(--ink)', 'stroke-width': 3 })];
                  const cols = ['fl-blue', 'fl-coral', 'fl-violet', 'fl-amber'];
                  PY_TRI.forEach((T, i) => {
                    const k = ease(Math.max(0, Math.min(1, 3 * p.t - T.phase)));
                    const pts = T.pts.map(([x, y]) => [x + T.move[0] * k, y + T.move[1] * k]);
                    els.push(poly(plot, s, pts, { class: cols[i], opacity: 0.85, stroke: 'var(--card)', 'stroke-width': 2 }));
                  });
                  const show = (o) => Math.max(0, Math.min(1, o));
                  els.push(label(plot, s, [PS / 2, PS / 2], 'c²', 0, 8, { style: `font-size:28px;opacity:${show(1 - 3 * p.t)}` }));
                  els.push(label(plot, s, [PA / 2, PA / 2], 'a²', 0, 8, { style: `font-size:24px;opacity:${show(3 * p.t - 2)}` }));
                  els.push(label(plot, s, [PA + PB / 2, PA + PB / 2], 'b²', 0, 8, { style: `font-size:28px;opacity:${show(3 * p.t - 2)}` }));
                  return els;
                },
                readout: (p) => (p.t < 0.05 ? r`Espacio sobrante: un cuadrado, $c^2$` : p.t > 0.95 ? r`Espacio sobrante: dos cuadrados, $a^2 + b^2$` : "Las piezas se están desplazando…"),
              },
              after: r`El gran cuadrado y los cuatro triángulos nunca cambiaron, por lo que el área sobrante tampoco cambió. Antes era $c^2$. Después, es $a^2 + b^2$. entonces
$$a^2 + b^2 = c^2.$$
Esa es toda la prueba. Funciona para **todos** los triángulos rectángulos.`,
            },
            { /*anim:geometry*/
              type: 'explain',
              kicker: "Explora",
              title: "Cortar, deslizar, cortar",
              body: r`Una prueba diferente, cercana a la de Euclides. Una **cizalla** desliza un lado de una forma a lo largo de sí misma, como empujar una baraja de cartas: la base y la altura permanecen iguales, por lo que el **área nunca cambia**. Observa cómo los dos pequeños cuadrados se cortan, se deslizan hacia abajo y se cortan nuevamente.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.8, xmax: 7.8, ymin: -6.1, ymax: 7.7, grid: false, axes: false, maxWidth: 440,
                animate: { param: 't', speed: 0.45, max: 4.6, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const c = 5, AH = 3.2, h = 2.4, A = [0, 0], B = [c, 0], C = [AH, h], Hf = [AH, 0];
                  const ph = (k) => { const u = Math.min(1, Math.max(0, p.t - 0.3 - k * 1.25)); return u * u * (3 - 2 * u); };
                  const e1 = ph(0), e2 = ph(1), e3 = ph(2);
                  const add = (u, v, k = 1) => [u[0] + k * v[0], u[1] + k * v[1]];
                  const poly = (pts, o) => s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('') + 'Z', 'stroke-linejoin': 'round', ...o });
                  // one leg's square: its far side shears to vertical, slides down by c, then the slanted sides shear flat
                  const piece = (P, Q, nrm, side, foot) => {
                    // P is the corner on the hypotenuse, Q is C; square P, Q, Q + side*nrm, P + side*nrm
                    const far0 = add(P, nrm, side), far1 = add(P, [0, c]);
                    const shift = [(far1[0] - far0[0]) * e1, (far1[1] - far0[1]) * e1];
                    let pts = [P, Q, add(add(Q, nrm, side), shift), add(add(P, nrm, side), shift)];
                    pts = pts.map((q) => add(q, [0, -c * e2]));
                    // final vertical shear: corner points above Q's column drop to the hypotenuse level
                    const dy = (Q[1] - foot[1]) * e3;
                    pts = pts.map((q, i) => (i === 1 || i === 2 ? [q[0], q[1] - dy] : q));
                    return pts;
                  };
                  const els = [];
                  els.push(poly([A, B, add(B, [0, -c]), add(A, [0, -c])], { fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }));
                  els.push(s('line', { x1: plot.X(AH), x2: plot.X(AH), y1: plot.Y(0), y2: plot.Y(-c), stroke: 'var(--ink-3)', 'stroke-width': 1.2, 'stroke-dasharray': '3 5' }));
                  const pb = piece(A, C, [-0.6, 0.8], 4, Hf), pc = piece(B, C, [0.8, 0.6], 3, Hf);
                  els.push(poly(pb, { class: 'fl-blue', opacity: 0.6, stroke: 'var(--blue)', 'stroke-width': 2 }));
                  els.push(poly(pc, { class: 'fl-coral', opacity: 0.6, stroke: 'var(--coral)', 'stroke-width': 2 }));
                  els.push(poly([A, B, C], { class: 'fl-amber', stroke: 'var(--ink)', 'stroke-width': 2 }));
                  const mid = (pts) => [pts.reduce((a, q) => a + q[0], 0) / 4, pts.reduce((a, q) => a + q[1], 0) / 4];
                  const lab = ([x, y], text) => s('text', { x: plot.X(x), y: plot.Y(y) + 7, 'text-anchor': 'middle', class: 'lbl-math halo-text', style: 'font-size:max(calc(20px * var(--fs, 1)), var(--fmin, 0px))', text });
                  if (e2 < 0.3 || e3 > 0.7) els.push(lab(mid(pb), 'b²'), lab(mid(pc), 'a²'));
                  els.push(lab([AH / 2 + 0.9, -c - 0.55], e3 > 0.7 ? 'b² + a² = c²' : 'c²'));
                  return els;
                },
                readout: (p) => (p.t < 1.55 ? "Cizalla: cada cuadrado se inclina. Misma base, misma altura, misma área." : p.t < 2.8 ? "Deslizar: mueve cada forma hacia abajo, a través del triángulo." : "Vuelve a cortar: cada uno se convierte en un rectángulo dentro del cuadrado grande."),
              },
              after: r`El cuadrado {blue:blue} ($b^2$) se convierte en el rectángulo izquierdo, y el {coral:cuadrado coral} ($a^2$) en el derecho. Juntos llenan exactamente el cuadrado de la hipotenusa, entonces $a^2 + b^2 = c^2$. La línea de puntos, la altitud desde el ángulo recto, es donde se encuentran los dos rectángulos. Esta es la prueba de Euclides (Libro I, Proposición 47), animada: en lugar de mezclar triángulos, cada paso mantiene el área fija.`,
            },
            {
              type: 'numeric',
              title: "Encuentra la hipotenusa",
              prompt: r`Un triángulo rectángulo tiene los catetos 5 y 12. ¿Cuánto mide la hipotenusa?`,
              answer: 13,
              wrong: [
                { v: 17, why: "Agregaste los lados. Suma sus cuadrados y luego saca la raíz cuadrada." },
                { v: 169, why: r`Ese es $c^2$. Saca la raíz cuadrada.` },
              ],
              explain: r`$c^2 = 5^2 + 12^2 = 25 + 144 = 169$, entonces $c = \sqrt{169} = 13$.`,
            },
            {
              type: 'numeric',
              title: "Encontrar una pierna",
              body: r`Esta vez conoces la hipotenusa y quieres un cateto. Utilice la misma regla, $a^2 + b^2 = c^2$, y complete lo que sabe: $6^2 + b^2 = 10^2$, entonces $36 + b^2 = 100$. ¿Qué debe ser $b^2$? Luego saca su raíz cuadrada.`,
              prompt: r`La hipotenusa de un triángulo rectángulo es 10 y un cateto es 6. ¿Cuánto mide el otro cateto?`,
              answer: 8,
              wrong: [
                { v: Math.sqrt(136), tol: 0.01, why: r`La hipotenusa es el lado más largo, así que resta: $10^2 - 6^2$.` },
                { v: 4, why: r`No puedes simplemente restar las longitudes. Resta sus cuadrados: $100 - 36$.` },
              ],
              explain: r`$b^2 = c^2 - a^2 = 100 - 36 = 64$, entonces $b = 8$.`,
            },
            {
              type: 'mcq',
              title: "¿Está bien?",
              body: r`El teorema también funciona al revés: si $a^2 + b^2 = c^2$, el triángulo **tiene** un ángulo recto.`,
              prompt: "¿Qué longitudes de lados forman un triángulo rectángulo?",
              cols: 2,
              choices: [
                { t: '7, 24, 25', ok: true },
                { t: '5, 6, 7', why: r`$25 + 36 = 61 \ne 49$.` },
                { t: '2, 3, 4', why: r`$4 + 9 = 13 \ne 16$.` },
                { t: '6, 8, 11', why: r`$36 + 64 = 100 \ne 121$. (6, 8, 10 funcionarían).` },
              ],
              explain: r`$7^2 + 24^2 = 49 + 576 = 625 = 25^2$. ✓ Los constructores han utilizado durante mucho tiempo este "converso" para hacer esquinas cuadradas. Una cuerda con nudos que marcan 3, 4 y 5 unidades, tensada, forma un ángulo recto.`,
            },
            {
              type: 'numeric',
              title: "Distancia entre puntos",
              body: r`Para encontrar la distancia en línea recta entre dos puntos, dibuja un triángulo rectángulo: ve **a través** del primer punto, luego **hacia arriba** hasta el segundo. El espacio transversal y el espacio superior son los catetos y la distancia es la hipotenusa.`,
              prompt: r`¿A qué distancia están los puntos $(1, 2)$ y $(7, 10)$?`,
              answer: 10,
              wrong: [{ v: 14, why: r`Ese es $6 + 8$, caminando por la esquina. La distancia en línea recta utiliza $\sqrt{6^2 + 8^2}$.` }],
              explain: r`El espacio horizontal es $7 - 1 = 6$ y el espacio vertical es $10 - 2 = 8$. Estos son los catetos de un triángulo rectángulo: $\sqrt{36 + 64} = \sqrt{100} = 10$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Escalera",
              body: r`Una escalera de 5 m está apoyada contra una pared. Su pie está a 1,4 m de la pared.`,
              widget: {
                kind: 'figure', h: 290, label: "Una escalera de 5 m apoyada en una pared, con el pie a 1,4 m hacia afuera", maxWidth: 460,
                draw: () => {
                  const k = 48, W = 360, G = 245, foot = [W - 1.4 * k, G], top = [W, G - 4.8 * k];
                  const rungs = [...Array(9)].map((_, i) => { const p = D.mid(foot, top, (i + 1) / 10); return D.seg([p[0] - 9, p[1]], [p[0] + 9, p[1]], { color: 'amber', width: 3 }); });
                  return [D.box(W, 10, 40, G - 10, 'surface-2', { rx: 0 }), D.seg([W, 10], [W, G], { width: 3 }), ...D.ground(150, 440, G),
                    D.seg(foot, top, { color: 'amber', width: 7 }), ...rungs, D.rightAngle([W, G], [W, 100], [200, G], 14),
                    D.sideLabel(foot, top, '5 m', { off: 26, size: 16, color: 'ink' }), D.label((foot[0] + W) / 2, G + 30, '1.4 m', { size: 15 }),
                    D.label(W + 54, G - 2.4 * k, "¿altura?", { size: 15, anchor: 'start' })];
                },
              },
              prompt: "¿A qué altura de la pared llega?",
              unit: 'm',
              answer: 4.8,
              tol: 0.01,
              wrong: [
                { v: 3.6, tol: 0.01, why: "Resta los cuadrados, no las longitudes." },
                { v: 5.19, tol: 0.02, why: "La escalera es la hipotenusa, el lado más largo. Resta los cuadrados." },
              ],
              explain: r`$h^2 = 5^2 - 1.4^2 = 25 - 1.96 = 23.04$, entonces $h = 4.8$ m.`,
            },
          ],
          recap: [
            r`En un triángulo rectángulo, $a^2 + b^2 = c^2$, donde $c$ es la hipotenusa.`,
            "Reorganizar cuatro triángulos dentro de un cuadrado lo demuestra para cada triángulo rectángulo.",
            r`Lo contrario: si $a^2 + b^2 = c^2$, el ángulo opuesto a $c$ es un ángulo recto.`,
          ],
        },
      ],
    },
    {
      title: "Círculos y escala",
      summary: "π, y qué sucede cuando las formas crecen.",
      lessons: [
        {
          id: 'circles',
          title: "Círculos y π",
          summary: "De donde viene πr²",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "π es una relación",
              body: r`Para **cada** círculo, la circunferencia dividida por el diámetro es el mismo número:
$$\pi = \frac{C}{d} \approx 3.14159\ldots$$
Entonces $C = \pi d = 2\pi r$. Cambiar el tamaño: la proporción nunca cambia.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.4, xmax: 3.4, ymin: -3.2, ymax: 3.2, grid: 1, axes: false,
                params: { R: { min: 0.5, max: 3, step: 0.1, value: 2, label: '$r$', color: 'blue' } },
                curves: [{ param: { x: (t, p) => p.R * Math.cos(t), y: (t, p) => p.R * Math.sin(t), t0: 0, t1: 2 * Math.PI }, color: 'blue' }],
                extra: ({ plot, p, s }) => [seg(plot, s, [-p.R, 0], [p.R, 0], { stroke: 'var(--coral)', 'stroke-width': 3 })],
                readout: (p) => r`$C = ${(2 * Math.PI * p.R).toFixed(2)},\ d = ${(2 * p.R).toFixed(1)},\ C/d = ${((2 * Math.PI * p.R) / (2 * p.R)).toFixed(5)}$`,
              },
            },
            {
              type: 'numeric',
              title: "Una vuelta",
              body: r`Una rueda de 1 metro de ancho rueda por el suelo exactamente una vuelta completa.`,
              prompt: "¿Aproximadamente qué distancia recorre? (Dé un decimal).",
              unit: 'm',
              answer: Math.PI,
              tol: 0.06,
              wrong: [
                { v: 1, why: "La distancia es la circunferencia de la rueda, que es mayor que su ancho. Imagínese el borde desenrollándose sobre el suelo." },
                { v: 2, tol: 0.05, why: "Un poco más que eso. La circunferencia es poco más de 3 veces el diámetro." },
              ],
              explain: r`Una vuelta deja todo el borde en el suelo: la **circunferencia**. Para un diámetro de 1 m, eso es $\pi \approx 3.14$ m.`,
            },
            {
              type: 'explain',
              title: "Desenrollando el área",
              body: r`Corta un círculo en rodajas iguales, como una pizza. Luego colóquelos en una fila, alternando la punta hacia arriba y hacia abajo. Agrega más rebanadas:`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.4, xmax: 3.6, ymin: -0.25, ymax: 1.3, grid: false, axes: false,
                params: { n: { min: 4, max: 60, step: 2, value: 8, label: "rebanadas", color: 'coral', format: (v) => `${v}` } },
                extra: ({ plot, p, s }) => {
                  const rr = 1, th = (2 * Math.PI) / p.n, c = 2 * rr * Math.sin(th / 2), hh = rr * Math.cos(th / 2);
                  const els = [];
                  const sector = (apex, dir, cls) => {
                    // dir = +1: tip at the bottom, arc on top; -1: tip at the top
                    const a0 = dir > 0 ? Math.PI / 2 + th / 2 : -Math.PI / 2 + th / 2;
                    const a1 = dir > 0 ? Math.PI / 2 - th / 2 : -Math.PI / 2 - th / 2;
                    const P = (a) => [apex[0] + rr * Math.cos(a), apex[1] + rr * Math.sin(a)];
                    const p0 = P(a0), p1 = P(a1);
                    const R = plot.X(rr) - plot.X(0);
                    return s('path', { d: `M${plot.X(apex[0])} ${plot.Y(apex[1])} L${plot.X(p0[0])} ${plot.Y(p0[1])} A${R} ${R} 0 0 1 ${plot.X(p1[0])} ${plot.Y(p1[1])} Z`, class: cls, opacity: 0.75, stroke: 'var(--card)', 'stroke-width': 1 });
                  };
                  for (let j = 0; j < p.n / 2; j++) {
                    els.push(sector([j * c + c / 2, 0], 1, 'fl-blue'));
                    els.push(sector([j * c + c, hh], -1, 'fl-coral'));
                  }
                  const width = (p.n / 2) * c;
                  els.push(seg(plot, s, [c / 2, -0.12], [c / 2 + width, -0.12], { stroke: 'var(--ink-3)', 'stroke-width': 1.5 }));
                  els.push(label(plot, s, [c / 2 + width / 2, -0.12], `≈ half the circumference = πr`, 0, 18, { style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))' }));
                  return els;
                },
                readout: (p) => r`Ancho $\approx ${((p.n / 2) * 2 * Math.sin(Math.PI / p.n)).toFixed(3)}$ (y $\pi = 3.142$), alto $\approx ${Math.cos(Math.PI / p.n).toFixed(3)}$ (para $r = 1$)`,
              },
              after: r`Con más cortes, la forma se convierte en un **rectángulo**. Su altura es el radio $r$. Su ancho es la mitad de la circunferencia, $\pi r$, porque la mitad de la corteza está en la parte superior y la otra mitad en la parte inferior. entonces
$$A = \pi r \times r = \pi r^2.$$`,
            },
            { /*anim2:geometry*/
              type: 'explain',
              kicker: "Explora",
              title: "Pelar la cebolla",
              body: r`Otra forma de entrar. Piense en el círculo (radio 1) como si tuviera muchos **anillos** delgados, como una cebolla. Corta cada anillo en la parte superior y enderézalo, manteniendo fija la punta inferior.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.4, xmax: 3.4, ymin: -1.25, ymax: 1.15, grid: false, axes: false, maxWidth: 620,
                animate: { param: 't', speed: 1, max: 10, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const u = onionU(p.t), N = 14, w = (plot.X(1) - plot.X(0)) / N, els = [];
                  for (let i = 0; i < N; i++) {
                    const r = (i + 0.5) / N, pts = ringPts(r, u, 0);
                    els.push(s('path', { d: pts.map(([x, y], j) => `${j ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(''), fill: 'none', stroke: i % 2 ? 'var(--teal)' : 'var(--blue)', 'stroke-width': w * 1.02, opacity: 0.75 }));
                  }
                  if (u > 0.98) {
                    const tri = [[0, 0], [Math.PI, -1], [-Math.PI, -1]];
                    els.push(s('path', { d: tri.map(([x, y], j) => `${j ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('') + 'Z', fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2, 'stroke-dasharray': '6 4' }));
                    els.push(s('text', { x: plot.X(0), y: plot.Y(-1) + 18, 'text-anchor': 'middle', class: 'halo-text', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));fill:var(--ink-2)', text: 'base 2πr' }));
                    els.push(s('text', { x: plot.X(0.12), y: plot.Y(-0.45), class: 'halo-text', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));fill:var(--ink-2)', text: "altura r" }));
                  }
                  return els;
                },
                readout: (p) => (onionU(p.t) < 0.98 ? `desenrollado: ${fix(100 * onionU(p.t), 0)}%` : "un triángulo: área $= \\frac12 \\times 2\\pi r \\times r = \\pi r^2$"),
              },
              after: r`Cada anillo se convierte en una tira delgada tan larga como su circunferencia, $2\pi \times$ (su radio). La tira más externa tiene una longitud $2\pi r$ y se encogen constantemente hasta quedar en nada en el centro, por lo que juntas forman un **triángulo** con base $2\pi r$ y altura $r$. Su área, $\frac12 \times 2\pi r \times r = \pi r^2$, es el área del círculo. Con anillos cada vez más finos, los bordes escalonados desaparecen y la coincidencia se vuelve exacta; ésta es la idea de integración, siglos antes del cálculo.`,
            },
            {
              type: 'numeric',
              title: "Área",
              prompt: "Un círculo tiene radio 3. ¿Su área es cuántas veces π?",
              lhs: r`$A =$`,
              unit: r`$\times\,\pi$`,
              answer: 9,
              wrong: [
                { v: 6, why: r`Ese es $2r$, usado para la circunferencia. El área utiliza $r^2$.` },
                { v: 36, why: r`$\pi r^2$ usa el radio, 3, no el diámetro, 6.` },
              ],
              explain: r`$A = \pi r^2 = \pi \times 3^2 = 9\pi \approx 28.3$.`,
            },
            {
              type: 'mcq',
              title: "Oferta de pizza",
              prompt: "¿Qué te da más pizza: una pizza de 16 pulgadas o dos pizzas de 10 pulgadas? (Los tamaños son diámetros).",
              choices: [
                { t: "Una pizza de 16 pulgadas", ok: true },
                { t: "Dos pizzas de 10 pulgadas", why: r`Parece que 20 pulgadas superan a 16, pero el área crece con el **cuadrado** del radio: $8^2 = 64$ vs $2 \times 5^2 = 50$.` },
                { t: "son lo mismo", why: r`Compara las áreas: $64\pi$ y $50\pi$.` },
              ],
              explain: r`16 pulgadas: $\pi \times 8^2 = 64\pi$. Dos de 10 pulgadas: $2 \times \pi \times 5^2 = 50\pi$. La pizza individual grande tiene aproximadamente un 28% más.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Cuerda alrededor de la Tierra",
              body: r`Una cuerda de unos 40.000 kilómetros de largo está enrollada firmemente alrededor del ecuador de la Tierra. Debes elevarlo para que flote a 1 metro del suelo **en todos los sentidos**.`,
              prompt: "¿Cuánta cuerda extra necesitas?",
              unit: 'm',
              answer: 2 * Math.PI,
              tol: 0.05,
              wrong: [
                { v: 1, why: r`El radio aumenta 1 m, pero la circunferencia es $2\pi r$, por lo que crece $2\pi \times 1$.` },
                { v: Math.PI, tol: 0.05, why: r`La circunferencia es $2\pi r$, no $\pi r$.` },
              ],
              explain: r`$C = 2\pi r$. Al elevar la cuerda 1 m, $r$ aumenta en 1, por lo que $C$ crece en $2\pi \times 1 \approx 6.28$ m. ¡Son sólo unos 6 metros, por muy grande que sea el planeta! La respuesta no depende en absoluto del tamaño de la Tierra.`,
            },
          ],
          recap: [
            r`$\pi = C / d$ para cada círculo, entonces $C = 2\pi r$.`,
            r`Cortar un círculo y reorganizar los cortes da un rectángulo de $\pi r \times r$, entonces $A = \pi r^2$.`,
            "El área crece con el cuadrado del radio.",
          ],
        },
        {
          id: 'scaling',
          title: "Escalado",
          summary: "Formas similares y la ley del cuadrado-cubo",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Longitudes, áreas, volúmenes.",
              body: r`Escale una forma por un factor $k$ (manteniendo sus proporciones) y obtendrá una forma **similar**:

- las longitudes se multiplican por $k$,
- las áreas se multiplican por $k^2$,
- los volúmenes se multiplican por $k^3$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.3, xmax: 9, ymin: -0.3, ymax: 4.6, grid: 1, axes: false,
                params: { k: { min: 1, max: 4, step: 0.5, value: 2, label: '$k$', color: 'violet' } },
                extra: ({ plot, p, s }) => [
                  poly(plot, s, [[0, 0], [1, 0], [1, 1], [0, 1]], { class: 'fl-blue', opacity: 0.6, stroke: 'var(--blue)', 'stroke-width': 2 }),
                  poly(plot, s, [[2, 0], [2 + p.k, 0], [2 + p.k, p.k], [2, p.k]], { class: 'fl-violet', opacity: 0.25, stroke: 'var(--violet)', 'stroke-width': 3 }),
                ],
                readout: (p) => r`lado $\times ${fix(p.k, 1)}$, $\;$ área $\times ${fix(p.k * p.k, 2)}$, $\;$ volumen de un cubo $\times ${fix(p.k ** 3, 3)}$`,
              },
            },
            {
              type: 'mcq',
              title: "Duplicarlo",
              prompt: "Duplicas cada lado de un cuadrado. ¿Qué pasa con su área?",
              cols: 2,
              choices: [
                { t: "Se vuelve 4 veces más grande", ok: true },
                { t: "se duplica", why: "Tanto el ancho **como** el alto se duplican: 2×2." },
                { t: "Se vuelve 8 veces más grande.", why: r`8 sería para el volumen de un cubo: $2 \times 2 \times 2$.` },
              ],
              explain: r`Un cuadrado $1 \times 1$ se convierte en un cuadrado $2 \times 2$, que contiene cuatro del original.`,
            },
            {
              type: 'numeric',
              title: "Triángulos semejantes",
              body: r`Un triángulo tiene lados 3, 4 y 5. Un triángulo semejante tiene un lado más corto de 9.`,
              prompt: "¿Cuánto mide su lado más largo?",
              answer: 15,
              wrong: [{ v: 11, why: r`Las formas similares se **multiplican**, no se suman. $9 / 3 = 3$, entonces cada lado es 3 veces más largo.` }],
              explain: r`El factor de escala es $9 / 3 = 3$, por lo que el lado más largo es $5 \times 3 = 15$.`,
            },
            {
              type: 'numeric',
              title: "Sombras",
              body: r`Un poste de 2 m proyecta una sombra de 3 m. En el mismo momento, un árbol proyecta una sombra de 15 m. Los rayos del sol forman el mismo ángulo en ambos, por lo que los triángulos son semejantes.`,
              widget: {
                kind: 'figure', w: 600, h: 230, label: "Poste y árbol con sombras",
                draw: ({ s }) => [
                  s('line', { x1: 20, y1: 200, x2: 580, y2: 200, stroke: 'var(--ink)', 'stroke-width': 3 }),
                  s('line', { x1: 60, y1: 200, x2: 60, y2: 166, stroke: 'var(--ink)', 'stroke-width': 5 }),
                  s('line', { x1: 60, y1: 166, x2: 111, y2: 200, stroke: 'var(--amber)', 'stroke-width': 2, 'stroke-dasharray': '5 5' }),
                  s('line', { x1: 60, y1: 205, x2: 111, y2: 205, stroke: 'var(--ink-3)', 'stroke-width': 6 }),
                  s('text', { x: 46, y: 186, 'text-anchor': 'end', class: 'lbl', text: '2 m' }),
                  s('text', { x: 86, y: 224, 'text-anchor': 'middle', class: 'lbl', text: '3 m' }),
                  s('line', { x1: 230, y1: 200, x2: 230, y2: 30, stroke: 'var(--teal)', 'stroke-width': 8 }),
                  s('circle', { cx: 230, cy: 50, r: 34, class: 'fl-teal', opacity: 0.6 }),
                  s('line', { x1: 230, y1: 30, x2: 485, y2: 200, stroke: 'var(--amber)', 'stroke-width': 2, 'stroke-dasharray': '5 5' }),
                  s('line', { x1: 230, y1: 205, x2: 485, y2: 205, stroke: 'var(--ink-3)', 'stroke-width': 6 }),
                  s('text', { x: 360, y: 224, 'text-anchor': 'middle', class: 'lbl', text: '15 m' }),
                  s('text', { x: 214, y: 120, 'text-anchor': 'end', class: 'lbl', text: '?' }),
                ],
              },
              prompt: "¿Qué altura tiene el árbol?",
              unit: 'm',
              answer: 10,
              wrong: [
                { v: 22.5, why: r`La sombra del árbol es 5 veces la sombra del poste, por lo que el árbol tiene 5 veces la altura del poste: $5 \times 2$.` },
                { v: 14, why: "Los triángulos semejantes se escalan multiplicando, no sumando." },
              ],
              explain: r`La sombra del árbol es $15 / 3 = 5$ veces más larga, por lo que el árbol mide $5 \times 2 = 10$ m de altura. Se dice que Tales de Mileto midió la altura de una pirámide egipcia precisamente de esta manera, alrededor del año 600 a.C.`,
            },
            {
              type: 'numeric',
              title: "Área del mapa",
              body: r`En un mapa de 1:50.000, 2 cm representan 1 km.`,
              prompt: "Un parque cuadrado mide 2 cm por 2 cm en el mapa. ¿Cuál es su área real?",
              unit: 'km²',
              answer: 1,
              wrong: [
                { v: 4, why: r`2 cm en el mapa son 1 km en la vida real, por lo que el parque mide $1 \times 1$ km.` },
                { v: 2, why: "Cada lado mide 1 km, por lo que el área es 1 km × 1 km." },
              ],
              explain: r`Cada lado de 2 cm mide 1 km, por lo que el parque mide $1 \text{ km} \times 1 \text{ km} = 1$ km². El área del mapa es de 4 cm² y el factor de escala del área es $50{,}000^2 = 2.5$ mil millones.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Por qué los gigantes no pueden existir",
              body: r`Imagínese un gigante construido exactamente como un humano, pero 10 veces más alto. Su peso depende de su volumen. La fuerza de los huesos de las piernas depende del área de la sección transversal de los huesos.`,
              prompt: "¿Cómo se compara la tensión sobre los huesos del gigante con la de un humano?",
              choices: [
                { t: "10 veces mayor", ok: true },
                { t: "lo mismo", why: r`El peso crece $10^3 = 1000$, pero el área ósea sólo $10^2 = 100$.` },
                { t: "100 veces mayor", why: r`La tensión es fuerza por área: $1000 / 100 = 10$.` },
                { t: "1000 veces mayor", why: r`El peso es 1000 veces mayor, pero se distribuye sobre huesos con un área 100 veces mayor.` },
              ],
              explain: r`Peso $\times 10^3 = 1000$. Sección transversal ósea $\times 10^2 = 100$. Estrés (fuerza por área) $\times \frac{1000}{100} = 10$. Los huesos del gigante se romperían.

Galileo planteó este argumento en 1638. Por eso los elefantes tienen proporcionalmente patas mucho más gruesas que las gacelas, y por eso los insectos pueden ser tan fuertes para su tamaño.`,
            },
          ],
          recap: [
            r`La escala por $k$ multiplica las longitudes por $k$, las áreas por $k^2$ y los volúmenes por $k^3$.`,
            "Los triángulos semejantes tienen ángulos iguales y lados proporcionales. Por eso las sombras pueden medir alturas.",
            "La ley del cuadrado-cubo limita el tamaño que pueden alcanzar los animales y las estructuras.",
          ],
        },
      ],
    },
    {
      title: "Mover y medir",
      summary: "Transformaciones, congruencia y coordenadas.",
      lessons: [
        {
          id: 'transformations',
          title: "Transformaciones",
          summary: "Deslizar, voltear y girar",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Movimientos rígidos",
              body: r`Tres formas de mover una forma sin cambiar su tamaño o forma:

- **Traducción**: desliza cada punto la misma distancia en la misma dirección.
- **Reflexión**: voltear a través de una línea de espejo; cada punto aterriza a la misma distancia en el otro lado.
- **Rotación**: girar alrededor de un centro fijo en algún ángulo.

Las formas que pueden coincidir con estos movimientos son **congruentes**: copias idénticas.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Girar para igualar",
              prompt: r`Gira la forma azul alrededor del origen (el punto negro) hasta que aterrice exactamente en el contorno discontinuo.`,
              widget: {
                kind: 'graph', equal: true, xmin: -5, xmax: 5, ymin: -1, ymax: 5, grid: 1, axes: false, maxWidth: 520,
                params: { a: { min: 0, max: 345, step: 15, value: 0, label: "rotación", color: 'blue', format: (v) => `${v}° en sentido antihorario` } },
                extra: ({ plot, p, s }) => [
                  poly(plot, s, LSHAPE.map((q) => rot(q, 90)), { fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }),
                  poly(plot, s, LSHAPE.map((q) => rot(q, p.a)), { class: 'fl-blue', opacity: 0.55, stroke: 'var(--blue)', 'stroke-width': 2.5 }),
                  s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 6, class: 'fl-ink' }),
                ],
                readout: (p) => r`girado $${p.a}°$ sobre el origen`,
                goal: (p) => p.a === 90,
                hint: "El contorno se ha girado un cuarto de vuelta en el sentido contrario a las agujas del reloj.",
                solution: { a: 90 },
              },
              explain: r`Un cuarto de vuelta: $90°$ en sentido antihorario. Cada punto se mantiene a la misma distancia del centro, por lo que se conservan las longitudes y los ángulos. Una rotación de $90°$ envía el punto $(x, y)$ a $(-y, x)$.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Imagen reflejada",
              prompt: r`Arrastra el punto de coral hasta el reflejo de $A(2, 5)$ en la línea discontinua del espejo $y = x$.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 7, ymin: 0, ymax: 7, grid: 1, maxWidth: 420,
                params: { x: { min: 0, max: 7, step: 0.5, value: 4, slider: false }, y: { min: 0, max: 7, step: 0.5, value: 6, slider: false } },
                curves: [{ f: (x) => x, color: 'ink', dash: true, width: 2 }],
                points: [{ x: () => 2, y: () => 5, color: 'blue', label: 'A', labelDx: -14, labelDy: -10 }, { x: (p) => p.x, y: (p) => p.y, drag: { x: 'x', y: 'y' }, color: 'coral', label: "A'", labelDx: 12, labelDy: -10 }],
                readout: (p) => r`$A' = (${fix(p.x, 1)}, ${fix(p.y, 1)})$`,
                goal: (p) => p.x === 5 && p.y === 2,
                hint: "Reflejar en y = x intercambia las coordenadas.",
                solution: { x: 5, y: 2 },
              },
              explain: r`$(2, 5) \to (5, 2)$: reflejar en $y = x$ intercambia las coordenadas. El segmento $AA'$ es perpendicular al espejo y cortado por él por la mitad, como en cualquier reflejo.`,
            },
            {
              type: 'numeric',
              title: "Simetria",
              prompt: r`¿Cuántos ejes de simetría reflectante tiene un hexágono regular?`,
              answer: 6,
              wrong: [{ v: 3, why: "Hay 3 líneas que pasan por esquinas opuestas y 3 más que pasan por los puntos medios de lados opuestos." }, { v: 12, why: "Eso cuenta sus simetrías, incluidas las rotaciones. Cuenta sólo las líneas especulares." }],
              explain: r`Tres líneas especulares que pasan por vértices opuestos y tres que pasan por puntos medios de aristas opuestas: 6. También tiene simetría rotacional de orden 6 (giros de $60°$). Un polígono regular de $n$ lados tiene $n$ ejes de simetría.`,
            },
            {
              type: 'numeric',
              title: "Dos espejos giran",
              prompt: r`Reflejar en una línea y luego en una segunda línea que la cruza en $30°$ da una rotación alrededor del punto de cruce. ¿En qué ángulo?`,
              unit: '°',
              answer: 60,
              explain: r`El doble del ángulo entre los espejos: $60°$. Los caleidoscopios usan esto: dos espejos en $60°$ dividen la vista en 6 cuñas, el original más 5 copias reflejadas, construidas a partir de rotaciones de $120°$ y reflejos.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Dos espejos",
              prompt: r`Refleja una forma en una línea especular y luego refleja el resultado en una segunda línea especular **paralela** a la primera, a 3 cm de distancia. ¿Qué movimiento tiene el mismo efecto?`,
              choices: [
                { t: "Una traslación de 6 cm, perpendicular a los espejos.", ok: true },
                { t: "Una traslación de 3 cm.", why: "Seguimiento de un punto: termina al doble del espacio entre los espejos de distancia." },
                { t: "Una rotación de 180°", why: "Eso es lo que sucede cuando los dos espejos se cruzan en ángulo recto. Los espejos paralelos dan una traducción." },
              ],
              explain: r`Un punto situado a una distancia $d$ del primer espejo se desplaza hacia el otro lado, luego la segunda reflexión lo continúa: en total se desplaza $2 \times 3 = 6$ cm. Dos reflejos en espejos **cruzados** dan una rotación del doble del ángulo entre ellos.`,
            },
          ],
          recap: [
            "Las traslaciones, reflexiones y rotaciones preservan longitudes y ángulos.",
            r`La reflexión en $y = x$ intercambia coordenadas; Al girar $90°$ se envía $(x, y)$ a $(-y, x)$.`,
            "Dos reflexiones realizan una traslación (espejos paralelos) o una rotación (espejos cruzados).",
          ],
        },
        {
          id: 'congruence',
          title: "Congruencia y semejanza",
          summary: "¿Cuándo son dos triángulos iguales?",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Suficiente información",
              body: r`¿Cuánto necesitas saber para precisar un triángulo por completo? Cualquiera de estos es suficiente para garantizar que dos triángulos sean **congruentes**:

- **SSS**: los tres lados coinciden.
- **SAS**: dos lados y el ángulo **entre** ellos coinciden.
- **ASA**: dos ángulos y el lado entre ellos coinciden.

Pero cuidado **SSA**: dos lados y un ángulo que no está entre ellos.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "El caso ambiguo",
              prompt: r`El triángulo discontinuo tiene $AB = 5$, el ángulo $A = 30°$ y $BC = 3$. Desliza $C$ a lo largo del rayo para encontrar un triángulo **diferente** con exactamente las mismas tres medidas.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.5, xmax: 6.5, ymin: -0.7, ymax: 3.6, grid: false, axes: false, maxWidth: 540,
                params: { t: { min: 1, max: 6.5, step: 0.01, value: 4, label: 'AC', color: 'coral', format: (v) => v.toFixed(2) } },
                extra: ({ plot, p, s }) => {
                  const C1 = SSA_C(2.672), C = SSA_C(p.t), R = SSA_C(6.6);
                  return [
                    seg(plot, s, [0, 0], R, { stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '3 4' }),
                    poly(plot, s, [[0, 0], [5, 0], C1], { fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }),
                    poly(plot, s, [[0, 0], [5, 0], C], { class: 'fl-coral', opacity: 0.25, stroke: 'var(--coral)', 'stroke-width': 3 }),
                    s('circle', { cx: plot.X(5), cy: plot.Y(0), r: (plot.X(3) - plot.X(0)), fill: 'none', stroke: 'var(--teal)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }),
                    label(plot, s, [0, 0], 'A', -10, 18), label(plot, s, [5, 0], 'B', 10, 18), label(plot, s, C, 'C', 0, -12),
                  ];
                },
                readout: (p) => r`$AB = 5$, $\angle A = 30°$, $BC = ${SSA_BC(p.t).toFixed(2)}$`,
                goal: (p) => Math.abs(SSA_BC(p.t) - 3) < 0.02 && p.t > 4.5,
                hint: "C debe estar en el círculo verde azulado (distancia 3 de B). ¿Por dónde más lo cruza el rayo?",
                solution: { t: 5.99 },
              },
              explain: r`El rayo cruza el círculo de radio 3 alrededor de $B$ **dos veces**, en $AC \approx 2.67$ y $AC \approx 5.99$. Mismos datos SSA, dos triángulos diferentes: por eso SSA no es una regla de congruencia.`,
            },
            {
              type: 'explain',
              title: "Triángulos semejantes",
              body: r`Dos triángulos son **similares** (misma forma, posiblemente diferente tamaño) si sus ángulos coinciden. Dado que los ángulos suman $180°$, hacer coincidir **dos** ángulos es suficiente: la regla **AA**. Los triángulos semejantes tienen todos sus lados en la misma proporción.

Un bello ejemplo: dibuja la altitud desde el ángulo recto de un triángulo rectángulo hasta la hipotenusa. Divide el triángulo en dos triángulos más pequeños, **ambos similares al original**.`,
            },
            {
              type: 'numeric',
              title: "La altitud",
              widget: {
                kind: 'figure', h: 250, label: "Triángulo rectángulo con la altura a la hipotenusa dividiéndola en 4 y 9", maxWidth: 500,
                draw: () => {
                  const k = 30, A = [100, 220], B = [100 + 13 * k, 220], H = [100 + 4 * k, 220], Cc = [100 + 4 * k, 220 - 6 * k];
                  return [D.poly([A, B, Cc], { fill: 'blue' }), D.seg(Cc, H, { color: 'coral', width: 3, dash: '7 5' }), D.rightAngle(Cc, A, B, 14), D.rightAngle(H, Cc, B, 12),
                    D.sideLabel(A, H, '4', { off: -22, size: 17, color: 'ink' }), D.sideLabel(H, B, '9', { off: -22, size: 17, color: 'ink' }), D.label(H[0] + 12, 140, 'h', { size: 19, color: 'coral', anchor: 'start', italic: true })];
                },
              },
              prompt: r`En un triángulo rectángulo, la altura a la hipotenusa la divide en partes de longitud 4 y 9. Por similitud, la altura $h$ satisface $\frac{h}{4} = \frac{9}{h}$. ¿Cuánto dura $h$?`,
              hint: r`Multiplica ambos lados de $\frac{h}{4} = \frac{9}{h}$ por $4h$: $h^2 = 4 \times 9$.`,
              answer: 6,
              wrong: [{ v: 6.5, why: r`Ese es el promedio. La similitud le da a $h^2 = 4 \times 9$.` }, { v: 36, why: r`Ese es $h^2$. Saca la raíz cuadrada.` }],
              explain: r`$h^2 = 4 \times 9 = 36$, entonces $h = 6$: la **media geométrica** de las dos piezas. Es la misma construcción que le da al $\sqrt{ab}$ un semicírculo.`,
            },
            {
              type: 'numeric',
              title: "Medir un árbol",
              prompt: r`Un poste de 2 m proyecta una sombra de 3 m. En el mismo momento, un árbol proyecta una sombra de 18 m. ¿Qué altura tiene el árbol?`,
              unit: 'm',
              answer: 12,
              explain: r`La luz del sol forma triángulos similares, por lo que $\frac{h}{18} = \frac23$ y $h = 12$ m. Se dice que Tales midió la altura de una pirámide de esta manera.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Áreas de triángulos semejantes",
              prompt: r`Dos triángulos semejantes tienen lados correspondientes de 6 cm y 9 cm. El más pequeño tiene una superficie de 20 cm². ¿Cuál es el área del triángulo más grande?`,
              unit: r`$\text{cm}^2$`,
              answer: 45,
              wrong: [{ v: 30, why: r`Las áreas escalan según el **cuadrado** de la relación de longitud: $\left(\frac96\right)^2 = 2.25$.` }],
              explain: r`Relación de longitud $\frac96 = 1.5$, por lo que la relación de área es $1.5^2 = 2.25$: $20 \times 2.25 = 45$ cm².`,
            },
          ],
          recap: [
            "SSS, SAS y ASA garantizan la congruencia; SSA puede dar dos triángulos diferentes.",
            "Dos ángulos coincidentes (AA) garantizan similitud; los triángulos semejantes tienen lados proporcionales.",
            "La altura a la hipotenusa es la media geométrica de las dos piezas.",
          ],
        },
        {
          id: 'coordinates',
          title: "Geometría en coordenadas",
          summary: "Geometria con numeros",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Puntos como números",
              body: r`La gran idea de René Descartes (1637): describir cada punto mediante las coordenadas $(x, y)$. Entonces la geometría se convierte en álgebra.

- **Punto medio** de $(x_1, y_1)$ y $(x_2, y_2)$: promedia las coordenadas, $\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)$.
- **Distancia**: Pitágoras en los espacios horizontales y verticales, $\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "A mitad de camino",
              prompt: r`Arrastra el punto hasta el punto medio de $A(1, 1)$ y $B(7, 5)$.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 8, ymin: 0, ymax: 6, grid: 1, maxWidth: 480,
                params: { x: { min: 0, max: 8, step: 0.5, value: 6, slider: false }, y: { min: 0, max: 6, step: 0.5, value: 2, slider: false } },
                extra: ({ plot, s }) => [seg(plot, s, [1, 1], [7, 5], { stroke: 'var(--ink-3)', 'stroke-width': 2 })],
                points: [{ x: () => 1, y: () => 1, color: 'blue', label: 'A', labelDx: -12, labelDy: 16 }, { x: () => 7, y: () => 5, color: 'blue', label: 'B', labelDx: 12, labelDy: -8 }, { x: (p) => p.x, y: (p) => p.y, drag: { x: 'x', y: 'y' }, color: 'coral' }],
                readout: (p) => r`$(${fix(p.x, 1)}, ${fix(p.y, 1)})$: distancia a $A$ = ${Math.hypot(p.x - 1, p.y - 1).toFixed(2)}, a $B$ = ${Math.hypot(p.x - 7, p.y - 5).toFixed(2)}`,
                goal: (p) => p.x === 4 && p.y === 3,
                hint: "Promedie las coordenadas x y promedie las coordenadas y.",
                solution: { x: 4, y: 3 },
              },
              explain: r`$\left(\frac{1 + 7}{2}, \frac{1 + 5}{2}\right) = (4, 3)$: igualmente lejos de ambos extremos y en el segmento.`,
            },
            {
              type: 'numeric',
              title: "Distancia",
              prompt: r`¿A qué distancia están los puntos $(-2, 1)$ y $(10, 6)$?`,
              answer: 13,
              wrong: [{ v: 17, why: "Esa es la distancia horizontal más vertical. La distancia en línea recta utiliza Pitágoras." }, { v: 169, why: "Esa es la distancia al cuadrado." }],
              explain: r`Huecos: $10 - (-2) = 12$ a lo largo y $6 - 1 = 5$ hacia arriba, por lo que $\sqrt{144 + 25} = \sqrt{169} = 13$. Observa las señales cuando una coordenada es negativa.`,
            },
            {
              type: 'explain',
              title: "Pendientes y líneas",
              body: r`La **pendiente** de una línea es cuánto se eleva en cada paso:
$$\text{pendiente} = \frac{\text{incremento vertical}}{\text{recorrido horizontal}} = \frac{y_2 - y_1}{x_2 - x_1}$$
De $(1, 1)$ a $(3, 5)$ la recta sube 4 mientras la cruza 2, por lo que su pendiente es $\frac42 = 2$.

Una recta con pendiente $m$ que cruza el eje $y$ en la altura $c$ tiene la ecuación $y = mx + c$. Para encontrar $c$, coloque cualquier punto de la recta en la ecuación: si $y = 2x + c$ pasa por $(1, 5)$, entonces $5 = 2 + c$, entonces $c = 3$.

Las líneas **perpendiculares** se encuentran en ángulo recto. Gire una línea 90° y "1 a través, $m$ arriba" se convierte en "$m$ atrás, 1 arriba", por lo que la pendiente se convierte en $-\frac{1}{m}$. Por ejemplo, las pendientes $3$ y $-\frac13$ son perpendiculares. Si ambas pendientes están definidas, su producto es $-1$. Una horizontal y una vertical también son perpendiculares, aunque la pendiente de la vertical no está definida.`,
            },
            {
              type: 'mcq',
              title: "Pendientes perpendiculares",
              prompt: r`Una recta tiene pendiente 2. ¿Cuál es la pendiente de una recta perpendicular a ella?`,
              cols: 4,
              choices: [
                { t: r`$-\tfrac12$`, ok: true },
                { t: r`$-2$`, why: "Las pendientes perpendiculares se multiplican hasta −1: 2 × (−1/2) = −1." },
                { t: r`$\tfrac12$`, why: "Al girar 90°, también se invierte el cartel." },
                { t: '2', why: "Esa es una línea paralela." },
              ],
              explain: r`Al girar una línea $90°$, "1 al otro lado, 2 hacia arriba" se convierte en "2 hacia atrás, 1 hacia arriba": pendiente $-\tfrac12$. Las pendientes perpendiculares se multiplican hasta $-1$.`,
            },
            {
              type: 'numeric',
              title: "Ecuación de una recta",
              prompt: r`Una línea pasa por $(1, 2)$ y $(3, 8)$. Su pendiente es 3. ¿Dónde cruza el eje $y$?`,
              answer: -1,
              explain: r`$y = 3x + c$ a $(1, 2)$ da $c = 2 - 3 = -1$, por lo que la línea es $y = 3x - 1$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Área de coordenadas",
              prompt: r`Encuentra el área del triángulo con esquinas $(0, 0)$, $(4, 0)$ y $(1, 3)$.`,
              answer: 6,
              wrong: [{ v: 12, why: r`El área de un triángulo es **la mitad** de la base × la altura: $\frac12 \times 4 \times 3$.` }],
              explain: r`La base a lo largo del eje x es 4 y la altura (la coordenada y de la esquina superior) es 3: $\frac12 \times 4 \times 3 = 6$. Para cualquier triángulo, la "fórmula del cordón de zapato" $\tfrac12|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)|$ da el área directamente a partir de coordenadas.`,
            },
          ],
          recap: [
            "Punto medio: promedia las coordenadas. Distancia: Pitágoras en los huecos.",
            "Las pendientes perpendiculares se multiplican por −1.",
            "Las coordenadas convierten las preguntas geométricas en álgebra.",
          ],
        },
      ],
    },
  ],
};
