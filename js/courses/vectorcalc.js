import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
const FS = (px) => `font-size:max(calc(${px}px * var(--fs, 1)), var(--fmin, 0px))`;
const TAU = 2 * Math.PI;

// ---------- fields ----------
const FIELDS = [
  { name: '(1, 0.5)', f: () => [1, 0.5] },
  { name: '(x, y)', f: (x, y) => [x, y] },
  { name: '(−y, x)', f: (x, y) => [-y, x] },
  { name: '(y, 0)', f: (x, y) => [y, 0] },
  { name: '(x, −y)', f: (x, y) => [x, -y] },
  { name: '(−x, −y)', f: (x, y) => [-x, -y] },
];
// draw a field as arrows on a grid; arrow length grows with |F| but is capped so arrows never overlap
function fieldArrows({ plot, arrow }, f, { step = 1, x0 = plot.xmin, x1 = plot.xmax, y0 = plot.ymin, y1 = plot.ymax, scale = 0.42, color = 'var(--blue)', faint = false } = {}) {
  const els = [];
  for (let x = Math.ceil(x0 / step) * step; x <= x1 + 1e-9; x += step) for (let y = Math.ceil(y0 / step) * step; y <= y1 + 1e-9; y += step) {
    const [u, v] = f(x, y), m = Math.hypot(u, v);
    if (!isFinite(m) || m < 1e-9) continue;
    const len = step * scale * Math.min(1.6, 0.5 + 0.5 * Math.log1p(m)) / m;
    const ax = x - (u * len) / 2, ay = y - (v * len) / 2, bx = x + (u * len) / 2, by = y + (v * len) / 2;
    const g = arrow(plot.X(ax), plot.Y(ay), plot.X(bx), plot.Y(by), { color, width: 2, head: 8 });
    if (faint) g.setAttribute('opacity', '0.45');
    els.push(g);
  }
  return els;
}
// trace a flow line from (x, y) with small RK2 steps
function flowLine(f, x, y, { T = 12, h = 0.02, xmin = -6, xmax = 6, ymin = -5, ymax = 5 } = {}) {
  const pts = [[x, y]];
  for (let t = 0; t < T; t += h) {
    const [u1, v1] = f(x, y), xm = x + (h / 2) * u1, ym = y + (h / 2) * v1, [u2, v2] = f(xm, ym);
    x += h * u2; y += h * v2;
    pts.push([x, y]);
    if (x < xmin || x > xmax || y < ymin || y > ymax || !isFinite(x)) break;
  }
  return pts;
}
const pathD = (plot, pts) => 'M' + pts.map(([x, y]) => `${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('L');

// a stream: uniform flow past a cylinder of radius 1 (centred at the origin)
const CYL = (x, y) => { const r2 = x * x + y * y; if (r2 < 1) return [0, 0]; const a = 1 / (r2 * r2); return [1 - a * (x * x - y * y), -a * 2 * x * y]; };

// work along y = b(1 − x²/4) from (−2, 0) to (2, 0) in the whirl F = (−y, x)
const workParabola = (b) => (-16 * b) / 3;

// potential for the conservative-field lesson
const PHI = (x, y) => x * x - y * y;

// a probe box for divergence: net outward flux through a small square of half-width h, centred at (x, y)
function boxFlux(f, x, y, h = 0.5, n = 20) {
  let total = 0;
  for (let i = 0; i < n; i++) {
    const t = -h + ((i + 0.5) * 2 * h) / n, ds = (2 * h) / n;
    total += f(x + h, y + t)[0] * ds - f(x - h, y + t)[0] * ds + f(x + t, y + h)[1] * ds - f(x + t, y - h)[1] * ds;
  }
  return total;
}
function probeBox({ plot, s, arrow }, f, x, y, h = 0.5) {
  const els = [s('rect', { x: plot.X(x - h), y: plot.Y(y + h), width: plot.X(x + h) - plot.X(x - h), height: plot.Y(y - h) - plot.Y(y + h), fill: 'var(--violet-soft)', 'fill-opacity': 0.6, stroke: 'var(--violet)', 'stroke-width': 2.5 })];
  for (const [nx, ny] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const px = x + nx * h, py = y + ny * h, [u, v] = f(px, py), out = u * nx + v * ny, L = Math.max(-0.6, Math.min(0.6, out * 0.35));
    if (Math.abs(L) < 0.02) continue;
    const a0 = L > 0 ? [px, py] : [px - nx * L, py - ny * L], a1 = L > 0 ? [px + nx * L, py + ny * L] : [px, py];
    els.push(arrow(plot.X(a0[0]), plot.Y(a0[1]), plot.X(a1[0]), plot.Y(a1[1]), { color: out > 0 ? 'var(--coral)' : 'var(--teal)', width: 3.5, head: 10 }));
  }
  return els;
}
// a paddle wheel spinning at half the curl
function paddle({ plot, s }, x, y, ang, R = 0.55) {
  const els = [s('circle', { cx: plot.X(x), cy: plot.Y(y), r: plot.X(R) - plot.X(0), fill: 'var(--card)', 'fill-opacity': 0.7, stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '3 4' })];
  for (let k = 0; k < 4; k++) {
    const a = ang + (k * Math.PI) / 2;
    els.push(s('line', { x1: plot.X(x), y1: plot.Y(y), x2: plot.X(x + R * Math.cos(a)), y2: plot.Y(y + R * Math.sin(a)), stroke: k ? 'var(--ink)' : 'var(--coral)', 'stroke-width': 4, 'stroke-linecap': 'round' }));
  }
  els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 5, class: 'fl-ink' }));
  return els;
}
// curl by finite differences
const curlAt = (f, x, y, h = 1e-4) => (f(x + h, y)[1] - f(x - h, y)[1]) / (2 * h) - (f(x, y + h)[0] - f(x, y - h)[0]) / (2 * h);
const divAt = (f, x, y, h = 1e-4) => (f(x + h, y)[0] - f(x - h, y)[0]) / (2 * h) + (f(x, y + h)[1] - f(x, y - h)[1]) / (2 * h);

const SWIRL = (x, y) => [0, x * x - 1];
const SPREAD = (x, y) => [x * x - 1, y];

const GREEN_CELLS = [[0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2], [3, 0], [3, 1], [4, 0], [4, 1]];
const greenHas = (i, j) => GREEN_CELLS.some(([a, b]) => a === i && b === j);
const greenGap = (t) => { const u = Math.min(1, Math.max(0, ((t % 9) - 1.5) / 4)); return 0.45 * (1 - u * u * (3 - 2 * u)); };

export default {
  id: 'vectorcalc',
  subject: 'math',
  title: "Cálculo vectorial",
  level: "Avanzado",
  cover: 'vectorcalc',
  tagline: "Campos de flechas: líneas de flujo, trabajo, potenciales, flujo, divergencia, curl y ecuaciones de Maxwell.",
  description: r`El viento, las corrientes de agua, la gravedad y las fuerzas eléctricas son campos vectoriales: una flecha en cada punto del espacio. Siga líneas de flujo, sume el trabajo a lo largo de caminos, descubra cuándo un campo tiene potencial, mida cuánto fluye a través de una red y sondee campos con pequeñas cajas y ruedas de paletas para encontrar fuentes y remolinos. Todo esto se reúne en el teorema de Green y las ecuaciones de electromagnetismo de Maxwell.`,
  prereq: "Cálculo en varias variables",
  chapters: [
    {
      title: "Campos y flujos",
      summary: "Flechas por todas partes.",
      lessons: [
        {
          id: 'fields',
          title: "Campos vectoriales",
          summary: "Una flecha en cada punto.",
          icon: 'right',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Flechas por todas partes",
              body: r`Un **campo vectorial** asigna una flecha a cada punto: la velocidad del viento sobre un mapa, la corriente en un río, la fuerza sobre una carga. En 2D es un par de funciones, $\mathbf F(x, y) = (P(x, y), Q(x, y))$. Elige un campo para verlo dibujado. (Las longitudes de las flechas se comprimen para que los valores grandes no inunden la imagen).`,
              widget: {
                kind: 'graph', equal: true, xmin: -4.5, xmax: 4.5, ymin: -3.5, ymax: 3.5, grid: false, axes: { xticks: 1, yticks: 1 }, maxWidth: 520, clipExtra: true,
                params: { k: { min: 0, max: 5, step: 1, value: 1, label: '$\\mathbf F =$', color: 'violet', format: (v) => FIELDS[v].name } },
                extra: (ctx) => fieldArrows(ctx, FIELDS[ctx.p.k].f, { step: 0.75 }),
                readout: (p) => ["la misma flecha en todas partes: un campo **uniforme**", "las flechas apuntan en dirección opuesta al origen: una **fuente**", "Las flechas rodean el origen: un **remolino**", "fluyendo hacia los lados, más rápido hacia arriba: un **cizallamiento**", "adentro a lo largo de y, afuera a lo largo de x: una **silla de montar**", "Las flechas apuntan hacia el origen: un **sumidero**"][p.k],
              },
              after: r`Seis patrones básicos. Los campos reales los mezclan: los mapas meteorológicos muestran fuentes y sumideros (alta y baja presión) con remolinos a su alrededor. El resto de este curso trata de medir estas características: cuánto empuja un campo a lo largo de un camino, cuánto fluye fuera de una región y cuánto gira.`,
            },
            {
              type: 'numeric',
              title: "Leer una flecha",
              prompt: r`Para $\mathbf F(x, y) = (xy,\ x - y)$, ¿cuál es el componente $x$ de la flecha en el punto $(2, 3)$?`,
              answer: 6,
              wrong: [{ v: -1, why: "Esa es la componente y, x − y." }, { v: 5, why: r`El componente $x$ es $xy = 2 \times 3$.` }],
              explain: r`$\mathbf F(2, 3) = (2 \times 3,\ 2 - 3) = (6, -1)$: una flecha que apunta mayoritariamente hacia la derecha y ligeramente hacia abajo, con una longitud $\sqrt{37} \approx 6.1$.`,
            },
            {
              type: 'mcq',
              title: "¿En qué dirección?",
              prompt: r`¿Qué campo rodea el origen **en el sentido de las agujas del reloj**?`,
              choices: [
                { t: r`$(y, -x)$`, ok: true },
                { t: r`$(-y, x)$`, why: r`En $(1, 0)$ esto da $(0, 1)$, apuntando hacia arriba: en sentido antihorario.` },
                { t: r`$(x, y)$`, why: "Eso apunta directamente desde el origen, no alrededor de él." },
              ],
              explain: r`Prueba un punto: en $(1, 0)$ (derecha del origen), $(y, -x) = (0, -1)$ apunta hacia abajo. Bajar por el lado derecho es en el sentido de las agujas del reloj. Verificar uno o dos puntos simples es la forma más rápida de leer una fórmula.`,
            },
            {
              type: 'interactive',
              title: "Construir una silla de montar",
              prompt: r`El campo $\mathbf F = (ax, by)$ depende de dos números. Elige $a$ y $b$ para crear una **silla** con flechas apuntando **hacia adentro** a lo largo del eje $x$ y **hacia afuera** a lo largo del eje $y$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -4.5, xmax: 4.5, ymin: -3.5, ymax: 3.5, grid: false, axes: { xticks: 1, yticks: 1 }, maxWidth: 520, clipExtra: true,
                params: { a: { min: -1, max: 1, step: 0.5, value: 1, label: '$a$', color: 'blue', format: (v) => fix(v, 1) }, b: { min: -1, max: 1, step: 0.5, value: 1, label: '$b$', color: 'coral', format: (v) => fix(v, 1) } },
                extra: (ctx) => fieldArrows(ctx, (x, y) => [ctx.p.a * x, ctx.p.b * y], { step: 0.75 }),
                readout: (p) => r`$\mathbf F = (${fix(p.a, 1)}x,\ ${fix(p.b, 1)}y)$`,
                goal: (p) => p.a < 0 && p.b > 0,
                solution: { a: -1, b: 1 },
                hint: r`En el eje $x$, $y = 0$, la flecha es $(ax, 0)$. Para que apunte hacia el origen, $ax$ debe tener el signo opuesto a $x$.`,
              },
              explain: r`Con $a < 0$ y $b > 0$, p.e. $\mathbf F = (-x, y)$: en el eje $x$ las flechas apuntan hacia el origen, y en el eje $y$, lejos de él. El fluido que fluye así se comprime en una dirección y se estira en la otra, como masa entre dos corrientes que se encuentran.`,
            },
            {
              type: 'mcq',
              title: "La gravedad como campo",
              prompt: r`Cerca de la Tierra, el campo gravitacional (fuerza por kilogramo) apunta directamente hacia abajo con una fuerza de 9,8 N/kg. Lejos en el espacio, alrededor de todo el planeta, ¿qué tipo de campo es?`,
              choices: [
                { t: "Un sumidero: las flechas apuntan hacia el centro de la Tierra y se debilitan con la distancia", ok: true },
                { t: "Un campo uniforme en todas partes", why: "Parece uniforme sólo en un área pequeña. En toda la Tierra, las flechas apuntan hacia el centro desde todos los lados." },
                { t: "Un giro alrededor de la Tierra", why: "La gravedad tira hacia adentro; no empuja las cosas en círculos (las órbitas provienen de la propia velocidad del objeto en movimiento)." },
              ],
              explain: r`La gravedad apunta al centro desde todas las direcciones, y la fuerza cae como $\frac{1}{r^2}$: un **sumidero** 3D. El campo "uniforme" cerca del suelo es una vista de cerca de una pequeña porción de él, del mismo modo que una pequeña porción de una esfera parece plana.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Dónde está la calma?",
              prompt: r`¿En qué punto $(x, y)$ el campo $\mathbf F = (x - 2,\ y + 1)$ es cero? Dale $x + y$.`,
              answer: 1,
              wrong: [{ v: 3, why: r`$y + 1 = 0$ significa $y = -1$, no $+1$.` }, { v: -1, why: r`$x - 2 = 0$ da $x = 2$ y $y = -1$: la suma es $2 + (-1)$.` }],
              explain: r`Ambos componentes desaparecen en $x = 2$, $y = -1$, por lo tanto $x + y = 1$. Este es el campo fuente $(x, y)$ movido para que su centro se encuentre en $(2, -1)$. Los puntos donde un campo es cero (equilibrios o **puntos críticos**) organizan toda la imagen a su alrededor.`,
            },
          ],
          recap: [
            "Un campo vectorial coloca una flecha F(x, y) = (P, Q) en cada punto.",
            "Patrones básicos: uniforme, fuente, fregadero, remolino, cizalla, silla de montar.",
            "Prueba puntos simples para leer la fórmula de un campo.",
          ],
        },
        {
          id: 'flowlines',
          title: "Líneas de flujo",
          summary: "Siguiendo las flechas",
          icon: 'play',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una corriente alrededor de un poste",
              body: r`El agua pasa por un poste redondo. Una **línea de flujo** (o línea de corriente) es el camino que tomaría una pequeña hoja flotante: en cada momento se mueve a lo largo de la flecha local. Arrastra el punto inicial a la izquierda para soltar una hoja.`,
              widget: {
                kind: 'graph', equal: true, xmin: -5, xmax: 5, ymin: -3, ymax: 3, grid: false, axes: false, maxWidth: 580, clipExtra: true,
                params: { y0: { min: -2.8, max: 2.8, step: 0.1, value: 0.6, slider: false } },
                under: ({ plot, s }) => [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), class: 'fl-surface', stroke: 'var(--ink-3)', 'stroke-width': 2 })],
                extra: (ctx) => {
                  const lines = [-2.4, -1.6, -0.9, -0.35, 0.35, 0.9, 1.6, 2.4].map((y) => ctx.s('path', { d: pathD(ctx.plot, flowLine(CYL, -5, y, { T: 14, xmin: -5.5, xmax: 5.5 })), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.4, opacity: 0.6 }));
                  return [...lines, ...fieldArrows(ctx, CYL, { step: 0.8, faint: true, color: 'var(--blue)' }), ctx.s('path', { d: pathD(ctx.plot, flowLine(CYL, -4.8, ctx.p.y0, { T: 14, xmin: -5.5, xmax: 5.5 })), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 3.5 })];
                },
                points: [{ x: () => -4.8, y: (p) => p.y0, drag: { y: 'y0' }, color: 'coral' }],
                readout: (p) => `hoja suelta en altura ${fix(p.y0, 1)}`,
              },
              after: r`Las hojas sueltas cerca del medio se desvían alrededor del poste; los que están lejos apenas lo notan. El flujo es más rápido en la parte superior e inferior de la publicación, donde las líneas se agrupan. Las líneas de flujo nunca se cruzan: en cada punto solo hay una flecha a seguir.`,
            },
            {
              type: 'numeric',
              title: "Flujo circular",
              prompt: r`En el remolino $\mathbf F = (-y, x)$, las líneas de flujo son círculos alrededor del origen. ¿Cuál es el radio de la línea de flujo que pasa por $(3, 4)$?`,
              answer: 5,
              wrong: [{ v: 7, why: "La distancia desde el origen utiliza Pitágoras: √(3² + 4²)." }, { v: 25, why: "Ese es el radio al cuadrado." }],
              explain: r`La flecha $(-y, x)$ siempre es perpendicular a la posición $(x, y)$ (su producto escalar es $-xy + yx = 0$), por lo que el movimiento nunca cambia la distancia desde el origen. La línea de flujo que pasa por $(3, 4)$ es el círculo de radio $5$.`,
            },
            {
              type: 'interactive',
              title: "Golpea el objetivo",
              prompt: r`En el flujo $\mathbf F = (1, \sin x)$, suelta una hoja del borde izquierdo para que pase por el objetivo verde.`,
              widget: {
                kind: 'graph', equal: true, xmin: -5, xmax: 5, ymin: -3, ymax: 3, grid: 1, axes: false, maxWidth: 580, clipExtra: true,
                params: { y0: { min: -2.8, max: 2.8, step: 0.1, value: -1, slider: false } },
                extra: (ctx) => [...fieldArrows(ctx, (x) => [1, Math.sin(x)], { step: 0.8, faint: true }), ctx.s('circle', { cx: ctx.plot.X(3), cy: ctx.plot.Y(1.5), r: 14, class: 'fl-green', opacity: 0.35 }), ctx.s('path', { d: pathD(ctx.plot, flowLine((x) => [1, Math.sin(x)], -4.8, ctx.p.y0, { T: 11, xmin: -5.5, xmax: 5.5 })), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 3.5 })],
                points: [{ x: () => -4.8, y: (p) => p.y0, drag: { y: 'y0' }, color: 'coral' }],
                readout: (p) => `la hoja cruza $x = 3$ en la altura ${fix(p.y0 + Math.cos(-4.8) - Math.cos(3), 2)}`,
                goal: (p) => Math.abs(p.y0 + Math.cos(-4.8) - Math.cos(3) - 1.5) < 0.12,
                solution: { y0: Math.round((1.5 - Math.cos(-4.8) + Math.cos(3)) * 10) / 10 },
                hint: r`Cada hoja sigue la misma forma ondulada, simplemente desplazada hacia arriba o hacia abajo: $y = y_0 + \cos(-4.8) - \cos x$.`,
              },
              explain: r`Aquí las líneas de flujo satisfacen $\frac{dy}{dx} = \frac{\sin x}{1}$, por lo que $y = C - \cos x$: ondas idénticas desplazadas hacia arriba y hacia abajo. Resolver una línea de flujo es resolver una ecuación diferencial y elegir el inicio elige la constante $C$.`,
            },
            {
              type: 'mcq',
              title: "¿Podrán cruzar?",
              prompt: "¿Pueden dos líneas de flujo diferentes de un campo vectorial suave cruzarse en un punto donde el campo no es cero?",
              choices: [
                { t: "No: una hoja en el punto de cruce tendría que seguir dos flechas diferentes a la vez", ok: true },
                { t: "Sí, dondequiera que el flujo sea rápido.", why: "La velocidad no importa: en cada punto hay exactamente una flecha a seguir." },
                { t: "Sí, en los bordes del flujo.", why: "En cualquier punto distinto de cero, la dirección es fija de forma única, incluidos los bordes." },
              ],
              explain: r`Por cada punto con una flecha distinta de cero pasa exactamente una línea de flujo, una consecuencia de la unicidad de las soluciones de las ecuaciones diferenciales. Las líneas de flujo solo pueden encontrarse en los **ceros** del campo, como el centro de una fuente o el punto de cruce de una silla.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Extendiéndose",
              prompt: r`En el campo fuente $\mathbf F = (x, y)$, una hoja comienza en $(1, 0)$. Su posición obedece a $\frac{dx}{dt} = x$. ¿Dónde está en el momento $t = 2$? Indique $x$ con 2 decimales.`,
              hint: r`$\frac{dx}{dt} = x$ con $x(0) = 1$ es un crecimiento exponencial: $x = e^t$.`,
              answer: Math.exp(2),
              tol: 0.01,
              wrong: [{ v: 3, why: r`La velocidad crece con la distancia: $\frac{dx}{dt} = x$ da un crecimiento exponencial, $x = e^t$.` }, { v: 2, why: r`$\frac{dx}{dt} = x$ con $x(0) = 1$ da $x = e^t$.` }],
              explain: r`$\frac{dx}{dt} = x$ da $x = e^t$, por lo que en $t = 2$ la hoja está en $e^2 \approx 7.39$. En un campo fuente, las líneas de flujo son rayos rectos, pero las hojas se aceleran exponencialmente a medida que se mueven hacia afuera.`,
            },
          ],
          recap: [
            "Una línea de flujo sigue las flechas: dx/dt = P, dy/dt = Q.",
            "Las líneas de flujo nunca se cruzan excepto en los ceros del campo.",
            "Encontrar líneas de flujo significa resolver ecuaciones diferenciales.",
          ],
        },
      ],
    },
    {
      title: "A lo largo de un camino",
      summary: "Trabajo y potenciales.",
      lessons: [
        {
          id: 'work',
          title: "Trabajo a lo largo de una trayectoria",
          summary: "Integrales de línea",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              title: "Sumando empujones",
              body: r`Caminando por un campo de viento, ¿cuánto te ayuda el viento? En un paso corto $d\mathbf r$, el trabajo del viento es $\mathbf F \cdot d\mathbf r$: el empuje en tu dirección multiplicado por la distancia. Sumar todos los pasos de una ruta $C$ da la **integral de línea**
$$W = \int_C \mathbf F \cdot d\mathbf r = \int_C (P\,dx + Q\,dy)$$
El viento de cola cuenta como positivo, el viento en contra es negativo y el viento cruzado (perpendicular) no cuenta nada.`,
            },
            {
              type: 'numeric',
              title: "Una fuerza constante",
              prompt: r`Una fuerza constante $\mathbf F = (3, 4)$ N empuja un objeto a lo largo de un desplazamiento recto de $(2, 1)$ m. ¿Cuánto trabajo hace?`,
              unit: 'J',
              answer: 10,
              wrong: [{ v: 11.18, tol: 0.05, why: "Eso multiplica las longitudes. El trabajo utiliza el producto escalar, que cuenta sólo la parte de la fuerza a lo largo del movimiento." }, { v: 7, why: r`Multiplicar componentes coincidentes: $3 \times 2 + 4 \times 1$.` }],
              explain: r`$\mathbf F \cdot \Delta\mathbf r = 3 \times 2 + 4 \times 1 = 10$ J. Para una fuerza constante y una trayectoria recta, la integral de línea es solo un producto escalar.`,
            },
            {
              type: 'interactive',
              title: "El camino importa",
              prompt: r`En el giro $\mathbf F = (-y, x)$, viaja de $A = (-2, 0)$ a $B = (2, 0)$ a lo largo de la parábola $y = b\left(1 - \frac{x^2}{4}\right)$. Elige la ruta para que el campo realice **8** unidades de trabajo en usted.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.5, xmax: 3.5, ymin: -2.6, ymax: 2.6, grid: 1, axes: false, maxWidth: 520, clipExtra: true,
                params: { b: { min: -2, max: 2, step: 0.25, value: 1, label: '$b$', color: 'coral', format: (v) => fix(v, 2) } },
                extra: (ctx) => {
                  const pts = Array.from({ length: 81 }, (_, i) => { const x = -2 + i / 20; return [x, ctx.p.b * (1 - (x * x) / 4)]; });
                  const els = fieldArrows(ctx, (x, y) => [-y, x], { step: 0.7, faint: true });
                  els.push(ctx.s('path', { d: pathD(ctx.plot, pts), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 4 }));
                  for (const [x, lab] of [[-2, 'A'], [2, 'B']]) els.push(ctx.s('circle', { cx: ctx.plot.X(x), cy: ctx.plot.Y(0), r: 7, class: 'fl-ink' }), ctx.s('text', { x: ctx.plot.X(x), y: ctx.plot.Y(0) + 26, 'text-anchor': 'middle', class: 'lbl halo-text', style: FS(16), text: lab }));
                  return els;
                },
                readout: (p) => `trabajo realizado por el campo: **${fix(workParabola(p.b), 2)}**`,
                goal: (p) => Math.abs(workParabola(p.b) - 8) < 1e-9,
                solution: { b: -1.5 },
                hint: "Pasar por encima va en contra del remolino en el sentido contrario a las agujas del reloj; ir por debajo corre con él.",
              },
              explain: r`A lo largo de esta familia $W = -\frac{16}{3}b$, es decir $b = -1.5$: el camino desciende por debajo del eje, donde el giro en el sentido contrario a las agujas del reloj te empuja hacia la derecha. El camino recto ($b = 0$) no funciona en absoluto. Mismo comienzo, mismo final, trabajo diferente: en este campo, el camino importa.`,
            },
            {
              type: 'numeric',
              title: "Una vez alrededor",
              prompt: r`Camine una vez en sentido antihorario alrededor del círculo de radio 3 centrado en el origen del remolino $\mathbf F = (-y, x)$. En el círculo, $\mathbf F$ apunta en tu dirección con magnitud 3. ¿Cuánto trabajo realiza el campo?`,
              hint: r`El empujón siempre es a lo largo de tu camino con talla 3, por lo que el trabajo es $3 \times$ (la distancia recorrida). La circunferencia del círculo es $2\pi \times 3$.`,
              answer: 18 * Math.PI,
              tol: 0.05,
              wrong: [{ v: 0, why: "Terminas donde empezaste, pero el campo te empujó hacia adelante durante todo el camino." }, { v: 6 * Math.PI, tol: 0.05, why: "Esa es la circunferencia. Multiplica por la fuerza a lo largo del camino, 3." }],
              explain: r`Fuerza a lo largo del camino 3, distancia $2\pi \times 3 = 6\pi$: trabajo $= 18\pi \approx 56.5$. Un circuito cerrado con trabajo distinto de cero significa que se puede ganar energía dando vueltas y vueltas, como una rueda hidráulica en un remolino. Campos como este no pueden provenir de una energía potencial.`,
            },
            {
              type: 'mcq',
              title: "Cruzando el viento",
              prompt: "Caminas hacia el norte mientras sopla un viento constante hacia el este. ¿Cuánto trabajo hace el viento sobre ti a lo largo de tu camino?",
              choices: [
                { t: "Ninguno: la fuerza es perpendicular al movimiento.", ok: true },
                { t: "Positivo, ya que el viento te empuja.", why: "Empuja hacia los lados, por lo que el producto escalar con tus pasos hacia el norte es cero." },
                { t: "Negativo, ya que te desvía del rumbo.", why: "El trabajo mide el empuje a lo largo del movimiento. Las fuerzas laterales no realizan trabajo." },
              ],
              explain: r`$\mathbf F \cdot d\mathbf r = 0$ para direcciones perpendiculares. (El viento cambia tu trayectoria si lo permites, pero a lo largo del camino que realmente tomas, hacia el norte, no funciona). Las fuerzas magnéticas son siempre perpendiculares al movimiento, razón por la cual nunca cambian la velocidad de una partícula cargada.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una integral a mano",
              prompt: r`Calcula $\int_C \mathbf F \cdot d\mathbf r$ para $\mathbf F = (y, x)$ a lo largo del segmento recto de $(0, 0)$ a $(2, 2)$. (En él, $x = y = t$ para $t$ de 0 a 2.)`,
              hint: r`En el camino $\mathbf F = (t, t)$ y $d\mathbf r = (1, 1)\,dt$, entonces $\mathbf F \cdot d\mathbf r = 2t\,dt$. Integrar de 0 a 2.`,
              answer: 4,
              wrong: [{ v: 2, why: r`$P\,dx + Q\,dy = t\,dt + t\,dt = 2t\,dt$, que se integra a $t^2$.` }, { v: 8, why: r`$\int_0^2 2t\,dt = [t^2]_0^2 = 4$.` }],
              explain: r`Con $x = y = t$: $P\,dx + Q\,dy = t\,dt + t\,dt$ y $\int_0^2 2t\,dt = 4$. Este campo es especial: $(y, x) = \nabla(xy)$, por lo que la respuesta es simplemente $xy$ al final menos al principio: $4 - 0$. Esa es la siguiente lección.`,
            },
          ],
          recap: [
            "Trabajar a lo largo de un camino: W = ∫ F · dr = ∫ (P dx + Q dy).",
            "Sólo cuenta la parte de F a lo largo del camino.",
            "En algunos campos, como los remolinos, el trabajo depende del camino.",
          ],
        },
        {
          id: 'potential',
          title: "Potenciales",
          summary: "Cuando el camino no importa",
          icon: 'up',
          steps: [
            {
              type: 'explain',
              title: "Campos cuesta abajo",
              body: r`Algunos campos son el **gradiente** de una función: $\mathbf F = \nabla\phi = \left(\frac{\partial\phi}{\partial x}, \frac{\partial\phi}{\partial y}\right)$. Entonces $\phi$ es un **potencial**, y el trabajo a lo largo de cualquier camino es solo el cambio en $\phi$:
$$\int_C \nabla\phi \cdot d\mathbf r = \phi(B) - \phi(A)$$
el **teorema fundamental para integrales de línea**. El camino no importa y la solución a cualquier circuito cerrado es cero. Estos campos se denominan **conservadores**: la gravedad y las fuerzas electrostáticas son ejemplos, y $-\phi$ es su energía potencial.`,
            },
            {
              type: 'numeric',
              title: "Trabajar desde un potencial",
              prompt: r`Para $\mathbf F = \nabla\phi$ con $\phi(x, y) = x^2 + y$, ¿cuánto trabajo realiza $\mathbf F$ desde $(0, 0)$ a $(2, 3)$, por cualquier camino?`,
              answer: 7,
              wrong: [{ v: 5, why: r`$\phi(2, 3) = 2^2 + 3$, no $2 + 3$.` }, { v: 13, why: r`$\phi = x^2 + y$, entonces $\phi(2, 3) = 4 + 3$; el $y$ no está cuadrado.` }],
              explain: r`$\phi(2, 3) - \phi(0, 0) = (4 + 3) - 0 = 7$. No se necesita integral, sea cual sea la ruta.`,
            },
            {
              type: 'interactive',
              title: "Subir por 3",
              prompt: r`El campo $\mathbf F = \nabla\phi$ con $\phi = x^2 - y^2$ se dibuja con las líneas de contorno de $\phi$. Arrastra $B$ para que el campo realice exactamente **3** unidades de trabajo de $A = (1, 1)$ a $B$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.5, xmax: 3.5, ymin: -2.6, ymax: 2.6, grid: false, axes: { xticks: 1, yticks: 1 }, maxWidth: 520, clipExtra: true,
                params: { bx: { min: -3, max: 3, step: 1, value: -1, slider: false }, by: { min: -2, max: 2, step: 1, value: 2, slider: false } },
                under: ({ plot, s }) => {
                  const els = [];
                  for (const c of [-4, -3, -2, -1, 0, 1, 2, 3, 4]) {
                    // x² − y² = c, drawn as branches
                    if (c >= 0) for (const sg of [1, -1]) els.push(s('path', { d: pathD(plot, Array.from({ length: 81 }, (_, i) => { const y = -2.6 + (5.2 * i) / 80; return [sg * Math.sqrt(c + y * y), y]; })), fill: 'none', stroke: c === 3 ? 'var(--teal)' : 'var(--ink-3)', 'stroke-width': c === 3 ? 2.5 : 1, opacity: c === 3 ? 1 : 0.5 }));
                    else for (const sg of [1, -1]) els.push(s('path', { d: pathD(plot, Array.from({ length: 81 }, (_, i) => { const x = -3.5 + (7 * i) / 80; return [x, sg * Math.sqrt(-c + x * x)]; })), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1, opacity: 0.5 }));
                  }
                  return els;
                },
                extra: (ctx) => [...fieldArrows(ctx, (x, y) => [2 * x, -2 * y], { step: 0.7, faint: true, color: 'var(--violet)' }), ctx.s('path', { d: pathD(ctx.plot, [[1, 1], [ctx.p.bx, ctx.p.by]]), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' })],
                points: [{ x: () => 1, y: () => 1, color: 'ink', r: 6, label: 'A' }, { x: (p) => p.bx, y: (p) => p.by, drag: { x: 'bx', y: 'by' }, color: 'coral', label: 'B' }],
                readout: (p) => r`$\phi(B) - \phi(A) = ${PHI(p.bx, p.by)} - 0 = ${PHI(p.bx, p.by)}$`,
                goal: (p) => PHI(p.bx, p.by) === 3,
                solution: { bx: 2, by: 1 },
                hint: r`$\phi(A) = 1 - 1 = 0$. Necesita un punto de cuadrícula donde $x^2 - y^2 = 3$: está en el contorno verde azulado.`,
              },
              explain: r`$B = (2, 1)$ o $(\pm 2, \pm 1)$: $x^2 - y^2 = 4 - 1 = 3$. Todos los puntos del contorno verde azulado $\phi = 3$ funcionan y las flechas siempre cruzan los contornos en ángulo recto: la pendiente apunta directamente cuesta arriba.`,
            },
            {
              type: 'mcq',
              title: "Una prueba rapida",
              prompt: r`Un campo 2D $(P, Q)$ con potencial debe satisfacer $\frac{\partial Q}{\partial x} = \frac{\partial P}{\partial y}$ (ambos iguales a $\frac{\partial^2\phi}{\partial x\partial y}$). ¿Qué campo **no puede** tener potencial?`,
              choices: [
                { t: r`$(-y, x)$`, ok: true },
                { t: r`$(y, x)$`, why: r`$\frac{\partial Q}{\partial x} = 1 = \frac{\partial P}{\partial y}$ ✓. Su potencial es $xy$.` },
                { t: r`$(2x, 2y)$`, why: r`Ambas derivadas cruzadas son 0 ✓. Su potencial es $x^2 + y^2$.` },
              ],
              explain: r`Para $(-y, x)$: $\frac{\partial Q}{\partial x} = 1$ pero $\frac{\partial P}{\partial y} = -1$. La prueba falla y coincide con lo que encontramos: solucionar un bucle no es cero. La diferencia $\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}$ mide el remolino y más tarde recibe su propio nombre: **curl**.`,
            },
            {
              type: 'numeric',
              title: "Encuentra el potencial",
              prompt: r`$\mathbf F = (2xy,\ x^2 + 1)$ tiene un potencial $\phi$ con $\phi(0, 0) = 0$. ¿Qué es $\phi(2, 3)$? (Encuentra $\phi$ preguntando qué función tiene estas derivadas parciales).`,
              hint: r`Necesitas $\frac{\partial\phi}{\partial x} = 2xy$ y $\frac{\partial\phi}{\partial y} = x^2 + 1$. Prueba $\phi = x^2 y + y$ y verifique ambos.`,
              answer: 15,
              wrong: [{ v: 12, why: r`$\phi = x^2y + y$: no olvide el término $y$, cuyo derivado $y$ suministra el $+1$.` }, { v: 13, why: r`$\phi = x^2 y + y$, entonces $\phi(2, 3) = 4 \times 3 + 3$.` }],
              explain: r`$\frac{\partial\phi}{\partial x} = 2xy$ sugiere $\phi = x^2y + g(y)$; luego $\frac{\partial\phi}{\partial y} = x^2 + g'(y) = x^2 + 1$, entonces $g = y$. Entonces $\phi = x^2y + y$ y $\phi(2, 3) = 12 + 3 = 15$.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Energía gratis?",
              prompt: "Un inventor presenta una máquina que mueve un peso alrededor de un circuito cerrado en la gravedad de la Tierra y gana energía en cada vuelta. ¿Por qué es eso imposible?",
              choices: [
                { t: "La gravedad es conservadora: el trabajo alrededor de cualquier circuito cerrado es cero", ok: true },
                { t: "Las máquinas siempre desperdician algo de energía en forma de calor.", why: "Es cierto, pero ni siquiera una máquina perfecta y sin fricción podría obtener energía de la gravedad alrededor de un bucle." },
                { t: "El peso se caería del bucle.", why: "El problema es fundamental, no práctico: el trabajo total alrededor de un bucle es cero." },
              ],
              explain: r`La gravedad tiene potencial, por lo que $\oint \mathbf F \cdot d\mathbf r = \phi(\text{final}) - \phi(\text{inicio}) = 0$ cuando el final es el comienzo. Muchos diseños de movimiento perpetuo ocultan un circuito cerrado en un campo conservador. Para ganar energía alrededor de un bucle se necesita un campo no conservativo, como los campos magnéticos cambiantes de un generador.`,
            },
          ],
          recap: [
            "F = ∇φ: trabajo = φ(B) − φ(A), sea cual sea el camino.",
            "Los campos conservadores no realizan ningún trabajo en torno a bucles cerrados.",
            "Prueba en 2D: ∂Q/∂x = ∂P/∂y.",
          ],
        },
      ],
    },
    {
      title: "Fuentes y remolinos",
      summary: "Flujo, divergencia y rizo.",
      lessons: [
        {
          id: 'flux',
          title: "Flujo",
          summary: "¿Cuánto fluye a través de",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Atrapando el flujo",
              body: r`Sostenga una red en un arroyo. ¿Cuánta agua pasa por él por segundo? Sólo cuenta el flujo **a través** de la red; el flujo que se desliza por él no pasa. Para una red recta de longitud $L$ con unidad normal $\mathbf n$ (perpendicular a ella) en un flujo uniforme $\mathbf F$:
$$\text{flujo} = (\mathbf F \cdot \mathbf n)\,L$$
Para una red curva, sume $\mathbf F \cdot \mathbf n\,ds$ a lo largo de ella. En 3D, el flujo a través de una superficie es la misma idea, con área en lugar de longitud.`,
            },
            {
              type: 'interactive',
              title: "Inclina la red",
              prompt: r`En un flujo uniforme $\mathbf F = (2, 1)$, gire una red de longitud 2 para captar el **mayor** flujo.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.5, xmax: 3.5, ymin: -2.6, ymax: 2.6, grid: false, axes: false, maxWidth: 500, clipExtra: true,
                params: { a: { min: 0, max: 175, step: 5, value: 20, label: "ángulo neto", color: 'violet', format: (v) => `${v}°` } },
                extra: (ctx) => {
                  const t = (ctx.p.a * Math.PI) / 180, c = Math.cos(t), sn = Math.sin(t);
                  return [...fieldArrows(ctx, () => [2, 1], { step: 0.8, faint: true }), ctx.s('line', { x1: ctx.plot.X(-c), y1: ctx.plot.Y(-sn), x2: ctx.plot.X(c), y2: ctx.plot.Y(sn), stroke: 'var(--violet)', 'stroke-width': 6, 'stroke-linecap': 'round' }), ctx.arrow(ctx.plot.X(0), ctx.plot.Y(0), ctx.plot.X(-0.9 * sn), ctx.plot.Y(0.9 * c), { color: 'var(--coral)', width: 3, head: 10 })];
                },
                readout: (p) => { const t = (p.a * Math.PI) / 180; return `flujo a través de la red: $(\\mathbf F \\cdot \\mathbf n) \\times 2 =$ **${fix(Math.abs(2 * -Math.sin(t) + 1 * Math.cos(t)) * 2, 2)}**`; },
                goal: (p) => Math.abs(Math.abs(-2 * Math.sin((p.a * Math.PI) / 180) + Math.cos((p.a * Math.PI) / 180)) * 2 - 2 * Math.sqrt(5)) < 0.03,
                solution: { a: 115 },
                hint: "El flujo es mayor cuando la red se enfrenta al flujo de frente: su normal (coral) es paralela al flujo.",
              },
              explain: r`El mejor ángulo coloca la red perpendicular al flujo (su normal a lo largo de $(2, 1)$), atrapando $|\mathbf F| \times L = \sqrt5 \times 2 \approx 4.47$. Girado de canto (paralelo al flujo), no atrapa nada. Los paneles solares, las velas y las turbinas eólicas están sujetos a esta regla del coseno.`,
            },
            {
              type: 'numeric',
              title: "Una fuente a través de un círculo.",
              prompt: r`El campo de origen $\mathbf F = (x, y)$ apunta directamente al origen. En el círculo de radio 2, es perpendicular al círculo de magnitud 2. ¿Cuál es el flujo total que sale a través del círculo?`,
              hint: r`El campo cruza el círculo directamente con fuerza 2 en todas partes, por lo que el flujo es $2 \times$ (la longitud del círculo) $= 2 \times 2\pi \times 2$.`,
              answer: 8 * Math.PI,
              tol: 0.05,
              wrong: [{ v: 4 * Math.PI, tol: 0.05, why: "Esa es la circunferencia. Multiplicar por el flujo de salida, 2." }, { v: 4, why: r`Flujo = (componente de salida) × (longitud) $= 2 \times 4\pi$.` }],
              explain: r`Flujo $= 2 \times (2\pi \times 2) = 8\pi \approx 25.1$. Para el radio $R$ es $R \times 2\pi R = 2\pi R^2$: los círculos más grandes captan más, porque este campo sigue produciendo más flujo en todas partes del interior (tiene una fuente repartida por todo el plano).`,
            },
            {
              type: 'numeric',
              title: "Una fuente puntual",
              prompt: r`Ahora tomemos un campo que se debilita con la distancia: $\mathbf F = \frac{(x, y)}{x^2 + y^2}$, apuntando hacia afuera con magnitud $\frac1r$. ¿Cuál es el flujo que sale a través del círculo de radio 5?`,
              hint: r`En el círculo de radio 5 el campo tiene intensidad $\frac15$ y apunta directamente hacia afuera. Multiplica por la longitud del círculo, $2\pi \times 5$.`,
              answer: TAU,
              tol: 0.02,
              wrong: [{ v: 2 * Math.PI * 25, tol: 0.5, why: r`La magnitud en el círculo es $\frac15$, no 5.` }, { v: 0.2, tol: 0.01, why: r`Multiplica el flujo de salida $\frac15$ por la circunferencia $10\pi$.` }],
              explain: r`$\frac15 \times 2\pi \times 5 = 2\pi$, lo mismo para **cada** radio: flujo más débil en un círculo más largo, exactamente equilibrado. Todo el flujo proviene de una única fuente puntual en el origen. En 3D, el campo debe debilitarse como $\frac{1}{r^2}$ para lograr el mismo equilibrio sobre esferas, que es exactamente como se comportan la gravedad y los campos eléctricos de fuentes puntuales.`,
            },
            {
              type: 'mcq',
              title: "Flujo a través de una curva cerrada",
              prompt: "El agua fluye de manera constante y no se agrega ni elimina nada dentro de una región. ¿Cuál es el flujo total que sale a través de los límites de la región?",
              choices: [
                { t: "Cero: todo lo que entra debe salir", ok: true },
                { t: "Positivo", why: "La salida neta positiva necesitaría una fuente interna, que creara agua." },
                { t: "Depende de la forma del límite.", why: "Sin fuentes ni sumideros en el interior, el flujo neto de salida es cero para cualquier forma." },
              ],
              explain: r`El agua no puede acumularse ni desaparecer, por lo que el flujo neto a través de un límite cerrado mide lo que se **crea** en su interior. Esa idea, precisada para regiones pequeñas, es la divergencia de la siguiente lección.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una red cuadrada",
              widget: {
                kind: 'figure', h: 245, label: "Un flujo uniforme hacia la derecha a través del cuadrado de (0, 0) a (2, 2): entra por el lado izquierdo y sale por el lado derecho", maxWidth: 520,
                draw: () => {
                  const x0 = 200, y0 = 30, s = 170;
                  return [Dw.box(x0, y0, s, s, 'amber', { rx: 0, soft: true, stroke: 'ink' }), ...[50, 95, 140, 185].map((y) => Dw.pointer(90, y, 520, y, 'blue', 2)),
                    Dw.label(x0 - 8, y0 + s + 5, '(0, 0)', { size: 13, color: 'ink-2', anchor: 'end' }), Dw.label(x0 + s + 8, y0 + 5, '(2, 2)', { size: 13, color: 'ink-2', anchor: 'start' }),
                    Dw.label(x0, y0 - 10, "en", { size: 14, color: 'teal', weight: 700 }), Dw.label(x0 + s, y0 - 10, "fuera", { size: 14, color: 'coral', weight: 700 }),
                    Dw.label(560, 120, 'F = (3, 0)', { size: 14, color: 'blue', anchor: 'end' }), Dw.label(x0 + s / 2, y0 + s + 34, "lados superior e inferior: el flujo corre a lo largo de ellos", { size: 13, color: 'ink-2' })];
                },
              },
              prompt: r`En el flujo uniforme $\mathbf F = (3, 0)$, ¿cuál es el flujo total **fuera** del cuadrado con esquinas $(0, 0)$ y $(2, 2)$? (Suma el flujo de los cuatro lados; el flujo entrante cuenta como negativo).`,
              answer: 0,
              wrong: [{ v: 6, why: r`El lado derecho deja salir $3 \times 2 = 6$, pero el lado izquierdo deja entrar 6.` }, { v: 12, why: "La entrada por el lado izquierdo cuenta como negativa." }],
              explain: r`Lado derecho: $+3 \times 2 = 6$. Lado izquierdo: $-6$ (fluyendo hacia adentro). Arriba y abajo: 0 (paralelo). Total: 0. Un campo uniforme no tiene fuentes: todo lo que entra sale.`,
            },
          ],
          recap: [
            "Flujo = flujo a través de una curva: ∫ F · n ds.",
            "Sólo cuenta el componente perpendicular a la red.",
            "El flujo neto que sale de una curva cerrada mide lo que se produce en el interior.",
          ],
        },
        {
          id: 'divergence',
          title: "Divergencia",
          summary: "Fuentes y sumideros",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una pequeña caja",
              body: r`Arrastra el pequeño cuadro alrededor del campo $\mathbf F = (x^2 - 1,\ y)$. {coral:flechas de coral} muestran el flujo que sale de cada lado, {teal:flechas de color verde azulado} fluyen hacia adentro. La lectura proporciona el flujo de salida neto dividido por el área de la caja.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3, xmax: 3, ymin: -2.4, ymax: 2.4, grid: false, axes: { xticks: 1, yticks: 1 }, maxWidth: 520, clipExtra: true,
                params: { px: { min: -2.5, max: 2.5, step: 0.1, value: 1.5, slider: false }, py: { min: -1.9, max: 1.9, step: 0.1, value: 0.5, slider: false } },
                extra: (ctx) => [...fieldArrows(ctx, SPREAD, { step: 0.6, faint: true }), ...probeBox(ctx, SPREAD, ctx.p.px, ctx.p.py, 0.4)],
                points: [{ x: (p) => p.px, y: (p) => p.py, drag: { x: 'px', y: 'py' }, color: 'violet' }],
                readout: (p) => `salida neta ÷ área: **${fix(boxFlux(SPREAD, p.px, p.py, 0.4) / 0.64, 2)}** · fórmula $2x + 1$ da ${fix(2 * p.px + 1, 2)}`,
              },
              after: r`Reduzca el cuadro a un punto y esta relación se convierte en la **divergencia**:
$$\nabla \cdot \mathbf F = \frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y}$$
Aquí $\nabla\cdot\mathbf F = 2x + 1$: positivo (una fuente) a la derecha de $x = -\frac12$, negativo (un sumidero) a la izquierda. El término $\frac{\partial P}{\partial x}$ mide el flujo que se extiende horizontalmente; $\frac{\partial Q}{\partial y}$ verticalmente.`,
            },
            {
              type: 'numeric',
              title: "Calcular una divergencia",
              prompt: r`¿Cuál es la divergencia de $\mathbf F = (x^2,\ xy)$ en el punto $(1, 2)$?`,
              hint: r`Divergencia $= \frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y}$ con $P = x^2$ y $Q = xy$: eso es $2x + x$.`,
              answer: 3,
              wrong: [{ v: 4, why: r`$\frac{\partial}{\partial y}(xy) = x$, no $y$.` }, { v: 2, why: r`Suma ambos términos: $\frac{\partial}{\partial x}(x^2) = 2x$ y $\frac{\partial}{\partial y}(xy) = x$.` }],
              explain: r`$\nabla\cdot\mathbf F = 2x + x = 3x$, que es $3$ en $(1, 2)$: una fuente de fuerza 3 por unidad de área allí.`,
            },
            {
              type: 'interactive',
              title: "Ni fuente ni sumidero",
              prompt: r`En el mismo campo $\mathbf F = (x^2 - 1,\ y)$, arrastre el cuadro a un lugar donde la salida neta sea **cero**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3, xmax: 3, ymin: -2.4, ymax: 2.4, grid: false, axes: { xticks: 1, yticks: 1 }, maxWidth: 520, clipExtra: true,
                params: { px: { min: -2.5, max: 2.5, step: 0.1, value: 1.5, slider: false }, py: { min: -1.9, max: 1.9, step: 0.1, value: -1, slider: false } },
                extra: (ctx) => [...fieldArrows(ctx, SPREAD, { step: 0.6, faint: true }), ...probeBox(ctx, SPREAD, ctx.p.px, ctx.p.py, 0.4)],
                points: [{ x: (p) => p.px, y: (p) => p.py, drag: { x: 'px', y: 'py' }, color: 'violet' }],
                readout: (p) => `salida neta ÷ área: **${fix(boxFlux(SPREAD, p.px, p.py, 0.4) / 0.64, 2)}**`,
                goal: (p) => Math.abs(2 * p.px + 1) < 0.05,
                solution: { px: -0.5, py: 0 },
                hint: "La divergencia 2x + 1 no depende de y. Encuentra la x donde es cero.",
              },
              explain: r`En cualquier punto de la línea $x = -\frac12$: allí el flujo horizontal penetra exactamente con la misma rapidez con la que se expande el flujo vertical. Observa que las flechas mismas no son cero allí; divergencia cero significa equilibrio, no quietud.`,
            },
            {
              type: 'mcq',
              title: "Agua en una tubería",
              prompt: "El agua (prácticamente incompresible) fluye de manera constante a través de una tubería que se estrecha. ¿Cuál es la divergencia de su campo de velocidades?",
              choices: [
                { t: "Cero en todas partes", ok: true },
                { t: "Positivo donde la tubería se estrecha, porque el agua se acelera", why: "La aceleración a lo largo del flujo se equilibra con el flujo que entra por los lados. No se crea agua." },
                { t: "Negativo donde la tubería se estrecha.", why: "El agua no se destruye ni se comprime; el flujo simplemente se reorganiza." },
              ],
              explain: r`El flujo incompresible tiene $\nabla\cdot\mathbf v = 0$: lo que fluye hacia una región pequeña, sale. El agua se acelera en la parte estrecha porque el mismo volumen por segundo debe pasar a través de una sección transversal más pequeña, la ecuación de continuidad en el curso de Fluidos.`,
            },
            {
              type: 'numeric',
              title: "Una plaza que fluye",
              prompt: r`El campo $\mathbf F = (3x,\ 2y)$ tiene divergencia $3 + 2 = 5$ en todas partes. Usando "salida neta = divergencia × área", ¿cuál es el flujo total que sale del cuadrado $0 \le x \le 2$, $0 \le y \le 2$?`,
              answer: 20,
              wrong: [{ v: 5, why: "Multiplica la divergencia por el área del cuadrado, 4." }, { v: 10, why: r`El área es $2 \times 2 = 4$, por lo que el flujo es $5 \times 4$.` }],
              explain: r`$5 \times 4 = 20$. Comprueba por los lados: el lado derecho ($x = 2$) deja salir $6 \times 2 = 12$, el superior ($y = 2$) deja salir $4 \times 2 = 8$ y los bordes izquierdo e inferior tienen flujo normal cero. Total $20$ ✓.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Cargas electricas",
              prompt: r`La ley de Gauss para la electricidad dice $\nabla\cdot\mathbf E = \frac{\rho}{\varepsilon_0}$, donde $\rho$ es la densidad de carga. ¿Qué significa eso?`,
              choices: [
                { t: "Las líneas de campo eléctrico comienzan con cargas positivas y terminan con cargas negativas.", ok: true },
                { t: "Los campos eléctricos se arremolinan alrededor de las cargas.", why: "Las medidas de divergencia se extienden, no se arremolinan. Girar es rizo." },
                { t: "Los campos eléctricos son cero dondequiera que no haya carga", why: "Divergencia cero significa que ninguna línea de campo comienza ni termina allí; el campo en sí puede ser fuerte." },
              ],
              explain: r`La carga positiva es una fuente de campo eléctrico, la carga negativa un sumidero. En el espacio vacío la divergencia es cero: las líneas de campo pasan sin comenzar ni detenerse. La integración sobre una región da "flujo de salida = carga dentro de $\div\ \varepsilon_0$", la forma de la ley de Gauss utilizada para encontrar campos de esferas y cables cargados.`,
            },
          ],
          recap: [
            "Divergencia ∇ · F = ∂P/∂x + ∂Q/∂y: flujo de salida por unidad de área.",
            "Divergencia positiva: una fuente; negativo: un lavabo.",
            "El flujo incompresible tiene divergencia cero.",
          ],
        },
        {
          id: 'curl',
          title: "Rotacional",
          summary: "Cuanto gira",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una rueda de paletas",
              body: r`Deja caer una pequeña rueda de paletas en un flujo. Si el flujo empuja más fuerte de un lado que del otro, gira. Elige un campo, arrastre la rueda y presione Reproducir.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3, xmax: 3, ymin: -2.4, ymax: 2.4, grid: false, axes: { xticks: 1, yticks: 1 }, maxWidth: 520, clipExtra: true,
                params: {
                  k: { min: 2, max: 3, step: 1, value: 3, label: "campo", color: 'violet', format: (v) => FIELDS[v].name },
                  px: { min: -2.4, max: 2.4, step: 0.1, value: 1, slider: false }, py: { min: -1.8, max: 1.8, step: 0.1, value: 1, slider: false },
                  t: { min: 0, max: 1000, step: 0.01, value: 0, slider: false },
                },
                animate: { param: 't', speed: 1 },
                extra: (ctx) => { const f = FIELDS[ctx.p.k].f; return [...fieldArrows(ctx, f, { step: 0.6, faint: true }), ...paddle(ctx, ctx.p.px, ctx.p.py, (curlAt(f, ctx.p.px, ctx.p.py) / 2) * ctx.p.t)]; },
                points: [{ x: (p) => p.px, y: (p) => p.py, drag: { x: 'px', y: 'py' }, color: 'coral', r: 6 }],
                readout: (p) => { const c = curlAt(FIELDS[p.k].f, p.px, p.py); return `curl aquí: **${fix(c, 2)}** · la rueda gira ${Math.abs(c) < 1e-6 ? "en absoluto" : c > 0 ? "en sentido antihorario" : "en el sentido de las agujas del reloj"}`; },
              },
              after: r`En el remolino $(-y, x)$ la rueda gira en todas partes en el sentido contrario a las agujas del reloj, al mismo ritmo. Sorprendentemente, en el flujo cortante $(y, 0)$, donde cada flecha apunta hacia un lado, la rueda gira **en el sentido de las agujas del reloj**: el flujo por encima es más rápido que por debajo. La velocidad de giro (multiplicada por 2) es la **curvatura**:
$$\text{rotacional}\,\mathbf F = \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}$$`,
            },
            {
              type: 'numeric',
              title: "Rotacional de un remolino",
              prompt: r`¿Cuál es el rizo de $\mathbf F = (-y, x)$?`,
              hint: r`En 2D el rizo es $\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}$. Aquí $P = -y$ y $Q = x$.`,
              answer: 2,
              wrong: [{ v: 0, why: r`$\frac{\partial Q}{\partial x} = \frac{\partial x}{\partial x} = 1$ y $\frac{\partial P}{\partial y} = \frac{\partial(-y)}{\partial y} = -1$: restar.` }, { v: 1, why: r`$1 - (-1) = 2$.` }],
              explain: r`$\frac{\partial}{\partial x}(x) - \frac{\partial}{\partial y}(-y) = 1 + 1 = 2$. El campo es una rotación rígida con velocidad angular 1, y el rizo es **el doble** de la velocidad angular: por eso la rueda de paletas gira a la mitad del rizo.`,
            },
            {
              type: 'interactive',
              title: "Encuentra el lugar tranquilo",
              prompt: r`En el campo $\mathbf F = (0,\ x^2 - 1)$, arrastra la rueda de paletas hasta un lugar donde **no gire**, aunque el agua se esté moviendo allí.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3, xmax: 3, ymin: -2.4, ymax: 2.4, grid: false, axes: { xticks: 1, yticks: 1 }, maxWidth: 520, clipExtra: true,
                params: {
                  px: { min: -2.4, max: 2.4, step: 0.1, value: 1.5, slider: false }, py: { min: -1.8, max: 1.8, step: 0.1, value: 0.5, slider: false },
                  t: { min: 0, max: 1000, step: 0.01, value: 0, slider: false },
                },
                animate: { param: 't', speed: 1, autoplay: true },
                extra: (ctx) => [...fieldArrows(ctx, SWIRL, { step: 0.6, faint: true }), ...paddle(ctx, ctx.p.px, ctx.p.py, (curlAt(SWIRL, ctx.p.px, ctx.p.py) / 2) * ctx.p.t)],
                points: [{ x: (p) => p.px, y: (p) => p.py, drag: { x: 'px', y: 'py' }, color: 'coral', r: 6 }],
                readout: (p) => `curl aquí: **${fix(2 * p.px, 2)}** · velocidad del agua ${fix(Math.abs(p.px * p.px - 1), 2)}`,
                goal: (p) => Math.abs(p.px) < 0.05 ? true : { ok: false, msg: "La rueda todavía gira aquí." },
                solution: { px: 0, py: 0.5 },
                hint: r`El rizo es $\frac{\partial}{\partial x}(x^2 - 1) = 2x$.`,
              },
              explain: r`En la línea $x = 0$, el rizo $2x$ es cero: el flujo allí (velocidad 1, apuntando hacia abajo) está en su punto de descenso más rápido, el mismo justo a izquierda y derecha, por lo que las paletas se empujan por igual. El flujo y el giro son cosas diferentes: los flujos rectos pueden hacer girar ruedas y los flujos en movimiento pueden dejarlas quietas.`,
            },
            {
              type: 'mcq',
              title: "Una bañera de hidromasaje sin giro",
              prompt: r`El campo $\mathbf F = \frac{(-y, x)}{x^2 + y^2}$ rodea el origen, acercándose más rápido. Su curvatura es **cero** en todas partes excepto en el origen. ¿Qué hace una pequeña rueda de paletas cuando se transporta?`,
              choices: [
                { t: "Se desplaza alrededor del centro pero no gira sobre su propio eje.", ok: true },
                { t: "Gira en sentido antihorario, como el flujo.", why: "El flujo exterior es más lento que el interior lo suficiente como para cancelarlo: el rizo está a cero del centro." },
                { t: "gira en el sentido de las agujas del reloj", why: "Curl cero significa que no hay giro en ninguna dirección." },
              ],
              explain: r`Este es un **vórtice** idealizado (como el agua que sale de un baño): todo gira, pero una cerilla flotante sigue apuntando en la misma dirección mientras gira. Todo el rizo se concentra en el centro. Circular alrededor de un bucle y girar en un punto son medidas diferentes.`,
            },
            {
              type: 'numeric',
              title: "Rizado de una cizalla",
              prompt: r`¿Cuál es la curvatura del flujo cortante $\mathbf F = (3y, 0)$?`,
              hint: r`Curl $= \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}$ con $P = 3y$ y $Q = 0$.`,
              answer: -3,
              wrong: [{ v: 3, why: r`El rizo es $\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 0 - 3$.` }, { v: 0, why: "Todas las flechas apuntan en la misma dirección, pero son más rápidas más arriba, lo que hace girar la rueda." }],
              explain: r`$0 - \frac{\partial}{\partial y}(3y) = -3$: giro en el sentido de las agujas del reloj. Los ríos son más rápidos en el centro que en las orillas, por lo que los troncos que flotan cerca de una orilla giran a medida que van a la deriva.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Rotacional y potenciales",
              prompt: "¿Cuál es la curvatura de cualquier campo gradiente ∇φ (con φ suave)?",
              choices: [
                { t: "Cero", ok: true },
                { t: "El laplaciano de φ", why: "Esa es la divergencia de ∇φ. El rizo es la diferencia de los parciales mixtos." },
                { t: "Depende de φ", why: "Para cualquier φ suave, las derivadas parciales mixtas son iguales, por lo que el rizo desaparece." },
              ],
              explain: r`$\text{rotacional}\,\nabla\phi = \frac{\partial^2\phi}{\partial x\,\partial y} - \frac{\partial^2\phi}{\partial y\,\partial x} = 0$. Ésa es la prueba de derivadas cruzadas de la lección de potenciales sobre ropa nueva: los campos conservadores no se arremolinan. (En una región sin agujeros, lo contrario también se cumple).`,
            },
          ],
          recap: [
            "Curl = ∂Q/∂x − ∂P/∂y: el doble de la velocidad de giro local.",
            "Los flujos de corte rectos pueden tener curvaturas; los vórtices circulares no pueden tener ninguno.",
            "Los campos de degradado tienen curvatura cero.",
          ],
        },
        {
          id: 'theorems',
          title: "Teorema de Green y Maxwell",
          summary: "Dentro y alrededor",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Sumando pequeños giros",
              body: r`Corta una región $R$ en cuadrados pequeños. La circulación alrededor de cada cuadrado es su rizo multiplicado por su área. Súmalos todos: a lo largo de cada borde interior compartido, los cuadrados vecinos giran en direcciones opuestas y se cancelan, dejando solo el límite exterior. Ese es el **teorema de Green**:
$$\oint_{\partial R} \mathbf F \cdot d\mathbf r = \iint_R \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA$$
La circulación alrededor del borde es igual al total del rizo en el interior. El mismo truco de cancelación con el flujo da el **teorema de divergencia**: el flujo fuera del borde es igual a la divergencia total dentro.`,
            },
            { /*anim:vectorcalc*/
              type: 'explain',
              kicker: "Explora",
              title: "Los bordes interiores se cancelan",
              body: r`Doce pequeños cuadrados, cada uno con flechas que muestran su circulación en sentido antihorario alrededor de su propio borde. Míralos deslizarse juntos en una región.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.6, xmax: 3.6, ymin: -2.1, ymax: 2.1, grid: false, axes: false, maxWidth: 520,
                animate: { param: 't', speed: 1, max: 9, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const g = greenGap(p.t), fade = Math.min(1, g / 0.3), els = [];
                  const arrow = (x0, y0, x1, y1, col, op) => { const X0 = plot.X(x0), Y0 = plot.Y(y0), X1 = plot.X(x1), Y1 = plot.Y(y1), a = Math.atan2(Y1 - Y0, X1 - X0); return s('path', { d: `M${X0} ${Y0}L${X1} ${Y1}M${X1 - 8 * Math.cos(a - 0.45)} ${Y1 - 8 * Math.sin(a - 0.45)}L${X1} ${Y1}L${X1 - 8 * Math.cos(a + 0.45)} ${Y1 - 8 * Math.sin(a + 0.45)}`, fill: 'none', stroke: `var(--${col})`, 'stroke-width': 2.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: op }); };
                  for (const [i, j] of GREEN_CELLS) {
                    const cx = (i - 2) * (1 + g), cy = (j - 1) * (1 + g);
                    els.push(s('rect', { x: plot.X(cx - 0.5), y: plot.Y(cy + 0.5), width: plot.X(1) - plot.X(0), height: plot.Y(0) - plot.Y(1), class: 'fl-amber-soft', stroke: 'var(--amber)', 'stroke-width': 1 }));
                  }
                  for (const [i, j] of GREEN_CELLS) {
                    const cx = (i - 2) * (1 + g), cy = (j - 1) * (1 + g), o = 0.12;
                    // anticlockwise: along the bottom to the right, up the right side, along the top to the left, down the left side
                    const edges = [[0, -1, cx - 0.3, cy - 0.5 + o, cx + 0.3, cy - 0.5 + o], [1, 0, cx + 0.5 - o, cy - 0.3, cx + 0.5 - o, cy + 0.3], [0, 1, cx + 0.3, cy + 0.5 - o, cx - 0.3, cy + 0.5 - o], [-1, 0, cx - 0.5 + o, cy + 0.3, cx - 0.5 + o, cy - 0.3]];
                    for (const [di, dj, x0, y0, x1, y1] of edges) {
                      const inner = greenHas(i + di, j + dj);
                      if (inner && fade > 0) els.push(arrow(x0, y0, x1, y1, 'coral', fade));
                      if (!inner) els.push(arrow(x0, y0, x1, y1, 'blue', 1));
                    }
                  }
                  return els;
                },
                readout: (p) => (greenGap(p.t) > 0.1 ? "12 cuadrados separados, cada uno con sus propios bordes {blue:outer} y {coral:inner}" : greenGap(p.t) > 0 ? "tocando: a lo largo de cada borde compartido, las dos flechas apuntan en direcciones opuestas" : "los 16 bordes compartidos se cancelan en pares: solo queda el límite exterior {blue:}"),
              },
              after: r`Cuando dos cuadrados se encuentran, uno sube por el borde compartido y el otro baja, por lo que sus contribuciones se cancelan exactamente. Suma las doce circulaciones y todos los bordes interiores desaparecen, dejando solo el paseo alrededor del exterior. Es por eso que el rizo total en el interior (la suma de las pequeñas circulaciones) es igual a la circulación alrededor del límite; para cualquier forma, puedes cortarla en pequeños cuadrados.`,
            },
            {
              type: 'interactive',
              title: "Circulación desde el área",
              prompt: r`En el giro $\mathbf F = (-y, x)$ (rizo 2 en todas partes), dimensione el rectángulo de modo que la circulación alrededor de su borde sea **24**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -4, xmax: 4, ymin: -3, ymax: 3, grid: 1, axes: false, maxWidth: 520, clipExtra: true,
                params: { w: { min: 1, max: 6, step: 1, value: 2, label: "ancho", color: 'blue' }, h: { min: 1, max: 5, step: 1, value: 2, label: "altura", color: 'coral' } },
                under: ({ plot, p, s }) => [s('rect', { x: plot.X(-p.w / 2), y: plot.Y(p.h / 2), width: plot.X(p.w / 2) - plot.X(-p.w / 2), height: plot.Y(-p.h / 2) - plot.Y(p.h / 2), fill: 'var(--violet-soft)', 'fill-opacity': 0.55, stroke: 'var(--violet)', 'stroke-width': 3 })],
                extra: (ctx) => fieldArrows(ctx, (x, y) => [-y, x], { step: 0.8, faint: true }),
                readout: (p) => `circulación = rizo × área = 2 × ${p.w * p.h} = **${2 * p.w * p.h}**`,
                goal: (p) => 2 * p.w * p.h === 24,
                solution: { w: 4, h: 3 },
                hint: "Necesitas un área de 12.",
              },
              explain: r`Cualquier rectángulo de área 12 ($4 \times 3$, $6 \times 2$,…) da circulación 24, dondequiera que se encuentre el rectángulo. Marcando uno directamente: para un rectángulo $4 \times 3$ centrado en el origen, cada lado contribuye (campo a lo largo de él) × (longitud), sumando $2 \times 12$ ✓. El teorema de Green convirtió una integral de línea en un área.`,
            },
            {
              type: 'numeric',
              title: "Zona a pie",
              prompt: r`El teorema de Green ofrece una manera de medir el área caminando alrededor de un límite: con $\mathbf F = \frac12(-y, x)$ (curvatura 1), la circulación es igual al área. Al caminar una vez en sentido antihorario alrededor del borde del campo de un granjero (longitudes en metros), la circulación resulta en 350. ¿Cuál es el área del campo de un granjero?`,
              unit: 'm²',
              answer: 350,
              wrong: [{ v: 175, why: r`Este $\mathbf F$ tiene el rizo $\frac12 + \frac12 = 1$, por lo que la circulación y el área son iguales.` }, { v: 700, why: "Con curl 1, no hay factor de 2." }],
              explain: r`Rizo 1 significa circulación = área: 350 m². Así funciona el **planímetro**, un instrumento mecánico que mide el área de cualquier forma en un mapa con solo trazar su contorno: el teorema de Green en latón.`,
            },
            {
              type: 'numeric',
              title: "Flujo por divergencia",
              prompt: r`Utiliza el teorema de la divergencia: ¿cuál es el flujo de $\mathbf F = (x, y)$ que sale del disco de radio 3? ($\nabla\cdot\mathbf F = 2$.)`,
              answer: 18 * Math.PI,
              tol: 0.05,
              wrong: [{ v: 9 * Math.PI, tol: 0.05, why: "Esa es el área. Multiplicar por la divergencia, 2." }, { v: 6 * Math.PI, tol: 0.05, why: "Divergencia × área, no × circunferencia." }],
              explain: r`$2 \times \pi \times 3^2 = 18\pi \approx 56.5$, que coincide con el cálculo directo $2\pi R^2$ de la lección de flujo. Dos cálculos muy diferentes, una respuesta: los teoremas lo garantizan.`,
            },
            {
              type: 'explain',
              title: "Ecuaciones de maxwell",
              body: r`En 1865, James Clerk Maxwell resumió toda la electricidad y el magnetismo en cuatro ecuaciones sobre divergencia y curvatura:
- $\nabla\cdot\mathbf E = \frac{\rho}{\varepsilon_0}$: las líneas de campo eléctrico comienzan y terminan en cargas.
- $\nabla\cdot\mathbf B = 0$: no hay cargas magnéticas; Las líneas del campo magnético nunca comienzan ni terminan.
- $\nabla\times\mathbf E = -\frac{\partial\mathbf B}{\partial t}$: un campo magnético cambiante hace que el campo eléctrico se arremoline (ley de Faraday: cómo funcionan los generadores).
- $\nabla\times\mathbf B = \mu_0\mathbf J + \mu_0\varepsilon_0\frac{\partial\mathbf E}{\partial t}$: las corrientes y los campos eléctricos cambiantes hacen que el campo magnético se arremoline.

Los dos últimos se alimentan entre sí: los campos cambiantes crean campos arremolinados, que cambian... Maxwell descubrió que estas ondas autosostenidas viajan a $\frac{1}{\sqrt{\mu_0\varepsilon_0}}$, la velocidad de la luz. La luz es una onda electromagnética.`,
            },
            {
              type: 'mcq',
              title: "¿Qué ecuación?",
              prompt: "Cortar una barra magnética por la mitad nunca da un polo norte y un polo sur separados: cada pieza tiene ambos. ¿Cuál de las ecuaciones de Maxwell expresa esto?",
              choices: [
                { t: r`$\nabla\cdot\mathbf B = 0$`, ok: true },
                { t: r`$\nabla\cdot\mathbf E = \frac{\rho}{\varepsilon_0}$`, why: "Se trata de cargas eléctricas, que existen por separado." },
                { t: r`$\nabla\times\mathbf E = -\frac{\partial\mathbf B}{\partial t}$`, why: "Ésa es la ley de inducción de Faraday, sobre el cambio de campos magnéticos." },
              ],
              explain: r`La divergencia cero en todas partes significa que las líneas del campo magnético no tienen fuentes ni sumideros: siempre forman bucles cerrados, que salen del extremo norte de un imán y regresan al sur. Un polo magnético solitario (un "monopolo") sería una fuente de $\mathbf B$; A pesar de largas búsquedas, nunca se ha encontrado ninguno.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Luz de constantes",
              prompt: r`Con $\mu_0 = 4\pi \times 10^{-7}$ y $\varepsilon_0 = 8.854 \times 10^{-12}$ (unidades SI), calcule $\frac{1}{\sqrt{\mu_0\varepsilon_0}}$ en metros por segundo. (Responda como 3.0e8.)`,
              unit: 'm/s',
              answer: 1 / Math.sqrt(4 * Math.PI * 1e-7 * 8.854e-12),
              relTol: 0.01,
              wrong: [{ v: 1 / (4 * Math.PI * 1e-7 * 8.854e-12), tol: 1e15, why: "Saque la raíz cuadrada del producto antes de dividir." }],
              explain: r`$\mu_0\varepsilon_0 \approx 1.113 \times 10^{-17}$, cuya raíz cuadrada es $3.336 \times 10^{-9}$, dando $\approx 3.00 \times 10^8$ m/s: la velocidad medida de la luz. Las constantes encontradas en imanes y condensadores en una mesa de laboratorio predijeron la velocidad de la luz, una de las grandes unificaciones de la física.`,
            },
          ],
          recap: [
            "Verde: circulación alrededor de un límite = rizo total hacia el interior.",
            "Teorema de divergencia: flujo fuera de un límite = divergencia total dentro.",
            "Las ecuaciones de Maxwell son afirmaciones sobre la divergencia y el rizo de E y B.",
          ],
        },
      ],
    },
  ],
};
