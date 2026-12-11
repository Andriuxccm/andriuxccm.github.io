import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';
const r = String.raw;
const AL = 1, BE = 0.1, DE = 0.02, GA = 0.5; // prey growth, predation, predator gain, predator death
const T_END = 40, DT = 0.02;
const cache = new Map();
const simulate = (x0, y0) => {
  const key = `${x0},${y0}`;
  if (cache.has(key)) return cache.get(key);
  const f = ([x, y]) => [AL * x - BE * x * y, DE * x * y - GA * y];
  let st = [x0, y0];
  const out = [st];
  for (let i = 0; i < T_END / DT; i++) {
    const k1 = f(st), k2 = f(st.map((v, j) => v + (DT / 2) * k1[j])), k3 = f(st.map((v, j) => v + (DT / 2) * k2[j])), k4 = f(st.map((v, j) => v + DT * k3[j]));
    st = st.map((v, j) => v + (DT / 6) * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
    out.push(st);
  }
  cache.set(key, out);
  return out;
};
const at = (series, t, j) => series[Math.min(series.length - 1, Math.round(t / DT))][j];

// logistic fishery
const RR = 0.4, KK = 10000;
const growth = (n) => RR * n * (1 - n / KK);

// fixed-catch fishery from N0, Euler steps of 0.05 years
const fishRun = (N0, H, T = 50) => { const out = [[0, N0]]; let N = N0; for (let t = 0.05; t <= T + 1e-9; t += 0.05) { N = Math.max(0, N + 0.05 * (growth(N) - H)); out.push([t, N]); } return out; };
// two competing species (scaled so each alone settles at 1)
const compRun = (a, b, x0 = 0.1, y0 = 0.15, T = 60, dt = 0.02) => { const out = [[x0, y0]]; let x = x0, y = y0; for (let t = 0; t < T; t += dt) { [x, y] = [x + dt * x * (1 - x - a * y), y + dt * y * (1 - y - b * x)]; out.push([x, y]); } return out; };
// two-stage population (juveniles J, adults A): J' = f·A, A' = s·J + p·A
const stages = (f, s, p, n = 15) => { let J = 0, A = 10; const out = [[J, A]]; for (let i = 0; i < n; i++) { [J, A] = [f * A, s * J + p * A]; out.push([J, A]); } return out; };
const lambda = (f, s, p) => (p + Math.sqrt(p * p + 4 * f * s)) / 2;

// Allee effect: growth r N (N/A − 1)(1 − N/K) with r = 0.5, A = 200, K = 1000
const allee = (N) => 0.5 * N * (N / 200 - 1) * (1 - N / 1000);
const alleeRun = (N0, H = 0, T = 30, dt = 0.02) => { const out = [[0, N0]]; let N = N0; for (let t = dt; t <= T + 1e-9; t += dt) { N = Math.max(0, N + dt * (allee(N) - H)); out.push([t, N]); } return out; };
// Levins metapopulation with habitat destruction D: dp/dt = c p (1 − D − p) − e p
const levinsRun = (D, c = 0.5, e = 0.1, p0 = 0.8, T = 100, dt = 0.05) => { const out = [[0, p0]]; let p = p0; for (let t = dt; t <= T + 1e-9; t += dt) { p = Math.max(0, p + dt * (c * p * (1 - D - p) - e * p)); out.push([t, p]); } return out; };
const PATCH_ORDER = (() => { let a = 31; const u = () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }; const idx = Array.from({ length: 100 }, (_, i) => i); for (let i = 99; i > 0; i--) { const j = (u() * (i + 1)) | 0; [idx[i], idx[j]] = [idx[j], idx[i]]; } return idx; })();

// 100 patches, c = 0.5 and e = 0.1 per year, in quarter-year steps from 5 occupied patches (seeded, so the run is always the same)
let PATCH_SIM = null;
const patchSim = () => {
  if (PATCH_SIM) return PATCH_SIM;
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let occ = Array.from({ length: 100 }, (_, i) => [7, 23, 48, 62, 85].includes(i));
  const frames = [occ];
  for (let k = 0; k < 160; k++) {
    const p = occ.filter(Boolean).length / 100;
    occ = occ.map((o) => (o ? rnd() > 0.1 * 0.25 : rnd() < 0.5 * p * 0.25));
    frames.push(occ);
  }
  return (PATCH_SIM = frames);
};

export default {
  id: 'populations',
  subject: 'math',
  title: "Dinámica de poblaciones",
  level: "Avanzado",
  cover: 'populations',
  tagline: "Ciclos depredador-presa, una paradoja de la pesca, capturas sostenibles, competencia y estructura de edades.",
  description: r`¿Por qué las poblaciones de linces y liebres aumentan y disminuyen a un ritmo de diez años? ¿Por qué la reducción de la pesca durante la Primera Guerra Mundial provocó más tiburones? ¿Cuántos peces se pueden pescar cada año sin arruinar una pesquería? ¿Cuándo pueden dos especies en competencia compartir un hábitat y por qué la protección de los nidos de tortugas no salvó a las tortugas? ¿Por qué una especie puede extinguirse mientras parte de su hábitat sigue intacto? Modele poblaciones que interactúan con ecuaciones diferenciales y matrices, y descúbralo.`,
  prereq: "Ecuaciones diferenciales",
  chapters: [
    {
      title: "Depredadores y presas",
      summary: "El modelo Lotka-Volterra.",
      lessons: [
        {
          id: 'lotka',
          title: "Auge y caída",
          summary: "Las ecuaciones de Lotka-Volterra",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Liebres y linces",
              body: r`Durante casi un siglo, la Compañía de la Bahía de Hudson registró las pieles que compraba a los tramperos en Canadá. El número de liebres con raquetas de nieve y de linces que las cazan aumentaba y disminuía en ciclos de aproximadamente 10 años de duración, con los picos de los linces por detrás de los picos de las liebres.

En la década de 1920, Alfred Lotka y Vito Volterra escribieron de forma independiente un modelo sencillo. Con presas $x$ y depredadores $y$:
$$\frac{dx}{dt} = \alpha x - \beta x y, \qquad \frac{dy}{dt} = \delta x y - \gamma y$$
Las presas se multiplican por sí solas ($\alpha x$) pero se las comen cuando se encuentran con depredadores ($\beta xy$). Los depredadores crecen comiendo ($\delta xy$) y mueren sin comida ($\gamma y$).`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Encuentra el equilibrio",
              prompt: r`Aquí $\alpha = 1$, $\beta = 0.1$, $\delta = 0.02$, $\gamma = 0.5$. La mayoría de las poblaciones iniciales tienen un ciclo indefinido. Encuentra los números iniciales que permanecen **perfectamente constantes**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: T_END, ymin: 0, ymax: 85, grid: 5, gridY: 20, height: 280, axes: { xlabel: "tiempo", ylabel: "población" },
                params: {
                  x0: { min: 10, max: 50, step: 1, value: 40, label: "presa al principio", color: 'blue' },
                  y0: { min: 4, max: 20, step: 1, value: 8, label: "depredadores al inicio", color: 'coral' },
                },
                curves: [
                  { f: (t, p) => at(simulate(p.x0, p.y0), t, 0), color: 'blue', width: 3 },
                  { f: (t, p) => at(simulate(p.x0, p.y0), t, 1), color: 'coral', width: 3 },
                ],
                readout: (p) => {
                  const sr = simulate(p.x0, p.y0);
                  const xs = sr.map((s) => s[0]);
                  const swing = Math.max(...xs) - Math.min(...xs);
                  return swing < 0.5 ? "**Equilibrio**: ninguna población cambia." : `presa oscilación entre ${Math.min(...xs).toFixed(0)} y ${Math.max(...xs).toFixed(0)}`;
                },
                goal: (p) => p.x0 === GA / DE && p.y0 === AL / BE,
                hint: r`Ambas tasas deben ser cero. $\frac{dy}{dt} = 0$ necesita $\delta x = \gamma$; $\frac{dx}{dt} = 0$ necesita $\beta y = \alpha$.`,
                solution: { x0: 25, y0: 10 },
              },
              explain: r`El equilibrio es presa $x^* = \frac{\gamma}{\delta} = 25$ y depredadores $y^* = \frac{\alpha}{\beta} = 10$. Comienza en cualquier otro lugar y las poblaciones orbitan a su alrededor: las presas aumentan, los depredadores se alimentan y se multiplican, las presas chocan, los depredadores mueren de hambre, las presas se recuperan... Los picos de los depredadores siempre van por detrás de los picos de las presas.`,
            },
            {
              type: 'mcq',
              title: "Bucles en el avión.",
              prompt: r`Trazar a los depredadores contra sus presas (en lugar de contra el tiempo). ¿Qué forma traza un ciclo Lotka-Volterra?`,
              choices: [
                { t: "Un circuito cerrado alrededor del punto de equilibrio, repetido para siempre.", ok: true },
                { t: "Una espiral hacia el equilibrio", why: "En el modelo básico, una cantidad se conserva, por lo que las órbitas no entran ni salen en espiral: se cierran." },
                { t: "una linea recta", why: "Las presas y los depredadores suben y bajan al mismo tiempo, por lo que el camino da vueltas." },
              ],
              explain: r`El modelo básico tiene una cantidad conservada, $\delta x - \gamma \ln x + \beta y - \alpha \ln y$, por lo que cada punto de partida permanece en su propio circuito cerrado. Los ecosistemas reales añaden complicaciones (alimento limitado para las presas, enfermedades, clima), que pueden hacer que los ciclos se estabilicen o se vuelvan caóticos, pero el ritmo básico sobrevive con sorprendente frecuencia.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Órbitas en el avión.",
              body: r`Aquí cada recorrido se dibuja como un camino en el plano presa-depredador: presa al otro lado, depredadores arriba. Arrastra el punto de partida. El punto en el medio es el equilibrio (25, 10).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 90, ymin: 0, ymax: 32, grid: false, height: 320, padL: 46, axes: { xlabel: "presa", ylabel: "depredadores", xticks: 10, yticks: 5 },
                params: { x0: { min: 6, max: 60, step: 1, value: 40, slider: false }, y0: { min: 3, max: 25, step: 1, value: 8, slider: false } },
                extra: ({ plot, p, s }) => [
                  s('path', { d: simulate(p.x0, p.y0).map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(Math.min(x, 95)).toFixed(1)} ${plot.Y(Math.min(y, 34)).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 2.5 }),
                  s('circle', { cx: plot.X(25), cy: plot.Y(10), r: 5, class: 'fl-ink' }),
                ],
                points: [{ x: (p) => p.x0, y: (p) => p.y0, drag: { x: 'x0', y: 'y0' }, color: 'coral' }],
                readout: (p) => (p.x0 === 25 && p.y0 === 10 ? "En el equilibrio: el camino es un solo punto." : "El camino gira en el sentido contrario a las agujas del reloj y se cierra sobre sí mismo."),
              },
              after: r`Cada órbita rodea el equilibrio **en el sentido contrario a las agujas del reloj**: muchas presas y pocos depredadores (abajo a la derecha) → los depredadores se multiplican (arriba a la derecha) → las presas chocan (arriba a la izquierda) → los depredadores mueren de hambre (abajo a la izquierda) → las presas se recuperan. Los bucles más grandes significan auges y caídas más salvajes.`,
            },
            {
              type: 'mcq',
              title: "Promedio durante un ciclo",
              prompt: r`En el modelo Lotka-Volterra, las poblaciones tienen un ciclo indefinido. ¿Cuáles son sus **promedios** durante un ciclo completo?`,
              choices: [
                { t: r`Exactamente los valores de equilibrio.`, ok: true },
                { t: r`Cero`, why: r`Ninguna población desaparece; oscilan alrededor del equilibrio.` },
                { t: r`La mitad de los valores máximos`, why: r`Los ciclos no son simétricos, pero los promedios de tiempo igualan exactamente al equilibrio.` },
              ],
              explain: r`La integración de las ecuaciones durante un ciclo muestra que los promedios son iguales al punto de equilibrio. Ése es el meollo de la paradoja de la pesca de Volterra: la pesca modifica el equilibrio y, por tanto, modifica los promedios, aunque los ciclos continúan.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El ritmo",
              prompt: r`Los ciclos pequeños cercanos al equilibrio tienen un período $T \approx \dfrac{2\pi}{\sqrt{\alpha\gamma}}$. Con $\alpha = 1$ y $\gamma = 0.5$, ¿cuál es el periodo? (1 decimal).`,
              answer: (2 * Math.PI) / Math.sqrt(0.5),
              tol: 0.05,
              wrong: [{ v: 2 * Math.PI * Math.sqrt(0.5), tol: 0.05, why: r`Divide por $\sqrt{\alpha\gamma} = \sqrt{0.5} \approx 0.707$, no multiplique.` }, { v: 4 * Math.PI, tol: 0.05, why: r`$\sqrt{1 \times 0.5} = 0.707$, no 0,5.` }],
              explain: r`Unidades de tiempo $\frac{2\pi}{\sqrt{0.5}} \approx 8.9$. El período depende de qué tan rápido se reproducen las presas y de qué tan rápido mueren los depredadores, no del número de animales. Para las liebres y los linces, tasas como éstas dan un ciclo de aproximadamente una década, cercano a lo que muestran los registros de pieles.`,
            },
          ],
          recap: [
            "Lotka-Volterra: las presas crecen y son devoradas; los depredadores comen y mueren.",
            r`Equilibrio en $x^* = \gamma/\delta$, $y^* = \alpha/\beta$.`,
            "Otros puntos de partida dan ciclos interminables, con picos de depredadores rezagados con respecto a los picos de presas.",
          ],
        },
        {
          id: 'fishing',
          title: "La paradoja de la pesca de Volterra",
          summary: "Menos pesca, más tiburones",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "Un rompecabezas del Adriático",
              body: r`Durante la Primera Guerra Mundial, la pesca en el mar Adriático disminuyó drásticamente. Posteriormente, el biólogo Umberto D'Ancona observó que la **proporción** de peces depredadores (tiburones, rayas) en las capturas había aumentado. ¿Por qué una menor pesca favorecería a los depredadores? Le planteó la pregunta a su suegro, el matemático Vito Volterra.

Volterra agregó la pesca a un ritmo $h$, eliminando presas y depredadores en proporción a su número:
$$\frac{dx}{dt} = (\alpha - h)x - \beta xy, \qquad \frac{dy}{dt} = \delta xy - (\gamma + h)y$$`,
            },
            {
              type: 'numeric',
              title: "El nuevo equilibrio",
              prompt: r`Con la pesca, el equilibrio pasa a ser $x^* = \frac{\gamma + h}{\delta}$ y $y^* = \frac{\alpha - h}{\beta}$. Usando $\alpha = 1$, $\beta = 0.1$, $\delta = 0.02$, $\gamma = 0.5$ y la tasa de pesca $h = 0.2$, ¿cuántos depredadores hay en equilibrio?`,
              answer: (AL - 0.2) / BE,
              tol: 0.01,
              wrong: [{ v: 10, why: "Eso sin pescar. Con h = 0,2: (1 − 0,2) ÷ 0,1." }, { v: (GA + 0.2) / DE, tol: 0.01, why: "Ese es el equilibrio de presa. Depredadores: (α − h) ÷ β." }],
              explain: r`Los depredadores $y^* = \frac{0.8}{0.1} = 8$ (antes eran 10), mientras que las presas ascienden a $x^* = \frac{0.7}{0.02} = 35$ (antes eran 25). La pesca moderada **ayuda** a la presa en promedio y perjudica a los depredadores. Entonces, cuando se detuvo la pesca en tiempos de guerra, la balanza volvió a inclinarse hacia los depredadores, exactamente como vio D'Ancona.`,
            },
            {
              type: 'numeric',
              title: "Lo que vieron los pescadores",
              prompt: r`La captura contiene presas y depredadores en proporción a su número. Sin pesca, el equilibrio es de 25 presas y 10 depredadores, por lo que los depredadores son el $\frac{10}{35} \approx 29\%$ de la captura. En $h = 0.2$ (35 presas, 8 depredadores), ¿qué porcentaje de la captura son depredadores? (1 decimal).`,
              hint: r`Depredadores como porcentaje de la captura total: $\frac{8}{35 + 8}$, multiplicado por 100.`,
              unit: '%',
              answer: (8 / 43) * 100,
              tol: 0.1,
              wrong: [{ v: (8 / 35) * 100, tol: 0.2, why: "Dividir por el total, presas más depredadores: 35 + 8 = 43." }, { v: 80, tol: 0.5, why: "Esos son los depredadores como parte de su antiguo número. La pregunta es sobre la parte de la captura." }],
              explain: r`$\frac{8}{35 + 8} \approx 18.6\%$. Así que la pesca intensa en tiempos de guerra habría significado menos depredadores en las capturas, y la pausa en la pesca permitió que su participación volviera a subir al 29%, justo lo que D'Ancona vio en los registros del mercado.`,
            },
            {
              type: 'numeric',
              title: "Pescado",
              prompt: r`¿A qué tasa de pesca $h$ el equilibrio de los depredadores $y^* = \frac{\alpha - h}{\beta}$ cae a cero? ($\alpha = 1$.)`,
              answer: 1,
              wrong: [{ v: 0.5, why: r`Ese es $\gamma$. Los depredadores desaparecen cuando $\alpha - h = 0$.` }, { v: 0.1, why: r`Ese es $\beta$. Establezca el numerador $\alpha - h$ en cero.` }],
              explain: r`En $h = \alpha = 1$, las presas son eliminadas tan rápido como se reproducen por sí solas, por lo que no hay nada de sobra para alimentar a los depredadores, y los depredadores se extinguen. La recolección fuerte tiende a eliminar primero la parte superior de la cadena alimentaria, un patrón llamado "pesca hacia abajo en la red alimentaria".`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Pescando ambas especies.",
              body: r`Las presas (peces, cercetas) y los depredadores (tiburones, corales) siguen los ciclos de Lotka-Volterra. La pesca elimina una fracción de **ambos** cada año. Incrementar el esfuerzo pesquero y observar las poblaciones **promedio** (discontinuas).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 40, ymin: 0, ymax: 6, grid: false, height: 280, axes: { xlabel: "tiempo (años)", ylabel: "población", xticks: 5, yticks: 1 },
                params: { f: { min: 0, max: 0.8, step: 0.05, value: 0, label: "esfuerzo pesquero", color: 'blue', format: (v) => v.toFixed(2) } },
                extra: ({ plot, p, s }) => { const a = 1, b = 0.5, c = 0.75, d = 0.25; let x = 2, y = 1.2, dp = '', dq = ''; const F = (x, y) => [x * (a - p.f - b * y), y * (d * x - c - p.f)], dt = 0.01; for (let i = 0; i <= 4000; i++) { const t = i * dt; if (i % 5 === 0) { dp += (dp ? 'L' : 'M') + plot.X(t).toFixed(1) + ' ' + plot.Y(Math.min(x, 6.5)).toFixed(1); dq += (dq ? 'L' : 'M') + plot.X(t).toFixed(1) + ' ' + plot.Y(Math.min(y, 6.5)).toFixed(1); } const k1 = F(x, y), k2 = F(x + (dt / 2) * k1[0], y + (dt / 2) * k1[1]), k3 = F(x + (dt / 2) * k2[0], y + (dt / 2) * k2[1]), k4 = F(x + dt * k3[0], y + dt * k3[1]); x += (dt / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]); y += (dt / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]); } const X = (c + p.f) / d, Y = (a - p.f) / b; return [s('path', { d: dp, fill: 'none', stroke: 'var(--teal)', 'stroke-width': 2.5 }), s('path', { d: dq, fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2.5 }), s('line', { x1: plot.X(0), x2: plot.X(40), y1: plot.Y(X), y2: plot.Y(X), stroke: 'var(--teal)', 'stroke-dasharray': '6 5' }), s('line', { x1: plot.X(0), x2: plot.X(40), y1: plot.Y(Y), y2: plot.Y(Y), stroke: 'var(--coral)', 'stroke-dasharray': '6 5' })]; },
                readout: (p) => `pez promedio **${((0.75 + p.f) / 0.25).toFixed(2)}** · tiburones promedio **${((1 - p.f) / 0.5).toFixed(2)}**`,
              },
              after: r`La pesca **aumenta** el número promedio de presas y reduce el número de depredadores. Como hay menos tiburones que los comen, los peces compensan con creces la captura. Esto explica lo que vieron los pescadores del Adriático: cuando se interrumpió la pesca durante la Primera Guerra Mundial, la proporción de tiburones en las capturas aumentó.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Pesticidas",
              prompt: r`Un agricultor rocía un insecticida que mata tanto una plaga de un cultivo (presa) como las mariquitas que la comen (depredadores), en proporción a su número. Según el mismo modelo, ¿qué sucede en promedio con la población de plagas?`,
              choices: [
                { t: "Puede aumentar, porque la pulverización daña el equilibrio de los depredadores más que el de las plagas.", ok: true },
                { t: "Debe disminuir, ya que el spray mata las plagas.", why: "La pulverización también mata a los depredadores y, en este modelo, el equilibrio de plagas γ/δ aumenta cuando los depredadores mueren más rápido." },
                { t: "Nada cambia", why: "Ambos equilibrios cambian: las plagas aumentan, los depredadores disminuyen." },
              ],
              explain: r`Son las mismas matemáticas que la pesca: la matanza indiscriminada aumenta el equilibrio de la presa. Esto realmente ha sucedido: la fumigación con cochinillas algodonosas en los huertos de cítricos de California en la década de 1940 también mató a sus depredadores, las mariquitas, y los brotes de plagas empeoraron. Es una de las razones por las que la agricultura moderna favorece el manejo integrado y dirigido de plagas.`,
            },
          ],
          recap: [
            "La pesca de ambas especies aumenta el equilibrio de presas y reduce el de depredadores.",
            "Esto explica el aumento de peces depredadores cuando cesó la pesca en tiempos de guerra.",
            "Paradójicamente, los pesticidas de amplio espectro pueden aumentar las plagas.",
          ],
        },
      ],
    },
    {
      title: "Cosecha",
      summary: "Rendimiento sostenible y colapso.",
      lessons: [
        {
          id: 'msy',
          title: "Rendimiento sostenible",
          summary: "¿Cuántos peces podemos llevar?",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Crecimiento que alcanza su punto máximo en el medio",
              body: r`Una población de peces sin pesca sigue un crecimiento logístico, $\frac{dN}{dt} = rN\left(1 - \frac{N}{K}\right)$, donde $K$ es la capacidad de carga. Su tasa de crecimiento es pequeña cuando hay muy pocos peces (pocos padres) y cuando hay muchos (hacinamiento), y mayor en el medio.

Capture $H$ peces por año y la población estará en equilibrio siempre que el crecimiento natural sea igual a la captura.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Máximo rendimiento sostenible",
              prompt: r`La curva muestra el crecimiento natural de una población con $r = 0.4$ por año y $K = 10{,}000$ peces. La línea discontinua es la captura anual. Encuentra la captura **más grande** que se pueda sostener.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10000, ymin: 0, ymax: 1400, grid: 2000, gridY: 200, height: 280, padL: 56,
                axes: { xlabel: "pescado en el caldo", ylabel: "pescado por año" },
                params: { H: { min: 200, max: 1400, step: 50, value: 600, label: "captura anual", color: 'coral', format: (v) => `pez ${v}` } },
                curves: [{ f: (n) => growth(n), color: 'teal', width: 3 }, { f: (n, p) => p.H, color: 'coral', dash: true, width: 2.5 }],
                extra: ({ plot, p, s }) => {
                  const disc = 1 - (4 * p.H) / (RR * KK);
                  if (disc < 0) return [];
                  const n1 = (KK / 2) * (1 + Math.sqrt(disc));
                  return [s('circle', { cx: plot.X(n1), cy: plot.Y(p.H), r: 7, class: 'fl-teal' })];
                },
                readout: (p) => {
                  const disc = 1 - (4 * p.H) / (RR * KK);
                  if (disc < 0) return `La captura supera el crecimiento máximo: la población **colapsa**.`;
                  return `población estable: **${Math.round((KK / 2) * (1 + Math.sqrt(disc)))}** pescado`;
                },
                goal: (p) => p.H === (RR * KK) / 4,
                hint: r`El pico de la curva de crecimiento está en $N = K/2$. ¿Qué tan rápido está creciendo la acción allí?`,
                solution: { H: 1000 },
              },
              explain: r`La curva de crecimiento alcanza su punto máximo en $N = \frac{K}{2} = 5000$, donde agrega $\frac{rK}{4} = 1000$ peces por año: el **rendimiento máximo sostenible**. Cualquier captura mayor excede el mejor crecimiento posible y la población cae a cero. Y exactamente en el máximo, cualquier mal año o sobrepesca lleva a la población al límite, por lo que los administradores apuntan muy por debajo de ese límite.`,
            },
            {
              type: 'interactive',
              title: "Muy pocos para recuperarse",
              body: r`Con una captura fija de 750 peces al año (por debajo del máximo de 1000), hay **dos** puntos de equilibrio: donde la curva de crecimiento cruza la línea de captura. Elige el valor inicial y observe cómo se desarrollan 50 años. Encuentra el stock inicial más pequeño que sobreviva.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 50, ymin: 0, ymax: 10000, grid: false, height: 280, padL: 56, axes: { xlabel: "años", ylabel: "pez", xticks: 10, yticks: 2000 },
                params: { N0: { min: 1000, max: 9000, step: 100, value: 4000, label: "stock inicial", color: 'blue' } },
                curves: [{ f: () => 2500, color: 'coral', dash: true }, { f: () => 7500, color: 'teal', dash: true }],
                extra: ({ plot, p, s }) => [s('path', { d: fishRun(p.N0, 750).map(([t, N], i) => `${i ? 'L' : 'M'}${plot.X(t).toFixed(1)} ${plot.Y(N).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 3 })],
                readout: (p) => { const end = fishRun(p.N0, 750).slice(-1)[0][1]; return end < 1 ? "La acción **colapsa** a cero." : `Después de 50 años: **${Math.round(end)}** pescado.`; },
                goal: (p) => p.N0 >= 2500 && p.N0 <= 2600,
                hint: r`El punto de equilibrio inferior es donde $0.4N(1 - N/10000) = 750$.`,
                solution: { N0: 2600 },
              },
              explain: r`Los puntos de equilibrio están en 2500 y 7500 peces. Por encima de 2500, el crecimiento supera a la captura y la población sube al nivel **estable** de 7500. Por debajo de 2500, la captura supera al crecimiento y la caída se acelera hasta el colapso. El punto de equilibrio inferior es **inestable**: una pesquería que se vio relegada por unos años malos colapsa a pesar de que la captura es "sostenible".`,
            },
            {
              type: 'numeric',
              title: "Pescar una fracción en su lugar",
              body: r`En lugar de un número fijo, capture una **fracción** fija $E$ de la acción cada año: $\frac{dN}{dt} = rN\left(1 - \frac{N}{K}\right) - EN$. Luego, la acción se liquida en $N^* = K\left(1 - \frac{E}{r}\right)$.`,
              prompt: r`Con $r = 0.4$, $K = 10{,}000$ y $E = 0.1$ (10% anual), ¿dónde se asienta la acción?`,
              unit: "pez",
              answer: 7500,
              wrong: [{ v: 9000, why: r`$1 - \frac{E}{r} = 1 - \frac{0.1}{0.4} = 0.75$, no 0,9.` }, { v: 750, why: "Esa es la captura anual a ese nivel, el 10% de 7500." }],
              explain: r`$N^* = 10{,}000 \times (1 - 0.25) = 7500$, con una captura de $0.1 \times 7500 = 750$ al año. Si la población cae, la captura cae con ella, dándole espacio para recuperarse: este tipo de captura tiene un único equilibrio estable y no colapsa. El mejor esfuerzo es $E = \frac{r}{2}$, que ofrece el mismo rendimiento máximo de 1000.`,
            },
            {
              type: 'numeric',
              title: "La línea de peligro",
              prompt: r`La misma población ($r = 0.4$, $K = 10{,}000$) tiene ahora una captura fija de 640 peces al año. Los puntos de equilibrio resuelven $0.4N\left(1 - \frac{N}{10{,}000}\right) = 640$. ¿Cuál es el **inferior** (inestable)?`,
              hint: r`Multiplicar: $0.4N - 0.00004N^2 = 640$. Al dividir por $-0.00004$ se obtiene $N^2 - 10{,}000N + 16{,}000{,}000 = 0$. Resuelve la cuadrática (o prueba $N = 2000$).`,
              unit: "pez",
              answer: 2000,
              tol: 5,
              wrong: [{ v: 8000, tol: 5, why: "Ese es el equilibrio superior y estable. La pregunta es por el punto inferior, el punto de no retorno." }],
              explain: r`Multiplica: $N^2 - 10{,}000N + 16{,}000{,}000 = 0$, por lo que $N = \frac{10{,}000 \pm 6000}{2}$: 2000 u 8000. Una acción por encima de 2000 se recupera a 8000; uno que fue empujado por debajo de 2000 por unos pocos años malos colapsa, aunque la captura nunca cambió. Cuanto más se acerca la captura al máximo de 1000, más se acercan los dos puntos y menor es el margen de seguridad.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Los grandes bancos",
              prompt: r`Durante siglos, los Grandes Bancos frente a Terranova albergaron una de las pesquerías de bacalao más ricas del planeta. En 1992, Canadá lo cerró después de que el bacalao colapsara a alrededor del 1% de los niveles históricos. ¿Qué característica del modelo ayuda a explicar un colapso tan repentino?`,
              choices: [
                { t: "Si la captura excede la tasa máxima de crecimiento de la población, no hay ningún nivel estable y la disminución se acelera a medida que disminuyen las cifras.", ok: true },
                { t: "Las poblaciones de peces siempre se recuperan rápidamente una vez que cesa la pesca", why: "El bacalao de los Grandes Bancos se ha recuperado lentamente, décadas después. Los ecosistemas colapsados ​​pueden quedarse estancados." },
                { t: "La captura de menos peces por barco provoca el colapso", why: "Estaba afectando a demasiados, y la tecnología mejorada enmascaró el declive hasta que fue demasiado tarde." },
              ],
              explain: r`Con una captura fija superior al rendimiento máximo sostenible, la población cae, su crecimiento cae con ella y la caída se acelera. Una mejor tecnología mantuvo altas las capturas incluso cuando las poblaciones se redujeron, ocultando el peligro. Alrededor de 30.000 personas perdieron sus empleos cuando se cerró la pesquería y la recuperación ha sido lenta. Las pesquerías modernas suelen establecer las capturas como una **fracción** de la población estimada, por lo que la captura cae automáticamente a medida que la población disminuye.`,
            },
          ],
          recap: [
            "El crecimiento logístico es más rápido a la mitad de la capacidad de carga.",
            r`Máximo rendimiento sostenible $= rK/4$.`,
            "Las capturas por encima de ese nivel hacen que las acciones colapsen, como le ocurrió al bacalao de los Grandes Bancos.",
          ],
        },
      ],
    },
    {
      title: "Competencia y edad",
      summary: "Especies rivales y estructura poblacional.",
      lessons: [
        {
          id: 'competition',
          title: "Especies en competencia",
          summary: "¿Coexistir o excluir?",
          icon: 'hand',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Misma comida, mismo lugar.",
              prompt: "Dos especies comen exactamente la misma comida en el mismo lugar y una es ligeramente mejor en conseguirla. ¿Qué tiende a suceder a lo largo de muchas generaciones?",
              choices: [
                { t: "El mejor competidor eventualmente expulsa al otro.", ok: true },
                { t: "Se asientan en una división igualitaria", why: "Incluso una pequeña ventaja agrava generación tras generación." },
                { t: "Ambos mueren", why: "El ganador se queda con el suministro de alimentos para sobrevivir." },
              ],
              explain: r`En 1934, el biólogo ruso Georgy Gause cultivó dos especies de *Paramecium* en el mismo tubo de alimento: una siempre extinguía a la otra. El **principio de exclusión competitiva** dice que dos especies que compiten exactamente por el mismo recurso limitado no pueden coexistir indefinidamente. La convivencia necesita alguna diferencia en lo que necesitan.`,
            },
            {
              type: 'explain',
              title: "El modelo de competencia",
              body: r`Mide cada especie como una fracción del número que su hábitat podría sustentar por sí solo. Cada uno crece logísticamente, pero también se ve frenado por el otro:
$$\frac{dx}{dt} = x\,(1 - x - a\,y), \qquad \frac{dy}{dt} = y\,(1 - y - b\,x).$$
Los **coeficientes de competencia** $a$ y $b$ indican con qué fuerza cada especie aprieta a la otra, en comparación con el apiñamiento de su propia especie. $a = 1$ significa que un miembro de la especie $y$ es tan malo para $x$ como un $x$ más.`,
            },
            {
              type: 'interactive',
              title: "Coexistir o excluir",
              body: r`El gráfico muestra ambas poblaciones a lo largo del tiempo, comenzando con algo pequeño. Establecer los coeficientes de competencia. Encuentra entornos donde **ambas especies sobrevivan** juntas.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 60, ymin: 0, ymax: 1.1, grid: false, height: 280, axes: { xlabel: "tiempo", ylabel: "población", xticks: 10, yticks: 0.25 },
                params: {
                  a: { min: 0.2, max: 1.8, step: 0.05, value: 1.4, label: "efecto de y sobre x (a)", color: 'blue' },
                  b: { min: 0.2, max: 1.8, step: 0.05, value: 0.6, label: "efecto de x sobre y (b)", color: 'coral' },
                },
                extra: ({ plot, p, s }) => { const run = compRun(p.a, p.b); const path = (j) => run.filter((_, i) => i % 5 === 0).map((st, i) => `${i ? 'L' : 'M'}${plot.X(i * 0.1).toFixed(1)} ${plot.Y(st[j]).toFixed(1)}`).join(''); return [s('path', { d: path(0), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 3 }), s('path', { d: path(1), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 3 })]; },
                readout: (p) => {
                  if (p.a < 1 && p.b < 1) return `**Convivencia**: $x \\to ${((1 - p.a) / (1 - p.a * p.b)).toFixed(2)}$, $y \\to ${((1 - p.b) / (1 - p.a * p.b)).toFixed(2)}$`;
                  if (p.a > 1 && p.b > 1) { const [x, y] = compRun(p.a, p.b).slice(-1)[0]; return `Ambos se aprietan fuerte: el que sale adelante, gana. Aquí **${x > y ? 'x' : 'y'}** gana.`; }
                  if (p.a >= 1 && p.b <= 1) return "La especie **y** gana; x se exprime lentamente.";
                  return "La especie **x** gana; y se exprime lentamente.";
                },
                goal: (p) => p.a < 1 && p.b < 1,
                hint: "La coexistencia necesita que cada especie frene a los suyos más de lo que frena a los demás.",
                solution: { a: 0.5, b: 0.5 },
              },
              explain: r`Ambos sobreviven cuando $a < 1$ y $b < 1$: cada especie está más limitada por su propia especie que por su rival, generalmente porque usan los recursos de manera un poco diferente. Si un coeficiente excede 1 mientras que el otro está por debajo de 1, gana la especie que se aglomera más. Si **ambos** superan 1, gana quien tenga ventaja.`,
            },
            {
              type: 'numeric',
              title: "Donde se asientan",
              prompt: r`Con $a = b = 0.5$ ambas poblaciones se asientan en el mismo nivel, donde $1 - x - 0.5x = 0$. ¿Qué es? (3 decimales).`,
              hint: r`$1 - 1.5x = 0$.`,
              answer: 2 / 3,
              tol: 0.001,
              wrong: [{ v: 0.5, tol: 0.001, why: r`Resuelve $1 - x - 0.5x = 0$: $1.5x = 1$.` }, { v: 1, why: "Ese es el nivel que cada especie alcanzaría por sí sola. La competencia mantiene a ambos más bajos." }],
              explain: r`$1.5x = 1$ da $x = y = \frac23$: cada especie alcanza dos tercios de lo que alcanzaría sola. En general, la convivencia se instala en $x^* = \frac{1 - a}{1 - ab}$, $y^* = \frac{1 - b}{1 - ab}$.`,
            },
            {
              type: 'mcq',
              title: "Ventaja",
              prompt: r`Con $a = b = 1.5$ (cada especie daña a la otra más que a sí misma), el resultado depende de los números iniciales. ¿Qué tipo de situación es esta?`,
              choices: [
                { t: "Biestable: la especie que esté por delante toma el relevo.", ok: true },
                { t: "siempre coexisten", why: "Aquí cada uno aprieta más a su rival que a sí mismo, por lo que la coexistencia es inestable." },
                { t: "La especie con más descendencia siempre gana", why: "En este modelo, con coeficientes iguales, decide la ventaja." },
              ],
              explain: r`Hay un punto de coexistencia, pero es inestable, como una pelota en equilibrio sobre una cresta: una ligera ventaja crece hasta que una especie toma el control. Cuál depende de la historia. Los ecologistas llaman a esto **efectos de prioridad**: el primero en llegar a un hábitat puede excluir a los demás.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Ardillas rojas y grises",
              prompt: r`Las ardillas grises americanas, introducidas en Gran Bretaña a finales del siglo XIX, han reemplazado a la ardilla roja nativa en la mayor parte de Inglaterra. Además de competir por la comida, los grises son portadores del virus de la viruela de la ardilla que daña a los rojos, pero rara vez a los grises. En el modelo de competencia, ¿qué hace el virus?`,
              choices: [
                { t: "De hecho, aumenta el daño de los grises a los rojos (un coeficiente superior a 1), por lo que los grises ganan.", ok: true },
                { t: "Reduce el daño de los grises a los rojos.", why: "El virus hace que cada ardilla gris sea aún más dañina para las ardillas rojas." },
                { t: "No tiene ningún efecto en el modelo.", why: "Cualquier cosa que haga que una especie reduzca el crecimiento de la otra actúa como un coeficiente de competencia mayor." },
              ],
              explain: r`Los grises superan a los rojos en cuanto a alimento (especialmente las bellotas, que los rojos digieren mal) y son portadores de viruela de ardilla, lo que hace que el efecto de los grises sobre los rojos sea mucho más fuerte que el contrario. Los rojos ahora sobreviven principalmente en Escocia, Irlanda y las islas, además de áreas donde han regresado las martas, que se alimentan más de grises.`,
            },
          ],
          recap: [
            "Exclusión competitiva: no pueden coexistir competidores idénticos (Gause).",
            "En el modelo, la convivencia necesita a < 1 y b < 1: cada especie se limita más que su rival.",
            "Si ambos exceden 1, el resultado es biestable y la historia decide.",
          ],
        },
        {
          id: 'leslie',
          title: "Estructura de edad",
          summary: "Jóvenes, adultos y el factor de crecimiento.",
          icon: 'layers',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Un año después",
              body: r`Una población de aves tiene este año 100 juveniles y 50 adultos. Cada adulto cría 2 polluelos al año; la mitad de los juveniles sobreviven hasta convertirse en adultos; El 60% de los adultos sobreviven cada año.`,
              widget: {
                kind: 'figure', h: 220, label: "Un ciclo de vida de un ave: 100 juveniles y 50 adultos; la mitad de los juveniles se convierten en adultos, el 60% de los adultos sobreviven, cada adulto cría 2 polluelos", maxWidth: 520,
                draw: () => {
                  const J = [130, 110], A = [450, 110];
                  return [Dw.circle(J, 60, { fill: 'blue', stroke: 'blue' }), Dw.label(J[0], J[1] - 4, "menores", { size: 15, weight: 700 }), Dw.label(J[0], J[1] + 18, '100 now', { size: 14 }),
                    Dw.circle(A, 60, { fill: 'coral', stroke: 'coral' }), Dw.label(A[0], A[1] - 4, "adultos", { size: 15, weight: 700 }), Dw.label(A[0], A[1] + 18, '50 now', { size: 14 }),
                    Dw.pointer(J[0] + 64, J[1] - 22, A[0] - 66, A[1] - 22, 'teal', 3), Dw.label(290, 72, "la mitad sobrevive y crece", { size: 13, color: 'teal' }),
                    Dw.pointer(A[0] - 66, A[1] + 26, J[0] + 64, J[1] + 26, 'violet', 3), Dw.label(290, 160, "cada adulto cría 2 polluelos", { size: 13, color: 'violet' }),
                    ...(() => { const c = [A[0] + 52, A[1] - 62], pts = [...Array(24)].map((_, i) => Dw.onCircle(c, 28, 200 - i * 10)), p = pts[20], q = pts[23]; return [Dw.curve(pts.slice(0, 21), { color: 'ink-2', width: 2.5 }), Dw.pointer(p[0], p[1], q[0], q[1], 'ink-2', 2.5)]; })(),
                    Dw.label(A[0] - 10, 18, "El 60% de los adultos sobreviven.", { size: 13, color: 'ink-2' })];
                },
              },
              prompt: "¿Cuántos adultos habrá el próximo año?",
              hint: r`Los adultos del próximo año provienen de dos lugares: los juveniles que sobreviven y crecen ($0.5 \times 100$), más los adultos que sobreviven ($0.6 \times 50$).`,
              answer: 0.5 * 100 + 0.6 * 50,
              wrong: [{ v: 50, why: "Suma los juveniles supervivientes (la mitad de 100) a los adultos supervivientes (60% de 50)." }, { v: 100, why: r`Juveniles: $0.5 \times 100 = 50$ sobreviven. Adultos: $0.6 \times 50 = 30$ sobrevive.` }],
              explain: r`$0.5 \times 100 + 0.6 \times 50 = 50 + 30 = 80$ adultos y $2 \times 50 = 100$ nuevos juveniles. Dividir una población en **etapas** nos permite ver quién sobrevive y quién se reproduce, algo que un solo número no puede hacer.`,
            },
            {
              type: 'explain',
              title: "Etapas y matrices",
              body: r`Escribe la población como juveniles $J$ y adultos $A$. Cada año:
$$J_{\text{siguiente}} = f\,A, \qquad A_{\text{siguiente}} = s\,J + p\,A,$$
siendo $f$ = polluelos por adulto, $s$ = supervivencia juvenil, $p$ = supervivencia adulta. Patrick Leslie escribió modelos como este como **matriz** en 1945:
$$\begin{pmatrix} J \\ A \end{pmatrix}_{\text{siguiente}} = \begin{pmatrix} 0 & f \\ s & p \end{pmatrix}\begin{pmatrix} J \\ A \end{pmatrix}.$$
Cualquiera que sea la combinación inicial, después de unos años la población se establece en una proporción fija de juveniles y adultos y crece (o disminuye) en el mismo factor $\lambda$ cada año.`,
            },
            {
              type: 'interactive',
              title: "Mantenlo firme",
              body: r`La supervivencia juvenil es $s = 0.5$ y la supervivencia adulta $p = 0.6$. Las barras muestran juveniles (azul) y adultos (coral) mayores de 15 años. Elige la tasa de reproducción $f$ para que la población no crezca ni disminuya a largo plazo ($\lambda = 1$).`,
              widget: {
                kind: 'graph', xmin: -0.7, xmax: 15.7, ymin: 0, ymax: 40, grid: false, height: 280, axes: { xlabel: "año", ylabel: "pájaros", xticks: 5, yticks: 10, xAt: -0.7 },
                params: { f: { min: 0.2, max: 2, step: 0.05, value: 1.1, label: "polluelos por adulto (f)", color: 'teal' } },
                extra: ({ plot, p, s }) => stages(p.f, 0.5, 0.6).flatMap(([J, A], i) => [
                  s('rect', { x: plot.X(i - 0.38), y: plot.Y(Math.min(40, J)), width: plot.X(0.36) - plot.X(0), height: plot.Y(0) - plot.Y(Math.min(40, J)), class: 'fl-blue' }),
                  s('rect', { x: plot.X(i + 0.02), y: plot.Y(Math.min(40, A)), width: plot.X(0.36) - plot.X(0), height: plot.Y(0) - plot.Y(Math.min(40, A)), class: 'fl-coral' }),
                ]),
                readout: (p) => { const L = lambda(p.f, 0.5, 0.6); return `Factor de crecimiento de largo plazo λ = **${L.toFixed(3)}** por año (${L > 1.0005 ? "creciendo" : L < 0.9995 ? "encogiéndose" : "constante"})`; },
                goal: (p) => Math.abs(lambda(p.f, 0.5, 0.6) - 1) < 0.001,
                hint: r`Para $\lambda = 1$, cada adulto debe reemplazarse exactamente a sí mismo: los adultos perdidos cada año ($1 - p$) deben ser iguales a los adultos nuevos por adulto ($f \times s$).`,
                solution: { f: 0.8 },
              },
              explain: r`Necesidades constantes $1 - p = fs$: cada año muere el 40% de los adultos, por lo que cada adulto debe producir $0.4$ nuevos adultos, de los que se necesitan $f = \frac{0.4}{0.5} = 0.8$ polluelos. Observa las primeras oscilaciones: la mezcla inicial (todos adultos) no es la proporción establecida, por lo que los primeros años se exceden o no se alcanzan antes de que el patrón se afiance.`,
            },
            {
              type: 'numeric',
              title: "El factor de crecimiento",
              body: r`El factor de crecimiento a largo plazo de este modelo es $\lambda = \dfrac{p + \sqrt{p^2 + 4fs}}{2}$.`,
              prompt: r`¿Qué es $\lambda$ para $f = 3$, $s = 0.5$, $p = 0.5$?`,
              answer: 1.5,
              tol: 0.001,
              wrong: [{ v: 2, why: r`$\sqrt{0.25 + 6} = 2.5$, luego $(0.5 + 2.5)/2$.` }, { v: 2.5, why: "No olvides agregar p y reducir a la mitad." }],
              explain: r`$\frac{0.5 + \sqrt{0.25 + 6}}{2} = \frac{0.5 + 2.5}{2} = 1.5$: la población crece un 50% anual una vez que se asienta. (En lenguaje matricial, $\lambda$ es el **valor propio** más grande de la matriz de Leslie, una idea que conocerá en el curso de Álgebra lineal).`,
            },
            {
              type: 'mcq',
              title: "¿Qué número importa más?",
              prompt: r`Los conservacionistas que intentaron salvar a las tortugas bobas en la década de 1980 descubrieron que proteger los nidos en las playas (más crías) sirvió de poco. Un modelo escénico demostró que algo más importaba mucho más. ¿Qué?`,
              choices: [
                { t: "Supervivencia de grandes juveniles y adultos que se ahogaban en redes de pesca de camarones", ok: true },
                { t: "El número de huevos por nido.", why: "Las tortugas ponen muchos huevos, pero sobreviven tan pocas crías que los huevos adicionales apenas cambian λ." },
                { t: "La temperatura de la arena.", why: "La temperatura de la arena determina el sexo de las crías, pero el modelo apunta a la supervivencia de las tortugas más viejas." },
              ],
              explain: r`Un modelo de etapa de tortuga boba de 1987 mostró que $\lambda$ era más **sensible** a la supervivencia de grandes juveniles y adultos, que tardan décadas en madurar y estaban muriendo en las redes de arrastre de camarón. Esto ayudó a impulsar leyes que exigen dispositivos excluidores de tortugas en las redes. Los modelos escénicos muestran dónde el esfuerzo vale más la pena.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Crecimiento diez veces mayor",
              prompt: r`Una población comienza a crecer en un factor $\lambda = 1.5$ cada año. ¿Aproximadamente cuántos años se necesitan para crecer diez veces? (1 decimal).`,
              hint: r`Necesitas $1.5^t = 10$. Tomar registros: $t = \frac{\log 10}{\log 1.5}$.`,
              unit: "años",
              answer: Math.log(10) / Math.log(1.5),
              tol: 0.05,
              wrong: [{ v: 10 / 1.5, tol: 0.1, why: r`El crecimiento es multiplicativo: resuelva $1.5^n = 10$, entonces $n = \frac{\log 10}{\log 1.5}$.` }, { v: 6, why: r`$1.5^6 \approx 11.4$ ya es más de 10. Utilice logaritmos para obtener una respuesta precisa.` }],
              explain: r`$1.5^n = 10$ le da años a $n = \frac{\ln 10}{\ln 1.5} \approx 5.7$. Sin límites, la población se multiplicaría por diez cada 5,7 años: mil veces en 17. Por eso las poblaciones reales siempre acaban limitadas por la comida, el espacio o los depredadores, como en los modelos logísticos y depredador-presa.`,
            },
          ],
          recap: [
            "Los modelos estructurados por etapas rastrean a jóvenes y adultos por separado (matrices de Leslie).",
            "La población se asienta en una mezcla estable y crece en un factor λ cada año.",
            "λ = 1 significa que cada adulto se reemplaza exactamente a sí mismo; El análisis de sensibilidad muestra qué tasa de supervivencia es más importante.",
          ],
        },
      ],
    },
    {
      title: "Umbrales de supervivencia",
      summary: "Cuando las poblaciones pequeñas o los hábitats pequeños están condenados.",
      lessons: [
        {
          id: 'allee',
          title: "Muy pocos para sobrevivir",
          summary: "El efecto Alle",
          icon: 'flame',
          steps: [
            {
              type: 'explain',
              title: "Seguridad en números",
              body: r`En el modelo logístico, una población pequeña crece más rápido por individuo: mucho espacio, poca competencia. Pero muchas especies **se necesitan unas a otras**: para encontrar pareja, para cazar o defenderse en grupos, para polinizar. Cuando los números caen demasiado bajo, a cada individuo le va **peor**. Este es el **efecto Allee**, en honor al ecologista Warder Clyde Allee.

Un modelo simple añade un umbral $A$ al crecimiento logístico:
$$\frac{dN}{dt} = rN\left(\frac{N}{A} - 1\right)\left(1 - \frac{N}{K}\right)$$
Entre $A$ y la capacidad de carga $K$ la población crece; por debajo de $A$ el factor medio es negativo y se reduce.`,
            },
            {
              type: 'mcq',
              title: "Debajo de la línea",
              prompt: r`Con $A = 200$ y $K = 1000$ se deja una población de 150 animales tras un duro invierno. ¿Qué predice el modelo?`,
              choices: [
                { t: "Cae hasta la extinción, incluso sin más amenazas.", ok: true },
                { t: "Se recupera lentamente hasta 1.000.", why: r`Por debajo de $A$, el factor $\frac{N}{A} - 1$ es negativo, por lo que la tasa de crecimiento es negativa.` },
                { t: "se queda en 150", why: "Sólo los equilibrios 0, A y K permanecen. 150 no es ninguno de ellos." },
              ],
              explain: r`Por debajo del umbral, la población se reduce, lo que empeora aún más las cosas, y cae en espiral hasta cero. $N = A$ es un equilibrio **inestable**: un punto de inflexión entre la recuperación y el colapso.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "A ambos lados del punto de inflexión",
              body: r`Elige una población inicial y sígala durante 30 años (con $r = 0.5$ por año, $A = 200$, $K = 1000$). Las curvas tenues parten de otros valores.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 30, ymin: 0, ymax: 1100, grid: false, height: 270, axes: { xlabel: "años", ylabel: "población", xticks: 5, yticks: 200 },
                params: { N0: { min: 20, max: 1000, step: 5, value: 230, label: "población inicial", color: 'coral' } },
                curves: [{ f: () => 200, color: 'muted', dash: true }, { f: () => 1000, color: 'teal', dash: true }],
                extra: ({ plot, p, s }) => { const path = (run) => run.filter((_, i) => i % 5 === 0).map(([t, n], i) => `${i ? 'L' : 'M'}${plot.X(t).toFixed(1)} ${plot.Y(n).toFixed(1)}`).join(''); const out = [100, 180, 220, 400, 700].map((n) => s('path', { d: path(alleeRun(n)), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.2, opacity: 0.5 })); out.push(s('path', { d: path(alleeRun(p.N0)), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 3 })); return out; },
                readout: (p) => { const run = alleeRun(p.N0), end = run[run.length - 1][1]; return `después de 30 años: **${Math.round(end)}** animales · ${end < 1 ? "extinto" : end > 900 ? "prosperando cerca de K" : p.N0 < 200 ? "colapsando" : "recuperandose"}`; },
              },
              after: r`A partir de 190 habitantes, la población se extingue lentamente; a partir de 210 se recupera lentamente. Cerca del umbral todo sucede lentamente, por lo que una población justo por debajo de él puede parecer estable durante años cuando en realidad está condenada.`,
            },
            {
              type: 'numeric',
              title: "Crecimiento a 600",
              prompt: r`Con $r = 0.5$, $A = 200$ y $K = 1000$, ¿a qué velocidad crece una población de 600 animales por año?`,
              answer: 240,
              wrong: [{ v: 120, why: r`Marca cada factor: $0.5 \times 600 \times (3 - 1) \times (1 - 0.6)$.` }],
              explain: r`$0.5 \times 600 \times \left(\frac{600}{200} - 1\right)\left(1 - \frac{600}{1000}\right) = 0.5 \times 600 \times 2 \times 0.4 = 240$ por año.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "¿Cuánto podemos tomar?",
              prompt: r`Ahora coseche animales $H$ todos los años. La población sólo puede mantenerse estable cuando la curva de crecimiento llega hasta la línea de cosecha. Encuentra la **mayor cosecha de números enteros** que aún deje una población estable y sobreviviente.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1050, ymin: -150, ymax: 330, grid: false, height: 270, axes: { xlabel: "población norte", ylabel: "crecimiento por año", xticks: 200, yticks: 100, xlabelBelow: 'edge' },
                params: { H: { min: 0, max: 330, step: 1, value: 100, label: "cosecha", color: 'coral', format: (v) => `${v} por año` } },
                curves: [{ f: (x) => allee(x), color: 'violet', width: 3 }, { f: (x, p) => p.H, color: 'coral', dash: true }],
                readout: (p) => { const roots = []; for (let n = 200; n < 1000; n += 0.5) if ((allee(n) - p.H) * (allee(n + 0.5) - p.H) <= 0) roots.push(n); return roots.length >= 2 ? `estados estables en **${Math.round(roots[0])}** (punto de inflexión) y **${Math.round(roots[roots.length - 1])}** (estable)` : roots.length === 1 ? "simplemente tocando: un frágil estado estable" : "**sin estado estacionario**: cualquier población colapsa"; },
                goal: (p) => p.H === 262,
                hint: "Encuentra la parte superior de la curva de crecimiento.",
                solution: { H: 262 },
              },
              explain: r`La curva alcanza un máximo de aproximadamente **262** por año (en $N \approx 705$). Una cosecha por encima de eso no tiene ningún estado estable, e incluso por debajo de él el punto de inflexión aumenta: en $H = 150$ es alrededor de 443. La cosecha intensa no sólo reduce la población, sino que eleva su punto de no retorno, por lo que un mal año ahora puede acabar con ella.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "La paloma migratoria",
              prompt: r`En 1870 todavía había millones de palomas migratorias que anidaban en vastas colonias. La caza los redujo y en unas pocas décadas se extinguieron, aunque quedaron miles cuando la caza disminuyó. ¿Qué explicación se ajusta al modelo de Allee?`,
              choices: [
                { t: "Necesitaban colonias enormes para reproducirse con éxito, por lo que su umbral A era muy grande.", ok: true },
                { t: "Miles de pájaros siempre son muy pocos para sobrevivir.", why: "Muchas especies se recuperan de unos pocos miles o incluso de unas pocas docenas. Depende del umbral." },
                { t: "El modelo dice que la caza nunca puede causar la extinción", why: "Al contrario: una vez que el número cae por debajo del umbral, se produce la extinción incluso sin más caza." },
              ],
              explain: r`Una especie cuya reproducción depende de colonias enormes tiene un $A$ grande. Una vez que las cifras cayeron por debajo de ese nivel, la caída continuó sin más caza. Los biólogos conservacionistas ahora vigilan esos umbrales; el colapso del bacalao del norte se ha relacionado con efectos similares.`,
            },
          ],
          recap: [
            "El efecto Allee: por debajo de un umbral A, el crecimiento per cápita se vuelve negativo.",
            "N = A es un punto de inflexión inestable entre la recuperación y la extinción.",
            "La cosecha eleva el punto de inflexión; por encima del crecimiento máximo, no sobrevive ningún estado estacionario.",
          ],
        },
        {
          id: 'metapop',
          title: "Parches y extinción",
          summary: "El modelo de metapoblación de Levins",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Una población de poblaciones",
              body: r`Muchas especies viven en **parches** dispersos de hábitat: estanques, prados, bosques. Una población local puede extinguirse y una zona vacía puede ser recolonizada a partir de otras ocupadas. En 1969, Richard Levins modeló la fracción $p$ de parches ocupados:
$$\frac{dp}{dt} = c\,p\,(1 - p) - e\,p$$
La colonización necesita tanto zonas ocupadas (para enviar inmigrantes) como zonas vacías (para recibirlos), lo que da $c\,p(1-p)$. Cada parcela ocupada se extingue a un ritmo $e$.`,
            },
            {
              type: 'numeric',
              title: "El equilibrio",
              prompt: r`Configurar $\frac{dp}{dt} = 0$ (con $p > 0$) da $p^* = 1 - \frac{e}{c}$. Con una tasa de colonización $c = 0.5$ y una tasa de extinción $e = 0.1$ por año, ¿qué fracción de parches está ocupada en equilibrio?`,
              answer: 0.8,
              tol: 0.001,
              wrong: [{ v: 0.2, why: r`Ese es $\frac{e}{c}$. La fracción ocupada es $1 - \frac{e}{c}$.` }],
              explain: r`$p^* = 1 - \frac{0.1}{0.5} = 0.8$. Incluso con parches que desaparecen todo el tiempo, el 80% permanece ocupado: las extinciones se equilibran con la recolonización.`,
            },
            { /*anim:populations*/
              type: 'explain',
              kicker: "Explora",
              title: "Parches que se encienden y apagan",
              body: r`Cien parches de hábitat con $c = 0.5$ y $e = 0.1$ por año, comenzando con solo cinco ocupados. Cada parcela ocupada tiene un 10% de posibilidades de desaparecer al año; cada uno vacío es colonizado a un ritmo establecido por la cantidad de parches ocupados. A la derecha, la fracción {teal: ocupó} más de 40 años.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.2, xmax: 22.4, ymin: -1.4, ymax: 10.3, grid: false, axes: false, maxWidth: 620,
                animate: { param: 't', speed: 4, max: 172, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const F = patchSim(), k = Math.min(160, Math.floor(p.t)), occ = F[k], w = plot.X(1) - plot.X(0) - 3, els = [];
                  occ.forEach((o, i) => els.push(s('rect', { x: plot.X(i % 10) + 1.5, y: plot.Y(((i / 10) | 0) + 1) + 1.5, width: w, height: w, rx: 3, class: o ? 'fl-teal' : 'fl-card', stroke: 'var(--line-2)' })));
                  // the chart: years 0 to 40 across x = 11.5 to 22, fraction 0 to 1 up y = 0 to 10
                  const cx = (yr) => plot.X(11.5 + (10.5 * yr) / 40), cy = (f) => plot.Y(10 * f);
                  els.push(s('line', { x1: cx(0), x2: cx(40), y1: cy(0), y2: cy(0), stroke: 'var(--axis)', 'stroke-width': 1.3 }));
                  els.push(s('line', { x1: cx(0), x2: cx(0), y1: cy(0), y2: cy(1), stroke: 'var(--axis)', 'stroke-width': 1.3 }));
                  els.push(s('line', { x1: cx(0), x2: cx(40), y1: cy(0.8), y2: cy(0.8), stroke: 'var(--ink-3)', 'stroke-width': 1.3, 'stroke-dasharray': '5 4' }));
                  els.push(s('text', { x: cx(0) - 6, y: cy(0.8) + 4, 'text-anchor': 'end', class: 'tick', text: '0.8' }));
                  els.push(s('text', { x: cx(0) - 6, y: cy(0) + 4, 'text-anchor': 'end', class: 'tick', text: '0' }));
                  els.push(s('text', { x: cx(40), y: cy(0) + 16, 'text-anchor': 'end', class: 'tick', text: "40 años" }));
                  const pts = [];
                  for (let j = 0; j <= k; j++) pts.push(`${j ? 'L' : 'M'}${cx(j / 4).toFixed(1)} ${cy(F[j].filter(Boolean).length / 100).toFixed(1)}`);
                  els.push(s('path', { d: pts.join(''), fill: 'none', stroke: 'var(--teal)', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
                  return els;
                },
                readout: (p) => { const k = Math.min(160, Math.floor(p.t)); return `año ${fix(k / 4, 1)} · ${patchSim()[k].filter(Boolean).length} de 100 parches ocupados`; },
              },
              after: r`Ningún parche es seguro: todos siguen desapareciendo y siendo recolonizados. Sin embargo, el total sube y luego ronda el equilibrio $p^* = 0.8$, moviéndose un poco porque los parches son pocos. La especie persiste como una **red**, no en un solo lugar, por lo que cortar los vínculos entre parches puede condenarla.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Destruyendo el hábitat",
              prompt: r`Ahora destruye una fracción $D$ de los parches de forma permanente. La colonización sólo puede llegar a los supervivientes, por eso $\frac{dp}{dt} = c\,p\,(1 - D - p) - e\,p$ y $p^* = 1 - D - \frac{e}{c}$. Los cuadrados grises se destruyen y los verdes se ocupan en el equilibrio. Encuentra la destrucción **más pequeña** que extingue la especie.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 10, ymin: 0, ymax: 10, grid: false, axes: false, maxWidth: 320, pad: 6,
                params: { D: { min: 0, max: 1, step: 0.01, value: 0.3, label: "hábitat destruido", color: 'ink', format: (v) => `${Math.round(v * 100)}%` } },
                extra: ({ plot, p, s }) => { const nd = Math.round(p.D * 100), ps = Math.max(0, 1 - p.D - 0.2), no = Math.round(ps * 100), w = plot.X(1) - plot.X(0) - 3; return PATCH_ORDER.map((k, i) => s('rect', { x: plot.X(k % 10) + 1.5, y: plot.Y(((k / 10) | 0) + 1) + 1.5, width: w, height: w, rx: 3, class: i < nd ? 'fl-muted' : i < nd + no ? 'fl-teal' : 'fl-card', stroke: 'var(--line-2)', opacity: i < nd ? 0.5 : 1 })); },
                readout: (p) => { const ps = Math.max(0, 1 - p.D - 0.2); return `hábitat restante **${Math.round((1 - p.D) * 100)}%** · ocupado en equilibrio **${Math.round(ps * 100)}%** de todos los parches${ps <= 0 ? " · **extinto**" : ''}`; },
                goal: (p) => Math.abs(p.D - 0.8) < 0.005,
                hint: r`La extinción llega cuando $1 - D - \frac{e}{c}$ llega a 0, con $\frac{e}{c} = 0.2$.`,
                solution: { D: 0.8 },
              },
              explain: r`En $D = 0.8$ la especie desaparece, aunque **el 20% de su hábitat sigue intacto**. Cada parche destruido elimina a los ocupantes y también a un objetivo para la colonización, por lo que la balanza se inclina hacia la extinción antes de que se acabe el hábitat. Cada 1% de hábitat perdido reduce las áreas ocupadas en un 1% del total.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Deuda de extinción",
              body: r`Comience en el equilibrio no perturbado ($p = 0.8$), luego destruya una fracción aleatoria $D$ de los parches en el año 0 (llevando a sus ocupantes con ellos) y observe cómo responde la fracción ocupada.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 100, ymin: 0, ymax: 0.9, grid: false, height: 260, axes: { xlabel: "años después de la destrucción", ylabel: "fracción de parches ocupados", xticks: 20, yticks: 0.2 },
                params: { D: { min: 0, max: 0.95, step: 0.01, value: 0.75, label: "hábitat destruido", color: 'coral', format: (v) => `${Math.round(v * 100)}%` } },
                curves: [{ f: (x, p) => Math.max(0, 0.8 - p.D), color: 'muted', dash: true }],
                extra: ({ plot, p, s }) => { const run = levinsRun(p.D, 0.5, 0.1, 0.8 * (1 - p.D)); return [s('path', { d: run.filter((_, i) => i % 4 === 0).map(([t, v], i) => `${i ? 'L' : 'M'}${plot.X(t).toFixed(1)} ${plot.Y(v).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 3 })]; },
                readout: (p) => { const run = levinsRun(p.D, 0.5, 0.1, 0.8 * (1 - p.D)); return `ocupada después de 10 años: **${(100 * run[200][1]).toFixed(0)}%** · después de 100 años: **${(100 * run[run.length - 1][1]).toFixed(1)}%** · eventual: ${(100 * Math.max(0, 0.8 - p.D)).toFixed(0)}%`; },
              },
              after: r`Más allá del umbral, el declive puede ser lento: con un 82% destruido, alrededor del 8% de las zonas siguen ocupadas después de 10 años y la especie persiste durante un siglo, pero su destino está sellado. Los ecologistas llaman a esto una **deuda de extinción**: las especies que todavía existen hoy en día pueden estar comprometidas a desaparecer debido al hábitat perdido hace décadas.`,
            },
            {
              type: 'mcq',
              title: "Leyendo la deuda",
              prompt: r`Un bosque estaba muy fragmentado hace 40 años, pero los estudios actuales todavía encuentran la mayoría de sus especies de aves originales. ¿Qué sugiere el modelo de metapoblación?`,
              choices: [
                { t: "Es posible que algunos de ellos todavía estén camino de la extinción; la pérdida total puede tardar muchas décadas en aparecer", ok: true },
                { t: "La fragmentación evidentemente no perjudicó", why: "Cerca del umbral el descenso es muy lento. La presencia hoy no garantiza la persistencia." },
                { t: "La especie debe haberse adaptado", why: "Es posible, pero el modelo muestra que se espera un lento declive incluso sin adaptación." },
              ],
              explain: r`El modelo muestra que los efectos de la pérdida de hábitat pueden ir muy por detrás de la pérdida misma. Restaurar el hábitat mientras las especies todavía están presentes puede “pagar” la deuda antes de que venza.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Medio paisaje",
              prompt: r`Una especie tiene $c = 0.4$ y $e = 0.1$ por año. La mitad de sus parches de hábitat están destruidos ($D = 0.5$). En el nuevo equilibrio, ¿qué porcentaje de los parches **supervivientes** están ocupados?`,
              hint: r`$p^* = 1 - D - \frac{e}{c} = 1 - 0.5 - 0.25$ de **todos** los parches. Sólo la mitad de los parches sobreviven, así que divídalos por 0,5.`,
              unit: '%',
              answer: 50,
              tol: 0.5,
              wrong: [{ v: 25, why: r`Esa es la fracción de **todos** los parches: $1 - 0.5 - 0.25 = 0.25$. Divide por la mitad superviviente.` }, { v: 75, why: r`Ese es el nivel sin perturbaciones, $1 - \frac{e}{c}$.` }],
              explain: r`$p^* = 1 - 0.5 - \frac{0.1}{0.4} = 0.25$ de todos los parches, que es $0.25 / 0.5 = $ **50%** de los supervivientes, frente al 75% anterior. Perder la mitad del hábitat cuesta mucho más que la mitad de la población: la ocupación de todas las zonas cae de 0,75 a 0,25.`,
            },
          ],
          recap: [
            r`Modelo de Levins: $\frac{dp}{dt} = c\,p(1 - D - p) - e\,p$, entonces $p^* = 1 - D - \frac{e}{c}$.`,
            "Una especie puede extinguirse mientras permanezca parte de su hábitat.",
            "Cerca del umbral, el descenso es lento: una deuda en extinción.",
          ],
        },
      ],
    },
  ],
};
