import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
// live readouts keep a fixed number of decimals, so they never change length (DESIGN.md, Live numbers)
const f2 = (v) => fix(v, 2);
const f4 = (v) => fix(v, 4);
const XY = { xlabel: 'x', ylabel: 'y' };

// bisection on f(x) = x³ − x − 1 starting from [1, 2]
const cubic = (x) => x ** 3 - x - 1;
function bisect(steps) {
  let a = 1, b = 2;
  for (let i = 0; i < steps; i++) {
    const m = (a + b) / 2;
    if (cubic(a) * cubic(m) <= 0) b = m;
    else a = m;
  }
  return [a, b];
}

const seqA = (n) => 1 + (-1) ** n / n;
const polyPts = (n, R, rot) => Array.from({ length: n + 1 }, (_, k) => [R * Math.cos(rot + (2 * Math.PI * k) / n), R * Math.sin(rot + (2 * Math.PI * k) / n)]);

export default {
  id: 'limits',
  subject: 'math',
  title: "Límites y continuidad",
  level: "Avanzado",
  cover: 'limits',
  tagline: "Cada vez más cerca: los fundamentos del cálculo, desde las secuencias hasta el π de Arquímedes.",
  description: r`¿A qué valor se acerca una función, incluso cuando no está definida? Explore los agujeros, el famoso límite $\frac{\sin x}{x} \to 1$, el comportamiento en el infinito, el teorema del valor intermedio que garantiza raíces, la definición precisa de ε–δ que finalmente hizo que el cálculo fuera riguroso, los límites de las secuencias y cómo Arquímedes apretó π.`,
  prereq: "Funciones y sus gráficas",
  chapters: [
    {
      title: "Acercándose",
      summary: "Qué significan los límites.",
      lessons: [
        {
          id: 'approaching',
          title: "Cada vez más cerca",
          summary: "Límites y agujeros",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una función con un agujero.",
              body: r`$f(x) = \dfrac{x^2 - 1}{x - 1}$ no está definido en $x = 1$ (eso sería $\tfrac00$). ¿Pero qué sucede **cerca** de 1? Arrastra el punto hacia $x = 1$.`,
              widget: {
                kind: 'graph', xmin: -1, xmax: 3, ymin: -0.5, ymax: 4.5, grid: 0.5, gridY: 0.5, height: 320, axes: XY,
                params: { x: { min: 0, max: 2, step: 0.01, value: 0.5, slider: false } },
                curves: [{ f: (x) => (Math.abs(x - 1) < 1e-9 ? NaN : (x * x - 1) / (x - 1)), color: 'blue' }],
                extra: ({ plot, s }) => [s('circle', { cx: plot.X(1), cy: plot.Y(2), r: 7, class: 'fl-card', stroke: 'var(--blue)', 'stroke-width': 3 })],
                points: [{ x: (p) => p.x, y: (p) => (Math.abs(p.x - 1) < 1e-9 ? 2 : (p.x * p.x - 1) / (p.x - 1)), drag: { x: 'x' }, color: 'coral' }],
                readout: (p) => (Math.abs(p.x - 1) < 1e-9 ? r`Exactamente en $x = 1$: $f(1) = \frac00$ está **indefinido**. Pero los valores cercanos se acercan a 2.` : r`$x = ${p.x.toFixed(2)}$: $\;f(x) = ${f4((p.x * p.x - 1) / (p.x - 1))}$`),
              },
              after: r`A medida que $x$ se acerca a 1 desde cualquier lado, $f(x)$ se acerca a 2. Escribimos
$$\lim_{x \to 1} \frac{x^2 - 1}{x - 1} = 2$$
El límite describe dónde la función es ** cabecera**, no lo que sucede exactamente en el punto. Factoring muestra por qué: $\dfrac{(x - 1)(x + 1)}{x - 1} = x + 1$ (para $x \ne 1$), una línea recta con un punto perdido.`,
            },
            {
              type: 'numeric',
              title: "Cancelar y sustituir",
              prompt: r`Encuentra $\displaystyle\lim_{x \to 3} \frac{x^2 - 9}{x - 3}$.`,
              hint: r`Factoriza la parte superior: $x^2 - 9 = (x - 3)(x + 3)$. Cancele el $(x - 3)$, luego coloque $x = 3$ en lo que queda.`,
              answer: 6,
              wrong: [{ v: 0, why: r`Al conectarlo se obtiene $\frac00$, que todavía no dice nada. Factor: $x^2 - 9 = (x - 3)(x + 3)$.` }, { v: 3, why: r`Después de cancelar, obtienes $x + 3$. En $x = 3$ eso es 6.` }],
              explain: r`$\dfrac{x^2 - 9}{x - 3} = \dfrac{(x - 3)(x + 3)}{x - 3} = x + 3 \to 6$.`,
            },
            {
              type: 'numeric',
              title: "Un agujero cúbico",
              prompt: r`Encuentra $\displaystyle\lim_{x \to 2} \frac{x^3 - 8}{x - 2}$.`,
              hint: r`$x^3 - 8 = (x - 2)(x^2 + 2x + 4)$.`,
              answer: 12,
              wrong: [{ v: 4, why: r`Después de cancelar, obtienes $x^2 + 2x + 4$, no $x^2$. En $x = 2$ eso es $4 + 4 + 4$.` }, { v: 0, why: r`La sustitución da $\frac00$, que está indeciso. Factoriza primero.` }],
              explain: r`$\dfrac{(x - 2)(x^2 + 2x + 4)}{x - 2} = x^2 + 2x + 4 \to 4 + 4 + 4 = 12$. (Más adelante reconocerás esto como la pendiente de $x^3$ en $x = 2$: límites como este son exactamente de lo que están hechas las derivadas.)`,
            },
            {
              type: 'mcq',
              title: "Redefinir el punto",
              body: r`Defina $g(x) = \dfrac{x^2 - 1}{x - 1}$ para $x \ne 1$ y **también** configure $g(1) = 5$.`,
              prompt: r`¿Qué es $\displaystyle\lim_{x \to 1} g(x)$?`,
              cols: 2,
              choices: [
                { t: '2', ok: true },
                { t: '5', why: "El límite ignora lo que sucede exactamente en x = 1. Los valores cercanos aún se aproximan a 2." },
                { t: "no existe", why: "Desde ambos lados los valores se acercan a 2, por lo que el límite existe. Simplemente no coincide con g(1)." },
              ],
              explain: r`El límite solo analiza los valores **cercanos** a 1, nunca el 1 en sí, por lo que sigue siendo 2. La gráfica es la línea $y = x + 1$ con el punto en $x = 1$ movido hacia 5. El límite y el valor no están de acuerdo, lo que, como verá, significa que $g$ no es **continuo** en 1.`,
            },
            {
              type: 'numeric',
              title: "Un agujero de raíz cuadrada",
              prompt: r`Encuentra $\displaystyle\lim_{x \to 4} \frac{\sqrt{x} - 2}{x - 4}$. (Pista: $x - 4 = (\sqrt{x} - 2)(\sqrt{x} + 2)$.)`,
              answer: 0.25,
              tol: 0.001,
              wrong: [{ v: 0, why: r`La sustitución da $\frac00$, lo que no te dice nada. Factoriza primero la parte inferior.` }],
              explain: r`$\dfrac{\sqrt{x} - 2}{(\sqrt{x} - 2)(\sqrt{x} + 2)} = \dfrac{1}{\sqrt{x} + 2} \to \dfrac{1}{4}$. La misma idea de "factorizar y cancelar" funciona siempre que el problema proviene de un factor común disfrazado.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Diferentes lados",
              prompt: r`La función $f(x) = \dfrac{|x|}{x}$ es igual a $-1$ para $x < 0$ y $+1$ para $x > 0$. ¿Qué es $\displaystyle\lim_{x \to 0} f(x)$?`,
              choices: [
                { t: "no existe", ok: true },
                { t: '0', why: r`$f$ nunca está cerca de 0: siempre es $-1$ o $+1$.` },
                { t: '1', why: "Desde la izquierda, los valores son todos −1." },
              ],
              explain: r`Acercándose por la derecha se obtiene $+1$ y desde la izquierda se obtiene $-1$. Un límite debe ser **igual** en ambos lados, por lo que no existe. (Los límites unilaterales existen: $\lim_{x \to 0^+} = 1$ y $\lim_{x \to 0^-} = -1$).`,
            },
          ],
          recap: [
            "Un límite es el valor al que se aproxima una función, no necesariamente su valor en el punto.",
            r`Para los formularios $\frac00$, primero simplifique (por ejemplo, factorice y cancele).`,
            "Si los límites izquierdo y derecho difieren, el límite no existe.",
          ],
        },
        {
          id: 'famous-limits',
          title: "Límites famosos",
          summary: "pecado x / x e infinito",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "pecado x sobre x",
              body: r`$\dfrac{\sin x}{x}$ es $\tfrac00$ en $x = 0$ y no existe ningún truco de factorización. Arrastra el punto hacia 0 y observe el valor.`,
              widget: {
                kind: 'graph', xmin: -10, xmax: 10, ymin: -0.4, ymax: 1.3, grid: 2, gridY: 0.25, height: 300, axes: XY,
                params: { x: { min: -9, max: 9, step: 0.01, value: 3, slider: false } },
                curves: [{ f: (x) => (x === 0 ? NaN : Math.sin(x) / x), color: 'violet' }],
                extra: ({ plot, s }) => [s('circle', { cx: plot.X(0), cy: plot.Y(1), r: 6, class: 'fl-card', stroke: 'var(--violet)', 'stroke-width': 3 })],
                points: [{ x: (p) => p.x, y: (p) => (p.x === 0 ? 1 : Math.sin(p.x) / p.x), drag: { x: 'x' }, color: 'coral' }],
                readout: (p) => (p.x === 0 ? r`indefinido en exactamente 0, pero el límite es 1` : r`$\dfrac{\sin(${p.x.toFixed(2)})}{${p.x.toFixed(2)}} = ${f4(Math.sin(p.x) / p.x)}$`),
              },
              after: r`Los valores se acercan a **1**:
$$\lim_{x \to 0} \frac{\sin x}{x} = 1$$
Este es el mismo hecho que $\sin x \approx x$ para ángulos pequeños (en radianes). Es el paso clave para demostrar que la derivada de $\sin x$ es $\cos x$.`,
            },
            {
              type: 'explain',
              title: "El apretón",
              body: r`¿Cómo podemos estar seguros de que el límite es exactamente 1? La geometría en el círculo unitario muestra que para $x > 0$ pequeño:
$$\cos x \le \frac{\sin x}{x} \le 1$$
Como $x \to 0$, $\cos x \to 1$. El medio está **apretado** entre dos cosas que se acercan a 1, por lo que también debe acercarse a 1. Este es el **teorema de compresión**.`,
            },
            { /*anim:limits*/
              type: 'explain',
              kicker: "Explora",
              title: "Tres formas, un límite",
              body: r`En el círculo unitario, un ángulo $x$ forma tres formas anidadas: un {blue:triángulo pequeño} con área $\frac12\sin x$, un {amber:sector} con área $\frac12 x$ y un {coral:triángulo grande} con área $\frac12\tan x$. A la derecha, cada área está dividida por la del sector. Mira cómo $x$ se encoge.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.15, xmax: 3.75, ymin: -0.3, ymax: 1.7, grid: false, axes: false,
                animate: { param: 't', speed: 1, max: 8, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const u = Math.min(1, Math.max(0, (p.t - 0.7) / 5.5)), x = 1.0 * 0.04 ** u, c = Math.cos(x), sn = Math.sin(x), tn = Math.tan(x), els = [];
                  const P = (pts) => pts.map(([a, b], i) => `${i ? 'L' : 'M'}${plot.X(a).toFixed(1)} ${plot.Y(b).toFixed(1)}`).join('');
                  const arc = (a0, a1) => { const out = []; for (let i = 0; i <= 40; i++) { const a = a0 + ((a1 - a0) * i) / 40; out.push([Math.cos(a), Math.sin(a)]); } return out; };
                  els.push(s('path', { d: P(arc(0, Math.PI / 2)), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 1.5 }));
                  els.push(s('path', { d: P([[0, 0], [1, 0], [1, tn]]) + 'Z', class: 'fl-coral-soft', stroke: 'var(--coral)', 'stroke-width': 2, 'stroke-linejoin': 'round' }));
                  els.push(s('path', { d: P([[0, 0], ...arc(0, x)]) + 'Z', class: 'fl-amber', opacity: 0.55, stroke: 'var(--amber)', 'stroke-width': 2 }));
                  els.push(s('path', { d: P([[0, 0], [1, 0], [c, sn]]) + 'Z', class: 'fl-blue', opacity: 0.6, stroke: 'var(--blue)', 'stroke-width': 2, 'stroke-linejoin': 'round' }));
                  // bars: areas divided by the sector's
                  const base = 0, bars = [[1.9, sn / x, 'blue', "pecado x"], [2.55, 1, 'amber', 'x'], [3.2, tn / x, 'coral', "bronceado x"]];
                  for (const [bx, h, col, lab] of bars) {
                    els.push(s('rect', { x: plot.X(bx - 0.22), y: plot.Y(h), width: plot.X(0.44) - plot.X(0), height: plot.Y(0) - plot.Y(h), class: `fl-${col}`, opacity: 0.75 }));
                    els.push(s('text', { x: plot.X(bx), y: plot.Y(base) + 17, 'text-anchor': 'middle', class: 'lbl-math', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: lab }));
                  }
                  els.push(s('line', { x1: plot.X(1.6), x2: plot.X(3.6), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--axis)', 'stroke-width': 1.4 }));
                  els.push(s('line', { x1: plot.X(1.6), x2: plot.X(3.6), y1: plot.Y(1), y2: plot.Y(1), stroke: 'var(--ink-3)', 'stroke-width': 1.2, 'stroke-dasharray': '5 4' }));
                  els.push(s('text', { x: plot.X(3.62), y: plot.Y(1) + 4, class: 'tick', text: '1' }));
                  return els;
                },
                readout: (p) => { const u = Math.min(1, Math.max(0, (p.t - 0.7) / 5.5)), x = 1.0 * 0.04 ** u; return `$x = ${fix(x, 3)}$ · $\\dfrac{\\sin x}{x} = ${fix(Math.sin(x) / x, 4)}$ · $\\dfrac{\\tan x}{x} = ${fix(Math.tan(x) / x, 4)}$`; },
              },
              after: r`Las formas siempre están anidadas, por lo que $\sin x < x < \tan x$. Dividir por $\sin x$ y voltear da $\cos x < \frac{\sin x}{x} < 1$, el apretón de antes. En la imagen, la barra azul se encuentra debajo de 1 y la barra de coral encima, y ​​a medida que $x$ se encoge, ambas se presionan sobre la línea en 1: cerca de cero, las tres formas se vuelven indistinguibles.`,
            },
            {
              type: 'numeric',
              title: "Interés compuesto",
              prompt: r`En una calculadora, $\left(1 + \frac1n\right)^n$ es $2.5937$ para $n = 10$, $2.7048$ para $n = 100$ y $2.7169$ para $n = 1000$. ¿Cuál es su límite como $n \to \infty$? (3 decimales).`,
              answer: Math.E,
              tol: 0.001,
              wrong: [{ v: 1, why: r`Es tentador decir $1^\infty = 1$, pero la base y el exponente cambian juntos. Los valores anteriores claramente superan el 2,7.` }],
              explain: r`El límite es $e = 2.71828\ldots$ Jacob Bernoulli lo encontró en 1683 preguntando qué sucede con un préstamo cuando el interés se capitaliza cada vez con más frecuencia: $(1 + \frac1n)^n$ es £1 al 100% al año, compuesto $n$ veces. Al igual que $\frac{\sin x}{x}$, es un tira y afloja (la base se reduce a 1 mientras el poder crece) que se asienta sobre una famosa constante.`,
            },
            {
              type: 'numeric',
              title: "Un seno estirado",
              prompt: r`Usando $\lim_{u \to 0} \frac{\sin u}{u} = 1$, encuentre $\displaystyle\lim_{x \to 0} \frac{\sin 3x}{x}$.`,
              hint: r`Escribe $\frac{\sin 3x}{x} = 3 \cdot \frac{\sin 3x}{3x}$. Con $u = 3x$, la fracción $\frac{\sin u}{u}$ pasa a 1 como $x \to 0$.`,
              answer: 3,
              wrong: [{ v: 1, why: r`Escribe $\frac{\sin 3x}{x} = 3 \cdot \frac{\sin 3x}{3x}$.` }, { v: 1 / 3, tol: 0.01, why: r`Multiplica, no dividas: $\frac{\sin 3x}{x} = 3 \cdot \frac{\sin 3x}{3x}$.` }],
              explain: r`$\dfrac{\sin 3x}{x} = 3 \cdot \dfrac{\sin 3x}{3x}$. Como $x \to 0$, $u = 3x \to 0$ también, la fracción tiende a 1 y el conjunto a 3. Para $x$, $\sin 3x \approx 3x$ pequeños.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Oscilación salvaje",
              body: r`No todas las funciones se estabilizan. $\sin\frac1x$ se mueve cada vez más rápido como $x \to 0$. Multiplicar por $x$ lo cambia todo. Acérquese hacia 0.`,
              widget: {
                kind: 'graph', xmin: -1, xmax: 1, ymin: -1.2, ymax: 1.2, grid: false, height: 300, axes: { ...XY, origin: false },
                params: {
                  z: { min: 0, max: 3, step: 0.05, value: 0, label: "ampliar", color: 'violet', format: (v) => `×${Math.round(10 ** v)}` },
                  w: { min: 0, max: 1, step: 1, value: 0, label: "función", color: 'coral', format: (v) => (v ? "x pecado(1/x)" : "pecado(1/x)") },
                },
                curves: [
                  { f: (x, p) => { const X = x / 10 ** p.z; if (X === 0) return NaN; const y = p.w ? X * Math.sin(1 / X) : Math.sin(1 / X); return p.w ? y * 10 ** p.z : y; }, color: 'blue', width: 1.5, n: 3000 },
                  { f: (x, p) => (p.w ? Math.abs(x) : NaN), color: 'muted', dash: true },
                  { f: (x, p) => (p.w ? -Math.abs(x) : NaN), color: 'muted', dash: true },
                ],
                readout: (p) => (p.w ? `Mostrando $x \\sin(1/x)$ para $|x| < ${(1 / 10 ** p.z).toPrecision(2)}$ (estirado verticalmente por el mismo zoom): atrapado entre $\\pm|x|$.` : `Mostrando $\\sin(1/x)$ para $|x| < ${(1 / 10 ** p.z).toPrecision(2)}$: todavía oscilando entre $-1$ y $1$.`),
              },
              after: r`Por mucho que hagas zoom, $\sin\frac1x$ sigue oscilando entre $-1$ y $1$: **no tiene límite** en 0. Pero $x \sin \frac1x$ está comprimido entre $-|x|$ y $|x|$, según el teorema de compresión $\lim_{x \to 0} x \sin\frac1x = 0$.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Cuál gana?",
              prompt: r`¿Qué es $\displaystyle\lim_{x \to \infty} \frac{x^{100}}{2^x}$?`,
              cols: 2,
              choices: [
                { t: '0', ok: true },
                { t: '∞', why: r`$x^{100}$ es enorme por un tiempo, pero los exponenciales eventualmente superan todos los poderes.` },
                { t: '1', why: "Los dos no crecen al mismo ritmo: gana el exponencial." },
              ],
              explain: r`Cada $b^x$ exponencial (con $b > 1$) eventualmente vence a cada potencia $x^n$. Cada paso de $x$ a $x + 1$ duplica $2^x$, pero multiplica $x^{100}$ solo por $\left(1 + \tfrac1x\right)^{100} \to 1$. Entonces la relación tiende a **0**, aunque primero se eleva a alturas astronómicas.`,
            },
          ],
          recap: [
            r`$\lim_{x \to 0} \frac{\sin x}{x} = 1$, demostrado por el teorema de compresión.`,
            "En el infinito, compara los términos principales.",
            "Los exponenciales superan a todos los poderes.",
          ],
        },
      ],
    },
    {
      title: "Continuidad y rigor",
      summary: "Sin saltos y definiciones precisas.",
      lessons: [
        {
          id: 'continuity',
          title: "Continuidad",
          summary: "Dibujar sin levantar el bolígrafo",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              title: "Sin descansos",
              body: r`Una función es **continua** en $a$ si su límite allí es igual a su valor: $\lim_{x \to a} f(x) = f(a)$. De manera informal, puedes dibujar su gráfico a través de $a$ sin levantar el lápiz.

Cosas que rompen la continuidad: un **agujero** (un punto faltante), un **salto** (como $\tfrac{|x|}{x}$) o una **asíntota vertical** (como $\tfrac1x$ en 0). Los polinomios $\sin$, $\cos$ y $e^x$ son continuos en todas partes.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Cazando una raíz",
              body: r`$f(x) = x^3 - x - 1$ es negativo en $x = 1$ y positivo en $x = 2$. Una función continua no puede pasar de negativo a positivo sin cruzar cero: ese es el **teorema del valor intermedio**. Para encontrar el cruce, usa **bisección**: verifica el punto medio, mantén la mitad donde cambia el signo y repite.`,
              widget: {
                kind: 'graph', xmin: 0.8, xmax: 2.1, ymin: -2, ymax: 5.5, grid: 0.25, gridY: 1, height: 320, axes: XY,
                params: { k: { min: 0, max: 12, step: 1, value: 0, label: "pasos", color: 'violet', format: (v) => `${v}` } },
                curves: [{ f: cubic, color: 'blue' }],
                extra: ({ plot, p, s }) => {
                  const [a, b] = bisect(p.k);
                  return [
                    s('rect', { x: plot.X(a), y: plot.Y(5.5), width: Math.max(2, plot.X(b) - plot.X(a)), height: plot.Y(-2) - plot.Y(5.5), class: 'fl-amber', opacity: 0.25 }),
                    s('circle', { cx: plot.X(a), cy: plot.Y(cubic(a)), r: 6, class: 'fl-coral' }),
                    s('circle', { cx: plot.X(b), cy: plot.Y(cubic(b)), r: 6, class: 'fl-teal' }),
                  ];
                },
                readout: (p) => {
                  const [a, b] = bisect(p.k);
                  return r`la raíz está en $[${f4(a)}, ${f4(b)}]$, ancho $${(b - a).toPrecision(3)}$`;
                },
              },
              after: r`Cada paso reduce a la mitad el intervalo. Después de 10 pasos es más estrecho que el $\tfrac{1}{1000}$. La raíz es $1.3247\ldots$ (el "número de plástico"). La bisección es lenta pero está garantizada su funcionamiento, todo gracias a la continuidad.`,
            },
            {
              type: 'numeric',
              title: "¿Qué tan estrecho?",
              prompt: r`La bisección comienza con un intervalo de ancho 1. ¿Qué ancho tiene después de 3 pasos?`,
              answer: 0.125,
              wrong: [{ v: 0.333, tol: 0.01, why: "Cada paso reduce a la mitad el intervalo, no lo divide en tercios." }, { v: 0.5, why: r`Eso es después de un paso. Después de las tres: $\left(\frac12\right)^3$.` }],
              explain: r`$1 \times \tfrac12 \times \tfrac12 \times \tfrac12 = \tfrac18 = 0.125$.`,
            },
            {
              type: 'interactive',
              title: "Unir las piezas",
              body: r`Una función se define en dos partes: $f(x) = x^2$ para $x < 1$ y $f(x) = ax - 1$ para $x \ge 1$. Elige $a$ para que las piezas se junten y $f$ sea continuo.`,
              widget: {
                kind: 'graph', xmin: -1, xmax: 3, ymin: -3.5, ymax: 5, grid: 1, height: 320, axes: XY,
                params: { a: { min: -2, max: 4, step: 0.1, value: 0.5, label: '$a$', color: 'coral', format: (v) => v.toFixed(1) } },
                curves: [{ f: (x) => x * x, to: 1, color: 'blue', width: 3 }, { f: (x, p) => p.a * x - 1, from: 1, color: 'coral', width: 3 }],
                extra: ({ plot, p, s }) => [
                  s('circle', { cx: plot.X(1), cy: plot.Y(1), r: 6, class: 'fl-card', stroke: 'var(--blue)', 'stroke-width': 3 }),
                  s('circle', { cx: plot.X(1), cy: plot.Y(p.a - 1), r: 6, class: 'fl-coral' }),
                ],
                readout: (p) => (Math.abs(p.a - 2) < 1e-9 ? "Las piezas se encuentran en $(1, 1)$: **continuo**." : `Salta a $x = 1$: de $1$ a $${(p.a - 1).toFixed(1)}$.`),
                goal: (p) => Math.abs(p.a - 2) < 1e-9,
                hint: r`En $x = 1$ la pieza izquierda se aproxima a $1^2 = 1$. Haga que $a \cdot 1 - 1$ sea igual a 1.`,
                solution: { a: 2 },
              },
              explain: r`La continuidad en 1 necesita que $\lim_{x \to 1^-} x^2 = 1$ sea igual a $f(1) = a - 1$, por lo que $a = 2$. (Con $a = 2$ las piezas incluso se unen en la misma pendiente, ya que $x^2$ tiene pendiente 2 en $x = 1$: la unión es suave, no solo continua).`,
            },
            {
              type: 'mcq',
              title: "porque x = x",
              prompt: r`¿La ecuación $\cos x = x$ tiene solución entre $0$ y $1$?`,
              choices: [
                { t: "Sí: g(x) = cos x − x es positivo en 0 y negativo en 1", ok: true },
                { t: "No: cos x nunca es igual a x", why: r`Prueba $g(x) = \cos x - x$: $g(0) = 1 > 0$ y $g(1) = \cos 1 - 1 \approx -0.46 < 0$.` },
                { t: "No podemos saberlo sin resolverlo exactamente.", why: "El teorema del valor intermedio garantiza una solución sin encontrarla." },
              ],
              explain: r`$g(x) = \cos x - x$ es continuo con $g(0) = 1$ y $g(1) \approx -0.46$, por lo que cruza 0 en el medio, en $x \approx 0.739$. (Pulsa "cos" repetidamente en una calculadora en modo radianes y convergerá a él). Las pruebas de existencia como esta, sin una fórmula, son típicas de los argumentos de continuidad.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Puntos opuestos",
              prompt: r`¿Hay siempre un par de puntos en lados opuestos del ecuador (directamente a través de la Tierra entre sí) con exactamente la misma temperatura, suponiendo que la temperatura varía continuamente?`,
              choices: [
                { t: "si, siempre", ok: true },
                { t: "Sólo por coincidencia", why: "Considera la diferencia de temperatura entre un punto y su opuesto a medida que recorre el ecuador." },
                { t: "No: un hemisferio siempre es más cálido", why: "Aun así, la diferencia entre puntos opuestos debe cambiar de signo en algún lugar del ecuador." },
              ],
              explain: r`Sea $d(\theta)$ la temperatura en el ángulo $\theta$ menos la temperatura en el punto opuesto. Ir a la mitad intercambia los dos puntos, por lo que $d$ cambia de signo: $d(\theta + 180°) = -d(\theta)$. Según el teorema del valor intermedio, $d = 0$ se encuentra en algún punto intermedio. ¡Un uso inteligente de la continuidad, sin necesidad de mediciones!`,
            },
          ],
          recap: [
            r`Continuo en $a$: $\lim_{x \to a} f(x) = f(a)$.`,
            "Teorema del valor intermedio: una función continua que cambia de signo debe cruzar cero.",
            "La bisección usa esto para atrapar una raíz, reduciendo a la mitad el intervalo en cada paso.",
          ],
        },
        {
          id: 'epsilon-delta',
          title: "Épsilon y Delta",
          summary: "Hacer que \"cerrar\" sea preciso",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "Un juego de desafío",
              body: r`Durante 150 años, el cálculo se basó en la intuición de "acercarse". En el siglo XIX, Cauchy y Weierstrass lo precisaron con un **juego de desafío**:

- Un escéptico elige cualquier tolerancia $\varepsilon > 0$ (épsilon): "obtener $f(x)$ dentro de $\varepsilon$ de $L$".
- Debes responder con un $\delta > 0$ (delta): "mantén $x$ dentro de $\delta$ de $a$ (pero no igual a él), y estarás dentro de $\varepsilon$".

Si siempre puedes ganar, por pequeño que sea $\varepsilon$, entonces $\lim_{x \to a} f(x) = L$.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Gana el juego",
              prompt: r`$f(x) = 2x + 1$ se acerca a $L = 3$ como $x \to 1$. El escéptico elige $\varepsilon = 0.5$ (la banda verde). Elige un $\delta$ para que la parte del gráfico sobre $(1 - \delta,\ 1 + \delta)$ permanezca dentro de la banda.`,
              widget: {
                kind: 'graph', xmin: -0.2, xmax: 2.2, ymin: 1.4, ymax: 4.6, grid: 0.5, axes: XY, height: 340,
                params: { d: { min: 0.05, max: 0.8, step: 0.05, value: 0.6, label: r`$\delta$`, color: 'blue', format: (v) => v.toFixed(2) } },
                curves: [{ f: (x) => 2 * x + 1, color: 'ink' }],
                extra: ({ plot, p, s }) => {
                  const ok = 2 * p.d <= 0.5 + 1e-9;
                  return [
                    s('rect', { x: plot.X(-0.2), y: plot.Y(3.5), width: plot.X(2.2) - plot.X(-0.2), height: plot.Y(2.5) - plot.Y(3.5), class: 'fl-green', opacity: 0.18 }),
                    s('rect', { x: plot.X(1 - p.d), y: plot.Y(4.6), width: plot.X(1 + p.d) - plot.X(1 - p.d), height: plot.Y(1.4) - plot.Y(4.6), class: 'fl-blue', opacity: 0.12 }),
                    s('line', { x1: plot.X(1 - p.d), x2: plot.X(1 + p.d), y1: plot.Y(1 + 2 * (1 - p.d)), y2: plot.Y(1 + 2 * (1 + p.d)), stroke: ok ? 'var(--success)' : 'var(--coral)', 'stroke-width': 6, 'stroke-linecap': 'round' }),
                  ];
                },
                readout: (p) => (2 * p.d <= 0.5 + 1e-9 ? r`Para $|x - 1| < ${p.d.toFixed(2)}$: $f(x)$ permanece dentro de $(${f2(3 - 2 * p.d)}, ${f2(3 + 2 * p.d)})$, dentro de la banda ✓` : r`Para $|x - 1| < ${p.d.toFixed(2)}$: $f(x)$ oscila sobre $(${f2(3 - 2 * p.d)}, ${f2(3 + 2 * p.d)})$, que sale de la banda ✗`),
                goal: (p) => 2 * p.d <= 0.5 + 1e-9,
                hint: "La recta tiene pendiente 2, por lo que f cambia dos veces más rápido que x.",
                solution: { d: 0.25 },
              },
              explain: r`Como $|f(x) - 3| = |2x - 2| = 2|x - 1|$, necesitamos $2\delta \le 0.5$, por lo que cualquier $\delta \le 0.25$ gana. En general, para **cualquier** $\varepsilon$ la respuesta $\delta = \varepsilon/2$ funciona, por lo que el límite realmente es 3.`,
            },
            {
              type: 'interactive',
              title: "Un gráfico curvo",
              body: r`Ahora $f(x) = x^2$, con límite $L = 1$ como $x \to 1$, y el escéptico elige $\varepsilon = 0.3$. Encuentra un $\delta$ que gane. Ojo: la curva es más pronunciada a la derecha.`,
              widget: {
                kind: 'graph', xmin: 0.4, xmax: 1.6, ymin: 0.3, ymax: 2, grid: 0.2, axes: XY, height: 340,
                params: { d: { min: 0.02, max: 0.4, step: 0.01, value: 0.3, label: r`$\delta$`, color: 'blue', format: (v) => v.toFixed(2) } },
                curves: [{ f: (x) => x * x, color: 'ink' }, { f: (x) => x * x, from: (p) => 1 - p.d, to: (p) => 1 + p.d, color: 'coral', width: 6 }],
                extra: ({ plot, p, s }) => [
                  s('rect', { x: plot.X(0.4), y: plot.Y(1.3), width: plot.X(1.6) - plot.X(0.4), height: plot.Y(0.7) - plot.Y(1.3), class: 'fl-green', opacity: 0.18 }),
                  s('rect', { x: plot.X(1 - p.d), y: plot.Y(2), width: plot.X(1 + p.d) - plot.X(1 - p.d), height: plot.Y(0.3) - plot.Y(2), class: 'fl-blue', opacity: 0.12 }),
                ],
                readout: (p) => { const lo = (1 - p.d) ** 2, hi = (1 + p.d) ** 2, ok = hi <= 1.3 + 1e-9 && lo >= 0.7 - 1e-9; return r`Para $|x - 1| < ${p.d.toFixed(2)}$: $f(x)$ está entre $${f4(lo)}$ y $${f4(hi)}$ ${ok ? '✓' : '✗'}`; },
                goal: (p) => (1 + p.d) ** 2 <= 1.3 + 1e-9,
                hint: r`El lado derecho es el más estrecho: necesitas $(1 + \delta)^2 \le 1.3$.`,
                solution: { d: 0.14 },
              },
              explain: r`A la izquierda, $(1 - \delta)^2 \ge 0.7$ permite $\delta$ hasta $0.163$; a la derecha, $(1 + \delta)^2 \le 1.3$ necesita $\delta \le \sqrt{1.3} - 1 \approx 0.140$. El lado más empinado decide, por lo que gana cualquier $\delta \le 0.14$. Para las curvas, el mejor $\delta$ depende de la forma cerca del punto, no sólo del $\varepsilon$.`,
            },
            {
              type: 'mcq',
              title: "Un juego imposible de ganar",
              prompt: r`Para la función de salto $\frac{|x|}{x}$ cerca de 0, alguien afirma que el límite es $L = 1$. El escéptico elige $\varepsilon = 0.5$. ¿Puedes encontrar un $\delta$?`,
              choices: [
                { t: "No: cada intervalo alrededor de 0 contiene x negativo, donde la función es −1", ok: true },
                { t: "Sí: un pequeño δ como 0,001 funciona", why: r`Incluso dentro de $0.001$ de 0, los valores negativos de $x$ dan $-1$, que está a 2 de $L = 1$.` },
                { t: "Sí, pero sólo para δ > 1", why: "Un δ más grande solo incluye más x negativos." },
              ],
              explain: r`Cualquier intervalo alrededor de 0 incluye $x$ negativo, donde la función es $-1$, una distancia 2 de $L = 1$. Entonces, ningún $\delta$ supera al $\varepsilon = 0.5$ y el reclamo falla. Lo mismo ocurre con todos los candidatos $L$: eso es precisamente lo que significa "el límite no existe".`,
            },
            {
              type: 'numeric',
              title: "Una línea más pronunciada",
              prompt: r`Para $f(x) = 5x$ cerca de $x = 1$, ¿qué tan pequeño debe ser $\delta$ para garantizar $|f(x) - 5| < 0.1$ siempre que $|x - 1| < \delta$? (Dé el $\delta$ más grande).`,
              hint: r`$|5x - 5| = 5\,|x - 1|$. Necesitas $5\,|x - 1| < 0.1$.`,
              answer: 0.02,
              tol: 0.0001,
              explain: r`$|5x - 5| = 5|x - 1| < 0.1$ necesita $|x - 1| < 0.02$. Para una línea de pendiente $m$, $\delta = \frac{\varepsilon}{|m|}$ siempre funciona: las líneas más pronunciadas necesitan un $\delta$ más estrecho.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una curva torcida",
              prompt: r`Para $f(x) = \frac1x$ cerca de $x = 1$ (límite 1), el escéptico elige $\varepsilon = 0.1$. ¿Cuál es el $\delta$ **más grande** que garantiza $|f(x) - 1| < \varepsilon$? (3 decimales).`,
              hint: r`$|\frac1x - 1| < 0.1$ significa que $\frac1x$ está entre $0.9$ y $1.1$, por lo que $x$ está entre $\frac{1}{1.1} \approx 0.909$ y $\frac{1}{0.9} \approx 1.111$. La caja fuerte $\delta$ es la menor de las dos distancias desde 1.`,
              lhs: r`$\delta =$`,
              answer: 1 / 11,
              tol: 0.0005,
              wrong: [{ v: 0.1, tol: 0.0005, why: r`Esto funciona a la derecha de 1 (es incluso generoso allí), pero a la izquierda $\frac1x$ sube más rápido: $\frac{1}{0.9} \approx 1.111$ está fuera de la banda.` }, { v: 1 / 9, tol: 0.0005, why: r`Ese es el límite en el lado derecho. El lado izquierdo, donde la curva es más pronunciada, es más estricto.` }],
              explain: r`A la izquierda, $\frac1x < 1.1$ necesita $x > \frac{1}{1.1} \approx 0.9091$, por lo que $\delta \le 0.0909$. A la derecha, $\frac1x > 0.9$ necesita $x < \frac{1}{0.9} \approx 1.111$, por lo que $\delta \le 0.111$. Gana el lado más estricto: $\delta = \frac{1}{11} \approx 0.091$. Al igual que con el $x^2$, el lado más pronunciado de la curva establece la respuesta.`,
            },
          ],
          recap: [
            r`$\lim_{x \to a} f(x) = L$: por cada $\varepsilon > 0$ hay un $\delta > 0$ con $|f(x) - L| < \varepsilon$ siempre que $0 < |x - a| < \delta$.`,
            r`Para una línea de pendiente $m$, funciona $\delta = \varepsilon / |m|$.`,
            "La definición ε-δ convirtió la intuición sobre la “cercanía” en matemáticas rigurosas.",
          ],
        },
      ],
    },
    {
      title: "Límites de secuencias",
      summary: "Listas interminables y apretando π.",
      lessons: [
        {
          id: 'sequences',
          title: "Secuencias",
          summary: "¿Dónde termina una lista?",
          icon: 'layers',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Reducir a la mitad para siempre",
              prompt: r`La secuencia $1, \tfrac12, \tfrac14, \tfrac18, \ldots$ sigue reduciéndose a la mitad. ¿A qué número se aproximan sus términos?`,
              answer: 0,
              wrong: [{ v: 2, why: "A eso se acerca su **suma**. Los propios términos se hacen cada vez más pequeños." }],
              explain: r`Los términos $\frac{1}{2^n}$ se acercan tanto a 0 como quieras (aunque nunca lo alcanzan), por lo que la secuencia **convege** a 0. Cuidado: la **suma** $1 + \frac12 + \frac14 + \cdots$ se acerca a 2, una cuestión diferente (consulta el curso Secuencias y series).`,
            },
            {
              type: 'explain',
              title: "Secuencias convergentes",
              body: r`Una secuencia $a_1, a_2, a_3, \ldots$ **converge** a $L$ si sus términos finalmente permanecen tan cerca de $L$ como cualquiera exige. Es el mismo juego de desafío que antes, con un número entero $N$ en lugar de $\delta$:

::: key
$a_n \to L$ si por cada $\varepsilon > 0$ hay un $N$ tal que $|a_n - L| < \varepsilon$ para **todos** $n \ge N$.
:::

"Eventualmente" importa: el primer millón de términos puede hacer cualquier cosa. Sólo cuenta la cola.`,
            },
            {
              type: 'interactive',
              title: "Encontrar n",
              body: r`La secuencia $a_n = 1 + \dfrac{(-1)^n}{n}$ salta de un lado de 1 al otro: $0, 1.5, 0.67, 1.25, \ldots$ El escéptico elige $\varepsilon = 0.05$ (la banda verde). Encuentra el $N$ **más pequeño** de modo que cada término desde $a_N$ en adelante esté dentro de la banda.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 41, ymin: 0.5, ymax: 1.6, grid: false, height: 300, padL: 46, axes: { xlabel: 'n', ylabel: 'aₙ', xticks: 5, yticks: 0.25, yAt: 0.5 },
                params: { N: { min: 1, max: 40, step: 1, value: 10, label: '$N$', color: 'violet' } },
                extra: ({ plot, p, s }) => [
                  s('rect', { x: plot.X(0), y: plot.Y(1.05), width: plot.X(41) - plot.X(0), height: plot.Y(0.95) - plot.Y(1.05), class: 'fl-green', opacity: 0.2 }),
                  s('line', { x1: plot.X(p.N - 0.5), x2: plot.X(p.N - 0.5), y1: plot.Y(0.5), y2: plot.Y(1.6), stroke: 'var(--violet)', 'stroke-width': 2, 'stroke-dasharray': '6 4' }),
                  ...Array.from({ length: 40 }, (_, i) => i + 1).filter((n) => seqA(n) > 0.5).map((n) => s('circle', { cx: plot.X(n), cy: plot.Y(seqA(n)), r: 4, class: n >= p.N ? (Math.abs(seqA(n) - 1) < 0.05 ? 'fl-green' : 'fl-coral') : 'fl-muted' })),
                ],
                readout: (p) => { const bad = []; for (let n = p.N; n <= 1000; n++) if (Math.abs(seqA(n) - 1) >= 0.05) bad.push(n); return bad.length ? `A partir de $n = ${p.N}$, ${bad.length} término${bad.length > 1 ? "somos" : " es"} sigue fuera de la banda (primero: $a_{${bad[0]}}$).` : `Cada término desde $a_{${p.N}}$ en adelante está dentro de la banda.`; },
                goal: (p) => p.N === 21,
                hint: r`$|a_n - 1| = \frac1n$. ¿Cuándo es $\frac1n < 0.05$?`,
                solution: { N: 21 },
              },
              explain: r`$|a_n - 1| = \frac1n < 0.05$ exactamente cuando $n > 20$, entonces $N = 21$. Para cualquier $\varepsilon$, $N = \lceil 1/\varepsilon \rceil + 1$ funciona, por lo que $a_n \to 1$. (En $N = 20$, el término $a_{20} = 1.05$ se encuentra exactamente en el borde de la banda, lo que no cuenta como interior).`,
            },
            {
              type: 'mcq',
              title: "Chanclas",
              prompt: r`¿Converge la secuencia $(-1)^n = -1, 1, -1, 1, \ldots$?`,
              cols: 2,
              choices: [
                { t: 'No', ok: true },
                { t: "Si, a 0", why: r`Los términos nunca están cerca de 0: siempre están a una distancia de 1.` },
              ],
              explain: r`Cualquiera que sea el $L$ que propongas, elige $\varepsilon = 0.5$: los términos siguen llegando tanto a $-1$ como a $1$, que no pueden estar ambos dentro de $0.5$ o $L$. Una secuencia puede estar **limitada** sin converger.`,
            },
            {
              type: 'numeric',
              title: "Términos principales",
              prompt: r`Encuentra el límite de $a_n = \dfrac{2n + 1}{n + 3}$ como $n \to \infty$.`,
              hint: r`Divide la parte superior e inferior por $n$: $\frac{2 + 1/n}{1 + 3/n}$. ¿Qué sucede con $\frac1n$ y $\frac3n$ a medida que crece $n$?`,
              answer: 2,
              wrong: [{ v: 1 / 3, tol: 0.01, why: "Para n grande las constantes apenas importan. Compara los n términos." }, { v: 0.5, why: "Al revés: el numerador es aproximadamente 2n y el denominador es aproximadamente n." }],
              explain: r`Divide la parte superior e inferior por $n$: $\dfrac{2 + 1/n}{1 + 3/n} \to \dfrac{2}{1} = 2$. Por ejemplo $a_{1000} = \frac{2001}{1003} \approx 1.995$.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Siempre creciendo, nunca escapando",
              prompt: "Una secuencia sigue aumentando, pero nunca pasa de 10. ¿Qué podemos concluir?",
              choices: [
                { t: "Converge a algún número no mayor que 10.", ok: true },
                { t: "Debe converger exactamente a 10", why: r`Podría estabilizarse antes: $3 - \frac1n$ aumenta, se mantiene por debajo de 10 y converge a 3.` },
                { t: "Podría seguir tambaleándose sin asentarse", why: "Una secuencia creciente nunca vuelve a bajar y, si tiene un techo, tiene que acumularse en alguna parte." },
              ],
              explain: r`Una secuencia creciente con un límite superior converge a su límite superior más pequeño: el **teorema de convergencia monótona**. Es una forma de expresar la integridad de los números reales, que no tienen "espacios en blanco". En los racionales falla: $1, 1.4, 1.41, 1.414, \ldots$ aumenta hacia $\sqrt2$, lo cual no es racional.`,
            },
          ],
          recap: [
            r`$a_n \to L$: por cada $\varepsilon > 0$ hay un $N$ con $|a_n - L| < \varepsilon$ para todos los $n \ge N$.`,
            "Las secuencias acotadas pueden no converger, como (−1)ⁿ.",
            "Una secuencia creciente con un límite superior siempre converge (convergencia monótona).",
          ],
        },
        {
          id: 'archimedes',
          title: "Apretando π",
          summary: "El límite de Arquímedes",
          icon: 'target',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Un hexágono dentro",
              body: r`Un hexágono regular cabe dentro de un círculo de radio 1, con sus vértices en el círculo. Sus seis lados tienen cada uno una longitud de 1 (está formado por seis triángulos equiláteros).`,
              widget: {
                kind: 'figure', h: 250, label: "Un hexágono regular dentro de un círculo de radio 1: seis triángulos equiláteros con lados de longitud 1", maxWidth: 560,
                draw: () => {
                  const O = [300, 125], R = 110, V = [0, 1, 2, 3, 4, 5].map((k) => Dw.onCircle(O, R, k * 60));
                  return [Dw.circle(O, R, { stroke: 'coral', width: 3 }), Dw.poly(V, { fill: 'teal', stroke: 'teal', width: 3 }), ...V.map((p) => Dw.seg(O, p, { color: 'ink-3', width: 1.5 })),
                    Dw.seg(O, V[0], { color: 'ink', width: 3 }), Dw.label(355, 117, '1', { size: 16, weight: 700 }), Dw.sideLabel(V[0], V[1], '1', { off: 16, color: 'teal', size: 16 }),
                    ...Dw.point(O, '', { r: 4 }), Dw.label(590, 40, "círculo: longitud 2π", { size: 14, color: 'coral', anchor: 'end' }), Dw.label(590, 220, "hexágono: 6 lados de 1", { size: 14, color: 'teal', anchor: 'end' })];
                },
              },
              prompt: r`¿Qué nos dice esto sobre $\pi$? (La circunferencia del círculo es $2\pi$.)`,
              choices: [
                { t: r`$\pi > 3$, ya que el perímetro del hexágono, 6, es más corto que el del círculo`, ok: true },
                { t: r`$\pi = 3$`, why: "El hexágono corta esquinas, por lo que su perímetro es estrictamente menor que el del círculo." },
                { t: r`$\pi < 3$`, why: r`El hexágono está dentro del círculo, por lo que su perímetro $6$ es menor que $2\pi$.` },
              ],
              explain: r`Perímetro $6 < 2\pi$, entonces $\pi > 3$. Un polígono **fuera** del círculo proporciona un límite superior de la misma manera. Exprimiendo $\pi$ entre los dos es como Arquímedes lo calculó alrededor del 250 a.C.`,
            },
            {
              type: 'interactive',
              title: "Cada vez más lados",
              body: r`Los polígonos interiores y exteriores con lados $n$ comprimen el círculo. La mitad de sus perímetros dan límites superior e inferior para $\pi$. Añade lados hasta que los límites estén separados por menos de $0.01$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.25, xmax: 1.25, ymin: -1.25, ymax: 1.25, grid: false, axes: false, maxWidth: 400,
                params: { n: { min: 3, max: 100, step: 1, value: 6, label: "lados", color: 'blue' } },
                extra: ({ plot, p, s }) => {
                  const path = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('');
                  return [
                    s('path', { d: path(polyPts(p.n, 1 / Math.cos(Math.PI / p.n), Math.PI / 2)), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2 }),
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }),
                    s('path', { d: path(polyPts(p.n, 1, Math.PI / 2)), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 2 }),
                  ];
                },
                readout: (p) => { const lo = p.n * Math.sin(Math.PI / p.n), hi = p.n * Math.tan(Math.PI / p.n); return r`$${lo.toFixed(5)} < \pi < ${hi.toFixed(5)}$, espacio $${(hi - lo).toFixed(5)}$`; },
                goal: (p) => p.n * (Math.tan(Math.PI / p.n) - Math.sin(Math.PI / p.n)) < 0.01,
                hint: "Duplicar los lados reduce el espacio a aproximadamente una cuarta parte. Prueba alrededor de 40.",
                solution: { n: 40 },
              },
              explain: r`Con 40 lados, $3.1384 < \pi < 3.1481$. La brecha se reduce como $\frac{1}{n^2}$: duplica los lados y cae a aproximadamente una cuarta parte. Ambos límites convergen al mismo límite, y ese límite **es** $\pi$, la mitad de la circunferencia del círculo unitario.`,
            },
            {
              type: 'numeric',
              title: "El hexágono exterior",
              prompt: r`Un hexágono regular dibujado alrededor de un círculo de radio 1 tiene perímetro $4\sqrt3$. ¿Qué límite superior da para $\pi$? (3 decimales).`,
              answer: 2 * Math.sqrt(3),
              tol: 0.001,
              wrong: [{ v: 4 * Math.sqrt(3), tol: 0.002, why: r`La circunferencia es $2\pi$, por lo que $\pi$ es menos de **la mitad** del perímetro.` }],
              explain: r`$2\pi < 4\sqrt3$, entonces $\pi < 2\sqrt3 \approx 3.464$. Entonces $3 < \pi < 3.464$ solo de hexágonos.`,
            },
            {
              type: 'explain',
              title: "El 96-gón de Arquímedes",
              body: r`Arquímedes no tenía trigonometría ni decimales. A partir de hexágonos, encontró una manera de calcular el perímetro de un polígono con **el doble** de lados que el anterior, usando solo raíces cuadradas (que estimó a mano como fracciones). Pasó de 6 lados a 12, 24, 48 y finalmente **96**, y demostró
$$3\tfrac{10}{71} < \pi < 3\tfrac17,$$
es decir, $3.1408 < \pi < 3.1429$. Esta fue la mejor estimación de $\pi$ durante siglos, y es un ejemplo temprano de un límite: una cantidad determinada por una secuencia interminable de aproximaciones cada vez mejores.`,
            },
            {
              type: 'numeric',
              title: "La brecha de Arquímedes",
              prompt: r`¿Qué tan ancho es el intervalo $3\tfrac{10}{71} < \pi < 3\tfrac17$? (4 decimales.)`,
              answer: 1 / 7 - 10 / 71,
              tol: 0.0001,
              wrong: [{ v: 0.1429, tol: 0.0002, why: r`Resta los dos límites: $\frac17 - \frac{10}{71}$.` }],
              explain: r`$\frac17 - \frac{10}{71} = \frac{71 - 70}{497} = \frac{1}{497} \approx 0.0020$. El límite superior, $\frac{22}{7}$, sigue siendo una aproximación popular de $\pi$ en la actualidad.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "La paradoja de la escalera",
              body: r`Camina desde una esquina de una unidad cuadrada a la esquina opuesta a lo largo de una escalera de pasos diminutos de $n$, cada uno yendo a la derecha hacia arriba. A medida que $n$ crece, la escalera abraza la diagonal cada vez más de cerca.`,
              widget: {
                kind: 'figure', h: 270, label: "Escaleras de 4 y 8 peldaños desde una esquina de una escuadra unitaria hasta la esquina opuesta, junto a la diagonal", maxWidth: 560,
                draw: () => {
                  const stair = (x0, n) => { const s = 200 / n, pts = [[x0, 230]]; for (let i = 0; i < n; i++) { const [x, y] = pts[pts.length - 1]; pts.push([x + s, y], [x + s, y - s]); } return pts; };
                  return [80, 330].flatMap((x0, k) => [Dw.box(x0, 30, 200, 200, 'surface', { rx: 0, stroke: 'ink-3' }), Dw.seg([x0, 230], [x0 + 200, 30], { color: 'blue', width: 2, dash: '6 5' }),
                    Dw.curve(stair(x0, k ? 8 : 4), { color: 'coral', width: 3.5 }), Dw.label(x0 + 100, 256, k ? "8 pasos" : "4 pasos", { size: 14, weight: 700 })])
                    .concat([Dw.label(70, 135, '1', { size: 15, anchor: 'end' }), Dw.label(180, 22, '1', { size: 15 }), Dw.label(150, 105, 'diagonal', { size: 13, color: 'blue', anchor: 'end' }), Dw.label(340, 50, "escalera", { size: 13, color: 'coral', anchor: 'start' })]);
                },
              },
              prompt: r`¿Qué pasa con la longitud de la escalera?`,
              choices: [
                { t: r`Queda exactamente 2, aunque la escalera se acerca a la diagonal, de longitud $\sqrt2$`, ok: true },
                { t: r`Se acerca a $\sqrt2$, la longitud de la diagonal.`, why: "Suma los pasos: n pasos a la derecha de 1/n cada uno, y n pasos hacia arriba de 1/n cada uno. Eso es 2, sea lo que sea n." },
                { t: "Crece sin limite", why: "Hay más pasos, pero cada uno es más pequeño: el total de movimientos hacia la derecha y hacia arriba son exactamente 1 cada uno." },
              ],
              explain: r`Las piezas horizontales siempre suman 1 y las piezas verticales suman 1, por lo que la longitud es 2 por cada $n$, aunque la **forma** de la escalera se acerque a la diagonal. El límite de las longitudes (2) no es la longitud del límite ($\sqrt2$). Los polígonos de Arquímedes funcionan porque también se aproximan a la **dirección** del círculo en cada punto; las escaleras nunca lo hacen. Los límites deben manejarse con cuidado.`,
            },
          ],
          recap: [
            "Los polígonos interiores y exteriores exprimen π desde ambos lados.",
            "Arquímedes utilizó 96 gons: 3 10/71 < π < 3 1/7.",
            "El límite de las longitudes no tiene por qué ser igual a la longitud del límite (la paradoja de la escalera).",
          ],
        },
        {
          id: 'infinity-limits',
          title: "Límites en el infinito",
          summary: "Donde se establecen las funciones",
          icon: 'right',
          steps: [
            {
              type: 'explain',
              title: "¿Qué pasa lejos?",
              body: r`Escribimos $\lim_{x \to \infty} f(x) = L$ si $f(x)$ se acerca tanto como queremos a $L$ una vez que $x$ sea lo suficientemente grande. Gráficamente, la curva se acerca a la línea horizontal $y = L$: una **asíntota horizontal**.

Para una fracción de polinomios, sólo los **términos principales** importan mucho. por ejemplo
$$\frac{3x^2 + x}{x^2 + 1} = \frac{3 + \frac1x}{1 + \frac{1}{x^2}} \to \frac{3}{1} = 3.$$`,
            },
            {
              type: 'numeric',
              title: "Términos principales",
              prompt: r`Encuentra $\lim_{x \to \infty} \dfrac{6x^3 - 4x}{3x^3 + 7}$.`,
              hint: r`Divide la parte superior e inferior por $x^3$, la potencia más alta. Cada término con $x$ dejado en la parte inferior de una fracción llega a 0.`,
              answer: 2,
              wrong: [{ v: 0, why: r`Tanto la parte superior como la inferior crecen como $x^3$, por lo que su relación se establece en un valor finito distinto de cero.` }],
              explain: r`Divide la parte superior e inferior por $x^3$: $\frac{6 - 4/x^2}{3 + 7/x^3} \to \frac63 = 2$.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "¿Suficientemente cerca?",
              prompt: r`$f(x) = \dfrac{3x^2 + x}{x^2 + 1}$ se acerca a 3. Encuentra el punto más allá del cual $f(x)$ permanece dentro de **0,01** de 3 para siempre.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 200, ymin: 2.9, ymax: 3.2, grid: false, height: 260, axes: { xlabel: 'x', yticks: 0.05, xticks: 25, yAt: 2.9 },
                params: { x: { min: 1, max: 200, step: 0.1, value: 30, label: 'x', color: 'coral', format: (v) => v.toFixed(1) } },
                curves: [{ f: (x) => (3 * x * x + x) / (x * x + 1), color: 'violet', width: 3, from: 1 }, { f: () => 3.01, color: 'teal', dash: true }, { f: () => 2.99, color: 'teal', dash: true }],
                points: [{ x: (p) => p.x, y: (p) => Math.min(3.2, (3 * p.x * p.x + p.x) / (p.x * p.x + 1)), color: 'coral' }],
                readout: (p) => { const f = (3 * p.x * p.x + p.x) / (p.x * p.x + 1); return `f(${p.x.toFixed(1)}) = ${f.toFixed(4)} · distancia desde 3: **${Math.abs(f - 3).toFixed(4)}**`; },
                goal: (p) => p.x >= 96.85 && p.x <= 97.05,
                hint: r`$f(x) - 3 = \frac{x - 3}{x^2 + 1}$. Resuelve $\frac{x - 3}{x^2 + 1} = 0.01$.`,
                solution: { x: 96.9 },
              },
              explain: r`$f(x) - 3 = \frac{x - 3}{x^2 + 1}$, que cae por debajo de 0,01 una vez $x^2 - 100x + 301 > 0$, es decir, para $x > 96.9$. Esta es exactamente la definición de límite $\varepsilon$-$N$: para la tolerancia $\varepsilon = 0.01$ encontramos $N \approx 97$. Una tolerancia menor requeriría un $N$ más grande, pero siempre existe uno.`,
            },
            {
              type: 'mcq',
              title: "¿Cuál va adónde?",
              prompt: r`Como $x \to \infty$, ¿qué pasa con $\dfrac{2x}{x^2 + 1}$?`,
              choices: [
                { t: "tiende a 0", ok: true },
                { t: "tiende a 2", why: r`La parte inferior tiene la mayor potencia: $\frac{2x}{x^2} = \frac2x \to 0$.` },
                { t: "Crece sin limite", why: "El denominador crece más rápido que el numerador." },
              ],
              explain: r`Cuando el denominador tiene mayor grado, el límite es 0; grados iguales dan la relación de los coeficientes principales; un grado más alto en la parte superior significa que no hay límite finito (crece sin límites).`,
            },
            {
              type: 'numeric',
              title: "Una asíntota",
              prompt: r`¿A qué asíntota horizontal se aproxima $y = \dfrac{5x - 2}{2x + 7}$?`,
              answer: 2.5,
              tol: 0.001,
              explain: r`Grados iguales: la relación de coeficientes principales, $\frac52 = 2.5$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una diferencia de grandes números",
              prompt: r`Encuentra $\lim_{x \to \infty} \left(\sqrt{x^2 + 6x} - x\right)$.`,
              hint: r`Multiplica arriba y abajo por $\sqrt{x^2 + 6x} + x$. La parte superior se convierte en $(x^2 + 6x) - x^2 = 6x$, por lo que la expresión es $\frac{6x}{\sqrt{x^2 + 6x} + x}$. Ahora divida la parte superior e inferior por $x$.`,
              answer: 3,
              wrong: [{ v: 0, why: r`Ambos términos crecen, pero su diferencia no desaparece. Multiplica por $\frac{\sqrt{x^2 + 6x} + x}{\sqrt{x^2 + 6x} + x}$.` }, { v: 6, why: r`Después de racionalizar, obtienes $\frac{6x}{\sqrt{x^2 + 6x} + x}$, y la parte inferior es aproximadamente $2x$.` }],
              explain: r`Multiplicar por el conjugado: $\frac{(x^2 + 6x) - x^2}{\sqrt{x^2 + 6x} + x} = \frac{6x}{\sqrt{x^2 + 6x} + x} = \frac{6}{\sqrt{1 + 6/x} + 1} \to \frac{6}{2} = 3$.`,
            },
          ],
          recap: [
            "Un límite en el infinito describe dónde f(x) se conforma con x grande: una asíntota horizontal.",
            "Para funciones racionales, compare los términos principales.",
            "ε–N: para cualquier tolerancia, más allá de cierto N la función permanece así de cercana.",
          ],
        },
      ],
    },
  ],
};
