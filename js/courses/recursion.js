import { fix } from '../lib/svg.js';

const r = String.raw;
const collatz = (n) => {
  const s = [n];
  while (n !== 1) {
    n = n % 2 ? 3 * n + 1 : n / 2;
    s.push(n);
  }
  return s;
};

// Tower of Hanoi with 4 discs: peg states after each move
const HANOI = (() => {
  const pegs = [[4, 3, 2, 1], [], []], states = [pegs.map((p) => p.slice())];
  const move = (n, a, b, c) => { if (!n) return; move(n - 1, a, c, b); pegs[b].push(pegs[a].pop()); states.push(pegs.map((p) => p.slice())); move(n - 1, c, b, a); };
  move(4, 0, 2, 1);
  return states;
})();
// drug level after n doses: half eliminated each day, then dose D added
const drug = (D, n) => { let a = 0; for (let i = 0; i < n; i++) a = 0.5 * a + D; return a; };
// all domino tilings of a 2 × n strip: 'V' = vertical domino, 'H' = two stacked horizontals
const tilings = (n) => (n === 0 ? [''] : n === 1 ? ['V'] : [...tilings(n - 1).map((t) => t + 'V'), ...tilings(n - 2).map((t) => t + 'H')]);
const tileCount = (n) => { let a = 1, b = 1; for (let i = 1; i < n; i++) [a, b] = [b, a + b]; return b; };

export default {
  id: 'recursion',
  subject: 'math',
  title: "Recursión y relaciones de recurrencia",
  level: "Intermedio",
  cover: 'recursion',
  tagline: "Resolver problemas en términos de versiones más pequeñas de sí mismos.",
  description: r`Algunos problemas son más fáciles de resolver suponiendo que ya puedes resolver una versión más pequeña. Rompe la Torre de Hanoi, convierte reglas paso a paso en fórmulas cerradas, encuentra una fórmula para los números de Fibonacci, resuelve la conjetura de Collatz (un rompecabezas recursivo que nadie ha resuelto), encuentra dónde se asientan procesos repetidos y cuenta mosaicos y corchetes de forma recursiva.`,
  prereq: "Sucesiones y series",
  chapters: [
    {
      title: "Pensando recursivamente",
      summary: "Grandes problemas de los pequeños.",
      lessons: [
        {
          id: 'hanoi',
          title: "La Torre de Hanói",
          summary: "Mover la pila",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "El rompecabezas",
              body: r`Tres clavijas; una pila de discos $n$ en el primero, el más grande en la parte inferior. Mueve toda la pila a la tercera clavija, un disco a la vez, **nunca** colocando un disco más grande sobre uno más pequeño.

La idea recursiva: para mover los discos $n$, primero mueva los discos $n - 1$ superiores fuera del camino (hacia la clavija del medio), luego mueva el disco más grande y luego mueva los discos $n - 1$ nuevamente encima de él. Si $M(n)$ es el número mínimo de movimientos:
$$M(n) = 2M(n - 1) + 1, \qquad M(1) = 1$$`,
            },
            {
              type: 'numeric',
              title: "Cuatro discos",
              prompt: r`Usando $M(n) = 2M(n - 1) + 1$ con $M(1) = 1$, ¿qué es $M(4)$?`,
              answer: 15,
              wrong: [{ v: 8, why: r`Construye paso a paso: $M(2) = 3$, $M(3) = 7$, luego $M(4) = 2 \times 7 + 1$.` }, { v: 16, why: r`¡Cerca! $M(4) = 2^4 - 1$.` }, { v: 7, why: r`Ese es $M(3)$. Un paso más: $2 \times 7 + 1$.` }],
              explain: r`$M(1) = 1$, $M(2) = 3$, $M(3) = 7$, $M(4) = 15$. El patrón es $M(n) = 2^n - 1$. Puedes comprobar que cumple la regla: $2(2^{n-1} - 1) + 1 = 2^n - 1$ ✓.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Míralo resolver",
              body: r`Siga la solución de 15 movimientos para 4 discos.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 9, ymin: 0, ymax: 3.2, grid: false, axes: false, height: 200,
                params: { k: { min: 0, max: 15, step: 1, value: 0, label: "moverse", color: 'violet' } },
                extra: ({ plot, p, s }) => {
                  const st = HANOI[p.k], els = [s('rect', { x: plot.X(0.2), y: plot.Y(0.2), width: plot.X(8.8) - plot.X(0.2), height: 6, class: 'fl-ink' })];
                  [1.5, 4.5, 7.5].forEach((x, i) => {
                    els.push(s('rect', { x: plot.X(x) - 3, y: plot.Y(2.9), width: 6, height: plot.Y(0.2) - plot.Y(2.9), class: 'fl-muted' }));
                    st[i].forEach((d, j) => els.push(s('rect', { x: plot.X(x - 0.3 * d - 0.1), y: plot.Y(0.2 + 0.55 * (j + 1)), width: plot.X(0.6 * d + 0.2) - plot.X(0), height: plot.Y(0) - plot.Y(0.5), rx: 6, class: ['fl-blue', 'fl-teal', 'fl-amber', 'fl-coral'][d - 1] })));
                  });
                  return els;
                },
                readout: (p) => `mover ${p.k} de 15${p.k === 8 ? ": el disco más grande acaba de moverse, exactamente a la mitad" : ''}`,
              },
              after: r`Los primeros 7 movimientos mueven los tres discos superiores a la clavija del medio, el movimiento 8 mueve el disco grande y los últimos 7 reconstruyen los tres de arriba. El disco más pequeño se mueve cada dos vueltas.`,
            },
            {
              type: 'numeric',
              title: "El disco más pequeño",
              prompt: r`En la solución óptima para discos $n$, el disco más pequeño se mueve en cada movimiento impar. ¿Cuántas veces se mueve cuando $n = 10$?`,
              answer: 2 ** 9,
              wrong: [{ v: 1023, why: "Esos son todos los movimientos. El disco más pequeño forma todos los demás." }, { v: 10, why: "Se mueve con mucha más frecuencia: cada segundo movimiento." }],
              explain: r`De los movimientos $2^{10} - 1 = 1023$, los impares (1.º, 3.º,…, 1023.º) son los discos más pequeños: $512 = 2^9$ de ellos. El disco más grande se mueve sólo una vez.`,
            },
            {
              type: 'numeric',
              title: "Diez discos",
              prompt: r`Mover discos $n$ requiere movimientos $2^n - 1$. ¿Cuántos movimientos para 10 discos?`,
              answer: 1023,
              explain: r`$2^{10} - 1 = 1{,}023$. Agregar un disco duplica el trabajo (más uno): aparte los discos $n - 1$, mueva el más grande y vuelva a colocarlos en la parte superior.`,
            },
            {
              type: 'mcq',
              title: "La leyenda",
              prompt: r`Una leyenda cuenta que unos monjes mueven 64 discos dorados, uno por segundo, y dice que el mundo se acabará cuando ellos terminen. ¿Cuanto tiempo tomaría?`,
              choices: [
                { t: "Aproximadamente 585 mil millones de años", ok: true },
                { t: "Aproximadamente 64 segundos", why: r`Se necesitan movimientos $2^{64} - 1$, no 64.` },
                { t: "alrededor de 2 años", why: r`Los segundos $2^{64} \approx 1.8 \times 10^{19}$ son mucho más largos que eso.` },
              ],
              explain: r`$2^{64} - 1 \approx 1.8 \times 10^{19}$ segundos $\approx 585$ mil millones de años, más de 40 veces la edad actual del universo. El crecimiento exponencial se esconde en reglas recursivas simples.`,
            },
          ],
          recap: [
            "Recursión: resolver un problema utilizando soluciones a versiones más pequeñas.",
            r`Torre de Hanói: $M(n) = 2M(n-1) + 1 = 2^n - 1$.`,
            "64 discos tardarían 585 mil millones de años.",
          ],
        },
        {
          id: 'recurrences',
          title: "Resolver recurrencias",
          summary: "De la regla a la fórmula",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              title: "Formularios cerrados",
              body: r`Una **recurrencia** define cada término de los anteriores, como $a_n = 3a_{n-1} - 2$. Una **forma cerrada** da $a_n$ directamente. Un buen método: calcular algunos términos, adivinar un patrón y luego **probar** que se ajusta a la regla (por inducción).

Para $a_n = 3a_{n-1} - 2$ con $a_0 = 4$: los términos son $4, 10, 28, 82, \dots$ Cada uno es uno más que una potencia de 3: $a_n = 3^{n+1} + 1$.`,
            },
            {
              type: 'numeric',
              title: "Usa la fórmula",
              prompt: r`Con $a_n = 3^{n+1} + 1$, ¿qué es $a_5$?`,
              answer: 730,
              wrong: [{ v: 244, why: r`Ese es $a_4 = 3^5 + 1$. Para $a_5$ necesitas $3^6 + 1$.` }, { v: 729, why: r`No te olvides del $+1$.` }],
              explain: r`$a_5 = 3^6 + 1 = 730$. Comprueba con la regla: $a_4 = 244$ y $3 \times 244 - 2 = 730$ ✓.`,
            },
            {
              type: 'mcq',
              title: "Comprobar la suposición",
              prompt: r`Para demostrar que $a_n = 3^{n+1} + 1$ satisface $a_n = 3a_{n-1} - 2$, sustituya $a_{n-1}$ por la fórmula. ¿Qué obtienes?`,
              choices: [
                { t: r`$3(3^n + 1) - 2 = 3^{n+1} + 1$ ✓`, ok: true },
                { t: r`$3(3^{n+1} + 1) - 2 = 3^{n+2} + 1$`, why: r`Para $a_{n-1}$, el exponente es $(n - 1) + 1 = n$, por lo que $a_{n-1} = 3^n + 1$.` },
                { t: r`$3 \cdot 3^n - 2 = 3^{n+1} - 2$`, why: r`Recuerda el $+1$ en $a_{n-1} = 3^n + 1$.` },
              ],
              explain: r`$3a_{n-1} - 2 = 3(3^n + 1) - 2 = 3^{n+1} + 3 - 2 = 3^{n+1} + 1 = a_n$ ✓. Junto con $a_0 = 4$ ✓, la inducción demuestra la fórmula para cada $n$.`,
            },
            {
              type: 'numeric',
              title: "Un millón de movimientos",
              prompt: r`La Torre de Hanoi con discos $n$ necesita movimientos $2^n - 1$. ¿Cuál es la menor cantidad de discos que necesitan **más de un millón** de movimientos?`,
              unit: "discos",
              answer: 20,
              wrong: [{ v: 19, why: r`$2^{19} - 1 = 524{,}287$: aún no es un millón.` }],
              explain: r`$2^{19} - 1 = 524{,}287$ se queda corto, pero $2^{20} - 1 = 1{,}048{,}575$ pasa del millón: **20 discos**. La forma cerrada responde a esto instantáneamente; pasar por la recurrencia requeriría 20 rondas de duplicación.`,
            },
            {
              type: 'interactive',
              title: "Ajustar la forma cerrada",
              body: r`La recurrencia $a_n = 3a_{n-1} - 2$ con $a_0 = 5$ tiene un punto fijo en $1$ (desde $1 = 3 \times 1 - 2$), así que pruebe con $a_n = A \cdot 3^n + 1$. Los puntos son los términos verdaderos. Elige $A$ para que la curva pase por todos ellos.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 5.3, ymin: 0, ymax: 1000, grid: false, height: 280, axes: { xlabel: 'n', ylabel: 'a_n', xticks: 1, yticks: 200 },
                params: { A: { min: 0, max: 8, step: 0.5, value: 2, label: 'A', color: 'coral', format: (v) => v.toFixed(1) } },
                curves: [{ f: (x, p) => p.A * 3 ** x + 1, color: 'coral', width: 2.5 }],
                extra: ({ plot, s }) => { let a = 5; const out = []; for (let n = 0; n <= 5; n++) { out.push(s('circle', { cx: plot.X(n), cy: plot.Y(Math.min(a, 1100)), r: 6, class: 'fl-violet' })); a = 3 * a - 2; } return out; },
                readout: (p) => { let a = 5; const t = [], g = []; for (let n = 0; n <= 5; n++) { t.push(a); g.push(p.A * 3 ** n + 1); a = 3 * a - 2; } return `verdadero: ${t.join(', ')} · fórmula: ${g.map((v) => fix(v, 1)).join(', ')}`; },
                goal: (p) => p.A === 4,
                hint: "En n = 0 la fórmula da A + 1, y eso debe ser igual a 5.",
                solution: { A: 4 },
              },
              explain: r`$A = 4$, entonces $a_n = 4 \cdot 3^n + 1$. El valor inicial corrige $A$; el punto fijo fija el $+1$. Cada recurrencia lineal $a_n = r\,a_{n-1} + c$ (con $r \ne 1$) funciona de esta manera: una parte geométrica más una constante.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Tu propia forma cerrada",
              prompt: r`La recurrencia $b_n = 2b_{n-1} + 3$ con $b_0 = 0$ da $0, 3, 9, 21, 45, \dots$. Estos son $3(2^n - 1)$. ¿Qué es $b_{10}$?`,
              answer: 3 * (2 ** 10 - 1),
              wrong: [{ v: 3 * 2 ** 10, why: "Resta 1 antes de multiplicar: 3(2¹⁰ − 1)." }],
              explain: r`$3(1024 - 1) = 3069$. La recurrencia de la Torre de Hanoi tiene la misma forma: $M(n) = 2M(n-1) + 1$ da $2^n - 1$.`,
            },
          ],
          recap: [
            "Una recurrencia define términos de términos anteriores. Una forma cerrada les da directamente.",
            "Adivina a partir de los primeros términos y luego prueba por inducción.",
            r`$a_n = 3a_{n-1} - 2$, $a_0 = 4$ da $a_n = 3^{n+1} + 1$.`,
          ],
        },
      ],
    },
    {
      title: "Recurrencias famosas",
      summary: "Fibonacci y Collatz.",
      lessons: [
        {
          id: 'binet',
          title: "Una fórmula para Fibonacci",
          summary: "La fórmula de Binet",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Adivina una exponencial",
              body: r`La regla de Fibonacci es $F_n = F_{n-1} + F_{n-2}$, con $F_0 = 0$, $F_1 = 1$. Prueba $F_n = x^n$: luego $x^n = x^{n-1} + x^{n-2}$, entonces $x^2 = x + 1$, dando
$$x = \varphi = \frac{1 + \sqrt5}{2} \approx 1.618 \qquad\text{or}\qquad x = \psi = \frac{1 - \sqrt5}{2} \approx -0.618$$
Cualquier combinación de $\varphi^n$ y $\psi^n$ obedece la regla. Al hacer coincidir $F_0 = 0$ y $F_1 = 1$ se obtiene la **fórmula de Binet**:
$$F_n = \frac{\varphi^n - \psi^n}{\sqrt5}$$`,
            },
            {
              type: 'numeric',
              title: "Compruébalo",
              prompt: r`Desde $|\psi| < 1$, el término $\psi^n$ se reduce rápidamente, por lo que $F_n$ es el número entero más cercano a $\varphi^n/\sqrt5$. Calcula $\varphi^{10}/\sqrt5$ y redondeelo: ¿qué es $F_{10}$?`,
              answer: 55,
              wrong: [{ v: 89, why: r`Ese es $F_{11}$. Comprueba: $\varphi^{10} \approx 122.99$, dividido por $\sqrt5 \approx 2.236$.` }, { v: 123, why: r`Ese es el propio $\varphi^{10}$. Dividir por $\sqrt5$.` }],
              explain: r`$\varphi^{10} \approx 122.99$ y $122.99 / 2.236 \approx 55.004$, que se redondea a **55** ✓ ($0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55$). ¡Los números irracionales se combinan para dar números enteros siempre!`,
            },
            {
              type: 'numeric',
              title: "Enfoque de razones φ",
              prompt: r`Calcula $\frac{F_{13}}{F_{12}} = \frac{233}{144}$ con 4 decimales.`,
              answer: 233 / 144,
              tol: 0.00006,
              wrong: [{ v: 144 / 233, tol: 0.0001, why: "Divide el mayor por el menor." }],
              explain: r`$\frac{233}{144} \approx 1.6181$, mientras que $\varphi \approx 1.6180$. Desde $\psi^n \to 0$, la proporción de términos consecutivos tiende a $\varphi$, la tasa de crecimiento dominante.`,
            },
            {
              type: 'mcq',
              title: "Mismo método, nueva regla",
              prompt: r`Para la recurrencia $a_n = a_{n-1} + 2a_{n-2}$, ¿qué ecuación da las posibles tasas de crecimiento $x$?`,
              choices: [
                { t: r`$x^2 = x + 2$, entonces $x = 2$ o $x = -1$`, ok: true },
                { t: r`$x^2 = 2x + 1$`, why: r`Sustituya $a_n = x^n$: $x^n = x^{n-1} + 2x^{n-2}$, luego divida por $x^{n-2}$.` },
                { t: r`$x = 3$`, why: r`Sustituye $x^n$ en la regla y divide por $x^{n-2}$ para obtener una cuadrática.` },
              ],
              explain: r`$x^2 = x + 2$ factoriza como $(x - 2)(x + 1) = 0$. Entonces $a_n = A \cdot 2^n + B(-1)^n$, con $A$ y $B$ fijados por los valores iniciales. Este método de "ecuación característica" resuelve cada recurrencia lineal con coeficientes constantes, y es la misma idea que los valores propios en álgebra lineal.`,
            },
            {
              type: 'interactive',
              title: "La proporción mágica",
              body: r`Prueba $F_n = r^n$ en $F_n = F_{n-1} + F_{n-2}$. Al dividir por $r^{n-2}$ queda $r^2 = r + 1$, es decir, $r^2 - r - 1 = 0$. Encuentra el $r$ positivo que lo hace funcionar.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2.5, ymin: -1.5, ymax: 2.5, grid: false, height: 260, axes: { xlabel: 'r', ylabel: 'r² − r − 1', xticks: 0.5, yticks: 0.5 },
                params: { r: { min: 0, max: 2.5, step: 0.001, value: 1.2, label: 'r', color: 'coral', format: (v) => v.toFixed(3) } },
                curves: [{ f: (x) => x * x - x - 1, color: 'violet', width: 3 }],
                points: [{ x: (p) => p.r, y: (p) => p.r * p.r - p.r - 1, color: 'coral' }],
                readout: (p) => `r² = **${(p.r * p.r).toFixed(3)}** · r + 1 = **${(p.r + 1).toFixed(3)}** · términos r³, r⁴, r⁵: ${[3, 4, 5].map((k) => (p.r ** k).toFixed(2)).join(', ')} (¿es cada uno la suma de los dos anteriores?)`,
                goal: (p) => Math.abs(p.r - 1.618) < 0.004,
                hint: "Encuentra dónde la curva cruza cero.",
                solution: { r: 1.618 },
              },
              explain: r`$r = \frac{1 + \sqrt5}{2} \approx 1.618$, la proporción áurea $\varphi$. La otra raíz, $\psi = \frac{1 - \sqrt5}{2} \approx -0.618$, también funciona, y la fórmula de Binet las combina: $F_n = \frac{\varphi^n - \psi^n}{\sqrt5}$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El vigésimo número de Fibonacci",
              prompt: r`La fórmula de Binet dice que $F_n$ es el número entero más cercano a $\frac{\varphi^n}{\sqrt5}$, con $\varphi \approx 1.618$. ¿Qué es $F_{20}$?`,
              answer: 6765,
              explain: r`$\frac{1.618^{20}}{2.236} \approx 6765.0$: exacto al número entero más cercano, como siempre, porque el otro término $\frac{\psi^n}{\sqrt5}$ (con $\psi \approx -0.618$) se reduce a casi nada.`,
            },
          ],
          recap: [
            r`Prueba $a_n = x^n$ para convertir una recurrencia lineal en una ecuación polinómica.`,
            r`Binet: $F_n = (\varphi^n - \psi^n)/\sqrt5$.`,
            r`$F_n$ es el número entero más cercano a $\varphi^n/\sqrt5$.`,
          ],
        },
        {
          id: 'collatz',
          title: "La conjetura de Collatz",
          summary: "Una regla simple que nadie entiende",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "Mitad o triple más uno",
              body: r`Elige cualquier número entero positivo. Si es par, divídalo a la mitad. Si es impar, triplícalo y suma 1. Repita. Por ejemplo:
$$6 \to 3 \to 10 \to 5 \to 16 \to 8 \to 4 \to 2 \to 1$$
La **conjetura de Collatz** (1937) dice que todo número inicial eventualmente llega a 1.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Números de granizo",
              body: r`Elige un número inicial y observe su trayectoria (trazada en una escala logarítmica). Los valores suben y bajan como granizo en una nube de tormenta.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 120, ymin: 0, ymax: 4.2, grid: 10, gridY: 1, height: 300, padL: 60, axes: { xlabel: "paso", ylabel: "valor", yfmt: (v) => `${10 ** v}` },
                params: { n: { min: 2, max: 100, step: 1, value: 27, label: "empezar", color: 'violet', format: (v) => `${v}` } },
                extra: ({ plot, p, s }) => {
                  const seq = collatz(p.n);
                  const d = seq.map((v, i) => `${i ? 'L' : 'M'}${plot.X(i).toFixed(1)} ${plot.Y(Math.log10(v)).toFixed(1)}`).join('');
                  return [s('path', { d, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }), ...seq.map((v, i) => s('circle', { cx: plot.X(i), cy: plot.Y(Math.log10(v)), r: 2.5, class: v % 2 ? 'fl-coral' : 'fl-blue' }))];
                },
                readout: (p) => {
                  const seq = collatz(p.n);
                  return `inicio ${p.n}: llega a 1 después de los pasos **${seq.length - 1}**, alcanzando un máximo en **${Math.max(...seq).toLocaleString('es-ES')}**`;
                },
              },
              after: r`A partir del 27, el camino sube hasta 9232 y toma 111 pasos antes de caer finalmente a 1. Los números vecinos pueden comportarse de manera completamente diferente: 28 requiere solo 18 pasos.`,
            },
            {
              type: 'numeric',
              title: "Cuenta los pasos",
              prompt: r`¿Cuántos pasos se necesitan para llegar del 7 al 1?`,
              unit: "pasos",
              answer: 16,
              wrong: [{ v: 17, why: "Cuenta las flechas, no los números: 7 → 22 → 11 → … → 1." }, { v: 52, why: "Ese es el valor más alto alcanzado, no la cantidad de pasos." }],
              explain: r`$7 \to 22 \to 11 \to 34 \to 17 \to 52 \to 26 \to 13 \to 40 \to 20 \to 10 \to 5 \to 16 \to 8 \to 4 \to 2 \to 1$: **16** pasos.`,
            },
            {
              type: 'numeric',
              title: "A partir de 6",
              prompt: r`¿Cuántos pasos toma la regla de Collatz (reducir a la mitad si es par, $3n + 1$ si es impar) para pasar de 6 a 1?`,
              unit: "pasos",
              answer: 8,
              wrong: [{ v: 7, why: r`Cuenta las flechas: hay ocho movimientos.` }],
              explain: r`$6 \to 3 \to 10 \to 5 \to 16 \to 8 \to 4 \to 2 \to 1$: **8** pasos. Cerca de allí, la 27 sube 111 escalones y en el camino sube hasta el 9232.`,
            },
            {
              type: 'numeric',
              title: "El viaje de nueve",
              prompt: r`A partir del 9, ¿cuántos pasos toma la regla de Collatz para llegar al 1? (Pista: busca un número cuya ruta ya conoces).`,
              answer: 19,
              wrong: [{ v: 16, why: r`Esa es la cuenta desde 7. Cuenta primero los pasos del 9 al 7.` }],
              explain: r`$9 \to 28 \to 14 \to 7$ da 3 pasos, y del 7 ya sabemos que son 16 más: **19 pasos** en total. Los caminos se fusionan como ríos, razón por la cual mapearlos todos (el "árbol de Collatz") es tan tentador y tan difícil.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Está demostrado?",
              prompt: r`Las computadoras han verificado cada número inicial hasta aproximadamente $2.95 \times 10^{20}$, y todos llegan a 1. ¿Está demostrada la conjetura?`,
              choices: [
                { t: "No: al comprobar los ejemplos, por muchos que sean, no se puede descartar un contraejemplo más adelante.", ok: true },
                { t: "Sí: eso es evidencia más que suficiente.", why: "En matemáticas, un patrón no se demuestra hasta que se demuestra para cada número. ¡Recuerda el patrón de regiones circulares que se rompió en 6!" },
                { t: "Fue desmentido en 2019.", why: "Nunca se ha encontrado ningún contraejemplo. En 2019, Terence Tao demostró que “casi todos” los números se acercan a 1, pero no todos lo alcanzan." },
              ],
              explain: r`A pesar de las enormes búsquedas informáticas y los profundos resultados parciales (como el teorema de Terence Tao de 2019 de que casi todos los números iniciales acaban siendo muy pequeños), nadie puede demostrar que **todos** los números llegan a 1. Según se informa, el matemático Paul Erdős dijo que las matemáticas aún no están preparadas para este tipo de problemas.`,
            },
          ],
          recap: [
            "Collatz: reduce a la mitad los pares, triplica las probabilidades y suma 1. ¿Todos los números llegan a 1?",
            "Los caminos suben y bajan de forma impredecible: 27 da 111 pasos.",
            "Verificado en números enormes, pero aún no probado.",
          ],
        },
      ],
    },
    {
      title: "Recursión en el trabajo",
      summary: "Estados estacionarios y contando.",
      lessons: [
        {
          id: 'steady',
          title: "Estados estacionarios",
          summary: "Donde se asienta una recurrencia",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "Dosis repetidas",
              body: r`Un paciente toma una dosis $D$ de medicamento cada mañana y el cuerpo elimina la mitad del medicamento en el torrente sanguíneo cada día. Si $a_n$ es la cantidad justo después de la dosis $n$:
$$a_n = \tfrac12 a_{n-1} + D$$
El nivel sube, pero más lentamente cada día, estabilizándose en un **estado estable** $a^*$ donde $a^* = \frac12 a^* + D$.`,
            },
            {
              type: 'numeric',
              title: "El nivel estable",
              prompt: r`Con una dosis diaria de 100 mg, ¿cuál es la cantidad en estado estacionario justo después de cada dosis?`,
              unit: 'mg',
              answer: 200,
              wrong: [{ v: 100, why: r`Resuelve $a^* = \frac12 a^* + 100$.` }, { v: 50, why: "El nivel aumenta más allá de una sola dosis." }],
              explain: r`$\frac12 a^* = 100$, entonces $a^* = 200$ mg. Cada día se retira la mitad de los 200 mg (100 mg) y la nueva dosis la reemplaza exactamente.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Elige la dosis",
              prompt: r`Un médico quiere que el nivel justo después de cada dosis se establezca en **300 mg**. Elige la dosis diaria.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 12, ymin: 0, ymax: 450, grid: 1, gridY: 50, height: 260, padL: 48, axes: { xlabel: "dia", ylabel: "cantidad después de la dosis (mg)" },
                params: { D: { min: 50, max: 220, step: 5, value: 100, label: "dosis", color: 'violet', format: (v) => `${v} mg` } },
                curves: [{ f: () => 300, color: 'coral', dash: true, width: 1.5 }],
                extra: ({ plot, p, s }) => {
                  const pts = Array.from({ length: 13 }, (_, n) => [n, drug(p.D, n)]);
                  return [s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x)} ${plot.Y(y)}`).join(''), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 2.5 }), ...pts.map(([x, y]) => s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 4, class: 'fl-violet' }))];
                },
                readout: (p) => `dosis ${p.D} mg: nivel del día 12 ${drug(p.D, 12).toFixed(0)} mg, rumbo a **${2 * p.D} mg**`,
                goal: (p) => p.D === 150,
                hint: r`El estado estacionario es $2D$.`,
                solution: { D: 150 },
              },
              explain: r`$D = 150$ mg da $a^* = 300$ mg. Observa que el nivel se acerca al 1% del estado estable en aproximadamente una semana: la brecha se reduce a la mitad cada día. A veces, los médicos administran una primera "dosis de carga" mayor para alcanzar el nivel estable de inmediato.`,
            },
            {
              type: 'explain',
              title: "La regla general",
              body: r`Para $a_n = k\,a_{n-1} + c$ con $|k| < 1$, el estado estable es
$$a^* = \frac{c}{1 - k}$$
y la distancia desde él se reduce en un factor $k$ en cada paso: $a_n - a^* = k^n(a_0 - a^*)$. Si $|k| > 1$, la distancia **crece** y no hay forma de establecerse.`,
            },
            {
              type: 'numeric',
              title: "Una piscifactoría",
              prompt: r`Un lago pierde el 20% de sus peces cada año y cada primavera se añaden 400 peces jóvenes. ¿En qué población se asienta? ($k = 0.8$.)`,
              unit: "pez",
              answer: 2000,
              wrong: [{ v: 500, why: r`$a^* = \frac{400}{1 - 0.8} = \frac{400}{0.2}$.` }, { v: 320, why: "El estado estacionario es el nivel donde las pérdidas son iguales a las adiciones." }],
              explain: r`Peces $\frac{400}{0.2} = 2000$: de ese tamaño, el 20% (400) mueren cada año, equilibrando exactamente los 400 añadidos.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Sobrepasar",
              prompt: r`¿Qué hace la secuencia $a_n = -0.5\,a_{n-1} + 6$, a partir de $a_0 = 0$?`,
              choices: [
                { t: "Se sobrepasa hacia adelante y hacia atrás alrededor de las 4, acercándose cada vez", ok: true },
                { t: "Aumenta constantemente a 4", why: "Con k negativo, cada paso invierte el signo de la brecha: 0, 6, 3, 4,5, 3,75,…" },
                { t: "Corre hacia el infinito", why: "|k| = 0,5 < 1, por lo que se estabiliza." },
              ],
              explain: r`$a^* = \frac{6}{1.5} = 4$, y los términos van $0, 6, 3, 4.5, 3.75, 4.125, \dots$, zigzagueando hacia adentro. La retroalimentación negativa con un retraso a menudo se excede de esta manera, desde los termostatos hasta las economías.`,
            },
          ],
          recap: [
            r`$a_n = ka_{n-1} + c$ se establece en $a^* = c/(1 - k)$ cuando $|k| < 1$.`,
            r`La brecha se reduce en un factor $k$ en cada paso; zig-zags negativos $k$.`,
            "Las dosis repetidas de fármaco se acumulan hasta un estado estable.",
          ],
        },
        {
          id: 'counting',
          title: "Contando recursivamente",
          summary: "Azulejos, cuerdas y soportes.",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Dominó",
              body: r`¿De cuántas maneras se puede colocar una tira $2 \times n$ con fichas de dominó $1 \times 2$? Mira el extremo derecho: o es una ficha de dominó **vertical** (dejando una tira $2 \times (n-1)$) o dos fichas de dominó **horizontales** apiladas (dejando $2 \times (n-2)$). entonces
$$T(n) = T(n-1) + T(n-2), \qquad T(1) = 1,\ T(2) = 2$$
¡Otra vez los números de Fibonacci!`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Trece mosaicos",
              prompt: r`Cambia la longitud de la tira para ver cada mosaico. Encuentra la longitud que tiene exactamente **13** mosaicos.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 22, ymin: 0, ymax: 14, grid: false, axes: false, height: 320,
                params: { n: { min: 1, max: 8, step: 1, value: 3, label: "longitud", color: 'violet' } },
                extra: ({ plot, p, s }) => {
                  const T = tilings(p.n), els = [], u = Math.min(plot.X(1) - plot.X(0), 26);
                  if (T.length > 13) return [s('text', { x: plot.X(11), y: plot.Y(7), 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(18px * var(--fs, 1)), var(--fmin, 0px))', text: `Mosaicos ${T.length}: ¡demasiados para dibujar!` })];
                  T.forEach((t, idx) => {
                    const col = idx % 3, row = Math.floor(idx / 3), x0 = plot.X(0.3 + col * 7.3), y0 = plot.Y(13.6 - row * 2.75);
                    let x = 0;
                    for (const ch of t) {
                      if (ch === 'V') { els.push(s('rect', { x: x0 + x * u + 1, y: y0 + 1, width: u - 2, height: 2 * u - 2, rx: 3, class: 'fl-blue' })); x += 1; }
                      else { els.push(s('rect', { x: x0 + x * u + 1, y: y0 + 1, width: 2 * u - 2, height: u - 2, rx: 3, class: 'fl-coral' }), s('rect', { x: x0 + x * u + 1, y: y0 + u + 1, width: 2 * u - 2, height: u - 2, rx: 3, class: 'fl-coral' })); x += 2; }
                    }
                  });
                  return els;
                },
                readout: (p) => `una tira 2 × ${p.n} tiene mosaicos **${tileCount(p.n)}**`,
                goal: (p) => tileCount(p.n) === 13,
                hint: "Las cuentas van 1, 2, 3, 5, 8,…",
                solution: { n: 6 },
              },
              explain: r`La longitud 6 tiene 13 mosaicos: 8 que terminan en un dominó vertical (mosaicos de longitud 5) más 5 que terminan en un par horizontal (mosaicos de longitud 4). Dividiendo por "¿cómo termina?" es el movimiento recursivo clave.`,
            },
            {
              type: 'numeric',
              title: "Una tira más larga",
              prompt: r`¿Cuántos mosaicos de dominó tiene una tira $2 \times 10$?`,
              answer: tileCount(10),
              wrong: [{ v: 55, why: "Cuidado con los valores iniciales: T(1) = 1, T(2) = 2, por lo que T(10) está un paso más adelante." }, { v: 1024, why: "No todas las elecciones son independientes; utilizar la recurrencia." }],
              explain: r`1, 2, 3, 5, 8, 13, 21, 34, 55, **89**.`,
            },
            {
              type: 'explain',
              title: "Soportes equilibrados",
              body: r`¿De cuántas maneras se pueden combinar correctamente los pares de soportes $n$? Para 3 pares: ((())), (()()), (())(), ()(()), ()(()): cinco formas.

Dividido por lo que encierra el **primer** corchete: contiene una disposición equilibrada de los pares $k$, seguida de una disposición equilibrada de los $n - 1 - k$ restantes. Eso da los **números catalanes**:
$$C_n = \sum_{k=0}^{n-1} C_k\, C_{n-1-k}, \qquad C_0 = 1$$
Van 1, 1, 2, 5, 14, 42,…`,
            },
            {
              type: 'numeric',
              title: "Cuatro pares",
              prompt: r`Usando $C_0 = 1$, $C_1 = 1$, $C_2 = 2$, $C_3 = 5$, calcule $C_4 = C_0C_3 + C_1C_2 + C_2C_1 + C_3C_0$.`,
              answer: 14,
              wrong: [{ v: 10, why: "Suma los cuatro productos: 5 + 2 + 2 + 5." }],
              explain: r`$5 + 2 + 2 + 5 = 14$. Los números catalanes también cuentan las formas de triangular un polígono, las formas de los árboles binarios y los zig-zags de cadenas montañosas que nunca se sumergen por debajo del nivel del mar.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Triangulaciones",
              prompt: r`Un hexágono convexo se puede cortar en triángulos dibujando diagonales que no se crucen. ¿Cuántas maneras hay? (Los números catalanes cuentan triangulaciones: un polígono de lados $(n + 2)$ tiene $C_n$).`,
              cols: 4,
              choices: [
                { t: '14', ok: true },
                { t: '5', why: "Eso es un pentágono (n = 3). Un hexágono tiene n = 4." },
                { t: '6', why: "Utiliza el número catalán C₄." },
                { t: '42', why: "Eso es un heptágono (C₅)." },
              ],
              explain: r`Un hexágono tiene lados $6 = 4 + 2$, entonces triangulaciones $C_4 = 14$. Euler los contó en 1751, mucho antes que el catalán, y la misma división recursiva (fijar un borde, elegir el triángulo en él) da la recurrencia.`,
            },
          ],
          recap: [
            "Dividir por cómo termina (o comienza) un objeto para encontrar una recurrencia.",
            r`Los mosaicos de dominó de una tira $2 \times n$ siguen a Fibonacci.`,
            "Los números catalanes cuentan paréntesis equilibrados, triangulaciones y árboles.",
          ],
        },
        {
          id: 'dragon',
          title: "La curva del dragón",
          summary: "Doblar papel, recursivamente",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Doblar, doblar, doblar",
              body: r`Toma una tira de papel y dóblala por la mitad, luego otra vez por la mitad, siempre doblando de la misma manera. Despliégala de modo que cada pliegue forme un ángulo recto: la tira traza un camino en zigzag. Después de muchos pliegues, se convierte en un famoso fractal, la **curva del dragón** (descubierta por los físicos de la NASA John Heighway, Bruce Banks y William Harter en la década de 1960).

La recursión: los giros después de que $n + 1$ se pliegue son los giros después de que $n$ se pliegue, luego un giro a la derecha, luego los giros anteriores **invertidos y volteados** (izquierda ↔ derecha).`,
            },
            {
              type: 'numeric',
              title: "Contando pliegues",
              prompt: r`Cada pliegue duplica el número de capas, por lo que después de los pliegues $n$, la tira tiene segmentos $2^n$. ¿Cuántos pliegues quedan después de 3 pliegues?`,
              answer: 7,
              wrong: [{ v: 8, why: r`Los segmentos $2^3 = 8$ están separados por pliegues $8 - 1$.` }],
              explain: r`Segmentos $2^3 = 8$ con pliegues $8 - 1 = 7$ entre ellos. En general $2^n - 1$.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Hacer crecer el dragón",
              prompt: r`Aumenta el número de pliegues y observa cómo aparece el dragón. Encuentra el número de pliegues que da exactamente **255 pliegues**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1, xmax: 1, ymin: -1, ymax: 1, grid: false, axes: false, maxWidth: 420, pad: 6,
                params: { n: { min: 1, max: 14, step: 1, value: 5, label: "pliegues", color: 'violet' } },
                extra: ({ plot, p, s }) => { let T = []; for (let k = 0; k < p.n; k++) T = [...T, 1, ...T.slice().reverse().map((x) => -x)]; let x = 0, y = 0, dx = 1, dy = 0; const P = [[0, 0]]; for (const t of [0, ...T]) { if (t === 1) [dx, dy] = [dy, -dx]; else if (t === -1) [dx, dy] = [-dy, dx]; x += dx; y += dy; P.push([x, y]); } const xs = P.map((q) => q[0]), ys = P.map((q) => q[1]), mx = (Math.min(...xs) + Math.max(...xs)) / 2, my = (Math.min(...ys) + Math.max(...ys)) / 2, sc = 1.8 / Math.max(1, Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)); return [s('path', { d: P.map(([a, b], i) => `${i ? 'L' : 'M'}${plot.X((a - mx) * sc).toFixed(1)} ${plot.Y((b - my) * sc).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--violet)', 'stroke-width': p.n > 10 ? 1 : 2, 'stroke-linejoin': 'round' })]; },
                readout: (p) => { let T = []; for (let k = 0; k < Math.min(p.n, 5); k++) T = [...T, 1, ...T.slice().reverse().map((x) => -x)]; return `Pliegues ${p.n}: **segmentos ${2 ** p.n}**, pliegues ${2 ** p.n - 1} · giros: ${T.slice(0, 15).map((t) => (t === 1 ? 'R' : 'L')).join(' ')}${2 ** p.n - 1 > 15 ? ' …' : ''}`; },
                goal: (p) => p.n === 8,
                hint: r`$2^n - 1 = 255$.`,
                solution: { n: 8 },
              },
              explain: r`$2^8 - 1 = 255$, entonces **8 pliegues**. Sorprendentemente, la curva nunca se cruza a sí misma y sus copias encajan para formar mosaicos en todo el plano. (El papel real sólo se puede doblar unas 7 u 8 veces, pero la recursión continúa para siempre).`,
            },
            { /*anim:recursion*/
              type: 'explain',
              kicker: "Explora",
              title: "Desplegando el dragón",
              body: r`Aquí hay otra forma de ver el dragón. Toma la curva hasta el momento, haga una copia y gírela alrededor de su **punto final** un cuarto de vuelta. Las dos mitades juntas son la siguiente curva. Repetir.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1, xmax: 1, ymin: -0.75, ymax: 0.75, grid: false, axes: false, maxWidth: 560,
                animate: { param: 't', speed: 0.6, max: 11.5, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const L = Math.min(10, Math.floor(p.t)), u = Math.min(1, (p.t - L) / 0.75), e = L >= 10 ? 0 : u * u * (3 - 2 * u);
                  // the curve after L unfoldings, as a list of points
                  let pts = [[0, 0], [1, 0]];
                  for (let k = 0; k < L; k++) {
                    const [ex, ey] = pts[pts.length - 1];
                    pts = pts.concat(pts.slice(0, -1).reverse().map(([x, y]) => [ex + (y - ey), ey - (x - ex)]));
                  }
                  const [ex, ey] = pts[pts.length - 1], a = (-Math.PI / 2) * e;
                  const copy = pts.slice(0, -1).reverse().map(([x, y]) => [ex + (x - ex) * Math.cos(a) - (y - ey) * Math.sin(a), ey + (x - ex) * Math.sin(a) + (y - ey) * Math.cos(a)]);
                  // fit what is drawn into the view (it changes smoothly, so the zoom does too)
                  const all = L < 10 ? pts.concat(copy) : pts;
                  const xs = all.map((q) => q[0]), ys = all.map((q) => q[1]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
                  const sc = 0.9 / Math.max((Math.max(...xs) - Math.min(...xs)) / 2, (Math.max(...ys) - Math.min(...ys)) / 1.5, 1e-9);
                  const P = ([x, y]) => `${plot.X((x - cx) * sc).toFixed(1)} ${plot.Y((y - cy) * sc).toFixed(1)}`;
                  const w = Math.max(1, 3.5 - 0.3 * L);
                  return [
                    s('path', { d: 'M' + pts.map(P).join('L'), fill: 'none', stroke: 'var(--blue)', 'stroke-width': w, 'stroke-linejoin': 'round' }),
                    L < 10 ? s('path', { d: 'M' + [[ex, ey], ...copy].map(P).join('L'), fill: 'none', stroke: 'var(--coral)', 'stroke-width': w, 'stroke-linejoin': 'round' }) : null,
                    s('circle', { cx: plot.X((ex - cx) * sc), cy: plot.Y((ey - cy) * sc), r: 5, class: 'fl-ink' }),
                  ];
                },
                readout: (p) => { const L = Math.min(10, Math.floor(p.t)); return `Segmentos ${2 ** L}${L < 10 ? `, balanceando una copia para hacer ${2 ** (L + 1)}` : ''}`; },
              },
              after: r`Hacer girar una copia alrededor del punto final es exactamente lo que hace al desplegar la tira de papel: cada pliegue se abre en ángulo recto y la segunda mitad de la tira es la primera mitad girada. Después de 10 vueltas hay 1024 segmentos y la curva nunca se cruza a sí misma. Incluso se pueden unir cuatro dragones, nariz con nariz, para revestir todo el avión.`,
            },
            {
              type: 'mcq',
              title: "La siguiente secuencia",
              prompt: r`Después de 2 pliegues, los giros son R R L. Usando "giros anteriores, luego R, luego los giros anteriores invertidos y volteados", ¿cuáles son los giros después de 3 pliegues?`,
              choices: [
                { t: 'R R L R R L L', ok: true },
                { t: 'R R L R R R L', why: r`Invierte R R L para obtener L R R, luego voltea cada turno: R L L.` },
                { t: 'R R L R L R R', why: r`Esa es la reversión sin invertir. Cada turno también debe intercambiar R ↔ L.` },
              ],
              explain: r`R R L, luego R, luego R R L invertido (L R R) y volteado (R L L): **R R L R R L L**. Al desplegar una tira doblada, recorre la segunda mitad hacia atrás, con cada pliegue hacia el otro lado.`,
            },
            {
              type: 'numeric',
              title: "¿Qué tan larga es la lista?",
              prompt: r`¿Cuántas vueltas hay en la secuencia después de 10 pliegues?`,
              answer: 1023,
              explain: r`Uno por pliegue: $2^{10} - 1 = 1{,}023$ vueltas, cada R o L. La longitud aproximadamente se duplica con cada pliegue: $t_{n+1} = 2t_n + 1$.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Cualquier turno",
              prompt: r`Hay un atajo para el turno $k$: escribe $k = 2^j \times q$ con $q$ impar. El turno es **R** si $q$ deja el resto 1 al dividirlo por 4, y **L** si deja el resto 3. ¿Cuál es el turno número 12?`,
              choices: [
                { t: 'L', ok: true },
                { t: 'R', why: r`$12 = 4 \times 3$, entonces $q = 3$, que deja el resto 3 cuando se divide por 4.` },
              ],
              explain: r`$12 = 2^2 \times 3$ y $3 \equiv 3 \pmod 4$, por lo que el turno 12 es **L**. Comprueba la secuencia cuádruple R R L R R L L R R R L L R L L: el turno 12 es de hecho L.`,
            },
          ],
          recap: [
            "Al desplegar una tira doblada n veces se obtienen 2ⁿ − 1 vueltas en ángulo recto.",
            "Siguiente secuencia = anterior, R, anterior invertida y volteada.",
            "El límite es la curva del dragón, que nunca se cruza y enlosa el plano.",
          ],
        },
      ],
    },
  ],
};
