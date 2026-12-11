const r = String.raw;

// bubble sort on a fixed list, recording every comparison
const START = [7, 3, 10, 1, 8, 5, 12, 2, 9, 4, 11, 6];
const BUBBLE = (() => {
  const a = START.slice(), states = [{ a: a.slice(), i: -1, swapped: false }];
  for (let end = a.length - 1; end > 0; end--) {
    for (let i = 0; i < end; i++) {
      let swapped = false;
      if (a[i] > a[i + 1]) {
        [a[i], a[i + 1]] = [a[i + 1], a[i]];
        swapped = true;
      }
      states.push({ a: a.slice(), i, swapped });
    }
  }
  return states;
})();

// ── shortest paths: a small road network ──
const NODES = { S: [0, 2], A: [2, 3.6], B: [2, 0.4], C: [4.2, 3.6], D: [4.2, 0.4], T: [6.2, 2] };
const EDGES = [['S', 'A', 4], ['S', 'B', 2], ['A', 'B', 1], ['A', 'C', 5], ['B', 'D', 8], ['C', 'D', 3], ['C', 'T', 3], ['D', 'T', 2]];
const DIJ = [
  { done: [], d: { S: 0 }, note: "Inicio: S está a 0 de distancia; todo lo demás se desconoce (∞)." },
  { done: ['S'], d: { S: 0, A: 4, B: 2 }, note: "Liquidar S (0). Actualiza sus vecinos: A = 4, B = 2." },
  { done: ['S', 'B'], d: { S: 0, A: 3, B: 2, D: 10 }, note: "Liquidar el nodo no liquidado más cercano, B (2). Vía B: A mejora a 3, D = 10." },
  { done: ['S', 'B', 'A'], d: { S: 0, A: 3, B: 2, C: 8, D: 10 }, note: "Liquidar A (3). Vía A: C = 8." },
  { done: ['S', 'B', 'A', 'C'], d: { S: 0, A: 3, B: 2, C: 8, D: 10, T: 11 }, note: "Liquidar C (8). Vía C: T = 11; D se queda en 10 (8 + 3 = 11 es peor)." },
  { done: ['S', 'B', 'A', 'C', 'D'], d: { S: 0, A: 3, B: 2, C: 8, D: 10, T: 11 }, note: "Resolver D (10). Vía D: T sería 12, peor que 11." },
  { done: ['S', 'B', 'A', 'C', 'D', 'T'], d: { S: 0, A: 3, B: 2, C: 8, D: 10, T: 11 }, note: "Liquidar T (11). Listo: la ruta más corta tiene una longitud de 11." },
];
const ROUTES = [['S', 'A', 'C', 'T'], ['S', 'B', 'D', 'T'], ['S', 'B', 'A', 'C', 'T'], ['S', 'A', 'B', 'D', 'T'], ['S', 'B', 'A', 'C', 'D', 'T']];
const edgeW = (a, b) => EDGES.find(([x, y]) => (x === a && y === b) || (x === b && y === a))[2];
const routeLen = (rt) => rt.slice(1).reduce((s, v, i) => s + edgeW(rt[i], v), 0);
function drawNet(plot, s, { done = [], d = {}, route = [] } = {}) {
  const onRoute = (a, b) => route.some((v, i) => i && ((route[i - 1] === a && v === b) || (route[i - 1] === b && v === a)));
  const els = [];
  for (const [a, b, w] of EDGES) {
    const [x1, y1] = NODES[a], [x2, y2] = NODES[b], hot = onRoute(a, b);
    els.push(s('line', { x1: plot.X(x1), y1: plot.Y(y1), x2: plot.X(x2), y2: plot.Y(y2), stroke: hot ? 'var(--violet)' : 'var(--line-2)', 'stroke-width': hot ? 6 : 3 }));
    els.push(s('text', { x: plot.X((x1 + x2) / 2), y: plot.Y((y1 + y2) / 2) - 6, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px))', text: String(w) }));
  }
  for (const [n, [x, y]] of Object.entries(NODES)) {
    els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 18, class: done.includes(n) ? 'fl-teal' : 'fl-card', stroke: 'var(--ink)', 'stroke-width': 2 }));
    els.push(s('text', { x: plot.X(x), y: plot.Y(y) + 6, 'text-anchor': 'middle', style: 'font-weight:700;font-size:max(calc(16px * var(--fs, 1)), var(--fmin, 0px))', text: n }));
    if (d[n] != null || Object.keys(d).length) els.push(s('text', { x: plot.X(x), y: plot.Y(y) + (y > 2 ? -26 : 38), 'text-anchor': 'middle', class: 'lbl fl-coral', style: 'font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px))', text: d[n] != null ? String(d[n]) : '∞' }));
  }
  return els;
}
// ── dynamic programming: coins 1, 3, 4 ──
const COINS = [4, 3, 1];
const greedyCoins = (n) => { let c = 0; for (const k of COINS) { c += Math.floor(n / k); n %= k; } return c; };
const DP = (() => { const b = [0]; for (let n = 1; n <= 40; n++) b[n] = 1 + Math.min(...COINS.filter((k) => k <= n).map((k) => b[n - k])); return b; })();

// bottom-up merge sort of 32 shuffled bars, recorded one write at a time
const MERGE_LOG = (() => {
  let a = 7;
  const arr = Array.from({ length: 32 }, (_, i) => i + 1);
  for (let i = 31; i > 0; i--) { a = (a * 16807) % 2147483647; const j = a % (i + 1); [arr[i], arr[j]] = [arr[j], arr[i]]; }
  const frames = [{ arr: arr.slice(), lo: 0, hi: 0, w: 1, pos: -1, cmp: 0 }];
  let cmp = 0;
  for (let w = 1; w < 32; w *= 2) for (let lo = 0; lo < 32; lo += 2 * w) {
    const mid = lo + w, hi = Math.min(lo + 2 * w, 32), L = arr.slice(lo, mid), R = arr.slice(mid, hi);
    let i = 0, j = 0;
    for (let k = lo; k < hi; k++) {
      if (i < L.length && j < R.length) cmp++;
      arr[k] = j >= R.length || (i < L.length && L[i] <= R[j]) ? L[i++] : R[j++];
      frames.push({ arr: arr.slice(), lo, hi, w: 2 * w, pos: k, cmp });
    }
  }
  return frames;
})();

export default {
  id: 'algorithms',
  subject: 'math',
  title: "Algoritmos",
  level: "Intermedio",
  cover: 'algorithms',
  tagline: "Búsqueda, clasificación, tasas de crecimiento, caminos más cortos, programación dinámica y los problemas más difíciles de la informática.",
  description: r`Un algoritmo es una receta precisa para resolver un problema. Descubra por qué la búsqueda binaria es tan rápida, observe cómo funciona un algoritmo de clasificación, aprenda a comparar algoritmos con notación O grande, vea cuándo fallan las elecciones codiciosas, responda a la pregunta del millón de dólares P versus NP, encuentre las rutas más cortas con el algoritmo de Dijkstra y resuelva problemas con programación dinámica.`,
  prereq: "Potencias y raíces",
  chapters: [
    {
      title: "Buscar y ordenar",
      summary: "Algoritmos clásicos.",
      lessons: [
        {
          id: 'searching',
          title: "Buscando",
          summary: "Búsqueda lineal versus binaria",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Dos estrategias",
              body: r`Estás buscando un nombre en una lista de nombres $n$.
- **Búsqueda lineal:** comprueba cada nombre por turno. En el peor de los casos, verifica todos los $n$.
- **Búsqueda binaria** (la lista debe estar ordenada): mira el segundo nombre. Si el tuyo aparece antes alfabéticamente, desecha la segunda mitad; de lo contrario, deseche la primera mitad. Repetir.

Cada paso de la búsqueda binaria **reduce a la mitad** lo que queda.`,
            },
            {
              type: 'numeric',
              title: "Un millón de nombres",
              prompt: r`Una lista ordenada tiene 1.000.000 de nombres. En el peor de los casos, ¿cuántos nombres debe comprobar la búsqueda binaria?`,
              answer: 20,
              wrong: [{ v: 500000, why: "Ese es el promedio de la búsqueda lineal. La búsqueda binaria reduce la lista a la mitad cada vez." }, { v: 1000000, why: "Esa es la búsqueda lineal. Cada paso de búsqueda binaria descarta la mitad de la lista." }, { v: 19, why: r`$2^{19} = 524{,}288$ es menos de un millón: se necesita una reducción a la mitad más.` }],
              explain: r`Después de las comprobaciones de $k$, quedan unos nombres de $\dfrac{1{,}000{,}000}{2^k}$. Desde $2^{20} = 1{,}048{,}576$, **20** controles siempre son suficientes. En general, la búsqueda binaria requiere aproximadamente $\log_2 n$ pasos.`,
            },
            {
              type: 'mcq',
              title: "Duplicar los datos",
              prompt: r`Una lista duplica su tamaño, de 1 millón a 2 millones de nombres. ¿Cuántas comprobaciones **adicionales** necesita la búsqueda binaria en el peor de los casos?`,
              cols: 2,
              choices: [
                { t: "solo 1", ok: true },
                { t: "El doble", why: "Esa es la búsqueda lineal. Una reducción a la mitad adicional maneja una lista duplicada." },
                { t: "1 millón más", why: "Un paso adicional reduce 2 millones a 1 millón, y a partir de ahí todo es lo mismo que antes." },
                { t: "Ninguno", why: r`$2^{20} < 2{,}000{,}000$, por lo que se necesita un paso más.` },
              ],
              explain: r`El primer cheque reduce a la mitad 2 millones a 1 millón, y luego es la misma búsqueda que antes. Duplicar los datos agrega solo **un** paso. Ésa es la magia del crecimiento logarítmico.`,
            },
            {
              type: 'numeric',
              title: "Adivina mi numero",
              prompt: r`Estoy pensando en un número entero del 1 al 100. Después de cada suposición digo "más alto" o "más bajo". Con la mejor estrategia, ¿cuántas conjeturas necesitas en el peor de los casos?`,
              answer: 7,
              wrong: [{ v: 50, why: "Adivinar en el medio reduce a la mitad las posibilidades cada vez." }, { v: 10, why: r`$2^7 = 128 \ge 100$, por lo que 7 mitades son suficientes.` }],
              explain: r`Supongo que 50, luego 25 o 75, y así sucesivamente. Desde $2^6 = 64 < 100 \le 128 = 2^7$, **7** conjeturas siempre son suficientes. Esa es la búsqueda binaria.`,
            },
            {
              type: 'mcq',
              title: "La captura",
              prompt: r`La búsqueda binaria es maravillosamente rápida. ¿Qué requiere?`,
              choices: [
                { t: "Los datos ya deben estar ordenados.", ok: true },
                { t: "La lista debe tener una longitud de potencia de dos.", why: "Cualquier longitud funciona; simplemente redondeas al elegir el medio." },
                { t: "El artículo debe estar en la lista.", why: "También le indica rápidamente que falta un elemento." },
              ],
              explain: r`Sin orden, el elemento del medio no le dice nada sobre qué mitad conservar. Ordenar también cuesta tiempo (próxima lección), por lo que vale la pena cuando buscas los mismos datos muchas veces, razón por la cual los diccionarios, guías telefónicas y bases de datos mantienen las cosas ordenadas.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Reducir a la mitad la búsqueda",
              body: r`Búsqueda binaria en una lista ordenada de 32 números. Cada fila es una comparación: revisa la mitad (coral) y desecha la mitad que no puede contener el objetivo. Elige un objetivo y cuenta las filas.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 32, ymin: -6.2, ymax: 0.2, grid: false, axes: false, maxWidth: 640, height: 300,
                params: { t: { min: 0, max: 31, step: 1, value: 22, label: "objetivo", color: 'violet', format: (v) => String(3 * v + 2) } },
                extra: ({ plot, p, s }) => { const out = []; let lo = 0, hi = 31, row = 0; while (lo <= hi && row < 7) { const mid = (lo + hi) >> 1; for (let i = 0; i < 32; i++) { const inR = i >= lo && i <= hi; out.push(s('rect', { x: plot.X(i + 0.06), y: plot.Y(-row), width: plot.X(0.88) - plot.X(0), height: plot.Y(0) - plot.Y(0.8), rx: 3, class: i === mid ? 'fl-coral' : inR ? (i === p.t ? 'fl-violet-soft' : 'fl-blue-soft') : 'fl-card', stroke: i === p.t ? 'var(--violet)' : 'var(--line)', 'stroke-width': i === p.t ? 2 : 1, opacity: inR ? 1 : 0.35 })); if (inR) out.push(s('text', { x: plot.X(i + 0.5), y: plot.Y(-row - 0.4) + 4, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(9px * var(--fs, 1)), var(--fmin, 0px))', fill: i === mid ? 'var(--card)' : 'var(--ink-2)', text: String(3 * i + 2) })); } if (mid === p.t) break; if (mid < p.t) lo = mid + 1; else hi = mid - 1; row++; } return out; },
                readout: (p) => { let lo = 0, hi = 31, k = 0; while (true) { k++; const mid = (lo + hi) >> 1; if (mid === p.t) break; if (mid < p.t) lo = mid + 1; else hi = mid - 1; } return `encontré ${3 * p.t + 2} en **${k} comparación${k > 1 ? 's' : ''}** · un escaneo directo desde la izquierda necesita ${p.t + 1}`; },
              },
              after: r`Ningún objetivo necesita nunca más de 6 comparaciones, porque 32 es la mitad de 1 en 5 pasos (más una última comprobación). Cada comparación reduce a la mitad lo que queda, por lo que una lista de un millón sólo necesita alrededor de 20, y una de mil millones alrededor de 30. El problema: la lista debe ordenarse primero.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Todos en la Tierra",
              prompt: r`Una lista ordenada contiene los 8 mil millones de personas que habitan la Tierra. ¿Cuántas comprobaciones necesita la búsqueda binaria en el peor de los casos? ($2^{33} \approx 8.6 \times 10^9$.)`,
              answer: 33,
              wrong: [{ v: 32, why: r`$2^{32} \approx 4.3 \times 10^9$ tiene menos de 8 mil millones.` }],
              explain: r`$2^{32} \approx 4.3$ mil millones es muy poco, $2^{33} \approx 8.6$ mil millones es suficiente: **33** comprobaciones para encontrar a alguien en la Tierra.`,
            },
          ],
          recap: [
            r`Búsqueda lineal: hasta comprobaciones $n$.`,
            r`Búsqueda binaria sobre datos ordenados: sobre comprobaciones $\log_2 n$.`,
            "Duplicar los datos agrega solo un paso a la búsqueda binaria.",
          ],
        },
        {
          id: 'sorting',
          title: "Clasificación",
          summary: "Ordenación por burbujas versus ordenación por fusión",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Clasificación de burbujas",
              body: r`**Clasificación de burbujas** recorre la lista comparando vecinos e intercambiando cualquier par que esté fuera de orden. Cada pasada lleva el mayor valor restante hasta el final, como una burbuja que se eleva. Avanza por él.`,
              widget: {
                kind: 'graph', xmin: -0.8, xmax: 11.8, ymin: -1, ymax: 13, grid: false, axes: false, height: 280,
                params: { k: { min: 0, max: BUBBLE.length - 1, step: 1, value: 0, label: "comparaciones", color: 'violet', format: (v) => `${v}` } },
                extra: ({ plot, p, s }) => {
                  const st = BUBBLE[p.k];
                  return st.a.map((v, j) => {
                    const hot = j === st.i || j === st.i + 1;
                    return s('rect', { x: plot.X(j) - 16, y: plot.Y(v), width: 32, height: plot.Y(0) - plot.Y(v), rx: 5, class: hot ? (st.swapped ? 'fl-coral' : 'fl-amber') : 'fl-blue' });
                  });
                },
                readout: (p) => {
                  const st = BUBBLE[p.k];
                  if (p.k === 0) return "Sin clasificar. Mueve el control deslizante para comparar vecinos.";
                  if (p.k === BUBBLE.length - 1) return `Ordenado después de comparaciones **${p.k}**.`;
                  return `Comparación ${p.k}: ${st.swapped ? "fuera de servicio, así que **intercambio** (coral)" : "ya en orden (ámbar)"}`;
                },
              },
              after: r`Para 12 elementos, la clasificación por burbujas realiza comparaciones $11 + 10 + \dots + 1 = 66$. En general, produce $\dfrac{n(n-1)}{2}$, aproximadamente $\tfrac12 n^2$. Duplica la lista y el trabajo **se cuadriplica**.`,
            },
            {
              type: 'explain',
              title: "Combinar ordenar",
              body: r`**Combinar ordenación** usa dividir y conquistar: divide la lista por la mitad, ordena cada mitad (con el mismo método), luego **fusiona** las dos mitades ordenadas tomando repetidamente el elemento frontal más pequeño.

Dividir por la mitad repetidamente toma niveles $\log_2 n$, y cada nivel realiza comparaciones $n$ mientras se fusiona. Total: alrededor de $n\log_2 n$.`,
            },
            { /*anim:algorithms*/
              type: 'explain',
              kicker: "Explora",
              title: "Combinar clasificación en acción",
              body: r`32 barras mezcladas, ordenadas de abajo hacia arriba: primero combine los vecinos en pares ordenados, luego los pares en cuatro, luego ocho, dieciséis y finalmente la lista completa. El bloque {amber:shaded} es la fusión en curso.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 32, ymin: 0, ymax: 33, grid: false, axes: false, height: 260,
                animate: { param: 't', speed: 26, max: MERGE_LOG.length + 40, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const f = MERGE_LOG[Math.min(MERGE_LOG.length - 1, Math.floor(p.t))], els = [];
                  if (f.pos >= 0 && p.t < MERGE_LOG.length) els.push(s('rect', { x: plot.X(f.lo), y: plot.Y(33), width: plot.X(f.hi) - plot.X(f.lo), height: plot.Y(0) - plot.Y(33), class: 'fl-amber-soft' }));
                  f.arr.forEach((v, i) => els.push(s('rect', { x: plot.X(i + 0.1), y: plot.Y(v), width: plot.X(0.8) - plot.X(0), height: plot.Y(0) - plot.Y(v), rx: 2, class: i === f.pos && p.t < MERGE_LOG.length ? 'fl-coral' : 'fl-blue', opacity: 0.85 })));
                  return els;
                },
                readout: (p) => { const f = MERGE_LOG[Math.min(MERGE_LOG.length - 1, Math.floor(p.t))]; return p.t >= MERGE_LOG.length - 1 ? `ordenados después de comparaciones ${f.cmp} (el ordenamiento por burbujas necesitaría hasta 496)` : `fusionar bloques en ejecuciones de ${f.w} · comparaciones hasta ahora: ${f.cmp}`; },
              },
              after: r`Solo hay rondas de fusión $\log_2 32 = 5$, y cada ronda toca cada barra una vez, por lo que el trabajo consiste en pasos $n \log_2 n = 32 \times 5 = 160$. Las comparaciones $\tfrac12 n^2$ de Bubble sort son tres veces mayores para 32 elementos, y la brecha crece rápidamente: para un millón de elementos son 20 millones de pasos frente a medio billón.`,
            },
            {
              type: 'order',
              title: "Combinar clasificación, paso a paso",
              prompt: r`Pon en orden las etapas de clasificación por fusión $[5, 2, 8, 1]$.`,
              items: [
                r`Dividido en $[5, 2]$ y $[8, 1]$`,
                r`Dividir nuevamente en elementos individuales: $[5], [2], [8], [1]$`,
                r`Fusionar pares: $[2, 5]$ y $[1, 8]$`,
                r`Fusionar las mitades: $[1, 2, 5, 8]$`,
              ],
              explain: r`La división se reduce a elementos individuales, que se clasifican de forma trivial; la fusión se vuelve a acumular. Al fusionar dos listas ordenadas solo se comparan sus elementos frontales, por lo que es rápido.`,
            },
            {
              type: 'mcq',
              title: "Fusionando",
              prompt: r`Fusionando $[1, 4, 7]$ con $[2, 3, 9]$: ¿cuáles son los primeros tres elementos del resultado?`,
              cols: 2,
              choices: [
                { t: '1, 2, 3', ok: true },
                { t: '1, 4, 7', why: "En cada paso, tome el más pequeño de los dos elementos del frente: después de 1, compare 4 con 2." },
                { t: '1, 2, 4', why: "Después de 1 y 2, los frentes son 4 y 3: toma 3." },
                { t: '2, 3, 9', why: "Comience con el elemento frontal más pequeño, 1." },
              ],
              explain: r`Comparar frentes: 1 vs 2 → 1; 4 contra 2 → 2; 4 contra 3 → 3; luego 4, 7, 9. Cada comparación coloca un elemento, por lo que fusionar elementos $n$ requiere como máximo comparaciones $n - 1$.`,
            },
            {
              type: 'numeric',
              title: "Un millón de artículos",
              prompt: r`Clasificación de 1.000.000 de elementos: la clasificación por burbujas necesita comparaciones sobre $\tfrac12 n^2$ y la clasificación por fusión sobre $n\log_2 n$. ¿Aproximadamente cuántas veces más rápido es el tipo de combinación? (Utilice $\log_2 10^6 \approx 20$.)`,
              unit: '×',
              answer: 25000,
              relTol: 0.1,
              wrong: [{ v: 50000, why: r`No olvides el $\tfrac12$ en $\tfrac12 n^2$: $\frac{5 \times 10^{11}}{2 \times 10^7}$.` }, { v: 20, why: r`Compara los totales: $\frac12 n^2 = 5 \times 10^{11}$ versus $n \log_2 n = 2 \times 10^7$.` }],
              explain: r`Clasificación de burbujas: comparaciones $\tfrac12 \times 10^{12} = 5 \times 10^{11}$. Orden de fusión: $10^6 \times 20 = 2 \times 10^7$. Proporción: alrededor de **25.000**. Con mil millones de comparaciones por segundo, eso es 8 minutos frente a 0,02 segundos. Un mejor algoritmo supera al hardware más rápido.`,
            },
            {
              type: 'mcq',
              title: "Casi ordenado",
              prompt: r`**Clasificación por inserción** toma los elementos uno a la vez y los desliza entre los que ya están ordenados. Es $O(n^2)$ en general. ¿Cuándo es realmente muy rápido?`,
              choices: [
                { t: "Cuando la lista ya está casi ordenada: cada elemento se mueve sólo un poco", ok: true },
                { t: "Cuando la lista está en orden inverso", why: "Ese es el peor de los casos: cada elemento se desliza hasta el frente." },
                { t: "nunca", why: "En datos casi ordenados es casi lineal, razón por la cual las bibliotecas reales lo utilizan para piezas pequeñas o casi ordenadas." },
              ],
              explain: r`La clasificación incorporada de Python (Timsort) combina la clasificación por fusión con la clasificación por inserción, explotando ejecuciones que ya están en orden: los datos reales a menudo están parcialmente ordenados.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El límite de velocidad",
              prompt: r`Cualquier método de clasificación basado en comparaciones debe distinguir todos $n!$ órdenes posibles, y cada comparación sí/no, en el mejor de los casos, reduce a la mitad las posibilidades. Para $n = 4$ elementos, ¿cuál es el número mínimo de comparaciones necesarias en el peor de los casos? ($\log_2 24 \approx 4.6$.)`,
              answer: 5,
              wrong: [{ v: 4, why: r`4 comparaciones dan como máximo resultados $2^4 = 16$, menos que los 24 pedidos posibles.` }, { v: 6, why: "Eso es lo que utiliza la clasificación de burbujas. Los métodos más inteligentes se gestionan con menos." }],
              explain: r`Necesitas $2^k \ge 24$, entonces $k \ge 5$. En general, la clasificación por comparación necesita comparaciones $\log_2 n! \approx n\log_2 n$, por lo que la clasificación por combinación es esencialmente lo mejor posible.`,
            },
          ],
          recap: [
            r`La clasificación de burbujas compara vecinos: acerca de las comparaciones $\tfrac12 n^2$.`,
            r`Fusionar, ordenar divide y vencerás: sobre $n\log_2 n$.`,
            "Para entradas grandes, el algoritmo importa mucho más que la velocidad de la computadora.",
          ],
        },
      ],
    },
    {
      title: "¿Qué tan difícil es?",
      summary: "Tasas de crecimiento y problemas difíciles.",
      lessons: [
        {
          id: 'big-o',
          title: "Notación O grande",
          summary: "Comparando tasas de crecimiento",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Como crece el trabajo",
              body: r`Los informáticos describen un algoritmo según cómo su tiempo de ejecución **crece** con el tamaño de entrada $n$, ignorando factores constantes. Esta es **notación O grande**: la búsqueda binaria es $O(\log n)$, la búsqueda lineal $O(n)$, la ordenación por fusión $O(n \log n)$ y la ordenación por burbujas $O(n^2)$. Compararlos.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 32, ymin: 0, ymax: 300, grid: 4, gridY: 50, height: 320, axes: { xlabel: 'n', ylabel: "pasos" },
                params: { n: { min: 1, max: 30, step: 1, value: 16, label: '$n$', color: 'ink', format: (v) => `${v}` } },
                curves: [
                  { f: (x) => (x >= 1 ? Math.log2(x) : NaN), color: 'teal' },
                  { f: (x) => x, color: 'blue' },
                  { f: (x) => (x >= 1 ? x * Math.log2(x) : NaN), color: 'violet' },
                  { f: (x) => x * x, color: 'coral' },
                  { f: (x) => 2 ** x, color: 'amber' },
                ],
                readout: (p) => r`$n = ${p.n}$: $\;\teal{\log_2 n = ${Math.log2(p.n).toFixed(1)}}$, $\;\blue{n = ${p.n}}$, $\;\violet{n\log_2 n = ${Math.round(p.n * Math.log2(p.n))}}$, $\;\coral{n^2 = ${p.n * p.n}}$, $\;\amber{2^n = ${(2 ** p.n).toLocaleString('es-ES').replace(/,/g, '{,}')}}$`,
              },
              after: r`Para el $n$ pequeño, las diferencias son leves, pero explotan a medida que crece el $n$. El exponencial $2^n$ (ámbar) abandona el gráfico casi de inmediato: un algoritmo que necesita pasos de $2^n$ es inútil más allá de $n = 60$, incluso en las computadoras más rápidas.`,
            },
            {
              type: 'mcq',
              title: "Diez veces los datos",
              prompt: r`Un algoritmo $O(n^2)$ tarda 1 segundo en 10.000 elementos. ¿Aproximadamente cuánto tiempo llevará 100.000 artículos?`,
              cols: 2,
              choices: [
                { t: "100 segundos", ok: true },
                { t: "10 segundos", why: r`Eso es lo que haría un algoritmo $O(n)$. Con $n^2$, 10× los datos significa $10^2 = 100$× la hora.` },
                { t: "1.000 segundos", why: r`Eso es para $O(n^3)$. Con $n^2$, es $10^2$.` },
                { t: "2 segundos", why: "El crecimiento cuadrático es mucho peor que eso." },
              ],
              explain: r`$\left(\tfrac{100{,}000}{10{,}000}\right)^2 = 10^2 = 100$, aproximadamente **100 segundos**. Big-O te permite predecir cómo escala el tiempo de ejecución antes de ejecutar cualquier cosa.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Las constantes importan... por un tiempo",
              prompt: r`El algoritmo A toma $100n$ pasos; El algoritmo B toma pasos $n^2$. B es más rápido para entradas pequeñas. Arrastra hasta el tamaño de entrada donde tardan **el mismo** tiempo; más allá, A gana para siempre.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 200, ymin: 0, ymax: 30000, grid: 25, gridY: 5000, height: 260, padL: 56, axes: { xlabel: 'n', ylabel: "pasos" },
                params: { n: { min: 1, max: 200, step: 1, value: 40, slider: false } },
                curves: [{ f: (x) => 100 * x, color: 'blue', width: 3 }, { f: (x) => x * x, color: 'coral', width: 3 }],
                points: [{ x: (p) => p.n, y: (p) => p.n * p.n, drag: { x: 'n' }, color: 'coral' }],
                readout: (p) => r`$n = ${p.n}$: A toma $${(100 * p.n).toLocaleString('es-ES').replace(/,/g, '{,}')}$ pasos, B toma $${(p.n * p.n).toLocaleString('es-ES').replace(/,/g, '{,}')}$`,
                goal: (p) => p.n === 100,
                hint: r`Resuelve $100n = n^2$.`,
                solution: { n: 100 },
              },
              explain: r`$100n = n^2$ en $n = 100$. Por debajo de eso, gana la constante más pequeña de B; por encima de él, gana el crecimiento más lento de A, y en $n = 10{,}000$, A es 100 veces más rápido. Big-O describe el largo plazo.`,
            },
            {
              type: 'numeric',
              title: "Tiempo exponencial",
              prompt: r`Un algoritmo toma $2^n$ pasos y una computadora toma $10^9$ pasos por segundo. ¿Cuántos **años** se necesitan para $n = 60$? (Un año equivale aproximadamente a $3.15 \times 10^7$ s; el número entero más cercano).`,
              unit: "años",
              answer: Math.round(2 ** 60 / 1e9 / 3.15e7),
              tol: 1,
              wrong: [{ v: Math.round(2 ** 60 / 1e9), relTol: 0.02, why: "Eso es en segundos. Dividir por los segundos en un año." }],
              explain: r`Pasos $2^{60} \approx 1.15 \times 10^{18}$, o $1.15 \times 10^9$ s: aproximadamente **37 años**. Añade 10 elementos más y será 1000 veces más largo. Los algoritmos exponenciales chocan contra un muro que ningún hardware puede escalar.`,
            },
            {
              type: 'numeric',
              title: "Clasificando un millón",
              prompt: r`Un buen algoritmo de clasificación requiere aproximadamente $n\log_2 n$ pasos. ¿Aproximadamente cuántos millones de pasos son para $n = 1{,}000{,}000$? (Número entero más cercano).`,
              unit: "millones",
              answer: 1e6 * Math.log2(1e6) / 1e6,
              tol: 0.6,
              explain: r`$\log_2 10^6 \approx 20$, unos **20 millones** de pasos, unos pocos milisegundos. Un ingenuo tipo $n^2$ necesitaría un billón.`,
            },
            {
              type: 'mcq',
              title: "Cambio codicioso",
              prompt: r`Un algoritmo **codicioso** siempre da el paso más grande que puede. Para dar cambio, utiliza la moneda más grande que cabe y luego repite. Con monedas de 1, 3 y 4 centavos, ¿qué hace greedy por 6 centavos? ¿Es óptimo?`,
              choices: [
                { t: "Utiliza 4 + 1 + 1 (3 monedas), pero 3 + 3 (2 monedas) es mejor", ok: true },
                { t: "Utiliza 3 + 3, que es óptimo.", why: "Greedy agarra el 4 primero, porque es la moneda más grande que cabe." },
                { t: "Utiliza 4 + 1 + 1, que es óptimo", why: "Dos monedas de 3 centavos suman 6 con solo 2 monedas." },
              ],
              explain: r`Greedy toma 4, luego 1, luego 1: tres monedas. Pero $3 + 3$ usa sólo dos. Las elecciones codiciosas que lucen mejor en este momento pueden perder la mejor respuesta general. (Para los sistemas de monedas estándar como el euro o los céntimos estadounidenses, la avaricia siempre funciona, lo cual no es casualidad: esos sistemas fueron diseñados de esa manera).`,
            },
          ],
          recap: [
            r`Big-O describe cómo crece el tiempo de ejecución: $\log n < n < n\log n < n^2 < 2^n$.`,
            r`Para $O(n^2)$, 10 veces los datos significa aproximadamente 100 veces el tiempo.`,
            "Los algoritmos codiciosos son rápidos, pero no siempre encuentran la mejor respuesta.",
          ],
        },
        {
          id: 'hard-problems',
          title: "Problemas difíciles",
          summary: "El vendedor ambulante y P vs NP",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "Contando viajes de ida y vuelta",
              body: r`Un vendedor comienza en casa, visita cada dos ciudades una vez y regresa a casa. ¿Cuántos viajes de ida y vuelta diferentes hay?

Toma **5 ciudades**, una de las cuales es su hogar. Al salir de casa, hay 4 opciones para la primera parada, luego 3, luego 2, luego 1: son órdenes $4! = 24$.

Pero cada viaje de ida y vuelta se ha contado **dos veces**: casa → A → B → C → D → casa es el mismo circuito que casa → D → C → B → A → casa, simplemente conducido en sentido contrario. Entonces hay $\frac{24}{2} = 12$ diferentes viajes de ida y vuelta.

Con $n$ ciudades en total (incluido el hogar), el recuento es $\frac{(n - 1)!}{2}$. Crece terriblemente rápido, y de eso se trata esta lección.`,
            },
            {
              type: 'numeric',
              title: "Planificación de ruta",
              prompt: r`Un vendedor debe visitar 10 ciudades una vez cada una y regresar a casa por la ruta más corta. Partiendo de casa, ¿cuántos viajes de ida y vuelta diferentes hay? (Una ruta y su reverso cuentan como lo mismo.)`,
              answer: 181440,
              wrong: [{ v: 3628800, why: r`Ese es $10!$. Arregle la ciudad de origen, de modo que las 9 ciudades restantes se puedan ordenar en forma $9!$, luego divídalas a la mitad para las reversiones.` }, { v: 362880, why: r`Ese es $9!$. Cada recorrido y su reverso se han contabilizado por separado: dividirlo a la mitad.` }, { v: 90, why: "El número de rutas crece como un factorial, mucho más rápido que eso." }],
              explain: r`Fijando en casa, las otras 9 ciudades se pueden visitar en órdenes $9! = 362{,}880$, y cada ruta se cuenta dos veces (hacia adelante y hacia atrás): $\dfrac{9!}{2} = 181{,}440$. Con 20 ciudades, hay alrededor de rutas $6 \times 10^{16}$, demasiadas para comprobarlas una por una.`,
            },
            {
              type: 'numeric',
              title: "Veinte ciudades",
              prompt: r`Usando el mismo razonamiento, ¿cuántos viajes de ida y vuelta hay por 20 ciudades? Da la respuesta en unidades de $10^{16}$ (1 decimal). ($19! \approx 1.216 \times 10^{17}$.)`,
              unit: r`$\times 10^{16}$`,
              answer: 6.1,
              tol: 0.06,
              wrong: [{ v: 12.2, tol: 0.1, why: "Reducirlo a la mitad: cada ruta y su inversa son el mismo viaje." }],
              explain: r`$\frac{19!}{2} \approx 6.1 \times 10^{16}$. Comprobar mil millones de rutas por segundo llevaría unos dos años; 30 ciudades, más larga que la edad del universo. Sin embargo, mediante métodos inteligentes se han encontrado recorridos óptimos por decenas de miles de ciudades.`,
            },
            {
              type: 'explain',
              title: 'P versus NP',
              body: r`Algunos problemas son **fáciles de comprobar** pero parecen **difíciles de resolver**:
- Dado un Sudoku completo, comprobarlo es rápido. Resolver un gran problema en blanco parece requerir una búsqueda.
- Dada una ruta, comprobar que tiene menos de 1.000 km es rápido. Encontrar uno puede que no lo sea.

**P** es la clase de problemas que se pueden **resolver** rápidamente (en tiempo polinómico en $n$). **NP** es la clase cuyas soluciones se pueden **verificar** rápidamente. Todo problema P está en NP. ¿Pero todo problema NP también está en P? Nadie lo sabe. Es uno de los siete Problemas del Premio del Milenio, con una recompensa de \$1.000.000.`,
            },
            {
              type: 'mcq',
              title: "Por qué es importante",
              prompt: r`Gran parte de la seguridad en Internet se basa en problemas que se consideran difíciles, como factorizar números enormes. ¿Qué significaría una prueba de que P = NP (con un algoritmo rápido y práctico)?`,
              choices: [
                { t: "Muchos esquemas de cifrado podrían romperse, pero también muchos problemas de optimización difíciles se volverían fáciles.", ok: true },
                { t: "Nada practico", why: "Si los problemas de NP se volvieran fáciles en la práctica, la criptografía y la optimización cambiarían drásticamente." },
                { t: "Las computadoras serían más rápidas", why: "P = NP se trata de algoritmos, no de hardware." },
              ],
              explain: r`Si todos los problemas que se pueden verificar rápidamente también pudieran resolverse rápidamente, encontrar claves secretas podría ser tan fácil como verificarlas. Por el lado positivo, la programación, la logística, el plegamiento de proteínas y otros innumerables problemas de optimización se volverían manejables. La mayoría de los informáticos creen que P ≠ NP, pero nadie lo ha demostrado.`,
            },
            {
              type: 'mcq',
              title: "NP-completo",
              prompt: r`En 1971, Stephen Cook demostró que algunos problemas NP son "los más difíciles de todos": si alguno de ellos tiene un algoritmo rápido, todos los problemas NP lo tienen. ¿Cuál de estos es uno de esos problemas **NP-completo**?`,
              choices: [
                { t: "Decidir si un rompecabezas gigante estilo Sudoku tiene solución", ok: true },
                { t: "Ordenar una lista", why: "La clasificación se realiza en P: la clasificación por combinación lo hace en n log n tiempo." },
                { t: "Encontrar un nombre en una lista ordenada", why: "La búsqueda binaria lo hace en tiempo de registro n." },
              ],
              explain: r`El Sudoku generalizado, el vendedor ambulante (versión de decisión), programar exámenes sin conflictos y hacer la mochila son todos NP-completos: miles de problemas que surgen o desaparecen juntos. Resuelve uno rápidamente y los habrás resuelto todos.`,
            },
            {
              type: 'interactive',
              title: "Fuerza bruta versus el universo",
              body: r`Verificar cada viaje de ida y vuelta a través de ciudades $n$ significa recorridos $\frac{(n-1)!}{2}$. Supongamos que una computadora verifica **mil millones de recorridos por segundo**. Encuentra el número más pequeño de ciudades para las cuales la fuerza bruta tomaría más tiempo que la **edad del universo** (aproximadamente $4.4 \times 10^{17}$ s).`,
              widget: {
                kind: 'graph', xmin: 5, xmax: 32, ymin: -9, ymax: 24, grid: false, height: 280, axes: { xlabel: "ciudades", ylabel: "tiempo necesario (log₁₀ segundos)", xticks: 5, yticks: 5, xAt: 5, yAt: -9 },
                params: { n: { min: 5, max: 32, step: 1, value: 15, label: "ciudades", color: 'coral' } },
                curves: [{ f: (x) => { let l = 0; for (let k = 2; k < Math.round(x); k++) l += Math.log10(k); return l - Math.log10(2) - 9; }, color: 'violet', width: 3, n: 27 }, { f: () => 0, color: 'muted', dash: true }, { f: () => Math.log10(3.156e7), color: 'blue', dash: true }, { f: () => Math.log10(4.35e17), color: 'teal', dash: true }],
                points: [{ x: (p) => p.n, y: (p) => { let l = 0; for (let k = 2; k < p.n; k++) l += Math.log10(k); return l - Math.log10(2) - 9; }, color: 'coral' }],
                readout: (p) => { let l = 0; for (let k = 2; k < p.n; k++) l += Math.log10(k); const sec = 10 ** (l - Math.log10(2) - 9); const t = sec < 1 ? `${sec.toExponential(1)} s` : sec < 3600 ? `${sec.toFixed(1)} s` : sec < 3.156e7 ? `${(sec / 86400).toFixed(1)} días` : `${(sec / 3.156e7).toExponential(1)} años`; return `Ciudades ${p.n}: **${t}** · líneas discontinuas: 1 segundo, 1 año, edad del universo`; },
                goal: (p) => p.n === 28,
                hint: "Busca dónde la curva se eleva por primera vez por encima de la línea discontinua superior.",
                solution: { n: 28 },
              },
              explain: r`27 ciudades tienen aproximadamente la mitad de la edad del universo; **28** toma 12 veces. Cada ciudad adicional multiplica el trabajo por aproximadamente $n$, por lo que incluso una computadora un millón de veces más rápida sólo compra unas pocas ciudades más. Por eso los planificadores de rutas utilizan heurísticas inteligentes en lugar de fuerza bruta.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Suficientemente bueno",
              prompt: r`Las empresas de reparto deben planificar rutas a través de cientos de paradas cada día, aunque encontrar la ruta perfecta es muy difícil. ¿Cómo se las arreglan?`,
              choices: [
                { t: "Utilizan aproximaciones y heurísticas inteligentes que encuentran rutas dentro de un pequeño porcentaje del valor óptimo y rápidamente.", ok: true },
                { t: "Comprueban todas las rutas posibles en superordenadores", why: "Con cientos de paradas que tardarían más que la edad del universo." },
                { t: "Visitan las paradas en orden aleatorio.", why: "Eso desperdiciaría enormes cantidades de combustible y tiempo." },
              ],
              explain: r`La dureza NP significa que las respuestas **exactas** son caras en el peor de los casos. En la práctica, métodos como la búsqueda local (intercambiar pares de paradas mientras ayuda) se acercan mucho. UPS ha dicho que su optimización de rutas ahorra alrededor de 100 millones de millas al año.`,
            },
          ],
          recap: [
            r`La planificación de rutas por fuerza bruta crece como $n!$, algo imposible para $n$ grande.`,
            "P: rápidamente solucionable. NP: comprobable rápidamente.",
            r`Si P = NP es un famoso problema abierto con un premio de \$1 millón.`,
          ],
        },
      ],
    },
    {
      title: "Diseño de algoritmos",
      summary: "Caminos más cortos y programación dinámica.",
      lessons: [
        {
          id: 'paths',
          title: "Caminos más cortos",
          summary: "Cómo los navegadores por satélite encuentran la mejor ruta",
          icon: 'right',
          steps: [
            {
              type: 'explain',
              title: "Carreteras como gráfico",
              body: r`Un mapa se puede modelar como un **gráfico**: los cruces son nodos, las carreteras son bordes y cada borde tiene una longitud (o tiempo de viaje). Encontrar la mejor ruta significa encontrar el camino cuyas longitudes sumen la menor cantidad.

En 1956, Edsger Dijkstra diseñó un algoritmo para esto en unos veinte minutos, sentado en un café de Ámsterdam, sin lápiz ni papel.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "El algoritmo de Dijkstra",
              body: r`**Establezca** repetidamente el nodo no asentado con la distancia más pequeña conocida (verde azulado), luego actualice sus vecinos si atravesarlo es más corto. Avance por el algoritmo de S a T.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.8, xmax: 7, ymin: -0.6, ymax: 4.6, grid: false, axes: false, maxWidth: 560,
                params: { k: { min: 0, max: DIJ.length - 1, step: 1, value: 0, label: "paso", color: 'teal' } },
                extra: ({ plot, p, s }) => drawNet(plot, s, { ...DIJ[p.k], route: p.k === DIJ.length - 1 ? ROUTES[2] : [] }),
                readout: (p) => DIJ[p.k].note,
              },
              after: r`Una vez que un nodo está asentado, su distancia es definitiva: cualquier otra ruta hacia él tendría que pasar por un nodo no asentado que ya esté al menos a la misma distancia. Observa que la vía directa S–A (4) perdió ante el desvío S–B–A (3).`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Elige la ruta",
              prompt: r`Consulta tú mismo las rutas: elige la de S a T con menor longitud total.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.8, xmax: 7, ymin: -0.6, ymax: 4.6, grid: false, axes: false, maxWidth: 560,
                params: { k: { min: 0, max: ROUTES.length - 1, step: 1, value: 0, label: "ruta", color: 'violet', format: (v) => ROUTES[v].join('–') } },
                extra: ({ plot, p, s }) => drawNet(plot, s, { route: ROUTES[p.k] }),
                readout: (p) => `${ROUTES[p.k].join(' → ')}: total **${routeLen(ROUTES[p.k])}**`,
                goal: (p) => routeLen(ROUTES[p.k]) === 11,
                hint: "La forma más barata de llegar a A es a través de B.",
                solution: { k: 2 },
              },
              explain: r`S–B–A–C–T tiene una longitud $2 + 1 + 5 + 3 = 11$. Dijkstra lo encontró sin enumerar todas las rutas, lo cual es importante en mapas reales con millones de cruces.`,
            },
            {
              type: 'mcq',
              title: "¿Caminos negativos?",
              prompt: r`El algoritmo de Dijkstra supone que la longitud de cada arista es cero o positiva. ¿Por qué una longitud negativa lo rompería?`,
              choices: [
                { t: "Posteriormente se podría llegar a un nodo asentado de manera más económica a través de un borde negativo, por lo que las distancias \"asentadas\" no serían definitivas.", ok: true },
                { t: "Las computadoras no pueden sumar números negativos", why: "Ellos pueden. El problema es la suposición clave del algoritmo." },
                { t: "No rompería nada", why: "La prueba de que las distancias establecidas son definitivas reside en que los caminos son cada vez más largos." },
              ],
              explain: r`La lógica de Dijkstra es que ampliar un camino nunca puede acortarlo. Las aristas negativas (que aparecen en algunos problemas financieros y de física) necesitan otros métodos, como el algoritmo de Bellman-Ford.`,
            },
            {
              type: 'numeric',
              title: "Carreteras entre cada pueblo.",
              prompt: r`Si cada uno de los 10 pueblos tiene un camino directo entre sí, ¿cuántos caminos hay?`,
              hint: "Cada camino une un par de pueblos. Cada una de las 10 ciudades conecta con otras 9, pero cada carretera cuenta dos veces.",
              answer: 45,
              explain: r`$\binom{10}{2} = 45$. Las redes de carreteras reales son mucho más escasas, lo que hace que algoritmos como el de Dijkstra sean rápidos en ellas.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Cada par",
              prompt: r`Una empresa de navegación por satélite calcula previamente la mejor ruta entre cada par de 1.000 cruces principales (de A a B cuentan lo mismo que de B a A). ¿Cuántas rutas son esas?`,
              answer: 499500,
              wrong: [{ v: 1000000, why: "De A a B es lo mismo que de B a A, y un cruce no necesita una ruta hacia sí mismo." }, { v: 999000, why: "Reducirlo a la mitad: cada par se cuenta dos veces." }],
              explain: r`$\binom{1000}{2} = \frac{1000 \times 999}{2} = 499{,}500$. Los sistemas de navegación reales añaden un preprocesamiento inteligente (como "jerarquías de contracción") para que las rutas a nivel continental tomen milisegundos.`,
            },
          ],
          recap: [
            "Los mapas se convierten en gráficos ponderados; Las rutas son caminos.",
            "Dijkstra resuelve el nodo inestable más cercano y relaja a sus vecinos.",
            "Necesita longitudes de borde no negativas.",
          ],
        },
        {
          id: 'dp',
          title: "Programación dinámica",
          summary: "Nunca resuelvas el mismo problema dos veces",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Recuerda las respuestas",
              body: r`Calcular números de Fibonacci directamente con la regla $F(n) = F(n-1) + F(n-2)$ es sorprendentemente lento: $F(30)$ genera más de 2,6 millones de llamadas, porque los mismos valores se vuelven a calcular una y otra vez.

La **programación dinámica** soluciona este problema: resuelva cada subproblema más pequeño **una vez**, almacene su respuesta en una tabla y cree respuestas más grandes a partir de las almacenadas.`,
            },
            {
              type: 'numeric',
              title: "Con una mesa",
              prompt: r`Utilizando una tabla, ¿cuántos valores diferentes de Fibonacci desde $F(0)$ a $F(30)$ se deben calcular para encontrar $F(30)$?`,
              answer: 31,
              wrong: [{ v: 30, why: "Cuenta ambos extremos: F(0) hasta F(30)." }, { v: 2692537, why: "Ésa es la recursividad ingenua. Con una tabla, cada valor se calcula una vez." }],
              explain: r`31 valores, cada uno a partir de dos almacenados: una aceleración de casi 100.000 veces.`,
            },
            {
              type: 'explain',
              title: "Hacer el cambio correctamente",
              body: r`Recuerda que el cambio codicioso falla con las monedas de 1, 3 y 4. La programación dinámica siempre encuentra el mínimo: la mejor manera de hacer $n$ usa una moneda $c$ más la mejor manera de hacer $n - c$, así que
$$\text{mejor}(n) = 1 + \min\{\text{mejor}(n - 1),\ \text{mejor}(n - 3),\ \text{mejor}(n - 4)\}$$
Completa una tabla desde $n = 0$ hacia arriba.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Donde falla la avaricia",
              prompt: r`Las monedas son 1, 3 y 4. Arrastra las cantidades y compara la codiciosa con la óptima de programación dinámica. Encuentra la cantidad **más pequeña** donde greedy usa más monedas.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 30, ymin: 0, ymax: 10, grid: 2, gridY: 1, height: 260, axes: { xlabel: "cantidad", ylabel: "monedas usadas" },
                params: { n: { min: 1, max: 30, step: 1, value: 1, slider: false } },
                curves: [{ f: (x) => greedyCoins(Math.max(0, Math.round(x))), color: 'coral', width: 2.5 }, { f: (x) => DP[Math.max(0, Math.round(x))], color: 'teal', width: 2.5, dash: true }],
                points: [{ x: (p) => p.n, y: (p) => greedyCoins(p.n), drag: { x: 'n' }, color: 'coral' }],
                readout: (p) => `cantidad ${p.n}: greedy usa monedas **${greedyCoins(p.n)}** (coral), la mejor posible es **${DP[p.n]}** (verde azulado)`,
                goal: (p) => greedyCoins(p.n) > DP[p.n] && Array.from({ length: p.n - 1 }, (_, i) => i + 1).every((m) => greedyCoins(m) === DP[m]),
                hint: "Comprueba pequeñas cantidades una a la vez.",
                solution: { n: 6 },
              },
              explain: r`A las 6, codicioso toma 4 + 1 + 1 (3 monedas), pero $3 + 3$ solo necesita 2. La mesa nunca comete ese error, porque considera cada primera moneda y reutiliza las respuestas almacenadas.`,
            },
            {
              type: 'numeric',
              title: "Diez centavos",
              prompt: r`¿Cuál es la cantidad mínima de monedas (1, 3 y 4) que hacen 10?`,
              answer: 3,
              wrong: [{ v: 4, why: "Eso es codicioso: 4 + 4 + 1 + 1. Intenta usar 3." }],
              explain: r`$4 + 3 + 3 = 10$: 3 monedas. El $4 + 4 + 1 + 1$ de Greedy necesita 4.`,
            },
            {
              type: 'mcq',
              title: "¿Dónde más?",
              prompt: r`¿Cuál de estos se resuelve con programación dinámica?`,
              choices: [
                { t: "Todo esto: correctores ortográficos que sugieren palabras, alinean secuencias de ADN y encuentran la mejor forma de empacar la mochila.", ok: true },
                { t: "Sólo números de Fibonacci", why: "DP es una técnica general utilizada en la informática." },
                { t: "Solo problemas de dinero", why: "El PD aparece en biología, lingüística, economía y más." },
              ],
              explain: r`La "distancia de edición" entre dos palabras (cuántos cambios de letras convierten una en otra) se completa como una tabla, y la misma idea alinea los genomas. Richard Bellman nombró el método en la década de 1950; Más tarde dijo que eligió la "programación dinámica" en parte porque sonaba impresionante para los financiadores.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Subir escaleras",
              prompt: r`Subes una escalera tomando 1 o 2 escalones a la vez. El número de formas de llegar al paso $n$ es formas ($n - 1$) + formas ($n - 2$), con 1 forma de llegar al paso 1 y 2 formas de llegar al paso 2. ¿Cuántas formas hay de subir 10 escalones?`,
              answer: 89,
              wrong: [{ v: 55, why: "Son 9 pasos. Continúe la tabla una fila más." }, { v: 1024, why: r`$2^{10}$ cuenta secuencias de 10 opciones, pero las secuencias no pueden sobrepasarse y 2 escalones cubren dos escaleras.` }],
              explain: r`1, 2, 3, 5, 8, 13, 21, 34, 55, **89**: números de Fibonacci nuevamente. Para llegar al paso $n$, su último movimiento fue de 1 paso (desde $n - 1$) o de 2 pasos (desde $n - 2$).`,
            },
          ],
          recap: [
            "La programación dinámica almacena respuestas a subproblemas en lugar de volver a calcularlas.",
            "Construye una tabla a partir de casos pequeños, utilizando una recurrencia.",
            "Encuentra respuestas óptimas donde las decisiones codiciosas fracasan.",
          ],
        },
        {
          id: 'hashing',
          title: "Tablas hash",
          summary: "Encontrar cosas en un solo paso",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Salta directamente a la respuesta",
              body: r`Una tabla hash almacena elementos en una serie de ranuras $m$. Una **función hash** convierte cada clave (un nombre, por ejemplo) en un número de ranura, por lo que para buscar algo se calcula su hash y se va directamente allí: sin búsqueda.

El problema son las **colisiones**: dos claves pueden llegar a la misma ranura. Una solución sencilla es el **sondeo lineal**: si el espacio está ocupado, prueba con el siguiente y con el siguiente, hasta que encuentres un espacio libre. El **factor de carga** $\alpha = \frac{n}{m}$ indica qué tan llena está la mesa.`,
            },
            {
              type: 'numeric',
              title: "Dos llaves chocan",
              prompt: r`Una tabla tiene 10 espacios y una buena función hash que envía cada clave a un espacio aleatorio. ¿Cuál es la probabilidad de que las dos primeras llaves caigan en la misma ranura?`,
              answer: 0.1,
              tol: 0.001,
              explain: r`Cualquiera que sea la ranura que ocupe la primera clave, la segunda la coincide con una probabilidad $\frac{1}{10}$. Al igual que con el problema del cumpleaños, las colisiones se vuelven probables sorprendentemente pronto: con 5 llaves en 10 ranuras, la probabilidad de que se produzca alguna colisión ya es aproximadamente del 70%.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "¿Qué tan lleno es demasiado lleno?",
              prompt: r`Con el sondeo lineal, la búsqueda de una clave que **no está** allí requiere en promedio alrededor de sondeos $\frac12\left(1 + \frac{1}{(1-\alpha)^2}\right)$ (Knuth). Encuentra el factor de carga más alto que mantenga esto en **5 sondas**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 0.95, ymin: 0, ymax: 30, grid: false, height: 260, axes: { xlabel: "factor de carga α", ylabel: "sondas promedio", xticks: 0.1, yticks: 5 },
                params: { a: { min: 0, max: 0.95, step: 0.001, value: 0.5, label: "factor de carga", color: 'coral', format: (v) => v.toFixed(3) } },
                curves: [{ f: (x) => 0.5 * (1 + 1 / (1 - x) ** 2), color: 'violet', width: 3 }, { f: (x) => 0.5 * (1 + 1 / (1 - x)), color: 'teal', width: 2, dash: true }, { f: () => 5, color: 'muted', dash: true }],
                points: [{ x: (p) => p.a, y: (p) => 0.5 * (1 + 1 / (1 - p.a) ** 2), color: 'coral' }],
                readout: (p) => `clave faltante: sondas **${(0.5 * (1 + 1 / (1 - p.a) ** 2)).toFixed(2)}** · clave que está ahí (discontinua): ${(0.5 * (1 + 1 / (1 - p.a))).toFixed(2)}`,
                goal: (p) => Math.abs(p.a - 2 / 3) < 0.004,
                hint: r`Necesitas $\frac{1}{(1 - \alpha)^2} = 9$.`,
                solution: { a: 0.667 },
              },
              explain: r`$(1 - \alpha)^2 = \frac19$ da $\alpha = \frac23$. Hasta aproximadamente dos tercios de su capacidad, las búsquedas requieren solo unas pocas pruebas, independientemente de cuántos elementos haya. Más allá de eso, los grupos de espacios ocupados se fusionan y los costos se disparan: al 90% de su capacidad, una búsqueda fallida requiere 50 sondas.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué tan rápido?",
              prompt: r`Una lista ordenada de un millón de nombres necesita unas 20 comparaciones para una búsqueda binaria. Una tabla hash que está medio llena necesita alrededor de 2,5 sondas. ¿Qué hace que la tabla hash sea más rápida?`,
              choices: [
                { t: "El hash calcula la ubicación directamente, por lo que el trabajo no crece con la cantidad de elementos.", ok: true },
                { t: "Las tablas hash mantienen los nombres ordenados de forma más inteligente", why: "Las tablas hash no mantienen los elementos en orden en absoluto; es por eso que no pueden enumerarlos fácilmente alfabéticamente." },
                { t: "Usan menos memoria", why: "Suelen utilizar más memoria (ranuras vacías). Cambian espacio por velocidad." },
              ],
              explain: r`El costo de búsqueda depende del factor de carga, no de $n$: "tiempo constante en promedio". El precio es memoria extra y sin realizar pedidos. Las tablas hash potencian diccionarios en Python, objetos en JavaScript e índices de bases de datos.`,
            },
            {
              type: 'numeric',
              title: "Una mesa medio llena",
              prompt: r`Una mesa está exactamente medio llena ($\alpha = 0.5$). ¿Cuántas sondas requiere en promedio una búsqueda fallida, según la fórmula de Knuth?`,
              answer: 2.5,
              tol: 0.01,
              explain: r`$\frac12\left(1 + \frac{1}{0.5^2}\right) = \frac12(1 + 4) = 2.5$ investiga si la mesa contiene mil elementos o mil millones.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Manteniéndolo rápido",
              prompt: r`Se siguen agregando elementos a una tabla hash. ¿Qué hacen las implementaciones reales para mantener las búsquedas rápidas?`,
              choices: [
                { t: "Cuando el factor de carga supere un umbral, asigne una tabla más grande (a menudo el doble) y vuelva a insertar todo", ok: true },
                { t: "Nada: las búsquedas son siempre un paso", why: "A medida que α se acerca a 1, las sondas por búsqueda explotan, como muestra el gráfico." },
                { t: "ordenar la mesa", why: "La clasificación destruiría las posiciones hash. Hacer crecer la mesa es la solución estándar." },
              ],
              explain: r`Duplicar cuesta una reinserción completa, pero ocurre tan raramente que el costo promedio por inserción se mantiene constante (**amortizado** tiempo constante). Los diccionarios de Python cambian de tamaño cuando están llenos aproximadamente en dos tercios, justo donde el gráfico comienza a subir.`,
            },
          ],
          recap: [
            "Una función hash salta directamente a una ranura; las colisiones se resuelven mediante sondeo.",
            "El costo promedio depende del factor de carga α, no del número de artículos.",
            "Las tablas cambian de tamaño cuando α aumenta demasiado (alrededor de 2/3).",
          ],
        },
      ],
    },
  ],
};
