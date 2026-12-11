import { fix } from '../lib/svg.js';
const r = String.raw;
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));

// clock of n hours; jump by k each step starting from 0
const clock = ({ n = 12, k = 5, nParam = true, kParam = true } = {}) => ({
  kind: 'graph', equal: true, xmin: -1.4, xmax: 1.4, ymin: -1.35, ymax: 1.35, grid: false, axes: false, maxWidth: 440,
  params: {
    ...(nParam ? { n: { min: 4, max: 16, step: 1, value: n, label: '$n$', color: 'blue', format: (v) => `${v} horas` } } : {}),
    ...(kParam ? { k: { min: 1, max: 15, step: 1, value: k, label: "saltar", color: 'coral', format: (v) => `+${v}` } } : {}),
  },
  extra: ({ plot, p, s }) => {
    const N = nParam ? p.n : n, K = kParam ? p.k : k;
    const pos = (i) => {
      const a = Math.PI / 2 - (2 * Math.PI * i) / N;
      return [Math.cos(a), Math.sin(a)];
    };
    const els = [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2 })];
    const visited = [];
    let cur = 0;
    for (let i = 0; i <= N; i++) {
      visited.push(cur);
      cur = (cur + K) % N;
      if (cur === 0) { visited.push(0); break; }
    }
    const pts = visited.map(pos);
    els.push(s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x * 0.9)} ${plot.Y(y * 0.9)}`).join(''), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2.5, 'stroke-linejoin': 'round', opacity: 0.8 }));
    const hit = new Set(visited);
    for (let i = 0; i < N; i++) {
      const [x, y] = pos(i);
      els.push(s('circle', { cx: plot.X(x * 0.9), cy: plot.Y(y * 0.9), r: 13, class: hit.has(i) ? 'fl-coral' : 'fl-card', stroke: 'var(--ink-3)', 'stroke-width': 1.5 }));
      els.push(s('text', { x: plot.X(x * 0.9), y: plot.Y(y * 0.9) + 5, 'text-anchor': 'middle', class: 'lbl', style: `font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px));${hit.has(i) ? 'fill:#fff' : ''}`, text: String(i) }));
    }
    return els;
  },
  readout: (p) => {
    const N = nParam ? p.n : n, K = kParam ? p.k : k;
    const g = gcd(N, K);
    return g === 1 ? r`$\gcd(${N}, ${K}) = 1$: los saltos visitan **cada** hora.` : r`$\gcd(${N}, ${K}) = ${g}$: solo se visita ${N / g} de las horas ${N}.`;
  },
});


// powers of a mod p, drawn around a circle of the nonzero residues
const powMod = (a, e, m) => { let x = 1; for (let i = 0; i < e; i++) x = (x * a) % m; return x; };
const ISBN = [9, 7, 8, 0, 3, 0, 6, 4, 0, 6, 1, 5];
const isbnSum = (d) => ISBN.reduce((t, x, i) => t + x * (i % 2 ? 3 : 1), 0) + d;

// cut the biggest possible squares off a 1071 × 462 rectangle, again and again: [x, y, side, stage]
const EUCLID_SQ = (() => {
  const out = [];
  let x = 0, y = 0, w = 1071, h = 462, stage = 0;
  while (w > 0 && h > 0) {
    if (w >= h) { while (w >= h) { out.push([x, y, h, stage]); x += h; w -= h; } }
    else { while (h >= w) { out.push([x, y, w, stage]); y += w; h -= w; } }
    stage++;
  }
  return out;
})();
const EUCLID_LINES = ['$1071 = 2 \\times 462 + 147$', '$462 = 3 \\times 147 + 21$', "$147 = 7 \\times 21$, no sobra nada"];
const euclidN = (t) => Math.min(EUCLID_SQ.length, Math.floor(Math.max(0, t - 0.6) / 0.7));

export default {
  id: 'numbers',
  subject: 'math',
  title: "Teoría de números",
  level: "Básico",
  cover: 'numbers',
  tagline: "Primos, divisibilidad, monedas, aritmética de reloj, dígitos de control y códigos secretos.",
  description: r`Los números enteros esconden una sorprendente cantidad de estructura. Examine los números primos, demuestre que hay infinitos, aprenda trucos rápidos de divisibilidad, domine el algoritmo de Euclides de 2300 años de antigüedad, resuelva acertijos con monedas, descubra el pequeño teorema de Fermat y los dígitos de control en cada código de barras, y vea cómo la aritmética del reloj mantiene segura Internet.`,
  chapters: [
    {
      title: "Primos",
      summary: "Los átomos de la aritmética.",
      lessons: [
        {
          id: 'primes',
          title: "Bloques de construcción",
          summary: "Primos y factorización",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Primos y compuestos",
              body: r`Un **primo** es un número entero mayor que 1 cuyos únicos divisores son 1 y él mismo: 2, 3, 5, 7, 11, 13,…
Un número con más divisores es **compuesto**: 4, 6, 8, 9, 10,…

El número **1 no es primo**. Esto no es arbitrario: mantiene verdadero el siguiente hecho.

::: key
**Teorema fundamental de la aritmética:** todo número entero mayor que 1 se puede escribir como producto de números primos exactamente de una manera (aparte del orden de los factores).
:::

Por ejemplo, $60 = 2 \times 2 \times 3 \times 5 = 2^2 \cdot 3 \cdot 5$. Si 1 contara como primo, también podrías escribir $60 = 1 \times 2^2 \cdot 3 \cdot 5$ y las factorizaciones ya no serían únicas.`,
            },
            {
              type: 'mcq',
              title: "Rectángulos de azulejos",
              body: r`Tienes 12 fichas cuadradas. Puedes organizarlos en rectángulos de varias maneras: $1 \times 12$, $2 \times 6$, $3 \times 4$.`,
              prompt: "¿Qué cantidad de mosaicos SÓLO se pueden organizar como una sola fila?",
              cols: 2,
              choices: [
                { t: '13', ok: true },
                { t: '15', why: r`15 fichas forman un rectángulo $3 \times 5$.` },
                { t: '21', why: r`21 fichas forman un rectángulo $3 \times 7$.` },
                { t: '9', why: r`9 fichas forman un cuadrado $3 \times 3$.` },
              ],
              explain: r`13 no se puede dividir en filas iguales (excepto las filas de 1). Números como este, con exactamente dos divisores (1 y ellos mismos), son **primos**.`,
            },
            {
              type: 'mcq',
              title: "Factorizar",
              prompt: "¿Cuál es la factorización prima de 84?",
              cols: 2,
              choices: [
                { t: r`$2^2 \cdot 3 \cdot 7$`, ok: true },
                { t: r`$4 \cdot 21$`, why: "Eso es una factorización, pero 4 y 21 no son primos. Sigue rompiéndolos." },
                { t: r`$2 \cdot 3 \cdot 14$`, why: r`14 no es primo: $14 = 2 \times 7$.` },
                { t: r`$2^2 \cdot 21$`, why: r`21 no es primo: $21 = 3 \times 7$.` },
              ],
              explain: r`$84 = 2 \times 42 = 2 \times 2 \times 21 = 2 \times 2 \times 3 \times 7 = 2^2 \cdot 3 \cdot 7$.`,
            },
            {
              type: 'numeric',
              title: "Contar los divisores",
              body: r`A partir de la factorización prima puedes contar divisores. Cada divisor de $2^2 \cdot 3$ elige una potencia de 2 (0, 1 o 2) y una potencia de 3 (0 o 1): divisores de $3 \times 2 = 6$ (1, 2, 3, 4, 6, 12).`,
              prompt: r`¿Cuántos divisores tiene $72 = 2^3 \cdot 3^2$?`,
              answer: 12,
              wrong: [
                { v: 6, why: r`Cada exponente tiene una opción más que su valor (también puedes elegir potencia 0): $(3+1)(2+1)$.` },
                { v: 5, why: r`Multiplica las opciones, no las sumes: $(3+1) \times (2+1)$.` },
              ],
              explain: r`La potencia de 2 puede ser 0–3 (4 opciones) y la potencia de 3 puede ser 0–2 (3 opciones): divisores $4 \times 3 = 12$.`,
            },
            {
              type: 'interactive',
              title: "Sólo un rectángulo",
              body: r`Organice los mosaicos cuadrados $n$ en rectángulos (en todas las formas, contando $a \times b$ y $b \times a$ una vez). Encuentra un número entre 20 y 30 que haga **solo** una tira $1 \times n$.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 31, ymin: -0.5, ymax: 16, grid: false, axes: false, maxWidth: 560,
                params: { n: { min: 20, max: 30, step: 1, value: 24, label: '$n$', color: 'violet' } },
                extra: ({ plot, p, s }) => { const els = []; let y = 15; for (let a = 1; a * a <= p.n; a++) { if (p.n % a) continue; const b = p.n / a; y -= a; els.push(s('rect', { x: plot.X(0.5), y: plot.Y(y + a), width: plot.X(b) - plot.X(0), height: plot.Y(0) - plot.Y(a), class: 'fl-violet-soft', stroke: 'var(--violet)', 'stroke-width': 1.5 })); for (let i = 1; i < b; i++) els.push(s('line', { x1: plot.X(0.5 + i), x2: plot.X(0.5 + i), y1: plot.Y(y), y2: plot.Y(y + a), stroke: 'var(--violet)', 'stroke-width': 0.6 })); for (let j = 1; j < a; j++) els.push(s('line', { x1: plot.X(0.5), x2: plot.X(0.5 + b), y1: plot.Y(y + j), y2: plot.Y(y + j), stroke: 'var(--violet)', 'stroke-width': 0.6 })); els.push(s('text', { x: plot.X(1 + b), y: plot.Y(y + a / 2) + 5, class: 'tick', text: `${a} × ${b}` })); y -= 0.6; } return els; },
                readout: (p) => { const k = Array.from({ length: p.n }, (_, i) => i + 1).filter((d) => d * d <= p.n && p.n % d === 0).length; return `Mosaicos ${p.n}: **${k}** rectángulo${k === 1 ? '' : 's'}${k === 1 ? " (¡principal!)" : ''}`; },
                goal: (p) => [23, 29].includes(p.n),
                hint: "Un primo no tiene factores excepto 1 y él mismo.",
                solution: { n: 23 },
              },
              explain: r`23 y 29 forman una sola tira: son **principales**. 24, por el contrario, forma cuatro rectángulos ($1 \times 24$, $2 \times 12$, $3 \times 8$, $4 \times 6$), por lo que tiene muchos factores. Por eso es tan conveniente dividir 24 horas y 360 grados.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Ceros finales",
              prompt: r`¿Cuántos ceros hay al final de $10! = 10 \times 9 \times 8 \times \cdots \times 1 = 3{,}628{,}800$? Explícate a ti mismo por qué.`,
              answer: 2,
              wrong: [{ v: 1, why: r`Cada cero final necesita un factor de $10 = 2 \times 5$. Cuenta los 5 en $1 \times 2 \times \cdots \times 10$: provienen del 5 y del 10.` }],
              hint: r`Cada cero al final proviene de un factor $10 = 2 \times 5$. Hay muchos 2 entre el 1 y el 10, así que cuenta cuántos factores de 5 hay.`,
              explain: r`Cada cero final proviene de un factor $10 = 2 \times 5$. Hay muchos 2, así que cuenta los 5: 5 y 10 dan uno cada uno. Son 2 ceros. La factorización prima convierte una pregunta difícil de contar en una fácil.`,
            },
          ],
          recap: [
            "Un primo tiene exactamente dos divisores: 1 y él mismo. 1 no es primo.",
            "Cada número > 1 se factoriza en números primos exactamente de una manera.",
            "Las factorizaciones hacen que los divisores, los ceros finales sean más fáciles de contar.",
          ],
        },
        {
          id: 'sieve',
          title: "Encontrar números primos",
          summary: "El tamiz y una infinidad de números primos.",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "El tamiz de Eratóstenes",
              body: r`Alrededor del año 240 a. C., Eratóstenes encontró los números primos de esta manera: tacha cada múltiplo de 2 (excepto 2), luego cada múltiplo de 3, luego 5, luego 7. Lo que sobrevive es primo. Pruébalo.`,
              widget: { kind: 'sieve', N: 100, primes: [2, 3, 5, 7], needAll: true },
              gate: true,
            },
            {
              type: 'mcq',
              title: "¿Por qué detenerse a las 7?",
              prompt: "¿Por qué es suficiente tachar múltiplos de 2, 3, 5 y 7 para encontrar todos los números primos hasta 100?",
              choices: [
                { t: "Cualquier número compuesto hasta 100 tiene un factor primo de como máximo 10.", ok: true },
                { t: "Porque 7 es el primo más grande de un solo dígito.", why: "La verdadera razón tiene que ver con las raíces cuadradas: √100 = 10." },
                { t: "No es suficiente: también necesitas 11", why: r`Un múltiplo compuesto de 11 por debajo de 100 también tiene un factor más pequeño (como $22 = 2 \times 11$), por lo que ya está tachado.` },
              ],
              explain: r`Si $n = a \times b$ tiene ambos factores mayores que 10, entonces $n > 100$. Entonces, cada número compuesto hasta 100 tiene un factor de como máximo $\sqrt{100} = 10$, lo que significa un factor primo de 2, 3, 5 o 7. En general, para probar si $n$ es primo, solo necesitas probar con números primos hasta $\sqrt n$.`,
            },
            {
              type: 'mcq',
              title: "Prueba principal",
              prompt: "¿Es 221 primo?",
              cols: 2,
              choices: [
                { t: r`No: $221 = 13 \times 17$`, ok: true },
                { t: "si", why: r`Prueba los números primos hasta $\sqrt{221} \approx 14.9$: 2, 3, 5, 7, 11, 13. Uno de ellos funciona.` },
              ],
              hint: r`Como en la última diapositiva: si 221 tuviera dos factores mayores que $\sqrt{221} \approx 14.9$, su producto sería mayor que 221. Así que sólo necesitas probar con los números primos 2, 3, 5, 7, 11 y 13.`,
              explain: r`$\sqrt{221} \approx 14.9$, así que prueba 2, 3, 5, 7, 11, 13. Y $221 = 13 \times 17$.`,
            },
            {
              type: 'explain',
              title: "¿Se acaban alguna vez los números primos?",
              body: r`Alrededor del año 300 a. C., Euclides demostró que hay **infinitos** números primos. El argumento es uno de los más bellos de las matemáticas.

Supongamos que solo hubiera un número finito de números primos, $p_1, p_2, \ldots, p_k$. Multiplícalos todos juntos y suma 1:
$$N = p_1 p_2 \cdots p_k + 1$$
Dividir $N$ por cualquiera de los números primos deja un resto de 1. Entonces ninguno de ellos divide a $N$. Pero $N$ debe tener *algún* factor primo y no puede estar en nuestra lista. Entonces la lista no estaba completa después de todo. Ninguna lista finita puede contener todos los números primos.`,
            },
            {
              type: 'numeric',
              title: "Primos por debajo de 100",
              prompt: r`Al tamizar los números hasta 100, ¿cuántos números primos quedan?`,
              answer: 25,
              explain: r`Hay **25** primos por debajo de 100, que comienzan en 2, 3, 5, 7, 11 y terminan en 89, 97. Por debajo de 1.000 hay 168, y por debajo de un millón 78.498: se adelgazan, pero lentamente.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Una lectura cuidadosa",
              body: r`Toma los números primos 2, 3, 5, 7, 11, 13. Luego $2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 \cdot 13 + 1 = 30031 = 59 \times 509$.`,
              prompt: "¿Esto rompe el argumento de Euclides?",
              choices: [
                { t: "No: 30031 no es primo, pero sus factores primos (59 y 509) son primos nuevos que no están en la lista.", ok: true },
                { t: "Sí: el argumento dice que N debe ser primo", why: r`El argumento sólo dice que $N$ tiene un factor primo que no está en la lista. El propio $N$ no tiene por qué ser primo.` },
              ],
              explain: r`El argumento de Euclides nunca afirma que $N$ sea primo. Muestra que $N$ tiene un factor primo **faltante** en la lista. Aquí los primos que faltan son 59 y 509. De cualquier manera, la lista estaba incompleta.`,
            },
          ],
          recap: [
            "El Tamiz de Eratóstenes encuentra números primos tachando múltiplos.",
            r`Para probar si $n$ es primo, solo necesita probar con primos hasta $\sqrt{n}$.`,
            "Euclides: hay infinitos números primos.",
          ],
        },
      ],
    },
    {
      title: "Divisibilidad",
      summary: "Atajos y el máximo común divisor.",
      lessons: [
        {
          id: 'divisibility',
          title: "Trucos de divisibilidad",
          summary: "Prueba sin dividir",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Por qué funcionan las sumas de dígitos",
              body: r`**La regla de la suma de dígitos:** un número entero es divisible por 3 exactamente cuando la suma de sus dígitos lo es. Lo mismo ocurre con 9. Por ejemplo, 7341 tiene la suma de dígitos $7 + 3 + 4 + 1 = 15$, que es divisible por 3, por lo que 7341 también lo es ($7341 = 3 \times 2447$).

¿Por qué funciona un truco tan extraño? Escribe el número por valor posicional: $7341 = 7 \cdot 1000 + 3 \cdot 100 + 4 \cdot 10 + 1$.

Cada potencia de diez es uno más que un múltiplo de 9: $10 = 9 + 1$, $100 = 99 + 1$, $1000 = 999 + 1$. entonces
$$7341 = (7 \cdot 999 + 3 \cdot 99 + 4 \cdot 9) + (7 + 3 + 4 + 1).$$
El primer tramo es un múltiplo de 9 (y de 3). Así que el número y su suma de dígito dejan el **mismo resto **cuando se divide por 3 o por 9.`,
            },
            {
              type: 'mcq',
              title: "Comprueba lo que sabes",
              prompt: "¿5.823 es divisible por 3?",
              cols: 2,
              choices: [
                { t: "si", ok: true },
                { t: 'No', why: r`Suma los dígitos: $5 + 8 + 2 + 3 = 18$ y 18 es divisible por 3.` },
              ],
              hint: "Suma los dígitos y comprueba si ese pequeño número es divisible por 3.",
              explain: r`Suma de dígitos: $5 + 8 + 2 + 3 = 18$, que es divisible por 3, por lo que 5823 también lo es ($5823 = 3 \times 1941$). Como 18 también es divisible por 9, también lo es 5,823: $5823 = 9 \times 647$.`,
            },
            {
              type: 'multi',
              title: "¿Cuáles lo dividen?",
              prompt: "¿Cuál de estos números divide a 5,940? Selecciona todo lo que corresponda.",
              choices: [
                { t: "2 (termina en dígito par)", ok: true },
                { t: '3', ok: true },
                { t: '9', ok: true },
                { t: "4 (mira los dos últimos dígitos)", ok: true },
                { t: '7', why: r`$5940 = 7 \times 848 + 4$, por lo que al dividir entre 7 queda un resto de 4.` },
              ],
              explain: r`Termina en 0, por lo que es divisible por 2 (y por 5 y 10). La suma de los dígitos es $5 + 9 + 4 + 0 = 18$, por lo que es divisible por 3 y por 9. Los dos últimos dígitos, 40, son divisibles por 4, por lo que el número entero lo es (porque 100 es múltiplo de 4). De hecho $5940 = 2^2 \cdot 3^3 \cdot 5 \cdot 11$, sin factor de 7.`,
            },
            {
              type: 'explain',
              title: "El truco para el 11",
              body: r`Desde $10 = 11 - 1$, las potencias de diez son alternativamente uno menos y uno más que múltiplos de 11. Entonces tome la **suma alterna** de los dígitos, comenzando desde la derecha: $+$, $-$, $+$, $-$,...

Para 5940: $0 - 4 + 9 - 5 = 0$, y 0 es divisible por 11. Entonces $11 \mid 5940$ (léase: "11 divide 5940"). De hecho, $5940 = 11 \times 540$.`,
            },
            {
              type: 'interactive',
              title: "Completa el dígito",
              body: r`Elige el dígito que falta para que $4\square7$ sea divisible por **9**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 2, grid: false, axes: false, height: 120,
                params: { d: { min: 0, max: 9, step: 1, value: 0, label: "dígito faltante", color: 'coral' } },
                extra: ({ plot, p, s }) => ['4', String(p.d), '7'].map((t, i) => [s('rect', { x: plot.X(3 + i * 1.4), y: plot.Y(1.7), width: plot.X(1.2) - plot.X(0), height: plot.Y(0.3) - plot.Y(1.7), rx: 6, class: i === 1 ? 'fl-coral-soft' : 'fl-card', stroke: 'var(--line-2)' }), s('text', { x: plot.X(3.6 + i * 1.4), y: plot.Y(1) + 10, 'text-anchor': 'middle', style: 'font-size:30px;font-weight:700', text: t })]),
                readout: (p) => { const n = 407 + 10 * p.d, ds = 11 + p.d; return `${n}: suma de dígitos ${ds} · ${n % 9 === 0 ? "**divisible por 9** ✓" : `resto ${n % 9} cuando se divide por 9`}`; },
                goal: (p) => p.d === 7,
                hint: "La suma de los dígitos debe ser múltiplo de 9: 4 + ? + 7.",
                solution: { d: 7 },
              },
              explain: r`$4 + 7 + 7 = 18$, múltiplo de 9, entonces $477 = 9 \times 53$. El resto de un número dividido por 9 siempre es igual al resto de la suma de sus dígitos, porque $10 = 9 + 1$ deja el resto 1.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Dígito faltante",
              prompt: r`El número de seis dígitos $41\,7\,\square\,86$ es divisible por 9. ¿Qué dígito va en el cuadro?`,
              answer: 1,
              wrong: [{ v: 10, why: "El cuadro contiene un solo dígito (0–9)." }, { v: 8, why: r`La suma de los dígitos debe ser múltiplo de 9: $4 + 1 + 7 + d + 8 + 6 = 26 + d$.` }],
              explain: r`La suma de dígitos es $26 + d$, que debe ser múltiplo de 9. El único dígito que funciona es $d = 1$, que da 27.`,
            },
          ],
          recap: [
            "3 y 9: prueba la suma de dígitos. 2, 5 y 10: prueba el último dígito. 4: prueba los dos últimos dígitos.",
            "11: toma la suma alterna de los dígitos.",
            "Los trucos funcionan debido a cómo las potencias de 10 se relacionan con cada divisor.",
          ],
        },
        {
          id: 'gcd',
          title: "Algoritmo de Euclides",
          summary: "Máximo común divisor",
          icon: 'reset',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Azulejo más grande",
              body: r`Quiere revestir un suelo de 24 × 36 cm exactamente con baldosas cuadradas idénticas, sin cortes. Una loseta del lado $s$ encaja exactamente solo si $s$ divide 24 **y** $s$ divide 36. (Por ejemplo, las losetas de 4 cm caben: 6 en un lado y 9 en el otro).`,
              hint: "Enumera los números que dividen a 24: 1, 2, 3, 4, 6, 8, 12, 24. ¿Cuál es el mayor que también divide a 36?",
              prompt: "¿Cuál es la mayor longitud lateral de la losa que funciona?",
              unit: 'cm',
              answer: 12,
              wrong: [{ v: 6, why: "6 funciona, pero hay un mosaico más grande que cabe en ambos lados." }, { v: 4, why: "4 divide a ambos, pero no es el más grande." }],
              explain: r`El lado debe dividir 24 y 36. El número más grande que lo hace es 12: el **máximo común divisor**, $\gcd(24, 36) = 12$.`,
            },
            {
              type: 'explain',
              title: "El algoritmo de Euclides",
              body: r`Para números grandes, la factorización es lenta. La idea de Euclides: cualquier número que divida $a$ y $b$ también divide a $a - b$, y por tanto el resto $a \bmod b$. entonces
$$\gcd(a, b) = \gcd(b,\; a \bmod b).$$
Siga reemplazando el par hasta que el resto sea 0:
$$\gcd(252, 105) \to \gcd(105, 42) \to \gcd(42, 21) \to \gcd(21, 0) = 21.$$
Geométricamente: sigue cortando los cuadrados más grandes posibles de un rectángulo. El último cuadrado que encaja exactamente da el mcd.`,
            },
            {
              type: 'numeric',
              title: "Ejecutarlo",
              prompt: r`Utiliza el algoritmo de Euclides para encontrar $\gcd(1071, 462)$.`,
              answer: 21,
              wrong: [{ v: 7, why: r`$1071 \bmod 462 = 147$, $462 \bmod 147 = 21$, $147 \bmod 21 = 0$. El último resto distinto de cero es la respuesta.` }, { v: 3, why: "Continúe hasta que el resto sea 0. El último resto distinto de cero es el mcd." }],
              explain: r`$1071 = 2 \cdot 462 + 147$. Entonces $462 = 3 \cdot 147 + 21$. Entonces $147 = 7 \cdot 21 + 0$. Entonces $\gcd = 21$.`,
            },
            { /*anim2:numbers*/
              type: 'explain',
              kicker: "Explora",
              title: "Euclides con tijeras",
              body: r`Aquí está el algoritmo de Euclides como imagen. Toma un rectángulo de 1071 × 462 y siga cortando el **cuadrado más grande** que encaje. Cada etapa de corte es una línea del algoritmo.`,
              widget: {
                kind: 'graph', equal: true, xmin: -15, xmax: 1086, ymin: -20, ymax: 477, grid: false, axes: false, maxWidth: 640,
                animate: { param: 't', speed: 1, max: 14, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const n = euclidN(p.t), cols = ['blue', 'coral', 'teal'], els = [];
                  els.push(s('rect', { x: plot.X(0), y: plot.Y(462), width: plot.X(1071) - plot.X(0), height: plot.Y(0) - plot.Y(462), fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 2 }));
                  EUCLID_SQ.slice(0, n).forEach(([x, y, a, st]) => {
                    els.push(s('rect', { x: plot.X(x), y: plot.Y(y + a), width: plot.X(a) - plot.X(0), height: plot.Y(0) - plot.Y(a), class: `fl-${cols[st]}`, opacity: 0.45, stroke: `var(--${cols[st]})`, 'stroke-width': 1.5 }));
                    if (a > 100) els.push(s('text', { x: plot.X(x + a / 2), y: plot.Y(y + a / 2) + 5, 'text-anchor': 'middle', class: 'halo-text', style: 'font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px));font-weight:700;fill:var(--ink)', text: String(a) }));
                  });
                  if (n === EUCLID_SQ.length && p.t > 12) {
                    // the last square's side measures everything: a 21 grid fits the whole rectangle
                    let d = '';
                    for (let x = 21; x < 1071; x += 21) d += `M${plot.X(x).toFixed(1)} ${plot.Y(0).toFixed(1)}V${plot.Y(462).toFixed(1)}`;
                    for (let y = 21; y < 462; y += 21) d += `M${plot.X(0).toFixed(1)} ${plot.Y(y).toFixed(1)}H${plot.X(1071).toFixed(1)}`;
                    els.push(s('path', { d, stroke: 'var(--ink-3)', 'stroke-width': 0.6, opacity: 0.6 }));
                  }
                  return els;
                },
                readout: (p) => { const n = euclidN(p.t); if (n === 0) return "un rectángulo de 1071 × 462"; const st = EUCLID_SQ[n - 1][3]; return n === EUCLID_SQ.length && p.t > 12 ? "el cuadrado de 21 × 21 teja todo el rectángulo: $\\gcd(1071, 462) = 21$" : EUCLID_LINES[st]; },
              },
              after: r`Cortar un cuadrado de lado $b$ de un rectángulo $a \times b$ es restar $b$ de $a$; cortar tantos como quepan es dividir y conservar el **resto**. El proceso se detiene cuando los últimos cuadrados encajan exactamente. Ese último cuadrado coloca la tira final, por lo que también coloca la tira anterior, y así sucesivamente: mide 1071 y 462 exactamente, y nada más grande puede hacerlo. Por eso el último resto distinto de cero es el máximo común divisor.`,
            },
            {
              type: 'numeric',
              title: "Mínimo común múltiplo",
              body: r`El **mínimo común múltiplo** satisface $\text{mcm}(a, b) = \dfrac{a \times b}{\gcd(a, b)}$.`,
              prompt: "Un autobús pasa cada 12 minutos y otro cada 18 minutos. Ambos se van ahora. ¿En cuántos minutos saldrán juntos?",
              unit: "mín.",
              answer: 36,
              wrong: [{ v: 216, why: r`Eso es $12 \times 18$, un múltiplo común, pero no menos importante. Dividir por $\gcd(12, 18) = 6$.` }, { v: 6, why: "Ese es el mcd. Necesitas el mínimo común múltiplo." }],
              explain: r`$\text{mcm}(12, 18) = \frac{12 \times 18}{6} = 36$ minutos.`,
            },
            {
              type: 'interactive',
              title: "El azulejo cuadrado más grande.",
              body: r`Alicatar un piso de 48×18 con losetas cuadradas iguales, sin cortes. Encuentra el tamaño de mosaico **más grande** que funcione.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1, xmax: 49, ymin: -1, ymax: 19, grid: false, axes: false, maxWidth: 560,
                params: { t: { min: 1, max: 18, step: 1, value: 4, label: "tamaño del azulejo", color: 'teal' } },
                extra: ({ plot, p, s }) => { const ok = 48 % p.t === 0 && 18 % p.t === 0, els = [s('rect', { x: plot.X(0), y: plot.Y(18), width: plot.X(48) - plot.X(0), height: plot.Y(0) - plot.Y(18), fill: 'var(--surface-2)', stroke: 'var(--ink)', 'stroke-width': 2 })]; for (let x = 0; x + p.t <= 48 + 1e-9; x += p.t) for (let y = 0; y + p.t <= 18 + 1e-9; y += p.t) els.push(s('rect', { x: plot.X(x) + 1, y: plot.Y(y + p.t) + 1, width: plot.X(p.t) - plot.X(0) - 2, height: plot.Y(0) - plot.Y(p.t) - 2, rx: 2, class: ok ? 'fl-teal-soft' : 'fl-coral-soft', stroke: ok ? 'var(--teal)' : 'var(--coral)', 'stroke-width': 1.2 })); return els; },
                readout: (p) => (48 % p.t === 0 && 18 % p.t === 0 ? `Los mosaicos ${p.t} × ${p.t} encajan exactamente: mosaicos ${(48 / p.t) * (18 / p.t)}` : `${p.t} no divide a ${48 % p.t ? '48' : '18'}: quedan huecos`),
                goal: (p) => p.t === 6,
                hint: "El tamaño de la loseta debe dividirse entre 48 y 18.",
                solution: { t: 6 },
              },
              explain: r`6 es el número más grande que divide a ambos: $\gcd(48, 18) = 6$, lo que da 24 fichas. El algoritmo de Euclides lo encuentra sin enumerar los factores: $48 = 2 \times 18 + 12$, $18 = 1 \times 12 + 6$, $12 = 2 \times 6$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: 'Coprime',
              prompt: r`Dos números son **coprimos** cuando su mcd es 1. ¿Cuántos números del 1 al 12 son coprimos con respecto a 12?`,
              answer: 4,
              wrong: [{ v: 5, why: "Marca 1, 5, 7 y 11. ¿Hay otro? 12 = 2²·3, por lo tanto, excluya todos los múltiplos de 2 o 3." }, { v: 6, why: "Excluye cada múltiplo de 2 *o* 3." }],
              explain: r`$12 = 2^2 \cdot 3$, así que excluya los múltiplos de 2 o 3. Eso deja 1, 5, 7, 11: cuatro números. Este recuento se llama totiente de Euler, $\varphi(12) = 4$, y está en el corazón del cifrado RSA que conocerá más adelante.`,
            },
          ],
          recap: [
            r`$\gcd(a, b) = \gcd(b, a \bmod b)$: repetir hasta que el resto sea 0.`,
            r`$\text{mcm}(a, b) = \frac{ab}{\gcd(a, b)}$.`,
            "Los números coprimos no comparten ningún factor primo (su mcd es 1).",
          ],
        },
        {
          id: 'coins',
          title: "Monedas y sellos",
          summary: "¿Qué cantidades puedes hacer?",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Un país con dos monedas",
              body: r`Imagina un país con sólo monedas de 3 y 5 peniques. ¿Qué cantidades puedes pagar exactamente? 3, 5, 6, 8, 9, 10, 11,… pero no 1, 2, 4 o 7.

Pagar peniques $n$ significa encontrar números enteros $a, b \ge 0$ con $3a + 5b = n$. Las ecuaciones cuyas soluciones deben ser números enteros se denominan **ecuaciones diofánticas**, en honor a Diofanto de Alejandría (alrededor del 250 d.C.).`,
            },
            {
              type: 'numeric',
              title: "La última brecha",
              prompt: r`Con monedas de 3 peniques y 5 peniques, ¿cuál es exactamente la cantidad más grande que **no puedes** pagar?`,
              unit: 'p',
              answer: 7,
              wrong: [{ v: 4, why: "4 no se pueden pagar, pero hay una cantidad mayor que tampoco se puede pagar." }, { v: 2, why: "Comprueba también el 4 y el 7." }],
              explain: r`7 es imposible (no es múltiplo de 3 y $7 - 5 = 2$ tampoco lo es). Pero 8, 9 y 10 funcionan, y agregar monedas de 3 peniques alcanza todas las cantidades anteriores. Entonces 7 es el último espacio.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Franqueo",
              prompt: r`Tienes sellos de 5p y 8p. Elige cuántos de cada uno desea hacer exactamente **46p** de envío.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 12, ymin: 0, ymax: 2.6, grid: false, axes: false, height: 160,
                params: { a: { min: 0, max: 9, step: 1, value: 2, label: "sellos 5p", color: 'blue' }, b: { min: 0, max: 5, step: 1, value: 2, label: "sellos 8p", color: 'coral' } },
                extra: ({ plot, p, s }) => {
                  const els = [];
                  for (let i = 0; i < p.a; i++) els.push(s('rect', { x: plot.X(0.3 + i * 1.25), y: plot.Y(2.3), width: plot.X(1.05) - plot.X(0), height: plot.Y(1.5) - plot.Y(2.3), rx: 3, class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 2 }), s('text', { x: plot.X(0.82 + i * 1.25), y: plot.Y(1.9) + 5, class: 'tick', 'text-anchor': 'middle', text: '5p' }));
                  for (let i = 0; i < p.b; i++) els.push(s('rect', { x: plot.X(0.3 + i * 1.6), y: plot.Y(1.1), width: plot.X(1.4) - plot.X(0), height: plot.Y(0.2) - plot.Y(1.1), rx: 3, class: 'fl-coral-soft', stroke: 'var(--coral)', 'stroke-width': 2 }), s('text', { x: plot.X(1 + i * 1.6), y: plot.Y(0.65) + 5, class: 'tick', 'text-anchor': 'middle', text: '8p' }));
                  return els;
                },
                readout: (p) => r`$5 \times ${p.a} + 8 \times ${p.b} = ${5 * p.a + 8 * p.b}$p`,
                goal: (p) => 5 * p.a + 8 * p.b === 46,
                hint: "La cantidad de sellos de 8p debe hacer que el resto sea múltiplo de 5. Prueba diferentes recuentos de 8p.",
                solution: { a: 6, b: 2 },
              },
              explain: r`$6 \times 5 + 2 \times 8 = 30 + 16 = 46$ ✓. Un método sistemático: $46 - 8b$ debe terminar en 0 o 5, lo que obliga a $b = 2$ (dando 30) o $b = 7$ (demasiados). El algoritmo de Euclides puede resolver este tipo de ecuaciones en general.`,
            },
            {
              type: 'numeric',
              title: "Una formula",
              prompt: r`Para dos valores de monedas $a$ y $b$ sin factor común, la cantidad más grande que no puedes ganar es $ab - a - b$ (el **número de Frobenius**). ¿Cuánto cuesta 5p y 8p?`,
              unit: 'p',
              answer: 27,
              wrong: [{ v: 40, why: r`Resta ambos valores: $40 - 5 - 8$.` }],
              explain: r`$5 \times 8 - 5 - 8 = 27$. Comprueba: 27 no se puede hacer, pero 28 ($4 \times 5 + 8$), 29, 30, 31 y 32 sí, y agregar 5 cubre todo lo posterior.`,
            },
            {
              type: 'mcq',
              title: "Cuando falla",
              prompt: r`Con solo monedas de 4p y 6p, ¿hay alguna cantidad más grande que no puedas pagar?`,
              choices: [
                { t: "No: cada cantidad impar es imposible, para siempre", ok: true },
                { t: "Sí: 4 × 6 − 4 − 6 = 14", why: r`La fórmula necesita que los valores sean coprimos. Aquí $\gcd(4, 6) = 2$, por lo que sólo son posibles cantidades pares.` },
              ],
              explain: r`$4a + 6b$ siempre es par, por lo que las cantidades impares nunca funcionan. En general, $ax + by$ solo puede alcanzar múltiples de $\gcd(a, b)$ y (eventualmente) los alcanza a todos. Esa es **la identidad de Bézout**.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Nuggets de pollo",
              prompt: r`Una vez, un restaurante vendía nuggets de pollo solo en cajas de 6, 9 y 20. ¿Cuál es la mayor cantidad de nuggets que **no** pudiste comprar exactamente?`,
              answer: 43,
              wrong: [{ v: 23, why: "23 es imposible, pero también lo son algunos números más grandes. Comprueba 43." }, { v: 37, why: "37 también es imposible, pero un número mayor también lo es. Comprueba 43." }],
              hint: r`Con cajas de 6, una vez que puedas hacer seis cantidades seguidas, agregar más cajas de 6 también hará que cada cantidad sea mayor. Encuentra la última cantidad que no se puede hacer antes de esa serie de seis.`,
              explain: r`No se puede formar 43 (intenta restar 0, 20 o 40 y obtendrás 43, 23, 3, ninguno de los cuales son sumas de 6 y 9). Pero se pueden fabricar del 44 al 49, y agregar cajas de 6 cubre todo lo demás. Con tres o más tamaños de cajas, no existe una fórmula sencilla: calcular los números de Frobenius es un problema difícil en general.`,
            },
          ],
          recap: [
            r`Las ecuaciones diofánticas como $ax + by = n$ necesitan soluciones con números enteros.`,
            r`Con valores coprime $a$, $b$, la mayor cantidad inalcanzable es $ab - a - b$.`,
            r`$ax + by$ sólo puede alcanzar múltiplos de $\gcd(a, b)$ (Bézout).`,
          ],
        },
      ],
    },
    {
      title: "Aritmética modular",
      summary: "Aritmética en un reloj.",
      lessons: [
        {
          id: 'modular',
          title: "Aritmética del reloj",
          summary: "Restos que se envuelven",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "Modificación",
              body: r`**Aritmética modular** mantiene solo restos. escribimos
$$a \equiv b \pmod n$$
("$a$ es congruente con $b$ mod $n$") cuando $a$ y $b$ dejan el mismo resto después de dividir por $n$. Por ejemplo, $59 \equiv 11 \pmod{12}$.

Puedes sumar, restar y multiplicar primero y reducir después, o reducir primero. Obtienes la misma respuesta de cualquier manera. Eso facilita los grandes cálculos.`,
            },
            {
              type: 'numeric',
              title: "¿Qué hora será?",
              prompt: "Son las 9 en punto. ¿Qué hora será dentro de 50 horas (en un reloj de 12 horas)?",
              answer: 11,
              wrong: [{ v: 59, why: "Los relojes dan vuelta cada 12 horas." }, { v: 2, why: r`$50 = 4 \times 12 + 2$, así que suma 2 horas a 9.` }],
              explain: r`50 horas son 4 vueltas completas (48 horas) más 2 horas. $9 + 2 = 11$ en punto.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Saltando alrededor de un reloj",
              body: r`Comience en 0 y siga saltando hacia adelante en la misma cantidad. ¿A qué horas aterrizas?`,
              widget: clock({ n: 12, k: 5 }),
              after: r`Este es el patrón: visitas cada hora exactamente cuando el salto y el tamaño del reloj no comparten ningún factor común (su mcd es 1).`,
            },
            { /*anim:numbers*/
              type: 'explain',
              kicker: "Explora",
              title: "Tablas de multiplicar en un círculo",
              body: r`Coloque 200 puntos alrededor de un círculo, numerados del 0 al 199. Elige un multiplicador $m$ y una cada punto $k$ con el punto $m \times k \bmod 200$. Observa lo que dibujan las tablas de multiplicar a medida que $m$ cambia lentamente.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.15, xmax: 1.15, ymin: -1.15, ymax: 1.15, grid: false, axes: false, maxWidth: 440,
                animate: { param: 't', speed: 0.22, max: 8, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const N = 200, k0 = Math.floor(p.t), f = p.t - k0, m = 2 + k0 + Math.min(1, f / 0.7) ** 2 * (3 - 2 * Math.min(1, f / 0.7));
                  const P = (j) => [plot.X(Math.cos(Math.PI + (2 * Math.PI * j) / N)), plot.Y(Math.sin(Math.PI + (2 * Math.PI * j) / N))];
                  let d = '';
                  for (let k = 0; k < N; k++) {
                    const [x1, y1] = P(k), [x2, y2] = P((m * k) % N);
                    d += `M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`;
                  }
                  return [
                    s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1) - plot.X(0), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 1.5 }),
                    s('path', { d, fill: 'none', stroke: 'var(--blue)', 'stroke-width': 0.8, opacity: 0.7 }),
                  ];
                },
                readout: (p) => { const k0 = Math.floor(p.t), f = p.t - k0, m = 2 + k0 + Math.min(1, f / 0.7) ** 2 * (3 - 2 * Math.min(1, f / 0.7)); const names = { 2: 'a **cardioid** (heart)', 3: 'a **nephroid** (kidney), with 2 cusps', 4: '3 cusps', 5: '4 cusps', 6: '5 cusps', 7: '6 cusps', 8: '7 cusps', 9: '8 cusps', 10: '9 cusps' }; return `multiplicador $m = ${fix(m, 2)}$${f > 0.7 || f === 0 ? ': ' + names[Math.round(m)] : ''}`; },
              },
              after: r`La tabla de multiplicar del 2 dibuja un **cardioide** en forma de corazón, la tabla de multiplicar del 3 una **nefroide**, y en general la tabla de multiplicar $m$ dibuja una curva con cúspides $m - 1$. Estas son las formas trazadas por un punto en un círculo que gira alrededor de otro círculo, y el cardioide es también el contorno del cuerpo principal del conjunto de Mandelbrot. La aritmética de residuos simple, dibujada en un reloj, esconde toda una familia de curvas. (Esta imagen fue popularizada por el video de Mathologer *Times Tables, Mandelbrot and the Heart of Mathematics*.)`,
            },
            {
              type: 'numeric',
              title: "Día de la semana",
              prompt: "Hoy es lunes. ¿Qué día de la semana será dentro de 100 días? (Ingrese 1 para el lunes, 2 para el martes,… 7 para el domingo).",
              answer: 3,
              wrong: [{ v: 2, why: r`$100 = 14 \times 7 + 2$: dos días después del lunes.` }, { v: 1, why: r`100 no es múltiplo de 7: $100 \bmod 7 = 2$.` }],
              explain: r`$100 \bmod 7 = 2$ (desde $98 = 14 \times 7$). Dos días después del lunes es **miércoles**.`,
            },
            {
              type: 'numeric',
              title: "Último dígito de un enorme poder.",
              body: r`Fíjate en los últimos dígitos de las potencias de 7: $7^1 = 7$, $7^2 = 49$, $7^3 = 343$, $7^4 = 2401$, $7^5 = 16807$,…`,
              prompt: r`¿Cuál es el último dígito de $7^{2026}$?`,
              answer: 9,
              wrong: [{ v: 7, why: r`Los últimos dígitos realizan el ciclo 7, 9, 3, 1 con el período 4. Encuentra $2026 \bmod 4$.` }, { v: 1, why: r`Eso sería cierto si 2026 fuera múltiplo de 4. Pero $2026 \bmod 4 = 2$.` }],
              explain: r`Ciclo de últimos dígitos 7, 9, 3, 1 (mod de trabajo 10). $2026 = 4 \times 506 + 2$, por lo que $7^{2026}$ termina como $7^2$, en **9**.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Resto de un gigante",
              prompt: r`¿Cuál es el resto cuando $2^{100}$ se divide entre 3?`,
              answer: 1,
              wrong: [{ v: 2, why: r`$2 \equiv -1 \pmod 3$, entonces $2^{100} \equiv (-1)^{100} = +1$.` }],
              hint: r`2 es uno menos que 3, entonces $2 \equiv -1 \pmod 3$. Puedes cambiar 2 por $-1$ dentro del poder. ¿Qué es $(-1)^{100}$?`,
              explain: r`$2 \equiv -1 \pmod 3$, entonces $2^{100} \equiv (-1)^{100} = 1 \pmod 3$. ¡No es necesario calcular el número de 31 dígitos $2^{100}$!`,
            },
          ],
          recap: [
            r`$a \equiv b \pmod n$ significa que $a$ y $b$ dejan el mismo resto después de dividir por $n$.`,
            "Reducir temprano: puedes sumar y multiplicar en aritmética modular.",
            "Los poderes se repiten en ciclos mod n, lo que facilita los poderes enormes.",
          ],
        },
        {
          id: 'fermat',
          title: "El pequeño teorema de Fermat",
          summary: "Potencias que regresan a 1",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Un patrón sorprendente",
              body: r`Trabaja mod 7 y toma poderes de 3: $3, 9 \equiv 2, 6, 18 \equiv 4, 12 \equiv 5, 15 \equiv 1$. Después de seis pasos, vuelves a 1 y el ciclo se repite.

En 1640, Pierre de Fermat observó que esto siempre sucede con un módulo primo:
::: key
**Pequeño teorema de Fermat:** si $p$ es primo y $a$ no es múltiplo de $p$, entonces $a^{p-1} \equiv 1 \pmod p$.
:::`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Poderes alrededor de un reloj",
              prompt: r`Los seis restos distintos de cero mod 7 se encuentran alrededor del círculo. El camino sigue $a, a^2, a^3, \dots$ (mod 7). Encuentra una base $a$ cuyos poderes visiten **los seis** restos.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.4, xmax: 1.4, ymin: -1.35, ymax: 1.35, grid: false, axes: false, maxWidth: 400,
                params: { a: { min: 2, max: 6, step: 1, value: 2, label: "base una", color: 'coral' } },
                extra: ({ plot, p, s }) => {
                  const pos = (r0) => { const ang = Math.PI / 2 - (2 * Math.PI * (r0 - 1)) / 6; return [0.9 * Math.cos(ang), 0.9 * Math.sin(ang)]; };
                  const seq = [];
                  for (let k = 1; k <= 6; k++) seq.push(powMod(p.a, k, 7));
                  const hit = new Set(seq);
                  const els = [s('path', { d: seq.map((r0, i) => { const [x, y] = pos(r0); return `${i ? 'L' : 'M'}${plot.X(x)} ${plot.Y(y)}`; }).join(''), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2.5, opacity: 0.8 })];
                  for (let r0 = 1; r0 <= 6; r0++) {
                    const [x, y] = pos(r0);
                    els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 15, class: hit.has(r0) ? 'fl-coral' : 'fl-card', stroke: 'var(--ink-3)', 'stroke-width': 1.5 }));
                    const t = s('text', { x: plot.X(x), y: plot.Y(y) + 5, 'text-anchor': 'middle', class: 'lbl', text: String(r0) });
                    if (hit.has(r0)) t.style.fill = 'var(--card)';
                    els.push(t);
                  }
                  return els;
                },
                readout: (p) => {
                  const seq = [];
                  for (let k = 1; k <= 6; k++) seq.push(powMod(p.a, k, 7));
                  return r`poderes de ${p.a} mod 7: ${seq.join(', ')}`;
                },
                goal: (p) => new Set(Array.from({ length: 6 }, (_, k) => powMod(p.a, k + 1, 7))).size === 6,
                hint: "Prueba cada base. Algunos regresan a 1 temprano y omiten el resto.",
                solution: { a: 3 },
              },
              explain: r`3 (y 5) visitan cada resto antes de regresar a 1: se llaman **raíces primitivas** mod 7. Las bases 2 y 4 tienen un ciclo con longitud 3; 6 tiene longitud 2. Pero la longitud de cada ciclo divide a 6 y $a^6 \equiv 1$ para cada base, tal como dijo Fermat.`,
            },
            {
              type: 'numeric',
              title: "Un gran poder, rápidamente.",
              prompt: r`Encuentra el resto cuando $2^{100}$ se divide entre 7. (Pista: $2^3 = 8 \equiv 1 \pmod 7$).`,
              answer: 2,
              wrong: [{ v: 1, why: r`$2^{99} = (2^3)^{33} \equiv 1$, pero hay un factor más de 2.` }, { v: 4, why: r`$100 = 3 \times 33 + 1$, entonces $2^{100} \equiv 2^1$.` }],
              explain: r`$2^{100} = (2^3)^{33} \times 2 \equiv 1^{33} \times 2 = 2 \pmod 7$.`,
            },
            {
              type: 'numeric',
              title: "Usando Fermat",
              prompt: r`Encuentra el resto cuando $3^{2026}$ se divide por 7.`,
              answer: 4,
              wrong: [{ v: 1, why: r`$3^6 \equiv 1$, pero 2026 no es múltiplo de 6: $2026 = 6 \times 337 + 4$.` }, { v: 3, why: r`Reducir el exponente mod 6: $3^{2026} \equiv 3^4$.` }],
              explain: r`Por Fermat, $3^6 \equiv 1 \pmod 7$. Desde $2026 = 6 \times 337 + 4$, $3^{2026} \equiv 3^4 = 81 = 11 \times 7 + 4 \equiv 4$.`,
            },
            {
              type: 'numeric',
              title: "Reduciendo un enorme poder",
              prompt: r`Fermat dice $7^{10} \equiv 1 \pmod{11}$. Úselo para encontrar el resto cuando $7^{222}$ se divide por 11.`,
              answer: 5,
              explain: r`$222 = 22 \times 10 + 2$, entonces $7^{222} \equiv (7^{10})^{22} \times 7^2 \equiv 49 \equiv 5 \pmod{11}$. Un número de casi 190 dígitos, reducido a dos líneas.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Una prueba de primalidad",
              prompt: r`Una computadora encuentra que $2^{90} \not\equiv 1 \pmod{91}$. ¿Qué puede concluir sobre el 91?`,
              choices: [
                { t: "91 definitivamente no es primo", ok: true },
                { t: "91 es definitivamente primo", why: "El teorema de Fermat dice que los números primos siempre dan 1. Obtener algo más demuestra que el número es compuesto." },
                { t: "nada", why: r`Si 91 fuera primo, $2^{90}$ tendría que ser $\equiv 1$. No lo es, por lo que 91 no puede ser primo.` },
              ],
              explain: r`El teorema de Fermat es una **prueba de composición** rápida: si $a^{n-1} \not\equiv 1 \pmod n$, entonces $n$ es compuesto, sin encontrar ningún factor. (De hecho, $91 = 7 \times 13$.) Pasar la prueba no prueba la primalidad, ya que los "números Carmichael" raros como el 561 lo engañan, pero las versiones refinadas son la forma en que las computadoras encuentran los primos enormes que RSA necesita.`,
            },
          ],
          recap: [
            r`Fermat: para $p$ y $a$ primos no divisibles por $p$, $a^{p-1} \equiv 1 \pmod p$.`,
            r`Reducir enormes exponentes mod $p - 1$.`,
            "Fallar la prueba de Fermat demuestra que un número es compuesto.",
          ],
        },
        {
          id: 'checkdigits',
          title: "Verificar dígitos",
          summary: "Detectar errores tipográficos con aritmética",
          icon: 'check',
          steps: [
            {
              type: 'explain',
              title: "Un detector de errores incorporado",
              body: r`Los códigos de barras, números de libros (ISBN), tarjetas bancarias y billetes de tren terminan con un **dígito de control**, elegido de modo que la suma ponderada de todos los dígitos sea múltiplo de 10 (u 11). Si se escribe mal un dígito, la suma casi siempre deja de ser múltiplo, por lo que la computadora sabe que algo anda mal.

En un ISBN-13, los dígitos se ponderan alternativamente 1, 3, 1, 3,… y el total debe ser divisible por 10.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Completa el ISBN",
              prompt: r`El ISBN de un libro es 978-0-306-40615-?. Elige el dígito de control que hace que la suma ponderada sea múltiplo de 10.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 13, ymin: 0, ymax: 2, grid: false, axes: false, height: 120,
                params: { d: { min: 0, max: 9, step: 1, value: 0, label: "dígito de control", color: 'violet' } },
                extra: ({ plot, p, s }) => {
                  const els = [];
                  [...ISBN, p.d].forEach((dg, i) => {
                    els.push(s('text', { x: plot.X(i + 0.5), y: plot.Y(1.2), class: 'lbl', 'text-anchor': 'middle', style: `font-size: 22px; fill: var(--${i === 12 ? 'violet' : 'ink'})`, text: String(dg) }));
                    els.push(s('text', { x: plot.X(i + 0.5), y: plot.Y(0.4), class: 'tick', 'text-anchor': 'middle', text: `×${i % 2 ? 3 : 1}` }));
                  });
                  return els;
                },
                readout: (p) => r`suma ponderada $= ${isbnSum(p.d)}$ ${isbnSum(p.d) % 10 === 0 ? "✓ divisible por 10" : '✗'}`,
                goal: (p) => isbnSum(p.d) % 10 === 0,
                hint: "Los primeros doce dígitos dan una suma ponderada de 93. El dígito de control tiene peso 1.",
                solution: { d: 7 },
              },
              explain: r`Los primeros doce dígitos dan $93$; agregar $7$ hace que $100$ ✓. Entonces el ISBN es 978-0-306-40615-7.`,
            },
            {
              type: 'mcq',
              title: "Un dígito equivocado",
              prompt: r`Si escribe mal un solo dígito de un ISBN-13, ¿el cheque siempre lo detectará?`,
              choices: [
                { t: "Sí: cambiar un dígito cambia la suma en un no múltiplo de 10", ok: true },
                { t: "No: aproximadamente 1 de cada 10 errores tipográficos se escapan", why: r`Cambiar un dígito por $k$ cambia la suma por $k$ o $3k$. Para $k$ del 1 al 9, ninguno de los dos es múltiplo de 10.` },
              ],
              explain: r`Un cambio de $k$ (entre 1 y 9) desplaza la suma en $k$ o $3k$, nunca en un múltiplo de 10, porque 3 y 10 no comparten ningún factor. Se detecta cada error de un solo dígito.`,
            },
            {
              type: 'numeric',
              title: "Dígito de control ISBN-10",
              prompt: r`Un antiguo ISBN-10 comienza con 0-306-40615. Multiplica sus dígitos por 10, 9, 8,…, 2 y suma; se elige el dígito de control $c$ para que el total más $c$ sea divisible por 11. ¿Qué es $c$?`,
              answer: 2,
              hint: r`La suma ponderada de los primeros nueve dígitos es 130.`,
              explain: r`$0\cdot10 + 3\cdot9 + 0\cdot8 + 6\cdot7 + 4\cdot6 + 0\cdot5 + 6\cdot4 + 1\cdot3 + 5\cdot2 = 130$ y $130 + 2 = 132 = 12 \times 11$. Entonces el ISBN completo es 0-306-40615-**2**. (Cuando el dígito de control sería 10, se utiliza una X).`,
            },
            {
              type: 'numeric',
              title: "El cheque de Luhn",
              prompt: r`Las tarjetas de crédito usan el algoritmo de Luhn: desde la derecha, duplica cada segundo dígito (restando 9 si es mayor a 9), suma todo y elige el dígito de control que hace que el total sea múltiplo de 10. Para el número 7992739871, el dígito de control agregado es...`,
              answer: 3,
              explain: r`Duplicar y sumar los dígitos de 7992739871 da 67, por lo que el dígito de control es 3 (lo que da 70). Luhn detecta cada error de un solo dígito y la mayoría de los intercambios de dígitos vecinos.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Dígitos intercambiados",
              prompt: r`Un error tipográfico común intercambia dos dígitos vecinos. ¿Qué intercambio una verificación ISBN-13 **no** detectaría?`,
              choices: [
                { t: "Intercambiando 2 y 7", ok: true },
                { t: "Intercambiando 2 y 3", why: r`La suma cambia por $2 \times (3 - 2) = 2$: atrapado.` },
                { t: "Intercambiando 1 y 9", why: r`La suma cambia en $2 \times 8 = 16$: no es un múltiplo de 10, así que lo pillamos.` },
              ],
              explain: r`Al intercambiar los vecinos $a$ y $b$, uno se mueve del peso 1 al peso 3 y el otro en sentido opuesto, cambiando la suma por $2(a - b)$. Eso es un múltiplo de 10 solo cuando $a - b = \pm 5$, como 2 y 7. El ISBN-10 anterior usaba pesos 10, 9,..., 1 y divisibilidad por 11 (un número primo), que capta **cada** intercambio de vecinos.`,
            },
          ],
          recap: [
            "Los dígitos de control hacen que la suma de dígitos ponderados sea divisible por 10 (u 11).",
            "Los errores tipográficos de un solo dígito siempre se detectan mediante ISBN-13.",
            "Los intercambios de vecinos que difieren en 5 se deslizan; un módulo primo (11) los atrapa a todos.",
          ],
        },
        {
          id: 'codes',
          title: "Códigos secretos",
          summary: "De César a RSA",
          icon: 'eye',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: 'El cifrado César',
              body: r`Usa las 26 letras de la A a la Z, sin la ñ. Para cifrar, avanza tres posiciones: A→D, B→E y, al llegar al final, X→A, Y→B y Z→C. Si numeras las letras del 0 al 25, esto equivale a sumar 3 módulo 26.`,
              prompt: 'Descifra el mensaje «KROD».',
              cols: 2,
              choices: [
                { t: 'HOLA', ok: true },
                { t: 'NURG', why: 'Has avanzado otras tres posiciones. Para descifrar, retrocede tres.' },
                { t: 'OLAS', why: 'Empieza por la primera letra: si retrocedes tres posiciones desde K, llegas a H.' },
              ],
              explain: r`Retrocede tres letras en cada caso: K→H, R→O, O→L y D→A. El mensaje es **HOLA**.`,
            },
            {
              type: 'mcq',
              title: "Fácil de romper",
              prompt: "¿Por qué es fácil descifrar un cifrado César?",
              choices: [
                { t: "Sólo hay 25 turnos posibles para probar", ok: true },
                { t: "Utiliza demasiadas letras.", why: "El problema es la pequeña cantidad de claves posibles." },
                { t: "No puede cifrar mensajes largos", why: "Puede cifrar mensajes de cualquier longitud. Solo tiene muy pocas llaves." },
              ],
              explain: r`Con sólo 25 claves posibles, puedes probarlas todas en un minuto. Incluso los cifrados de sustitución más sofisticados caen en el **análisis de frecuencia**: E es la letra más común en inglés, por lo que el símbolo más común probablemente represente E.`,
            },
            {
              type: 'explain',
              title: "El problema del intercambio de claves",
              body: r`Todo cifrado clásico tiene la misma debilidad: el remitente y el receptor deben compartir una **clave secreta** de antemano. ¿Cómo podrías compartir una clave con un sitio web que nunca has visitado, a través de una Internet que cualquiera puede espiar?

En 1977, Rivest, Shamir y Adleman publicaron **RSA**: un sistema de **clave pública**. Todos pueden conocer su clave *pública* y usarla para bloquear mensajes para usted. Sólo tu clave *privada* puede desbloquearlos.`,
            },
            {
              type: 'explain',
              title: "Cómo funciona RSA (en miniatura)",
              body: r`1. Elige dos números primos, digamos $p = 5$ y $q = 11$. Su producto $n = 55$ es público.
2. Elige un exponente público, $e = 3$. Para enviar el mensaje $m$, calcule $c = m^e \bmod n$.
3. El exponente privado $d = 27$ satisface $e \cdot d \equiv 1 \pmod{(p-1)(q-1)}$, que aquí es $\pmod{40}$. Luego $c^d \bmod n = m$, recuperando el mensaje.

Encontrar $d$ requiere conocer $p$ y $q$. Con números primos de cientos de dígitos, nadie sabe cómo factorizar $n$ en un tiempo razonable. Esa es la cerradura.`,
            },
            {
              type: 'numeric',
              title: "Cifrar",
              prompt: r`Con $n = 55$ y $e = 3$, cifre el mensaje $m = 2$: calcule $2^3 \bmod 55$.`,
              answer: 8,
              wrong: [{ v: 6, why: r`$2^3$ significa $2 \times 2 \times 2$, no $2 \times 3$.` }],
              explain: r`$2^3 = 8$ y $8 \bmod 55 = 8$. El texto cifrado es 8. (El descifrado calcula $8^{27} \bmod 55$, que vuelve a 2).`,
            },
            {
              type: 'interactive',
              title: "Descifrar el cifrado César",
              body: r`El mensaje cifrado es **KROD PXQGR**. Mueve el control hasta leer una frase en español. Usa el alfabeto de 26 letras, sin la ñ.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 1, grid: false, axes: false, height: 40,
                params: { k: { min: 0, max: 25, step: 1, value: 0, label: "retroceder por", color: 'violet' } },
                readout: (p) => `decodificado: **${'KROD PXQGR'.replace(/[A-Z]/g, (ch) => String.fromCharCode(((ch.charCodeAt(0) - 65 - p.k + 26) % 26) + 65))}**`,
                goal: (p) => p.k === 3,
                hint: "Según se informa, Julio César utilizó un pequeño turno.",
                solution: { k: 3 },
              },
              explain: r`Al retroceder tres posiciones aparece **HOLA MUNDO**. Solo hay 25 desplazamientos distintos de cero: puedes probarlos todos en segundos.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Qué lo mantiene seguro?",
              prompt: "¿Qué permitiría a un atacante romper RSA?",
              choices: [
                { t: "Un método rápido para factorizar números grandes en números primos", ok: true },
                { t: "Conociendo la clave pública", why: "La clave pública debe ser pública. La seguridad depende de no poder extraer la clave privada a partir de ella." },
                { t: "Una computadora más rápida para multiplicar", why: "Multiplicar números primos ya es fácil. Deshacer la multiplicación (factorizar) es lo difícil." },
              ],
              explain: r`Multiplicar dos números primos grandes es fácil. Se cree que deshacerlo, factorizar $n$ nuevamente en $p \times q$, es extremadamente difícil para las computadoras comunes. Una **computadora cuántica** suficientemente grande que ejecute el algoritmo de Shor podría factorizar rápidamente, razón por la cual los criptógrafos ya están cambiando a nuevos sistemas "post-cuánticos".`,
            },
          ],
          recap: [
            "Caesar cambia las letras mod 26, pero con solo 25 teclas es fácil de romper.",
            "La criptografía de clave pública (RSA) resuelve el problema del intercambio de claves.",
            "La seguridad de RSA depende de lo difícil que es factorizar números grandes.",
          ],
        },
      ],
    },
  ],
};
