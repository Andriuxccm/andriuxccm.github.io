import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
const G = 9.8;
const f2 = (v) => (Math.round(v * 100) / 100).toString();
const bowl = (x) => 0.2 * x * x;

// three frictionless slides from (0, 3) to (6, 0): time to reach each x, from energy conservation
const SLIDE_H = 3, SLIDE_L = 6;
const SLIDES = [
  { col: 'coral', y: (x) => SLIDE_H * (1 - x / SLIDE_L) ** 2.5 },
  { col: 'blue', y: (x) => SLIDE_H * (1 - x / SLIDE_L) },
  { col: 'teal', y: (x) => SLIDE_H * (1 - 0.35 * (x / SLIDE_L) - 0.65 * (x / SLIDE_L) ** 3) },
].map((sl) => {
  const n = 3000, T = [0], X = [0];
  let t = 0;
  for (let i = 1; i <= n; i++) {
    const x0 = (SLIDE_L * (i - 1)) / n, x1 = (SLIDE_L * i) / n, ds = Math.hypot(x1 - x0, sl.y(x1) - sl.y(x0));
    const v = Math.sqrt(2 * 9.8 * (SLIDE_H - sl.y((x0 + x1) / 2)));
    t += ds / v; T.push(t); X.push(x1);
  }
  return { ...sl, T, X, end: t };
});
const slideX = (sl, t) => {
  if (t >= sl.end) return SLIDE_L;
  let lo = 0, hi = sl.T.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (sl.T[m] < t) lo = m; else hi = m; }
  return sl.X[lo] + ((sl.X[hi] - sl.X[lo]) * (t - sl.T[lo])) / (sl.T[hi] - sl.T[lo]);
};

export default {
  id: 'energy',
  subject: 'physics',
  title: "Energía",
  level: "Intermedio",
  cover: 'energy',
  tagline: "El trabajo, la energía cinética, potencial y elástica, la potencia y la ley, nada escapa.",
  description: r`La energía es la contabilidad del universo. Aprenda lo que realmente significa el trabajo, cómo el movimiento y la altura almacenan energía, por qué un patinador siempre regresa a la misma altura, a dónde va la energía cuando las cosas se detienen, cómo los resortes almacenan energía y cómo su propio cuerpo convierte los alimentos en movimiento y calor.`,
  prereq: "Fuerzas y leyes de Newton",
  chapters: [
    {
      title: "Trabajo y energía",
      summary: "Impulsar las cosas y lo que eso te compra.",
      lessons: [
        {
          id: 'work',
          title: "Trabajo",
          summary: "Fuerza multiplicada por distancia, en la dirección correcta",
          icon: 'hand',
          steps: [
            {
              type: 'explain',
              title: "Que significa trabajo",
              body: r`Cuando una fuerza $F$ empuja algo a una distancia $d$ en la dirección de la fuerza, **funciona**
$$W = F\,d$$
El trabajo se mide en **julios**: $1\text{ J} = 1\text{ N} \times 1\text{ m}$. Levantar una manzana (aproximadamente 1 N) 1 m requiere aproximadamente 1 J.

El trabajo es la forma en que se transfiere la energía: el trabajo que haces sobre algo es la energía que le das.

Solo cuenta la parte de la fuerza **a lo largo del movimiento**. Una fuerza en ángulo recto con respecto al movimiento **no realiza trabajo** en absoluto, por muy fuerte que empuje.`,
            },
            {
              type: 'mcq',
              title: "Brazos cansados",
              body: r`Llevas una caja pesada a través de una habitación a una velocidad constante, manteniéndola a la misma altura todo el tiempo.`,
              prompt: "En términos de física, ¿cuánto trabajo realiza la fuerza de sujeción hacia arriba sobre la caja?",
              choices: [
                { t: "Cero", ok: true },
                { t: "Mucho, porque la caja es pesada.", why: "Tus brazos se cansan (tus músculos usan energía), pero la caja no gana energía: no sube ni acelera." },
                { t: "Depende de lo lejos que camines", why: "Tu fuerza apunta hacia arriba, pero la caja se mueve hacia los lados. La fuerza perpendicular al movimiento no produce ningún trabajo." },
              ],
              explain: r`En física, el **trabajo** se realiza sólo cuando una fuerza actúa *a lo largo de* la dirección del movimiento. Tu fuerza apunta hacia arriba, pero la caja se mueve horizontalmente, por lo que tu fuerza de sujeción no actúa sobre ella. La energía de la caja no cambia: misma altura, misma velocidad.`,
            },
            {
              type: 'numeric',
              title: "Empujar la caja",
              prompt: "Empujas una caja con una fuerza constante de 50 N durante 4 m en la dirección del empuje. ¿Cuánto trabajo haces?",
              unit: 'J',
              answer: 200,
              wrong: [
                { v: 12.5, why: r`El trabajo es fuerza **veces** distancia.` },
                { v: 54, why: "Multiplica la fuerza por la distancia. No los agregues." },
              ],
              explain: r`$W = Fd = 50 \times 4 = 200$ J.`,
            },
            {
              type: 'numeric',
              title: "Levanta el libro",
              prompt: r`Levantas lentamente un libro de 2 kg desde el suelo hasta un estante de 1,5 m de altura. ¿Cuánto trabajo haces? ($g = 9.8$m/s²)`,
              unit: 'J',
              answer: 29.4,
              tol: 0.05,
              wrong: [
                { v: 3, why: r`Necesitas la fuerza, no la masa. La fuerza para levantarlo es su peso, $mg$.` },
                { v: 19.6, tol: 0.05, why: "Esa es la fuerza (el peso del libro). Multiplica por la distancia." },
              ],
              explain: r`Levantar lentamente requiere una fuerza igual al peso, $mg = 19.6$ N. Luego $W = 19.6 \times 1.5 = 29.4$ J. En general, levantar requiere $W = mgh$.`,
            },
            {
              type: 'interactive',
              title: "Tirando en ángulo",
              body: r`Arrastras una caja 10 m con una fuerza de 100 N. Sólo funciona la parte de la fuerza a lo largo del movimiento: $W = Fd\cos\theta$. Encuentra el ángulo en el que haces **la mitad** del trabajo de un tirón horizontal.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1, xmax: 9, ymin: -0.5, ymax: 4.5, grid: false, axes: false, maxWidth: 460,
                params: { th: { min: 0, max: 85, step: 1, value: 30, label: "ángulo", color: 'coral', format: (v) => `${v}°` } },
                extra: ({ plot, p, s, arrow }) => { const t = (p.th * Math.PI) / 180; return [s('line', { x1: plot.X(-1), x2: plot.X(9), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink-3)', 'stroke-width': 2 }), s('rect', { x: plot.X(1), y: plot.Y(1.5), width: plot.X(2) - plot.X(0), height: plot.Y(0) - plot.Y(1.5), rx: 4, class: 'fl-amber-soft', stroke: 'var(--amber)' }), arrow(plot.X(3), plot.Y(0.75), plot.X(3 + 4 * Math.cos(t)), plot.Y(0.75 + 4 * Math.sin(t)), { color: 'var(--coral)', width: 4 }), arrow(plot.X(3), plot.Y(0.75), plot.X(3 + 4 * Math.cos(t)), plot.Y(0.75), { color: 'var(--blue)', width: 3 })]; },
                readout: (p) => `pieza útil (azul): ${(100 * Math.cos((p.th * Math.PI) / 180)).toFixed(1)} N · trabajo **${(1000 * Math.cos((p.th * Math.PI) / 180)).toFixed(0)} J**`,
                goal: (p) => p.th === 60,
                hint: "Necesitas cos θ = ½.",
                solution: { th: 60 },
              },
              explain: r`En $60°$, $\cos\theta = \frac12$: 500 J en lugar de 1000 J. La parte hacia arriba de su tirón no hace ningún trabajo en la caja (aunque sí aligera la fricción, por lo que tirar ligeramente hacia arriba aún puede ayudar).`,
            },
            {
              type: 'numeric',
              title: "En un ángulo",
              body: r`Empujas un carrito de la compra 15 m a través de un aparcamiento llano. Su empuje es de 40 N, dirigido a lo largo del mango a 30° **por debajo** de la horizontal. Sólo la parte horizontal del empuje, $F\cos\theta$, actúa a lo largo del movimiento.`,
              widget: {
                kind: 'figure', h: 255, label: "Empujar un carro a lo largo del asa a 30° por debajo de la horizontal", maxWidth: 480,
                draw: () => {
                  const g = 212, d = [Math.cos(Math.PI / 6), Math.sin(Math.PI / 6)], T = [340, 140], E = [T[0] - 130 * d[0], T[1] - 130 * d[1]];
                  const S = [E[0] + 13 - 50 * d[0], E[1] - 22.5 - 50 * d[1]], F = [S[0] + 100 * d[0], S[1] + 100 * d[1]];
                  return [...Dw.ground(40, 570, g), Dw.box(340, 140, 150, 56, 'teal', { soft: true, stroke: 'ink', rx: 4 }), Dw.circle([365, 201], 10, { fill: 'ink-3' }), Dw.circle([465, 201], 10, { fill: 'ink-3' }),
                    Dw.seg(E, T, { width: 5 }), Dw.pointer(S[0], S[1], F[0], F[1], 'coral', 4), Dw.label(S[0] - 8, S[1] + 5, "empujar 40N", { size: 14, color: 'coral', anchor: 'end' }),
                    Dw.seg(S, [S[0] + 110, S[1]], { color: 'ink-3', width: 1.5, dash: '5 5' }), ...Dw.angle(S, [S[0] + 110, S[1]], F, { r: 62, text: '30°', color: 'amber', lr: 84 }),
                    Dw.pointer(340, 240, 540, 240, 'blue', 3), Dw.label(440, 234, "se mueve 15m", { size: 14, color: 'blue' })];
                },
              },
              prompt: "¿Cuánto trabajo hace tu empujón sobre el carro? (Julio más cercano).",
              hint: r`Sólo funciona la parte horizontal del empujón: $W = F d\cos 30°$.`,
              unit: 'J',
              answer: 40 * 15 * Math.cos(Math.PI / 6),
              tol: 1,
              wrong: [
                { v: 600, why: r`Sólo cuenta la parte del empuje a lo largo del movimiento: $F\cos 30° \approx 34.6$ N.` },
                { v: 300, why: r`Eso usa $\sin 30°$. La parte horizontal es $F\cos\theta$.` },
              ],
              explain: r`$W = F d \cos\theta = 40 \times 15 \times \cos 30° \approx 40 \times 15 \times 0.866 \approx 520$ J. La parte descendente del empuje no actúa sobre el carro; simplemente presiona sus ruedas con más fuerza contra el suelo.`,
            },
            {
              type: 'mcq',
              title: "Trabajo negativo",
              prompt: "Un disco de hockey se desliza sobre hielo rugoso y frena. ¿Qué tipo de trabajo realiza la fricción sobre el disco?",
              cols: 2,
              choices: [
                { t: "trabajo negativo", ok: true },
                { t: "Trabajo positivo", why: "La fricción apunta hacia atrás mientras el disco avanza. Quita energía." },
                { t: "Sin trabajo", why: "La fricción actúa a lo largo de la línea de movimiento (hacia atrás), por lo que sí funciona." },
              ],
              explain: r`Cuando una fuerza apunta **contra** el movimiento, realiza un trabajo **negativo**: elimina energía. Por eso el disco se ralentiza.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Arriba las escaleras",
              prompt: "Una persona de 60 kg sube unas escaleras de 3 m de altura. ¿Cuánto trabajo hacen contra la gravedad?",
              unit: 'J',
              answer: 1764,
              tol: 1,
              wrong: [
                { v: 180, why: r`Multiplica también por $g$: la fuerza es el peso $mg$, no la masa.` },
                { v: 588, tol: 1, why: "Ese es el peso de la persona en newtons. Multiplica por la altura." },
              ],
              explain: r`$W = mgh = 60 \times 9.8 \times 3 = 1764$ J. Sólo importa la subida vertical, no la longitud de la escalera.`,
            },
          ],
          recap: [
            r`Trabajo $W = Fd\cos\theta$, medido en julios (J = N·m).`,
            "Las fuerzas perpendiculares al movimiento no realizan trabajo. Las fuerzas contrarias al movimiento realizan trabajo negativo.",
            r`Para elevar una masa $m$ a través de una altura $h$ se necesita $W = mgh$.`,
          ],
        },
        {
          id: 'kinetic',
          title: "Energía cinética",
          summary: "La energía del movimiento.",
          icon: 'play',
          steps: [
            {
              type: 'explain',
              title: "Energía cinética",
              body: r`La energía que algo tiene porque se mueve es su **energía cinética**:
$$KE = \tfrac12 m v^2$$

¿De dónde viene eso? Empujar una masa $m$ desde el reposo con una fuerza $F$ a lo largo de una distancia $d$. Se acelera con $a = F/m$ y desde el curso Motion $v^2 = 2ad$. Entonces el trabajo realizado es
$$W = Fd = (ma)\,d = m \cdot \frac{v^2}{2} = \tfrac12 m v^2.$$`,
            },
            {
              type: 'mcq',
              title: "Más rápido cuesta más",
              body: r`En el curso de Movimiento, descubriste que duplicar la velocidad de un automóvil hace que su distancia de frenado **4 veces** sea más larga. Los frenos empujan con la misma fuerza en ambos sentidos.`,
              prompt: "Entonces, ¿cuánta energía más deben eliminar los frenos cuando el automóvil va el doble de rápido?",
              cols: 2,
              choices: [
                { t: "4 veces más", ok: true },
                { t: "2 veces mas", why: r`Los frenos sí funcionan $W = Fd$. Misma fuerza, pero 4 veces la distancia.` },
                { t: "lo mismo", why: "Un coche más rápido es más difícil de detener. Los frenos tienen que funcionar en una distancia más larga." },
              ],
              explain: r`Trabajo $= F \times d$. Misma fuerza de frenado, cuatro veces la distancia: cuatro veces el trabajo. Entonces, un automóvil que va dos veces más rápido lleva **cuatro veces** la energía del movimiento.`,
            },
            {
              type: 'numeric',
              title: "Coche",
              prompt: "¿Cuál es la energía cinética de un automóvil de 1000 kg que se mueve a 20 m/s?",
              unit: 'J',
              answer: 200000,
              wrong: [
                { v: 10000, why: r`Cuadrar la velocidad: $20^2 = 400$.` },
                { v: 400000, why: r`No te olvides del $\tfrac12$.` },
                { v: 20000, why: r`$KE = \tfrac12 \times 1000 \times 20^2$.` },
              ],
              explain: r`$KE = \tfrac12 \times 1000 \times 20^2 = 500 \times 400 = 200{,}000$ J $= 200$ kJ.`,
            },
            {
              type: 'mcq',
              title: "Masa versus velocidad",
              prompt: "¿Cuál tiene más energía cinética?",
              choices: [
                { t: "Una pelota de 1 kg se mueve a 6 m/s", ok: true },
                { t: "Una pelota de 2 kg se mueve a 3 m/s", why: r`La velocidad cuenta dos veces (está al cuadrado): $\tfrac12 \times 2 \times 3^2 = 9$ J vs $\tfrac12 \times 1 \times 6^2 = 18$ J.` },
                { t: "Son iguales", why: r`Masa × velocidad es igual (6 cada una), pero la energía cinética usa velocidad **al cuadrado**.` },
              ],
              explain: r`$\tfrac12 (1)(6^2) = 18$ J supera a $\tfrac12 (2)(3^2) = 9$ J. Duplicar la velocidad importa más que duplicar la masa.`,
            },
            {
              type: 'explain',
              title: "El teorema trabajo-energía",
              body: r`La derivación muestra algo general: el trabajo **neto** realizado sobre un objeto es igual al cambio en su energía cinética.
$$W_\text{neta} = \Delta KE = KE_\text{final} - KE_\text{inicial}$$
El trabajo neto positivo lo acelera. El trabajo neto negativo (como la fricción o los frenos) lo ralentiza.`,
            },
            {
              type: 'numeric',
              title: "Tirar",
              prompt: "Lanzas una pelota de 0,5 kg llevándola desde el reposo a 4 m/s. ¿Cuánto trabajo neto hiciste en él?",
              unit: 'J',
              answer: 4,
              wrong: [
                { v: 8, why: r`Recuerda el $\tfrac12$: $\tfrac12 \times 0.5 \times 16$.` },
                { v: 1, why: r`Cuadrar la velocidad: $4^2 = 16$.` },
              ],
              explain: r`$W = \Delta KE = \tfrac12 (0.5)(4^2) - 0 = 4$ J.`,
            },
            {
              type: 'interactive',
              title: "Cuatro veces la energía",
              body: r`Un automóvil de 1000 kg viaja a 30 km/h. Encuentra la velocidad a la que tiene **cuatro veces** más energía cinética.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 130, ymin: 0, ymax: 700, grid: false, height: 260, axes: { xlabel: "velocidad (km/h)", ylabel: "energía cinética (kJ)", xticks: 20, yticks: 100 },
                params: { v: { min: 10, max: 130, step: 1, value: 45, label: "velocidad", color: 'coral', format: (v) => `${v} kilómetros por hora` } },
                curves: [{ f: (x) => 0.5 * 1000 * (x / 3.6) ** 2 / 1000, color: 'violet', width: 3 }, { f: () => 4 * 0.5 * 1000 * (30 / 3.6) ** 2 / 1000, color: 'teal', dash: true }],
                points: [{ x: (p) => p.v, y: (p) => 0.5 * 1000 * (p.v / 3.6) ** 2 / 1000, color: 'coral' }],
                readout: (p) => `${p.v} km/h: **${(0.5 * 1000 * (p.v / 3.6) ** 2 / 1000).toFixed(0)} kJ** (a 30 km/h: ${(0.5 * 1000 * (30 / 3.6) ** 2 / 1000).toFixed(0)} kJ)`,
                goal: (p) => p.v === 60,
                hint: "La energía cinética crece con el cuadrado de la velocidad.",
                solution: { v: 60 },
              },
              explain: r`El doble de velocidad, cuatro veces la energía: 60 km/h. Los frenos deben liberar cuatro veces más energía, por lo que la distancia de frenado también se cuadriplica: una colisión a 60 km/h es mucho más del doble que una a 30.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Fuerza de frenado",
              prompt: "Un automóvil de 1200 kg que se mueve a 25 m/s frena hasta detenerse a más de 50 m. ¿Cuál es la fuerza de frenado promedio?",
              unit: 'N',
              answer: 7500,
              wrong: [
                { v: 375000, why: "Esa es la energía cinética en julios. Divide por la distancia para obtener la fuerza." },
                { v: 600, why: r`Utiliza la energía cinética, $\tfrac12 m v^2$, no solo $mv$.` },
                { v: 15000, why: r`No olvides el $\tfrac12$ en $\tfrac12 m v^2$.` },
              ],
              explain: r`Hay que eliminar toda la energía cinética: $KE = \tfrac12 (1200)(25^2) = 375{,}000$ J. Los frenos hacen ese trabajo en 50 m: $F = W/d = 375{,}000 / 50 = 7500$ N.`,
            },
          ],
          recap: [
            r`$KE = \tfrac12 mv^2$: el doble de velocidad significa cuatro veces la energía.`,
            r`Teorema trabajo-energía: $W_\text{neta} = \Delta KE$.`,
            "Detener un objeto en movimiento significa eliminar toda su energía cinética.",
          ],
        },
        {
          id: 'potential',
          title: "Energía potencial",
          summary: "Energía almacenada en altura y resortes.",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Energía potencial gravitacional",
              body: r`Levantar una masa $m$ lentamente requiere una fuerza igual a su peso, $mg$. Sobre una altura $h$, esa fuerza sí funciona $mg \times h$. La energía no se pierde: se almacena como **energía potencial gravitacional**:
$$PE = mgh$$
donde $h$ es la altura sobre un nivel que **usted elige** como cero. Cuando el objeto cae, esta energía almacenada se convierte en energía cinética.`,
            },
            {
              type: 'numeric',
              title: "Levantamiento",
              prompt: r`¿Cuánto trabajo se necesita para levantar una bolsa de 3 kg 2 m?`,
              unit: 'J',
              answer: 58.8,
              tol: 0.05,
              wrong: [{ v: 6, why: r`Utiliza el peso $mg$ como fuerza: $3 \times 9.8 \times 2$.` }],
              explain: r`$W = mgh = 3 \times 9.8 \times 2 = 58.8$ J. Esa energía no ha desaparecido. Está almacenado, listo para regresar si se te cae la bolsa.`,
            },
            {
              type: 'mcq',
              title: "¿Cuál cero?",
              body: r`Un libro se encuentra en un estante a 2 m del suelo y a 1,2 m por encima de una mesa. Ana mide alturas desde el suelo. Ben los mide desde la mesa.`,
              prompt: "¿Quién tiene razón acerca de la energía potencial del libro?",
              choices: [
                { t: "Ambos. Sólo importan los cambios en PE, y en ellos están de acuerdo", ok: true },
                { t: "Ana, porque el suelo es el cero real.", why: "Nada hace que el suelo sea especial. Cualquier nivel funciona, siempre y cuando lo mantengas." },
                { t: "Ben, porque la mesa está más cerca.", why: "Estar más cerca no hace que un nivel sea más correcto. Cualquier nivel sirve." },
              ],
              explain: r`Obtienen diferentes valores de PE, pero si el libro cae sobre la mesa, ambos calculan el **mismo cambio** en PE, y ese cambio es lo que se convierte en energía cinética. Al igual que la altitud, que se puede medir desde el nivel del mar o desde el suelo, el cero es una elección.`,
            },
            {
              type: 'numeric',
              title: "Inmersión alta",
              prompt: "Un buzo de 50 kg se encuentra sobre una plataforma de 10 m. ¿Cuál es su energía potencial en relación con el agua?",
              unit: 'J',
              answer: 4900,
              wrong: [{ v: 500, why: r`Incluye $g$: $PE = mgh = 50 \times 9.8 \times 10$.` }],
              explain: r`$PE = mgh = 50 \times 9.8 \times 10 = 4900$ J.`,
            },
            {
              type: 'explain',
              title: "Los resortes también almacenan energía",
              body: r`Un resorte empuja con más fuerza cuanto más lo aplastas: $F = kx$, donde $k$ es la rigidez del resorte y $x$ es hasta qué punto está aplastado (*ley de Hooke*).

El trabajo para aplastarlo es el área bajo la gráfica de fuerza, que es un triángulo:
$$PE_\text{muelle} = \tfrac12 k x^2$$`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 0.22, ymin: 0, ymax: 45, grid: 0.02, gridY: 5, height: 300, axes: { xlabel: 'x (m)', ylabel: 'F (N)', xfmt: (v) => (Math.round(v * 100) / 100).toString() },
                params: { X: { min: 0.02, max: 0.2, step: 0.01, value: 0.1, label: '$x$', color: 'teal', format: (v) => `${fix(v, 2)} m` } },
                curves: [{ f: (x) => 200 * x, color: 'teal' }],
                extra: ({ plot, p, s }) => [s('path', { d: `M${plot.X(0)} ${plot.Y(0)} L${plot.X(p.X)} ${plot.Y(0)} L${plot.X(p.X)} ${plot.Y(200 * p.X)} Z`, class: 'fl-teal', opacity: 0.25 })],
                readout: (p) => r`$k = 200$ N/m: $\;PE = \tfrac12 (200)(${fix(p.X, 2)})^2 = ${fix(100 * p.X * p.X, 2)}$ J`,
              },
            },
            {
              type: 'numeric',
              title: "Calabaza",
              prompt: "Un resorte con k = 200 N/m se comprime 0,1 m. ¿Cuánta energía almacena?",
              unit: 'J',
              answer: 1,
              wrong: [
                { v: 20, why: r`Esa es la fuerza, $kx$. La energía es $\tfrac12 k x^2$.` },
                { v: 2, why: r`No te olvides del $\tfrac12$.` },
                { v: 10, why: r`Cuadrar la compresión: $0.1^2 = 0.01$.` },
              ],
              explain: r`$PE = \tfrac12 k x^2 = \tfrac12 \times 200 \times 0.01 = 1$ J.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El doble de lejos",
              prompt: "Comprimes el mismo resorte el doble. ¿Cuánta energía más almacena?",
              cols: 2,
              choices: [
                { t: "4 veces", ok: true },
                { t: "2 veces", why: r`La energía depende de $x^2$. Tanto la fuerza como la distancia se duplican.` },
                { t: "8 veces", why: r`Es $x^2$, no $x^3$.` },
              ],
              explain: r`$PE \propto x^2$: duplica $x$ y obtendrás $2^2 = 4$ veces la energía. Aplastarlo el doble requiere el doble de distancia y, en promedio, el doble de fuerza.`,
            },
          ],
          recap: [
            r`PE gravitacional $= mgh$, medido desde un nivel cero de su elección. Sólo importan los cambios en PE.`,
            r`Spring PE $= \tfrac12 k x^2$, el área bajo el gráfico fuerza-compresión.`,
            "La energía potencial es energía almacenada que puede volver a ponerse en movimiento.",
          ],
        },
      ],
    },
    {
      title: "Conservación",
      summary: "La energía cambia de forma, pero el total nunca cambia.",
      lessons: [
        {
          id: 'conservation',
          title: "El parque de patinaje",
          summary: "Cinético ↔ potencial",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Entra",
              body: r`Arrastra la pelota a cualquier punto de partida en esta pista sin fricción y luego presiona **Soltar**. Cuidado con las barritas energéticas.`,
              widget: { kind: 'energy', track: bowl, xmin: -5.5, xmax: 5.5, ymax: 6, x0: -4, m: 1, dragStart: true, bars: ['ke', 'pe', 'total'], T: 12, ready: true },
              after: r`Cuando la bola cae, {teal:PE} se convierte en {blue:KE}. A medida que asciende, KE vuelve a convertirse en PE. La barra **total** nunca se mueve.`,
            },
            {
              type: 'mcq',
              title: "¿A qué altura?",
              prompt: "Lanzada desde 4 m de altura por un lado de una pista sin fricción, ¿a qué altura llega la pelota al otro lado?",
              cols: 2,
              choices: [
                { t: "exactamente 4 metros", ok: true },
                { t: "Menos de 4m", why: "Sin fricción, nada le quita energía a la pelota." },
                { t: "Más de 4 metros", why: "Eso necesitaría más energía de la que tenía la pelota al principio." },
              ],
              explain: r`En su punto más alto, la pelota se detiene momentáneamente, por lo que toda su energía vuelve a ser PE. La energía total no cambia, por lo que el PE y la altura son los mismos que al principio: 4 m.`,
            },
            {
              type: 'explain',
              title: "Conservación de energía",
              body: r`::: key
Sin fricción, la energía cinética más la potencial se mantienen constantes: $KE + PE = \text{constante}$.
:::

Para algo que cae desde la altura $h$, todo el PE se convierte en KE en la parte inferior:
$$\tfrac12 m v^2 = m g h \quad\Rightarrow\quad v = \sqrt{2gh}$$
La masa se cancela, por lo que la velocidad en el fondo depende sólo de la altura.`,
            },
            {
              type: 'numeric',
              title: "Velocidad en el fondo",
              prompt: "Un patinador parte del reposo a 5 m por encima del fondo de un semitubo sin fricción. ¿A qué velocidad van en el fondo?",
              unit: 'm/s',
              answer: Math.sqrt(2 * G * 5),
              tol: 0.03,
              wrong: [
                { v: 98, tol: 0.1, why: r`Ese es $v^2$. Saca la raíz cuadrada.` },
                { v: 7, tol: 0.03, why: r`$\sqrt{49} = 7$ se olvida del 2 en $v = \sqrt{2gh}$.` },
              ],
              explain: r`$v = \sqrt{2gh} = \sqrt{2 \times 9.8 \times 5} = \sqrt{98} \approx 9.90$ m/s.`,
            },
            {
              type: 'interactive',
              title: "Trampa de velocidad",
              body: r`Elige un punto de partida para que la pelota pase por el fondo a **8 m/s** (con un margen de error de 0,2 m/s). Arrastra la bola y luego presiona **Soltar** para probar.`,
              widget: {
                kind: 'energy', track: bowl, xmin: -5.5, xmax: 5.5, ymax: 6, x0: -1.5, m: 1, dragStart: true, bars: ['ke', 'pe', 'total'], T: 4,
                params: { x0: { min: -5.3, max: 5.3, step: 0.1, value: -1.5, slider: false } },
                readout: ({ h, v, maxSpeed, x0 }) => r`altura inicial $= ${fix(bowl(x0), 2)}$ m $\quad$ velocidad máxima $= ${fix(maxSpeed, 2)}$ m/s`,
                needRun: true,
                goal: (p, st) => {
                  const v = Math.sqrt(2 * G * bowl(p.x0));
                  return Math.abs(v - 8) <= 0.2 ? true : { ok: false, msg: `A partir de ${f2(bowl(p.x0))} m la velocidad de fondo es ${f2(v)} m/s.` };
                },
                hint: r`Resuelva $\sqrt{2gh} = 8$ para $h$.`,
                solution: { x0: -4 },
              },
              explain: r`$h = \frac{v^2}{2g} = \frac{64}{19.6} \approx 3.27$m. Cualquier comienzo cerca de esa altura funciona.`,
            },
            {
              type: 'mcq',
              title: "Tres diapositivas",
              body: r`Tres toboganes de agua sin fricción comienzan a la misma altura y terminan a la misma altura. Uno es empinado y recto, otro es suave y largo, y el otro es sinuoso.`,
              prompt: "¿Qué ciclista es más rápido en la parte inferior?",
              choices: [
                { t: "Todos alcanzan la misma velocidad.", ok: true },
                { t: "El tobogán empinado", why: "El ciclista empinado llega **antes**, pero no más rápido: los tres pierden la misma altura, por lo que ganan el mismo KE." },
                { t: "El tobogán sinuoso", why: "Sin fricción, la forma del camino no cambia la energía." },
              ],
              explain: r`Cada ciclista convierte la misma caída en PE, $mgh$, en KE, por lo que todos llegan a $v = \sqrt{2gh}$. El camino cambia **el tiempo** que lleva, no la velocidad final. (Los deslizamientos reales tienen fricción, lo que hace que los deslizamientos más largos sean más lentos).`,
            },
            { /*anim:energy*/
              type: 'explain',
              kicker: "Explora",
              title: "La carrera",
              body: r`Aquí hay tres toboganes sin fricción, todos con una caída de 3 m. Suelta a tres corredores juntos y observa tanto el **orden de llegada** como la **velocidad** que cada uno tiene en la parte inferior.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.4, xmax: 6.6, ymin: -0.5, ymax: 3.5, grid: false, axes: false, maxWidth: 560,
                animate: { param: 't', speed: 0.5, max: 3.3, autoplay: true },
                curves: SLIDES.map((sl) => ({ f: (x) => sl.y(x), from: 0, to: SLIDE_L, color: sl.col, width: 3 })),
                extra: ({ plot, p, s }) => SLIDES.map((sl) => {
                  const x = slideX(sl, p.t), y = sl.y(x);
                  return s('circle', { cx: plot.X(x), cy: plot.Y(y) - 9, r: 9, class: `fl-${sl.col}`, stroke: 'var(--card)', 'stroke-width': 2 });
                }),
                readout: (p) => `tiempo ${fix(Math.min(p.t, 2.6), 2)} s · terminado: ${SLIDES.map((sl) => (p.t >= sl.end ? `{${sl.col}:${fix(sl.end, 2)} s}` : `{${sl.col}:…}`)).join(', ')} · velocidad en la parte inferior: **${fix(Math.sqrt(2 * 9.8 * SLIDE_H), 2)} m/s** para los tres`,
              },
              after: r`Los tres ciclistas llegan al fondo a la **misma velocidad**, $\sqrt{2gh} = 7.67$ m/s, porque cada uno convierte la misma caída de 3 m en energía cinética. Pero no llegan juntos: gana el tobogán que desciende abruptamente al principio, porque su corredor toma velocidad temprano y la mantiene durante el resto del camino. La energía te dice **qué tan rápido**, no **cuán pronto**. (La forma más rápida posible es una curva llamada braquistócrona).`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Péndulo",
              body: r`Se aparta una masa de péndulo hasta que quede a 0,45 m por encima de su punto más bajo y luego se suelta.`,
              prompt: "¿Qué tan rápido se mueve en la parte inferior de su oscilación?",
              unit: 'm/s',
              answer: Math.sqrt(2 * G * 0.45),
              tol: 0.02,
              wrong: [{ v: 8.82, tol: 0.02, why: r`Ese es $v^2$. Saca la raíz cuadrada.` }],
              explain: r`La tensión de la cuerda es siempre perpendicular al movimiento, por lo que no realiza ningún trabajo. Se conserva energía: $v = \sqrt{2 \times 9.8 \times 0.45} = \sqrt{8.82} \approx 2.97$ m/s.`,
            },
          ],
          recap: [
            r`Sin fricción, $KE + PE$ permanece constante.`,
            r`Caída desde la altura $h$: $v = \sqrt{2gh}$, lo mismo para cualquier masa y cualquier forma de camino.`,
            "Un objeto sólo puede volver a subir hasta su altura inicial, nunca más arriba.",
          ],
        },
        {
          id: 'friction-heat',
          title: "Adónde va la energía",
          summary: "Fricción, calor y eficiencia.",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Añadir fricción",
              body: r`Misma pista, pero ahora con fricción. Desliza la fricción hacia arriba y presiona **Liberar**. La nueva barra {coral:Heat} muestra la energía convertida en energía térmica.`,
              widget: {
                kind: 'energy', track: bowl, xmin: -5.5, xmax: 5.5, ymax: 6, x0: -4.5, m: 1, bars: ['ke', 'pe', 'th', 'total'], T: 30,
                params: { mu: { min: 0, max: 0.2, step: 0.01, value: 0.05, label: r`$\mu$`, color: 'coral' } },
                ready: true,
              },
              after: "La pelota sube un poco más en cada movimiento y finalmente se asienta en el fondo. Observa que la barra **total**, que incluye el calor, nunca cambia.",
            },
            {
              type: 'mcq',
              title: "¿A dónde fue?",
              prompt: "Cuando la pelota finalmente se detiene en el fondo, ¿adónde se ha ido su energía original?",
              choices: [
                { t: "En energía térmica: la pelota y la pista se calentaron un poco", ok: true },
                { t: "Fue destruido por la fricción.", why: "La energía nunca se destruye. La fricción lo cambia a otra forma." },
                { t: "Sigue siendo energía potencial.", why: "La pelota está en el punto más bajo, por lo que tiene el menor PE posible." },
              ],
              explain: r`La fricción convierte la energía cinética en **energía térmica**: el movimiento aleatorio de los átomos, que sentimos como calor. Frota tus manos y podrás sentirlo.`,
            },
            {
              type: 'explain',
              title: "No se pierde nada",
              body: r`::: key
La energía nunca se crea ni se destruye. Sólo cambia de forma.
:::

Cuando la energía "desaparece", busque adónde se fue: generalmente calor y, a veces, sonido o luz. Esta es una de las leyes más exhaustivamente probadas de toda la física.`,
            },
            {
              type: 'numeric',
              title: "Caja corredera",
              prompt: "Una caja de 2 kg se desliza por el suelo a 3 m/s y queda en reposo. ¿Cuánta energía térmica produjo la fricción?",
              unit: 'J',
              answer: 9,
              wrong: [
                { v: 18, why: r`Recuerda el $\tfrac12$ en $\tfrac12 m v^2$.` },
                { v: 6, why: r`Cuadrar la velocidad: $\tfrac12 \times 2 \times 3^2$.` },
              ],
              explain: r`Toda su energía cinética se convierte en calor: $\tfrac12 (2)(3^2) = 9$ J.`,
            },
            {
              type: 'numeric',
              title: "Pista de trineo",
              body: r`Un trineo de 40 kg comienza en reposo en la cima de una colina de 10 m de altura y llega al fondo a 10 m/s.`,
              prompt: "¿Cuánta energía se convirtió en calor durante el descenso?",
              unit: 'J',
              answer: 1920,
              tol: 1,
              wrong: [
                { v: 3920, tol: 1, why: "Esa es toda la educación física con la que empezó. Parte de ella se convirtió en KE." },
                { v: 2000, tol: 1, why: "Ese es el KE en la parte inferior. La pregunta es por la energía que le falta al PE." },
              ],
              explain: r`Inicio: $PE = 40 \times 9.8 \times 10 = 3920$ J. Final: $KE = \tfrac12 \times 40 \times 10^2 = 2000$ J. La diferencia, $3920 - 2000 = 1920$ J, se convirtió en calor (y un poco de sonido).`,
            },
            {
              type: 'explain',
              title: "Eficiencia",
              body: r`Las máquinas nunca transforman toda la energía que reciben en la forma que queremos. Su **eficiencia** es
$$\text{rendimiento} = \frac{\text{energía útil de salida}}{\text{energía total de entrada}}$$
Un motor de automóvil típico de gasolina transforma aproximadamente entre un cuarto y un tercio de la energía de su combustible en movimiento, y el resto se evapora en forma de calor. Una vieja bombilla incandescente convierte sólo un pequeño porcentaje de su electricidad en luz visible. Los LED funcionan muchas veces mejor.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Cabrestante",
              prompt: "Un cabrestante eléctrico utiliza 500 J de energía eléctrica para levantar una carga de 20 kg a 2 m. ¿Cuál es su eficiencia, en porcentaje?",
              unit: '%',
              answer: 78.4,
              tol: 0.2,
              wrong: [
                { v: 8, why: r`La energía útil es $mgh$, que incluye $g$.` },
                { v: 392, tol: 0.5, why: "Esa es la energía útil en julios. Divídalo por la entrada de 500 J." },
              ],
              explain: r`Salida útil: $mgh = 20 \times 9.8 \times 2 = 392$ J. Eficiencia: $392 / 500 = 0.784 = 78.4\%$. Los otros 108 J se convirtieron en calor en el motor y los engranajes.`,
            },
          ],
          recap: [
            "La fricción convierte la energía cinética en energía térmica. La energía total aún se conserva.",
            "La energía no se puede crear ni destruir, sólo transformar.",
            "Eficiencia = producción útil ÷ insumo total, que siempre es inferior al 100%.",
          ],
        },
        {
          id: 'power',
          title: "Potencia",
          summary: "¿Qué tan rápido fluye la energía?",
          icon: 'bolt',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Correr o caminar",
              body: r`Dos gemelos idénticos suben por la misma escalera. Uno sube corriendo en 5 s y el otro camina en 20 s.`,
              prompt: "¿Quién trabaja más contra la gravedad?",
              choices: [
                { t: "ellos hacen el mismo trabajo", ok: true },
                { t: "el corredor", why: r`El trabajo es $mgh$: la misma masa y la misma altura, entonces el mismo trabajo. El corredor simplemente lo hace más rápido.` },
                { t: "El andador, porque tardan más", why: "El tiempo no aparece en la obra. Es el mismo peso levantado a la misma altura." },
              ],
              explain: r`Misma masa, misma altura, por lo tanto el mismo trabajo ($mgh$). Lo que difiere es **la rapidez** con la que se realiza el trabajo. Eso es **potencia**.`,
            },
            {
              type: 'explain',
              title: "Potencia",
              body: r`**Potencia** es la tasa de realización de trabajo (transferencia de energía):
$$P = \frac{W}{t}$$
Se mide en **vatios**: $1\text{ W} = 1\text{ J/s}$. El corredor de arriba produce 4 veces la potencia del caminante.

Como referencia: una persona puede mantener unos 100 W durante horas y un ciclista de élite puede mantener aproximadamente 400 W durante una hora. Un caballo de fuerza equivale aproximadamente a 746 W.`,
            },
            {
              type: 'numeric',
              title: "Poder de escalera",
              prompt: "Una persona de 60 kg sube 3 m de escaleras en 4 s. ¿Cuál es su potencia de salida contra la gravedad?",
              unit: 'W',
              answer: 441,
              tol: 0.5,
              wrong: [
                { v: 1764, tol: 1, why: "Ese es el trabajo en julios. Dividir por el tiempo." },
                { v: 45, why: r`Utiliza $mgh$ para el trabajo: $60 \times 9.8 \times 3$, luego divida entre 4.` },
              ],
              explain: r`$W = mgh = 1764$ J. $P = W/t = 1764/4 = 441$ W, ¡más de medio caballo de fuerza!`,
            },
            {
              type: 'numeric',
              title: "Hervidor",
              prompt: "Una tetera de 2000 W funciona durante 3 minutos. ¿Cuánta energía utiliza, en kilojulios?",
              unit: 'kJ',
              answer: 360,
              wrong: [
                { v: 6, why: "Primero convierta 3 minutos a 180 segundos." },
                { v: 360000, why: "Eso está en julios. La pregunta pide kilojulios." },
              ],
              explain: r`$E = Pt = 2000 \text{ W} \times 180 \text{ s} = 360{,}000$ J $= 360$ kJ.`,
            },
            {
              type: 'explain',
              title: "El kilovatio-hora",
              body: r`Las facturas de electricidad utilizan una unidad de energía mayor, el **kilovatio-hora**: la energía utilizada por 1000 W funcionando durante 1 hora.
$$1\text{ kWh} = 1000\text{ W} \times 3600\text{ s} = 3.6\text{ millones de J}$$`,
            },
            {
              type: 'numeric',
              title: "Factura del calentador",
              prompt: r`Un calentador de 2 kW funciona durante 5 horas. La electricidad cuesta \$0,20 por kWh. ¿Cuánto cuesta eso en dólares?`,
              unit: "dolares",
              answer: 2,
              wrong: [
                { v: 10, why: "Esa es la energía en kWh. Multiplica por el precio del kWh." },
                { v: 0.2, why: r`Utiliza $2 \times 5 = 10$ kWh, no 1.` },
              ],
              explain: r`Energía: $2 \text{ kW} \times 5 \text{ h} = 10$ kWh. Costo: $10 \times \$0.20 = \$2.00$.`,
            },
            {
              type: 'interactive',
              title: "Un sprint potente",
              body: r`Una persona de 60 kg sube corriendo un tramo de escaleras de 3 m. ¿A qué velocidad deben subir para generar **300 W**?`,
              widget: {
                kind: 'graph', xmin: 2, xmax: 15, ymin: 0, ymax: 900, grid: false, height: 260, axes: { xlabel: "hora de escalar (s)", ylabel: "potencia (W)", xticks: 2, yticks: 200, xAt: 2 },
                params: { t: { min: 2, max: 15, step: 0.01, value: 10, label: "tiempo", color: 'coral', format: (v) => `${v.toFixed(2)} s` } },
                curves: [{ f: (x) => (60 * 9.8 * 3) / x, color: 'violet', width: 3 }, { f: () => 300, color: 'teal', dash: true }],
                points: [{ x: (p) => p.t, y: (p) => (60 * 9.8 * 3) / p.t, color: 'coral' }],
                readout: (p) => `energía necesaria: ${(60 * 9.8 * 3).toFixed(0)} J · potencia **${((60 * 9.8 * 3) / p.t).toFixed(0)} W**`,
                goal: (p) => Math.abs((60 * 9.8 * 3) / p.t - 300) < 2,
                hint: "Potencia = energía ÷ tiempo, y la energía es mgh.",
                solution: { t: 5.88 },
              },
              explain: r`La subida necesita $mgh = 60 \times 9.8 \times 3 \approx 1{,}760$ J; hacerlo en aproximadamente **5,9 s** significa 300 W. Si se reduce a la mitad el tiempo, la potencia se duplica, aunque la energía sigue siendo la misma. Los atletas en forma pueden producir brevemente más de 1.000 W.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Cero a 100",
              prompt: "Un automóvil de 1000 kg pasa del reposo a 27 m/s en 9 s. ¿Qué potencia promedio (en kilovatios) se destina a su energía cinética?",
              unit: 'kW',
              answer: 40.5,
              tol: 0.1,
              wrong: [
                { v: 364.5, tol: 0.2, why: "Esa es la energía cinética en kJ. Dividir por el tiempo." },
                { v: 81, tol: 0.2, why: r`Recuerda el $\tfrac12$ en la energía cinética.` },
                { v: 3, why: "Esa es la aceleración. Encuentra primero la energía cinética." },
              ],
              explain: r`$KE = \tfrac12 (1000)(27^2) = 364{,}500$ J. $P = 364{,}500 / 9 = 40{,}500$ W $= 40.5$ kW (alrededor de 54 caballos de fuerza). Los coches reales necesitan más que esto, porque parte de la energía se pierde debido a la resistencia del aire, la fricción y el calor del motor.`,
            },
          ],
          recap: [
            r`Potencia $P = W/t$, medida en vatios (1 W = 1 J/s).`,
            r`Energía $= P \times t$. 1 kWh = 3,6 MJ.`,
            "El mismo trabajo realizado más rápido significa más potencia.",
          ],
        },
      ],
    },
    {
      title: "Energía en la práctica",
      summary: "Manantiales y gente.",
      lessons: [
        {
          id: 'elastic',
          title: "Resortes y energía elástica",
          summary: "Almacenamiento de energía mediante estiramientos",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Energía en un tramo",
              body: r`Estirar o comprimir un resorte requiere trabajo y el resorte lo almacena. Dado que la fuerza crece con el estiramiento ($F = kx$), el trabajo es el área de un triángulo bajo la gráfica fuerza-extensión:
$$E = \tfrac12 k x^2$$
Los arcos, catapultas, trampolines y pértiga almacenan energía elásticamente y luego la devuelven en forma de movimiento.`,
            },
            {
              type: 'numeric',
              title: "Duplica el estiramiento",
              prompt: r`Si comprimes un resorte el doble, ¿cuántas veces más energía almacena?`,
              unit: '×',
              answer: 4,
              wrong: [{ v: 2, why: r`La energía va como $x^2$: $2^2 = 4$.` }],
              explain: r`$\tfrac12 k(2x)^2 = 4 \times \tfrac12 kx^2$. Tanto la fuerza como la distancia se duplican, por lo que el área (energía) se cuadruplica.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Lanzador de muelle",
              prompt: r`Un resorte ($k = 400$ N/m) lanza una bola de 50 g hacia arriba. ¿Cuánto debes comprimirla para que la pelota se eleve exactamente **2 m**? (Ignore la resistencia del aire).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 4, ymin: -0.3, ymax: 4.6, grid: false, axes: false, height: 300, maxWidth: 360,
                params: { x: { min: 0.01, max: 0.15, step: 0.01, value: 0.04, label: "compresión", color: 'violet', format: (v) => `${(v * 100).toFixed(0)} cm` } },
                extra: ({ plot, p, s }) => {
                  const h = (0.5 * 400 * p.x * p.x) / (0.05 * G);
                  const els = [s('line', { x1: plot.X(0.5), x2: plot.X(3.5), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink)', 'stroke-width': 3 })];
                  for (let y = 0; y <= 4; y += 1) els.push(s('line', { x1: plot.X(0.5), x2: plot.X(0.8), y1: plot.Y(y), y2: plot.Y(y), stroke: 'var(--ink-3)', 'stroke-width': 1.5 }), s('text', { x: plot.X(0.45), y: plot.Y(y) + 4, class: 'tick', 'text-anchor': 'end', text: `${y} m` }));
                  els.push(s('line', { x1: plot.X(0.5), x2: plot.X(3.5), y1: plot.Y(2), y2: plot.Y(2), stroke: 'var(--teal)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }));
                  els.push(s('line', { x1: plot.X(2), x2: plot.X(2), y1: plot.Y(0), y2: plot.Y(Math.min(4.4, h)), stroke: 'var(--coral)', 'stroke-width': 1.5, 'stroke-dasharray': '3 4' }));
                  els.push(s('circle', { cx: plot.X(2), cy: plot.Y(Math.min(4.4, h)), r: 9, class: 'fl-coral' }));
                  return els;
                },
                readout: (p) => {
                  const E = 0.5 * 400 * p.x * p.x;
                  return r`energía almacenada $= \tfrac12 (400)(${p.x.toFixed(2)})^2 = ${E.toFixed(2)}$ J $\Rightarrow$ altura $= ${(E / (0.05 * G)).toFixed(2)}$ m`;
                },
                goal: (p) => Math.abs(p.x - 0.07) < 1e-9,
                hint: r`Configura $\tfrac12 kx^2 = mgh$ con $mgh = 0.05 \times 9.8 \times 2 = 0.98$ J.`,
                solution: { x: 0.07 },
              },
              explain: r`$\tfrac12 \times 400 \times x^2 = 0.98$ J da $x^2 = 0.0049$, por lo que $x = 7$ cm. Toda la energía del resorte se convierte en energía cinética y luego en energía potencial gravitacional en la parte superior.`,
            },
            {
              type: 'numeric',
              title: "Velocidad de lanzamiento",
              prompt: r`Un resorte con rigidez $k = 200$ N/m se comprime 10 cm y lanza una bola de 50 g. Toda la energía almacenada $\frac12 kx^2$ se convierte en energía cinética. ¿Qué tan rápido sale la pelota? (1 decimal, en m/s.)`,
              unit: 'm/s',
              answer: Math.sqrt(2 * 0.5 * 200 * 0.01 / 0.05),
              tol: 0.06,
              wrong: [{ v: 40, why: r`Ese es $v^2$. Saca la raíz cuadrada.` }],
              explain: r`Energía almacenada: $\frac12 \times 200 \times 0.1^2 = 1$ J. Entonces $\frac12 \times 0.05 \times v^2 = 1$ da $v = \sqrt{40} \approx 6.3$ m/s. Comprime el resorte el doble y la velocidad se duplica (la energía se cuadriplica).`,
            },
            {
              type: 'numeric',
              title: "¿A qué altura?",
              prompt: r`Un lanzador de resorte dispara una bola de 50 g hacia arriba a 10 m/s. Ignorando la resistencia del aire, ¿a qué altura se eleva ($\frac{v^2}{2g}$, $g = 9.8$ m/s²)? (1 decimal).`,
              unit: 'm',
              answer: 100 / (2 * 9.8),
              tol: 0.1,
              explain: r`$\frac{100}{19.6} \approx 5.1$m. Toda la energía elástica del resorte se convierte en energía cinética y luego en energía potencial gravitacional en la parte superior.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El salto con pértiga",
              prompt: r`Un saltador con pértiga corre a aproximadamente 9,5 m/s. Si toda su energía cinética se convirtiera en altura (a través del poste flexible), ¿a qué altura podría elevarse su centro de masa? ¿Por qué los mejores saltadores superan unos 6 m?`,
              choices: [
                { t: r`$\frac{v^2}{2g} \approx 4.6$ m, además su centro de masa comienza aproximadamente 1 m arriba y se empujan fuera del poste: aproximadamente 6 m`, ok: true },
                { t: "El poste añade energía extra por sí solo", why: "Un poste sólo almacena y devuelve energía; no puede crear ninguno. El extra proviene de la altura inicial y del propio empuje del saltador." },
                { t: "La energía no se conserva en el salto con pértiga", why: "Lo es (menos pérdidas). Los números funcionan una vez que incluyes la altura inicial y el empuje." },
              ],
              explain: r`$\frac{9.5^2}{2 \times 9.8} \approx 4.6$ m solo por la velocidad de carrera. El centro de masa comienza alrededor de 1 m de altura, y el saltador agrega energía empujando hacia arriba el poste y balanceándose. La velocidad de carrera de élite es el mejor predictor de la altura del salto.`,
            },
          ],
          recap: [
            r`Energía elástica: $E = \frac12 kx^2$, el área bajo la línea de fuerza-extensión.`,
            "Duplicar el estiramiento cuadriplica la energía almacenada.",
            "Los resortes y los postes almacenan energía y la devuelven en forma de movimiento.",
          ],
        },
        {
          id: 'body',
          title: "Energía y tu cuerpo",
          summary: "Alimentación, energía y eficiencia",
          icon: 'flame',
          steps: [
            {
              type: 'explain',
              title: "Las calorias son energia",
              body: r`Una "caloría" de un alimento (con C mayúscula o kcal) equivale aproximadamente a 4184 julios. Un adulto típico ingiere entre 2.000 y 2.500 kcal al día, aproximadamente 10 millones de julios. Su cuerpo lo usa para mantenerse caliente, hacer funcionar sus órganos (solo su cerebro necesita alrededor del 20%) y mover sus músculos.`,
            },
            {
              type: 'numeric',
              title: "Una bombilla humana",
              prompt: r`2500 kcal por día ¿cuántos vatios son en promedio? (1 kcal = 4184 J; 1 día = 86,400 s. Vatio más cercano).`,
              unit: 'W',
              answer: Math.round((2500 * 4184) / 86400),
              tol: 1,
              wrong: [{ v: 2500, why: "Convierta kcal a julios (× 4184), luego divídalo por los segundos de un día." }, { v: 29, why: "Multiplica por 4184 para obtener julios primero." }],
              explain: r`$\frac{2500 \times 4184}{86{,}400} \approx 121$ W: funcionas con la potencia de una bombilla antigua, todo el día y toda la noche.`,
            },
            {
              type: 'numeric',
              title: "Corriendo arriba",
              prompt: r`Una persona de 70 kg sube corriendo un tramo de escaleras de 3 m en 4 segundos. ¿Qué potencia entregan sus piernas para levantarlos? (vatios más cercanos).`,
              unit: 'W',
              answer: Math.round((70 * G * 3) / 4),
              tol: 1,
              wrong: [{ v: 2058, why: "Esa es la energía en julios. La potencia es la energía ÷ tiempo." }, { v: 52.5, tol: 0.5, why: r`Utiliza el peso en newtons: $70 \times 9.8$.` }],
              explain: r`$\frac{70 \times 9.8 \times 3}{4} \approx 515$ W, más de dos tercios de caballos, pero sólo durante unos segundos. Los ciclistas entrenados pueden mantener alrededor de 400 W durante una hora; la mayoría de las personas manejan entre 100 y 200 W.`,
            },
            {
              type: 'mcq',
              title: "Por qué el ejercicio te calienta",
              prompt: r`Los músculos convierten la energía de los alimentos en trabajo mecánico con aproximadamente un 25% de eficiencia. ¿Qué pasa con el resto?`,
              choices: [
                { t: "Se vuelve calor, por eso te calientas y sudas.", ok: true },
                { t: "Se almacena en forma de grasa.", why: "La energía que se utiliza ahora se convierte principalmente en calor, no en grasa." },
                { t: "esta destruido", why: "La energía no se puede destruir; el 75% no utilizado se convierte en calor." },
              ],
              explain: r`Por cada julio de trabajo que realiza, unos tres más se convierten en calor. Al subir esas escaleras con 515 W de potencia útil, tu cuerpo produce aproximadamente 1500 W de calor extra, por lo que te calientas rápidamente y empiezas a sudar para mantenerte fresco.`,
            },
            {
              type: 'interactive',
              title: "Quemando una barra de chocolate",
              body: r`Una barra de chocolate contiene unas 250 kcal. Correr quema unas 10 kcal por minuto (para un adulto típico), caminar unas 4. ¿Cuántos minutos de carrera se queman?`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 70, ymin: 0, ymax: 300, grid: false, height: 260, axes: { xlabel: "minutos", ylabel: "kcal quemadas", xticks: 10, yticks: 50 },
                params: { m: { min: 0, max: 70, step: 1, value: 10, label: "minutos corriendo", color: 'coral' } },
                curves: [{ f: (x) => 10 * x, color: 'coral', width: 3 }, { f: (x) => 4 * x, color: 'blue', dash: true }, { f: () => 250, color: 'teal', dash: true }],
                points: [{ x: (p) => p.m, y: (p) => 10 * p.m, color: 'coral' }],
                readout: (p) => `${p.m} min corriendo: **${10 * p.m} kcal** (caminando al mismo tiempo: ${4 * p.m} kcal)`,
                goal: (p) => p.m === 25,
                hint: '250 ÷ 10.',
                solution: { m: 25 },
              },
              explain: r`**25 minutos** de carrera (o más de una hora de caminata, guión). Un refrigerio tarda unos minutos en comerse y mucho tiempo en quemarse, por lo que la dieta suele ser más importante que el ejercicio para ganar peso.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Quemar una barra de chocolate",
              prompt: r`Una barra de chocolate contiene 250 kcal (aproximadamente 1,05 MJ). Con un 25% de eficiencia muscular, ¿a qué altura tendría que subir una persona de 70 kg para utilizarlo? (10 m más cercano)`,
              unit: 'm',
              answer: 380,
              tol: 10,
              wrong: [{ v: 1520, tol: 20, why: r`Sólo el 25% de la energía se destina a levantarte: $0.25 \times 1.05 \times 10^6$ J.` }],
              explain: r`Trabajo útil $= 0.25 \times 1.05 \times 10^6 \approx 262{,}000$ J. Altura $= \frac{262{,}000}{70 \times 9.8} \approx 380$ m: subir a un alto rascacielos para quemar una barra. Por eso la dieta es mucho más importante que el ejercicio para controlar el peso.`,
            },
          ],
          recap: [
            "1 kcal ≈ 4184 J; La comida diaria (≈ 2500 kcal) tiene un promedio de aproximadamente 120 W.",
            "Los músculos tienen aproximadamente un 25% de eficiencia; el resto se convierte en calor.",
            "Subir cientos de metros sólo quema un modesto refrigerio.",
          ],
        },
      ],
    },
  ],
};
