import { fix } from '../lib/svg.js';

const r = String.raw;
// live readouts keep a fixed d decimals, so they never change length (DESIGN.md, Live numbers)
const f2 = (v, d = 2) => fix(v, d);
const XY = { xlabel: 'x', ylabel: 'y' };

// Numerically trace the solution of dy/dx = F(x, y) through (x0, y0), using RK4.
// Returns a function of x (NaN where the solution has left the window).
const traceCache = new Map();
function trace(key, F, x0, y0, xmin, xmax, lim = 60) {
  const k = `${key}|${x0}|${y0}|${xmin}|${xmax}`;
  if (traceCache.has(k)) return traceCache.get(k);
  const h = 0.01;
  const run = (dir) => {
    const pts = [[x0, y0]];
    let x = x0, y = y0;
    while ((dir > 0 ? x < xmax : x > xmin) && Math.abs(y) < lim) {
      const s = dir * h;
      const k1 = F(x, y), k2 = F(x + s / 2, y + (s * k1) / 2), k3 = F(x + s / 2, y + (s * k2) / 2), k4 = F(x + s, y + s * k3);
      y += (s * (k1 + 2 * k2 + 2 * k3 + k4)) / 6;
      x += s;
      pts.push([x, y]);
    }
    return pts;
  };
  const pts = [...run(-1).reverse(), ...run(1).slice(1)];
  const fn = (x) => {
    if (x < pts[0][0] || x > pts[pts.length - 1][0]) return NaN;
    const i = Math.min(pts.length - 2, Math.max(0, Math.floor((x - pts[0][0]) / h)));
    const [xa, ya] = pts[i], [xb, yb] = pts[i + 1];
    return ya + ((yb - ya) * (x - xa)) / (xb - xa || 1);
  };
  traceCache.set(k, fn);
  return fn;
}

// short slope segments at grid points
function slopeField(plot, s, F, { step = 0.5, len = 0.32 } = {}) {
  const els = [];
  for (let x = Math.ceil(plot.xmin / step) * step; x <= plot.xmax + 1e-9; x += step) {
    for (let y = Math.ceil(plot.ymin / step) * step; y <= plot.ymax + 1e-9; y += step) {
      const m = F(x, y);
      if (!isFinite(m)) continue;
      const dx = len / Math.sqrt(1 + m * m) / 2, dy = m * dx;
      els.push(s('line', { x1: plot.X(x - dx), y1: plot.Y(y - dy), x2: plot.X(x + dx), y2: plot.Y(y + dy), stroke: 'var(--ink-3)', 'stroke-width': 2, 'stroke-linecap': 'round', opacity: 0.5 }));
    }
  }
  return els;
}

const FIELDS = [
  { tex: r`\dfrac{dy}{dx} = x`, F: (x) => x },
  { tex: r`\dfrac{dy}{dx} = y`, F: (x, y) => y },
  { tex: r`\dfrac{dy}{dx} = x - y`, F: (x, y) => x - y },
];

// damped oscillator x'' + 2g x' + w0^2 x = 0, x(0) = 1, x'(0) = 0
function damped(t, g, w0) {
  if (g < w0 - 1e-9) {
    const wd = Math.sqrt(w0 * w0 - g * g);
    return Math.exp(-g * t) * (Math.cos(wd * t) + (g / wd) * Math.sin(wd * t));
  }
  if (Math.abs(g - w0) <= 1e-9) return Math.exp(-g * t) * (1 + g * t);
  const q = Math.sqrt(g * g - w0 * w0), r1 = -g + q, r2 = -g - q;
  return (r2 * Math.exp(r1 * t) - r1 * Math.exp(r2 * t)) / (r2 - r1);
}

// pendulum θ'' = −sin θ (units where g/L = 1): trajectory from (θ0, ω0), RK4
function pendulumPath(th0, w0, T = 14, h = 0.02) {
  const f = (th, w) => [w, -Math.sin(th)];
  let th = th0, w = w0;
  const pts = [[th, w]];
  for (let t = 0; t < T; t += h) {
    const [a1, b1] = f(th, w), [a2, b2] = f(th + (h / 2) * a1, w + (h / 2) * b1), [a3, b3] = f(th + (h / 2) * a2, w + (h / 2) * b2), [a4, b4] = f(th + h * a3, w + h * b3);
    th += (h / 6) * (a1 + 2 * a2 + 2 * a3 + a4);
    w += (h / 6) * (b1 + 2 * b2 + 2 * b3 + b4);
    pts.push([th, w]);
    if (Math.abs(th) > 4) break;
  }
  return pts;
}
const pendE = (th, w) => (w * w) / 2 - Math.cos(th);

// exact solutions of y' = y(3 - y): y = 3y0 e^{3t} / (3 - y0 + y0 e^{3t})
const LOGI_START = [-0.06, 0.04, 0.3, 0.9, 1.6, 2.3, 2.8, 3.4, 4.1, 4.8];
const logiY = (y0, t) => { const g = Math.exp(3 * t), d = 3 - y0 + y0 * g; return d <= 0 ? -Infinity : (3 * y0 * g) / d; };

export default {
  id: 'diffeq',
  subject: 'math',
  title: "Ecuaciones diferenciales",
  level: "Avanzado",
  cover: 'diffeq',
  tagline: "Ecuaciones sobre cambio: crecimiento, enfriamiento, poblaciones, oscilaciones, retratos de fase y mezcla.",
  description: r`La mayoría de las leyes de la naturaleza no dicen qué **es** algo. Dicen cómo **cambia**. Aprenda a leer campos de pendientes, ponga a trabajar el número $e$, modele el café enfriado, las poblaciones en crecimiento y los tanques de mezcla, resuelva ecuaciones paso a paso con el método de Euler, vea por qué los resortes rebotan y los amortiguadores no, y dibuje el retrato de fase de un péndulo.`,
  prereq: "Cálculo: integrales",
  chapters: [
    {
      title: "Ecuaciones sobre el cambio",
      summary: "Campos de pendientes y exponenciales.",
      lessons: [
        {
          id: 'slope-fields',
          title: "Campos en pendiente",
          summary: "Siguiendo las flechas",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Una ecuación para una tasa",
              body: r`Una **ecuación diferencial** vincula una cantidad con su tasa de cambio. Por ejemplo,
$$\frac{dy}{dx} = x$$
dice "en cada punto, la pendiente de $y$ es igual a $x$". Su solución no es un número. Es toda una **función**, y aquí $y = \tfrac12 x^2 + C$ funciona para cualquier constante $C$: su derivada es $x$.

Entonces hay toda una **familia** de soluciones. Al elegir un punto de partida, se elige a un miembro de la familia.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Campos en pendiente",
              body: r`En cada punto de la cuadrícula, un guión corto muestra la pendiente que exige la ecuación allí. Una curva solución debe seguir los guiones en todas partes. Arrastra el punto de partida y cambia de ecuaciones.`,
              widget: {
                kind: 'graph', equal: true, xmin: -4, xmax: 4, ymin: -3, ymax: 3, grid: 1, axes: XY, maxWidth: 600,
                params: {
                  i: { min: 0, max: 2, step: 1, value: 2, label: "ecuación", color: 'violet', format: (v) => ['dy/dx = x', 'dy/dx = y', 'dy/dx = x − y'][v] },
                  x0: { min: -4, max: 4, step: 0.25, value: -2, slider: false },
                  y0: { min: -3, max: 3, step: 0.25, value: 2, slider: false },
                },
                curves: [{ f: (x, p) => trace(p.i, FIELDS[p.i].F, p.x0, p.y0, -4.2, 4.2)(x), color: 'blue', width: 4 }],
                extra: ({ plot, p, s }) => slopeField(plot, s, FIELDS[p.i].F),
                points: [{ x: (p) => p.x0, y: (p) => p.y0, drag: { x: 'x0', y: 'y0' }, color: 'coral' }],
                readout: (p) => r`$${FIELDS[p.i].tex}$, comenzando en $(${f2(p.x0)}, ${f2(p.y0)})$`,
              },
              after: r`Para $\dfrac{dy}{dx} = x - y$, cada solución se dibuja hacia la línea $y = x - 1$, dondequiera que comience. Un campo de pendiente muestra el comportamiento de **todas** las soluciones a la vez, antes de resolver nada.`,
            },
            {
              type: 'interactive',
              title: "Golpea el objetivo",
              prompt: r`Para $\dfrac{dy}{dx} = x$, arrastre el punto inicial hacia arriba o hacia abajo en el eje $y$ para que la solución pase por el punto verde $(2, 3)$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -4, xmax: 4, ymin: -3, ymax: 4, grid: 1, axes: XY, maxWidth: 600,
                params: { y0: { min: -3, max: 4, step: 0.5, value: -1, slider: false } },
                curves: [{ f: (x, p) => 0.5 * x * x + p.y0, color: 'blue', width: 4 }],
                extra: ({ plot, s }) => [...slopeField(plot, s, (x) => x), s('circle', { cx: plot.X(2), cy: plot.Y(3), r: 9, class: 'fl-green' })],
                points: [{ x: () => 0, y: (p) => p.y0, drag: { y: 'y0' }, color: 'coral' }],
                readout: (p) => r`$y = \tfrac12 x^2 ${p.y0 < 0 ? '-' : '+'} ${f2(Math.abs(p.y0), 1)}$`,
                goal: (p) => p.y0 === 1,
                hint: r`Las soluciones son $y = \tfrac12 x^2 + C$. ¿Qué $C$ le da a $y = 3$ y $x = 2$?`,
                solution: { y0: 1 },
              },
              explain: r`$3 = \tfrac12(2)^2 + C = 2 + C$, entonces $C = 1$. Una condición inicial como esta se llama **condición inicial**: selecciona una curva de la familia.`,
            },
            {
              type: 'numeric',
              title: "Leer una pendiente",
              prompt: r`Para la ecuación diferencial $\dfrac{dy}{dx} = x + y$, ¿cuál es la pendiente de la curva solución que pasa por el punto $(1, 2)$?`,
              answer: 3,
              wrong: [{ v: 2, why: r`La pendiente depende tanto de $x$ como de $y$: $1 + 2$.` }],
              explain: r`Simplemente sustituya: $\frac{dy}{dx} = 1 + 2 = 3$. Una ecuación diferencial te indica la pendiente en cada punto, sin decirte la curva. Dibujar esas pendientes en todas partes da el campo de pendientes.`,
            },
            {
              type: 'numeric',
              title: "Líneas de equilibrio",
              prompt: r`Para $\frac{dy}{dt} = y(3 - y)$, la pendiente es cero a lo largo de las líneas horizontales donde las soluciones permanecen constantes. Aparte de $y = 0$, ¿en qué valor de $y$ existe tal equilibrio?`,
              answer: 3,
              explain: r`$y(3 - y) = 0$ cuando $y = 0$ o $y = 3$. En el terreno de pendiente estas líneas son planas; las soluciones entre ellas aumentan hacia 3, que es un equilibrio estable (una capacidad de carga).`,
            },
            { /*anim:diffeq*/
              type: 'explain',
              kicker: "Explora",
              title: "Fluyendo por el campo",
              body: r`El campo de pendiente de $\dfrac{dy}{dt} = y(3 - y)$, con diez soluciones lanzadas a la vez desde diferentes valores iniciales. Mira adónde van.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 3, ymin: -1, ymax: 5.2, grid: false, height: 320, clipExtra: true, axes: { xlabel: 't', ylabel: 'y' },
                animate: { param: 't', speed: 0.6, max: 3.8, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const T = Math.min(3, p.t), els = [];
                  for (let t = 0.15; t < 3; t += 0.3) for (let y = -0.75; y < 5.2; y += 0.5) {
                    const dx = plot.X(t + 0.01) - plot.X(t), dy = plot.Y(y + 0.01 * y * (3 - y)) - plot.Y(y), L = Math.hypot(dx, dy) / 8;
                    els.push(s('line', { x1: plot.X(t) - dx / L, y1: plot.Y(y) - dy / L, x2: plot.X(t) + dx / L, y2: plot.Y(y) + dy / L, stroke: 'var(--line-2)', 'stroke-width': 1.6, 'stroke-linecap': 'round' }));
                  }
                  els.push(s('line', { x1: plot.X(0), x2: plot.X(3), y1: plot.Y(3), y2: plot.Y(3), stroke: 'var(--teal)', 'stroke-width': 2, 'stroke-dasharray': '7 5' }));
                  els.push(s('line', { x1: plot.X(0), x2: plot.X(3), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--coral)', 'stroke-width': 2, 'stroke-dasharray': '7 5' }));
                  for (const y0 of LOGI_START) {
                    const pts = [];
                    for (let i = 0; i <= 120; i++) { const t = (T * i) / 120, y = logiY(y0, t); if (y < -1.5) break; pts.push(`${i ? 'L' : 'M'}${plot.X(t).toFixed(1)} ${plot.Y(y).toFixed(1)}`); }
                    els.push(s('path', { d: pts.join(''), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 2.5 }));
                    const y = logiY(y0, T);
                    if (y > -1.5) els.push(s('circle', { cx: plot.X(T), cy: plot.Y(y), r: 5, class: 'fl-blue' }));
                  }
                  return els;
                },
                readout: (p) => { const T = Math.min(3, p.t), k = LOGI_START.filter((y0) => Math.abs(logiY(y0, T) - 3) < 0.05).length; return `$t = ${fix(T, 2)}$ · ${k} de 10 soluciones dentro de 0,05 de {teal:y = 3}`; },
              },
              after: r`Cada solución que comienza por encima de 0, incluso un poquito por encima, se dibuja hacia la línea {teal: $y = 3$}, desde abajo y desde arriba: un equilibrio **estable**. El {coral:line $y = 0$} también es un equilibrio, pero **inestable**: las soluciones que comienzan cerca de él son empujadas hacia afuera, hacia arriba o (debajo de él) hacia abajo y fuera de la parte inferior de la imagen. Todo esto lo puedes leer en las flechas del campo sin resolver nada.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Traducir las palabras",
              prompt: r`"Una población $P$ crece a un ritmo proporcional a su tamaño." ¿Qué ecuación dice esto?`,
              cols: 2,
              choices: [
                { t: r`$\dfrac{dP}{dt} = kP$`, ok: true },
                { t: r`$P = kt$`, why: "Eso dice que la población misma es proporcional al tiempo. La afirmación se refiere a la tasa de crecimiento." },
                { t: r`$\dfrac{dP}{dt} = k$`, why: "Esa es una tasa de crecimiento constante, la misma sin importar cuán grande sea P." },
                { t: r`$\dfrac{dP}{dt} = kt$`, why: "Eso hace que la tasa dependa del tiempo, no del tamaño de la población." },
              ],
              explain: r`"La tasa de cambio de $P$" es $\dfrac{dP}{dt}$, y "proporcional a su tamaño" significa que es igual a $kP$ para alguna constante $k$. Esta es la ecuación diferencial más importante de todas. Resolvámoslo a continuación.`,
            },
          ],
          recap: [
            "Una ecuación diferencial relaciona una función con sus derivadas. Sus soluciones son funciones.",
            "Un campo de pendiente dibuja la pendiente requerida en todas partes. Las soluciones lo siguen.",
            "Una condición inicial selecciona una solución de la familia.",
          ],
        },
        {
          id: 'exponential',
          title: "Crecimiento, decadencia y e",
          summary: "La función que es su propia pendiente.",
          icon: 'flame',
          steps: [
            {
              type: 'interactive',
              kicker: "Para empezar",
              title: "Ajustar la tasa de crecimiento",
              prompt: r`Recuerda del curso de Derivados que $e^x$ es su propio derivado. El gráfico muestra $y = e^{kt}$, crecimiento a una tasa $k$ por año. Ajusta $k$ hasta que la cantidad tarde exactamente **10 años** en duplicarse.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 30, ymin: 0, ymax: 9, grid: false, height: 320, axes: { xlabel: "años", ylabel: 'y', xticks: 5, yticks: 1 },
                params: { k: { min: 0.02, max: 0.2, step: 0.0005, value: 0.1, label: '$k$', color: 'blue', format: (v) => v.toFixed(4) } },
                curves: [{ f: (t, p) => Math.exp(p.k * t), color: 'blue', width: 3 }, { f: () => 2, color: 'muted', dash: true }],
                extra: ({ plot, p, s }) => { const T = Math.log(2) / p.k; if (T > plot.xmax) return []; return [s('line', { x1: plot.X(T), x2: plot.X(T), y1: plot.Y(0), y2: plot.Y(2), stroke: 'var(--coral)', 'stroke-width': 2, 'stroke-dasharray': '5 4' }), s('circle', { cx: plot.X(T), cy: plot.Y(2), r: 6, class: 'fl-coral' })]; },
                readout: (p) => r`Tiempo de duplicación: $${(Math.log(2) / p.k).toFixed(2)}$ años`,
                goal: (p) => Math.abs(Math.log(2) / p.k - 10) < 0.1,
                hint: r`Para duplicar se necesita $e^{10k} = 2$, por lo que $10k = \ln 2 \approx 0.693$.`,
                solution: { k: 0.0693 },
              },
              explain: r`$e^{10k} = 2$ da $k = \frac{\ln 2}{10} \approx 0.0693$: crecer alrededor del 7% anual se duplica en 10 años. Fíjate que el tiempo de duplicación no depende de dónde empieces: de 1 a 2, o de 4 a 8, siempre 10 años.`,
            },
            {
              type: 'explain',
              title: "Resolviendo dy/dt = ky",
              body: r`Acelerar el tiempo en un factor $k$ multiplica cada pendiente por $k$, por lo que
$$\frac{d}{dt}e^{kt} = k\,e^{kt}$$
Eso significa que $y = y_0 e^{kt}$ resuelve
$$\frac{dy}{dt} = ky, \qquad y(0) = y_0$$
- $k > 0$: **crecimiento exponencial** (bacterias, interés compuesto, reacciones en cadena).
- $k < 0$: **decaimiento exponencial** (radiactividad, niveles de fármaco en sangre).

La cantidad **se duplica** (o **se reduce a la mitad**) en un tiempo fijo, sea cual sea el tamaño actual: $T = \dfrac{\ln 2}{|k|} \approx \dfrac{0.693}{|k|}$.`,
            },
            {
              type: 'numeric',
              title: "Bacterias",
              prompt: r`Un cultivo de 100 bacterias se duplica cada 20 minutos. ¿Cuántos quedan después de 2 horas?`,
              hint: r`2 horas son 120 minutos: es decir, 6 duplicaciones de 20 minutos. Multiplica 100 por 2 seis veces.`,
              answer: 6400,
              wrong: [{ v: 600, why: "Duplicar es multiplicar por 2 cada vez, no sumar 100." }, { v: 1200, why: r`2 horas son 6 duplicaciones: $100 \times 2^6$, no $100 \times 2 \times 6$.` }, { v: 12800, why: r`Cuenta de nuevo: 120 min ÷ 20 min = 6 duplicaciones.` }],
              explain: r`2 horas son tiempos de duplicación de $120 / 20 = 6$, por lo que $100 \times 2^6 = 6400$.`,
            },
            {
              type: 'numeric',
              title: "La regla del 70",
              prompt: r`El dinero crece continuamente a un ritmo del 7% anual ($k = 0.07$). ¿Cuántos años aproximadamente se necesitan para duplicarse?`,
              hint: r`Duplicar significa $e^{0.07t} = 2$. Toma el tronco natural: $0.07t = \ln 2 \approx 0.693$.`,
              unit: "años",
              answer: 9.9,
              tol: 0.15,
              wrong: [{ v: 14.3, tol: 0.2, why: r`Ese es $1/0.07$. El tiempo de duplicación es $\ln 2 / k$.` }, { v: 0.0485, tol: 0.002, why: r`Ese es $k \ln 2$. Divide en su lugar: $\ln 2 / k$.` }],
              explain: r`$T = \dfrac{\ln 2}{0.07} \approx \dfrac{0.693}{0.07} \approx 9.9$ años. Esa es la **regla del 70**: tiempo de duplicación ≈ 70 ÷ (tasa de crecimiento porcentual).`,
            },
            {
              type: 'numeric',
              title: "Vida media de la tasa.",
              prompt: r`Una sustancia se desintegra con $k = 0.1$ por año ($y = y_0e^{-0.1t}$). ¿Cuál es su vida media, en años? (2 decimales.)`,
              hint: r`En la vida media, $e^{-0.1t} = \frac12$. Toma el tronco natural de ambos lados: $0.1\,t = \ln 2$.`,
              unit: "años",
              answer: Math.log(2) / 0.1,
              tol: 0.01,
              explain: r`$t_{1/2} = \frac{\ln 2}{k} = \frac{0.693}{0.1} \approx 6.93$ años. Los tiempos de duplicación y las vidas medias son iguales a $\frac{\ln 2}{|k|}$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Yodo radiactivo",
              prompt: r`El yodo-131, utilizado en medicina, tiene una vida media de aproximadamente 8 días. Un paciente recibe 80 mg. ¿Cuánto queda después de 24 días?`,
              hint: r`24 días son 3 vidas medias. Reduzca a la mitad 80 mg tres veces.`,
              unit: 'mg',
              answer: 10,
              wrong: [{ v: 26.7, tol: 0.2, why: r`Ese es $80 \div 3$. En su lugar, reduzca a la mitad una vez por vida media: $80 \to 40 \to 20 \to 10$.` }, { v: 20, why: "24 días son 3 vidas medias, no 2." }, { v: 0, why: "La caída exponencial nunca llega a cero. Reducir a la mitad tres veces." }],
              explain: r`24 días son 3 vidas medias: $80 \times \left(\tfrac12\right)^3 = 10$ mg.`,
            },
          ],
          recap: [
            r`$\dfrac{d}{dx}e^x = e^x$, donde $e \approx 2.718$.`,
            r`$\dfrac{dy}{dt} = ky$ tiene la solución $y = y_0 e^{kt}$.`,
            r`Tiempo de duplicación o vida media: $T = \ln 2 / |k|$.`,
          ],
        },
        {
          id: 'cooling',
          title: "Ley de enfriamiento de Newton",
          summary: "Acercándose al equilibrio",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "Café refrescante",
              body: r`Una bebida caliente se enfría más rápido cuando hace mucho más calor que la habitación y más lentamente a medida que se acerca. **La ley de enfriamiento de Newton** dice que la velocidad es proporcional a la **diferencia de temperatura**:
$$\frac{dT}{dt} = -k\,(T - T_{\text{ambiente}})$$
La diferencia $D = T - T_{\text{ambiente}}$ obedece a $\dfrac{dD}{dt} = -kD$, ¡que es una caída exponencial! entonces
$$T(t) = T_{\text{ambiente}} + (T_0 - T_{\text{ambiente}})\,e^{-kt}$$`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Curvas de enfriamiento",
              body: r`El café comienza a 90 °C. Cambia la temperatura ambiente y la constante de enfriamiento $k$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 60, ymin: 0, ymax: 100, grid: 10, gridY: 20, height: 330, axes: { xlabel: "minutos", ylabel: '°C' },
                params: {
                  Tr: { min: 0, max: 40, step: 5, value: 20, label: "habitación", color: 'teal', format: (v) => `${v} °C` },
                  k: { min: 0.02, max: 0.2, step: 0.01, value: 0.07, label: '$k$', color: 'coral', format: (v) => `${v.toFixed(2)} /min` },
                },
                curves: [{ f: (t, p) => p.Tr + (90 - p.Tr) * Math.exp(-p.k * t), color: 'coral' }, { f: (t, p) => p.Tr, color: 'teal', dash: true }],
                readout: (p) => r`después de 10 min: $${f2(p.Tr + (90 - p.Tr) * Math.exp(-p.k * 10))}$ °C; la brecha se reduce a la mitad cada minuto $${f2(Math.LN2 / p.k)}$`,
              },
              after: r`El café nunca alcanza la temperatura ambiente: la brecha sigue reduciéndose en la misma **fracción** en cada período de tiempo igual.`,
            },
            {
              type: 'numeric',
              title: "Reducir la brecha a la mitad",
              prompt: r`El café a 90 °C se encuentra en una habitación a 20 °C. Después de 10 minutos está a 55°C. ¿Cuántos minutos (desde el inicio) faltan para que alcance los 37,5 °C?`,
              hint: r`Siga el espacio sobre la habitación: comienza a 70 °C y es de 35 °C después de 10 minutos, por lo que se reduce a la mitad cada 10 minutos. A 37,5 °C la diferencia es de 17,5 °C.`,
              unit: "mín.",
              answer: 20,
              wrong: [{ v: 15, why: r`El enfriamiento no es lineal. Mira la brecha: 70 → 35 → 17,5. Cada reducción a la mitad dura 10 minutos.` }, { v: 10, why: "Eso te lleva a 55 °C. Necesita otra reducción a la mitad de la brecha." }, { v: 30, why: r`La brecha es $37.5 - 20 = 17.5$, un cuarto de 70: dos mitades, no tres.` }],
              explain: r`La diferencia con la habitación es de 70 °C al principio y de 35 °C después de 10 minutos: se reduce a la mitad cada 10 minutos. 37,5 °C es un intervalo de 17,5 = 70 ÷ 4, dos mitades, por lo que **20 minutos**.`,
            },
            {
              type: 'numeric',
              title: "Encontrar la constante",
              prompt: r`El café a 90 °C se deja en una habitación a 20 °C y se enfría a 50 °C en 10 minutos. En la ley de Newton, la brecha se reduce cuando $e^{-kt}$, por lo tanto $70\,e^{-10k} = 30$. ¿Qué es $k$, por minuto? (3 decimales).`,
              unit: '/min',
              answer: Math.log(70 / 30) / 10,
              tol: 0.001,
              wrong: [{ v: 0.4, tol: 0.05, why: r`Trabaje con los espacios por encima de la temperatura ambiente (70 y 30), no con las temperaturas en sí.` }],
              explain: r`$k = \frac{\ln(70/30)}{10} \approx 0.085$ por minuto. Un $k$ más grande significa un enfriamiento más rápido: una taza de metal delgada tiene un $k$ más grande que un matraz aislado.`,
            },
            {
              type: 'numeric',
              title: "Después de una constante de tiempo",
              prompt: r`Un objeto que se enfría tiene $k = 0.1$ por minuto y comienza a 60 °C por encima de la temperatura ambiente. ¿Qué tan por encima de la temperatura ambiente está después de 10 minutos? (1 decimal).`,
              hint: r`La brecha se reduce a medida que $60\,e^{-kt}$. Con $k = 0.1$ y $t = 10$ es decir $60\,e^{-1}$.`,
              unit: '°C',
              answer: 60 * Math.exp(-1),
              tol: 0.1,
              explain: r`$60e^{-0.1 \times 10} = 60e^{-1} \approx 22.1$ °C. Después de una **constante de tiempo** $\frac1k$, la brecha se ha reducido a $\frac1e \approx 37\%$ de su valor inicial.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Media hora",
              prompt: r`Mismo café: ¿cuál es su temperatura después de 30 minutos?`,
              hint: r`La brecha se reduce a la mitad cada 10 minutos (70 → 35 → …). Después de 30 minutos se ha reducido a la mitad 3 veces. Vuelva a aumentar los 20 °C de la habitación.`,
              unit: '°C',
              answer: 28.75,
              tol: 0.1,
              wrong: [{ v: 11.25, tol: 0.1, why: r`Ese es $90 / 8$. Solo el **espacio** por encima de la temperatura ambiente se reduce a la mitad: agregue los 20 °C nuevamente.` }, { v: 8.75, tol: 0.1, why: "Esa es la brecha. Agrega la temperatura ambiente." }],
              explain: r`Tres mitades: brecha $= 70 / 8 = 8.75$ °C, por lo tanto $T = 20 + 8.75 = 28.75$ °C. Los científicos forenses realizan este cálculo al revés para estimar el momento de la muerte a partir de la temperatura corporal.`,
            },
          ],
          recap: [
            r`Ley de Newton: $\dfrac{dT}{dt} = -k(T - T_{\text{ambiente}})$.`,
            "La diferencia de temperatura disminuye exponencialmente y se reduce a la mitad a intervalos regulares.",
            "El objeto se acerca a la temperatura ambiente pero nunca la alcanza.",
          ],
        },
      ],
    },
    {
      title: "Modelos y métodos",
      summary: "Límites, pasos y resortes.",
      lessons: [
        {
          id: 'logistic',
          title: "Crecimiento Logístico",
          summary: "Crecimiento que se estabiliza",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Espacio para crecer",
              body: r`Las poblaciones reales no pueden crecer exponencialmente para siempre: los alimentos y el espacio se agotan. La **ecuación logística** añade un freno:
$$\frac{dP}{dt} = rP\left(1 - \frac{P}{K}\right)$$
Cuando $P$ es pequeño, el paréntesis es aproximadamente 1, por lo que el crecimiento es aproximadamente exponencial. A medida que $P$ se acerca a la **capacidad de carga** $K$, el soporte se reduce a 0 y el crecimiento se detiene.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "La curva S",
              body: r`Ajustar la tasa de crecimiento, la capacidad de carga y la población inicial.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 20, ymin: 0, ymax: 1200, grid: 2, gridY: 200, height: 330, padL: 58, axes: { xlabel: "tiempo", ylabel: 'P' },
                params: {
                  r: { min: 0.2, max: 1.5, step: 0.1, value: 0.6, label: '$r$', color: 'coral', format: (v) => v.toFixed(1) },
                  K: { min: 400, max: 1100, step: 100, value: 1000, label: '$K$', color: 'teal', format: (v) => `${v}` },
                  P0: { min: 10, max: 1200, step: 10, value: 20, label: '$P_0$', color: 'blue', format: (v) => `${v}` },
                },
                curves: [
                  { f: (t, p) => p.K / (1 + ((p.K - p.P0) / p.P0) * Math.exp(-p.r * t)), color: 'blue' },
                  { f: (t, p) => p.K, color: 'teal', dash: true },
                  { f: (t, p) => p.P0 * Math.exp(p.r * t), color: 'coral', dash: true, visible: (p) => p.P0 < p.K },
                ],
                readout: (p) => (p.P0 > p.K ? r`Comenzando por encima de $K$: la población se reduce a $K = ${p.K}$` : r`La curva azul se estabiliza en $K = ${p.K}$. La línea discontinua de coral es puro crecimiento exponencial.`),
              },
              after: r`Comience poco a poco y obtendrá una curva **en forma de S**: exponencial al principio, luego se nivela en $K$. Comience por encima de $K$ y la población volverá a caer hasta $K$. De cualquier manera, $K$ es donde termina.`,
            },
            {
              type: 'mcq',
              title: "Equilibrios",
              prompt: r`¿En qué tamaños de población $\dfrac{dP}{dt} = rP\left(1 - \dfrac{P}{K}\right)$ es igual a cero, por lo que la población permanece constante?`,
              cols: 2,
              choices: [
                { t: r`$P = 0$ y $P = K$`, ok: true },
                { t: r`Sólo $P = K$`, why: r`Si $P = 0$, no hay nadie a quien reproducir, entonces $\frac{dP}{dt} = 0$ también.` },
                { t: r`$P = K/2$`, why: r`En $K/2$ la tasa de crecimiento es **más grande**, no cero.` },
                { t: "nunca", why: "Ajusta cada factor en cero: P = 0 o 1 − P/K = 0." },
              ],
              explain: r`El producto es cero cuando $P = 0$ o $P = K$. $K$ es **estable**: las poblaciones cercanas se mueven hacia él. $0$ es **inestable**: algunos individuos se alejan de él.`,
            },
            {
              type: 'numeric',
              title: "Un quinto completo",
              prompt: r`Una población sigue a $\dfrac{dP}{dt} = 0.5\,P\left(1 - \dfrac{P}{1000}\right)$. ¿Qué tan rápido crece cuando $P = 200$?`,
              unit: "por unidad de tiempo",
              answer: 80,
              wrong: [{ v: 100, why: r`No olvides el factor de hacinamiento $1 - \frac{200}{1000} = 0.8$.` }, { v: 0, why: "Sólo en 1000 se detiene el crecimiento." }],
              explain: r`$0.5 \times 200 \times 0.8 = 80$. En $P = 800$ también es $0.5 \times 800 \times 0.2 = 80$: el crecimiento logístico es simétrico aproximadamente a la mitad, con muy pocos reproductores en un lado y muy poco espacio en el otro.`,
            },
            {
              type: 'numeric',
              title: "A mitad de camino",
              prompt: r`Una población sigue a $N(t) = \frac{K}{1 + 9e^{-t}}$ con $K = 100$, comenzando en $N(0) = 10$. ¿Cuándo alcanza la mitad de la capacidad de carga? (2 decimales.)`,
              hint: r`La mitad de $K$ es 50, entonces $1 + 9e^{-t} = 2$, que significa $e^{-t} = \frac19$, entonces $t = \ln 9$.`,
              answer: Math.log(9),
              tol: 0.01,
              explain: r`$N = 50$ cuando $9e^{-t} = 1$, entonces $t = \ln 9 \approx 2.20$. Ese es también el momento de crecimiento más rápido, el punto de inflexión de la curva S.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Crecimiento más rápido",
              prompt: r`Con $r = 0.5$ por año y $K = 1000$, la tasa de crecimiento $\dfrac{dP}{dt}$ es mayor cuando $P = K/2$. ¿Cuál es esa tasa máxima, en individuos por año?`,
              unit: "/año",
              answer: 125,
              wrong: [{ v: 250, why: r`No olvides el soporte: $1 - \frac{500}{1000} = \frac12$.` }, { v: 500, why: r`Ese es el propio $P$. Calcula $rP(1 - P/K)$.` }],
              explain: r`$\dfrac{dP}{dt} = 0.5 \times 500 \times \left(1 - \tfrac{500}{1000}\right) = 0.5 \times 500 \times 0.5 = 125$ por año. En general, el máximo es $rK/4$, en el punto de inflexión de la curva S. Las pesquerías utilizan esta idea para estimar una captura sostenible.`,
            },
          ],
          recap: [
            r`Logística: $\dfrac{dP}{dt} = rP(1 - P/K)$, con capacidad de carga $K$.`,
            r`Equilibrios en $0$ (inestable) y $K$ (estable).`,
            r`Crecimiento más rápido en $P = K/2$, donde la tasa es $rK/4$.`,
          ],
        },
        {
          id: 'euler',
          title: "El método de Euler",
          summary: "Resolver dando pequeños pasos",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              title: "Cuando se acaban las fórmulas",
              body: r`La mayoría de las ecuaciones diferenciales no se pueden resolver con una fórmula clara. Pero una computadora aún puede seguir la pendiente, paso a paso. **Método de Euler**:
1. Comience en $(x_0, y_0)$.
2. Calcula la pendiente allí: $m = F(x_0, y_0)$.
3. Caminar una corta distancia $h$ por esa pendiente: $y_1 = y_0 + h\,m$, $x_1 = x_0 + h$.
4. Repita desde el nuevo punto.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Estimando e",
              body: r`Resuelva $\dfrac{dy}{dx} = y$ con $y(0) = 1$ de $x = 0$ a $x = 1$. La verdadera respuesta es $y(1) = e$. Cambiar el número de pasos.`,
              widget: {
                kind: 'graph', xmin: -0.1, xmax: 1.15, ymin: 0.8, ymax: 2.9, grid: 0.25, gridY: 0.5, height: 340, axes: XY,
                params: { n: { min: 1, max: 20, step: 1, value: 2, label: "pasos", color: 'coral', format: (v) => `${v}` } },
                curves: [{ f: (x) => Math.exp(x), color: 'blue' }],
                extra: ({ plot, p, s }) => {
                  const h = 1 / p.n;
                  const pts = [[0, 1]];
                  for (let i = 0; i < p.n; i++) pts.push([(i + 1) * h, pts[i][1] * (1 + h)]);
                  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('');
                  return [s('path', { d, fill: 'none', class: 'st-coral', 'stroke-width': 3 }), ...pts.map(([x, y]) => s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 4, class: 'fl-coral' }))];
                },
                readout: (p) => r`Euler: $y(1) \approx \left(1 + \tfrac{1}{${p.n}}\right)^{${p.n}} = ${((1 + 1 / p.n) ** p.n).toFixed(4)}$ $\quad$ verdadero: $e = 2.7183$`,
              },
              after: r`Cada paso multiplica $y$ por $(1 + h)$, por lo que los pasos $n$ dan $\left(1 + \frac1n\right)^n$, que avanza lentamente hacia $e$ a medida que los pasos se reducen. El método de Euler siempre se queda un poco corto aquí, porque $e^x$ se curva hacia arriba y cada paso recto no alcanza la curva.`,
            },
            {
              type: 'numeric',
              title: "Dos pasos a mano",
              prompt: r`Utiliza el método de Euler con 2 pasos ($h = 0.5$) en $\dfrac{dy}{dx} = y$, $y(0) = 1$. ¿Cuál es la estimación de $y(1)$?`,
              answer: 2.25,
              wrong: [{ v: 2, why: r`Ese es un paso del tamaño 1. Con $h = 0.5$: $1 \to 1.5 \to 2.25$.` }, { v: 2.5, why: r`El segundo paso utiliza la nueva pendiente, 1,5: $1.5 + 0.5 \times 1.5 = 2.25$.` }],
              explain: r`Paso 1: pendiente 1, entonces $y = 1 + 0.5 \times 1 = 1.5$. Paso 2: pendiente 1,5, entonces $y = 1.5 + 0.5 \times 1.5 = 2.25$.`,
            },
            {
              type: 'mcq',
              title: "Reducir a la mitad el paso",
              prompt: r`El método de Euler da un error de 0,12 al estimar $y(1)$ con el paso $h = 0.1$. ¿Aproximadamente qué error debería esperar con $h = 0.05$?`,
              choices: [
                { t: '0.06', ok: true },
                { t: '0.03', why: "Ese sería el comportamiento de un método cuyo error es como h². El error de Euler es proporcional a h." },
                { t: '0.12', why: "Los pasos más pequeños siguen la curva más de cerca, por lo que el error disminuye." },
              ],
              explain: r`El método de Euler es de **primer orden**: su error total es aproximadamente proporcional a $h$, por lo que reducir a la mitad $h$ reduce a la mitad el error (al doble del trabajo). Los métodos de Runge-Kutta tienen el error $\propto h^4$: reducir el paso a la mitad los hace 16 veces más precisos, razón por la cual se utilizan en la práctica.`,
            },
            {
              type: 'numeric',
              title: "Decadencia de Euler",
              prompt: r`Utiliza el método de Euler en $\frac{dy}{dt} = -2y$, $y(0) = 1$, con dos pasos de $h = 0.25$. ¿Qué valor obtienes en $t = 0.5$?`,
              hint: r`Cada paso: $y_\text{nuevo} = y + h \cdot (-2y) = y\,(1 - 2h) = 0.5\,y$.`,
              answer: 0.25,
              tol: 0.001,
              explain: r`Cada paso se multiplica por $1 - 2h = 0.5$: $1 \to 0.5 \to 0.25$. El valor exacto es $e^{-1} \approx 0.368$. (Con $h = 0.5$ obtendrías exactamente 0 en un paso, y con $h > 1$ la "solución" oscilaría enormemente: el tamaño del paso importa).`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una nueva ecuación",
              prompt: r`Utiliza el método de Euler en $\dfrac{dy}{dx} = x + y$ con $y(0) = 1$ y $h = 0.1$. ¿Qué es $y$ después de **dos** pasos (en $x = 0.2$)?`,
              hint: r`Paso 1 desde $(0, 1)$: pendiente $0 + 1 = 1$, entonces $y = 1 + 0.1 \times 1 = 1.1$. Paso 2 desde $(0.1, 1.1)$: la pendiente es $0.1 + 1.1$.`,
              answer: 1.22,
              tol: 0.002,
              wrong: [{ v: 1.1, tol: 0.002, why: "Eso es después de un paso. Toma otro." }, { v: 1.21, tol: 0.002, why: r`La segunda pendiente es $x + y = 0.1 + 1.1 = 1.2$, no 1.1: incluye $x$.` }],
              explain: r`Paso 1: haga una pendiente $0 + 1 = 1$, de modo que $y = 1 + 0.1(1) = 1.1$ esté en $x = 0.1$. Paso 2: pendiente $0.1 + 1.1 = 1.2$, entonces $y = 1.1 + 0.1(1.2) = 1.22$. (La respuesta exacta es sobre $1.2428$. Los pasos más pequeños o los métodos más inteligentes como Runge-Kutta funcionan mejor).`,
            },
          ],
          recap: [
            r`Método de Euler: $y_{n+1} = y_n + h\,F(x_n, y_n)$.`,
            "Los pasos más pequeños son más precisos (el error se reduce aproximadamente en proporción a h).",
            r`En $y' = y$ da $(1 + 1/n)^n \to e$.`,
          ],
        },
        {
          id: 'oscillators',
          title: "Muelles y amortiguación",
          summary: "Ecuaciones de segundo orden",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "La segunda ley de Newton es una ecuación diferencial.",
              body: r`Una masa $m$ sobre un resorte con rigidez $k$ siente una fuerza $-kx$. Dado que $F = ma$ y la aceleración son la **segunda** derivada de la posición:
$$m\frac{d^2x}{dt^2} = -kx \quad\Rightarrow\quad \frac{d^2x}{dt^2} = -\omega^2 x, \qquad \omega = \sqrt{k/m}$$
¿La segunda derivada de qué función es menos ella misma (multiplicada por una constante)? ¡Seno y coseno! $x = \cos(\omega t)$ tiene $x'' = -\omega^2\cos(\omega t)$. La masa oscila siempre, con período $T = 2\pi/\omega$.`,
            },
            {
              type: 'numeric',
              title: "Periodo de un oscilador de muelle",
              prompt: r`Una masa de 1 kg cuelga de un resorte con $k = 16$ N/m. ¿Cuál es su período de oscilación? (2 decimales.)`,
              hint: r`$\omega = \sqrt{k/m} = \sqrt{16} = 4$ por segundo, y un movimiento completo requiere $T = \frac{2\pi}{\omega}$.`,
              unit: 's',
              answer: Math.PI / 2,
              tol: 0.01,
              wrong: [{ v: 4, why: r`Eso es $\omega = \sqrt{16/1}$ en rad/s. El período es $2\pi/\omega$.` }, { v: 0.39, tol: 0.01, why: r`Ese es $2\pi/16$: usaste $k$ en lugar de $\omega = \sqrt{k/m} = 4$.` }],
              explain: r`$\omega = \sqrt{16/1} = 4$ rad/s, entonces $T = \dfrac{2\pi}{4} \approx 1.57$ s.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Añadiendo fricción",
              body: r`Los resortes reales pierden energía. Una fuerza amortiguadora proporcional a la velocidad da
$$x'' + 2\gamma x' + \omega^2 x = 0$$
Aquí $\omega = 2$. La masa se lleva a $x = 1$ y se libera. Aumentar la amortiguación $\gamma$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: -1.1, ymax: 1.2, grid: 1, gridY: 0.5, height: 300, axes: { xlabel: 't', ylabel: 'x' },
                params: { g: { min: 0, max: 4, step: 0.1, value: 0.3, label: r`$\gamma$`, color: 'coral', format: (v) => v.toFixed(1) } },
                curves: [{ f: (t, p) => damped(t, p.g, 2), color: 'blue' }],
                readout: (p) => (p.g === 0 ? "Sin amortiguación: oscila eternamente." : p.g < 2 ? r`**Underamortiguado** ($\gamma < \omega$): oscilaciones que desaparecen.` : p.g === 2 ? r`**Críticamente amortiguado** ($\gamma = \omega$): el retorno más rápido sin sobrepasarse.` : r`**Sobreamortiguado** ($\gamma > \omega$): retrocede lentamente.`),
              },
              after: r`Una ligera amortiguación produce oscilaciones que se reducen. Una amortiguación intensa proporciona un retorno lento y fluido. Justo en el medio, en $\gamma = \omega$, se encuentra la **amortiguación crítica**: el retorno más rápido al reposo sin sobrepasarse.`,
            },
            {
              type: 'numeric',
              title: "Muriendo",
              prompt: r`La amplitud de un oscilador amortiguado se reduce a la mitad cada 3 segundos. ¿Qué fracción de la amplitud inicial queda después de 9 segundos?`,
              hint: r`9 segundos son 3 lotes de 3 segundos, por lo que la amplitud se reduce a la mitad 3 veces.`,
              answer: 0.125,
              tol: 0.001,
              wrong: [{ v: 0.333, tol: 0.01, why: r`Se divide por la mitad tres veces, no se divide por 3.` }],
              explain: r`Tres mitades: $\left(\frac12\right)^3 = \frac18 = 0.125$. La caída exponencial es la firma del amortiguamiento lineal; Los amortiguadores de un automóvil están ajustados para que el rebote desaparezca en aproximadamente una oscilación.`,
            },
            {
              type: 'numeric',
              title: "Frecuencia natural",
              prompt: r`Una masa de 1 kg cuelga de un resorte con $k = 100$ N/m. Su frecuencia angular es $\omega = \sqrt{k/m}$. ¿Cuál es su frecuencia $f = \frac{\omega}{2\pi}$ en hercios? (2 decimales.)`,
              unit: 'Hz',
              answer: 10 / (2 * Math.PI),
              tol: 0.01,
              explain: r`$\omega = 10$ rad/s, entonces $f = \frac{10}{2\pi} \approx 1.59$ Hz, aproximadamente un rebote y medio por segundo. Cuadruplicar la masa reduciría a la mitad la frecuencia.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Amortiguadores",
              prompt: r`Los amortiguadores de un automóvil deben evitar que el vehículo rebote después de un golpe, sin que la marcha se sienta rígida y lenta para recuperarse. ¿A qué amortiguación deberían aspirar los ingenieros?`,
              choices: [
                { t: "Algo menos que crítico: estabilizarse después de aproximadamente un pequeño rebote", ok: true },
                { t: "Amortiguación cero", why: "El coche rebotaba mucho después de cada golpe." },
                { t: "Sobreamortiguación muy fuerte", why: "La suspensión tardaría mucho en recuperarse y la conducción se sentiría dura." },
                { t: "Amortiguación exactamente crítica, nunca sobrepasando", why: "Cerca, pero en la práctica un poco menos de amortiguación proporciona una marcha más suave y cómoda y al mismo tiempo se asienta rápidamente." },
              ],
              explain: r`Las suspensiones de los automóviles generalmente están ajustadas **poco amortiguadas**, pero no mucho: la carrocería se asienta después de un pequeño exceso o algo así. Una amortiguación crítica total se sentiría rígida y una sobreamortiguación intensa haría que el automóvil tardara en recuperarse de cada bache. Los amortiguadores desgastados amortiguan muy poco, por lo que un coche viejo sigue rebotando tras un bache.`,
            },
          ],
          recap: [
            r`$x'' = -\omega^2 x$ da oscilación $x = \cos(\omega t)$, con $\omega = \sqrt{k/m}$.`,
            r`Amortiguación: $x'' + 2\gamma x' + \omega^2 x = 0$.`,
            "La subamortiguación oscila y decae. Los retornos críticos son más rápidos. Sobreamortiguado retrocede.",
          ],
        },
      ],
    },
    {
      title: "Ver soluciones",
      summary: "Retratos de fase y tanques de mezcla.",
      lessons: [
        {
          id: 'phase',
          title: "Retratos de fase",
          summary: "Posición y velocidad juntas",
          icon: 'reset',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "¿Qué necesitas saber?",
              prompt: "Un péndulo obedece la segunda ley de Newton. Para predecir todo su movimiento futuro, ¿qué necesitas saber al principio?",
              choices: [
                { t: "Su posición y su velocidad.", ok: true },
                { t: "solo su posicion", why: "Un péndulo en la parte inferior podría estar en reposo o oscilando rápidamente. Necesitas la velocidad también." },
                { t: "Todo su movimiento pasado", why: "La ley de Newton es de segundo orden: la posición y la velocidad ahora son suficientes para determinar todo después." },
              ],
              explain: r`La segunda ley de Newton proporciona la **aceleración**, por lo que una ecuación de segundo orden necesita dos números iniciales: posición y velocidad. Juntos forman el **estado**. Trazar el estado como un punto, con una posición transversal y una velocidad hacia arriba, da el **plano de fase**, y el movimiento se convierte en un camino a través de él.`,
            },
            {
              type: 'explain',
              title: "El plano de fase",
              body: r`Para una masa sobre un resorte, $x'' = -x$, la solución $x = A\cos t$, $v = -A\sin t$ traza un **círculo** en el plano de fase: moviéndose hacia la derecha en la parte superior (velocidad positiva), y hacia la izquierda en la parte inferior. Los círculos más grandes significan cambios más grandes y cada círculo toma el mismo tiempo.

Los retratos de fases muestran **todas** las soluciones de una ecuación a la vez, a menudo sin resolverla. El truco consiste en buscar una cantidad que se mantenga constante. Para el resorte es la energía $\frac12 v^2 + \frac12 x^2$, por lo que cada camino permanece en un círculo de energía constante.`,
            },
            {
              type: 'interactive',
              title: "El retrato del péndulo",
              body: r`Un péndulo obedece a $\theta'' = -\sin\theta$ (en unidades adecuadas). Las curvas grises son caminos de energía constante. Arrastra el estado inicial (ángulo $\theta_0$, velocidad angular $\omega_0$) y observe el camino. Encuentra un comienzo que envíe el péndulo **por encima**.`,
              widget: {
                kind: 'graph', xmin: -4, xmax: 4, ymin: -3.2, ymax: 3.2, grid: false, height: 340, axes: { xlabel: 'θ', ylabel: 'ω', xticks: Math.PI / 2, yticks: 1, xfmt: (v) => ['−π', '−π/2', '0', 'π/2', 'π'][Math.round(v / (Math.PI / 2)) + 2] ?? '' },
                params: { th: { min: -3.1, max: 3.1, step: 0.01, value: 1, slider: false }, w: { min: -3, max: 3, step: 0.01, value: 0, slider: false } },
                curves: [
                  ...[-0.8, -0.4, 0.2, 0.6, 1.5, 2.2].flatMap((E) => [1, -1].map((sg) => ({ f: (x) => { const q = 2 * (E + Math.cos(x)); return q >= 0 ? sg * Math.sqrt(q) : NaN; }, color: 'muted', width: 1, n: 400 }))),
                  { f: (x) => 2 * Math.cos(x / 2), from: -Math.PI, to: Math.PI, color: 'violet', width: 2, dash: true },
                  { f: (x) => -2 * Math.cos(x / 2), from: -Math.PI, to: Math.PI, color: 'violet', width: 2, dash: true },
                ],
                extra: ({ plot, p, s }) => [s('path', { d: pendulumPath(p.th, p.w).map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 3 })],
                points: [{ x: (p) => p.th, y: (p) => p.w, drag: { x: 'th', y: 'w' }, color: 'coral' }],
                readout: (p) => { const E = pendE(p.th, p.w); return Math.abs(E - 1) < 0.01 ? "Exactamente en la línea divisoria: se arrastra hacia arriba y allí se equilibra." : E < 1 ? `Energía ${E.toFixed(2)} < 1: **oscila** hacia adelante y hacia atrás.` : `Energía ${E.toFixed(2)} > 1: va **por arriba**, dando vueltas y vueltas.`; },
                goal: (p) => pendE(p.th, p.w) > 1.01,
                hint: "Comienza desde abajo (θ = 0) y dale un fuerte empujón: arrastra el punto hacia arriba.",
                solution: { th: 0, w: 2.4 },
              },
              explain: r`Con energía $\frac12\omega^2 - \cos\theta$ inferior a 1, el camino es un circuito cerrado: el péndulo oscila. Por encima de 1, nunca vuelve atrás: gira sobre la cima. La **separatriz** violeta discontinua divide los dos comportamientos; en él, el péndulo tarda una eternidad en acercarse al punto de equilibrio invertido.`,
            },
            {
              type: 'numeric',
              title: "Por encima",
              prompt: r`La energía $E = \frac12\omega^2 - \cos\theta$ es constante. Comenzando desde abajo ($\theta = 0$), ¿cuál es el $\omega_0$ más pequeño que llega justo a la cima ($\theta = \pi$, $\omega = 0$)?`,
              answer: 2,
              wrong: [{ v: Math.sqrt(2), tol: 0.01, why: r`En la cima $E = 0 - \cos\pi = 1$. En la parte inferior $E = \frac12\omega_0^2 - 1$. Igualarlos.` }, { v: 4, why: r`$\frac12\omega_0^2 = 2$ da $\omega_0^2 = 4$, entonces $\omega_0 = 2$.` }],
              hint: r`En la parte superior: $E = -\cos\pi = 1$. Abajo: $E = \frac12\omega_0^2 - 1$.`,
              explain: r`$\frac12\omega_0^2 - 1 = 1$, entonces $\omega_0 = 2$. En unidades cotidianas la condición es $v^2 = 4gL$: un péndulo de 1 m necesita una velocidad de aproximadamente 6,3 m/s en la parte inferior, exactamente la energía para subir 2 m.`,
            },
            {
              type: 'mcq',
              title: "Columpios pequeños y grandes",
              prompt: r`Cerca del fondo, los bucles cerrados son elipses casi perfectas, como los círculos del resorte. ¿Qué nos dice eso sobre los pequeños cambios?`,
              choices: [
                { t: r`Para ángulos pequeños $\sin\theta \approx \theta$, el péndulo se comporta como un resorte, con un período que no depende del tamaño de la oscilación.`, ok: true },
                { t: "Los pequeños cambios son imposibles", why: "Los pequeños bucles alrededor del centro son movimientos perfectamente buenos: cambios suaves." },
                { t: "Los columpios pequeños tardan más que los grandes", why: "Cerca del fondo el período es casi constante. Son los grandes cambios, cerca de la separatriz, los que tardan más." },
              ],
              explain: r`Para $\theta$, $\sin\theta \approx \theta$, entonces $\theta'' \approx -\theta$: la ecuación del resorte, con el mismo período para cada oscilación pequeña. Por eso Galileo descubrió que los péndulos marcan el tiempo. Pero las grandes oscilaciones, cuyas espiras se aproximan a la separatriz, tardan notablemente más, por lo que los relojes de péndulo están construidos para oscilar sólo unos pocos grados.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Añadiendo fricción",
              prompt: "Ahora agregue un poco de resistencia al aire. ¿Qué sucede con los caminos en el plano de fase?",
              choices: [
                { t: "Giran en espiral hacia adentro hacia el punto θ = 0, ω = 0", ok: true },
                { t: "Permanecen en los mismos circuitos cerrados.", why: "La fricción drena energía, por lo que el camino no puede permanecer en un nivel de energía." },
                { t: "Ellos giran en espiral hacia afuera", why: "Para ello sería necesario añadir energía, como empujar un columpio." },
              ],
              explain: r`La fricción drena constantemente energía, por lo que el camino se desplaza hacia adentro a través de las curvas de energía, girando en espiral hacia el estado de reposo en la parte inferior, un **equilibrio estable**. El estado invertido es un **equilibrio inestable**: los caminos se acercan a él en algunas direcciones pero se alejan en otras. Clasificar equilibrios de esta manera es el corazón de la teoría cualitativa de las ecuaciones diferenciales, iniciada por Henri Poincaré en la década de 1880.`,
            },
          ],
          recap: [
            "El plano de fase traza la velocidad frente a la posición: cada solución es un camino.",
            "La energía conservada hace que los caminos sigan curvas de energía: bucles para columpios, curvas abiertas para girar.",
            "La separatriz divide comportamientos; La fricción hace que los caminos giren hacia un equilibrio estable.",
          ],
        },
        {
          id: 'mixing',
          title: "Tanques y Mezcla",
          summary: "Dentro, fuera y el acercamiento al equilibrio",
          icon: 'layers',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Sal fluyendo hacia adentro",
              prompt: r`Salmuera que contiene 2 gramos de sal por litro fluye hacia un tanque a razón de 5 litros por minuto. ¿Cuántos gramos de sal entran por minuto?`,
              unit: 'g/min',
              answer: 10,
              wrong: [{ v: 2.5, why: "Multiplica, no dividas: 5 litros cada uno lleva 2 g." }],
              explain: r`$5 \text{ L/min} \times 2 \text{ g/L} = 10$ g/min. La tasa de flujo multiplicada por la concentración da la velocidad a la que llegan las cosas.`,
            },
            {
              type: 'explain',
              title: "Construyendo la ecuación",
              body: r`Un tanque de 100 L comienza con agua pura. Salmuera (2 g/L) fluye a $r$ L/min, el tanque se agita y la mezcla se drena a la misma velocidad. Si $S(t)$ es la sal en el tanque, entonces

$$\frac{dS}{dt} = \underbrace{2r}_{\text{in}} - \underbrace{r \cdot \frac{S}{100}}_{\text{salida}}.$$

La sal sale a la concentración **actual** del tanque, $\frac{S}{100}$. La solución sube hacia la balanza donde adentro = afuera, en $S = 200$ g (concentración 2 g/L):
$$S(t) = 200\left(1 - e^{-rt/100}\right).$$
La cantidad $\frac{100}{r}$ (volumen ÷ caudal) es la **constante de tiempo**: cuánto tiempo lleva reemplazar un tanque lleno.`,
            },
            {
              type: 'interactive',
              title: "Llénalo lo suficientemente rápido",
              body: r`El gráfico muestra la concentración en el tanque durante una hora. Elige el caudal para que el tanque alcance el **90%** de la concentración entrante (1,8 g/L) en **30 minutos**, utilizando la menor cantidad de salmuera posible.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 60, ymin: 0, ymax: 2.2, grid: false, height: 300, padL: 46, axes: { xlabel: "minutos", ylabel: 'g/L', xticks: 10, yticks: 0.5 },
                params: { r: { min: 1, max: 15, step: 0.1, value: 4, label: "tasa de flujo", color: 'blue', format: (v) => `${v.toFixed(1)} L/min` } },
                curves: [{ f: (t, p) => 2 * (1 - Math.exp((-p.r * t) / 100)), color: 'blue', width: 3 }, { f: () => 1.8, color: 'muted', dash: true }, { f: () => 2, color: 'teal', dash: true }],
                extra: ({ plot, p, s }) => [s('line', { x1: plot.X(30), x2: plot.X(30), y1: plot.Y(0), y2: plot.Y(2.2), stroke: 'var(--coral)', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }), s('circle', { cx: plot.X(30), cy: plot.Y(2 * (1 - Math.exp((-p.r * 30) / 100))), r: 6, class: 'fl-coral' })],
                readout: (p) => { const c = 2 * (1 - Math.exp((-p.r * 30) / 100)); return `A los 30 minutos: **${c.toFixed(2)} g/L** (${Math.round(50 * c)}% del recorrido)`; },
                goal: (p) => 2 * (1 - Math.exp((-p.r * 30) / 100)) >= 1.8 && p.r <= 8,
                hint: r`Necesitas $e^{-30r/100} \le 0.1$, entonces $30r/100 \ge \ln 10 \approx 2.3$.`,
                solution: { r: 7.7 },
              },
              explain: r`Para alcanzar el 90% se necesita $e^{-30r/100} = 0.1$, por lo que $r = \frac{100 \ln 10}{30} \approx 7.7$ L/min. Observa que en 30 minutos viertes 230 litros, más de dos tanques, porque el flujo de salida se lleva la sal que acabas de echar.`,
            },
            {
              type: 'numeric',
              title: "Una vez constante",
              prompt: r`Con un flujo de 5 L/min al tanque de 100 L, la constante de tiempo es 20 minutos. ¿Qué porcentaje de la concentración final se ha alcanzado al cabo de 20 minutos?`,
              hint: r`La concentración se acerca a su valor final como $1 - e^{-t/\tau}$. Después de una constante de tiempo ($t = \tau$), es decir, $1 - e^{-1}$.`,
              unit: '%',
              answer: 100 * (1 - Math.exp(-1)),
              tol: 0.5,
              wrong: [{ v: 50, why: r`No está a mitad de camino: $1 - e^{-1} \approx 0.632$.` }, { v: 100, why: "El enfoque es exponencial: nunca llega a ese punto." }],
              explain: r`$1 - e^{-1} \approx 63\%$. Después de 2 constantes de tiempo, 86%; después del 3, 95%; después del 5, 99,3%. La misma regla se aplica a un condensador que se carga, una taza de té que se enfría y una droga que se acumula en el torrente sanguíneo: todas son ecuaciones de "llenado hacia un equilibrio".`,
            },
            {
              type: 'mcq',
              title: "Un goteo constante",
              prompt: r`Se administra un fármaco mediante goteo continuo a razón de 10 mg/hora y el organismo elimina el 20% del fármaco presente por hora: $\frac{dA}{dt} = 10 - 0.2A$. ¿Qué pasa con la cantidad en el cuerpo?`,
              choices: [
                { t: "Se nivela en 50 mg, donde la ingesta equivale a la eliminación.", ok: true },
                { t: "Sigue aumentando para siempre", why: "La eliminación aumenta a medida que aumenta la cantidad, por lo que eventualmente coincide con la ingesta." },
                { t: "Se nivela en 10 mg.", why: r`En el equilibrio $10 = 0.2A$, entonces $A = 50$ mg.` },
              ],
              explain: r`Saldo cuando $10 = 0.2A$: $A = 50$ mg, aproximado con constante de tiempo $\frac{1}{0.2} = 5$ horas. Los médicos utilizan exactamente este modelo para elegir las velocidades de goteo y saber cuánto tiempo pasa hasta que un fármaco alcanza un nivel estable (alrededor de 4 a 5 constantes de tiempo).`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Limpiando un lago",
              body: r`Un lago contaminado contiene 50 km³ de agua. El agua limpia del río entra y el agua del lago sale, a razón de 10 km³ por año, y el lago se mantiene bien mezclado. Toda la contaminación se detiene hoy.`,
              prompt: "¿Cuántos años faltan para que la contaminación caiga al 10% del nivel actual? (1 decimal).",
              unit: "años",
              answer: 5 * Math.log(10),
              tol: 0.1,
              wrong: [{ v: 4.5, tol: 0.1, why: "El contaminante no se drena a un ritmo constante: a medida que se diluye, cada año sale menos." }, { v: 5, why: r`Esa es una constante de tiempo, lo que deja a $e^{-1} \approx 37\%$. Necesitas $e^{-t/5} = 0.1$.` }],
              hint: r`La constante de tiempo es $\frac{50}{10} = 5$ años y la cantidad cae como $e^{-t/5}$.`,
              explain: r`$e^{-t/5} = 0.1$ le da a $t = 5 \ln 10 \approx 11.5$ años, más del doble del tiempo necesario para reemplazar el agua del lago una vez. Los lagos reales son peores: no están bien mezclados y los contaminantes se depositan en el barro. El agua del Lago Superior tarda unos 190 años en ser reemplazada.`,
            },
          ],
          recap: [
            r`Tasa de cambio = tasa de entrada - tasa de salida; El flujo de salida lleva la concentración actual.`,
            r`La solución se aproxima al equilibrio exponencialmente, con una constante de tiempo (volumen ÷ flujo).`,
            "Después de una constante de tiempo del 63% del camino; después de las cinco, esencialmente allí.",
          ],
        },
      ],
    },
  ],
};
