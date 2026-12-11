import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
const M = 0.2, ARM = 0.05, I = 1e-4, G = 9.8; // toy gyroscope
const omegaP = (w) => (M * G * ARM) / (I * w); // precession rate (rad/s)

const leanDeg = (v, rad) => (Math.atan((v * v) / (9.8 * rad)) * 180) / Math.PI;
// reaction wheel: satellite I = 500 kg·m², wheel I = 0.05 kg·m²; satellite turn (degrees) in 60 s for a wheel speed in rpm
const satTurn = (rpm) => (((0.05 * rpm * 2 * Math.PI) / 60 / 500) * 60 * 180) / Math.PI;

export default {
  id: 'gyroscopes',
  subject: 'physics',
  title: "Peonzas y giróscopos",
  level: "Avanzado",
  cover: 'gyroscopes',
  tagline: "Por qué las cosas que giran se niegan a caer, cómo se tambalea el eje de la Tierra, cómo las bicicletas se equilibran y las naves espaciales giran.",
  description: r`Una peonza parece desafiar la gravedad, dando vueltas lentamente en lugar de caer. Aprenda a tratar el momento angular como un vector, descubra por qué el torque hace que los objetos que giran precedan, vea cómo el eje de la Tierra traza un círculo cada 26.000 años, conozca la extraña inestabilidad de la rotación alrededor del eje medio de un objeto y vea cómo las bicicletas, las naves espaciales y los teléfonos ponen a trabajar el giro.`,
  prereq: "Rotación y momento de fuerza",
  chapters: [
    {
      title: "Precesión",
      summary: "El par gira, en lugar de caer.",
      lessons: [
        {
          id: 'vector',
          title: "El giro tiene una dirección",
          summary: "Momento angular como vector",
          icon: 'up',
          steps: [
            {
              type: 'explain',
              title: "La regla de la mano derecha",
              body: r`El momento angular no es sólo un número: apunta a lo largo del eje de rotación. Doble los dedos de su mano derecha en la dirección de giro y su pulgar apunte a lo largo del momento angular $\mathbf L = I\boldsymbol\omega$.

Así como una fuerza cambia de momento ($\mathbf F = \frac{d\mathbf p}{dt}$), un par cambia de momento angular:
$$\boldsymbol\tau = \frac{d\mathbf L}{dt}$$
Fundamentalmente, el cambio se produce en la dirección del **par**, que no tiene por qué ser la dirección de $\mathbf L$.`,
            },
            {
              type: 'mcq',
              title: "Rueda giratoria en tus manos",
              prompt: r`Sostenga una rueda de bicicleta por su eje mientras gira rápido y luego intente inclinar el eje. ¿Qué sientes?`,
              choices: [
                { t: "Se resiste y se tuerce hacia un lado en una dirección inesperada.", ok: true },
                { t: "Se inclina tan fácilmente como cuando no está girando.", why: "Una rueda que gira rápidamente tiene un gran momento angular. Cambiar su dirección requiere un gran torque y la respuesta es lateral." },
                { t: "se acelera", why: "La inclinación no cambia la velocidad de giro. Cambia la dirección del momento angular." },
              ],
              explain: r`Cambiar la dirección de un gran momento angular requiere un gran par y el eje oscila en ángulo recto con respecto a la forma en que empuja. Esa respuesta lateral es el corazón de cada giroscopio. (Pruébelo de pie sobre una silla giratoria: inclinar la rueda hace girar, porque se conserva el momento angular total).`,
            },
            {
              type: 'numeric',
              title: "¿Cuánto giro?",
              prompt: r`Una rueda de bicicleta tiene un momento de inercia $0.1$ kg·m² y gira a 50 rad/s. ¿Cuál es el tamaño de su momento angular, en kg·m²/s?`,
              unit: 'kg·m²/s',
              answer: 5,
              wrong: [{ v: 500, why: r`$L = I\omega = 0.1 \times 50$.` }, { v: 125, why: r`Eso es como $\frac12 I\omega^2$, la energía. El momento angular es $I\omega$.` }],
              explain: r`$L = I\omega = 0.1 \times 50 = 5$ kg·m²/s, apuntando a lo largo del eje según la regla de la mano derecha.`,
            },
            {
              type: 'numeric',
              title: "Girando el eje",
              widget: {
                kind: 'figure', h: 240, label: "La antigua flecha del momento angular y la nueva a 90°, ambas de longitud 5, con el cambio dibujado de punta a punta.", maxWidth: 460,
                draw: () => {
                  const O = [190, 210], A = [390, 210], B = [190, 30];
                  return [Dw.pointer(O[0], O[1], A[0], A[1], 'blue', 4), Dw.pointer(O[0], O[1], B[0], B[1], 'teal', 4), Dw.rightAngle(O, A, B, 16),
                    Dw.pointer(A[0], A[1], B[0] + 8, B[1] + 8, 'coral', 3.5), Dw.label(300, 228, "viejo L = 5", { size: 14, color: 'blue', weight: 700 }), Dw.label(176, 120, "nuevo L = 5", { size: 14, color: 'teal', weight: 700, anchor: 'end' }),
                    Dw.label(304, 106, "cambio en L: 5√2", { size: 14, color: 'coral', weight: 700, anchor: 'start' })];
                },
              },
              prompt: r`Esa rueda ($L = 5$ kg·m²/s a lo largo del eje) se gira de modo que su eje apunte $90°$ en dirección opuesta, en 0,5 s. El cambio en $\mathbf L$ es un vector de la flecha antigua a la nueva, de longitud $5\sqrt2$. ¿Qué par promedio se necesita, en N·m? (1 decimal).`,
              hint: r`El par es la tasa de cambio del momento angular: $\tau = \frac{\Delta L}{\Delta t} = \frac{5\sqrt2}{0.5}$.`,
              unit: 'N·m',
              answer: 5 * Math.SQRT2 / 0.5,
              tol: 0.1,
              wrong: [{ v: 0, why: r`El tamaño de $\mathbf L$ no cambia, pero su dirección cambia, y eso es un cambio en el vector.` }, { v: 10, tol: 0.1, why: r`El cambio no es $5$: restar dos flechas perpendiculares de longitud 5 da una flecha de longitud $5\sqrt2$.` }],
              explain: r`$\tau = \frac{|\Delta \mathbf L|}{\Delta t} = \frac{5\sqrt2}{0.5} \approx 14.1$ N·m, como sostener una bolsa de 2 kg con el brazo extendido, aunque la rueda nunca acelera ni desacelera. Simplemente cambiar la dirección de un gran momento angular requiere un gran par.`,
            },
            {
              type: 'interactive',
              title: "Apunta la flecha",
              body: r`Una rueda de bicicleta (2 kg, radio 0,3 m, entonces $I = \tfrac12 mr^2 = 0.09$ kg·m²) está frente a ti. Girando **en el sentido contrario a las agujas del reloj** como lo ves, su momento angular apunta **fuera de la pantalla** (⊙); en el sentido de las agujas del reloj (⊗). Configura el giro para dar $L = +5$ kg·m²/s, fuera de la pantalla.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.3, xmax: 1.3, ymin: -1.3, ymax: 1.3, grid: false, axes: false, maxWidth: 300,
                params: { rpm: { min: -1000, max: 1000, step: 1, value: -200, label: "girar (+ = en sentido antihorario)", color: 'violet', format: (v) => `${v} rpm` } },
                extra: ({ plot, p, s }) => { const out = [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 8 })]; for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; out.push(s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(Math.cos(a)), y2: plot.Y(Math.sin(a)), stroke: 'var(--ink-3)', 'stroke-width': 1.2 })); } if (p.rpm !== 0) { const dir = Math.sign(p.rpm), a0 = 0.3, a1 = 2.4, r = 1.18, pts = Array.from({ length: 30 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / 29; return [r * Math.cos(dir > 0 ? a : -a), r * Math.sin(dir > 0 ? a : -a)]; }); out.push(s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 4 })); const [xe, ye] = pts[29], [xp, yp] = pts[26]; out.push(s('circle', { cx: plot.X(xe), cy: plot.Y(ye), r: 7, class: 'fl-coral' })); out.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 22, class: 'fl-card', stroke: 'var(--violet)', 'stroke-width': 3 })); out.push(dir > 0 ? s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 6, class: 'fl-violet' }) : s('path', { d: `M${plot.X(-0.11)} ${plot.Y(-0.11)} L${plot.X(0.11)} ${plot.Y(0.11)} M${plot.X(-0.11)} ${plot.Y(0.11)} L${plot.X(0.11)} ${plot.Y(-0.11)}`, stroke: 'var(--violet)', 'stroke-width': 4 })); } return out; },
                readout: (p) => { const w = (p.rpm * 2 * Math.PI) / 60; return `ω = ${w.toFixed(1)} rad/s · L = Iω = **${(0.09 * w).toFixed(2)} kg·m²/s** ${p.rpm > 0 ? "(fuera de la pantalla ⊙)" : p.rpm < 0 ? "(en la pantalla ⊗)" : ''}`; },
                goal: (p) => Math.abs((0.09 * p.rpm * 2 * Math.PI) / 60 - 5) < 0.05,
                hint: "ω = L/I = 5/0,09 rad/s; convertir a rpm con × 60 / 2π.",
                solution: { rpm: 531 },
              },
              explain: r`$\omega = 5/0.09 \approx 55.6$ rad/s, aproximadamente **530 rpm** en sentido antihorario. Invertir el giro invierte la flecha: el momento angular es un vector y su dirección (dada por la regla de la mano derecha) es lo que un giroscopio mantiene fijo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Gira la rueda",
              body: r`Te sientas en una silla giratoria sosteniendo esa rueca con su eje vertical, momento angular de 5 kg·m²/s apuntando **hacia arriba**. Giras la rueda al revés, de modo que su momento angular apunte **hacia abajo**.`,
              prompt: r`¿Cuánto momento angular ganan usted y la silla (apuntando hacia arriba), en kg·m²/s?`,
              hint: r`La rueda pasa de $+5$ (arriba) a $-5$ (abajo): un cambio de $-10$. El total no puede cambiar, por lo que usted y la silla deben obtener lo contrario.`,
              unit: 'kg·m²/s',
              answer: 10,
              wrong: [{ v: 5, why: "El momento angular de la rueda cambia de +5 a −5: un cambio de 10, que debes compensar." }, { v: 0, why: "El momento angular total debe permanecer en +5 (arriba). La rueda ahora tiene −5, por lo que necesitas +10." }],
              explain: r`El total debe permanecer $+5$ (sin torsión exterior sobre la vertical). La rueda ahora tiene $-5$, por lo que usted y la silla deben tener $+10$: comienza a girar en la dirección en la que solía girar la rueda. Esta demostración clásica (a menudo realizada en conferencias de física) muestra que el momento angular es un **vector** conservado.`,
            },
          ],
          recap: [
            "El momento angular apunta a lo largo del eje de giro (regla de la mano derecha).",
            r`El par cambia el momento angular: $\boldsymbol\tau = d\mathbf L/dt$.`,
            "El cambio se produce en la dirección del par, a menudo en dirección lateral al giro.",
          ],
        },
        {
          id: 'precession',
          title: "Desafiando la gravedad",
          summary: "¿Por qué encabeza la precesión?",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "De lado, no hacia abajo",
              body: r`El eje de un giroscopio descansa sobre un pivote en un extremo, que sobresale horizontalmente. La gravedad tira del disco giratorio hacia abajo, creando un par $\tau = mgr$ alrededor del pivote. Pero ese par apunta **horizontalmente**, en ángulo recto con respecto al eje. Entonces, en lugar de caer, el momento angular oscila hacia un lado: el eje gira alrededor del pivote en un círculo horizontal. Esto es **precesión**, a un ritmo
$$\Omega = \frac{\tau}{L} = \frac{mgr}{I\omega}$$`,
            },
            { /*anim:gyroscopes*/
              type: 'explain',
              kicker: "Explora",
              title: "Torque gira la flecha",
              body: r`Visto desde arriba: el eje de un giroscopio sobresale horizontalmente del pivote (el punto), por lo que su momento angular $\mathbf L$ ({blue:flecha azul}) también es horizontal. El par de gravedad $\boldsymbol\tau$ ({coral:flecha de coral}) también es horizontal, pero **en ángulo recto** con respecto al eje. En cada momento, el par añade una pequeña pieza $\boldsymbol\tau\,\Delta t$ a $\mathbf L$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.4, xmax: 2.4, ymin: -2.4, ymax: 2.4, grid: false, axes: false, maxWidth: 360,
                animate: { param: 't', speed: 1, max: 2 * Math.PI / 0.35, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const Om = 0.35, a = Om * p.t, Lm = 1.6, els = [];
                  const arrow = (x0, y0, x1, y1, col, wd, op = 1) => { const X0 = plot.X(x0), Y0 = plot.Y(y0), X1 = plot.X(x1), Y1 = plot.Y(y1), a2 = Math.atan2(Y1 - Y0, X1 - X0), h = 11; return s('path', { d: `M${X0} ${Y0}L${X1} ${Y1}M${X1 - h * Math.cos(a2 - 0.45)} ${Y1 - h * Math.sin(a2 - 0.45)}L${X1} ${Y1}L${X1 - h * Math.cos(a2 + 0.45)} ${Y1 - h * Math.sin(a2 + 0.45)}`, fill: 'none', stroke: `var(--${col})`, 'stroke-width': wd, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: op }); };
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(Lm) - plot.X(0), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }));
                  // earlier positions of L, fading
                  for (let k = 1; k <= 5; k++) { const b = a - 0.3 * k; els.push(arrow(0, 0, Lm * Math.cos(b), Lm * Math.sin(b), 'blue', 2, 0.5 - 0.08 * k)); }
                  // the axle and the spinning disc, seen edge-on from above
                  const ux = Math.cos(a), uy = Math.sin(a);
                  els.push(s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(1.1 * ux), y2: plot.Y(1.1 * uy), stroke: 'var(--ink-2)', 'stroke-width': 4, 'stroke-linecap': 'round' }));
                  els.push(s('line', { x1: plot.X(1.1 * ux - 0.45 * uy), y1: plot.Y(1.1 * uy + 0.45 * ux), x2: plot.X(1.1 * ux + 0.45 * uy), y2: plot.Y(1.1 * uy - 0.45 * ux), stroke: 'var(--amber)', 'stroke-width': 9, 'stroke-linecap': 'round' }));
                  els.push(arrow(0, 0, Lm * ux, Lm * uy, 'blue', 3.5));
                  els.push(arrow(Lm * ux, Lm * uy, Lm * ux - 0.75 * uy, Lm * uy + 0.75 * ux, 'coral', 3.5));
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 6, class: 'fl-ink' }));
                  return els;
                },
                readout: (p) => `el eje ha girado ${fix(((0.35 * p.t * 180) / Math.PI) % 360, 0)}° · $|\\mathbf L|$ sin cambios`,
              },
              after: r`Debido a que cada pieza pequeña $\boldsymbol\tau\,\Delta t$ está en ángulo recto con $\mathbf L$, cambia la **dirección** de la flecha pero no su **longitud**, del mismo modo que una fuerza lateral sobre una piedra sujeta a una cuerda cambia su velocidad sin aumentarla. Y dado que el par siempre apunta en ángulo recto al eje dondequiera que vaya el eje, el $\mathbf L$ sigue oscilando en un círculo horizontal: eso es precesión. Cuanto más rápido sea el giro, más largo será el $\mathbf L$ y más lentamente podrá girarlo el mismo par: $\Omega = \frac{\tau}{L}$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Gira más rápido",
              body: r`Un giroscopio de juguete (masa 0,2 kg, centro a 5 cm del pivote, $I = 10^{-4}$ kg·m²) realiza una precesión alrededor de su pivote, visto ligeramente desde arriba. Cambia la velocidad de giro.`,
              widget: {
                kind: 'graph', xmin: -1.6, xmax: 1.6, ymin: -1, ymax: 1.1, grid: false, axes: false, equal: true, maxWidth: 520,
                animate: { param: 't', speed: 1, autoplay: true },
                params: {
                  t: { min: 0, max: 1e9, step: 0.001, value: 0, slider: false },
                  w: { min: 100, max: 600, step: 50, value: 200, label: "velocidad de giro", color: 'violet', format: (v) => `${v} rad/s` },
                },
                extra: ({ plot, p, s }) => {
                  const phi = omegaP(p.w) * p.t, R = 1.1;
                  const tip = [R * Math.cos(phi), 0.32 * R * Math.sin(phi)];
                  const front = Math.sin(phi) < 0;
                  const disc = s('ellipse', { cx: plot.X(tip[0]), cy: plot.Y(tip[1]), rx: Math.max(6, Math.abs(Math.sin(phi)) * 42), ry: 44, class: 'fl-violet-soft', stroke: 'var(--violet)', 'stroke-width': 3 });
                  const axle = s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(tip[0]), y2: plot.Y(tip[1]), stroke: 'var(--ink)', 'stroke-width': 4, 'stroke-linecap': 'round' });
                  return [
                    s('ellipse', { cx: plot.X(0), cy: plot.Y(0), rx: plot.X(R) - plot.X(0), ry: (plot.X(R) - plot.X(0)) * 0.32, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '6 6' }),
                    s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(0), y2: plot.Y(-0.9), stroke: 'var(--ink-3)', 'stroke-width': 5 }),
                    ...(front ? [axle, disc] : [disc, axle]),
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 6, class: 'fl-ink' }),
                  ];
                },
                readout: (p) => r`tasa de precesión $\Omega = \frac{mgr}{I\omega} = ${omegaP(p.w).toFixed(2)}$ rad/s: una vuelta cada ${((2 * Math.PI) / omegaP(p.w)).toFixed(1)} s`,
              },
              after: r`Cuanto más rápido sea el giro, más **lenta** será la precesión: un $L$ más grande necesita más tiempo para girar con el mismo par. A medida que la fricción frena el giro de una peonza, su precesión se acelera y se tambalea cada vez más, hasta que finalmente cae.`,
            },
            {
              type: 'numeric',
              title: "Calcular la precesión",
              prompt: r`El giroscopio de juguete de arriba gira a 400 rad/s. Encuentra su tasa de precesión $\Omega = \frac{mgr}{I\omega}$ en rad/s. ($m = 0.2$ kg, $g = 9.8$ m/s², $r = 0.05$ m, $I = 10^{-4}$ kg·m².) (2 decimales.)`,
              unit: 'rad/s',
              answer: omegaP(400),
              tol: 0.006,
              wrong: [{ v: omegaP(200), tol: 0.006, why: "Eso es a 200 rad/s. A 400 rad/s la precesión es la mitad de rápida." }, { v: M * G * ARM, tol: 0.001, why: r`Ese es el par $mgr$. Dividir por $L = I\omega$.` }],
              explain: r`$\Omega = \frac{0.2 \times 9.8 \times 0.05}{10^{-4} \times 400} = \frac{0.098}{0.04} \approx 2.45$ rad/s: una vuelta aproximadamente cada 2,6 s.`,
            },
            {
              type: 'numeric',
              title: "¿Qué tan rápido precede?",
              prompt: r`Un giroscopio con un momento angular de 2 kg·m²/s siente un par gravitacional de 0,5 N·m. Su tasa de precesión es $\Omega = \tau / L$. ¿Qué es, en rad/s?`,
              unit: 'rad/s',
              answer: 0.25,
              tol: 0.005,
              wrong: [{ v: 4, why: r`Divide el par por el momento angular.` }],
              explain: r`$\frac{0.5}{2} = 0.25$ rad/s, un círculo completo cada 25 segundos. Si lo giramos dos veces más rápido, precederá la mitad de rápido, razón por la cual una peonza rápida parece desafiar la gravedad.`,
            },
            {
              type: 'mcq',
              title: "El bamboleo adicional",
              prompt: r`Suelte un giroscopio giratorio con su eje inclinado y, además de una lenta precesión, muestra un pequeño y rápido movimiento de cabeceo que se desvanece. ¿Cómo se llama?`,
              choices: [
                { t: r`nutación`, ok: true },
                { t: r`Precesión`, why: r`La precesión es el lento movimiento circular del eje; el rápido movimiento de cabeza en la parte superior es diferente.` },
                { t: r`Resonancia`, why: r`No está impulsado por nada; es una oscilación natural de la parte superior liberada.` },
              ],
              explain: r`La nutación aparece porque la parte superior primero debe comenzar a moverse hacia los lados antes de que se produzca una precesión suave; la fricción suele amortiguarlo rápidamente. La Tierra también nutre, aproximadamente 9 segundos de arco, impulsada por el ciclo orbital de 18,6 años de la Luna.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Invertir el giro",
              prompt: "Si el giroscopio gira en sentido contrario (misma velocidad), ¿qué sucede con su precesión?",
              choices: [
                { t: "Precede al mismo ritmo pero en dirección opuesta.", ok: true },
                { t: "Se cae inmediatamente", why: "Todavía tiene el mismo tamaño de momento angular, por lo que todavía precede en lugar de caer." },
                { t: "Nada cambia", why: "El momento angular ahora apunta en sentido contrario a lo largo del eje, por lo que el par lo hace girar en sentido contrario." },
              ],
              explain: r`El torque de Gravity no ha cambiado, pero $\mathbf L$ ahora apunta en dirección opuesta a lo largo del eje. El cambio $d\mathbf L = \boldsymbol\tau\,dt$ va en la misma dirección que antes, lo que ahora hace girar el eje en sentido contrario. El tamaño de la tarifa, $\frac{mgr}{I\omega}$, es el mismo.`,
            },
          ],
          recap: [
            "El par de la gravedad sobre un giroscopio que gira lo hace girar hacia los lados: precesión.",
            r`Tasa de precesión $\Omega = mgr/(I\omega)$.`,
            "Un giro más rápido significa una precesión más lenta.",
          ],
        },
      ],
    },
    {
      title: "Girar en el mundo",
      summary: "Planetas, naves espaciales y un extraño giro.",
      lessons: [
        {
          id: 'earth',
          title: "El bamboleo de la Tierra",
          summary: "La precesión de los equinoccios",
          icon: 'moon',
          steps: [
            {
              type: 'explain',
              title: "Una peonza del tamaño de un planeta.",
              body: r`La Tierra gira y su giro hace que se abulte en el ecuador. Su eje está inclinado $23.4°$, por lo que la gravedad del Sol y la Luna atraen de manera desigual el bulto, tratando de enderezar la inclinación. Como una peonza, la Tierra responde precediendo: su eje traza un cono, completando un círculo en unos **26.000 años**.

El astrónomo griego Hiparco notó el efecto alrededor del año 130 a. C., al comparar las posiciones de sus estrellas con registros realizados más de un siglo antes.`,
            },
            {
              type: 'numeric',
              title: "¿Qué tan rápido?",
              prompt: r`Si el eje completa un círculo completo ($360°$) en 25.800 años, ¿cuántos **segundos de arco** gira por año? ($1° = 3600$ segundos de arco; número entero más cercano).`,
              hint: r`$360°$ es $360 \times 3600$ segundos de arco. Comparte eso durante 25.800 años.`,
              unit: "″/año",
              answer: Math.round((360 * 3600) / 25800),
              tol: 0.6,
              wrong: [{ v: 0.014, tol: 0.001, why: "Eso es en grados. Multiplica por 3600 para obtener segundos de arco." }],
              explain: r`$\frac{360 \times 3600}{25{,}800} \approx 50$ segundos de arco por año: minúsculo, pero suma aproximadamente $1.4°$ por siglo, suficiente para que los antiguos mapas estelares y signos astrológicos se hayan desfasado de las constelaciones.`,
            },
            {
              type: 'numeric',
              title: "Zodíaco a la deriva",
              prompt: r`Los signos del zodíaco se fijaron hace unos 2000 años. La precesión desplaza la posición del Sol respecto de las estrellas en un signo completo ($30°$) ¿en cuántos años, si un círculo completo tarda 25.800 años? (Cien más cercano.)`,
              hint: r`$30°$ es $\frac{30}{360} = \frac{1}{12}$ de un círculo completo, por lo que lleva $\frac{25{,}800}{12}$ años.`,
              unit: "años",
              answer: 25800 / 12,
              tol: 50,
              wrong: [{ v: 25800 / 30, tol: 50, why: "Un signo es 30° de 360°, una duodécima parte del círculo." }],
              explain: r`$\frac{25{,}800}{12} \approx 2150$ años por signo. Es por eso que hoy, en tu cumpleaños del "signo zodiacal", el Sol está en realidad frente a la constelación **anterior**. Los astrónomos miden las posiciones de las estrellas con respecto a una referencia que cambia lentamente por la misma razón.`,
            },
            {
              type: 'mcq',
              title: "Precesión y glaciaciones",
              prompt: r`Hoy en día, la Tierra está más cerca del Sol a principios de enero, durante el invierno del norte. En unos 13.000 años, la precesión cambiará esto. ¿Por qué eso podría importar para el clima?`,
              choices: [
                { t: "Los veranos del norte llegarían cuando la Tierra está más cerca del Sol, lo que los haría más calurosos y los inviernos más fríos.", ok: true },
                { t: "No importaría: la órbita de la Tierra es un círculo perfecto", why: "La órbita es ligeramente elíptica, por lo que la distancia Tierra-Sol cambia aproximadamente un 3% a lo largo del año." },
                { t: "Las estaciones se detendrían", why: "Las estaciones provienen de la inclinación, que permanece. La precesión cambia qué estación coincide con la máxima aproximación." },
              ],
              explain: r`La precesión cambia en qué estación se produce la mayor aproximación al Sol. Junto con los lentos cambios en la inclinación y la forma de la órbita, estos **ciclos de Milankovitch** alteran la forma en que la luz solar se distribuye a lo largo de las estaciones y se alinean notablemente bien con el ritmo de las edades de hielo durante el último millón de años.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Las estrellas polares a través de los tiempos",
              body: r`El eje de la Tierra describe un círculo en el cielo una vez cada 25.800 años. Deslícese en el tiempo y vea qué estrella se encuentra cerca del polo norte celeste. (Las posiciones de las estrellas son aproximadas).`,
              widget: {
                kind: 'graph', equal: true, xmin: -34, xmax: 34, ymin: -34, ymax: 34, grid: false, axes: false, maxWidth: 380,
                params: { yr: { min: -3000, max: 23000, step: 100, value: 2000, label: "año", color: 'violet', format: (v) => (v < 0 ? `${-v} BC` : `AD ${v}`) } },
                extra: ({ plot, p, s }) => { const ph = (y) => (2 * Math.PI * (y - 2100)) / 25800 + Math.PI / 2, S = [["estrella polar", 2100, 0], ["errai", 4000, 1], ["alderamina", 7500, 0], ["deneb", 9800, 7], ["vega", 13700, 5], ['Thuban', -2700, 0]]; const out = [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(23.4) - plot.X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-dasharray': '4 5' }), s('text', { x: plot.X(0), y: plot.Y(0) + 4, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(11px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-3)', text: '+' })]; for (const [n, y, off] of S) { const a = ph(y), r = 23.4 + off; out.push(s('circle', { cx: plot.X(r * Math.cos(a)), cy: plot.Y(r * Math.sin(a)), r: 5, class: 'fl-amber' }), s('text', { x: plot.X((r + 5.5) * Math.cos(a)), y: plot.Y((r + 5.5) * Math.sin(a)) + 4, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-2)', text: n })); } const a = ph(p.yr); out.push(s('circle', { cx: plot.X(23.4 * Math.cos(a)), cy: plot.Y(23.4 * Math.sin(a)), r: 8, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3 })); return out; },
                readout: (p) => { const S = [["estrella polar", 2100, 0], ["errai", 4000, 1], ["alderamina", 7500, 0], ["deneb", 9800, 7], ["vega", 13700, 5], ['Thuban', -2700, 0]]; let best = null, bd = 1e9; for (const [n, y, off] of S) { const da = Math.abs(((((p.yr - y) / 25800) % 1) + 1.5) % 1 - 0.5) * 2 * Math.PI * 23.4, d = Math.hypot(da, off); if (d < bd) { bd = d; best = n; } } return bd < 4 ? `estrella polar: **${best}**` : "ninguna estrella brillante cerca del polo"; },
              },
              after: r`Los egipcios que construyeron las pirámides vieron a Thuban cerca del polo; hoy es Polaris; Alrededor del año 14.000 d. C., la brillante Vega será una estrella polar tosca. El eje mantiene su inclinación de 23,4° en todo momento; sólo su dirección gira lentamente, como una peonza inclinada.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "La estrella polar",
              prompt: r`Hoy el eje de la Tierra apunta casi a la estrella Polar. ¿Qué implica la precesión?`,
              choices: [
                { t: "Polaris es sólo una estrella polar temporal; dentro de unos 12.000 años el eje apuntará cerca de Vega", ok: true },
                { t: "Polaris siempre será la estrella polar", why: "El eje traza un gran círculo en el cielo a lo largo de 26.000 años. Polaris está justo cerca del punto actual del círculo." },
                { t: "La estrella polar cambia cada año.", why: "La deriva es de unas 50 pulgadas por año, por lo que los cambios tardan miles de años." },
              ],
              explain: r`Cuando se construyeron las pirámides de Egipto, la estrella polar era Thuban en la constelación de Draco. Dentro de unos 12.000 años será Vega brillante y el ciclo continúa.`,
            },
          ],
          recap: [
            "El Sol y la Luna tiran del abultamiento ecuatorial de la Tierra, provocando que su eje tenga precesión.",
            "Una precesión completa tarda unos 26.000 años (unas 50 pulgadas por año).",
            "La estrella polar cambia a lo largo de los milenios: Thuban, luego Polaris, más tarde Vega.",
          ],
        },
        {
          id: 'stability',
          title: "Giros estables e inestables",
          summary: "Balas, naves espaciales y una nuez",
          icon: 'star',
          steps: [
            {
              type: 'mcq',
              title: "Estriado",
              prompt: r`Los cañones de las armas tienen ranuras en espiral (estriadas) que hacen girar la bala, y los mariscales de campo lanzan una pelota de fútbol americano con una espiral. ¿Qué consigue el giro?`,
              choices: [
                { t: "Un gran momento angular mantiene el eje apuntando de manera constante, por lo que el proyectil no cae", ok: true },
                { t: "Hace que el proyectil viaje más rápido.", why: "El giro no agrega velocidad de avance. Estabiliza la orientación." },
                { t: "Cancela la gravedad", why: "Los proyectiles giratorios todavía caen bajo la gravedad. El giro evita que caigan." },
              ],
              hint: "Una peonza que gira rápidamente se resiste a volcarse. ¿Qué haría el giro por una bala o una pelota que comienza a tambalearse en vuelo?",
              explain: r`Pequeños pares aerodinámicos harían que una bala o una bola que no gira cayera. Con un gran momento angular, los mismos pares solo hacen que el eje preceda suavemente, manteniéndolo apuntando hacia adelante. Las naves espaciales utilizan el mismo principio: las ruedas que giran en su interior (ruedas de reacción y giroscopios de momento de control) sostienen o hacen girar la nave sin combustible.`,
            },
            {
              type: 'explain',
              title: "El teorema de la raqueta de tenis",
              body: r`Todo objeto rígido tiene tres ejes principales: uno con el momento de inercia más grande, otro con el más pequeño y uno intermedio. Lanza una raqueta de tenis (o un teléfono, o un libro cerrado con una banda) girando alrededor de cada eje:

- Alrededor del eje **más grande** o **más pequeño**, el giro es estable.
- Alrededor del eje **intermedio**, el objeto se voltea de manera impredecible mientras gira.

En 1985, el cosmonauta Vladimir Dzhanibekov vio cómo una tuerca de mariposa que giraba en gravedad cero giraba hacia adelante y hacia atrás cada pocos segundos, una vívida demostración que ahora se llama **efecto Dzhanibekov**.`,
            },
            {
              type: 'numeric',
              title: "Perdiendo energía, manteniendo el giro.",
              prompt: r`Con momento angular fijo $L$, la energía de rotación es $\frac{L^2}{2I}$. Si el giro de un objeto cambia de un eje con $I = 2$ a uno con $I = 3$ (mismas unidades, mismo $L$), ¿en qué fracción de la original se convierte su energía? (3 decimales).`,
              answer: 2 / 3,
              tol: 0.001,
              wrong: [{ v: 1.5, tol: 0.001, why: r`La energía es $\frac{L^2}{2I}$: un $I$ más grande significa **menos** energía, por el factor $\frac23$.` }],
              explain: r`$E \propto \frac1I$, por lo que la energía cae a $\frac23$ de su valor original. El tercio perdido entra en celo (flexionándose, chapoteando). Es por eso que un objeto giratorio que disipa energía se desplaza hacia su eje de mayor momento de inercia: es la forma con menor energía de transportar el mismo momento angular.`,
            },
            {
              type: 'numeric',
              title: "Balas giratorias",
              prompt: r`Las ranuras del cañón de un rifle giran una vuelta completa cada 25 cm. Una bala sale a 900 m/s. ¿Cuántas revoluciones por segundo gira?`,
              hint: r`Cada 25 cm (0,25 m) que recorre la bala, da una vuelta. En un segundo recorre 900 m.`,
              unit: 'rev/s',
              answer: 900 / 0.25,
              tol: 1,
              wrong: [{ v: 225, why: r`Divide la velocidad por la longitud de giro: 900 / 0,25.` }],
              explain: r`$\frac{900}{0.25} = 3{,}600$ revoluciones por segundo, más de 200.000 rpm. Ese enorme momento angular mantiene la bala apuntando hacia adelante en lugar de caer, tal como una pelota de fútbol gira en una espiral cerrada.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "El eje de giro",
              body: r`Simule una caja que flota libremente con tres momentos de inercia diferentes (1, 2 y 3), que gira casi exactamente alrededor de un eje con una pequeña oscilación. Las curvas muestran el giro alrededor de cada eje a lo largo del tiempo.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 60, ymin: -1.3, ymax: 1.3, grid: false, height: 260, axes: { xlabel: "tiempo", ylabel: "girar sobre cada eje", xticks: 10, yticks: 0.5 },
                params: { ax: { min: 1, max: 3, step: 1, value: 1, label: "girado sobre el eje", color: 'violet', format: (v) => ['', "Eje 1 (I más pequeño)", "eje 2 (centro I)", "eje 3 (mayor I)"][v] } },
                extra: ({ plot, p, s }) => { let w = [0.02, 0.02, 0.02]; w[p.ax - 1] = 1; const f = ([a, b, c]) => [-b * c, a * c, -(a * b) / 3], dt = 0.02, paths = ['', '', '']; for (let i = 0; i <= 3000; i++) { const t = i * dt; for (let k = 0; k < 3; k++) paths[k] += (i ? 'L' : 'M') + plot.X(t).toFixed(1) + ' ' + plot.Y(w[k]).toFixed(1); const k1 = f(w), k2 = f(w.map((v, j) => v + (dt / 2) * k1[j])), k3 = f(w.map((v, j) => v + (dt / 2) * k2[j])), k4 = f(w.map((v, j) => v + dt * k3[j])); w = w.map((v, j) => v + (dt / 6) * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j])); } return paths.map((d, k) => s('path', { d, fill: 'none', stroke: ['var(--coral)', 'var(--violet)', 'var(--teal)'][k], 'stroke-width': k === p.ax - 1 ? 3 : 1.6 })); },
                readout: (p) => (p.ax === 2 ? "Eje 2: el giro **se voltea** una y otra vez (eje coral 1, eje violeta 2, eje verde azulado 3)" : `eje ${p.ax}: el giro permanece fijo; la oscilación sigue siendo pequeña (eje coral 1, eje violeta 2, eje verde azulado 3)`),
              },
              after: r`El giro alrededor del eje más pequeño o más grande es estable: las pequeñas oscilaciones simplemente oscilan. El giro alrededor del eje medio es inestable: la oscilación crece hasta que el cuerpo gira por completo, luego gira hacia atrás, una y otra vez. Lanza un teléfono o una raqueta de tenis y verás cómo sucede.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Qué eje es estable para un satélite?",
              prompt: r`El Explorer 1, el primer satélite de Estados Unidos (1958), fue diseñado para girar alrededor de su eje largo y delgado (momento de inercia más pequeño). Sus antenas flexibles disiparon energía lentamente. ¿Qué pasó?`,
              choices: [
                { t: "Terminó cayendo de un extremo a otro, alrededor del eje de mayor momento de inercia.", ok: true },
                { t: "Siguió girando sobre su eje longitudinal para siempre.", why: "Con la pérdida de energía, el giro alrededor del eje más pequeño no es realmente estable. El momento angular es fijo, por lo que la pérdida de energía empuja el giro hacia el eje mayor." },
                { t: "Dejó de girar por completo", why: "Se conserva el momento angular; no puede simplemente desaparecer. Su giro se desplazó a un eje diferente." },
              ],
              explain: r`Para el momento angular fijo $L$, la energía de rotación es $\frac{L^2}{2I}$, la más baja para el $I$ más grande. Un cuerpo que pierde energía, al flexionarse o chapotear, se desplaza hacia la rotación alrededor de su eje de mayor momento de inercia. En cuestión de horas, el Explorer 1 estaba dando tumbos. Los ingenieros aprendieron la lección: los satélites estabilizados por rotación ahora están diseñados para girar alrededor de su eje mayor.`,
            },
          ],
          recap: [
            "El giro estabiliza balas, balones de fútbol y naves espaciales.",
            "La rotación alrededor del eje intermedio es inestable (teorema de la raqueta de tenis).",
            "Con la pérdida de energía, los objetos terminan girando alrededor de su eje de mayor momento de inercia.",
          ],
        },
      ],
    },
    {
      title: "Girar en el trabajo",
      summary: "Bicicletas, naves espaciales y teléfonos.",
      lessons: [
        {
          id: 'bikes',
          title: "Inclinándose hacia las curvas",
          summary: "Bicicletas, equilibrio y contraviraje.",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Lo que se necesita para girar",
              body: r`Para moverte en un círculo de radio $r$ con velocidad $v$, algo debe empujarte hacia el centro con una fuerza $\dfrac{mv^2}{r}$. En una bicicleta, ese empuje es el de la carretera que agarra los neumáticos de lado.

Ese agarre actúa en el suelo, muy por debajo del cuerpo del ciclista. Por sí solo, inclinaría la bicicleta **hacia afuera**, de la misma manera que una alfombra que te quitan los pies te inclina a ti. Inclinarse **hacia** el giro soluciona este problema: la gravedad intenta inclinar la bicicleta hacia adentro y, en el ángulo correcto, los dos efectos de inclinación se cancelan. Ese ángulo de equilibrio $\theta$, medido desde la vertical, satisface
$$\tan\theta = \frac{v^2}{gr}$$
Los giros más rápidos o más cerrados necesitan una mayor inclinación.

Inclinarse y dirigirse van de la mano. Una bicicleta que comienza a caer hacia un lado se mantiene levantada al girarla en esa dirección, colocando sus ruedas nuevamente debajo, y un ciclista que quiere inclinarse tiene que sacar las ruedas de debajo de la bicicleta por un momento.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué inclinarse?",
              prompt: "Un ciclista que gira en una esquina se inclina para tomar la curva. ¿Por qué?",
              choices: [
                { t: "Para que la gravedad y el empuje de la carretera se combinen para generar la fuerza lateral necesaria para girar, sin volcarse.", ok: true },
                { t: "Para reducir la resistencia del aire", why: "La inclinación tiene que ver con el equilibrio en el giro, no con la resistencia." },
                { t: "No importa: los ciclistas se inclinan por costumbre", why: "Intenta girar sin inclinarte: caerías hacia afuera." },
              ],
              hint: "Para girar, la carretera debe empujar los neumáticos hacia los lados, hacia el centro de la curva. Ese empuje actúa en el suelo, debajo del cuerpo del ciclista. Si el ciclista se mantuviera erguido, ¿en qué dirección lo inclinaría ese empujón?",
              explain: r`Para girar se necesita una fuerza lateral (centrípeta) del suelo. Esa fuerza actúa en los neumáticos, debajo del centro de masa del ciclista, por lo que inclinaría al ciclista hacia afuera, a menos que se incline hacia adentro para que el par de gravedad lo equilibre. El ángulo de inclinación correcto satisface $\tan\theta = \frac{v^2}{gr}$.`,
            },
            {
              type: 'interactive',
              title: "Encuentra la esquina",
              body: r`Un ciclista circula a 10 m/s (36 km/h). Elige el radio de la esquina para que el ciclista se incline exactamente **30°** desde la vertical.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.2, xmax: 1.2, ymin: -0.1, ymax: 1.4, grid: false, axes: false, maxWidth: 320,
                params: { rad: { min: 5, max: 60, step: 0.5, value: 40, label: "radio de esquina", color: 'blue', format: (v) => `${fix(v, 1)} m` } },
                extra: ({ plot, p, s }) => {
                  const th = (leanDeg(10, p.rad) * Math.PI) / 180, top = [Math.sin(th) * 1.2, Math.cos(th) * 1.2];
                  return [
                    s('line', { x1: plot.X(-1.2), x2: plot.X(1.2), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink)', 'stroke-width': 3 }),
                    s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(0), y2: plot.Y(1.3), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }),
                    s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(top[0]), y2: plot.Y(top[1]), stroke: 'var(--violet)', 'stroke-width': 8, 'stroke-linecap': 'round' }),
                    s('circle', { cx: plot.X(top[0] * 0.8), cy: plot.Y(top[1] * 0.8), r: 12, class: 'fl-coral' }),
                  ];
                },
                readout: (p) => `Ángulo de inclinación **${leanDeg(10, p.rad).toFixed(1)}°** desde la vertical`,
                goal: (p) => Math.abs(leanDeg(10, p.rad) - 30) < 1,
                hint: r`$\tan 30° \approx 0.577$, entonces $r = \frac{v^2}{g \tan 30°}$.`,
                solution: { rad: 17.5 },
              },
              explain: r`$r = \frac{10^2}{9.8 \times 0.577} \approx 17.7$m. Las curvas más cerradas o las velocidades más altas necesitan inclinaciones más pronunciadas; Los motociclistas de carreras se inclinan más allá del $60°$, que requiere que los neumáticos se agarren con una fuerza lateral mayor que su peso.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué las bicicletas permanecen en pie?",
              prompt: r`Una bicicleta sin conductor que se conduce a una velocidad decente a menudo rueda en posición vertical durante un recorrido sorprendentemente largo. En 2011, los investigadores construyeron una bicicleta con pequeñas ruedas que giraban en sentido contrario (anulando el efecto giroscópico) y sin rastro. ¿Qué encontraron?`,
              choices: [
                { t: "Todavía se equilibra: la geometría de la dirección y la colocación de las masas pueden hacer el trabajo sin efectos giroscópicos", ok: true },
                { t: "Se cayó de inmediato, lo que demuestra que los giroscopios hacen todo el trabajo.", why: "La sorpresa fue que se mantuvo erguido. Los efectos giroscópicos ayudan, pero no son esenciales." },
                { t: "fue más rápido", why: "La velocidad no era el punto; El experimento probó qué hace que una bicicleta sea autoestable." },
              ],
              hint: "Una bicicleta se mantiene en pie dirigiendo sus ruedas hacia atrás cada vez que comienza a caer. ¿Podría la forma del cuadro y el lugar donde se asienta su peso hacer que la rueda delantera se incline, incluso sin el efecto de rueda giratoria?",
              explain: r`Jim Papadopoulos, Arend Schwab y sus colegas demostraron que la autoestabilidad de una bicicleta proviene de la forma en que automáticamente **dirige la dirección en caso de caída**: se inclina hacia la izquierda y la rueda delantera gira hacia la izquierda, colocando las ruedas nuevamente debajo del ciclista. La precesión giroscópica de la rueda delantera contribuye, al igual que la trayectoria de la horquilla delantera, pero ninguna de las dos por sí sola es esencial.`,
            },
            {
              type: 'mcq',
              title: "Contraviraje",
              prompt: r`Para girar a la izquierda a gran velocidad, los motociclistas empujan brevemente el manillar izquierdo **hacia adelante**, girando ligeramente hacia la derecha. ¿Por qué esto hace que la bicicleta gire a la izquierda?`,
              choices: [
                { t: "El breve giro a la derecha empuja las ruedas hacia afuera de debajo de la bicicleta, lo que la inclina hacia la izquierda, y la inclinación impulsa el giro a la izquierda.", ok: true },
                { t: "No es así: la bicicleta gira a la derecha", why: "Sólo por un momento. Las ruedas se mueven hacia la derecha, la bicicleta se inclina hacia la izquierda y luego gira hacia la izquierda." },
                { t: "El motor lo tira hacia la izquierda.", why: "Es un efecto de dirección e inclinación, no del motor." },
              ],
              hint: "Si la rueda delantera se gira repentinamente hacia la derecha, los neumáticos se mueven hacia la derecha, saliendo de debajo del conductor. ¿En qué dirección comienza a caer la bicicleta? ¿Y en qué dirección gira una bicicleta inclinada?",
              explain: r`Girar hacia la derecha por un instante mueve los neumáticos hacia la derecha, debajo de la bicicleta, por lo que la bicicleta se inclina hacia la izquierda (la precesión giroscópica de la rueda delantera también ayuda a inclinarla). Una vez inclinado, el ciclista gira a la izquierda en la curva. Los ciclistas hacen esto inconscientemente en bicicleta; en motos rápidas se enseña deliberadamente.`,
            },
            {
              type: 'numeric',
              title: "Apoyado en una esquina",
              prompt: r`Un ciclista toma una curva de 20 m de radio a 10 m/s. El ángulo de inclinación desde la vertical satisface $\tan\theta = \frac{v^2}{gr}$. ¿Qué es? (Grado más cercano).`,
              unit: '°',
              answer: Math.atan(100 / (9.8 * 20)) * 180 / Math.PI,
              tol: 0.6,
              explain: r`$\tan\theta = \frac{100}{196} \approx 0.51$, entonces $\theta \approx 27°$. Inclinarse pone la fuerza combinada de la gravedad y el agarre de la carretera a través de la zona de contacto de la bicicleta, para que no se caiga.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una inclinación de carrera",
              prompt: r`Un motociclista toma una curva de 50 m de radio a 30 m/s (108 km/h). ¿Qué ángulo de inclinación desde la vertical se necesita? (Grado más cercano).`,
              unit: '°',
              answer: leanDeg(30, 50),
              tol: 0.6,
              wrong: [{ v: 90 - leanDeg(30, 50), tol: 0.6, why: r`Eso se mide desde el suelo. Desde vertical, $\tan\theta = \frac{v^2}{gr}$.` }],
              hint: r`$\tan\theta = \frac{30^2}{9.8 \times 50} \approx 1.84$.`,
              explain: r`$\tan\theta = \frac{900}{490} \approx 1.84$, entonces $\theta \approx 61°$. Los neumáticos deben proporcionar una fuerza lateral 1,84 veces el peso, razón por la cual los neumáticos de carrera son blandos y pegajosos, y por qué las rodillas e incluso los codos de los ciclistas rozan la pista.`,
            },
          ],
          recap: [
            r`Un ciclista inclinado se equilibra en una curva cuando $\tan\theta = v^2/(gr)$.`,
            "Las bicicletas se autoestabilizan principalmente al girar en caso de caída; Los efectos giroscópicos ayudan.",
            "Contraviraje: girar brevemente en sentido contrario para iniciar la inclinación.",
          ],
        },
        {
          id: 'gyrotech',
          title: "Giroscopios en el trabajo",
          summary: "Girar naves espaciales y detectar movimiento.",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Girar como herramienta",
              body: r`Tres ideas convierten el hilado (y otros trucos) en máquinas útiles:

- **El momento angular se conserva.** Un objeto que gira tiene un momento angular $L = I\omega$. Sin ningún giro externo, el total sigue siendo el mismo. Entonces, si una parte de una nave espacial comienza a girar en una dirección, el resto debe girar en la otra dirección, con $I_1\omega_1 = I_2\omega_2$.
- **Inclinar un rotor giratorio requiere un gran torque.** De la lección de precesión: para cambiar la dirección de un gran momento angular hay que girar con fuerza, y el rotor gira hacia atrás con la misma fuerza en cualquier cosa que lo sostenga.
- **La rotación aparece en cosas en movimiento.** Visto desde algo que gira, un objeto que se mueve en línea recta parece ser empujado hacia un lado: el **efecto Coriolis**. Y la luz enviada en ambos sentidos alrededor de un bucle giratorio tarda tiempos ligeramente diferentes en volver al inicio. Cualquiera de los dos efectos puede medir la rotación sin ninguna rueca.`,
            },
            {
              type: 'mcq',
              title: "Girando sin propulsores",
              prompt: "Un telescopio espacial debe girar para apuntar a una nueva estrella, pero no tiene aire contra el cual empujar y quiere ahorrar combustible. ¿Cómo puede girar?",
              choices: [
                { t: "Gira una rueda en su interior: por conservación del momento angular, el telescopio gira en sentido contrario", ok: true },
                { t: "No puede girar sin disparar cohetes.", why: "El impulso angular se puede distribuir entre partes de la nave sin ningún impulso externo." },
                { t: "Usa la gravedad del sol", why: "La gravedad no proporciona ningún par útil para apuntar. Las ruedas internas hacen el trabajo." },
              ],
              hint: "Sin nada exterior que impulsar, el momento angular total del telescopio debe permanecer cero. Si una rueda pesada en su interior comienza a girar en una dirección, ¿qué debe hacer el resto del telescopio?",
              explain: r`Sin par externo, el momento angular total permanece cero. Haga girar una pesada **rueda de reacción** en una dirección y el telescopio girará en la otra dirección; detenga la rueda y el telescopio se detendrá. El Telescopio Espacial Hubble apunta con ruedas de reacción, que giran tan rápido como un minutero.`,
            },
            {
              type: 'interactive',
              title: "Apunta el satélite",
              body: r`Un satélite (momento de inercia 500 kg·m²) lleva una rueda de reacción (0,05 kg·m²). Ajusta la velocidad de la rueda para que el satélite gire **90°** en un minuto.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.4, xmax: 1.4, ymin: -1.4, ymax: 1.4, grid: false, axes: false, maxWidth: 300,
                params: { rpm: { min: 0, max: 6000, step: 50, value: 1000, label: "velocidad de la rueda", color: 'violet', format: (v) => `${v} rpm` } },
                extra: ({ plot, p, s, arrow }) => {
                  const a = (satTurn(p.rpm) * Math.PI) / 180, c = Math.cos(a), sn = Math.sin(a);
                  const box = [[-0.6, -0.4], [0.6, -0.4], [0.6, 0.4], [-0.6, 0.4]].map(([x, y]) => [x * c - y * sn, x * sn + y * c]);
                  return [
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1.2) - plot.X(0), fill: 'none', stroke: 'var(--line-2)', 'stroke-dasharray': '4 5' }),
                    s('path', { d: box.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('') + 'Z', class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 3 }),
                    arrow(plot.X(0), plot.Y(0), plot.X(1.1 * c), plot.Y(1.1 * sn), { color: 'var(--coral)', width: 3, head: 10 }),
                    arrow(plot.X(0), plot.Y(0), plot.X(1.1), plot.Y(0), { color: 'var(--ink-3)', width: 1.5, head: 8 }),
                  ];
                },
                readout: (p) => `Después de un minuto el satélite ha girado **${satTurn(p.rpm).toFixed(1)}°** (la rueda gira en sentido contrario)`,
                goal: (p) => Math.abs(satTurn(p.rpm) - 90) < 3,
                hint: r`La velocidad angular del satélite debe ser $\frac{\pi/2}{60}$ rad/s. Entonces $I_\text{se sentó}\omega_\text{se sentó} = I_\text{rueda}\omega_\text{rueda}$.`,
                solution: { rpm: 2500 },
              },
              explain: r`El satélite debe girar a $\frac{\pi/2}{60} \approx 0.026$ rad/s, por lo que la rueda necesita $\omega = \frac{500 \times 0.026}{0.05} \approx 262$ rad/s $\approx 2500$ rpm, 10.000 veces más rápido que el satélite porque es 10.000 veces más ligero en términos de rotación. Para detenerse, la rueda vuelve a frenar.`,
            },
            {
              type: 'numeric',
              title: "Giroscopios en la estación espacial",
              body: r`La Estación Espacial Internacional se dirige con cuatro **giroscopios de momento de control**: rotores de 100 kg que giran a 6600 rpm. En lugar de cambiar su velocidad de giro, los motores inclinan sus ejes y el par de precesión hace girar la estación.`,
              prompt: r`Un rotor tiene $I \approx 7$ kg·m² a 6600 rpm (aproximadamente 691 rad/s). ¿Cuál es su momento angular, en kg·m²/s? (Cien más cercano.)`,
              unit: 'kg·m²/s',
              answer: 7 * 691,
              tol: 100,
              wrong: [{ v: 7 * 6600, tol: 100, why: "Utiliza rad/s (691), no rpm." }],
              explain: r`$L = I\omega \approx 7 \times 691 \approx 4800$ kg·m²/s por giroscopio. Inclinar un momento angular tan grande produce grandes pares de motores pequeños, lo que permite que la estación mantenga su orientación utilizando únicamente la electricidad de sus paneles solares.`,
            },
            {
              type: 'mcq',
              title: "El giroscopio en tu teléfono",
              prompt: r`Tu teléfono sabe cuándo lo giras, pero no contiene ninguna rueca. Su diminuto giroscopio MEMS tiene una masa microscópica que vibra hacia adelante y hacia atrás. ¿Cómo detecta eso la rotación?`,
              choices: [
                { t: "Cuando el teléfono gira, el efecto Coriolis empuja la masa vibrante hacia los lados y ese pequeño movimiento se mide", ok: true },
                { t: "Mide el campo magnético de la Tierra.", why: "Ese es el magnetómetro (brújula). El giroscopio detecta la propia rotación." },
                { t: "Detecta la inclinación por gravedad.", why: "Ese es el acelerómetro. El giroscopio responde a la rotación, incluso sin cambios en la inclinación." },
              ],
              hint: "Visto desde algo que está girando, un objeto que se mueve en línea recta parece ser empujado hacia los lados: el efecto Coriolis, el mismo efecto que hace girar los vientos en la Tierra que gira. ¿Qué le haría a una masa que vibrara de un lado a otro mientras el teléfono gira?",
              explain: r`Una masa que vibra en un marco giratorio siente una fuerza de Coriolis en ángulo recto con su movimiento, proporcional a la velocidad de rotación. El movimiento lateral, de unos pocos nanómetros, se detecta eléctricamente. Estos chips, más pequeños que un grano de arroz, estabilizan las imágenes de las cámaras, dirigen los drones y ayudan a la navegación cuando falla el GPS.`,
            },
            {
              type: 'mcq',
              title: "Giroscopios sin piezas giratorias.",
              prompt: r`Los aviones y submarinos suelen utilizar giroscopios de **fibra óptica** o de **anillo láser**, que no tienen rueca. ¿Cómo sienten la rotación?`,
              choices: [
                { t: r`La luz enviada en ambos sentidos alrededor de un bucle tarda tiempos ligeramente diferentes cuando el bucle gira (el efecto Sagnac)`, ok: true },
                { t: r`Miden el campo magnético de la Tierra`, why: r`Eso es una brújula, no un giroscopio.` },
                { t: r`Una pequeña rueda gira dentro de la fibra.`, why: r`No tienen ninguna pieza móvil, por eso son tan fiables.` },
              ],
              hint: "Envía luz en ambos sentidos alrededor de un bucle de fibra. Si el bucle gira mientras la luz viaja, un haz tiene que perseguir su punto final y el otro lo encuentra antes. ¿Qué sería diferente entre los dos rayos cuando lleguen?",
              explain: r`Cuando el bucle gira, la viga que viaja con la rotación tiene un poco más de recorrido. La interferencia entre los dos haces revela la velocidad de rotación con extraordinaria precisión, suficiente para detectar la propia rotación de la Tierra.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Bloqueo de cardán",
              prompt: r`La nave espacial Apolo midió su orientación con una plataforma giroscópica montada en tres anillos anidados (cardanes). Se advirtió a los astronautas que evitaran una orientación en la que dos de los anillos estaban alineados. ¿Qué salió mal allí?`,
              choices: [
                { t: "Los anillos perdieron una dirección de libertad (bloqueo del cardán), por lo que la plataforma podría desalinearse", ok: true },
                { t: "Los giroscopios dejaron de girar.", why: "Los giroscopios siguieron girando; el problema era geométrico: dos anillos alineados, perdiendo cierto grado de libertad." },
                { t: "La nave espacial se volvió inestable y cayó", why: "La nave espacial estaba bien; su plataforma de medición era la que podía perder su referencia." },
              ],
              explain: r`Con dos ejes de cardán alineados, los tres anillos solo pueden girar de dos maneras independientes, por lo que una rotación en la dirección que falta arrastra la plataforma consigo: **bloqueo de cardán**. En el Apolo 11, Michael Collins bromeó acerca de pedir "un cuarto cardán para Navidad". Las naves espaciales modernas evitan el problema con sensores de sujeción y software que rastrea la orientación utilizando cuaterniones, una extensión de números complejos.`,
            },
          ],
          recap: [
            "Las ruedas de reacción hacen girar las naves espaciales intercambiando momento angular, sin combustible.",
            "Los giroscopios de momento de control inclinan grandes rotores giratorios para generar grandes pares de dirección.",
            "Los giroscopios de los teléfonos detectan la rotación a través del efecto Coriolis sobre una masa vibrante.",
          ],
        },
        {
          id: 'spin-limit',
          title: "¿A qué velocidad puede girar un planeta?",
          summary: "La barrera de giro",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Gravedad versus giro",
              body: r`En un planeta que gira, la materia en el ecuador se mueve en círculo, lo que necesita una aceleración centrípeta $\omega^2R$. Gravity, $\frac{GM}{R^2}$, lo proporciona. Gira más rápido y quedará menos gravedad para sujetarte; Si girara lo suficientemente rápido, el ecuador saldría despedido.

Eso sucede cuando $\omega^2R = \frac{GM}{R^2}$, dando un período mínimo de rotación.
$$T_{\min} = 2\pi\sqrt{\frac{R^3}{GM}} = \sqrt{\frac{3\pi}{G\rho}},$$
que depende únicamente de la densidad promedio del planeta $\rho$.`,
            },
            {
              type: 'numeric',
              title: "La Tierra hoy",
              prompt: r`La Tierra gira una vez cada 23,93 horas. Su aceleración centrípeta ecuatorial es de aproximadamente 0,034 m/s². ¿Qué porcentaje de gravedad (9,8 m/s²) es ese? (2 decimales.)`,
              unit: '%',
              answer: (0.034 / 9.8) * 100,
              tol: 0.01,
              explain: r`$\frac{0.034}{9.8} \approx 0.35\%$. Pesas alrededor de un 0,35% menos en el ecuador de lo que pesarías en una Tierra que no gira y, como resultado, la Tierra se abulta 21 km en el ecuador.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Girar la Tierra",
              prompt: r`Acortar el día de la Tierra y ver caer la gravedad efectiva en el ecuador. Encuentra la duración del día en la que los objetos en el ecuador se convertirían en **sin peso**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 6, ymin: 0, ymax: 10, grid: false, height: 260, axes: { xlabel: "duración del día (horas)", ylabel: "gravedad efectiva en el ecuador (m/s²)", xticks: 1, yticks: 2 },
                params: { T: { min: 0.5, max: 6, step: 0.01, value: 3, label: "duración del día", color: 'coral', format: (v) => `${v.toFixed(2)} h` } },
                curves: [{ f: (x) => 9.82 - (2 * Math.PI / (x * 3600)) ** 2 * 6.371e6, color: 'violet', width: 3, from: 0.5 }],
                points: [{ x: (p) => p.T, y: (p) => Math.max(0, 9.82 - (2 * Math.PI / (p.T * 3600)) ** 2 * 6.371e6), color: 'coral' }],
                readout: (p) => { const a = (2 * Math.PI / (p.T * 3600)) ** 2 * 6.371e6; return `aceleración de giro ${a.toFixed(2)} m/s² · gravedad efectiva **${(9.82 - a).toFixed(2)} m/s²**${a > 9.82 ? " · ¡el ecuador se separa!" : ''}`; },
                goal: (p) => Math.abs(p.T - 1.406) < 0.01,
                hint: r`Resuelva $\left(\frac{2\pi}{T}\right)^2 R = g$, entonces $T = 2\pi\sqrt{R/g}$.`,
                solution: { T: 1.41 },
              },
              explain: r`$T = 2\pi\sqrt{\frac{6.371 \times 10^6}{9.82}} \approx 5{,}060$ s $\approx$ **84 minutos**: el mismo período que un satélite roza la superficie, ya que un objeto ingrávido en el ecuador está efectivamente en órbita. (Mucho antes de eso, la Tierra se habría aplanado dramáticamente).`,
            },
            {
              type: 'mcq',
              title: "El bulto",
              prompt: r`¿Por qué el radio ecuatorial de la Tierra es unos 21 km mayor que su radio polar?`,
              choices: [
                { t: "Su giro reduce la gravedad efectiva en el ecuador, por lo que la Tierra (ligeramente fluida) adopta una forma aplanada.", ok: true },
                { t: "La atracción de la Luna la estira", why: "La Luna provoca mareas de aproximadamente un metro, no un abultamiento de 21 kilómetros." },
                { t: "Allí se acumuló más roca.", why: "El abultamiento es un efecto directo de la rotación sobre un cuerpo que fluye durante largos tiempos." },
              ],
              explain: r`Durante millones de años, las rocas fluyen y la Tierra adopta la forma que equilibra la gravedad y el giro. Saturno, que gira en 10,7 horas con baja densidad, está aplanado aproximadamente un 10%: se puede ver con un pequeño telescopio.`,
            },
            {
              type: 'numeric',
              title: "La barrera de giro de los asteroides",
              prompt: r`Muchos asteroides son "montones de escombros" sueltos que se mantienen unidos sólo por la gravedad, con una densidad de aproximadamente 2.000 kg/m³. Usando $T_{\min} = \sqrt{\frac{3\pi}{G\rho}}$ ($G = 6.67 \times 10^{-11}$), ¿cuál es el período de giro más corto que puede tener un asteroide de este tipo, en horas? (1 decimal).`,
              unit: 'h',
              answer: Math.sqrt((3 * Math.PI) / (6.674e-11 * 2000)) / 3600,
              tol: 0.1,
              explain: r`Horas $\sqrt{\frac{3\pi}{6.67 \times 10^{-11} \times 2000}} \approx 8{,}400$ y $\approx 2.3$. Sorprendentemente, los estudios no encuentran casi ningún asteroide de más de unos pocos cientos de metros que gire más rápido que aproximadamente 2,2 horas: la "barrera de giro", evidencia de que en realidad son montones de escombros.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Púlsares de milisegundos",
              prompt: r`Algunos púlsares giran cientos de veces por segundo. ¿Qué nos dice el límite de giro sobre ellos?`,
              choices: [
                { t: "Deben ser increíblemente densos, como estrellas de neutrones, o se separarían.", ok: true },
                { t: "deben ser muy grandes", why: r`$T_{\min}$ depende sólo de la densidad. El giro rápido requiere una densidad muy alta, sea cual sea el tamaño.` },
                { t: "Nada: las estrellas pueden girar de todos modos", why: "Todo cuerpo autogravitante tiene un período mínimo fijado por su densidad." },
              ],
              explain: r`Un período de 1,4 ms necesita $\rho \ge \frac{3\pi}{GT^2} \approx 7 \times 10^{16}$ kg/m³, aproximadamente un tercio de la densidad dentro de un núcleo atómico. Esto por sí solo descarta las estrellas ordinarias y las enanas blancas: sólo las estrellas de neutrones encajan.`,
            },
          ],
          recap: [
            r`Un cuerpo que gira se separa en el ecuador si $\omega^2R > GM/R^2$.`,
            r`Periodo mínimo $T_{\min} = \sqrt{3\pi/(G\rho)}$, fijado únicamente por la densidad.`,
            "Los asteroides acumulados en escombros chocan contra una barrera de rotación de 2,2 horas; Los púlsares deben ser estrellas de neutrones.",
          ],
        },
      ],
    },
  ],
};
