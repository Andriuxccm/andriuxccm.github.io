import { fix } from '../lib/svg.js';

const r = String.raw;
const gamma = (b) => 1 / Math.sqrt(1 - b * b);
// live readouts keep a fixed 3 decimals, so they never change length (DESIGN.md, Live numbers)
const f3 = (v) => fix(v, 3);

const addV = (v, w) => (v + w) / (1 + v * w);
// 400 stars scattered evenly over the sky: [cos θ, φ], with θ measured from the ship's direction of travel
const STARS = (() => { let a = 2024; const u = () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }; return Array.from({ length: 400 }, () => [2 * u() - 1, 2 * Math.PI * u()]); })();
const aberrate = (c, b) => (c + b) / (1 + b * c); // cos of the angle a star appears at, seen from a ship moving at βc
const dopplerAt = (c2, b) => 1 / (gamma(b) * (1 - b * c2)); // frequency factor for light arriving from apparent angle θ'

export default {
  id: 'relativity',
  subject: 'physics',
  title: "Relatividad especial",
  level: "Avanzado",
  cover: 'relativity',
  tagline: "El límite de velocidad de la luz, los relojes que se ralentizan, las reglas que se encogen, los arcos estelares y E = mc².",
  description: r`Siga el razonamiento de Einstein desde un hecho extraño (todos miden la misma velocidad de la luz) hasta sus sorprendentes consecuencias: los relojes en movimiento funcionan lento, los objetos en movimiento se encogen, "al mismo tiempo" depende de quién pregunta, y la masa es una forma de energía. Luego vuela a través de un campo estelar a una velocidad cercana a la de la luz y sigue los protones alrededor del Gran Colisionador de Hadrones.`,
  prereq: "Movimiento, y Energía",
  chapters: [
    {
      title: "Luz y tiempo",
      summary: "Una velocidad constante de la luz lo cambia todo.",
      lessons: [
        {
          id: 'speed-limit',
          title: "La velocidad de la luz",
          summary: "Lo mismo para todos",
          icon: 'bolt',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Tirar en un tren",
              prompt: "Estás en un tren que se mueve a 30 m/s y lanzas una pelota hacia adelante a 10 m/s (con respecto a ti). ¿A qué velocidad se mueve la pelota con respecto al suelo?",
              unit: 'm/s',
              answer: 40,
              wrong: [{ v: 20, why: "Ambas velocidades apuntan hacia adelante, por lo que se suman." }, { v: 10, why: "Esa es su velocidad en relación contigo. El tren también está en marcha." }],
              explain: r`Suma de velocidades: $30 + 10 = 40$ m/s. Esa es una experiencia cotidiana y funciona perfectamente a velocidades cotidianas.`,
            },
            {
              type: 'explain',
              title: "Los dos postulados de Einstein (1905)",
              body: r`1. Las leyes de la física son las mismas para todos los que se mueven a velocidad constante. Ningún experimento puede decir si te estás moviendo "realmente".
2. La velocidad de la luz en el vacío, $c$, es la misma para todos esos observadores.

Ambos suenan inofensivos. Pero juntos obligan al espacio y al tiempo a comportarse de maneras extrañas. Si todos deben estar de acuerdo sobre la velocidad de la luz, deben **no estar de acuerdo** sobre las distancias y duraciones.`,
            },
            {
              type: 'mcq',
              title: "Faros",
              prompt: "Ahora el tren avanza a la mitad de la velocidad de la luz y enciende las luces. ¿A qué velocidad viaja la luz, medida por alguien en el suelo?",
              choices: [
                { t: "Exactamente c, la velocidad normal de la luz.", ok: true },
                { t: '1.5c', why: "Eso es lo que predeciría la suma de velocidades, pero los experimentos demuestran que está mal. La luz es especial." },
                { t: '0.5c', why: "La luz no pierde velocidad. Todos lo miden moviéndose exactamente a c." },
              ],
              explain: r`Cada observador mide la luz exactamente a $c \approx 3 \times 10^8$ m/s, sin importar cuán rápido se muevan él o la fuente. En 1887, Michelson y Morley buscaron cambios en la velocidad de la luz cuando la Tierra se mueve alrededor del Sol y no encontraron ninguno.`,
            },
            {
              type: 'mcq',
              title: "El límite de velocidad",
              body: r`A altas velocidades, las velocidades no se suman simplemente. En cambio, se combinan así:
$$u = \frac{v + w}{1 + vw/c^2}$$`,
              prompt: "Una nave espacial que se mueve a 0,8c dispara una sonda hacia adelante a 0,8c (en relación con la nave). ¿A qué velocidad se mueve la sonda, medida desde la Tierra?",
              choices: [
                { t: "Alrededor de 0,98c", ok: true },
                { t: '1.6c', why: r`Esa es una simple suma. La suma relativista da $\frac{1.6}{1 + 0.64}$.` },
                { t: "exactamente c", why: r`Cerca, pero $\frac{1.6c}{1.64} \approx 0.976c$, todavía por debajo de $c$.` },
              ],
              explain: r`$u = \frac{0.8 + 0.8}{1 + 0.64}c = \frac{1.6}{1.64}c \approx 0.976c$. Independientemente de cómo combine velocidades por debajo de $c$, el resultado permanece por debajo de $c$. A velocidades cotidianas, $vw/c^2$ es pequeño, por lo que la suma normal funciona bien.`,
            },
            {
              type: 'interactive',
              title: "Apunta la sonda",
              body: r`Una nave se mueve a $0.5c$ con respecto a la Tierra y dispara una sonda hacia adelante. Elige la velocidad de la sonda en relación con la nave para que la Tierra la mida exactamente en $0.9c$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 1.05, grid: false, height: 280, axes: { xlabel: "velocidad de la sonda relativa al barco (c)", ylabel: "velocidad vista desde la Tierra (c)", xticks: 0.25, yticks: 0.25 },
                params: { w: { min: 0, max: 1, step: 0.001, value: 0.4, label: "velocidad de la sonda", color: 'coral', format: (v) => `${v.toFixed(3)}c` } },
                curves: [{ f: (x) => Math.min(1.05, 0.5 + x), color: 'muted', dash: true }, { f: (x) => addV(0.5, x), color: 'violet', width: 3 }, { f: () => 0.9, color: 'teal', dash: true }],
                points: [{ x: (p) => p.w, y: (p) => addV(0.5, p.w), color: 'coral' }],
                readout: (p) => `La Tierra mide **${addV(0.5, p.w).toFixed(3)}c** (una simple suma daría ${(0.5 + p.w).toFixed(3)}c)`,
                goal: (p) => Math.abs(addV(0.5, p.w) - 0.9) < 0.002,
                hint: "La suma simple dice 0,4c, pero la curva relativista se dobla por debajo de la línea discontinua. Ve más alto.",
                solution: { w: 0.727 },
              },
              explain: r`Se necesita $w \approx 0.727c$, no $0.4c$: resolver $\frac{0.5 + w}{1 + 0.5w} = 0.9$ da $w = \frac{0.4}{0.55}$. Observa que la curva violeta alcanza exactamente $c$ cuando $w = c$: la luz disparada desde la nave todavía se mueve en $c$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "De frente",
              prompt: r`Dos naves se acercan, cada una moviéndose a $0.6c$ con respecto a la Tierra. ¿A qué velocidad ve un barco acercarse al otro? (Como fracción de $c$, 3 decimales.)`,
              hint: r`En el marco de una nave, la Tierra se acerca a ella en $0.6c$ y la otra nave se mueve en $0.6c$ con respecto a la Tierra. Combinar con $\frac{v + w}{1 + vw/c^2}$.`,
              unit: 'c',
              answer: 1.2 / 1.36,
              tol: 0.002,
              wrong: [{ v: 1.2, why: r`Más rápido que la luz no es posible. Utilice $\frac{v + w}{1 + vw/c^2}$.` }, { v: 0.6, why: "Esa es la velocidad de cada nave en relación con la Tierra." }],
              explain: r`$\frac{0.6 + 0.6}{1 + 0.36} = \frac{1.2}{1.36} \approx 0.882c$. La Tierra ve que la brecha entre ellos se cierra en $1.2c$, lo cual está permitido: ningún objeto se mueve más rápido que la luz. Pero cada barco mide al otro por debajo de $c$.`,
            },
          ],
          recap: [
            "Todos miden la misma velocidad de la luz, c ≈ 3 × 10⁸ m/s.",
            "Las leyes de la física son las mismas para todos los observadores que se mueven a velocidad constante.",
            "Las velocidades se combinan de modo que nada con masa alcance c.",
          ],
        },
        {
          id: 'time-dilation',
          title: "Dilatación del tiempo",
          summary: "El reloj de luz",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "El reloj de luz",
              body: r`Un **reloj de luz** hace tictac cada vez que un pulso de luz rebota entre dos espejos. Este reloj viaja en un tren rápido. Desde el suelo, observe la trayectoria del pulso. Aumenta la velocidad del tren $\beta = v/c$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 8, ymin: -0.4, ymax: 1.6, grid: false, axes: false, height: 260,
                animate: { param: 't', speed: 1, autoplay: true },
                params: { b: { min: 0, max: 0.95, step: 0.05, value: 0.6, label: r`$\beta$`, color: 'coral', format: (v) => `${v.toFixed(2)}c` } },
                extra: ({ plot, p, s }) => {
                  const c = 1.2, L = 1; // units per second
                  const vy = c * Math.sqrt(1 - p.b * p.b);
                  const half = L / vy; // time per one-way trip (ground frame)
                  const period = 8 / Math.max(p.b * c, 0.4); // wrap-around time
                  const t = p.t % period;
                  const xc = 0.5 + ((p.b * c * t) % 7);
                  const leg = Math.floor(t / half);
                  const frac = (t % half) / half;
                  const yPulse = leg % 2 === 0 ? frac * L : L - frac * L;
                  const els = [];
                  // trail of the zig-zag path
                  const pts = [];
                  for (let k = 0; k <= leg; k++) {
                    const tk = Math.min(t, k * half);
                    pts.push([xc - p.b * c * (t - tk), k % 2 === 0 ? 0 : L]);
                  }
                  pts.push([xc, yPulse]);
                  els.push(s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x)} ${plot.Y(y)}`).join(''), fill: 'none', stroke: 'var(--amber)', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }));
                  els.push(s('rect', { x: plot.X(xc - 0.35), y: plot.Y(L + 0.12), width: plot.X(0.7) - plot.X(0), height: 6, class: 'fl-ink' }));
                  els.push(s('rect', { x: plot.X(xc - 0.35), y: plot.Y(-0.02), width: plot.X(0.7) - plot.X(0), height: 6, class: 'fl-ink' }));
                  els.push(s('circle', { cx: plot.X(xc), cy: plot.Y(yPulse), r: 7, class: 'fl-amber' }));
                  els.push(s('line', { x1: plot.X(0), x2: plot.X(8), y1: plot.Y(-0.25), y2: plot.Y(-0.25), stroke: 'var(--ink-3)', 'stroke-width': 2 }));
                  return els;
                },
                readout: (p) => r`Desde tierra, cada tic tarda $\gamma = ${f3(gamma(p.b))}$ veces más que en el tren`,
              },
              after: r`En el tren, la luz sube y baja. Desde el suelo, recorre un camino **diagonal** más largo, pero a la **misma velocidad** $c$. Por lo tanto, visto desde el suelo, cada tictac tarda más: el reloj en movimiento va lento.`,
            },
            {
              type: 'explain',
              title: "La fórmula de la dilatación del tiempo.",
              body: r`Deje que un tic tome el tiempo $t_0$ en el tren, de modo que los espejos estén separados $ct_0/2$. Desde el suelo, la garrapata toma $t$ y el tren se mueve $vt$ durante el mismo. Pitágoras en el camino diagonal da
$$(ct)^2 = (ct_0)^2 + (vt)^2 \quad\Rightarrow\quad t = \frac{t_0}{\sqrt{1 - v^2/c^2}} = \gamma\, t_0$$
El **factor de Lorentz** $\gamma = \frac{1}{\sqrt{1 - v^2/c^2}}$ es siempre al menos 1. Es muy pequeño por encima de 1 a velocidades cotidianas y se dispara hacia el infinito como $v \to c$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 8, grid: 0.1, gridY: 1, height: 260, axes: { xlabel: 'v / c', ylabel: 'γ' },
                curves: [{ f: (b) => (b < 0.995 ? gamma(b) : NaN), color: 'coral', from: () => 0, to: () => 0.993 }],
              },
            },
            {
              type: 'numeric',
              title: "Calcular γ",
              prompt: r`¿Qué es $\gamma$ para una velocidad de $0.6c$?`,
              hint: r`$\gamma = \frac{1}{\sqrt{1 - v^2/c^2}} = \frac{1}{\sqrt{1 - 0.36}}$.`,
              answer: 1.25,
              wrong: [{ v: 0.8, why: r`Ese es $\sqrt{1 - 0.36}$. Luego toma 1 dividido por él.` }, { v: 1.6, why: r`$\gamma = \frac{1}{\sqrt{1 - 0.6^2}} = \frac{1}{0.8}$.` }],
              explain: r`$\gamma = \frac{1}{\sqrt{1 - 0.36}} = \frac{1}{0.8} = 1.25$. Un reloj que se mueve en $0.6c$ avanza 1,25 veces más lento.`,
            },
            {
              type: 'numeric',
              title: "Viaje espacial",
              prompt: r`Un astronauta viaja a $0.6c$ durante lo que la Tierra mide como 10 años. ¿Cuánto envejece el astronauta durante el viaje?`,
              hint: r`El reloj del astronauta en movimiento se retrasa $\gamma = 1.25$ (la diapositiva anterior): $\frac{10}{1.25}$.`,
              unit: "años",
              answer: 8,
              wrong: [{ v: 12.5, why: r`El reloj **en movimiento** (el astronauta) corre lento, por lo que envejecen *menos*: $10 / 1.25$.` }, { v: 10, why: r`Dilatación del tiempo: el reloj del astronauta se retrasa un $\gamma = 1.25$.` }],
              explain: r`$t_0 = t / \gamma = 10 / 1.25 = 8$ años. Cuando el astronauta regresa, son 2 años más jóvenes que un gemelo que se quedó en casa. Esta es la famosa **paradoja de los gemelos**, y realmente sucede (a escala diminuta, se ha medido con relojes atómicos en aviones).`,
            },
            {
              type: 'numeric',
              title: "Relojes gps",
              prompt: r`Los satélites GPS se mueven a unos 3,9 km/s. Sus relojes se retrasan una fracción de aproximadamente $\frac{v^2}{2c^2}$. ¿Cuántos microsegundos pierden por día por este efecto? (1 decimal).`,
              hint: r`$\frac{v}{c} = \frac{3900}{3 \times 10^8}$. Cuadrelo y divídalo a la mitad, luego multiplíquelo por los segundos de un día (86,400).`,
              unit: 'µs',
              answer: (3.9e3) ** 2 / (2 * 9e16) * 86400 * 1e6,
              tol: 0.1,
              explain: r`$\frac{(3900)^2}{2 \times 9 \times 10^{16}} \times 86{,}400 \approx 7.3$ µs por día. (Una gravedad más débil allí arriba les hace correr más rápido unos 45 µs, por lo que en general ganan unos 38 µs por día, lo que el sistema corrige).`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Muones",
              body: r`Los rayos cósmicos crean partículas llamadas muones a unos 15 kilómetros de altura en la atmósfera. Un muón en reposo vive sólo unos 2,2 microsegundos de media, tiempo suficiente para viajar sólo 660 m incluso a una velocidad cercana a la de la luz.`,
              prompt: "Sin embargo, una gran cantidad de muones llegan a la Tierra. ¿Cómo?",
              choices: [
                { t: "Moviéndose a aproximadamente 0,999c, sus relojes internos funcionan unas 20 veces más lento.", ok: true },
                { t: "Viajan más rápido que la luz", why: "Nada con masa puede viajar más rápido que la luz." },
                { t: "Se crean cerca del suelo.", why: "La mayoría se crean a unos 15 kilómetros de altura, en lo alto de la atmósfera." },
              ],
              explain: r`En $0.999c$, $\gamma \approx 22$, desde nuestro punto de vista su vida útil de 2,2 μs se extiende a aproximadamente 50 μs, tiempo suficiente para recorrer 15 km. Los detectores de muones confirman la dilatación del tiempo todos los días. Los satélites GPS también corrigen la relatividad: sin ella, las posiciones se desplazarían unos 10 km por día.`,
            },
          ],
          recap: [
            r`Dilatación del tiempo: $t = \gamma t_0$, donde $\gamma = 1/\sqrt{1 - v^2/c^2}$.`,
            "El reloj de luz muestra por qué: la misma velocidad de la luz a lo largo de un camino más largo significa un tic-tac más largo.",
            "Confirmado por muones, relojes atómicos de aviones y GPS.",
          ],
        },
      ],
    },
    {
      title: "Espacio, Simultaneidad y Energía",
      summary: "Longitudes cada vez más reducidas, relativas “ahora”, y E = mc².",
      lessons: [
        {
          id: 'length-contraction',
          title: "Contracción de la longitud",
          summary: "Contracción de longitud",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              title: "Contracción de longitud",
              body: r`Un objeto que se mueve con rapidez $v$ es más corto en su dirección de movimiento, por el factor de Lorentz:
$$L = \frac{L_0}{\gamma}$$
donde $L_0$ es su longitud medida en reposo (su **longitud adecuada**). Sólo se reduce la longitud a lo largo de la dirección del movimiento. Los anchos y las alturas siguen siendo los mismos.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 3, grid: false, axes: false, height: 200,
                params: { b: { min: 0, max: 0.99, step: 0.01, value: 0.8, label: r`$\beta$`, color: 'coral', format: (v) => `${v.toFixed(2)}c` } },
                extra: ({ plot, p, s }) => {
                  const L = 8 / gamma(p.b);
                  return [
                    s('rect', { x: plot.X(1), y: plot.Y(2.6), width: plot.X(8) - plot.X(0), height: plot.Y(0) - plot.Y(0.8), rx: 10, fill: 'none', stroke: 'var(--ink-3)', 'stroke-dasharray': '6 5', 'stroke-width': 2 }),
                    s('rect', { x: plot.X(1), y: plot.Y(1.4), width: plot.X(L) - plot.X(0), height: plot.Y(0) - plot.Y(0.8), rx: 10, class: 'fl-coral', opacity: 0.8 }),
                    s('text', { x: plot.X(1), y: plot.Y(2.75), class: 'tick', text: "en reposo" }),
                    s('text', { x: plot.X(1), y: plot.Y(0.35), class: 'tick', text: "moviéndose" }),
                  ];
                },
                readout: (p) => r`longitud $= \dfrac{L_0}{${f3(gamma(p.b))}} = ${f3(1 / gamma(p.b))}\,L_0$`,
              },
            },
            {
              type: 'mcq',
              title: "La visión del muón",
              body: r`Desde el punto de vista del muón, está en reposo y vive sólo 2,2 μs. Sin embargo, todavía llega al suelo.`,
              prompt: "¿Cómo explica el muón el viaje?",
              choices: [
                { t: "Desde su punto de vista, la atmósfera se mueve y está aplastada hasta aproximadamente 1/22 de su espesor.", ok: true },
                { t: "Desde su punto de vista, vive más tiempo.", why: "En su propio marco, su reloj funciona normalmente: 2,2 μs. Algo más debe cambiar." },
                { t: "no puede explicarlo", why: "Ambas opiniones deben coincidir en que el muón llega al suelo. En el marco del muón, la distancia se reduce." },
              ],
              explain: r`En el marco del muón, la atmósfera pasa rápidamente en $0.999c$, y las longitudes en movimiento se **contraen** en $\gamma$. Quince kilómetros de aire se convierten en menos de 700 m, lo suficientemente cortos como para cruzarlos en 2,2 μs. Ambos puntos de vista coinciden en lo que sucede.`,
            },
            {
              type: 'numeric',
              title: "Nave espacial en movimiento",
              prompt: r`Una nave espacial en reposo mide 100 m de largo. ¿Cuánto mide cuando pasa por la Tierra en $0.8c$?`,
              hint: r`En $0.8c$, $\gamma = \frac{1}{\sqrt{1 - 0.64}} = \frac{5}{3}$. Entonces $L = \frac{100}{\gamma}$.`,
              unit: 'm',
              answer: 60,
              wrong: [{ v: 166.7, tol: 0.5, why: r`Los objetos en movimiento se vuelven **más cortos**: $100 / \gamma$, con $\gamma = \frac{1}{0.6}$.` }, { v: 80, why: r`$\gamma$ en $0.8c$ es $\frac{1}{\sqrt{1 - 0.64}} = \frac{1}{0.6}$.` }],
              explain: r`$\gamma = \frac{1}{\sqrt{1 - 0.64}} = \frac{1}{0.6} \approx 1.667$, entonces $L = 100 \times 0.6 = 60$ m.`,
            },
            {
              type: 'interactive',
              title: "La mitad de la longitud",
              body: r`¿A qué velocidad debe pasar la nave espacial de 100 m cerca de la Tierra para medir sólo **50 m**?`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 105, grid: false, height: 260, axes: { xlabel: "velocidad (c)", ylabel: "longitud medida (m)", xticks: 0.25, yticks: 25 },
                params: { b: { min: 0, max: 0.99, step: 0.001, value: 0.5, label: "velocidad", color: 'coral', format: (v) => `${v.toFixed(3)}c` } },
                curves: [{ f: (x) => (x < 1 ? 100 * Math.sqrt(1 - x * x) : 0), color: 'violet', width: 3, n: 300 }, { f: () => 50, color: 'teal', dash: true }],
                points: [{ x: (p) => p.b, y: (p) => 100 / gamma(p.b), color: 'coral' }],
                readout: (p) => `en ${p.b.toFixed(3)}c: $\\gamma = ${gamma(p.b).toFixed(3)}$, longitud **${(100 / gamma(p.b)).toFixed(1)} m**`,
                goal: (p) => Math.abs(100 / gamma(p.b) - 50) < 0.3,
                hint: r`Necesitas $\gamma = 2$, entonces $\sqrt{1 - \beta^2} = \frac12$.`,
                solution: { b: 0.866 },
              },
              explain: r`Reducir a la mitad la longitud necesita $\gamma = 2$: $\sqrt{1 - \beta^2} = \frac12$, entonces $\beta = \frac{\sqrt3}{2} \approx 0.866$. La curva es un cuarto de círculo: $L/L_0 = \sqrt{1 - \beta^2}$. La contracción es pequeña hasta aproximadamente $0.5c$ (13%), luego cae en picado.`,
            },
            {
              type: 'numeric',
              title: "La galaxia de un rayo cósmico",
              prompt: r`Los protones de rayos cósmicos más energéticos tienen $\gamma \approx 10^{10}$. La Vía Láctea tiene unos 100.000 años luz de diámetro. En el propio marco del protón, ¿cuánto tiempo tarda en cruzar la galaxia? (En minutos).`,
              unit: "minutos",
              answer: (100000 * 365.25 * 24 * 60) / 1e10,
              relTol: 0.03,
              wrong: [{ v: 100000 * 365.25 * 24 * 60, relTol: 0.03, why: r`Esa es la visión de la Tierra. En la estructura del protón, la galaxia se contrae mediante $\gamma = 10^{10}$.` }],
              hint: r`En el marco de la Tierra, el viaje dura 100.000 años. Divide por $\gamma$ y convierta a minutos.`,
              explain: r`$\frac{100{,}000 \text{ años}}{10^{10}} = 10^{-5}$ años $\approx 5.3$ minutos. Para el protón, la galaxia está aplastada en un disco de sólo cinco minutos luz de diámetro. La vista de la Tierra (dilatación del tiempo) y la del protón (contracción de longitud) dan los mismos 5,3 minutos en su reloj.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Quién tiene razón?",
              prompt: "El astronauta de esa nave mide 100 m de largo y la Tierra mide 60 m. ¿Quién tiene razón?",
              choices: [
                { t: "Ambos: la longitud depende del movimiento del observador.", ok: true },
                { t: "El astronauta, porque están midiendo la longitud real.", why: "Ninguno de los cuadros es especial. 100 m es la longitud de la nave en su propia estructura, llamada longitud \"adecuada\", pero los 60 m de la Tierra son igualmente válidos." },
                { t: "tierra", why: "La estructura de la Tierra tampoco es especial. Para el astronauta, los gobernantes de la Tierra son los que parecen contraídos." },
              ],
              explain: r`Las duraciones, al igual que las duraciones, dependen del observador. No existe una única longitud "verdadera", como tampoco existe una única velocidad "verdadera". La **longitud adecuada** (medida en el marco de reposo del objeto) es simplemente la más larga.`,
            },
          ],
          recap: [
            r`Los objetos en movimiento se contraen según su dirección de movimiento: $L = L_0/\gamma$.`,
            "La dilatación del tiempo en un cuadro es una contracción de la longitud en otro, y ambos coinciden en lo que sucede.",
            "Ninguno de los fotogramas es “correcto”: la duración y el tiempo dependen del observador.",
          ],
        },
        {
          id: 'simultaneity',
          title: "¿Qué es el “ahora”?",
          summary: "La relatividad de la simultaneidad.",
          icon: 'question',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Rayos",
              body: r`Un tren acelera por una vía. Un rayo cae en ambos extremos del tren. Ana se encuentra en la plataforma, exactamente a mitad de camino entre los golpes, y la luz de ambos flashes la alcanza al mismo tiempo. Entonces, para ella, las huelgas fueron simultáneas.

Ben se sienta en el medio del tren, que avanza hacia el frente.`,
              prompt: "¿Qué destello llega primero a Ben?",
              hint: "Mientras la luz viaja, el tren lleva a Ben hacia adelante: hacia el frente y alejándose del trasero. ¿Qué flash tiene que recorrer menos distancia para alcanzarlo?",
              choices: [
                { t: "El destello desde el frente del tren.", ok: true },
                { t: "El flash desde atrás", why: "Ben se está moviendo hacia el flash frontal y alejándose del trasero, por lo que la luz frontal lo alcanza antes." },
                { t: "ambos a la vez", why: "Ben se mueve mientras la luz viaja, por lo que los dos destellos recorren distancias diferentes para alcanzarlo." },
              ],
              explain: r`Ben cabalga hacia el flash delantero, para que lo alcance primero. Pero Ben está en el medio del tren, y en su marco la luz se mueve a $c$ en ambas direcciones. Así que concluye que el ataque frontal **ocurrió primero**.`,
            },
            { /*anim:relativity*/
              type: 'explain',
              kicker: "Explora",
              title: "Dos destellos, dos pasajeros",
              body: r`Visto desde el andén: un rayo cae en ambos extremos del tren al mismo tiempo, justo cuando {blue:Ben} (en el medio del tren, moviéndose hacia la derecha a la mitad de la velocidad de la luz) pasa a {coral:Ana} (parado en el andén). Los {amber:flashes} se extienden desde donde cada golpe golpea el suelo, a la velocidad de la luz.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.6, xmax: 2.6, ymin: -0.75, ymax: 0.85, grid: false, axes: false, maxWidth: 620,
                animate: { param: 't', speed: 0.45, max: 2.6, autoplay: true },
                extra: ({ plot, p, s }) => {
                  // units: half the train's length (as seen from the platform) is 1, light speed is 1, the train moves at 0.5
                  const t = Math.max(0, p.t - 0.25), bx = 0.5 * t, els = [];
                  const T = (x, y, text, col) => s('text', { x: plot.X(x), y: plot.Y(y), 'text-anchor': 'middle', class: 'halo-text', style: `font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));font-weight:700;fill:var(--${col})`, text });
                  els.push(s('line', { x1: plot.X(-1.6), x2: plot.X(2.6), y1: plot.Y(-0.35), y2: plot.Y(-0.35), stroke: 'var(--ink-2)', 'stroke-width': 2.5 }));
                  els.push(s('rect', { x: plot.X(bx - 1), y: plot.Y(0.3), width: plot.X(2) - plot.X(0), height: plot.Y(-0.3) - plot.Y(0.3), rx: 8, class: 'fl-surface', stroke: 'var(--ink-3)', 'stroke-width': 2 }));
                  // scorch marks where the bolts hit the ground
                  for (const x of [-1, 1]) els.push(s('path', { d: `M${plot.X(x) - 7} ${plot.Y(-0.35)}l7 -9l7 9`, fill: 'none', stroke: 'var(--amber)', 'stroke-width': 2.5 }));
                  if (p.t < 0.45) for (const x of [-1, 1]) els.push(s('path', { d: `M${plot.X(x) + 6} ${plot.Y(0.85)}L${plot.X(x) - 4} ${plot.Y(0.3)}L${plot.X(x) + 5} ${plot.Y(0.3)}L${plot.X(x) - 5} ${plot.Y(-0.3)}`, fill: 'none', stroke: 'var(--amber)', 'stroke-width': 3 }));
                  // the flashes, as dots of light travelling left and right from each strike
                  for (const x0 of [-1, 1]) for (const dir of [-1, 1]) {
                    const x = x0 + dir * t;
                    if (t > 0 && x > -1.6 && x < 2.6) els.push(s('circle', { cx: plot.X(x), cy: plot.Y(0), r: 6, class: 'fl-amber' }));
                  }
                  // Ana at 0 sees both at t = 1; Ben meets the front flash at t = 2/3 and the back one at t = 2
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(-0.5), r: 9, class: 'fl-coral' }));
                  els.push(T(0, -0.7, "ana", 'coral'));
                  els.push(s('circle', { cx: plot.X(bx), cy: plot.Y(0), r: 9, class: 'fl-blue' }));
                  els.push(T(bx, 0.42, "ben", 'blue'));
                  return els;
                },
                readout: (p) => { const t = Math.max(0, p.t - 0.25), seen = (a, b) => (t >= a ? `{${b}:lo vi}` : "esperando"); return `Ben: flash frontal ${seen(2 / 3, 'blue')}, flash trasero ${seen(2, 'blue')} · Ana: ambos ${t >= 1 ? "{coral:llegar juntos}" : "en camino"}`; },
              },
              after: r`Ana recibe ambos destellos a la vez y, estando a medio camino entre las marcas de quemaduras, concluye con razón que los ataques fueron simultáneos. Ben cabalga hacia el flash frontal y se aleja del trasero, por lo que el flash frontal lo alcanza primero. En su propio marco, está en reposo en el medio del tren, y la luz viaja a la misma velocidad en ambos sentidos, por lo que concluye, con la misma razón, que el golpe frontal ocurrió **primero**. Ninguno de los dos se equivoca: "al mismo tiempo" depende de quién pregunte.`,
            },
            {
              type: 'explain',
              title: "No hay un “ahora” universal",
              body: r`Ana dice que los ataques fueron simultáneos. Ben dice que el del frente fue primero. **Ambos tienen razón** en sus propios marcos. Dos eventos que son simultáneos para un observador generalmente no lo son para otro observador que se mueve con respecto a ellos.

Esta **relatividad de la simultaneidad** es la clave de todas las "paradojas" de la relatividad. Es por eso que la dilatación del tiempo y la contracción de la longitud no se contradicen.`,
            },
            {
              type: 'mcq',
              title: "Causa y efecto",
              prompt: "Si los observadores pueden no estar de acuerdo sobre el orden de los acontecimientos, ¿podría alguien ver que ocurre un efecto antes que su causa?",
              choices: [
                { t: "No: sólo los eventos que están demasiado separados para que la luz se conecte pueden intercambiar el orden", ok: true },
                { t: "Sí, para observadores lo suficientemente rápidos", why: "Si una señal (a la velocidad de la luz o por debajo de ella) puede viajar de un evento a otro, todos los observadores acuerdan su orden." },
              ],
              explain: r`El orden sólo puede invertirse en acontecimientos tan alejados que ni siquiera la luz podría viajar de uno a otro en el tiempo. Esos eventos no pueden influirse entre sí. Por eso las causas siempre preceden a los efectos, para todos. Por eso también nada puede viajar más rápido que la luz: si pudiera, los efectos podrían preceder a las causas.`,
            },
            {
              type: 'interactive',
              title: "Inclinando “ahora”",
              body: r`El evento A ocurre en $x = 0$, $t = 0$; evento B en $x = 2$ segundos luz, $t = 1$ s (marco de la Tierra). Para un observador que se mueve a una velocidad $\beta$, la línea de eventos que suceden "ahora", al mismo tiempo que A, se inclina con la pendiente $\beta$ (discontinua). Encuentra la velocidad para la cual A y B son **simultáneos**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1, xmax: 3.5, ymin: -1, ymax: 2.5, grid: 1, height: 340, axes: { xlabel: "x (segundos luz)", ylabel: 't (s)' },
                params: { b: { min: 0, max: 0.9, step: 0.01, value: 0.2, label: "velocidad del observador", color: 'coral', format: (v) => `${v.toFixed(2)}c` } },
                curves: [{ f: (x, p) => p.b * x, color: 'coral', dash: true }, { f: (x, p) => x / p.b, from: 0, to: (p) => Math.min(3.5, 2.5 * p.b), color: 'coral', width: 3 }, { f: (x) => x, from: 0, to: 2.5, color: 'amber', dash: true }],
                points: [{ x: () => 0, y: () => 0, color: 'blue' }, { x: () => 2, y: () => 1, color: 'violet' }],
                extra: ({ plot, s }) => [s('text', { x: plot.X(0) - 14, y: plot.Y(0) - 10, class: 'lbl', style: 'font-size:max(calc(16px * var(--fs, 1)), var(--fmin, 0px));font-weight:700', text: 'A' }), s('text', { x: plot.X(2) + 12, y: plot.Y(1) - 10, class: 'lbl', style: 'font-size:max(calc(16px * var(--fs, 1)), var(--fmin, 0px));font-weight:700', text: 'B' })],
                readout: (p) => { const dt = gamma(p.b) * (1 - 2 * p.b); return `para este observador, B sucede **${Math.abs(dt) < 0.005 ? "al mismo tiempo que" : `${Math.abs(dt).toFixed(2)} s ${dt > 0 ? "después" : "antes"}`}** A`; },
                goal: (p) => Math.abs(p.b - 0.5) < 0.005,
                hint: r`B se encuentra en la línea "ahora" $t = \beta x$ cuando $1 = 2\beta$.`,
                solution: { b: 0.5 },
              },
              explain: r`En $0.5c$ la línea "ahora" pasa por B: A y B son simultáneos. Los observadores más rápidos dicen que B fue **primero**. El orden puede invertirse porque B se encuentra fuera del cono de luz de A (la línea ámbar es un rayo de luz de A): la luz necesita 2 s para cubrir 2 segundos luz, pero B ocurre después de solo 1 s. La sólida línea de coral es el propio camino del observador a través del espacio-tiempo.`,
            },
            {
              type: 'numeric',
              title: "¿Cuánto desacuerdo?",
              prompt: r`Dos eventos son simultáneos en el marco de la Tierra y con una diferencia de 1 segundo luz. Un barco vuela a lo largo de la línea que los une en $0.6c$ ($\gamma = 1.25$). El tiempo entre ellos en el marco de la nave es $\gamma \beta \times$ (distancia en segundos luz). ¿Cuántos segundos son eso?`,
              unit: 's',
              answer: 0.75,
              tol: 0.005,
              wrong: [{ v: 0.6, why: r`Incluye $\gamma = 1.25$: $1.25 \times 0.6 \times 1$.` }, { v: 0, why: "Son simultáneos para la Tierra, pero no para la nave." }],
              explain: r`$1.25 \times 0.6 \times 1 = 0.75$ s. El desacuerdo crece con la distancia: en el caso de acontecimientos muy distantes, incluso los observadores lentos discrepan notablemente sobre lo que está sucediendo "ahora" allí.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Ahora en Andrómeda",
              prompt: r`Dos personas se cruzan en una calle y caminan a 1,4 m/s en direcciones opuestas. ¿Qué tan diferentes son sus "ahoras" en la galaxia de Andrómeda, a 2,5 millones de años luz de distancia? Utilice la distancia $\Delta t \approx \frac{v}{c} \times$, con velocidad relativa $v = 2.8$ m/s y $c = 3 \times 10^8$ m/s. Responde en días.`,
              unit: "dias",
              answer: (2.8 / 3e8) * 2.5e6 * 365.25,
              relTol: 0.03,
              wrong: [{ v: (1.4 / 3e8) * 2.5e6 * 365.25, relTol: 0.03, why: "Utiliza la velocidad relativa de los dos caminantes, 2,8 m/s." }],
              hint: r`$\frac{2.8}{3 \times 10^8} \times 2.5 \times 10^6$ años, luego convertir a días.`,
              explain: r`$\frac{2.8}{3 \times 10^8} \times 2.5 \times 10^6$ años $\approx 0.023$ años, aproximadamente **8,5 días**. Esta es la "paradoja de Andrómeda" de Roger Penrose: los conjuntos de "eventos que suceden ahora" de los dos caminantes en Andrómeda difieren en más de una semana. No surge ninguna paradoja, porque tampoco se podrá ver ni afectar a Andrómeda durante 2,5 millones de años.`,
            },
          ],
          recap: [
            "Los acontecimientos que son simultáneos en un cuadro no tienen por qué serlo en otro.",
            "Esto resuelve las aparentes paradojas de la relatividad.",
            "La causa y el efecto están protegidos porque nada viaja más rápido que la luz.",
          ],
        },
        {
          id: 'emc2',
          title: 'E = mc²',
          summary: "La masa es energía",
          icon: 'sparkle',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Empujando más fuerte",
              prompt: "Sigues empujando una nave espacial con una fuerza constante. Su velocidad se acerca a c pero nunca lo alcanza. ¿A dónde va toda la energía extra?",
              choices: [
                { t: "En la energía del barco, que crece sin límite a medida que v → c", ok: true },
                { t: "Se pierde como calor", why: "En el espacio vacío nada se lo quita como el calor. La energía del barco sigue creciendo." },
                { t: "En ninguna parte: el pulsador deja de funcionar", why: "La fuerza todavía funciona. La energía entra, pero la velocidad apenas cambia." },
              ],
              hint: "La energía nunca desaparece simplemente. En el espacio vacío, nada lo transporta como el calor, y la fuerza todavía empuja a la nave, por lo que todavía está trabajando sobre ella. ¿Dónde debe terminar esa energía?",
              explain: r`La energía de la nave es $E = \gamma m c^2$, que crece sin límite como $v \to c$. Incluso una cantidad infinita de energía no puede alcanzar $c$. Y cuando $v = 0$, la energía no se desvanece: $E = mc^2$.`,
            },
            {
              type: 'explain',
              title: "Descansa la energía",
              body: r`La ecuación más famosa de Einstein dice que un objeto en reposo contiene energía:
$$E = mc^2$$
Dado que $c^2 = 9 \times 10^{16}$ m²/s² es enorme, una pequeña cantidad de masa corresponde a una gran cantidad de energía.

En las reacciones nucleares, los productos pesan ligeramente **menos** que lo que entró. La masa "faltante" sale en forma de energía. Las reacciones químicas hacen lo mismo, pero el cambio de masa es demasiado pequeño para medirlo.`,
            },
            {
              type: 'numeric',
              title: "Un gramo",
              prompt: r`¿Cuánta energía equivale a 1 gramo (0,001 kg) de masa? Da la respuesta en unidades de $10^{13}$ J. ($c = 3 \times 10^8$ m/s)`,
              unit: r`$\times 10^{13}$ J`,
              answer: 9,
              wrong: [{ v: 0.03, tol: 0.001, why: r`Cuadrado $c$: $c^2 = 9 \times 10^{16}$.` }, { v: 9000, why: "Utiliza kilogramos: 1 g = 0,001 kg." }],
              explain: r`$E = 0.001 \times (3 \times 10^8)^2 = 9 \times 10^{13}$ J, sobre la energía liberada por 21.000 toneladas de TNT, o la electricidad que utiliza un hogar típico en miles de años.`,
            },
            {
              type: 'numeric',
              title: "Como brilla el sol",
              prompt: r`El Sol irradia alrededor de $3.8 \times 10^{26}$ W. ¿Cuánta masa convierte en energía cada segundo? Da la respuesta en miles de millones de kg.`,
              hint: r`Cada segundo, $m = \frac{E}{c^2} = \frac{3.8 \times 10^{26}}{9 \times 10^{16}}$ kg.`,
              unit: "mil millones de kg/s",
              answer: 3.8e26 / 9e16 / 1e9,
              tol: 0.1,
              wrong: [{ v: 1.27e18 / 1e9, tol: 1e6, why: r`Divide por $c^2$, no por $c$.` }],
              explain: r`$m = \frac{E}{c^2} = \frac{3.8 \times 10^{26}}{9 \times 10^{16}} \approx 4.2 \times 10^9$ kg cada segundo. Eso es más de 4 millones de toneladas por segundo, convertidas en luz solar al fusionar hidrógeno con helio. El Sol es tan masivo que puede mantenerlo así durante miles de millones de años.`,
            },
            {
              type: 'interactive',
              title: "Cuando Newton se desmorona",
              body: r`La energía cinética de Newton es $\frac12 mv^2$. El de Einstein es $(\gamma - 1)mc^2$, con $\gamma = 1/\sqrt{1 - v^2/c^2}$. Se ponen de acuerdo a baja velocidad. Encuentra la velocidad a la que el valor de Einstein es **dos veces** el de Newton.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 3, grid: false, height: 260, axes: { xlabel: "velocidad (fracción de c)", ylabel: "energía cinética (unidades de mc²)", xticks: 0.2, yticks: 0.5 },
                params: { b: { min: 0.01, max: 0.95, step: 0.001, value: 0.5, label: "velocidad", color: 'coral', format: (v) => `${v.toFixed(3)} c` } },
                curves: [{ f: (x) => 0.5 * x * x, color: 'blue', width: 3 }, { f: (x) => 1 / Math.sqrt(1 - x * x) - 1, color: 'violet', width: 3, to: 0.97 }],
                points: [{ x: (p) => p.b, y: (p) => 0.5 * p.b * p.b, color: 'blue' }, { x: (p) => p.b, y: (p) => 1 / Math.sqrt(1 - p.b * p.b) - 1, color: 'violet' }],
                readout: (p) => { const N = 0.5 * p.b * p.b, E = 1 / Math.sqrt(1 - p.b * p.b) - 1; return `Newton (azul) ${N.toFixed(3)} · Einstein (violeta) ${E.toFixed(3)} · relación **${(E / N).toFixed(3)}**`; },
                goal: (p) => { const N = 0.5 * p.b * p.b, E = 1 / Math.sqrt(1 - p.b * p.b) - 1; return Math.abs(E / N - 2) < 0.005; },
                hint: "Mira donde la curva violeta es dos veces más alta que la azul.",
                solution: { b: 0.786 },
              },
              explain: r`Aproximadamente en $0.79c$, la energía cinética verdadera es el doble de la estimación de Newton y, a medida que $v \to c$ crece sin límite, razón por la cual ninguna cantidad de energía puede empujar un objeto masivo a la velocidad de la luz. A velocidades cotidianas, los dos coinciden en muchos decimales.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Cafe caliente",
              prompt: "¿Pesa más una taza de café caliente que fría?",
              choices: [
                { t: "Sí, por una cantidad inconmensurablemente pequeña", ok: true },
                { t: "No: el calor no tiene masa", why: r`Toda energía cuenta. La energía térmica extra $E$ añade masa $E/c^2$.` },
                { t: "Si, notablemente", why: r`Calentar 0,3 kg de café a 60 K añade unos 75 kJ, lo que equivale a unos $10^{-12}$ kg. Demasiado pequeño para darse cuenta.` },
              ],
              explain: r`Calentar 0,3 kg de café a unos 60 K añade aproximadamente 75.000 J. Eso es $\frac{75{,}000}{9 \times 10^{16}} \approx 8 \times 10^{-13}$ kg, menos de una billonésima parte de un kilogramo. Toda energía tiene masa. Generalmente es demasiado pequeño para medirlo.`,
            },
          ],
          recap: [
            r`$E = mc^2$: masa y energía son dos formas de la misma cosa.`,
            "Las reacciones nucleares convierten cantidades mensurables de masa en energía, y eso alimenta al Sol.",
            r`La energía total $E = \gamma mc^2$ crece ilimitadamente a medida que $v \to c$, por lo que nada con masa alcanza c.`,
          ],
        },
      ],
    },
    {
      title: "Ver y aplastar",
      summary: "Lo que ve un viajero rápido y los aceleradores de partículas.",
      lessons: [
        {
          id: 'doppler',
          title: "Efecto Doppler relativista",
          summary: "Desplazamiento relativista Doppler y aberración",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              title: "Luz de una fuente en movimiento",
              body: r`Dirígete hacia una fuente de luz y sus ondas llegan apretadas: mayor frecuencia, luz más azul. La relatividad añade dilatación del tiempo al efecto Doppler ordinario, dando una fórmula clara para acercarse a la velocidad $\beta c$:
$$\frac{f_{\text{observado}}}{f_{\text{emitido}}} = \sqrt{\frac{1 + \beta}{1 - \beta}}$$
Alejándote, voltea la fracción. Las longitudes de onda cambian por el factor recíproco.`,
            },
            {
              type: 'numeric',
              title: "El rojo se vuelve ultravioleta.",
              prompt: r`Vuelas hacia una lámpara roja (longitud de onda de 700 nm) en $0.6c$. ¿Qué longitud de onda ves?`,
              hint: r`Al acercarse, la longitud de onda se multiplica por $\sqrt{\frac{1 - \beta}{1 + \beta}} = \sqrt{\frac{0.4}{1.6}}$.`,
              unit: 'nm',
              answer: 350,
              tol: 1,
              wrong: [{ v: 1400, why: "Acercarse hace que las olas sean más cortas, no más largas." }, { v: 280, tol: 1, why: r`El factor es $\sqrt{\frac{1.6}{0.4}} = 2$, así que divídelo por 2.` }],
              explain: r`$\sqrt{\frac{1.6}{0.4}} = 2$, por lo que la longitud de onda se reduce a la mitad a **350 nm**: ultravioleta, invisible para ti. Mientras tanto, los infrarrojos de la lámpara se desplazan al rango visible, por lo que la lámpara no desaparece simplemente.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Arco estelar",
              body: r`Este es todo el cielo visto desde una nave espacial: el centro está al frente, el anillo discontinuo está directamente de lado y el borde está justo detrás. Acelera y observa las estrellas.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.08, xmax: 1.08, ymin: -1.08, ymax: 1.08, grid: false, axes: false, maxWidth: 420,
                params: { b: { min: 0, max: 0.99, step: 0.01, value: 0, label: "velocidad del barco", color: 'coral', format: (v) => `${v.toFixed(2)}c` } },
                curves: [{ param: { x: (t) => Math.cos(t), y: (t) => Math.sin(t), t0: 0, t1: 2 * Math.PI }, color: 'ink', width: 2 }, { param: { x: (t) => 0.5 * Math.cos(t), y: (t) => 0.5 * Math.sin(t), t0: 0, t1: 2 * Math.PI }, color: 'muted', dash: true }],
                extra: ({ plot, p, s }) => { const b = { hot: '', mid: '', cool: '' }; for (const [c, ph] of STARS) { const c2 = aberrate(c, p.b), r = Math.acos(Math.max(-1, Math.min(1, c2))) / Math.PI, D = dopplerAt(c2, p.b), k = D > 1.25 ? 'hot' : D < 0.8 ? "genial" : 'mid'; b[k] += `M${plot.X(r * Math.cos(ph)).toFixed(1)} ${plot.Y(r * Math.sin(ph)).toFixed(1)}h0`; } return [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), fill: '#0d1020' }), s('path', { d: b.cool, stroke: 'var(--coral)', 'stroke-width': 4, 'stroke-linecap': 'round' }), s('path', { d: b.mid, stroke: '#f5f3ea', 'stroke-width': 4, 'stroke-linecap': 'round' }), s('path', { d: b.hot, stroke: '#8fb0ff', 'stroke-width': 5, 'stroke-linecap': 'round' })]; },
                readout: (p) => { const ahead = STARS.filter(([c]) => aberrate(c, p.b) > 0).length; return `estrellas en la mitad delantera del cielo: **${Math.round(ahead / 4)}%** · de frente, la luz se desplaza ×${Math.sqrt((1 + p.b) / (1 - p.b)).toFixed(2)}`; },
              },
              after: r`Las estrellas se agolpan en la dirección del viaje (**aberración**), mientras las gotas de lluvia parecen inclinarse hacia ti cuando corres. Las estrellas que están delante se vuelven más azules y brillantes (puntos azules), las que están detrás se vuelven más rojas y más tenues (coral). En $0.99c$, casi todas las estrellas aparecen en un pequeño parche más adelante: las rayas de "velocidad warp" de la ciencia ficción toman la dirección correcta.`,
            },
            {
              type: 'numeric',
              title: "Una estrella de lado",
              prompt: r`Una estrella se encuentra exactamente de lado (a 90° de su dirección de viaje) en el marco donde está en reposo. Moviéndose a velocidad $\beta c$, lo ve en un ángulo $\theta'$ de frente con $\cos\theta' = \beta$. En $0.8c$, ¿qué es $\theta'$? (Grado más cercano).`,
              hint: r`$\theta' = \arccos 0.8$.`,
              unit: '°',
              answer: (Math.acos(0.8) * 180) / Math.PI,
              tol: 0.6,
              wrong: [{ v: 90, why: "La aberración lo hace avanzar. Resuelva cos θ′ = 0,8." }, { v: 53, tol: 0.6, why: r`Ese es $\arcsin 0.8$. Necesitas $\arccos 0.8$.` }],
              explain: r`$\theta' = \arccos 0.8 \approx 37°$: la estrella ha girado más de la mitad hacia el frente. Los astrónomos ven una versión diminuta de este efecto en el movimiento orbital de la Tierra (unos 20 segundos de arco), descubierto por James Bradley en 1727.`,
            },
            {
              type: 'mcq',
              title: "Nuestro movimiento a través del cosmos",
              prompt: r`El fondo cósmico de microondas, la luz que quedó del Big Bang, es ligeramente más caliente en una dirección del cielo y más frío en la dirección opuesta, aproximadamente un 0,1%. ¿Qué nos dice eso?`,
              choices: [
                { t: "Nos movemos en relación con la radiación de fondo, a unos 370 km/s.", ok: true },
                { t: "El universo es más caliente por un lado", why: "Un patrón que es exactamente caliente en un lado y frío en el lado opuesto es la firma de un desplazamiento Doppler de nuestro propio movimiento." },
                { t: "La luz es doblada por el sol.", why: "La curvatura del Sol es demasiado pequeña y no calentaría ningún hemisferio." },
              ],
              explain: r`Moverse hacia una dirección desplaza la radiación hacia el azul, haciendo que parezca más caliente; detrás de nosotros está corrido al rojo. El "dipolo" del 0,1% corresponde a $\beta \approx 0.0012$, unos 370 km/s, el movimiento combinado del Sol, la Vía Láctea y nuestro grupo de galaxias.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Luz roja, luz verde",
              prompt: r`Un viejo chiste de física: un conductor afirma que el semáforo en rojo (700 nm) parecía verde (530 nm) debido al efecto Doppler. ¿Qué tan rápido tendrían que ir? (Como fracción de $c$, 2 decimales.)`,
              unit: 'c',
              answer: (1 - (530 / 700) ** 2) / (1 + (530 / 700) ** 2),
              tol: 0.006,
              wrong: [{ v: 1 - 530 / 700, tol: 0.006, why: "Ésa es la estimación no relativista. Resuelva (530/700)² = (1 − β)/(1 + β)." }],
              hint: r`$\left(\frac{530}{700}\right)^2 = \frac{1 - \beta}{1 + \beta} \approx 0.573$. Resuelva para $\beta$.`,
              explain: r`$\frac{1 - \beta}{1 + \beta} = 0.573$ da $\beta = \frac{1 - 0.573}{1 + 0.573} \approx 0.27$: unos 80.000 km/s. El juez retira el cargo por semáforo en rojo y, en su lugar, multa al conductor por exceso de velocidad.`,
            },
          ],
          recap: [
            r`Acercándose a $\beta c$: las frecuencias se multiplican por $\sqrt{\frac{1+\beta}{1-\beta}}$.`,
            "La aberración obstruye la vista hacia la dirección de viaje.",
            "El dipolo CMB revela nuestro movimiento a través del universo a unos 370 km/s.",
          ],
        },
        {
          id: 'momentum',
          title: "Energía a alta velocidad",
          summary: "Energía cinética, impulso y aceleradores.",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Energía cinética, corregida.",
              body: r`La energía total de un objeto es $E = \gamma mc^2$. Resta la energía en reposo para obtener la energía de movimiento:
$$K = (\gamma - 1)\,mc^2$$
A bajas velocidades, $\gamma \approx 1 + \tfrac12\beta^2$, entonces $K \approx \tfrac12 mv^2$: la fórmula de Newton es la aproximación a baja velocidad.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Newton contra Einstein",
              body: r`Compara las dos fórmulas de energía cinética, en unidades de $mc^2$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 3, grid: false, height: 280, axes: { xlabel: "velocidad (c)", ylabel: "energía cinética (mc²)", xticks: 0.25, yticks: 1 },
                params: { b: { min: 0, max: 0.99, step: 0.01, value: 0.5, label: "velocidad", color: 'coral', format: (v) => `${v.toFixed(2)}c` } },
                curves: [{ f: (x) => 0.5 * x * x, color: 'blue', dash: true }, { f: (x) => (x < 0.999 ? gamma(x) - 1 : NaN), color: 'violet', width: 3, n: 300 }],
                points: [{ x: (p) => p.b, y: (p) => Math.min(3, gamma(p.b) - 1), color: 'coral' }],
                readout: (p) => { const K = gamma(p.b) - 1, N = 0.5 * p.b * p.b; return `Einstein **${K.toFixed(3)} mc²** · Newton ${N.toFixed(3)} mc² · Newton está desviado en ${p.b ? Math.round(100 * (1 - N / K)) : 0}%`; },
              },
              after: r`Por debajo de aproximadamente $0.1c$ las curvas concuerdan dentro del 1%. Por encima de $0.5c$, Newton lo subestima gravemente, y a medida que $v \to c$ la energía verdadera llega al infinito, razón por la cual ninguna cantidad de energía puede llevar un objeto masivo a $c$.`,
            },
            {
              type: 'numeric',
              title: "Una televisión vieja",
              prompt: r`Un televisor de rayos catódicos aceleró electrones a través de 25.000 voltios, dándoles 25 keV de energía cinética. La energía en reposo de un electrón es 511 keV. ¿Qué es $\gamma$? (3 decimales).`,
              hint: r`Energía total $= \gamma mc^2 = $ energía en reposo + energía cinética, entonces $\gamma = \frac{511 + 25}{511}$.`,
              lhs: r`$\gamma =$`,
              answer: 1 + 25 / 511,
              tol: 0.001,
              wrong: [{ v: 25 / 511, tol: 0.001, why: r`Ese es $\gamma - 1$. Añade 1.` }],
              explain: r`$\gamma = 1 + \frac{25}{511} \approx 1.049$, por lo que los electrones se movieron aproximadamente en $0.30c$. Los diseñadores de televisores tuvieron que tener en cuenta la relatividad para orientar los rayos con precisión.`,
            },
            {
              type: 'numeric',
              title: "El gran colisionador de hadrones",
              prompt: r`El LHC proporciona a los protones una energía total de 6,8 TeV. La energía en reposo de un protón es 0,938 GeV. ¿Qué es $\gamma$? (Cien más cercano.)`,
              hint: r`$\gamma = \frac{E}{mc^2}$. Pon ambos en GeV: 6,8 TeV $= 6800$ GeV.`,
              lhs: r`$\gamma =$`,
              answer: 6800 / 0.93827,
              relTol: 0.01,
              wrong: [{ v: 6.8 / 0.938, relTol: 0.01, why: "1 TeV = 1000 GeV. Convierta primero." }],
              explain: r`$\gamma = \frac{6800}{0.938} \approx 7{,}250$. Cada protón transporta la energía cinética de un mosquito volador, concentrada en una sola partícula, y un haz completo almacena tanta energía como un tren de 400 toneladas a 150 km/h.`,
            },
            {
              type: 'mcq',
              title: "La luz tiene impulso.",
              body: r`En relatividad, la energía, el momento $p$ y la masa están unidos por
$$E^2 = (pc)^2 + (mc^2)^2$$`,
              prompt: r`Un fotón no tiene masa. ¿Qué dice la fórmula al respecto?`,
              choices: [
                { t: "Lleva impulso p = E/c, por lo que la luz puede empujar cosas", ok: true },
                { t: "No tiene impulso porque no tiene masa.", why: r`Con $m = 0$ la fórmula da $E = pc$: el impulso es $E/c$, no cero.` },
                { t: "Su energía es cero.", why: r`Los fotones transportan energía $hf$. Con $m = 0$, todo es energía de movimiento: $E = pc$.` },
              ],
              explain: r`Para partículas sin masa $E = pc$. La luz del sol empuja con una presión de aproximadamente 9 micronewtons por metro cuadrado sobre una superficie reflectante: pequeña, pero suficiente para impulsar **velas solares** como la sonda japonesa IKAROS (2010), y para dar curvatura a las colas de los cometas.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Casi ligero",
              prompt: r`Para $\gamma$ grande, la velocidad de un objeto es inferior a la de la luz en aproximadamente $\dfrac{c}{2\gamma^2}$. ¿Cuánto más lento que la luz (en m/s) es un protón del LHC con $\gamma \approx 7250$? ($c = 3.0 \times 10^8$ m/s; 1 decimal.)`,
              unit: 'm/s',
              answer: 2.998e8 / (2 * 7247.4 ** 2),
              tol: 0.1,
              wrong: [{ v: 2.998e8 / 7247.4 ** 2, tol: 0.1, why: r`Divide por $2\gamma^2$, no por $\gamma^2$.` }],
              explain: r`$\frac{3 \times 10^8}{2 \times 7250^2} \approx 2.9$ m/s: el protón es más lento que la luz aproximadamente a un ritmo de caminata, al 99,999999% de $c$. Duplicar su energía solo reduciría esto a 0,7 m/s. Los aceleradores añaden energía, no velocidad.`,
            },
          ],
          recap: [
            r`Energía cinética $K = (\gamma - 1)mc^2$, que se reduce a $\frac12 mv^2$ a baja velocidad.`,
            r`$E^2 = (pc)^2 + (mc^2)^2$: la luz tiene impulso $E/c$.`,
            "Las partículas en los aceleradores alcanzan γ en miles, dentro de metros por segundo de c.",
          ],
        },
      ],
    },
  ],
};
