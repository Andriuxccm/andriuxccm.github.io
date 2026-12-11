import { fix } from '../lib/svg.js';

const r = String.raw;
// live readouts keep a fixed 4 decimals, so they never change length (DESIGN.md, Live numbers)
const f4 = (v) => fix(v, 4);
const fib = (n) => { let a = 1, b = 1; for (let i = 2; i < n; i++) [a, b] = [b, a + b]; return n <= 2 ? 1 : b; };

// mortgage: £100,000 at 5% a year (monthly interest 5/12 %), paid monthly
const MR = 0.05 / 12;
const balanceAfter = (P, months) => { let b = 100000; for (let i = 0; i < months; i++) b = b * (1 + MR) - P; return b; };
// Leibniz series partial sums ×4
const LEIB = (() => { const out = [0]; let sum = 0; for (let n = 0; n < 400; n++) { sum += (n % 2 ? -1 : 1) / (2 * n + 1); out.push(4 * sum); } return out; })();

// split an equilateral triangle into four: colour the bottom-left, bottom-right and middle quarters, then repeat inside the top quarter
const QUARTER_TRIS = (() => {
  const out = [];
  let a = [0, 0], b = [1, 0], c = [0.5, Math.sqrt(3) / 2];
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  for (let k = 0; k < 8; k++) {
    const ab = mid(a, b), bc = mid(b, c), ca = mid(c, a);
    out.push([[a, ab, ca], [ab, b, bc], [ab, bc, ca]]);
    [a, b, c] = [ca, bc, c];
  }
  return out;
})();
const quarterN = (t) => Math.min(8, Math.floor(Math.max(0, t - 0.5) / 1.1));

export default {
  id: 'series',
  subject: 'math',
  title: "Sucesiones y series",
  level: "Intermedio",
  cover: 'series',
  tagline: "Patrones que continúan para siempre y sumas que (a veces) se estabilizan.",
  description: r`Suma de 1 a 100 en segundos como Gauss, dobla papel hasta la Luna, resuelve la paradoja de Zenón, descubre una suma que crece eternamente pero con una lentitud agonizante, conoce a Fibonacci, la proporción áurea y el número $e$, calcula lo que realmente cuesta una hipoteca y suma fracciones para llegar a $\pi$.`,
  prereq: "Funciones y sus gráficas",
  chapters: [
    {
      title: "Secuencias",
      summary: "Sumando la misma cantidad o multiplicando por ella.",
      lessons: [
        {
          id: 'arithmetic',
          title: "Sucesiones aritméticas",
          summary: "El truco de Gauss",
          icon: 'layers',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "La suma del colegial",
              body: r`Una historia famosa dice que cuando Carl Friedrich Gauss era un colegial, su maestro le dijo a la clase que sumara todos los números del 1 al 100, esperando que eso los mantuviera ocupados. Gauss tuvo la respuesta casi de inmediato.`,
              prompt: r`¿Qué es $1 + 2 + 3 + \cdots + 100$?`,
              answer: 5050,
              wrong: [{ v: 10100, why: r`El emparejamiento da 100 pares, cada uno de los cuales suma 101 solo si cuentas cada número dos veces. Reducirlo a la mitad.` }, { v: 5000, why: "¡Cerca! Intenta emparejar el primer y el último número: 1 + 100, 2 + 99,…" }],
              hint: "Empareja el primer número con el último, el segundo con el penúltimo…",
              explain: r`Emparéjelos: $1 + 100 = 101$, $2 + 99 = 101$,… Hay 50 pares de este tipo, por lo que el total es $50 \times 101 = 5050$.`,
            },
            {
              type: 'explain',
              title: "Imagina el truco",
              body: r`Apila los números como una escalera. Una segunda copia al revés llena exactamente un rectángulo. Ese rectángulo tiene $n$ de ancho y $n + 1$ de alto, por lo que cada escalera es la mitad:
$$1 + 2 + \cdots + n = \frac{n(n+1)}{2}$$`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.3, xmax: 10.3, ymin: -0.3, ymax: 11.3, grid: false, axes: false, maxWidth: 440,
                params: { n: { min: 2, max: 10, step: 1, value: 6, label: '$n$', color: 'blue', format: (v) => `${v}` } },
                extra: ({ plot, p, s }) => {
                  const els = [];
                  for (let i = 1; i <= p.n; i++) {
                    for (let j = 0; j < p.n + 1; j++) {
                      const mine = j < i;
                      els.push(s('rect', { x: plot.X(i - 1) + 1, y: plot.Y(j + 1) + 1, width: plot.X(1) - plot.X(0) - 2, height: plot.Y(0) - plot.Y(1) - 2, rx: 3, class: mine ? 'fl-blue' : 'fl-coral', opacity: mine ? 0.8 : 0.35 }));
                    }
                  }
                  return els;
                },
                readout: (p) => r`$1 + \cdots + ${p.n} = \frac{${p.n} \times ${p.n + 1}}{2} = ${(p.n * (p.n + 1)) / 2}$`,
              },
            },
            {
              type: 'explain',
              title: "Sucesiones aritméticas",
              body: r`Una secuencia que aumenta la misma cantidad $d$ cada vez es **aritmética**: $a, a + d, a + 2d, \ldots$

- El término $n$th es $a_n = a + (n - 1)d$.
- La suma de los primeros términos $n$ es $n \times$ (el promedio del primer y último término):
$$S_n = \frac{n\,(a_1 + a_n)}{2}$$`,
            },
            {
              type: 'numeric',
              title: "El quincuagésimo término",
              prompt: r`¿Cuál es el término número 50 de $3, 7, 11, 15, \ldots$?`,
              answer: 199,
              wrong: [{ v: 203, why: r`$a_{50} = 3 + 49 \times 4$. Hay 49 pasos desde el primer término hasta el 50, no 50.` }, { v: 200, why: r`$3 + 49 \times 4 = 199$.` }],
              explain: r`$a_{50} = 3 + (50 - 1) \times 4 = 3 + 196 = 199$.`,
            },
            {
              type: 'numeric',
              title: "Cada cuarto numero",
              prompt: r`Encuentra $3 + 7 + 11 + \cdots + 99$.`,
              answer: 1275,
              wrong: [{ v: 1224, why: r`Cuenta los términos con atención: $(99 - 3)/4 + 1 = 25$.` }],
              explain: r`Hay términos $\frac{99 - 3}{4} + 1 = 25$ con $\frac{3 + 99}{2} = 51$ promedio, por lo que la suma es $25 \times 51 = 1{,}275$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Números impares",
              prompt: r`¿Cuál es la suma de los primeros 20 números impares, $1 + 3 + 5 + \cdots + 39$?`,
              answer: 400,
              wrong: [{ v: 420, why: r`$\frac{20 \times (1 + 39)}{2} = 400$.` }, { v: 800, why: "Divide por 2 para obtener el promedio." }],
              explain: r`$\frac{20 \times (1 + 39)}{2} = 400 = 20^2$. De hecho, la suma de los primeros números impares $n$ es siempre $n^2$. Cada número impar añade una capa en forma de L alrededor de un cuadrado.`,
            },
          ],
          recap: [
            r`Secuencia aritmética: $a_n = a + (n-1)d$.`,
            r`Suma = número de términos × promedio del primer y último término. En particular, $1 + \cdots + n = \frac{n(n+1)}{2}$.`,
            r`La suma de los primeros números impares $n$ es $n^2$.`,
          ],
        },
        {
          id: 'geometric',
          title: "Sucesiones geométricas",
          summary: "Multiplicando cada vez",
          icon: 'bolt',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Doblar a la Luna",
              body: r`Una hoja de papel tiene aproximadamente 0,1 mm de espesor. Cada pliegue duplica el grosor. (En la práctica, sólo puedes doblar el papel unas 7 veces, pero imagina que podrías continuar).`,
              prompt: "¿Aproximadamente cuántos pliegues necesitaría la pila para llegar a la Luna, a 384.000 km de distancia?",
              cols: 2,
              choices: [
                { t: "alrededor de 42", ok: true },
                { t: "Alrededor de 1.000", why: r`La duplicación crece increíblemente rápido. $2^{42}$ es de aproximadamente 4,4 billones.` },
                { t: "Alrededor de 1 millón", why: "¡Muchos menos! Cada pliegue duplica toda la pila." },
                { t: "alrededor de 100", why: r`$2^{100} \times 0.1$ mm está mucho, mucho más allá del universo observable.` },
              ],
              hint: r`Después de que $n$ se pliega, la pila es $0.1 \text{ mm} \times 2^n$. La Luna está a $3.84 \times 10^{11}$ mm de distancia, por lo que necesitas $2^n$ para alcanzar aproximadamente $4 \times 10^{12}$. Utilice $2^{10} \approx 1000$: $2^{40} \approx 10^{12}$.`,
              explain: r`$0.1 \text{ mm} \times 2^{42} \approx 0.1 \times 4.4 \times 10^{12}$ mm $= 440{,}000$ km. Eso es más allá de la Luna después de sólo 42 pliegues.`,
            },
            {
              type: 'explain',
              title: "Secuencias geométricas",
              body: r`Multiplica por la misma **proporción** $r$ cada vez: $a, ar, ar^2, ar^3, \ldots$ Esta es una secuencia **geométrica**.

- El término $n$th es $a_n = a\,r^{n-1}$.
- La suma de los primeros términos $n$ es
$$S_n = a\,\frac{r^n - 1}{r - 1}$$

He aquí por qué: $S - rS$ cancela todos los términos excepto el primero y el último.`,
            },
            {
              type: 'numeric',
              title: "Arroz en un tablero de ajedrez",
              body: r`Cuenta una leyenda que un rey ofreció una recompensa al inventor del ajedrez. El inventor pidió 1 grano de arroz en el primer cuadrado, 2 en el segundo, 4 en el tercero, duplicando los 64 cuadrados.`,
              prompt: r`¿Cuántos granos hay en el último cuadrado (64º), como potencia de 2? Ingrese el exponente.`,
              lhs: r`$2^{?}$, $\; ? =$`,
              answer: 63,
              wrong: [{ v: 64, why: r`El cuadrado 1 tiene $2^0$, el cuadrado 2 tiene $2^1$… entonces el cuadrado 64 tiene $2^{63}$.` }],
              explain: r`El cuadrado $k$ contiene granos $2^{k-1}$, por lo que el cuadrado 64 tiene $2^{63} \approx 9.2 \times 10^{18}$. Todo el tablero contiene granos $2^{64} - 1 \approx 1.8 \times 10^{19}$, mucho más que todo el arroz jamás cultivado.`,
            },
            {
              type: 'numeric',
              title: "Sumar una secuencia geométrica",
              prompt: r`¿Qué es $3 + 6 + 12 + 24 + 48 + 96$?`,
              answer: 189,
              wrong: [{ v: 192, why: r`$S = 3 \cdot \frac{2^6 - 1}{2 - 1} = 3 \times 63$.` }],
              explain: r`$a = 3$, $r = 2$, $n = 6$: $S = 3 \times \frac{64 - 1}{1} = 189$.`,
            },
            {
              type: 'interactive',
              title: "Sumando mitades y más",
              body: r`Las barras son los términos $1, r, r^2, r^3, \dots$ apilados de un extremo a otro. Para $|r| < 1$, el total sube hasta $\frac{1}{1-r}$ pero nunca lo supera. Encuentra la razón cuya suma infinita es exactamente **4**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10.5, ymin: 0, ymax: 30, grid: false, height: 260, axes: { xlabel: "número de términos agregados", ylabel: "total acumulado", xticks: 2, yticks: 5 },
                params: { r: { min: 0.05, max: 0.95, step: 0.01, value: 0.5, label: "relación r", color: 'violet', format: (v) => v.toFixed(2) } },
                curves: [{ f: (x, p) => 1 / (1 - p.r), color: 'teal', dash: true }],
                extra: ({ plot, p, s }) => { const out = []; let t = 0; for (let k = 0; k < 10; k++) { const a = p.r ** k; out.push(s('rect', { x: plot.X(k + 0.6), y: plot.Y(t + a), width: plot.X(0.8) - plot.X(0), height: plot.Y(t) - plot.Y(t + a), class: 'fl-violet', opacity: 0.45 + 0.05 * k }), s('rect', { x: plot.X(k + 0.6), y: plot.Y(t), width: plot.X(0.8) - plot.X(0), height: plot.Y(0) - plot.Y(t), class: 'fl-violet-soft' })); t += a; } return out; },
                readout: (p) => { let t = 0; for (let k = 0; k < 10; k++) t += p.r ** k; return `después de 10 términos: **${t.toFixed(3)}** · la suma infinita: **${(1 / (1 - p.r)).toFixed(3)}**`; },
                goal: (p) => Math.abs(p.r - 0.75) < 0.001,
                hint: "Resuelve 1 / (1 − r) = 4.",
                solution: { r: 0.75 },
              },
              explain: r`$\frac{1}{1 - 0.75} = 4$. Cuanto más se acerca $r$ a 1, más lentamente se reducen los términos y mayor es la suma; en $r = 0.95$ es 20, pero diez términos sólo llegan a 8. En $r = 1$ o más allá, la suma crece sin límite.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Pelota que rebota",
              prompt: "Se deja caer una pelota desde 10 m. Cada rebote alcanza el 60% de la altura anterior. ¿A qué altura sube después del tercer rebote?",
              unit: 'm',
              answer: 10 * 0.6 ** 3,
              tol: 0.005,
              wrong: [{ v: 3.6, tol: 0.005, why: r`Esa es la altura después de 2 rebotes: $10 \times 0.6^2$. Un rebote más.` }, { v: 2.16 * 0.6, tol: 0.005, why: r`Después de 3 rebotes: $10 \times 0.6^3$.` }],
              explain: r`Cada rebote se multiplica por 0,6: $10 \times 0.6^3 = 10 \times 0.216 = 2.16$ m.`,
            },
          ],
          recap: [
            r`Secuencia geométrica: $a_n = ar^{n-1}$.`,
            r`Suma de los primeros términos $n$: $S_n = a\frac{r^n - 1}{r - 1}$.`,
            "La duplicación repetida (o la reducción a la mitad) se vuelve enorme (o diminuta) sorprendentemente rápido.",
          ],
        },
      ],
    },
    {
      title: "Serie infinita",
      summary: "Sumando para siempre.",
      lessons: [
        {
          id: 'zeno',
          title: "La paradoja de Zenón",
          summary: "Sumas infinitas con respuestas finitas",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Llenando un cuadrado",
              body: r`Sombrea medio cuadrado, luego la mitad de lo que queda, luego la mitad de eso...`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.05, xmax: 1.05, ymin: -0.05, ymax: 1.05, grid: false, axes: false, maxWidth: 400,
                params: { n: { min: 1, max: 14, step: 1, value: 4, label: "términos", color: 'violet', format: (v) => `${v}` } },
                extra: ({ plot, p, s }) => {
                  const els = [s('rect', { x: plot.X(0), y: plot.Y(1), width: plot.X(1) - plot.X(0), height: plot.Y(0) - plot.Y(1), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 })];
                  let x = 0, y = 0, w = 1, hgt = 1;
                  const cols = ['fl-blue', 'fl-coral', 'fl-teal', 'fl-amber', 'fl-violet', 'fl-pink'];
                  for (let k = 0; k < p.n; k++) {
                    let rect;
                    if (k % 2 === 0) { rect = [x, y, w / 2, hgt]; x += w / 2; w /= 2; }
                    else { rect = [x, y, w, hgt / 2]; y += hgt / 2; hgt /= 2; }
                    els.push(s('rect', { x: plot.X(rect[0]), y: plot.Y(rect[1] + rect[3]), width: plot.X(rect[2]) - plot.X(0), height: plot.Y(0) - plot.Y(rect[3]), class: cols[k % cols.length], opacity: 0.75, stroke: 'var(--card)', 'stroke-width': 1 }));
                  }
                  return els;
                },
                readout: (p) => r`$\tfrac12 + \tfrac14 + \cdots + \tfrac{1}{2^{${p.n}}} = ${f4(1 - 2 ** -p.n)}$`,
              },
              after: r`El área sombreada se acerca todo lo que quieras a todo el cuadrado, pero nunca se excede. La suma infinita **es igual a 1**.`,
            },
            {
              type: 'mcq',
              title: "¿Puedes alcanzar la pared?",
              body: r`El antiguo filósofo griego Zenón argumentó: para caminar hacia una pared, primero debes recorrer la mitad de la distancia, luego la mitad de lo que queda, luego la mitad, y así sucesivamente. ¡Infinidad de escalones nunca se pueden terminar, por lo que nunca podrás llegar a la pared!`,
              prompt: "¿Qué hay de malo en el argumento?",
              choices: [
                { t: "Infinitos pasos de reducción pueden sumar una distancia finita, recorrida en un tiempo finito", ok: true },
                { t: "Nada: el movimiento es una ilusión.", why: "¡Llegas a las paredes! El error es suponer que infinitas piezas deben sumar un total infinito." },
                { t: "Realmente no se puede dividir una distancia por la mitad para siempre", why: "Matemáticamente puedes. La cuestión es que las mitades suman un total finito." },
              ],
              explain: r`Las piezas $\tfrac12 + \tfrac14 + \tfrac18 + \cdots$ se vuelven más pequeñas lo suficientemente rápido como para que su suma sea exactamente 1. Cada paso también toma proporcionalmente menos tiempo, por lo que el tiempo total también es finito.`,
            },
            {
              type: 'explain',
              title: "Serie geométrica infinita",
              body: r`Para una relación entre $-1$ y $1$, el término $r^n$ se reduce a cero y la fórmula de la suma se convierte en:
$$a + ar + ar^2 + \cdots = \frac{a}{1 - r} \qquad (|r| < 1)$$
Verificar: $\tfrac12 + \tfrac14 + \cdots = \frac{1/2}{1 - 1/2} = 1$. ✓

Cuando $|r| \ge 1$ los términos no se reducen y la suma explota. **Divergencia**.`,
            },
            {
              type: 'numeric',
              title: "Suma al infinito",
              prompt: r`¿Qué es $1 + \tfrac13 + \tfrac19 + \tfrac{1}{27} + \cdots$? (Una fracción está bien).`,
              answer: 1.5,
              wrong: [{ v: 3, why: r`$\frac{a}{1 - r} = \frac{1}{1 - 1/3} = \frac{1}{2/3}$.` }, { v: 4 / 3, tol: 0.01, why: r`Esos son sólo los dos primeros términos. Utilice $\frac{a}{1 - r}$ con $a = 1$, $r = \frac13$.` }],
              explain: r`$a = 1$ y $r = \tfrac13$: $\frac{1}{1 - 1/3} = \frac{3}{2}$.`,
            },
            {
              type: 'numeric',
              title: "Tercios",
              prompt: r`Encuentra la suma $\frac13 + \frac19 + \frac{1}{27} + \cdots$.`,
              answer: 0.5,
              tol: 0.001,
              explain: r`Primer término $a = \frac13$, relación $r = \frac13$: $\frac{a}{1 - r} = \frac{1/3}{2/3} = \frac12$.`,
            },
            { /*anim2:series*/
              type: 'explain',
              kicker: "Explora",
              title: "Un cuarto y un cuarto de cuarto",
              body: r`Aquí hay una foto de $\frac14 + \frac1{16} + \frac1{64} + \cdots$. Corta un triángulo del área 1 en cuatro cuartos. Colorea tres de ellos {blue:blue}, {coral:coral} y {amber:amber}; luego haz lo mismo dentro del cuarto, y así sucesivamente.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.06, xmax: 1.06, ymin: -0.05, ymax: 0.92, grid: false, axes: false, maxWidth: 380,
                animate: { param: 't', speed: 1, max: 12, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const n = quarterN(p.t), cols = ['blue', 'coral', 'amber'], els = [];
                  const P = (tri) => tri.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('') + 'Z';
                  els.push(s('path', { d: P([[0, 0], [1, 0], [0.5, Math.sqrt(3) / 2]]), fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 2, 'stroke-linejoin': 'round' }));
                  QUARTER_TRIS.slice(0, n).forEach((stage) => stage.forEach((tri, j) => els.push(s('path', { d: P(tri), class: `fl-${cols[j]}`, opacity: 0.7, stroke: 'var(--card)', 'stroke-width': 1, 'stroke-linejoin': 'round' }))));
                  return els;
                },
                readout: (p) => { const n = quarterN(p.t); let sum = 0; for (let k = 1; k <= n; k++) sum += 0.25 ** k; return n === 0 ? "un triangulo de area 1" : `{blue:área azul} hasta ahora $= ${fix(sum, 6)}$ · cada color tiene la misma área`; },
              },
              after: r`En cada etapa, los tres colores forman triángulos idénticos, por lo que las áreas azul, coral y ámbar son siempre iguales, y juntas llenan todo el triángulo (lo que queda sin colorear se reduce a un punto). Tres partes iguales de 1: por lo que el área azul, $\frac14 + \frac1{16} + \frac1{64} + \cdots$, debe ser exactamente $\frac13$. La fórmula concuerda: $\frac{1/4}{1 - 1/4} = \frac13$.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Punto nueve recurrente",
              prompt: r`¿$0.999\ldots$ (nueves para siempre) es igual a 1?`,
              choices: [
                { t: "Si, exactamente", ok: true },
                { t: "No, es infinitamente menor que 1", why: r`Es la serie $0.9 + 0.09 + 0.009 + \cdots$, con $a = 0.9$ y $r = 0.1$, que suma exactamente $\frac{0.9}{0.9} = 1$.` },
                { t: "no es un numero real", why: r`Es un número real perfectamente bueno: otra forma de escribir 1.` },
              ],
              explain: r`$0.999\ldots = 0.9 + 0.09 + 0.009 + \cdots = \frac{0.9}{1 - 0.1} = 1$. Otra forma de verlo: si fueran diferentes, algún número tendría que encajar entre ellos, y no hay ninguno. Muchos números tienen dos grafías decimales: $0.4999\ldots = 0.5$ también.`,
            },
          ],
          recap: [
            r`Una suma infinita puede tener un valor finito, como $\tfrac12 + \tfrac14 + \cdots = 1$.`,
            r`$\sum ar^k = \frac{a}{1-r}$ cuando $|r| < 1$. De lo contrario, la suma diverge.`,
            r`$0.999\ldots = 1$ exactamente.`,
          ],
        },
        {
          id: 'harmonic',
          title: "Para siempre, lentamente",
          summary: "La serie armónica",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "La prueba de Oresme",
              body: r`Hacia 1350, Nicole Oresme agrupó los términos:
$$1 + \tfrac12 + \underbrace{\tfrac13 + \tfrac14}_{> \frac12} + \underbrace{\tfrac15 + \cdots + \tfrac18}_{> \frac12} + \underbrace{\tfrac19 + \cdots + \tfrac{1}{16}}_{> \frac12} + \cdots$$
Cada grupo tiene el doble de términos que el anterior y cada uno suma más de $\tfrac12$. Hay infinitos grupos, infinitas mitades: la suma es ilimitada.`,
            },
            {
              type: 'mcq',
              title: "Términos cada vez más reducidos",
              prompt: r`Los términos de $1 + \tfrac12 + \tfrac13 + \tfrac14 + \cdots$ se reducen hacia cero. ¿La suma se establece en un valor finito?`,
              cols: 2,
              choices: [
                { t: "No, crece para siempre", ok: true },
                { t: "Sí, alrededor de las 2", why: "Los plazos cada vez más reducidos no son suficientes. Estos términos se reducen demasiado lentamente." },
                { t: "Si, alrededor de las 10", why: "Pasa 10 después de unos 12.000 términos y continúa." },
              ],
              explain: r`Sorprendentemente, esta **serie armónica** crece sin límite, aunque increíblemente lentamente. Los términos que se reducen a cero son **necesarios** para que una suma converja, pero no es suficiente.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Míralo gatear",
              body: r`Compara las sumas parciales de la serie armónica con $\tfrac12 + \tfrac14 + \tfrac18 + \cdots$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1000, ymin: 0, ymax: 8, grid: 100, gridY: 1, height: 300, axes: { xlabel: "número de términos", ylabel: "suma" },
                params: { N: { min: 10, max: 1000, step: 10, value: 100, label: '$N$', color: 'coral', format: (v) => `${v}` } },
                curves: [
                  { f: (x) => { let s2 = 0; const n = Math.floor(x); for (let k = 1; k <= n; k++) s2 += 1 / k; return s2; }, color: 'coral', from: () => 1, to: (p) => p.N },
                  { f: (x) => 1 - 2 ** -Math.floor(x), color: 'teal', from: () => 1, to: (p) => p.N },
                ],
                readout: (p) => {
                  let s2 = 0;
                  for (let k = 1; k <= p.N; k++) s2 += 1 / k;
                  return r`$\coral{1 + \tfrac12 + \cdots + \tfrac1{${p.N}} = ${f4(s2)}}$ $\quad \teal{\text{mitades} \to 1}$`;
                },
              },
              after: r`La suma armónica crece aproximadamente como $\ln N$: se necesitan alrededor de 12.400 términos para pasar de 10, y alrededor de términos $1.5 \times 10^{43}$ para pasar de 100. Pero nunca deja de crecer.`,
            },
            {
              type: 'mcq',
              title: "Torre inclinada de libros",
              body: r`Apilas libros idénticos, cada uno sobresaliendo del que está debajo hasta donde el equilibrio lo permite. Con los libros $n$, la parte superior puede sobresalir del libro inferior en longitudes de libro $\tfrac12\left(1 + \tfrac12 + \cdots + \tfrac1n\right)$.`,
              prompt: "Con suficientes libros, ¿hasta dónde puede llegar el excedente?",
              choices: [
                { t: "Hasta donde quieras", ok: true },
                { t: "Como máximo 1 libro", why: "El voladizo es la mitad de una suma armónica, y crece sin límite." },
                { t: "Como máximo 2 libros", why: "Puede exceder cualquier longitud, con suficientes libros." },
              ],
              explain: r`La mitad de la serie armónica aún no está acotada. Con 4 libros, el de arriba ya sobresale en más de un libro completo ($\tfrac12 \times 2.083 \approx 1.04$). Para llegar a 3 libros, necesitarías 227 libros.`,
            },
            { /*anim:series*/
              type: 'explain',
              kicker: "Explora",
              title: "La escalera armónica",
              body: r`Esta es la mejor manera de apilar libros (cada uno del largo de un libro) sobre el borde de una mesa. Cada libro sobresale del siguiente por $\frac12$, $\frac14$, $\frac16$, $\frac18$,… de un libro. Observa cómo crece la pila desde abajo.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.6, xmax: 2.0, ymin: -0.15, ymax: 1.45, grid: false, axes: false, maxWidth: 560,
                animate: { param: 't', speed: 0.9, max: 13, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const N = Math.min(10, 1 + Math.floor(p.t)), f = Math.min(1, (p.t % 1) * 1.6), h = 0.12, els = [];
                  // book k from the top (k = 1..N) sticks out to sum_{j=k..N} 1/(2j) past the table edge
                  const right = (k, n) => { let r = 0; for (let j = k; j <= n; j++) r += 1 / (2 * j); return r; };
                  els.push(s('rect', { x: plot.X(-1.6), y: plot.Y(0), width: plot.X(0) - plot.X(-1.6), height: plot.Y(-0.15) - plot.Y(0), class: 'fl-muted' }));
                  for (let k = 1; k <= N; k++) {
                    // ease each book from its place in the smaller stack (one book fewer underneath) to its new place
                    const from = k < N ? right(k, N - 1) : right(N, N) - 0.4, x = from + (right(k, N) - from) * (p.t < 10 ? f * f * (3 - 2 * f) : 1), y = (N - k) * h;
                    els.push(s('rect', { x: plot.X(x - 1), y: plot.Y(y + h), width: plot.X(1) - plot.X(0), height: plot.Y(0) - plot.Y(h) - 1, rx: 2, class: k % 2 ? 'fl-blue' : 'fl-coral', opacity: 0.85 }));
                  }
                  const over = right(1, N);
                  els.push(s('line', { x1: plot.X(0), x2: plot.X(0), y1: plot.Y(0), y2: plot.Y(1.4), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }));
                  els.push(s('line', { x1: plot.X(1), x2: plot.X(1), y1: plot.Y(0), y2: plot.Y(1.4), stroke: 'var(--amber)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }));
                  els.push(s('text', { x: plot.X(1) + 3, y: plot.Y(1.3), class: 'halo-text', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px));fill:var(--amber);font-weight:700', text: "Sobresale un libro entero" }));
                  return els;
                },
                readout: (p) => { const N = Math.min(10, 1 + Math.floor(p.t)); let r = 0; for (let j = 1; j <= N; j++) r += 1 / (2 * j); return `${N} ${N === 1 ? 'book' : "libros"}: el libro superior alcanza longitudes de libro ${fix(r, 3)} más allá de la mesa`; },
              },
              after: r`El voladizo total es la mitad de la suma armónica: $\frac12\left(1 + \frac12 + \frac13 + \cdots + \frac1N\right)$. Con 4 libros, el de arriba está completamente libre de la mesa ($\frac{25}{24}$ de un libro). Debido a que la serie armónica crece constantemente, también lo hace el voladizo: cualquier distancia es posible, pero se necesitan alrededor de 31 libros para alcanzar la longitud de 2 libros y más de 200 para 3. La pila siempre está equilibrada: el centro de masa de los libros encima de cada uno se encuentra exactamente en su borde.`,
            },
            {
              type: 'numeric',
              title: "Pasando tres",
              prompt: r`Las sumas de armónicos van $H_1 = 1$, $H_2 = 1.5$, $H_3 \approx 1.83$,… ¿Cuál es el primer $n$ en el que $H_n = 1 + \frac12 + \cdots + \frac1n$ supera 3?`,
              answer: 11,
              explain: r`$H_{10} \approx 2.929$ y $H_{11} \approx 3.020$, entonces $n = 11$. Para pasar 10 necesitas más de 12.000 términos, y para pasar 100 unos $1.5 \times 10^{43}$.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Los cuadrados convergen",
              prompt: r`¿Qué pasa con $1 + \tfrac14 + \tfrac19 + \tfrac{1}{16} + \cdots$ (uno sobre los números cuadrados)?`,
              choices: [
                { t: r`Converge, a $\pi^2/6 \approx 1.645$`, ok: true },
                { t: "Divergencia, como la serie armónica.", why: "Estos términos se reducen mucho más rápido que 1/n, lo suficientemente rápido como para que la suma se establezca." },
                { t: "Converge exactamente a 2", why: r`Es menos de 2, pero no es exactamente 2.` },
              ],
              explain: r`En 1734, Leonhard Euler descubrió que $\sum \frac{1}{n^2} = \frac{\pi^2}{6}$, una apariencia sorprendente de $\pi$ en una suma sin círculos a la vista. A esto se le llamó el **problema de Basilea** y había desconcertado a los matemáticos durante unos 90 años.`,
            },
          ],
          recap: [
            r`Los términos que se reducen a cero son necesarios para que una suma converja, pero no es suficiente.`,
            r`La serie armónica $\sum \frac1n$ diverge (argumento de agrupación de Oresme).`,
            r`$\sum \frac{1}{n^2}$ converge, a $\frac{\pi^2}{6}$.`,
          ],
        },
      ],
    },
    {
      title: "Números famosos",
      summary: "Fibonacci, φ y e.",
      lessons: [
        {
          id: 'fibonacci',
          title: "Fibonacci y φ",
          summary: "Conejos, espirales y la proporción áurea",
          icon: 'sparkle',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Siguiente en la fila",
              body: r`$1, 1, 2, 3, 5, 8, 13, 21, \ldots$ Cada número es la suma de los dos anteriores.`,
              prompt: "¿Qué viene después del 21?",
              answer: 34,
              wrong: [{ v: 42, why: r`Suma los dos números anteriores: $13 + 21$.` }],
              explain: r`$13 + 21 = 34$. Estos son los **números de Fibonacci**, que llevan el nombre de Leonardo de Pisa (conocido como Fibonacci). Los describió en 1202 en un acertijo sobre la cría de conejos.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Ratios de vecinos",
              body: r`Divide cada número de Fibonacci por el anterior. Observa la proporción a medida que avanza.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 21, ymin: 0.8, ymax: 2.2, grid: 1, gridY: 0.2, height: 280, axes: { xlabel: 'n', ylabel: "proporción", yfmt: (v) => v.toFixed(1) },
                params: { n: { min: 2, max: 20, step: 1, value: 6, label: '$n$', color: 'amber', format: (v) => `${v}` } },
                curves: [{ f: () => (1 + Math.sqrt(5)) / 2, color: 'muted', dash: true, width: 1.5 }],
                extra: ({ plot, p, s }) => {
                  const els = [];
                  for (let k = 2; k <= p.n; k++) els.push(s('circle', { cx: plot.X(k), cy: plot.Y(fib(k + 1) / fib(k)), r: 5, class: 'fl-amber', stroke: 'var(--card)', 'stroke-width': 2 }));
                  return els;
                },
                readout: (p) => r`$\dfrac{F_{${p.n + 1}}}{F_{${p.n}}} = \dfrac{${fib(p.n + 1)}}{${fib(p.n)}} = ${f4(fib(p.n + 1) / fib(p.n))}$`,
              },
              after: r`Las proporciones zigzaguean hacia $1.6180\ldots$, la **proporción áurea** $\varphi$.`,
            },
            {
              type: 'explain',
              title: "La proporción áurea",
              body: r`Si la relación $\frac{F_{n+1}}{F_n}$ se establece en algún valor $x$, entonces de $F_{n+1} = F_n + F_{n-1}$, al dividir por $F_n$ se obtiene
$$x = 1 + \frac{1}{x} \quad\Rightarrow\quad x^2 - x - 1 = 0 \quad\Rightarrow\quad x = \frac{1 + \sqrt5}{2} \approx 1.618.$$
Ese es $\varphi$. Los números de Fibonacci aparecen en la naturaleza: cuenta las espirales de una cabeza de girasol o de una piña y a menudo obtendrás números de Fibonacci vecinos, como 34 y 55.`,
            },
            {
              type: 'numeric',
              title: "Una propiedad ordenada",
              prompt: r`$\varphi = \frac{1 + \sqrt5}{2}$. ¿Qué es $\varphi^2 - \varphi$?`,
              answer: 1,
              wrong: [{ v: 0, why: r`$\varphi$ satisface $x^2 - x - 1 = 0$, por lo que $\varphi^2 - \varphi = 1$.` }],
              explain: r`De $x^2 = x + 1$: $\varphi^2 - \varphi = 1$. Entonces $\varphi^2 \approx 2.618$, exactamente $\varphi + 1$.`,
            },
            {
              type: 'numeric',
              title: "La identidad de Cassini",
              prompt: r`Calcula $F_6^2 - F_5 F_7$ usando los números de Fibonacci $F_5 = 5$, $F_6 = 8$, $F_7 = 13$.`,
              answer: -1,
              explain: r`$64 - 65 = -1$. La identidad de Cassini dice $F_n^2 - F_{n-1}F_{n+1} = (-1)^{n-1}$: siempre $\pm 1$. Está detrás de una famosa "paradoja" en la que un cuadrado de 8 × 8 se corta y se reorganiza en un rectángulo de 5 × 13 que parece tener un cuadrado extra.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Suma de Fibonaccis",
              prompt: r`Suma los primeros 8 números de Fibonacci: $1 + 1 + 2 + 3 + 5 + 8 + 13 + 21$. (Luego compárelo con $F_{10}$).`,
              answer: 54,
              wrong: [{ v: 55, why: "Agrégalos con cuidado: deberías obtener uno menos de 55." }],
              explain: r`El total es 54, que es $F_{10} - 1 = 55 - 1$. En general, $F_1 + \cdots + F_n = F_{n+2} - 1$, un patrón que puedes probar usando la regla definitoria.`,
            },
          ],
          recap: [
            r`Fibonacci: $F_{n+1} = F_n + F_{n-1}$.`,
            r`Las razones de los términos vecinos se aproximan a $\varphi = \frac{1+\sqrt5}{2} \approx 1.618$.`,
            r`$\varphi^2 = \varphi + 1$.`,
          ],
        },
        {
          id: 'number-e',
          title: "El número e",
          summary: "Capitalización sin límite",
          icon: 'bolt',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Banco generoso",
              body: r`Un banco (muy generoso) ofrece un interés del 100% anual. Con \$1, compuesto una vez al año, tendrías \$2 después de un año. Compuesto dos veces (50% cada seis meses): $1.5^2 = \$2.25$.`,
              prompt: "¿Qué sucede si el banco amortiza cada vez más: mensualmente, diariamente, cada segundo?",
              choices: [
                { t: r`El total crece, pero se acerca a un límite de aproximadamente \$2.72`, ok: true },
                { t: "Crece sin limite", why: "Una composición más frecuente ayuda cada vez menos. El total se acerca a un techo." },
                { t: r`Se queda en \$2.25`, why: r`Mensualmente da $(1 + \tfrac{1}{12})^{12} \approx 2.613$, que es más.` },
              ],
              hint: r`Al capitalizar $n$ veces al año a $\frac{100\%}{n}$ cada vez se obtiene $\left(1 + \frac1n\right)^n$. Prueba algunos: dos veces al año da $1.5^2 = 2.25$, cuatro veces aproximadamente 2,44, doce veces aproximadamente 2,61. ¿Se está disparando o se está nivelando?`,
              explain: r`$\left(1 + \tfrac1n\right)^n$ se acerca a $2.71828\ldots$, un número llamado $e$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Acercándose a e",
              body: r`Incrementar el número de períodos de capitalización $n$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 100, ymin: 1.9, ymax: 2.8, grid: 10, gridY: 0.1, height: 280, axes: { xlabel: 'n', ylabel: '', yfmt: (v) => v.toFixed(1) },
                params: { n: { min: 1, max: 100, step: 1, value: 12, label: '$n$', color: 'teal', format: (v) => `${v}` } },
                curves: [{ f: () => Math.E, color: 'muted', dash: true, width: 1.5 }, { f: (x) => (1 + 1 / x) ** x, color: 'teal', from: () => 1, to: (p) => p.n }],
                points: [{ x: (p) => p.n, y: (p) => (1 + 1 / p.n) ** p.n, color: 'teal' }],
                readout: (p) => r`$\left(1 + \tfrac{1}{${p.n}}\right)^{${p.n}} = ${f4((1 + 1 / p.n) ** p.n)}$ $\quad e = 2.7183\ldots$`,
              },
            },
            {
              type: 'explain',
              title: 'e',
              body: r`$$e = \lim_{n \to \infty}\left(1 + \frac1n\right)^n = 2.718281828\ldots$$
También es igual a la suma infinita $1 + 1 + \frac{1}{2!} + \frac{1}{3!} + \cdots$ (donde $3! = 3 \times 2 \times 1$).

La función $e^x$ tiene una propiedad única: **es su propia derivada**. Su pendiente en cada punto es igual a su altura. Es por eso que $e$ aparece siempre que una cantidad crece (o decae) ​​a un ritmo proporcional a su tamaño: poblaciones, desintegración radiactiva, café enfriándose, dinero continuamente compuesto.`,
            },
            {
              type: 'numeric',
              title: "Sumar la serie",
              prompt: r`Estima $e$ usando los primeros cinco términos: $1 + 1 + \frac12 + \frac16 + \frac{1}{24}$. Da un decimal.`,
              answer: 1 + 1 + 0.5 + 1 / 6 + 1 / 24,
              tol: 0.001,
              wrong: [{ v: 2.5, tol: 0.001, why: "Continúe: agregue 1/6 y 1/24 también." }],
              explain: r`$1 + 1 + 0.5 + 0.1667 + 0.0417 \approx 2.7083$. Ya a 0,01 de $e$. Los factoriales crecen tan rápido que esta serie converge muy rápidamente.`,
            },
            {
              type: 'numeric',
              title: "Sombreros mezclados",
              prompt: r`La gente de $n$ tira sus sombreros en una pila y cada uno toma uno al azar. A medida que $n$ crece, la posibilidad de que **nadie** tenga su propio sombrero se acerca a $\frac1e$. ¿Qué es eso, con 3 decimales?`,
              answer: 1 / Math.E,
              tol: 0.001,
              explain: r`$\frac1e \approx 0.368$. Curiosamente, apenas depende del $n$: con 5 personas ya es 0,367. El número $e$ aparece dondequiera que se combinen muchas pequeñas posibilidades independientes.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Composición continua",
              prompt: r`\$1000 crece un 5% anual, compuesto continuamente: $A = 1000\,e^{0.05t}$. ¿Cuánto queda después de 20 años? ($e \approx 2.718$)`,
              unit: "dolares",
              answer: 1000 * Math.E,
              tol: 1,
              wrong: [{ v: 2000, why: r`$e^{0.05 \times 20} = e^1 \approx 2.718$, no 2.` }, { v: 2653.3, tol: 1, why: r`Eso es capitalización anual, $1.05^{20}$. La composición continua da $e^1$.` }],
              explain: r`$0.05 \times 20 = 1$, entonces $A = 1000\,e \approx \$2718$. La capitalización anual daría a $1000 \times 1.05^{20} \approx \$2653$ un poco menos.`,
            },
          ],
          recap: [
            r`$e = \lim (1 + 1/n)^n \approx 2.71828$.`,
            r`$e = \sum \frac{1}{k!}$ y $e^x$ es su propio derivado.`,
            r`Crecimiento continuo a tasa $r$: $A = A_0 e^{rt}$.`,
          ],
        },
      ],
    },
    {
      title: "Serie en el trabajo",
      summary: "Dinero y π.",
      lessons: [
        {
          id: 'loans',
          title: "Préstamos y Ahorros",
          summary: "Series geométricas en tu cuenta bancaria",
          icon: 'trophy',
          steps: [
            {
              type: 'explain',
              title: "Interés compuesto",
              body: r`Ahorre £100 al mes a una tasa de interés mensual $r$. Después de $n$ meses, el primer depósito ha crecido en un factor $(1 + r)^{n-1}$, el siguiente en $(1 + r)^{n-2}$, y así sucesivamente. El total es una **serie geométrica**:
$$100\left[1 + (1 + r) + (1 + r)^2 + \cdots + (1 + r)^{n-1}\right] = 100 \cdot \frac{(1 + r)^n - 1}{r}$$`,
            },
            {
              type: 'numeric',
              title: "Diez años de ahorro",
              prompt: r`Ahorra £100 al mes durante 10 años (120 meses) con un interés del 0,4% mensual. ¿Cuanto tienes? Utilice $100 \cdot \frac{1.004^{120} - 1}{0.004}$. (El más cercano es £10.)`,
              unit: '£',
              answer: Math.round((100 * (1.004 ** 120 - 1)) / 0.004 / 10) * 10,
              tol: 10,
              wrong: [{ v: 12000, why: "Son sólo los depósitos, sin ningún interés." }],
              explain: r`$100 \times \frac{1.004^{120} - 1}{0.004} \approx £15{,}360$: las 12.000 £ que aportaste, más unas 3.360 £ de intereses. Cuanto más ahorres, más dominarán los últimos términos de la serie.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Pagar una hipoteca",
              prompt: r`Pide prestado £100.000 al 5% anual, con cargo mensual, para pagar en 25 años (300 meses). Cada mes se agregan intereses y luego usted realiza su pago. Encuentra el pago mensual **más pequeño** de una libra entera que liquide el préstamo a tiempo.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 300, ymin: -20000, ymax: 140000, grid: 60, gridY: 20000, height: 270, padL: 60, axes: { xlabel: "meses", ylabel: "saldo (£)", yfmt: (v) => `${v / 1000}k` },
                params: { P: { min: 400, max: 800, step: 1, value: 500, label: "pago mensual", color: 'violet', format: (v) => `£${v}` } },
                curves: [{ f: (m, p) => balanceAfter(p.P, Math.round(m)), color: 'violet', width: 3 }, { f: () => 0, color: 'ink', width: 1 }],
                readout: (p) => `después de 25 años ${balanceAfter(p.P, 300) > 0 ? `todavía debo **£${Math.round(balanceAfter(p.P, 300)).toLocaleString('es-ES')}**` : `lo he liquidado, con **£${Math.round(-balanceAfter(p.P, 300)).toLocaleString('es-ES')}** pagado en exceso`} · total pagado £${(300 * p.P).toLocaleString('es-ES')}`,
                goal: (p) => balanceAfter(p.P, 300) <= 0 && balanceAfter(p.P - 1, 300) > 0,
                hint: r`El pago exacto es $\frac{rL}{1 - (1 + r)^{-n}}$ con $r = \frac{0.05}{12}$.`,
                solution: { P: 585 },
              },
              explain: r`£ 585 al mes (la cifra exacta es £ 584,59, sumando una serie geométrica). Durante 25 años, paga alrededor de £ 175 000 en total: £ 75 000 de ellos son intereses. A £500 al mes, la deuda apenas se reduciría al principio, porque la mayor parte de cada pago se destina a intereses.`,
            },
            {
              type: 'mcq',
              title: "Sólo interés",
              prompt: r`¿Qué pago mensual mantendría el saldo de £100 000 exactamente constante (pagando sólo el interés)?`,
              choices: [
                { t: "Aproximadamente £417, el interés mensual: 0,05 ÷ 12 × £100.000", ok: true },
                { t: '£0', why: "Los intereses se agregan todos los meses, por lo que el saldo crecería." },
                { t: "£ 333, que son £ 100 000 ÷ 300", why: "Eso reembolsa el capital pero ignora los intereses." },
              ],
              explain: r`$\frac{0.05}{12} \times 100{,}000 \approx £417$. Pague menos y la deuda crecerá para siempre; las £168 adicionales en la hipoteca de pago es lo que poco a poco va minando el capital.`,
            },
            {
              type: 'numeric',
              title: "Tres años al 5%",
              prompt: r`Se invierten £1.000 al 5% de interés, compuesto una vez al año. ¿Cuánto hay después de 3 años, en libras? (2 decimales.)`,
              unit: '£',
              answer: 1000 * Math.pow(1.05, 3),
              tol: 0.01,
              explain: r`$1000 \times 1.05^3 = £1{,}157.63$. El interés simple daría sólo £1.150: las £7,63 adicionales son intereses ganados sobre intereses.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "La regla del 72",
              prompt: r`Una inversión crece un 6% al año. Usando la regla del 72 (tiempo de duplicación ≈ 72 ÷ tasa porcentual), ¿aproximadamente cuántos años faltan para que se duplique?`,
              unit: "años",
              answer: 12,
              wrong: [{ v: 16.7, tol: 0.1, why: "Eso es 100 ÷ 6, ignorando la capitalización." }],
              explain: r`$\frac{72}{6} = 12$ años. Exacto, años $\frac{\ln 2}{\ln 1.06} \approx 11.9$. La regla funciona porque $\ln 2 \approx 0.693$ y 72 tienen muchos divisores convenientes.`,
            },
          ],
          recap: [
            r`Los ahorros regulares forman una serie geométrica: total $= A\frac{(1 + r)^n - 1}{r}$.`,
            r`Un préstamo de $L$ necesita pagos $\frac{rL}{1 - (1 + r)^{-n}}$.`,
            "Los pagos anticipados cubren principalmente los intereses; la capitalización funciona a favor y en contra de usted.",
          ],
        },
        {
          id: 'pi',
          title: "Serie para π",
          summary: "Sumar fracciones para llegar a un círculo",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              title: "Una suma asombrosa",
              body: r`En 1673, Gottfried Leibniz descubrió (y Madhava, en la India, había descubierto alrededor de 1400) que
$$1 - \frac13 + \frac15 - \frac17 + \frac19 - \cdots = \frac{\pi}{4}$$
¡Un círculo escondido entre los números impares! Los términos alternan en signo y se reducen hacia cero, por lo que las sumas parciales zigzaguean cada vez más cerca del límite.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "¿Cuántos términos?",
              prompt: r`Los puntos muestran 4 × (suma de los primeros términos $N$). Encuentra el $N$ **más pequeño** para el cual la estimación esté dentro de 0,01 de $\pi$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 150, ymin: 3.05, ymax: 3.25, grid: 25, gridY: 0.05, height: 260, padL: 48, axes: { xlabel: "número de términos norte", ylabel: "estimación", yAt: 3.05, yfmt: (v) => v.toFixed(2) },
                params: { N: { min: 1, max: 150, step: 1, value: 20, slider: false } },
                curves: [{ f: () => Math.PI, color: 'coral', dash: true, width: 1.5 }, { f: () => Math.PI + 0.01, color: 'muted', dash: true, width: 1 }, { f: () => Math.PI - 0.01, color: 'muted', dash: true, width: 1 }],
                extra: ({ plot, s }) => LEIB.slice(1, 151).map((v, i) => (v > 3.05 && v < 3.25 ? s('circle', { cx: plot.X(i + 1), cy: plot.Y(v), r: 2.5, class: 'fl-ink' }) : null)).filter(Boolean),
                points: [{ x: (p) => p.N, y: (p) => Math.max(3.05, Math.min(3.25, LEIB[p.N])), drag: { x: 'N' }, color: 'violet' }],
                readout: (p) => r`$N = ${p.N}$: estimación $${LEIB[p.N].toFixed(5)}$, error $${Math.abs(LEIB[p.N] - Math.PI).toFixed(5)}$`,
                goal: (p) => Math.abs(LEIB[p.N] - Math.PI) < 0.01 && Math.abs(LEIB[p.N - 1] - Math.PI) >= 0.01,
                hint: "El error después de N términos es aproximadamente 1/N.",
                solution: { N: 100 },
              },
              explain: r`Se necesitan **100 términos** para llegar a 0,01 y un millón de términos para 6 decimales: el error se reduce solo como $\frac{1}{N}$. Hermoso, pero dolorosamente lento. Los cálculos de registros modernos de π utilizan series que suman 14 dígitos con cada término.`,
            },
            {
              type: 'numeric',
              title: "Cuadrados de recíprocos",
              prompt: r`En 1734, Leonhard Euler resolvió el "problema de Basilea": $1 + \frac14 + \frac19 + \frac{1}{16} + \cdots = \frac{\pi^2}{6}$. ¿Cuál es esa suma, con 3 decimales?`,
              answer: (Math.PI ** 2) / 6,
              tol: 0.0006,
              wrong: [{ v: Math.PI / 6, tol: 0.001, why: "Cuadre π primero." }],
              explain: r`$\frac{\pi^2}{6} \approx 1.645$. A diferencia de la serie armónica $1 + \frac12 + \frac13 + \cdots$, que crece indefinidamente, elevar al cuadrado los términos hace que se reduzcan lo suficientemente rápido como para converger. La respuesta de Euler sorprendió a los matemáticos: ¿por qué debería aparecer aquí π, un número circular?`,
            },
            {
              type: 'mcq',
              title: "El orden importa",
              prompt: r`La serie alterna $1 - \frac12 + \frac13 - \frac14 + \cdots$ converge a $\ln 2 \approx 0.693$. Si reordenas sus términos (mismos términos, orden diferente), ¿qué puede pasar?`,
              choices: [
                { t: "La suma puede cambiar: Riemann demostró que una reordenación inteligente puede hacer que la suma dé cualquier número", ok: true },
                { t: "Nada: la suma es conmutativa", why: "Para infinitos términos, el orden puede importar cuando las partes positiva y negativa divergen." },
                { t: "Siempre se vuelve infinito", why: "Los reordenamientos pueden dar cualquier valor, finito o infinito." },
              ],
              explain: r`Los términos positivos por sí solos suman infinito, al igual que los negativos; sólo su cuidadoso entrelazado da $\ln 2$. Estas series se denominan **condicionalmente convergentes** y el teorema de reordenamiento de Riemann muestra que su suma depende del orden. Las series de términos positivos, como la de Basilea, no tienen este problema.`,
            },
            {
              type: 'numeric',
              title: "Leibniz, lentamente",
              prompt: r`La serie de Leibniz es $\pi = 4\left(1 - \frac13 + \frac15 - \frac17 + \cdots\right)$. ¿Qué dan los primeros **tres** términos? (2 decimales.)`,
              answer: 4 * (1 - 1/3 + 1/5),
              tol: 0.01,
              explain: r`$4\left(1 - \frac13 + \frac15\right) \approx 3.47$. La serie converge dolorosamente lenta: después de 100 términos todavía está fuera del segundo decimal.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Sólo los cuadrados impares",
              prompt: r`Usando $1 + \frac14 + \frac19 + \cdots = \frac{\pi^2}{6}$, encuentra la suma de los recíprocos de los cuadrados **impares**, $1 + \frac19 + \frac{1}{25} + \cdots$. (3 decimales; pista: los cuadrados pares contribuyen con $\frac14$ del total).`,
              answer: (Math.PI ** 2) / 8,
              tol: 0.0006,
              wrong: [{ v: (Math.PI ** 2) / 24, tol: 0.001, why: "Esos son los cuadrados pares. Réstalos del total." }],
              explain: r`Cuadrados pares: $\frac14 + \frac1{16} + \cdots = \frac14 \cdot \frac{\pi^2}{6}$. Entonces los cuadrados impares dan $\frac34 \cdot \frac{\pi^2}{6} = \frac{\pi^2}{8} \approx 1.234$.`,
            },
          ],
          recap: [
            r`Leibniz: $1 - \frac13 + \frac15 - \cdots = \frac{\pi}{4}$, pero la convergencia es lenta (error ≈ 1/N).`,
            r`Problema de Basilea: $\sum \frac{1}{n^2} = \frac{\pi^2}{6}$.`,
            "Las series condicionalmente convergentes se pueden reorganizar para cambiar su suma.",
          ],
        },
      ],
    },
  ],
};
