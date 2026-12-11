import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
const VP = 6, VS = 3.5; // km/s in the crust
const PER_S = 1 / (1 / VS - 1 / VP); // km of distance per second of S–P lag
const f1 = (v) => (Math.round(v * 10) / 10).toString();

// three stations and a hidden epicentre (map units: 100 km)
const STATIONS = [[-2.2, 1.4, 'A'], [2.4, 1.8, 'B'], [0.6, -2.3, 'C']];
const EPI = [0.4, 0.5];
const dist = ([x, y]) => Math.hypot(x - EPI[0], y - EPI[1]);

// elastic rebound: a fault slips 4 m whenever enough strain builds; plate speed v cm/yr
const recurrence = (v) => 400 / v;
// building natural period ≈ 0.1 s per storey
const bldgPeriod = (n) => 0.1 * n;
// response of a lightly damped building (damping 5%) to ground shaking with period 2 s
const bldgResp = (n) => { const r = 2 / bldgPeriod(n); return 1 / Math.sqrt((1 - r * r) ** 2 + (0.1 * r) ** 2); };

// Rayleigh wave in a Poisson solid (wavelength 6, moving right). At depth z, horizontal ∝ e^(−0.85kz) − 0.58e^(−0.39kz) and
// vertical ∝ −0.85e^(−0.85kz) + 1.47e^(−0.39kz), scaled so the surface's vertical swing is 1.
const RAY_K = (2 * Math.PI) / 6;
const rayAmp = (z) => { const a = Math.exp(-0.85 * RAY_K * z), b = Math.exp(-0.39 * RAY_K * z); return [(a - 0.58 * b) / 0.62, (-0.85 * a + 1.47 * b) / 0.62]; };
const rayPos = (x0, z, t) => { const ph = RAY_K * x0 - 2 * Math.PI * 0.4 * t, [h, v] = rayAmp(z), A = 0.6; return [x0 + A * h * Math.sin(ph), -z + A * v * Math.cos(ph)]; };

export default {
  id: 'earthquakes',
  subject: 'physics',
  title: "Terremotos y sismología",
  level: "Intermedio",
  cover: 'earthquakes',
  tagline: "Ondas sísmicas, búsqueda de epicentros, magnitudes, núcleo de la Tierra, fallas y edificios temblorosos.",
  description: r`Cuando el suelo tiembla, envía ondas que transportan información sobre el terremoto y sobre las profundidades de la Tierra. Conozca los dos tipos principales de ondas sísmicas, ubique un terremoto mediante triangulación, comprenda por qué la magnitud 7 es mucho peor que la magnitud 6, descubra cómo los terremotos revelaron el núcleo líquido de la Tierra, vea por qué las fallas almacenan y liberan tensión y aprenda por qué algunos edificios resuenan con el suelo.`,
  prereq: "Ondas y oscilaciones",
  chapters: [
    {
      title: "Ondas sísmicas",
      summary: "Rápido y lento.",
      lessons: [
        {
          id: 'waves',
          title: "Ondas P y Ondas S",
          summary: "Empujar y agitar",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Dos tipos de onda",
              body: r`Un deslizamiento repentino en una falla envía ondas a través de la Tierra:
- **Ondas P** (primarias): ondas de **compresión**, como el sonido. La roca se aprieta y se estira a lo largo de la dirección de viaje. En la corteza viajan a unos **6 km/s**.
- **Ondas S** (secundarias): **ondas de corte**. La roca se sacude de lado a lado, en la dirección de viaje. Son más lentos, unos **3,5 km/s**.

Cuando llegan a la superficie, también desencadenan **ondas superficiales** más lentas, que hacen rodar el suelo y causan la mayor parte del daño.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Empujar o agitar",
              body: r`Cada punto es un pedacito de roca. Cambia entre los dos tipos de ondas y avanza el tiempo. El punto de coral te permite seguir un trozo de roca.`,
              widget: {
                kind: 'graph', xmin: -0.5, xmax: 15.5, ymin: -1.5, ymax: 1.5, grid: false, axes: false, height: 170,
                params: {
                  t: { min: 0, max: 2, step: 0.02, value: 0, label: "tiempo (períodos)", color: 'blue', format: (v) => v.toFixed(2) },
                  k: { min: 0, max: 1, step: 1, value: 0, label: "ola", color: 'violet', format: (v) => (v ? "S (corte)" : "P (compresión)") },
                },
                extra: ({ plot, p, s }) => {
                  const els = [];
                  for (let i = 0; i <= 30; i++) {
                    const x0 = i * 0.5, ph = (2 * Math.PI * x0) / 8 - 2 * Math.PI * p.t, d = 0.45 * Math.sin(ph);
                    const x = p.k ? x0 : x0 + d, y = p.k ? d * 1.6 : 0;
                    els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: i === 14 ? 7 : 5, class: i === 14 ? 'fl-coral' : 'fl-ink' }));
                  }
                  return els;
                },
              },
              after: r`En la onda P, los puntos se agrupan y se extienden a lo largo de la dirección de viaje (como el sonido). En la onda S, se mueven hacia arriba y hacia abajo, **a través** de la dirección de viaje. En ambos, el patrón viaja hacia la derecha mientras cada punto se mueve en su lugar.`,
            },
            {
              type: 'mcq',
              title: "A través de líquidos",
              prompt: r`Las ondas S no pueden viajar a través de líquidos. ¿Por qué?`,
              choices: [
                { t: "Los líquidos no resisten ser cortados: no hay fuerza de recuperación para pasar el movimiento lateral.", ok: true },
                { t: "Los líquidos son demasiado densos.", why: "La densidad no es el problema: las ondas P pasan bien a través de los líquidos. Se trata de resistir el corte." },
                { t: "Las ondas S son demasiado lentas", why: "La velocidad no es el problema. Un líquido simplemente no puede recuperarse de un empujón lateral." },
              ],
              explain: r`Una ola necesita una fuerza restauradora. Los sólidos resisten tanto la compresión como el corte, por lo que transportan ondas P y S. Los líquidos resisten la compresión (por lo que las ondas P pasan), pero fluyen libremente cuando se cortan, por lo que las ondas S se extinguen. Esta resulta ser la clave para descubrir el núcleo líquido de la Tierra.`,
            },
            {
              type: 'numeric',
              title: "El retraso",
              prompt: r`Un sismómetro está a 300 km de un terremoto. ¿Cuántos segundos después de la onda P llega la onda S? (P: 6 km/s, S: 3,5 km/s.)`,
              unit: 's',
              answer: 300 / 3.5 - 300 / 6,
              tol: 0.3,
              wrong: [{ v: 50, why: r`Entonces es cuando llega la onda P. La onda S llega a $300/3.5 \approx 85.7$ s. Encuentra la diferencia.` }, { v: 85.7, tol: 0.3, why: "Ese es el momento de llegada de la onda S. Resta los 50 s de la onda P." }],
              explain: r`P llega después de $300/6 = 50$ s y S después de $300/3.5 \approx 85.7$ s. La brecha es de aproximadamente **35,7 s**. Cuanto más lejos está el terremoto, mayor es la diferencia: así miden la distancia los sismólogos.`,
            },
            {
              type: 'numeric',
              title: "La relación de velocidad",
              prompt: r`Para la mayoría de las rocas, $v_P / v_S \approx \sqrt3$. Si las ondas P viajan a 6 km/s, ¿a qué velocidad viajan las ondas S? (1 decimal).`,
              unit: 'km/s',
              answer: 6 / Math.sqrt(3),
              tol: 0.05,
              wrong: [{ v: 6 * Math.sqrt(3), tol: 0.05, why: "Las ondas S son más lentas: divida por √3." }],
              explain: r`$\frac{6}{\sqrt3} \approx 3.5$ km/s, el valor que hemos estado usando. Esta relación proviene de las propiedades elásticas de las rocas típicas, y los cambios en ellas revelan fluidos o se derriten bajo tierra.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Sintiéndolo dos veces",
              prompt: r`Las personas que se encuentran a 140 km de un terremoto sienten una sacudida fuerte (la onda P) y luego una sacudida más fuerte (la onda S). ¿Con cuántos segundos de diferencia? (1 decimal).`,
              unit: 's',
              answer: 140 / 3.5 - 140 / 6,
              tol: 0.06,
              wrong: [{ v: 140 / 6, tol: 0.1, why: "Esa es la llegada de la onda P. Réstalo de la llegada de la onda S." }],
              explain: r`$\frac{140}{3.5} - \frac{140}{6} = 40 - 23.3 \approx 16.7$ s. Cuenta los segundos entre la sacudida y el temblor, multiplíquelo por aproximadamente 8 y tendrá la distancia en kilómetros.`,
            },
            { /*anim2:earthquakes*/
              type: 'explain',
              kicker: "Explora",
              title: "El terreno rodante",
              body: r`Después de las ondas P y S, el mayor temblor suele provenir de **ondas superficiales**. En una forma, la **onda de Rayleigh** (que se mueve hacia la derecha aquí), cada trozo de terreno gira en una elipse. Siga el punto {coral:coral} cerca de la superficie y el punto {violet:violet} más abajo.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.6, xmax: 12.6, ymin: -4.8, ymax: 1.0, grid: false, axes: false, maxWidth: 620,
                animate: { param: 't', speed: 1, max: 10, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const t = p.t, els = [];
                  // the ground's surface
                  const top = [];
                  for (let i = 0; i <= 60; i++) { const [x, y] = rayPos(-0.5 + (13 * i) / 60, 0, t); top.push(`${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`); }
                  els.push(s('path', { d: top.join(''), fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 2.5 }));
                  // the ellipse each tracked bit follows
                  for (const [x0, z, col] of [[6, 0, 'coral'], [6, 2.4, 'violet']]) {
                    const pts = [];
                    for (let i = 0; i <= 40; i++) { const [x, y] = rayPos(x0, z, (2.5 * i) / 40); pts.push(`${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`); }
                    els.push(s('path', { d: pts.join('') + 'Z', fill: 'none', stroke: `var(--${col})`, 'stroke-width': 1.5, 'stroke-dasharray': '3 3' }));
                    // which way round: an arrowhead at the top of the loop, pointing the way the ground moves there
                    const [tx, ty] = rayPos(x0, z, 0), dir = rayAmp(z)[0] > 0 ? -1 : 1, X = plot.X(tx), Y = plot.Y(ty) - 1;
                    els.push(s('path', { d: `M${X - 5 * dir} ${Y - 5}L${X + 3 * dir} ${Y}L${X - 5 * dir} ${Y + 5}`, fill: 'none', stroke: `var(--${col})`, 'stroke-width': 2.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
                  }
                  const dots = [];
                  for (let x0 = 0; x0 <= 12.01; x0 += 0.5) for (let z = 0; z <= 4.01; z += 0.5) { if (x0 === 6 && (z === 0 || Math.abs(z - 2.5) < 0.01)) continue; const [x, y] = rayPos(x0, z, t); dots.push(`M${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}h0`); }
                  els.push(s('path', { d: dots.join(''), stroke: 'var(--ink-3)', 'stroke-width': 4, 'stroke-linecap': 'round' }));
                  for (const [x0, z, col] of [[6, 0, 'coral'], [6, 2.4, 'violet']]) { const [x, y] = rayPos(x0, z, t); els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 6, class: `fl-${col}` })); }
                  return els;
                },
                readout: (p) => { const ph = ((RAY_K * 6 - 2 * Math.PI * 0.4 * p.t) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI), top = Math.cos(ph) > 0.7; return top ? "punto de coral en la parte superior de su bucle: moviéndose **hacia atrás**, contra la ola" : "la ola se mueve hacia la derecha; cerca de la superficie el suelo gira hacia atrás, más profundamente hacia adelante"; },
              },
              after: r`Cerca de la superficie, el suelo gira **hacia atrás**: en la parte superior de cada bucle se mueve en contra de la dirección de la ola, lo opuesto a un corcho en una ola de agua. Por debajo de aproximadamente una quinta parte de una longitud de onda, el movimiento lateral se invierte y los bucles más profundos giran en sentido contrario, mientras que todo el movimiento se desvanece con la profundidad. Las ondas de Rayleigh viajan un poco más lentas que las ondas S (alrededor del 92% de su velocidad), por lo que llegan últimas, pero sacuden con más fuerza la superficie, que es donde están los edificios.`,
            },
          ],
          recap: [
            "Ondas P: compresivas y rápidas (unos 6 km/s en la corteza).",
            "Ondas S: cizallantes, más lentas (alrededor de 3,5 km/s) e incapaces de atravesar líquidos.",
            "La brecha temporal S-P crece con la distancia desde el terremoto.",
          ],
        },
        {
          id: 'locating',
          title: "Encontrar el epicentro",
          summary: "Triangulación desde tres estaciones.",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Distancia del retraso",
              body: r`Para una estación a la distancia $d$, el retraso S–P es $\Delta t = \dfrac{d}{v_S} - \dfrac{d}{v_P}$. Resolviendo para $d$:
$$d = \frac{\Delta t}{1/v_S - 1/v_P} \approx 8.4\ \text{km por segundo de retraso}$$
(usando $v_P = 6$ km/s y $v_S = 3.5$ km/s). Pero una estación sólo te dice la **distancia**, no la dirección: el terremoto podría ocurrir en cualquier lugar de un círculo a su alrededor.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Triangular",
              prompt: r`Tres estaciones midieron sus rezagos S-P y dibujaron círculos de las distancias coincidentes. Arrastra el punto morado al **epicentro**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -4, xmax: 4, ymin: -3.4, ymax: 3.2, grid: 1, axes: false, maxWidth: 520,
                params: { x: { min: -3.5, max: 3.5, step: 0.1, value: -1.5, slider: false }, y: { min: -3, max: 3, step: 0.1, value: -1.5, slider: false } },
                extra: ({ plot, s }) => {
                  const els = [];
                  const cols = ['blue', 'coral', 'teal'];
                  STATIONS.forEach((st, i) => {
                    const R = dist(st);
                    els.push(s('circle', { cx: plot.X(st[0]), cy: plot.Y(st[1]), r: plot.X(R) - plot.X(0), fill: 'none', stroke: `var(--${cols[i]})`, 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }));
                    els.push(s('path', { d: `M${plot.X(st[0])} ${plot.Y(st[1]) - 10} l9 16 h-18 Z`, class: `fl-${cols[i]}` }));
                    els.push(s('text', { x: plot.X(st[0]) + 14, y: plot.Y(st[1]) - 8, style: 'font-weight:700;font-size:max(calc(16px * var(--fs, 1)), var(--fmin, 0px))', text: st[2] }));
                  });
                  return els;
                },
                points: [{ x: (p) => p.x, y: (p) => p.y, drag: { x: 'x', y: 'y' }, color: 'violet' }],
                readout: () => STATIONS.map((st) => `${st[2]}: retraso ${f1((dist(st) * 100) / PER_S)} s → ${Math.round(dist(st) * 100)} km`).join(' · '),
                goal: (p) => Math.hypot(p.x - EPI[0], p.y - EPI[1]) < 0.25,
                hint: "Busca el punto donde se cruzan los tres círculos.",
                solution: { x: 0.4, y: 0.5 },
              },
              explain: r`Dos círculos suelen cruzarse en dos puntos; el tercer círculo elige cuál. Esto es **triangulación** (estrictamente, trilateración). Las redes reales utilizan cientos de estaciones y también calculan la **profundidad** del terremoto.`,
            },
            {
              type: 'numeric',
              title: "Distancia desde un retraso",
              prompt: r`Una estación registra un desfase S-P de 20 segundos. ¿Aproximadamente a qué distancia estuvo el terremoto? (Utilice un retraso de 8,4 km por segundo).`,
              unit: 'km',
              answer: 168,
              tol: 3,
              wrong: [{ v: 2.4, tol: 0.1, why: "Multiplica el retraso por 8,4 km/s en lugar de dividir." }, { v: 120, why: r`Eso usaría solo la velocidad de la onda P ($20 \times 6$). La regla del retraso da unos 8,4 km por segundo.` }],
              explain: r`$20 \times 8.4 \approx 168$ km. Los sistemas de alerta temprana de terremotos aprovechan el retraso a la inversa: la detección de la rápida onda P puede dar a la gente varios segundos de aviso antes de que lleguen las ondas dañinas.`,
            },
            {
              type: 'numeric',
              title: "Alerta temprana",
              prompt: r`Una ciudad está a 100 km de un terremoto en alta mar. Los sensores cerca del epicentro detectan la onda P y emiten una alerta 5 segundos después de que comienza el terremoto. ¿Cuántos segundos de aviso recibe la ciudad antes de que llegue la onda S? (1 decimal).`,
              unit: 's',
              answer: 100 / 3.5 - 5,
              tol: 0.06,
              wrong: [{ v: 100 / 3.5, tol: 0.1, why: "Resta los 5 segundos que tardaron en detectar el terremoto y enviar la alerta." }],
              explain: r`La onda S llega después de $\frac{100}{3.5} \approx 28.6$ s, por lo que la advertencia es de unos **23,6 s**: suficiente para detener trenes, abrir las puertas de la estación de bomberos y ponerse a cubierto. Japón, México y la costa oeste de Estados Unidos cuentan con sistemas de este tipo; Sin embargo, cerca del epicentro casi no hay advertencia.`,
            },
            {
              type: 'mcq',
              title: "Foco y epicentro",
              prompt: r`El **foco** (hipocentro) de un terremoto es donde comienza la ruptura, a menudo a kilómetros bajo tierra. El **epicentro** es…`,
              choices: [
                { t: "El punto en la superficie directamente encima del foco.", ok: true },
                { t: "El lugar con más daños.", why: "Los daños también dependen del suelo y de los edificios; puede ser peor lejos del epicentro." },
                { t: "El punto más profundo de la falla.", why: "El epicentro está en la superficie." },
              ],
              explain: r`Los terremotos pueden comenzar en cualquier lugar desde cerca de la superficie hasta unos 700 km de profundidad. Los terremotos poco profundos tienden a ser más dañinos porque las olas tienen menos distancia para extenderse y debilitarse antes de llegar a las personas.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un terremoto profundo",
              widget: {
                kind: 'figure', h: 250, label: "Foco del terremoto a 30 km bajo tierra, un sismómetro a 40 km del epicentro", maxWidth: 460,
                draw: () => {
                  const k = 4.6, Ep = [140, 50], F = [140, 50 + 30 * k], St = [140 + 40 * k, 50];
                  return [Dw.box(40, 50, 520, 200, 'amber', { soft: true, rx: 0 }), ...Dw.ground(40, 560, 50), Dw.seg(Ep, F, { color: 'ink-2', width: 2, dash: '5 5' }), Dw.seg(Ep, St, { width: 2 }), Dw.rightAngle(Ep, F, St, 12),
                    Dw.seg(F, St, { color: 'coral', width: 3, dash: '8 5' }), Dw.circle(F, 10, { fill: 'coral', stroke: 'coral', soft: false }), ...Dw.point(Ep, "epicentro", { dy: -16 }),
                    Dw.box(St[0] - 10, 26, 20, 22, 'teal', { soft: false, rx: 3 }), Dw.label(St[0], 18, "estación", { size: 13 }),
                    Dw.label(128, 130, '30 km', { size: 14, anchor: 'end' }), Dw.label((Ep[0] + St[0]) / 2, 72, '40 km', { size: 14 }), Dw.label(F[0] + 16, F[1] + 26, "centrarse", { size: 14, anchor: 'start', color: 'coral' }), Dw.sideLabel(F, St, '?', { off: -18, size: 18, color: 'coral' })];
                },
              },
              prompt: r`El foco de un terremoto se encuentra a 30 km bajo tierra y un sismómetro se encuentra a 40 km del epicentro. ¿Qué tan lejos viajan realmente las ondas desde el foco a la estación?`,
              unit: 'km',
              answer: 50,
              wrong: [{ v: 70, why: "La profundidad y la distancia horizontal están en ángulos rectos: use Pitágoras." }, { v: 40, why: "Las olas comienzan a 30 km de profundidad, por lo que viajan más lejos que la distancia de la superficie." }],
              explain: r`$\sqrt{30^2 + 40^2} = 50$ km. Los métodos de ubicación real resuelven la profundidad y la posición juntas, utilizando muchas estaciones.`,
            },
          ],
          recap: [
            r`Distancia $\approx 8.4$ km por segundo de retardo S-P (velocidades de la corteza terrestre).`,
            "Una estación da un círculo. Tres círculos señalan el epicentro.",
            "Los sistemas de alerta temprana utilizan la ventaja de las ondas P.",
          ],
        },
      ],
    },
    {
      title: "Tamaño y profundidad",
      summary: "Magnitudes y el interior de la Tierra.",
      lessons: [
        {
          id: 'magnitude',
          title: "Magnitud",
          summary: "Una escala logarítmica",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Pasos de diez",
              body: r`Los terremotos van desde pequeños temblores hasta catástrofes, por lo que su tamaño se mide en una escala **logarítmica**. En la escala moderna de **magnitud de momento** (que reemplazó a la escala Richter original para grandes terremotos):
- cada paso de **1** en magnitud significa aproximadamente **10×** la amplitud del temblor del suelo (en un sismómetro a una distancia determinada);
- y aproximadamente **32×** la energía liberada ($10^{1.5} \approx 31.6$).`,
            },
            {
              type: 'numeric',
              title: "Comparación de energía",
              prompt: r`¿Cuántas veces más energía libera un terremoto de magnitud 7 que uno de magnitud 5?`,
              unit: '×',
              answer: 1000,
              relTol: 0.01,
              wrong: [{ v: 100, why: "Esa es la relación de amplitud (10 × 10). La energía crece aproximadamente 32 por paso: 32 × 32." }, { v: 2, why: "La escala es logarítmica: cada paso multiplica la energía." }, { v: 64, why: r`Cada paso es un factor de aproximadamente 32, por lo que dos pasos dan $32 \times 32 \approx 1000$, no $32 \times 2$.` }],
              explain: r`Dos pasos: $10^{1.5 \times 2} = 10^3 = 1000$. Una magnitud 7 libera tanta energía como aproximadamente mil de magnitud 5. Es por eso que unos pocos grandes terremotos representan la mayor parte de la energía sísmica liberada en todo el mundo.`,
            },
            {
              type: 'mcq',
              title: "El más grande jamás",
              prompt: r`El mayor terremoto jamás registrado sacudió Chile en 1960, con una magnitud de 9,5. En comparación con una magnitud de 8,5, ¿aproximadamente cuánta energía más liberó?`,
              cols: 2,
              choices: [
                { t: "Unas 32 veces", ok: true },
                { t: "Unas 10 veces", why: "Diez veces es la relación de amplitud de un paso. La energía aumenta aproximadamente 32 veces." },
                { t: "Aproximadamente 1,1 veces", why: "9,5 no es sólo un poco más que 8,5: la escala es logarítmica." },
                { t: "Unas 1.000 veces", why: "Eso es por dos pasos. Este es un paso." },
              ],
              explain: r`Un paso de magnitud significa aproximadamente $10^{1.5} \approx 32\times$ la energía. El terremoto de Valdivia de 1960 rompió una falla de unos 1.000 kilómetros de longitud y provocó tsunamis en todo el Pacífico.`,
            },
            {
              type: 'explain',
              title: "Los grandes terremotos son raros",
              body: r`Los pequeños terremotos son mucho más comunes que los grandes. La **ley de Gutenberg-Richter** dice que, en todo el mundo, cada paso **en aumento** en magnitud es aproximadamente **10 veces más raro**. Cada año hay aproximadamente:
- 1.300 terremotos de magnitud 5-6,
- 130 de magnitud 6–7,
- 15 de magnitud 7–8,
- y aproximadamente 1 de magnitud 8 o más.`,
            },
            {
              type: 'mcq',
              title: "¿Dónde está la energía?",
              prompt: r`Cada paso de magnitud es 10 veces más raro pero libera alrededor de 32 veces más energía por terremoto. ¿Qué terremotos liberan la mayor parte de la energía sísmica del mundo?`,
              choices: [
                { t: "Los más raros y más grandes: cada paso agrega aproximadamente 3 veces más energía total", ok: true },
                { t: "Los muchos pequeños", why: "Son comunes pero liberan poca energía cada uno: 10 veces más, pero 32 veces menos energía cada uno." },
                { t: "Todos los tamaños contribuyen por igual", why: "32 ÷ 10 ≈ 3,2: cada paso hacia arriba aporta aproximadamente 3 veces más." },
              ],
              explain: r`Una banda un paso más arriba tiene $\frac{32}{10} \approx 3$ veces la energía total. Por lo tanto, predominan los grandes terremotos ocasionales, y los pequeños terremotos no pueden "desahogarse" para evitar los grandes: se necesitarían unos 32 de magnitud 6 para igualar uno de magnitud 7.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Muchos pequeños, pocos grandes.",
              body: r`Cada aumento en magnitud hace que los terremotos sean aproximadamente **10 veces más raros** pero cada uno aproximadamente **32 veces más energético**. Cambia entre contar terremotos y contar su energía.`,
              widget: {
                kind: 'graph', xmin: 3.4, xmax: 9.6, ymin: 0, ymax: 1.1, grid: false, axes: false, maxWidth: 520, height: 280,
                params: { mode: { min: 0, max: 1, step: 1, value: 0, label: "mostrar", color: 'violet', format: (v) => (v ? "proporción de la energía total" : "número por año") } },
                extra: ({ plot, p, s }) => { const M = [4, 5, 6, 7, 8, 9], N = [13000, 1300, 134, 15, 1.3, 0.1], E = M.map((m, i) => N[i] * 10 ** (1.5 * (m - 9))), tot = E.reduce((a, b) => a + b, 0), out = []; M.forEach((m, i) => { const hgt = p.mode ? E[i] / tot : (Math.log10(N[i]) + 1.5) / 6; out.push(s('rect', { x: plot.X(m - 0.35), y: plot.Y(hgt), width: plot.X(0.7) - plot.X(0), height: plot.Y(0) - plot.Y(hgt), class: p.mode ? 'fl-coral' : 'fl-blue' }), s('text', { x: plot.X(m), y: plot.Y(hgt) - 6, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-2)', text: p.mode ? `${((100 * E[i]) / tot).toFixed(1)}%` : N[i] >= 1 ? N[i].toLocaleString('es-ES') : "1 cada 10 años" }), s('text', { x: plot.X(m), y: plot.Y(0) + 16, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--ink-3)', text: `M${m}` })); }); return out; },
                readout: (p) => (p.mode ? "Proporción de toda la energía sísmica liberada, por banda de magnitud." : "Terremotos por año en todo el mundo, por banda de magnitud (escala logarítmica)"),
              },
              after: r`Los pequeños terremotos superan ampliamente a los grandes, pero la energía está dominada por los raros gigantes: cada banda hacia arriba libera aproximadamente 3 veces más energía en total ($32 \div 10$). Un solo terremoto de magnitud 9 puede liberar más energía que todos los demás terremotos combinados en una década.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Pequeño cambio, gran diferencia",
              prompt: r`El terremoto de Tōhoku de 2011 en Japón fue de magnitud 9,1 (se informó por primera vez como 8,9). ¿Cuántas veces más energía libera un 9.1 que un 8.9? (1 decimal).`,
              unit: '×',
              answer: 10 ** (1.5 * 0.2),
              tol: 0.06,
              wrong: [{ v: 1.02, tol: 0.01, why: r`Es una relación de energías: $10^{1.5 \times 0.2}$.` }],
              explain: r`$10^{1.5 \times 0.2} = 10^{0.3} \approx 2.0$: incluso una revisión 0,2 duplica la energía estimada.`,
            },
          ],
          recap: [
            "La magnitud es logarítmica.",
            "Cada paso: aproximadamente 10 × amplitud y aproximadamente 32 × energía.",
            "Dos pasos: aproximadamente 1000 veces la energía.",
          ],
        },
        {
          id: 'interior',
          title: "Ver el interior de la Tierra",
          summary: "Zonas de sombra y el núcleo.",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Una radiografía del planeta.",
              body: r`Nadie ha perforado a más de 12 kilómetros de profundidad, pero sabemos que la Tierra tiene una corteza, un manto, un núcleo externo líquido y un núcleo interno sólido. ¿Cómo? Las ondas sísmicas atraviesan todo el planeta, se curvan y se reflejan en los límites, y las estaciones de todo el mundo registran cuándo y dónde llegan.`,
            },
            {
              type: 'mcq',
              title: "La sombra de la onda S",
              prompt: r`Después de un gran terremoto, las ondas S **no** son detectadas por estaciones situadas a más de 104° alrededor del mundo desde el epicentro. ¿Qué revela esto?`,
              choices: [
                { t: "Parte del núcleo de la Tierra es líquido y bloquea las ondas S", ok: true },
                { t: "El núcleo es hueco.", why: "Las ondas P pasan a través del núcleo (dobladas y ralentizadas), por lo que no está vacío: es líquido." },
                { t: "Las ondas S se quedan sin energía", why: "El límite es nítido y geométrico, lo que apunta a un límite, no a un desvanecimiento gradual." },
              ],
              explain: r`Las ondas S no pueden cruzar líquidos, por lo que la gran **sombra de la onda S** muestra que el núcleo externo es líquido. Beno Gutenberg localizó el límite del núcleo (a unos 2.900 km de profundidad) en 1913, y Harold Jeffreys argumentó en 1926 que el núcleo es líquido.`,
            },
            {
              type: 'mcq',
              title: "El descubrimiento de Inge Lehmann",
              prompt: r`En 1936, la sismóloga danesa Inge Lehmann notó que llegaban débiles ondas P dentro de la zona de sombra de las ondas P, donde no se esperaba ninguna. ¿Qué concluyó ella?`,
              choices: [
                { t: "Hay un núcleo interno sólido dentro del núcleo externo líquido que refleja y dobla las ondas.", ok: true },
                { t: "Los instrumentos estaban defectuosos.", why: "Confió en datos cuidadosos y su audaz interpretación pronto quedó confirmada." },
                { t: "Todo el núcleo es sólido.", why: "La sombra de la onda S muestra que el núcleo externo es líquido. Lehmann encontró un límite interior diferente." },
              ],
              explain: r`Lehmann se dio cuenta de que las ondas rebotaban en un límite profundo dentro del núcleo: un **núcleo interno sólido**, de unos 1.220 kilómetros de radio. Es sólido a pesar de ser aproximadamente tan caliente como la superficie del Sol, porque la enorme presión mantiene el hierro cristalizado. El núcleo externo líquido de la Tierra que gira genera su campo magnético.`,
            },
            {
              type: 'numeric',
              title: "Por el medio",
              prompt: r`El diámetro de la Tierra es de unos 12.700 km. Si las ondas P lo cruzaran a una velocidad promedio de 11 km/s, ¿cuántos minutos tardarían en llegar al otro lado? (Minuto más cercano).`,
              unit: "mín.",
              answer: Math.round(12700 / 11 / 60),
              tol: 1,
              wrong: [{ v: 1155, tol: 5, why: "Eso es en segundos. Convertir a minutos." }],
              explain: r`Minutos $\frac{12{,}700}{11} \approx 1155$ y $\approx 19$. Las ondas sísmicas de un gran terremoto se registran en todo el mundo en unos 20 minutos.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "La sombra del núcleo",
              body: r`Las ondas S no pueden viajar a través de un líquido. Los rayos dejan un terremoto (arriba) en todas direcciones; aquellos que golpean el núcleo externo líquido son detenidos. Cambia el tamaño del núcleo y observe la sombra de la onda S en el lado opuesto. (Los rayos reales se curvan a medida que la roca se vuelve más rígida con la profundidad; aquí están dibujados rectos).`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.15, xmax: 1.15, ymin: -1.15, ymax: 1.15, grid: false, axes: false, maxWidth: 360,
                params: { rc: { min: 1000, max: 5500, step: 10, value: 3480, label: "radio del núcleo", color: 'coral', format: (v) => `${v} km` } },
                extra: ({ plot, p, s }) => { const R = 6371, c = p.rc / R, out = [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), class: 'fl-amber-soft', stroke: 'var(--amber)', 'stroke-width': 2 }), s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(c) - plot.X(0), class: 'fl-coral-soft', stroke: 'var(--coral)', 'stroke-width': 2 })]; for (let k = 1; k < 36; k++) { const th = -Math.PI + (k / 36) * Math.PI; const ux = Math.cos(th), uy = Math.sin(th), b = uy, disc = b * b - (1 - c * c); let tEnd = -2 * uy, hit = false; if (disc > 0) { const t1 = -b - Math.sqrt(disc); if (t1 > 0 && t1 < tEnd) { tEnd = t1; hit = true; } } out.push(s('line', { x1: plot.X(0), y1: plot.Y(1), x2: plot.X(ux * tEnd), y2: plot.Y(1 + uy * tEnd), stroke: hit ? 'var(--ink-3)' : 'var(--blue)', 'stroke-width': 1.4, opacity: hit ? 0.5 : 0.9 })); } const a = Math.acos(c); const sh = (t) => [Math.sin(t), Math.cos(t)]; const d = Array.from({ length: 30 }, (_, i) => { const t = 2 * a + ((2 * Math.PI - 4 * a) * i) / 29, [x, y] = sh(t); return `${i ? 'L' : 'M'}${plot.X(1.06 * x).toFixed(1)} ${plot.Y(1.06 * y).toFixed(1)}`; }).join(''); out.push(s('path', { d, fill: 'none', stroke: 'var(--error)', 'stroke-width': 6, 'stroke-linecap': 'round' }), s('circle', { cx: plot.X(0), cy: plot.Y(1), r: 7, class: 'fl-ink' })); return out; },
                readout: (p) => { const a = (2 * Math.acos(p.rc / 6371) * 180) / Math.PI; return `no hay ondas S más allá de **${a.toFixed(0)}°** del terremoto (arco rojo) · la sombra cubre ${(((360 - 2 * a) / 360) * 100).toFixed(0)}% del círculo`; },
              },
              after: r`Un núcleo más grande proyecta una sombra más grande. Los sismólogos hacen esto al revés: donde las ondas desaparecen (más allá de aproximadamente 104° de un terremoto, una vez que se tienen en cuenta las trayectorias curvas) se fija el tamaño del núcleo. Su radio es de unos 3.500 kilómetros, más de la mitad del radio de la Tierra.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Qué tan grande es el núcleo?",
              widget: {
                kind: 'figure', h: 305, label: "Un rayo recto desde el epicentro rozando el núcleo y alcanzando la superficie a 104° de distancia.", maxWidth: 460,
                draw: () => {
                  const O = [300, 165], R = 125, Ep = Dw.onCircle(O, R, 90), S = Dw.onCircle(O, R, -14), m = Dw.mid(Ep, S), rc = R * Math.cos((52 * Math.PI) / 180);
                  return [Dw.circle(O, R, { fill: 'amber', stroke: 'ink', width: 2.5 }), Dw.circle(O, rc, { fill: 'coral', stroke: 'coral', width: 2 }), Dw.seg(Ep, S, { color: 'blue', width: 3 }),
                    Dw.seg(O, Ep, { width: 1.5, color: 'ink-2' }), Dw.seg(O, S, { width: 1.5, color: 'ink-2' }), Dw.seg(O, m, { width: 2, color: 'coral', dash: '5 4' }),
                    ...Dw.angle(O, Ep, S, { r: 26, text: '104°', color: 'violet', lr: 46 }), ...Dw.point(Ep, "epicentro", { dy: -12 }), ...Dw.point(S, "la sombra comienza", { dx: 10, dy: 6, anchor: 'start' }),
                    Dw.label(O[0] - 92, O[1] + 116, "núcleo externo líquido", { size: 13, color: 'coral', anchor: 'end' }), Dw.label(O[0] + 4, O[1] + 26, "¿radio?", { size: 13, anchor: 'middle' })];
                },
              },
              prompt: r`Una estimación aproximada: si las ondas viajaran en línea recta, la sombra de la onda S que comienza a 104° del epicentro significaría que el radio del núcleo es igual a la aproximación más cercana de una cuerda recta que abarca 104°, que es $R\cos 52°$. Calcula el radio del núcleo ($R = 6371$ km; los 10 km más cercanos).`,
              unit: 'km',
              answer: Math.round((6371 * Math.cos((52 * Math.PI) / 180)) / 10) * 10,
              tol: 10,
              wrong: [{ v: Math.round(6371 * Math.sin((52 * Math.PI) / 180) / 10) * 10, tol: 10, why: "Utiliza el coseno: la aproximación más cercana de la cuerda al centro es R cos (la mitad del ángulo)." }],
              explain: r`$6371 \cos 52° \approx 3920$ km. El radio verdadero es de unos 3.480 km: los rayos sísmicos reales se curvan hacia abajo y hacia arriba, debido a que la velocidad de las rocas aumenta con la profundidad, por lo que la estimación en línea recta es demasiado grande. Aún así, ¡una suposición notablemente cercana desde un ángulo!`,
            },
          ],
          recap: [
            "Las ondas sísmicas revelan las capas del interior de la Tierra.",
            "La sombra de la onda S muestra que el núcleo externo es líquido.",
            "Inge Lehmann descubrió el núcleo interno sólido en 1936.",
          ],
        },
      ],
    },
    {
      title: "Causas y efectos",
      summary: "Por qué fallan las fallas y por qué se caen los edificios.",
      lessons: [
        {
          id: 'rebound',
          title: "Fallos y rebote elástico",
          summary: "El ciclo del terremoto",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Atascado y luego resbalando",
              body: r`Las placas tectónicas se desplazan unas sobre otras a unos pocos centímetros al año, casi tan rápido como crecen las uñas. Pero las fallas son difíciles y permanecen **bloqueadas**. Las rocas a ambos lados se doblan elásticamente, almacenando energía de deformación, hasta que la falla se desliza repentinamente y las rocas retroceden: **rebote elástico**.

Harry Fielding Reid propuso esto después del terremoto de San Francisco de 1906, cuando se encontraron vallas y caminos a través de la falla de San Andrés desplazados hasta unos 6 m.`,
            },
            { /*anim:earthquakes*/
              type: 'explain',
              kicker: "Explora",
              title: "La valla doblada",
              body: r`Una valla e hileras de árboles cruzan una falla cerrada (vista desde arriba, con el movimiento enormemente exagerado). Las dos placas se arrastran lentamente una hacia la otra lejos de la falla, pero la falla en sí está atascada. Vigila la valla.`,
              widget: {
                kind: 'graph', equal: true, xmin: -6, xmax: 6, ymin: -3.2, ymax: 3.2, grid: false, axes: false, maxWidth: 560,
                animate: { param: 't', speed: 1, max: 12, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const S = 1.6, T1 = 8, base = 0, els = [];
                  const phase = p.t < T1 ? 'build' : p.t < T1 + 0.25 ? 'snap' : "después";
                  const acc = Math.min(1, p.t / T1) * S, snap = phase === 'build' ? 0 : Math.min(1, (p.t - T1) / 0.25);
                  // sideways shift of the ground at distance x from the fault
                  const u = (x) => (1 - snap) * (acc / Math.PI) * Math.atan(x / 1.2) * 1.0 + snap * (S / 2) * Math.sign(x) + base;
                  els.push(s('line', { x1: plot.X(0), x2: plot.X(0), y1: plot.Y(-3.2), y2: plot.Y(3.2), stroke: 'var(--coral)', 'stroke-width': 2, 'stroke-dasharray': '8 6' }));
                  for (const y0 of [-2.4, -1.2, 1.2, 2.4]) for (let x = -5.5; x <= 5.51; x += 1) if (Math.abs(x) > 0.2) els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y0 + u(x)), r: 5, class: 'fl-teal', opacity: 0.8 }));
                  for (const side of [-1, 1]) {
                    const pts = [];
                    for (let i = 0; i <= 60; i++) { const x = side * (0.001 + (5.9 * i) / 60); pts.push([x, u(x)]); }
                    els.push(s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--amber)', 'stroke-width': 5, 'stroke-linecap': 'round' }));
                  }
                  for (const [x, dir] of [[-4.6, -1], [4.6, 1]]) els.push(s('path', { d: `M${plot.X(x)} ${plot.Y(-0.5 * dir)}V${plot.Y(0.5 * dir)}m-6 ${dir * 8}l6 ${-dir * 8}l6 ${dir * 8}`, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2.5 }));
                  return els;
                },
                readout: (p) => (p.t < 8 ? `${Math.floor(p.t * 25)} años desde el último terremoto: el suelo cerca de la falla se dobla, acumulando tensión` : p.t < 8.25 ? "**¡Terremoto!** La falla desaparece en segundos" : "Después: la valla vuelve a estar recta, pero rota y desplazada por el fallo."),
              },
              after: r`Durante décadas, las placas siguen alejándose de la falla mientras ésta permanece estancada, por lo que el suelo cercano se dobla como un arco tensado y almacena energía elástica. Cuando la tensión vence a la fricción, la falla se desliza en segundos y el suelo doblado vuelve a su lugar: recto nuevamente, pero desplazado. Harry Fielding Reid propuso este **rebote elástico** después del terremoto de San Francisco de 1906, cuando se encontraron vallas y caminos a lo largo de la falla de San Andrés desplazados hacia los lados varios metros.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "El ciclo del terremoto",
              prompt: r`Una falla se desliza 4 m en cada terremoto, alcanzando el movimiento constante de las placas. Establezca la velocidad de la placa para que los grandes terremotos se repitan, en promedio, cada **100 años**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 500, ymin: 0, ymax: 5, grid: 50, gridY: 1, height: 260, axes: { xlabel: "años", ylabel: "déficit de deslizamiento (m)" },
                params: { v: { min: 1, max: 8, step: 0.5, value: 2, label: "velocidad del plato", color: 'teal', format: (v) => `${fix(v, 1)} cm/año` } },
                curves: [{ f: (t, p) => ((t * p.v) / 100) % 4, color: 'coral', width: 3 }, { f: () => 4, color: 'ink', dash: true, width: 1.5 }],
                readout: (p) => r`la deformación se acumula a ${fix(p.v, 1)} cm/año: un terremoto de 4 m cada $${recurrence(p.v).toFixed(0)}$ años`,
                goal: (p) => Math.abs(recurrence(p.v) - 100) < 1,
                hint: "Tiempo de recurrencia = deslizamiento por terremoto ÷ velocidad de la placa.",
                solution: { v: 4 },
              },
              explain: r`$\frac{400 \text{ cm}}{4 \text{ cm/yr}} = 100$ años. Cada gota en el diente de sierra es un terremoto que libera la tensión acumulada desde la última. Las fallas reales son menos regulares: las tensiones de las fallas vecinas aceleran o retrasan cada ruptura.`,
            },
            {
              type: 'mcq',
              title: "¿Atrasado?",
              prompt: r`Un segmento de falla que se rompe cada 150 años en promedio se deslizó por última vez hace 200 años. ¿Qué pueden decir los científicos?`,
              choices: [
                { t: "La tensión se ha acumulado y es probable que se produzca un gran terremoto en las próximas décadas, pero no se puede predecir la fecha exacta.", ok: true },
                { t: "Sucederá este año", why: "Los intervalos de recurrencia varían mucho de un ciclo a otro; No se pueden pronosticar fechas precisas." },
                { t: "Nunca sucederá ahora", why: "La tensión sigue aumentando; la falla está más cargada de lo habitual." },
              ],
              explain: r`Los sismólogos dan **probabilidades** a lo largo de décadas (por ejemplo, la posibilidad de que se produzca un terremoto de magnitud 6,7+ en el área de la Bahía de San Francisco en 30 años), no predicciones de fecha y hora. No existe ningún método confiable para la predicción de terremotos a corto plazo.`,
            },
            {
              type: 'explain',
              title: "Midiendo el momento",
              body: r`Las magnitudes modernas provienen del **momento sísmico**:
$$M_0 = \mu A D$$
donde $\mu \approx 3 \times 10^{10}$ Pa es la rigidez de la roca, $A$ el área de la falla que se deslizó y $D$ el deslizamiento promedio. La magnitud del momento es entonces
$$M_w = \tfrac23\left(\log_{10} M_0 - 9.1\right)$$
con $M_0$ en newton-metro. Un gran terremoto es grande porque una enorme zona de falla se desliza muy lejos.`,
            },
            {
              type: 'numeric',
              title: "Deslizamiento esperando a suceder",
              prompt: r`Dos placas se deslizan una sobre otra a una velocidad de 3 cm por año, pero la falla entre ellas permanece bloqueada. Después de 200 años sin terremotos, ¿cuántos metros de deslizamiento se han acumulado?`,
              unit: 'm',
              answer: 6,
              tol: 0.01,
              explain: r`$0.03 \times 200 = 6$ m, suficiente para un gran terremoto cuando la falla finalmente se suelte. Medir este "déficit de deslizamiento" con GPS es la forma en que los sismólogos evalúan qué fallas están cargadas.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Calcular una magnitud",
              prompt: r`Una falla se rompe en un área de 100 km de largo y 20 km de profundidad, deslizándose una media de 2 m. Usando $\mu = 3 \times 10^{10}$ Pa, encuentre $M_w$. (1 decimal).`,
              answer: (2 / 3) * (Math.log10(3e10 * 100e3 * 20e3 * 2) - 9.1),
              tol: 0.06,
              wrong: [{ v: (2 / 3) * (Math.log10(3e10 * 100 * 20 * 2) - 9.1), tol: 0.06, why: "Convierta las longitudes a metros: 100 km = 10⁵ m, 20 km = 2 × 10⁴ m." }],
              hint: r`$A = 10^5 \times 2 \times 10^4 = 2 \times 10^9$ m², entonces $M_0 = 3 \times 10^{10} \times 2 \times 10^9 \times 2$.`,
              explain: r`$M_0 = 1.2 \times 10^{20}$ N·m, entonces $M_w = \frac23(20.08 - 9.1) \approx 7.3$. Una magnitud de 9 necesita una ruptura de aproximadamente 1.000 km de longitud y 20 m de deslizamiento, que sólo las grandes zonas de subducción pueden proporcionar.`,
            },
          ],
          recap: [
            "Las fallas bloqueadas almacenan tensión y la liberan repentinamente: rebote elástico.",
            "Tiempo de recurrencia ≈ deslizamiento por terremoto ÷ velocidad de la placa; el momento exacto es impredecible.",
            r`El momento sísmico $M_0 = \mu A D$ establece la magnitud del momento.`,
          ],
        },
        {
          id: 'buildings',
          title: "Edificios temblorosos",
          summary: "Resonancia, suelo y protección.",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Los edificios también se balancean",
              body: r`Un edificio es un oscilador: se balancea en su propio período natural. Una regla práctica es aproximadamente **0,1 s por piso**: un edificio de 10 pisos se balancea hacia adelante y hacia atrás aproximadamente una vez por segundo.

Si el suelo tiembla con un período cercano al propio de un edificio, el edificio **resuena**, balanceándose mucho más que el propio suelo.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Ciudad de México, 1985",
              prompt: r`La Ciudad de México se asienta sobre arcilla blanda proveniente del lecho de un antiguo lago, que se sacudió con un período de aproximadamente **2 segundos** durante el terremoto de 1985. Encuentra la altura del edificio (en pisos) que resuena con más fuerza con este temblor.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 40, ymin: 0, ymax: 11, grid: 5, gridY: 2, height: 260, axes: { xlabel: "pisos", ylabel: "balanceo ÷ movimiento del suelo" },
                params: { n: { min: 1, max: 40, step: 1, value: 5, slider: false } },
                curves: [{ f: (n) => bldgResp(Math.max(1, n)), from: 1, color: 'violet', width: 3 }],
                points: [{ x: (p) => p.n, y: (p) => bldgResp(p.n), drag: { x: 'n' }, color: 'coral' }],
                readout: (p) => r`${p.n} pisos: período natural $${bldgPeriod(p.n).toFixed(1)}$ s, balanceo $\approx ${bldgResp(p.n).toFixed(1)}\times$ el movimiento del suelo`,
                goal: (p) => p.n === 20,
                hint: "Haga coincidir el período natural del edificio con el período de 2 s del terreno.",
                solution: { n: 20 },
              },
              explain: r`Aproximadamente **20 pisos** (período 2 s). En 1985, la arcilla blanda del lago amplificó el temblor durante 2 segundos y los edificios de mediana altura fueron los que más sufrieron, mientras que muchos edificios bajos y muy altos cercanos sobrevivieron. (Los daños alargan la vida útil de un edificio, por lo que los edificios de 10 a 15 pisos entraron en resonancia cuando se agrietaron). Murieron alrededor de 10.000 personas.`,
            },
            {
              type: 'numeric',
              title: "Fuerza lateral",
              prompt: r`Durante una sacudida fuerte, el suelo acelera lateralmente a 0,3 g. ¿Qué fuerza horizontal actúa sobre una sección de 1000 kg de un edificio? ($g = 9.8$ m/s².)`,
              unit: 'N',
              answer: 2940,
              tol: 5,
              wrong: [{ v: 300, why: "Multiplica también por g: F = m × 0,3 × 9,8." }, { v: 9800, why: "Ese es su peso. La fuerza lateral es 0,3 de eso." }],
              explain: r`$F = ma = 1000 \times 0.3 \times 9.8 = 2940$ N: como inclinar el edificio de modo que el 30% de su peso lo tire hacia un lado. Los edificios están diseñados principalmente para soportar cargas verticales, por lo que las fuerzas laterales son peligrosas.`,
            },
            {
              type: 'mcq',
              title: "Aislamiento básico",
              prompt: r`Algunos edificios se asientan sobre cojinetes de caucho y acero que permiten que el suelo se mueva debajo de ellos. ¿Cómo ayuda esto?`,
              choices: [
                { t: "Alarga el período natural del edificio a 2-3 s, lejos de los períodos cortos y fuertes de la mayoría de los temblores del suelo, por lo que entra menos energía.", ok: true },
                { t: "Hace que el edificio sea más pesado.", why: "Los aisladores no añaden peso significativo. De hecho, hacen que el edificio sea mucho más flexible en su base." },
                { t: "Detiene todo movimiento", why: "El edificio todavía se mueve, pero lenta y suavemente, mientras el suelo se sacude de un lado a otro debajo." },
              ],
              explain: r`La mayor parte de la energía sísmica se produce en períodos de entre 0,1 y 1 s. Los aisladores desafinan el edificio alejándolo de esa banda, como un amortiguador de masa sintonizado al revés. Los hospitales y centros de emergencia de Japón, Nueva Zelanda y California los utilizan cada vez más.`,
            },
            {
              type: 'numeric',
              title: "Una regla general",
              prompt: r`El período de oscilación natural de un edificio es de aproximadamente 0,1 s por piso. ¿Cuál es el periodo de un edificio de 20 pisos, en segundos?`,
              unit: 's',
              answer: 2,
              tol: 0.01,
              explain: r`Aproximadamente 2 s. En la Ciudad de México, en 1985, los suelos blandos del lecho de los lagos se sacudieron con un período cercano a los 2 s, por lo que los edificios de 6 a 15 pisos fueron los más afectados.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El suelo se vuelve líquido",
              prompt: r`En el terremoto de Niigata en Japón en 1964, los edificios de apartamentos se volcaron intactos, como si sus cimientos se hubieran hundido en el barro. ¿Qué pasó?`,
              choices: [
                { t: "Licuefacción: la agitación hacía que la arena empapada perdiera contacto entre los granos, por lo que fluía como un líquido.", ok: true },
                { t: "Los edificios eran demasiado altos.", why: "Cayeron ilesos: fue el terreno el que falló, no las estructuras." },
                { t: "Se abrió un socavón", why: "La causa era generalizada: el suelo arenoso saturado se comportaba temporalmente como un líquido." },
              ],
              explain: r`La sacudida aumenta la presión del agua entre los granos de arena saturados, hasta que los granos ya no se presionan entre sí y el suelo pierde su fuerza. Los ingenieros ahora prueban el suelo para detectar riesgos de licuefacción y utilizan pilotes profundos o mejoras del suelo en áreas vulnerables.`,
            },
          ],
          recap: [
            "Los edificios tienen períodos naturales de aproximadamente 0,1 s por piso.",
            "El temblor del suelo cerca de ese período los hace resonar; Los suelos blandos amplifican ciertos períodos.",
            "El aislamiento de la base y unos buenos cimientos reducen el peligro.",
          ],
        },
        {
          id: 'recurrence',
          title: "Probabilidades de terremoto",
          summary: "Pronosticar con probabilidades",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "No es un horario",
              body: r`Los geólogos a menudo pueden decir que una falla produce un gran terremoto cada 150 años **en promedio**, a partir de capas de sedimentos alterados o registros históricos. Pero las brechas son irregulares, por lo que los pronósticos se dan como probabilidades.

El modelo más simple trata los terremotos como eventos aleatorios a una velocidad promedio constante (un **proceso de Poisson**). Con un intervalo promedio de $T$ años, la probabilidad de que se produzca al menos un terremoto en los próximos $t$ años es
$$P = 1 - e^{-t/T}.$$`,
            },
            {
              type: 'numeric',
              title: "Treinta años",
              prompt: r`Una falla promedia un gran terremoto cada 150 años. ¿Cuál es la probabilidad de que ocurra al menos uno en los próximos 30 años? (Porcentaje, 1 decimal).`,
              unit: '%',
              answer: (1 - Math.exp(-0.2)) * 100,
              tol: 0.15,
              explain: r`$1 - e^{-30/150} = 1 - e^{-0.2} \approx 18.1\%$, un poco menos que el ingenuo $\frac{30}{150} = 20\%$ (porque dos terremotos en la ventana sólo cuentan una vez).`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Probabilidades pares",
              prompt: r`Para la misma falla ($T = 150$ años), encuentre la ventana de tiempo dentro de la cual un terremoto se vuelve **más probable que no** (50%).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 400, ymin: 0, ymax: 1, grid: false, height: 260, axes: { xlabel: "años por delante", ylabel: "probabilidad de al menos un terremoto", xticks: 50, yticks: 0.25 },
                params: { t: { min: 1, max: 400, step: 0.5, value: 50, label: "ventana", color: 'coral', format: (v) => `${fix(v, 1)} años` } },
                curves: [{ f: (x) => 1 - Math.exp(-x / 150), color: 'violet', width: 3 }, { f: () => 0.5, color: 'teal', dash: true }],
                points: [{ x: (p) => p.t, y: (p) => 1 - Math.exp(-p.t / 150), color: 'coral' }],
                readout: (p) => `probabilidad dentro de ${p.t.toFixed(1)} años: **${(100 * (1 - Math.exp(-p.t / 150))).toFixed(1)}%**`,
                goal: (p) => Math.abs(1 - Math.exp(-p.t / 150) - 0.5) < 0.002,
                hint: r`Resuelva $e^{-t/150} = \frac12$, entonces $t = 150 \ln 2$.`,
                solution: { t: 104 },
              },
              explain: r`$t = 150 \ln 2 \approx 104$ años: ¡menos que la brecha promedio! E incluso después de 150 años, la probabilidad es sólo $1 - e^{-1} \approx 63\%$, no del 100%. Los eventos aleatorios se agrupan y dejan largos espacios.`,
            },
            {
              type: 'mcq',
              title: "¿Atrasado?",
              prompt: r`Han pasado 200 años desde el último gran terremoto en una falla con un intervalo promedio de 150 años. En el modelo de Poisson, ¿es "tardecido" un terremoto?`,
              choices: [
                { t: "No: la probabilidad en los próximos 30 años sigue siendo del 18%, exactamente como si el último terremoto hubiera sido ayer.", ok: true },
                { t: "Sí: debe suceder muy pronto.", why: "En el modelo de Poisson el pasado no influye. El riesgo por año es constante." },
                { t: "Sí: ahora es seguro dentro de 30 años", why: "Nada es seguro en un modelo aleatorio; la probabilidad a 30 años se mantiene en el 18%." },
              ],
              explain: r`Un proceso de Poisson no tiene memoria, como una moneda justa a la que nunca le "debe" salir cara. Las fallas reales se encuentran en algún punto intermedio: el estrés se acumula después de cada terremoto, por lo que algunos pronósticos utilizan modelos de renovación en los que el riesgo aumenta con el tiempo. Qué modelo se ajusta mejor es una pregunta de investigación activa.`,
            },
            {
              type: 'numeric',
              title: "Uno entre cien",
              prompt: r`Un edificio está diseñado para un terremoto con una probabilidad del 1% de ocurrir en un año determinado. ¿Cuál es la probabilidad de que experimente al menos uno de esos terremotos en un período de 50 años? (Porcentaje, número entero más cercano).`,
              unit: '%',
              answer: (1 - 0.99 ** 50) * 100,
              tol: 0.6,
              explain: r`$1 - 0.99^{50} \approx 0.395$: aproximadamente **39%**. Un evento que ocurre "1 en 100 años" está lejos de ser raro durante una vida larga, razón por la cual los códigos de construcción los utilizan.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Dos faltas",
              prompt: r`Una ciudad se encuentra cerca de dos fallas independientes. La probabilidad de que se produzca un terremoto dañino en los próximos 30 años es del 20% para uno y del 30% para el otro. ¿Cuál es la probabilidad de que se produzca al menos un terremoto dañino? (Porcentaje).`,
              unit: '%',
              answer: 44,
              tol: 0.5,
              wrong: [{ v: 50, why: "No se pueden simplemente sumar las posibilidades: ambas pueden ocurrir. Encuentra la posibilidad de que ninguno de los dos lo haga." }, { v: 6, why: "Ésa es la posibilidad de que sucedan ambas cosas." }],
              explain: r`La probabilidad de que ninguno de los dos suceda es $0.8 \times 0.7 = 0.56$, por lo que al menos uno tiene probabilidad $1 - 0.56 = 44\%$. Los pronósticos regionales combinan así muchos fallos.`,
            },
          ],
          recap: [
            r`Con una brecha promedio $T$, la probabilidad de que se produzca un terremoto dentro de $t$ años es $1 - e^{-t/T}$.`,
            "Los eventos aleatorios no tienen memoria: una falla nunca está “vencida” en el modelo de Poisson.",
            "Combina riesgos independientes mediante la posibilidad de que no ocurra ninguno.",
          ],
        },
      ],
    },
  ],
};
