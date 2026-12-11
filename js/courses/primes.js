import { fix } from '../lib/svg.js';
const r = String.raw;
const N = 2000;
const SIEVE = (() => {
  const isP = new Array(N + 1).fill(true);
  isP[0] = isP[1] = false;
  for (let i = 2; i * i <= N; i++) if (isP[i]) for (let j = i * i; j <= N; j += i) isP[j] = false;
  return isP;
})();
const PI = (() => {
  const c = [0];
  for (let i = 1; i <= N; i++) c.push(c[i - 1] + (SIEVE[i] ? 1 : 0));
  return c;
})();

// number of ways to write even n as p + q with p ≤ q primes
const goldbachWays = (n) => { let c = 0; for (let p = 2; p <= n / 2; p++) if (SIEVE[p] && SIEVE[n - p]) c++; return c; };
// Ulam spiral: coordinates of the k-th number (k = 0 at the centre)
const spiralXY = (k) => { if (k === 0) return [0, 0]; const ring = Math.ceil((Math.sqrt(k + 1) - 1) / 2), side = 2 * ring, start = (2 * ring - 1) ** 2, off = k - start; if (off < side) return [ring, -ring + 1 + off]; if (off < 2 * side) return [ring - 1 - (off - side), ring]; if (off < 3 * side) return [-ring, ring - 1 - (off - 2 * side)]; return [-ring + 1 + (off - 3 * side), -ring]; };
const isPrime = (n) => { if (n < 2) return false; if (n <= N) return SIEVE[n]; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
const powmod = (a, e, m) => { let r = 1n, b = BigInt(a) % BigInt(m), x = BigInt(e); const M = BigInt(m); while (x > 0n) { if (x & 1n) r = (r * b) % M; b = (b * b) % M; x >>= 1n; } return Number(r); };

const gcd = (a, b) => (b ? gcd(b, a % b) : a);
// Ulam spiral picture: start, start+1, … spiral out from the centre; primes are dark squares
const ulamExtra = ({ plot, s }, start, rings, diag) => {
  const w = plot.X(1) - plot.X(0), q = w * 0.45, els = [];
  const total = (2 * rings + 1) ** 2;
  let d = '';
  for (let k = 0; k < total; k++) if (isPrime(start + k)) { const [x, y] = spiralXY(k); d += `M${(plot.X(x) - q).toFixed(1)} ${(plot.Y(y) - q).toFixed(1)}h${(2 * q).toFixed(1)}v${(2 * q).toFixed(1)}h${(-2 * q).toFixed(1)}z`; }
  els.push(s('rect', { x: plot.X(-rings - 0.5), y: plot.Y(rings + 0.5), width: (2 * rings + 1) * w, height: (2 * rings + 1) * w, fill: 'var(--surface-2)', stroke: 'var(--line)' }));
  if (diag) els.push(s('line', { x1: plot.X(-rings - 0.5), y1: plot.Y(-rings - 0.5), x2: plot.X(rings + 0.5), y2: plot.Y(rings + 0.5), stroke: 'var(--coral)', 'stroke-width': Math.max(w, 3), opacity: 0.3 }));
  els.push(s('path', { d, fill: 'var(--blue)' }));
  if (rings <= 4) {
    let path = '';
    for (let k = 0; k < total; k++) { const [x, y] = spiralXY(k); path += `${k ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`; }
    els.push(s('path', { d: path, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1, opacity: 0.5 }));
    for (let k = 0; k < total; k++) { const [x, y] = spiralXY(k); const pr = isPrime(start + k); els.push(s('text', { x: plot.X(x), y: plot.Y(y) + 5, 'text-anchor': 'middle', style: `font-size:max(calc(${rings <= 3 ? 15 : 13}px * var(--fs, 1)), var(--fmin, 0px));font-weight:${pr ? 700 : 400}`, fill: pr ? '#fff' : 'var(--ink-2)', text: String(start + k) })); }
  }
  const [sx, sy] = spiralXY(0);
  els.push(s('rect', { x: plot.X(sx) - q, y: plot.Y(sy) - q, width: 2 * q, height: 2 * q, fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2.5 }));
  return els;
};
const diagPrimes = (start, rings) => { let c = 0; for (let n = 0; n <= 2 * rings; n++) if (isPrime(start + n * n + n)) c++; return c; };
// lattice points with x² + y² = n
const latticeOn = (n) => { const pts = []; const m = Math.floor(Math.sqrt(n)); for (let x = -m; x <= m; x++) for (let y = -m; y <= m; y++) if (x * x + y * y === n) pts.push([x, y]); return pts; };
const twoSq = (n) => { const w = []; for (let a = 0; a * a <= n / 2; a++) { const b = Math.round(Math.sqrt(n - a * a)); if (a * a + b * b === n) w.push(`${a}^2 + ${b}^2`); } return w; };

const PRIME_PI = (() => { const N = 10000, c = new Uint8Array(N + 1), pi = new Int32Array(N + 1); for (let i = 2; i * i <= N; i++) if (!c[i]) for (let j = i * i; j <= N; j += i) c[j] = 1; for (let i = 2; i <= N; i++) pi[i] = pi[i - 1] + (c[i] ? 0 : 1); return pi; })();
const LI = (x) => { let s = 0; const n = 400, a = 2; for (let i = 0; i < n; i++) { const t = a + ((x - a) * (i + 0.5)) / n; s += 1 / Math.log(t); } return (s * (x - a)) / n; };
let POLAR_PRIMES = null;
const polarPrimes = () => {
  if (POLAR_PRIMES) return POLAR_PRIMES;
  const N = 40000, comp = new Uint8Array(N + 1), out = [];
  for (let i = 2; i <= N; i++) { if (comp[i]) continue; out.push(i); for (let j = i * i; j <= N; j += i) comp[j] = 1; }
  return (POLAR_PRIMES = out);
};
const polarR = (t) => 30 * 1000 ** Math.min(1, Math.max(0, (t - 1) / 12));

export default {
  id: 'primes',
  subject: 'math',
  title: "Patrones en los números primos",
  level: "Avanzado",
  cover: 'primes',
  tagline: "Cómo se adelgazan los primos, los patrones que forman, cómo probarlos y famosos problemas sin resolver.",
  description: r`Los números primos parecen aleatorios de cerca, pero siguen una hermosa ley desde lejos. Explora cuántos primos hay debajo de un número, por qué los espacios entre ellos pueden ser tan largos como quieras y los grandes problemas abiertos, desde la conjetura de Goldbach hasta la hipótesis de Riemann. Luego busque patrones en la espiral de números primos de Ulam, descubra qué números primos son sumas de dos cuadrados y aprenda cómo las computadoras certifican números primos de 300 dígitos en un abrir y cerrar de ojos.`,
  prereq: "Teoría de números",
  chapters: [
    {
      title: "Cómo se distribuyen los números primos",
      summary: "Contando números primos.",
      lessons: [
        {
          id: 'counting',
          title: "Contando primos",
          summary: "El teorema de los números primos",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Adelgazando",
              body: r`Dejemos que $\pi(x)$ cuente los números primos hasta $x$ (este $\pi$ no tiene nada que ver con círculos). Los números primos se vuelven más raros a medida que aumentan los números, pero ¿con qué rapidez? Compara la escalera $\pi(x)$ con la curva suave $x / \ln x$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2000, ymin: 0, ymax: 320, grid: 250, gridY: 50, height: 320, axes: { xlabel: 'x', ylabel: "contar" },
                params: { x: { min: 10, max: 2000, step: 10, value: 1000, label: '$x$', color: 'violet', format: (v) => `${v}` } },
                curves: [
                  { f: (x) => PI[Math.max(0, Math.min(N, Math.floor(x)))], color: 'blue', width: 3 },
                  { f: (x) => (x > 2 ? x / Math.log(x) : NaN), color: 'coral', dash: true },
                ],
                points: [{ x: (p) => p.x, y: (p) => PI[p.x], color: 'violet' }],
                readout: (p) => r`$\pi(${p.x}) = ${PI[p.x]}$, $\;\dfrac{x}{\ln x} = ${Math.round(p.x / Math.log(p.x))}$, $\;$ relación $= ${(PI[p.x] / (p.x / Math.log(p.x))).toFixed(3)}$`,
              },
              after: r`Las dos curvas permanecen cercanas y su **ratio** se acerca lentamente a 1 a medida que $x$ crece. Este es el **teorema de los números primos** (probado en 1896 por Hadamard y de la Vallée Poussin):
$$\pi(x) \approx \frac{x}{\ln x}$$
De manera equivalente, cerca de un número grande $n$, aproximadamente 1 de cada número $\ln n$ es primo.`,
            },
            {
              type: 'numeric',
              title: "Primos por debajo de un millón",
              prompt: r`Utiliza $x / \ln x$ para estimar cuántos números primos hay por debajo de 1.000.000. ($\ln 10^6 \approx 13.8$.)`,
              answer: 1e6 / Math.log(1e6),
              relTol: 0.01,
              wrong: [{ v: 78498, why: "¡Ese es el verdadero recuento! La estimación x/ln x da un poco menos." }, { v: 13.8, tol: 0.1, why: r`Ese es $\ln x$. Divide $10^6$ por él.` }],
              explain: r`$\dfrac{10^6}{13.8} \approx 72{,}400$. El recuento real es 78.498, por lo que la estimación es aproximadamente un 8% baja. El error se reduce (como porcentaje) para números mayores y existen mejores aproximaciones.`,
            },
            {
              type: 'numeric',
              title: "Por debajo de cien",
              prompt: r`¿Cuántos primos hay por debajo de 100? (Cuéntelos o use el colador del curso de Teoría de números).`,
              answer: 25,
              wrong: [{ v: 21.7, tol: 0.1, why: r`Esa es la estimación $100 / \ln 100$. Cuenta los números primos reales: 2, 3, 5, 7, 11,…, 97.` }, { v: 26, why: "No cuentes 1: no es primo." }],
              explain: r`Hay 25: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97. Uno de cada cuatro números menores de 100 es primo; por debajo de un millón, sólo aproximadamente uno de cada trece.`,
            },
            {
              type: 'numeric',
              title: "Brecha promedio",
              prompt: r`Según el teorema de los números primos, ¿cuál es la brecha promedio entre primos consecutivos cercanos al millón? ($\ln 10^6 \approx 13.8$; 1 decimal.)`,
              answer: Math.log(1e6),
              tol: 0.1,
              wrong: [{ v: 1 / Math.log(1e6), tol: 0.005, why: r`Ésa es la probabilidad de que un número sea primo. La brecha promedio es su recíproca, $\ln n$.` }],
              explain: r`Si aproximadamente 1 en los números $\ln n$ cerca de $n$ es primo, los primos están espaciados aproximadamente $\ln n \approx 13.8$ en promedio. Las brechas individuales varían enormemente, desde 2 (primos gemelos) hasta más de 100.`,
            },
            {
              type: 'numeric',
              title: "Primos gemelos por debajo de 100",
              prompt: r`Los primos gemelos se diferencian por 2, como 11 y 13. ¿Cuántos pares de primos gemelos hay con ambos números menores de 100?`,
              hint: r`Enumere los números primos debajo de 100 y busque vecinos separados por 2: 3 y 5, 5 y 7, 11 y 13,…`,
              answer: 8,
              explain: r`(3, 5), (5, 7), (11, 13), (17, 19), (29, 31), (41, 43), (59, 61), (71, 73): **8** pares. Si hay infinitos o no es la conjetura de los primos gemelos, aún sin demostrar.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Primos grandes aleatorios",
              prompt: r`El cifrado necesita números primos aleatorios de unos 300 dígitos. ¿Aproximadamente qué fracción de números de 300 dígitos son primos? ($\ln 10^{300} \approx 690$.)`,
              choices: [
                { t: "Aproximadamente 1 en 690, por lo que los números primos son fáciles de encontrar probando candidatos aleatorios", ok: true },
                { t: "Casi ninguno: los números primos tan grandes son extremadamente raros", why: r`Se adelgazan lentamente, como $1/\ln n$: aproximadamente 1 en 690.` },
                { t: "Aproximadamente la mitad", why: "La mitad son pares y la fracción prima es mucho más pequeña: alrededor de 1/690." },
              ],
              explain: r`Según el teorema de los números primos, aproximadamente 1 de los números $\ln(10^{300}) \approx 690$ cercanos a $10^{300}$ es primo (1 de cada 345 números impares). Las pruebas rápidas de primalidad verifican a los candidatos rápidamente, por lo que una computadora encuentra un número primo aleatorio de 300 dígitos en una fracción de segundo.`,
            },
          ],
          recap: [
            r`$\pi(x)$ cuenta los números primos hasta $x$.`,
            r`Teorema de los números primos: $\pi(x) \approx x / \ln x$.`,
            r`Cerca de $n$, aproximadamente 1 en los números $\ln n$ es primo.`,
          ],
        },
        {
          id: 'gaps',
          title: "Brechas y gemelos",
          summary: "Desiertos y parejas",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Intervalos sin números primos",
              body: r`Los espacios entre números primos pueden ser **tan largos como quieras**. considerar
$$n! + 2,\ n! + 3,\ \dots,\ n! + n$$
$n! + 2$ es divisible por 2 (ambos términos lo son), $n! + 3$ entre 3, y así sucesivamente, hasta $n! + n$, divisible por $n$. Esos son números compuestos consecutivos $n - 1$.`,
            },
            {
              type: 'numeric',
              title: "Una serie de compuestos",
              prompt: r`Usando esta idea con $n = 6$, los números $6! + 2$ a $6! + 6$ son todos compuestos. ¿Cuál es el primero de ellos?`,
              hint: r`$6! = 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 720$.`,
              answer: 722,
              wrong: [{ v: 8, why: r`$6! = 720$, no 6. Entonces el primer número es $720 + 2$.` }, { v: 720, why: r`Suma 2: la carrera comienza en $6! + 2$.` }],
              explain: r`$6! = 720$, entonces 722, 723, 724, 725, 726 son divisibles por 2, 3, 4, 5, 6 respectivamente. (Los espacios primos reales de esta longitud aparecen mucho antes: 90 a 96 son todos compuestos).`,
            },
            {
              type: 'mcq',
              title: "Nunca demasiado lejos",
              prompt: r`Los espacios pueden ser arbitrariamente largos, pero el **postulado de Bertrand** (probado por Chebyshev en 1852) garantiza algo sobre dónde están los números primos. ¿Qué?`,
              choices: [
                { t: "Por cada n ≥ 2 siempre hay un primo entre n y 2n", ok: true },
                { t: "Hay un primo en cada bloque de 10 números", why: "Los espacios pueden ser tan largos como quieras, por lo que ningún bloque de longitud fija siempre contiene un número primo." },
                { t: "Cada primo es seguido por otro dentro de 2", why: "Eso significaría infinitos gemelos y mucho más. Las brechas crecen en promedio." },
              ],
              explain: r`La duplicación siempre alcanza un nuevo número primo: entre 10 y 20 hay 11, entre 1000 y 2000 hay 135. Existen grandes brechas, pero son pequeñas en comparación con los números mismos. Paul Erdős hizo una famosa y elegante prueba a los 19 años.`,
            },
            {
              type: 'numeric',
              title: "La primera brecha de 14",
              prompt: r`Los primos 113 y 127 son consecutivos: todo lo que está entre ellos es compuesto. ¿Qué tan grande es esa brecha?`,
              answer: 14,
              explain: r`$127 - 113 = 14$: la primera vez que dos números primos consecutivos están separados por 14. Las brechas récord crecen muy lentamente, más o menos como $(\ln p)^2$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Brechas entre los primos",
              body: r`Cada punto es un primo $p$, trazado a la altura de la brecha con el siguiente primo. Aumente el rango y observe cómo las brechas récord aumentan, mientras siguen apareciendo brechas de 2 (primos gemelos).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 3000, ymin: 0, ymax: 36, grid: false, height: 260, axes: { xlabel: "prima p", ylabel: "brecha hasta el siguiente primo", xticks: 500, yticks: 6 },
                params: { N: { min: 100, max: 3000, step: 50, value: 500, label: "buscar hasta", color: 'violet' } },
                extra: ({ plot, p, s }) => { const out = []; let prev = 2; for (let n = 3; n <= p.N + 40; n++) { if (PRIME_PI[n] > PRIME_PI[n - 1]) { if (prev <= p.N) out.push(s('circle', { cx: plot.X(prev), cy: plot.Y(n - prev), r: n - prev === 2 ? 3 : 3.5, class: n - prev === 2 ? 'fl-teal' : 'fl-violet' })); prev = n; } } return out; },
                readout: (p) => { let prev = 2, best = 0, at = 2, twins = 0; for (let n = 3; n <= p.N + 40; n++) if (PRIME_PI[n] > PRIME_PI[n - 1]) { if (prev <= p.N) { if (n - prev > best) { best = n - prev; at = prev; } if (n - prev === 2) twins++; } prev = n; } return `Primos ${PRIME_PI[p.N]} · mayor brecha **${best}** (después de ${at}) · **${twins}** pares gemelos (verde azulado)`; },
              },
              after: r`Las brechas crecen, pero lentamente: en promedio, la brecha cerca de $p$ es aproximadamente $\ln p$, por lo que alrededor de 3.000 es alrededor de 8. Las brechas récord crecen un poco más rápido y, sin embargo, los primos gemelos nunca parecen agotarse. Aún no se ha demostrado si hay infinitos.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Primos gemelos",
              prompt: r`**Los primos gemelos** difieren en 2, como 11 y 13, o 41 y 43. ¿Hay infinitos?`,
              choices: [
                { t: "Nadie lo sabe, aunque en 2013 Yitang Zhang demostró que alguna brecha fija (ahora como máximo 246) ocurre con infinita frecuencia.", ok: true },
                { t: "Sí, Euclides lo demostró.", why: "Euclides demostró que hay infinitos números primos, no infinitos pares de gemelos." },
                { t: "No, se agotan después de cierto punto.", why: "Se han encontrado primos gemelos con cientos de miles de dígitos y nadie ha demostrado que se detengan." },
              ],
              explain: r`La **conjetura de los primos gemelos** no está demostrada. El avance de Yitang Zhang en 2013 demostró que una infinidad de pares de números primos difieren en menos de 70 millones, y un esfuerzo colaborativo (Polymath) redujo rápidamente el límite a 246. Pasar de 246 a 2 sigue abierto.`,
            },
          ],
          recap: [
            r`$n! + 2, \dots, n! + n$ muestra que las brechas principales pueden ser arbitrariamente largas.`,
            "Los primos gemelos difieren en 2. Se desconoce si hay infinitos.",
            "Desde 2013, sabemos que una brecha de como máximo 246 ocurre con una frecuencia infinita.",
          ],
        },
      ],
    },
    {
      title: "Problemas abiertos",
      summary: "Goldbach y Riemann.",
      lessons: [
        {
          id: 'goldbach',
          title: "La conjetura de Goldbach",
          summary: "Sumas de dos primos",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "Una carta de 1742",
              body: r`En 1742, Christian Goldbach le escribió a Leonhard Euler sugiriendo que todo número par mayor que 2 es la **suma de dos primos**:
$$4 = 2 + 2,\quad 6 = 3 + 3,\quad 8 = 3 + 5,\quad 10 = 3 + 7 = 5 + 5,\ \dots$$
Ha sido comprobado por computadora para cada número par hasta $4 \times 10^{18}$. Nadie lo ha demostrado.`,
            },
            {
              type: 'numeric',
              title: "Cuenta las formas",
              prompt: r`¿De cuántas maneras se puede escribir 30 como suma de dos primos? (Cuenta $7 + 23$ y $23 + 7$ como iguales).`,
              hint: r`Revisa los números primos hasta 15 y comprueba si 30 menos también es primo.`,
              answer: 3,
              wrong: [{ v: 2, why: r`Comprueba todos los primos hasta 15: $7 + 23$, $11 + 19$ y $13 + 17$.` }, { v: 6, why: "Eso cuenta cada par dos veces. Trate 7 + 23 y 23 + 7 como unidireccional." }, { v: 4, why: r`$1 + 29$ no cuenta: 1 no es primo. Y $3 + 27$, $5 + 25$ fallan.` }],
              explain: r`$30 = 7 + 23 = 11 + 19 = 13 + 17$: **3** formas. Los números pares más grandes tienden a tener cada vez más representaciones, lo que explica en parte por qué los matemáticos creen en la conjetura, incluso sin pruebas.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "El cometa Goldbach",
              body: r`Para cada número par hasta 2000, cuenta las formas en que se puede escribir como una suma de dos primos. Los puntos forman una banda en expansión apodada **cometa de Goldbach**. Elige un número par para ver su recuento.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2000, ymin: 0, ymax: 70, grid: false, height: 300, axes: { xlabel: "número par sustantivo, masculino—", ylabel: "maneras", xticks: 500, yticks: 10 },
                params: { n: { min: 4, max: 2000, step: 2, value: 210, label: 'n', color: 'violet' } },
                extra: ({ plot, p, s }) => { let d = ''; for (let n = 4; n <= 2000; n += 2) d += `M${plot.X(n).toFixed(1)} ${plot.Y(goldbachWays(n)).toFixed(1)}h0`; return [s('path', { d, stroke: 'var(--blue)', 'stroke-width': 2.5, 'stroke-linecap': 'round', opacity: 0.55 }), s('circle', { cx: plot.X(p.n), cy: plot.Y(goldbachWays(p.n)), r: 6, class: 'fl-coral' })]; },
                readout: (p) => `${p.n} se puede escribir como la suma de dos números primos en forma **${goldbachWays(p.n)}**${goldbachWays(p.n) === 1 ? '' : 's'}`,
              },
              after: r`Los recuentos crecen de manera constante (más o menos como $\frac{n}{(\ln n)^2}$), por lo que un número par grande con representaciones de **cero** sería una excepción asombrosa. Observa las bandas separadas: los números divisibles por 3 o 5, como 210, obtienen más representaciones, porque sus pares de primos no están excluidos por esos divisores.`,
            },
            {
              type: 'mcq',
              title: "No hay espacio para 2",
              prompt: r`Para cada número par mayor que 4, un par de Goldbach siempre usa dos primos **impares**. ¿Por qué el Prime 2 no puede ser uno de ellos?`,
              choices: [
                { t: r`El otro número sería (par) − 2: par y mayor que 2, por lo que no es primo`, ok: true },
                { t: r`2 no es realmente un primo`, why: r`2 es primo (sus únicos divisores son 1 y él mismo). Simplemente no puede emparejarse aquí.` },
                { t: r`Puede: por ejemplo $50 = 2 + 48$`, why: r`48 no es primo. Restar 2 a un número par siempre deja un número par.` },
              ],
              explain: r`Un número par menos 2 es par, y el único primo par es el 2, lo que sólo funciona para $4 = 2 + 2$. Entonces, más allá de 4, la conjetura de Goldbach en realidad se trata de números primos impares: por ejemplo, $50 = 3 + 47 = 7 + 43 = 13 + 37 = 19 + 31$.`,
            },
            {
              type: 'numeric',
              title: "Cien",
              prompt: r`¿De cuántas maneras se puede escribir 100 como suma de dos primos (ignorando el orden)?`,
              hint: r`Revisa los números primos hasta 50 y comprueba si 100 menos también es primo (3 + 97 funciona).`,
              answer: 6,
              explain: r`$3 + 97$, $11 + 89$, $17 + 83$, $29 + 71$, $41 + 59$, $47 + 53$: **6** formas. El número de formas tiende a crecer con el tamaño del número par, razón por la cual la conjetura de Goldbach parece tan segura, aunque sigue sin demostrarse.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Goldbach débil",
              prompt: r`La conjetura "débil" de Goldbach dice que todo número impar mayor que 5 es la suma de tres primos. ¿Cuál es su estado?`,
              choices: [
                { t: "Demostrado en 2013 por Harald Helfgott", ok: true },
                { t: "Todavía completamente abierto", why: "La versión débil se resolvió en 2013. La versión original (fuerte) todavía está abierta." },
                { t: "Refutado", why: "No existe ningún contraejemplo: se demostró que era cierto." },
              ],
              explain: r`La prueba de Harald Helfgott de 2013 combinó un análisis profundo con comprobaciones informáticas masivas para casos más pequeños. La conjetura fuerte (cada número par es una suma de **dos** primos) sigue siendo uno de los problemas abiertos más antiguos de las matemáticas.`,
            },
          ],
          recap: [
            "Goldbach: todo número par > 2 es una suma de dos primos (no demostrado).",
            "Verificado hasta 4 × 10¹⁸.",
            "La versión débil (tres primos para los números impares) se demostró en 2013.",
          ],
        },
        {
          id: 'riemann',
          title: "La hipótesis de Riemann",
          summary: "La pregunta del millón",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "La música de los números primos.",
              body: r`El teorema de los números primos dice que $\pi(x)$ es **aproximadamente** $x / \ln x$. ¿Pero qué tan grande es el error? En 1859, Bernhard Riemann conectó los números primos a una función ahora llamada **función zeta de Riemann**, $\zeta(s)$, extendida a números complejos $s$. Los errores exactos en el conteo de primos están controlados por los puntos donde $\zeta(s) = 0$.

Riemann conjeturó que todos los ceros importantes se encuentran en una única línea vertical en el plano complejo, donde la parte real de $s$ es exactamente $\tfrac12$. Si es cierto, los números primos se distribuyen con la mayor regularidad posible.`,
            },
            {
              type: 'mcq',
              title: "¿Qué está en juego?",
              prompt: r`¿Qué nos diría una prueba de la hipótesis de Riemann?`,
              choices: [
                { t: "El error en las estimaciones de π(x) es lo más pequeño posible: aproximadamente el tamaño de √x", ok: true },
                { t: "Una fórmula que enumera todos los números primos al instante", why: "No daría una fórmula simple para generar primos. Determinaría qué tan cerca sigue π(x) la estimación suave." },
                { t: "que hay un número finito de primos", why: "Euclides demostró que hay infinitos números primos hace más de 2.000 años." },
              ],
              explain: r`Según la hipótesis de Riemann, $\pi(x)$ difiere de su mejor aproximación suave en no más de aproximadamente $\sqrt{x}\ln x$. Cientos de teoremas publicados comienzan "asumiendo la hipótesis de Riemann...". Es uno de los siete Problemas del Premio del Milenio, con una recompensa de \$1.000.000.`,
            },
            {
              type: 'numeric',
              title: "Primos dentro de la función zeta",
              body: r`Euler demostró que $\zeta(2) = 1 + \frac14 + \frac19 + \cdots = \frac{\pi^2}{6}$ también se puede escribir como un **producto sobre los números primos**:
$$\zeta(2) = \frac{1}{1 - \frac14} \cdot \frac{1}{1 - \frac19} \cdot \frac{1}{1 - \frac{1}{25}} \cdot \frac{1}{1 - \frac{1}{49}} \cdots$$`,
              prompt: r`Multiplica los primeros tres factores (para los números primos 2, 3, 5). (4 decimales.)`,
              answer: (4 / 3) * (9 / 8) * (25 / 24),
              tol: 0.0001,
              wrong: [{ v: (4 / 3) * (9 / 8), tol: 0.0001, why: "Incluya también el factor 5: 25/24." }],
              hint: r`$\frac43 \times \frac98 \times \frac{25}{24}$.`,
              explain: r`$\frac43 \cdot \frac98 \cdot \frac{25}{24} = 1.5625$, ya cerca de $\frac{\pi^2}{6} \approx 1.6449$; Más primos se acercan cada vez más. El producto existe porque cada número entero se factoriza en números primos exactamente de una manera. Este **producto de Euler** es el puente entre la función zeta y los números primos, razón por la cual sus ceros controlan cómo se distribuyen los números primos.`,
            },
            {
              type: 'mcq',
              title: "Contando hasta 1000",
              prompt: r`¿Cuántos primos hay por debajo de 1000? (La estimación del teorema de los números primos $\frac{1000}{\ln 1000}$ da aproximadamente 145.)`,
              choices: [
                { t: r`168`, ok: true },
                { t: r`145`, why: r`Esa es la estimación. El recuento real es algo mayor.` },
                { t: r`250`, why: r`Demasiados: los números primos se adelgazan a medida que crecen los números.` },
              ],
              explain: r`Hay **168** primos por debajo de 1000. La mejor estimación de Gauss, la integral logarítmica $\text{Li}(1000) \approx 177$, se excede en 9; la hipótesis de Riemann es exactamente la afirmación de que tales errores son tan pequeños como $\sqrt{x}\ln x$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Contando los primos",
              body: r`La función de conteo de primos $\pi(x)$ (pasos violetas) se compara con la estimación de Gauss $x/\ln x$ (discontinua) y la integral logarítmica $\operatorname{Li}(x)$ (verde azulado). Deslízate y compara los errores.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10000, ymin: 0, ymax: 1300, grid: false, height: 280, axes: { xlabel: 'x', ylabel: "número de primos hasta x", xticks: 2000, yticks: 250 },
                params: { x: { min: 100, max: 10000, step: 100, value: 1000, label: 'x', color: 'coral' } },
                curves: [{ f: (x) => PRIME_PI[Math.floor(x)], color: 'violet', width: 2.5, n: 500 }, { f: (x) => (x > 2 ? x / Math.log(x) : NaN), color: 'muted', dash: true }, { f: (x) => (x > 2 ? LI(x) : NaN), color: 'teal', width: 2 }],
                points: [{ x: (p) => p.x, y: (p) => PRIME_PI[p.x], color: 'coral' }],
                readout: (p) => { const pi = PRIME_PI[p.x], g = p.x / Math.log(p.x), l = LI(p.x); return `π(${p.x}) = **${pi}** · x/ln x = ${g.toFixed(0)} (de descuento en ${((100 * (pi - g)) / pi).toFixed(1)}%) · Li(x) = ${l.toFixed(0)} (de descuento en ${((100 * (l - pi)) / pi).toFixed(1)}%)`; },
              },
              after: r`Li(x) sigue los números primos sorprendentemente de cerca: en 10.000 sólo está desfasado en 17 de 1.229. La hipótesis de Riemann equivale a la afirmación de que el error $|\pi(x) - \operatorname{Li}(x)|$ nunca crece mucho más rápido que $\sqrt{x}$: los números primos son tan regulares como es posible.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Evidencia",
              prompt: r`Las computadoras han verificado los primeros 10 billones de ceros no triviales de $\zeta(s)$. ¿Qué han encontrado?`,
              choices: [
                { t: "Cada uno se encuentra exactamente en la recta con la parte real ½", ok: true },
                { t: "Algunos se encuentran fuera de la línea", why: "Nunca se ha encontrado ninguno fuera de línea." },
                { t: "Los ceros se detienen después de un tiempo.", why: "Hay infinitos ceros no triviales: eso está demostrado." },
              ],
              explain: r`Cada cero comprobado hasta ahora se encuentra en la línea crítica, pero billones de casos no pueden probar una afirmación sobre una cantidad infinita. Recuerda el polinomio productor de primos de Euler del curso de Resolución de problemas, que funcionó 40 veces seguidas y luego falló. La prueba es un tipo diferente de certeza.`,
            },
          ],
          recap: [
            r`Riemann vinculó los números primos con los ceros de la función zeta, $\zeta(s)$.`,
            r`La hipótesis: todos los ceros no triviales tienen parte real $\tfrac12$.`,
            r`Identificaría el error en el conteo de primos. No probado, con premio \$1M.`,
          ],
        },
      ],
    },
    {
      title: "Rompecabezas principales",
      summary: "Espirales, cuadrados y pruebas de primalidad.",
      lessons: [
        {
          id: 'spiral',
          title: "Espirales de números primos",
          summary: "El garabato de Ulam y la diagonal de Euler",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Un garabato en una reunión aburrida",
              body: r`En 1963, el matemático Stanisław Ulam, sentado en una aburrida charla, escribió los números 1, 2, 3,... en una espiral cuadrada y sombreó los números primos. Haz crecer la espiral y observa lo que aparece. (La caja de coral marca el comienzo).`,
              widget: {
                kind: 'graph', equal: true, xmin: -30.5, xmax: 30.5, ymin: -30.5, ymax: 30.5, grid: false, axes: false, maxWidth: 520,
                params: { rings: { min: 2, max: 30, step: 1, value: 3, label: "tamaño", color: 'blue', format: (v) => `${2 * v + 1}×${2 * v + 1}` } },
                extra: (ctx) => { const k = 30.5 / (ctx.p.rings + 0.5); return ulamExtra({ ...ctx, plot: { X: (x) => ctx.plot.X(x * k), Y: (y) => ctx.plot.Y(y * k) } }, 1, ctx.p.rings, false); },
                readout: (p) => { const t = (2 * p.rings + 1) ** 2; let c = 0; for (let k = 1; k <= t; k++) if (isPrime(k)) c++; return `Números del 1 al ${t}: **${c}** primos`; },
              },
              after: r`De cerca, los números primos parecen dispersos, pero al alejarlos se alinean en **diagonales**, mucho más de lo que sugeriría el azar. Nadie ha explicado completamente las líneas más fuertes, aunque hay buenas conjeturas sobre ellas.`,
            },
            {
              type: 'mcq',
              title: "La mitad de las diagonales",
              prompt: r`Colorea los cuadrados de la espiral como si fueran un tablero de ajedrez. Aparte de 2, todos los primos caen en el **mismo** color. ¿Por qué?`,
              choices: [
                { t: "Cada paso hacia un cuadrado vecino cambia tanto el color como si el número es par o impar, por lo que todos los números impares comparten un color.", ok: true },
                { t: "Los primos evitan las esquinas de la espiral.", why: "Los rincones aquí no son especiales. Piense en lo que cambia con cada paso de la espiral." },
                { t: "Es una coincidencia que falla más allá", why: "Nunca falla: se desprende de cómo se construye la espiral." },
              ],
              explain: r`Cada movimiento a lo largo de la espiral va a un borde vecino, que cambia el color del tablero de ajedrez, y cada movimiento suma 1, lo que cambia entre pares e impares. Entonces, todos los números impares se ubican en un color y los números pares en el otro. Como los números primos (excepto 2) son impares, sólo pueden aparecer en la mitad de las diagonales. El verdadero enigma es por qué algunas de **esas** diagonales son mucho más densas que otras.`,
            },
            {
              type: 'numeric',
              title: "Fórmulas en diagonales",
              prompt: r`Comenzando en 1 y dirigiéndose diagonalmente hacia la derecha, pasas por 9, 25 y 49. ¿Cuál es el siguiente número en esa diagonal?`,
              answer: 81,
              wrong: [{ v: 73, why: r`Mira el patrón: $9 = 3^2$, $25 = 5^2$, $49 = 7^2$.` }, { v: 64, why: "En esta diagonal sólo se encuentran los cuadrados impares; los cuadrados pares se encuentran en la opuesta." }],
              hint: r`$9 = 3^2$, $25 = 5^2$…`,
              explain: r`$81 = 9^2$. Cada vuelta de la espiral termina en un cuadrado impar, por lo que esta diagonal contiene $(2k + 1)^2$, y ningún cuadrado es primo: la diagonal está completamente vacía. Cada línea diagonal sigue una cuadrática como $4k^2 + bk + c$. Las cuadráticas que factorizan (casi) no tienen números primos, mientras que otras son inusualmente ricas en ellos, que es lo que muestran las líneas oscuras.`,
            },
            {
              type: 'interactive',
              title: "Diagonal de euler",
              body: r`Ahora comienza la espiral en un número diferente. La banda sombreada sigue los números $\text{inicio} + n^2 + n$ a lo largo de la diagonal principal. Encuentra el comienzo que contiene esta diagonal con **la mayoría** de los números primos.`,
              widget: {
                kind: 'graph', equal: true, xmin: -30.5, xmax: 30.5, ymin: -30.5, ymax: 30.5, grid: false, axes: false, maxWidth: 520,
                params: { start: { min: 1, max: 60, step: 1, value: 1, label: "empezar", color: 'coral' } },
                extra: (ctx) => ulamExtra(ctx, ctx.p.start, 30, true),
                readout: (p) => `Diagonal: **${diagPrimes(p.start, 30)}** de 61 números son primos`,
                goal: (p) => p.start === 41,
                hint: "Prime comienza como 11 y 17 funcionan bien. El mejor está por encima de 40.",
                solution: { start: 41 },
              },
              explain: r`A partir de 41, la diagonal contiene $n^2 + n + 41$: 56 de sus 61 números son primos, y los primeros **40 consecutivos** lo son. Euler notó este polinomio en 1772. El 17 inicial da al segundo lugar, $n^2 + n + 17$ (principal para $n = 0$ a $15$).`,
            },
            {
              type: 'numeric',
              title: "La racha debe terminar",
              prompt: r`El polinomio de Euler en $n = 41$ es $41^2 + 41 + 41$. Es múltiplo de 41: divídelo entre 41.`,
              answer: 43,
              wrong: [{ v: 1763, why: r`Ese es el valor en sí. Dividir entre 41: cada término tiene un factor de 41.` }],
              hint: r`$41^2 + 41 + 41 = 41 \times (41 + 1 + 1)$.`,
              explain: r`$41^2 + 41 + 41 = 41 \times 43 = 1763$, por lo que no puede ser primo. De hecho, la racha se rompe un paso antes, en $n = 40$, donde $40^2 + 40 + 41 = 41^2$.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Una fórmula que siempre dé primos?",
              prompt: r`¿Existe un polinomio con coeficientes de números enteros (no una constante) que dé un número primo para **cada** número entero $n$?`,
              choices: [
                { t: "No: si f(0) = p es primo, entonces f(p), f(2p), f(3p),… son todos múltiplos de p", ok: true },
                { t: "Sí, pero nadie lo ha encontrado.", why: "Ésta está resuelta: tal polinomio es imposible." },
                { t: "Sí: n² + n + 41 con coeficientes suficientemente grandes", why: "Todo polinomio falla en alguna parte. Mira lo que sucede en múltiplos de f(0)." },
              ],
              explain: r`Cada término de $f(kp)$ excepto la constante contiene un factor de $kp$, por lo que $f(kp)$ deja el mismo resto que $f(0) = p$ cuando se divide por $p$: cero. Esos valores son múltiplos de $p$, y un polinomio puede ser igual a $\pm p$ sólo con una frecuencia finita, por lo que una cantidad infinita de ellos son compuestos. (Si $f(0)$ no es primo, use cualquier $m$ donde lo sea $f(m)$). Existen polinomios ricos en primos, pero ninguno perfecto.`,
            },
            { /*anim:primes*/
              type: 'explain',
              kicker: "Explora",
              title: "Primos en coordenadas polares",
              body: r`Una imagen diferente: coloque cada primo $p$ a una distancia $p$ del centro, en un ángulo de $p$ **radianes** (por lo que $p$ gira aproximadamente $p / 6.28$ veces). Luego aléjese.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1, xmax: 1, ymin: -1, ymax: 1, grid: false, axes: false, maxWidth: 400,
                animate: { param: 't', speed: 1, max: 16, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const R = polarR(p.t), d = [], dot = Math.max(2.5, 7 - 1.2 * Math.log10(R));
                  for (const q of polarPrimes()) {
                    if (q > 1.45 * R) break;
                    d.push(`M${plot.X((q * Math.cos(q)) / R).toFixed(1)} ${plot.Y((q * Math.sin(q)) / R).toFixed(1)}h0`);
                  }
                  return [s('path', { d: d.join(''), stroke: 'var(--blue)', 'stroke-width': dot, 'stroke-linecap': 'round', fill: 'none' })];
                },
                readout: (p) => { const R = polarR(p.t); return `mostrando distancias hasta ${fix(R, 0)} · ${polarPrimes().filter((q) => q <= 1.45 * R).length} primos`; },
              },
              after: r`Ampliados, los números primos se encuentran a lo largo de **brazos en espiral** y, más lejos, a lo largo de un conjunto diferente de brazos. Las espirales provienen de casi accidentes: 6 radianes es poco menos que una vuelta completa, por lo que los números separados por 6 se ubican casi uno encima del otro, desplazándose lentamente: forman 6 espirales, y los números primos (más allá de 3) solo usan los 2 que contienen números de la forma $6k \pm 1$. Más lejos, 44 radianes está muy cerca de 7 vueltas completas, lo que da 44 espirales, de las cuales los primos usan solo los 20 cuyos números no comparten ningún factor con 44. Por lo tanto, el patrón no es una estructura oculta en los primos: proviene de los primos que evitan factores comunes, además de qué tan bien se aproxima $2\pi$ mediante fracciones como $\frac{44}{7}$.`,
            },
          ],
          recap: [
            "La espiral de Ulam muestra números primos agrupados a lo largo de diagonales.",
            "Cada diagonal sigue una cuadrática; algunos son ricos en números primos, otros vacíos.",
            r`$n^2 + n + 41$ es primo para $n = 0$ a $39$, pero ningún polinomio es siempre primo.`,
          ],
        },
        {
          id: 'squares',
          title: "Sumas de dos cuadrados",
          summary: "El teorema de Navidad de Fermat",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Puntos en un círculo",
              body: r`Escribir $n = a^2 + b^2$ es lo mismo que encontrar un punto de cuadrícula $(a, b)$ en el círculo de radio $\sqrt{n}$. Deslice $n$ y busque círculos que pasen exactamente por los puntos de la cuadrícula. Presta atención a los **primos**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -11, xmax: 11, ymin: -11, ymax: 11, grid: false, axes: false, maxWidth: 440,
                params: { n: { min: 1, max: 100, step: 1, value: 5, label: '$n$', color: 'violet' } },
                curves: [{ param: { x: (t, p) => Math.sqrt(p.n) * Math.cos(t), y: (t, p) => Math.sqrt(p.n) * Math.sin(t), t0: 0, t1: 2 * Math.PI }, color: 'violet', n: 200 }],
                extra: ({ plot, p, s }) => { let d = ''; for (let x = -10; x <= 10; x++) for (let y = -10; y <= 10; y++) d += `M${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}h0`; return [s('path', { d, stroke: 'var(--ink-3)', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0.45 }), ...latticeOn(p.n).map(([x, y]) => s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 6, class: 'fl-coral' }))]; },
                readout: (p) => { const w = twoSq(p.n); return `${p.n}${isPrime(p.n) ? " (principal)" : ''}: ` + (w.length ? `Puntos de cuadrícula $= ${w.join(' = ')}$, ${latticeOn(p.n).length}` : "no es una suma de dos cuadrados"); },
              },
              after: r`Algunos números primos funcionan, como $5 = 1^2 + 2^2$ y $13 = 2^2 + 3^2$, mientras que otros, como 3, 7 y 11, omiten todos los puntos de la cuadrícula. El círculo del 25 pasa por 12 puntos, incluido $(3, 4)$: un triángulo 3-4-5 escondido en la cuadrícula.`,
            },
            {
              type: 'mcq',
              title: "¿Cuáles primos?",
              prompt: r`Los primos 5, 13, 17, 29, 37, 41 **son** sumas de dos cuadrados. Los primos 3, 7, 11, 19, 23, 31 **no**. ¿Qué separa las dos listas?`,
              choices: [
                { t: "Resto 1 cuando se divide entre 4, versus resto 3", ok: true },
                { t: "Terminar en un dígito impar versus un dígito par", why: "Todos ellos (excepto 2) terminan en dígitos impares." },
                { t: "Ser mayor que 4", why: "19, 23 y 31 son mayores que 4 pero fallan." },
              ],
              explain: r`$5 = 4 + 1$, $13 = 12 + 1$, $17 = 16 + 1$…, mientras que $3$, $7 = 4 + 3$, $11 = 8 + 3$…. Los primos de la forma $4k + 1$ son sumas de dos cuadrados; Los primos de la forma $4k + 3$ nunca lo son. (Y $2 = 1^2 + 1^2$.)`,
            },
            {
              type: 'multi',
              title: "Por qué falla 4k + 3",
              prompt: r`Cada cuadrado deja un resto 0 o 1 cuando se divide por 4 (los cuadrados pares dan 0, los cuadrados impares dan 1). ¿Qué restos puede dejar $a^2 + b^2$ al dividirlo entre 4? Seleccionar todo.`,
              choices: [
                { t: '0', ok: true },
                { t: '1', ok: true },
                { t: '2', ok: true },
                { t: '3', why: "Lo máximo que puedes obtener es 1 + 1 = 2." },
              ],
              explain: r`Sumar dos restos de $\{0, 1\}$ da 0, 1 o 2, nunca 3. Entonces **ningún** número de la forma $4k + 3$ (primo o no) puede ser una suma de dos cuadrados. Esa es la mitad fácil. La parte difícil es que todos los $4k + 1$ principales **tienen** éxito.`,
            },
            {
              type: 'explain',
              title: "El teorema de Navidad de Fermat",
              body: r`En carta del 25 de diciembre de 1640, Fermat afirmó:

> Todo primo de la forma $4k + 1$ es suma de dos cuadrados, exactamente de una manera.

Como de costumbre, no dio ninguna prueba. Euler encontró uno en 1749, después de años de trabajo. Sorprendentemente, en 1990 Don Zagier publicó una prueba que cabe en una **sola oración** (aunque descomprimirla requiere una página). Por ejemplo $97 = 4^2 + 9^2$, y no hay otra forma de hacerlo.`,
            },
            {
              type: 'numeric',
              title: "Multiplicar sumas",
              body: r`Los productos de sumas de dos cuadrados son nuevamente sumas de dos cuadrados:
$$(a^2 + b^2)(c^2 + d^2) = (ac - bd)^2 + (ad + bc)^2 = (ac + bd)^2 + (ad - bc)^2$$`,
              prompt: r`Utiliza $5 = 1^2 + 2^2$ y $13 = 2^2 + 3^2$. ¿De cuántas maneras se puede escribir $65$ como $a^2 + b^2$ con $0 \le a \le b$? (Puedes consultar con el círculo de arriba).`,
              answer: 2,
              wrong: [{ v: 1, why: r`La identidad da dos respuestas diferentes: $(2 - 6)^2 + (3 + 4)^2$ y $(2 + 6)^2 + (3 - 4)^2$.` }, { v: 16, why: "Eso cuenta puntos de la cuadrícula con señales y orden. Cuenta solo 0 ≤ a ≤ b." }],
              explain: r`$65 = 4^2 + 7^2 = 1^2 + 8^2$: **dos** formas, una de cada versión de la identidad. En general, $n$ es una suma de dos cuadrados exactamente cuando cada primo de la forma $4k + 3$ aparece en su factorización un número **par** de veces, y más factores primos de la forma $4k + 1$ dan más formas.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Contando dentro del círculo",
              body: r`En lugar de puntos **en** un círculo, cuente los puntos de la cuadrícula **dentro** de un círculo de radio $r$. Dado que cada punto de la cuadrícula posee un cuadrado unitario, el recuento debe estar cerca del área $\pi r^2$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -21, xmax: 21, ymin: -21, ymax: 21, grid: false, axes: false, maxWidth: 440,
                params: { r: { min: 1, max: 20, step: 0.5, value: 4, label: '$r$', color: 'teal', format: (v) => v.toFixed(1) } },
                curves: [{ param: { x: (t, p) => p.r * Math.cos(t), y: (t, p) => p.r * Math.sin(t), t0: 0, t1: 2 * Math.PI }, color: 'teal', n: 240 }],
                extra: ({ plot, p, s }) => { let a = '', b = ''; for (let x = -20; x <= 20; x++) for (let y = -20; y <= 20; y++) { const seg = `M${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}h0`; if (x * x + y * y <= p.r * p.r) a += seg; else b += seg; } return [s('path', { d: b, stroke: 'var(--ink-3)', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0.3 }), s('path', { d: a, stroke: 'var(--teal)', 'stroke-width': 5, 'stroke-linecap': 'round' })]; },
                readout: (p) => { let c = 0; const m = Math.floor(p.r); for (let x = -m; x <= m; x++) for (let y = -m; y <= m; y++) if (x * x + y * y <= p.r * p.r) c++; return `${c} puntos adentro, $\\pi r^2 = ${(Math.PI * p.r * p.r).toFixed(1)}$, cuenta $\\div r^2 = ${(c / (p.r * p.r)).toFixed(3)}$`; },
              },
              after: r`La relación se tambalea hacia $\pi$: en $r = 20$ hay 1257 puntos frente a $\pi r^2 \approx 1256.6$. Promediando todo $n$ hasta $r^2$, el número de formas de escribir $n$ como suma de dos cuadrados (contando signos y orden) es, por tanto, $\pi$. La rapidez con la que se reduce el error es el **problema del círculo de Gauss**, aún sin resolver.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Encuentra la suma",
              prompt: r`Exactamente uno de estos números es la suma de dos cuadrados. ¿Cuál? (Factorízalos primero).`,
              hint: r`Intenta escribir cada uno como la suma de dos cuadrados de 1, 4, 9, 16, 25, 36, 49.`,
              cols: 2,
              choices: [
                { t: '21', why: r`$21 = 3 \times 7$: ambos primos son $4k + 3$ y aparecen una vez.` },
                { t: '45', ok: true },
                { t: '63', why: r`$63 = 3^2 \times 7$: los 3 se emparejan, pero el 7 aparece una vez.` },
                { t: '77', why: r`$77 = 7 \times 11$: dos números primos $4k + 3$ diferentes, cada uno de los cuales aparece una vez.` },
              ],
              explain: r`$45 = 3^2 \times 5$. El 3 aparece un número par de veces y $5$ es un primo $4k + 1$, por lo que funciona: $45 = 3^2 + 6^2$ (es decir, $3^2 \times (1^2 + 2^2)$).`,
            },
          ],
          recap: [
            r`Un primo es la suma de dos cuadrados exactamente cuando es 2 o de la forma $4k + 1$.`,
            "Los cuadrados dejan el resto 0 o 1 mod 4, por lo que 4k + 3 números nunca pueden funcionar.",
            r`El número de puntos de la cuadrícula dentro de un círculo de radio $r$ es aproximadamente $\pi r^2$.`,
          ],
        },
        {
          id: 'testing',
          title: "Pruebas de números primos",
          summary: "Mentirosos, números de Carmichael y Miller-Rabin",
          icon: 'check',
          steps: [
            {
              type: 'explain',
              title: "Dos formas de probar un número",
              body: r`**División de prueba.** Intenta dividir $n$ por números más pequeños. Puedes detenerte en $\sqrt n$: si $n = a \times b$, los dos factores no pueden ser ambos mayores que $\sqrt n$, o su producto sería mayor que $n$. Entonces, cualquier par de factores tiene un miembro como máximo $\sqrt n$. Por ejemplo, $\sqrt{91} \approx 9.5$, así que probar del 2 al 9 es suficiente y 7 funciona: $91 = 7 \times 13$.

Esto está bien para números pequeños, pero inútil para números con cientos de dígitos.

**Prueba de Fermat.** El pequeño teorema de Fermat dice: si $p$ es primo, entonces $a^{p-1}$ deja el resto **1** cuando se divide por $p$ (para cualquier $a$ que no sea múltiplo de $p$). Compruébalo con $p = 7$, $a = 2$: $2^6 = 64 = 9 \times 7 + 1$. ✓

Entonces, si $a^{n-1}$ **no** deja el resto 1, $n$ ciertamente es compuesto. Pero si es así, $n$ es sólo *probablemente* primo: algunos compuestos también pasan. Tal compuesto es un **pseudoprime**, y la base $a$ que lo dejó pasar se llama **mentiroso**.`,
            },
            {
              type: 'numeric',
              title: "División de prueba",
              prompt: r`Para demostrar que $10{,}403$ es primo (o no) mediante división de prueba, solo necesitas probar con divisores hasta $\sqrt{10{,}403} \approx 101.99$. ¿Cuál es el número entero más grande que necesitarías probar?`,
              answer: 101,
              wrong: [{ v: 102, why: r`102 está justo por encima de $\sqrt{10403}$. Un factor mayor que la raíz cuadrada se emparejaría con uno menor que ella.` }],
              explain: r`Te detienes en 101 y te alegras de haber llegado tan lejos: $10{,}403 = 101 \times 103$. La división de prueba está bien para números pequeños, pero un número de 300 dígitos necesitaría alrededor de divisiones $10^{150}$, más de lo que cualquier computadora podría hacer. Necesitamos una prueba más inteligente.`,
            },
            {
              type: 'interactive',
              title: "Mentirosos fermat",
              body: r`El pequeño teorema de Fermat dice que si $n$ es primo, entonces $a^{n-1}$ deja el resto 1 cuando se divide por $n$. La gráfica muestra este resto para cada $n$ impar: todos los primos se ubican en la línea inferior. Encuentra un número **compuesto** que también caiga en la línea, engañando a la prueba.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1200, ymin: -40, ymax: 1200, grid: false, height: 320, padL: 52, axes: { xlabel: 'n', ylabel: "resto", xticks: 200, yticks: 200 },
                params: { a: { min: 2, max: 7, step: 1, value: 2, label: 'base $a$', color: 'blue' }, n: { min: 3, max: 1199, step: 2, value: 91, label: '$n$', color: 'coral' } },
                extra: ({ plot, p, s }) => { let comp = '', pr = '', liar = []; for (let n = 3; n < 1200; n += 2) { if (n % p.a === 0) continue; const r = powmod(p.a, n - 1, n), seg = `M${plot.X(n).toFixed(1)} ${plot.Y(r).toFixed(1)}h0`; if (isPrime(n)) pr += seg; else if (r === 1) liar.push(n); else comp += seg; } return [s('path', { d: comp, stroke: 'var(--ink-3)', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0.5 }), s('path', { d: pr, stroke: 'var(--blue)', 'stroke-width': 4, 'stroke-linecap': 'round' }), ...liar.map((n) => s('circle', { cx: plot.X(n), cy: plot.Y(1), r: 5, class: 'fl-amber' })), s('circle', { cx: plot.X(p.n), cy: plot.Y(p.n % p.a === 0 ? 0 : powmod(p.a, p.n - 1, p.n)), r: 7, fill: 'none', stroke: 'var(--coral)', 'stroke-width': 3 })]; },
                readout: (p) => { if (gcd(p.a, p.n) > 1) return `${p.n} comparte un factor con ${p.a}: elige otro`; const r = powmod(p.a, p.n - 1, p.n); return `$${p.a}^{${p.n - 1}} \\bmod ${p.n} = ${r}$: ` + (r !== 1 ? "**compuesto seguro**" : isPrime(p.n) ? "pasa (y realmente es excelente)" : "**¡aprobado, pero es compuesto!**"); },
                goal: (p) => gcd(p.a, p.n) === 1 && !isPrime(p.n) && powmod(p.a, p.n - 1, p.n) === 1,
                hint: "Los compuestos que pasan se marcan con puntos ámbar en la línea inferior. Con base 2, el primero está entre 300 y 350.",
                solution: { a: 2, n: 341 },
              },
              explain: r`$341 = 11 \times 31$, pero $2^{340}$ deja el resto 1 mod 341. Los compuestos como este son **Fermat pseudoprimos**, y la base es **mentirosa**. Son raros (para base 2 por debajo de 1200: 341, 561, 645, 1105), y un mentiroso para una base generalmente es atrapado por otra: $3^{340} \bmod 341 = 56$.`,
            },
            {
              type: 'mcq',
              title: "Números de carmichael",
              prompt: r`$561 = 3 \times 11 \times 17$ pasa la prueba de Fermat para **todos** los $a$ base que no comparten ningún factor con él. ¿Qué significa eso para la prueba?`,
              choices: [
                { t: "Probar más bases nunca podrá exponer 561, por lo que la prueba simple de Fermat puede engañarse por completo", ok: true },
                { t: "561 es en realidad primo", why: r`$561 = 3 \times 11 \times 17$.` },
                { t: "Solo sucede con 561, así que podemos verificarlo.", why: "Hay infinitos números de este tipo, demostrados en 1994." },
              ],
              explain: r`Números como 561, 1105 y 1729 son **números de Carmichael**: compuestos que engañan la prueba de Fermat para cada base coprima (sólo las bases que comparten un factor los exponen, y es difícil encontrarlas para números grandes). Alford, Granville y Pomerance demostraron en 1994 que hay infinitos.`,
            },
            {
              type: 'numeric',
              title: "La receta de Korselt",
              body: r`Un $n$ compuesto es un número de Carmichael exactamente cuando no tiene ningún factor primo repetido y $p - 1$ divide a $n - 1$ por cada primo $p$ que divide a $n$. Para $561$: $560$ es divisible por $2$, $10$ y $16$. ✓`,
              prompt: r`Marca $1105 = 5 \times 13 \times 17$. El número $1104$ debe ser divisible por $4$, $12$ y $16$, es decir, por su mínimo común múltiplo, $48$. ¿Qué es $1104 \div 48$?`,
              answer: 23,
              wrong: [{ v: 46, why: r`Ese es $1104 \div 24$. El mínimo común múltiplo de 4, 12 y 16 es 48.` }],
              explain: r`$1104 = 48 \times 23$, entonces 1105 es un número de Carmichael. Korselt encontró esta prueba en 1899, una década antes de que Carmichael encontrara el primer ejemplo.`,
            },
            {
              type: 'numeric',
              title: "Una raíz cuadrada falsa",
              body: r`La prueba **Miller-Rabin** cierra el vacío legal. Módulo primo, los únicos números que cuadran a 1 son $1$ y $-1$. Para $341$: $2^{340} \equiv 1$ y $2^{170} \equiv 1$, así que sigue reduciendo el exponente a la mitad. Pero $2^{85} \equiv 32 \pmod{341}$.`,
              prompt: r`Comprueba que 32 es raíz cuadrada de 1 mod 341: ¿cuál es el resto cuando se divide $32^2 = 1024$ por $341$?`,
              answer: 1,
              wrong: [{ v: 3, why: r`Ese es el cociente: $1024 = 3 \times 341 + \,?$` }],
              explain: r`$1024 = 3 \times 341 + 1$, entonces $32^2 \equiv 1$, pero $32 \not\equiv \pm 1$. Un módulo primo no puede tener tal raíz cuadrada, por lo que **341 es compuesto**: Miller-Rabin capta lo que Fermat pasó por alto. Mejor aún, para cualquier compuesto impar, al menos $\tfrac34$ de bases lo exponen, y no hay "números de Carmichael" para esta prueba.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Encontrar un RSA primo",
              prompt: r`Las claves de cifrado necesitan números primos aleatorios alrededor de $2^{1024}$. Las computadoras seleccionan números aleatorios **impares** de ese tamaño y ejecutan Miller-Rabin hasta que uno pasa. Cerca de $N$, aproximadamente 1 en los números $\ln N$ es primo. ¿Cuántos números impares esperas probar? ($\ln 2 \approx 0.693$.)`,
              answer: 1024 * Math.LN2 / 2,
              relTol: 0.03,
              wrong: [{ v: 1024 * Math.LN2, relTol: 0.03, why: "Eso es para todos los números. Saltarse los pares duplica la densidad de números primos entre los candidatos." }],
              hint: r`$\ln 2^{1024} = 1024 \ln 2$. Sólo se prueban los números impares, así que divídelo a la mitad.`,
              explain: r`$\ln 2^{1024} \approx 710$, y omitir números pares lo reduce a la mitad a aproximadamente **355** intentos, cada uno de los cuales toma milisegundos. 40 rondas de Miller-Rabin dejan como máximo una probabilidad $4^{-40} \approx 10^{-24}$ de mentiroso, menos probable que un error de hardware. (Desde 2002, la prueba AKS puede incluso demostrar la primalidad con certeza en tiempo polinomial, pero en la práctica Miller-Rabin es más rápido).`,
            },
          ],
          recap: [
            r`Prueba de Fermat: si $a^{n-1} \not\equiv 1 \pmod n$, entonces $n$ es compuesto.`,
            "Los pseudoprimos y los números de Carmichael (561, 1105, 1729) pueden engañarlo.",
            "Miller-Rabin también verifica las raíces cuadradas de 1, por lo que cada base captura un compuesto con una probabilidad de al menos 3/4.",
          ],
        },
      ],
    },
  ],
};
