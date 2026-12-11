import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
const FS = (px) => `font-size:max(calc(${px}px * var(--fs, 1)), var(--fmin, 0px))`;
const TAU = 2 * Math.PI;
const D = Math.PI / 180;
const gcd = (a, b) => (b ? gcd(b, a % b) : a);

// faint polar grid: circles every `step` out to R, rays every 30°
function polarGrid({ plot, s }, R, step = 1, { labels = true } = {}) {
  const els = [];
  const px = (v) => plot.X(v) - plot.X(0);
  for (let k = step; k <= R + 1e-9; k += step) els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: px(k), fill: 'none', stroke: 'var(--grid)', 'stroke-width': 1.5 }));
  for (let a = 0; a < 360; a += 30) els.push(s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(R * Math.cos(a * D)), y2: plot.Y(R * Math.sin(a * D)), stroke: 'var(--grid)', 'stroke-width': 1.5 }));
  if (labels) for (const a of [0, 90, 180, 270]) {
    const lx = (R + 0.12 * R) * Math.cos(a * D), ly = (R + 0.12 * R) * Math.sin(a * D);
    els.push(s('text', { x: plot.X(lx), y: plot.Y(ly) + 5, 'text-anchor': 'middle', class: 'tick', text: `${a}°` }));
  }
  return els;
}
// a polar curve r = f(θ) swept from 0 to `upto`, as a path string
function polarPath(plot, f, upto, n = 360) {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const t = (upto * i) / n, rr = f(t);
    d += (i ? 'L' : 'M') + plot.X(rr * Math.cos(t)).toFixed(1) + ' ' + plot.Y(rr * Math.sin(t)).toFixed(1);
  }
  return d;
}
function sweepMarks({ plot, s }, f, th, color = 'coral') {
  const rr = f(th), x = rr * Math.cos(th), y = rr * Math.sin(th);
  return [
    s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(x), y2: plot.Y(y), stroke: `var(--${color})`, 'stroke-width': 2.5, 'stroke-dasharray': '5 5' }),
    s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 7, class: `fl-${color}`, stroke: 'var(--card)', 'stroke-width': 2.5 }),
  ];
}

// ---------- parametric choices ----------
const PARAMS = [
  { name: "(cos t, sen t)", x: (t) => Math.cos(t), y: (t) => Math.sin(t) },
  { name: "(cos t, −sen t)", x: (t) => Math.cos(t), y: (t) => -Math.sin(t) },
  { name: "(−sen t, cos t)", x: (t) => -Math.sin(t), y: (t) => Math.cos(t) },
  { name: "(sen t, cos t)", x: (t) => Math.sin(t), y: (t) => Math.cos(t) },
];

// ---------- spirograph (hypotrochoid): gear of radius g rolling inside a ring of radius R, pen at d·g ----------
function spiro(R, g, d, t) {
  const k = (R - g) / g;
  return [(R - g) * Math.cos(t) + d * g * Math.cos(k * t), (R - g) * Math.sin(t) - d * g * Math.sin(k * t)];
}
function spiroWidget({ R = 60, g = 18, d = 0.8, gRange = [4, 56], showD = true, goal, solution, hint }) {
  return {
    kind: 'graph', equal: true, xmin: -66, xmax: 66, ymin: -64, ymax: 64, grid: false, axes: false, maxWidth: 420,
    params: {
      g: { min: gRange[0], max: gRange[1], step: 1, value: g, label: "radio de engranaje", color: 'violet' },
      d: { min: 0, max: 1, step: 0.05, value: d, label: "bolígrafo", color: 'coral', format: (v) => `${fix(v * 100, 0)}% del radio`, slider: showD },
      u: { min: 0, max: 1, step: 0.001, value: 1, slider: false },
    },
    animate: { param: 'u', speed: 0.05, max: 1, loop: true },
    under: ({ plot, s }) => [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(R) - plot.X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2.5 })],
    extra: ({ plot, p, s }) => {
      const turns = p.g / gcd(R, p.g), T = TAU * turns, n = Math.min(4000, 120 * turns + 200);
      let full = '', part = '';
      const upto = Math.max(1, Math.round(n * p.u));
      for (let i = 0; i <= n; i++) {
        const [x, y] = spiro(R, p.g, p.d, (T * i) / n);
        const seg = (i ? 'L' : 'M') + plot.X(x).toFixed(1) + ' ' + plot.Y(y).toFixed(1);
        full += seg;
        if (i <= upto) part += seg;
      }
      const t = T * p.u, cx = (R - p.g) * Math.cos(t), cy = (R - p.g) * Math.sin(t);
      const [px, py] = spiro(R, p.g, p.d, t);
      return [
        s('path', { d: full, fill: 'none', stroke: 'var(--teal)', 'stroke-width': 1.4, opacity: 0.35 }),
        s('path', { d: part, fill: 'none', stroke: 'var(--teal)', 'stroke-width': 2.2 }),
        s('circle', { cx: plot.X(cx), cy: plot.Y(cy), r: plot.X(p.g) - plot.X(0), fill: 'var(--violet-soft)', 'fill-opacity': 0.45, stroke: 'var(--violet)', 'stroke-width': 2 }),
        s('line', { x1: plot.X(cx), y1: plot.Y(cy), x2: plot.X(px), y2: plot.Y(py), stroke: 'var(--violet)', 'stroke-width': 2 }),
        s('circle', { cx: plot.X(px), cy: plot.Y(py), r: 5.5, class: 'fl-coral' }),
      ];
    },
    readout: (p) => {
      const q = gcd(R, p.g);
      return `anillo ${R}, engranaje ${p.g}: **${R / q}** puntos · el engranaje gira alrededor del anillo **${p.g / q}** tiempo${p.g / q > 1 ? 's' : ''} antes de que se repita el patrón`;
    },
    goal, solution, hint,
  };
}

// ---------- polar graph families ----------
const FAMS = [
  { name: 'r = 2', f: () => 2 },
  { name: "r = 4 porque θ", f: (t) => 4 * Math.cos(t) },
  { name: 'r = 2(1 + cos θ)', f: (t) => 2 * (1 + Math.cos(t)) },
  { name: "r = 1 + 2 porque θ", f: (t) => 1 + 2 * Math.cos(t) },
  { name: 'r = θ / 2', f: (t) => t / 2 },
];
// microphone pickup pattern
const mic = (A, t) => A + (1 - A) * Math.cos(t);

export default {
  id: 'polar',
  subject: 'math',
  title: "Curvas polares y paramétricas",
  level: "Intermedio",
  cover: 'polar',
  tagline: "Curvas dibujadas por puntos en movimiento: figuras de Lissajous, espirógrafos, rosas, espirales y patrones de micrófonos.",
  description: r`Describe las curvas como las dibujarías: moviendo un punto. Las ecuaciones paramétricas dan la posición en cada momento, formando círculos, ochos y patrones de espirógrafo. Las coordenadas polares miden la distancia y la dirección desde un centro, lo que convierte círculos, cardioides, rosas y espirales en fórmulas simples y describe cómo los micrófonos y las antenas captan el sonido y las señales.`,
  prereq: "Trigonometría",
  chapters: [
    {
      title: "Puntos en movimiento",
      summary: "Curvas paramétricas.",
      lessons: [
        {
          id: 'parametric',
          title: "Movimiento como curva",
          summary: "Posición en cada momento",
          icon: 'play',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Un punto en movimiento",
              body: r`En lugar de una regla que vincule $y$ con $x$, proporcione **ambas** coordenadas en función del tiempo $t$:
$$x = \cos t, \qquad y = \sin t$$
Estas son **ecuaciones paramétricas** y $t$ es el **parámetro**. Arrastra el control deslizante de tiempo para mover el punto.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.6, xmax: 1.6, ymin: -1.3, ymax: 1.3, grid: false, axes: false, maxWidth: 440,
                under: ({ plot, s }) => [s('line', { x1: plot.X(-1.6), x2: plot.X(1.6), y1: plot.Y(0), y2: plot.Y(0), class: 'axis-line', opacity: 0.6 }), s('line', { x1: plot.X(0), x2: plot.X(0), y1: plot.Y(-1.3), y2: plot.Y(1.3), class: 'axis-line', opacity: 0.6 }), s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--grid)', 'stroke-width': 2 })],
                params: { t: { min: 0, max: 6.28, step: 0.01, value: 1, label: '$t$', color: 'violet', format: (v) => fix(v, 2) } },
                curves: [{ param: { x: (t) => Math.cos(t), y: (t) => Math.sin(t), t0: 0, t1: (p) => Math.max(p.t, 0.001) }, color: 'teal', width: 3 }],
                extra: ({ plot, p, s }) => {
                  const x = Math.cos(p.t), y = Math.sin(p.t);
                  return [
                    s('line', { x1: plot.X(x), y1: plot.Y(y), x2: plot.X(x), y2: plot.Y(0), stroke: 'var(--blue)', 'stroke-width': 2, 'stroke-dasharray': '4 4' }),
                    s('line', { x1: plot.X(x), y1: plot.Y(y), x2: plot.X(0), y2: plot.Y(y), stroke: 'var(--coral)', 'stroke-width': 2, 'stroke-dasharray': '4 4' }),
                    s('circle', { cx: plot.X(x), cy: plot.Y(0), r: 5, class: 'fl-blue' }),
                    s('circle', { cx: plot.X(0), cy: plot.Y(y), r: 5, class: 'fl-coral' }),
                    s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 8, class: 'fl-ink', stroke: 'var(--card)', 'stroke-width': 3 }),
                  ];
                },
                readout: (p) => r`$t = ${fix(p.t, 2)}$ · $\blue{x = ${fix(Math.cos(p.t), 2)}}$ · $\coral{y = ${fix(Math.sin(p.t), 2)}}$`,
              },
              after: r`La punta recorre el círculo unitario en el sentido contrario a las agujas del reloj, completando una vuelta en $t = 2\pi \approx 6.28$. Su {blue:shadow en el eje $x$} oscila hacia adelante y hacia atrás como $\cos t$, y su {coral:shadow en el eje $y$} como $\sin t$. Una curva paramétrica contiene más información que su forma: también dice **dónde** está el punto **cuándo**.`,
            },
            {
              type: 'mcq',
              title: "Mismo círculo, diferente movimiento.",
              prompt: r`¿En qué se diferencia el movimiento $x = \cos 2t$, $y = \sin 2t$ de $x = \cos t$, $y = \sin t$?`,
              choices: [
                { t: "Mismo círculo, viajado dos veces más rápido", ok: true },
                { t: "Un círculo dos veces más grande", why: r`Las coordenadas todavía están entre $-1$ y $1$, por lo que el círculo tiene el mismo radio.` },
                { t: "La mitad del circulo", why: r`Mientras $t$ va de 0 a $2\pi$, el ángulo $2t$ llega hasta $4\pi$: dos vueltas completas.` },
              ],
              explain: r`Ambos caminos satisfacen $x^2 + y^2 = 1$, pero en el momento $t$ el segundo punto ha pasado por el ángulo $2t$: el doble. Diferentes ecuaciones paramétricas pueden trazar la misma forma a diferentes velocidades, direcciones o puntos de partida.`,
            },
            {
              type: 'interactive',
              title: "Comience en la parte superior, vaya en el sentido de las agujas del reloj",
              prompt: r`Elige las ecuaciones paramétricas $(x, y)$ para un punto que **comienza en la parte superior** del círculo unitario en $t = 0$ y se mueve **en el sentido de las agujas del reloj**. Presiona Play para ver tu elección.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.6, xmax: 1.6, ymin: -1.3, ymax: 1.3, grid: false, axes: false, maxWidth: 440,
                under: ({ plot, s }) => [s('line', { x1: plot.X(-1.6), x2: plot.X(1.6), y1: plot.Y(0), y2: plot.Y(0), class: 'axis-line', opacity: 0.6 }), s('line', { x1: plot.X(0), x2: plot.X(0), y1: plot.Y(-1.3), y2: plot.Y(1.3), class: 'axis-line', opacity: 0.6 }), s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--grid)', 'stroke-width': 2 })],
                params: {
                  k: { min: 0, max: 3, step: 1, value: 0, label: "ecuaciones", color: 'violet', format: (v) => PARAMS[v].name },
                  t: { min: 0, max: 6.28, step: 0.01, value: 0, slider: false },
                },
                animate: { param: 't', speed: 1.4, max: TAU, loop: true },
                curves: [{ param: { x: (t, p) => PARAMS[p.k].x(t), y: (t, p) => PARAMS[p.k].y(t), t0: 0, t1: (p) => Math.max(p.t, 0.001) }, color: 'teal', width: 3 }],
                points: [
                  { x: (p) => PARAMS[p.k].x(0), y: (p) => PARAMS[p.k].y(0), color: 'muted', r: 6, label: "empezar" },
                  { x: (p) => PARAMS[p.k].x(p.t), y: (p) => PARAMS[p.k].y(p.t), color: 'coral' },
                ],
                readout: (p) => r`en $t = 0$ el punto está en $(${fix(PARAMS[p.k].x(0), 0)}, ${fix(PARAMS[p.k].y(0), 0)})$`,
                goal: (p) => p.k === 3,
                solution: { k: 3 },
                hint: r`En $t = 0$ la parte superior del círculo es $(0, 1)$. ¿Qué opciones dan eso? Luego verifique en qué dirección va cada uno a medida que crece $t$.`,
              },
              explain: r`$(\sin t, \cos t)$ comienza en $(\sin 0, \cos 0) = (0, 1)$, la cima. Un momento después, $x$ se vuelve positivo y $y$ cae: el punto apunta hacia la derecha y hacia abajo, en el sentido de las agujas del reloj. $(-\sin t, \cos t)$ también comienza en la parte superior pero se dirige hacia la izquierda: en sentido antihorario. Intercambiar o negar las coordenadas refleja el movimiento.`,
            },
            {
              type: 'numeric',
              title: "Cruzando el eje",
              prompt: r`Un punto se mueve a lo largo de $x = 1 + 2t$, $y = 3 - t$. ¿Cuál es su coordenada $x$ cuando cruza el eje $x$?`,
              answer: 7,
              wrong: [{ v: 3, why: r`$t = 3$ es el tiempo que cruza. Sustitúyelo por $x = 1 + 2t$.` }, { v: 1, why: r`Ahí es donde empieza ($t = 0$). Cruza el eje $x$ cuando $y = 0$.` }],
              explain: r`En el eje $x$, $y = 0$, entonces $3 - t = 0$ y $t = 3$. Luego $x = 1 + 2 \times 3 = 7$. El punto comienza en $(1, 3)$ y se mueve 2 hacia la derecha y 1 hacia abajo por unidad de tiempo: una línea recta.`,
            },
            {
              type: 'explain',
              title: "Deshacerse del parámetro",
              body: r`Para encontrar la forma de una curva paramétrica, **elimine** $t$: resuelva una ecuación para $t$ y sustitúyala en la otra.

De $x = 1 + 2t$ obtenemos $t = \frac{x - 1}{2}$, entonces
$$y = 3 - \frac{x - 1}{2} = \frac{7 - x}{2}$$
una línea recta. Para el círculo, utilizamos la identidad $\cos^2 t + \sin^2 t = 1$: $x^2 + y^2 = 1$.

Al eliminar el parámetro se mantiene la **forma** pero se olvida el **movimiento**: en qué dirección, a qué velocidad y dónde comienza.`,
            },
            {
              type: 'numeric',
              title: "Un círculo aplastado",
              prompt: r`El punto $x = 3\cos t$, $y = 2\sin t$ traza una elipse. ¿Cuál es el valor de $\dfrac{x^2}{9} + \dfrac{y^2}{4}$ en cada punto del mismo?`,
              answer: 1,
              wrong: [{ v: 13, why: r`Divide primero: $\frac{x^2}{9} = \cos^2 t$ y $\frac{y^2}{4} = \sin^2 t$.` }, { v: 0, why: r`$\cos^2 t + \sin^2 t$ nunca es 0.` }],
              explain: r`$\frac{x^2}{9} = \cos^2 t$ y $\frac{y^2}{4} = \sin^2 t$, que suman 1. Entonces la curva es la elipse $\frac{x^2}{9} + \frac{y^2}{4} = 1$: estirada hasta llegar a $x = \pm 3$ y $y = \pm 2$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una pelota lanzada",
              prompt: r`La posición de una pelota (en metros, $t$ en segundos) es $x = 10t$, $y = 20t - 5t^2$. ¿A qué distancia aterriza (donde $y = 0$ nuevamente)?`,
              unit: 'm',
              answer: 40,
              wrong: [{ v: 4, why: r`$t = 4$ s es el tiempo de aterrizaje. La distancia es $x = 10t$ en ese momento.` }, { v: 20, why: r`Ahí es donde la pelota está más alta ($t = 2$). Aterriza en $t = 4$.` }],
              explain: r`$20t - 5t^2 = 5t(4 - t) = 0$ en $t = 0$ (lanzamiento) y $t = 4$ (aterrizaje). Entonces $x = 10 \times 4 = 40$m. Las ecuaciones paramétricas son naturales para los proyectiles: los movimientos horizontales y verticales están separados, cada uno con su propia regla simple.`,
            },
          ],
          recap: [
            "Las ecuaciones paramétricas dan xey como funciones de un parámetro t.",
            "Se puede trazar la misma forma a diferentes velocidades y en diferentes direcciones.",
            "Elimina t para encontrar la forma: sustituye o usa cos² + sin² = 1.",
          ],
        },
        {
          id: 'lissajous',
          title: "Figuras de Lissajous",
          summary: "Dos vibraciones a la vez",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Tambaleándose en dos direcciones",
              body: r`Haz que $x$ y $y$ vibren a diferentes frecuencias:
$$x = \sin(at + \delta), \qquad y = \sin(bt)$$
En la década de 1850, Jules Lissajous reflejó la luz de dos diapasones vibrantes colocados en ángulo recto y vio estas curvas en una pared. Prueba diferentes $a$, $b$ y cambios de fase $\delta$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.3, xmax: 1.3, ymin: -1.2, ymax: 1.2, grid: false, axes: false, maxWidth: 400,
                params: {
                  a: { min: 1, max: 5, step: 1, value: 3, label: '$a$', color: 'blue' },
                  b: { min: 1, max: 5, step: 1, value: 2, label: '$b$', color: 'coral' },
                  dl: { min: 0, max: 180, step: 15, value: 90, label: '$\\delta$', color: 'violet', format: (v) => `${v}°` },
                },
                under: ({ plot, s }) => [s('rect', { x: plot.X(-1), y: plot.Y(1), width: plot.X(1) - plot.X(-1), height: plot.Y(-1) - plot.Y(1), fill: 'none', stroke: 'var(--grid)', 'stroke-width': 2 })],
                curves: [{ param: { x: (t, p) => Math.sin(p.a * t + p.dl * D), y: (t, p) => Math.sin(p.b * t), t0: 0, t1: TAU }, color: 'teal', width: 3, n: 600 }],
                readout: (p) => `relación de frecuencia ${p.a} : ${p.b}`,
              },
              after: r`La curva llena un cuadrado y toca sus bordes: $b$ veces en la parte superior (y en la parte inferior), porque $y$ alcanza su pico $b$ veces por ciclo, y $a$ veces en cada lado, por la misma razón. (Cuenta los puntos de contacto de la figura 3: 2: 2 arriba, 3 a la derecha). Antes de los medidores digitales, los ingenieros comparaban frecuencias leyendo estas cifras en una pantalla de **osciloscopio**.`,
            },
            {
              type: 'interactive',
              title: "Una figura ocho",
              prompt: r`Con $\delta = 0$, elija $a$ y $b$ para dibujar una **figura de ocho** de pie (dos bucles, uno encima del otro).`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.3, xmax: 1.3, ymin: -1.2, ymax: 1.2, grid: false, axes: false, maxWidth: 400,
                params: {
                  a: { min: 1, max: 5, step: 1, value: 3, label: '$a$', color: 'blue' },
                  b: { min: 1, max: 5, step: 1, value: 3, label: '$b$', color: 'coral' },
                },
                under: ({ plot, s }) => [s('rect', { x: plot.X(-1), y: plot.Y(1), width: plot.X(1) - plot.X(-1), height: plot.Y(-1) - plot.Y(1), fill: 'none', stroke: 'var(--grid)', 'stroke-width': 2 })],
                curves: [{ param: { x: (t, p) => Math.sin(p.a * t), y: (t, p) => Math.sin(p.b * t), t0: 0, t1: TAU }, color: 'teal', width: 3, n: 600 }],
                readout: (p) => `$x = \\sin ${p.a === 1 ? '' : p.a}t$, $y = \\sin ${p.b === 1 ? '' : p.b}t$`,
                goal: (p) => p.a === 2 && p.b === 1,
                solution: { a: 2, b: 1 },
                hint: "Un ocho vertical toca la parte superior y la inferior una vez cada una, y cada lado dos veces.",
              },
              explain: r`$a = 2$, $b = 1$: $x$ vibra dos veces mientras que $y$ vibra una vez, por lo que la punta oscila de lado a lado dos veces durante cada viaje hacia arriba y hacia abajo, formando un bucle en la mitad superior y otro en la mitad inferior. Al cambiar a $a = 1$, $b = 2$ coloca el ocho de lado.`,
            },
            {
              type: 'interactive',
              title: "De una línea a un círculo",
              prompt: r`Con $a = b = 1$ y sin cambio de fase, la "curva" es una línea diagonal. Cambia la fase $\delta$ para convertirla en un **círculo**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.3, xmax: 1.3, ymin: -1.2, ymax: 1.2, grid: false, axes: false, maxWidth: 400,
                params: { dl: { min: 0, max: 180, step: 15, value: 0, label: '$\\delta$', color: 'violet', format: (v) => `${v}°` } },
                under: ({ plot, s }) => [s('rect', { x: plot.X(-1), y: plot.Y(1), width: plot.X(1) - plot.X(-1), height: plot.Y(-1) - plot.Y(1), fill: 'none', stroke: 'var(--grid)', 'stroke-width': 2 })],
                curves: [{ param: { x: (t, p) => Math.sin(t + p.dl * D), y: (t) => Math.sin(t), t0: 0, t1: TAU }, color: 'teal', width: 3 }],
                readout: (p) => r`$x = \sin(t + ${p.dl}°)$, $y = \sin t$`,
                goal: (p) => p.dl === 90,
                solution: { dl: 90 },
                hint: r`Un círculo necesita $x = \cos t$ y $y = \sin t$. ¿Hasta dónde se debe desplazar $\sin$ para convertirse en $\cos$?`,
              },
              explain: r`$\sin(t + 90°) = \cos t$, entonces $\delta = 90°$ da $x = \cos t$, $y = \sin t$: el círculo unitario. En el medio, la línea se abre en elipses inclinadas y en $180°$ se cierra nuevamente en la otra diagonal. Los ingenieros leen **diferencias de fase** entre dos señales exactamente desde estas elipses.`,
            },
            {
              type: 'mcq',
              title: "Leer la proporción",
              prompt: r`Una figura de Lissajous toca el borde superior de su cuadrado **4** veces y el borde derecho **3** veces. ¿Cuál es la relación de frecuencia $a : b$ del movimiento horizontal al vertical (para $x = \sin(at + \delta)$, $y = \sin bt$)?`,
              choices: [
                { t: '3 : 4', ok: true },
                { t: '4 : 3', why: r`El borde superior es donde $y = 1$, el pico del movimiento **vertical**. Cuatro toques allí significan que $y$ alcanza su máximo 4 veces: $b = 4$.` },
                { t: '7 : 1', why: "La proporción proviene de los dos cargos por separado, no de su suma." },
              ],
              explain: r`Cada toque del borde superior es un pico de $y$, por lo que $y$ completa 4 ciclos: $b = 4$. Cada toque del borde derecho es un pico de $x$: $a = 3$. La relación es $3 : 4$ y el movimiento vertical es el más rápido. Compruébalo con el explorador configurado en $a = 3$, $b = 4$.`,
            },
            {
              type: 'numeric',
              title: "Sintonizando a ojo",
              prompt: r`Un osciloscopio muestra una figura de Lissajous constante de la relación $3 : 2$ entre una señal desconocida (horizontal) y una referencia de 400 Hz (vertical). ¿Cuál es la frecuencia desconocida?`,
              unit: 'Hz',
              answer: 600,
              wrong: [{ v: 267, tol: 1, why: r`La señal horizontal es la 3 en $3 : 2$: vibra más rápido que la referencia.` }, { v: 1200, why: r`Escale la relación: $\frac{3}{2} \times 400$.` }],
              explain: r`La frecuencia horizontal es $\frac{3}{2}$ de la vertical: $\frac32 \times 400 = 600$ Hz. Una cifra **constante** significa que la relación es exactamente $3 : 2$; si las frecuencias están ligeramente desviadas, la figura gira y se transforma lentamente, y la tasa de deriva mide el error.`,
            },
            { /*anim:polar*/
              type: 'explain',
              kicker: "Explora",
              title: "Una figura que gira",
              body: r`Supongamos que las dos señales están **casi** en la proporción $3 : 2$, pero una es demasiado rápida. Luego, la fase entre ellos avanza lentamente. Aquí está $x = \sin(3t + \delta)$, $y = \sin 2t$ y $\delta$ creciendo lentamente.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.2, xmax: 1.2, ymin: -1.2, ymax: 1.2, grid: false, axes: false, maxWidth: 360,
                animate: { param: 't', speed: 0.5, max: 2 * Math.PI, autoplay: true },
                curves: [{ param: { x: (u, p) => Math.sin(3 * u + p.t), y: (u) => Math.sin(2 * u), t0: 0, t1: 2 * Math.PI }, color: 'violet', width: 2.5 }],
                extra: ({ plot, s }) => [s('rect', { x: plot.X(-1), y: plot.Y(1), width: plot.X(1) - plot.X(-1), height: plot.Y(-1) - plot.Y(1), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 1.5 })],
                readout: (p) => `cambio de fase $\\delta = ${fix((p.t * 180) / Math.PI, 0)}°$`,
              },
              after: r`La curva parece girar como un objeto sólido que gira en 3D. Vuelve exactamente a la misma forma cada vez que $\delta$ crece en $180°$, y $\delta$ crece en $360°$ cada segundo por cada hercio en el que se apaga la señal. Entonces, si el patrón tarda 2 segundos en volver a aparecer, la señal se desvía solo 0,25 Hz. Los técnicos sintonizaron los osciladores exactamente de esta manera: ajústelos hasta que la figura deje de girar.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Nunca cerrando",
              prompt: r`¿Qué sucede con la curva $x = \sin(\sqrt2\, t)$, $y = \sin t$ a medida que $t$ sigue creciendo?`,
              choices: [
                { t: "Nunca se repite y poco a poco llena todo el cuadrado.", ok: true },
                { t: "Se cierra al cabo de un rato, como las otras figuras.", why: r`Para terminar, ambos movimientos deben volver a su inicio juntos: $\sqrt2\, t$ y $t$ tendrían que ser números enteros de ciclos, haciendo que $\sqrt2$ sea una fracción.` },
                { t: "Se asienta sobre una elipse fija.", why: "Nada frena el movimiento: el punto sigue abriendo nuevos caminos." },
              ],
              explain: r`La figura se cierra solo cuando la relación de frecuencia es una **fracción**: después de los ciclos $q$ de uno y $p$ del otro, ambos regresan al inicio. Como $\sqrt2$ es irracional, eso nunca sucede y la curva pasa arbitrariamente cerca de cada punto del cuadrado. Los números irracionales, desde este ángulo, son razones que nunca se repiten.`,
            },
          ],
          recap: [
            "Figuras de Lissajous: x e y vibran en las frecuencias a y b.",
            "Toca en la parte superior = b (frecuencia vertical), en un lado = a; La fase cambia la forma.",
            "La figura se cierra sólo si a : b es una razón de números enteros.",
          ],
        },
        {
          id: 'spirograph',
          title: "Espirógrafos",
          summary: "Engranajes rodando dentro de los anillos.",
          icon: 'star',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Un engranaje dentro de un anillo.",
              body: r`Un engranaje de espirógrafo gira dentro de un anillo, con un bolígrafo a través de un orificio en el engranaje. Aquí el anillo tiene un radio de 60. Cambia el engranaje y el orificio del bolígrafo, y presiona Reproducir para verlo rodar.`,
              widget: spiroWidget({ g: 24, d: 0.8 }),
              after: r`La trayectoria del bolígrafo es **hipotrocoide**: el centro del engranaje gira en círculo mientras el engranaje gira hacia atrás. Como ecuaciones paramétricas (anillo $R$, engranaje $g$, pluma a la distancia $p$ del centro del engranaje):
$$x = (R - g)\cos t + p\cos\left(\tfrac{R - g}{g}t\right), \quad y = (R - g)\sin t - p\sin\left(\tfrac{R - g}{g}t\right)$$`,
            },
            {
              type: 'explain',
              title: "Contando los puntos",
              body: r`¿Cuándo se cierra el patrón? Los dientes del engranaje deben estar alineados con los dientes del anillo exactamente donde comenzaron. Con un anillo de radio $R$ y un engranaje de radio $g$ (ambos números enteros, proporcionales al número de dientes), sea $c = \gcd(R, g)$, su máximo común divisor. Entonces:
- el patrón tiene puntos $\dfrac{R}{c}$ (bucles o pétalos),
- el engranaje da la vuelta al anillo $\dfrac{g}{c}$ veces antes de que se repita el patrón.

Por ejemplo, $R = 60$ y $g = 24$: $\gcd = 12$, es decir, 5 puntos y 2 vueltas al ring.`,
            },
            {
              type: 'interactive',
              title: "Un patrón de cinco puntas",
              prompt: r`El anillo tiene un radio de 60. Elige un engranaje que forme un patrón con exactamente **5** puntos, pero **no** los 24 del ejemplo.`,
              widget: spiroWidget({ g: 20, d: 0.8, goal: (p) => 60 / gcd(60, p.g) === 5 && p.g !== 24, solution: { g: 12 }, hint: "Necesitas mcd(60, g) = 12: g debe ser múltiplo de 12." }),
              explain: r`$\frac{60}{\gcd(60, g)} = 5$ necesita $\gcd(60, g) = 12$: funcionan las marchas 12, 36 y 48 (además de la 24). Se diferencian en la cantidad de veces que giran: una vez para 12, tres veces para 36, cuatro veces para 48. Los engranajes que comparten menos factores con el anillo crean patrones mucho más complejos: prueba con 59.`,
            },
            {
              type: 'numeric',
              title: "Un anillo mas grande",
              prompt: r`Un anillo de radio 105 y un engranaje de radio 30. ¿Cuántos puntos tiene el patrón?`,
              unit: "puntos",
              answer: 7,
              wrong: [{ v: 3.5, why: r`Dividir por el máximo común divisor, no por el engranaje: $\gcd(105, 30) = 15$.` }, { v: 21, why: r`$105 \div 5 = 21$, pero 5 no es el *máximo* divisor común: 15 sí lo es.` }],
              explain: r`$\gcd(105, 30) = 15$, por lo que el patrón tiene puntos $105 \div 15 = 7$ y el engranaje gira $30 \div 15 = 2$ veces.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Equipo de tamaño medio",
              body: r`Ahora el radio del engranaje es exactamente la mitad del del anillo (30 dentro de 60). Coloque el bolígrafo en el borde (100%) y presione Play.`,
              widget: spiroWidget({ g: 30, d: 1, gRange: [26, 34] }),
              after: r`Con el bolígrafo en el borde, un punto en un círculo que gira dentro de un círculo del doble de su tamaño se mueve en **línea recta**, ¡hacia adelante y hacia atrás a lo largo de un diámetro! El astrónomo del siglo XIII Nasir al-Din al-Tusi descubrió que esta "pareja Tusi" hacía que los movimientos circulares se sumaran al movimiento rectilíneo. Cualquier otra posición del lápiz da una elipse.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Esquinas afiladas",
              prompt: r`Con el bolígrafo exactamente sobre el borde del engranaje, la curva tiene puntos afilados llamados **cúspides**. Un engranaje de un cuarto del radio del anillo da un **astroide** con 4 cúspides. ¿Cuántas cúspides da un engranaje a un **tercio** del radio del anillo?`,
              unit: "cúspides",
              answer: 3,
              wrong: [{ v: 4, why: "Ese es el equipo de un cuarto de tamaño. Cuenta R ÷ mcd(R, g) para g = R/3." }, { v: 6, why: r`Con $g = \frac{R}{3}$, $\gcd(R, g) = g$, el recuento es $R \div g = 3$.` }],
              explain: r`Con $g = \frac R3$, el engranaje divide el anillo uniformemente, por lo que el recuento es $\frac{R}{g} = 3$: la curva es un **deltoide**, un triángulo curvo. Prueba el anillo 60 con el engranaje 20 al 100%. El engranaje da una vuelta, haciendo rodar 3 de sus circunferencias a lo largo del anillo, y la pluma toca el anillo 3 veces: una en cada cúspide.`,
            },
          ],
          recap: [
            "Un espirógrafo traza un hipotrocoide: un círculo que rueda dentro de un círculo.",
            "Puntos = R ÷ mcd(R, g); viajes alrededor del anillo = g ÷ gcd(R, g).",
            "Un engranaje de tamaño medio dibuja líneas rectas (la pareja Tusi).",
          ],
        },
      ],
    },
    {
      title: "Coordenadas polares",
      summary: "Distancia y dirección.",
      lessons: [
        {
          id: 'coords',
          title: "Distancia y dirección",
          summary: "Coordenadas polares",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Otra forma de decir donde",
              body: r`Una pantalla de radar no dice "3 km al este, 4 km al norte". Dice "**A 5 km de distancia, en un ángulo de 53°**". Esas son **coordenadas polares**: una distancia $r$ desde el centro (el **polo**) y un ángulo $\theta$ medido en sentido antihorario desde el eje positivo $x$.

La conversión usa el triángulo rectángulo con hipotenusa $r$:
$$x = r\cos\theta, \qquad y = r\sin\theta$$
$$r = \sqrt{x^2 + y^2}, \qquad \tan\theta = \frac{y}{x}$$`,
            },
            {
              type: 'interactive',
              title: "Encuentra el lugar",
              prompt: r`Arrastra el punto a las coordenadas polares $r = 3$, $\theta = 120°$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -4.8, xmax: 4.8, ymin: -4.4, ymax: 4.4, grid: false, axes: false, maxWidth: 440,
                params: { rr: { min: 0, max: 4, step: 0.5, value: 2, slider: false }, th: { min: 0, max: 345, step: 15, value: 30, slider: false } },
                under: (ctx) => polarGrid(ctx, 4),
                extra: ({ plot, p, s }) => {
                  const x = p.rr * Math.cos(p.th * D), y = p.rr * Math.sin(p.th * D), R0 = 0.8;
                  let arc = `M${plot.X(R0)} ${plot.Y(0)}`;
                  for (let a = 0; a <= p.th; a += 3) arc += `L${plot.X(R0 * Math.cos(a * D)).toFixed(1)} ${plot.Y(R0 * Math.sin(a * D)).toFixed(1)}`;
                  return [s('path', { d: arc, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 2.5 }), s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(x), y2: plot.Y(y), stroke: 'var(--coral)', 'stroke-width': 3 })];
                },
                points: [{ x: (p) => p.rr * Math.cos(p.th * D), y: (p) => p.rr * Math.sin(p.th * D), drag: { fn: (x, y) => ({ rr: Math.min(4, Math.hypot(x, y)), th: ((Math.atan2(y, x) / D) + 360) % 360 }), key: 'th' }, color: 'coral' }],
                readout: (p) => r`$r = ${fix(p.rr, 1)}$, $\theta = ${p.th}°$ · $(x, y) = (${fix(p.rr * Math.cos(p.th * D), 2)}, ${fix(p.rr * Math.sin(p.th * D), 2)})$`,
                goal: (p) => p.rr === 3 && p.th === 120,
                solution: { rr: 3, th: 120 },
                hint: "Salga al tercer círculo y luego avance 30° hacia arriba (hacia la izquierda).",
              },
              explain: r`$120°$ es $30°$ pasado hacia arriba y $r = 3$ es el tercer círculo. En coordenadas cartesianas son $x = 3\cos 120° = -1.5$ y $y = 3\sin 120° \approx 2.60$. Las coordenadas polares describen el mismo plano con una cuadrícula diferente: círculos y rayos en lugar de líneas horizontales y verticales.`,
            },
            {
              type: 'numeric',
              title: "Polar a cartesiano",
              prompt: r`El punto con coordenadas polares $r = 2$, $\theta = 60°$ tiene coordenadas cartesianas $(x, y)$. ¿Qué es $x$?`,
              answer: 1,
              wrong: [{ v: 1.732, tol: 0.01, why: r`Ese es $y = 2\sin 60°$. Para $x$, use coseno.` }, { v: 2, why: r`$x = r\cos\theta$ y $\cos 60° = \frac12$.` }],
              explain: r`$x = 2\cos 60° = 2 \times \frac12 = 1$ y $y = 2\sin 60° = \sqrt3 \approx 1.73$.`,
            },
            {
              type: 'numeric',
              title: "Cartesiano a polar",
              prompt: r`El punto $(-3, 3)$ en coordenadas polares tiene el ángulo $\theta$ entre $0°$ y $360°$. ¿Qué es $\theta$?`,
              unit: '°',
              answer: 135,
              wrong: [{ v: -45, why: r`$\tan^{-1}\left(\frac{3}{-3}\right) = -45°$ en una calculadora, pero el punto está arriba y hacia la **izquierda**, en el segundo cuadrante.` }, { v: 45, why: r`$45°$ apunta hacia arriba y hacia la derecha. Este punto tiene $x$ negativo.` }, { v: 315, why: "Eso está abajo y a la derecha. El punto (−3, 3) está arriba y a la izquierda." }],
              explain: r`El punto está arriba y hacia la izquierda, por lo que $\theta$ está entre $90°$ y $180°$: $\theta = 135°$, con $r = \sqrt{9 + 9} = 3\sqrt2 \approx 4.24$. El $\tan^{-1}$ de una calculadora solo devuelve ángulos entre $-90°$ y $90°$, así que siempre verifique en qué cuadrante se encuentra el punto.`,
            },
            {
              type: 'multi',
              title: "Muchos nombres para un punto",
              prompt: r`¿Qué coordenadas polares describen el **mismo punto** que $(r, \theta) = (2, 30°)$?`,
              choices: [
                { t: r`$(2, 390°)$`, ok: true },
                { t: r`$(-2, 210°)$`, ok: true },
                { t: r`$(2, 210°)$`, why: r`Ese es el punto opuesto, al otro lado del polo.` },
                { t: r`$(-2, 30°)$`, why: r`Un $r$ negativo significa "retroceder": este es el punto en $210°$, el opuesto.` },
                { t: r`$(2, -330°)$`, ok: true },
              ],
              explain: r`Sumar o restar $360°$ da la misma dirección, por lo que $(2, 390°)$ y $(2, -330°)$ coinciden. Un $r$ **negativo** significa dar un paso hacia atrás desde la dirección del ángulo, por lo que $(-2, 210°)$ (mira a $210°$, camina 2 hacia atrás) también aterriza en $(2, 30°)$. A diferencia de las coordenadas cartesianas, cada punto tiene infinitos nombres polares.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Dos señales de radar",
              widget: {
                kind: 'figure', h: 220, label: "Pantalla de radar con señales a 3 km, 0° y 5 km, 60°", maxWidth: 460,
                draw: () => {
                  const k = 30, O = [250, 195], A = [O[0] + 3 * k, O[1]], B = Dw.onCircle(O, 5 * k, 60), els = [];
                  for (let i = 1; i <= 5; i++) els.push(Dw.curve([...Array(31)].map((_, j) => Dw.onCircle(O, i * k, j * 6)), { color: 'teal', width: 1.2 }));
                  return [...els, Dw.seg([O[0] - 5 * k, O[1]], [O[0] + 5 * k, O[1]], { color: 'teal', width: 1.2 }), Dw.seg(O, A, { color: 'blue', width: 2.5 }), Dw.seg(O, B, { color: 'blue', width: 2.5 }), Dw.seg(A, B, { color: 'coral', width: 3, dash: '7 5' }),
                    ...Dw.angle(O, A, B, { r: 30, text: '60°', color: 'amber', lr: 50 }), ...Dw.point(A, '3 km', { dx: 6, dy: 22, color: 'blue' }), ...Dw.point(B, '5 km', { dx: 14, dy: -6, color: 'blue', anchor: 'start' }), ...Dw.point(O, "radares", { dy: 22 }),
                    Dw.sideLabel(A, B, '?', { off: -16, size: 18, color: 'coral' })];
                },
              },
              prompt: r`El radar muestra una aeronave en $(r, \theta) = (3\text{ km}, 0°)$ y otra en $(5\text{ km}, 60°)$. ¿A qué distancia están? (2 decimales.)`,
              unit: 'km',
              answer: Math.sqrt(19),
              tol: 0.01,
              wrong: [{ v: 2, why: "Eso resta las distancias, pero los aviones están en direcciones diferentes." }, { v: Math.sqrt(34), tol: 0.01, why: r`Ese es Pitágoras, pero el ángulo entre ellos es $60°$, no $90°$. Usa la ley de los cosenos.` }],
              hint: r`El poste y los dos aviones forman un triángulo con lados 3 y 5 y el ángulo $60°$ entre ellos.`,
              explain: r`Por la ley de los cosenos: $d^2 = 3^2 + 5^2 - 2(3)(5)\cos 60° = 9 + 25 - 15 = 19$, entonces $d = \sqrt{19} \approx 4.36$ km. La fórmula $d^2 = r_1^2 + r_2^2 - 2r_1r_2\cos(\theta_2 - \theta_1)$ da la distancia entre dos puntos cualesquiera en forma polar.`,
            },
          ],
          recap: [
            "Coordenadas polares: distancia r desde el polo y ángulo θ desde el eje x.",
            "x = r cos θ, y = r sen θ; r = √(x² + y²); verifique el cuadrante para θ.",
            "Cada punto tiene muchos nombres polares: suma 360° o usa r negativa.",
          ],
        },
        {
          id: 'polargraphs',
          title: "Gráficos polares",
          summary: "Círculos, cardioides y limaçons",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Barriendo un radio",
              body: r`Un gráfico polar $r = f(\theta)$ se dibuja mediante un radio que se extiende alrededor: en cada ángulo, marque el punto a la distancia $f(\theta)$. Elige una curva y presione Reproducir para ver cómo se dibuja.`,
              widget: {
                kind: 'graph', equal: true, xmin: -4.6, xmax: 4.6, ymin: -3.8, ymax: 3.8, grid: false, axes: false, maxWidth: 460,
                params: { k: { min: 0, max: 4, step: 1, value: 2, label: "curva", color: 'violet', format: (v) => FAMS[v].name }, th: { min: 0, max: TAU, step: 0.01, value: TAU, slider: false } },
                animate: { param: 'th', speed: 1.1, max: TAU, loop: true },
                under: (ctx) => polarGrid(ctx, 4, 1, { labels: false }),
                extra: (ctx) => [ctx.s('path', { d: polarPath(ctx.plot, FAMS[ctx.p.k].f, ctx.p.th), fill: 'none', stroke: 'var(--teal)', 'stroke-width': 3.5 }), ...sweepMarks(ctx, FAMS[ctx.p.k].f, ctx.p.th)],
                readout: (p) => r`$\theta = ${fix(p.th / D, 0)}°$ · $r = ${fix(FAMS[p.k].f(p.th), 2)}$`,
              },
              after: r`$r = 2$ es un círculo (distancia constante). $r = 4\cos\theta$ es también un círculo, que pasa por el polo. $r = 2(1 + \cos\theta)$ es un **cardioide** en forma de corazón. $r = 1 + 2\cos\theta$ tiene un pequeño bucle interno: allí $r$ es negativo y el punto se traza al revés. Y $r = \frac{\theta}{2}$ gira en espiral hacia afuera.`,
            },
            {
              type: 'interactive',
              title: "Encuentra el cardioide",
              prompt: r`El **limaçon** $r = 1 + b\cos\theta$ cambia de forma con el $b$. Encuentra el valor de $b$ donde la curva llega justo al polo con una punta afilada: el cardioide.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.4, xmax: 4.4, ymin: -3.2, ymax: 3.2, grid: false, axes: false, maxWidth: 460,
                params: { b: { min: 0, max: 2.5, step: 0.1, value: 0.4, label: '$b$', color: 'coral', format: (v) => fix(v, 1) } },
                under: (ctx) => polarGrid(ctx, 3, 1, { labels: false }),
                extra: (ctx) => [ctx.s('path', { d: polarPath(ctx.plot, (t) => 1 + ctx.p.b * Math.cos(t), TAU), fill: 'var(--teal-soft)', 'fill-opacity': 0.5, 'fill-rule': 'nonzero', stroke: 'var(--teal)', 'stroke-width': 3.5 }), ctx.s('circle', { cx: ctx.plot.X(0), cy: ctx.plot.Y(0), r: 4, class: 'fl-ink' })],
                readout: (p) => r`$r$ más pequeño: $1 - ${fix(p.b, 1)} = ${fix(1 - p.b, 1)}$ (en $\theta = 180°$)${p.b > 1 ? " · negativo: un bucle interno" : ''}`,
                goal: (p) => Math.abs(p.b - 1) < 1e-9,
                solution: { b: 1 },
                hint: r`En $\theta = 180°$, $r = 1 - b$. ¿Cuándo es eso exactamente cero?`,
              },
              explain: r`En $b = 1$, $r = 1 + \cos\theta$ es cero en $\theta = 180°$: la curva llega al polo y gira bruscamente, una cúspide. Para $b < 1$ es un óvalo con hoyuelos; para $b > 1$, $r$ se vuelve negativo y aparece un bucle interno. El cardioide es el caso límite, la misma curva trazada por un punto de una moneda que gira alrededor de otra moneda del mismo tamaño.`,
            },
            {
              type: 'numeric',
              title: "Un círculo oculto",
              prompt: r`La gráfica de $r = 4\cos\theta$ es un círculo. ¿Cuál es su radio?`,
              answer: 2,
              wrong: [{ v: 4, why: r`El punto más alejado está a 4 del polo, pero el polo está en el círculo: 4 es el diámetro.` }],
              hint: r`Cambia a $x$ y $y$. Multiplica ambos lados por $r$ para obtener $r^2 = 4r\cos\theta$, luego usa $r^2 = x^2 + y^2$ y $r\cos\theta = x$. Completar el cuadrado en $x$ muestra el centro y el radio.`,
              explain: r`Multiplica por $r$: $r^2 = 4r\cos\theta$, que en forma cartesiana es $x^2 + y^2 = 4x$ o $(x - 2)^2 + y^2 = 4$. Un círculo de radio 2 centrado en $(2, 0)$, que pasa por el polo. En forma polar, los círculos que pasan por el polo tienen esta ecuación especialmente simple.`,
            },
            {
              type: 'mcq',
              title: "Un ángulo constante",
              prompt: r`En coordenadas polares, ¿cuál es la gráfica de $\theta = 45°$ (todo punto cuyo ángulo sea $45°$, con cualquier $r$)?`,
              choices: [
                { t: "Una línea recta que pasa por el poste.", ok: true },
                { t: "un circulo", why: r`Un círculo es $r = $ constante. Aquí el ángulo es fijo y $r$ varía.` },
                { t: "un solo punto", why: r`Se permiten todos los valores de $r$, por lo que hay infinitos puntos.` },
              ],
              explain: r`Todos apuntan en la dirección $45°$, a cualquier distancia (y, con $r$ negativo, también en la dirección opuesta $225°$): la línea $y = x$. En coordenadas polares, los gráficos "simples" intercambian roles: la constante $r$ da círculos, la constante $\theta$ da líneas que pasan por el polo.`,
            },
            {
              type: 'numeric',
              title: "Donde comienza el bucle interior",
              prompt: r`Para el limaçon $r = 1 + 2\cos\theta$, ¿en qué ángulo entre $0°$ y $180°$ $r$ se vuelve cero por primera vez?`,
              unit: '°',
              answer: 120,
              wrong: [{ v: 90, why: r`En $90°$, $\cos\theta = 0$ entonces $r = 1$, no 0.` }, { v: 60, why: r`$\cos 60° = +\frac12$ da $r = 2$. Necesitas $\cos\theta = -\frac12$.` }],
              explain: r`$1 + 2\cos\theta = 0$ da $\cos\theta = -\frac12$, entonces $\theta = 120°$. Entre $120°$ y $240°$, $r$ es negativo y la curva dibuja su bucle interior en el lado opuesto.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un cardioide de pie",
              prompt: r`¿Cuál es la coordenada $y$ más alta alcanzada por el cardioide $r = 2 + 2\sin\theta$?`,
              answer: 4,
              wrong: [{ v: 2, why: r`En $\theta = 90°$, $\sin\theta = 1$, entonces $r = 4$.` }, { v: 2.598, tol: 0.01, why: "La parte superior de la curva está recta hacia arriba desde el polo, en θ = 90°." }],
              explain: r`En $\theta = 90°$, $r = 2 + 2 = 4$, y el punto está justo encima del polo: $y = 4$. Reemplazar $\cos$ con $\sin$ gira el cardioide por $90°$, por lo que éste apunta hacia arriba, con su cúspide en el polo de abajo.`,
            },
          ],
          recap: [
            "Un gráfico polar r = f(θ) se dibuja mediante un radio amplio.",
            "r = constante es un círculo; θ = constante es una línea que pasa por el polo.",
            "Limaçons r = 1 + b cos θ: con hoyuelos (b < 1), cardioide (b = 1), bucle interno (b > 1).",
          ],
        },
        {
          id: 'roses',
          title: "Rosas polares",
          summary: "Pétalos de cosenos",
          icon: 'star',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Pétalos",
              body: r`La curva $r = \cos(k\theta)$ es una **rosa**. Elige $k$ y presiona Play para ver los pétalos dibujados uno por uno.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.25, xmax: 1.25, ymin: -1.15, ymax: 1.15, grid: false, axes: false, maxWidth: 420,
                params: { k: { min: 1, max: 8, step: 1, value: 3, label: '$k$', color: 'coral' }, th: { min: 0, max: TAU, step: 0.01, value: TAU, slider: false } },
                animate: { param: 'th', speed: 0.9, max: TAU, loop: true },
                under: (ctx) => polarGrid(ctx, 1, 0.5, { labels: false }),
                extra: (ctx) => [ctx.s('path', { d: polarPath(ctx.plot, (t) => Math.cos(ctx.p.k * t), ctx.p.th, 720), fill: 'none', stroke: 'var(--pink)', 'stroke-width': 3 }), ...sweepMarks(ctx, (t) => Math.cos(ctx.p.k * t), ctx.p.th, 'violet')],
                readout: (p) => `$k = ${p.k}$: **${p.k % 2 ? p.k : 2 * p.k}** pétalos`,
              },
              after: r`El impar $k$ da pétalos a $k$; incluso $k$ da $2k$. ¿Por qué? Cada pétalo se dibuja mientras $\cos(k\theta)$ va de 0 a 1 y regresa a 0, o baja a $-1$ y regresa. El $r$ negativo dibuja un pétalo en el lado opuesto. Para $k$ impar, esos pétalos hacia atrás caen exactamente encima de los delanteros, por lo que la curva vuelve sobre sí misma en la segunda mitad del barrido.`,
            },
            {
              type: 'interactive',
              title: "Ocho pétalos",
              prompt: r`Elige $k$ para que $r = \cos(k\theta)$ tenga exactamente **8** pétalos.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.25, xmax: 1.25, ymin: -1.15, ymax: 1.15, grid: false, axes: false, maxWidth: 420,
                params: { k: { min: 1, max: 9, step: 1, value: 8, label: '$k$', color: 'coral' } },
                under: (ctx) => polarGrid(ctx, 1, 0.5, { labels: false }),
                extra: (ctx) => [ctx.s('path', { d: polarPath(ctx.plot, (t) => Math.cos(ctx.p.k * t), TAU, 720), fill: 'var(--pink-soft)', 'fill-opacity': 0.6, stroke: 'var(--pink)', 'stroke-width': 3 })],
                readout: (p) => `$k = ${p.k}$: **${p.k % 2 ? p.k : 2 * p.k}** pétalos`,
                goal: (p) => p.k === 4,
                solution: { k: 4 },
                hint: "Ocho es par, por lo que debe provenir de un k par, que se duplica.",
              },
              explain: r`$k = 4$ da pétalos a $2 \times 4 = 8$. La suposición obvia, $k = 8$, da 16, porque incluso los valores de $k$ duplican la cuenta.`,
            },
            {
              type: 'numeric',
              title: "Rosas sinusoidales",
              prompt: r`¿Cuántos pétalos tiene $r = \sin 5\theta$?`,
              unit: "pétalos",
              answer: 5,
              wrong: [{ v: 10, why: "5 es impar, por lo que los pétalos hacia atrás caen encima de los delanteros." }],
              explain: r`Cambiar $\cos$ a $\sin$ simplemente gira la rosa. La regla es la misma: $k = 5$ es impar, por lo que tiene 5 pétalos.`,
            },
            {
              type: 'numeric',
              title: "Entre los pétalos",
              prompt: r`La rosa $r = \cos 3\theta$ tiene 3 pétalos espaciados uniformemente alrededor del poste. ¿Cuál es el ángulo entre las puntas de los pétalos vecinos?`,
              unit: '°',
              answer: 120,
              wrong: [{ v: 60, why: r`Los consejos ocurren donde $\cos 3\theta = \pm 1$, cada $60°$, pero todos los demás son un consejo $r$ negativo trazado en el lado opuesto, encima de uno positivo.` }],
              explain: r`3 pétalos distribuidos uniformemente alrededor de $360°$: $120°$ separados. Los consejos están en $0°$, $120°$ y $240°$ (donde $\cos 3\theta = 1$). Los ángulos $60°$, $180°$, $300°$ dan $r = -1$, que se traza en $240°$, $0°$ y $120°$: los mismos consejos nuevamente.`,
            },
            {
              type: 'mcq',
              title: "Rastreando dos veces",
              prompt: r`Cuando $\theta$ pasa de $0°$ a $360°$, ¿cuántas veces recorre $r = \cos 3\theta$ sus tres pétalos?`,
              choices: [
                { t: "Dos veces: una vez en los primeros 180°, otra vez en el segundo", ok: true },
                { t: "una vez", why: "Observa al explorador con k = 3: después de media vuelta la curva vuelve a trazar los pétalos que ya dibujó." },
                { t: "tres veces", why: "Cada pétalo se dibuja dos veces durante toda la vuelta, no tres veces." },
              ],
              explain: r`Para $k$, $\cos(k(\theta + 180°)) = -\cos(k\theta)$ impar: media vuelta después, el radio se invierte y un radio invertido que apunta en dirección opuesta aterriza en el mismo punto. Entonces, $180°$ dibuja toda la rosa y la vuelve a dibujar en la segunda mitad.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Una rosa imposible",
              prompt: r`Siendo $k$ un número entero, ¿cuántos pétalos puede **nunca** tener la rosa $r = \cos(k\theta)$?`,
              choices: [
                { t: '6', ok: true },
                { t: '5', why: "k = 5 es impar y da exactamente 5 pétalos." },
                { t: '8', why: "k = 4 es par y da 8 pétalos." },
                { t: '12', why: "k = 6 es par y da 12 pétalos." },
              ],
              explain: r`El $k$ impar da un número **impar** de pétalos, y el $k$ par da $2k$, un **múltiplo de 4**. Entonces, los recuentos de pétalos como 2, 6, 10, 14 (pares pero no múltiplos de 4) nunca aparecen. Para obtener 6 pétalos necesitas una fórmula diferente, como $r = |\cos 3\theta|$.`,
            },
          ],
          recap: [
            "Rosas r = cos kθ: k pétalos para k impares, 2k pétalos para k pares.",
            "Gráficos r negativos en el lado opuesto; rosas extrañas vuelven sobre sí mismas.",
            "Un recuento de pétalos de 2, 6, 10,… es imposible con k enteros.",
          ],
        },
      ],
    },
    {
      title: "Curvas en el trabajo",
      summary: "Espirales y patrones.",
      lessons: [
        {
          id: 'spirals',
          title: "Espirales",
          summary: "Incluso pasos o en crecimiento.",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "La espiral de Arquímedes",
              body: r`En forma polar, la espiral más simple es $r = a\theta$: la distancia crece constantemente a medida que gira el ángulo. (Aquí $\theta$ está en radianes, por lo que una vuelta completa le suma $2\pi$). Cambia $a$ y el número de vueltas.`,
              widget: {
                kind: 'graph', equal: true, xmin: -13, xmax: 13, ymin: -11, ymax: 11, grid: false, axes: false, maxWidth: 460,
                under: ({ plot, s }) => [s('line', { x1: plot.X(0), x2: plot.X(13), y1: plot.Y(0), y2: plot.Y(0), class: 'axis-line', opacity: 0.6 })],
                params: {
                  a: { min: 0.1, max: 1, step: 0.05, value: 0.4, label: '$a$', color: 'coral', format: (v) => fix(v, 2) },
                  n: { min: 1, max: 6, step: 1, value: 4, label: "vueltas", color: 'violet' },
                },
                extra: ({ plot, p, s }) => {
                  const els = [s('path', { d: polarPath(plot, (t) => p.a * t, TAU * p.n, 160 * p.n), fill: 'none', stroke: 'var(--teal)', 'stroke-width': 3 })];
                  for (let k = 1; k <= p.n; k++) if (p.a * TAU * k <= 13) els.push(s('circle', { cx: plot.X(p.a * TAU * k), cy: plot.Y(0), r: 5, class: 'fl-coral' }));
                  return els;
                },
                readout: (p) => `brecha entre vueltas a lo largo de cualquier rayo: $2\\pi a = ${fix(TAU * p.a, 2)}$`,
              },
              after: r`Cada vuelta completa añade la misma distancia $2\pi a$: las bobinas están **espaciadas uniformemente**, como una alfombra enrollada, una cuerda enrollada o el surco de un disco de vinilo. Los puntos de coral, donde la espiral cruza el eje positivo $x$, están igualmente espaciados.`,
            },
            {
              type: 'interactive',
              title: "Espaciar las bobinas",
              prompt: r`Configura $a$ de modo que las bobinas vecinas de $r = a\theta$ estén exactamente **2** unidades separadas.`,
              widget: {
                kind: 'graph', equal: true, xmin: -13, xmax: 13, ymin: -11, ymax: 11, grid: false, axes: false, maxWidth: 460,
                under: ({ plot, s }) => [s('line', { x1: plot.X(0), x2: plot.X(13), y1: plot.Y(0), y2: plot.Y(0), class: 'axis-line', opacity: 0.6 })],
                params: { a: { min: 0.1, max: 0.6, step: 0.01, value: 0.5, label: '$a$', color: 'coral', format: (v) => fix(v, 2) } },
                extra: ({ plot, p, s }) => [s('path', { d: polarPath(plot, (t) => p.a * t, TAU * 5, 800), fill: 'none', stroke: 'var(--teal)', 'stroke-width': 3 }), ...[1, 2, 3, 4, 5].filter((k) => p.a * TAU * k <= 13).map((k) => s('circle', { cx: plot.X(p.a * TAU * k), cy: plot.Y(0), r: 5, class: 'fl-coral' }))],
                readout: (p) => `brecha $2\\pi a = ${fix(TAU * p.a, 2)}$`,
                goal: (p) => Math.abs(TAU * p.a - 2) < 0.04,
                solution: { a: 0.32 },
                hint: r`Necesitas $2\pi a = 2$.`,
              },
              explain: r`$2\pi a = 2$ da $a = \frac{1}{\pi} \approx 0.32$. Los puntos de coral ahora se ubican en $2, 4, 6, 8, 10$ en el eje $x$.`,
            },
            {
              type: 'numeric',
              title: "Un rollo de papel",
              prompt: r`Un rollo de papel de 0,1 mm de espesor se enrolla desde un radio central de 20 mm hasta un radio exterior de 60 mm. Considerando cada vuelta como un círculo de radio promedio, ¿cuánto mide aproximadamente la longitud del papel en metros?`,
              unit: 'm',
              answer: 400 * TAU * 40 / 1000,
              relTol: 0.03,
              wrong: [{ v: 0.4, why: "Esos son los 40 mm de espesor. Cada una de las 400 vueltas tiene una longitud de una circunferencia entera." }, { v: 50, tol: 3, why: r`Eso utiliza el radio del núcleo (20 mm) para cada vuelta. Utilice el radio medio, 40 mm: circunferencia $= 2\pi \times 40$.` }],
              hint: r`Número de vueltas: $\frac{60 - 20}{0.1}$. Circunferencia media: $2\pi \times 40$ mm.`,
              explain: r`Hay vueltas $\frac{40}{0.1} = 400$, cada una de aproximadamente $2\pi \times 40 \approx 251$ mm de largo: $400 \times 251 \approx 100{,}500$ mm, aproximadamente **100 m**. Eso es lo que mide un rollo entero, aunque parezca pequeño. De manera equivalente, el área lateral del papel (largo × espesor) es igual al área del anillo $\pi(60^2 - 20^2)$.`,
            },
            {
              type: 'explain',
              title: "Espirales que crecen",
              body: r`En una **espiral logarítmica** $r = e^{b\theta}$, cada giro **multiplica** la distancia por el mismo factor $e^{2\pi b}$, en lugar de sumar una cantidad fija. Así, las espiras se alejan cada vez más y cada parte de la espiral es una copia a escala de todas las demás.

Esa autosemejanza es la razón por la que los seres en crecimiento forman espirales de troncos: la concha de un nautilo crece aumentando su borde sin cambiar de forma. Las galaxias espirales y las bandas de huracanes también se aproximan a ellas. (El curso Curvas famosas explora esta espiral más a fondo).`,
            },
            {
              type: 'numeric',
              title: "Crecimiento por turno",
              prompt: r`Una espiral logarítmica crece en un factor de 1,5 cada vuelta completa. ¿En qué factor ha crecido su distancia desde el centro después de 4 vueltas?`,
              answer: 1.5 ** 4,
              tol: 0.005,
              wrong: [{ v: 6, why: "Eso suma 1,5 cuatro veces. La espiral del tronco se multiplica: 1,5 × 1,5 × 1,5 × 1,5." }, { v: 3, why: r`Cada turno se multiplica por 1,5: cuatro giros dan $1.5^4$.` }],
              explain: r`$1.5^4 = 5.0625$. En una espiral de Arquímedes la distancia crece **sumando** cada vuelta; en uno logarítmico crece **multiplicando**, como el interés compuesto.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "En el surco",
              prompt: r`Una cara de un disco LP se reproduce durante unos 20 minutos a $33\tfrac13$ revoluciones por minuto. La ranura gira en espiral hacia dentro con un radio de 146 mm a 60 mm. ¿Cuál es el espacio promedio entre vueltas vecinas de la ranura, en mm? (3 decimales).`,
              unit: 'mm',
              answer: 86 / (20 * 100 / 3),
              tol: 0.002,
              wrong: [{ v: 4.3, why: "Eso se divide por los 20 minutos. Dividir por el número de vueltas: 20 × 33⅓." }, { v: 2.58, tol: 0.02, why: "Divide los 86 mm por el número de vueltas, aproximadamente 667, no por 33⅓." }],
              hint: r`Número de vueltas $= 20 \times 33\tfrac13 \approx 667$. Llenan $146 - 60 = 86$ mm.`,
              explain: r`Los giros $20 \times 33\tfrac13 \approx 667$ ocupan 86 mm, por lo que el espacio es de aproximadamente $86 \div 667 \approx 0.129$ mm: aproximadamente el grosor de un cabello humano. Los tornos de corte incluso variaron el espaciado ("tono variable"), apretando los pasajes tranquilos para que quepan más música.`,
            },
          ],
          recap: [
            "Espiral de Arquímedes r = aθ: espiras espaciadas uniformemente, separadas 2πa.",
            "Espiral logarítmica r = e^(bθ): cada vuelta multiplica r por e^(2πb).",
            "Los objetos enrollados (rollos, discos) siguen las espirales de Arquímedes.",
          ],
        },
        {
          id: 'patterns',
          title: "Gráficos polares en acción",
          summary: "Micrófonos y antenas",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "¿De qué manera escucha un micrófono?",
              body: r`El **patrón polar** de un micrófono muestra su sensibilidad al sonido que llega desde cada dirección: la distancia desde el centro en el ángulo $\theta$ es la fuerza con la que capta el sonido desde esa dirección. El micrófono apunta a lo largo de $0°$ (a la derecha). La mayoría de los patrones son mezclas:
$$r = A + (1 - A)\cos\theta$$
Cambia la mezcla $A$ y arrastre la fuente {amber:noise}.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.45, xmax: 1.45, ymin: -1.2, ymax: 1.2, grid: false, axes: false, maxWidth: 440,
                params: {
                  A: { min: 0, max: 1, step: 0.05, value: 0.5, label: '$A$', color: 'violet', format: (v) => `${fix(v, 2)} ${v === 1 ? '(omni)' : v === 0.5 ? "(cardioide)" : v === 0 ? "(figura 8)" : ''}` },
                  ph: { min: 0, max: 355, step: 5, value: 150, slider: false },
                },
                under: (ctx) => polarGrid(ctx, 1, 0.25),
                extra: ({ plot, p, s }) => {
                  const f = (t) => Math.abs(mic(p.A, t));
                  const els = [s('path', { d: polarPath(plot, (t) => Math.abs(mic(p.A, t)), TAU, 360), fill: 'var(--blue-soft)', 'fill-opacity': 0.55, stroke: 'var(--blue)', 'stroke-width': 3 })];
                  const t = p.ph * D;
                  els.push(s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(1.05 * Math.cos(t)), y2: plot.Y(1.05 * Math.sin(t)), stroke: 'var(--amber)', 'stroke-width': 2, 'stroke-dasharray': '5 5' }));
                  els.push(s('circle', { cx: plot.X(f(t) * Math.cos(t)), cy: plot.Y(f(t) * Math.sin(t)), r: 5, class: 'fl-ink' }));
                  els.push(s('rect', { x: plot.X(0) - 9, y: plot.Y(0) - 6, width: 26, height: 12, rx: 6, class: 'fl-ink' }));
                  return els;
                },
                points: [{ x: (p) => 1.05 * Math.cos(p.ph * D), y: (p) => 1.05 * Math.sin(p.ph * D), drag: { fn: (x, y) => ({ ph: ((Math.atan2(y, x) / D) + 360) % 360 }), key: 'ph' }, color: 'amber' }],
                readout: (p) => `Ruido de ${p.ph}°: captado al **${fix(Math.abs(mic(p.A, p.ph * D)) * 100, 0)}%** de su máxima potencia.`,
              },
              after: r`$A = 1$ es **omnidireccional**: igualmente sensible en todos los sentidos. $A = 0.5$ es el **cardioide** (¡en forma de corazón, el gráfico polar de antes!): sensible por delante, sordo por detrás. $A = 0$ es una **figura de ocho**: delante y detrás, pero sorda a los lados. Cuando la fórmula se vuelve negativa (el lóbulo posterior de la figura ocho), el micrófono aún escucha el sonido, solo que con su señal invertida, por lo que la gráfica muestra el tamaño $|r|$. Los ingenieros de sonido eligen patrones para captar a un cantante mientras ignoran a la multitud o a los oradores.`,
            },
            {
              type: 'interactive',
              title: "Sordo por detrás",
              prompt: r`Un altavoz se encuentra **directamente detrás** del micrófono ($\theta = 180°$). Elige $A$ para que el micrófono capte **nada**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.45, xmax: 1.45, ymin: -1.2, ymax: 1.2, grid: false, axes: false, maxWidth: 440,
                params: { A: { min: 0, max: 1, step: 0.05, value: 0.8, label: '$A$', color: 'violet', format: (v) => fix(v, 2) } },
                under: (ctx) => polarGrid(ctx, 1, 0.25, { labels: false }),
                extra: ({ plot, p, s }) => [
                  s('path', { d: polarPath(plot, (t) => Math.abs(mic(p.A, t)), TAU, 360), fill: 'var(--blue-soft)', 'fill-opacity': 0.55, stroke: 'var(--blue)', 'stroke-width': 3 }),
                  s('rect', { x: plot.X(-1.2) - 12, y: plot.Y(0) - 16, width: 24, height: 32, rx: 5, class: 'fl-amber' }),
                  s('rect', { x: plot.X(0) - 9, y: plot.Y(0) - 6, width: 26, height: 12, rx: 6, class: 'fl-ink' }),
                ],
                readout: (p) => `recogida por detrás: $r(180°) = 2A - 1 = ${fix(2 * p.A - 1, 2)}$`,
                goal: (p) => Math.abs(p.A - 0.5) < 1e-9,
                solution: { A: 0.5 },
                hint: r`$\cos 180° = -1$, entonces $r(180°) = A - (1 - A)$.`,
              },
              explain: r`$r(180°) = A - (1 - A) = 2A - 1 = 0$ da $A = \frac12$: el cardioide, $r = \frac12(1 + \cos\theta)$. Es por eso que los micrófonos cardioides son el estándar en el escenario: los parlantes monitores apuntan al intérprete, lo que los coloca detrás del micrófono.`,
            },
            {
              type: 'numeric',
              title: "Desde el lado",
              prompt: r`¿Con qué intensidad capta un micrófono cardioide ($A = 0.5$) el sonido que llega desde el lateral ($\theta = 90°$), como fracción del frontal?`,
              answer: 0.5,
              wrong: [{ v: 0, why: r`El cardioide es cero sólo en $180°$. En $90°$, $\cos\theta = 0$ deja $r = A$.` }, { v: 1, why: r`$r(90°) = 0.5 + 0.5 \times 0 = 0.5$.` }],
              explain: r`$r(90°) = 0.5 + 0.5\cos 90° = 0.5$: la mitad de sensibilidad que el frontal. En unidades de ingeniería de sonido, eso es $20\log_{10} 0.5 \approx -6$ dB.`,
            },
            {
              type: 'interactive',
              title: "Apunta al nulo",
              prompt: r`Dos monitores de escenario se sientan en $\pm 120°$. Elige $A$ para que el **nulo** (recogida cero) del patrón apunte a $120°$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.45, xmax: 1.45, ymin: -1.2, ymax: 1.2, grid: false, axes: false, maxWidth: 440,
                params: { A: { min: 0, max: 0.6, step: 0.01, value: 0.5, label: '$A$', color: 'violet', format: (v) => fix(v, 2) } },
                under: (ctx) => polarGrid(ctx, 1, 0.25, { labels: false }),
                extra: ({ plot, p, s }) => {
                  const els = [s('path', { d: polarPath(plot, (t) => Math.abs(mic(p.A, t)), TAU, 720), fill: 'var(--blue-soft)', 'fill-opacity': 0.55, stroke: 'var(--blue)', 'stroke-width': 3 })];
                  for (const a of [120, 240]) els.push(s('rect', { x: plot.X(1.1 * Math.cos(a * D)) - 10, y: plot.Y(1.1 * Math.sin(a * D)) - 10, width: 20, height: 20, rx: 4, class: 'fl-amber' }));
                  const c = -p.A / (1 - p.A);
                  if (c >= -1) for (const sg of [1, -1]) { const t = sg * Math.acos(c); els.push(s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(1.2 * Math.cos(t)), y2: plot.Y(1.2 * Math.sin(t)), stroke: 'var(--coral)', 'stroke-width': 2, 'stroke-dasharray': '4 5' })); }
                  els.push(s('rect', { x: plot.X(0) - 9, y: plot.Y(0) - 6, width: 26, height: 12, rx: 6, class: 'fl-ink' }));
                  return els;
                },
                readout: (p) => { const c = -p.A / (1 - p.A); return c >= -1 ? `nulos (coral) en **±${fix(Math.acos(c) / D, 1)}°**` : "no nulo"; },
                goal: (p) => Math.abs(Math.acos(-p.A / (1 - p.A)) / D - 120) < 1.5,
                solution: { A: 0.33 },
                hint: r`Un nulo es donde $A + (1 - A)\cos\theta = 0$. En $120°$, $\cos\theta = -\frac12$.`,
              },
              explain: r`$A + (1 - A)(-\frac12) = 0$ da $A = \frac13$. Los patrones entre el cardioide y la figura del ocho (el **supercardioide** y el **hipercardioide**) tienen dos nulos inclinados hacia atrás, que es exactamente donde los ingenieros colocan los monitores.`,
            },
            {
              type: 'mcq',
              title: "Antenas también",
              prompt: r`Una antena de radio vertical simple irradia en un patrón como $r = \sin\theta$, donde $\theta$ se mide desde el propio eje (vertical) de la antena. ¿A dónde envía casi ninguna señal?`,
              choices: [
                { t: "Hacia arriba y hacia abajo, a lo largo de la antena.", ok: true },
                { t: "Horizontalmente, hacia el horizonte.", why: r`En $\theta = 90°$ (horizontal), $\sin\theta = 1$: la dirección más fuerte.` },
                { t: "Por igual en todas direcciones", why: r`$\sin\theta$ cambia con la dirección: es una figura de ocho (en 3D, un donut).` },
              ],
              explain: r`$\sin 0° = \sin 180° = 0$: nada en el eje y máximo en el horizonte. En 3D, el patrón es un donut alrededor de la antena, lo cual es perfecto para torres de transmisión: la señal llega a los oyentes de todo el mundo, sin desperdiciarse en el cielo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "La mitad del poder",
              prompt: r`Un micrófono en forma de ocho tiene el patrón $r = |\cos\theta|$. ¿En qué ángulo desde el frente (entre $0°$ y $90°$) su sensibilidad cae a $\frac{1}{\sqrt2} \approx 0.707$ (el punto "-3 dB", la mitad de la potencia)?`,
              unit: '°',
              answer: 45,
              wrong: [{ v: 60, why: r`$\cos 60° = 0.5$: ese es el punto −6 dB. Quieres $\cos\theta = 0.707$.` }, { v: 30, why: r`$\cos 30° \approx 0.87$, todavía por encima de 0,707.` }],
              explain: r`$\cos\theta = \frac{1}{\sqrt2}$ en $\theta = 45°$. Los ingenieros citan el **ancho del haz** de un patrón como el ángulo entre sus puntos de −3 dB: aquí $90°$ para el lóbulo frontal. Los haces estrechos (antenas parabólicas, micrófonos tipo escopeta) seleccionan una dirección e ignoran el resto.`,
            },
          ],
          recap: [
            "Un patrón polar traza la sensibilidad en función de la dirección.",
            "r = A + (1 − A) cos θ: omni (1), cardioide (½), figura de ocho (0).",
            "Punto nulo donde r = 0; los puntos de -3 dB establecen el ancho del haz.",
          ],
        },
      ],
    },
  ],
};
