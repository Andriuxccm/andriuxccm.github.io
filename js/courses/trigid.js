import { wedge } from './_geo.js';
import { fix } from '../lib/svg.js';
const r = String.raw;
const D = Math.PI / 180;
// live readouts keep a fixed number of decimals, so they never change length (DESIGN.md, Live numbers)
const f2 = (v, d = 2) => fix(v, d);
const f3 = (v) => fix(v, 3);
const degTicks = { xticks: 90, xfmt: (v) => `${v}°` };
const lineAngle = (m1, m2) => Math.atan(Math.abs((m2 - m1) / (1 + m1 * m2))) / D;
// claimed identities for the graphical test
const CLAIMS = [
  { tex: r`\cos^4 x - \sin^4 x = \cos 2x`, l: (x) => Math.cos(x) ** 4 - Math.sin(x) ** 4, r: (x) => Math.cos(2 * x) },
  { tex: r`\sin 3x = 3\sin x`, l: (x) => Math.sin(3 * x), r: (x) => 3 * Math.sin(x) },
  { tex: r`\sin\!\left(x + \tfrac{\pi}{2}\right) = \cos x`, l: (x) => Math.sin(x + Math.PI / 2), r: (x) => Math.cos(x) },
];
const piTicks = { xticks: Math.PI / 2, xfmt: (v) => ({ 0: '0', 1: 'π/2', 2: 'π', 3: '3π/2', 4: '2π' })[Math.round(v / (Math.PI / 2))] ?? '' };

export default {
  id: 'trigid',
  subject: 'math',
  title: "Identidades trigonométricas",
  level: "Intermedio",
  cover: 'trigid',
  tagline: "Suma, ángulos dobles, pendientes, tiempos, pruebas y ecuaciones: las relaciones que unen el seno y el coseno.",
  description: r`El seno y el coseno están unidos por hermosas relaciones. Vea por qué $\sin^2\theta + \cos^2\theta = 1$, derive las fórmulas de suma de ángulos, ondas sinusoidales cuadradas con ángulos dobles, encuentre el ángulo entre líneas, escuche los latidos en una suma de ondas, aprenda a probar y refutar identidades y resuelva ecuaciones trigonométricas con todas sus soluciones.`,
  prereq: "Trigonometría",
  chapters: [
    {
      title: "Identidades centrales",
      summary: "Del círculo unitario.",
      lessons: [
        {
          id: 'pythagorean',
          title: "La identidad pitagórica",
          summary: "sen² + cos² = 1",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Alrededor del circulo",
              body: r`En el círculo unitario, el punto en el ángulo $\theta$ es $(\cos\theta, \sin\theta)$. Arrástrelo y observe el triángulo rectángulo que forma.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.4, xmax: 1.4, ymin: -1.25, ymax: 1.25, grid: 0.5, axes: { xlabel: 'x', ylabel: 'y' }, maxWidth: 440,
                params: { t: { min: 0, max: 359, step: 1, value: 40, slider: false } },
                extra: ({ plot, p, s }) => {
                  const c = Math.cos(p.t * D), sn = Math.sin(p.t * D);
                  return [
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2 }),
                    s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(c), y2: plot.Y(sn), stroke: 'var(--ink)', 'stroke-width': 3 }),
                    s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(c), y2: plot.Y(0), stroke: 'var(--blue)', 'stroke-width': 5 }),
                    s('line', { x1: plot.X(c), y1: plot.Y(0), x2: plot.X(c), y2: plot.Y(sn), stroke: 'var(--coral)', 'stroke-width': 5 }),
                  ];
                },
                points: [{ x: (p) => Math.cos(p.t * D), y: (p) => Math.sin(p.t * D), drag: { fn: (x, y) => ({ t: ((Math.atan2(y, x) / D) % 360 + 360) % 360 }), key: 't' }, color: 'violet' }],
                readout: (p) => {
                  const c = Math.cos(p.t * D), sn = Math.sin(p.t * D);
                  return r`$\theta = ${Math.round(p.t)}°$: $\;\blue{\cos^2\theta} + \coral{\sin^2\theta} = ${f3(c * c)} + ${f3(sn * sn)} = ${f3(c * c + sn * sn)}$`;
                },
              },
              after: r`El triángulo tiene los catetos $|\cos\theta|$ y $|\sin\theta|$ y la hipotenusa 1, según Pitágoras, para **cada** ángulo:
$$\sin^2\theta + \cos^2\theta = 1$$`,
            },
            {
              type: 'numeric',
              title: "Encuentra el coseno",
              prompt: r`Un ángulo agudo tiene $\sin\theta = 0.6$. ¿Qué es $\cos\theta$?`,
              lhs: r`$\cos\theta =$`,
              answer: 0.8,
              wrong: [{ v: 0.4, why: r`Es $\sin^2 + \cos^2 = 1$, no $\sin + \cos = 1$: $\cos\theta = \sqrt{1 - 0.36}$.` }, { v: 0.64, why: r`Ese es $\cos^2\theta$. Saca la raíz cuadrada.` }, { v: -0.8, why: "Para un ángulo agudo, el coseno es positivo." }],
              explain: r`$\cos^2\theta = 1 - 0.36 = 0.64$, entonces $\cos\theta = 0.8$ (positivo, ya que $\theta$ es agudo). Este es el conocido triángulo 3–4–5 disfrazado.`,
            },
            {
              type: 'numeric',
              title: "En el segundo cuadrante",
              prompt: r`Ahora $\sin\theta = 0.6$ pero $\theta$ está entre 90° y 180°. ¿Qué es $\cos\theta$?`,
              lhs: r`$\cos\theta =$`,
              answer: -0.8,
              wrong: [{ v: 0.8, why: "Entre 90° y 180°, el punto del círculo unitario está a la izquierda del eje y, por lo que el coseno es negativo." }],
              explain: r`$\cos^2\theta = 0.64$ todavía, pero la identidad solo da $\cos\theta = \pm 0.8$. El cuadrante decide: en el segundo cuadrante $x < 0$, entonces $\cos\theta = -0.8$. (El ángulo es de aproximadamente 143°.)`,
            },
            {
              type: 'numeric',
              title: "Tangente del seno",
              prompt: r`Un ángulo agudo tiene $\sin\theta = \frac{5}{13}$. ¿Qué es $\tan\theta$? (4 decimales.)`,
              lhs: r`$\tan\theta =$`,
              answer: 5 / 12,
              tol: 0.0005,
              wrong: [{ v: 5 / 13, tol: 0.0005, why: r`Ese es $\sin\theta$. Busca primero $\cos\theta$, luego $\tan = \frac{\sin}{\cos}$.` }, { v: 12 / 13, tol: 0.0005, why: r`Ese es $\cos\theta$. Ahora divida: $\tan\theta = \frac{5/13}{12/13}$.` }],
              explain: r`$\cos\theta = \sqrt{1 - \frac{25}{169}} = \frac{12}{13}$, entonces $\tan\theta = \frac{5}{12} \approx 0.4167$: el triángulo 5–12–13.`,
            },
            {
              type: 'mcq',
              title: "Simplificar",
              prompt: r`Simplifique $\dfrac{1 - \cos^2 x}{\sin x}$ (donde $\sin x \ne 0$).`,
              cols: 2,
              choices: [
                { t: r`$\sin x$`, ok: true },
                { t: r`$\cos x$`, why: r`$1 - \cos^2 x = \sin^2 x$ y $\frac{\sin^2 x}{\sin x} = \sin x$.` },
                { t: r`$1$`, why: r`El numerador es $\sin^2 x$, no $\sin x$.` },
                { t: r`$\tan x$`, why: r`No sobrevive ningún coseno: $\frac{\sin^2 x}{\sin x} = \sin x$.` },
              ],
              explain: r`Reemplace $1 - \cos^2 x$ por $\sin^2 x$, luego cancele un $\sin x$. Detectar "$1 - \cos^2$" o "$1 - \sin^2$" es el truco de simplificación más común.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Otra forma",
              prompt: r`Divide $\sin^2\theta + \cos^2\theta = 1$ por $\cos^2\theta$. ¿Qué identidad obtienes?`,
              choices: [
                { t: r`$\tan^2\theta + 1 = \sec^2\theta$`, ok: true },
                { t: r`$\tan^2\theta = 1$`, why: r`Cada término debe dividirse: $\frac{\sin^2}{\cos^2} + \frac{\cos^2}{\cos^2} = \frac{1}{\cos^2}$.` },
                { t: r`$1 + \cot^2\theta = \csc^2\theta$`, why: r`En su lugar, eso proviene de dividir por $\sin^2\theta$.` },
              ],
              explain: r`$\dfrac{\sin^2\theta}{\cos^2\theta} + 1 = \dfrac{1}{\cos^2\theta}$, es decir, $\tan^2\theta + 1 = \sec^2\theta$, donde $\sec\theta = 1/\cos\theta$. Muchas identidades son el mismo hecho reordenado.`,
            },
          ],
          recap: [
            r`$\sin^2\theta + \cos^2\theta = 1$, de Pitágoras sobre el círculo unitario.`,
            "Conocer una proporción (y el cuadrante) da como resultado la otra.",
            r`Al dividir se obtiene $\tan^2\theta + 1 = \sec^2\theta$.`,
          ],
        },
        {
          id: 'addition',
          title: "Suma de ángulos",
          summary: "pecado(A + B) y cos(A + B)",
          icon: 'layers',
          steps: [
            {
              type: 'mcq',
              kicker: "Haz una predicción",
              title: "Un error tentador",
              prompt: r`¿Es $\sin(30° + 60°) = \sin 30° + \sin 60°$?`,
              cols: 2,
              choices: [
                { t: 'No', ok: true },
                { t: "si", why: r`$\sin 90° = 1$, pero $\sin 30° + \sin 60° = 0.5 + 0.866 = 1.366$.` },
              ],
              explain: r`$\sin 90° = 1$, mientras que $\sin 30° + \sin 60° \approx 1.366$. El seno no se distribuye sobre la suma. Entonces, ¿qué **es** $\sin(A + B)$?`,
            },
            {
              type: 'explain',
              title: "Las fórmulas de suma",
              body: r`Girar el punto $(\cos A, \sin A)$ en un ángulo adicional $B$ (con la matriz de rotación del curso Vectores y matrices) lo lleva a $(\cos(A + B), \sin(A + B))$. Resolverlo da:
$$\sin(A + B) = \sin A\cos B + \cos A\sin B$$
$$\cos(A + B) = \cos A\cos B - \sin A\sin B$$
Reemplazar $B$ con $-B$ da las versiones de resta, desde $\sin(-B) = -\sin B$ y $\cos(-B) = \cos B$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Prueba la fórmula",
              body: r`Elige dos ángulos. El punto violeta se encuentra en el ángulo $A + B$ en el círculo unitario; su altura es $\sin(A + B)$. Compáralo con la fórmula.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.35, xmax: 1.35, ymin: -1.25, ymax: 1.25, grid: 0.5, axes: false, maxWidth: 420,
                params: {
                  A: { min: 0, max: 180, step: 5, value: 30, label: '$A$', color: 'blue', format: (v) => `${v}°` },
                  B: { min: 0, max: 180, step: 5, value: 45, label: '$B$', color: 'coral', format: (v) => `${v}°` },
                },
                extra: ({ plot, p, s }) => {
                  const a = p.A * D, ab = (p.A + p.B) * D;
                  const R = plot.X(1) - plot.X(0);
                  const arc = (t0, t1, rr, color) => {
                    if (t1 - t0 < 0.01) return null;
                    const x0 = plot.X(rr * Math.cos(t0)), y0 = plot.Y(rr * Math.sin(t0)), x1 = plot.X(rr * Math.cos(t1)), y1 = plot.Y(rr * Math.sin(t1));
                    return s('path', { d: `M${x0} ${y0} A${rr * R} ${rr * R} 0 ${t1 - t0 > Math.PI ? 1 : 0} 0 ${x1} ${y1}`, fill: 'none', stroke: color, 'stroke-width': 4 });
                  };
                  return [
                    s('line', { x1: plot.X(-1.25), x2: plot.X(1.25), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--axis)', 'stroke-width': 1.5 }),
                    s('line', { x1: plot.X(0), x2: plot.X(0), y1: plot.Y(-1.2), y2: plot.Y(1.2), stroke: 'var(--axis)', 'stroke-width': 1.5 }),
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: R, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2 }),
                    arc(0, a, 0.3, 'var(--blue)'),
                    arc(a, ab, 0.4, 'var(--coral)'),
                    s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(Math.cos(a)), y2: plot.Y(Math.sin(a)), stroke: 'var(--blue)', 'stroke-width': 2.5 }),
                    s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(Math.cos(ab)), y2: plot.Y(Math.sin(ab)), stroke: 'var(--violet)', 'stroke-width': 3 }),
                    s('line', { x1: plot.X(Math.cos(ab)), y1: plot.Y(0), x2: plot.X(Math.cos(ab)), y2: plot.Y(Math.sin(ab)), stroke: 'var(--violet)', 'stroke-width': 2, 'stroke-dasharray': '4 4' }),
                    s('circle', { cx: plot.X(Math.cos(ab)), cy: plot.Y(Math.sin(ab)), r: 7, class: 'fl-violet' }),
                  ].filter(Boolean);
                },
                readout: (p) => {
                  const a = p.A * D, b = p.B * D;
                  return r`$\sin(A{+}B) = ${f3(Math.sin(a + b))}$; $\;\sin A\cos B + \cos A\sin B = ${f3(Math.sin(a) * Math.cos(b))} + ${f3(Math.cos(a) * Math.sin(b))} = ${f3(Math.sin(a) * Math.cos(b) + Math.cos(a) * Math.sin(b))}$`;
                },
              },
              after: r`Los dos siempre concuerdan, para cada par de ángulos, incluso más allá de 180°.`,
            },
            {
              type: 'numeric',
              title: "Seno de 75°",
              prompt: r`Utiliza $75° = 45° + 30°$ para encontrar $\sin 75°$. (4 decimales.)`,
              answer: Math.sin(75 * D),
              tol: 0.0002,
              wrong: [{ v: 1.2071, tol: 0.0003, why: r`Ese es $\sin 45° + \sin 30°$. Utilice la fórmula: $\sin 45°\cos 30° + \cos 45°\sin 30°$.` }, { v: 0.2588, tol: 0.0003, why: r`Eso es $\sin 15°$, de la fórmula de resta. Aquí necesitas la **suma**.` }],
              explain: r`$\sin 75° = \dfrac{\sqrt2}{2}\cdot\dfrac{\sqrt3}{2} + \dfrac{\sqrt2}{2}\cdot\dfrac12 = \dfrac{\sqrt6 + \sqrt2}{4} \approx 0.9659$.`,
            },
            {
              type: 'numeric',
              title: 'cos 105°',
              prompt: r`Utiliza $105° = 60° + 45°$ para encontrar $\cos 105°$. (4 decimales.)`,
              answer: Math.cos(105 * D),
              tol: 0.0002,
              wrong: [{ v: Math.cos(15 * D), tol: 0.0003, why: r`Ese es $\cos 15°$. Para una suma, la fórmula del coseno tiene un **menos**: $\cos A\cos B - \sin A\sin B$.` }, { v: 1.2071, tol: 0.0003, why: "El coseno tampoco se distribuye sobre la suma." }],
              explain: r`$\cos 105° = \frac12\cdot\frac{\sqrt2}{2} - \frac{\sqrt3}{2}\cdot\frac{\sqrt2}{2} = \frac{\sqrt2 - \sqrt6}{4} \approx -0.2588$. Negativo, como debería ser para un ángulo superior a 90°.`,
            },
            {
              type: 'mcq',
              title: "Ángulos dobles",
              prompt: r`Pon $A = B = x$ en las fórmulas de suma. ¿Cuál de estos **no** es un resultado correcto?`,
              choices: [
                { t: r`$\sin 2x = 2\sin x$`, ok: true },
                { t: r`$\sin 2x = 2\sin x\cos x$`, why: r`Éste es correcto: $\sin(x + x) = \sin x\cos x + \cos x\sin x$.` },
                { t: r`$\cos 2x = \cos^2 x - \sin^2 x$`, why: "Ésta es correcta: proviene directamente de la fórmula de suma de cosenos." },
                { t: r`$\cos 2x = 1 - 2\sin^2 x$`, why: r`Éste también es correcto: sustituye $\cos^2 x = 1 - \sin^2 x$.` },
              ],
              explain: r`Las fórmulas de doble ángulo son $\sin 2x = 2\sin x\cos x$ y $\cos 2x = \cos^2 x - \sin^2 x = 1 - 2\sin^2 x = 2\cos^2 x - 1$. La primera explica por qué el alcance de un proyectil, $\tfrac{v^2}{g}\sin 2\theta$, es mayor en $45°$.`,
            },
            {
              type: 'numeric',
              title: "cos 2x desde sen x",
              prompt: r`Si $\sin x = 0.6$, ¿qué es $\cos 2x$?`,
              lhs: r`$\cos 2x =$`,
              answer: 0.28,
              wrong: [{ v: 1.6, why: r`Utiliza $\cos 2x = 1 - 2\sin^2 x$, no $2\cos x$.` }, { v: 0.64, why: r`Ese es $\cos^2 x$. Utilice $1 - 2\sin^2 x = 1 - 2(0.36)$.` }],
              explain: r`$\cos 2x = 1 - 2\sin^2 x = 1 - 0.72 = 0.28$. Elegir la versión de $\cos 2x$ que coincida con lo que sabes ahorra trabajo y ni siquiera necesitas conocer el cuadrante.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Dos triángulos combinados",
              prompt: r`Los ángulos agudos $A$ y $B$ tienen $\sin A = \frac35$ y $\cos B = \frac{5}{13}$. Encuentra $\sin(A + B)$. (4 decimales.)`,
              answer: 63 / 65,
              tol: 0.0003,
              wrong: [{ v: 33 / 65, tol: 0.0003, why: r`Ese es $\sin(A - B)$ con el signo incorrecto, o $\cos$. Utilice $\sin A\cos B + \cos A\sin B$.` }, { v: 3 / 5 + 5 / 13, tol: 0.0005, why: "El seno no se suma así: usa la fórmula de la suma." }],
              hint: r`Primero encuentre $\cos A$ y $\sin B$ de la identidad pitagórica.`,
              explain: r`$\cos A = \frac45$ y $\sin B = \frac{12}{13}$ (3–4–5 y 5–12–13 triángulos). Entonces $\sin(A + B) = \frac35\cdot\frac{5}{13} + \frac45\cdot\frac{12}{13} = \frac{15 + 48}{65} = \frac{63}{65} \approx 0.9692$. No se necesita calculadora para los ángulos en sí.`,
            },
          ],
          recap: [
            r`$\sin(A + B) = \sin A\cos B + \cos A\sin B$.`,
            r`$\cos(A + B) = \cos A\cos B - \sin A\sin B$.`,
            r`Ángulos dobles: $\sin 2x = 2\sin x\cos x$ y $\cos 2x = 1 - 2\sin^2 x$.`,
          ],
        },
        {
          id: 'double',
          title: "Ángulos dobles y medios",
          summary: "Los cuadrados de los senos también son ondas.",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Tres versiones de cos 2x",
              body: r`De las fórmulas de suma con $A = B = x$:
$$\sin 2x = 2\sin x\cos x$$
$$\cos 2x = \cos^2 x - \sin^2 x = 1 - 2\sin^2 x = 2\cos^2 x - 1$$
Reorganizando los dos últimos se obtienen las fórmulas de **reducción de potencia**, que convierten los cuadrados en ondas simples:
$$\sin^2 x = \frac{1 - \cos 2x}{2}, \qquad \cos^2 x = \frac{1 + \cos 2x}{2}$$`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Cuadrar una onda sinusoidal",
              prompt: r`La curva discontinua es $\sin^2 x$. Elige $a$, $b$ y $k$ para que la onda violeta $a + b\cos(kx)$ quede exactamente sobre ellas.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2 * Math.PI, ymin: -1.2, ymax: 1.2, grid: Math.PI / 2, gridY: 0.5, height: 280, axes: { xlabel: 'x', ylabel: 'y', ...piTicks },
                params: {
                  a: { min: -1, max: 1, step: 0.25, value: 0, label: '$a$', color: 'blue', format: (v) => f2(v) },
                  b: { min: -1, max: 1, step: 0.25, value: 1, label: '$b$', color: 'coral', format: (v) => f2(v) },
                  k: { min: 1, max: 4, step: 1, value: 1, label: '$k$', color: 'teal' },
                },
                curves: [{ f: (x) => Math.sin(x) ** 2, color: 'ink', dash: true, width: 3 }, { f: (x, p) => p.a + p.b * Math.cos(p.k * x), color: 'violet' }],
                readout: (p) => r`$y = ${f2(p.a)} ${p.b < 0 ? '-' : '+'} ${f2(Math.abs(p.b))}\cos(${p.k}x)$`,
                goal: (p) => p.a === 0.5 && p.b === -0.5 && p.k === 2,
                hint: r`$\sin^2 x$ oscila entre 0 y 1 (por lo que su línea central está en $\frac12$), dos veces por $2\pi$, comenzando en su punto más bajo.`,
                solution: { a: 0.5, b: -0.5, k: 2 },
              },
              explain: r`$\sin^2 x = \frac12 - \frac12\cos 2x$: una onda coseno al **doble** de frecuencia, volteada y levantada para ubicarse entre 0 y 1. Cuadrar una onda duplica su frecuencia, un hecho que aparece en la radio, la óptica y la alimentación de CA.`,
            },
            {
              type: 'mcq',
              title: "El promedio de sin²",
              prompt: r`¿Cuál es el valor promedio de $\sin^2 x$ durante un ciclo completo?`,
              cols: 4,
              choices: [
                { t: r`$\frac12$`, ok: true },
                { t: '0', why: r`$\sin^2 x$ nunca es negativo, por lo que su promedio no puede ser 0.` },
                { t: '1', why: "Sólo llega a 1 en sus picos." },
                { t: r`$\frac{1}{\sqrt2}$`, why: r`Esa es la raíz cuadrada del promedio: la "raíz cuadrática media" de $\sin x$.` },
              ],
              explain: r`$\sin^2 x = \frac12 - \frac12\cos 2x$, y la parte del coseno promedia cero, dejando $\frac12$. Es por eso que la electricidad de CA se cotiza por su valor **RMS**, $V_{\text{máximo}}/\sqrt2$: la red eléctrica del Reino Unido a 230 V RMS en realidad alcanza un máximo de aproximadamente 325 V.`,
            },
            {
              type: 'numeric',
              title: "Medio ángulo",
              prompt: r`Utiliza $\sin^2 x = \frac{1 - \cos 2x}{2}$ con $x = 15°$ para encontrar $\sin 15°$. (4 decimales.)`,
              answer: Math.sin(15 * D),
              tol: 0.0002,
              wrong: [{ v: (1 - Math.cos(30 * D)) / 2, tol: 0.0003, why: r`Ese es $\sin^2 15°$. Saca la raíz cuadrada.` }],
              explain: r`$\sin^2 15° = \frac{1 - \cos 30°}{2} = \frac{1 - 0.866}{2} \approx 0.0670$, entonces $\sin 15° \approx 0.2588$ (positivo, ya que 15° es agudo). Este método de **medio ángulo** proporciona valores exactos para 15°, 7,5°, 3,75°, etc.: las tablas de senos alguna vez se construyeron exactamente de esta manera.`,
            },
            {
              type: 'numeric',
              title: "Mismo rango",
              prompt: r`El alcance de un proyectil en terreno plano es $R = \frac{v^2}{g}\sin 2\theta$. Una pelota lanzada a 30° cae a 35 m de distancia. ¿Qué **otro** ángulo de lanzamiento da el mismo alcance?`,
              unit: '°',
              answer: 60,
              wrong: [{ v: 150, why: "Los ángulos de lanzamiento deben estar entre 0° y 90°." }, { v: 45, why: "A 45° el alcance es máximo, más largo que a 30°." }],
              explain: r`$\sin 2\theta$ debe ser igual a $\sin 60°$. Dado que $\sin 120° = \sin 60°$ también, $2\theta = 120°$ da $\theta = 60°$. Los ángulos complementarios $\theta$ y $90° - \theta$ siempre dan el mismo rango: uno alto y lento, otro bajo y rápido.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Ángulo triple",
              prompt: r`Al expandir $\sin(2x + x)$ con las fórmulas se obtiene $\sin 3x = 3\sin x - 4\sin^3 x$. Úselo para encontrar $\sin 3x$ cuando $\sin x = \frac13$. (4 decimales.)`,
              answer: 23 / 27,
              tol: 0.0003,
              wrong: [{ v: 1, why: r`$\sin 3x \neq 3\sin x$. Incluya el término $-4\sin^3 x$.` }],
              explain: r`$3 \cdot \frac13 - 4 \cdot \frac{1}{27} = 1 - \frac{4}{27} = \frac{23}{27} \approx 0.8519$. Consultar con $x = 30°$: $3(0.5) - 4(0.125) = 1 = \sin 90°$ ✓.`,
            },
          ],
          recap: [
            r`$\cos 2x = \cos^2 x - \sin^2 x = 1 - 2\sin^2 x = 2\cos^2 x - 1$.`,
            r`Reducción de potencia: $\sin^2 x = \frac{1 - \cos 2x}{2}$, por lo que $\sin^2$ promedia $\frac12$.`,
            "Las fórmulas de semiángulos dan valores exactos para ángulos cada vez más pequeños.",
          ],
        },
      ],
    },
    {
      title: "Usando identidades",
      summary: "Ondas y ecuaciones.",
      lessons: [
        {
          id: 'tangent',
          title: "Tangentes y pendientes",
          summary: "El ángulo entre dos líneas.",
          icon: 'right',
          steps: [
            {
              type: 'explain',
              title: "La pendiente es tangente.",
              body: r`Una línea que se eleva formando un ángulo $\theta$ con la horizontal tiene pendiente $m = \tan\theta$: hacia arriba $\sin\theta$ por cada $\cos\theta$ de ancho. Al dividir las fórmulas de suma para $\sin(A + B)$ y $\cos(A + B)$ por $\cos A\cos B$ se obtiene
$$\tan(A + B) = \frac{\tan A + \tan B}{1 - \tan A\tan B}, \qquad \tan(A - B) = \frac{\tan A - \tan B}{1 + \tan A\tan B}$$`,
            },
            {
              type: 'numeric',
              title: "Tangente de 75°",
              prompt: r`Utiliza $75° = 45° + 30°$ con $\tan 45° = 1$ y $\tan 30° = \frac{1}{\sqrt3}$ para encontrar $\tan 75°$. (3 decimales).`,
              answer: Math.tan(75 * D),
              tol: 0.001,
              wrong: [{ v: 1 + 1 / Math.sqrt(3), tol: 0.002, why: r`No olvides dividir por $1 - \tan A\tan B$.` }],
              explain: r`$\tan 75° = \frac{1 + 1/\sqrt3}{1 - 1/\sqrt3} = \frac{\sqrt3 + 1}{\sqrt3 - 1} = 2 + \sqrt3 \approx 3.732$.`,
            },
            {
              type: 'explain',
              title: "Ángulo entre líneas",
              body: r`Dos rectas con pendientes $m_1 = \tan A$ y $m_2 = \tan B$ se encuentran en el ángulo $\theta = B - A$. La fórmula de resta da
$$\tan\theta = \left|\frac{m_2 - m_1}{1 + m_1 m_2}\right|$$
Cuando $m_1 m_2 = -1$, el denominador es cero, $\tan\theta$ no está definido y las líneas son **perpendiculares**.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Hacer 45°",
              prompt: r`La línea verde azulado tiene pendiente $\frac12$. Arrastra la línea violeta (más pronunciada que la verde azulado) hasta que el ángulo entre ellas sea exactamente de 45°.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.6, xmax: 4.6, ymin: -0.6, ymax: 4.6, grid: 1, axes: false, maxWidth: 420,
                params: { m: { min: 0.6, max: 8, step: 0.05, value: 1.5, slider: false } },
                points: [{ x: (p) => 4 / Math.hypot(1, p.m), y: (p) => (4 * p.m) / Math.hypot(1, p.m), drag: { key: 'm', fn: (x, y) => ({ m: Math.max(0.6, Math.min(8, y / Math.max(x, 0.05))) }) }, color: 'violet', r: 8 }],
                extra: ({ plot, p, s }) => {
                  const P1 = [4 / Math.hypot(1, 0.5), 2 / Math.hypot(1, 0.5)], P2 = [4 / Math.hypot(1, p.m), (4 * p.m) / Math.hypot(1, p.m)];
                  return [
                    s('line', { x1: plot.X(-0.5), x2: plot.X(4.5), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--axis)', 'stroke-width': 1.5 }),
                    s('line', { x1: plot.X(0), x2: plot.X(0), y1: plot.Y(-0.5), y2: plot.Y(4.5), stroke: 'var(--axis)', 'stroke-width': 1.5 }),
                    wedge(plot, s, P1, [0, 0], P2, 60, 'fl-violet', 0.3),
                    s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(P1[0]), y2: plot.Y(P1[1]), stroke: 'var(--teal)', 'stroke-width': 4 }),
                    s('line', { x1: plot.X(0), y1: plot.Y(0), x2: plot.X(P2[0]), y2: plot.Y(P2[1]), stroke: 'var(--violet)', 'stroke-width': 4 }),
                  ];
                },
                readout: (p) => r`$m_2 = ${f2(p.m)}$: $\;\tan\theta = \frac{${f2(p.m)} - 0.5}{1 + 0.5 \times ${f2(p.m)}} = ${f3((p.m - 0.5) / (1 + 0.5 * p.m))}$, $\;\theta = ${lineAngle(0.5, p.m).toFixed(1)}°$`,
                goal: (p) => Math.abs(lineAngle(0.5, p.m) - 45) < 0.3,
                hint: r`Resuelve $\frac{m - 0.5}{1 + 0.5m} = 1$.`,
                solution: { m: 3 },
              },
              explain: r`$\frac{m - 0.5}{1 + 0.5m} = 1$ da $m - 0.5 = 1 + 0.5m$, entonces $m = 3$. Las líneas con pendientes $\frac12$ y $3$ siempre se cruzan a 45°.`,
            },
            {
              type: 'numeric',
              title: 'Perpendicular',
              prompt: r`Una recta tiene pendiente 2. ¿Qué pendiente debe tener una recta perpendicular?`,
              answer: -0.5,
              wrong: [{ v: 0.5, why: r`Las pendientes perpendiculares se multiplican hasta $-1$: la señal también se invierte.` }, { v: -2, why: r`$2 \times (-2) = -4$, no $-1$.` }],
              explain: r`$m_1 m_2 = -1$, entonces $m_2 = -\frac12$. Al girar una línea 90° se intercambia "arriba" y "a lo ancho" y se invierte un signo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una suma sorprendente",
              prompt: r`Los ángulos $A$ y $B$ tienen $\tan A = \frac12$ y $\tan B = \frac13$. ¿Qué es $A + B$, en grados?`,
              unit: '°',
              answer: 45,
              wrong: [{ v: 1, why: r`$\tan(A + B) = 1$, entonces, ¿qué ángulo es $A + B$?` }, { v: 50, why: r`Utiliza la fórmula: $\tan(A + B) = \frac{1/2 + 1/3}{1 - 1/6}$.` }],
              explain: r`$\tan(A + B) = \frac{\frac12 + \frac13}{1 - \frac16} = \frac{5/6}{5/6} = 1$, entonces $A + B = 45°$. Dibújalo en papel cuadriculado: los ángulos en un triángulo rectángulo de 1×2 y 1×3 suman exactamente la mitad de un ángulo recto. En 1706, John Machin utilizó una identidad similar para calcular 100 dígitos de $\pi$.`,
            },
          ],
          recap: [
            r`Pendiente $= \tan(\text{ángulo de inclinación})$.`,
            r`$\tan(A \pm B) = \frac{\tan A \pm \tan B}{1 \mp \tan A\tan B}$.`,
            r`Ángulo entre líneas: $\tan\theta = \left|\frac{m_2 - m_1}{1 + m_1 m_2}\right|$; perpendicular cuando $m_1m_2 = -1$.`,
          ],
        },
        {
          id: 'combining',
          title: "Sumar seno y coseno",
          summary: "Siempre otra onda sinusoidal",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una suma sorprendente",
              body: r`Añade $a\sin x$ y $b\cos x$. La curva violeta es la suma. La curva discontinua es una onda sinusoidal desplazada, $R\sin(x + \alpha)$, con $R = \sqrt{a^2 + b^2}$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2 * Math.PI, ymin: -5.5, ymax: 5.5, grid: Math.PI / 2, gridY: 1, height: 300, axes: { xlabel: 'x', ylabel: 'y', ...piTicks },
                params: {
                  a: { min: -4, max: 4, step: 0.5, value: 3, label: '$a$', color: 'blue', format: (v) => f2(v, 1) },
                  b: { min: -4, max: 4, step: 0.5, value: 4, label: '$b$', color: 'coral', format: (v) => f2(v, 1) },
                },
                curves: [
                  { f: (x, p) => p.a * Math.sin(x), color: 'blue' },
                  { f: (x, p) => p.b * Math.cos(x), color: 'coral' },
                  { f: (x, p) => p.a * Math.sin(x) + p.b * Math.cos(x), color: 'violet', width: 5 },
                  { f: (x, p) => Math.hypot(p.a, p.b) * Math.sin(x + Math.atan2(p.b, p.a)), color: 'ink', dash: true },
                ],
                readout: (p) => r`$${f2(p.a, 1)}\sin x ${p.b < 0 ? '-' : '+'} ${f2(Math.abs(p.b), 1)}\cos x = ${f2(Math.hypot(p.a, p.b))}\sin(x ${Math.atan2(p.b, p.a) < 0 ? '-' : '+'} ${f2(Math.abs(Math.atan2(p.b, p.a)))})$`,
              },
              after: r`La curva discontinua se encuentra exactamente encima de la suma. Sumar un seno y un coseno de la **misma frecuencia** siempre da una única onda sinusoidal con amplitud $\sqrt{a^2 + b^2}$, desplazada en un ángulo $\alpha$ con $\tan\alpha = b/a$. Es la fórmula de suma leída al revés: $R\sin(x + \alpha) = R\cos\alpha\sin x + R\sin\alpha\cos x$.`,
            },
            { /*anim:trigid*/
              type: 'explain',
              kicker: "Explora",
              title: "Flechas giratorias",
              body: r`Piensa en {blue:$3\sin x$} como la altura de una flecha de longitud 3 que gira y {teal:$4\cos x$} como la altura de una flecha de longitud 4 que siempre está un cuarto de vuelta por delante. Coloca las flechas de punta a cola y déjalas girar juntas.`,
              widget: {
                kind: 'graph', equal: true, xmin: -5.6, xmax: 13, ymin: -5.4, ymax: 5.4, grid: false, axes: false,
                animate: { param: 't', speed: 0.8, max: 2 * Math.PI, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const x = p.t, A = [3 * Math.cos(x), 3 * Math.sin(x)], B = [A[0] + 4 * Math.cos(x + Math.PI / 2), A[1] + 4 * Math.sin(x + Math.PI / 2)];
                  const gx = (u) => 6.4 + (u / (2 * Math.PI)) * 6.4, els = [];
                  const L = (x1, y1, x2, y2, o) => s('line', { x1: plot.X(x1), y1: plot.Y(y1), x2: plot.X(x2), y2: plot.Y(y2), 'stroke-linecap': 'round', ...o });
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(5) - plot.X(0), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 1.5 }));
                  els.push(L(6.2, 0, 13, 0, { stroke: 'var(--axis)', 'stroke-width': 1.2 }), L(6.4, -5.2, 6.4, 5.2, { stroke: 'var(--axis)', 'stroke-width': 1.2 }));
                  // traces so far
                  const tr = (f, col, w, dash) => { const pts = []; for (let i = 0; i <= 120; i++) { const u = (x * i) / 120; pts.push([plot.X(gx(u)), plot.Y(f(u))]); } return s('path', { d: pts.map(([a, b], i) => `${i ? 'L' : 'M'}${a.toFixed(1)} ${b.toFixed(1)}`).join(''), fill: 'none', stroke: `var(--${col})`, 'stroke-width': w, 'stroke-dasharray': dash ? '5 5' : null }); };
                  els.push(tr((u) => 3 * Math.sin(u), 'blue', 2, true), tr((u) => 4 * Math.cos(u), 'teal', 2, true), tr((u) => 3 * Math.sin(u) + 4 * Math.cos(u), 'violet', 3.5));
                  // the arrows
                  els.push(L(0, 0, B[0], B[1], { stroke: 'var(--violet)', 'stroke-width': 4 }));
                  els.push(L(0, 0, A[0], A[1], { stroke: 'var(--blue)', 'stroke-width': 3.5 }), L(A[0], A[1], B[0], B[1], { stroke: 'var(--teal)', 'stroke-width': 3.5 }));
                  els.push(L(B[0], B[1], gx(x), B[1], { stroke: 'var(--violet)', 'stroke-width': 1.2, 'stroke-dasharray': '3 4' }));
                  els.push(s('circle', { cx: plot.X(B[0]), cy: plot.Y(B[1]), r: 5, class: 'fl-violet' }), s('circle', { cx: plot.X(gx(x)), cy: plot.Y(B[1]), r: 5, class: 'fl-violet' }));
                  return els;
                },
                readout: (p) => r`$x = ${fix((p.t * 180) / Math.PI, 0)}°$: $\;\blue{3\sin x} + \teal{4\cos x} = \violet{${fix(3 * Math.sin(p.t) + 4 * Math.cos(p.t), 2)}}$`,
              },
              after: r`Las dos flechas están bloqueadas en ángulo recto, por lo que juntas forman un triángulo rígido con lados 3 y 4, y la {violet:flecha desde el centro hasta la punta} tiene una longitud $\sqrt{3^2 + 4^2} = 5$. Gira al mismo ritmo, justo $\alpha = 53.1°$ por delante del azul. Su altura es, por tanto, $5\sin(x + 53.1°)$: añadir ondas de la misma frecuencia es añadir flechas. Los ingenieros llaman a estas flechas giratorias **fasores** y las utilizan para cada circuito de CA.`,
            },
            {
              type: 'numeric',
              title: "Valor máximo",
              prompt: r`¿Cuál es el valor más grande de $3\sin x + 4\cos x$?`,
              answer: 5,
              wrong: [{ v: 7, why: r`Las dos partes no alcanzan su punto máximo en el mismo $x$. La amplitud combinada es $\sqrt{3^2 + 4^2}$.` }, { v: 4, why: r`La suma puede exceder cualquiera de las partes por sí sola: $R = \sqrt{9 + 16}$.` }],
              explain: r`$3\sin x + 4\cos x = 5\sin(x + \alpha)$ con $\alpha \approx 53°$, por lo que el máximo es **5**. En física, así se combinan dos oscilaciones de la misma frecuencia, como en los circuitos de corriente alterna.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Encuentra el turno",
              prompt: r`La curva discontinua es $\sin x + \sqrt3\cos x$. Configura $R$ y $\alpha$ para que $R\sin(x + \alpha)$ coincida.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2 * Math.PI, ymin: -3.2, ymax: 3.2, grid: Math.PI / 2, gridY: 1, height: 280, axes: { xlabel: 'x', ylabel: 'y', ...piTicks },
                params: {
                  R: { min: 0.5, max: 3, step: 0.25, value: 1, label: '$R$', color: 'violet', format: (v) => f2(v) },
                  al: { min: 0, max: 180, step: 15, value: 0, label: r`$\alpha$`, color: 'teal', format: (v) => `${v}°` },
                },
                curves: [{ f: (x) => Math.sin(x) + Math.sqrt(3) * Math.cos(x), color: 'ink', dash: true, width: 3 }, { f: (x, p) => p.R * Math.sin(x + p.al * D), color: 'violet' }],
                readout: (p) => r`$y = ${f2(p.R)}\sin(x + ${p.al}°)$`,
                goal: (p) => p.R === 2 && p.al === 60,
                hint: r`$R = \sqrt{1^2 + (\sqrt3)^2}$ y $\tan\alpha = \frac{\sqrt3}{1}$.`,
                solution: { R: 2, al: 60 },
              },
              explain: r`$R = \sqrt{1 + 3} = 2$ y $\tan\alpha = \sqrt3$, entonces $\alpha = 60°$: $\sin x + \sqrt3\cos x = 2\sin(x + 60°)$. Comprueba en $x = 0$: lado izquierdo $\sqrt3$, lado derecho $2\sin 60° = \sqrt3$ ✓.`,
            },
            {
              type: 'numeric',
              title: "Valor mínimo",
              prompt: r`¿Cuál es el valor más pequeño de $5\sin x - 12\cos x$?`,
              answer: -13,
              wrong: [{ v: -12, why: r`El mínimo es $-\sqrt{5^2 + 12^2}$.` }, { v: -17, why: "Las dos partes no llegan a sus extremos en la misma x." }, { v: 13, why: "Ese es el máximo." }],
              explain: r`$5\sin x - 12\cos x = 13\sin(x - \alpha)$, que va desde $-13$ a $13$.`,
            },
            {
              type: 'numeric',
              title: "Período de una combinación",
              prompt: r`$\sin 3x + \cos 3x$ se puede escribir como $\sqrt2\sin(3x + 45°)$. ¿Cuál es su período, en grados?`,
              unit: '°',
              answer: 120,
              explain: r`$\frac{360°}{3} = 120°$. La combinación de un seno y un coseno de la misma frecuencia cambia la amplitud y la fase, pero nunca el período.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Cuándo es el pico?",
              prompt: r`$3\sin x + 4\cos x = 5\sin(x + \alpha)$ con $\tan\alpha = \frac43$. ¿En qué ángulo $x$ entre 0° y 360° alcanza su máximo? (Grado más cercano).`,
              unit: '°',
              answer: 37,
              tol: 0.6,
              wrong: [{ v: 53, tol: 0.6, why: r`Ese es $\alpha$. El pico es donde $x + \alpha = 90°$.` }, { v: 90, why: r`$\sin(x + \alpha)$ alcanza su punto máximo cuando $x + \alpha = 90°$, no cuando $x = 90°$.` }],
              explain: r`$\alpha = \tan^{-1}\frac43 \approx 53.13°$, y el pico necesita $x + \alpha = 90°$, entonces $x \approx 36.87° \approx 37°$. Verificar: $3\sin 36.87° + 4\cos 36.87° = 3(0.6) + 4(0.8) = 5$ ✓.`,
            },
          ],
          recap: [
            r`$a\sin x + b\cos x = R\sin(x + \alpha)$, con $R = \sqrt{a^2 + b^2}$ y $\tan\alpha = b/a$.`,
            r`Entonces su máximo es $\sqrt{a^2 + b^2}$.`,
            "Las ondas de la misma frecuencia siempre se combinan en una onda de esa frecuencia.",
          ],
        },
        {
          id: 'products',
          title: "Productos, sumas y batimientos",
          summary: "Convertir productos en sumas y viceversa",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Producto a sumar",
              body: r`Escribe $\cos(A - B)$ y $\cos(A + B)$ y agréguelos: los términos $\sin A\sin B$ se cancelan. Réstalos en su lugar y los términos $\cos A\cos B$ se cancelan:
$$2\cos A\cos B = \cos(A - B) + \cos(A + B)$$
$$2\sin A\sin B = \cos(A - B) - \cos(A + B)$$
Antes de los logaritmos, los astrónomos los usaban para multiplicar números grandes usando tablas de cosenos, un truco llamado *prosthaphaeresis*.`,
            },
            {
              type: 'numeric',
              title: "Un producto exacto",
              prompt: r`Encuentra $2\cos 75°\cos 15°$ exactamente.`,
              answer: 0.5,
              wrong: [{ v: 1, why: r`$\cos(75° - 15°) + \cos(75° + 15°) = \cos 60° + \cos 90°$.` }],
              explain: r`$\cos 60° + \cos 90° = \frac12 + 0 = \frac12$. No es necesario conocer $\cos 75°$ o $\cos 15°$ individualmente.`,
            },
            {
              type: 'explain',
              title: "Suma al producto",
              body: r`Leer las fórmulas al revés convierte una **suma** de ondas en un **producto**:
$$\sin P + \sin Q = 2\sin\frac{P + Q}{2}\cos\frac{P - Q}{2}$$
Añade dos notas con frecuencias casi iguales, $f_1$ y $f_2$, y obtendrá una onda en la frecuencia promedio cuyo volumen aumenta y disminuye como $\cos\left(\pi (f_1 - f_2) t\right)$. Escuchas el pulso de volumen $|f_1 - f_2|$ veces por segundo: **latidos**.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Hacer los ritmos",
              prompt: r`Una onda tiene una frecuencia de 10 Hz (se muestra más lenta). Configura la segunda frecuencia para que la onda combinada se incremente **2 veces por segundo**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1.5, ymin: -2.4, ymax: 2.4, grid: 0.25, gridY: 1, height: 260, axes: { xticksBelow: true, xlabelBelow: 'edge', xlabel: "tiempo(s)", ylabel: "suma" },
                params: { f: { min: 10, max: 14, step: 0.5, value: 10.5, label: '$f_2$', color: 'violet', format: (v) => `${fix(v, 1)} Hz` } },
                curves: [
                  { f: (t, p) => Math.sin(2 * Math.PI * 10 * t) + Math.sin(2 * Math.PI * p.f * t), color: 'violet', width: 2 },
                  { f: (t, p) => 2 * Math.abs(Math.cos(Math.PI * (p.f - 10) * t)), color: 'ink', dash: true, width: 1.5 },
                  { f: (t, p) => -2 * Math.abs(Math.cos(Math.PI * (p.f - 10) * t)), color: 'ink', dash: true, width: 1.5 },
                ],
                readout: (p) => r`$f_1 = 10$ Hz, $f_2 = ${fix(p.f, 1)}$ Hz: frecuencia de batido $|f_1 - f_2| = ${fix(p.f - 10, 1)}$ Hz`,
                goal: (p) => p.f === 12,
                hint: "El número de oleajes por segundo es la diferencia de frecuencia.",
                solution: { f: 12 },
              },
              explain: r`$f_2 = 12$ Hz: la envolvente discontinua $2\left|\cos(2\pi t)\right|$ alcanza su máximo dos veces por segundo. Cuando $f_2 = 10$ los ritmos desaparecen, que es exactamente como afinan los músicos: se ajustan hasta que desaparece la oscilación.`,
            },
            {
              type: 'numeric',
              title: "Afinar una guitarra",
              prompt: r`Una cuerda de guitarra tocada con un diapasón de 440 Hz produce 3 latidos por segundo. Apretar ligeramente la cuerda (lo que eleva su tono) hace que los ritmos sean más rápidos. ¿Cuál era la frecuencia de la cuerda?`,
              unit: 'Hz',
              answer: 443,
              wrong: [{ v: 437, why: "Si fuera 437 Hz, aumentar el tono lo acercaría a 440 y los tiempos se ralentizarían." }, { v: 3, why: "Esa es la frecuencia del ritmo, la diferencia entre los dos." }],
              explain: r`La cadena es de 440 y 3 Hz. Elevo su lanzamiento hizo los latidos más rápidos, por lo que se movió **a esleidad** de 440: ya estaba por encima, en 443 Hz.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una suma de senos",
              prompt: r`Utiliza suma a producto para evaluar $\sin 75° + \sin 15°$. (4 decimales.)`,
              answer: 2 * Math.sin(45 * D) * Math.cos(30 * D),
              tol: 0.0002,
              wrong: [{ v: 1, why: r`$\sin 75° + \sin 15° = 2\sin 45°\cos 30°$, no $\sin 90°$.` }],
              explain: r`$2\sin\frac{90°}{2}\cos\frac{60°}{2} = 2 \cdot \frac{\sqrt2}{2} \cdot \frac{\sqrt3}{2} = \frac{\sqrt6}{2} \approx 1.2247$.`,
            },
          ],
          recap: [
            r`$2\cos A\cos B = \cos(A - B) + \cos(A + B)$; $\;2\sin A\sin B = \cos(A - B) - \cos(A + B)$.`,
            r`$\sin P + \sin Q = 2\sin\frac{P + Q}{2}\cos\frac{P - Q}{2}$.`,
            "Dos frecuencias cercanas baten en su frecuencia diferente.",
          ],
        },
        {
          id: 'proofs',
          title: "Demostrar identidades",
          summary: "Estrategia y pruebas de afirmaciones.",
          icon: 'check',
          steps: [
            {
              type: 'explain',
              title: "Cómo probar una identidad",
              body: r`Se debe mantener una identidad para **cada** valor de $x$. Para probar uno:
- Empieza por el **lado más complicado** y transfórmalo, paso a paso, en el otro.
- Reescribe todo en términos de $\sin$ y $\cos$.
- Busca $\sin^2 + \cos^2$, ángulos dobles y cosas que factoricen o cancelen.

No trabajes en ambos lados a la vez como si resolvieras una ecuación: eso puede "probar" afirmaciones falsas. Para **refutar** una afirmación, un contraejemplo es suficiente.`,
            },
            {
              type: 'order',
              title: "Construye la prueba",
              prompt: r`Pon en orden los pasos de una prueba de que $\dfrac{1 - \cos 2x}{\sin 2x} = \tan x$.`,
              items: [
                r`Empezar desde el lado izquierdo: $\dfrac{1 - \cos 2x}{\sin 2x}$`,
                r`Utiliza $\cos 2x = 1 - 2\sin^2 x$: $\;= \dfrac{2\sin^2 x}{\sin 2x}$`,
                r`Utiliza $\sin 2x = 2\sin x\cos x$: $\;= \dfrac{2\sin^2 x}{2\sin x\cos x}$`,
                r`Cancelar $2\sin x$: $\;= \dfrac{\sin x}{\cos x} = \tan x$`,
              ],
              explain: r`Cada paso reemplaza una expresión por una igual, por lo que la cadena prueba la identidad (dondequiera que ambos lados estén definidos). Elegir la versión $1 - 2\sin^2 x$ fue la clave: hace que el 1 se cancele.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Prueba graficando",
              body: r`Una prueba rápida antes de demostrar: grafica ambos lados. Si una identidad es verdadera, las gráficas coinciden en todas partes. Cambia entre tres afirmaciones.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2 * Math.PI, ymin: -3.2, ymax: 3.2, grid: Math.PI / 2, gridY: 1, height: 260, axes: { xlabel: 'x', ylabel: 'y', ...piTicks },
                params: { c: { min: 1, max: 3, step: 1, value: 1, label: "reclamar", color: 'teal' } },
                curves: [{ f: (x, p) => CLAIMS[p.c - 1].l(x), color: 'blue', width: 4 }, { f: (x, p) => CLAIMS[p.c - 1].r(x), color: 'coral', dash: true, width: 3 }],
                readout: (p) => r`Reclamar ${p.c}: $\blue{${CLAIMS[p.c - 1].tex.replace(' = ', '} = \\coral{')}}$`,
              },
              after: r`Las reivindicaciones 1 y 3 se superponen perfectamente. La afirmación 2 claramente falla. Un gráfico no puede **probar** una identidad (dos curvas pueden diferir en algún lugar que no se puede ver), pero es una excelente manera de detectar errores.`,
            },
            {
              type: 'mcq',
              title: "Un contraejemplo",
              prompt: r`¿Qué valor de $x$ refuta $\sin 3x = 3\sin x$?`,
              cols: 2,
              choices: [
                { t: r`$x = 90°$`, ok: true },
                { t: r`$x = 0°$`, why: r`Ambos lados son 0 allí, por lo que no refuta nada.` },
                { t: r`$x = 180°$`, why: r`$\sin 540° = 0 = 3\sin 180°$: aquí están de acuerdo.` },
                { t: r`$x = 360°$`, why: "Ambos lados son 0." },
              ],
              explain: r`En $x = 90°$: $\sin 270° = -1$, pero $3\sin 90° = 3$. Un fracaso es suficiente. Estar de acuerdo en algunos puntos no prueba nada, como lo demuestran las otras opciones.`,
            },
            {
              type: 'mcq',
              title: "¿Qué es una identidad?",
              prompt: r`¿Cuál de estas opciones es cierta para cada $x$?`,
              choices: [
                { t: r`$(\sin x + \cos x)^2 = 1 + \sin 2x$`, ok: true },
                { t: r`$\cos(-x) = -\cos x$`, why: r`El coseno es **par**: $\cos(-x) = \cos x$. El seno es el impar.` },
                { t: r`$\tan x \cos x = \cos x$`, why: r`$\tan x\cos x = \sin x$.` },
              ],
              explain: r`$(\sin x + \cos x)^2 = \sin^2 x + 2\sin x\cos x + \cos^2 x = 1 + \sin 2x$, usando la identidad pitagórica y la fórmula del doble ángulo juntas.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Factorizar primero",
              prompt: r`Factoriza $\cos^4 x - \sin^4 x$ como una diferencia de cuadrados para simplificarlo, luego evalúalo en $x = 15°$. (4 decimales.)`,
              answer: Math.cos(30 * D),
              tol: 0.0002,
              wrong: [{ v: 0.5, why: r`Se simplifica a $\cos 2x$ y $2x = 30°$ aquí.` }],
              explain: r`$\cos^4 x - \sin^4 x = (\cos^2 x - \sin^2 x)(\cos^2 x + \sin^2 x) = \cos 2x \cdot 1$. En $x = 15°$ eso es $\cos 30° = \frac{\sqrt3}{2} \approx 0.8660$. Esto prueba la afirmación 1 de los gráficos.`,
            },
          ],
          recap: [
            "Transforma un lado en el otro; reescribir en pecado y cos.",
            "Los gráficos y los valores de las pruebas detectan afirmaciones falsas; un contraejemplo lo desmiente.",
            "La factorización, Pitágoras y los ángulos dobles hacen la mayor parte del trabajo.",
          ],
        },
        {
          id: 'equations',
          title: "Resolver ecuaciones trigonométricas",
          summary: "Encontrar cada solución",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "Más de una respuesta",
              body: r`Debido a que el seno y el coseno se repiten, una ecuación trigonométrica generalmente tiene **muchas** soluciones. Para $\sin x = \tfrac12$ en $[0, 2\pi)$:
- la calculadora da $x = \tfrac{\pi}{6}$ (es decir, 30°);
- por simetría, $\sin(\pi - x) = \sin x$, por lo que $x = \tfrac{5\pi}{6}$ (150°) también funciona.

Luego agregue cualquier múltiplo de $2\pi$ para obtener todos los demás.`,
            },
            {
              type: 'numeric',
              title: "Contar las soluciones",
              prompt: r`¿Cuántas soluciones tiene $\sin x = \tfrac12$ para $0 \le x < 4\pi$?`,
              answer: 4,
              wrong: [{ v: 2, why: r`Eso es en un período, $[0, 2\pi)$. El intervalo $[0, 4\pi)$ cubre dos períodos.` }, { v: 1, why: r`No olvides $\pi - \frac{\pi}{6}$ y el segundo período.` }],
              explain: r`Dos por periodo: $\tfrac{\pi}{6}, \tfrac{5\pi}{6}, \tfrac{13\pi}{6}, \tfrac{17\pi}{6}$. Son **4** soluciones.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Encontrar otra solución",
              prompt: r`Resuelve $\sin x = -\frac12$. Su calculadora da $-30°$, que no está en $[0°, 360°)$. Arrastra a lo largo de la curva para encontrar la solución entre 180° y 270°.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 360, ymin: -1.3, ymax: 1.3, grid: 30, gridY: 0.5, height: 260, axes: { xlabel: 'x', ylabel: 'y', ...degTicks },
                params: { x: { min: 0, max: 360, step: 1, value: 100, slider: false } },
                curves: [{ f: (x) => Math.sin(x * D), color: 'blue', width: 3 }, { f: () => -0.5, color: 'coral', dash: true, width: 2 }],
                points: [{ x: (p) => p.x, y: (p) => Math.sin(p.x * D), drag: { x: 'x' }, color: 'violet' }],
                readout: (p) => r`$\sin ${p.x}° = ${f3(Math.sin(p.x * D))}$`,
                goal: (p) => p.x === 210,
                hint: r`Son 30° después de 180°, por simetría.`,
                solution: { x: 210 },
              },
              explain: r`$x = 210°$, que es $180° + 30°$. La línea discontinua cruza la curva dos veces por ciclo: el otro cruce es en $360° - 30° = 330°$.`,
            },
            {
              type: 'numeric',
              title: "Usa una identidad",
              prompt: r`Resuelva $\sin 2x = \sin x$ para $0 < x < \pi$. (Pista: $\sin 2x = 2\sin x\cos x$.) Da la solución en grados.`,
              unit: '°',
              answer: 60,
              wrong: [{ v: 0, why: r`$x = 0$ resuelve $\sin x = 0$, pero el intervalo lo excluye.` }, { v: 30, why: r`Verificar: $\sin 60° \ne \sin 30°$. Resuelve $\cos x = \frac12$.` }, { v: 90, why: r`$\sin 180° = 0$ pero $\sin 90° = 1$, por lo que 90° no funciona.` }],
              explain: r`$2\sin x\cos x = \sin x$ da $\sin x(2\cos x - 1) = 0$. En $0 < x < \pi$, $\sin x \ne 0$, entonces $\cos x = \tfrac12$ y $x = 60°$. Verificar: $\sin 120° = \sin 60°$ ✓. (No divida ciegamente por $\sin x$: la factorización realiza un seguimiento de cada solución).`,
            },
            {
              type: 'numeric',
              title: "Dando vueltas de nuevo",
              prompt: r`Las soluciones de $\sin x = \frac12$ son $x = 30° + 360°k$ y $x = 150° + 360°k$. ¿Cuál es la solución más pequeña mayor que $360°$?`,
              unit: '°',
              answer: 390,
              explain: r`$30° + 360° = 390°$ (el siguiente es $510°$). Las ecuaciones trigonométricas tienen infinitas soluciones, aquí dos por vuelta completa, porque se repite el seno.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una cuadrática disfrazada",
              prompt: r`¿Cuántas soluciones tiene $2\sin^2 x - \sin x - 1 = 0$ para $0° \le x < 360°$?`,
              answer: 3,
              wrong: [{ v: 2, why: r`Factor: $(2\sin x + 1)(\sin x - 1) = 0$. Un factor da dos ángulos, el otro da uno.` }, { v: 4, why: r`$\sin x = 1$ sólo ocurre una vez por ciclo, a 90°.` }],
              hint: r`Dejemos $s = \sin x$ y resuelva $2s^2 - s - 1 = 0$.`,
              explain: r`$(2s + 1)(s - 1) = 0$, entonces $\sin x = 1$ (solo $x = 90°$) o $\sin x = -\frac12$ ($x = 210°, 330°$). Tres soluciones en total. Tratar a $\sin x$ como una única incógnita convierte muchas ecuaciones trigonométricas en álgebra ordinaria.`,
            },
          ],
          recap: [
            r`Las ecuaciones trigonométricas tienen muchas soluciones. Utilice simetría: $\sin(\pi - x) = \sin x$.`,
            r`Añade múltiplos de $2\pi$ para cada solución.`,
            "Factoriza en lugar de dividir, para que no se pierdan soluciones.",
          ],
        },
      ],
    },
  ],
};
