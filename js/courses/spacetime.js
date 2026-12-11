import { sig, fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
const STAR = 4; // light-years
const tripTime = (v) => (2 * STAR) / v;
const gamma = (v) => 1 / Math.sqrt(1 - v * v);

// coordinates of an event (x, t) for an observer moving at speed b (units with c = 1)
const boost = (x, t, b) => { const g = 1 / Math.sqrt(1 - b * b); return [g * (x - b * t), g * (t - b * x)]; };
// relativistic rocket at 1 g (in light-years and years), accelerating to the midpoint then decelerating
const G1 = 1.0327; // 9.81 m/s² in ly/yr²
const rocketTrip = (d) => { const th = Math.acosh(1 + (G1 * d) / 2) / G1; return { ship: 2 * th, earth: (2 * Math.sinh(G1 * th)) / G1, vmax: Math.tanh(G1 * th) }; };
// three significant figures: these spans run over many powers of ten (DESIGN.md, Live numbers)
const fmtYears = (y) => sig(y, 3, true);

export default {
  id: 'spacetime',
  subject: 'physics',
  title: "Espaciotiempo",
  level: "Avanzado",
  cover: 'spacetime',
  tagline: "Dibuja el espacio y el tiempo juntos, mide el intervalo en el que todos están de acuerdo, resuelve las paradojas y viaja en un cohete a través de la galaxia.",
  description: r`Hermann Minkowski demostró que la relatividad de Einstein es en realidad geometría, en un espacio-tiempo de cuatro dimensiones. Aprenda a dibujar diagramas de espacio-tiempo, encuentre el intervalo en el que todos los observadores están de acuerdo, mapee conos de luz y causa y efecto, sume velocidades de manera relativista, vea por qué el gemelo viajero regresa a casa más joven, viaje en un cohete de 1 g al centro de la galaxia y coloque una escalera en un granero que es demasiado corto para ello.`,
  prereq: "Relatividad especial",
  chapters: [
    {
      title: "La geometría del espacio-tiempo",
      summary: "Diagramas, intervalos y conos de luz.",
      lessons: [
        {
          id: 'diagrams',
          title: "Diagramas de espacio-tiempo",
          summary: "Dibujando movimiento a través del tiempo",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "El tiempo sube",
              body: r`En 1908, Hermann Minkowski declaró que "el espacio por sí mismo y el tiempo por sí solo están condenados a desvanecerse en meras sombras". En un **diagrama de espacio-tiempo**, el tiempo recorre la página y el espacio la atraviesa. Cada momento en cada lugar es un **evento**, un punto en el diagrama. El historial de un objeto es una línea llamada **línea mundial**.

Mide el tiempo en años y la distancia en años luz. Entonces la luz viaja 1 año luz por año y su línea mundial está exactamente en $45°$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Líneas del mundo",
              body: r`Las líneas discontinuas son rayos de luz que salen del origen. Cambia la velocidad del cohete (como una fracción de la velocidad de la luz, $c$).`,
              widget: {
                kind: 'graph', xmin: -5, xmax: 5, ymin: 0, ymax: 5.5, grid: 1, equal: true, maxWidth: 520, axes: { xlabel: "x (años luz)", ylabel: "t (años)" },
                params: { v: { min: -0.95, max: 0.95, step: 0.05, value: 0.5, label: "velocidad del cohete", color: 'coral', format: (v) => `${v.toFixed(2)}c` } },
                curves: [
                  { f: (x) => Math.abs(x), color: 'amber', dash: true, width: 2.5 },
                  { param: { x: (t, p) => p.v * t, y: (t) => t, t0: 0, t1: 5.5 }, color: 'coral', width: 4 },
                  { param: { x: () => 0, y: (t) => t, t0: 0, t1: 5.5 }, color: 'blue', width: 3 },
                ],
                readout: (p) => (Math.abs(p.v) < 1e-9 ? "En reposo: una línea de mundo vertical, que se mueve sólo a través del tiempo." : `El cohete cubre ${Math.abs(p.v).toFixed(2)} años luz cada año, por lo que su línea de mundo es más pronunciada que la de la luz.`),
              },
              after: r`Un cuerpo en reposo (azul) tiene una línea de mundo vertical: se mueve en el tiempo pero no en el espacio. Cualquier cosa más lenta que la luz tiene una línea mundial **más pronunciada** que $45°$, permaneciendo dentro de la región entre los rayos de luz.`,
            },
            {
              type: 'numeric',
              title: "Leyendo una línea mundial",
              widget: {
                kind: 'figure', h: 270, label: "Un diagrama de espacio-tiempo: tiempo en años hacia arriba, distancia en años luz, un rayo de luz a 45° y la línea del mundo de un barco subiendo 5 años por cada 3 años luz.", maxWidth: 480,
                draw: () => {
                  const X = (x) => 120 + x * 40, Y = (t) => 240 - t * 40;
                  const grid = [0, 1, 2, 3, 4, 5].flatMap((k) => [Dw.seg([X(k), Y(0)], [X(k), Y(5.3)], { color: 'line-2', width: 1 }), Dw.seg([X(0), Y(k)], [X(5.3), Y(k)], { color: 'line-2', width: 1 })]);
                  return [...grid, Dw.seg([X(0), Y(0)], [X(5.5), Y(0)], { width: 2 }), Dw.seg([X(0), Y(0)], [X(0), Y(5.6)], { width: 2 }),
                    Dw.seg([X(0), Y(0)], [X(5.3), Y(5.3)], { color: 'amber', width: 2.5, dash: '6 5' }), Dw.label(X(5.3) + 6, Y(5.3) + 4, "luz: 45°", { size: 13, color: 'amber', anchor: 'start' }),
                    Dw.seg([X(0), Y(0)], [X(3), Y(5)], { color: 'coral', width: 4 }), Dw.label(X(3) + 8, Y(5) + 5, "barco", { size: 14, color: 'coral', weight: 700, anchor: 'start' }),
                    Dw.seg([X(0), Y(5)], [X(3), Y(5)], { color: 'blue', width: 2, dash: '4 4' }), Dw.label(X(1.3), Y(5) + 20, "3 años luz", { size: 13, color: 'blue' }),
                    Dw.label(X(0) - 8, Y(2.5), "5 años", { size: 13, anchor: 'end', color: 'ink-2' }), Dw.label(X(5.5), Y(0) + 22, "espacio (años luz)", { size: 13, color: 'ink-2', anchor: 'end' }), Dw.label(X(0) - 8, Y(5.6) + 4, "tiempo (años)", { size: 13, color: 'ink-2', anchor: 'end' })];
                },
              },
              prompt: r`En un diagrama de espacio-tiempo (años arriba, años luz de ancho), la línea mundial de una nave espacial se eleva 5 años por cada 3 años luz de ancho. ¿Cuál es su velocidad, como fracción de $c$?`,
              hint: r`Velocidad = distancia ÷ tiempo = 3 años luz ÷ 5 años. La luz recorrería 1 año luz por año.`,
              answer: 0.6,
              tol: 0.001,
              wrong: [{ v: 5 / 3, tol: 0.01, why: "Sería más rápido que la luz. Velocidad = distancia ÷ tiempo = 3 ÷ 5." }],
              explain: r`$v = \frac{3 \text{ ly}}{5 \text{ yr}} = 0.6c$.`,
            },
            {
              type: 'interactive',
              title: "Los ejes de un observador en movimiento.",
              body: r`Un observador de cohetes que se mueve a una velocidad $\beta$ dibuja sus propios ejes: su eje temporal $t'$ es su línea del mundo (coral sólido) y su eje espacial $x'$ (coral discontinuo) es su línea del "ahora". A medida que $\beta$ crece, los ejes se acercan al rayo de luz como tijeras. Encuentra la velocidad a la que ocurre el evento E **en la propia ubicación del cohete** ($x' = 0$).`,
              widget: {
                kind: 'graph', xmin: -1, xmax: 5, ymin: -0.5, ymax: 5, grid: 1, equal: true, maxWidth: 480, axes: { xlabel: 'x (ly)', ylabel: "t (año)", xAt: 0 },
                params: { b: { min: 0, max: 0.9, step: 0.01, value: 0.2, label: "velocidad del cohete", color: 'coral', format: (v) => `${v.toFixed(2)}c` } },
                curves: [
                  { f: (x) => x, from: 0, to: 5, color: 'amber', dash: true },
                  { param: { x: (t, p) => p.b * t, y: (t) => t, t0: 0, t1: 5 }, color: 'coral', width: 3 },
                  { f: (x, p) => p.b * x, from: 0, to: 5, color: 'coral', dash: true },
                ],
                points: [{ x: () => 2, y: () => 4, color: 'violet' }],
                extra: ({ plot, s }) => [s('text', { x: plot.X(2) + 12, y: plot.Y(4) - 8, class: 'lbl', style: 'font-size:max(calc(16px * var(--fs, 1)), var(--fmin, 0px));font-weight:700', text: 'E' })],
                readout: (p) => { const [x2, t2] = boost(2, 4, p.b); return `en el marco del cohete, E está en $x' = ${x2.toFixed(2)}$ ly, $t' = ${t2.toFixed(2)}$ año`; },
                goal: (p) => Math.abs(p.b - 0.5) < 0.005,
                hint: "E está a 2 años luz de distancia después de 4 años. ¿Qué velocidad cubre eso?",
                solution: { b: 0.5 },
              },
              explain: r`En $0.5c$ la línea mundial del cohete pasa por E, por lo que en su marco E ocurre "aquí", en $t' \approx 3.46$ años. Eso es menos que los 4 años de la Tierra: dilatación del tiempo, leída directamente en el diagrama.`,
            },
            {
              type: 'numeric',
              title: "Leyendo el reloj del cohete",
              prompt: r`El reloj del cohete marca $t' = \gamma\,(t - \beta x)$ para un evento en $(x, t)$. Para E $= (2, 4)$ y $\beta = 0.5$ ($\gamma \approx 1.155$), ¿qué es $t'$? (2 decimales.)`,
              unit: "años",
              answer: Math.sqrt(12),
              tol: 0.01,
              wrong: [{ v: 3, why: r`Ese es $t - \beta x$. Multiplica por $\gamma \approx 1.155$.` }, { v: 4, why: "Esa es la coordenada horaria de la Tierra." }],
              explain: r`$1.155 \times (4 - 0.5 \times 2) = 1.155 \times 3 \approx 3.46$ años, lo que equivale a $\sqrt{4^2 - 2^2} = \sqrt{12}$. Eso no es una coincidencia: es el intervalo invariante de la siguiente lección.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "La línea inclinada",
              prompt: r`El eje $x'$ del cohete se inclina hacia arriba en el diagrama de la Tierra. ¿Qué significa esa inclinación?`,
              choices: [
                { t: "Los eventos que el cohete llama simultáneos ocurren en diferentes momentos para la Tierra: más tarde, cuanto más adelante están", ok: true },
                { t: "El cohete asciende en el espacio.", why: "El eje vertical es el tiempo, no la altura. La inclinación es sobre qué eventos cuentan como \"ahora\"." },
                { t: "Las reglas del cohete están dobladas", why: "Sus gobernantes son rectos. El eje se inclina porque la simultaneidad es relativa." },
              ],
              explain: r`El eje $x'$ es el conjunto de eventos con $t' = 0$: el "ahora" del cohete. Se inclina con pendiente $\beta$, por lo que los eventos delante del cohete que llama simultáneos son **posteriores** en el marco de la Tierra. Ésa es la relatividad de la simultaneidad, dibujada como geometría.`,
            },
          ],
          recap: [
            "Los diagramas de espacio-tiempo trazan el tiempo hacia arriba y el espacio a través; Los puntos son eventos.",
            "Con años y años luz, la luz viaja a 45°.",
            "Las líneas de mundo más lentas que la luz tienen más de 45°.",
          ],
        },
        {
          id: 'interval',
          title: "El intervalo invariante",
          summary: "En lo que todos están de acuerdo",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Un nuevo tipo de distancia",
              body: r`Los observadores que se mueven entre sí no están de acuerdo sobre los espacios de tiempo (dilatación del tiempo) y las distancias (contracción de la longitud) entre dos eventos. Pero todos coinciden en una combinación, el **intervalo espacio-temporal**:
$$s^2 = (c\,\Delta t)^2 - \Delta x^2$$
Es como Pitágoras, pero con un signo **menos**. Para un reloj que se mueve directamente de un evento a otro, $s/c$ es exactamente el tiempo que mide el reloj: su **tiempo adecuado**.`,
            },
            {
              type: 'numeric',
              title: "Momento adecuado",
              prompt: r`Dos eventos ocurren con 5 años de diferencia y 3 años luz de diferencia, medidos en la Tierra. Un viajero se mueve a velocidad constante del primer evento al segundo. ¿Cuánto tiempo pasa en el reloj del viajero?`,
              hint: r`El tiempo del viajero es el intervalo: $\sqrt{(c\Delta t)^2 - \Delta x^2} = \sqrt{5^2 - 3^2}$ años.`,
              unit: "años",
              answer: 4,
              wrong: [{ v: 5, why: "Ese es el tiempo de la Tierra. El tiempo propio del viajero es √(5² − 3²)." }, { v: Math.sqrt(34), tol: 0.01, why: "El intervalo espacio-temporal utiliza un signo menos: √(5² − 3²), no √(5² + 3²)." }],
              explain: r`$s = \sqrt{5^2 - 3^2} = 4$ años. (El viajero se mueve en $0.6c$, por lo que $\gamma = 1.25$ y $\frac{5}{1.25} = 4$: la misma respuesta que la dilatación del tiempo, pero aquí es pura geometría).`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "La hipérbola invariante",
              body: r`Un evento está a 4 años y 2 años luz del origen en el marco de la Tierra. Cambia la velocidad del observador: el punto violeta muestra el mismo evento en **sus** coordenadas. Cada observador lo sitúa en algún lugar de la curva discontinua $t^2 - x^2 = 12$.`,
              widget: {
                kind: 'graph', xmin: -4, xmax: 4, ymin: 0, ymax: 6, grid: 1, equal: true, maxWidth: 480, axes: { xlabel: 'x (ly)', ylabel: "t (año)" },
                params: { b: { min: -0.8, max: 0.8, step: 0.01, value: 0, label: "velocidad del observador", color: 'coral', format: (v) => `${v.toFixed(2)}c` } },
                curves: [{ f: (x) => Math.sqrt(12 + x * x), color: 'muted', dash: true }, { f: (x) => Math.abs(x), color: 'amber', dash: true }],
                points: [{ x: (p) => boost(2, 4, p.b)[0], y: (p) => boost(2, 4, p.b)[1], color: 'violet' }],
                readout: (p) => { const [x2, t2] = boost(2, 4, p.b); return `$t' = ${t2.toFixed(2)}$, $x' = ${x2.toFixed(2)}$ · $t'^2 - x'^2 = ${(t2 * t2 - x2 * x2).toFixed(2)}$`; },
              },
              after: r`El tiempo y la distancia cambian, pero siempre siguiendo la misma **hipérbola**. En geometría ordinaria, girar un punto lo mantiene en un círculo $x^2 + y^2 = r^2$; en el espacio-tiempo, el cambio de velocidad (un **impulso**) la mantiene en una hipérbola. El punto más bajo de la hipérbola, $t = \sqrt{12}$, es el momento adecuado.`,
            },
            { /*anim:spacetime*/
              type: 'explain',
              kicker: "Explora",
              title: "Impulsando todo el diagrama",
              body: r`Una cuadrícula de eventos, dibujada tal como los ve la Tierra (tiempo arriba, espacio al otro lado, rayos de luz a 45°). Ahora vuelva a dibujar los mismos eventos tal como los ve un cohete, mientras la velocidad del cohete cambia. El evento {coral:coral} es el que se encuentra a 4 años y 2 años luz del origen; las curvas discontinuas son su hipérbola y sus imágenes especulares.`,
              widget: {
                kind: 'graph', equal: true, xmin: -6.5, xmax: 6.5, ymin: -6.5, ymax: 6.5, grid: false, axes: false, maxWidth: 400, clipExtra: true,
                animate: { param: 't', speed: 1, max: 4 * Math.PI, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const b = 0.55 * Math.sin(p.t / 2), g = 1 / Math.sqrt(1 - b * b), els = [];
                  const boost = (x, t) => [g * (x - b * t), g * (t - b * x)];
                  const P = (pts) => pts.map(([x, t], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(t).toFixed(1)}`).join('');
                  // Earth's grid lines (constant x and constant t), as the rocket sees them
                  for (let c = -10; c <= 10; c++) {
                    els.push(s('path', { d: P([boost(c, -16), boost(c, 16)]), fill: 'none', stroke: 'var(--blue)', 'stroke-width': c === 0 ? 2 : 1, opacity: c === 0 ? 0.9 : 0.35 }));
                    els.push(s('path', { d: P([boost(-16, c), boost(16, c)]), fill: 'none', stroke: 'var(--teal)', 'stroke-width': c === 0 ? 2 : 1, opacity: c === 0 ? 0.9 : 0.35 }));
                  }
                  // light rays and the hyperbolas t² − x² = 12 (and x² − t² = 12)
                  els.push(s('path', { d: P([[-7, -7], [7, 7]]) + P([[-7, 7], [7, -7]]), fill: 'none', stroke: 'var(--amber)', 'stroke-width': 2.5 }));
                  for (const [sx, st, swap] of [[1, 1, 0], [1, -1, 0], [1, 1, 1], [-1, 1, 1]]) {
                    const pts = [];
                    for (let i = -40; i <= 40; i++) { const u = i / 16, a = Math.sqrt(12) * Math.sinh(u), c = Math.sqrt(12) * Math.cosh(u); pts.push(swap ? [sx * c, a] : [a, st * c]); }
                    els.push(s('path', { d: P(pts), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }));
                  }
                  const [ex, et] = boost(2, 4);
                  els.push(s('circle', { cx: plot.X(ex), cy: plot.Y(et), r: 7, class: 'fl-coral' }));
                  return els;
                },
                readout: (p) => { const b = 0.55 * Math.sin(p.t / 2), g = 1 / Math.sqrt(1 - b * b), x = g * (2 - 4 * b), t = g * (4 - 2 * b); return `cohete en ${fix(b, 2)}$c$ · evento en $t' = ${fix(t, 2)}$, $x' = ${fix(x, 2)}$ · $t'^2 - x'^2 = ${fix(t * t - x * x, 2)}$`; },
              },
              after: r`Un cambio de velocidad no rota el diagrama; lo **aprieta** a lo largo de un rayo de luz y lo estira a lo largo del otro. Los rayos de luz nunca se mueven (cada observador mide la misma velocidad de la luz) y cada evento se desliza a lo largo de su propia hipérbola, por lo que $t^2 - x^2$ nunca cambia. Las líneas {blue:blue} (el "aquí" de la Tierra) y las líneas {teal:teal} (el "ahora" de la Tierra) se inclinan hacia los rayos de luz: el "ahora" de un observador es una línea inclinada hacia otro.`,
            },
            {
              type: 'numeric',
              title: "Distancia adecuada",
              prompt: r`Dos eventos están separados por 5 años luz y con 3 años de diferencia en el marco de la Tierra. Este intervalo es **parecido a un espacio**. Para un observador que los ve simultáneos, ¿a qué distancia están?`,
              hint: r`Para un par espacial, la invariante es $\Delta x^2 - (c\Delta t)^2 = 5^2 - 3^2$. Donde son simultáneos, eso es todo distancia.`,
              unit: 'ly',
              answer: 4,
              wrong: [{ v: 5, why: r`Esa es la distancia de la Tierra. Utilice $\sqrt{\Delta x^2 - \Delta t^2}$.` }, { v: Math.sqrt(34), tol: 0.01, why: "Recuerda el signo menos: √(5² − 3²)." }],
              explain: r`$\sqrt{5^2 - 3^2} = 4$ ly. Para eventos espaciales, $\sqrt{\Delta x^2 - (c\Delta t)^2}$ es la **distancia adecuada**: la separación en el marco donde ocurren al mismo tiempo. Es la distancia más corta que cualquier observador mide entre ellos.`,
            },
            {
              type: 'numeric',
              title: "Calcular un intervalo",
              prompt: r`Dos eventos están separados por 10 años en el tiempo y 6 años luz en el espacio. ¿Cuál es el intervalo al cuadrado $s^2 = (c\Delta t)^2 - \Delta x^2$, en (años luz)²?`,
              answer: 64,
              explain: r`$10^2 - 6^2 = 64$, entonces $s = 8$: un reloj que viaja entre los eventos a velocidad constante ($0.6c$) registra 8 años. Todos los observadores están de acuerdo con este número, aunque no están de acuerdo con el 10 y el 6.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Intervalo de luz",
              prompt: r`¿Cuál es el intervalo de espacio-tiempo entre un destello de luz que sale del Sol y llega a la Tierra (a 8,3 minutos luz de distancia, 8,3 minutos después)?`,
              choices: [
                { t: "Cero", ok: true },
                { t: "8,3 minutos", why: r`$s^2 = (8.3)^2 - (8.3)^2 = 0$ en unidades de minutos luz.` },
                { t: "Depende de quien lo mida", why: "El intervalo es el mismo para todos los observadores. Para cualquier rayo de luz es cero." },
              ],
              explain: r`Para luz, $c\,\Delta t = \Delta x$, entonces $s = 0$. El intervalo a lo largo del rayo de luz es nulo. Un fotón carece de sistema de referencia en reposo. Los intervalos vienen en tres tipos: **temporales** ($s^2 > 0$, un reloj puede viajar entre eventos), **nulos** ($s^2 = 0$) y **espaciales** ($s^2 < 0$).`,
            },
          ],
          recap: [
            r`El intervalo $s^2 = (c\Delta t)^2 - \Delta x^2$ es el mismo para todos los observadores.`,
            "Para un reloj que se mueve entre dos eventos, s/c es su hora adecuada.",
            "Los rayos de luz tienen intervalo cero.",
          ],
        },
        {
          id: 'cones',
          title: "Conos de luz y causalidad",
          summary: "¿Qué puede afectar qué?",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Pasado, futuro y otros lugares",
              body: r`Los rayos de luz a través de un evento forman su **cono de luz** (en dos dimensiones espaciales realmente es un cono). Los eventos dentro de la mitad superior están en su **futuro**: una señal más lenta que la luz podría alcanzarlos. Los eventos dentro de la mitad inferior pertenecen a su **pasado**. Todo lo que está fuera del cono está "en otra parte": demasiado lejos para que cualquier señal, incluso la luz, pueda conectarlos.

Diferentes observadores pueden estar en desacuerdo sobre el orden temporal de dos eventos "en otros lugares", pero nunca sobre el orden de los eventos dentro de los conos de luz de cada uno. La causa y el efecto son seguros.`,
            },
            {
              type: 'mcq',
              title: "¿Podría ser la causa?",
              prompt: r`Una estrella explota a 2 años luz de la Tierra. Un año después (en el marco de la Tierra), un radiotelescopio en la Tierra falla. ¿Podría la explosión haber causado el problema?`,
              choices: [
                { t: "No: los eventos están separados como en el espacio, ya que incluso la luz necesita 2 años para realizar el viaje.", ok: true },
                { t: "Sí, si la señal viajó lo suficientemente rápido", why: "Tendría que viajar al doble de la velocidad de la luz. Nada que lleve información puede hacerlo." },
                { t: "Sí: cualquier cosa que suceda antes puede causar cualquier cosa después.", why: "No en relatividad. Algunos observadores incluso verían primero el problema." },
              ],
              explain: r`$s^2 = 1^2 - 2^2 = -3 < 0$: espacial. La falla está fuera del futuro cono de luz de la explosión, y algunos observadores (moviéndose lo suficientemente rápido) medirían que la falla ocurrió **antes** de la explosión. Si existieran señales más rápidas que la luz, los efectos podrían preceder a las causas en algunos fotogramas, razón por la cual los físicos tratan la velocidad de la luz como el límite de la causalidad.`,
            },
            {
              type: 'interactive',
              title: "Voltear el orden",
              body: r`Arrastra el evento violeta. Las líneas ámbar son el cono de luz del evento origen O. Luego cambia la velocidad del observador. Haga que el evento violeta ocurra **después** de O en el marco de la Tierra pero **antes** de O para el observador en movimiento.`,
              widget: {
                kind: 'graph', xmin: -5, xmax: 5, ymin: -3, ymax: 4, grid: 1, equal: true, maxWidth: 520, axes: { xlabel: 'x (ly)', ylabel: "t (año)" },
                params: { x: { min: -4.5, max: 4.5, step: 0.1, value: 1, slider: false }, t: { min: -2.5, max: 3.5, step: 0.1, value: 2.5, slider: false }, b: { min: -0.95, max: 0.95, step: 0.01, value: 0, label: "velocidad del observador", color: 'coral', format: (v) => `${v.toFixed(2)}c` } },
                curves: [{ f: (x) => Math.abs(x), color: 'amber', width: 2.5 }, { f: (x) => -Math.abs(x), color: 'amber', width: 2.5 }, { f: (x, p) => p.b * x, color: 'coral', dash: true }],
                points: [{ x: () => 0, y: () => 0, color: 'ink' }, { x: (p) => p.x, y: (p) => p.t, drag: { x: 'x', y: 't' }, color: 'violet' }],
                readout: (p) => { const s2 = p.t * p.t - p.x * p.x, kind = Math.abs(s2) < 0.05 ? "en el cono de luz" : s2 > 0 ? (p.t > 0 ? "en el futuro de O" : "en el pasado de O") : "en otro lugar (como el espacio)"; const t2 = boost(p.x, p.t, p.b)[1]; return `el evento es **${kind}** · Tierra: ${p.t > 0 ? "después" : p.t < 0 ? "antes" : "mismo tiempo que"} O · observador en movimiento: **${t2 > 0.005 ? "después" : t2 < -0.005 ? "antes" : "mismo tiempo que"}** O`; },
                goal: (p) => p.t > 0 && boost(p.x, p.t, p.b)[1] < 0,
                hint: "Sólo los eventos fuera del cono de luz (|x| > t) pueden cambiar de orden. Luego incline la línea \"ahora\" del observador (discontinua) sobre el evento.",
                solution: { x: 3, t: 1, b: 0.5 },
              },
              explain: r`Sólo funciona para eventos **fuera** del cono de luz. La línea discontinua es el "ahora" del observador hasta O: una vez que se inclina sobre el evento, dicen que ya sucedió. Intenta poner el evento dentro del cono futuro: ninguna velocidad permitida (por debajo de $c$) puede invertirlo.`,
            },
            {
              type: 'numeric',
              title: "El primer eco",
              prompt: r`Una estrella a 10 años luz de distancia explota en el año 2020 (marco de la Tierra). ¿Cuál es el primer año en el que algo en la Tierra podría verse afectado por él?`,
              answer: 2030,
              wrong: [{ v: 2020, why: "Nada viaja más rápido que la luz: las noticias tardan al menos 10 años." }, { v: 2010, why: "Los efectos vienen después de las causas. Suma el tiempo de viaje ligero." }],
              explain: r`**2030**, cuando llega la luz de la explosión. Todo lo que habrá en la Tierra antes de 2030 estará en el "otro lugar" de la explosión, sin verse afectado por ella. Cuando vemos una supernova en una galaxia distante, en realidad ocurrió millones de años antes.`,
            },
            {
              type: 'mcq',
              title: "Fuera de alcance",
              prompt: r`Una estrella a 10 años luz de distancia explotará, medida en nuestro marco, dentro de 5 años. ¿Puede algo de lo que hagamos hoy influir en ello?`,
              choices: [
                { t: r`No: se encuentra fuera de nuestro futuro cono de luz.`, ok: true },
                { t: r`Sí, con un cohete lo suficientemente rápido.`, why: r`Alcanzarlo en 5 años requeriría viajar al doble de la velocidad de la luz.` },
                { t: r`Si, por radio`, why: r`Las ondas de radio viajan a la velocidad de la luz y necesitan 10 años.` },
              ],
              explain: r`El evento está "en otra parte": como un espacio separado de nosotros ahora. Ninguna señal puede conectarnos, y diferentes observadores incluso no se ponen de acuerdo sobre si ocurre antes o después de nuestro "ahora".`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El cono de toda la vida",
              prompt: r`Vives hasta los 90 años. ¿En qué región del espacio-tiempo podrías, en principio, influir alguna vez durante tu vida?`,
              choices: [
                { t: "La unión de los futuros conos de luz de todos los acontecimientos de tu vida.", ok: true },
                { t: "Todo lo que se encuentre a 90 años luz de tu lugar de nacimiento.", why: "Solo se puede llegar a lugares a 90 años luz de distancia mucho después de que usted se haya ido, y solo en momentos posteriores." },
                { t: "Sólo eventos en tu propia línea mundial", why: "Puedes enviar señales: cualquier cosa dentro del cono futuro de algún momento de tu vida es alcanzable." },
              ],
              explain: r`Cada momento de tu vida tiene un cono de luz futuro, y juntos forman la región en la que puedes influir: en constante expansión, pero siempre dentro de un cono inclinado a 45°. La mayor parte del universo, incluido casi todo el "ahora", se encuentra en tu otro lugar.`,
            },
          ],
          recap: [
            "El cono de luz de un evento separa su futuro, su pasado y \"otra parte\".",
            "Sólo pueden conectarse causalmente acontecimientos separados en el tiempo o en la luz.",
            "El orden temporal de los eventos separados en el espacio depende del observador.",
          ],
        },
      ],
    },
    {
      title: "Relatividad en acción",
      summary: "Suma de velocidades y la paradoja de los gemelos.",
      lessons: [
        {
          id: 'velocities',
          title: "Agregar velocidades",
          summary: "Rapidez: la forma oculta en que las velocidades suman",
          icon: 'right',
          steps: [
            {
              type: 'explain',
              title: "No simplemente agregar",
              body: r`Un tren se mueve a una velocidad $v$ y un pasajero lanza una pelota hacia adelante a una velocidad $u$ con respecto al tren. La intuición cotidiana dice que la pelota se mueve en $u + v$ con respecto al suelo. Relatividad dice:
$$w = \frac{u + v}{1 + \dfrac{uv}{c^2}}$$
Para velocidades cotidianas, $\frac{uv}{c^2}$ es pequeño y la fórmula es simplemente $u + v$. Casi a la velocidad de la luz, lo cambia todo.`,
            },
            {
              type: 'numeric',
              title: "Mitad más mitad",
              prompt: r`Una nave espacial que se mueve en $0.5c$ dispara una sonda hacia adelante en $0.5c$ en relación con la nave. ¿A qué velocidad se mueve la sonda en relación con la Tierra, como fracción de $c$?`,
              hint: r`$\frac{u + v}{1 + uv/c^2} = \frac{0.5 + 0.5}{1 + 0.25}$.`,
              answer: 0.8,
              tol: 0.001,
              wrong: [{ v: 1, why: r`Las velocidades no se suman simplemente: $\frac{0.5 + 0.5}{1 + 0.25}$.` }],
              explain: r`$w = \frac{0.5 + 0.5}{1 + 0.5 \times 0.5} = \frac{1}{1.25} = 0.8c$. Dispare otra sonda a $0.5c$ desde esa y obtendrá $\frac{1.3}{1.4} \approx 0.93c$: siempre acercándose, nunca alcanzando, $c$.`,
            },
            {
              type: 'explain',
              title: "Rapidez",
              body: r`Hay una forma oculta de hacer que las velocidades relativistas se sumen de forma sencilla. Defina la **rapidez** $\phi$ de una velocidad $\beta$ por
$$\beta = \tanh\phi$$
(la tangente hiperbólica). Luego las rapidezes simplemente **se suman**: combinar velocidades con rapidezes $\phi_1$ y $\phi_2$ da rapidez $\phi_1 + \phi_2$. Esa es exactamente la fórmula de la suma de velocidades, disfrazada: es la identidad $\tanh(a + b) = \frac{\tanh a + \tanh b}{1 + \tanh a \tanh b}$.`,
            },
            {
              type: 'interactive',
              title: "Aumentos de apilamiento",
              body: r`Cada impulso añade la misma rapidez. Acumule aumentos de $0.5c$ (rapidez $0.549$) uno tras otro y observe cómo la velocidad avanza lentamente hacia $c$ mientras la rapidez crece de manera constante. ¿Cuántos impulsos se necesitan para pasar $0.99c$?`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 6, ymin: 0, ymax: 1.05, grid: false, height: 280, axes: { xlabel: "rapidez", ylabel: "velocidad (c)", xticks: 1, yticks: 0.25 },
                params: { n: { min: 0, max: 10, step: 1, value: 1, label: "aumenta", color: 'violet' } },
                curves: [{ f: (x) => Math.tanh(x), color: 'violet', width: 3 }, { f: () => 0.99, color: 'teal', dash: true }],
                extra: ({ plot, p, s }) => Array.from({ length: p.n + 1 }, (_, k) => s('circle', { cx: plot.X(k * Math.atanh(0.5)), cy: plot.Y(Math.tanh(k * Math.atanh(0.5))), r: k === p.n ? 7 : 4, class: k === p.n ? 'fl-coral' : 'fl-violet' })),
                readout: (p) => `${p.n} boost${p.n === 1 ? '' : 's'} de 0.5c: rapidez ${(p.n * Math.atanh(0.5)).toFixed(3)}, velocidad **${Math.tanh(p.n * Math.atanh(0.5)).toFixed(4)}c**`,
                goal: (p) => p.n === 5,
                hint: "Encuentra el primer número de aumentos donde la velocidad excede 0,99c.",
                solution: { n: 5 },
              },
              explain: r`Cuatro aumentos dan $\tanh(2.197) \approx 0.976c$; el quinto llega a $\tanh(2.747) \approx 0.992c$, el primero por encima de $0.99c$. La rapidez puede crecer sin límite, pero la velocidad a la que corresponde nunca llega a $c$.`,
            },
            {
              type: 'numeric',
              title: "Nueve décimos más nueve décimos",
              prompt: r`Un barco que se mueve en $0.9c$ dispara una sonda hacia adelante en $0.9c$ en relación con el barco. Usando $\frac{u + v}{1 + uv/c^2}$, ¿a qué velocidad se mueve la sonda en relación con la Tierra? (4 decimales, como fracción de $c$.)`,
              answer: 1.8 / 1.81,
              tol: 0.0002,
              wrong: [{ v: 1.8, tol: 0.001, why: r`Esa es una simple suma. Dividir por $1 + 0.9 \times 0.9 = 1.81$.` }],
              explain: r`$\frac{1.8}{1.81} \approx 0.9945c$, no $1.8c$. En rapidez es una simple suma: $\tanh^{-1} 0.9 \approx 1.472$, el doble es $2.944$ y $\tanh 2.944 \approx 0.9945$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un año a 1 g",
              prompt: r`Un cohete que acelera a una velocidad constante de 1 g (según lo siente la tripulación) gana rapidez a un ritmo constante: alrededor de $1.03$ por año de tiempo de la tripulación. Después de un año de trabajo de la tripulación, partiendo del reposo, ¿cuál es su velocidad? (Como fracción de $c$, 2 decimales.)`,
              unit: 'c',
              answer: Math.tanh(1.0327),
              tol: 0.006,
              wrong: [{ v: 1.03, why: "Esa es la rapidez. La velocidad es su tangente hiperbólica, siempre por debajo de 1." }],
              hint: r`$\beta = \tanh(1.03)$.`,
              explain: r`$\tanh(1.03) \approx 0.77c$. Newton diría $1.03c$ (desde $1\,g \times 1$ año $\approx 1.03c$), más rápido que la luz. La rapidez crece exactamente como la velocidad newtoniana, razón por la cual la aceleración constante es tan simple en estas unidades: en el próximo capítulo viajaremos en este cohete hacia las estrellas.`,
            },
          ],
          recap: [
            r`Suma de velocidad relativista: $w = \frac{u + v}{1 + uv/c^2}$.`,
            "A bajas velocidades se reduce a u + v.",
            r`Rapidez $\phi$ con $\beta = \tanh\phi$: las rapidezes simplemente se suman.`,
          ],
        },
        {
          id: 'twins',
          title: "La paradoja de los gemelos",
          summary: "El camino más largo es recto.",
          icon: 'clock',
          steps: [
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Un viaje a una estrella",
              prompt: r`Alice se queda en la Tierra. Su gemelo Bob vuela hacia una estrella a 4 años luz de distancia y regresa. Elige la velocidad de Bob para que envejezca exactamente **6 años** durante el viaje.`,
              widget: {
                kind: 'graph', xmin: -1, xmax: 6, ymin: 0, ymax: 17, grid: 1, gridY: 2, height: 320, maxWidth: 440, axes: { xlabel: 'x (ly)', ylabel: "t (año)", xAt: -1 },
                params: { v: { min: 0.5, max: 0.95, step: 0.05, value: 0.6, label: "La velocidad de Bob", color: 'coral', format: (v) => `${v.toFixed(2)}c` } },
                curves: [
                  { param: { x: () => 0, y: (t) => t, t0: 0, t1: (p) => tripTime(p.v) }, color: 'blue', width: 4 },
                  { param: { x: (t, p) => (t <= tripTime(p.v) / 2 ? p.v * t : p.v * (tripTime(p.v) - t)), y: (t) => t, t0: 0, t1: (p) => tripTime(p.v) }, color: 'coral', width: 4 },
                ],
                extra: ({ plot, s }) => [s('line', { x1: plot.X(STAR), x2: plot.X(STAR), y1: plot.Y(0), y2: plot.Y(17), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }), s('text', { x: plot.X(STAR) + 6, y: plot.Y(16.3), class: 'tick', text: "estrella" })],
                readout: (p) => r`Alice tiene $${tripTime(p.v).toFixed(2)}$ años; Bob envejece $${(tripTime(p.v) / gamma(p.v)).toFixed(2)}$ años`,
                goal: (p) => Math.abs(tripTime(p.v) / gamma(p.v) - 6) < 0.01,
                hint: r`Cada pierna cubre 4 ly. Para el reloj de Bob, cada tramo dura $\sqrt{t^2 - 4^2}$ donde $t = 4/v$. Necesitas 3 años por pierna.`,
                solution: { v: 0.8 },
              },
              explain: r`En $0.8c$, cada tramo tarda 5 años en los relojes de la Tierra, por lo que Alice envejece 10 años. Para Bob, cada pierna tiene un intervalo $\sqrt{5^2 - 4^2} = 3$ años, por lo que tiene 6 años. Cuando se reúnen, Bob es 4 años más joven.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué no simétrico?",
              prompt: r`Desde el punto de vista de Bob, ¿no es Alice quien se aleja y regresa? ¿Por qué Alice no termina más joven?`,
              choices: [
                { t: "Bob cambia de dirección (acelera) en la estrella, por lo que su línea mundial está doblada; Alice es recta y la línea mundial recta tiene el momento más adecuado.", ok: true },
                { t: "Porque la Tierra es más masiva.", why: "La misa no tiene nada que ver aquí. La diferencia es qué gemelo cambia de velocidad." },
                { t: "Es simétrico: acaban teniendo la misma edad.", why: "Los experimentos con relojes atómicos en aviones confirman la asimetría. El reloj de viaje marca menos." },
              ],
              explain: r`Las dos situaciones no son equivalentes: solo Bob cambia entre fotogramas y su línea mundial tiene un giro. En la geometría del espacio-tiempo, el signo menos en el intervalo invierte la regla habitual: entre dos eventos, la línea mundial **recta** tiene el tiempo propio **más largo**, lo opuesto a la geometría ordinaria, donde la línea recta es el camino más corto. El efecto ha sido confirmado con relojes atómicos que han circulado alrededor del mundo (Hafele y Keating, 1971).`,
            },
            {
              type: 'numeric',
              title: "Mensajes de cumpleaños",
              prompt: r`Alice le envía a Bob un mensaje de radio en cada uno de sus cumpleaños. Mientras Bob vuela hacia $0.8c$, los mensajes le llegan estirados por el efecto Doppler: uno cada 3 de sus años. De camino a casa, llegan exprimidos: **3 por año** de su tiempo. Cada etapa le dura 3 años a Bob. ¿Cuántos mensajes recibe de camino a casa?`,
              unit: "mensajes",
              answer: 9,
              wrong: [{ v: 3, why: "Esa es la tasa por año. El partido de vuelta dura 3 de los años de Bob." }, { v: 10, why: "Ese es el total de todo el viaje. Un mensaje llegó al salir." }],
              explain: r`$3 \times 3 = 9$ a la vuelta, más 1 a la salida: **10** mensajes, exactamente los 10 cumpleaños de Alice. Mientras tanto, Alice recibe sólo los 6 de Bob. Las señales luminosas llevan cuentas perfectas y todos coinciden en quién envejeció más.`,
            },
            {
              type: 'numeric',
              title: "Un viaje más largo",
              prompt: r`Bob viaja en $0.6c$ ($\gamma = 1.25$) a una estrella a 10 años luz de distancia y regresa. Alice envejece $\frac{2 \times 10}{0.6} \approx 33.3$ años. ¿Cuántos años menos que Alice tendrá Bob cuando regrese? (1 decimal).`,
              hint: r`El tiempo de Bob es el de Alice dividido por $\gamma$: $\frac{33.3}{1.25}$. Luego réstalo de 33,3.`,
              unit: "años",
              answer: 2 * 10 / 0.6 * (1 - 0.8),
              tol: 0.06,
              explain: r`Bob envejece $\frac{33.3}{1.25} \approx 26.7$ años, por lo que regresa aproximadamente **6,7 años** más joven. El intervalo para cada tramo es $\sqrt{16.7^2 - 10^2} \approx 13.3$ años, dando la misma respuesta por geometría pura.`,
            },
            {
              type: 'numeric',
              title: "Casi la velocidad de la luz",
              prompt: r`Un viajero va a una estrella a 10 años luz de distancia en $0.99c$ y regresa directamente. La Tierra espera $\frac{20}{0.99} \approx 20.2$ años y $\gamma \approx 7.09$. ¿Cuántos años pasan para el viajero? (1 decimal).`,
              unit: "años",
              answer: 20 / 0.99 / (1 / Math.sqrt(1 - 0.99 ** 2)),
              tol: 0.05,
              wrong: [{ v: 20.2, tol: 0.1, why: r`Ese es el tiempo de la Tierra. Dividir por $\gamma$ para el viajero.` }],
              explain: r`$\frac{20.2}{7.09} \approx 2.8$ años para un viaje de ida y vuelta de 20 años luz. El viajero regresa más de 17 años más joven que su gemelo. La asimetría proviene del cambio de rumbo: sólo el viajero cambia de marco.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Muones en un anillo",
              prompt: r`En 1977, el CERN almacenó muones en un anillo de 14 m de diámetro, que giraba al 99,94% de la velocidad de la luz ($\gamma \approx 29.3$). Están constantemente acelerando (girando), con aproximadamente $10^{18}$ g. ¿Qué se midió?`,
              choices: [
                { t: "Vivieron 29,3 veces más que los muones en reposo, exactamente como predice la dilatación del tiempo; la aceleración en sí no tuvo ningún efecto adicional", ok: true },
                { t: "La enorme aceleración los destruyó instantáneamente.", why: "Sobrevivieron muchas vueltas. El campo magnético del anillo los hace girar sin dañarlos." },
                { t: "Envejecían normalmente, porque seguían volviendo al mismo lugar.", why: "Como Bob, un reloj que viaja y regresa marca menos que uno que se queda quieto." },
              ],
              explain: r`Los muones son gemelos que viajan en una pista de carreras: regresan al mismo lugar en cada vuelta, pero envejecen 29 veces más lentamente que los relojes de laboratorio. La **hipótesis del reloj**, de que la velocidad de un reloj depende sólo de su velocidad, no de su aceleración, se mantuvo en aproximadamente el 0,1%. El tiempo adecuado es simplemente la longitud de la línea mundial.`,
            },
          ],
          recap: [
            "El tiempo adecuado del gemelo viajero es la suma de los intervalos a lo largo de su línea mundial.",
            "La línea del mundo doblada de Bob tiene menos tiempo adecuado que la recta de Alice.",
            "En el espacio-tiempo, las líneas del mundo rectas maximizan el tiempo adecuado.",
          ],
        },
      ],
    },
    {
      title: "Viajes y paradojas",
      summary: "Cohetes a las estrellas y escaleras en graneros.",
      lessons: [
        {
          id: 'rocket',
          title: "Cohete a las estrellas",
          summary: "Aceleración constante en toda la galaxia.",
          icon: 'up',
          steps: [
            {
              type: 'explain',
              title: "Una g, para siempre",
              body: r`Imagina un cohete que acelera a un $1\,g$ constante, de modo que la tripulación sienta la gravedad normal de la Tierra, durante la primera mitad del viaje, luego gira y desacelera a $1\,g$ durante la segunda mitad. Su rapidez crece constantemente, por lo que su velocidad se acerca cada vez más a $c$ y la dilatación del tiempo se vuelve enorme.

Para un viaje de distancia $d$, el tiempo de la tripulación es
$$\tau = \frac{2c}{a}\,\cosh^{-1}\!\left(1 + \frac{a d}{2c^2}\right)$$
Con $a = 1\,g$, los números útiles son $\frac{c}{a} \approx 0.97$ años y $\frac{a}{c^2} \approx 1.03$ por año luz.`,
            },
            {
              type: 'interactive',
              title: "¿A dónde puedes ir?",
              body: r`Elige una distancia de destino (el control deslizante es logarítmico). Encuentra un viaje que le lleve a la tripulación exactamente **20 años**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 6.5, ymin: 0, ymax: 32, grid: false, height: 300, axes: { xlabel: "distancia (años luz)", ylabel: "años de tripulación", xticks: 1, yticks: 5, xfmt: (v) => (v < 4 ? `${Math.round(10 ** v)}` : `10${'⁰¹²³⁴⁵⁶⁷⁸⁹'[v]}`) },
                params: { e: { min: 0, max: 6.5, step: 0.01, value: 0.64, label: "distancia", color: 'violet', format: (v) => `${fmtYears(10 ** v)} ly` } },
                curves: [{ f: (x) => rocketTrip(10 ** x).ship, color: 'violet', width: 3 }, { f: () => 20, color: 'teal', dash: true }],
                points: [{ x: (p) => p.e, y: (p) => rocketTrip(10 ** p.e).ship, color: 'coral' }],
                readout: (p) => { const r = rocketTrip(10 ** p.e); return `edades de la tripulación **${r.ship.toFixed(1)} años** · La Tierra espera ${fmtYears(r.earth)} años · velocidad máxima ${r.vmax > 0.99999 ? '0.99999…' : r.vmax.toFixed(5)}c`; },
                goal: (p) => Math.abs(rocketTrip(10 ** p.e).ship - 20) < 0.15,
                hint: "Prueba entre diez mil y cien mil años luz.",
                solution: { e: 4.47 },
              },
              explain: r`Aproximadamente **30.000 años luz**, aproximadamente la distancia al centro de la Vía Láctea, en 20 años de vida de la tripulación, mientras que en la Tierra pasan 30.000 años. El tiempo de tripulación crece sólo como el **logaritmo** de la distancia: cada 4 años adicionales de tiempo de tripulación multiplica la distancia alcanzable por aproximadamente 8.`,
            },
            {
              type: 'numeric',
              title: "La estrella más cercana",
              prompt: r`Alfa Centauri está a 4,37 años luz de distancia. Usando la fórmula con $\frac{c}{a} = 0.97$ año y $\frac{a}{c^2} = 1.03$ por año, ¿cuánto tiempo le toma a la tripulación el viaje de 1 g? (1 decimal).`,
              unit: "años",
              answer: rocketTrip(4.37).ship,
              tol: 0.06,
              wrong: [{ v: rocketTrip(4.37).earth, tol: 0.06, why: "Ese es el tiempo en la Tierra. Utilice la fórmula del tiempo de la tripulación." }, { v: 4.37, tol: 0.05, why: "Eso sería viajar a la velocidad de la luz durante todo el camino, visto desde la Tierra." }],
              hint: r`$\tau = 2 \times 0.97 \times \cosh^{-1}(1 + 1.03 \times 2.185)$ y $\cosh^{-1}(3.25) \approx 1.85$.`,
              explain: r`$\tau \approx 1.94 \times 1.85 \approx 3.6$ años para la tripulación, mientras que la Tierra espera unos 6,0 años. El cohete alcanza su punto máximo en $0.95c$ en el punto medio. Para viajes cortos, la relatividad ahorra sólo un poco de tiempo; para los largos ahorra casi todo.`,
            },
            {
              type: 'mcq',
              title: "La captura",
              prompt: r`Incluso un "cohete de fotones" perfecto, que convierte completamente el combustible en un haz de luz, llegaría al centro galáctico con sólo una **mil millonésima parte** de su masa inicial. ¿Por qué tan poco?`,
              choices: [
                { t: "Cada aumento de rapidez cuesta la misma fracción de la masa restante y el viaje necesita un cambio de rapidez total de aproximadamente 20", ok: true },
                { t: "Porque la energía se pierde en forma de calor.", why: "Un cohete de fotones perfecto no pierde nada con el calor. El costo está integrado en la relatividad y la conservación del impulso." },
                { t: "Porque la masa del cohete crece con la velocidad.", why: "Su masa en reposo se reduce a medida que se utiliza combustible. El problema es cuánto combustible necesita cada impulso." },
              ],
              explain: r`Para un cohete de fotones, la masa final es $e^{-\Delta\phi}$ multiplicada por la masa inicial, donde $\Delta\phi$ es el cambio de rapidez total. Acelerar y luego desacelerar durante 20 años a 1 g necesita $\Delta\phi \approx 20.6$ y $e^{-20.6} \approx 1.1 \times 10^{-9}$. La física permite el viaje; la ingeniería es otra cuestión completamente distinta.`,
            },
            {
              type: 'numeric',
              title: "Dos años a 1 g",
              prompt: r`Un cohete acelera a $1g$ (como lo siente la tripulación) durante **dos** años de tiempo de nave. Su velocidad es entonces $c\tanh\left(\frac{g\tau}{c}\right)$, con $\frac{g\tau}{c} \approx 2.06$. ¿Qué fracción de la velocidad de la luz es esa? (2 decimales.)`,
              answer: Math.tanh(2 * 9.81 * 3.156e7 / 3e8),
              tol: 0.01,
              wrong: [{ v: 1.54, tol: 0.02, why: r`Duplicar el 0,77 alcanzado al cabo de un año rompe el límite de velocidad. En su lugar, duplique la rapidez y luego tome tanh.` }],
              explain: r`$\tanh(2.06) \approx 0.97$. El segundo año añadió sólo el 20% de la velocidad de la luz, frente al 77% del primero, pero la rapidez aumentó el mismo 1,03. En física newtoniana estarías en 2,06c; la relatividad te mantiene por debajo de $c$ por mucho que aceleres.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "A Andrómeda",
              prompt: r`La galaxia de Andrómeda está a 2,5 millones de años luz de distancia. Con 1 g (acelerar, girar, desacelerar), ¿cuántos años le toma el viaje a la tripulación? Utilice $\cosh^{-1} y \approx \ln(2y)$ para $y$ grande. (Año más cercano).`,
              unit: "años",
              answer: rocketTrip(2.5e6).ship,
              tol: 0.6,
              wrong: [{ v: 2.5e6, relTol: 0.01, why: "Ese es aproximadamente el tiempo en la Tierra." }],
              hint: r`$y = 1 + 1.03 \times 1.25 \times 10^6 \approx 1.29 \times 10^6$, entonces $\cosh^{-1} y \approx \ln(2.58 \times 10^6) \approx 14.8$. Entonces $\tau = 1.94 \times 14.8$.`,
              explain: r`$\tau \approx 1.94 \times 14.8 \approx 29$ años. Una vida humana podría llegar a otra galaxia, pero la tripulación regresaría a una Tierra 5 millones de años mayor. La relatividad hace que el universo sea accesible, en un solo sentido.`,
            },
          ],
          recap: [
            "A 1 g constante, la rapidez crece constantemente mientras la velocidad se acerca a c.",
            "El tiempo de tripulación crece sólo logarítmicamente con la distancia: el centro galáctico en unos 20 años.",
            "El costo del combustible crece exponencialmente con el cambio de rapidez.",
          ],
        },
        {
          id: 'ladder',
          title: "La paradoja de la escalera",
          summary: "Simultaneidad al rescate",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "¿Demasiado largo para caber?",
              body: r`Un corredor lleva una escalera de 10 m (su longitud en reposo) hacia un granero de 8 m con puertas en ambos extremos. El granjero planea cerrar ambas puertas al mismo tiempo, atrapando la escalera en el interior.

En el marco del granero, la escalera móvil está contraída, por lo que cabe a una velocidad suficiente. Pero en el marco del corredor, el **granero** se mueve y se contrae, por lo que mide incluso menos de 8 m. ¿Quién tiene razón?`,
            },
            {
              type: 'interactive',
              title: "La vista del granero",
              body: r`El diagrama utiliza el marco del granero (tiempo en metros de recorrido de la luz, por lo que la luz se mueve a 45°). Las paredes del granero son las líneas verticales; la banda sombreada es la escalera que se mueve hacia la derecha. La línea resaltada es el momento en que entra la parte trasera de la escalera. Encuentra la velocidad **más lenta** a la que toda la escalera está dentro del granero en ese momento.`,
              widget: {
                kind: 'graph', xmin: -12, xmax: 16, ymin: -12, ymax: 14, grid: false, equal: true, maxWidth: 480, axes: { xlabel: 'x (m)', ylabel: 'ct (m)', xticks: 4, yticks: 4, xAt: -12 },
                params: { b: { min: 0, max: 0.95, step: 0.01, value: 0.4, label: "velocidad de escalera", color: 'coral', format: (v) => `${v.toFixed(2)}c` } },
                extra: ({ plot, p, s }) => { const L = 10 * Math.sqrt(1 - p.b * p.b), P = (x, t) => `${plot.X(x).toFixed(1)} ${plot.Y(t).toFixed(1)}`; const t0 = -12, t1 = 14; const inside = L <= 8 + 1e-9; return [s('rect', { x: plot.X(0), y: plot.Y(14), width: plot.X(8) - plot.X(0), height: plot.Y(-12) - plot.Y(14), fill: 'var(--surface-2)' }), s('path', { d: `M${P(p.b * t0, t0)}L${P(p.b * t1, t1)}L${P(p.b * t1 + L, t1)}L${P(p.b * t0 + L, t0)}Z`, class: 'fl-coral-soft', stroke: 'var(--coral)', 'stroke-width': 2 }), s('line', { x1: plot.X(0), x2: plot.X(0), y1: plot.Y(-12), y2: plot.Y(14), stroke: 'var(--ink)', 'stroke-width': 3 }), s('line', { x1: plot.X(8), x2: plot.X(8), y1: plot.Y(-12), y2: plot.Y(14), stroke: 'var(--ink)', 'stroke-width': 3 }), s('line', { x1: plot.X(0), x2: plot.X(L), y1: plot.Y(0), y2: plot.Y(0), stroke: inside ? 'var(--success)' : 'var(--error)', 'stroke-width': 6, 'stroke-linecap': 'round' })]; },
                readout: (p) => { const L = 10 * Math.sqrt(1 - p.b * p.b); return `longitud de la escalera en el marco del granero: **${L.toFixed(2)} m** · ${L <= 8 + 1e-9 ? "encaja: ambas puertas se pueden cerrar a la vez" : "demasiado largo para el granero de 8 m"}`; },
                goal: (p) => 10 * Math.sqrt(1 - p.b * p.b) <= 8 + 1e-9 && p.b <= 0.605,
                hint: r`Necesitas $10/\gamma = 8$, entonces $\gamma = 1.25$.`,
                solution: { b: 0.6 },
              },
              explain: r`En $0.6c$, $\gamma = 1.25$ y la escalera mide exactamente $10/1.25 = 8$ m: simplemente encaja, y por un instante ambas puertas se pueden cerrar (y volver a abrir rápidamente) con la escalera dentro.`,
            },
            {
              type: 'numeric',
              title: "La visión del corredor",
              prompt: r`Ahora el corredor se mueve en $0.8c$ ($\gamma = \frac53$). En el marco del corredor, ¿cuánto mide el granero?`,
              hint: r`En el marco del corredor el granero se mueve en $0.8c$, por lo que se contrae: $\frac{8}{\gamma} = 8 \times \frac35$.`,
              unit: 'm',
              answer: 4.8,
              tol: 0.01,
              wrong: [{ v: 6, why: "Esa es la longitud de la escalera en el marco del granero. Contrata el granero en su lugar: 8 ÷ (5/3)." }, { v: 13.3, tol: 0.1, why: "Los objetos en movimiento se acortan, no se alargan." }],
              explain: r`$8 \div \frac53 = 4.8$ m, mientras que la escalera mide 10 m completos. Para el corredor, una escalera de 10 m no cabe en un granero de 4,8 m. Sin embargo, el granjero ve ambas puertas cerradas con la escalera dentro. Ambos no pueden estar equivocados acerca de si la escalera será aplastada...`,
            },
            {
              type: 'mcq',
              title: "Resolviéndolo",
              prompt: r`¿Cómo encajan las dos visiones?`,
              choices: [
                { t: "Las puertas se cierran simultáneamente en el marco del granero, pero no en el de la corredera: la puerta del fondo se cierra y se vuelve a abrir antes de que se cierre la puerta más cercana.", ok: true },
                { t: "El marco del granero es el verdadero, por lo que el corredor está equivocado.", why: "Ningún marco es privilegiado. Las medidas del corredor son igual de válidas." },
                { t: "La escalera realmente se encoge y se queda corta.", why: "La contracción depende del observador: en su propio marco la escalera siempre mide 10 m." },
              ],
              explain: r`"Ambas puertas se cierran al mismo tiempo" es una afirmación sobre la simultaneidad, que es relativa. En el marco del corredor, la puerta principal se cierra (y se vuelve a abrir) mientras la parte trasera de la escalera todavía está afuera; Más tarde, la puerta trasera se cierra detrás de ella una vez que la delantera ya está afuera. Cada observador ve una historia consistente y la escalera nunca es aplastada.`,
            },
            {
              type: 'numeric',
              title: "Espacio de sobra",
              prompt: r`De regreso al marco del granero, el corredor lleva la escalera de 10 m en $0.8c$ ($\gamma = \frac53$). ¿Cuánto mide la escalera, medida en el granero, en metros?`,
              unit: 'm',
              answer: 6,
              tol: 0.01,
              wrong: [{ v: 4.8, tol: 0.01, why: "Ese es el granero tal como lo ve el corredor. Aquí queremos la escalera tal como la ve el granjero." }],
              explain: r`$\frac{10}{5/3} = 6$ m: cabe en el granero de 8 m con 2 m de sobra, mientras que el corredor ve un granero de 4,8 m y una escalera de 10 m. Cada uno ve el objeto del otro contraído, y es exactamente por eso que la paradoja necesita la relatividad de la simultaneidad para resolverse.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Una puerta que permanece cerrada",
              prompt: r`Supongamos que la puerta del fondo es una pared sólida que permanece cerrada. La parte delantera de la escalera la golpea y se detiene. ¿Qué pasa con la parte trasera en ese instante?`,
              choices: [
                { t: "Sigue moviéndose hasta que le llega la noticia de la colisión, que viaja como máximo en c, por lo que la escalera queda aplastada (o se rompe).", ok: true },
                { t: "Se detiene en el mismo instante, ya que la escalera es rígida.", why: "Ningún objeto es perfectamente rígido en relatividad: eso enviaría una señal escalera abajo instantáneamente, más rápido que la luz." },
                { t: "La escalera atraviesa la pared.", why: "La relatividad no permite que los objetos se atraviesen entre sí." },
              ],
              explain: r`La señal de parada viaja a lo largo de la escalera a la velocidad del sonido en el material, mucho más lenta que la luz. Hasta que llega, la parte trasera continúa, por lo que la escalera se comprime. En ambos fotogramas todos coinciden en que acaba aplastado dentro del granero. La relatividad prohíbe los cuerpos perfectamente rígidos.`,
            },
          ],
          recap: [
            "En el marco del granero encaja la escalera contraída; en el marco de la escalera el granero es aún más corto.",
            "La resolución es simultaneidad: las puertas se cierran al mismo tiempo sólo en el marco del granero.",
            "Los objetos perfectamente rígidos no pueden existir, ya que las señales no pueden viajar más rápido que la luz.",
          ],
        },
      ],
    },
  ],
};
