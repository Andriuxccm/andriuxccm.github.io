import { fix, sig } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
const f = (x) => x * x - 2;
const bisect = (k) => {
  let a = 1, b = 2;
  const out = [[a, b]];
  for (let i = 0; i < k; i++) {
    const m = (a + b) / 2;
    if (f(m) > 0) b = m;
    else a = m;
    out.push([a, b]);
  }
  return out;
};
const newton = (x0, k) => {
  const xs = [x0];
  for (let i = 0; i < k; i++) xs.push(xs[i] - f(xs[i]) / (2 * xs[i]));
  return xs;
};
const sci = (e) => {
  if (e >= 0.001) return e.toFixed(4);
  const [m, ex] = e.toExponential(1).split('e');
  return `${m} \\times 10^{${Number(ex)}}`;
};
const trap = (n) => {
  let s = 0;
  for (let k = 0; k <= n; k++) s += (k === 0 || k === n ? 0.5 : 1) * Math.sin((k * Math.PI) / n);
  return (s * Math.PI) / n;
};

const simpson = (n) => { const h = Math.PI / n; let s = 0; for (let k = 0; k <= n; k++) s += (k === 0 || k === n ? 1 : k % 2 ? 4 : 2) * Math.sin(k * h); return (s * h) / 3; };
const newtonAtan = (x0, k) => { const xs = [x0]; for (let i = 0; i < k; i++) { const x = xs[i]; xs.push(x - Math.atan(x) * (1 + x * x)); } return xs; };
// seeded random numbers
const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const DARTS = (() => { const R = rng(2024); return Array.from({ length: 20000 }, () => [R() * 2 - 1, R() * 2 - 1]); })();
const runge = (x) => 1 / (1 + 25 * x * x);
const nodes = (n, cheb) => Array.from({ length: n }, (_, i) => (cheb ? Math.cos(((2 * i + 1) * Math.PI) / (2 * n)) : -1 + (2 * i) / (n - 1)));
const lagrange = (xs, x) => xs.reduce((sum, xi, i) => sum + runge(xi) * xs.reduce((L, xj, j) => (j === i ? L : (L * (x - xj)) / (xi - xj)), 1), 0);
const maxErr = (n, cheb) => { const xs = nodes(n, cheb); let m = 0; for (let k = 0; k <= 400; k++) { const x = -1 + k / 200; m = Math.max(m, Math.abs(lagrange(xs, x) - runge(x))); } return m; };

// x'' = -x as x' = v, v' = -x, from (1, 0), steps of h = 0.2: Euler and midpoint
const SPRING_STEPS = (() => {
  const h = 0.2, E = [[1, 0]], M = [[1, 0]];
  for (let n = 0; n < 48; n++) {
    const [x, v] = E[n];
    E.push([x + h * v, v - h * x]);
    const [a, b] = M[n], am = a + (h / 2) * b, bm = b - (h / 2) * a;
    M.push([a + h * bm, b - h * am]);
  }
  return { h, E, M };
})();

export default {
  id: 'numerics',
  subject: 'math',
  title: "Métodos numéricos",
  level: "Avanzado",
  cover: 'numerics',
  tagline: "Cómo las computadoras encuentran raíces, calculan integrales, usan la aleatoriedad, ajustan curvas y, a veces, se equivocan en la aritmética.",
  description: r`La mayoría de las ecuaciones no se pueden resolver con una fórmula clara, por lo que las computadoras se aproximan. Exprima una raíz con bisección, corra hacia ella con el método de Newton, sume áreas con trapecios y parábolas, estime π lanzando dardos aleatorios, ajuste curvas a través de datos (y vea cómo eso puede salir mal) y descubra por qué $0.1 + 0.2$ no es exactamente $0.3$ en una computadora y cómo errores tan pequeños han tenido consecuencias reales.`,
  prereq: "Cálculo: integrales",
  chapters: [
    {
      title: "Encontrar raíces",
      summary: "Resolución de ecuaciones por aproximación.",
      lessons: [
        {
          id: 'bisection',
          title: "Bisección",
          summary: "Atrapa la raíz y córtala a la mitad",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Apriétalo",
              body: r`Para resolver $x^2 = 2$, busque una raíz de $f(x) = x^2 - 2$. Dado que $f(1) = -1 < 0$, $f(2) = 2 > 0$ y $f$ son continuos, una raíz debe estar entre 1 y 2.

**Bisección**: comprobar el punto medio. La mitad que todavía tenga un cambio de signo contiene la raíz; quédate con esa mitad y repite. Cada paso reduce a la mitad el intervalo.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Reducir a la mitad el intervalo",
              body: r`Avance por la bisección de $x^2 - 2$ en $[1, 2]$.`,
              widget: {
                kind: 'graph', xmin: 0.9, xmax: 2.1, ymin: -1.4, ymax: 2.2, grid: 0.25, gridY: 1, height: 300, axes: { xAt: 0.9, xfmt: (v) => v.toFixed(2) },
                params: { k: { min: 0, max: 8, step: 1, value: 0, label: "pasos", color: 'teal' } },
                curves: [{ f, color: 'violet', width: 3 }],
                extra: ({ plot, p, s }) => {
                  const iv = bisect(p.k), els = [];
                  iv.forEach(([a, b], i) => {
                    const y = -0.55 - i * 0.09, last = i === iv.length - 1; // below the tick numbers
                    els.push(s('line', { x1: plot.X(a), x2: plot.X(b), y1: plot.Y(y), y2: plot.Y(y), stroke: last ? 'var(--coral)' : 'var(--ink-3)', 'stroke-width': last ? 5 : 3, 'stroke-linecap': 'round' }));
                  });
                  const [a, b] = iv[iv.length - 1];
                  els.push(s('line', { x1: plot.X(a), x2: plot.X(a), y1: plot.Y(f(a)), y2: plot.Y(0), stroke: 'var(--coral)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }));
                  els.push(s('line', { x1: plot.X(b), x2: plot.X(b), y1: plot.Y(f(b)), y2: plot.Y(0), stroke: 'var(--coral)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }));
                  return els;
                },
                readout: (p) => {
                  const [a, b] = bisect(p.k)[p.k];
                  return r`raíz en $[${fix(a, 4)}, ${fix(b, 4)}]$, ancho $${sig(b - a, 3)}$`;
                },
              },
              after: r`Después de 8 pasos, la raíz queda atrapada en $[1.4140625, 1.41796875]$ y, de hecho, $\sqrt2 = 1.41421\ldots$ está dentro. La bisección es lenta pero **garantizada**: siempre que comiences con un cambio de signo, no puede fallar.`,
            },
            {
              type: 'numeric',
              title: "¿Cuántos pasos?",
              prompt: r`Comenzando con un intervalo de ancho 1, ¿cuántos pasos de bisección se necesitan para que el ancho sea menor que 0,001?`,
              hint: r`Cada paso reduce a la mitad el ancho: $\frac12, \frac14, \frac18, \ldots$ Después de los pasos $k$ es $\frac{1}{2^k}$. Recuerda $2^{10} = 1024$.`,
              unit: "pasos",
              answer: 10,
              wrong: [{ v: 1000, why: "Cada paso reduce a la mitad el ancho, por lo que se reduce como 2⁻ⁿ. Necesitas 2ⁿ > 1000." }, { v: 9, why: r`$2^{-9} = \frac{1}{512} \approx 0.00195$: aún no es lo suficientemente pequeño.` }],
              explain: r`$2^{-10} = \frac{1}{1024} < 0.001$, entonces **10 pasos**. Cada 10 pasos gana alrededor de 3 dígitos decimales.`,
            },
            {
              type: 'mcq',
              title: "Cuando la bisección no puede comenzar",
              prompt: r`¿Puede la bisección encontrar la raíz de $f(x) = (x - 1)^2$, que toca cero en $x = 1$ sin cruzar?`,
              choices: [
                { t: "No: f nunca es negativa, por lo que no hay cambio de signo para atrapar", ok: true },
                { t: "Sí, a partir de [0, 2]", why: r`$f(0) = 1$ y $f(2) = 1$ son ambos positivos: no hay cambio de signo, por lo que la bisección no tiene nada con qué trabajar.` },
                { t: "Si, pero lentamente", why: "La bisección necesita un cambio de signo para seguir reduciéndose a la mitad. Aquí no hay ninguno." },
              ],
              explain: r`La bisección necesita $f(a)$ y $f(b)$ de signos opuestos. Una raíz donde la gráfica apenas toca cero (una **raíz doble**) nunca cambia de signo, por lo que la bisección ni siquiera puede comenzar. El método de Newton todavía puede encontrarlo, aunque más lentamente de lo habitual.`,
            },
            {
              type: 'numeric',
              title: "Tres puntos medios",
              prompt: r`La bisección en $f(x) = x^2 - 2$ comienza con $[1, 2]$. El primer punto medio, 1,5, da $f > 0$, por lo que la raíz está en $[1, 1.5]$; el segundo, 1,25, da $f < 0$, por lo que está en $[1.25, 1.5]$. ¿Cuál es el tercer punto medio?`,
              answer: 1.375,
              tol: 0.0001,
              explain: r`$\frac{1.25 + 1.5}{2} = 1.375$ y $1.375^2 = 1.89 < 2$, por lo que la raíz ($\sqrt2 \approx 1.414$) está en $[1.375, 1.5]$. Cada paso gana un dígito binario de precisión.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Seis decimales",
              prompt: r`A partir de un intervalo de ancho 1, ¿cuántos pasos de bisección hacen que el ancho sea menor que $10^{-6}$?`,
              unit: "pasos",
              answer: 20,
              wrong: [{ v: 6, why: r`Cada paso solo mide la mitad del ancho. Necesitas $2^n > 10^6$.` }, { v: 19, why: r`$2^{19} = 524{,}288 < 10^6$. Un paso más.` }],
              hint: r`$2^{10} \approx 1000$, entonces $2^{20} \approx 10^6$.`,
              explain: r`$2^{20} = 1{,}048{,}576 > 10^6$, entonces 20 pasos. La bisección siempre gana aproximadamente 1 dígito decimal cada 3,3 pasos, sin importar cuán buena sea la función. El método de Newton, desde un buen comienzo, necesitaría sólo 3 o 4.`,
            },
          ],
          recap: [
            "Si una función continua cambia de signo en un intervalo, dentro de ella se encuentra una raíz.",
            "La bisección reduce a la mitad el intervalo en cada paso; siempre funciona pero es lento.",
            r`Después de los pasos $n$, el ancho es $2^{-n}$ del original.`,
          ],
        },
        {
          id: 'newton',
          title: "El método de Newton",
          summary: "Montar la tangente",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Sigue la recta tangente",
              body: r`A partir de una suposición $x_n$, dibuja la línea tangente a $f$ y observa dónde llega a cero. Esa es la siguiente suposición:
$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$$
Para $f(x) = x^2 - 2$, con $f'(x) = 2x$, esto se convierte en $x_{n+1} = \frac12\left(x_n + \frac{2}{x_n}\right)$: "promedia tu conjetura con 2 dividido por tu conjetura". Esta receta de raíz cuadrada se conocía en la antigüedad y a menudo se la llama método de Herón.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Pasos tangentes",
              body: r`Comience en $x_0 = 3$ y dé pasos de Newton.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 3.4, ymin: -2.5, ymax: 8, grid: 0.5, gridY: 2, height: 300,
                params: { k: { min: 0, max: 4, step: 1, value: 0, label: "pasos", color: 'coral' } },
                curves: [{ f, color: 'violet', width: 3 }],
                extra: ({ plot, p, s }) => {
                  const xs = newton(3, p.k), els = [];
                  for (let i = 0; i < p.k; i++) {
                    const x = xs[i], nx = xs[i + 1];
                    els.push(s('line', { x1: plot.X(x), y1: plot.Y(0), x2: plot.X(x), y2: plot.Y(f(x)), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }));
                    els.push(s('line', { x1: plot.X(x), y1: plot.Y(f(x)), x2: plot.X(nx), y2: plot.Y(0), stroke: 'var(--coral)', 'stroke-width': 2.5 }));
                  }
                  xs.forEach((x, i) => els.push(s('circle', { cx: plot.X(x), cy: plot.Y(0), r: i === xs.length - 1 ? 7 : 4, class: i === xs.length - 1 ? 'fl-coral' : 'fl-ink' })));
                  return els;
                },
                readout: (p) => {
                  const x = newton(3, p.k)[p.k];
                  return r`Error $x_{${p.k}} = ${x.toFixed(10)}$, $\;$ $${sci(Math.abs(x - Math.SQRT2))}$`;
                },
              },
              after: r`Los errores son aproximadamente 1,6, 0,42, 0,048, 0,0008, 0,0000002: una vez cerca, el número de dígitos correctos aproximadamente **se duplica** en cada paso. Esto se llama **convergencia cuadrática** y es por eso que las calculadoras y las computadoras usan métodos estilo Newton para raíces cuadradas y mucho más.`,
            },
            {
              type: 'numeric',
              title: "Un paso a mano",
              prompt: r`Utilizando $x_{n+1} = \frac12\left(x_n + \frac{2}{x_n}\right)$, calcule la siguiente estimación después de $x_n = 1.5$. (5 decimales).`,
              answer: 17 / 12,
              tol: 0.000006,
              wrong: [{ v: 1.75, tol: 0.0001, why: r`Calcula $\frac{2}{1.5} = 1.3333$ primero y luego promedielo con 1,5.` }],
              explain: r`$\frac12\left(1.5 + 1.33333\right) = 1.41667$. Un paso más da $1.4142157$, ya correcto con 5 decimales.`,
            },
            {
              type: 'interactive',
              title: "Sobrepasar",
              body: r`Método de Newton sobre $f(x) = \arctan x$, cuya única raíz es $x = 0$. Arrastra el punto de partida $x_0$ y observa los primeros pasos tangentes. Encuentra un comienzo desde el cual el método **huya** en lugar de converger.`,
              widget: {
                kind: 'graph', xmin: -6, xmax: 6, ymin: -1.8, ymax: 1.8, grid: false, height: 300, axes: { xticks: 1, yticks: 1 },
                params: { x0: { min: -2.5, max: 2.5, step: 0.01, value: 1, slider: false } },
                curves: [{ f: (x) => Math.atan(x), color: 'violet', width: 3 }],
                points: [{ x: (p) => p.x0, y: () => 0, drag: { x: 'x0' }, color: 'coral' }],
                extra: ({ plot, p, s }) => {
                  const xs = newtonAtan(p.x0, 4), els = [];
                  for (let i = 0; i < 4; i++) {
                    const x = xs[i], nx = xs[i + 1];
                    if (Math.abs(x) > 50) break;
                    els.push(s('line', { x1: plot.X(x), y1: plot.Y(0), x2: plot.X(x), y2: plot.Y(Math.atan(x)), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }));
                    els.push(s('line', { x1: plot.X(x), y1: plot.Y(Math.atan(x)), x2: plot.X(Math.max(-60, Math.min(60, nx))), y2: plot.Y(0), stroke: 'var(--coral)', 'stroke-width': 2 }));
                  }
                  return els;
                },
                readout: (p) => { const xs = newtonAtan(p.x0, 6); const fmt = (v) => (Math.abs(v) > 1e4 ? v.toExponential(1) : v.toFixed(3)); return `$x_0 = ${p.x0.toFixed(2)}$ → ${xs.slice(1, 5).map(fmt).join(', ')}${Math.abs(xs[6]) > 10 ? " · **¡huyendo!**" : Math.abs(xs[6]) < 1e-3 ? " · convergente a 0" : ''}`; },
                goal: (p) => Math.abs(newtonAtan(p.x0, 6)[6]) > 10,
                hint: "Los comienzos cercanos a 0 convergen. Intenta comenzar más lejos, más allá de 1,4 aproximadamente.",
                solution: { x0: 1.6 },
              },
              explain: r`Para $|x_0|$ más allá de $1.39$, la curva es tan plana que cada línea tangente se sobrepasa hacia el otro lado, más lejos que antes, y las conjeturas crecen explosivamente. Más cerca, Newton converge maravillosamente. El método de Newton es sólo convergente **localmente**: necesita una primera suposición suficientemente buena.`,
            },
            {
              type: 'numeric',
              title: "Raíz cúbica de 10",
              prompt: r`Utiliza un paso de Newton en $f(x) = x^3 - 10$ (es decir, $f'(x) = 3x^2$), comenzando desde $x_0 = 2$. ¿Qué es $x_1$? (4 decimales.)`,
              hint: r`$x_1 = x_0 - \frac{f(x_0)}{f'(x_0)}$ con $f(2) = 8 - 10 = -2$ y $f'(2) = 3 \times 4 = 12$.`,
              answer: 2 - (8 - 10) / 12,
              tol: 0.0001,
              wrong: [{ v: 2 - (8 - 10) / 6, tol: 0.0002, why: r`$f'(2) = 3 \times 2^2 = 12$, no 6.` }, { v: 2 - (8 - 10) / 12 - 2 * 0.1667, tol: 0.001, why: r`$x_1 = 2 - \frac{f(2)}{f'(2)} = 2 - \frac{-2}{12}$: restando sumas negativas.` }],
              explain: r`$x_1 = 2 - \frac{8 - 10}{12} = 2 + \frac16 \approx 2.1667$. La verdadera raíz cúbica es $2.15443\ldots$, y un paso más da $2.15450$.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Cuando Newton falla",
              prompt: r`El método de Newton en $f(x) = x^3 - 2x + 2$, comenzando en $x_0 = 0$, da $x_1 = 1$, luego $x_2 = 0$, luego $x_3 = 1$,… ¿Qué está pasando?`,
              choices: [
                { t: "Está atrapado en un ciclo: la tangente de cada punto conduce al otro, sin acercarse nunca a la raíz.", ok: true },
                { t: "Está convergiendo lentamente", why: "Alterna exactamente entre 0 y 1 para siempre. Tampoco lo es una raíz y no se acerca." },
                { t: "La función no tiene raíz.", why: r`Tiene una raíz real, cerca de $x \approx -1.77$. El método de Newton simplemente no puede alcanzarlo desde aquí.` },
              ],
              explain: r`El método de Newton es rápido **cuando funciona**, pero no tiene garantía: un mal punto de partida puede ciclar, desviarse o llegar a un punto donde $f' = 0$. Los solucionadores prácticos suelen combinar las dos ideas: la seguridad de la bisección con la velocidad de Newton.`,
            },
          ],
          recap: [
            r`Newton: $x_{n+1} = x_n - f(x_n)/f'(x_n)$, usando la recta tangente.`,
            "Cerca de una raíz, los dígitos correctos aproximadamente duplican cada paso (convergencia cuadrática).",
            "Los malos puntos de partida pueden hacer que el método de Newton funcione o falle.",
          ],
        },
      ],
    },
    {
      title: "Aproximaciones en todas partes",
      summary: "Integrales y aritmética informática.",
      lessons: [
        {
          id: 'trapezoid',
          title: "Integración numérica",
          summary: "Trapecios y Simpson",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Trapecios",
              body: r`Muchas integrales no tienen fórmula, por eso sumamos formas simples. La **regla trapezoidal** divide $[a, b]$ en franjas $n$ de ancho $h$ y reemplaza la curva de cada franja con una línea recta:
$$\int_a^b f(x)\,dx \approx h\left(\tfrac12 f(x_0) + f(x_1) + \dots + f(x_{n-1}) + \tfrac12 f(x_n)\right)$$
Duplicar $n$ hace que el error sea aproximadamente **4 veces** más pequeño.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "¿Cuántas tiras?",
              prompt: r`El valor exacto de $\int_0^\pi \sin x\,dx$ es 2. Encuentra la **menos** tiras para las cuales la estimación trapezoidal esté dentro de 0,01 del valor exacto.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: Math.PI, ymin: 0, ymax: 1.15, grid: false, height: 280, axes: { xticks: Math.PI / 4, xfmt: (v) => ['0', 'π/4', 'π/2', '3π/4', 'π'][Math.round(v / (Math.PI / 4))] ?? '' },
                params: { n: { min: 1, max: 20, step: 1, value: 2, label: "tiras", color: 'teal' } },
                curves: [{ f: (x) => Math.sin(x), color: 'violet', width: 3 }],
                extra: ({ plot, p, s }) => {
                  const els = [], h = Math.PI / p.n;
                  for (let k = 0; k < p.n; k++) {
                    const x0 = k * h, x1 = (k + 1) * h;
                    els.push(s('path', { d: `M${plot.X(x0)} ${plot.Y(0)} L${plot.X(x0)} ${plot.Y(Math.sin(x0))} L${plot.X(x1)} ${plot.Y(Math.sin(x1))} L${plot.X(x1)} ${plot.Y(0)} Z`, class: 'fl-teal-soft', stroke: 'var(--teal)', 'stroke-width': 1.5, opacity: 0.85 }));
                  }
                  return els;
                },
                readout: (p) => r`estimación $${trap(p.n).toFixed(5)}$, $\;$ error $${(2 - trap(p.n)).toFixed(5)}$`,
                goal: (p) => p.n === 13,
                hint: "El error debe caer por debajo de 0,01. Marca 12 y 13 tiras.",
                solution: { n: 13 },
              },
              explain: r`Con 12 tiras el error es de aproximadamente 0,0114; con **13** es 0,0097. Los trapecios siempre se encuentran debajo de esta curva (se dobla hacia abajo), por lo que la estimación siempre es demasiado pequeña.`,
            },
            {
              type: 'numeric',
              title: "La regla de Simpson",
              prompt: r`**Regla de Simpson** ajusta parábolas en lugar de líneas rectas: con dos franjas de ancho $h$, $\int_a^b f \approx \frac{h}{3}\big(f(x_0) + 4f(x_1) + f(x_2)\big)$. Úselo para $\int_0^2 x^2\,dx$ con $h = 1$. (3 decimales).`,
              answer: 8 / 3,
              tol: 0.0006,
              wrong: [{ v: 3, why: "Esa es la regla trapezoidal. Simpson utiliza los pesos 1, 4, 1 y el factor h/3." }],
              explain: r`$\frac13(0 + 4 \times 1 + 4) = \frac83 \approx 2.667$: exactamente correcto, porque la regla de Simpson se ajusta a parábolas y $x^2$ **es** una parábola. Sorprendentemente, también es exacto para las cúbicas. La regla trapezoidal con los mismos puntos da 3.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Trapecios versus Simpson",
              body: r`Compara los errores de las dos reglas en $\int_0^\pi \sin x\,dx = 2$ a medida que crece el número de tiras (Simpson necesita un número par).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 1, grid: false, axes: false, height: 120, pad: 10,
                params: { n: { min: 2, max: 40, step: 2, value: 4, label: "tiras", color: 'teal' } },
                extra: ({ plot, p, s }) => [
                  s('text', { x: plot.X(0.27), y: plot.Y(0.62), class: 'lbl', 'text-anchor': 'middle', text: "Trapecios" }),
                  s('text', { x: plot.X(0.27), y: plot.Y(0.22), class: 'lbl', 'text-anchor': 'middle', style: 'font-size:22px', text: Math.abs(2 - trap(p.n)).toExponential(2) }),
                  s('text', { x: plot.X(0.73), y: plot.Y(0.62), class: 'lbl', 'text-anchor': 'middle', text: "simpson" }),
                  s('text', { x: plot.X(0.73), y: plot.Y(0.22), class: 'lbl', 'text-anchor': 'middle', style: 'font-size:22px', text: Math.abs(2 - simpson(p.n)).toExponential(2) }),
                ],
                readout: (p) => `Errores con tiras ${p.n}. Duplicar las tiras divide el error del trapezoide por aproximadamente 4 y el de Simpson por aproximadamente 16.`,
              },
              after: r`El error del trapecio se reduce como $\frac{1}{n^2}$, el de Simpson como $\frac{1}{n^4}$. Con 40 tiras, Simpson tiene una precisión de aproximadamente 7 dígitos, mientras que los trapecios logran 3. Elegir un método más inteligente supera a la fuerza bruta.`,
            },
            {
              type: 'numeric',
              title: "Dos trapecios",
              prompt: r`Estima $\int_0^1 x^2\,dx$ con la regla del trapezoide usando 2 tiras ($h = 0.5$): $\frac{h}{2}\left[f(0) + 2f(0.5) + f(1)\right]$.`,
              answer: 0.375,
              tol: 0.0001,
              explain: r`$\frac{0.5}{2}(0 + 0.5 + 1) = 0.375$, frente al $\frac13$ exacto. Los trapecios se sobreestiman aquí porque la curva cae por debajo de las cimas rectas. La regla de Simpson obtiene $\frac13$ exactamente.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Simpson en un seno",
              prompt: r`Aplicar la regla de Simpson con solo 2 tiras ($h = \frac\pi2$) a $\int_0^\pi \sin x\,dx$. (3 decimales).`,
              answer: (Math.PI / 6) * 4,
              tol: 0.001,
              wrong: [{ v: Math.PI / 2, tol: 0.001, why: r`Esa es la regla trapezoidal. Simpson: $\frac{h}{3}\left(f(0) + 4f(\frac\pi2) + f(\pi)\right)$.` }, { v: 2, why: "Ese es el valor exacto. La estimación de Simpson de 2 tiras es cercana, pero no exacta." }],
              hint: r`$\frac{h}{3}(0 + 4 \times 1 + 0)$ con $h = \frac{\pi}{2}$.`,
              explain: r`$\frac{\pi/2}{3} \times 4 = \frac{2\pi}{3} \approx 2.094$, con solo 0,094 de diferencia usando solo tres puntos. La regla trapezoidal con los mismos puntos da $\frac{\pi}{2} \approx 1.571$, con un desfase de 0,43.`,
            },
          ],
          recap: [
            "La regla trapezoidal aproxima una curva con segmentos rectos.",
            "Su error se reduce aproximadamente 4 veces cada vez que se duplica el número de tiras.",
            "La regla de Simpson utiliza parábolas y es mucho más precisa para funciones suaves.",
          ],
        },
        {
          id: 'floating',
          title: "Aritmética informática",
          summary: "Por qué 0,1 + 0,2 ≠ 0,3",
          icon: 'bulb',
          steps: [
            {
              type: 'explain',
              title: "Fracciones binarias",
              body: r`Las computadoras almacenan números en binario **punto flotante**: una fracción binaria multiplicada por una potencia de 2, con aproximadamente 16 dígitos decimales significativos.

Pero muchos decimales simples no tienen una forma binaria exacta. Así como $\frac13 = 0.333\ldots$ nunca termina en decimal, $0.1$ en binario es $0.000110011001100\ldots$ y se repite para siempre. La computadora almacena el valor más cercano que puede, muy ligeramente desviado. Entonces, en la mayoría de los lenguajes de programación, agregar $0.1 + 0.2$ da $0.30000000000000004$.`,
            },
            {
              type: 'mcq',
              title: "Comprobando la igualdad",
              prompt: r`Un programa prueba si $a + b = 0.3$ es exactamente, con $a = 0.1$ y $b = 0.2$, y descubre que es falso. ¿Cuál es la forma más segura de comparar?`,
              choices: [
                { t: "Comprueba si la diferencia es pequeña: |a + b − 0,3| < 10⁻⁹", ok: true },
                { t: "Utiliza una prueba de igualdad más estricta", why: "Cualquier prueba de igualdad exacta compara los valores binarios almacenados, que difieren ligeramente." },
                { t: "Convierta ambos a texto y compare las cadenas.", why: "Eso depende de cuántos dígitos se impriman y oculta el problema real. Compárese con una tolerancia." },
              ],
              explain: r`Los números de coma flotante deben compararse con una **tolerancia**. (El dinero generalmente se almacena en números enteros de centavos exactamente por esta razón).`,
            },
            {
              type: 'interactive',
              title: "Cancelación catastrófica",
              body: r`Para $x$ pequeño, $\dfrac{1 - \cos x}{x^2}$ debería estar muy cerca de $\frac12$. Reduzca $x$ y compare la respuesta de la computadora para esta fórmula con la fórmula equivalente $\dfrac{2\sin^2(x/2)}{x^2}$. Encuentra un $x$ donde la primera fórmula dé una respuesta completamente incorrecta.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 1, grid: false, axes: false, height: 120, pad: 10,
                params: { k: { min: 1, max: 10, step: 0.5, value: 2, label: 'x', color: 'coral', format: (v) => `$10^{-${fix(v, 1)}}$` } },
                extra: ({ plot, p, s }) => {
                  const x = 10 ** -p.k, a = (1 - Math.cos(x)) / (x * x), b = (2 * Math.sin(x / 2) ** 2) / (x * x);
                  return [
                    s('text', { x: plot.X(0.27), y: plot.Y(0.62), class: 'lbl', 'text-anchor': 'middle', text: '(1 − cos x)/x²' }),
                    s('text', { x: plot.X(0.27), y: plot.Y(0.2), class: 'lbl', 'text-anchor': 'middle', style: 'font-size:22px', text: a.toFixed(10) }),
                    s('text', { x: plot.X(0.73), y: plot.Y(0.62), class: 'lbl', 'text-anchor': 'middle', text: "2 sen²(x/2)/x²" }),
                    s('text', { x: plot.X(0.73), y: plot.Y(0.2), class: 'lbl', 'text-anchor': 'middle', style: 'font-size:22px', text: b.toFixed(10) }),
                  ];
                },
                readout: (p) => { const x = 10 ** -p.k, a = (1 - Math.cos(x)) / (x * x); return Math.abs(a - 0.5) > 0.1 ? "La primera fórmula ha perdido **toda** su precisión." : Math.abs(a - 0.5) > 1e-6 ? "La primera fórmula empieza a fallar." : "Ambos están de acuerdo."; },
                goal: (p) => Math.abs((1 - Math.cos(10 ** -p.k)) / 10 ** (-2 * p.k) - 0.5) > 0.1,
                hint: "Sigue encogiéndose x. Por debajo de aproximadamente 10⁻⁸, cos x se redondea exactamente a 1.",
                solution: { k: 8 },
              },
              explain: r`Cuando $x$ es pequeño, $\cos x$ está tan cerca de 1 que se redondea exactamente a $1$ en punto flotante, y $1 - \cos x$ se convierte en 0: todos sus dígitos significativos **cancelan**. La segunda fórmula nunca resta números casi iguales, por lo que sigue siendo precisa. Reorganizar fórmulas para evitar tales restas es una habilidad básica de la programación numérica.`,
            },
            {
              type: 'mcq',
              title: "El orden importa",
              prompt: r`Una computadora suma un millón de copias de $10^{-16}$ al número $1$, una a la vez, redondeando después de cada suma. ¿Qué obtiene?`,
              choices: [
                { t: "Exactamente 1: cada pequeña adición se redondea", ok: true },
                { t: r`$1.0000000001$`, why: r`Esa es la respuesta verdadera, pero $1 + 10^{-16}$ redondea a 1 cada vez, ya que los dobles sólo contienen alrededor de 16 dígitos significativos.` },
                { t: "Un mensaje de error", why: "No hay ningún error: las adiciones se completan silenciosamente." },
              ],
              explain: r`Cerca de 1, los dobles están espaciados aproximadamente $2.2 \times 10^{-16}$, por lo que $1 + 10^{-16}$ se redondea a 1, un millón de veces. Suma los pequeños números entre sí **primero** (obteniendo $10^{-10}$) y luego suma 1, y obtendrás la respuesta correcta. En coma flotante, la suma no es asociativa: el orden importa.`,
            },
            {
              type: 'numeric',
              title: "Dígitos de precisión",
              prompt: r`Un número de punto flotante de 64 bits tiene una mantisa de 53 bits, por lo que su precisión relativa es aproximadamente $2^{-53} \approx 1.1 \times 10^{-16}$. ¿Aproximadamente cuántos dígitos decimales significativos son?`,
              answer: 16,
              tol: 1,
              explain: r`$\log_{10} 2^{53} \approx 15.95$, entonces unos 16 dígitos (15 siempre confiables). Mucho para la mayoría de los propósitos, hasta que al restar números casi iguales se desecha la mayoría.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una deriva mortal",
              prompt: r`Durante la Guerra del Golfo de 1991, una batería de misiles Patriot contaba el tiempo en décimas de segundo, pero su valor almacenado de 0,1 era demasiado pequeño en aproximadamente $9.5 \times 10^{-8}$ segundos. Después de 100 horas de funcionamiento continuo, ¿cuánto aumentó el error del reloj, en segundos? (2 decimales.)`,
              hint: r`Primero cuenta las décimas de segundo en 100 horas: $100 \times 3600 \times 10$. Cada uno suma un error de $9.5 \times 10^{-8}$ s.`,
              unit: 's',
              answer: 100 * 3600 * 10 * 9.5e-8,
              tol: 0.006,
              wrong: [{ v: 100 * 3600 * 9.5e-8, tol: 0.001, why: "El reloj marca 10 veces por segundo, así que multiplícalo por el número de décimas, no de segundos." }],
              explain: r`$100 \times 3600 \times 10 = 3.6$ millones de ticks, cada uno con $9.5 \times 10^{-8}$ s: alrededor de **0,34 s**. Un misil Scud recorre más de 500 m en ese tiempo. El 25 de febrero de 1991, la batería de Dhahran no logró interceptar un Scud entrante, lo que mató a 28 soldados. Un pequeño error de redondeo, acumulado, se convirtió en una tragedia.`,
            },
          ],
          recap: [
            "Las computadoras almacenan números en coma flotante binaria con precisión limitada.",
            "Los decimales como 0,1 no se pueden almacenar exactamente, por lo que aparecen pequeños errores.",
            "Compara números de punto flotante con una tolerancia y esté atento a los errores acumulados.",
          ],
        },
      ],
    },
    {
      title: "Aleatoriedad y ajuste de curvas",
      summary: "Métodos de Monte Carlo e interpolación.",
      lessons: [
        {
          id: 'montecarlo',
          title: "Montecarlo",
          summary: "Calcular con números aleatorios",
          icon: 'target',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Dardos en una plaza",
              body: r`Un círculo de radio 1 se encuentra dentro de un cuadrado $2 \times 2$. Lanzas dardos que caen uniformemente al azar en el cuadrado.`,
              widget: {
                kind: 'figure', h: 250, label: "Un círculo de radio 1 dentro de un cuadrado de 2 por 2, con dardos esparcidos por el cuadrado.", maxWidth: 480,
                draw: () => {
                  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
                  const c = [300, 120], r = 100, dots = [...Array(70)].map(() => [200 + rnd() * 200, 20 + rnd() * 200]);
                  return [Dw.box(200, 20, 200, 200, 'surface', { rx: 0, stroke: 'ink' }), Dw.circle(c, r, { fill: 'blue', stroke: 'blue', width: 2.5 }),
                    ...dots.map(([x, y]) => Dw.dot(x, y, Math.hypot(x - c[0], y - c[1]) < r ? 'blue' : 'coral', 3.5)),
                    Dw.seg(c, [400, 120], { color: 'ink', width: 2 }), Dw.label(350, 112, '1', { size: 15, weight: 700 }),
                    Dw.label(300, 242, "cuadrado: 2 × 2", { size: 14 }), Dw.label(420, 60, "círculo:", { size: 14, anchor: 'start', color: 'blue' }), Dw.label(420, 80, "radio 1", { size: 14, anchor: 'start', color: 'blue' })];
                },
              },
              prompt: "¿Qué fracción de los dardos debería caer dentro del círculo?",
              hint: r`Los dardos caen uniformemente, por lo que la fracción interior es (área del círculo) ÷ (área del cuadrado) $= \frac{\pi \times 1^2}{2 \times 2}$.`,
              choices: [
                { t: r`$\frac{\pi}{4} \approx 0.785$`, ok: true },
                { t: r`$\frac12$`, why: r`El círculo ocupa mucho más de la mitad del cuadrado: compare las áreas, $\pi \times 1^2$ con $2 \times 2$.` },
                { t: r`$\frac{\pi}{2}$`, why: r`¡Eso es más de 1! La fracción es (área del círculo) ÷ (área del cuadrado) $= \frac{\pi}{4}$.` },
              ],
              explain: r`La fracción es $\frac{\text{área del círculo}}{\text{área del cuadrado}} = \frac{\pi}{4}$. Entonces, contar dardos proporciona una forma de **estimar** $\pi$: multiplica la fracción interna por 4. Usar la aleatoriedad para calcular un número definido se llama **método de Monte Carlo**.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Tira los dardos",
              body: r`Cada punto es un punto aleatorio en el cuadrado. Tira más y mira la estimación de $\pi$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.05, xmax: 1.05, ymin: -1.05, ymax: 1.05, grid: false, axes: false, maxWidth: 380,
                params: { N: { min: 10, max: 20000, step: 10, value: 200, label: "dardos", color: 'violet' } },
                extra: ({ plot, p, s }) => {
                  let din = '', dout = '';
                  for (let i = 0; i < p.N; i++) { const [x, y] = DARTS[i], seg = `M${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}h0`; if (x * x + y * y <= 1) din += seg; else dout += seg; }
                  const w = p.N > 3000 ? 1.6 : 3;
                  return [
                    s('rect', { x: plot.X(-1), y: plot.Y(1), width: plot.X(1) - plot.X(-1), height: plot.Y(-1) - plot.Y(1), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }),
                    s('path', { d: din, stroke: 'var(--blue)', 'stroke-width': w, 'stroke-linecap': 'round' }),
                    s('path', { d: dout, stroke: 'var(--coral)', 'stroke-width': w, 'stroke-linecap': 'round' }),
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }),
                  ];
                },
                readout: (p) => { let k = 0; for (let i = 0; i < p.N; i++) { const [x, y] = DARTS[i]; if (x * x + y * y <= 1) k++; } const est = (4 * k) / p.N; return r`${k} de ${p.N} dentro: $\pi \approx 4 \times \frac{${k}}{${p.N}} = ${est.toFixed(4)}$ (error $${Math.abs(est - Math.PI).toFixed(4)}$)`; },
              },
              after: r`La estimación se desvía, pero poco a poco se concreta. Con 20.000 dardos, normalmente está dentro de aproximadamente 0,01 de $\pi$: correcto con sólo dos decimales. Montecarlo es fácil pero lento de converger.`,
            },
            {
              type: 'numeric',
              title: "De un conteo",
              prompt: r`En un experimento, 7.854 de 10.000 dardos aleatorios cayeron dentro del círculo. ¿Cuál es la estimación de $\pi$?`,
              hint: r`La fracción interior debería ser $\frac{\pi}{4}$. Entonces $\pi \approx 4 \times \frac{7854}{10000}$.`,
              answer: 3.1416,
              tol: 0.0001,
              wrong: [{ v: 0.7854, tol: 0.0001, why: "Esa es la fracción del interior. Multiplica por 4." }],
              explain: r`$4 \times 0.7854 = 3.1416$. (Una carrera afortunada: con 10.000 dardos el error típico es de aproximadamente 0,016.)`,
            },
            {
              type: 'numeric',
              title: "La ley de la raíz cuadrada",
              body: r`El error típico de una estimación de Monte Carlo se reduce como $\dfrac{1}{\sqrt N}$, donde $N$ es el número de muestras aleatorias.`,
              prompt: "¿Cuántas veces más muestras necesitas para que el error sea 10 veces menor?",
              unit: '×',
              answer: 100,
              wrong: [{ v: 10, why: r`Error $\propto \frac{1}{\sqrt N}$. Para dividirlo entre 10, $\sqrt N$ debe crecer 10 veces, por lo que $N$ debe crecer $10^2$ veces.` }, { v: 1000, why: r`$\sqrt{100} = 10$: 100 veces las muestras es suficiente.` }],
              explain: r`$\sqrt{100} = 10$, por lo que 100 veces las muestras dan 10 veces menos error: cada dígito extra correcto cuesta 100 veces más trabajo. Eso es terrible para calcular $\pi$, pero Monte Carlo tiene un superpoder: la misma ley $\frac{1}{\sqrt N}$ se cumple en cualquier número de dimensiones.`,
            },
            {
              type: 'explain',
              title: "Nacido en Los Álamos",
              body: r`En 1946, el matemático Stanisław Ulam, recuperándose de una enfermedad, se preguntaba sobre las posibilidades de ganar un juego de paciencia (solitario). En lugar de calcular, se imaginó simplemente jugando muchos juegos y contando. Con John von Neumann convirtió esto en una forma de simular neutrones en la investigación de armas nucleares en las primeras computadoras electrónicas, cuyo nombre en código proviene del casino de Montecarlo.

Hoy en día, los métodos de Monte Carlo valoran opciones financieras, reproducen la luz en películas animadas (trazando rayos de luz aleatorios), predicen conjuntos climáticos y estiman integrales en cientos de dimensiones, donde los métodos de cuadrícula como la regla de Simpson son inútiles: una cuadrícula de sólo 10 puntos por dimensión en 100 dimensiones tiene puntos $10^{100}$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Volumen de una pelota",
              body: r`Se lanzan puntos aleatorios al cubo $-1 \le x, y, z \le 1$, de volumen 8. Aproximadamente el 52,4% de ellos caen dentro de la bola de radio 1.`,
              prompt: "¿Cuál es el volumen estimado de la pelota? (2 decimales.)",
              answer: 0.524 * 8,
              tol: 0.01,
              wrong: [{ v: 0.524 * 4, tol: 0.01, why: "El cubo tiene lado 2, por lo que su volumen es 2³ = 8." }],
              explain: r`$0.524 \times 8 \approx 4.19$, coincidente con $\frac43\pi \approx 4.189$. En 10 dimensiones, sólo alrededor del 0,25% del cubo se encuentra dentro de la bola, y en 20 dimensiones, alrededor del 0,0000025%: las bolas de alta dimensión son en su mayoría esquinas vacías del cubo. Monte Carlo maneja estos espacios donde falla la intuición.`,
            },
          ],
          recap: [
            "Montecarlo: estimar una cantidad mediante muestreo aleatorio (por ejemplo, π de dardos aleatorios).",
            r`El error se reduce como $1/\sqrt N$: cada dígito adicional cuesta 100 veces más muestras.`,
            "Su punto fuerte son las grandes dimensiones, donde las rejillas son irremediables.",
          ],
        },
        {
          id: 'interpolation',
          title: "Curvas de ajuste",
          summary: "A través de los puntos, y el peligro en los bordes.",
          icon: 'pencil',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Entre dos lecturas",
              prompt: r`Un termómetro marca 12 °C a las 9:00 y 18 °C a las 11:00. Suponiendo que la temperatura cambia constantemente, ¿cuál era a las 10:30?`,
              hint: r`Las 10:30 son las tres cuartas partes del camino entre las 9:00 y las 11:00. La temperatura aumentó 6 °C durante ese tiempo.`,
              unit: '°C',
              answer: 16.5,
              wrong: [{ v: 15, why: "Eso es a las 10:00, a mitad de camino. Las 10:30 son las tres cuartas partes del camino." }],
              explain: r`Las 10:30 son $\frac34$ del camino de 9:00 a 11:00, por lo que $12 + \frac34 \times 6 = 16.5$ °C. Estimar entre valores conocidos como este es **interpolación**; aquí, interpolación **lineal**.`,
            },
            {
              type: 'explain',
              title: "Una curva que pasa por todos los puntos.",
              body: r`Por 2 puntos cualesquiera pasa exactamente una línea recta; a través de 3 cualesquiera (con diferentes valores de $x$) exactamente una parábola; y en general:

::: key
A través de puntos $n$ con diferentes valores de $x$ pasa exactamente un polinomio de grado como máximo $n - 1$, el **polinomio de interpolación**.
:::

Joseph-Louis Lagrange dio una fórmula para ello en 1795. Parece natural que más puntos signifiquen un mejor ajuste a la función subyacente. Sorprendentemente, eso puede salir muy mal.`,
            },
            {
              type: 'interactive',
              title: "El fenómeno de Runge",
              body: r`La curva violeta es $f(x) = \dfrac{1}{1 + 25x^2}$. La curva de coral es el polinomio a través de los puntos $n$ muestreados de ella. Con puntos **igualmente espaciados**, ¡agregar más empeora los movimientos en los bordes! Cambia a puntos **Chebyshev** (agrupados cerca de los extremos) y busque una configuración con **11** puntos y un error máximo inferior a **0,2**.`,
              widget: {
                kind: 'graph', xmin: -1.05, xmax: 1.05, ymin: -0.6, ymax: 1.6, grid: false, height: 300, axes: { xticks: 0.5, yticks: 0.5 },
                params: {
                  n: { min: 3, max: 15, step: 1, value: 11, label: "puntos", color: 'coral' },
                  ch: { min: 0, max: 1, step: 1, value: 0, label: "espaciado", color: 'blue', format: (v) => (v ? 'Chebyshev' : "igual") },
                },
                curves: [
                  { f: (x) => runge(x), color: 'violet', width: 3 },
                  { f: (x, p) => lagrange(nodes(p.n, p.ch), x), from: -1, to: 1, color: 'coral', width: 2, n: 400 },
                ],
                extra: ({ plot, p, s }) => nodes(p.n, p.ch).map((x) => s('circle', { cx: plot.X(x), cy: plot.Y(runge(x)), r: 5, class: 'fl-ink' })),
                readout: (p) => `Error máximo: **${maxErr(p.n, p.ch).toFixed(3)}**`,
                goal: (p) => p.n === 11 && maxErr(p.n, p.ch) < 0.2,
                hint: "Mantenga 11 puntos, pero cambie el espaciado.",
                solution: { n: 11, ch: 1 },
              },
              explain: r`Con 11 puntos equiespaciados, el polinomio oscila hacia un error de casi 2 cerca de los extremos, y con 15 puntos alrededor de 7. Carl Runge descubrió esto en 1901. **Los puntos de Chebyshev**, $x_k = \cos\frac{(2k+1)\pi}{2n}$, se amontonan hacia los extremos lo suficiente para controlar los movimientos: 11 de ellos dan un error de aproximadamente 0,1, y más puntos siempre ayudan.`,
            },
            {
              type: 'mcq',
              title: 'Splines',
              prompt: "Los diseñadores y los programas de gráficos por computadora generalmente dibujan curvas suaves a través de muchos puntos con **splines**: polinomios de bajo grado separados (a menudo cúbicos) entre puntos vecinos, unidos suavemente. ¿Por qué?",
              choices: [
                { t: "Cada pieza sólo depende de puntos cercanos, por lo que no hay cambios bruscos en toda la curva.", ok: true },
                { t: "Un solo polinomio de alto grado no puede pasar por todos los puntos.", why: "Puede: siempre hay exactamente uno. El problema es que puede moverse violentamente entre los puntos." },
                { t: "Los cúbicos son los únicos polinomios que las computadoras pueden evaluar", why: "Las computadoras evalúan cualquier polinomio fácilmente. Los splines evitan la inestabilidad de un polinomio de alto grado." },
              ],
              explain: r`Una spline mantiene cada pieza simple y local, por lo que mover un punto solo afecta la curva cercana. El nombre proviene de las finas tiras de madera flexibles que los constructores navales doblaban a través de clavijas para dibujar curvas suaves en el casco. Las fuentes, las carrocerías de los automóviles y las rutas de animación se construyen a partir de splines.`,
            },
            {
              type: 'numeric',
              title: "Una parábola que pasa por tres puntos.",
              prompt: r`La parábola $y = ax^2 + bx + c$ pasa por $(0, 1)$, $(1, 2)$ y $(2, 5)$. ¿Cuál es el valor de $y$ en $x = 3$?`,
              answer: 10,
              wrong: [{ v: 8, why: r`Eso continúa las diferencias 1, 3 como si siguieran subiendo de 3s. Busca $a$, $b$, $c$: $c = 1$, luego $a + b = 1$ y $4a + 2b = 4$.` }, { v: 9, why: r`Encuentra la parábola: $c = 1$, $a + b = 1$, $4a + 2b = 4$ dan $a = 1$, $b = 0$.` }],
              hint: r`$c = 1$ desde el primer punto. Luego $a + b + 1 = 2$ y $4a + 2b + 1 = 5$.`,
              explain: r`$c = 1$, $a + b = 1$, $4a + 2b = 4$, entonces $a = 1$, $b = 0$: $y = x^2 + 1$, dando $y(3) = 10$. (Las diferencias 1, 3, 5 aumentan en 2 cada vez, el sello distintivo de una parábola).`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Más allá de los datos",
              prompt: r`Una empresa ajusta exactamente un polinomio de grado 5 a lo largo de seis años de cifras de ventas y lo utiliza para pronosticar las ventas del próximo año. ¿Por qué es esto riesgoso?`,
              choices: [
                { t: "Fuera del rango de datos, los polinomios de alto grado pueden dispararse violentamente; un ajuste perfecto a los datos del pasado no dice nada sobre el futuro", ok: true },
                { t: "Los polinomios no se pueden evaluar fuera del rango de datos", why: "Se pueden evaluar en cualquier lugar. El problema es que los valores que existen a menudo no tienen sentido." },
                { t: "No hay riesgo: un ajuste exacto significa que el modelo es perfecto", why: "Seis puntos siempre tienen un ajuste exacto de grado 5, incluso si son puro ruido. Ajustar exactamente no es lo mismo que entender la tendencia." },
              ],
              explain: r`Seis puntos siempre tienen un ajuste exacto de grado 5, incluso ruido puro, por lo que el ajuste no prueba nada. Más allá de los datos (**extrapolación**), el polinomio está controlado por su potencia más alta y puede oscilar en cualquier lugar, tal como los movimientos de Runge en los bordes. Un modelo más simple que no pasa por todos los puntos generalmente pronostica mucho mejor: este es el problema del **sobreajuste**, fundamental para las estadísticas y el aprendizaje automático.`,
            },
          ],
          recap: [
            "n puntos determinan exactamente un polinomio de grado ≤ n − 1.",
            "Con puntos igualmente espaciados, la interpolación de alto grado puede oscilar enormemente (fenómeno de Runge); Los puntos de Chebyshev lo solucionan.",
            "Los splines unen piezas locales simples; los ajustes exactos se extrapolan mal (sobreajuste).",
          ],
        },
        {
          id: 'ode-steps',
          title: "Avanzando en el tiempo",
          summary: "Resolver ecuaciones diferenciales numéricamente",
          icon: 'right',
          steps: [
            {
              type: 'explain',
              title: "Sigue la pendiente",
              body: r`Una ecuación diferencial $y' = f(t, y)$ te indica la pendiente en cada punto. Para seguir una solución numéricamente, realice pequeños pasos de tiempo $h$. El método más simple, **método de Euler**, pretende que la pendiente se mantenga constante durante cada paso:
$$y_{n+1} = y_n + h\,f(t_n, y_n).$$
El **método del punto medio** es más inteligente: se necesita medio paso para estimar la pendiente en el medio del intervalo y luego usa esa pendiente para el paso completo.`,
            },
            {
              type: 'numeric',
              title: "Dos pasos de Euler",
              prompt: r`Resuelva $y' = y$ con $y(0) = 1$ usando el método de Euler con dos pasos de $h = 0.5$. ¿Qué valor obtienes por $y(1)$? (La respuesta exacta es $e \approx 2.718$).`,
              hint: r`Cada paso de Euler es $y_\text{nuevo} = y + h \cdot y'$ y aquí $y' = y$. Paso 1: $1 + 0.5 \times 1 = 1.5$. El paso 2 comienza desde 1.5.`,
              answer: 2.25,
              tol: 0.001,
              explain: r`Paso 1: $1 + 0.5 \times 1 = 1.5$. Paso 2: $1.5 + 0.5 \times 1.5 = 2.25$. Euler subestima aquí porque la pendiente verdadera sigue aumentando durante cada paso.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "¿Cuántos pasos?",
              prompt: r`Utiliza pasos iguales de $N$ para pasar de $t = 0$ a $t = 1$ para $y' = y$. Euler (coral) y el punto medio (violeta) se comparan con la curva exacta (discontinua). Encuentra el $N$ **más pequeño** para el cual la respuesta de Euler esté dentro del **1%** de $e$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0.8, ymax: 2.9, grid: false, height: 260, axes: { xlabel: 't', yticks: 0.5, xticks: 0.2, yAt: 0.8 },
                params: { N: { min: 1, max: 80, step: 1, value: 4, label: "pasos sustantivo, masculino—", color: 'coral' } },
                curves: [{ f: (x) => Math.exp(x), color: 'muted', dash: true, width: 2 }],
                extra: ({ plot, p, s }) => { const h = 1 / p.N; let ye = 1, ym = 1, de = `M${plot.X(0)} ${plot.Y(1)}`, dm = de; for (let i = 1; i <= p.N; i++) { ye += h * ye; ym = ym * (1 + h + (h * h) / 2); de += `L${plot.X(i * h).toFixed(1)} ${plot.Y(ye).toFixed(1)}`; dm += `L${plot.X(i * h).toFixed(1)} ${plot.Y(ym).toFixed(1)}`; } return [s('path', { d: de, fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2.5 }), s('path', { d: dm, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 2.5 })]; },
                readout: (p) => { const h = 1 / p.N, ye = (1 + h) ** p.N, ym = (1 + h + (h * h) / 2) ** p.N; return `Euler **${ye.toFixed(4)}** (error ${((100 * (Math.E - ye)) / Math.E).toFixed(2)}%) · punto medio ${ym.toFixed(4)} (error ${((100 * (Math.E - ym)) / Math.E).toFixed(3)}%)`; },
                goal: (p) => p.N === 50,
                hint: "El error de Euler es aproximadamente e/(2N).",
                solution: { N: 50 },
              },
              explain: r`Se necesitan **50** pasos de Euler para llegar dentro del 1% ($(1 + \frac{1}{50})^{50} \approx 2.692$). El método del punto medio está dentro del 1% con solo 4 pasos y dentro del 0,01% con 50. Los mejores métodos no son sólo un poco mejores: sus errores se reducen mucho más rápido a medida que $h$ se reduce.`,
            },
            { /*anim:numerics*/
              type: 'explain',
              kicker: "Explora",
              title: "Euler sale en espiral",
              body: r`Una masa sobre un resorte, $x'' = -x$, dibujada en el **plano de fase**: posición transversal, velocidad hacia arriba. El verdadero movimiento gira alrededor del {tinta:círculo punteado} para siempre. Aquí están el método de {coral:Euler} y el método {violet:midpoint}, ambos con pasos de $h = 0.2$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.7, xmax: 2.7, ymin: -2.7, ymax: 2.7, grid: false, axes: false, maxWidth: 420, clipExtra: true,
                animate: { param: 't', speed: 4, max: 52, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const { E, M } = SPRING_STEPS, n = Math.min(48, Math.floor(p.t)), els = [];
                  const P = (pts) => pts.map(([x, v], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(v).toFixed(1)}`).join('');
                  els.push(s('line', { x1: plot.X(-2.7), x2: plot.X(2.7), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--axis)', 'stroke-width': 1.2 }));
                  els.push(s('line', { x1: plot.X(0), x2: plot.X(0), y1: plot.Y(-2.7), y2: plot.Y(2.7), stroke: 'var(--axis)', 'stroke-width': 1.2 }));
                  els.push(s('text', { x: plot.X(2.65), y: plot.Y(0) - 8, 'text-anchor': 'end', class: 'axis-label', text: "posición x" }));
                  els.push(s('text', { x: plot.X(0) + 8, y: plot.Y(2.55), class: 'axis-label', text: "velocidad v" }));
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }));
                  for (const [pts, col] of [[E, 'coral'], [M, 'violet']]) {
                    els.push(s('path', { d: P(pts.slice(0, n + 1)), fill: 'none', stroke: `var(--${col})`, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
                    for (let i = 0; i <= n; i++) els.push(s('circle', { cx: plot.X(pts[i][0]), cy: plot.Y(pts[i][1]), r: i === n ? 5.5 : 2.5, class: `fl-${col}` }));
                  }
                  return els;
                },
                readout: (p) => { const { h, E, M } = SPRING_STEPS, n = Math.min(48, Math.floor(p.t)), e = (q) => q[0] * q[0] + q[1] * q[1]; return `Pasos ${n} (tiempo ${fix(n * h, 1)}) · energía comparada con el inicio: {coral:Euler ×${fix(e(E[n]), 3)}} · {violet:punto medio ×${fix(e(M[n]), 3)}}`; },
              },
              after: r`Cada paso de Euler se mueve a lo largo de la tangente del círculo, y una tangente siempre conduce ligeramente **hacia afuera**, por lo que cada paso multiplica la energía exactamente por $1 + h^2 = 1.04$. Después de 48 pasos, el columpio es más del doble de ancho: el resorte simulado ha ganado energía de la nada. El error por paso del método del punto medio es mucho menor ($1 + h^4/4$), por lo que permanece en el círculo mucho más tiempo. Para simulaciones largas (planetas, moléculas), la gente utiliza métodos especiales diseñados para conservar energía.`,
            },
            {
              type: 'mcq',
              title: "Órdenes de precisión",
              prompt: r`Si se reduce a la mitad el tamaño del paso $h$, ¿cómo cambia el error en $t = 1$ para el método de Euler y para el método del punto medio?`,
              choices: [
                { t: "El error de Euler se reduce a la mitad; el error del punto medio cae a aproximadamente un cuarto", ok: true },
                { t: "Ambos se reducen a la mitad", why: r`El método del punto medio es de segundo orden: su error escala como $h^2$.` },
                { t: "Ambos bajan a un cuarto", why: r`Euler es sólo de primer orden: error $\propto h$.` },
              ],
              explain: r`Euler es un método de **primer orden** (error $\propto h$) y el método de punto medio **de segundo orden** (error $\propto h^2$). El método clásico de Runge-Kutta (RK4), utilizado en todas partes, desde modelos meteorológicos hasta videojuegos, es de cuarto orden.`,
            },
            {
              type: 'numeric',
              title: "Cuarto orden",
              prompt: r`Para un método de cuarto orden como RK4, el error aumenta como $h^4$. ¿En qué factor se reduce el error cuando el tamaño del paso se reduce a la mitad?`,
              answer: 16,
              explain: r`$2^4 = 16$. Reducir el paso a la mitad cuesta el doble de trabajo pero proporciona 16 veces más precisión.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una décima por ciento",
              prompt: r`El error de Euler para este problema es sobre $\frac{e}{2N}$, como fracción de $e$ es sobre $\frac{1}{2N}$. ¿Aproximadamente cuántos pasos de Euler se necesitan para un error de **0,1%**?`,
              answer: 500,
              tol: 5,
              explain: r`$\frac{1}{2N} = 0.001$ da $N = 500$ (y $(1 + \frac{1}{500})^{500}$ está de hecho dentro del 0,1% de $e$). Diez veces la precisión cuesta diez veces los pasos de un método de primer orden, razón por la cual las simulaciones serias utilizan métodos de orden superior.`,
            },
          ],
          recap: [
            r`Método de Euler: $y_{n+1} = y_n + h f(t_n, y_n)$; error $\propto h$.`,
            r`El método del punto medio muestrea la pendiente hasta la mitad; error $\propto h^2$.`,
            "Los métodos de orden superior como RK4 alcanzan una alta precisión con muchos menos pasos.",
          ],
        },
      ],
    },
  ],
};
