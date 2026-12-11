import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
// live readouts keep a fixed d decimals, so they never change length (DESIGN.md, Live numbers)
const f2 = (v, d = 2) => fix(v, d);

// seesaw: left mass mL at distance dL, right mass mR at distance dR (metres from the pivot)
const seesaw = ({ mL = 3, dL = 2, mR = 2, dR = 2, params, goal, solution, hint, readout } = {}) => ({
  kind: 'graph', xmin: -5.5, xmax: 5.5, ymin: -1.5, ymax: 3.5, grid: false, axes: false, height: 260,
  params: params || {},
  extra: ({ plot, p, s }) => {
    const L = { m: p.mL ?? mL, d: p.dL ?? dL }, R = { m: p.mR ?? mR, d: p.dR ?? dR };
    const tau = R.m * R.d - L.m * L.d; // positive: clockwise (right side down)
    const ang = Math.max(-14, Math.min(14, tau * 3)) * (Math.PI / 180);
    const rot = (x, y) => [x * Math.cos(ang) + y * Math.sin(ang), -x * Math.sin(ang) + y * Math.cos(ang)];
    const P = (x, y) => { const [a, b] = rot(x, y); return [plot.X(a), plot.Y(b + 0.6)]; };
    const els = [s('path', { d: `M${plot.X(0)} ${plot.Y(0.6)} L${plot.X(-0.6)} ${plot.Y(-1)} L${plot.X(0.6)} ${plot.Y(-1)} Z`, class: 'fl-muted' })];
    const b1 = P(-5, 0), b2 = P(5, 0);
    els.push(s('line', { x1: b1[0], y1: b1[1], x2: b2[0], y2: b2[1], stroke: 'var(--ink)', 'stroke-width': 8, 'stroke-linecap': 'round' }));
    for (let k = -5; k <= 5; k++) { if (!k) continue; /* the pivot marks 0 */ const t = P(k, -0.25); els.push(s('text', { x: t[0], y: t[1] + 14, 'text-anchor': 'middle', class: 'tick', style: 'font-size:max(calc(10px * var(--fs, 1)), var(--fmin, 0px))', text: String(Math.abs(k)) })); }
    const box = (x, m, cls) => {
      const sz = 0.35 + 0.12 * m;
      const c = P(x, sz / 2 + 0.08);
      const w = plot.X(sz) - plot.X(0);
      return [s('rect', { x: c[0] - w / 2, y: c[1] - w / 2, width: w, height: w, rx: 5, class: cls, transform: `rotate(${(-ang * 180) / Math.PI} ${c[0]} ${c[1]})` }), s('text', { x: c[0], y: c[1] + 5, 'text-anchor': 'middle', style: 'fill:#fff;font-weight:800;font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', text: `${m}kg` })];
    };
    els.push(...box(-L.d, L.m, 'fl-blue'), ...box(R.d, R.m, 'fl-coral'));
    return els;
  },
  readout: readout || ((p) => {
    const L = (p.mL ?? mL) * (p.dL ?? dL), R = (p.mR ?? mR) * (p.dR ?? dR);
    return Math.abs(L - R) < 1e-9 ? r`¡Equilibrado! $\;${f2(L, 1)} = ${f2(R, 1)}$` : r`izquierda momento de fuerza $\propto ${f2(L, 1)}$, $\;$ derecha momento de fuerza $\propto ${f2(R, 1)}$`;
  }),
  goal, solution, hint,
});

// rolling race down a slope: a = g sinθ / (1 + k), with k = I/(m r²)
const SHAPES = [
  { name: "esfera", k: 2 / 5, cls: 'fl-blue' },
  { name: "disco", k: 1 / 2, cls: 'fl-teal' },
  { name: "aro", k: 1, cls: 'fl-coral' },
];

// yo-yo: disc of radius 3 cm unwinding from an axle of radius r (cm)
const yoyoA = (rcm) => 9.8 / (1 + 0.03 ** 2 / (2 * (rcm / 100) ** 2));
// flywheel: solid disc, energy in kWh
const flyKWh = (m, R, rpm) => (0.25 * m * R * R * ((rpm * 2 * Math.PI) / 60) ** 2) / 3.6e6;
const rimSpeed = (R, rpm) => (R * rpm * 2 * Math.PI) / 60;

export default {
  id: 'rotation',
  subject: 'physics',
  title: "Rotación y momento de fuerza",
  level: "Avanzado",
  cover: 'rotation',
  tagline: "Palancas, equilibrio, carreras rodantes, patinadores de spinning, volantes y yo-yos.",
  description: r`Todo lo que gira, desde puertas y balancines hasta ruedas, planetas y patinadores artísticos, sigue las versiones rotacionales de las leyes de Newton. Aprenda sobre momento de fuerza, centro de masa, inercia rotacional y conservación del momento angular.`,
  prereq: "Fuerzas y leyes de Newton, y Cantidad de movimiento y colisiones",
  chapters: [
    {
      title: "Fuerzas de giro",
      summary: "Momento de fuerza, palancas y equilibrio.",
      lessons: [
        {
          id: 'torque',
          title: "Momento de fuerza y palancas",
          summary: "Fuerza × distancia",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Momento de fuerza",
              body: r`$$\tau = F \times d$$
donde $d$ es la distancia perpendicular desde el pivote a la línea de fuerza. momento de fuerza se mide en N·m.

Un balancín se equilibra cuando los pares de torsión en cada lado coinciden. Para masas en una viga, eso es
$$m_1 d_1 = m_2 d_2.$$
Se dice que Arquímedes se jactaba: "Dadme un lugar donde pararme y una palanca lo suficientemente larga, y moveré el mundo".`,
              widget: seesaw({ params: { dR: { min: 0.5, max: 5, step: 0.5, value: 4, label: r`$d_\text{derecha}$`, color: 'coral', format: (v) => `${fix(v, 1)} m` } } }),
            },
            {
              type: 'mcq',
              title: "Abriendo una puerta",
              prompt: "¿Dónde deberías empujar una puerta pesada para abrirla más fácilmente?",
              choices: [
                { t: "En el borde más alejado de las bisagras", ok: true },
                { t: "Justo al lado de las bisagras", why: "Pruébelo: empujar cerca de las bisagras es muy difícil. Cuanto más lejos del pivote, mayor efecto de giro." },
                { t: "No importa donde", why: "La distancia a las bisagras marca una gran diferencia." },
              ],
              explain: r`El efecto de giro de una fuerza, llamado **momento de fuerza**, depende tanto de la fuerza como de qué tan lejos del pivote se aplica. Empuje lejos de las bisagras y una pequeña fuerza hará el trabajo.`,
            },
            {
              type: 'interactive',
              title: "Equilibra el balancín",
              body: r`Una caja de 3 kg se encuentra a 2 m a la izquierda del pivote. ¿Dónde debe ir la caja de 2 kg para equilibrarla?`,
              widget: seesaw({
                params: { dR: { min: 0.5, max: 5, step: 0.5, value: 1.5, label: r`$d_\text{derecha}$`, color: 'coral', format: (v) => `${fix(v, 1)} m` } },
                goal: (p) => p.dR === 3,
                hint: r`El saldo necesita $3 \times 2 = 2 \times d$.`,
                solution: { dR: 3 },
              }),
              explain: r`$3 \times 2 = 2 \times d$, entonces $d = 3$ m. La caja del encendedor debe estar más alejada.`,
            },
            {
              type: 'numeric',
              title: "Llave inglesa",
              prompt: "Un perno necesita 60 N·m de momento de fuerza para aflojarse. Usando una llave de 0.3 m, empujando su extremo en ángulo recto, ¿qué fuerza necesitas?",
              unit: 'N',
              answer: 200,
              wrong: [{ v: 18, why: r`$\tau = Fd$, entonces $F = \tau / d = 60 / 0.3$.` }],
              explain: r`$F = \frac{\tau}{d} = \frac{60}{0.3} = 200$ N. Una llave dos veces más larga reduciría la fuerza a la mitad. Es por eso que los pernos atascados requieren herramientas más largas.`,
            },
            {
              type: 'numeric',
              title: "Un empujón inclinado",
              widget: {
                kind: 'figure', h: 220, label: "Una llave de 0,4 m empujada con 50 N a 30° respecto al mango", maxWidth: 460,
                draw: () => {
                  const O = [130, 150], E = [430, 150], d = [Math.cos(Math.PI / 6), -Math.sin(Math.PI / 6)], S = [E[0] - 110 * d[0], E[1] - 110 * d[1]];
                  return [Dw.seg(O, E, { color: 'ink-2', width: 14 }), Dw.circle(O, 26, { stroke: 'ink-2', width: 8 }), Dw.circle(O, 9, { fill: 'ink-3', stroke: 'ink', width: 2 }), Dw.label(O[0], O[1] + 52, "perno", { size: 13, color: 'ink-2' }),
                    Dw.pointer(S[0], S[1] + 0, E[0] - 4, E[1] + 2, 'coral', 4), Dw.label(S[0] - 6, S[1] + 6, '50 N', { size: 15, anchor: 'end', color: 'coral' }),
                    Dw.seg([E[0] - 120, E[1]], [E[0] + 50, E[1]], { color: 'ink-3', width: 1.5, dash: '5 5' }), ...Dw.angle(E, [E[0] - 120, E[1]], S, { r: 56, text: '30°', color: 'amber', lr: 76 }),
                    Dw.seg([O[0], 105], [E[0], 105], { width: 1.5 }), Dw.label((O[0] + E[0]) / 2, 95, '0.4 m', { size: 14 })];
                },
              },
              prompt: r`Se empuja con 50 N en el extremo de una llave de 0,4 m, pero en $30°$ con respecto al mango en lugar de en ángulo recto. Sólo la parte perpendicular de la fuerza, $F\sin 30°$, lo hace girar. ¿Qué momento de fuerza produce, en N·m?`,
              unit: 'N·m',
              answer: 50 * 0.4 * 0.5,
              tol: 0.05,
              wrong: [{ v: 20, tol: 0.05, why: r`Así es el momento de fuerza para empujar en ángulo recto. En $30°$ sólo $\sin 30° = \frac12$ de la fuerza hace girar la llave.` }, { v: 17.32, tol: 0.05, why: r`Eso usa $\cos 30°$, la parte de la fuerza a lo largo del mango, que no gira.` }],
              explain: r`$\tau = F r \sin\theta = 50 \times 0.4 \times \frac12 = 10$ N·m, la mitad de lo que da un empujón cuadrado. La parte de la fuerza a lo largo del mango simplemente tira del perno sin girarlo.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Empujando en ángulo",
              prompt: "Empujas el borde de una puerta, pero directamente hacia las bisagras (a lo largo de la superficie de la puerta). ¿Qué momento de fuerza produce?",
              cols: 2,
              choices: [
                { t: "Cero", ok: true },
                { t: "el maximo", why: "Una fuerza que apunta directamente al pivote no tiene una distancia perpendicular a él: no hay efecto de giro." },
              ],
              explain: r`Sólo la parte de la fuerza perpendicular al brazo de palanca hace que éste gire. Empujar directamente hacia las bisagras da $d_\perp = 0$, por lo que no hay momento de fuerza. La puerta no se mueve.`,
            },
          ],
          recap: [
            r`momento de fuerza $\tau = F d_\perp$: la fuerza multiplicada por su distancia perpendicular al pivote.`,
            r`Equilibrio: pares en sentido horario = pares en sentido antihorario ($m_1d_1 = m_2d_2$).`,
            "Las palancas más largas intercambian distancia por fuerza.",
          ],
        },
        {
          id: 'center-mass',
          title: "Centro de masa",
          summary: "Equilibrio y estabilidad",
          icon: 'target',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Equilibrar una regla",
              prompt: "Equilibras una regla en un dedo. ¿Dónde está tu dedo?",
              choices: [
                { t: "Bajo su centro de masa, el punto medio de una regla par", ok: true },
                { t: "En cualquier lugar a lo largo de él", why: "La gravedad descentrada crea un momento de fuerza que inclina la regla." },
                { t: "en un extremo", why: "El resto de la regla haría que se volcara." },
              ],
              explain: r`Un objeto se equilibra cuando se apoya directamente debajo de su **centro de masa**, la posición promedio de su masa. La gravedad entonces no produce momento de fuerza neto.`,
            },
            {
              type: 'explain',
              title: "Centro de masa",
              body: r`Para masas a lo largo de una línea, el centro de masa es la posición promedio ponderada de la masa:
$$x_\text{cm} = \frac{m_1 x_1 + m_2 x_2 + \cdots}{m_1 + m_2 + \cdots}$$
La gravedad actúa sobre un objeto **como si** todo su peso estuviera concentrado en ese punto.`,
            },
            {
              type: 'numeric',
              title: "Mancuerna",
              widget: {
                kind: 'figure', h: 190, label: "Una varilla ligera de x = 0 a x = 4 m con una masa de 1 kg en 0 y una masa de 3 kg en 4 m", maxWidth: 480,
                draw: () => {
                  const X = (x) => 110 + x * 90;
                  return [Dw.seg([X(0), 90], [X(4), 90], { color: 'ink-2', width: 5 }), Dw.circle([X(0), 90], 18, { fill: 'blue', stroke: 'blue' }), Dw.label(X(0), 95, '1 kg', { size: 13, halo: false, weight: 700 }),
                    Dw.circle([X(4), 90], 32, { fill: 'coral', stroke: 'coral' }), Dw.label(X(4), 96, '3 kg', { size: 14, halo: false, weight: 700 }),
                    Dw.seg([X(0), 150], [X(4), 150], { width: 1.5 }), ...[0, 1, 2, 3, 4].flatMap((x) => [Dw.seg([X(x), 145], [X(x), 155], { width: 1.5 }), Dw.label(X(x), 176, x + ' m', { size: 13, color: 'ink-2' })]),
                    Dw.label(X(2), 50, "¿Dónde se equilibra?", { size: 14, color: 'ink-2' })];
                },
              },
              prompt: "Una masa de 1 kg se encuentra en x = 0 y una masa de 3 kg en x = 4 m, unidas por una varilla liviana. ¿Dónde está el centro de masa?",
              hint: r`Utiliza el promedio ponderado de la diapositiva anterior: $x_\text{cm} = \frac{1 \times 0 + 3 \times 4}{1 + 3}$.`,
              unit: 'm',
              answer: 3,
              wrong: [{ v: 2, why: "Ese es el punto medio. La masa más pesada atrae el centro de masa hacia sí mismo." }, { v: 1, why: r`$\frac{1 \times 0 + 3 \times 4}{4} = 3$.` }],
              explain: r`$x_\text{cm} = \frac{1(0) + 3(4)}{1 + 3} = \frac{12}{4} = 3$ m, tres cuartos del camino hacia el extremo pesado.`,
            },
            {
              type: 'mcq',
              title: "Punto de inflexión",
              prompt: "¿Cuándo se vuelca un objeto inclinado (como una caja alta)?",
              choices: [
                { t: "Cuando su centro de masa se mueve más allá del borde de su base.", ok: true },
                { t: "Tan pronto como se incline del todo", why: "Puede inclinarse bastante antes de inclinarse, siempre que el centro de masa permanezca por encima de la base." },
                { t: "Cuando se inclina más de 45°", why: "El ángulo depende de la forma. Una caja ancha y baja puede inclinarse mucho más que una alta y delgada." },
              ],
              explain: r`Mientras el centro de masa está por encima de la base, el momento de fuerza de la gravedad tira del objeto hacia atrás. Una vez que pasa el borde, el momento de fuerza se voltea y el objeto cae. Una base amplia y un centro de masa bajo hacen que las cosas sean estables, como los autos de carreras y los juguetes pesados ​​que siempre se balancean hacia arriba.`,
            },
            {
              type: 'interactive',
              title: "Volcarlo",
              body: r`Un bloque alto (1 m de ancho, 3 m de alto) se encuentra sobre una tabla que se inclina. Se cae cuando su centro de masa (punto) se mueve fuera de su base, más allá de la esquina inferior. Encuentra el ángulo de inclinación en el que **está** a punto de inclinarse.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.5, xmax: 3.5, ymin: -0.5, ymax: 4, grid: false, axes: false, maxWidth: 360,
                params: { th: { min: 0, max: 30, step: 0.01, value: 10, label: "inclinar", color: 'coral', format: (v) => `${v.toFixed(2)}°` } },
                extra: ({ plot, p, s }) => { const t = (p.th * Math.PI) / 180, R = ([x, y]) => [x * Math.cos(t) + y * Math.sin(t), -x * Math.sin(t) + y * Math.cos(t)], corners = [[0, 0], [-1, 0], [-1, 3], [0, 3]].map(R), c = R([-0.5, 1.5]), tip = Math.atan(1 / 3) < t - 1e-9; return [s('path', { d: `M${plot.X(R([-2.2, 0])[0])} ${plot.Y(R([-2.2, 0])[1])} L${plot.X(R([1.4, 0])[0])} ${plot.Y(R([1.4, 0])[1])}`, stroke: 'var(--ink-2)', 'stroke-width': 5 }), s('path', { d: corners.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('') + 'Z', class: tip ? 'fl-coral-soft' : 'fl-amber-soft', stroke: tip ? 'var(--coral)' : 'var(--amber)', 'stroke-width': 2 }), s('line', { x1: plot.X(c[0]), y1: plot.Y(c[1]), x2: plot.X(c[0]), y2: plot.Y(-0.4), stroke: 'var(--ink-3)', 'stroke-dasharray': '4 4' }), s('circle', { cx: plot.X(c[0]), cy: plot.Y(c[1]), r: 7, class: 'fl-ink' }), s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 5, class: 'fl-coral' })]; },
                readout: (p) => { const t = (p.th * Math.PI) / 180, cx = -0.5 * Math.cos(t) + 1.5 * Math.sin(t); return `el centro de masa es **${Math.abs(cx).toFixed(3)} m** ${cx < 0 ? 'inside' : "afuera"} la esquina inferior (rojo) · ${cx < -1e-9 ? "estable" : "¡se cae!"}`; },
                goal: (p) => Math.abs(p.th - (Math.atan(1 / 3) * 180) / Math.PI) < 0.05,
                hint: "Se inclina cuando la línea desde la esquina hasta el centro de masa es vertical: tan θ = medio ancho ÷ media altura.",
                solution: { th: 18.43 },
              },
              explain: r`Se inclina en $\tan\theta = \frac{0.5}{1.5}$, aproximadamente **18,4°**. Un objeto más ancho o más bajo tolera una inclinación más pronunciada, por lo que los coches de carreras son bajos y anchos y las furgonetas altas tienen más probabilidades de volcarse en una curva.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "La torre inclinada",
              prompt: "¿Por qué no se ha caído la Torre Inclinada de Pisa?",
              choices: [
                { t: "Su centro de masa todavía está por encima de su base.", ok: true },
                { t: "Sus cimientos están pegados", why: "Se asienta sobre suelo blando (por eso se inclina). Se mantiene arriba porque su centro de masa todavía está sobre su base." },
                { t: "Las torres no pueden caer", why: "Si se inclinara lo suficiente como para mover su centro de masa más allá de la base, se caería." },
              ],
              explain: r`Se inclina unos 4°, pero la línea vertical que pasa por su centro de masa todavía cae dentro de su base. Los ingenieros redujeron ligeramente la inclinación entre 1990 y 2001 quitando tierra debajo del lado alto, para mantener ese margen seguro.`,
            },
          ],
          recap: [
            "El centro de masa es la posición promedio ponderada en masa.",
            "Los objetos se equilibran cuando se apoyan directamente debajo de su centro de masa.",
            "Los objetos estables tienen una base amplia y un centro de masa bajo.",
          ],
        },
      ],
    },
    {
      title: "Girando",
      summary: "Inercia rotacional y momento angular.",
      lessons: [
        {
          id: 'inertia',
          title: "Inercia rotacional",
          summary: "La carrera rodante",
          icon: 'play',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Predecir la carrera",
              body: r`Una bola sólida, un disco sólido y un aro hueco, todos con la misma masa y radio, se sueltan juntos en lo alto de una rampa y ruedan hacia abajo sin resbalar.`,
              prompt: "¿Cuál llega primero al fondo?",
              choices: [
                { t: "la bola solida", ok: true },
                { t: "el aro", why: "El aro tiene toda su masa en el borde, por lo que es más difícil girarlo. Mira la carrera a continuación." },
                { t: "Todo al mismo tiempo", why: "Para deslizarse sin fricción se atarían. Pero los objetos rodantes también necesitan energía para girar, y esa cantidad depende de cómo se distribuye su masa." },
              ],
              explain: r`La pelota gana y el aro llega el último. Veamos por qué.`,
            },
            {
              type: 'explain',
              kicker: "Experimento",
              title: "¡Carrera!",
              body: r`Pulsa **Reproducir**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 4.6, grid: false, axes: false, height: 300,
                animate: { param: 't', speed: 1, max: 4.2, loop: false },
                extra: ({ plot, p, s }) => {
                  const th = Math.atan2(3.4, 9);
                  const L = Math.hypot(9, 3.4);
                  const els = [s('path', { d: `M${plot.X(0.5)} ${plot.Y(3.9)} L${plot.X(9.5)} ${plot.Y(0.5)} L${plot.X(0.5)} ${plot.Y(0.5)} Z`, class: 'fl-surface', stroke: 'var(--ink-3)', 'stroke-width': 2 })];
                  SHAPES.forEach((sh, i) => {
                    const a = (9.8 * 0.35 * Math.sin(th)) / (1 + sh.k); // scaled-down g for a watchable race
                    const d = Math.min(L, 0.5 * a * p.t * p.t);
                    const x = 0.5 + d * Math.cos(th), y = 3.9 - d * Math.sin(th);
                    const rr = 0.32;
                    const nx = Math.sin(th), ny = Math.cos(th);
                    const cx = plot.X(x + nx * rr), cy = plot.Y(y + ny * rr) - i * 0;
                    const R = plot.X(rr) - plot.X(0);
                    const off = (i - 1) * 0; // same lane, drawn with slight transparency
                    if (sh.name === 'hoop') els.push(s('circle', { cx, cy: cy + off, r: R - 3, fill: 'none', stroke: 'var(--coral)', 'stroke-width': 6 }));
                    else els.push(s('circle', { cx, cy: cy + off, r: R, class: sh.cls, opacity: 0.85 }));
                    els.push(s('text', { x: plot.X(1), y: plot.Y(4.4 - i * 0.0) + i * 16 - 30, class: 'lbl', style: `font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));fill:var(--${['blue', 'teal', 'coral'][i]})`, text: `${sh.name}${d >= L ? " ✓ terminado" : ''}` }));
                  });
                  return els;
                },
                readout: () => r`bola $a = \tfrac57 g\sin\theta$, $\;$ disco $a = \tfrac23 g\sin\theta$, $\;$ aro $a = \tfrac12 g\sin\theta$`,
                ready: true,
              },
            },
            {
              type: 'explain',
              title: "Momento de inercia",
              body: r`Así como la masa resiste los cambios de movimiento, el **momento de inercia** $I$ resiste los cambios de rotación. Depende de qué tan lejos se encuentre la masa del eje:
$$I = \sum m r^2$$
- Esfera sólida: $I = \tfrac25 MR^2$
- Disco macizo: $I = \tfrac12 MR^2$
- Aro: $I = MR^2$ (toda la masa en el aro)

Al bajar por una rampa, la energía gravitacional debe proporcionar tanto movimiento ** como ** giro. Los objetos con un $I$ más grande ponen más energía en girar, por lo que se acelera menos.`,
            },
            {
              type: 'mcq',
              title: "¿Cuál es más fácil de girar?",
              prompt: "Dos ruedas tienen la misma masa y radio. Uno tiene su masa concentrada cerca del centro y el otro cerca del borde. ¿Cuál es más fácil para empezar a girar?",
              choices: [
                { t: "El que tiene masa cerca del centro.", ok: true },
                { t: "El que tiene masa cerca del borde.", why: r`La masa alejada del eje cuenta con $r^2$, dando un momento de inercia mayor que resiste el giro.` },
                { t: "Ambos por igual", why: "Misma masa, pero diferente distribución, por lo tanto diferentes momentos de inercia." },
              ],
              explain: r`La masa cerca del eje contribuye poco a $I$ (pequeño $r^2$). Por eso las bicicletas de carreras utilizan llantas ligeras: menos inercia rotacional para girar al acelerar.`,
            },
            {
              type: 'numeric',
              title: "Un disco giratorio",
              prompt: r`Un disco macizo tiene momento de inercia $\frac12MR^2$. ¿Cuánto vale para un disco de 2 kg de masa y 0,5 m de radio, en kg·m²?`,
              unit: 'kg·m²',
              answer: 0.25,
              tol: 0.001,
              explain: r`$\frac12 \times 2 \times 0.25 = 0.25$ kg·m². Un anillo de la misma masa y radio ($MR^2 = 0.5$) tiene el doble, ya que toda su masa está en el borde.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Velocidad de rodadura",
              prompt: r`Una bola sólida rueda sin deslizarse por una rampa que cae 1,4 m de altura. La conservación de energía da $v = \sqrt{\tfrac{10}{7} g h}$. ¿A qué velocidad se mueve en la parte inferior? (g = 9,8)`,
              unit: 'm/s',
              answer: Math.sqrt((10 / 7) * 9.8 * 1.4),
              tol: 0.02,
              wrong: [{ v: Math.sqrt(2 * 9.8 * 1.4), tol: 0.02, why: r`Así es $\sqrt{2gh}$, para deslizarse sin fricción. Una bola que rueda también tiene energía de giro, por lo que es más lenta.` }],
              explain: r`$v = \sqrt{\tfrac{10}{7} \times 9.8 \times 1.4} = \sqrt{19.6} \approx 4.43$ m/s, más lento que los 5,24 m/s de un deslizamiento sin fricción, porque $\tfrac27$ de la energía se destina a girar.`,
            },
          ],
          recap: [
            r`Momento de inercia $I = \sum mr^2$: la masa alejada del eje es más difícil de girar.`,
            "Los objetos rodantes comparten energía entre el movimiento y el giro.",
            "En una carrera rodante, la esfera vence al disco vence al aro, cualquiera que sea su masa y tamaño.",
          ],
        },
        {
          id: 'angular-momentum',
          title: "Momento angular",
          summary: "El patinador giratorio",
          icon: 'sparkle',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Brazos en",
              prompt: "Una patinadora artística que gira acerca sus brazos al cuerpo. ¿Qué pasa con su giro?",
              cols: 2,
              choices: [
                { t: "Ella gira más rápido", ok: true },
                { t: "Ella gira más lento", why: "Tirar de la masa hacia adentro reduce su momento de inercia y acelera para compensar." },
                { t: "Sin cambios", why: "Mira cualquier competición de patinaje: el giro se acelera espectacularmente." },
              ],
              explain: r`Sin momento de fuerza exterior, su **impulso angular** se mantiene constante. Retirar los brazos reduce su momento de inercia, por lo que su velocidad de giro debe aumentar.`,
            },
            {
              type: 'explain',
              title: "Conservación del momento angular",
              body: r`**El impulso angular** es $L = I\omega$, donde $\omega$ es la velocidad de giro. Sin momento de fuerza externo:
$$I_1 \omega_1 = I_2 \omega_2$$
Shrink $I$ y $\omega$ deben crecer. Los buzos se agachan para girar más rápido y se estiran para reducir la velocidad antes de entrar al agua.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3, xmax: 3, ymin: -2.2, ymax: 2.2, grid: false, axes: false, maxWidth: 440,
                animate: { param: 't', speed: 1, autoplay: true },
                params: { arm: { min: 0.4, max: 2.4, step: 0.1, value: 2.2, label: "alcance del brazo", color: 'violet', format: (v) => v.toFixed(1) } },
                extra: ({ plot, p, s }) => {
                  // I = body (fixed) + arms (∝ reach²); L fixed
                  const I = 1 + 0.5 * p.arm * p.arm;
                  const L0 = 1 + 0.5 * 2.2 * 2.2; // spin rate 1 rad/s at full reach
                  const w = L0 / I;
                  const ang = w * p.t;
                  const ax = Math.cos(ang) * p.arm, ay = Math.sin(ang) * p.arm;
                  return [
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(0.45) - plot.X(0), class: 'fl-violet', opacity: 0.85 }),
                    s('line', { x1: plot.X(-ax), y1: plot.Y(-ay), x2: plot.X(ax), y2: plot.Y(ay), stroke: 'var(--ink)', 'stroke-width': 6, 'stroke-linecap': 'round' }),
                    s('circle', { cx: plot.X(ax), cy: plot.Y(ay), r: 9, class: 'fl-coral' }),
                    s('circle', { cx: plot.X(-ax), cy: plot.Y(-ay), r: 9, class: 'fl-coral' }),
                  ];
                },
                readout: (p) => {
                  const I = 1 + 0.5 * p.arm * p.arm, L0 = 1 + 0.5 * 2.2 * 2.2;
                  return r`$I = ${f2(I)}$, $\;\omega = ${f2(L0 / I)}$, $\;L = I\omega = ${f2(L0)}$ (constante)`;
                },
              },
            },
            {
              type: 'numeric',
              title: "Girar",
              prompt: "Un patinador gira a 2 revoluciones por segundo con I = 4 kg·m². Ella contrae los brazos, reduciendo I a 1,6 kg·m². ¿Cuál es su nueva velocidad de giro?",
              hint: r`$I_1\omega_1 = I_2\omega_2$: $4 \times 2 = 1.6 \times \omega_2$.`,
              unit: 'rev/s',
              answer: 5,
              wrong: [{ v: 0.8, why: r`Un $I$ más pequeño significa un giro **más rápido**: $\omega_2 = \omega_1 \frac{I_1}{I_2}$.` }, { v: 3.2, why: r`$4 \times 2 = 1.6 \times \omega_2$.` }],
              explain: r`$I_1\omega_1 = I_2\omega_2$: $4 \times 2 = 1.6\,\omega_2$, entonces $\omega_2 = 5$ rev/s.`,
            },
            {
              type: 'mcq',
              title: "¿De dónde viene la energía?",
              prompt: r`Cuando un patinador junta los brazos, su momento de inercia se reduce a la mitad y su velocidad de giro se duplica, por lo que su energía cinética rotacional $\frac12 I\omega^2$ **se duplica**. ¿De dónde viene la energía extra?`,
              choices: [
                { t: "De sus músculos: tirar de los brazos hacia adentro contra su tendencia a volar hacia afuera requiere trabajo", ok: true },
                { t: "En realidad no está ahí: la energía debe conservarse, por lo que no puede duplicarse", why: "La energía se conserva en general: sus músculos la suministran. El momento angular es lo que permanece fijo." },
                { t: "Del hielo", why: "El hielo casi no ejerce momento de fuerza. El trabajo lo realiza sus propios brazos." },
              ],
              explain: r`El impulso angular $I\omega$ se conserva, pero la energía cinética no, porque sus brazos trabajan tirando hacia adentro contra la tendencia "centrífuga" de los brazos giratorios a volar hacia afuera. Con $I$ reducido a la mitad y $\omega$ duplicado, $\frac12 I\omega^2$ se duplica y la diferencia proviene de sus músculos. Estirarse hacia atrás devuelve esa energía.`,
            },
            {
              type: 'numeric',
              title: "Energía de giro adicional",
              prompt: r`Una patinadora junta los brazos, reduciendo su momento de inercia de 4 a 1,6 kg·m². El momento angular sigue siendo el mismo, pero la energía de rotación $\frac{L^2}{2I}$ cambia. ¿En qué factor aumenta?`,
              hint: r`Con $L$ fijo, la energía $\frac{L^2}{2I}$ pasa a ser $\frac1I$. Entonces el factor es $\frac{4}{1.6}$.`,
              answer: 2.5,
              tol: 0.001,
              explain: r`$\frac{4}{1.6} = 2.5$: la energía aumenta en el mismo factor que la velocidad de giro. La energía adicional proviene del trabajo que realizan sus músculos al empujar sus brazos hacia adentro contra su tendencia a volar hacia afuera.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Estrellas colapsando",
              prompt: "Cuando el núcleo de una estrella masiva colapsa y se convierte en una estrella de neutrones (reduciéndose de miles de kilómetros de diámetro a unos 20 kilómetros), ¿qué sucede con su giro?",
              choices: [
                { t: "Gira enormemente más rápido, a veces cientos de veces por segundo.", ok: true },
                { t: "deja de girar", why: "El impulso angular se conserva, por lo que una estrella que se encoge gira hacia arriba, igual que el patinador." },
                { t: "Su giro sigue siendo el mismo.", why: r`El momento de inercia disminuye en un factor enorme ($\propto r^2$), por lo que la velocidad de giro aumenta en el mismo factor.` },
              ],
              explain: r`Reducir el radio en un factor de aproximadamente 1000 reduce $I$ en aproximadamente $10^6$, por lo que la velocidad de giro aumenta en aproximadamente un millón. Los púlsares (estrellas de neutrones giratorias) giran hasta más de 700 veces por segundo.`,
            },
          ],
          recap: [
            r`El momento angular $L = I\omega$ se conserva cuando no hay un momento de fuerza externo.`,
            r`Reduzca $I$ (atraiga la masa) y girará más rápido: patinadores, buceadores, estrellas de neutrones.`,
            "La rotación tiene sus propias versiones de masa, fuerza y ​​momento.",
          ],
        },
      ],
    },
    {
      title: "Energía en rotación",
      summary: "Volantes y rodadura.",
      lessons: [
        {
          id: 'flywheels',
          title: "Energía rotacional",
          summary: "Momento de fuerza, spin-up y volantes",
          icon: 'reset',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Ley de Newton para girar",
              body: r`Al igual que $F = ma$, la rotación obedece a $\tau = I\alpha$: un momento de fuerza $\tau$ da una aceleración angular $\alpha$, resistida por el momento de inercia $I$.`,
              prompt: r`Sobre una rueda de $I = 2$ kg·m² actúa un momento de fuerza de 10 N·m. ¿Cuál es su aceleración angular, en rad/s²?`,
              unit: 'rad/s²',
              answer: 5,
              wrong: [{ v: 20, why: r`$\alpha = \frac{\tau}{I} = \frac{10}{2}$.` }, { v: 0.2, why: "Divide el momento de fuerza por el momento de inercia y no al revés." }],
              explain: r`$\alpha = \frac{\tau}{I} = 5$ rad/s²: después de 4 segundos gira a 20 rad/s, unas 3 vueltas por segundo. Un $I$ más grande significa una rueda que es más difícil de girar y más difícil de frenar.`,
            },
            {
              type: 'explain',
              title: "Energía de giro",
              body: r`Un objeto que gira almacena **energía cinética rotacional**:
$$E = \tfrac12 I \omega^2.$$
Cada bit de masa que se mueve a una velocidad $v = r\omega$ contribuye con $\frac12 m v^2$, y al sumarlos se obtiene $\frac12 I\omega^2$. Para un disco sólido, $I = \frac12 m R^2$, entonces
$$E = \tfrac14 m R^2 \omega^2 = \tfrac14 m\, v_{\text{borde}}^2,$$
donde $v_{\text{borde}} = R\omega$ es la velocidad de la llanta. Un **volante** usa esto para almacenar energía: lo hace girar con un motor y recupera la energía más tarde como un generador.`,
            },
            {
              type: 'interactive',
              title: "Diseñar un volante",
              body: r`Diseñe un volante de disco sólido que almacene al menos **1 kWh**. Pero cuidado: la llanta no puede moverse a más de **700 m/s**, o incluso la fibra de carbono se deshace.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.2, xmax: 1.2, ymin: -1.2, ymax: 1.2, grid: false, axes: false, maxWidth: 300,
                animate: { param: 't', speed: 1, autoplay: true },
                params: {
                  m: { min: 10, max: 100, step: 5, value: 20, label: "masa", color: 'blue', format: (v) => `${v} kg` },
                  R: { min: 0.1, max: 1, step: 0.05, value: 0.3, label: "radio", color: 'violet', format: (v) => `${v.toFixed(2)} m` },
                  rpm: { min: 1000, max: 60000, step: 1000, value: 10000, label: "velocidad", color: 'coral', format: (v) => `${v.toLocaleString()} rpm` },
                },
                extra: ({ plot, p, s }) => { const rr = plot.X(p.R) - plot.X(0), a = (p.t * Math.min(p.rpm, 20000) / 3000) % (2 * Math.PI), over = rimSpeed(p.R, p.rpm) > 700; return [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: rr, class: over ? 'fl-coral-soft' : 'fl-blue-soft', stroke: over ? 'var(--coral)' : 'var(--blue)', 'stroke-width': 3 }), s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(p.R * Math.cos(a)), y2: plot.Y(p.R * Math.sin(a)), stroke: 'var(--ink)', 'stroke-width': 3 })]; },
                readout: (p) => { const E = flyKWh(p.m, p.R, p.rpm), v = rimSpeed(p.R, p.rpm); return `Energía **${E.toFixed(2)} kWh** · velocidad de la llanta **${Math.round(v)} m/s** ${v > 700 ? "✗ demasiado rápido: explotaría" : '✓'}`; },
                goal: (p) => flyKWh(p.m, p.R, p.rpm) >= 1 && rimSpeed(p.R, p.rpm) <= 700,
                hint: r`Con la llanta al límite, el $E = \frac14 m v_{\text{borde}}^2$ depende sólo de la masa. ¿Cuánta masa da 3,6 MJ a 700 m/s?`,
                solution: { m: 35, R: 0.3, rpm: 22000 },
              },
              explain: r`Debido a $E = \frac14 m v_{\text{borde}}^2$, el límite de velocidad de la llanta limita la energía por kilogramo a $\frac14 (700)^2 \approx 122$ kJ/kg. Por lo tanto, necesitas al menos unos 30 kg, independientemente de cómo elijas el radio y la velocidad: una rueda más pequeña simplemente tiene que girar más rápido. La resistencia del material, no su tamaño, determina cuánta energía puede contener un volante.`,
            },
            {
              type: 'numeric',
              title: "Energía por kilogramo",
              prompt: r`El aro de un volante de acero está limitado a unos 300 m/s. ¿Cuál es la máxima energía que puede almacenar un disco de acero sólido por kilogramo, en kJ/kg? (Utilice $E = \frac14 m v_{\text{borde}}^2$.)`,
              hint: r`Por kilogramo: $\frac{E}{m} = \frac14 v_\text{borde}^2 = \frac14 \times 300^2$ J/kg. Divide por 1000 para kJ/kg.`,
              unit: 'kJ/kg',
              answer: (0.25 * 300 * 300) / 1000,
              tol: 0.6,
              wrong: [{ v: 45, tol: 0.6, why: r`Es $\frac14 v^2$ para un disco sólido, no $\frac12 v^2$.` }, { v: 22500, tol: 10, why: "Eso está en J/kg. Divide por 1000 para kJ/kg." }],
              explain: r`$\frac14 \times 300^2 = 22{,}500$ J/kg $\approx 22.5$ kJ/kg, sólo un pequeño porcentaje de la energía de una batería de iones de litio por kilogramo (varios cientos de kJ/kg). Los volantes no pueden competir en almacenamiento, pero pueden absorber y liberar energía extremadamente rápido y durar millones de ciclos, por lo que se utilizan para suavizar la energía de los centros de datos y las redes, y para el frenado regenerativo en algunos autos de carreras.`,
            },
            {
              type: 'mcq',
              title: "¿Hueco o sólido?",
              prompt: r`Para la misma masa y radio exterior, ¿qué almacena más energía a la misma velocidad de giro: un disco sólido o un anillo delgado con toda su masa en el borde?`,
              choices: [
                { t: "El anillo: toda su masa se mueve a la velocidad más rápida (aro), por lo que su momento de inercia es el doble del del disco.", ok: true },
                { t: "El disco sólido", why: r`La masa interna del disco se mueve lentamente y almacena poca energía: $I_\text{disco} = \frac12 mR^2$ vs $I_\text{anillo} = mR^2$.` },
                { t: "almacenan lo mismo", why: "La masa alejada del eje cuenta más, porque la energía crece con la velocidad al cuadrado." },
              ],
              explain: r`$I_\text{anillo} = mR^2$ es el doble de $I_\text{disco} = \frac12 mR^2$, por lo que en el mismo giro el anillo almacena el doble de energía. Por eso los viejos volantes de las máquinas de vapor tenían llantas pesadas y radios delgados. (Los volantes modernos también deben soportar enormes tensiones, lo que complica el diseño).`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Tierra giratoria",
              prompt: r`El momento de inercia de la Tierra es de aproximadamente $8.0 \times 10^{37}$ kg·m² y gira una vez al día ($\omega = 7.3 \times 10^{-5}$ rad/s). ¿Cuál es su energía cinética rotacional, en unidades de $10^{29}$ J? (1 decimal).`,
              unit: r`$\times 10^{29}$ J`,
              answer: (0.5 * 8e37 * 7.3e-5 ** 2) / 1e29,
              tol: 0.05,
              wrong: [{ v: (8e37 * 7.3e-5 ** 2) / 1e29, tol: 0.05, why: r`No te olvides del $\frac12$.` }, { v: (0.5 * 8e37 * 7.3e-5) / 1e29, tol: 1e10, why: r`Cuadrar la velocidad angular: $\omega^2 = 5.3 \times 10^{-9}$.` }],
              hint: r`$\omega^2 = (7.3 \times 10^{-5})^2 \approx 5.3 \times 10^{-9}$.`,
              explain: r`$\frac12 \times 8 \times 10^{37} \times 5.3 \times 10^{-9} \approx 2.1 \times 10^{29}$ J, varios cientos de millones de años de uso total de energía por parte de la humanidad al ritmo actual. Las mareas de la Luna aprovechan una pequeña fracción de ella, frenando lentamente el giro de la Tierra y alargando el día unos 2 milisegundos por siglo.`,
            },
          ],
          recap: [
            r`$\tau = I\alpha$ es la segunda ley de rotación de Newton.`,
            r`Energía cinética rotacional: $\frac12 I\omega^2$; para un disco macizo, $\frac14 m v_\text{borde}^2$.`,
            "El almacenamiento de un volante está limitado por la velocidad a la que puede ir su borde antes de estallar.",
          ],
        },
        {
          id: 'rolling',
          title: "Enrollar y desenrollar",
          summary: "División de energía, yo-yos y bolas de bolos.",
          icon: 'target',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Dos tipos de movimiento",
              prompt: "Una pelota rueda por una pendiente sin resbalar. ¿A qué tipo de energía va su altura perdida?",
              choices: [
                { t: "Tanto avanzar (traslación) como girar (rotación)", ok: true },
                { t: "Sólo avanzando", why: "Rodar también significa girar, y el giro conlleva energía: por eso los objetos que ruedan son más lentos que los que se deslizan." },
                { t: "Solo girando", why: "La pelota también desciende por la pendiente en su conjunto." },
              ],
              explain: r`Un objeto rodante comparte su energía: $\frac12 mv^2$ para moverse y $\frac12 I\omega^2$ para girar, con $v = R\omega$ cuando no hay deslizamiento. Cuanto más lejos está su masa del eje, mayor es la reja que gira y más lento rueda. Por eso en la carrera anterior la bola sólida venció al aro.`,
            },
            { /*anim:rotation*/
              type: 'explain',
              kicker: "Explora",
              title: "Cada punto de una rueda rodante",
              body: r`Una rueda rueda hacia la derecha sin patinar. Las flechas muestran la velocidad de ocho puntos de su borde y de su centro. Observa cómo se agregan las dos partes: primero el {blue: que se desliza}, que es el mismo en todas partes, luego el {coral: que gira}, que rodea el borde, y luego su {violet:sum}.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.2, xmax: 9.6, ymin: -0.35, ymax: 3.3, grid: false, axes: false, maxWidth: 620,
                animate: { param: 't', speed: 1, max: 15, autoplay: true },
                extra: ({ plot, p, s }) => {
                  // one full turn per loop, so the restart is seamless
                  const R = 1.1, v = (2 * Math.PI * R) / 15, stage = Math.floor(p.t / 5), cx = 1.4 + v * p.t, cy = R, rot = -(cx - 1.4) / R, els = [];
                  const arrow = (x0, y0, dx, dy, col) => { const X0 = plot.X(x0), Y0 = plot.Y(y0), X1 = plot.X(x0 + dx), Y1 = plot.Y(y0 + dy), L = Math.hypot(X1 - X0, Y1 - Y0); if (L < 3) return null; const a = Math.atan2(Y1 - Y0, X1 - X0), h = Math.min(9, L / 2); return s('path', { d: `M${X0} ${Y0}L${X1} ${Y1}M${X1 - h * Math.cos(a - 0.45)} ${Y1 - h * Math.sin(a - 0.45)}L${X1} ${Y1}L${X1 - h * Math.cos(a + 0.45)} ${Y1 - h * Math.sin(a + 0.45)}`, fill: 'none', stroke: `var(--${col})`, 'stroke-width': 2.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); };
                  els.push(s('line', { x1: plot.X(-0.2), x2: plot.X(9.6), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink-2)', 'stroke-width': 2.5 }));
                  els.push(s('circle', { cx: plot.X(cx), cy: plot.Y(cy), r: plot.X(R) - plot.X(0), class: 'fl-surface', stroke: 'var(--ink-2)', 'stroke-width': 2.5 }));
                  const L = 1.0; // arrow length for the centre's speed
                  const pts = [[0, 0]];
                  for (let k = 0; k < 8; k++) { const a = rot + (k * Math.PI) / 4; pts.push([R * Math.cos(a), R * Math.sin(a)]); }
                  for (const [rx, ry] of pts) {
                    els.push(s('circle', { cx: plot.X(cx + rx), cy: plot.Y(cy + ry), r: 3.5, class: 'fl-ink' }));
                    // spinning clockwise: velocity ω × r = (ry, -rx) · (v/R)
                    const tx = (L * ry) / R, ty = (-L * rx) / R;
                    const el = stage === 0 ? arrow(cx + rx, cy + ry, L, 0, 'blue') : stage === 1 ? arrow(cx + rx, cy + ry, tx, ty, 'coral') : arrow(cx + rx, cy + ry, L + tx, ty, 'violet');
                    if (el) els.push(el);
                  }
                  if (stage === 2) els.push(s('circle', { cx: plot.X(cx), cy: plot.Y(0), r: 6, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 2 }));
                  return els;
                },
                readout: (p) => ["{blue:sliding}: cada punto avanza a la velocidad del centro $v$", "{coral:spinning}: cada punto de la llanta se mueve a una velocidad $v$ (sin deslizamiento)", "{violet:both}: la parte superior se mueve en $2v$, el punto inferior está momentáneamente en reposo"][Math.floor(p.t / 5) % 3],
              },
              after: r`Rodar es deslizarse más girar, y "sin deslizarse" significa que la velocidad de giro en el borde coincide exactamente con la velocidad de avance. En la parte inferior se cancelan, por lo que el punto de contacto está en reposo en ese instante; en la parte superior añaden, dando $2v$. En suma, cada flecha forma ángulo recto con la línea que une su punta con el punto de contacto, y es proporcional a su longitud: en ese instante, toda la rueda simplemente gira alrededor del punto que toca el suelo.`,
            },
            {
              type: 'numeric',
              title: "La acción giratoria",
              prompt: r`Para una esfera sólida rodante ($I = \frac25 mR^2$), ¿qué fracción de su energía cinética es rotacional? (3 decimales).`,
              hint: r`En movimiento: $\frac12 mv^2$. Hilatura: $\frac12 \cdot \frac25 mR^2 \cdot \frac{v^2}{R^2} = \frac15 mv^2$. Cuota giratoria $= \frac{1/5}{1/2 + 1/5}$.`,
              answer: 2 / 7,
              tol: 0.001,
              wrong: [{ v: 0.4, tol: 0.001, why: r`Rotacional: $\frac12 \cdot \frac25 mv^2 = \frac15 mv^2$. Total: $\frac12 mv^2 + \frac15 mv^2 = \frac{7}{10}mv^2$. Dividir.` }, { v: 0.5, tol: 0.001, why: "Se trata de un aro que tiene toda su masa en el borde." }],
              explain: r`$= \frac15 mv^2$ rotacional, $= \frac12 mv^2$ traslacional, $= \frac{7}{10} mv^2$ total, por lo que la participación rotacional es $\frac{2}{7} \approx 0.286$. Un disco da $\frac13$ y un aro $\frac12$: el orden de la carrera rodante.`,
            },
            {
              type: 'interactive',
              title: "Frena el yo-yo",
              body: r`Un yo-yo es un disco (de 3 cm de radio) que desenrolla su cuerda desde un eje delgado de radio $r$. Su aceleración hacia abajo es $a = \dfrac{g}{1 + R^2/(2r^2)}$. Elige el radio del eje para que el yo-yo caiga con una aceleración de aproximadamente **una décima parte de $g$** (entre 0,8 y 1,0 m/s²).`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.5, xmax: 1.5, ymin: -1.5, ymax: 1.5, grid: false, axes: false, maxWidth: 260,
                params: { r: { min: 0.3, max: 3, step: 0.05, value: 1.5, label: "radio del eje", color: 'coral', format: (v) => `${v.toFixed(2)} cm` } },
                extra: ({ plot, p, s }) => [
                  s('line', { x1: plot.X(-p.r / 3), y1: plot.Y(1.5), x2: plot.X(-p.r / 3), y2: plot.Y(0), stroke: 'var(--ink)', 'stroke-width': 2 }),
                  s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 3 }),
                  s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(p.r / 3) - plot.X(0), class: 'fl-coral', stroke: 'var(--ink)', 'stroke-width': 1 }),
                ],
                readout: (p) => `Aceleración **${yoyoA(p.r).toFixed(2)} m/s²** (${(yoyoA(p.r) / 9.8 * 100).toFixed(0)}% de g)`,
                goal: (p) => yoyoA(p.r) >= 0.8 && yoyoA(p.r) <= 1.0,
                hint: r`Necesitas $1 + \frac{R^2}{2r^2} \approx 10$, entonces $r^2 \approx \frac{R^2}{18}$.`,
                solution: { r: 0.7 },
              },
              explain: r`Con $r \approx 0.7$ cm, $\frac{R^2}{2r^2} \approx 9$, entonces $a \approx \frac{g}{10}$. Un eje delgado significa que el yo-yo debe girar muy rápido para caer un poco, por lo que casi toda su energía se destina a girar. Ese giro almacenado es lo que le permite volver a subir por la cuerda, o "dormir" en la parte inferior cuando la cuerda se enrolla sin apretar alrededor del eje.`,
            },
            {
              type: 'numeric',
              title: "Un aro rodante",
              prompt: r`Un aro ($I = mR^2$) rueda sin deslizarse por la misma caída de 1,4 m. Su energía cinética es $\frac12 mv^2 + \frac12 I\omega^2 = mv^2$. ¿A qué velocidad se mueve en el fondo, en m/s? ($g = 9.8$ m/s².)`,
              unit: 'm/s',
              answer: Math.sqrt(9.8 * 1.4),
              tol: 0.02,
              wrong: [{ v: Math.sqrt(2 * 9.8 * 1.4), tol: 0.02, why: r`Es un objeto deslizante (sin fricción), $\sqrt{2gh}$. Un aro que rueda pone la mitad de su energía en girar.` }, { v: Math.sqrt((10 / 7) * 9.8 * 1.4), tol: 0.02, why: "Esa es la bola sólida. Un aro tiene toda su masa en el borde, por lo que se destina más energía al giro." }],
              hint: r`$mgh = mv^2$, entonces $v = \sqrt{gh}$.`,
              explain: r`$v = \sqrt{gh} = \sqrt{13.72} \approx 3.70$ m/s, contra 4,43 m/s para una bola sólida y 5,24 m/s para un deslizamiento sin fricción. La mitad de la energía del aro está encerrada en el giro, razón por la cual siempre llega el último en la carrera.`,
            },
            {
              type: 'mcq',
              title: "Patina y luego rueda",
              prompt: r`Se lanza una bola de bolos para que comience **deslizándose** por la pista sin girar. ¿Qué pasa después?`,
              choices: [
                { t: "La fricción frena su deslizamiento y acelera su giro hasta que rueda sin resbalar, un poco más lento de lo que empezó.", ok: true },
                { t: "Se desliza todo el camino por el carril.", why: "La fricción con la pista actúa en la parte inferior de la pelota, creando un momento de fuerza que la hace girar." },
                { t: "Se acelera cuando comienza a rodar.", why: "La fricción quita energía cinética mientras la pelota patina; sólo puede perder velocidad." },
              ],
              explain: r`La fricción en la parte inferior de la pelota empuja hacia atrás, ralentizándola y también ejerce un momento de fuerza que la hace girar hacia arriba. Una vez que el giro coincide con la velocidad ($v = R\omega$), el derrape se detiene y la bola rueda. Los jugadores de bolos usan esto deliberadamente, agregando giro lateral para que la bola se enganche en los bolos cuando comience a rodar.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Cinco séptimos",
              prompt: r`El momento de fuerza de la fricción alrededor del punto de contacto es cero, por lo que el momento angular de la bola alrededor de ese punto se conserva: $mRv_0 = mRv + I\omega$, con $I = \frac25 mR^2$ y finalmente $\omega = v/R$. Una pelota comienza a deslizarse a 7 m/s sin girar. ¿A qué velocidad se mueve una vez que rueda sin resbalar?`,
              unit: 'm/s',
              answer: 5,
              wrong: [{ v: 7, why: "La fricción lo frena durante el derrape: no puede mantener toda su velocidad." }, { v: 7 * Math.sqrt(5 / 7), tol: 0.02, why: "La energía no se conserva durante el derrape (la fricción convierte una parte en calor). Utilice el momento angular sobre el punto de contacto." }],
              hint: r`$v_0 = v + \frac25 v = \frac75 v$.`,
              explain: r`$Rv_0 = Rv + \frac25 R^2 \cdot \frac{v}{R}$ da $v_0 = \frac75 v$, por lo que $v = \frac57 \times 7 = 5$ m/s. Cualquiera que sea la velocidad inicial, una bola sólida que se desliza siempre termina rodando a $\frac57$ de la misma. La energía cinética perdida, $\frac27$ del original, se convierte en calor al derrapar.`,
            },
          ],
          recap: [
            "Rodar divide la energía cinética entre traslación y rotación (2/7 de rotación para una esfera sólida).",
            "Un yo-yo con un eje delgado pone casi toda su energía en girar y cae lentamente.",
            "Una bola que se desliza termina rodando a 5/7 de su velocidad inicial (momento angular alrededor del punto de contacto).",
          ],
        },
        {
          id: 'ladder',
          title: "¿Se deslizará la escalera?",
          summary: "Equilibrio de fuerzas y pares",
          icon: 'up',
          steps: [
            {
              type: 'explain',
              title: "Un clásico de la estática",
              body: r`Una escalera uniforme se apoya contra una pared lisa. Sobre él actúan tres cosas: su peso en el centro, un empujón de la pared (horizontal, ya que la pared es lisa) y el suelo, que empuja hacia arriba y también agarra con fricción. Para que la escalera permanezca en su sitio, las fuerzas deben equilibrarse **y** los pares deben equilibrarse.

Tomando torques sobre el pie, el empuje de la pared debe ser $\frac{W}{2\tan\theta}$, donde $\theta$ es el ángulo entre la escalera y el piso. La fricción en el piso debe proporcionar exactamente esa fuerza horizontal y puede proporcionar como máximo $\mu W$. Entonces la escalera aguanta si
$$\mu \ge \frac{1}{2\tan\theta}.$$`,
            },
            {
              type: 'numeric',
              title: "Sesenta grados",
              widget: {
                kind: 'figure', h: 270, label: "Una escalera a 60° del suelo con su peso, el empuje de la pared, el empuje del suelo y la fricción.", maxWidth: 460,
                draw: () => {
                  const g = 240, W = 420, L = 220, a = Math.PI / 3, foot = [W - L * Math.cos(a), g], top = [W, g - L * Math.sin(a)], M = Dw.mid(foot, top);
                  return [Dw.box(W, 20, 30, g - 20, 'surface-2', { rx: 0 }), Dw.seg([W, 20], [W, g], { width: 3 }), ...Dw.ground(120, 470, g),
                    Dw.seg(foot, top, { color: 'amber', width: 8 }), ...Dw.angle(foot, [foot[0] + 80, g], top, { r: 40, text: '60°', color: 'amber', lr: 60 }),
                    Dw.pointer(M[0], M[1], M[0], M[1] + 60, 'violet', 3), Dw.label(M[0] + 8, M[1] + 52, "peso", { size: 13, anchor: 'start', color: 'violet' }),
                    Dw.pointer(top[0], top[1], top[0] - 60, top[1], 'teal', 3), Dw.label(top[0] - 64, top[1] - 8, "empujón de pared", { size: 13, anchor: 'end', color: 'teal' }),
                    Dw.pointer(foot[0], g, foot[0], g - 60, 'blue', 3), Dw.label(foot[0] - 8, g - 50, "empuje del piso", { size: 13, anchor: 'end', color: 'blue' }),
                    Dw.pointer(foot[0], g - 4, foot[0] + 55, g - 4, 'coral', 3), Dw.label(foot[0] + 30, g + 30, "fricción", { size: 13, color: 'coral' })];
                },
              },
              prompt: r`¿Qué coeficiente de fricción se necesita para sostener una escalera a 60° del piso? (3 decimales).`,
              hint: r`De la diapositiva anterior: la escalera se sostiene si $\mu \ge \frac{1}{2\tan\theta}$. Pon $\theta = 60°$, con $\tan 60° \approx 1.732$.`,
              answer: 1 / (2 * Math.tan(Math.PI / 3)),
              tol: 0.002,
              explain: r`$\frac{1}{2\tan 60°} = \frac{1}{2 \times 1.732} \approx 0.289$. Los pies de goma sobre un suelo seco lo consiguen fácilmente.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "¿Qué tan superficial puede llegar a ser?",
              prompt: r`El suelo ofrece $\mu = 0.4$. Baje la escalera y encuentre el ángulo **más pequeño** en el que todavía no se resbale.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.5, xmax: 4.5, ymin: -0.5, ymax: 4, grid: false, axes: false, maxWidth: 380, pad: 6,
                params: { th: { min: 30, max: 85, step: 0.05, value: 65, label: "ángulo con el suelo", color: 'amber', format: (v) => `${v.toFixed(2)}°` } },
                extra: ({ plot, p, s, arrow }) => { const t = (p.th * Math.PI) / 180, L = 3.8, x0 = L * Math.cos(t), need = 1 / (2 * Math.tan(t)), ok = need <= 0.4 + 1e-9; return [s('line', { x1: plot.X(-0.5), x2: plot.X(4.5), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink-2)', 'stroke-width': 3 }), s('line', { x1: plot.X(0), x2: plot.X(0), y1: plot.Y(0), y2: plot.Y(4), stroke: 'var(--ink-2)', 'stroke-width': 3 }), s('line', { x1: plot.X(x0), y1: plot.Y(0), x2: plot.X(0), y2: plot.Y(L * Math.sin(t)), stroke: ok ? 'var(--amber)' : 'var(--error)', 'stroke-width': 7, 'stroke-linecap': 'round' }), arrow(plot.X(x0), plot.Y(0.15), plot.X(x0 - Math.min(2, 2 * need)), plot.Y(0.15), { color: 'var(--teal)', width: 3 }), arrow(plot.X(x0 / 2), plot.Y((L * Math.sin(t)) / 2), plot.X(x0 / 2), plot.Y((L * Math.sin(t)) / 2 - 1), { color: 'var(--coral)', width: 3 })]; },
                readout: (p) => { const need = 1 / (2 * Math.tan((p.th * Math.PI) / 180)); return `fricción necesaria **μ = ${need.toFixed(3)}** (flecha verde azulado) · disponible 0,400 · ${need <= 0.4 + 1e-9 ? "seguro" : "**¡se resbala!**"}`; },
                goal: (p) => Math.abs(p.th - 51.34) < 0.1,
                hint: r`Necesitas $\tan\theta = \frac{1}{2 \times 0.4} = 1.25$.`,
                solution: { th: 51.34 },
              },
              explain: r`$\tan\theta = 1.25$ da $\theta \approx 51.3°$. Debajo de eso, la pared empuja más fuerte de lo que la fricción puede soportar y el pie se desliza hacia afuera. Cuanto menos profunda es la escalera, más tiene que empujar la pared para detener su rotación y más fricción se necesita.`,
            },
            {
              type: 'mcq',
              title: "La regla del 4 a 1",
              prompt: r`Las guías de seguridad dicen que el pie debe estar 1 unidad hacia afuera por cada 4 unidades hacia arriba ($\tan\theta = 4$, aproximadamente 76°). ¿Cuánta fricción necesita una escalera desnuda en ese ángulo?`,
              hint: r`Misma regla: $\mu = \frac{1}{2\tan\theta}$, ahora con $\tan\theta = 4$.`,
              choices: [
                { t: "Sólo 0,125, lo que deja un gran margen de seguridad", ok: true },
                { t: '0.5', why: r`$\frac{1}{2 \times 4} = 0.125$.` },
                { t: "Ninguno en absoluto", why: "Cualquier inclinación necesita algo de fricción (a menos que la escalera esté vertical, lo cual es inestable en otros sentidos)." },
              ],
              explain: r`$\frac{1}{2 \times 4} = 0.125$. El margen importa, porque una persona escalando lo cambia todo, como muestra la siguiente pregunta.`,
            },
            {
              type: 'numeric',
              title: "Alguien en la cima",
              widget: {
                kind: 'figure', h: 270, label: "La escalera de nuevo a 60°, ahora con una persona del mismo peso parada en lo alto", maxWidth: 460,
                draw: () => {
                  const g = 240, W = 420, L = 220, a = Math.PI / 3, foot = [W - L * Math.cos(a), g], top = [W, g - L * Math.sin(a)], M = Dw.mid(foot, top), P = Dw.mid(foot, top, 0.78);
                  return [Dw.box(W, 20, 30, g - 20, 'surface-2', { rx: 0 }), Dw.seg([W, 20], [W, g], { width: 3 }), ...Dw.ground(120, 470, g),
                    Dw.seg(foot, top, { color: 'amber', width: 8 }), ...Dw.angle(foot, [foot[0] + 80, g], top, { r: 40, text: '60°', color: 'amber', lr: 60 }),
                    Dw.circle([P[0] - 22, P[1] - 62], 10, { fill: 'ink-2', stroke: 'ink-2', soft: false }), Dw.seg([P[0] - 22, P[1] - 52], [P[0] - 18, P[1] - 18], { color: 'ink-2', width: 4 }), Dw.seg([P[0] - 18, P[1] - 18], P, { color: 'ink-2', width: 4 }), Dw.seg([P[0] - 21, P[1] - 42], [P[0] + 2, P[1] - 30], { color: 'ink-2', width: 3 }),
                    Dw.pointer(M[0], M[1], M[0], M[1] + 60, 'violet', 3), Dw.label(M[0] + 10, M[1] + 40, "escalera: W", { size: 13, anchor: 'start', color: 'violet' }),
                    Dw.pointer(P[0] - 40, P[1] - 30, P[0] - 40, P[1] + 30, 'violet', 3), Dw.label(P[0] - 48, P[1] + 20, "persona: W", { size: 13, anchor: 'end', color: 'violet' }),
                    Dw.pointer(foot[0], g - 4, foot[0] + 55, g - 4, 'coral', 3), Dw.label(foot[0] + 30, g + 30, "¿fricción: ?", { size: 13, color: 'coral' })];
                },
              },
              prompt: r`En lo alto hay una persona con el mismo peso que la escalera. La fricción necesaria se convierte en $\frac{\frac12 + 1}{2\tan\theta}$. A 60°, ¿qué coeficiente de fricción se necesita ahora? (2 decimales.)`,
              answer: 1.5 / (2 * Math.tan(Math.PI / 3)),
              tol: 0.01,
              explain: r`$\frac{1.5}{2 \times 1.732} \approx 0.43$: la mitad que con la escalera desnuda. Cuanto más alto se sube, más fricción se necesita: las escaleras tienden a resbalar cuando el escalador está cerca de la cima.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Pie de la escalera",
              prompt: r`¿Por qué ayuda tener a alguien parado en el último peldaño mientras subes?`,
              choices: [
                { t: "Su peso en el pie agrega fuerza normal (por lo tanto, más fricción) sin agregar mucho momento de fuerza", ok: true },
                { t: "Hace la escalera más ligera", why: "Hace que el sistema sea más pesado, pero en el lugar correcto." },
                { t: "Empuja la escalera contra la pared.", why: "El beneficio proviene de la fricción adicional en el pie." },
              ],
              explain: r`El peso justo en el pie casi no tiene brazo de palanca alrededor del pie, por lo que apenas aumenta el empuje de la pared, pero presiona el pie hacia abajo y aumenta la fricción máxima $\mu N$. Barato y eficaz.`,
            },
          ],
          recap: [
            r`Una escalera inclinada aguanta si $\mu \ge \frac{1}{2\tan\theta}$ (escalera uniforme, pared lisa).`,
            "Los ángulos menos profundos necesitan más fricción; Los escaladores que se encuentran cerca de la cima necesitan aún más.",
            "Estática: equilibra fuerzas y pares.",
          ],
        },
      ],
    },
  ],
};
