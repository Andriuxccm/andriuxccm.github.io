const r = String.raw;

// Hilbert's hotel: who is in rooms 1–20 under each plan
const HOTEL = ["cada habitación llena", "un nuevo invitado", "un autobús de nuevos invitados", "infinitos autobuses"];
const hotelRoom = (plan, n) => {
  if (plan === 0) return ['old', n];
  if (plan === 1) return n === 1 ? ["nueva", 1] : ['old', n - 1];
  if (plan === 2) return n % 2 === 0 ? ['old', n / 2] : ["nueva", (n + 1) / 2];
  const k = Math.log2(n); if (Number.isInteger(k) && k >= 1) return ['old', k];
  for (let b = 1; 3 ** b <= n; b++) for (let g = 1; 3 ** b * 5 ** g <= n; g++) if (3 ** b * 5 ** g === n) return ['bus', `${b}.${g}`];
  return null;
};
// Cantor's zigzag list of positive fractions (duplicates skipped)
const ZIGZAG = (() => { const g = (a, b) => (b ? g(b, a % b) : a), L = []; for (let d = 2; L.length < 60; d++) { const cells = []; for (let p = 1; p < d; p++) cells.push([p, d - p]); if (d % 2 === 1) cells.reverse(); for (const c of cells) if (g(c[0], c[1]) === 1) L.push(c); } return L; })();
// six binary sequences for the diagonal game
const LIST = ['101100', '011010', '110111', '000101', '111001', '010110'];
// Riemann rearrangement of 1 − 1/2 + 1/3 − …: greedily take positive terms until above the target, then negative ones until below
const rearrange = (target, N = 400) => { let s = 0, pi = 0, ni = 0; const sums = []; for (let k = 0; k < N; k++) { if (s <= target) { s += 1 / (2 * pi + 1); pi++; } else { ni++; s -= 1 / (2 * ni); } sums.push(s); } return sums; };
// interleave the decimal digits of x and y (3 digits each)
const interleave = (x, y) => { const a = Math.round(x * 1000).toString().padStart(3, '0'), b = Math.round(y * 1000).toString().padStart(3, '0'); return `0.${a[0]}${b[0]}${a[1]}${b[1]}${a[2]}${b[2]}`; };
const ternary = (x, n = 8) => { let s = ''; for (let i = 0; i < n; i++) { x *= 3; const d = Math.floor(x + 1e-9); s += d; x -= d; } return s; };
const inCantor = (x) => { for (let i = 0; i < 30; i++) { x *= 3; const d = Math.floor(x + 1e-12); if (d === 1 && x - 1 > 1e-9) return false; x -= d; if (x < 1e-12) return true; } return true; };

// the order-n Hilbert curve through the centres of a 2^n × 2^n grid (the standard index-to-point conversion)
const hilbertPts = (n) => {
  const N = 2 ** n, out = [];
  for (let d = 0; d < N * N; d++) {
    let x = 0, y = 0, t = d;
    for (let s = 1; s < N; s *= 2) {
      const rx = 1 & (t >> 1), ry = 1 & (t ^ rx);
      if (ry === 0) { if (rx === 1) { x = s - 1 - x; y = s - 1 - y; } const tmp = x; x = y; y = tmp; }
      x += s * rx; y += s * ry; t >>= 2;
    }
    out.push([(x + 0.5) / N, (y + 0.5) / N]);
  }
  return out;
};
const HILBERT = [1, 2, 3, 4, 5, 6].map(hilbertPts);
const hilbertStage = (t) => { const k = Math.min(5, Math.floor(t / 3.2)), u = Math.min(1, ((t % 3.2) / 2.2)); return { k, u: k === 5 && t > 16 ? 1 : u }; };

export default {
  id: 'infinity',
  subject: 'math',
  title: "El infinito",
  level: "Avanzado",
  cover: 'infinity',
  tagline: "El hotel de Hilbert, decorados contables, infinitos más grandes que el infinito y el polvo del decorado de Cantor.",
  description: r`El infinito rompe la intuición cotidiana. Un hotel lleno puede acoger una infinidad de nuevos huéspedes, hay exactamente tantos números pares como enteros y, sin embargo, algunos infinitos son estrictamente mayores que otros. Siga paso a paso los sorprendentes argumentos de Cantor, aplaste un cuadrado en una línea y explore un conjunto sin longitud pero con incontables puntos.`,
  prereq: "Lógica y demostración",
  chapters: [
    {
      title: "Contando para siempre",
      summary: "Cuando “mismo tamaño” significa emparejar.",
      lessons: [
        {
          id: 'hilbert',
          title: "Hotel Hilbert",
          summary: "Siempre hay espacio para más",
          icon: 'layers',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "¿No hay vacantes?",
              body: r`Un hotel tiene infinitas habitaciones, numeradas 1, 2, 3,… y todas las habitaciones están ocupadas. Llega un nuevo invitado.`,
              prompt: "¿Podrá el gerente incluirla sin desalojar a nadie?",
              choices: [
                { t: "Sí: todos se mueven de la habitación n a la habitación n + 1, liberando la habitación 1", ok: true },
                { t: "No: el hotel está lleno", why: "Con infinitas habitaciones, \"lleno\" no significa lo que significa para los hoteles finitos. Intenta mover a todos uno por uno." },
              ],
              explain: r`El huésped de la habitación 1 pasa a la habitación 2, el de la habitación 2 pasa a la habitación 3, y así sucesivamente. Todos todavía tienen una habitación y la habitación 1 está libre. Este experimento mental, presentado por David Hilbert en una conferencia de 1924, muestra que los conjuntos infinitos se comportan de manera extraña.`,
            },
            {
              type: 'mcq',
              title: "Un autobús infinito",
              prompt: "Ahora llega un autobús con infinitos nuevos invitados (numerados 1, 2, 3,…). ¿Cómo puede el hotel completo acomodarlos a todos?",
              choices: [
                { t: "Mueve a todos los huéspedes actuales de la habitación n a la habitación 2n, liberando todas las habitaciones impares", ok: true },
                { t: "Cambia a todos por uno, infinitas veces", why: "Cada turno libera una habitación, pero ese proceso nunca termina. Necesitas un solo movimiento que libere infinitas habitaciones a la vez." },
                { t: "es imposible", why: "Es posible. Busca un movimiento que deje infinitas habitaciones vacías." },
              ],
              explain: r`Después de pasar de la habitación $n$ a la habitación $2n$, los invitados actuales llenan todas las habitaciones pares. Todas las habitaciones impares (1, 3, 5,…) están vacías y hay una infinidad de ellas: el nuevo huésped $k$ pasa a la habitación $2k - 1$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Los planes del director nocturno",
              body: r`Aquí están las primeras 20 habitaciones del hotel. Revise los planes y observe dónde terminan todos. Los invitados azules ya se estaban quedando; Los invitados coralinos son los recién llegados.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 2.3, grid: false, axes: false, height: 200,
                params: { plan: { min: 0, max: 3, step: 1, value: 0, label: "planear", color: 'violet', format: (v) => HOTEL[v] } },
                extra: ({ plot, p, s }) => { const els = []; for (let n = 1; n <= 20; n++) { const col = (n - 1) % 10, row = n <= 10 ? 1.2 : 0.1, who = hotelRoom(p.plan, n); els.push(s('rect', { x: plot.X(col + 0.06), y: plot.Y(row + 0.95), width: plot.X(0.88) - plot.X(0), height: plot.Y(0) - plot.Y(0.95), rx: 6, class: who ? (who[0] === 'old' ? 'fl-blue-soft' : 'fl-coral-soft') : 'fl-card', stroke: 'var(--line-2)' })); els.push(s('text', { x: plot.X(col + 0.14), y: plot.Y(row + 0.75), class: 'tick', text: String(n) })); if (who) els.push(s('text', { x: plot.X(col + 0.5), y: plot.Y(row + 0.3), 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', fill: who[0] === 'old' ? 'var(--blue)' : 'var(--coral)', text: who[0] === 'old' ? `invitado ${who[1]}` : who[0] === 'new' ? `nuevo ${who[1]}` : `autobús ${who[1]}` })); } return els; },
                readout: (p) => ["Todas las habitaciones están ocupadas.", "Todos subieron uno: la habitación 1 es gratuita para el recién llegado.", "Los antiguos huéspedes duplicaron el número de habitaciones; el autobús llena las habitaciones impares.", "Invitados antiguos en potencias de 2, autobús b invitado g en la habitación 3ᵇ×5ᵍ. Muchas habitaciones permanecen vacías, lo cual está permitido."][p.plan],
              },
              after: r`En cada plan, cada huésped antiguo todavía tiene una habitación y cada recién llegado obtiene una. Ninguna habitación tiene capacidad para dos invitados, porque cada plan es una regla **uno a uno**. Ese es el truco de los conjuntos infinitos.`,
            },
            {
              type: 'numeric',
              title: "¿Qué habitación?",
              prompt: "Según ese plan, ¿qué habitación obtiene el nuevo huésped número 50?",
              hint: r`Los huéspedes antiguos se trasladan a las habitaciones pares $2, 4, 6, \ldots$ Los nuevos huéspedes llenan las habitaciones impares en orden: el nuevo huésped $k$ obtiene la habitación $2k - 1$.`,
              answer: 99,
              wrong: [{ v: 100, why: r`Incluso las habitaciones están ocupadas. El nuevo invitado $k$ va a la habitación impar $2k - 1$.` }, { v: 50, why: "La habitación 50 está nivelada, por lo que ahora alberga a un antiguo huésped." }],
              explain: r`El nuevo huésped $k$ va a la habitación $2k - 1$, por lo que el huésped 50 obtiene la habitación 99.`,
            },
            {
              type: 'mcq',
              title: "Infinidad de autobuses",
              prompt: "Ahora llegan infinitos autobuses, cada uno con un número infinito de invitados. ¿El hotel todavía puede acomodar a todos?",
              choices: [
                { t: "Sí: por ejemplo, traslade a los antiguos huéspedes a las habitaciones 2ⁿ y coloque al huésped g del autobús b en la habitación 3ᵇ × 5ᵍ", ok: true },
                { t: "No: son demasiados", why: "Sorprendentemente, todavía es posible. Cada huésped se describe mediante un par de números enteros y se pueden enumerar pares de números enteros." },
              ],
              explain: r`Mantenga a los antiguos invitados en las habitaciones $2^n$ y envíe al invitado $g$ del autobús $b$ a la habitación $3^b \cdot 5^g$. La factorización prima única (¡de la teoría de números!) garantiza que no habrá dos personas en la misma habitación. Infinito × infinito sigue teniendo el mismo tamaño que el infinito.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Autobús 1, asiento 2",
              prompt: r`Según el plan de muchos autobuses, el huésped $g$ del autobús $b$ va a la habitación $3^b \times 5^g$. ¿Qué habitación tiene el huésped 2 del autobús 1?`,
              answer: 75,
              wrong: [{ v: 45, why: r`Eso es $3^2 \times 5^1$: bus 2, invitado 1. Quieres $3^1 \times 5^2$.` }, { v: 15, why: "Ese es el huésped 1 del autobús 1." }],
              explain: r`$3^1 \times 5^2 = 3 \times 25 = 75$. Debido a que cada número entero influye en los números primos de una sola manera, nunca se pueden enviar dos invitados a la misma habitación, y los invitados antiguos (potencias de 2) nunca chocan con los recién llegados.`,
            },
          ],
          recap: [
            "Un hotel completamente infinito aún puede aceptar nuevos huéspedes si los traslada a todos.",
            "Mover invitados de la habitación n a la habitación 2n libera infinitas habitaciones.",
            "Incluso caben infinitos autobuses infinitos. El infinito funciona de manera diferente.",
          ],
        },
        {
          id: 'countable',
          title: "El mismo tamaño",
          summary: "Emparejar conjuntos infinitos",
          icon: 'hand',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Sillas y personas",
              prompt: "¿Cómo saber si en una habitación hay el mismo número de personas que de sillas, sin contar ninguna de las dos?",
              choices: [
                { t: "Pide a todos que se sienten: si todas las sillas están ocupadas y nadie está de pie, coinciden", ok: true },
                { t: "No puedes sin contar", why: "Emparejar cosas uno a uno muestra que coinciden, sin necesidad de contar." },
              ],
              explain: r`Emparejar cosas uno a uno muestra que dos colecciones tienen el mismo tamaño, sin contar. Georg Cantor utilizó exactamente esta idea para comparar conjuntos **infinitos**.`,
            },
            {
              type: 'explain',
              title: "Correspondencia uno a uno",
              body: r`Dos conjuntos son del **mismo tamaño** si sus elementos se pueden emparejar perfectamente: cada elemento de uno coincide exactamente con uno del otro, sin que quede ninguno. Esto se llama **biyección**.

Según esta definición, hay exactamente tantos números **pares** como números enteros:
$$1 \leftrightarrow 2,\quad 2 \leftrightarrow 4,\quad 3 \leftrightarrow 6,\quad \ldots,\quad n \leftrightarrow 2n$$
¡Una parte puede ser tan grande como el todo! En realidad, esa es la propiedad definitoria de los conjuntos infinitos.`,
            },
            {
              type: 'mcq',
              title: "Los enteros también",
              prompt: "¿Se pueden emparejar todos los números enteros (…, −2, −1, 0, 1, 2,…) con los números de conteo 1, 2, 3,…?",
              choices: [
                { t: "Sí: enumérelos como 0, 1, −1, 2, −2, 3, −3,…", ok: true },
                { t: "No: hay el doble de números enteros", why: "Intercale los positivos y los negativos en una sola lista y cada número entero obtendrá una posición." },
              ],
              explain: r`Enumérelos alternativamente: 0, 1, −1, 2, −2,… Cada número entero aparece exactamente una vez, en una posición definida. Cualquier conjunto que pueda enumerarse así se llama **contable**.`,
            },
            {
              type: 'explain',
              title: "Incluso las fracciones",
              body: r`¿Seguramente hay más fracciones que números enteros? ¡Entre dos fracciones cualesquiera hay infinitas más!

El truco de Cantor: organiza las fracciones positivas $\frac{p}{q}$ en una cuadrícula (numerador $p$ hacia arriba, denominador $q$ hacia abajo), luego recorre la cuadrícula a lo largo de sus diagonales: $\frac11, \frac21, \frac12, \frac13, \frac22, \frac31, \ldots$ Omite duplicados como $\frac22 = \frac11$. Eventualmente se alcanza cada fracción, por lo que las fracciones también se pueden enumerar: son **contables**.`,
              widget: {
                kind: 'figure', w: 600, h: 300, label: "Cantor zigzaguea a través de fracciones",
                draw: ({ s }) => {
                  const els = [];
                  const cell = 62, x0 = 120, y0 = 40;
                  const order = [[1, 1], [2, 1], [1, 2], [1, 3], [2, 2], [3, 1], [4, 1], [3, 2], [2, 3], [1, 4]];
                  const pos = (p, q) => [x0 + (p - 1) * cell, y0 + (q - 1) * cell];
                  els.push(s('path', { d: order.map(([p, q], i) => { const [x, y] = pos(p, q); return `${i ? 'L' : 'M'}${x} ${y}`; }).join(''), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 3, opacity: 0.7 }));
                  for (let q = 1; q <= 4; q++) for (let p = 1; p <= 5; p++) {
                    const [x, y] = pos(p, q);
                    els.push(s('text', { x, y: y + 6, 'text-anchor': 'middle', class: 'lbl', style: `font-size:max(calc(16px * var(--fs, 1)), var(--fmin, 0px));${gcd(p, q) > 1 ? 'opacity:.3' : ''}`, text: `${p}/${q}` }));
                  }
                  return els;
                },
              },
              after: "Las fracciones descoloridas son duplicados (como 2/2 = 1/1) y se omiten.",
            },
            {
              type: 'interactive',
              title: "¿Dónde está 3/4?",
              body: r`Aquí está el zigzag de Cantor a través de las fracciones (se omitieron los duplicados). Muévase por la lista para encontrar la posición de $\frac34$.`,
              widget: {
                kind: 'graph', xmin: 0.4, xmax: 7.6, ymin: 0.4, ymax: 7.6, grid: false, axes: false, maxWidth: 420, equal: true,
                params: { n: { min: 1, max: 30, step: 1, value: 5, label: "posición", color: 'coral' } },
                extra: ({ plot, p, s }) => { const g = (a, b) => (b ? g(b, a % b) : a), els = [], P = ([a, b]) => `${plot.X(a).toFixed(1)} ${plot.Y(8 - b).toFixed(1)}`; els.push(s('path', { d: 'M' + ZIGZAG.slice(0, p.n).map(P).join('L'), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 3, opacity: 0.6 })); for (let a = 1; a <= 7; a++) for (let b = 1; b <= 7; b++) { const idx = ZIGZAG.findIndex(([x, y]) => x === a && y === b); const on = idx >= 0 && idx < p.n; els.push(s('text', { x: plot.X(a), y: plot.Y(8 - b) + 6, 'text-anchor': 'middle', class: 'lbl', style: `font-size:max(calc(15px * var(--fs, 1)), var(--fmin, 0px));${g(a, b) > 1 ? 'opacity:.25' : ''};${on ? 'font-weight:700' : ''}`, fill: idx === p.n - 1 ? 'var(--coral)' : on ? 'var(--ink)' : 'var(--ink-3)', text: `${a}/${b}` })); } return els; },
                readout: (p) => { const [a, b] = ZIGZAG[p.n - 1]; return `posición ${p.n}: **${a}/${b}**`; },
                goal: (p) => { const [a, b] = ZIGZAG[p.n - 1]; return a === 3 && b === 4; },
                hint: "3/4 está en la diagonal donde numerador + denominador = 7.",
                solution: { n: 15 },
              },
              explain: r`$\frac34$ es la fracción **15** de la lista. Cada fracción $\frac pq$ se encuentra en la diagonal $p + q$, y cada diagonal es finita, por lo que cada fracción tiene una posición finita y definida. Eso es exactamente lo que significa "contable".`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Pares de números",
              prompt: "¿Es contable el conjunto de todos los pares de números para contar (como (3, 7))?",
              cols: 2,
              choices: [
                { t: "si", ok: true },
                { t: 'No', why: r`Es exactamente la cuadrícula que se usa para las fracciones: barre las diagonales y aparecerá cada par.` },
              ],
              explain: r`Coloca los pares en una cuadrícula y barre las diagonales, al igual que las fracciones. Por eso también funciona el truco de los autobuses infinitos en el hotel Hilbert.`,
            },
          ],
          recap: [
            "Dos conjuntos tienen el mismo tamaño si se pueden emparejar uno a uno.",
            "Los números pares, enteros, fracciones y pares de números son todos contables: del mismo tamaño que 1, 2, 3,…",
            "Un conjunto infinito puede tener el mismo tamaño que una parte de sí mismo.",
          ],
        },
      ],
    },
    {
      title: "Infinitos más grandes",
      summary: "El argumento diagonal de Cantor.",
      lessons: [
        {
          id: 'diagonal',
          title: "El argumento de la diagonal",
          summary: "Incontables reales",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Construye un número faltante",
              body: r`Supongamos que alguien afirma tener una lista completa:

| | decimales |
|---|---|
| 1er | 0.**5**1 4 2 8… |
| 2do | 0.3 **3** 3 3 3… |
| 3er | 0.7 1 **8** 2 8… |
| 4to | 0.1 4 1 **4** 2… |
| … | … |

Construye un nuevo número $x$ dígito a dígito: haga que su **primer** dígito difiera del primer dígito del primer número, su **segundo** dígito difiera del segundo dígito del segundo número, y así sucesivamente a lo largo de la diagonal. (Una regla segura: use 5, a menos que el dígito diagonal sea 5, entonces use 6.)

Aquí $x = 0.6555\ldots$ se diferencia del número $n$th en el dígito $n$th, por lo que no puede estar **en ningún lugar** de la lista. La lista estaba incompleta y **todas** las listas están incompletas.`,
            },
            {
              type: 'numeric',
              title: "Ahora tú",
              body: r`Usando la regla "5, a menos que el dígito diagonal sea 5, entonces 6", y la lista anterior, los primeros cuatro dígitos de $x$ son 6, 5, 5, 5.`,
              prompt: r`Si el quinto número de la lista fuera 0.2 7 1 8 **5** 9…, ¿cuál sería el quinto dígito de x?`,
              answer: 6,
              wrong: [{ v: 5, why: "El quinto dígito del quinto número es 5, por lo que x debe usar 6 allí para diferir." }],
              explain: r`El quinto dígito del quinto número es 5, por lo que la regla da 6. Ahora $x$ también difiere del quinto número.`,
            },
            {
              type: 'mcq',
              title: "¿Enumerar todos los decimales?",
              prompt: "Dado que incluso las fracciones se pueden enumerar, ¿podría todo número real entre 0 y 1 (cada decimal infinito) incluirse en una lista infinita?",
              choices: [
                { t: "No: cualquier lista debe omitir algunos", ok: true },
                { t: "Sí, con un pedido bastante inteligente.", why: "Cantor demostró en 1891 que ninguna lista, por inteligente que sea, puede contenerlos todos." },
              ],
              explain: r`Cualquiera que sea la lista que alguien proponga, la receta de la diagonal construye un número que falta en ella. Este es el **argumento diagonal** de Cantor (1891): ninguna lista de números reales puede estar nunca completa.`,
            },
            {
              type: 'interactive',
              title: "Superar la lista",
              body: r`Aquí hay una lista de seis secuencias binarias (solo sus primeros seis dígitos). Cree su propia secuencia (fila inferior) que **difiere de cada fila**. Los dígitos diagonales están resaltados.`,
              widget: {
                kind: 'graph', xmin: -1.6, xmax: 6, ymin: -1.2, ymax: 6.2, grid: false, axes: false, maxWidth: 400, equal: true,
                params: Object.fromEntries([0, 1, 2, 3, 4, 5].map((k) => [`b${k}`, { min: 0, max: 1, step: 1, value: [0, 1, 0, 1, 1, 0][k], label: `dígito ${k + 1}`, color: k % 2 ? 'blue' : 'violet' }])),
                extra: ({ plot, p, s }) => { const mine = [0, 1, 2, 3, 4, 5].map((k) => String(p[`b${k}`])).join(''), els = []; LIST.forEach((row, i) => { const same = row === mine; els.push(s('text', { x: plot.X(-1.1), y: plot.Y(5.5 - i) + 6, class: 'tick', text: `${i + 1}.` })); for (let k = 0; k < 6; k++) { els.push(s('rect', { x: plot.X(k + 0.05), y: plot.Y(5.95 - i), width: plot.X(0.9) - plot.X(0), height: plot.Y(0) - plot.Y(0.9), rx: 4, class: k === i ? 'fl-amber-soft' : same ? 'fl-coral-soft' : 'fl-card', stroke: 'var(--line)' })); els.push(s('text', { x: plot.X(k + 0.5), y: plot.Y(5.5 - i) + 6, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(16px * var(--fs, 1)), var(--fmin, 0px));font-family:var(--font-mono)', text: row[k] })); } }); for (let k = 0; k < 6; k++) { els.push(s('rect', { x: plot.X(k + 0.05), y: plot.Y(-0.25), width: plot.X(0.9) - plot.X(0), height: plot.Y(0) - plot.Y(0.9), rx: 4, class: 'fl-violet-soft', stroke: 'var(--violet)' })); els.push(s('text', { x: plot.X(k + 0.5), y: plot.Y(-0.7) + 6, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(16px * var(--fs, 1)), var(--fmin, 0px));font-weight:700;font-family:var(--font-mono)', text: mine[k] })); } els.push(s('text', { x: plot.X(-1.1), y: plot.Y(-0.7) + 6, class: 'tick', text: "tu" })); return els; },
                readout: (p) => { const mine = [0, 1, 2, 3, 4, 5].map((k) => String(p[`b${k}`])).join(''), hit = LIST.findIndex((r) => r === mine); return hit >= 0 ? `Su secuencia **coincide con la fila ${hit + 1}**.` : "Tu secuencia difiere de cada fila ✓"; },
                goal: (p) => { const mine = [0, 1, 2, 3, 4, 5].map((k) => String(p[`b${k}`])).join(''); return !LIST.includes(mine); },
                hint: "Invierte la diagonal: haz que tu dígito k sea el opuesto al dígito k de la fila k.",
                solution: { b0: 0, b1: 0, b2: 1, b3: 0, b4: 1, b5: 1 },
              },
              explain: r`Cualquier elección funciona siempre que no coincida con ninguna fila, pero la receta de Cantor **siempre** funciona: invertir la diagonal, $0 \leftrightarrow 1$. Aquí la diagonal dice 1 1 0 1 0 0, por lo que 001011 difiere de la fila $k$ en el dígito $k$. Para una lista infinita, la misma receta produce una secuencia infinita que difiere de cada fila, por lo que ninguna lista puede estar completa.`,
            },
            {
              type: 'explain',
              title: "Incontable",
              body: r`Entonces los números reales son **incontables**: un infinito estrictamente mayor que los números que se cuentan. Hay "más" puntos en una línea que números enteros, aunque ambos conjuntos sean infinitos.

Cantor fue más allá. Para **cualquier** conjunto, el conjunto de todos sus subconjuntos es estrictamente mayor. Entonces hay una torre interminable de infinitos cada vez más grandes. Muchos matemáticos de su época encontraron esto inquietante, pero Hilbert declaró más tarde: "Nadie nos expulsará del paraíso que Cantor ha creado".`,
            },
            {
              type: 'mcq',
              title: "¿Cuáles son contables?",
              prompt: "¿Cuál de estos conjuntos es incontable?",
              choices: [
                { t: "Todas las secuencias infinitas de 0 y 1.", ok: true },
                { t: "Todas las cadenas finitas de letras (todos los libros posibles)", why: "Enumérelos por longitud: todas las cadenas de longitud 1, luego de longitud 2, y así sucesivamente. Cada grupo es finito, por lo que todo el conjunto es contable." },
                { t: "Todas las fracciones", why: "El zigzag de Cantor enumera cada fracción. Son contables." },
              ],
              explain: r`Las secuencias infinitas 0/1 son incontables: el argumento diagonal funciona directamente (invierte el bit $n$th de la secuencia $n$th). Pero las cadenas finitas, incluso todos los libros posibles, se pueden enumerar por longitud, por lo que son contables. ¡Eso significa que la mayoría de los números reales no pueden describirse mediante **ningún** texto finito!`,
            },
            {
              type: 'numeric',
              title: "Los subconjuntos ganan",
              prompt: r`El teorema de Cantor dice que todo conjunto tiene estrictamente más **subconjuntos** que elementos. ¿Cuántos subconjuntos tiene el conjunto de 3 elementos $\{a, b, c\}$ (incluido el conjunto vacío y el conjunto completo)?`,
              hint: r`Cada elemento está en un subconjunto o no: 2 opciones para $a$, 2 para $b$, 2 para $c$.`,
              answer: 8,
              wrong: [{ v: 3, why: "Esa es la cantidad de elementos. Cada elemento puede estar dentro o fuera de un subconjunto." }, { v: 7, why: "No olvides el conjunto vacío." }, { v: 6, why: r`Cada elemento está dentro o fuera: $2 \times 2 \times 2$.` }],
              explain: r`Cada elemento está dentro o fuera, por lo que hay subconjuntos $2^3 = 8$. Para elementos $n$, $2^n > n$. Cantor demostró lo mismo para conjuntos infinitos, usando un argumento diagonal: los subconjuntos de los números contables corresponden a secuencias infinitas 0/1, que son incontables.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Entre los dos?",
              prompt: r`Los números para contar son contables y los números reales son incontables. ¿Existe un infinito estrictamente intermedio?`,
              choices: [
                { t: "No se puede decidir a partir de los axiomas estándar de las matemáticas.", ok: true },
                { t: "No: Cantor demostró que no la hay", why: "Cantor conjeturó esto (la hipótesis del continuo) pero no pudo probarlo, y por una buena razón." },
                { t: "Sí: las fracciones", why: "Las fracciones son contables, del mismo tamaño que los números para contar." },
              ],
              explain: r`La **hipótesis del continuo** de Cantor dice que no hay infinito en el medio. Kurt Gödel demostró en 1940 que no se puede refutar a partir de los axiomas estándar, y Paul Cohen demostró en 1963 que tampoco se puede demostrar. Es **independiente**: ambas respuestas dan matemáticas consistentes.`,
            },
          ],
          recap: [
            "Argumento de la diagonal de Cantor: cualquier lista de números reales omite algunos.",
            "Los números reales son incontables, un infinito mayor que los números para contar.",
            "Hay una jerarquía interminable de infinitos.",
          ],
        },
        {
          id: 'paradoxes',
          title: "Paradojas infinitas",
          summary: "Donde la intuición se rompe",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "Añadiendo para siempre",
              body: r`Una suma que continúa indefinidamente se llama **serie**. Para entender uno, agregue los términos uno a la vez y observe los totales acumulados, las **sumas parciales**:

- Si las sumas parciales se reducen hacia un número, ese número **es** la suma, y ​​la serie **convege**. Por ejemplo, $1 + \frac12 + \frac14 + \frac18 + \cdots$ tiene sumas parciales $1, 1.5, 1.75, 1.875, \ldots$, acercándose a 2. (Una serie geométrica $a + ar + ar^2 + \cdots$ con $|r| < 1$ siempre suma $\frac{a}{1 - r}$).
- Si nunca se liquidan, la serie **divergencia** y no tiene suma alguna.

Los términos cada vez más reducidos no son suficientes para converger: $1 + \frac12 + \frac13 + \frac14 + \cdots$ crece más allá de cualquier número que nombre, pero muy lentamente.

Las sumas infinitas rompen las reglas cotidianas de maneras sorprendentes. Cada acertijo de esta lección es una "paradoja" que desaparece una vez que preguntas cuidadosamente qué hacen las sumas parciales.`,
            },
            {
              type: 'mcq',
              title: "La serie de Grandi",
              prompt: r`¿Qué es $1 - 1 + 1 - 1 + 1 - 1 + \cdots$ (para siempre)?`,
              hint: "Anota los totales acumulados: después de un trimestre, después de dos trimestres, después de tres, etc. ¿Se conforman con un número?",
              choices: [
                { t: "No tiene suma: las sumas parciales siguen saltando entre 1 y 0", ok: true },
                { t: "0, porque (1 − 1) + (1 − 1) +… = 0", why: r`Agrupar como $1 + (-1 + 1) + (-1 + 1) + \cdots$ daría 1 en su lugar. Reagrupar términos sólo es seguro para sumas que convergen.` },
                { t: '1', why: "Puedes \"probar\" tanto 0 como 1 agrupando de forma diferente. Esa es una señal de que la suma no existe." },
              ],
              explain: r`Las sumas parciales van 1, 0, 1, 0,… y nunca se estabilizan, por lo que la serie **divergencia**. Una reagrupación inteligente puede "probar" 0 o 1, lo que demuestra que las conocidas reglas de la aritmética pueden fallar en sumas que no convergen.`,
            },
            {
              type: 'mcq',
              title: "El cuerno de gabriel",
              body: r`Gire la curva $y = 1/x$ (para $x \ge 1$) alrededor del eje $x$ para crear una bocina infinitamente larga. El cálculo muestra que su volumen es exactamente $\pi$, pero su área de superficie es infinita.`,
              prompt: "¿Qué sugiere esta paradoja?",
              choices: [
                { t: "Podrías rellenarlo con π unidades de pintura, pero nunca pintar su superficie interior.", ok: true },
                { t: "Los cálculos deben estar mal.", why: "Ambas son correctas: la integral de volumen converge, mientras que la integral de área diverge como la serie armónica." },
              ],
              explain: r`El volumen $\int_1^\infty \pi \frac{1}{x^2}\,dx = \pi$ converge, pero la superficie crece como $\int \frac{1}{x}\,dx$, que diverge. La "paradoja" se disuelve una vez que recuerdas que la pintura matemática no tiene espesor. Es un vívido recordatorio de que infinitos procesos necesitan un manejo cuidadoso.`,
            },
            {
              type: 'mcq',
              title: "La lámpara de Thomson",
              prompt: r`Se enciende una lámpara, luego se apaga después de 1 minuto, se enciende después de otro ½ minuto, se apaga después de ¼ de minuto, y así sucesivamente. Desde $1 + \frac12 + \frac14 + \cdots = 2$, se producen infinitos cambios en 2 minutos. ¿La lámpara está encendida o apagada en la marca de 2 minutos?`,
              choices: [
                { t: "La historia no lo determina: cada cambio ocurre antes de los 2 minutos y ninguno es el último", ok: true },
                { t: "Encendido, porque empezó", why: "También se apaga. No hay un cambio final para decidir el estado." },
                { t: "Apagado porque la conmutación se promedia", why: "Promediar no es parte de la historia. La secuencia encendido, apagado, encendido, apagado... simplemente no tiene último término." },
              ],
              explain: r`James Thomson planteó esta "supertarea" en 1954. Al igual que la serie de Grandi (1, 0, 1, 0,…), la secuencia de estados no tiene límite, por lo que la descripción no dice nada sobre el momento a los 2 minutos. Cualquier respuesta es coherente con ello.`,
            },
            {
              type: 'interactive',
              title: "Reorganizar a pedido",
              body: r`La serie alterna $1 - \frac12 + \frac13 - \frac14 + \cdots$ suma $\ln 2 \approx 0.693$. Reorganícelo: agregue términos positivos ($1, \frac13, \frac15, \ldots$) hasta que pase un objetivo, luego términos negativos ($-\frac12, -\frac14, \ldots$) hasta que caiga por debajo y repita. Cada término se usa exactamente una vez. Establezca el objetivo para que la serie reorganizada sume **1,5**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 400, ymin: -1, ymax: 2.6, grid: false, height: 280, axes: { xlabel: "términos utilizados", ylabel: "suma parcial", xticks: 100, yticks: 0.5 },
                params: { T: { min: -0.5, max: 2.5, step: 0.05, value: 0.7, label: "objetivo", color: 'coral', format: (v) => v.toFixed(2) } },
                curves: [{ f: (x, p) => p.T, color: 'coral', dash: true }, { f: () => Math.log(2), color: 'muted', dash: true }],
                extra: ({ plot, p, s }) => { const S = rearrange(p.T); return [s('path', { d: 'M' + S.map((v, i) => `${plot.X(i + 1).toFixed(1)} ${plot.Y(v).toFixed(1)}`).join('L'), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 2 })]; },
                readout: (p) => { const S = rearrange(p.T); return `después de 400 términos la suma reordenada es **${S[S.length - 1].toFixed(3)}** (el orden habitual da ${Math.log(2).toFixed(3)})`; },
                goal: (p) => Math.abs(p.T - 1.5) < 1e-9,
                hint: "Las sumas parciales se centran en cualquier objetivo que elijas.",
                solution: { T: 1.5 },
              },
              explain: r`Las sumas parciales reordenadas abrazan el objetivo, por lo que la serie converge a 1,5, utilizando exactamente los mismos términos. Esto funciona porque los términos positivos por sí solos suman infinito (y también los negativos), por lo que siempre hay suficiente "combustible" para volver a subir por encima o por debajo de cualquier objetivo. Las oscilaciones se reducen porque los términos se reducen.`,
            },
            {
              type: 'numeric',
              title: "Aquiles y la tortuga",
              prompt: r`La paradoja de Zenón: Aquiles corre 10 veces más rápido que una tortuga que parte 100 m más adelante. Cuando llega al inicio, ha avanzado 10 m; cuando cubre eso, está 1 m por delante; y así para siempre. ¿Qué distancia corre Aquiles antes de atraparlo, en metros? (1 decimal).`,
              hint: r`Añade las etapas: $100 + 10 + 1 + 0.1 + \cdots$ Cada etapa es una décima parte de la anterior.`,
              unit: 'm',
              answer: 1000 / 9,
              tol: 0.05,
              wrong: [{ v: 110, tol: 0.5, why: "Eso se detiene después de dos etapas. Las etapas continúan para siempre, pero se reducen: 100 + 10 + 1 + 0,1 + ⋯" }],
              explain: r`$100 + 10 + 1 + 0.1 + \cdots = \frac{100}{1 - 0.1} = 111.1$m. Infinitas etapas, pero encajan en una distancia finita (y en un tiempo finito). Zenón pensó que esto demostraba que el movimiento era imposible; la idea de una serie convergente, hecha rigurosa dos mil años después, muestra en cambio que un proceso infinito puede tener un total perfectamente finito.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "La primera subida",
              prompt: r`Para llegar a 1,5, la receta primero agrega términos positivos $1 + \frac13 + \frac15 + \cdots$ hasta que la suma pase 1,5. ¿Cuántos términos positivos se necesitan?`,
              unit: "términos",
              answer: 3,
              wrong: [{ v: 2, why: r`$1 + \frac13 \approx 1.33$, todavía por debajo de 1,5.` }, { v: 4, why: r`$1 + \frac13 + \frac15 \approx 1.53$ ya pasa la 1.5.` }],
              explain: r`$1 + \frac13 = 1.33$, luego $+\frac15$ da $1.53$: **3** términos. Luego $-\frac12$ lo baja a $1.03$, y el ascenso se reanuda con $\frac17, \frac19, \ldots$. Para apuntar a 100 necesitarías alrededor de $10^{86}$ términos positivos solo en el primer ascenso: los términos positivos divergen, pero muy lentamente.`,
            },
          ],
          recap: [
            "Las series divergentes no se pueden sumar y reagrupar sus términos genera contradicciones.",
            "El cuerno de Gabriel: volumen finito, superficie infinita.",
            "Reorganizar una serie condicionalmente convergente puede hacer que alcance cualquier objetivo.",
          ],
        },
      ],
    },
    {
      title: "Conjuntos extraños",
      summary: "Cuadrados, líneas y polvo.",
      lessons: [
        {
          id: 'square',
          title: "Una línea es un cuadrado",
          summary: "Mismo infinito, diferentes dimensiones",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Estirar un segmento",
              body: r`El intervalo de números entre 0 y 1 es incontable. Es toda la línea de números más grande? No: la función $x \mapsto \tan\!\left(\pi\left(x - \tfrac12\right)\right)$ extiende el intervalo abierto $(0, 1)$ en la línea real **entire**, uno a uno. Un segmento de un centímetro de largo tiene exactamente tantos puntos como una línea infinita.`,
            },
            {
              type: 'interactive',
              title: "Aplastar un cuadrado",
              body: r`Cantor preguntó si un **cuadrado** tiene más puntos que un segmento de recta. Su respuesta: emparejar un punto $(x, y)$ con el número cuyos dígitos decimales alternan entre $x$ y $y$. Arrastra el punto para encontrar el punto del cuadrado que corresponde al número **0.123456**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.05, xmax: 1.05, ymin: -0.05, ymax: 1.05, grid: 0.1, maxWidth: 400, axes: { xlabel: 'x', ylabel: 'y', xticks: 0.5, yticks: 0.5 },
                params: { x: { min: 0, max: 0.999, step: 0.001, value: 0.5, slider: false }, y: { min: 0, max: 0.999, step: 0.001, value: 0.5, slider: false } },
                points: [{ x: (p) => p.x, y: (p) => p.y, drag: { x: 'x', y: 'y' }, color: 'coral' }],
                readout: (p) => `$x = ${p.x.toFixed(3)}$, $y = ${p.y.toFixed(3)}$ → entrelazado: **${interleave(p.x, p.y)}**`,
                goal: (p) => interleave(p.x, p.y) === '0.123456',
                hint: "Los dígitos en posición impar (1, 3, 5) provienen de x; los pares (2, 4, 6) de y.",
                solution: { x: 0.135, y: 0.246 },
              },
              explain: r`$x = 0.135$ y $y = 0.246$ se entrelazan con $0.123456$. Si corre hacia atrás, los dígitos de cualquier número se dividen en un $x$ y un $y$. Entonces el cuadrado y el segmento tienen **el mismo número de puntos**, a pesar de sus diferentes dimensiones. (Una prueba cuidadosa debe manejar decimales como $0.0999\ldots = 0.1$, pero la idea sobrevive).`,
            },
            {
              type: 'mcq',
              title: "“Lo veo, pero no lo creo”",
              prompt: r`Cantor escribió esas palabras a Richard Dedekind en 1877 sobre este descubrimiento. ¿Por qué sorprendió a los matemáticos?`,
              choices: [
                { t: "Parecía borrar la diferencia entre una y dos dimensiones, que todos asumieron que era una cuestión de tamaño.", ok: true },
                { t: "Más tarde se demostró que era falso.", why: "El resultado es correcto. Lo que vino después fue una comprensión más profunda de la dimensión." },
                { t: "Demostró que los cuadrados son más grandes que las líneas.", why: "Resultó todo lo contrario: tienen exactamente el mismo número de puntos." },
              ],
              explain: r`La dimensión no puede ser sobre **cuántos** puntos tiene una forma. Matemáticos posteriores demostraron que, si bien existen tales emparejamientos, ningún emparejamiento entre un cuadrado y un segmento puede ser **continuo** en ambos sentidos: la dimensión se refiere a cómo se organizan los puntos (topología), no a cuántos hay.`,
            },
            {
              type: 'numeric',
              title: "¿A dónde va 0,75?",
              prompt: r`El mapa de estiramiento $x \mapsto \tan\!\left(\pi\left(x - \tfrac12\right)\right)$ envía el intervalo $(0, 1)$ a la recta numérica entera. ¿A dónde va $x = 0.75$?`,
              hint: r`$\pi(0.75 - 0.5) = \frac{\pi}{4}$ y $\tan\frac{\pi}{4} = 1$.`,
              answer: Math.tan(Math.PI / 4),
              tol: 0.001,
              explain: r`$\tan\left(\frac{\pi}{4}\right) = 1$. Los puntos cercanos a 1 se envían hacia $+\infty$ y los puntos cercanos a 0 hacia $-\infty$: cada número real se acierta exactamente una vez.`,
            },
            {
              type: 'numeric',
              title: "Los cuadrados de Hilbert",
              prompt: r`La etapa $n$-ésima de la curva de llenado de espacio de Hilbert visita cada uno de los pequeños cuadrados $4^n$ de una cuadrícula. ¿Cuántas plazas visita la 3ª etapa?`,
              answer: 64,
              explain: r`$4^3 = 64$ (una cuadrícula de 8 × 8). En el límite la curva pasa por cada punto del cuadrado, pero es una imagen continua de un segmento de recta.`,
            },
            { /*anim:infinity*/
              type: 'explain',
              kicker: "Explora",
              title: "Una curva que llena el cuadrado.",
              body: r`La curva de Hilbert, etapa por etapa. Cada etapa divide cada pequeño cuadrado en 4 y los visita en el mismo orden en forma de U, girados para que las piezas se unan.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.03, xmax: 1.03, ymin: -0.03, ymax: 1.03, grid: false, axes: false, maxWidth: 360,
                animate: { param: 't', speed: 1, max: 22, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const { k, u } = hilbertStage(p.t), pts = HILBERT[k], m = Math.max(2, Math.ceil(pts.length * u)), els = [];
                  els.push(s('rect', { x: plot.X(0), y: plot.Y(1), width: plot.X(1) - plot.X(0), height: plot.Y(0) - plot.Y(1), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 1.5 }));
                  els.push(s('path', { d: pts.slice(0, m).map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--blue)', 'stroke-width': Math.max(1.2, 4 - 0.55 * k), 'stroke-linejoin': 'round' }));
                  return els;
                },
                readout: (p) => { const { k } = hilbertStage(p.t), n = k + 1; return `etapa ${n}: visita los cuadrados ${4 ** n}, longitud ${(2 ** n - 1 / 2 ** n).toFixed(3)} (el lado del cuadrado es 1)`; },
              },
              after: r`Cada etapa refina la anterior: el punto en una fracción determinada del camino a lo largo de la curva permanece dentro del mismo pequeño cuadrado de una etapa a la siguiente, y esos cuadrados siguen reduciéndose. Entonces las etapas se establecen en una curva límite, un camino continuo que pasa por **cada** punto del cuadrado. La longitud se duplica cada vez (es $2^n - 2^{-n}$ en la etapa $n$), dirigiéndose al infinito, mientras que la curva en sí nunca sale del cuadrado.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "De vuelta a la plaza",
              prompt: r`¿Qué punto $(x, y)$ del cuadrado corresponde al número $0.718281$? Dale $x + y$.`,
              answer: 0.788 + 0.121,
              tol: 0.0005,
              wrong: [{ v: 0.718 + 0.281, tol: 0.0005, why: "No divida el número por la mitad: x toma el primer, tercer y quinto dígito." }],
              hint: "Dígitos 1, 3, 5 → x; dígitos 2, 4, 6 → y.",
              explain: r`$x$ toma los dígitos 7, 8, 8 y $y$ toma 1, 2, 1: $x = 0.788$, $y = 0.121$, entonces $x + y = 0.909$.`,
            },
          ],
          recap: [
            "Un segmento, una recta, un cuadrado e incluso un cubo tienen el mismo número de puntos.",
            "El entrelazado de dígitos empareja puntos de un cuadrado con puntos de un segmento.",
            "La dimensión se trata de disposición (continuidad), no de cuántos puntos hay.",
          ],
        },
        {
          id: 'cantorset',
          title: "El conjunto de Cantor",
          summary: "Polvo sin longitud y con incontables puntos.",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Quitar los tercios medios",
              body: r`Comienza con el intervalo de 0 a 1. Retira su tercio medio abierto, dejando dos trozos. Retire el tercio medio de cada uno, dejando cuatro. Repetir para siempre. Lo que queda es el **conjunto de Cantor** (1883).`,
              widget: {
                kind: 'graph', xmin: -0.03, xmax: 1.03, ymin: -0.5, ymax: 8, grid: false, axes: false, height: 260,
                params: { n: { min: 0, max: 7, step: 1, value: 3, label: "pasos", color: 'violet' } },
                extra: ({ plot, p, s }) => { const els = []; let segs = [[0, 1]]; for (let k = 0; k <= p.n; k++) { const y = 7.2 - k; for (const [a, b] of segs) els.push(s('rect', { x: plot.X(a), y: plot.Y(y + 0.45), width: Math.max(0.8, plot.X(b) - plot.X(a)), height: plot.Y(0) - plot.Y(0.45), class: k === p.n ? 'fl-violet' : 'fl-violet-soft' })); segs = segs.flatMap(([a, b]) => [[a, a + (b - a) / 3], [b - (b - a) / 3, b]]); } return els; },
                readout: (p) => `${2 ** p.n} piezas, cada una de longitud $1/${3 ** p.n}$ · longitud total $(2/3)^{${p.n}} = ${(2 / 3) ** p.n < 0.01 ? ((2 / 3) ** p.n).toFixed(4) : ((2 / 3) ** p.n).toFixed(3)}$`,
              },
              after: r`Las piezas duplican su número pero se reducen a un tercio cada vez, por lo que la longitud total se multiplica por $\frac23$ en cada paso y tiende a **cero**. Sin embargo, una infinidad de puntos sobreviven para siempre, como 0, 1, $\frac13$ y $\frac23$.`,
            },
            {
              type: 'numeric',
              title: "Longitud de fuga",
              prompt: r`¿Cuánta longitud total queda después de 10 pasos? (4 decimales.)`,
              hint: r`Cada paso mantiene $\frac23$ de la longitud. Después de 10 pasos: $\left(\frac23\right)^{10}$.`,
              answer: (2 / 3) ** 10,
              tol: 0.0001,
              wrong: [{ v: (1 / 3) ** 10, tol: 0.00001, why: r`Cada paso **mantiene** dos tercios: $(2/3)^{10}$.` }],
              explain: r`$\left(\frac23\right)^{10} \approx 0.0173$. Después de 100 pasos se trata de $2.5 \times 10^{-18}$. En el límite el conjunto de Cantor tiene **comás cero**: no ocupa longitud alguna.`,
            },
            {
              type: 'interactive',
              title: "¿Qué puntos sobreviven?",
              body: r`Escribe números en **base 3** (dígitos 0, 1, 2). Al eliminar los tercios medios se eliminan exactamente los números que necesitan un dígito 1. Encuentra un punto en el conjunto de Cantor que **no** sea un punto final de cualquier intervalo eliminado (los puntos finales tienen expansiones ternarias que terminan).`,
              widget: {
                kind: 'graph', xmin: -0.03, xmax: 1.03, ymin: -0.6, ymax: 1, grid: false, axes: false, height: 160,
                params: { x: { min: 0, max: 1, step: 0.001, value: 0.5, label: '$x$', color: 'coral', format: (v) => v.toFixed(3) } },
                extra: ({ plot, p, s }) => { const els = []; let segs = [[0, 1]]; for (let k = 0; k < 6; k++) segs = segs.flatMap(([a, b]) => [[a, a + (b - a) / 3], [b - (b - a) / 3, b]]); for (const [a, b] of segs) els.push(s('rect', { x: plot.X(a), y: plot.Y(0.25), width: Math.max(0.8, plot.X(b) - plot.X(a)), height: plot.Y(0) - plot.Y(0.25), class: 'fl-violet' })); els.push(s('line', { x1: plot.X(p.x), x2: plot.X(p.x), y1: plot.Y(-0.4), y2: plot.Y(0.7), stroke: 'var(--coral)', 'stroke-width': 3 })); return els; },
                readout: (p) => { const t = ternary(p.x); return `${p.x.toFixed(3)} en base 3: 0.${t}… · ${inCantor(p.x) ? "**en el conjunto de Cantor**" : "eliminado (necesita un 1)"}`; },
                goal: (p) => Math.abs(p.x - 0.25) < 1e-9 || Math.abs(p.x - 0.75) < 1e-9,
                hint: "Prueba con una cuarta parte.",
                solution: { x: 0.25 },
              },
              explain: r`$\frac14 = 0.020202\ldots_3$: solo 0 y 2, por lo que sobrevive a cada paso, pero nunca es el final de un intervalo eliminado (su expansión nunca termina). De manera similar $\frac34 = 0.202020\ldots_3$. La mayoría de los puntos del conjunto de Cantor son así.`,
            },
            {
              type: 'mcq',
              title: "¿Cuántos puntos?",
              prompt: r`El conjunto de Cantor no tiene longitud. ¿Cuántos puntos contiene?`,
              choices: [
                { t: "Incontablemente muchos: tantos como todo el intervalo", ok: true },
                { t: "Contablemente muchos: solo los puntos finales", why: "Puntos como 1/4 no son puntos finales. Y hay muchos más de ellos." },
                { t: "finitos", why: "Cada paso guarda una infinidad de puntos, al igual que el límite." },
              ],
              explain: r`Sus puntos son las expansiones ternarias que utilizan solo 0 y 2. Cambia cada 2 por 1 y obtendrás **todas** las secuencias binarias, que son incontables, tantas como todos los números reales. Un conjunto con longitud cero aún puede ser tan grande como el continuo.`,
            },
            {
              type: 'mcq',
              title: "¿Está ½ en el conjunto de Cantor?",
              prompt: r`El conjunto de Cantor mantiene números cuya expansión en base 3 se puede escribir con solo 0 y 2. En base 3, $\frac12 = 0.111\ldots$ ¿$\frac12$ está en el conjunto de Cantor?`,
              choices: [
                { t: r`No: se encuentra en el primer tercio medio que se elimina.`, ok: true },
                { t: r`Sí: es el centro del intervalo, por lo que es especial.`, why: r`Ser el centro es exactamente el problema: el primer paso elimina todo el tercio medio, $(\frac13, \frac23)$.` },
                { t: r`Sí: sobrevive porque $0.111\ldots_3$ podría reescribirse con 2s`, why: r`Sólo las expansiones que terminan en 2 o en 0 tienen una segunda forma (como $0.1_3 = 0.0222\ldots_3$). $0.111\ldots_3$ no tiene otra forma, por lo que necesita un 1.` },
              ],
              explain: r`$\frac13 < \frac12 < \frac23$, por lo que $\frac12$ desaparece en el primer paso. En base 3 su única expansión es $0.111\ldots$, llena de unos. Contraste $\frac13 = 0.1_3 = 0.0222\ldots_3$, que se puede escribir sin unos y sobrevive como punto final.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una dimensión fraccionaria",
              prompt: r`Reducir el conjunto de Cantor por un factor de 3 da una copia de una de sus 2 mitades. Para una forma hecha de copias $N$ de sí misma escaladas por $\frac1s$, la dimensión $d$ satisface $s^d = N$. Encuentra la dimensión del conjunto de Cantor. (3 decimales).`,
              lhs: r`$d =$`,
              answer: Math.log(2) / Math.log(3),
              tol: 0.001,
              wrong: [{ v: 2 / 3, tol: 0.001, why: r`Resuelve $3^d = 2$: $d = \frac{\ln 2}{\ln 3}$.` }],
              hint: r`$d = \dfrac{\ln 2}{\ln 3}$.`,
              explain: r`$d = \frac{\ln 2}{\ln 3} \approx 0.631$: más que una dispersión de puntos (dimensión 0), menos que una línea (dimensión 1). El conjunto de Cantor fue uno de los primeros **fractales**, décadas antes de que existiera la palabra.`,
            },
          ],
          recap: [
            "Al eliminar los tercios medios para siempre, el conjunto de Cantor queda: longitud total cero.",
            "Sus puntos son expansiones de base 3 con solo 0 y 2, y son incontables.",
            r`Su dimensión fractal es $\ln 2/\ln 3 \approx 0.63$.`,
          ],
        },
        {
          id: 'cover-rationals',
          title: "Cubriendo los racionales",
          summary: "Denso, pero no ocupa espacio.",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "En todas partes, pero en ninguna",
              body: r`Los números racionales son **densos**: entre dos números reales cualesquiera hay infinitas fracciones. Se podría pensar que llenan la mayor parte de la recta numérica. Sin embargo, no ocupan **ningún largo**.

El truco utiliza el hecho de que los racionales son contables: enumérelos como $q_1, q_2, q_3, \dots$ Cubra $q_1$ con un intervalo de longitud $\frac{\varepsilon}{2}$, $q_2$ con uno de longitud $\frac{\varepsilon}{4}$, $q_3$ con $\frac{\varepsilon}{8}$, etc. Todos los racionales están cubiertos y la longitud total es como máximo $\varepsilon$, por pequeña que la elijas.`,
            },
            {
              type: 'numeric',
              title: "Añadiendo las portadas",
              prompt: r`Con $\varepsilon = 0.01$, ¿cuál es la longitud total de $\frac{\varepsilon}{2} + \frac{\varepsilon}{4} + \frac{\varepsilon}{8} + \cdots$?`,
              hint: r`$\frac12 + \frac14 + \frac18 + \cdots = 1$, por lo que el total es $\varepsilon \times 1$.`,
              answer: 0.01,
              tol: 0.00001,
              explain: r`Es una serie geométrica: $\varepsilon\left(\frac12 + \frac14 + \cdots\right) = \varepsilon = 0.01$. Todo número racional cabe dentro de intervalos de longitud total una centésima.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Cubiertas que se encogen",
              body: r`Los racionales entre 0 y 1 se enumeran por denominador: $\frac12, \frac13, \frac23, \frac14, \frac34, \frac15, \dots$ Cada uno tiene una cobertura la mitad de larga que el anterior. Cambia $\varepsilon$ y cuántos racionales están cubiertos.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 1.1, grid: false, height: 240, axes: { xticks: 0.1, yticks: 10 },
                params: { e: { min: 0.01, max: 1, step: 0.01, value: 0.5, label: "presupuesto total ε", color: 'coral', format: (v) => v.toFixed(2) }, N: { min: 1, max: 40, step: 1, value: 12, label: "racionales cubiertos", color: 'violet' } },
                extra: ({ plot, p, s }) => { const Q = []; for (let d = 2; Q.length < 40; d++) for (let n = 1; n < d && Q.length < 40; n++) { let a = n, b = d; while (b) [a, b] = [b, a % b]; if (a === 1) Q.push([n, d]); } return Q.slice(0, p.N).flatMap(([n, d], k) => { const q = n / d, L = p.e / 2 ** (k + 1), y = 0.08 + (k % 10) * 0.1; return [s('rect', { x: plot.X(Math.max(0, q - L / 2)), y: plot.Y(y + 0.035), width: Math.max(1, plot.X(Math.min(1, q + L / 2)) - plot.X(Math.max(0, q - L / 2))), height: plot.Y(0) - plot.Y(0.07), rx: 2, class: 'fl-coral' }), s('circle', { cx: plot.X(q), cy: plot.Y(y), r: 2.5, class: 'fl-ink' })]; }); },
                readout: (p) => `${p.N} racionales cubiertos · longitud total de la cobertura **${(p.e * (1 - 2 ** -p.N)).toFixed(4)}** (nunca más de ε = ${p.e.toFixed(2)})`,
              },
              after: r`Las primeras cubiertas son visibles, pero el día 20 las barras son más delgadas que una millonésima parte del presupuesto. Continúe para siempre y se cubrirá cada fracción, con una longitud total inferior a $\varepsilon$. Dado que $\varepsilon$ puede ser tan pequeño como queramos, los racionales tienen **medida cero**.`,
            },
            {
              type: 'mcq',
              title: "Un numero aleatorio",
              prompt: r`Elige un número real entre 0 y 1 "uniformemente al azar". ¿Cuál es la probabilidad de que sea racional?`,
              choices: [
                { t: "Cero", ok: true },
                { t: "la mitad", why: "Hay infinitos de cada uno, pero los racionales son contables y los irracionales no." },
                { t: "No se puede determinar", why: "Puede: los racionales caben dentro de conjuntos de longitud arbitrariamente pequeña, por lo que la probabilidad es 0." },
              ],
              explain: r`Para un número aleatorio uniforme, la probabilidad es igual a la longitud y los racionales tienen una longitud total 0. Casi todos los números reales son irracionales, aunque se encuentren racionales en todos los intervalos.`,
            },
            {
              type: 'numeric',
              title: "Pequeños denominadores",
              prompt: r`¿Cuántas fracciones en términos mínimos se encuentran estrictamente entre 0 y 1 con denominador como máximo 5?`,
              answer: 9,
              hint: r`$\frac12$; $\frac13, \frac23$; $\frac14, \frac34$; $\frac15, \dots, \frac45$.`,
              explain: r`$1 + 2 + 2 + 4 = 9$ (en general, la función totient de Euler los cuenta para cada denominador). Al enumerar denominador por denominador, eventualmente aparecen todos los racionales: por eso son contables.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Tamaño versus longitud",
              prompt: r`El conjunto de Cantor es **incontable** (tan grande como la línea real) pero también tiene una longitud total cero. ¿Qué muestra esto?`,
              choices: [
                { t: "Contabilidad y longitud (medida) son ideas diferentes: un conjunto puede ser enorme en un sentido y pequeño en el otro.", ok: true },
                { t: "Los conjuntos incontables siempre tienen una longitud positiva", why: "El conjunto de Cantor es el contraejemplo." },
                { t: "Después de todo, el conjunto de Cantor debe ser contable.", why: "El argumento diagonal de Cantor también funciona, utilizando expansiones de base 3." },
              ],
              explain: r`Los conjuntos contables siempre tienen medida cero, pero los conjuntos de medida cero no necesitan ser contables. "Cuántos" y "cuánto espacio" son preguntas genuinamente diferentes sobre conjuntos infinitos.`,
            },
          ],
          recap: [
            "Los racionales son densos, pero pueden cubrirse mediante intervalos de longitud total ε para cualquier ε.",
            "Entonces tienen medida cero: un real aleatorio es irracional con probabilidad 1.",
            "Contabilidad y medida son nociones diferentes de tamaño.",
          ],
        },
      ],
    },
  ],
};

function gcd(a, b) {
  return b ? gcd(b, a % b) : a;
}
