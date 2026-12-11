import { fix } from '../lib/svg.js';

const r = String.raw;
// live readouts keep a fixed 2 decimals, so they never change length (DESIGN.md, Live numbers)
const f2 = (v) => fix(v, 2);
const XY = { xlabel: 'x', ylabel: 'y' };
const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));

const SERIES = [
  { name: 'eˣ', tex: 'e^x', f: Math.exp, T: (x, N) => { let s = 0; for (let k = 0; k < N; k++) s += x ** k / fact(k); return s; }, term: (N) => (N === 1 ? '1' : `\\dfrac{x^{${N - 1}}}{${N - 1}!}`) },
  { name: "pecado x", tex: '\\sin x', f: Math.sin, T: (x, N) => { let s = 0; for (let k = 0; k < N; k++) s += ((-1) ** k * x ** (2 * k + 1)) / fact(2 * k + 1); return s; }, term: (N) => `\\dfrac{x^{${2 * N - 1}}}{${2 * N - 1}!}` },
  { name: "porque x", tex: '\\cos x', f: Math.cos, T: (x, N) => { let s = 0; for (let k = 0; k < N; k++) s += ((-1) ** k * x ** (2 * k)) / fact(2 * k); return s; }, term: (N) => (N === 1 ? '1' : `\\dfrac{x^{${2 * N - 2}}}{${2 * N - 2}!}`) },
  { name: "en(1 + x)", tex: '\\ln(1 + x)', f: (x) => (x > -1 ? Math.log(1 + x) : NaN), T: (x, N) => { let s = 0; for (let k = 1; k <= N; k++) s += ((-1) ** (k + 1) * x ** k) / k; return s; }, term: (N) => `\\dfrac{x^{${N}}}{${N}}` },
];

// degree-3 Taylor polynomial of sin around a
const sinT3 = (x, a) => Math.sin(a) + Math.cos(a) * (x - a) - (Math.sin(a) * (x - a) ** 2) / 2 - (Math.cos(a) * (x - a) ** 3) / 6;
// exact pendulum period ÷ small-angle period, via the arithmetic–geometric mean
const agm = (a, b) => { for (let i = 0; i < 30; i++) [a, b] = [(a + b) / 2, Math.sqrt(a * b)]; return a; };
const periodRatio = (deg) => 1 / agm(1, Math.cos((deg * Math.PI) / 360));

const EULER_THETAS = [Math.PI, 1, 2.5];
const eulerState = (t) => { const k = Math.floor(t / 9) % 3, n = Math.min(14, Math.floor(Math.max(0, (t % 9) - 0.5) / 0.45)); return { th: EULER_THETAS[k], n }; };

export default {
  id: 'taylor',
  subject: 'math',
  title: "Series de Taylor",
  level: "Avanzado",
  cover: 'taylor',
  tagline: "Aproximar cualquier función suave con polinomios y la física oculta en los primeros términos.",
  description: r`¿Cómo encuentra una calculadora $\sin(0.3)$? Aprenda a aproximar curvas con líneas, luego parábolas y luego polinomios de cualquier grado. Construye las famosas series para $e^x$, $\sin x$ y $\cos x$, elija el mejor centro, vea dónde fallan las aproximaciones, mida sus errores y utilícelos para descubrir $E = mc^2 + \tfrac12 mv^2$ y la fórmula de Euler.`,
  prereq: "Cálculo: derivadas",
  chapters: [
    {
      title: "Aproximación de curvas",
      summary: "Rectas, luego parábolas y luego más.",
      lessons: [
        {
          id: 'linear',
          title: "Aproximaciones de líneas tangentes",
          summary: "Acércate hasta que quede recto",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Cerca del punto",
              body: r`Cerca de cualquier punto, una curva suave parece casi recta, por lo que su **línea tangente** es una buena aproximación allí:
$$f(x) \approx f(a) + f'(a)(x - a)$$
Aquí $f(x) = \sqrt{x}$. Arrastra el punto para mover $a$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.5, xmax: 9, ymin: -0.5, ymax: 3.6, grid: 1, axes: XY, maxWidth: 600,
                params: { a: { min: 0.5, max: 8, step: 0.25, value: 4, slider: false } },
                curves: [
                  { f: (x) => (x >= 0 ? Math.sqrt(x) : NaN), color: 'blue' },
                  { f: (x, p) => Math.sqrt(p.a) + (x - p.a) / (2 * Math.sqrt(p.a)), color: 'coral', dash: true },
                ],
                points: [{ x: (p) => p.a, y: (p) => Math.sqrt(p.a), drag: { x: 'a' }, color: 'coral' }],
                readout: (p) => r`en $a = ${f2(p.a)}$: $\;\sqrt{x} \approx ${f2(Math.sqrt(p.a))} + \dfrac{x - ${f2(p.a)}}{${f2(2 * Math.sqrt(p.a))}}$`,
              },
              after: r`Cerca de $a$ la línea discontinua y la curva casi coinciden. Más lejos se separan porque la línea no se puede doblar.`,
            },
            {
              type: 'numeric',
              title: "Estimar una raíz",
              prompt: r`Utiliza la recta tangente a $\sqrt{x}$ en $a = 4$ para estimar $\sqrt{4.4}$. (Recuerda $\tfrac{d}{dx}\sqrt{x} = \tfrac{1}{2\sqrt{x}}$.)`,
              hint: r`En $a = 4$: $f(4) = 2$ y la pendiente es $\frac{1}{2\sqrt4} = \frac14$. Entonces $\sqrt{4.4} \approx 2 + \frac14 \times 0.4$.`,
              answer: 2.1,
              tol: 0.002,
              wrong: [{ v: 2.2, why: r`La pendiente en 4 es $\frac{1}{2\sqrt4} = \frac14$, así que suma $0.4 \times \frac14 = 0.1$.` }, { v: 2.098, tol: 0.001, why: "Ese es el verdadero valor. La recta tangente da una estimación ligeramente mayor y más simple." }],
              explain: r`$\sqrt{4.4} \approx 2 + \tfrac14(0.4) = 2.1$. El valor verdadero es $2.0976\ldots$, por lo que el error es sólo de aproximadamente 0,002.`,
            },
            {
              type: 'numeric',
              title: "Interés compuesto en tu cabeza",
              prompt: r`Cerca de $x = 0$, $(1 + x)^n \approx 1 + nx$. Utilice esto para estimar $1.01^{10}$.`,
              answer: 1.1,
              tol: 0.001,
              wrong: [{ v: 1.1046, tol: 0.0005, why: "Ese es el valor exacto. La aproximación lineal da un número más redondo." }, { v: 1.01, tol: 0.001, why: r`Multiplica $x = 0.01$ por $n = 10$: $1 + 10 \times 0.01$.` }],
              explain: r`$1 + 10 \times 0.01 = 1.1$. El valor verdadero es $1.1046$: la aproximación ignora el pequeño "interés sobre interés", que es lo que sumarían los siguientes términos de la serie.`,
            },
            {
              type: 'numeric',
              title: "Una raíz cúbica",
              prompt: r`Utiliza la recta tangente a $\sqrt[3]{x}$ en $a = 8$ para estimar $\sqrt[3]{8.12}$. (Recuerda $\tfrac{d}{dx}x^{1/3} = \tfrac13 x^{-2/3}$.) (3 decimales).`,
              hint: r`En $a = 8$: $f(8) = 2$ y la pendiente es $\frac13 \cdot 8^{-2/3} = \frac{1}{12}$. Entonces $\sqrt[3]{8.12} \approx 2 + \frac{1}{12} \times 0.12$.`,
              answer: 2.01,
              tol: 0.0005,
              wrong: [{ v: 2.04, tol: 0.0005, why: r`La pendiente en 8 es $\frac13 \times 8^{-2/3} = \frac13 \times \frac14 = \frac{1}{12}$, no $\frac13$.` }],
              explain: r`La pendiente en 8 es $\frac{1}{3 \times 4} = \frac{1}{12}$, entonces $\sqrt[3]{8.12} \approx 2 + \frac{0.12}{12} = 2.01$. El valor verdadero es $2.00995\ldots$: un error de sólo aproximadamente 0,00005.`,
            },
            {
              type: 'numeric',
              title: "Dividiendo sin dividir",
              prompt: r`La regla $(1 + x)^n \approx 1 + nx$ también funciona para $n = -1$: $\frac{1}{1 + x} \approx 1 - x$. Úselo para estimar $\frac{1}{1.04}$.`,
              answer: 0.96,
              tol: 0.0005,
              wrong: [{ v: 1.04, tol: 0.0005, why: r`Con $n = -1$, la corrección es $-x$: restar 0,04.` }],
              explain: r`$1 - 0.04 = 0.96$. El valor verdadero es $0.9615\ldots$; el próximo período, $+x^2 = 0.0016$, cierra la mayor parte de la brecha. Un aumento de precio del 4% seguido de una caída del 4% no te recupera, por la misma razón.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Pequeños ángulos",
              prompt: r`¿Cuál es la aproximación de la recta tangente de $\sin x$ en $a = 0$?`,
              cols: 2,
              choices: [
                { t: r`$\sin x \approx x$`, ok: true },
                { t: r`$\sin x \approx 1$`, why: r`$\sin 0 = 0$, no 1. Y la pendiente es $\cos 0 = 1$.` },
                { t: r`$\sin x \approx 0$`, why: r`Eso ignora la pendiente, $\cos 0 = 1$.` },
                { t: r`$\sin x \approx 1 - x$`, why: r`$\sin 0 = 0$ y la pendiente es $+1$.` },
              ],
              explain: r`$\sin 0 = 0$ y $\sin'(0) = \cos 0 = 1$, entonces $\sin x \approx x$ para $x$ pequeño (en radianes). Los físicos usan esto constantemente: así es como se deriva la fórmula del péndulo $T = 2\pi\sqrt{L/g}$, razón por la cual esa fórmula solo es precisa para pequeñas oscilaciones.`,
            },
          ],
          recap: [
            r`Aproximación de recta tangente: $f(x) \approx f(a) + f'(a)(x - a)$.`,
            "Funciona bien cerca de a y empeora más lejos.",
            r`Para $x$ pequeño en radianes, $\sin x \approx x$.`,
          ],
        },
        {
          id: 'matching',
          title: "Igualar las derivadas",
          summary: "La receta de Taylor",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Agrega algo de curvatura",
              body: r`Una línea coincide con el **valor** y la **pendiente** de la función en $a$. Para hacerlo mejor, también haga coincidir la **curvatura** (la segunda derivada) usando una parábola. Luego la tercera derivada con una cúbica, y así sucesivamente.

Para un polinomio $p(x) = c_0 + c_1 x + c_2 x^2 + c_3 x^3 + \dots$ alrededor de $0$, diferenciar los tiempos de $n$ y establecer $x = 0$ deja solo $n!\,c_n$. Entonces, para hacer coincidir $f$:
$$c_n = \frac{f^{(n)}(0)}{n!}$$
Esto da la **serie de Taylor** (alrededor de 0, también llamada serie de Maclaurin):
$$f(x) = f(0) + f'(0)x + \frac{f''(0)}{2!}x^2 + \frac{f'''(0)}{3!}x^3 + \dots$$`,
            },
            {
              type: 'numeric',
              title: "Parábola del coseno",
              prompt: r`Para $f(x) = \cos x$: $f(0) = 1$, $f'(0) = 0$ y $f''(0) = -1$. La aproximación cuadrática es $1 + c_2 x^2$. ¿Qué es $c_2$?`,
              hint: r`De la diapositiva anterior: $c_n = \frac{f^{(n)}(0)}{n!}$. Entonces $c_2 = \frac{f''(0)}{2}$.`,
              lhs: r`$c_2 =$`,
              answer: -0.5,
              wrong: [{ v: -1, why: r`Dividir por $2! = 2$: $c_2 = \frac{f''(0)}{2!}$.` }, { v: 0.5, why: r`$f''(0) = -1$, entonces $c_2 = -\frac12$.` }],
              explain: r`$c_2 = \dfrac{-1}{2!} = -\tfrac12$, por lo que $\cos x \approx 1 - \dfrac{x^2}{2}$ está cerca de 0.`,
            },
            {
              type: 'numeric',
              title: "Úselo",
              prompt: r`Utiliza $\cos x \approx 1 - \dfrac{x^2}{2}$ para estimar $\cos(0.2)$. (4 decimales.)`,
              answer: 0.98,
              tol: 0.00005,
              wrong: [{ v: 0.9801, tol: 0.00005, why: "Ese es el verdadero valor (a 4 lugares). La aproximación cuadrática da exactamente 1 − 0,04/2." }, { v: 0.9, why: r`$x^2 = 0.04$, así que resta $0.02$.` }, { v: 0.96, why: r`Divide $x^2$ por 2: $1 - \frac{0.04}{2}$.` }],
              explain: r`$1 - \dfrac{0.2^2}{2} = 1 - 0.02 = 0.98$. El verdadero valor es $0.980067\ldots$: un error inferior a 0,0001 en un cálculo minúsculo.`,
            },
            {
              type: 'interactive',
              title: "Coincidir con la curva",
              body: r`Encuentra la parábola $y = a + bx + cx^2$ que abraza mejor a $y = e^x$ en $x = 0$: mismo valor, misma pendiente y misma curva allí. (Para $e^x$, el valor, la pendiente y la segunda derivada en 0 son todos 1).`,
              widget: {
                kind: 'graph', xmin: -2, xmax: 2, ymin: -0.5, ymax: 5, grid: 1, height: 300, axes: XY,
                params: {
                  a: { min: 0, max: 2, step: 0.5, value: 0.5, label: 'a', color: 'blue' },
                  b: { min: -1, max: 2, step: 0.5, value: 0, label: 'b', color: 'violet' },
                  c: { min: -1, max: 1.5, step: 0.25, value: 0, label: 'c', color: 'coral' },
                },
                curves: [{ f: (x) => Math.exp(x), color: 'ink', width: 3 }, { f: (x, p) => p.a + p.b * x + p.c * x * x, color: 'coral', width: 2.5 }],
                readout: (p) => r`En $x = 0$: valor $${fix(p.a, 1)}$, pendiente $${fix(p.b, 1)}$, segunda derivada $${fix(2 * p.c, 1)}$`,
                goal: (p) => p.a === 1 && p.b === 1 && p.c === 0.5,
                hint: r`La segunda derivada de $cx^2$ es $2c$, así que haga coincidir $2c = 1$.`,
                solution: { a: 1, b: 1, c: 0.5 },
              },
              explain: r`$a = 1$, $b = 1$, $c = \frac12$: la parábola $1 + x + \frac{x^2}{2}$. El coeficiente de $x^2$ es **la mitad** de la segunda derivada, porque al diferenciar $x^2$ dos veces se obtiene 2. En general, el coeficiente de $x^n$ es $\frac{f^{(n)}(a)}{n!}$.`,
            },
            {
              type: 'numeric',
              title: "Una cuadrática para eˣ",
              prompt: r`El polinomio de Taylor $1 + x + \frac{x^2}{2}$ se aproxima a $e^x$ cerca de 0. ¿Qué da en $x = 0.5$? (3 decimales).`,
              answer: 1.625,
              tol: 0.001,
              explain: r`$1 + 0.5 + 0.125 = 1.625$, frente a $e^{0.5} \approx 1.6487$. Agregar $\frac{x^3}{6} \approx 0.021$ llega a 0.003.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El coeficiente x³",
              prompt: r`Para $f(x) = \sin x$, $f'''(0) = -1$. ¿Cuál es el coeficiente de $x^3$ en su serie de Taylor? (Dé una fracción o un decimal).`,
              hint: r`$c_3 = \frac{f'''(0)}{3!}$ y $3! = 6$.`,
              answer: -1 / 6,
              tol: 0.002,
              wrong: [{ v: -1 / 3, tol: 0.002, why: r`Divide por $3! = 6$, no por 3.` }, { v: 1 / 6, tol: 0.002, why: r`$f'''(0) = -1$, por lo que el coeficiente es negativo.` }, { v: -1, why: r`Dividir por $3! = 6$.` }],
              explain: r`$c_3 = \dfrac{f'''(0)}{3!} = -\dfrac16$. Entonces $\sin x \approx x - \dfrac{x^3}{6}$, mucho mejor que $\sin x \approx x$ solo.`,
            },
          ],
          recap: [
            "Haga coincidir el valor, la pendiente, la curvatura y las derivadas superiores en un punto.",
            r`Coeficientes de Taylor: $c_n = f^{(n)}(0)/n!$.`,
            r`$\cos x \approx 1 - \tfrac{x^2}{2}$ y $\sin x \approx x - \tfrac{x^3}{6}$ cerca de 0.`,
          ],
        },
        {
          id: 'famous',
          title: "La famosa serie",
          summary: "eˣ, sen x y cos x",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Tres clásicos",
              body: r`Aplica la receta a las funciones más importantes:
$$e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \frac{x^4}{4!} + \dots$$
$$\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!} + \dots$$
$$\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \frac{x^6}{6!} + \dots$$
Cada derivada de $e^x$ es $e^x$, que es igual a 1 en 0, por lo que cada coeficiente es $\tfrac{1}{n!}$. Los derivados de $\sin$ y $\cos$ pasan por $\sin, \cos, -\sin, -\cos$, razón por la cual los signos se alternan y faltan todos los demás poderes.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Agregar términos",
              body: r`Elige una función y agregue términos. Observa cómo el polinomio (coral) se envuelve alrededor de la función (azul).`,
              widget: {
                kind: 'graph', xmin: -7, xmax: 7, ymin: -3, ymax: 3.5, grid: 1, axes: XY, height: 340,
                params: {
                  i: { min: 0, max: 3, step: 1, value: 1, label: "función", color: 'blue', format: (v) => SERIES[v].name },
                  N: { min: 1, max: 12, step: 1, value: 2, label: "términos", color: 'coral', format: (v) => `${v}` },
                },
                curves: [
                  { f: (x, p) => SERIES[p.i].f(x), color: 'blue', width: 4 },
                  { f: (x, p) => SERIES[p.i].T(x, p.N), color: 'coral', width: 3 },
                ],
                readout: (p) => r`$${SERIES[p.i].tex} \approx$ el primer término ${p.N}${p.N > 1 ? 's' : ''}, que termina en $${SERIES[p.i].term(p.N)}$`,
              },
              after: r`Para $e^x$, $\sin x$ y $\cos x$, agregar términos hace que la aproximación sea buena en un rango cada vez más amplio. Con suficientes términos, estas series funcionan para **todos** $x$. Pero pruebe con $\ln(1 + x)$: más allá de $x = 1$ los polinomios se agitan enormemente, sin importar cuántos términos agregue. Más sobre eso a continuación.`,
            },
            {
              type: 'numeric',
              title: "Computación e",
              prompt: r`Añade los primeros cinco términos de la serie para $e^x$ en $x = 1$: $1 + 1 + \tfrac12 + \tfrac16 + \tfrac1{24}$. (4 decimales.)`,
              answer: 1 + 1 + 0.5 + 1 / 6 + 1 / 24,
              tol: 0.0001,
              wrong: [{ v: 2.7183, tol: 0.0001, why: "Eso es e mismo. Cinco términos dan un número ligeramente menor." }, { v: 2.6667, tol: 0.0002, why: "Son cuatro términos. Agrega 1/24 también." }],
              explain: r`$1 + 1 + 0.5 + 0.1667 + 0.0417 \approx 2.7083$, ya a 0,01 de $e = 2.71828\ldots$ Los factoriales crecen tan rápido que cada nuevo término es pequeño: diez términos dan $e$ a 7 dígitos.`,
            },
            {
              type: 'numeric',
              title: "Un seno a mano",
              prompt: r`Utilizando los dos primeros términos, $\sin x \approx x - \frac{x^3}{6}$, estime $\sin(0.1)$. (6 decimales).`,
              answer: 0.1 - 0.001 / 6,
              tol: 0.0000006,
              wrong: [{ v: 0.1, tol: 0.0000006, why: r`Ese es sólo el primer trimestre. Resta $\frac{0.1^3}{6}$.` }, { v: 0.1 - 0.001 / 3, tol: 0.000001, why: r`Es $3! = 6$ en el denominador, no 3.` }],
              explain: r`$0.1 - \frac{0.001}{6} = 0.0998333\ldots$, dentro de $10^{-7}$ del valor verdadero $0.0998334\ldots$ El siguiente término, $\frac{x^5}{120} \approx 8 \times 10^{-8}$, es pequeño. Así es aproximadamente como las calculadoras calculan los senos: primero reduce el ángulo y luego suma algunos términos.`,
            },
            {
              type: 'numeric',
              title: "Un logaritmo a mano",
              prompt: r`Utilizando $\ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots$, estime $\ln 1.1$ con tres términos. (4 decimales.)`,
              answer: 0.1 - 0.005 + 0.001 / 3,
              tol: 0.0001,
              explain: r`$0.1 - 0.005 + 0.000333 \approx 0.0953$, haciendo coincidir $\ln 1.1 = 0.09531$ en cuatro lugares. Para el $x$ pequeño, la serie converge rápidamente.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Pares e impares",
              prompt: r`La serie para $\sin x$ solo tiene potencias impares de $x$, y la serie para $\cos x$ solo tiene potencias pares. ¿Por qué?`,
              choices: [
                { t: r`$\sin(-x) = -\sin x$ (función impar) y $\cos(-x) = \cos x$ (función par)`, ok: true },
                { t: "Coincidencia", why: "Es forzado: las potencias impares cambian de signo cuando x lo hace, las potencias pares no, coincidiendo con la simetría de cada función." },
                { t: "Porque π es irracional", why: "Proviene de la simetría: sin es una función impar y cos es par." },
              ],
              explain: r`Reemplazar $x$ por $-x$ invierte el signo de los poderes impares y deja los poderes pares en paz. Dado que $\sin$ es impar, su serie sólo puede contener potencias impares; $\cos$ es par, por lo que solo tiene potencias pares. $e^x$, al no tener simetría, los necesita todos y, de hecho, los términos impares de $e^x$ forman $\sinh x$ y sus términos pares $\cosh x$.`,
            },
          ],
          recap: [
            r`$e^x = \sum \frac{x^n}{n!}$.`,
            r`$\sin x$ y $\cos x$ utilizan potencias pares e impares alternas.`,
            "Estas tres series funcionan para cada x. Los factoriales hacen que los términos se reduzcan rápidamente.",
          ],
        },
      ],
    },
    {
      title: "Usando series",
      summary: "Límites y recompensas.",
      lessons: [
        {
          id: 'convergence',
          title: "Donde funcionan las series",
          summary: "Radio de convergencia",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "Una serie familiar",
              body: r`La serie geométrica del curso Secuencias y Series también es una serie de Taylor:
$$\frac{1}{1 - x} = 1 + x + x^2 + x^3 + \dots$$
**Converge** (suma un número finito) solo cuando $|x| < 1$. En $x = 2$, el lado derecho es $1 + 2 + 4 + 8 + \dots$, que crece sin límites, aunque $\tfrac{1}{1 - 2} = -1$ es perfectamente finito.

Cada serie tiene un **radio de convergencia** $R$: funciona para $|x - a| < R$ y falla más allá.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Sumas parciales que explotan",
              body: r`La serie $1 - x^2 + x^4 - x^6 + \cdots$ es la serie Taylor de $\frac{1}{1 + x^2}$ (negra). Añade más términos y observe lo que sucede dentro y fuera de $|x| < 1$.`,
              widget: {
                kind: 'graph', xmin: -1.6, xmax: 1.6, ymin: -1, ymax: 2, grid: false, height: 280, axes: { ...XY, xticks: 0.5, yticks: 1 },
                params: { N: { min: 1, max: 30, step: 1, value: 4, label: "términos", color: 'coral' } },
                curves: [
                  { f: (x) => 1 / (1 + x * x), color: 'ink', width: 3 },
                  { f: (x, p) => { let s = 0; for (let k = 0; k < p.N; k++) s += (-1) ** k * x ** (2 * k); return s; }, color: 'coral', width: 2.5, n: 400 },
                ],
                extra: ({ plot, s }) => [-1, 1].map((x) => s('line', { x1: plot.X(x), x2: plot.X(x), y1: plot.Y(-1), y2: plot.Y(2), stroke: 'var(--ink-3)', 'stroke-dasharray': '4 4', 'stroke-width': 1.5 })),
                readout: (p) => `Términos ${p.N}`,
              },
              after: r`Dentro de $|x| < 1$ las sumas parciales se acercan a la curva. En el exterior, oscilan cada vez más salvajemente con cada término, aunque allí la función en sí es perfectamente fluida.`,
            },
            {
              type: 'numeric',
              title: "Dentro del radio",
              prompt: r`¿Qué suma $1 + x + x^2 + x^3 + \cdots$ cuando $x = 0.5$?`,
              answer: 2,
              wrong: [{ v: 1.5, why: r`$\frac{1}{1 - 0.5} = 2$. Los términos son $1 + 0.5 + 0.25 + \cdots$.` }],
              explain: r`$\frac{1}{1 - 0.5} = 2$: dentro del radio de convergencia, la serie realmente es igual a la función.`,
            },
            {
              type: 'mcq',
              title: "¿Cuál es el obstáculo?",
              prompt: r`La serie para $\dfrac{1}{1 - x}$ alrededor de 0 deja de funcionar a la distancia 1. ¿Qué sucede con la función en $x = 1$?`,
              choices: [
                { t: "Explota: hay una asíntota vertical", ok: true },
                { t: "Nada especial", why: r`$\frac{1}{1 - x}$ tiene una división por cero en $x = 1$.` },
                { t: "es igual a cero", why: r`En $x = 1$ el denominador es cero, por lo que la función no está definida allí en absoluto.` },
              ],
              explain: r`La serie no puede pasar del punto más cercano donde la función se comporta mal. Para $\ln(1 + x)$, eso es $x = -1$ (donde $\ln 0$ no está definido), por lo que su serie alrededor de 0 también tiene radio 1, razón por la cual se volvió loco más allá de $x = 1$.`,
            },
            {
              type: 'numeric',
              title: "Otro radio",
              prompt: r`$\frac{1}{2 - x} = \frac12 \cdot \frac{1}{1 - x/2} = \frac12\left(1 + \frac x2 + \frac{x^2}{4} + \cdots\right)$. ¿Cuál es el radio de convergencia de esta serie?`,
              answer: 2,
              explain: r`La serie geométrica converge cuando $\left|\frac x2\right| < 1$, entonces $|x| < 2$. El radio es la distancia desde el centro (0) hasta el punto problemático ($x = 2$, donde la función explota).`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Un obstáculo oculto",
              prompt: r`$\dfrac{1}{1 + x^2}$ es fluido para **todos** los $x$ reales, pero su serie $1 - x^2 + x^4 - \dots$ solo converge para $|x| < 1$. ¿Por qué?`,
              choices: [
                { t: r`Explota en los números complejos $x = \pm i$, que están a una distancia de 1 a 0.`, ok: true },
                { t: "La serie se calculó mal.", why: r`Es una serie geométrica en $-x^2$, válida para $x^2 < 1$.` },
                { t: "Cada serie tiene radio 1.", why: r`$e^x$, $\sin x$ y $\cos x$ convergen para todos los $x$.` },
              ],
              explain: r`$1 + x^2 = 0$ cuando $x = \pm i$. Esos puntos se encuentran fuera de la línea real, a una distancia de 1 a 0 en el **plano complejo**, y la serie los "siente". El radio de convergencia es en realidad un **círculo** en el plano complejo, un indicio de que las series de potencias se entienden de forma más natural utilizando números complejos.`,
            },
          ],
          recap: [
            r`Una serie converge sólo dentro de su radio de convergencia.`,
            "El radio llega hasta el punto problemático más cercano, posiblemente uno complejo.",
            r`$e^x$, $\sin x$ y $\cos x$ convergen en todas partes.`,
          ],
        },
        {
          id: 'payoffs',
          title: "Serie en el trabajo",
          summary: "La relatividad y la fórmula de Euler",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Escondido dentro E = mc²",
              body: r`En relatividad, la energía de un objeto en movimiento es $E = \gamma mc^2$, donde $\gamma = \dfrac{1}{\sqrt{1 - v^2/c^2}}$.

Utiliza la serie $(1 - u)^{-1/2} \approx 1 + \tfrac12 u$ para $u$ pequeño, con $u = v^2/c^2$:
$$E \approx mc^2\left(1 + \frac{v^2}{2c^2}\right) = mc^2 + \tfrac12 mv^2$$
¡El primer término es la **energía en reposo** y el segundo es la energía cinética de Newton! La física newtoniana es la aproximación de Taylor de la relatividad de primer orden.`,
            },
            {
              type: 'numeric',
              title: "¿Qué tan bueno es?",
              prompt: r`Usando $\gamma \approx 1 + \tfrac12 \dfrac{v^2}{c^2}$, estime $\gamma$ para una nave espacial al 10% de la velocidad de la luz ($v/c = 0.1$).`,
              lhs: r`$\gamma \approx$`,
              answer: 1.005,
              tol: 0.0002,
              wrong: [{ v: 1.05, why: r`$\frac{v^2}{c^2} = 0.01$, y la mitad de eso es 0,005.` }, { v: 1.01, why: r`Recuerda el $\frac12$: $1 + \frac12(0.01)$.` }],
              explain: r`$1 + \tfrac12(0.1)^2 = 1.005$. El valor exacto es $1/\sqrt{0.99} = 1.00504\ldots$: la aproximación es excelente a velocidades cotidianas (e incluso bastante rápidas).`,
            },
            {
              type: 'explain',
              title: "Fórmula de Euler a partir de series.",
              body: r`Pon un número imaginario en la serie de $e^x$. Usando $i^2 = -1$, $i^3 = -i$ y $i^4 = 1$:
$$e^{i\theta} = 1 + i\theta - \frac{\theta^2}{2!} - i\frac{\theta^3}{3!} + \frac{\theta^4}{4!} + \dots$$
Recoge las partes reales e imaginarias:
$$e^{i\theta} = \underbrace{\left(1 - \frac{\theta^2}{2!} + \frac{\theta^4}{4!} - \dots\right)}_{\cos\theta} + i\underbrace{\left(\theta - \frac{\theta^3}{3!} + \dots\right)}_{\sin\theta}$$
Esa es la **fórmula de Euler**, $e^{i\theta} = \cos\theta + i\sin\theta$, que sale directamente de la serie.`,
            },
            { /*anim:taylor*/
              type: 'explain',
              kicker: "Explora",
              title: "La serie como paseo",
              body: r`Dibuja cada término de $e^{i\theta} = 1 + i\theta + \frac{(i\theta)^2}{2!} + \cdots$ como una flecha, de punta a punta. Multiplicar por $i$ gira una flecha un cuarto de vuelta en el sentido contrario a las agujas del reloj, por lo que cada flecha gira $90°$ desde la última, y ​​las longitudes son $1, \theta, \frac{\theta^2}{2!}, \frac{\theta^3}{3!}, \ldots$. Las flechas coralinas {coral: son términos reales y las flechas azules {blue: son términos imaginarios.`,
              widget: {
                kind: 'graph', equal: true, xmin: -4.6, xmax: 2.2, ymin: -2.6, ymax: 3.6, grid: true, axes: false, maxWidth: 420,
                animate: { param: 't', speed: 1, max: 27, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const { th, n } = eulerState(p.t), els = [];
                  els.push(s('line', { x1: plot.X(-4.6), x2: plot.X(2.2), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--axis)', 'stroke-width': 1.3 }), s('line', { x1: plot.X(0), x2: plot.X(0), y1: plot.Y(-2.6), y2: plot.Y(3.6), stroke: 'var(--axis)', 'stroke-width': 1.3 }));
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }));
                  els.push(s('circle', { cx: plot.X(Math.cos(th)), cy: plot.Y(Math.sin(th)), r: 7, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2.5 }));
                  let x = 0, y = 0, len = 1;
                  for (let k = 0; k <= n; k++) {
                    if (k > 0) len *= th / k;
                    const d = [[1, 0], [0, 1], [-1, 0], [0, -1]][k % 4], x1 = x + len * d[0], y1 = y + len * d[1];
                    const X0 = plot.X(x), Y0 = plot.Y(y), X1 = plot.X(x1), Y1 = plot.Y(y1), a = Math.atan2(Y1 - Y0, X1 - X0), hd = Math.min(9, 0.5 * Math.hypot(X1 - X0, Y1 - Y0));
                    els.push(s('path', { d: `M${X0} ${Y0}L${X1} ${Y1}M${X1 - hd * Math.cos(a - 0.45)} ${Y1 - hd * Math.sin(a - 0.45)}L${X1} ${Y1}L${X1 - hd * Math.cos(a + 0.45)} ${Y1 - hd * Math.sin(a + 0.45)}`, fill: 'none', stroke: `var(--${k % 2 ? 'blue' : 'coral'})`, 'stroke-width': 2.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
                    x = x1; y = y1;
                  }
                  return els;
                },
                readout: (p) => { const { th, n } = eulerState(p.t); let x = 0, y = 0, len = 1; for (let k = 0; k <= n; k++) { if (k > 0) len *= th / k; const d = [[1, 0], [0, 1], [-1, 0], [0, -1]][k % 4]; x += len * d[0]; y += len * d[1]; } return `$\\theta = ${th === Math.PI ? '\\pi' : fix(th, 1)}$ · ${n + 1} términos: $${fix(x, 3)} ${y < 0 ? '-' : '+'} ${fix(Math.abs(y), 3)}\\,i$ · objetivo $\\cos\\theta + i\\sin\\theta = ${fix(Math.cos(th), 3)} ${Math.sin(th) < 0 ? '-' : '+'} ${fix(Math.abs(Math.sin(th)), 3)}\\,i$`; },
              },
              after: r`La caminata gira en espiral sobre un punto del **círculo unitario**: el que está en el ángulo $\theta$, exactamente $\cos\theta + i\sin\theta$. Para $\theta = \pi$ se sobrepasa violentamente al principio (la tercera flecha tiene casi 5 de largo), luego los factoriales toman el control y se concentra en $-1$. Las flechas horizontales suman la serie del coseno y las verticales la serie del seno.`,
            },
            {
              type: 'numeric',
              title: "Más allá de Newton",
              prompt: r`Un término más de la serie da la energía cinética $(\gamma - 1)mc^2 \approx \tfrac12 mv^2\left(1 + \tfrac34\tfrac{v^2}{c^2}\right)$. En $v = 0.2c$, ¿aproximadamente en qué porcentaje el $\tfrac12 mv^2$ de Newton subestima la energía cinética verdadera?`,
              hint: r`Coloque $\frac{v}{c} = 0.2$ en el soporte: $1 + \frac34 \times 0.2^2$. ¿Cuánto mayor que 1 es eso, como porcentaje?`,
              unit: '%',
              answer: 3,
              tol: 0.15,
              wrong: [{ v: 4, tol: 0.1, why: r`Ese es el propio $\frac{v^2}{c^2}$. Multiplica por $\frac34$.` }],
              explain: r`$\frac34 \times 0.2^2 = 0.03$: alrededor del 3% (la cifra exacta es 3,1%). A velocidades de avión a reacción, la corrección es de alrededor de $10^{-12}$, razón por la cual la fórmula de Newton funcionó perfectamente durante dos siglos. Los aceleradores de partículas, donde $v$ está cerca de $c$, necesitan la fórmula completa.`,
            },
            {
              type: 'interactive',
              title: "¿Cuántos términos?",
              body: r`La serie de Taylor $\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots$ (violeta) se compara con el seno verdadero (discontinuo). Encuentra la **menos** términos que mantengan el error por debajo de **0.01** en todas partes, desde $0$ hasta $\pi$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 3.5, ymin: -1.5, ymax: 1.5, grid: false, height: 260, axes: { xticks: 0.5, yticks: 0.5 },
                params: { n: { min: 1, max: 7, step: 1, value: 2, label: "términos", color: 'violet' } },
                curves: [{ f: (x) => Math.sin(x), color: 'muted', dash: true, width: 3 }, { f: (x, p) => { let t = x, sum = 0; for (let k = 0; k < p.n; k++) { sum += t; t *= (-x * x) / ((2 * k + 2) * (2 * k + 3)); } return sum; }, color: 'violet', width: 3 }],
                extra: ({ plot, s }) => [s('line', { x1: plot.X(Math.PI), x2: plot.X(Math.PI), y1: plot.Y(-1.5), y2: plot.Y(1.5), stroke: 'var(--ink-3)', 'stroke-dasharray': '3 4' })],
                readout: (p) => { let worst = 0; for (let i = 0; i <= 200; i++) { const x = (Math.PI * i) / 200; let t = x, sum = 0; for (let k = 0; k < p.n; k++) { sum += t; t *= (-x * x) / ((2 * k + 2) * (2 * k + 3)); } worst = Math.max(worst, Math.abs(sum - Math.sin(x))); } return `último término x^${2 * p.n - 1}/${2 * p.n - 1}! · peor error en [0, π]: **${worst < 1e-4 ? worst.toExponential(1) : worst.toFixed(4)}**`; },
                goal: (p) => p.n === 5,
                hint: "El error es peor en el extremo derecho, x = π.",
                solution: { n: 5 },
              },
              explain: r`Cinco términos (hasta $x^9/9!$) mantienen el error por debajo de 0,007 en $[0, \pi]$; cuatro términos tienen una diferencia de 0,075 en $\pi$. Las calculadoras funcionan aún mejor si primero usan la simetría para reducir $x$ a un rango pequeño, donde solo unos pocos términos son extremadamente precisos.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "La ecuación más bella.",
              prompt: r`Pon $\theta = \pi$ en la fórmula de Euler. ¿Qué obtienes?`,
              cols: 2,
              choices: [
                { t: r`$e^{i\pi} = -1$`, ok: true },
                { t: r`$e^{i\pi} = 1$`, why: r`$\cos\pi = -1$, no 1.` },
                { t: r`$e^{i\pi} = i$`, why: r`$\sin\pi = 0$, por lo que no hay ninguna parte imaginaria.` },
                { t: r`$e^{i\pi} = 0$`, why: r`$e^{i\theta}$ siempre tiene tamaño 1: nunca puede ser 0.` },
              ],
              explain: r`$e^{i\pi} = \cos\pi + i\sin\pi = -1$, a menudo escrito $e^{i\pi} + 1 = 0$. Vincula cinco constantes fundamentales ($e$, $i$, $\pi$, 1 y 0) en una línea, todo gracias a la serie de Taylor.`,
            },
          ],
          recap: [
            r`Taylor expandiendo $\gamma mc^2$ da $mc^2 + \tfrac12 mv^2$.`,
            r`La fórmula de Euler $e^{i\theta} = \cos\theta + i\sin\theta$ se desprende de la serie.`,
            r`$e^{i\pi} + 1 = 0$.`,
          ],
        },
      ],
    },
    {
      title: "Serie en la práctica",
      summary: "Elección del centro y aproximaciones en física.",
      lessons: [
        {
          id: 'centres',
          title: "Moviendo el centro",
          summary: "Expandir donde más ayuda",
          icon: 'target',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Ninguna serie en cero",
              prompt: r`¿Por qué $\ln x$ no puede tener una serie de Taylor centrada en $x = 0$?`,
              choices: [
                { t: r`$\ln x$ no está definido en 0 (desciende a $-\infty$), por lo que no hay ningún valor o pendiente que coincida`, ok: true },
                { t: "Los logaritmos no tienen derivadas.", why: r`Lo hacen: $\frac{d}{dx}\ln x = \frac1x$. El problema está en el propio $x = 0$.` },
                { t: "Puede; la serie es 1 + x + x² +…", why: r`Ese es $\frac{1}{1 - x}$. En $x = 0$, $\ln x$ no tiene ningún valor que igualar.` },
              ],
              hint: r`Se construye una serie de Taylor centrada en 0 a partir del valor de la función y sus derivadas en $x = 0$. ¿Qué es $\ln 0$?`,
              explain: r`No hay nada que coincida en 0. Así que expanda a otro lugar: alrededor de $x = 1$, donde $\ln 1 = 0$, obtenemos $\ln x = (x - 1) - \frac{(x-1)^2}{2} + \frac{(x-1)^3}{3} - \cdots$, la serie para $\ln(1 + u)$ con $u = x - 1$.`,
            },
            {
              type: 'explain',
              title: "Serie Taylor en cualquier lugar",
              body: r`Alrededor de cualquier punto $a$ donde $f$ sea suave:

::: key
$$f(x) = f(a) + f'(a)(x - a) + \frac{f''(a)}{2!}(x - a)^2 + \frac{f^{(3)}(a)}{3!}(x - a)^3 + \cdots$$
:::

Cada término coincide con una derivada más en $a$. La aproximación es mejor cerca de $a$ y empeora a medida que $x$ se aleja, por lo que vale la pena centrar la serie cerca de donde la necesita.`,
            },
            {
              type: 'interactive',
              title: "Elige el mejor centro",
              body: r`La curva de coral es el polinomio de Taylor de grado 3 de $\sin x$ centrado en $a$ (el punto de coral). Quiere estimar $\sin(2.5)$ (línea discontinua). Mueve el centro hasta que la estimación esté dentro de **0,001** del valor real.`,
              widget: {
                kind: 'graph', xmin: -0.5, xmax: 4, ymin: -1.5, ymax: 1.6, grid: false, height: 280, axes: { ...XY, xticks: 1, yticks: 1 },
                params: { a: { min: 0, max: 3.1, step: 0.05, value: 0, label: "centrar un", color: 'coral', format: (v) => v.toFixed(2) } },
                curves: [{ f: (x) => Math.sin(x), color: 'ink', width: 3 }, { f: (x, p) => sinT3(x, p.a), color: 'coral', width: 2.5 }],
                extra: ({ plot, p, s }) => [
                  s('line', { x1: plot.X(2.5), x2: plot.X(2.5), y1: plot.Y(-1.5), y2: plot.Y(1.6), stroke: 'var(--ink-3)', 'stroke-dasharray': '5 4', 'stroke-width': 1.5 }),
                  s('circle', { cx: plot.X(p.a), cy: plot.Y(Math.sin(p.a)), r: 6, class: 'fl-coral' }),
                ],
                readout: (p) => r`Estimar $${sinT3(2.5, p.a).toFixed(5)}$ · verdadero $\sin 2.5 = ${Math.sin(2.5).toFixed(5)}$ · error $${Math.abs(sinT3(2.5, p.a) - Math.sin(2.5)).toFixed(5)}$`,
                goal: (p) => Math.abs(sinT3(2.5, p.a) - Math.sin(2.5)) < 0.001,
                hint: "Acerque el centro a 2,5.",
                solution: { a: 2.2 },
              },
              explain: r`Centrado en 0, el cúbico se desvía 0,7 en $x = 2.5$; centrado en 2,2, está desviado solo en 0,0003. El error es aproximadamente el primer término que falta, $\frac{|x - a|^4}{24}$, que se reduce rápidamente a medida que el centro se acerca a $x$. Las calculadoras aprovechan esto: reducen cada ángulo a un rango pequeño cerca de un centro conveniente antes de sumar la serie.`,
            },
            {
              type: 'numeric',
              title: "Un logaritmo a mano",
              prompt: r`Utiliza los dos primeros términos de la serie para $\ln x$ alrededor de $x = 1$, $(x - 1) - \frac{(x - 1)^2}{2}$, para estimar $\ln 0.9$. (3 decimales).`,
              answer: -0.105,
              tol: 0.0002,
              wrong: [{ v: -0.1, tol: 0.0006, why: r`Ese es sólo el primer trimestre. Resta $\frac{(-0.1)^2}{2} = 0.005$.` }, { v: -0.095, tol: 0.0002, why: r`$(x - 1)^2 = (-0.1)^2 = +0.01$, por lo que el segundo término es $-0.005$: la estimación se vuelve más negativa.` }],
              explain: r`$-0.1 - 0.005 = -0.105$, contra el verdadero $-0.10536$. Por debajo de 1, todos los términos son negativos, por lo que las sumas parciales descienden lentamente hacia la respuesta. Antes de las calculadoras, las tablas de logaritmos se calculaban con series como ésta.`,
            },
            {
              type: 'explain',
              title: "¿Qué tan grande es el error?",
              body: r`Cuando detienes una serie de Taylor después del término $x^n$, el error es aproximadamente del tamaño del **primer término que omitiste**, más precisamente:

::: key
**Resto de Lagrange:** error $= \dfrac{f^{(n+1)}(c)}{(n+1)!}(x - a)^{n+1}$ para algunos $c$ entre $a$ y $x$.
:::

El $(n+1)!$ en el denominador crece ferozmente rápido, razón por la cual las series para $e^x$, $\sin x$ y $\cos x$ convergen tan rápidamente cerca de su centro.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Seis decimales de e",
              prompt: r`$e = 1 + 1 + \frac{1}{2!} + \frac{1}{3!} + \cdots$. El error después de detenerse es un poco mayor que el primer término omitido. ¿Cuántos términos (contando el primero) necesitas para que el primer término omitido, $\frac{1}{k!}$, esté debajo de $10^{-6}$?`,
              unit: "términos",
              answer: 10,
              wrong: [{ v: 9, why: r`Con 9 términos, el primer término omitido es $\frac{1}{9!} \approx 2.8 \times 10^{-6}$, todavía demasiado grande.` }, { v: 6, why: r`$\frac{1}{6!} = \frac{1}{720}$ es mucho más grande que $10^{-6}$.` }],
              hint: r`$9! = 362{,}880$ y $10! = 3{,}628{,}800$.`,
              explain: r`10 términos ($\frac{1}{0!}$ a $\frac{1}{9!}$) dejan a $\frac{1}{10!} \approx 2.8 \times 10^{-7}$ como el primer término omitido, por lo que la suma $2.718281\ldots$ es correcta con 6 decimales. Los factoriales hacen de la serie de $e$ una de las que convergen más rápidamente en matemáticas.`,
            },
          ],
          recap: [
            "La serie de Taylor se puede centrar en cualquier punto donde la función sea suave.",
            "Centre la serie cerca de donde la necesita: el error crece como |x − a|ⁿ⁺¹.",
            "Resto de Lagrange: el error es aproximadamente del tamaño del primer término omitido.",
          ],
        },
        {
          id: 'physics',
          title: "Aproximaciones físicas",
          summary: "El truco favorito del físico",
          icon: 'atom',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Una raíz cuadrada sin calculadora",
              prompt: r`Utiliza $\sqrt{1 + x} \approx 1 + \frac{x}{2}$ para estimar $\sqrt{1.02}$.`,
              answer: 1.01,
              tol: 0.0001,
              wrong: [{ v: 1.02, tol: 0.0001, why: r`Reducir a la mitad la parte pequeña: $1 + \frac{0.02}{2}$.` }, { v: 1.04, tol: 0.0001, why: r`Ese sería $(1 + x)^2$. Para una raíz cuadrada, el exponente es $\frac12$.` }],
              explain: r`$1 + 0.01 = 1.01$; el valor real es $1.00995$. La **aproximación binomial** $(1 + x)^n \approx 1 + nx$ funciona para cualquier potencia $n$, incluidos $\frac12$ y $-1$, siempre que $x$ sea pequeño.`,
            },
            {
              type: 'explain',
              title: "Mantener los primeros términos",
              body: r`Los físicos se enfrentan constantemente a ecuaciones demasiado difíciles de resolver con exactitud. Un truco estándar: ampliar en una pequeña cantidad y conservar sólo los primeros uno o dos términos. Los resultados suelen ser fórmulas famosas:

- $\sin\theta \approx \theta$ convierte la ecuación del péndulo en movimiento armónico simple.
- La energía relativista en expansión $\gamma mc^2$ da $mc^2 + \frac12 mv^2$: la energía cinética de Newton es la primera corrección.
- Al expandir la ley de gravedad de Newton cerca del suelo se obtiene $U \approx mgh$.

Las aproximaciones son excelentes cuando la cantidad pequeña realmente es pequeña, y saber **cuándo** fallan es igualmente importante.`,
            },
            {
              type: 'numeric',
              title: "De donde viene g",
              body: r`La energía potencial gravitacional es $U = -\frac{GMm}{R + h}$. Para una altura $h$ mucho menor que el radio de la Tierra $R$, la expansión da $U \approx -\frac{GMm}{R} + \frac{GMm}{R^2}h$: una constante más $mgh$, con $g = \frac{GM}{R^2}$.`,
              prompt: r`Con $GM = 3.99 \times 10^{14}$ m³/s² y $R = 6.37 \times 10^6$ m, ¿cuánto es $g$, en m/s²? (2 decimales.)`,
              hint: r`El segundo término es $m \times \frac{GM}{R^2} \times h$, que se parece a $mgh$. Entonces $g = \frac{GM}{R^2}$.`,
              unit: 'm/s²',
              answer: 3.99e14 / 6.37e6 ** 2,
              tol: 0.01,
              wrong: [{ v: 3.99e14 / 6.37e6 / 1e6, tol: 0.05, why: r`Dividir por $R^2 = (6.37 \times 10^6)^2 = 4.06 \times 10^{13}$.` }],
              explain: r`$\frac{3.99 \times 10^{14}}{4.06 \times 10^{13}} \approx 9.83$ m/s². El conocido $mgh$ es simplemente la aproximación de Taylor de primer orden de la ley de Newton. Es excelente para una pelota o un edificio, pero para satélites a cientos de kilómetros de altura necesitas la fórmula completa.`,
            },
            {
              type: 'interactive',
              title: "Grandes cambios",
              body: r`Para oscilaciones pequeñas, el período de un péndulo es $T_0 = 2\pi\sqrt{L/g}$, cualquiera que sea la amplitud. El período exacto es más largo para las grandes oscilaciones; el siguiente término de la serie da $T \approx T_0\left(1 + \frac{\theta_0^2}{16}\right)$. Encuentra la amplitud en la que la fórmula simple $T_0$ es **1%** demasiado corta.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 180, ymin: 0.95, ymax: 1.6, grid: false, height: 280, padL: 50, axes: { xlabel: "amplitud (°)", ylabel: 'T / T₀', xticks: 30, yticks: 0.1 },
                params: { th: { min: 1, max: 170, step: 1, value: 60, label: "amplitud", color: 'violet', format: (v) => `${v}°` } },
                curves: [
                  { f: (d) => (d < 179 ? periodRatio(d) : NaN), color: 'ink', width: 3, from: 0.5, to: 178 },
                  { f: (d) => 1 + (d * Math.PI / 180) ** 2 / 16, color: 'coral', dash: true },
                  { f: () => 1, color: 'muted', dash: true },
                ],
                points: [{ x: (p) => p.th, y: (p) => periodRatio(p.th), color: 'violet' }],
                readout: (p) => `Exacto: **${periodRatio(p.th).toFixed(4)}** $T_0$ · con la corrección $\\theta_0^2/16$: ${(1 + (p.th * Math.PI / 180) ** 2 / 16).toFixed(4)} $T_0$`,
                goal: (p) => periodRatio(p.th) >= 1.01 && p.th <= 25,
                hint: r`Resuelva $\frac{\theta_0^2}{16} = 0.01$ para $\theta_0$ en radianes y luego convierta a grados.`,
                solution: { th: 23 },
              },
              explain: r`$\frac{\theta_0^2}{16} = 0.01$ da $\theta_0 = 0.4$ rad $\approx 23°$. Hasta aproximadamente $20°$, la fórmula simple es buena hasta el 1%, y con el término de corrección se mantiene dentro de aproximadamente el 0,15% incluso en $45°$. Cerca de $180°$ (equilibrado al revés), el período verdadero se dispara hasta el infinito, que ningún polinomio puede seguir.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué linealizar?",
              prompt: r`¿Por qué son tan valiosas en física aproximaciones como $\sin\theta \approx \theta$?`,
              choices: [
                { t: "Convierten ecuaciones no lineales difíciles en lineales, que pueden resolverse exactamente", ok: true },
                { t: "Porque las ecuaciones exactas están equivocadas.", why: "Las ecuaciones exactas son correctas, sólo que a menudo no pueden resolverse mediante fórmulas. Las aproximaciones lineales tienen solución." },
                { t: "Hacen que cada respuesta sea exacta.", why: "Son aproximaciones, precisas sólo cuando los términos desatendidos son pequeños." },
              ],
              explain: r`$\theta'' = -\frac{g}{L}\sin\theta$ no tiene solución en funciones elementales, pero $\theta'' = -\frac{g}{L}\theta$ se resuelve mediante senos y cosenos. Las pequeñas vibraciones de casi cualquier cosa (puentes, moléculas, cuerdas de guitarra) se analizan de esta manera, razón por la cual el movimiento armónico simple está presente en toda la física.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un límite por serie",
              prompt: r`Utiliza $\sin x = x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots$ para encontrar $\displaystyle\lim_{x \to 0} \frac{\sin x - x}{x^3}$. (Dé un decimal, 4 lugares).`,
              answer: -1 / 6,
              tol: 0.0002,
              wrong: [{ v: 1 / 6, tol: 0.0002, why: r`$\sin x - x = -\frac{x^3}{6} + \cdots$: cuidado con la señal.` }, { v: 0, why: r`Después de restar $x$, el término principal es $-\frac{x^3}{6}$, que coincide con el $x^3$ siguiente.` }],
              explain: r`$\frac{\sin x - x}{x^3} = \frac{-x^3/6 + x^5/120 - \cdots}{x^3} = -\frac16 + \frac{x^2}{120} - \cdots \to -\frac16 \approx -0.1667$. Las series convierten los complicados límites de $\frac00$ en álgebra simple: simplemente compare los términos principales.`,
            },
          ],
          recap: [
            r`Aproximación binomial: $(1 + x)^n \approx 1 + nx$ para $x$ pequeño.`,
            "Manteniendo los primeros términos se obtienen fórmulas famosas: mgh, ½mv², movimiento armónico simple.",
            "Las series también evalúan los límites 0/0 comparando los términos principales.",
          ],
        },
      ],
    },
  ],
};
