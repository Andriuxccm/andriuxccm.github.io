const r = String.raw;

// "house of Nicholas": envelope house drawable in one stroke
const HOUSE = {
  nodes: [[220, 310, '1'], [380, 310, '2'], [220, 170, '3'], [380, 170, '4'], [300, 50, '5']],
  edges: [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 4], [0, 3], [1, 2]],
};
// the river, two islands and seven bridges of Königsberg
const KONIGSBERG = {
  kind: 'figure', w: 600, h: 300, label: "Los siete puentes de Königsberg",
  draw: ({ s }) => [
    s('path', { d: 'M0 120 C 150 100, 300 140, 600 115 L600 185 C 300 205, 150 165, 0 185 Z', class: 'fl-blue', opacity: 0.25 }),
    s('ellipse', { cx: 230, cy: 152, rx: 70, ry: 26, class: 'fl-surface', stroke: 'var(--ink-3)', 'stroke-width': 2 }),
    s('ellipse', { cx: 450, cy: 150, rx: 55, ry: 22, class: 'fl-surface', stroke: 'var(--ink-3)', 'stroke-width': 2 }),
    ...[[195, 105, 195, 128], [265, 108, 265, 128], [195, 177, 195, 197], [265, 177, 265, 196], [450, 105, 450, 128], [450, 172, 450, 192], [300, 152, 395, 150]].map(([x1, y1, x2, y2]) => s('line', { x1, y1, x2, y2, stroke: 'var(--coral)', 'stroke-width': 9, 'stroke-linecap': 'round' })),
    s('text', { x: 90, y: 70, class: 'lbl', text: "orilla norte" }), s('text', { x: 90, y: 250, class: 'lbl', text: "banco sur" }),
  ],
};
const pentagon = Array.from({ length: 5 }, (_, k) => {
  const a = -Math.PI / 2 + (2 * Math.PI * k) / 5;
  return [300 + 130 * Math.cos(a), 175 + 130 * Math.sin(a), ''];
});
const C5 = { nodes: pentagon, edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]] };
const W5 = { nodes: [...pentagon, [300, 175, '']], edges: [...C5.edges, [5, 0], [5, 1], [5, 2], [5, 3], [5, 4]] };
const ROAD = {
  nodes: [[60, 170, 'A'], [200, 60, 'B'], [200, 280, 'C'], [400, 60, 'D'], [540, 170, 'E'], [400, 280, 'F']],
  edges: [[0, 1], [0, 2], [2, 1], [1, 3], [2, 5], [3, 5], [3, 4], [5, 4]],
  weights: [4, 2, 1, 5, 9, 2, 6, 3],
};

// octahedron drawn flat: every vertex has degree 4
const OCT_FLAT = [[300, 30, ''], [70, 315, ''], [530, 315, ''], [300, 250, ''], [365, 150, ''], [235, 150, '']];
const OCT_EDGES = [[0, 1], [0, 2], [0, 4], [0, 5], [1, 2], [1, 3], [1, 5], [2, 3], [2, 4], [3, 4], [3, 5], [4, 5]];
// cube graph with binary labels: neighbours differ in exactly one digit
const CUBE = {
  nodes: [[150, 40, '000'], [450, 40, '001'], [450, 300, '011'], [150, 300, '010'], [240, 110, '100'], [360, 110, '101'], [360, 230, '111'], [240, 230, '110']],
  edges: [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]],
  r: 22,
};
const petersen = Array.from({ length: 10 }, (_, k) => {
  const a = -Math.PI / 2 + (2 * Math.PI * (k % 5)) / 5, rad = k < 5 ? 150 : 68;
  return [300 + rad * Math.cos(a), 178 + rad * Math.sin(a), ''];
});
const PETERSEN = {
  nodes: petersen, h: 350,
  edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [5, 7], [7, 9], [9, 6], [6, 8], [8, 5], [0, 5], [1, 6], [2, 7], [3, 8], [4, 9]],
};
// weighted graph for the cheapest-network (spanning tree) puzzle
const TOWNS = {
  nodes: [[80, 90, 'A'], [250, 40, 'B'], [420, 70, 'C'], [540, 190, 'D'], [400, 300, 'E'], [210, 290, 'F'], [300, 170, 'G']],
  edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [6, 0], [6, 1], [6, 2], [6, 4], [6, 5]],
  weights: [7, 3, 9, 4, 8, 5, 10, 6, 2, 11, 1],
};
const GRID3 = {
  nodes: Array.from({ length: 9 }, (_, i) => [180 + 120 * (i % 3), 50 + 120 * Math.floor(i / 3), '']),
  edges: [[0, 1], [1, 2], [3, 4], [4, 5], [6, 7], [7, 8], [0, 3], [3, 6], [1, 4], [4, 7], [2, 5], [5, 8]],
};

// dodecahedron flattened (Hamilton's Icosian game)
const DODECA = {
  nodes: [[300, 25], [462, 142], [400, 333], [200, 333], [138, 142], [300, 83], [356, 118], [407, 160], [390, 224], [366, 286], [300, 290], [234, 286], [210, 224], [193, 160], [244, 118], [328, 156], [346, 210], [300, 243], [254, 210], [272, 156]].map(([x, y]) => [x, y, '']),
  edges: [[0, 1], [0, 5], [1, 2], [1, 7], [2, 3], [2, 9], [3, 4], [3, 11], [4, 0], [4, 13], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 5], [15, 6], [15, 16], [16, 8], [16, 17], [17, 10], [17, 18], [18, 12], [18, 19], [19, 14], [19, 15]],
  r: 13, h: 360,
};
// delivery round: H is home
const ROUND = {
  nodes: [[70, 170, 'H'], [200, 55, 'A'], [200, 285, 'B'], [330, 170, 'C'], [460, 55, 'D'], [460, 285, 'E'], [560, 170, 'F']],
  edges: [[0, 1], [0, 2], [0, 3], [1, 3], [2, 3], [1, 4], [2, 5], [3, 4], [3, 5], [4, 6], [5, 6], [4, 5]],
  weights: [10, 7, 11, 8, 9, 15, 11, 8, 7, 6, 9, 11],
};
const K33 = {
  nodes: [[150, 60, 'A'], [300, 60, 'B'], [450, 60, 'C'], [150, 280, 'G'], [300, 280, 'W'], [450, 280, 'E']],
  edges: [[0, 3], [0, 4], [0, 5], [1, 3], [1, 4], [1, 5], [2, 3], [2, 4], [2, 5]],
};
// small world: a ring of 24, each joined to 2 neighbours on each side, plus shortcuts
const SW_N = 24;
const SW_SHORT = [[18, 6], [5, 16], [19, 5], [3, 14], [2, 17], [1, 19], [0, 16], [7, 19], [0, 14], [16, 7], [20, 9], [15, 0]];
const swPos = (i) => [Math.cos(Math.PI / 2 - (2 * Math.PI * i) / SW_N), Math.sin(Math.PI / 2 - (2 * Math.PI * i) / SW_N)];
function swStats(k) {
  const adj = Array.from({ length: SW_N }, () => []);
  const link = (a, b) => { adj[a].push(b); adj[b].push(a); };
  for (let i = 0; i < SW_N; i++) { link(i, (i + 1) % SW_N); link(i, (i + 2) % SW_N); }
  SW_SHORT.slice(0, k).forEach(([a, b]) => link(a, b));
  let tot = 0, max = 0;
  for (let src = 0; src < SW_N; src++) {
    const d = Array(SW_N).fill(-1);
    d[src] = 0;
    const q = [src];
    while (q.length) { const u = q.shift(); for (const v of adj[u]) if (d[v] < 0) { d[v] = d[u] + 1; q.push(v); } }
    tot += d.reduce((a, b) => a + b, 0);
    max = Math.max(max, ...d);
  }
  return { avg: tot / (SW_N * (SW_N - 1)), max };
}

// Kruskal's algorithm on 12 towns: every pair could be joined, at a cost equal to the distance
const KRUSKAL = (() => {
  let a = 2718;
  const rnd = () => (a = (a * 16807) % 2147483647) / 2147483647;
  const P = Array.from({ length: 12 }, () => [0.4 + 9.2 * rnd(), 0.4 + 5.2 * rnd()]);
  const E = [];
  for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) E.push([Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]), i, j]);
  E.sort((x, y) => x[0] - y[0]);
  const parent = P.map((_, i) => i), find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  const steps = [];
  let used = 0;
  for (const [d, i, j] of E) {
    if (used === 11) break;
    const ok = find(i) !== find(j);
    if (ok) { parent[find(i)] = find(j); used++; }
    steps.push({ d, i, j, ok });
  }
  return { P, steps };
})();

// a maze of squares ('#' is a wall); breadth-first search from S, one ring of neighbours at a time
const BFS_MAZE = ['S..#.......#..', '.#.#.###.#.#..', '.#...#...#...#', '.####.#.####..', '......#....#..', '.##.###.##.#.#', '..#...#..#...G', '#...#...#..#..'];
const bfsRun = (() => {
  const H = BFS_MAZE.length, W = BFS_MAZE[0].length, dist = BFS_MAZE.map((r) => [...r].map(() => -1)), prev = {};
  let goal = null, q = [];
  BFS_MAZE.forEach((r, y) => [...r].forEach((ch, x) => { if (ch === 'S') { dist[y][x] = 0; q.push([x, y]); } if (ch === 'G') goal = [x, y]; }));
  while (q.length) {
    const nq = [];
    for (const [x, y] of q) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= W || ny >= H || BFS_MAZE[ny][nx] === '#' || dist[ny][nx] >= 0) continue;
      dist[ny][nx] = dist[y][x] + 1; prev[`${nx},${ny}`] = [x, y]; nq.push([nx, ny]);
    }
    q = nq;
  }
  const path = [goal];
  while (prev[`${path[0][0]},${path[0][1]}`]) path.unshift(prev[`${path[0][0]},${path[0][1]}`]);
  return { W, H, dist, goal, path, max: Math.max(...dist.flat()) };
})();
const bfsRing = (t) => Math.floor(Math.max(0, t - 0.6) / 0.45);

export default {
  id: 'graphs',
  subject: 'math',
  title: "Teoría de grafos",
  level: "Intermedio",
  cover: 'graphs',
  tagline: "Puentes, rutas, mapas, recorridos y pequeños mundos: las matemáticas de las conexiones.",
  description: r`Un "grafo" aquí significa puntos unidos por líneas. Desde los puentes de Königsberg de Euler hasta las rutas GPS, el color de mapas, las redes más baratas, el vendedor ambulante, los acertijos desenredados y la fórmula de Euler, descubra cómo esta sencilla idea modela las amistades, las redes de carreteras, Internet y más, y por qué vivimos en un mundo pequeño.`,
  chapters: [
    {
      title: "Caminos",
      summary: "Euler y los puentes.",
      lessons: [
        {
          id: 'konigsberg',
          title: "Los siete puentes",
          summary: "Donde comenzó la teoría de grafos",
          icon: 'layers',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Un paseo dominical",
              body: r`La ciudad de Königsberg tenía dos islas unidas a orillas del río y entre sí por siete puentes. Los lugareños se preguntaban: ¿existe un recorrido que cruce cada puente **exactamente una vez**?`,
              widget: KONIGSBERG,
              prompt: "¿Existe tal recorrido?",
              choices: [
                { t: "No: es imposible", ok: true },
                { t: "Sí, empezando en una isla.", why: "La gente lo intentó durante años sin éxito. En 1736, Leonhard Euler demostró que no existe tal recorrido, dondequiera que se empiece." },
                { t: "Sí, empezando por un banco.", why: "Euler demostró que ningún punto de partida funciona." },
              ],
              explain: r`En 1736, Leonhard Euler demostró que es imposible y, al hacerlo, fundó la **teoría de grafos**. Su idea clave: las formas y las distancias no importan, sólo **lo que se conecta con qué**.`,
            },
            {
              type: 'explain',
              title: "Puntos y líneas",
              body: r`Euler convirtió cada masa de tierra en un punto (un **vértice**) y cada puente en una línea (un **arista**). El **grado** de un vértice es el número de aristas que lo tocan.

Caminar a través de un vértice utiliza dos aristas: uno en, uno fuera. Así que cada vértice que pasas **through** necesita un incluso grado. Sólo el comienzo y el final de un recorrido puede tener un grado extraño.

::: key
Un recorrido que usa cada arista exactamente una vez (una **camino euleriano**) existe solo si el grafo está conectado y tiene **0 o 2** vértices de grado impar. Con 2, debe empezar en uno de ellos y terminar en el otro.
:::

En Königsberg, las cuatro masas de tierra tenían grado impar (5, 3, 3, 3). Desesperanzado.`,
            },
            {
              type: 'interactive',
              title: "Dibujar la casa",
              body: r`Un rompecabezas clásico: dibuja esta "casa" de un solo trazo continuo, sin levantar el bolígrafo ni repetir una línea. Toca los puntos en orden.`,
              widget: { kind: 'network', mode: 'trace', ...HOUSE, solution: [0, 1, 2, 0, 3, 2, 4, 3, 1] },
              hint: "Cuenta las líneas en cada punto. ¿Qué puntos tienen un número impar? Comience en uno de esos.",
              explain: r`Los puntos 1 y 2 (las esquinas inferiores) tienen grado 3, y los demás tienen incluso grado. Entonces el camino debe comenzar en una esquina inferior y terminar en la otra. Por ejemplo: 1 → 2 → 3 → 1 → 4 → 3 → 5 → 4 → 2.`,
            },
            {
              type: 'interactive',
              title: "De vuelta donde empezaste",
              body: r`Cada punto en este dibujo tiene grado 4. Dibuja cada línea exactamente una vez.`,
              widget: { kind: 'network', mode: 'trace', nodes: OCT_FLAT, edges: OCT_EDGES, solution: [0, 1, 2, 0, 4, 2, 3, 1, 5, 3, 4, 5, 0] },
              hint: "Cualquier punto de partida sirve. Evita cortar parte del dibujo a la que ya no puedas volver.",
              explain: r`Sin vértices impares, puedes empezar **en cualquier lugar** y siempre terminas donde empezaste. Un recorrido cerrado que usa cada arista una vez es un **circuito de Euler**. Por ejemplo: arriba → abajo izquierda → abajo derecha → arriba → derecha → abajo derecha → medio → abajo izquierda → izquierda → medio → derecha → izquierda → arriba.`,
            },
            {
              type: 'mcq',
              title: "El barrendero",
              prompt: "Un camión barredor debe recorrer cada calle de un distrito exactamente una vez y terminar en su depósito. ¿Qué debe ser cierto del mapa de calles?",
              choices: [
                { t: "Cada cruce tiene un número par de calles.", ok: true },
                { t: "Exactamente dos cruces tienen un número impar de calles.", why: "Eso da un camino de Euler, pero termina en un cruce diferente de donde comenzó." },
                { t: "El distrito no tiene callejones sin salida.", why: "Un callejón sin salida es un cruce de grado 1, lo cual es extraño, por lo que esa regla es parte de la respuesta, pero no la totalidad. Un cruce de grado 3 también rompe el circuito." },
                { t: "Nada: siempre es posible", why: "Cada vez que el camión pasa por un cruce utiliza dos calles, por lo que los cruces impares lo hacen imposible." },
              ],
              explain: r`Un recorrido cerrado necesita que **todos** los grado estén parejos. Cuando algunas son impares, el camión debe repetir algunas calles; Elegir las calles más baratas para repetir es el "problema del cartero chino", resuelto en 1962 y utilizado para planificar rutas de quitanieves y camiones de basura.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Arreglar Königsberg",
              widget: KONIGSBERG,
              prompt: "¿Cuál es el número más pequeño de puentes nuevos que haría posible que un recorrido cruzara cada puente exactamente una vez?",
              cols: 2,
              choices: [
                { t: '1', ok: true },
                { t: '2', why: "Un puente entre dos vértices impares los vuelve pares, dejando exactamente 2 vértices impares." },
                { t: '0', why: "Las 4 masas de tierra tienen grado impar. Los caminos de Euler necesitan 0 o 2." },
                { t: '4', why: "Cada nuevo puente cambia el grado de dos vértices a la vez." },
              ],
              explain: r`Un nuevo puente entre dos masas de tierra grado impares hace que ambas sean pares, dejando exactamente 2 vértices impares, por lo que aparece un camino de Euler. (Königsberg, ahora Kaliningrado, fue de hecho reconstruida con un conjunto diferente de puentes después de la Segunda Guerra Mundial).`,
            },
          ],
          recap: [
            "Un grafo es un conjunto de vértices (puntos) unidos por aristas (líneas). Sólo importan las conexiones.",
            "Una camino euleriano (cada arista exactamente una vez) necesita 0 o 2 vértices de grado impar.",
            "Comienza y termina en los vértices impares, si los hay.",
          ],
        },
        {
          id: 'handshake',
          title: "El lema del apretón de manos",
          summary: "Contando grados",
          icon: 'hand',
          steps: [
            {
              type: 'explain',
              title: "El lema del apretón de manos",
              body: r`::: key
La suma de todos los grados es igual al doble del número de aristas.
:::

En una fiesta, si todos cuentan sus apretones de manos y sumas los conteos, obtienes exactamente el doble de apretones de manos, porque ambas personas cuentan cada apretón de manos.

**Consecuencia:** el número de vértices de grado impar siempre es **par**. (El total es par, y los vértices pares-grado contribuyen en una cantidad par, por lo que los impares deben venir en pares).`,
            },
            {
              type: 'numeric',
              title: "Total grado",
              prompt: "Un grafo tiene 7 aristas. ¿Cuál es la suma de los grados de todos sus vértices?",
              answer: 14,
              wrong: [{ v: 7, why: "Cada arista tiene dos extremos y cada extremo suma 1 al grado de algún vértice." }],
              explain: r`Cada arista tiene 2 extremos y cada extremo suma 1 a un grado. Entonces el grado total es siempre $2 \times (\text{número de aristas}) = 14$.`,
            },
            {
              type: 'mcq',
              title: "¿Posible fiesta?",
              prompt: "¿Pueden 5 personas estrechar la mano cada una de exactamente 3 de las demás?",
              cols: 2,
              choices: [
                { t: 'No', ok: true },
                { t: "si", why: r`Los grados sumarían $5 \times 3 = 15$, lo cual es extraño. Pero las sumas grado siempre son pares.` },
              ],
              explain: r`$5 \times 3 = 15$ es impar, pero el suma de los grados debe ser $2 \times$ (número de aristas), que es par. Entonces es imposible sin probar un solo arreglo.`,
            },
            {
              type: 'numeric',
              title: "Todos se dan la mano",
              prompt: "Se reúnen diez personas y cada pareja se da la mano una vez. ¿Cuántos apretones de manos hay?",
              answer: 45,
              wrong: [{ v: 90, why: "Cada apretón de manos se ha contado dos veces, una vez por cada persona." }, { v: 100, why: "Nadie se da la mano y en cada apretón de manos participan dos personas." }],
              explain: r`Cada persona tiene grado 9, por lo que el suma de los grados es $10 \times 9 = 90$, y el número de aristas es la mitad: 45. En general, el **grafo** $K_n$ completo (cada par unido) tiene $\dfrac{n(n-1)}{2}$ aristas.`,
            },
            {
              type: 'mcq',
              title: "Mismo numero de amigos",
              body: r`En cualquier fiesta, cuenta cuántos amigos tiene cada invitado entre los demás invitados (la amistad va en ambos sentidos).`,
              prompt: "¿Dos invitados deben tener siempre la misma cuenta?",
              choices: [
                { t: "Sí, en todas las fiestas con al menos 2 invitados.", ok: true },
                { t: "No: con suficientes invitados, todos los recuentos pueden diferir", why: r`Con invitados $n$, los recuentos solo pueden ser $0, 1, \ldots, n-1$, y $0$ y $n-1$ no pueden ocurrir al mismo tiempo. Eso deja valores posibles de $n-1$ para invitados $n$.` },
                { t: "Sólo si alguien no tiene amigos allí.", why: "Sucede en todas las fiestas, independientemente de que alguien esté sin amigos o no." },
              ],
              explain: r`Con invitados $n$, cada conteo está entre $0$ y $n - 1$. Pero si alguien es amigo de todos ($n - 1$), nadie puede tener $0$, y viceversa. Por lo tanto, solo los valores $n - 1$ están disponibles para los invitados $n$ y, según el principio de casillero, dos deben compartir un valor. En términos de grafo: todo grafo con 2 o más vértices tiene dos vértices de grado igual.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Cuenta los impares",
              body: r`Un grafo aleatorio sobre 9 personas: cada línea es una amistad, cada número es un grado. Los vértices de grado impar aparecen en color coral. Prueba diferentes grafos y compare el grado total con el número de aristas.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.3, xmax: 1.3, ymin: -1.3, ymax: 1.3, grid: false, axes: false, maxWidth: 340,
                params: { seed: { min: 1, max: 40, step: 1, value: 7, label: "grafo aleatorio", color: 'violet', format: (v) => `#${v}` } },
                extra: ({ plot, p, s }) => { let a = p.seed * 7919; const u = () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }; const n = 9, deg = Array(n).fill(0), pos = (i) => [Math.cos(Math.PI / 2 + (2 * Math.PI * i) / n), Math.sin(Math.PI / 2 + (2 * Math.PI * i) / n)], out = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (u() < 0.3) { deg[i]++; deg[j]++; const [x1, y1] = pos(i), [x2, y2] = pos(j); out.push(s('line', { x1: plot.X(x1), y1: plot.Y(y1), x2: plot.X(x2), y2: plot.Y(y2), stroke: 'var(--ink-3)', 'stroke-width': 1.8 })); } for (let i = 0; i < n; i++) { const [x, y] = pos(i); out.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 15, class: deg[i] % 2 ? 'fl-coral' : 'fl-teal' }), s('text', { x: plot.X(x), y: plot.Y(y) + 5, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--card)', text: String(deg[i]) })); } return out; },
                readout: (p) => { let a = p.seed * 7919; const u = () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }; const n = 9, deg = Array(n).fill(0); let E = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (u() < 0.3) { deg[i]++; deg[j]++; E++; } const odd = deg.filter((d) => d % 2).length; return `total grado **${deg.reduce((x, y) => x + y, 0)}** = 2 × **${E}** aristas · vértices de grado impar: **${odd}**`; },
              },
              after: r`Cada arista suma 1 al grado de cada uno de sus dos extremos, por lo que el total grado es siempre el doble de aristas, un número par. Y dado que los grados pares suman un número par, los impares también deben sumarse: siempre hay un número **par** de vértices de grado impar.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Cuántas aristas?",
              prompt: "Un grafo tiene 6 vértices y cada vértice tiene grado 4. ¿Cuántas aristas tiene?",
              answer: 12,
              wrong: [{ v: 24, why: "Ese es el grado total. Cada arista cuenta dos veces, así que divídelo a la mitad." }, { v: 10, why: r`Total grado $= 6 \times 4 = 24$, por lo que hay $24 / 2$ aristas.` }],
              explain: r`Total grado $6 \times 4 = 24 = 2 \times \text{aristas}$, por lo que hay 12 aristas. (Un octaedro es un grafo exactamente como este).`,
            },
          ],
          recap: [
            "La suma de los grados = 2 × el número de aristas.",
            "Cada grafo tiene un número par de vértices de grado impar.",
            "Contar lo mismo de dos maneras es una poderosa técnica de prueba.",
          ],
        },
      ],
    },
    {
      title: "Rutas, Colores y Árboles",
      summary: "Grafos en el trabajo.",
      lessons: [
        {
          id: 'shortest',
          title: "Caminos más cortos",
          summary: "Cómo los mapas encuentran rutas",
          icon: 'target',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Encontrar la ruta",
              body: r`Los números en las carreteras son tiempos de viaje en minutos.`,
              widget: { kind: 'network', mode: 'view', ...ROAD },
              prompt: "¿Cuál es el tiempo de viaje más corto de A a E?",
              unit: "mín.",
              answer: 13,
              wrong: [
                { v: 15, why: r`Eso es A → B → D → E. ¿Existe una ruta más astuta? Ir de A a B pasando por C es más rápido que el camino directo.` },
                { v: 14, why: r`Eso es A → C → F → E. Intenta ir A → C → B → D → F → E.` },
              ],
              hint: "Trabaja hacia afuera desde A, anotando el tiempo más rápido conocido para llegar a cada punto.",
              explain: r`Tiempos más rápidos de A: C = 2, B = 3 (vía C, superando al directo 4), D = 8, F = 10 (vía D, superando a 11 vía C), E = 13 (vía F, superando a 14 vía D). La mejor ruta es A → C → B → D → F → E, con 5 caminos pero solo 13 minutos.`,
            },
            {
              type: 'explain',
              title: "El algoritmo de Dijkstra",
              body: r`El método que acaba de utilizar es el **algoritmo de Dijkstra** (1956):

1. Asigne al inicio una distancia de 0 y a cada dos puntos una distancia de ∞.
2. Elige el punto no visitado con la distancia más pequeña conocida y márquelo como visitado.
3. Actualizar sus vecinos: si al atravesarlo da una distancia menor, regístrelo.
4. Repita hasta llegar al destino.

Las aplicaciones de mapas ejecutan versiones (muy refinadas) de esto en grafos con millones de cruces y carreteras.`,
            },
            {
              type: 'numeric',
              title: "Menos caminos",
              body: r`A un ciclista no le importan los tiempos de viaje en el mismo mapa, sólo el número de caminos (cada camino significa otra colina).`,
              widget: { kind: 'network', mode: 'view', ...ROAD },
              prompt: "¿Cuál es el menor número de caminos en una ruta de A a E?",
              answer: 3,
              wrong: [{ v: 5, why: "Esa es la ruta más rápida, pero utiliza muchos caminos. Ignora los números y cuenta las carreteras." }, { v: 2, why: "Ningún punto está unido a A y E." }],
              explain: r`A → B → D → E o A → C → F → E ambos usan 3 caminos. Sin pesos, funciona un método más simple: etiquetar a los vecinos de A como "1", a sus nuevos vecinos como "2", y así sucesivamente, extendiéndose en anillos (**búsqueda primero en anchura**). Las redes sociales utilizan esto para encontrar "grados de separación".`,
            },
            { /*anim2:graphs*/
              type: 'explain',
              kicker: "Explora",
              title: "Una ola a través del laberinto",
              body: r`Búsqueda en amplitud en un laberinto, donde cada paso hacia una plaza vecina es un "camino". A partir de {coral:S}, etiquete cada cuadrado a 1 paso de distancia, luego cada cuadrado sin etiquetar junto a ellos, y así sucesivamente: las etiquetas se extienden como una onda. Cuando la onda llegue a {coral:G}, siga las etiquetas hacia abajo.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.2, xmax: 14.2, ymin: -0.2, ymax: 8.2, grid: false, axes: false, maxWidth: 620,
                animate: { param: 't', speed: 1, max: 0.6 + 0.45 * 24 + 4, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const B = bfsRun, ring = bfsRing(p.t), gd = B.dist[B.goal[1]][B.goal[0]], w = plot.X(1) - plot.X(0), els = [];
                  for (let y = 0; y < B.H; y++) for (let x = 0; x < B.W; x++) {
                    const X = plot.X(x), Y = plot.Y(B.H - y), ch = BFS_MAZE[y][x], d = B.dist[y][x];
                    if (ch === '#') { els.push(s('rect', { x: X, y: Y, width: w, height: w, class: 'fl-ink', opacity: 0.75 })); continue; }
                    const reached = d >= 0 && d <= ring;
                    els.push(s('rect', { x: X + 1, y: Y + 1, width: w - 2, height: w - 2, rx: 3, class: reached ? (d === ring ? 'fl-amber' : 'fl-teal') : 'fl-card', opacity: reached ? (d === ring ? 0.9 : 0.25 + 0.5 * (1 - d / B.max)) : 1, stroke: 'var(--line-2)' }));
                    if (reached || ch !== '.') els.push(s('text', { x: X + w / 2, y: Y + w / 2 + 4, 'text-anchor': 'middle', style: `font-size:max(calc(11px * var(--fs, 1)), var(--fmin, 0px));font-weight:700;fill:var(--${reached && d === ring ? 'night' : 'ink'})`, text: ch === '.' ? String(d) : ch }));
                  }
                  if (ring > gd) {
                    const n = Math.min(B.path.length, Math.floor((p.t - (0.6 + 0.45 * (gd + 1))) / 0.12) + 1);
                    els.push(s('path', { d: B.path.slice(-n).reverse().map(([x, y], i) => `${i ? 'L' : 'M'}${(plot.X(x) + w / 2).toFixed(1)} ${(plot.Y(B.H - y) + w / 2).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0.85 }));
                  }
                  return els;
                },
                readout: (p) => { const B = bfsRun, ring = bfsRing(p.t), gd = B.dist[B.goal[1]][B.goal[0]]; return ring < gd ? `anillo ${ring}: cada cuadrado ${ring} pasa de S` : `G alcanzado en los pasos ${gd} · rastrear hacia atrás a través de ${gd - 1}, ${gd - 2},… hasta S`; },
              },
              after: r`Cada cuadrado se etiqueta con su verdadera distancia a S, porque la onda llega a los cuadrados más cercanos antes que a los más lejanos. Regresando desde G, siempre hasta un cuadrado marcado con uno menos, se traza la ruta más corta. Esto es lo que hace el algoritmo de Dijkstra cuando todas las carreteras tienen la misma longitud; También es así como funciona una herramienta de relleno, un personaje de juego que encuentra su camino o una búsqueda de "grados de separación".`,
            },
            {
              type: 'numeric',
              title: "Atasco de tráfico",
              body: r`Volver al mismo mapa. Un accidente en la carretera entre D y F eleva su tiempo de viaje de 2 a 10 minutos. Todos los demás caminos no cambian.`,
              widget: { kind: 'network', mode: 'view', ...ROAD },
              prompt: "¿Cuál es el tiempo más rápido de A a E ahora?",
              unit: "mín.",
              answer: 14,
              wrong: [{ v: 13, why: "La antigua mejor ruta utilizaba la carretera de D a F, que ahora tarda 10 minutos." }, { v: 15, why: "A → B → D → E es 15, pero ir a B a través de C ahorra un minuto." }, { v: 21, why: "Eso todavía usa el camino congestionado. Encuentra una manera de evitarlo." }],
              explain: r`Dos rutas empatan a los 14 minutos: A → C → B → D → E $(2+1+5+6)$ y A → C → F → E $(2+9+3)$. Las actualizaciones de tráfico en vivo simplemente cambian los pesos y vuelven a ejecutar la búsqueda, razón por la cual su aplicación de mapas lo redirige repentinamente.`,
            },
            {
              type: 'numeric',
              title: "Contando rutas más cortas",
              body: r`En una ciudad diseñada como una cuadrícula de bloques de 3 × 3, recorrido desde la esquina inferior izquierda hasta la esquina superior derecha, siempre en dirección este o norte.`,
              widget: {
                kind: 'figure', w: 600, h: 260, label: "Una cuadrícula de 3 por 3 manzanas de la ciudad.",
                draw: ({ s }) => [
                  ...[0, 1, 2, 3].flatMap((k) => [
                    s('line', { x1: 200 + 60 * k, y1: 30, x2: 200 + 60 * k, y2: 210, stroke: 'var(--ink-3)', 'stroke-width': 3 }),
                    s('line', { x1: 200, y1: 30 + 60 * k, x2: 380, y2: 30 + 60 * k, stroke: 'var(--ink-3)', 'stroke-width': 3 }),
                  ]),
                  s('polyline', { points: '200,210 260,210 260,150 320,150 320,90 380,90 380,30', fill: 'none', stroke: 'var(--coral)', 'stroke-width': 5, 'stroke-linejoin': 'round' }),
                  s('circle', { cx: 200, cy: 210, r: 9, class: 'fl-teal' }), s('circle', { cx: 380, cy: 30, r: 9, class: 'fl-coral' }),
                  s('text', { x: 186, y: 240, class: 'lbl', text: "empezar" }), s('text', { x: 392, y: 34, class: 'lbl', text: "terminar" }),
                ],
              },
              prompt: "¿Cuántas rutas más cortas diferentes hay? (Se muestra uno.)",
              answer: 20,
              wrong: [{ v: 6, why: "Cada ruta tiene 6 cuadras de largo: 3 al este y 3 al norte. ¿En cuántos pedidos puedes ordenarlos?" }, { v: 9, why: "Cuenta los órdenes de 3 E y 3 N, como ENENEN o EEENNN." }, { v: 720, why: r`Eso es $6!$, pero las tres E son idénticas, al igual que las tres N. Dividir por $3! \times 3!$.` }],
              hint: "Cada ruta más corta es una cadena de 3 E y 3 N. O escribe en cada esquina el número de caminos para llegar: es la suma de los números del sur y del oeste.",
              explain: r`Una ruta más corta elige cuáles 3 de sus 6 cuadras van hacia el este: $\binom{6}{3} = 20$. Escribir el número de rutas en cada esquina (cada una es la suma de las esquinas hacia el sur y hacia el oeste) reconstruye el triángulo de Pascal. La mayoría de los grafos tienen muchos caminos más cortos vinculados y las aplicaciones de mapas eligen entre ellos utilizando otras preferencias.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Falla codiciosa",
              widget: { kind: 'network', mode: 'view', ...ROAD },
              prompt: "Un conductor “codicioso” siempre toma el camino más corto saliendo de su cruce actual (sin retroceder). ¿Está garantizado que encontrará la ruta más rápida a su destino?",
              choices: [
                { t: "No: las mejores opciones a nivel local pueden conducir a una ruta general peor", ok: true },
                { t: "si, siempre", why: "Las decisiones codiciosas sólo miran un paso por delante. Imagínese una carretera de 1 minuto desde A que conduce solo a una carretera de 100 minutos hacia E, al lado de una carretera de 5 minutos recta de A a E." },
                { t: "Sí, siempre que cada tiempo en carretera sea positivo.", why: "Lo que necesita el algoritmo de Dijkstra son tiempos positivos, pero el conductor codicioso aún puede verse atraído por una primera carretera barata que conduce a algún lugar lento." },
              ],
              explain: r`En el mapa de arriba, la avaricia funciona (A → C → B → D → F → E). Pero imaginemos una carretera de 1 minuto desde A que sólo conduce a una carretera de 100 minutos hasta E, mientras que una carretera de 5 minutos va directamente de A a E: el codicioso muerde el anzuelo. El algoritmo de Dijkstra evita esto al realizar un seguimiento de la distancia total más conocida hasta cada punto, no sólo la siguiente carretera.`,
            },
          ],
          recap: [
            "Carreteras, redes y costos del modelo grafos ponderados.",
            "El algoritmo de Dijkstra encuentra los caminos más cortos estableciendo primero el punto más cercano.",
            "Las decisiones codiciosas pueden fracasar. Lleve un registro de las distancias totales.",
          ],
        },
        {
          id: 'coloring',
          title: "Colorear",
          summary: "Mapas y horarios",
          icon: 'sparkle',
          steps: [
            {
              type: 'interactive',
              kicker: "Para empezar",
              title: "Colorea el pentágono",
              body: r`Colorea los puntos de forma que ninguna línea una dos puntos del mismo color, utilizando la menor cantidad de colores posible. Toca un punto para cambiar su color.`,
              widget: { kind: 'network', mode: 'color', ...C5, k: 3, maxColors: 3, solution: [1, 2, 1, 2, 3] },
              explain: r`Dos colores no son suficientes: dar vueltas en un ciclo **extraño**, alternar dos colores siempre choca cuando regresas al principio. Tres colores funcionan.`,
            },
            {
              type: 'interactive',
              title: "Agregar un centro",
              body: r`Ahora hay un punto central unido a los otros cinco. Coloréalo adecuadamente usando la menor cantidad de colores que puedas.`,
              widget: { kind: 'network', mode: 'color', ...W5, k: 4, maxColors: 4, solution: [1, 2, 1, 2, 3, 4] },
              explain: r`La llanta (un ciclo impar) necesita 3 colores y el cubo los toca a todos, por lo que necesita un cuarto. Esta "rueda" grafo necesita exactamente 4 colores.`,
            },
            {
              type: 'explain',
              title: "El teorema de los cuatro colores.",
              body: r`Colorea un mapa para que los países vecinos tengan colores diferentes. Convierte cada país en un vértice, con un arista entre vecinos, y es un problema de coloración grafo.

El **teorema de los cuatro colores** dice que cada mapa plano se puede colorear con un máximo de 4 colores. Fue conjeturada en 1852 y finalmente demostrada en 1976 por Kenneth Appel y Wolfgang Haken. Fue el primer teorema importante cuya demostración recurrió a un ordenador, que comprobó casi 2.000 casos especiales.`,
            },
            {
              type: 'interactive',
              title: "¿Dos colores?",
              body: r`Este es un cubo aplanado. ¿Puedes colorearlo con solo **dos** colores?`,
              widget: { kind: 'network', mode: 'color', ...CUBE, nodes: CUBE.nodes.map(([x, y]) => [x, y, '']), k: 2, maxColors: 2, solution: [1, 2, 1, 2, 2, 1, 2, 1] },
              hint: "Colorea una esquina, luego dale a todos sus vecinos el otro color y continúa.",
              explain: r`Funciona: cada ciclo en un cubo tiene una longitud uniforme (4, 6 u 8), por lo que la alternancia de colores nunca choca. Los grafos que pueden ser de 2 colores se denominan **bipartitos**: los vértices se dividen en dos grupos y cada arista va entre los grupos.

::: key
Un grafo se puede colorear con 2 colores exactamente cuando **no tiene ciclo impar**.
:::`,
            },
            {
              type: 'interactive',
              title: "El grafo de Petersen",
              body: r`Este famoso grafo aparece como un contraejemplo en toda la teoría de grafos. ¿Cuántos colores necesita?`,
              widget: { kind: 'network', mode: 'color', ...PETERSEN, k: 3, maxColors: 3, solution: [1, 2, 1, 2, 3, 2, 1, 3, 3, 2] },
              hint: "El anillo exterior es de 5 ciclos, por lo que 2 colores no pueden funcionar. Prueba 3, coloreando primero el anillo exterior y luego cada punto interior para evitar sus tres vecinos.",
              explain: r`El pentágono exterior es un ciclo impar, por lo que se necesitan al menos 3 colores y 3 son suficientes. Colorear a mano se vuelve difícil rápidamente: decidir si un grafo general puede tener 3 colores es NP-completo, de la misma familia que el problema del vendedor ambulante. (Un Sudoku es también un rompecabezas para colorear: 81 celdas, 9 colores y aristas entre celdas de la misma fila, columna o cuadro).`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Calendario de exámenes",
              body: r`Cinco exámenes: Matemáticas, Física, Química, Biología, Arte. Algunos estudiantes realizan ambos exámenes en cada uno de estos pares, por lo que esos pares no pueden ser al mismo tiempo: Matemáticas-Física, Matemáticas-Química, Física-Química, Química-Biología, Biología-Arte.`,
              prompt: "¿Cuál es el número mínimo de franjas horarias necesarias?",
              answer: 3,
              wrong: [{ v: 2, why: "Matemáticas, Física y Química chocan entre sí (un triángulo), por lo que necesitan 3 espacios diferentes." }, { v: 5, why: "Los exámenes que no entren en conflicto pueden compartir un espacio. Intenta colorear el choque grafo." }],
              explain: r`Haga de cada examen un vértice, con un arista para cada choque. Matemáticas, Física y Química forman un triángulo, por lo que se necesitan al menos 3 espacios. Tres son suficientes: {Matemáticas, Biología}, {Física, Arte}, {Química}. Problemas de programación como este son colores grafo disfrazados.`,
            },
          ],
          recap: [
            "Coloración grafo: los vértices adyacentes obtienen colores diferentes.",
            "Los ciclos impares necesitan 3 colores. Todo mapa plano necesita como máximo 4 (el teorema de los cuatro colores).",
            "Los horarios y las asignaciones de frecuencias son problemas colorantes.",
          ],
        },
        {
          id: 'trees',
          title: "Árboles",
          summary: "Conectado, sin bucles",
          icon: 'layers',
          steps: [
            {
              type: 'numeric',
              kicker: "Para empezar",
              title: "Conecta los pueblos",
              prompt: "Debes conectar 8 pueblos con carreteras para que cada pueblo pueda llegar entre sí, utilizando la menor cantidad de carreteras posible. ¿Cuántos caminos necesitas?",
              answer: 7,
              wrong: [{ v: 8, why: "Con 8 caminos siempre hay un bucle y un camino podría eliminarse." }, { v: 28, why: "Eso conecta cada par directamente. Sólo necesitas que cada ciudad sea accesible." }],
              hint: "Comience con una sola ciudad. Cada nueva carretera podrá incorporar como máximo una ciudad más a la red. ¿Cuántos caminos hasta que se unan los 8?",
              explain: r`7 caminos. Cada nueva carretera puede unir como máximo una nueva ciudad a la red, por lo que necesitas al menos 7, y 7 es suficiente.`,
            },
            {
              type: 'explain',
              title: "Árboles",
              body: r`Un **árbol** es un grafo conectado sin ciclos (bucles). Cada árbol con vértices $n$ tiene exactamente $n - 1$ aristas.

- Quita cualquier arista de un árbol y cae en dos pedazos.
- Añade cualquier arista y creará exactamente un ciclo.

Los árboles genealógicos, las carpetas de archivos y la ramificación de un sistema fluvial son todos árboles.`,
            },
            {
              type: 'mcq',
              title: "¿Es un árbol?",
              prompt: "Un grafo conectado tiene 10 vértices y 10 aristas. ¿Es un árbol?",
              cols: 2,
              choices: [
                { t: "No: debe contener un ciclo.", ok: true },
                { t: "si", why: "Un árbol con 10 vértices tiene exactamente 9 aristas. Un arista más crea un ciclo." },
              ],
              explain: r`Un grafo conectado con vértices $n$ y $n$ aristas tiene exactamente un arista más que un árbol, por lo que contiene exactamente un ciclo.`,
            },
            {
              type: 'interactive',
              title: "La red más barata",
              body: r`Las cifras son los costes (en millones) de tender cables de fibra óptica entre ciudades. Elige cables para que cada pueblo esté conectado entre sí, lo más barato posible. Toca una línea para elegirla y toque nuevamente para eliminarla.`,
              widget: { kind: 'network', mode: 'pick', ...TOWNS, maxWeight: 23, solution: [10, 8, 1, 3, 5, 4] },
              hint: "Toma el cable más barato, luego el siguiente más barato, omitiendo cualquier cable que cierre un bucle.",
              explain: r`La red más barata cuesta 23: cables 1 (G–F), 2 (G–C), 3 (B–C), 4 (D–E), 5 (F–A), omitiendo 6 y 7 porque cada uno cerraría un bucle, luego 8 (E–F) para traer D y E. Utiliza 6 cables para 7 ciudades, como debe hacerlo cada árbol.`,
            },
            {
              type: 'explain',
              title: "El algoritmo de Kruskal.",
              body: r`La red conectada más barata es un **árbol de expansión mínima**. Probablemente usaste **el algoritmo de Kruskal** (1956):

1. Ordena la aristas del más barato al más caro.
2. Revíselos en orden. Añade un arista a menos que cree un bucle.
3. Deténgase cuando tenga $n - 1$ aristas.

A diferencia del conductor codicioso de la lección del camino más corto, la codicia es **probablemente óptima** aquí: la arista más barato que sale de cualquier grupo de ciudades conectadas siempre pertenece a alguna red más barata. Los árboles de expansión se utilizan para diseñar redes eléctricas, tuberías y redes informáticas, e incluso para detener los paquetes de datos que circulan eternamente en las redes de oficinas.`,
            },
            { /*anim:graphs*/
              type: 'explain',
              kicker: "Explora",
              title: "Kruskal en el trabajo",
              body: r`Doce pueblos y una carretera podría unir dos cualesquiera (coste = longitud). El algoritmo de Kruskal prueba los caminos posibles del más corto al más largo: {teal:built} si une dos grupos separados, {coral:rejected} si cerraría un bucle.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 10, ymin: 0, ymax: 6, grid: false, axes: false, maxWidth: 560,
                animate: { param: 't', speed: 1.4, max: KRUSKAL.steps.length + 4, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const { P, steps } = KRUSKAL, n = Math.min(steps.length, Math.floor(p.t)), els = [];
                  steps.slice(0, n).forEach((st, k) => {
                    const [x1, y1] = P[st.i], [x2, y2] = P[st.j], last = k === n - 1;
                    if (st.ok) els.push(s('line', { x1: plot.X(x1), y1: plot.Y(y1), x2: plot.X(x2), y2: plot.Y(y2), stroke: 'var(--teal)', 'stroke-width': 5, 'stroke-linecap': 'round' }));
                    else if (last) els.push(s('line', { x1: plot.X(x1), y1: plot.Y(y1), x2: plot.X(x2), y2: plot.Y(y2), stroke: 'var(--coral)', 'stroke-width': 3, 'stroke-dasharray': '6 5' }));
                  });
                  P.forEach(([x, y]) => els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 8, class: 'fl-ink', stroke: 'var(--card)', 'stroke-width': 2 })));
                  return els;
                },
                readout: (p) => {
                  const { steps } = KRUSKAL, n = Math.min(steps.length, Math.floor(p.t)), built = steps.slice(0, n).filter((s) => s.ok);
                  const last = steps[n - 1];
                  return `caminos probados: ${n} · construido: ${built.length} de 11 · longitud total ${built.reduce((a, s) => a + s.d, 0).toFixed(1)}${last ? (last.ok ? '' : " · {coral:ese cerraría un bucle}") : ''}`;
                },
              },
              after: r`Ser codicioso, tomar siempre la carretera más barata que no cierre un círculo, da como resultado la red más barata en general. Esto es inusual: las decisiones codiciosas fracasan en muchos problemas (como el vendedor ambulante). Funciona aquí porque siempre que una carretera es la forma más barata de unir dos grupos, alguna red más barata debe utilizarla. Después de 11 caminos, los 12 pueblos están conectados: un árbol con $n - 1$ aristas.`,
            },
            {
              type: 'numeric',
              title: "¿Cuántos árboles?",
              body: r`Cuatro ciudades, A, B, C y D, deben estar conectadas por 3 caminos formando un árbol. Una posibilidad es una línea recta A – B – C – D; otro es una estrella en cada encuentro de caminos en A.`,
              prompt: "¿Cuántos árboles diferentes conectan los cuatro pueblos?",
              answer: 16,
              wrong: [{ v: 2, why: "Sólo hay 2 *formas* (una línea y una estrella), pero cada forma se puede etiquetar de varias maneras." }, { v: 20, why: r`Esa es la cantidad de formas de elegir 3 de los 6 caminos posibles, pero 4 de esas opciones forman un triángulo y dejan fuera un pueblo.` }, { v: 12, why: "Las 12 líneas están bien, pero no te olvides de las 4 estrellas, una centrada en cada localidad." }],
              hint: "Cuenta las líneas (los caminos que atraviesan los cuatro) y las estrellas (un centro unido a los otros tres) por separado.",
              explain: r`Líneas: ordenamientos $4!/2 = 12$ (las reversiones son las mismas). Estrellas: 4 opciones de centro. Total 16. **La fórmula de Cayley** dice que hay árboles $n^{n-2}$ en vértices etiquetados $n$ y $4^2 = 16$. Con 10 ciudades ya hay árboles posibles $10^8$, por eso es importante el atajo de Kruskal.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Torneo eliminatorio",
              prompt: "Un torneo de tenis eliminatorio comienza con 64 jugadores. ¿Cuántos partidos se juegan en total?",
              answer: 63,
              wrong: [{ v: 32, why: "Esa es sólo la primera ronda. Cuenta cada ronda o piensa en cuántos jugadores deben ser eliminados." }, { v: 64, why: "Cada partido elimina a un jugador y todos los jugadores menos uno son eliminados." }],
              explain: r`Cada partido elimina exactamente a un jugador, y se deben eliminar 63 jugadores para dejar un campeón. Entonces hay 63 partidos, no es necesario contar ronda por ronda. (El soporte en sí es un árbol).`,
            },
          ],
          recap: [
            "Un árbol está conectado sin ciclos. Con n vértices tiene n − 1 aristas.",
            "Quitar un arista de un árbol lo desconecta. Agregar uno crea un ciclo.",
            "Una red mínima que conecta n puntos siempre tiene n − 1 enlaces.",
          ],
        },
      ],
    },
    {
      title: "Tours, Aviones y Redes",
      summary: "Hamilton, la fórmula de Euler y los mundos pequeños.",
      lessons: [
        {
          id: 'hamilton',
          title: "Ciclos hamiltonianos",
          summary: "Visita cada punto una vez",
          icon: 'star',
          steps: [
            {
              type: 'interactive',
              kicker: "Para empezar",
              title: "El juego icosiano",
              body: r`En 1857 el matemático William Rowan Hamilton vendió un rompecabezas basado en las 20 esquinas de un dodecaedro, así aplanado. Encuentra un viaje de ida y vuelta a lo largo de las líneas que visite **cada punto exactamente una vez** y regrese al inicio. Toca los puntos en orden.`,
              widget: { kind: 'network', mode: 'tour', ...DODECA, solution: [0, 1, 2, 3, 4, 13, 12, 11, 10, 9, 8, 7, 6, 15, 16, 17, 18, 19, 14, 5, 0] },
              hint: "Intenta recorrer la mayor parte del recorrido alrededor del pentágono exterior y luego girar en espiral hacia adentro a través del anillo central y el pentágono interior.",
              explain: r`Una solución rodea el pentágono exterior, cae en el anillo central, rodea la mayor parte, da una vuelta al pentágono interior y vuelve a subir al inicio. Un viaje de ida y vuelta a través de cada vértice exactamente una vez se llama **ciclo hamiltoniano**. (El rompecabezas se vendió mal: a la gente le resultó demasiado fácil un dodecaedro sólido).`,
            },
            {
              type: 'explain',
              title: "Euler contra Hamilton",
              body: r`Los dos acertijos suenan parecidos pero se comportan de manera muy diferente:

- **Euler**: utilice cada **arista** exactamente una vez. Hay una prueba rápida: cuente los vértices de grado impar.
- **Hamilton**: visita cada **vértice** exactamente una vez. Nadie conoce una prueba rápida.

::: key
Decidir si un grafo tiene un ciclo hamiltoniano es **NP-completo**: un método rápido proporcionaría métodos rápidos para miles de otros problemas difíciles (consulte el curso Algoritmos).
:::

El famoso **problema del vendedor ambulante** solicita el ciclo hamiltoniano *más corto* cuando la aristas tiene longitudes.`,
            },
            {
              type: 'mcq',
              title: "Una cuadrícula de 3 × 3",
              widget: { kind: 'network', mode: 'view', ...GRID3 },
              prompt: "¿Existe un viaje de ida y vuelta que visite los 9 puntos exactamente una vez?",
              choices: [
                { t: 'No', ok: true },
                { t: "si", why: "Colorea los puntos como un tablero de ajedrez: 5 de un color y 4 de otro. Cada paso cambia de color, por lo que un viaje de ida y vuelta debe utilizar números iguales de cada uno." },
              ],
              explain: r`Colorea los puntos como un tablero de ajedrez: las esquinas y el centro son oscuros (5 puntos) y los puntos medios dla arista son claros (4 puntos). Cada línea une un punto oscuro con uno claro, por lo que un recorrido de ida y vuelta alterna colores y debe contener la misma cantidad de cada uno. Con 5 y 4 es imposible. Argumentos de paridad como este a veces pueden descartar rápidamente un ciclo hamiltoniano; En general, nada tan simple funciona.`,
            },
            {
              type: 'interactive',
              title: "Un dígito a la vez",
              body: r`Este es nuevamente un cubo, con cada esquina etiquetada con un código binario de 3 dígitos. Las esquinas vecinas difieren exactamente en **un** dígito. Encuentra un viaje de ida y vuelta a través de los 8 códigos.`,
              widget: { kind: 'network', mode: 'tour', ...CUBE, solution: [0, 1, 2, 3, 7, 6, 5, 4, 0] },
              hint: "Primero rodea el cuadrado exterior, luego cruza al cuadrado interior y da la vuelta en la otra dirección.",
              explain: r`Por ejemplo, 000 → 001 → 011 → 010 → 110 → 111 → 101 → 100 → volver a 000. Una lista de todos los códigos en los que los códigos consecutivos difieren en un dígito es un **código Gray**. Los codificadores rotatorios (en controles de volumen y articulaciones de robots) usan uno, por lo que un sensor atrapado a mitad de camino entre dos posiciones nunca puede equivocarse en más de un paso.`,
            },
            {
              type: 'interactive',
              title: "Ronda de entrega",
              body: r`Una camioneta sale de casa (H), debe visitar de A a F y regresar a H. Los números son tiempos de viaje en minutos. Encuentra una ronda que demore **59 minutos o menos**.`,
              widget: { kind: 'network', mode: 'tour', ...ROUND, maxLength: 59, solution: [0, 1, 3, 4, 6, 5, 2, 0] },
              hint: "El camino de 15 minutos de A a D es caro. ¿Puedes evitarlo?",
              explain: r`La mejor ronda es H → A → C → D → F → E → B → H: $10 + 8 + 8 + 6 + 9 + 11 + 7 = 59$ minutos. Con 7 paradas puedes comprobar cada ronda a mano, pero el número de rondas crece factorialmente, por lo que las empresas de reparto reales utilizan aproximaciones inteligentes.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Vecino más cercano",
              body: r`Una regla simple para planificar una ronda: desde donde estés, conduce hasta la parada **más cercana** que aún no hayas visitado. Cuando termine todas las paradas, conduzca a casa.`,
              widget: { kind: 'network', mode: 'view', ...ROUND },
              prompt: "A partir de H en este mapa (la ronda de entrega anterior), ¿cuánto dura la ronda que produce esta regla?",
              unit: "mín.",
              answer: 63,
              wrong: [{ v: 59, why: "Esa es la mejor ronda. Siga exactamente la regla: desde H la parada más cercana es B (7), no A (10)." }, { v: 48, why: "No olvides el viaje a casa al final." }],
              hint: "Desde H: el más cercano es B (7). De B: compare C (9) y E (11). Continúe, sin volver nunca a una parada.",
              explain: r`H → B (7) → C (9) → E (7) → F (9) → D (6) → A (15) → H (10) $= 63$ minutos, 4 minutos peores que los mejores. Las primeras decisiones codiciosas dejaron sólo el lento camino de 15 minutos para el final. Los planificadores de rutas prácticos comienzan con una regla rápida como esta y luego mejoran el recorrido, por ejemplo invirtiendo una sección siempre que eso la haga más corta ("2-opt").`,
            },
          ],
          recap: [
            "Un ciclo hamiltoniano visita cada vértice exactamente una vez y regresa al inicio.",
            "A diferencia de los caminos de Euler, no se conoce ninguna prueba rápida: el problema es NP-completo.",
            "La paridad (coloración del tablero de ajedrez) a veces puede demostrar que no existe ningún ciclo.",
            "Las reglas rápidas como el vecino más cercano ofrecen buenos recorridos, pero no siempre los mejores.",
          ],
        },
        {
          id: 'planar',
          title: "Grafos planos",
          summary: "Dibujo sin cruces",
          icon: 'pencil',
          steps: [
            {
              type: 'interactive',
              kicker: "Para empezar",
              title: "Desenredar",
              body: r`Arrastra los puntos para que no se crucen dos líneas. (Las líneas permanecen rectas y siguen los puntos).`,
              widget: { kind: 'network', mode: 'drag', nodes: [[100, 45, ''], [212, 217, ''], [483, 78, ''], [103, 272, ''], [255, 145, ''], [463, 199, '']], edges: OCT_EDGES, solution: OCT_FLAT.map(([x, y]) => [x, y]) },
              hint: "Encuentra un triángulo de tres puntas unidas entre sí y extiéndelo. Luego coloca los otros tres dentro de él.",
              explain: r`Se desenreda formando un triángulo grande con un triángulo más pequeño invertido en su interior. Un grafo que se puede dibujar sin cruces se llama **plano**. Éste es el octaedro, aplanado.`,
            },
            {
              type: 'explain',
              title: "Caras y fórmula de Euler",
              body: r`Un dibujo plano corta la página en regiones llamadas **caras**. La región ilimitada fuera del dibujo también cuenta como una cara.

::: key
Para cualquier dibujo plano conectado,
$$V - E + F = 2$$
donde $V$ es el número de vértices, $E$ la aristas y $F$ las caras.
:::

¿Por qué? Partir de un único vértice: $1 - 0 + 1 = 2$. Agregar un arista a un nuevo vértice agrega un $V$ y un $E$. Agregar un arista entre los vértices existentes agrega un $E$ y divide una cara, agregando un $F$. De cualquier manera, $V - E + F$ nunca cambia.`,
            },
            {
              type: 'numeric',
              title: "Cuenta las caras",
              prompt: "El grafo que desenredaste tiene 6 vértices y 12 aristas. ¿Cuántas caras tiene su dibujo desenredado, contando el exterior?",
              answer: 8,
              wrong: [{ v: 7, why: "No te olvides de la cara exterior." }, { v: 6, why: r`Utiliza $V - E + F = 2$ con $V = 6$, $E = 12$.` }],
              explain: r`$6 - 12 + F = 2$ da $F = 8$: los 7 triángulos dentro del triángulo grande, más el exterior (en sí mismo un triángulo). Un octaedro tiene exactamente 8 caras triangulares. Al aplanar un sólido como este se mantienen $V$, $E$ y $F$, razón por la cual la fórmula de Euler también es válida para todo poliedro convexo.`,
            },
            {
              type: 'interactive',
              title: "Un enredo más grande",
              body: r`Nueve puntos y dieciséis líneas. Desenredarlos.`,
              widget: { kind: 'network', mode: 'drag', nodes: [[169, 58, ''], [85, 52, ''], [267, 171, ''], [482, 101, ''], [124, 294, ''], [311, 67, ''], [83, 129, ''], [397, 266, ''], [247, 280, '']], edges: [[0, 1], [1, 2], [3, 4], [4, 5], [6, 7], [7, 8], [0, 3], [3, 6], [1, 4], [4, 7], [2, 5], [5, 8], [1, 3], [1, 5], [3, 7], [5, 7]], solution: Array.from({ length: 9 }, (_, i) => [150 + 150 * (i % 3), 60 + 110 * Math.floor(i / 3)]) },
              hint: "Un punto está unido a otros cuatro que forman un anillo a su alrededor. Pon ese punto en el medio.",
              explain: r`Es una cuadrícula de 3 × 3 con un diamante alrededor del punto central: 4 triángulos de esquina, 4 triángulos internos y el exterior, entonces $F = 9$ y, de hecho, $9 - 16 + 9 = 2$.`,
            },
            {
              type: 'explain',
              title: "Cada arista tiene dos lados",
              body: r`Aquí tienes un truco de conteo que necesitarás. Rodea cada cara y cuenta la aristas a lo largo de su borde, luego suma los recuentos de todas las caras.

Cada arista separa dos caras, una a cada lado, por lo que **cada arista se cuenta dos veces**:
$$\text{(suma de los números de lados de las caras)} = 2E$$

Compruébalo en un cubo dibujado plano: 6 caras con 4 aristas cada una dan $6 \times 4 = 24$, y el cubo tiene 12 aristas: $2 \times 12 = 24$. ✓

Si cada cara tiene **al menos 3** aristas en su borde (verdadero siempre que no haya aristas duplicados), la suma es al menos $3F$. entonces
$$3F \le 2E$$
Si no hay ningún triángulo, cada cara tiene al menos 4 aristas y $4F \le 2E$.`,
            },
            {
              type: 'mcq',
              title: "Tres utilidades",
              widget: { kind: 'network', mode: 'view', ...K33, caption: "Casas A, B, C; gas (G), agua (W) y electricidad (E)" },
              body: r`Un rompecabezas clásico: conecta cada una de las tres casas a cada uno de los tres servicios públicos, sin que se crucen tuberías ni cables (en terreno plano, sin pasar debajo de una casa).`,
              prompt: "¿Se puede hacer?",
              cols: 2,
              choices: [
                { t: 'No', ok: true },
                { t: "si", why: "La fórmula de Euler lo descarta: ver la explicación." },
              ],
              explain: r`Es imposible. Supongamos que se pudiera dibujar: $V = 6$, $E = 9$, entonces $F = 2 - 6 + 9 = 5$. Cada tubería une una casa a un servicio público, por lo que no hay triángulos y cada cara está delimitada por al menos 4 aristas. Cada arista bordea 2 caras, por lo que $4F \le 2E = 18$, da $F \le 4$. ¡Contradicción! Este grafo se llama $K_{3,3}$. Kuratowski demostró en 1930 que un grafo es plano **a menos** que contenga $K_{3,3}$ o el grafo $K_5$ completo escondido en su interior.`,
            },
            {
              type: 'explain',
              title: "Un límite en aristas",
              body: r`Junte los dos hechos para ver cuántas aristas puede contener un grafo plano. Toma **5 vértices**:

1. La fórmula de Euler da las caras: $F = 2 - V + E = 2 - 5 + E = E - 3$.
2. El truco de conteo dice $3F \le 2E$, entonces $3(E - 3) \le 2E$.
3. Multiplica: $3E - 9 \le 2E$. Toma $2E$ desde ambos lados: $E \le 9$.

Entonces, un grafo plano con 5 vértices tiene **como máximo 9 aristas**. El grafo $K_5$ completo, con cada par de sus 5 vértices unidos, tiene 10 aristas, por lo que nunca se puede dibujar sin un cruce.`,
            },
            {
              type: 'numeric',
              title: "¿Cuántas líneas caben?",
              body: r`En un dibujo plano (con al menos 3 vértices y sin aristas repetido), cada cara está delimitada por al menos 3 aristas.`,
              prompt: "¿Cuál es el mayor número de aristas que puede tener un grafo plano con 10 vértices?",
              answer: 24,
              wrong: [{ v: 45, why: "Son todos los pares unidos, que no se pueden dibujar planos. Utilice 3F ≤ 2E junto con la fórmula de Euler." }, { v: 27, why: r`Combine $3F \le 2E$ con $F = 2 - V + E$ para obtener $E \le 3V - 6$.` }],
              hint: r`Repita el ejemplo de 5 vértices con $V = 10$: Euler da $F = 2 - 10 + E = E - 8$. Luego resuelve $3(E - 8) \le 2E$.`,
              explain: r`De $3F \le 2E$ y $F = 2 - V + E$: $3(2 - V + E) \le 2E$, entonces $E \le 3V - 6 = 24$. Esto también demuestra que $K_5$ no es plano: tiene $V = 5$ y $E = 10$, pero $3 \times 5 - 6 = 9$.`,
            },
            {
              type: 'explain',
              title: "Contando una bola de parches",
              body: r`La fórmula de Euler también funciona para una bola cerrada hecha de parches: los parches son las caras. Aquí se explica cómo contarlo todo, usando una bola de **cuadrados** $S$ y **hexágonos** $H$, con tres parches reunidos en cada esquina.

- **Caras:** $F = S + H$.
- **aristas:** los parches tienen $4S + 6H$ aristas en total, pero cada arista es compartido por 2 parches: $E = \frac{4S + 6H}{2}$.
- **Esquinas:** los parches tienen esquinas $4S + 6H$ en total, pero cada esquina es compartida por 3 parches: $V = \frac{4S + 6H}{3}$.

Ponlos en $V - E + F = 2$ y multiplica todo por 6 para borrar las fracciones:
$$2(4S + 6H) - 3(4S + 6H) + 6(S + H) = 12$$
$$8S + 12H - 12S - 18H + 6S + 6H = 12$$
¡Los términos $H$ se suman a $12H - 18H + 6H = 0$ y se cancelan! Lo que queda es $2S = 12$, entonces $S = 6$. Cada una de estas bolas tiene exactamente **6 cuadrados**, sin importar cuántos hexágonos tenga.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Siempre doce",
              body: r`Una pelota de fútbol está hecha de pentágonos y hexágonos, con tres parches unidos en cada esquina. Los ingenieros diseñan cúpulas geodésicas y conchas de virus de la misma manera, algunas con cientos de hexágonos.`,
              prompt: "Por muchos hexágonos que haya, ¿cuántos pentágonos debe tener una bola tan cerrada?",
              answer: 12,
              wrong: [{ v: 20, why: "Ese es el número de hexágonos de un balón de fútbol clásico. Prueba con P pentágonos y H hexágonos en la fórmula de Euler: los términos H se cancelan." }, { v: 0, why: "Todos los hexágonos pueden formar un plano, pero no pueden cerrarse formando una bola. La fórmula de Euler fuerza algunos pentágonos." }, { v: 6, why: r`Cuenta con cuidado: $E = \frac{5P + 6H}{2}$ y $V = \frac{5P + 6H}{3}$, ya que se encuentran 3 parches en cada esquina.` }],
              hint: r`Copie el ejemplo de cuadrados y hexágonos, con 5 aristas por pentágono en lugar de 4. Con pentágonos $P$ y hexágonos $H$: $F = P + H$, $E = \frac{5P + 6H}{2}$, $V = \frac{5P + 6H}{3}$. Ponlos en $V - E + F = 2$ y multiplícalos por 6.`,
              explain: r`Multiplicando $V - E + F = 2$ por 6: $2(5P + 6H) - 3(5P + 6H) + 6(P + H) = 12$, que se simplifica a $P = 12$. ¡Los hexágonos se cancelan por completo! Así que cada una de estas pelotas, desde una pelota de fútbol (20 hexágonos) hasta la molécula C₆₀ "buckyball" y muchas envolturas de virus, tiene exactamente 12 pentágonos.`,
            },
          ],
          recap: [
            "Se puede dibujar un grafo plano sin cruces. Su dibujo tiene rostros, incluido el exterior.",
            "Fórmula de Euler: V − E + F = 2.",
            "Un grafo plano con V ≥ 3 tiene como máximo 3V − 6 aristas, por lo que K₅ no es plano.",
            "K₃,₃ (el rompecabezas de las utilidades) tampoco es plano. Estos dos son los únicos obstáculos.",
          ],
        },
        {
          id: 'smallworld',
          title: "Pequeños mundos",
          summary: "Seis grados de separación",
          icon: 'bulb',
          steps: [
            {
              type: 'numeric',
              title: "Amigos de amigos",
              body: r`Supongamos que todos tienen 100 amigos y (de manera poco realista) ninguno de tus amigos comparte otros amigos.`,
              prompt: "¿Cuál es el número más pequeño de pasos que podrían llegar a los 8 mil millones de personas?",
              unit: "pasos",
              answer: 5,
              wrong: [{ v: 4, why: r`$100^4 = 10^8$, sólo 100 millones.` }, { v: 6, why: r`$100^5 = 10^{10}$ ya supera los 8 mil millones.` }],
              hint: r`Después de 1 paso llegas a 100 personas; después de 2 pasos $100 \times 100 = 10{,}000$; después de 3 pasos $100^3 = 1{,}000{,}000$. Continúe: ¿cuándo $100^k$ supera por primera vez los 8 mil millones?`,
              explain: r`En los pasos $k$ se llega a aproximadamente $100^k$ personas: $100^4 = 10^8$ se queda corto, pero $100^5 = 10^{10}$ supera los 8 mil millones. El crecimiento exponencial hace plausibles 5 o 6 pasos.`,
            },
            {
              type: 'mcq',
              title: "Cartas a Boston",
              body: r`En 1967, el psicólogo Stanley Milgram entregó cartas a personas de Nebraska y Kansas, dirigidas a un extraño en Massachusetts. Cada persona sólo podía pasar la carta a alguien que conocía personalmente, quien la volvería a pasar, y así sucesivamente.`,
              prompt: "Entre las cartas que llegaron, ¿cuántas personas manipularon una carta típica?",
              choices: [
                { t: "alrededor de 6", ok: true },
                { t: "alrededor de 50", why: "Muchos menos: las cadenas eran sorprendentemente cortas." },
                { t: "Alrededor de 500", why: "Muchos menos. La mayoría de las cartas nunca llegaron, pero las que sí lo hicieron sólo requirieron unos pocos pasos." },
                { t: "Alrededor de 5000", why: "Muchos menos: Estados Unidos tenía 200 millones de habitantes, pero las cadenas sólo tenían unos pocos pasos de longitud." },
              ],
              hint: "Acabas de descubrir lo rápido que se multiplican los amigos de amigos: cinco pasos de 100 amigos cada uno podrían llegar a todos los habitantes de la Tierra. Los verdaderos amigos se superponen, por lo que lleva un poco más de tiempo. ¿Una cadena típica está más cerca de 6 personas o de 100?",
              explain: r`Las cadenas completadas tenían alrededor de 5 intermediarios, alrededor de 6 pasos. Muchas cartas se perdieron en el camino, por lo que el experimento está lejos de ser concluyente, pero estudios posteriores del correo electrónico, el teléfono y las redes sociales siguen encontrando lo mismo: casi todo el mundo está unido por cadenas cortas. La frase "**seis grados de separación**" viene de aquí.`,
            },
            {
              type: 'explain',
              title: "Pero los amigos se superponen",
              body: r`Las amistades reales están **agrupadas**: tus amigos tienden a conocerse. Imagínese un círculo de personas donde todos conocen solo a sus 2 vecinos más cercanos en cada lado. Ese anillo está muy agrupado, pero necesitarías muchos pasos para llegar al otro lado.

Entonces ¿cuál es? ¿Redes agrupadas, donde las noticias viajan lentamente, o en forma de árbol con cadenas muy cortas? En 1998, Duncan Watts y Steven Strogatz descubrieron que la respuesta es **ambas**.`,
            },
            {
              type: 'interactive',
              title: "Agregar atajos",
              body: r`24 personas se paran en un ring y cada una conoce a sus 2 vecinos más cercanos en cada lado. Añade algunas amistades a largo plazo (atajos) y observe el número promedio de pasos entre dos personas. Lleve el promedio por debajo de **2,6** pasos.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.25, xmax: 1.25, ymin: -1.25, ymax: 1.25, grid: false, axes: false, maxWidth: 440,
                params: { k: { min: 0, max: 12, step: 1, value: 0, label: "atajos" } },
                extra: ({ plot, p, s }) => {
                  const P = Array.from({ length: SW_N }, (_, i) => swPos(i)).map(([x, y]) => [plot.X(x), plot.Y(y)]);
                  const line = ([a, b], cls, w) => s('line', { x1: P[a][0], y1: P[a][1], x2: P[b][0], y2: P[b][1], stroke: `var(--${cls})`, 'stroke-width': w });
                  return [
                    ...Array.from({ length: SW_N }, (_, i) => [line([i, (i + 1) % SW_N], 'ink-3', 2), line([i, (i + 2) % SW_N], 'ink-3', 1.2)]).flat(),
                    ...SW_SHORT.slice(0, p.k).map((pr) => line(pr, 'coral', 3)),
                    ...P.map(([x, y]) => s('circle', { cx: x, cy: y, r: 7, class: 'fl-card', stroke: 'var(--ink)', 'stroke-width': 2 })),
                  ];
                },
                readout: (p) => { const st = swStats(p.k); return `Separación promedio de pasos **${st.avg.toFixed(2)}** · par más lejano de pasos **${st.max}**`; },
                goal: (p) => swStats(p.k).avg < 2.6,
                solution: { k: 5 },
              },
              hint: "Cada atajo ayuda, pero los primeros son los que más ayudan.",
              explain: r`Sin atajos, la media es de 3,39 pasos. El **primer** atajo por sí solo lo reduce a 2,99, y 5 atajos lo llevan a 2,58, aunque casi todos los amigos de cada persona siguen siendo sus vecinos. En las grandes redes el efecto es espectacular: en un círculo de 1.000 personas, unos 50 atajos aleatorios (un 2,5% más de enlaces) reducen la media de 125 pasos a unos 17.`,
            },
            {
              type: 'explain',
              title: "Pequeños mundos por todas partes",
              body: r`Watts y Strogatz llamaron a las redes con alta agrupación **y** caminos cortos **mundos pequeños**. Basta con un puñado de enlaces aleatorios de largo alcance, y encontraron el patrón en la red de actores cinematográficos, la red eléctrica de Estados Unidos y las 302 neuronas del gusano *C. elegantes*.

::: key
En un mundo pequeño, la distancia típica entre dos vértices crece sólo como $\log N$, no como $N$: duplicar la población añade sólo un paso más o menos.
:::

Por eso los chismes, las modas y los virus se propagan tan rápido: una enfermedad que afecta a un viajero de larga distancia salta directamente a través de la red.`,
            },
            {
              type: 'mcq',
              title: "Centros",
              body: r`En muchas redes reales, como rutas aéreas y enlaces entre sitios web, unos pocos **centros** tienen un grado enorme, mientras que la mayoría de los vértices tienen sólo unos pocos enlaces (los grados siguen una ley de potencia).`,
              prompt: "¿Cómo afronta una red de este tipo la pérdida de vértices?",
              choices: [
                { t: "Sobrevive bien a fallas aleatorias, pero quitar algunos concentradores puede romperlo", ok: true },
                { t: "Es frágil ante fallas aleatorias pero resistente a la pérdida de centros.", why: "Es al revés. Una falla aleatoria casi siempre afecta a un vértice menor, pero los centros mantienen unida la red." },
                { t: "Todos los vértices importan por igual", why: "La mayoría de los caminos más cortos pasan por los centros, por lo que son mucho más importantes que los vértices típicos." },
              ],
              explain: r`Un aeropuerto elegido al azar probablemente sea pequeño y cerrarlo apenas afecta el viaje de nadie. El cierre de algunos centros importantes deja varados a un gran número de viajeros. La misma lógica sugiere vacunar o monitorear primero a las personas mejor conectadas para frenar una epidemia.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un anillo de 1000",
              body: r`1000 personas forman un ring y cada una conoce solo a sus 2 vecinos más cercanos a cada lado. No hay atajos.`,
              prompt: "¿A cuántos pasos está la persona más alejada de ti?",
              unit: "pasos",
              answer: 250,
              wrong: [{ v: 500, why: "Están a 500 lugares de distancia, pero cada paso puede saltar 2 lugares." }, { v: 1000, why: "Da la vuelta al círculo por el camino más corto: la persona más alejada está a 500 puestos." }, { v: 125, why: "Esa es la distancia *promedio*. La pregunta pregunta por la persona más alejada." }],
              explain: r`La persona más alejada está justo enfrente, a 500 lugares alrededor del ring, y cada paso salta como máximo 2 lugares: 250 pasos. La distancia promedio es de aproximadamente 125. Solo 50 atajos aleatorios reducen el par más lejano a aproximadamente 40 pasos y el promedio a aproximadamente 17, que es la esencia de un mundo pequeño.`,
            },
          ],
          recap: [
            "Las redes sociales son mundos pequeños: alta concentración, pero cadenas cortas entre casi cualquier persona.",
            "Unos pocos enlaces aleatorios de largo alcance reducen drásticamente las distancias típicas (como log N).",
            "Las redes dominadas por centros hacen caso omiso de las fallas aleatorias, pero son vulnerables a perder sus centros.",
          ],
        },
      ],
    },
  ],
};
