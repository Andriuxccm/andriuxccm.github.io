import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
// live readouts keep a fixed d decimals, so they never change length (DESIGN.md, Live numbers)
const f2 = (v, d = 2) => fix(v, d);
const PLANE = { kind: 'graph', equal: true, xmin: -5, xmax: 5, ymin: -4, ymax: 4, grid: 1, axes: { xlabel: 'x', ylabel: 'y' } };
const vec = (plot, arrow, x0, y0, x1, y1, color, w = 4) => arrow(plot.X(x0), plot.Y(y0), plot.X(x1), plot.Y(y1), { color: `var(--${color})`, width: w, head: 14 });

const D2R = Math.PI / 180;
// two ships: A starts at (0,0) with velocity (3,1); B at (10,0) with velocity (−1,2) (km, km/h)
const shipA = (t) => [3 * t, t], shipB = (t) => [10 - t, 2 * t];
const shipDist = (t) => Math.hypot(shipB(t)[0] - shipA(t)[0], shipB(t)[1] - shipA(t)[1]);
const T_MIN = 80 / 34;

export default {
  id: 'vectors',
  subject: 'math',
  title: "Vectores y matrices",
  level: "Intermedio",
  cover: 'vectors',
  tagline: "Flechas que puedes sumar, estirar y multiplicar, y las matrices que las mueven.",
  description: r`Los vectores describen cualquier cosa que tenga un tamaño y una dirección: fuerzas, velocidades, desplazamientos. Aprenda a sumarlos de punta a cola, mida ángulos con el producto escalar, vea las matrices como máquinas que transforman todo el plano, calcule áreas y pares con el producto vectorial y rastree barcos en movimiento con líneas vectoriales.`,
  prereq: "Trigonometría",
  chapters: [
    {
      title: "Vectores",
      summary: "Tamaño, dirección, componentes y adición.",
      lessons: [
        {
          id: 'arrows',
          title: "Flechas con dirección",
          summary: "Componentes y magnitud",
          icon: 'right',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "No hay suficiente información",
              body: r`Un amigo dice: "Camina 5 km desde aquí y llegarás al lago".`,
              prompt: "¿Qué falta?",
              cols: 2,
              choices: [
                { t: "la direccion", ok: true },
                { t: "las unidades", why: "Dieron las unidades (km). ¿Qué más necesitas para encontrar el lago?" },
                { t: "El tiempo que lleva", why: "El tiempo no te dice dónde está el lago." },
              ],
              explain: r`"5 km" podrían llevar a cualquier lugar en un círculo a tu alrededor. Para encontrar el lago necesitas un **tamaño** (5 km) y una **dirección**. Una cantidad con ambos es un **vector**. Una cantidad que solo tiene tamaño, como la temperatura o la masa, es un **escalar**.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Componentes",
              body: r`Arrastra la punta del vector. Se describe por sus **componentes**: hasta dónde llega en $x$ y hasta dónde llega en $y$. Lo escribimos como
$$\vec v = \begin{pmatrix} v_x \\ v_y \end{pmatrix}$$`,
              widget: {
                ...PLANE,
                params: { x: { min: -4.5, max: 4.5, step: 0.5, value: 3, slider: false }, y: { min: -3.5, max: 3.5, step: 0.5, value: 2, slider: false } },
                points: [{ x: (p) => p.x, y: (p) => p.y, drag: { x: 'x', y: 'y' }, color: 'blue', r: 8 }],
                extra: ({ plot, p, s, arrow }) => [
                  s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(p.x), y2: plot.Y(0), stroke: 'var(--teal)', 'stroke-width': 3, 'stroke-dasharray': '6 4' }),
                  s('line', { x1: plot.X(p.x), y1: plot.Y(0), x2: plot.X(p.x), y2: plot.Y(p.y), stroke: 'var(--coral)', 'stroke-width': 3, 'stroke-dasharray': '6 4' }),
                  vec(plot, arrow, 0, 0, p.x, p.y, 'blue'),
                ],
                readout: (p) => r`$\vec v = \begin{pmatrix} \teal{${f2(p.x, 1)}} \\ \coral{${f2(p.y, 1)}} \end{pmatrix}, \quad |\vec v| = \sqrt{${f2(p.x, 1)}^2 + ${f2(p.y, 1)}^2} = ${f2(Math.hypot(p.x, p.y))}$`,
              },
              after: r`La longitud, o **magnitud**, proviene de Pitágoras: $|\vec v| = \sqrt{v_x^2 + v_y^2}$.`,
            },
            {
              type: 'numeric',
              title: "Magnitud",
              prompt: r`¿Cuál es la magnitud de $\vec v = \begin{pmatrix} 6 \\ -8 \end{pmatrix}$?`,
              answer: 10,
              wrong: [
                { v: -2, why: r`La magnitud es una longitud, por lo que nunca es negativa. Utilice $\sqrt{6^2 + (-8)^2}$.` },
                { v: 14, why: r`Eleva los componentes al cuadrado, suma y luego saca la raíz cuadrada: $\sqrt{36 + 64}$.` },
              ],
              explain: r`$|\vec v| = \sqrt{36 + 64} = \sqrt{100} = 10$. Al elevar al cuadrado se elimina el signo menos.`,
            },
            {
              type: 'numeric',
              title: "Del ángulo a los componentes",
              body: r`Un vector de longitud 10 puntos a 30° por encima del eje $x$. Sus componentes son $(10\cos 30°, 10\sin 30°)$.`,
              prompt: "¿Cuál es su componente y?",
              answer: 5,
              wrong: [{ v: 8.66, tol: 0.01, why: r`Ese es el componente $x$, $10\cos 30°$. El componente $y$ utiliza $\sin$.` }],
              explain: r`$v_y = 10\sin 30° = 10 \times 0.5 = 5$ y $v_x = 10\cos 30° \approx 8.66$.`,
            },
            {
              type: 'numeric',
              title: "¿De qué manera?",
              prompt: r`¿Qué ángulo forma el vector $(1, \sqrt3)$ con el eje positivo $x$, en grados?`,
              unit: '°',
              answer: 60,
              explain: r`$\tan\theta = \frac{\sqrt3}{1}$, entonces $\theta = 60°$. Su longitud es $\sqrt{1 + 3} = 2$.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Mismo vector?",
              body: r`El vector A va de $(0, 0)$ a $(2, 3)$. El vector B va de $(4, 1)$ a $(6, 4)$.`,
              prompt: "¿Son el mismo vector?",
              choices: [
                { t: "Sí: misma longitud y dirección", ok: true },
                { t: "No: empiezan en puntos diferentes.", why: r`Un vector es solo un tamaño y una dirección. Dónde dibujes no importa. Ambos mueven $+2$ en $x$ y $+3$ en $y$.` },
              ],
              explain: r`Ambos son $\begin{pmatrix} 2 \\ 3 \end{pmatrix}$. Un vector describe un **desplazamiento**, no una ubicación, por lo que puedes deslizarlo a cualquier lugar sin cambiarlo.`,
            },
          ],
          recap: [
            "Los vectores tienen un tamaño y una dirección. Los escalares sólo tienen tamaño.",
            r`Componentes: $\vec v = (v_x, v_y)$. Magnitud: $|\vec v| = \sqrt{v_x^2 + v_y^2}$.`,
            r`A partir de una longitud $L$ y un ángulo $\theta$: $(L\cos\theta, L\sin\theta)$.`,
          ],
        },
        {
          id: 'adding',
          title: "Suma de vectores",
          summary: "Punta a cola",
          icon: 'layers',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Dos paseos",
              body: r`Caminas 3 km al este y luego 4 km al norte.`,
              prompt: "¿Qué tan lejos estás de donde empezaste?",
              unit: 'km',
              answer: 5,
              wrong: [{ v: 7, why: "Esa es la distancia recorrida. La distancia en línea recta es más corta." }],
              explain: r`Los dos recorridos son los vectores $(3, 0)$ y $(0, 4)$. Su cilindrada total es $(3, 4)$, que tiene una longitud $\sqrt{9 + 16} = 5$ km.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Punta a cola",
              body: r`Para agregar $\blue{\vec a} + \coral{\vec b}$, coloque la cola de $\vec b$ en la punta de $\vec a$. La suma $\violet{\vec a + \vec b}$ va desde el principio hasta el final. Arrastra ambas puntas.`,
              widget: {
                ...PLANE,
                params: {
                  ax: { min: -4.5, max: 4.5, step: 0.5, value: 3, slider: false }, ay: { min: -3.5, max: 3.5, step: 0.5, value: 1, slider: false },
                  bx: { min: -4.5, max: 4.5, step: 0.5, value: -1, slider: false }, by: { min: -3.5, max: 3.5, step: 0.5, value: 2, slider: false },
                },
                points: [
                  { x: (p) => p.ax, y: (p) => p.ay, drag: { x: 'ax', y: 'ay' }, color: 'blue', r: 7 },
                  { x: (p) => p.ax + p.bx, y: (p) => p.ay + p.by, drag: { fn: (x, y, p) => ({ bx: x - p.ax, by: y - p.ay }), key: 'bx' }, color: 'coral', r: 7 },
                ],
                extra: ({ plot, p, s, arrow }) => [
                  vec(plot, arrow, 0, 0, p.ax + p.bx, p.ay + p.by, 'violet', 5),
                  vec(plot, arrow, 0, 0, p.ax, p.ay, 'blue'),
                  vec(plot, arrow, p.ax, p.ay, p.ax + p.bx, p.ay + p.by, 'coral'),
                ],
                readout: (p) => r`$\blue{(${f2(p.ax, 1)}, ${f2(p.ay, 1)})} + \coral{(${f2(p.bx, 1)}, ${f2(p.by, 1)})} = \violet{(${f2(p.ax + p.bx, 1)}, ${f2(p.ay + p.by, 1)})}$`,
              },
              after: r`En componentes, simplemente agrega piezas coincidentes: $(a_x + b_x,\; a_y + b_y)$.`,
            },
            {
              type: 'numeric',
              title: "Agregar componentes",
              prompt: r`$(2, -1) + (-5, 4) = (x, y)$. ¿Qué es $y$?`,
              lhs: r`$y =$`,
              answer: 3,
              wrong: [{ v: -5, why: r`Añade los componentes $y$: $-1 + 4$.` }, { v: -3, why: r`Ese es el componente $x$, $2 + (-5)$.` }],
              explain: r`$(2 + (-5),\; -1 + 4) = (-3, 3)$.`,
            },
            {
              type: 'numeric',
              title: "Cruzando un río",
              body: r`Un barco cruza un río a 4 m/s con respecto al agua. La corriente fluye aguas abajo a 3 m/s.`,
              widget: {
                kind: 'figure', h: 250, label: "Un barco cruza a 4 m/s mientras la corriente lo lleva río abajo a 3 m/s", maxWidth: 480,
                draw: () => {
                  const k = 40, S = [200, 215], A = [200, 215 - 4 * k], B = [200 + 3 * k, 215 - 4 * k];
                  return [Dw.box(60, 40, 480, 190, 'blue', { soft: true, rx: 0 }), Dw.seg([60, 40], [540, 40], { width: 3 }), Dw.seg([60, 230], [540, 230], { width: 3 }),
                    Dw.pointer(S[0], S[1], A[0], A[1] + 2, 'ink', 4), Dw.pointer(A[0], A[1], B[0] - 2, B[1], 'teal', 4), Dw.pointer(S[0], S[1], B[0], B[1] + 3, 'coral', 3), Dw.rightAngle(A, S, B, 12),
                    Dw.label(190, 140, "barco: 4 m/s", { size: 14, anchor: 'end' }), Dw.label(B[0] + 10, B[1] + 18, "corriente: 3 m/s", { size: 14, anchor: 'start', color: 'teal' }), Dw.label(268, 160, "¿real: ?", { size: 14, anchor: 'start', color: 'coral' })];
                },
              },
              prompt: "¿Cuál es la velocidad real del barco en relación con la orilla del río?",
              unit: 'm/s',
              answer: 5,
              wrong: [
                { v: 7, why: "Las velocidades están en ángulos rectos, por lo que no puedes simplemente sumar sus tamaños." },
                { v: 1, why: "La corriente empuja hacia los lados. No se opone directamente al barco." },
              ],
              explain: r`Las velocidades se suman como vectores: $(0, 4) + (3, 0) = (3, 4)$, con magnitud 5 m/s. El barco se desplaza río abajo al cruzar.`,
            },
            {
              type: 'interactive',
              title: "Equilibra las fuerzas",
              body: r`Dos cuerdas tiran de un anillo con fuerzas $\blue{(3, 1)}$ y $\teal{(-1, 2)}$. Arrastra la tercera fuerza $\coral{\vec F}$ para que el anillo esté en **equilibrio**: las tres fuerzas deben sumar cero.`,
              widget: {
                ...PLANE,
                params: { fx: { min: -4.5, max: 4.5, step: 0.5, value: 1, slider: false }, fy: { min: -3.5, max: 3.5, step: 0.5, value: -1, slider: false } },
                points: [{ x: (p) => p.fx, y: (p) => p.fy, drag: { x: 'fx', y: 'fy' }, color: 'coral', r: 7 }],
                extra: ({ plot, p, s, arrow }) => [
                  vec(plot, arrow, 0, 0, 3, 1, 'blue'),
                  vec(plot, arrow, 0, 0, -1, 2, 'teal'),
                  vec(plot, arrow, 0, 0, p.fx, p.fy, 'coral'),
                  s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 7, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3 }),
                ],
                readout: (p) => r`total $= (${f2(2 + p.fx, 1)}, ${f2(3 + p.fy, 1)})$`,
                goal: (p) => p.fx === -2 && p.fy === -3,
                hint: r`Las dos primeras fuerzas se suman a $(2, 3)$. ¿Qué cancela eso?`,
                solution: { fx: -2, fy: -3 },
              },
              explain: r`$(3, 1) + (-1, 2) = (2, 3)$, por lo que la fuerza de equilibrio es $\vec F = (-2, -3)$: del mismo tamaño que la suma, apuntando en dirección opuesta. Los ingenieros equilibran fuerzas como ésta en cada puente y edificio.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Rumbo del piloto",
              body: r`Un avión vuela a 200 km/h con respecto al aire. Un viento sopla de oeste a este a 50 km/h. El piloto quiere viajar hacia el norte, por lo que apunta el avión ligeramente al oeste del norte.`,
              widget: {
                kind: 'figure', h: 260, label: "Un avión que apunta al oeste del norte de modo que, con un viento de oeste a este, viaja hacia el norte", maxWidth: 520,
                draw: () => {
                  const k = 1, S = [300, 235], wind = 50 * k, air = 200 * k, north = Math.sqrt(air ** 2 - wind ** 2);
                  const P = [S[0] - wind, S[1] - north], G = [S[0], S[1] - north];
                  return [Dw.pointer(S[0], S[1], P[0] + 1, P[1] + 3, 'blue', 4), Dw.pointer(P[0], P[1], G[0] - 3, G[1], 'teal', 4), Dw.pointer(S[0], S[1], G[0], G[1] + 3, 'coral', 3),
                    Dw.label(P[0] - 14, (S[1] + P[1]) / 2, "velocidad del aire 200 km/h", { size: 14, anchor: 'end', color: 'blue' }), Dw.label(G[0] + 10, G[1] + 5, "viento: 50 km/h este", { size: 14, anchor: 'start', color: 'teal' }),
                    Dw.label(S[0] + 10, (S[1] + G[1]) / 2, "¿velocidad de avance hacia el norte: ?", { size: 14, anchor: 'start', color: 'coral' }), Dw.rightAngle(G, S, P, 12)];
                },
              },
              prompt: "¿Cuál es la velocidad real del avión hacia el norte, en relación con el suelo? (Dé un decimal).",
              unit: "kilómetros por hora",
              answer: Math.sqrt(200 ** 2 - 50 ** 2),
              tol: 0.5,
              wrong: [{ v: 200, why: r`Parte de la velocidad del avión se utiliza para cancelar el viento, por lo que su velocidad hacia el norte es inferior a 200.` }, { v: Math.sqrt(200 ** 2 + 50 ** 2), tol: 0.5, why: r`El viento se cancela, no se suma. La velocidad hacia el norte es $\sqrt{200^2 - 50^2}$.` }],
              hint: "Para terminar yendo hacia el norte, el avión debe apuntar parcialmente al oeste, de modo que 50 km/h de su propia velocidad anulen el viento. Sus 200 km/h es la hipotenusa de un triángulo rectángulo con un cateto de 50. Calcula el otro cateto.",
              explain: r`La velocidad del aire del avión debe tener una componente este-oeste de $-50$ para cancelar el viento. Su componente norte es entonces $\sqrt{200^2 - 50^2} = \sqrt{37{,}500} \approx 193.6$ km/h.`,
            },
          ],
          recap: [
            "Añade vectores de punta a cola o agregue sus componentes.",
            "Los vectores perpendiculares se combinan por Pitágoras.",
            "Las fuerzas en equilibrio se suman al vector cero.",
          ],
        },
      ],
    },
    {
      title: "Productos y matrices",
      summary: "Escalado, productos escalares y transformaciones.",
      lessons: [
        {
          id: 'dot-product',
          title: "El producto escalar",
          summary: "Medir ángulos con aritmética.",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Escalando primero",
              body: r`Multiplicar un vector por un número $k$ lo estira en $k$. Un $k$ negativo también le da la vuelta.`,
              widget: {
                ...PLANE,
                params: { k: { min: -2, max: 2, step: 0.25, value: 1.5, label: '$k$', color: 'violet' } },
                extra: ({ plot, p, arrow }) => [vec(plot, arrow, 0, 0, 2 * p.k, 1 * p.k, 'violet', 5), vec(plot, arrow, 0, 0, 2, 1, 'blue', 3)],
                readout: (p) => r`$${f2(p.k)} \times \blue{(2, 1)} = \violet{(${f2(2 * p.k, 1)}, ${f2(p.k)})}$`,
              },
            },
            {
              type: 'explain',
              title: "El producto escalar",
              body: r`El **producto escalar** de dos vectores es un solo número:
$$\vec a \cdot \vec b = a_x b_x + a_y b_y$$
Sorprendentemente, es igual
$$\vec a \cdot \vec b = |\vec a|\,|\vec b|\cos\theta$$
donde $\theta$ es el ángulo entre los vectores (esto se deriva de la ley de los cosenos). Entonces, el producto escalar mide cuánto dos vectores **apuntan en la misma dirección**.`,
              widget: {
                ...PLANE,
                params: { t: { min: 0, max: 360, step: 5, value: 60, slider: false } },
                points: [{ x: (p) => 3 * Math.cos((p.t * Math.PI) / 180), y: (p) => 3 * Math.sin((p.t * Math.PI) / 180), drag: { key: 't', fn: (x, y) => { let a = (Math.atan2(y, x) * 180) / Math.PI; if (a < 0) a += 360; return { t: a }; } }, color: 'coral', r: 7 }],
                extra: ({ plot, p, arrow }) => [vec(plot, arrow, 0, 0, 3, 0, 'blue'), vec(plot, arrow, 0, 0, 3 * Math.cos((p.t * Math.PI) / 180), 3 * Math.sin((p.t * Math.PI) / 180), 'coral')],
                readout: (p) => {
                  const c = Math.cos((p.t * Math.PI) / 180);
                  const ang = p.t > 180 ? 360 - p.t : p.t;
                  return r`ángulo $= ${Math.round(ang)}°$, $\quad \vec a \cdot \vec b = 3 \times 3 \times \cos(${Math.round(ang)}°) = ${f2(9 * c)}$`;
                },
              },
              after: r`Misma dirección: el mayor valor positivo. Perpendicular: **cero**. Direcciones opuestas: negativas.`,
            },
            {
              type: 'numeric',
              title: "Calcular",
              prompt: r`¿Qué es $(3, 4) \cdot (2, -1)$?`,
              answer: 2,
              wrong: [{ v: 10, why: r`Multiplicar componentes coincidentes: $3 \times 2 + 4 \times (-1)$.` }, { v: 14, why: r`Mira la señal: $4 \times (-1) = -4$.` }],
              explain: r`$3 \times 2 + 4 \times (-1) = 6 - 4 = 2$.`,
            },
            {
              type: 'mcq',
              title: "¿Perpendicular?",
              prompt: r`¿Qué vector es perpendicular a $(2, 3)$?`,
              cols: 2,
              choices: [
                { t: r`$(3, -2)$`, ok: true },
                { t: r`$(2, -3)$`, why: r`$(2, 3)\cdot(2, -3) = 4 - 9 = -5 \ne 0$.` },
                { t: r`$(-2, -3)$`, why: "Esto apunta exactamente al lado opuesto, a 180°." },
                { t: r`$(3, 2)$`, why: r`$(2,3)\cdot(3,2) = 12$, que es positivo: menos de 90° de separación.` },
              ],
              explain: r`$(2, 3)\cdot(3, -2) = 6 - 6 = 0$, y un producto escalar cero significa perpendicular. Truco: intercambia los componentes y niega uno.`,
            },
            {
              type: 'numeric',
              title: "Encuentra el ángulo",
              prompt: r`¿Cuál es el ángulo entre $(1, 0)$ y $(1, 1)$?`,
              unit: '°',
              answer: 45,
              wrong: [{ v: 90, why: r`El producto escalar es 1, no 0, por lo que no son perpendiculares.` }],
              explain: r`$\cos\theta = \frac{\vec a \cdot \vec b}{|\vec a||\vec b|} = \frac{1}{1 \times \sqrt2} = \frac{1}{\sqrt2}$, entonces $\theta = 45°$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Trabajar como un producto escalar",
              body: r`En física, el trabajo es el producto escalar de la fuerza y el desplazamiento: $W = \vec F \cdot \vec d$.`,
              prompt: r`Una fuerza $\vec F = (10, 5)$ N mueve una caja a través de $\vec d = (3, -2)$ m. ¿Cuánto trabajo se hace?`,
              unit: 'J',
              answer: 20,
              wrong: [{ v: 40, why: r`$10 \times 3 + 5 \times (-2) = 30 - 10$.` }],
              explain: r`$W = 10 \times 3 + 5 \times (-2) = 30 - 10 = 20$ J. Sólo funciona la parte de la fuerza a lo largo del movimiento, y el producto escalar selecciona exactamente esa parte.`,
            },
          ],
          recap: [
            r`$\vec a \cdot \vec b = a_xb_x + a_yb_y = |\vec a||\vec b|\cos\theta$.`,
            "Un producto escalar cero significa que los vectores son perpendiculares.",
            r`Ángulo entre vectores: $\cos\theta = \frac{\vec a\cdot\vec b}{|\vec a||\vec b|}$.`,
          ],
        },
        {
          id: 'matrices',
          title: "Matrices como máquinas",
          summary: "Transformando todo el avión",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "¿A dónde van las flechas?",
              body: r`Una **matriz** $2 \times 2$ transforma cada vector en el plano. Sus columnas te indican dónde aterrizan las dos flechas básicas: $\blue{\hat\imath} = (1, 0)$ y $\coral{\hat\jmath} = (0, 1)$. El cuadrado unitario sigue el camino. Prueba los controles deslizantes.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.5, xmax: 3.5, ymin: -3, ymax: 3, grid: 1, axes: false, maxWidth: 520,
                params: {
                  a: { min: -2, max: 2, step: 0.5, value: 1, label: '$a$', color: 'blue' }, c: { min: -2, max: 2, step: 0.5, value: 0, label: '$c$', color: 'blue' },
                  b: { min: -2, max: 2, step: 0.5, value: 0.5, label: '$b$', color: 'coral' }, d: { min: -2, max: 2, step: 0.5, value: 1, label: '$d$', color: 'coral' },
                },
                extra: ({ plot, p, s, arrow }) => {
                  const T = (x, y) => [p.a * x + p.b * y, p.c * x + p.d * y];
                  const sq = [T(0, 0), T(1, 0), T(1, 1), T(0, 1)];
                  const els = [];
                  for (let k = -4; k <= 4; k++) {
                    const A1 = T(k, -4), A2 = T(k, 4), B1 = T(-4, k), B2 = T(4, k);
                    els.push(s('line', { x1: plot.X(A1[0]), y1: plot.Y(A1[1]), x2: plot.X(A2[0]), y2: plot.Y(A2[1]), stroke: 'var(--violet)', 'stroke-width': 1, opacity: 0.35 }));
                    els.push(s('line', { x1: plot.X(B1[0]), y1: plot.Y(B1[1]), x2: plot.X(B2[0]), y2: plot.Y(B2[1]), stroke: 'var(--violet)', 'stroke-width': 1, opacity: 0.35 }));
                  }
                  els.push(s('path', { d: sq.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x)} ${plot.Y(y)}`).join('') + 'Z', class: 'fl-amber', opacity: 0.35, stroke: 'var(--amber)', 'stroke-width': 2 }));
                  els.push(vec(plot, arrow, 0, 0, p.a, p.c, 'blue'), vec(plot, arrow, 0, 0, p.b, p.d, 'coral'));
                  return els;
                },
                readout: (p) => r`$\begin{pmatrix} \blue{${f2(p.a, 1)}} & \coral{${f2(p.b, 1)}} \\ \blue{${f2(p.c, 1)}} & \coral{${f2(p.d, 1)}} \end{pmatrix}$, $\quad$ área del cuadrado $= ${f2(Math.abs(p.a * p.d - p.b * p.c))}$`,
              },
              after: "Las líneas de la cuadrícula permanecen rectas, paralelas y espaciadas uniformemente: eso es lo que hace que una transformación sea lineal.",
            },
            {
              type: 'explain',
              title: "Multiplicando un vector",
              body: r`Para transformar un vector, combine las columnas:
$$\begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = x\begin{pmatrix} a \\ c \end{pmatrix} + y\begin{pmatrix} b \\ d \end{pmatrix} = \begin{pmatrix} ax + by \\ cx + dy \end{pmatrix}$$
"$x$ avanza donde fue $\hat\imath$, además $y$ avanza donde fue $\hat\jmath$".`,
            },
            {
              type: 'numeric',
              title: "Transformar un vector",
              prompt: r`¿Qué es $\begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}\begin{pmatrix} 1 \\ 2 \end{pmatrix}$? Ingrese la entrada superior.`,
              answer: 4,
              wrong: [{ v: 2, why: r`Entrada superior: $2 \times 1 + 1 \times 2$.` }, { v: 6, why: r`Esa es la entrada inferior, $0 \times 1 + 3 \times 2$.` }],
              explain: r`$\begin{pmatrix} 2(1) + 1(2) \\ 0(1) + 3(2) \end{pmatrix} = \begin{pmatrix} 4 \\ 6 \end{pmatrix}$.`,
            },
            {
              type: 'mcq',
              title: "Rotación",
              prompt: r`¿Qué matriz gira cada vector 90° en sentido antihorario?`,
              cols: 2,
              choices: [
                { t: r`$\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$`, ok: true },
                { t: r`$\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$`, why: r`Esto envía $\hat\imath = (1,0)$ a $(0, -1)$, apuntando hacia abajo. Eso es en el sentido de las agujas del reloj.` },
                { t: r`$\begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix}$`, why: "Esto hace que todo gire 180°." },
                { t: r`$\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$`, why: "Eso intercambia xey: una reflexión en la línea y = x, no una rotación." },
              ],
              explain: r`Al girar 90° en sentido antihorario, se envía $\hat\imath = (1, 0)$ a $(0, 1)$ (primera columna) y $\hat\jmath = (0, 1)$ a $(-1, 0)$ (segunda columna).`,
            },
            { /*anim:vectors*/
              type: 'explain',
              kicker: "Explora",
              title: "Toda la grilla se mueve",
              body: r`Una matriz mueve **todos** los puntos del plano a la vez. Observa cómo se transforma toda la cuadrícula, con la primera columna {coral:} (donde aterriza $(1, 0)$) y la segunda columna {blue:} (donde aterriza $(0, 1)$), y el cuadrado {amber:unit} que llevan consigo.`,
              widget: {
                kind: 'graph', equal: true, xmin: -4, xmax: 4, ymin: -3, ymax: 3, grid: false, axes: false, maxWidth: 520, clipExtra: true,
                animate: { param: 't', speed: 0.45, max: 15, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const Ms = [[[2, 0], [0, 1]], [[1, 1], [0, 1]], [[0, -1], [1, 0]], [[2, 1], [1, 2]], [[1, 2], [2, 1]]];
                  const k = Math.floor(p.t / 3) % 5, ph = p.t % 3, u = ph < 1.2 ? ph / 1.2 : ph < 2.2 ? 1 : Math.max(0, 1 - (ph - 2.2) / 0.8), e = u * u * (3 - 2 * u);
                  const M = Ms[k], q = (e * Math.PI) / 2;
                  // blend from the identity to M (the quarter turn turns smoothly instead)
                  const A = k === 2 ? [[Math.cos(q), -Math.sin(q)], [Math.sin(q), Math.cos(q)]] : [[1 + (M[0][0] - 1) * e, M[0][1] * e], [M[1][0] * e, 1 + (M[1][1] - 1) * e]];
                  const T = ([x, y]) => [plot.X(A[0][0] * x + A[0][1] * y), plot.Y(A[1][0] * x + A[1][1] * y)];
                  const L = (a, b, o) => { const [x1, y1] = T(a), [x2, y2] = T(b); return s('line', { x1, y1, x2, y2, ...o }); };
                  const els = [];
                  els.push(s('path', { d: [[0, 0], [1, 0], [1, 1], [0, 1]].map((q, i) => `${i ? 'L' : 'M'}${T(q).map((v) => v.toFixed(1)).join(' ')}`).join('') + 'Z', class: 'fl-amber', opacity: 0.45 }));
                  for (let i = -8; i <= 8; i++) {
                    els.push(L([i, -8], [i, 8], { stroke: i ? 'var(--ink-3)' : 'var(--ink)', 'stroke-width': i ? 1 : 2, opacity: i ? 0.45 : 0.8 }));
                    els.push(L([-8, i], [8, i], { stroke: i ? 'var(--ink-3)' : 'var(--ink)', 'stroke-width': i ? 1 : 2, opacity: i ? 0.45 : 0.8 }));
                  }
                  els.push(L([0, 0], [1, 0], { stroke: 'var(--coral)', 'stroke-width': 5, 'stroke-linecap': 'round' }), L([0, 0], [0, 1], { stroke: 'var(--blue)', 'stroke-width': 5, 'stroke-linecap': 'round' }));
                  return els;
                },
                readout: (p) => {
                  const Ms = [[[2, 0], [0, 1]], [[1, 1], [0, 1]], [[0, -1], [1, 0]], [[2, 1], [1, 2]], [[1, 2], [2, 1]]], names = ["un tramo", "una cizalla", "un cuarto de vuelta", "un tramo a lo largo de las diagonales", "un estiramiento con un tirón"];
                  const k = Math.floor(p.t / 3) % 5, M = Ms[k], det = M[0][0] * M[1][1] - M[0][1] * M[1][0];
                  return r`$\begin{pmatrix} ${M[0][0]} & ${M[0][1]} \\ ${M[1][0]} & ${M[1][1]} \end{pmatrix}$: ${names[k]} · el área del cuadrado unitario se convierte en **${fix(Math.abs(det), 0)}**${det < 0 ? " (y está volteado)" : ''}`;
                },
              },
              after: r`Las líneas de la cuadrícula permanecen rectas, paralelas y espaciadas uniformemente, y el origen permanece fijo: eso es lo que hace que una transformación sea **lineal**. Así que todo se decide según dónde caen las dos flechas de base, que es exactamente lo que registran las columnas de la matriz. Observa también el cuadrado ámbar: el área de cada forma se multiplica por el mismo factor, y ese factor (con un signo para volteos) es el **determinante**.`,
            },
            {
              type: 'explain',
              title: "El determinante",
              body: r`El **determinante** mide cuánto área de escala de transformación:
$$\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc$$
Un determinante de 3 hace que cada figura sea 3 veces más grande. Un determinante de 0 aplasta el plano sobre una línea. Un determinante negativo también invierte el avión, como un espejo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Escala de área",
              prompt: r`$\begin{pmatrix} 3 & 1 \\ 2 & 4 \end{pmatrix}$ transforma una forma del área 5. ¿Cuál es su nueva área?`,
              answer: 50,
              wrong: [
                { v: 10, why: r`$\det = 3 \times 4 - 1 \times 2 = 10$. Ese es el factor de escala. Multiplica por el área original, 5.` },
                { v: 70, why: r`$\det = ad - bc = 12 - 2 = 10$, no $12 + 2$.` },
              ],
              explain: r`$\det = 3 \cdot 4 - 1 \cdot 2 = 10$, por lo que cada área se multiplica por 10: $5 \times 10 = 50$.`,
            },
          ],
          recap: [
            "Las columnas de una matriz muestran dónde aterrizan los vectores base. Las líneas de la cuadrícula permanecen rectas y paralelas.",
            r`$\begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} ax+by \\ cx+dy \end{pmatrix}$.`,
            r`El determinante $ad - bc$ es el factor de escala de área. Si es 0, el avión está aplastado.`,
          ],
        },
      ],
    },
    {
      title: "Más herramientas vectoriales",
      summary: "Productos cruzados y líneas.",
      lessons: [
        {
          id: 'cross',
          title: "Producto vectorial y momento de una fuerza",
          summary: "Áreas, perpendiculares y fuerzas de giro.",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Área de dos vectores",
              body: r`Dos vectores $\mathbf a$ y $\mathbf b$ abarcan un paralelogramo. Su base es $|\mathbf a|$ y su altura es $|\mathbf b|\sin\theta$, entonces
$$\text{área} = |\mathbf a||\mathbf b|\sin\theta = |a_x b_y - a_y b_x|$$
La segunda forma es el **determinante** de la matriz con las columnas $\mathbf a$ y $\mathbf b$, el mismo factor de escala de área que se encuentra con las matrices.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Establecer el área",
              prompt: r`$\mathbf a$ tiene una longitud de 3 a lo largo del eje x y $\mathbf b$ tiene una longitud de 4. Gire $\mathbf b$ hasta que el área del paralelogramo sea exactamente **6**.`,
              widget: {
                ...PLANE, xmin: -5, xmax: 6, ymin: -1, ymax: 5, axes: false,
                params: { th: { min: 0, max: 180, step: 1, value: 90, label: r`ángulo $\theta$`, color: 'violet', format: (v) => `${v}°` } },
                extra: ({ plot, p, s, arrow }) => {
                  const bx = 4 * Math.cos(p.th * D2R), by = 4 * Math.sin(p.th * D2R);
                  return [
                    s('path', { d: `M${plot.X(0)} ${plot.Y(0)} L${plot.X(3)} ${plot.Y(0)} L${plot.X(3 + bx)} ${plot.Y(by)} L${plot.X(bx)} ${plot.Y(by)} Z`, class: 'fl-amber', opacity: 0.35 }),
                    vec(plot, arrow, 0, 0, 3, 0, 'blue'),
                    vec(plot, arrow, 0, 0, bx, by, 'coral'),
                    s('line', { x1: plot.X(bx), y1: plot.Y(by), x2: plot.X(bx), y2: plot.Y(0), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }),
                  ];
                },
                readout: (p) => r`área $= 3 \times 4 \times \sin ${p.th}° = ${(12 * Math.sin(p.th * D2R)).toFixed(2)}$`,
                goal: (p) => Math.abs(12 * Math.sin(p.th * D2R) - 6) < 0.02,
                hint: r`Necesitas $\sin\theta = \frac{6}{12}$.`,
                solution: { th: 30 },
              },
              explain: r`$\sin\theta = \frac12$, entonces $\theta = 30°$ (o $150°$, que da la misma área). El área es mayor, 12, cuando los vectores son perpendiculares y cero cuando son paralelos.`,
            },
            {
              type: 'numeric',
              title: "De componentes",
              prompt: r`¿Cuál es el área del paralelogramo abarcado por $(3, 1)$ y $(1, 2)$?`,
              answer: 5,
              wrong: [{ v: 7, why: r`Es $a_x b_y - a_y b_x = 3 \times 2 - 1 \times 1$.` }, { v: 2.5, why: "Ese es el triángulo (la mitad del paralelogramo)." }],
              explain: r`$3 \times 2 - 1 \times 1 = 5$. La mitad, 2,5, es el área del triángulo con estos dos lados: una forma rápida de encontrar el área de cualquier triángulo a partir de coordenadas.`,
            },
            {
              type: 'explain',
              title: "En tres dimensiones",
              body: r`En 3D, el **producto cruzado** $\mathbf a \times \mathbf b$ es un **vector**: su longitud es el área del paralelogramo y apunta **perpendicular** a $\mathbf a$ y $\mathbf b$, siguiendo la **regla de la mano derecha** (curva los dedos de $\mathbf a$ a $\mathbf b$; el pulgar apunta a lo largo de $\mathbf a \times \mathbf b$). En componentes,
$$\mathbf a \times \mathbf b = (a_y b_z - a_z b_y,\ a_z b_x - a_x b_z,\ a_x b_y - a_y b_x)$$
A diferencia de la multiplicación ordinaria, el orden importa: $\mathbf b \times \mathbf a = -\,\mathbf a \times \mathbf b$.`,
            },
            {
              type: 'numeric',
              title: "Vectores unitarios",
              prompt: r`Calcula $(2, 0, 0) \times (0, 3, 0)$. ¿Cuál es su componente $z$?`,
              answer: 6,
              wrong: [{ v: -6, why: r`$a_x b_y - a_y b_x = 2 \times 3 - 0 = +6$: la regla de la mano derecha apunta hacia arriba.` }, { v: 0, why: "El resultado apunta a lo largo de z, perpendicular a ambos." }],
              explain: r`$(0, 0, 6)$: longitud 6 (el área del rectángulo), apuntando hacia arriba en el eje z, perpendicular a ambas entradas.`,
            },
            {
              type: 'explain',
              title: "Par",
              body: r`Una fuerza $\mathbf F$ aplicada en la posición $\mathbf r$ desde un pivote produce un **torque** (efecto de giro)
$$\boldsymbol\tau = \mathbf r \times \mathbf F, \qquad |\boldsymbol\tau| = rF\sin\theta$$
Sólo la parte de la fuerza perpendicular al brazo de palanca hace girar algo. Por eso se empuja una puerta por el borde, en ángulo recto.`,
            },
            {
              type: 'numeric',
              title: "Una llave inglesa",
              prompt: r`Se empuja con 50 N en el extremo de una llave de 0,3 m, a 30° del mango. ¿Cuál es el par, en N·m?`,
              unit: 'N·m',
              answer: 7.5,
              wrong: [{ v: 15, why: "Eso es empujar a 90°. A 30° sólo sen 30° = ½ de la fuerza hace girar el perno." }, { v: 13, tol: 0.05, why: "Utiliza seno, no coseno: la componente perpendicular gira." }],
              explain: r`$0.3 \times 50 \times \sin 30° = 7.5$ N·m, la mitad de lo que da un empujón perpendicular.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "La manija de la puerta",
              prompt: r`¿Por qué las manijas de las puertas se colocan lejos de las bisagras?`,
              choices: [
                { t: "Un brazo de palanca más grande r proporciona más torsión para la misma fuerza, por lo que la puerta es más fácil de abrir", ok: true },
                { t: "Para mantener los dedos alejados de la bisagra", why: "La seguridad es una ventaja, pero la razón física es el torque." },
                { t: "Hace que la puerta sea más ligera.", why: "La puerta pesa lo mismo; se necesita menos fuerza para girarlo." },
              ],
              explain: r`$\tau = rF$ para un empujón perpendicular: el doble de distancia requiere la mitad de fuerza. Intenta abrir una puerta cerca de sus bisagras: se siente sorprendentemente pesada.`,
            },
          ],
          recap: [
            r`Área del paralelogramo $= |\mathbf a||\mathbf b|\sin\theta = |a_xb_y - a_yb_x|$.`,
            "El producto vectorial 3D es perpendicular a ambos vectores (regla de la mano derecha).",
            r`Torque $\boldsymbol\tau = \mathbf r \times \mathbf F$, de tamaño $rF\sin\theta$.`,
          ],
        },
        {
          id: 'lines',
          title: "Rectas y distancia mínima",
          summary: "Mover puntos como vectores",
          icon: 'right',
          steps: [
            {
              type: 'explain',
              title: "Una línea como viaje",
              body: r`Comience en un punto $\mathbf a$ y avance en dirección $\mathbf d$. Después del "tiempo" $t$, estás en
$$\mathbf r(t) = \mathbf a + t\,\mathbf d$$
Como $t$ recorre todos los números reales, $\mathbf r(t)$ traza una línea recta. Esta **ecuación vectorial de una línea** funciona igualmente bien en 2D y 3D, y si $\mathbf d$ es una velocidad, describe el movimiento.`,
            },
            {
              type: 'numeric',
              title: "¿Dónde después de 2 horas?",
              prompt: r`Un barco parte de $(1, 2)$ km y se mueve con velocidad $(3, -1)$ km/h. ¿Cuál es su coordenada $x$ después de 2 horas?`,
              unit: 'km',
              answer: 7,
              wrong: [{ v: 6, why: "Suma la posición inicial: 1 + 2 × 3." }, { v: 5, why: r`$x = 1 + 2 \times 3$.` }],
              explain: r`$\mathbf r(2) = (1, 2) + 2(3, -1) = (7, 0)$.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Acercamiento más cercano",
              prompt: r`El barco A (azul) sale de $(0, 0)$ con velocidad $(3, 1)$ km/h; El barco B (coral) sale de $(10, 0)$ con velocidad $(-1, 2)$ km/h. Avanza el tiempo para encontrar cuándo están **más cerca**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1, xmax: 12, ymin: -1, ymax: 8, grid: 1, axes: false, maxWidth: 520,
                params: { t: { min: 0, max: 4, step: 0.01, value: 0.5, label: "tiempo", color: 'violet', format: (v) => `${v.toFixed(2)} h` } },
                extra: ({ plot, p, s }) => {
                  const A = shipA(p.t), B = shipB(p.t);
                  return [
                    s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(12), y2: plot.Y(4), stroke: 'var(--blue)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }),
                    s('line', { x1: plot.X(10), y1: plot.Y(0), x2: plot.X(6), y2: plot.Y(8), stroke: 'var(--coral)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }),
                    s('line', { x1: plot.X(A[0]), y1: plot.Y(A[1]), x2: plot.X(B[0]), y2: plot.Y(B[1]), stroke: 'var(--violet)', 'stroke-width': 2.5 }),
                    s('circle', { cx: plot.X(A[0]), cy: plot.Y(A[1]), r: 8, class: 'fl-blue' }),
                    s('circle', { cx: plot.X(B[0]), cy: plot.Y(B[1]), r: 8, class: 'fl-coral' }),
                  ];
                },
                readout: (p) => r`$t = ${p.t.toFixed(2)}$ h: distancia $${shipDist(p.t).toFixed(3)}$ km`,
                goal: (p) => Math.abs(p.t - T_MIN) < 0.03,
                hint: "Observa la distancia en la lectura: cae, alcanza un mínimo y luego sube.",
                solution: { t: 2.35 },
              },
              explain: r`La separación es $\mathbf B - \mathbf A = (10 - 4t,\ t)$, con longitud al cuadrado $(10 - 4t)^2 + t^2$. Su mínimo es en $t = \frac{80}{34} \approx 2.35$ h, donde pasan a una distancia de unos 2,4 km. Los sistemas de radar de los barcos calculan continuamente este "punto de aproximación más cercano" para evitar colisiones.`,
            },
            {
              type: 'numeric',
              title: "¿Qué tan cerca?",
              prompt: r`En la aproximación más cercana, la separación es $(10 - 4t, t)$ con $t = \frac{40}{17}$. ¿A qué distancia están los barcos? (2 decimales.)`,
              unit: 'km',
              answer: shipDist(T_MIN),
              tol: 0.01,
              wrong: [{ v: 10, why: "Esa es la distancia al principio." }],
              explain: r`$(10 - 4t, t) \approx (0.59, 2.35)$, por lo que la distancia es $\sqrt{0.59^2 + 2.35^2} \approx 2.43$ km. En la máxima aproximación, el vector de separación es perpendicular a la velocidad relativa $(-4, 1)$: compruebe que $(0.59)(-4) + (2.35)(1) \approx 0$.`,
            },
            {
              type: 'mcq',
              title: "¿La misma línea?",
              prompt: r`¿$\mathbf r = (1, 2) + t(2, 4)$ y $\mathbf r = s(1, 2)$ son líneas diferentes?`,
              choices: [
                { t: "No: son la misma recta, ya que las direcciones son paralelas y (1, 2) se encuentra en ambas", ok: true },
                { t: "Sí: tienen diferentes puntos de partida.", why: "En la misma línea pueden encontrarse diferentes puntos de partida." },
                { t: "Se cruzan exactamente en un punto.", why: "Las direcciones paralelas significan que nunca se encuentran o coinciden por completo." },
              ],
              explain: r`$(2, 4) = 2(1, 2)$, por lo que las direcciones son paralelas y $(1, 2)$ está en la segunda línea (en $s = 1$). La misma línea, descrita de dos maneras: las ecuaciones vectoriales no son únicas.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Por dónde cruzan?",
              prompt: r`Línea 1: $(0, 0) + t(1, 1)$. Línea 2: $(4, 0) + s(-1, 2)$. Encuentra la coordenada $x$ de su intersección. (2 decimales.)`,
              answer: 8 / 3,
              tol: 0.01,
              wrong: [{ v: 2, why: r`Resuelva $t = 4 - s$ y $t = 2s$ juntos.` }],
              hint: r`Ajusta los componentes iguales: $t = 4 - s$ y $t = 2s$.`,
              explain: r`$2s = 4 - s$ da $s = \frac43$, entonces $t = \frac83$ y el punto es $\left(\frac83, \frac83\right) \approx (2.67, 2.67)$. Tenga en cuenta que el cruce de líneas no significa que los **barcos** se encuentren: tendrían que llegar al cruce al mismo tiempo.`,
            },
          ],
          recap: [
            r`Línea vectorial: $\mathbf r(t) = \mathbf a + t\mathbf d$.`,
            "Enfoque más cercano: minimizar la longitud del vector de separación.",
            "Intersecciones: igualar los componentes y resolver ambos parámetros.",
          ],
        },
        {
          id: 'combinations',
          title: "Combinando vectores",
          summary: "Llegar a cualquier punto con dos flechas",
          icon: 'right',
          steps: [
            {
              type: 'explain',
              title: "Estirar y agregar",
              body: r`Dados dos vectores $\mathbf u$ y $\mathbf v$, una **combinación lineal** es $a\mathbf u + b\mathbf v$: estire cada uno por un número y luego sume. Si $\mathbf u$ y $\mathbf v$ apuntan en direcciones diferentes, puedes llegar a **todos** los puntos del avión de esta manera, y exactamente de una manera. Luego forman una **base** y $(a, b)$ son las coordenadas del punto en esa base.`,
            },
            {
              type: 'numeric',
              title: "Calcular uno",
              prompt: r`¿Cuál es el componente $x$ de $3\begin{pmatrix}1\\2\end{pmatrix} + 2\begin{pmatrix}4\\-1\end{pmatrix}$?`,
              answer: 11,
              explain: r`$3 \times 1 + 2 \times 4 = 11$ (y el componente $y$ es $6 - 2 = 4$), dando $\begin{pmatrix}11\\4\end{pmatrix}$.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Golpea el objetivo",
              prompt: r`Con $\mathbf u = (2, 1)$ (coral) y $\mathbf v = (-1, 1.5)$ (azul), elige $a$ y $b$ para que $a\mathbf u + b\mathbf v$ aterrice en el objetivo $(3, 5.5)$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3, xmax: 7, ymin: -2, ymax: 7, grid: 1, maxWidth: 420, axes: { xticks: 1, yticks: 1 },
                params: { a: { min: -3, max: 4, step: 0.5, value: 1, label: 'a', color: 'coral', format: (v) => v.toFixed(1) }, b: { min: -3, max: 4, step: 0.5, value: 1, label: 'b', color: 'blue', format: (v) => v.toFixed(1) } },
                points: [{ x: () => 3, y: () => 5.5, color: 'amber' }],
                extra: ({ plot, p, s, arrow }) => { const A = [2 * p.a, p.a], B = [A[0] - p.b, A[1] + 1.5 * p.b]; return [arrow(plot.X(0), plot.Y(0), plot.X(A[0]), plot.Y(A[1]), { color: 'var(--coral)', width: 3 }), arrow(plot.X(A[0]), plot.Y(A[1]), plot.X(B[0]), plot.Y(B[1]), { color: 'var(--blue)', width: 3 }), arrow(plot.X(0), plot.Y(0), plot.X(B[0]), plot.Y(B[1]), { color: 'var(--violet)', width: 2 })]; },
                readout: (p) => `a·u + b·v = (**${(2 * p.a - p.b).toFixed(1)}**, **${(p.a + 1.5 * p.b).toFixed(1)}**) · objetivo (3, 5.5)`,
                goal: (p) => p.a === 2.5 && p.b === 2,
                hint: r`Resuelve $2a - b = 3$ y $a + 1.5b = 5.5$.`,
                solution: { a: 2.5, b: 2 },
              },
              explain: r`De $2a - b = 3$, $b = 2a - 3$; sustituyendo, $a + 3a - 4.5 = 5.5$ da $a = 2.5$, $b = 2$. En el "lenguaje" de $\mathbf u$ y $\mathbf v$, el objetivo tiene las coordenadas $(2.5, 2)$.`,
            },
            {
              type: 'mcq',
              title: "Cuando falla",
              prompt: r`¿Para qué par de vectores **no** puedes llegar a todos los puntos del avión?`,
              choices: [
                { t: "(1, 2) y (−2, −4)", ok: true },
                { t: "(1, 0) y (0, 1)", why: "Estos son los ejes estándar: cada punto (x, y) es x(1, 0) + y(0, 1)." },
                { t: "(1, 1) y (1, −1)", why: "Estos apuntan en diferentes direcciones, por lo que llegan a todo." },
              ],
              explain: r`$(-2, -4) = -2 \times (1, 2)$: ambos se encuentran en la misma línea, por lo que cada combinación permanece en esa línea. Dos vectores forman una base exactamente cuando no son paralelos, que es cuando el determinante $u_1v_2 - u_2v_1$ no es cero.`,
            },
            {
              type: 'numeric',
              title: "Hazlos paralelos",
              prompt: r`¿Para qué valor de $k$ son paralelos $(2, k)$ y $(3, 6)$?`,
              answer: 4,
              explain: r`$(3, 6)$ tiene $y = 2x$, por lo que $(2, k)$ necesita $k = 4$. Comprueba el determinante: $2 \times 6 - 4 \times 3 = 0$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Nuevas coordenadas",
              prompt: r`Escribe $(7, 4)$ como $a(1, 1) + b(2, -1)$. ¿Qué es $a$?`,
              answer: 5,
              wrong: [{ v: 1, why: "Eso es b. Utilice a + 2b = 7 y a − b = 4." }],
              explain: r`$a + 2b = 7$ y $a - b = 4$; restar da $3b = 3$, por lo que $b = 1$ y $a = 5$. Comprobar: $5(1,1) + (2,-1) = (7, 4)$.`,
            },
          ],
          recap: [
            "Una combinación lineal a·u + b·v estira y suma vectores.",
            "Dos vectores no paralelos llegan a cada punto del plano, de forma única: una base.",
            "Los vectores paralelos (determinante cero) sólo llegan a una recta.",
          ],
        },
      ],
    },
  ],
};
