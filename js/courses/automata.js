const r = String.raw;

// elementary cellular automaton from a single live cell
const caCache = new Map();
function ca(rule, width = 63, rows = 31) {
  if (caCache.has(rule)) return caCache.get(rule);
  let row = new Array(width).fill(0);
  row[Math.floor(width / 2)] = 1;
  const out = [row];
  for (let t = 1; t < rows; t++) {
    const next = row.map((_, i) => {
      const l = row[(i - 1 + width) % width], c = row[i], rr = row[(i + 1) % width];
      return (rule >> ((l << 2) | (c << 1) | rr)) & 1;
    });
    out.push(next);
    row = next;
  }
  caCache.set(rule, out);
  return out;
}
const caExtra = ({ plot, p, s }) => {
  const g = ca(p.rule), els = [];
  const w = plot.X(1) - plot.X(0), hgt = plot.Y(0) - plot.Y(1);
  g.forEach((row, t) => row.forEach((v, i) => { if (v) els.push(s('rect', { x: plot.X(i), y: plot.Y(31 - t), width: w + 0.4, height: hgt + 0.4, class: 'fl-ink' })); }));
  return els;
};
const ruleBits = (rule) => [7, 6, 5, 4, 3, 2, 1, 0].map((k) => `${k.toString(2).padStart(3, '0').replace(/0/g, '□').replace(/1/g, '■')}→${(rule >> k) & 1 ? '■' : '□'}`).join('  ');

// Game of Life on a 22 × 16 wrapping board
const LW = 22, LH = 16;
const LIFE = (() => {
  let g = Array.from({ length: LH }, () => new Array(LW).fill(0));
  const put = (cells) => cells.forEach(([x, y]) => (g[y][x] = 1));
  put([[2, 1], [3, 2], [1, 3], [2, 3], [3, 3]]); // glider
  put([[15, 3], [16, 3], [17, 3]]); // blinker
  put([[16, 11], [17, 11], [16, 12], [17, 12]]); // block
  const states = [g];
  for (let t = 0; t < 40; t++) {
    g = g.map((row, y) => row.map((v, x) => {
      let n = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (dx || dy) n += g[(y + dy + LH) % LH][(x + dx + LW) % LW];
      return n === 3 || (v && n === 2) ? 1 : 0;
    }));
    states.push(g);
  }
  return states;
})();

// Rule 184 traffic on a ring road of 60 cells, random start with density rho (seeded)
function seeded(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), a | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const ROAD = 60, TROWS = 30;
const trafficCache = new Map();
function traffic(rho) {
  const key = rho.toFixed(2);
  if (trafficCache.has(key)) return trafficCache.get(key);
  const u = seeded(Math.round(rho * 100) + 7);
  const n = Math.round(rho * ROAD), idx = Array.from({ length: ROAD }, (_, i) => i);
  for (let i = ROAD - 1; i > 0; i--) { const j = Math.floor(u() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  let row = new Array(ROAD).fill(0);
  idx.slice(0, n).forEach((i) => (row[i] = 1));
  const rows = [row];
  let moves = 0;
  for (let t = 1; t < TROWS; t++) {
    const next = row.map((v, i) => {
      const l = row[(i - 1 + ROAD) % ROAD], rr = row[(i + 1) % ROAD];
      return (184 >> ((l << 2) | (v << 1) | rr)) & 1;
    });
    if (t > TROWS / 2) moves += row.filter((v, i) => v && !row[(i + 1) % ROAD]).length;
    rows.push(next);
    row = next;
  }
  const out = { rows, flow: moves / ((TROWS - 1 - TROWS / 2) * ROAD) };
  trafficCache.set(key, out);
  return out;
}
// Langton's ant: black cells after n steps
const antCache = { n: 0, black: new Set(), x: 0, y: 0, dir: 0 };
function ant(n) {
  if (n < antCache.n) Object.assign(antCache, { n: 0, black: new Set(), x: 0, y: 0, dir: 0 });
  const D = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  while (antCache.n < n) {
    const k = `${antCache.x},${antCache.y}`;
    if (antCache.black.has(k)) { antCache.dir = (antCache.dir + 3) % 4; antCache.black.delete(k); }
    else { antCache.dir = (antCache.dir + 1) % 4; antCache.black.add(k); }
    antCache.x += D[antCache.dir][0]; antCache.y += D[antCache.dir][1];
    antCache.n++;
  }
  return antCache;
}

// Abelian sandpile on an SN × SN grid; grains dropped one at a time on the centre (cells with 4+ grains topple)
const SN = 51;
const sandCache = [{ g: new Uint8Array(SN * SN), topples: 0, lost: 0 }];
function sandpile(n) {
  const k = Math.round(n / 50);
  while (sandCache.length <= k) {
    const prev = sandCache[sandCache.length - 1], g = prev.g.slice();
    let topples = prev.topples, lost = prev.lost;
    const c = ((SN - 1) / 2) * SN + (SN - 1) / 2;
    for (let i = 0; i < 50; i++) {
      g[c]++;
      const stack = g[c] >= 4 ? [c] : [];
      while (stack.length) {
        const j = stack.pop();
        if (g[j] < 4) continue;
        const q = g[j] >> 2;
        g[j] -= 4 * q; topples += q;
        const x = j % SN, y = (j / SN) | 0;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const X = x + dx, Y = y + dy;
          if (X < 0 || Y < 0 || X >= SN || Y >= SN) { lost += q; continue; }
          const m = Y * SN + X; g[m] += q; if (g[m] >= 4) stack.push(m);
        }
      }
    }
    sandCache.push({ g, topples, lost });
  }
  return sandCache[k];
}
// avalanche sizes: 4000 random drops on a 25 × 25 pile that starts full (3 grains everywhere) and has settled with 2000 warm-up drops
const AVAL = (() => {
  const N = 25, g = new Uint8Array(N * N).fill(3);
  let a = 2024; const u = () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; };
  const drop = () => {
    const c = (u() * N * N) | 0; g[c]++; let size = 0; const st = g[c] >= 4 ? [c] : [];
    while (st.length) { const j = st.pop(); if (g[j] < 4) continue; g[j] -= 4; size++; if (g[j] >= 4) st.push(j); const x = j % N, y = (j / N) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= N || Y >= N) continue; const m = Y * N + X; g[m]++; if (g[m] >= 4) st.push(m); } }
    return size;
  };
  for (let i = 0; i < 2000; i++) drop();
  const sizes = []; for (let i = 0; i < 4000; i++) sizes.push(drop());
  return sizes;
})();
// Schelling model on a 30 × 30 wrapping grid: 0 empty, 1 and 2 two groups; an agent is unhappy if under a fraction t of its neighbours match it
const SCH = 30;
const schCache = new Map();
function schelling(t) {
  t = Math.round(t * 100) / 100;
  const key = t.toFixed(2);
  if (schCache.has(key)) return schCache.get(key);
  let a = 77; const u = () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; };
  const g = new Uint8Array(SCH * SCH);
  for (let i = 0; i < g.length; i++) { const r = u(); g[i] = r < 0.1 ? 0 : r < 0.55 ? 1 : 2; }
  const nb = (i) => { const x = i % SCH, y = (i / SCH) | 0, out = []; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (dx || dy) out.push(((y + dy + SCH) % SCH) * SCH + ((x + dx + SCH) % SCH)); return out; };
  const NB = Array.from({ length: g.length }, (_, i) => nb(i));
  const stats = (g) => { let sim = 0, cnt = 0, unhappy = 0; for (let i = 0; i < g.length; i++) { if (!g[i]) continue; let same = 0, occ = 0; for (const j of NB[i]) if (g[j]) { occ++; if (g[j] === g[i]) same++; } if (occ) { sim += same / occ; cnt++; if (same / occ < t) unhappy++; } } return { sim: sim / cnt, unhappy }; };
  const frames = [{ g: g.slice(), ...stats(g) }];
  for (let r = 0; r < 30; r++) {
    const movers = [];
    for (let i = 0; i < g.length; i++) { if (!g[i]) continue; let same = 0, occ = 0; for (const j of NB[i]) if (g[j]) { occ++; if (g[j] === g[i]) same++; } if (occ && same / occ < t) movers.push(i); }
    for (let k = movers.length - 1; k > 0; k--) { const j = (u() * (k + 1)) | 0; [movers[k], movers[j]] = [movers[j], movers[k]]; }
    for (const i of movers) { const empties = []; for (let j = 0; j < g.length; j++) if (!g[j]) empties.push(j); const e = empties[(u() * empties.length) | 0]; g[e] = g[i]; g[i] = 0; }
    frames.push({ g: g.slice(), ...stats(g) });
  }
  schCache.set(key, frames);
  return frames;
}

// Bill Gosper's glider gun (1970), run on a large hidden board so gliders never hit an edge
const GUN = [[1, 5], [1, 6], [2, 5], [2, 6], [11, 5], [11, 6], [11, 7], [12, 4], [12, 8], [13, 3], [13, 9], [14, 3], [14, 9], [15, 6], [16, 4], [16, 8], [17, 5], [17, 6], [17, 7], [18, 6], [21, 3], [21, 4], [21, 5], [22, 3], [22, 4], [22, 5], [23, 2], [23, 6], [25, 1], [25, 2], [25, 6], [25, 7], [35, 3], [35, 4], [36, 3], [36, 4]];
let GUN_GENS = null;
const gunGens = () => GUN_GENS || (GUN_GENS = (() => {
  const W = 90, H = 70, out = [];
  let g = new Uint8Array(W * H);
  for (const [x, y] of GUN) g[(y + 1) * W + x + 1] = 1;
  for (let t = 0; t <= 150; t++) {
    out.push(g);
    const n = new Uint8Array(W * H);
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
      let c = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (dx || dy) c += g[(y + dy) * W + x + dx];
      n[y * W + x] = c === 3 || (g[y * W + x] && c === 2) ? 1 : 0;
    }
    g = n;
  }
  return out;
})());

export default {
  id: 'automata',
  subject: 'math',
  title: "Autómatas celulares",
  level: "Intermedio",
  cover: 'automata',
  tagline: "Reglas simples, comportamiento complejo: Regla 30, el Juego de la Vida, atascos y la hormiga de Langton.",
  description: r`Una fila de celdas, cada una activada o desactivada, que se actualiza según una pequeña regla. ¿Qué podría ser más sencillo? Sin embargo, tales sistemas producen fractales, caos, criaturas en movimiento e incluso computadoras en toda regla. Explore las reglas elementales de Stephen Wolfram y el Juego de la vida de John Conway, modele los atascos de tráfico con la Regla 184 y siga a la hormiga de Langton desde el caos hasta el orden, luego observe cómo se organiza un montón de arena al borde de las avalanchas y vea cómo las preferencias leves pueden segregar una ciudad entera.`,
  prereq: "Sistema binario e información",
  chapters: [
    {
      title: "Una Dimensión",
      summary: "Filas de celdas.",
      lessons: [
        {
          id: 'elementary',
          title: "Reglas elementales",
          summary: "256 universos diminutos",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "La configuración",
              body: r`Toma una fila de celdas, cada una negra (1) o blanca (0). En cada paso de tiempo, cada celda se mira a sí misma y a sus dos vecinas, tres celdas en total, y una **regla** dice si será negra o blanca en la siguiente fila.

Tres celdas tienen $2^3 = 8$ posibles patrones y la regla proporciona un resultado para cada una. Escribir el 8 salidas como un número binario da el nombre de la regla: Regla 0 a Regla 255.`,
            },
            {
              type: 'numeric',
              title: "Reglas de conteo",
              prompt: r`Cada uno de los 8 patrones vecindad se puede asignar a blanco o negro. ¿Cuántas reglas diferentes hay?`,
              answer: 256,
              wrong: [{ v: 16, why: r`Cada uno de los 8 patrones tiene 2 opciones: $2^8$, no $2 \times 8$.` }, { v: 8, why: "Esa es la cantidad de patrones. Cada patrón puede tener cualquiera de las dos salidas." }],
              explain: r`Reglas $2^8 = 256$, razón por la cual están numeradas del 0 al 255. Stephen Wolfram las estudió todas sistemáticamente en la década de 1980.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Nombra una regla",
              prompt: r`La regla 30 convierte una celda en negra para estos vecindades: 100, 011, 010 y 001 (y blanca para el resto). Configura los bits de salida debajo de cada vecindad. ¿Qué número deletrea la fila de salidas?`,
              widget: {
                kind: 'bits', n: 8, value: 0, places: false,
                labels: ['111', '110', '101', '100', '011', '010', '001', '000'],
                readout: (v) => `salidas leído como un número binario: **${v}**`,
                goal: (v) => v === 30,
                hint: "Active los bits inferiores a 100, 011, 010 y 001.",
                solution: 30,
              },
              explain: r`El salidas decía $00011110_2 = 16 + 8 + 4 + 2 = 30$. De ahí viene el nombre: enumere el vecindades desde 111 hasta 000, y el salidas forme el número de regla en binario.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Míralos crecer",
              body: r`Cada imagen comienza desde una sola celda negra en la parte superior, y el tiempo corre a lo largo de la página. Prueba la Regla 90, la Regla 30, la Regla 110 y la Regla 184.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 63, ymin: 0, ymax: 31, grid: false, axes: false, maxWidth: 620, pad: 8,
                params: { rule: { min: 0, max: 255, step: 1, value: 90, label: "regla", color: 'violet', format: (v) => `${v}` } },
                extra: caExtra,
                readout: (p) => `Regla ${p.rule}: ${ruleBits(p.rule)}`,
              },
              after: r`La regla 90 dibuja un **triángulo de Sierpiński** perfecto, un fractal. La regla 30 parece aleatoria. La regla 110 construye intrincadas estructuras interactivas. Muchas reglas simplemente desaparecen o se repiten. Reglas simples pueden producir comportamientos tremendamente diferentes.`,
            },
            {
              type: 'numeric',
              title: "Una regla cambiante",
              prompt: r`¿Qué número de regla hace que cada celda simplemente copie a su vecina **izquierda** (de modo que los patrones se deslicen hacia la derecha)? vecindades se ordenan 111, 110, 101, 100, 011, 010, 001, 000.`,
              answer: 240,
              explain: r`La nueva celda equivale al bit izquierdo: $1, 1, 1, 1, 0, 0, 0, 0$, que es $11110000_2 = 240$. En cambio, la regla 170 copia al vecino correcto.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Regla 90",
              prompt: r`En la Regla 90, una celda se vuelve negra exactamente cuando **uno** (pero no ambos) de sus dos vecinos era negro. ¿Con qué aritmética coincide eso?`,
              choices: [
                { t: "Añadiendo los dos vecinos mod 2 (XOR), lo que construye el triángulo mod 2 de Pascal", ok: true },
                { t: "Multiplicando los vecinos", why: "Multiplicar da 1 sólo cuando ambos son 1. La regla 90 necesita exactamente uno." },
                { t: "Contando las tres celdas", why: "La regla 90 ignora por completo la celda central." },
              ],
              explain: r`Cada nueva celda es el XOR de sus vecinas: suma mod 2. Así es exactamente como se construye el triángulo de Pascal, pero manteniendo solo pares versus impares. Colorea las entradas impares del triángulo de Pascal y obtendrás el triángulo de Sierpiński.`,
            },
          ],
          recap: [
            "Un autómata celular elemental actualiza cada celda desde su vecindad de 3 celdas.",
            "Hay 256 reglas, numeradas según su tabla de salida binaria.",
            "La regla 90 forma el triángulo de Sierpiński, usando la suma mod 2.",
          ],
        },
        {
          id: 'rule30',
          title: "Caos del orden",
          summary: "Regla 30 y Regla 110",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Orden, caos y computación",
              body: r`En la última lección, la Regla 30 parecía aleatoria y la Regla 110 construyó estructuras que se mueven y chocan. Algunas ideas ayudan a describir lo que pueden hacer dichas reglas:

- **Determinista** significa que no hay ninguna posibilidad: la misma fila inicial siempre produce exactamente el mismo patrón. Una regla determinista aún puede *parecer* aleatoria, pasando pruebas estadísticas que pasan los lanzamientos de monedas reales.
- **Un límite de velocidad.** Cada celda solo mira a sus vecinas inmediatas, por lo que en un solo paso cualquier cambio puede extenderse como máximo una celda hacia la izquierda y otra hacia la derecha.
- **Computación.** Un sistema está **Turing completo** si, configurado de la manera correcta, puede realizar cualquier cálculo que una computadora común pueda realizar (quizás de manera extremadamente lenta). Las estructuras en movimiento que transportan información y chocan pueden desempeñar el papel de señales y puertas lógicas.
- **Cuatro clases.** Stephen Wolfram clasificó las reglas por comportamiento: (1) todo muere o se vuelve uniforme, (2) patrones simples que se repiten, (3) patrones caóticos de apariencia aleatoria, (4) estructuras complejas que se mueven e interactúan.`,
            },
            {
              type: 'mcq',
              title: "Aleatoriedad a partir de una regla",
              prompt: r`La columna central de la Regla 30 parece tan aleatoria que se utilizó como generador de números aleatorios en el software Mathematica. ¿Es realmente aleatorio?`,
              choices: [
                { t: "No: está completamente determinado por la regla, pero pasa muchas pruebas estadísticas de aleatoriedad.", ok: true },
                { t: "Sí: la regla contiene aleatoriedad", why: "La regla es fija y determinista: ejecútela nuevamente y obtendrá exactamente el mismo patrón." },
                { t: "No: se repite con un periodo corto", why: "Nunca se ha encontrado ninguna repetición corta en la columna central." },
              ],
              hint: "Ejecute la Regla 30 dos veces desde la misma celda negra. ¿Obtienes el mismo patrón ambas veces? Algo verdaderamente aleatorio saldría de manera diferente cada vez.",
              explain: r`La regla 30 es perfectamente **determinista**, pero su resultado parece no tener patrones. Al igual que el caos en la física, las reglas deterministas simples pueden producir un comportamiento prácticamente impredecible sin seguir cada paso. Aún es una cuestión abierta si su columna central alguna vez se volverá periódica.`,
            },
            {
              type: 'mcq',
              title: "Una computadora unidimensional",
              prompt: r`En 2004, Matthew Cook publicó una prueba sobre la Regla 110. ¿Qué mostró?`,
              choices: [
                { t: "Es Turing completo: con la fila inicial correcta, puede realizar cualquier cálculo.", ok: true },
                { t: "Siempre se extingue", why: "La Regla 110 es conocida por sus estructuras interactivas de larga duración, no por su desaparición." },
                { t: "Es idéntica a la Regla 30.", why: "Son reglas diferentes con comportamientos muy diferentes." },
              ],
              hint: "De la última lección: La regla 110 construye estructuras que se mueven y chocan. En una computadora, las señales viajan a lo largo de cables y se encuentran en puertas lógicas. ¿Podrían las estructuras móviles desempeñar ese papel?",
              explain: r`Las estructuras móviles de la regla 110 se pueden organizar para que actúen como señales y puertas lógicas, por lo que esta pequeña regla puede, en principio, calcular cualquier cosa que una computadora pueda (muy lentamente). La computación universal puede surgir de ingredientes sorprendentemente simples.`,
            },
            {
              type: 'numeric',
              title: "Triangulo creciente",
              prompt: r`A partir de una sola celda negra, el patrón de la Regla 30 se extiende una celda a cada lado por paso. ¿Qué ancho tiene después de 100 pasos?`,
              unit: "células",
              answer: 201,
              wrong: [{ v: 200, why: "No olvides la celda central original: 1 + 2 × 100." }, { v: 101, why: "Se propaga a **ambos** lados en cada paso." }],
              explain: r`Células $1 + 2 \times 100 = 201$. La información puede viajar como máximo una celda por paso (la "velocidad de la luz" del autómata), por lo que ninguna regla puede propagarse más rápido.`,
            },
            {
              type: 'mcq',
              title: "Cuatro clases",
              prompt: r`Wolfram clasificó los comportamientos de los autómatas celulares en cuatro clases: extintos o uniformes (1), repetición simple (2), caos (3) y estructuras complejas localizadas (4). ¿Qué reglas se ajustan a las clases 3 y 4?`,
              choices: [
                { t: "La regla 30 es clase 3 (caótica); La regla 110 es clase 4 (estructuras complejas)", ok: true },
                { t: "ambos son clase 1", why: "Ninguno de los dos desaparece: ambos siguen produciendo nuevos patrones." },
                { t: "La regla 90 es clase 4.", why: "La regla 90 es un fractal regular, generalmente agrupado con las reglas más simples (o caóticas, según el comienzo)." },
              ],
              explain: r`La clase 4, "el borde del caos", se sitúa entre el orden y la aleatoriedad, y ahí es donde la computación tiende a vivir: los planeadores de la Regla 110 pueden transportar y procesar información.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Lanzamiento de moneda a partir de una regla",
              body: r`Regla 30, partiendo de una única celda negra. La columna central resaltada se ha utilizado como fuente de bits aleatorios. Haga crecer más generaciones y verifique el equilibrio de 0 y 1.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 161, ymin: -80, ymax: 0, grid: false, axes: false, maxWidth: 600, height: 300,
                params: { g: { min: 10, max: 80, step: 1, value: 40, label: "generaciones", color: 'violet' } },
                extra: ({ plot, p, s }) => { const W = 161; let row = new Uint8Array(W); row[80] = 1; let d = '', c = ''; const cw = plot.X(1) - plot.X(0), ch = plot.Y(-1) - plot.Y(0); for (let g = 0; g < p.g; g++) { for (let i = 0; i < W; i++) if (row[i]) { const seg = `M${plot.X(i).toFixed(1)} ${plot.Y(-g).toFixed(1)}h${cw.toFixed(2)}v${ch.toFixed(2)}h${(-cw).toFixed(2)}Z`; if (i === 80) c += seg; else d += seg; } const nx = new Uint8Array(W); for (let i = 0; i < W; i++) { const k = ((i > 0 ? row[i - 1] : 0) << 2) | (row[i] << 1) | (i < W - 1 ? row[i + 1] : 0); nx[i] = (30 >> k) & 1; } row = nx; } return [s('rect', { x: plot.X(80), y: plot.Y(0), width: cw, height: plot.Y(-p.g) - plot.Y(0), class: 'fl-amber-soft' }), s('path', { d, class: 'fl-violet', opacity: 0.75 }), s('path', { d: c, class: 'fl-coral' })]; },
                readout: (p) => { const W = 161; let row = new Uint8Array(W); row[80] = 1; let bits = ''; for (let g = 0; g < p.g; g++) { bits += row[80]; const nx = new Uint8Array(W); for (let i = 0; i < W; i++) { const k = ((i > 0 ? row[i - 1] : 0) << 2) | (row[i] << 1) | (i < W - 1 ? row[i + 1] : 0); nx[i] = (30 >> k) & 1; } row = nx; } const ones = [...bits].filter((b) => b === '1').length; return `columna central: ${bits.slice(0, 24)}${bits.length > 24 ? '…' : ''} · **${ones} unos, ${p.g - ones} ceros**`; },
              },
              after: r`El lado izquierdo del patrón es regular, pero la columna central pasa pruebas estadísticas de aleatoriedad, razón por la cual Mathematica lo usó como generador de números aleatorios durante años. Sin embargo, está completamente determinado por una regla de 8 bits: "aspecto aleatorio" e "impredecible sin ejecutarlo" no son lo mismo que verdaderamente aleatorio.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Conchas marinas",
              prompt: r`El caracol cono *Conus textil* tiene patrones de concha sorprendentemente parecidos a los triángulos de la Regla 30. ¿Por qué podría ser eso?`,
              choices: [
                { t: "El caparazón crece un borde a la vez, y las células pigmentarias a lo largo del borde se encienden o apagan dependiendo de sus vecinas, como un autómata 1D.", ok: true },
                { t: "El caracol copia el patrón de sus padres.", why: "Los patrones se generan durante el crecimiento, no se copian." },
                { t: "Es una coincidencia sin ningún mecanismo.", why: "Los biólogos modelan estos patrones con activación e inhibición local a lo largo del borde de crecimiento." },
              ],
              explain: r`El labio en crecimiento del caparazón es una hilera de células; Cada nueva fila de pigmento depende de la fila anterior cercana, por lo que el caparazón registra la historia del autómata, al igual que nuestras imágenes con el tiempo corriendo a lo largo de la página.`,
            },
          ],
          recap: [
            "La regla 30 es determinista pero parece aleatoria.",
            "La regla 110 es Turing completa: puede realizar cualquier cálculo.",
            "La complejidad puede surgir de las reglas más simples.",
          ],
        },
      ],
    },
    {
      title: "El juego de la vida",
      summary: "Dos dimensiones y criaturas emergentes.",
      lessons: [
        {
          id: 'life',
          title: "El juego de la vida de Conway",
          summary: "Nacimiento, supervivencia y planeadores.",
          icon: 'star',
          steps: [
            {
              type: 'explain',
              title: "Tres reglas simples",
              body: r`En 1970, el matemático John Conway inventó un autómata celular en una cuadrícula. Cada célula está viva o muerta y mira a sus 8 vecinos:
- **Nacimiento:** una celda muerta con exactamente **3** vecinos vivos cobra vida.
- **Supervivencia:** una celda viva con **2 o 3** vecinos vivos se mantiene viva.
- **Muerte:** una de cada dos células vivas muere (de soledad o hacinamiento).`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Paso a través del tiempo",
              body: r`Este tablero comienza con tres patrones famosos: un **planeador** (arriba a la izquierda), un **intermitente** (arriba a la derecha) y un **bloque** (abajo a la derecha). El tablero se enrolla en los bordes. Pasa a través de las generaciones.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: LW, ymin: 0, ymax: LH, grid: false, axes: false, maxWidth: 560, pad: 8,
                params: { t: { min: 0, max: 40, step: 1, value: 0, label: "generación", color: 'teal', format: (v) => `${v}` } },
                extra: ({ plot, p, s }) => {
                  const els = [s('rect', { x: plot.X(0), y: plot.Y(LH), width: plot.X(LW) - plot.X(0), height: plot.Y(0) - plot.Y(LH), class: 'fl-surface', stroke: 'var(--line-2)' })];
                  const w = plot.X(1) - plot.X(0);
                  LIFE[p.t].forEach((row, y) => row.forEach((v, x) => { if (v) els.push(s('rect', { x: plot.X(x) + 1, y: plot.Y(LH - y) + 1, width: w - 2, height: w - 2, rx: 3, class: 'fl-teal' })); }));
                  return els;
                },
                readout: (p) => `generación ${p.t}: células vivas ${LIFE[p.t].flat().reduce((a, b) => a + b, 0)}`,
              },
              after: r`El **bloque** nunca cambia (una "naturaleza muerta"). El **intermitente** cambia entre horizontal y vertical para siempre. Y el **planeador** camina en diagonal a través del tablero, desplazando una celda cada 4 generaciones. Nadie programó el "movimiento": surge de las reglas.`,
            },
            {
              type: 'numeric',
              title: "Intermitente",
              prompt: r`La luz intermitente son tres células vivas seguidas. Aplica las reglas: ¿cuántas generaciones se necesitan para volver a su forma original?`,
              unit: "generaciones",
              answer: 2,
              wrong: [{ v: 1, why: "Después de una generación es vertical, no horizontal. Un paso más lo hace retroceder." }, { v: 4, why: "Ese es el período del planeador. La luz intermitente es más sencilla." }],
              explain: r`La celda del medio tiene 2 vecinas (sobrevive), las celdas del extremo tienen 1 (mueren) y las celdas arriba y debajo del medio tienen 3 (nacen). Entonces la fila se convierte en una columna y luego vuelve a ser: **período 2**.`,
            },
            {
              type: 'numeric',
              title: "Hacinamiento",
              prompt: r`Una célula viva tiene 4 vecinos vivos. ¿Cuántos vecinos vivos necesitaría para sobrevivir? Da el número más pequeño.`,
              answer: 2,
              wrong: [{ v: 4, why: "Con 4 vecinos muere de hacinamiento. La supervivencia necesita 2 o 3." }],
              explain: r`La supervivencia necesita 2 o 3 vecinos vivos; 4 o más lo mata, al igual que 0 o 1.`,
            },
            {
              type: 'numeric',
              title: "Velocidad del planeador",
              prompt: r`Un planeador mueve una célula en diagonal cada 4 generaciones. ¿Cuántas células ha recorrido (en diagonal) después de 40 generaciones?`,
              unit: "células",
              answer: 10,
              wrong: [{ v: 40, why: "Se mueve sólo una vez cada 4 generaciones." }, { v: 160, why: "Divide por 4, no multipliques." }],
              explain: r`Células $40 \div 4 = 10$. Los entusiastas de la vida llaman a esta velocidad $c/4$, donde $c$ (una celda por generación) es lo más rápido que cualquier cosa puede moverse en la vida.`,
            },
            {
              type: 'mcq',
              title: "Computadoras en la vida",
              prompt: r`En 1970, Bill Gosper encontró el "pistola planeador", un patrón que dispara un nuevo planeador cada 30 generaciones. ¿Por qué fue esto tan importante?`,
              choices: [
                { t: "Mostró que los patrones pueden crecer para siempre y que las corrientes de planeadores pueden actuar como señales para construir puertas lógicas, de modo que la vida pueda calcular", ok: true },
                { t: "Demostró que la vida siempre se extingue.", why: "Lo contrario: un arma sigue produciendo planeadores para siempre, por lo que la población crece sin límite." },
                { t: "Fue el primer patrón que nunca cambia.", why: "Naturalezas muertas como la del bloque fueron conocidas desde el principio." },
              ],
              explain: r`Conway había ofrecido un premio por un patrón que creciera sin límite y el arma lo ganó. Las corrientes de planeador pueden transportar información y las corrientes en colisión actúan como puertas lógicas. Ahora se sabe que el Juego de la Vida está **Turing completo**: la gente ha construido computadoras que funcionan, e incluso una simulación del Juego de la Vida, en su interior.`,
            },
            { /*anim:automata*/
              type: 'explain',
              kicker: "Explora",
              title: "La pistola planeadora",
              body: r`Aquí está el arma planeadora de Gosper. Dos "lanzaderas" rebotan entre dos bloques inmóviles y cada vez que chocan, nace un nuevo planeador que vuela hacia la parte inferior derecha.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 48, ymin: 0, ymax: 34, grid: false, axes: false, pad: 4,
                animate: { param: 't', speed: 8, max: 151, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const k = Math.min(150, Math.floor(p.t)), g = gunGens()[k], W = 90, w = plot.X(1) - plot.X(0);
                  let d = '';
                  for (let y = 0; y < 34; y++) for (let x = 0; x < 48; x++) if (g[y * W + x]) d += `M${plot.X(x).toFixed(1)} ${plot.Y(34 - y).toFixed(1)}h${(w - 1).toFixed(1)}v${(w - 1).toFixed(1)}h${(1 - w).toFixed(1)}z`;
                  return [s('rect', { x: plot.X(0), y: plot.Y(34), width: plot.X(48) - plot.X(0), height: plot.Y(0) - plot.Y(34), class: 'fl-surface' }), s('path', { d, class: 'fl-ink' })];
                },
                readout: (p) => { const k = Math.min(150, Math.floor(p.t)); return `generación ${k} · planeadores disparados: ${Math.floor(k / 30)}`; },
              },
              after: r`El arma se repite cada 30 generaciones, añadiendo un planeador más cada vez, por lo que el número de células vivas crece para siempre: esto resolvió la pregunta de Conway sobre si algún patrón podría crecer sin límite. Las corrientes de planeadores pueden actuar como señales y, cuando las corrientes se cruzan, pueden actuar como puertas lógicas. Ese es el primer paso hacia la construcción de una computadora completa dentro del Juego de la Vida.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Impredecible",
              prompt: r`¿Puedes escribir un programa que analice cualquier patrón de vida y decida si eventualmente desaparecerá por completo?`,
              choices: [
                { t: "No: dado que Life puede simular cualquier computadora, esto resolvería el problema de detención, lo cual es imposible.", ok: true },
                { t: "Sí: simplemente ejecútalo hasta que muera.", why: "Si nunca muere, esperarías eternamente sin saber si podría morir más tarde." },
                { t: "Sí, porque las reglas son simples.", why: "Las reglas simples aún pueden producir comportamientos indecidibles." },
              ],
              explain: r`Debido a que Life is Turing complete, las preguntas sobre su futuro a largo plazo son **indecidibles** en general: no hay mejor atajo que mirar, y a veces mirar nunca termina. El curso de Computabilidad explica por qué.`,
            },
          ],
          recap: [
            "Vida: nacimiento con exactamente 3 vecinos, supervivencia con 2 o 3.",
            "De estas reglas surgen naturalezas muertas, osciladores y planeadores.",
            "Los cañones planeadores completan Life Turing.",
          ],
        },
      ],
    },
    {
      title: "Autómatas en el mundo",
      summary: "Atascos y una hormiga errante.",
      lessons: [
        {
          id: 'traffic',
          title: "Atascos de tráfico",
          summary: "La regla 184 y el flujo de autos",
          icon: 'right',
          steps: [
            {
              type: 'explain',
              title: "Los coches como células.",
              body: r`Trate una carretera como una fila de celdas, cada una con un automóvil (1) o vacía (0). En cada paso, cada automóvil avanza una celda **si la celda de adelante está vacía**; de lo contrario espera. Esto es exactamente elemental **Regla 184**.

Cada automóvil obedece la misma regla simple, pero los atascos se forman, se mueven y se disuelven.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Mira los atascos",
              body: r`Cada fila es la carretera en un momento, con el tiempo corriendo a lo largo de la página (una carretera de circunvalación, por lo que los coches que salen por la derecha reaparecen por la izquierda). Cambia lo concurrida que está la carretera.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: ROAD, ymin: 0, ymax: TROWS, grid: false, axes: false, maxWidth: 620, pad: 8,
                params: { rho: { min: 0.1, max: 0.9, step: 0.1, value: 0.3, label: "densidad", color: 'coral', format: (v) => `${Math.round(v * 100)}%` } },
                extra: ({ plot, p, s }) => {
                  const g = traffic(p.rho).rows, els = [], w = plot.X(1) - plot.X(0);
                  g.forEach((row, t) => row.forEach((v, i) => { if (v) els.push(s('rect', { x: plot.X(i), y: plot.Y(TROWS - t), width: w, height: w, class: 'fl-coral' })); }));
                  return els;
                },
                readout: (p) => `Densidad ${Math.round(p.rho * 100)}%: flujo medido ${traffic(p.rho).flow.toFixed(2)} carros por celda por paso`,
              },
              after: r`A baja densidad, los coches pronto se dispersan y todos se mueven a cada paso (rayas diagonales). Por encima del 50%, los atascos aparecen como bloques sólidos que se desplazan **hacia atrás**, en contra del tráfico, como verdaderas olas de frenadas en las autopistas.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Flujo máximo",
              prompt: r`A largo plazo, el tráfico de la Regla 184 tiene un flujo de automóviles $\min(\rho, 1 - \rho)$ que pasan un punto por paso, donde $\rho$ es la densidad. Encuentra la densidad que transporta **la mayor** tráfico.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 0.6, grid: 0.1, gridY: 0.1, height: 260, axes: { xlabel: "densidad ρ", ylabel: "fluir", xfmt: (v) => v.toFixed(1) },
                params: { r: { min: 0, max: 1, step: 0.05, value: 0.2, slider: false } },
                curves: [{ f: (x) => Math.min(x, 1 - x), color: 'violet', width: 3 }],
                points: [{ x: (p) => p.r, y: (p) => Math.min(p.r, 1 - p.r), drag: { x: 'r' }, color: 'coral' }],
                readout: (p) => r`$\rho = ${p.r.toFixed(2)}$: flujo $= ${Math.min(p.r, 1 - p.r).toFixed(2)}$ ${p.r > 0.5 ? "(atascado: agregar autos reduce el flujo)" : "(flujo libre)"}`,
                goal: (p) => Math.abs(p.r - 0.5) < 1e-9,
                hint: "Por debajo de la cima, todos los coches se mueven; encima, el espacio vacío es el cuello de botella.",
                solution: { r: 0.5 },
              },
              explain: r`El flujo alcanza su punto máximo en $\rho = 0.5$. Debajo de él, cada automóvil avanza en cada paso (flujo = densidad). Por encima de él, los autos deben esperar por los espacios, y los espacios se mueven hacia atrás, por lo que flujo = la densidad de celdas **vacías**. Este "diagrama fundamental" del tráfico, que sube y baja, coincide con los datos reales de las autopistas.`,
            },
            {
              type: 'mcq',
              title: "Mermeladas de la nada",
              prompt: r`En un experimento japonés realizado en 2008, 22 coches circularon por una pista circular a velocidad constante, sin obstáculos. ¿Qué pasó?`,
              choices: [
                { t: "Un atasco con paradas y arranques se formó espontáneamente y se desplazó hacia atrás alrededor de la pista.", ok: true },
                { t: "Todos siguieron moviéndose suavemente para siempre.", why: "Pequeñas fluctuaciones en la velocidad de los conductores provocaron atascos." },
                { t: "Se estrellaron", why: "No hay accidentes: sólo un \"atasco fantasma\" sin otra causa que los propios conductores." },
              ],
              explain: r`Una vez que la densidad es lo suficientemente alta, las pequeñas variaciones se amplifican: un conductor frena ligeramente, el siguiente frena un poco más y se forma una ola de atasco. Los límites de velocidad variables en las autopistas intentan suavizar el tráfico antes de que esto suceda.`,
            },
            {
              type: 'numeric',
              title: "Tráfico ligero",
              prompt: r`Una carretera de circunvalación según el modelo de la Norma 184 tiene 100 celdas y sólo 40 coches. En el largo plazo, ¿cuántos autos avanzan en cada paso?`,
              unit: "carros",
              answer: 40,
              wrong: [{ v: 60, why: r`Ese es el número de celdas vacías. Por debajo de la mitad de la densidad, el flujo lo establecen los coches, no los huecos.` }],
              explain: r`La densidad 0,4 está por debajo de la mitad, por lo que el flujo es $\min(0.4, 0.6) = 0.4$ por celda: $0.4 \times 100 = 40$. Después de un rato, cada automóvil tiene una celda vacía frente a él, por lo que **los 40** se mueven a cada paso y no sobrevive ningún atasco.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una carretera muy transitada",
              prompt: r`Una carretera de circunvalación según el modelo de la Regla 184 tiene 100 celdas y 70 coches. En el largo plazo, ¿cuántos autos avanzan en cada paso?`,
              unit: "carros",
              answer: 30,
              wrong: [{ v: 70, why: "No todos los coches pueden moverse: cada uno necesita una celda vacía delante." }, { v: 50, why: "Flujo = min(ρ, 1 − ρ) por celda: con 30 celdas vacías, como máximo se pueden mover 30 coches." }],
              explain: r`La densidad 0,7 significa flujo $1 - 0.7 = 0.3$ por celda, por lo que los autos $0.3 \times 100 = 30$ se mueven por paso, uno en cada celda vacía. Los 30 huecos fluyen hacia atrás a través del tráfico.`,
            },
          ],
          recap: [
            "Regla 184: un coche se mueve si la celda de delante está vacía.",
            r`El flujo a largo plazo es $\min(\rho, 1 - \rho)$, alcanzando su punto máximo a la mitad de la densidad.`,
            "Por encima del pico, se forman atascos y viajan hacia atrás.",
          ],
        },
        {
          id: 'ant',
          title: "La hormiga de Langton",
          summary: "Caos, luego una autopista",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Una hormiga con dos reglas.",
              body: r`Una hormiga se sienta en una cuadrícula infinita de cuadrados blancos. Cada paso:
- En un cuadrado **blanco**: gira 90° **a la derecha**, pinta el cuadrado de negro, avanza un cuadrado.
- En un cuadrado **negro**: gira 90° **izquierda**, píntalo de blanco, avanza un cuadrado.

Chris Langton inventó esto en 1986. ¿Qué hace la hormiga al dar miles de pasos?`,
            },
            {
              type: 'numeric',
              title: "Los primeros pasos",
              prompt: r`La hormiga comienza en una cuadrícula blanca. Durante sus primeros 4 pasos, siempre está en un cuadrado blanco, por lo que gira a la derecha cada vez. Después de 4 pasos, ¿cuántos cuadrados negros hay?`,
              answer: 4,
              wrong: [{ v: 0, why: "Cada cuadrado blanco que deja está pintado de negro." }],
              explain: r`Cuatro giros a la derecha le hacen caminar alrededor de una pequeña plaza, ennegreciendo 4 celdas. En el paso 5 vuelve a su primer cuadrado (ahora negro) y gira a la izquierda: el patrón empieza a complicarse.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Míralo deambular",
              body: r`Avanza por los primeros 11.000 pasos de la hormiga.`,
              widget: {
                kind: 'graph', equal: true, xmin: -45, xmax: 45, ymin: -45, ymax: 45, grid: false, axes: false, maxWidth: 480, pad: 8,
                params: { n: { min: 0, max: 11000, step: 100, value: 500, label: "pasos", color: 'violet', format: (v) => v.toLocaleString('es-ES') } },
                extra: ({ plot, p, s }) => {
                  const A = ant(p.n), w = plot.X(1) - plot.X(0), els = [s('rect', { x: plot.X(-45), y: plot.Y(45), width: plot.X(45) - plot.X(-45), height: plot.Y(-45) - plot.Y(45), class: 'fl-surface' })];
                  let d = '';
                  for (const k of A.black) { const [x, y] = k.split(',').map(Number); if (Math.abs(x) < 45 && Math.abs(y) < 45) d += `M${(plot.X(x) - w / 2).toFixed(1)} ${(plot.Y(y) - w / 2).toFixed(1)}h${w.toFixed(2)}v${w.toFixed(2)}h${(-w).toFixed(2)}z`; }
                  els.push(s('path', { d, class: 'fl-ink' }));
                  els.push(s('circle', { cx: plot.X(A.x), cy: plot.Y(A.y), r: 4, class: 'fl-coral' }));
                  return els;
                },
                readout: (p) => `Pasos ${p.n.toLocaleString('es-ES')}: cuadrados negros ${ant(p.n).black.size.toLocaleString('es-ES')}`,
              },
              after: r`Durante unos cientos de pasos, la hormiga dibuja formas simétricas ordenadas, luego una masa caótica durante unos 10.000 pasos. Luego, de repente, comienza a construir una **autopista** diagonal, repitiendo un ciclo de 104 pasos para siempre.`,
            },
            {
              type: 'mcq',
              title: "¿Siempre una autopista?",
              prompt: r`Si colocas a la hormiga en una cuadrícula que ya tiene algunos cuadrados negros esparcidos (un número finito), ¿termina igualmente construyendo una carretera?`,
              choices: [
                { t: "Siempre lo ha sido en cada experimento, pero nadie ha demostrado que deba", ok: true },
                { t: "Sí, y se demostró en 1986.", why: "A pesar de las reglas simples, no se conocen pruebas." },
                { t: "No, normalmente queda atrapado.", why: "En todos los experimentos conocidos, finalmente se construye una autopista." },
              ],
              explain: r`Lo que *ha* demostrado es que el rastro de la hormiga siempre es ilimitado: nunca puede quedar atrapada en una región finita. Si siempre se asienta en una autopista es un problema abierto, un recordatorio de que las reglas simples pueden resistir la prueba matemática.`,
            },
            {
              type: 'numeric',
              title: "El quinto paso",
              prompt: r`Después de 4 pasos, la hormiga vuelve a su casilla inicial, que ahora es negra. En un cuadrado negro, gira **a la izquierda**, voltea el cuadrado a blanco y avanza. Después de este quinto paso, ¿cuántos cuadrados negros hay?`,
              answer: 3,
              wrong: [{ v: 5, why: "El quinto cuadrado en el que se encuentra ya era negro y la hormiga lo vuelve blanco nuevamente." }, { v: 4, why: "La hormiga vuelve a pintar el cuadrado negro sobre el que se encuentra sobre blanco." }],
              explain: r`Cuatro cuadrados eran negros, y el quinto paso vuelve a convertir uno de ellos (el cuadrado inicial) en blanco: **3** cuadrados negros. A partir de aquí los giros dejan de ser todos iguales y el patrón empieza a complicarse.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Velocidad de la carretera",
              prompt: r`En la carretera, el ciclo de 104 pasos de la hormiga la mueve 2 casillas en diagonal. ¿Cuántos ciclos se necesitan para recorrer 50 cuadrados en la diagonal?`,
              answer: 25,
              wrong: [{ v: 50, why: "Cada ciclo mueve 2 casillas, no 1." }, { v: 2600, why: "Ese es el número de pasos (25 × 104). La pregunta pide ciclos." }],
              explain: r`Ciclos $50 \div 2 = 25$, que son pasos $25 \times 104 = 2{,}600$. La carretera crece a una velocidad constante y predecible, en contraste con el caos que la rodea.`,
            },
          ],
          recap: [
            "Hormiga de Langton: gira a la derecha sobre blanco, a la izquierda sobre negro, invirtiendo el color.",
            "Después de unos 10.000 pasos caóticos, construye una carretera sin fin.",
            "Nadie ha demostrado que siempre sea así: reglas simples, pruebas contundentes.",
          ],
        },
      ],
    },
    {
      title: "Autoorganización",
      summary: "Montones de arena y segregación: grandes patrones de las reglas locales.",
      lessons: [
        {
          id: 'sandpile',
          title: "Montones de arena y avalanchas",
          summary: "Criticidad autoorganizada",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Granos en una rejilla",
              body: r`En 1987, los físicos Per Bak, Chao Tang y Kurt Wiesenfeld inventaron un montón de arena de juguete. Cada cuadrado de una cuadrícula contiene algunos granos de arena. La regla:
- si un cuadrado contiene **4 o más** granos, se **cae**: pierde 4 granos y pasa uno a cada uno de sus cuatro vecinos;
- Los granos que salen del borde de la rejilla se pierden.

Un derrumbe puede empujar a un vecino a 4 granos, que luego también se derrumba, y así sucesivamente: una **avalancha**. Cuando ningún cuadrado tiene 4 o más, la pila es **estable** y soltamos el siguiente grano.`,
            },
            {
              type: 'numeric',
              title: "Un derrumbe",
              prompt: r`Un cuadrado contiene 6 granos y se cae una vez. ¿Cuántos granos le quedan?`,
              answer: 2,
              wrong: [{ v: 5, why: "Un derrumbe envía un grano a **cada** de los cuatro vecinos, por lo que pierde 4, no 1." }, { v: 0, why: "Sólo salen 4 granos: uno por vecino." }],
              explain: r`Mantiene granos $6 - 4 = 2$ y cada uno de sus cuatro vecinos gana uno. Con 2 granos ya está estable.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una pila de un solo lugar",
              body: r`Deja caer los granos uno a la vez en el **centro** de una gran cuadrícula vacía, dejando que cada avalancha termine antes que el siguiente grano. Los colores muestran 0 (en blanco), 1, 2 o 3 granos.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 51, ymin: 0, ymax: 51, grid: false, axes: false, maxWidth: 420, pad: 6,
                params: { n: { min: 0, max: 3000, step: 50, value: 1000, label: "granos caídos", color: 'amber' } },
                extra: ({ plot, p, s }) => { const st = sandpile(p.n), w = plot.X(1) - plot.X(0), hh = plot.Y(0) - plot.Y(1), d = ['', '', '', '']; for (let i = 0; i < st.g.length; i++) { const v = st.g[i]; if (!v) continue; d[v] += `M${plot.X(i % SN).toFixed(1)} ${plot.Y(((i / SN) | 0) + 1).toFixed(1)}h${(w + 0.3).toFixed(2)}v${(hh + 0.3).toFixed(2)}h${(-w - 0.3).toFixed(2)}Z`; } return [s('path', { d: d[1], class: 'fl-teal-soft' }), s('path', { d: d[2], class: 'fl-teal' }), s('path', { d: d[3], class: 'fl-violet' })]; },
                readout: (p) => { const st = sandpile(p.n); return `Granos ${p.n.toLocaleString('es-ES')} · **Derribos ${st.topples.toLocaleString('es-ES')}** hasta el momento`; },
              },
              after: r`Una sola regla, aplicada localmente, construye un patrón intrincado con simetría cuádruple y detalles similares a los de un fractal. Observemos el trabajo que implica: unos pocos miles de granos requerían más de cien mil derribos.`,
            },
            {
              type: 'mcq',
              title: "¿Importa el orden?",
              prompt: r`Se dejan caer dos granos sobre una pila estable, uno en el cuadrado A y otro en el cuadrado B, y se deja que termine cada avalancha. ¿Depende la pila final de qué grano se dejó caer primero?`,
              choices: [
                { t: "No: la pila final del establo es la misma en ambos sentidos.", ok: true },
                { t: "Sí: la primera avalancha cambia hacia dónde va la segunda", why: "Las avalanchas se ven diferentes, pero el montón final del establo es siempre el mismo." },
                { t: "Sólo si A y B están uno al lado del otro", why: "Incluso las gotas vecinas dan la misma pila final en cualquier orden." },
              ],
              explain: r`Por eso se le llama el montón de arena **abeliano** (en honor a Niels Abel; "abeliano" significa que el orden no importa). Cada derrumbe simplemente mueve granos, y cualquier cuadrado que pueda caerse eventualmente se derrumbará, sin importar el orden en que lo haga. Incluso el número total de derribos es el mismo.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Tamaños de avalancha",
              body: r`Ahora deje caer 4000 granos en lugares **aleatorios** sobre una pila de 25 × 25 que ya se ha asentado en su estado estacionario, y registre cuántos derribos provocó cada grano. Las barras cuentan las avalanchas por tamaño, en bandas de duplicación (1, 2–3, 4–7,…), en escalas **logarítmicas**.`,
              widget: {
                kind: 'graph', xmin: -0.5, xmax: 10.5, ymin: -2, ymax: 3.4, grid: false, height: 280, axes: { xlabel: "tamaño de la avalancha (inicio de la banda)", ylabel: "contar por tamaño de unidad (potencia de 10)", xticks: 1, yticks: 1, xfmt: (v) => String(2 ** v), xAt: -0.5, yAt: -2 },
                params: { b: { min: 0, max: 9, step: 1, value: 3, label: "banda", color: 'violet', format: (v) => `${2 ** v}–${2 ** (v + 1) - 1}` } },
                extra: ({ plot, p, s }) => { const out = []; for (let b = 0; b <= 10; b++) { const n = AVAL.filter((x) => x >= 2 ** b && x < 2 ** (b + 1)).length; if (!n) continue; const y = Math.log10(n / 2 ** b); out.push(s('rect', { x: plot.X(b - 0.35), y: plot.Y(y), width: plot.X(0.7) - plot.X(0), height: plot.Y(-2) - plot.Y(y), rx: 3, class: b === p.b ? 'fl-coral' : 'fl-violet' })); } return out; },
                readout: (p) => { const n = AVAL.filter((x) => x >= 2 ** p.b && x < 2 ** (p.b + 1)).length, z = AVAL.filter((x) => x === 0).length; return `tamaños ${2 ** p.b}–${2 ** (p.b + 1) - 1}: **${n}** avalanchas · ${z} de los 4.000 granos desencadenados ninguno · mayor: derrumbes ${Math.max(...AVAL)}`; },
              },
              after: r`En escalas logarítmicas, las barras caen aproximadamente a lo largo de una línea recta: una **ley de potencia**. No existe un tamaño típico de avalancha. La mayoría de los granos no hacen nada, algunos provocan pequeños deslizamientos y, ocasionalmente, un grano desencadena una avalancha que barre toda la pila.`,
            },
            {
              type: 'mcq',
              title: "Criticidad autoorganizada",
              prompt: r`Nadie ajustó el montón de arena para producir avalanchas de ley potencial: una caída constante lo lleva allí por sí solo y lo mantiene allí. Bak llamó a esto **criticidad autoorganizada**. ¿Qué fenómeno real se ha comparado con él?`,
              choices: [
                { t: "Terremotos: la tensión aumenta lentamente y se libera en terremotos de todos los tamaños, siguiendo una ley de potencia.", ok: true },
                { t: "Un reloj de péndulo", why: "Un reloj es regular y predecible, lo opuesto a un sistema crítico con eventos de todos los tamaños." },
                { t: "Agua hirviendo en una tetera a exactamente 100 °C.", why: "La ebullición no necesita ajustes, pero no produce ráfagas de todos los tamaños con una distribución de ley de potencia." },
              ],
              explain: r`Los tamaños de los terremotos siguen la ley de potencia de Gutenberg-Richter, y los incendios forestales, las erupciones solares e incluso las caídas del mercado de valores se han modelado con el mismo espíritu. La lección del montón de arena: un sistema impulsado lentamente puede organizarse hasta el borde, donde el siguiente pequeño empujón podría no hacer nada o desencadenar una catástrofe.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una pila unidimensional",
              prompt: r`Una fila de 5 celdas vacías. Una celda con **2** o más granos se cae, enviando un grano a cada lado (los granos que salen de los extremos se pierden). Dejas caer 6 granos, uno a la vez, en la celda **del medio**, dejando que termine cada avalancha. ¿Cuántos granos se caen de las puntas en total?`,
              answer: 2,
              wrong: [{ v: 0, why: "Pruébalo paso a paso: el 4º grano ya desencadena una avalancha que llega a ambos extremos." }, { v: 4, why: "Ésa es la cantidad de personas que permanecen en la fila. La pregunta es cuántos se caen." }],
              hint: r`Cada celda puede contener como máximo 1 grano cuando la fila es estable, por lo que la fila nunca puede contener más de 5.`,
              explain: r`Repasándolo (en cualquier orden, según la propiedad abeliana): después de 3 granos, la fila es $0,1,1,1,0$; el 4º desencadena derribos que terminan en $1,1,0,1,1$; el quinto llena el medio hasta $1,1,1,1,1$; el 6 desencadena una larga avalancha que termina nuevamente en $1,1,0,1,1$. Tiene 4 granos, por lo que $6 - 4 = 2$ se cayó.`,
            },
          ],
          recap: [
            "Un cuadrado con 4 o más granos se cae, dando uno a cada vecino.",
            "El montón final no depende del orden de derribos (propiedad abeliana).",
            "Los tamaños de las avalanchas siguen una ley potencial: la criticidad autoorganizada.",
          ],
        },
        {
          id: 'schelling',
          title: "El modelo de segregación de Schelling",
          summary: "Preferencias leves, patrones fuertes.",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Monedas en un tablero de ajedrez",
              body: r`En 1971, el economista Thomas Schelling movió monedas de dos colores alrededor de un tablero de ajedrez para modelar una ciudad. Las reglas:
- cada agente (moneda) mira a sus hasta 8 vecinos;
- es **feliz** si al menos una fracción $t$ de sus casillas vecinas ocupadas tiene su propio color, y **infeliz** en caso contrario;
- los agentes descontentos se mueven a un cuadrado vacío aleatorio.

Repita hasta que (quizás) todos estén contentos. El umbral $t$ mide con qué intensidad los agentes desean vecinos como ellos.`,
            },
            {
              type: 'numeric',
              title: "¿Cuántos como yo?",
              prompt: r`Un agente tiene 8 casillas vecinas ocupadas y un umbral de $t = \frac13$. ¿Cuál es el menor número de vecinos de su propio color que lo mantiene feliz?`,
              answer: 3,
              wrong: [{ v: 2, why: r`$\frac28 = 25\%$, que es menos de un tercio.` }, { v: 4, why: r`Eso funciona, pero $\frac38 = 37.5\%$ ya representa al menos un tercio.` }],
              explain: r`$\frac{8}{3} \approx 2.67$, por lo que necesita **3** vecinos similares ($37.5\%$). Este agente estaría perfectamente feliz siendo parte de una minoría en su calle.`,
            },
            {
              type: 'mcq',
              title: "Predecir la ciudad",
              prompt: r`Comience con los dos colores esparcidos al azar (en promedio, aproximadamente la mitad de los vecinos de cada agente coinciden). Cada agente se contenta con ser una **minoría** y necesita solo $t = 30\%$ de vecinos como él. ¿Qué esperas después de que los movimientos se calmen?`,
              choices: [
                { t: "vecindades claramente separado: alrededor de tres cuartas partes de los vecinos acaban coincidiendo", ok: true },
                { t: "Todavía hay buena mezcla: a nadie le importa estar en minoría", why: "Sorprendentemente no. Pruébelo en la siguiente pantalla." },
                { t: "Separación completa: cada vecino coincide", why: "Segrega fuertemente, pero no completamente: no hay presión para mudarse una vez que estás contento." },
              ],
              explain: r`La sorpresa de Schelling: las preferencias individuales leves producen una fuerte segregación colectiva. Cada movimiento de un agente descontento hace que su antiguo vecindad se parezca un poco menos y, a su vez, puede hacer que otros agentes se sientan infelices, una cascada que clasifica la ciudad.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Dirige la ciudad",
              prompt: r`Una ciudad de 30×30: dos grupos (coral y azul) y un 10% de casillas vacías. Elige el umbral de tolerancia y recorre 30 rondas de movimientos. Encuentra el umbral **más bajo** para el cual la ciudad final está segregada en más del **70%** (los vecinos de los agentes los coinciden, en promedio).`,
              widget: {
                kind: 'graph', equal: true, xmin: 0, xmax: 30, ymin: 0, ymax: 30, grid: false, axes: false, maxWidth: 380, pad: 6,
                params: { t: { min: 0, max: 0.8, step: 0.05, value: 0.2, label: "umbral t", color: 'violet', format: (v) => `${Math.round(v * 100)}%` }, r: { min: 0, max: 30, step: 1, value: 30, label: "redondo", color: 'ink' } },
                extra: ({ plot, p, s }) => { const F = schelling(p.t)[p.r], w = plot.X(1) - plot.X(0), hh = plot.Y(0) - plot.Y(1), d = ['', '', '']; for (let i = 0; i < F.g.length; i++) { const v = F.g[i]; if (!v) continue; d[v] += `M${(plot.X(i % SCH) + 1).toFixed(1)} ${(plot.Y(((i / SCH) | 0) + 1) + 1).toFixed(1)}h${(w - 2).toFixed(2)}v${(hh - 2).toFixed(2)}h${(2 - w).toFixed(2)}Z`; } return [s('path', { d: d[1], class: 'fl-coral' }), s('path', { d: d[2], class: 'fl-blue' })]; },
                readout: (p) => { const F = schelling(p.t)[p.r]; return `ronda ${p.r}: vecinos que coinciden con **${Math.round(F.sim * 100)}%** en promedio · **${F.unhappy}** agentes descontentos`; },
                goal: (p) => Math.abs(p.t - 0.3) < 0.01 && p.r === 30,
                hint: "Deje la ronda en 30 y suba el umbral un paso a la vez desde 0.",
                solution: { t: 0.3, r: 30 },
              },
              explain: r`En $t = 30\%$ la ciudad termina aproximadamente **74%** segregada, desde un comienzo aleatorio de aproximadamente 49%; con un 25% apenas cambia (58%). Si sube más, se ordenará casi por completo. Pero más allá del 75%, muchos agentes están descontentos y siguen moviéndose y nunca se asientan: la ciudad sigue agitada y mezclada.`,
            },
            {
              type: 'mcq',
              title: "Un punto de inflexión",
              prompt: r`Entre los umbrales del 25% y el 30%, la ciudad final salta de una segregación leve a una segregación fuerte. ¿Qué sugiere este cambio brusco?`,
              choices: [
                { t: "Pequeños cambios en las actitudes individuales pueden desencadenar grandes cambios en el patrón general", ok: true },
                { t: "La simulación debe tener un error.", why: "Las transiciones bruscas son típicas de sistemas en los que cada cambio afecta a sus vecinos: un movimiento puede desencadenar una cascada de otros." },
                { t: "Las personas con un 30% tienen muchos más prejuicios que con un 25%", why: "Las preferencias individuales apenas difieren. Es el resultado colectivo lo que cambia drásticamente." },
              ],
              explain: r`Al igual que una transición de fase en física, el estado colectivo puede cambiar abruptamente una vez que se cruza un umbral. Schelling llamó a esto el problema de los **micromotivos y el macrocomportamiento**: no se puede deducir el comportamiento de un sistema a partir de los deseos de sus partes.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Qué puedes concluir?",
              prompt: r`Se observa que una ciudad está fuertemente segregada. Según el modelo de Schelling, ¿qué conclusión está justificada?`,
              choices: [
                { t: "Una fuerte segregación no prueba que los individuos tengan preferencias fuertes: las suaves pueden producirlas", ok: true },
                { t: "Sus residentes deben preferir fuertemente a vecinos como ellos.", why: "El modelo muestra que una fuerte segregación puede surgir de preferencias tan leves como \"al menos el 30% como yo\"." },
                { t: "La segregación es inofensiva, ya que proviene de preferencias leves.", why: "El modelo no dice nada sobre el daño, y la segregación real también tiene otras causas como la discriminación y los ingresos." },
              ],
              explain: r`El modelo no dice qué causa la segregación en una ciudad real: para eso se necesitan datos. Lo que muestra es que el patrón por sí solo no puede indicar la fuerza de los motivos detrás de él. Schelling compartió el Premio Nobel de Economía de 2005, en parte por esta idea.`,
            },
          ],
          recap: [
            "Los agentes se mueven si menos de una fracción t de sus vecinos los igualan.",
            "Incluso t = 30% produce aproximadamente un 74% de segregación desde un inicio aleatorio.",
            "Las preferencias individuales leves pueden producir patrones colectivos fuertes.",
          ],
        },
      ],
    },
  ],
};
