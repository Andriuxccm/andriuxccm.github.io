import { fix } from '../lib/svg.js';

const r = String.raw;
const PHI = (1 + Math.sqrt(5)) / 2;
// live readouts keep a fixed 2 decimals, so they never change length (DESIGN.md, Live numbers)
const f2 = (v) => fix(v, 2);

// a regular n-gon with side 1, one vertex at the origin, first edge leaving at angle th (radians)
function ngon(n, th) {
  const pts = [[0, 0]];
  let x = 0, y = 0, a = th;
  for (let i = 0; i < n - 1; i++) {
    x += Math.cos(a);
    y += Math.sin(a);
    pts.push([x, y]);
    a += (2 * Math.PI) / n;
  }
  return pts;
}
const interior = (n) => ((n - 2) * 180) / n;

// Penrose rhombus tiling by repeatedly subdividing Robinson triangles
function penrose(levels) {
  const C = (re, im) => ({ re, im });
  const add = (a, b) => C(a.re + b.re, a.im + b.im), sub = (a, b) => C(a.re - b.re, a.im - b.im), mul = (a, k) => C(a.re * k, a.im * k);
  let tris = [];
  for (let i = 0; i < 10; i++) {
    let B = C(Math.cos(((2 * i - 1) * Math.PI) / 10), Math.sin(((2 * i - 1) * Math.PI) / 10));
    let D = C(Math.cos(((2 * i + 1) * Math.PI) / 10), Math.sin(((2 * i + 1) * Math.PI) / 10));
    if (i % 2 === 0) [B, D] = [D, B];
    tris.push([0, C(0, 0), B, D]);
  }
  for (let l = 0; l < levels; l++) {
    const next = [];
    for (const [c, A, B, D] of tris) {
      if (c === 0) {
        const P = add(A, mul(sub(B, A), 1 / PHI));
        next.push([0, D, P, B], [1, P, D, A]);
      } else {
        const Q = add(B, mul(sub(A, B), 1 / PHI));
        const R = add(B, mul(sub(D, B), 1 / PHI));
        next.push([1, R, D, A], [1, Q, R, B], [0, R, Q, A]);
      }
    }
    tris = next;
  }
  return tris;
}

const polyPath = (plot, pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('') + 'Z';
// quadrilateral ABCD (A, B fixed): is it simple, and is it convex?
function quadInfo(P) {
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const segX = (p1, p2, p3, p4) => cr(p3, p4, p1) * cr(p3, p4, p2) < 0 && cr(p1, p2, p3) * cr(p1, p2, p4) < 0;
  const simple = !segX(P[0], P[1], P[2], P[3]) && !segX(P[1], P[2], P[3], P[0]);
  const turns = [0, 1, 2, 3].map((i) => cr(P[i], P[(i + 1) % 4], P[(i + 2) % 4]));
  return { simple, convex: turns.every((t) => t > 0) || turns.every((t) => t < 0) };
}
// frieze patterns: [name, period, transforms]
const FRIEZES = [
  ["salto", 1, [(x, y) => [x, y]]],
  ["paso", 2, [(x, y) => [x, y], (x, y) => [x + 1, -y]]],
  ["silenciar", 2, [(x, y) => [x, y], (x, y) => [2 - x, y]]],
  ["salto giratorio", 2, [(x, y) => [x, y], (x, y) => [2 - x, -y]]],
  ["sidle giratorio", 4, [(x, y) => [x, y], (x, y) => [2 - x, y], (x, y) => [x + 2, -y], (x, y) => [4 - x, -y]]],
  ["saltar", 1, [(x, y) => [x, y], (x, y) => [x, -y]]],
  ["salto giratorio", 2, [(x, y) => [x, y], (x, y) => [x, -y], (x, y) => [2 - x, y], (x, y) => [2 - x, -y]]],
];
const FLAG = [[0.15, 0.1], [0.15, 0.9], [0.8, 0.72], [0.38, 0.56], [0.38, 0.1]];
// all domino tilings of a 2 × n strip, as strings of V (one upright) and H (two lying flat)
const dominoTilings = (n) => (n === 0 ? [''] : n === 1 ? ['V'] : [...dominoTilings(n - 1).map((t) => 'V' + t), ...dominoTilings(n - 2).map((t) => 'H' + t)]);

// corners of three regular polygons that close up exactly, and whether each extends to a whole tiling
const cornerFits = (ns) => Math.abs(ns.reduce((t, n) => t + interior(n), 0) - 360) < 1e-6;
const cornerTiles = (ns) => ['3.12.12', '4.6.12', '4.8.8', '6.6.6'].includes([...ns].sort((a, b) => a - b).join('.'));

export default {
  id: 'tilings',
  subject: 'math',
  title: "Teselaciones y patrones",
  level: "Intermedio",
  cover: 'tilings',
  tagline: "Qué formas tejan el plano, los trucos de Escher, los frisos y los patrones que nunca se repiten.",
  description: r`Los suelos de baños, los panales, los mosaicos islámicos y los grabados de Escher resuelven el mismo rompecabezas: cubrir una superficie plana sin espacios ni superposiciones. Descubra por qué solo hay tres mosaicos de polígonos regulares, por qué la simetría quíntuple no se puede repetir, los siete tipos de friso, los asombrosos mosaicos que nunca se repiten y cómo diseñar su propio mosaico de Escher.`,
  prereq: "Geometría: demostraciones visuales",
  chapters: [
    {
      title: "Cubriendo el avión",
      summary: "Alicatados regulares y semirregulares.",
      lessons: [
        {
          id: 'regular',
          title: "Azulejos regulares",
          summary: "¿Por qué sólo funcionan tres polígonos?",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Encuentro en un punto",
              body: r`Un **mosaico** cubre el plano con formas, sin dejar espacios ni superposiciones. Intenta crear mosaicos con copias de un único **polígono regular** (todos los lados y ángulos iguales). En cada esquina, los ángulos que se encuentran deben sumar exactamente 360°. Cambia el número de lados.`,
              widget: {
                kind: 'graph', equal: true, xmin: -2.6, xmax: 2.6, ymin: -2.6, ymax: 2.6, grid: false, axes: false, maxWidth: 420,
                params: { n: { min: 3, max: 12, step: 1, value: 5, label: "lados", color: 'blue', format: (v) => `${v}` } },
                extra: ({ plot, p, s }) => {
                  const a = interior(p.n), fit = 360 / a, k = Math.floor(fit + 1e-9);
                  const exact = Math.abs(fit - Math.round(fit)) < 1e-9;
                  const els = [];
                  const path = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('') + 'Z';
                  const cls = ['fl-blue-soft', 'fl-teal-soft', 'fl-amber-soft', 'fl-violet-soft', 'fl-pink-soft', 'fl-coral-soft'];
                  for (let j = 0; j < k; j++) els.push(s('path', { d: path(ngon(p.n, (j * a * Math.PI) / 180)), class: cls[j % cls.length], stroke: 'var(--ink)', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
                  if (!exact) els.push(s('path', { d: path(ngon(p.n, (k * a * Math.PI) / 180)), fill: 'var(--coral)', opacity: 0.25, stroke: 'var(--coral)', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }));
                  els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 5, class: 'fl-ink' }));
                  return els;
                },
                readout: (p) => {
                  const a = interior(p.n), fit = 360 / a;
                  return Math.abs(fit - Math.round(fit)) < 1e-9
                    ? r`Cada ángulo es $${f2(a)}°$ y $${Math.round(fit)} \times ${f2(a)}° = 360°$: **¡se mosaico!**`
                    : r`Cada ángulo es $${f2(a)}°$ y $360 / ${f2(a)} = ${f2(fit)}$ no es un número entero, por lo que hay un espacio (la copia discontinua se superpondría).`;
                },
              },
              after: r`Solo funcionan los **triángulos** (6 en una esquina), los **cuadrados** (4) y los **hexágonos** (3). Para 7 o más lados, cada ángulo tiene más de 120°, por lo que caben menos de 3, pero necesitas al menos 3 para rodear un punto.`,
            },
            {
              type: 'numeric',
              title: "Ángulos interiores",
              prompt: r`El ángulo interior de un gon $n$ normal es $\dfrac{(n - 2) \times 180°}{n}$. ¿Qué es para un pentágono regular?`,
              unit: '°',
              answer: 108,
              wrong: [{ v: 72, why: r`Ese es el ángulo **exterior**, $360°/5$. El ángulo interior es $180° - 72°$.` }, { v: 540, why: "Esa es la suma de los cinco ángulos. Dividir por 5." }],
              explain: r`$\dfrac{3 \times 180°}{5} = 108°$. Tres pentágonos forman 324° (un espacio de 36°) y cuatro forman 432° (superposición), por lo que los pentágonos no pueden formar mosaicos solos.`,
            },
            {
              type: 'numeric',
              title: "¿Qué polígono?",
              prompt: r`Un polígono regular tiene ángulos interiores de $140°$. ¿Cuántos lados tiene?`,
              answer: 9,
              wrong: [{ v: 7, why: r`El ángulo de un heptágono es $\frac{5 \times 180°}{7} \approx 128.6°$.` }, { v: 40, why: r`$40°$ es el ángulo exterior, $180° - 140°$. Los ángulos exteriores suman $360°$.` }],
              hint: r`Cada ángulo exterior es $180° - 140° = 40°$ y los ángulos exteriores de cualquier polígono suman $360°$.`,
              explain: r`El ángulo exterior es $40°$, y caminar una vez alrededor de un polígono te lleva a través de $360°$, por lo que hay lados $\frac{360}{40} = 9$: un nonágono. Dado que $360 / 140$ no es un número entero, los noágonos no se pueden colocar en mosaico.`,
            },
            {
              type: 'mcq',
              title: "Muy poco, demasiado",
              prompt: r`Tres pentágonos regulares en una esquina dejan un espacio $36°$. ¿Qué sucede si cierras la brecha doblando los pentágonos hacia afuera del avión y continúas?`,
              choices: [
                { t: "Se cierran formando una bola: un dodecaedro.", ok: true },
                { t: "Después de todo, hacen un mosaico plano.", why: "Plegarlos los saca del avión. Las esquinas con menos de 360° curvan la superficie como una esfera." },
                { t: "Se superponen y fallan", why: "Plegados, 3 pentágonos encajan perfectamente en cada esquina y se cierran después de 12 pentágonos." },
              ],
              explain: r`Las esquinas con **menos** de 360° doblan la superficie formando una bola: 12 pentágonos forman un dodecaedro. Las esquinas con **más** que 360° hacen que la superficie se riza como una hoja de lechuga: ese es el **plano hiperbólico**, donde 7 triángulos pueden encontrarse en cada esquina. Las impresiones *Circle Limit* de M. C. Escher muestran mosaicos del plano hiperbólico.`,
            },
            {
              type: 'numeric',
              title: "Una esquina de doce lados",
              prompt: r`¿Cuál es cada ángulo interior de un góndola regular de 12?`,
              unit: '°',
              answer: 150,
              explain: r`$\frac{(12 - 2) \times 180°}{12} = 150°$. Dos de ellos salen de $60°$, exactamente espacio para un triángulo: ese es el mosaico 3.12.12.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Por qué hexágonos?",
              prompt: r`Las abejas construyen células hexagonales. De los tres mosaicos regulares, ¿qué tienen de especial los hexágonos?`,
              choices: [
                { t: "Encierran la mayor área para una cantidad determinada de pared.", ok: true },
                { t: "Son la única forma que los mosaicos", why: "Los triángulos y cuadrados también recubren el avión." },
                { t: "Ellos usan la mayor cantidad de cera.", why: "Lo contrario: para un área de celda determinada, los hexágonos necesitan la menor cantidad de pared." },
              ],
              explain: r`Entre todas las formas de dividir el plano en celdas de áreas iguales, el panal hexagonal utiliza la menor longitud total de pared. Esta "conjetura del panal" fue finalmente demostrada por Thomas Hales en 1999. Las abejas salvan la cera y la evolución encontró la respuesta mucho antes que los matemáticos.`,
            },
          ],
          recap: [
            "En un mosaico, los ángulos que se encuentran en cada esquina suman 360°.",
            r`Ángulo interior regular del gon $n$: $\frac{(n-2) \cdot 180°}{n}$.`,
            "Sólo los triángulos, cuadrados y hexágonos se colocan solos.",
          ],
        },
        {
          id: 'semiregular',
          title: "Mezclando polígonos",
          summary: "Azulejos semirregulares",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Octágonos y cuadrados",
              body: r`Permitir diferentes polígonos regulares, con el **Mismo arreglo en cada esquina.**. Aquí cada esquina tiene un cuadrado y dos octágonos:`,
              widget: {
                kind: 'figure', w: 400, h: 260, maxWidth: 420, label: "Mosaico de octágonos y cuadrados.",
                draw: ({ s }) => {
                  const a = 30, w = a * (1 + Math.SQRT2), els = [];
                  for (let i = -1; i < 7; i++) for (let j = -1; j < 5; j++) {
                    const cx = 20 + i * w, cy = 10 + j * w, h = w / 2, q = a / 2;
                    els.push(s('path', { d: `M${cx - q} ${cy - h} L${cx + q} ${cy - h} L${cx + h} ${cy - q} L${cx + h} ${cy + q} L${cx + q} ${cy + h} L${cx - q} ${cy + h} L${cx - h} ${cy + q} L${cx - h} ${cy - q} Z`, class: 'fl-blue-soft', stroke: 'var(--ink)', 'stroke-width': 2 }));
                    const sx = cx + h, sy = cy + h, d = a / Math.SQRT2;
                    els.push(s('path', { d: `M${sx} ${sy - d} L${sx + d} ${sy} L${sx} ${sy + d} L${sx - d} ${sy} Z`, class: 'fl-amber', stroke: 'var(--ink)', 'stroke-width': 2 }));
                  }
                  return els;
                },
              },
              after: r`Esto está escrito **4.8.8**: al rodear cada esquina, te encuentras con un cuadrado (4 lados), luego un octágono (8), luego otro octágono (8).`,
            },
            {
              type: 'numeric',
              title: "Revisa la esquina",
              prompt: r`Comprueba que 4.8.8 funcione: ¿cuál es el total de los ángulos en cada esquina? (El ángulo de un octágono regular es de 135°.)`,
              unit: '°',
              answer: 360,
              wrong: [{ v: 270, why: r`Hay **dos** octágonos: $90° + 135° + 135°$.` }, { v: 225, why: r`Suma los tres ángulos: $90 + 135 + 135$.` }],
              explain: r`$90° + 135° + 135° = 360°$ ✓. Existen exactamente 8 de estos mosaicos **semiregulares** (de Arquímedes), que utilizan triángulos, cuadrados, hexágonos, octágonos y 12 gónos. Kepler los catalogó en 1619.`,
            },
            {
              type: 'numeric',
              title: "Llenar el hueco",
              prompt: r`Una esquina tiene un cuadrado ($90°$) y un hexágono regular ($120°$). Un polígono regular más llena exactamente el ángulo restante. ¿Cuántos lados tiene?`,
              answer: 12,
              wrong: [{ v: 6, why: r`La brecha es $360° - 90° - 120° = 150°$, más grande que la $120°$ de un hexágono.` }, { v: 150, why: r`$150°$ es el ángulo. ¿Qué polígono regular tiene ángulos de $150°$?` }, { v: 8, why: r`El ángulo de un octágono es $135°$, pero el espacio es $150°$.` }],
              hint: r`El espacio es $150°$, por lo que el ángulo exterior es $30°$.`,
              explain: r`La brecha es $150°$, el ángulo de un 12-gon regular (ángulo exterior $30°$ y $360 / 30 = 12$). La esquina **4.6.12** realmente se extiende a un hermoso mosaico semirregular de cuadrados, hexágonos y 12 gónos.`,
            },
            { /*ix:tilings.semiregular*/
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Construir un rincón",
              body: r`Elige tres polígonos regulares para que se encuentren en una esquina. Se colocan uno al lado del otro alrededor del punto negro; se muestra un espacio en ámbar y una superposición en coral discontinuo. Encuentra una esquina que se cierre exactamente y use un **pentágono**.`,
              widget: {
                kind: 'graph', stackSliders: true, equal: true, xmin: -3.9, xmax: 3.9, ymin: -3.9, ymax: 3.9, grid: false, axes: false, maxWidth: 420,
                params: {
                  a: { min: 3, max: 12, step: 1, value: 4, label: "azul: lados", color: 'blue', format: (v) => `${v}` },
                  b: { min: 3, max: 12, step: 1, value: 5, label: "verde azulado: lados", color: 'teal', format: (v) => `${v}` },
                  c: { min: 3, max: 12, step: 1, value: 6, label: "violeta: lados", color: 'violet', format: (v) => `${v}` },
                },
                extra: ({ plot, p, s }) => {
                  const ns = [p.a, p.b, p.c], total = ns.reduce((t, n) => t + interior(n), 0), cls = ['fl-blue-soft', 'fl-teal-soft', 'fl-violet-soft'];
                  let th = 0;
                  const polys = ns.map((n) => { const pts = ngon(n, (th * Math.PI) / 180); th += interior(n); return pts; });
                  // zoom so the three polygons fill the picture (sides of 1 are tiny next to a 12-gon's reach)
                  const all = polys.flat().concat([[0, 0]]), xs = all.map((q) => q[0]), ys = all.map((q) => q[1]);
                  const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
                  const k = Math.min(1.7, 3.2 / (Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) / 2));
                  const T = ([x, y]) => [plot.X((x - cx) * k), plot.Y((y - cy) * k)];
                  const path = (pts) => pts.map((q, i) => { const [x, y] = T(q); return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; }).join('') + 'Z';
                  const els = polys.map((pts, j) => s('path', j === 2 && total > 360 + 1e-6
                    ? { d: path(pts), fill: 'var(--coral)', 'fill-opacity': 0.25, stroke: 'var(--coral)', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }
                    : { d: path(pts), class: cls[j], stroke: 'var(--ink)', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
                  // the gap left at the corner, as an amber wedge
                  if (total < 360 - 1e-6) {
                    const wedge = [[0, 0]];
                    for (let i = 0; i <= 24; i++) { const a = ((total + ((360 - total) * i) / 24) * Math.PI) / 180; wedge.push([0.55 * Math.cos(a), 0.55 * Math.sin(a)]); }
                    els.push(s('path', { d: path(wedge), fill: 'var(--amber)', opacity: 0.55 }));
                  }
                  const [ox, oy] = T([0, 0]);
                  els.push(s('circle', { cx: ox, cy: oy, r: 5, class: 'fl-ink' }));
                  return els;
                },
                readout: (p) => {
                  const ns = [p.a, p.b, p.c], total = ns.reduce((t, n) => t + interior(n), 0);
                  const sum = r`$${ns.map((n) => f2(interior(n))).join(' + ')} = ${f2(total)}^\circ$`;
                  if (!cornerFits(ns)) return `${sum} · ${total < 360 ? "una brecha de" : "una superposición de"} ${f2(Math.abs(total - 360))}°`;
                  return `${sum} · ¡se cierra! ${cornerTiles(ns) ? "Y este rincón se extiende a todo un mosaico." : "¿Pero puede continuar el patrón?"}`;
                },
                goal: (p) => cornerFits([p.a, p.b, p.c]) && [p.a, p.b, p.c].includes(5),
                hint: r`El ángulo de un pentágono es $108°$. Dos de ellos salen de $144°$: ¿qué polígono tiene ese ángulo?`,
                solution: { a: 5, b: 5, c: 10 },
              },
              explain: r`$108° + 108° + 144° = 360°$: dos pentágonos y un decágono se cierran alrededor de un punto. Sin embargo, **5.5.10 no puede colocar el avión en mosaico**. Mira un pentágono: en cada una de sus esquinas, los dos vecinos a lo largo de sus bordes deben ser un pentágono y un decágono. Entonces, al caminar alrededor del pentágono, sus vecinos de arista alternan pentágono, decágono, pentágono, decágono... lo cual es imposible alrededor de **cinco** aristas. Agregar 360° es necesario pero no suficiente; las esquinas también tienen que encajar en todas partes.`,
            },
            {
              type: 'mcq',
              title: "¿Cuántos?",
              prompt: r`Los mosaicos formados por polígonos regulares donde cada esquina se ve exactamente igual, utilizando **dos o más** tipos de polígonos, se denominan semirregulares (de Arquímedes). ¿Cuántos hay?`,
              choices: [
                { t: r`8`, ok: true },
                { t: r`3`, why: r`Ese es el número de mosaicos **regulares** (triángulos, cuadrados, hexágonos).` },
                { t: r`infinitamente muchos`, why: r`La condición de 360° en cada esquina permite sólo unas pocas combinaciones.` },
              ],
              explain: r`Hay exactamente **8**, enumerados completamente por primera vez por Kepler en 1619. Junto con los 3 mosaicos regulares, eso hace los 11 "mosaicos de Arquímedes" donde cada vértice es idéntico.`,
            },
            {
              type: 'numeric',
              title: "Completa el vértice",
              prompt: r`En un vértice se encuentran tres triángulos equiláteros y un cuadrado. Un polígono regular más llena el espacio exactamente. ¿Cuántos lados tiene?`,
              answer: 4,
              wrong: [{ v: 3, why: r`La brecha es $360° - 3 \times 60° - 90° = 90°$, demasiado grande para el $60°$ de un triángulo.` }],
              explain: r`La brecha es $360° - 180° - 90° = 90°$: otro cuadrado. Tres triángulos y dos cuadrados se pueden organizar de dos maneras, 3.3.3.4.4 (filas de triángulos entre filas de cuadrados) y 3.3.4.3.4 (el mosaico "cuadrado chato"), y ambos se encuentran entre los ocho mosaicos semirregulares.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Triángulos y 12 gons.",
              prompt: r`¿La disposición de las esquinas **3.12.12** (un triángulo y dos 12 gonos regulares) suman 360°? El ángulo de un góndola regular es de 150°.`,
              cols: 2,
              choices: [
                { t: "si", ok: true },
                { t: 'No', why: r`$60° + 150° + 150° = 360°$.` },
              ],
              explain: r`$60° + 150° + 150° = 360°$ ✓, y realmente se extiende hasta un mosaico completo (12 góndos con triángulos en los espacios). Pero tenga cuidado: algunas esquinas suman 360° pero **no** pueden extenderse por todo el plano. Por ejemplo, 5.5.10 se ajusta alrededor de un punto ($108 + 108 + 144 = 360$), pero el patrón se rompe a medida que continúa.`,
            },
          ],
          recap: [
            "Los mosaicos semirregulares utilizan varios polígonos regulares con la misma disposición en cada esquina.",
            "Notación como la 4.8.8 enumera los polígonos alrededor de una esquina.",
            "Hay exactamente 8 mosaicos semirregulares. Los ángulos que suman 360° son necesarios, pero no suficientes.",
          ],
        },
      ],
    },
    {
      title: "Simetría y sorpresa",
      summary: "Patrones repetitivos y no repetitivos.",
      lessons: [
        {
          id: 'symmetry',
          title: "Simetrías de patrones",
          summary: "¿Por qué no existe una simetría quíntuple?",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Cuatro formas de mover un patrón",
              body: r`Un patrón repetido se puede mover sobre sí mismo de cuatro maneras:
- **Traducción**: deslízalo.
- **Rotación**: girarlo alrededor de un punto.
- **Reflejo**: voltéalo en una línea de espejo.
- **Reflejo de deslizamiento**: refleja y luego deslízate a lo largo de la línea del espejo, como un rastro de huellas.

Cada patrón de papel tapiz que se repite tiene una de exactamente **17** combinaciones de estas simetrías, y los azulejos del palacio de la Alhambra en España muestran muchas de ellas.`,
            },
            { /*anim:tilings*/
              type: 'explain',
              kicker: "Explora",
              title: "Mover un patrón sobre sí mismo",
              body: r`Cuatro patrones de bordes, cada uno construido a partir de la misma banderita. Observa una {coral:copia} de cada movimiento de patrón y aterrice exactamente en el {blue:original}.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.3, xmax: 12.3, ymin: -1.3, ymax: 1.3, grid: false, axes: false, clipExtra: true,
                animate: { param: 't', speed: 0.55, max: 12, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const k = Math.floor(p.t / 3) % 4, u = Math.min(1, Math.max(0, ((p.t % 3) - 0.5) / 1.8)), e = u * u * (3 - 2 * u), els = [];
                  // the flag: a pole with a pennant, deliberately lopsided
                  const FLAG = [[0, -0.7], [0.12, -0.7], [0.12, 0.25], [0.75, 0.45], [0.12, 0.7], [0, 0.7]];
                  const tf = (pts, f) => pts.map(f);
                  // each pattern lists its flags as functions of a point; period 2 along x
                  const pats = [
                    (i) => [tf(FLAG, ([x, y]) => [x + i, y])],
                    (i) => [tf(FLAG, ([x, y]) => [x + 2 * i + 0.1, y]), tf(FLAG, ([x, y]) => [2 * i + 1.9 - x, y])],
                    (i) => [tf(FLAG, ([x, y]) => [x + 2 * i + 0.1, y]), tf(FLAG, ([x, y]) => [2 * i + 1.9 - x, -y])],
                    (i) => [tf(FLAG, ([x, y]) => [x + 2 * i + 0.1, y]), tf(FLAG, ([x, y]) => [x + 2 * i + 1.1, -y])],
                  ];
                  const moves = [
                    ([x, y]) => [x + e, y],
                    ([x, y]) => [6 + (x - 6) * Math.cos(Math.PI * e), y],
                    ([x, y]) => [6 + (x - 6) * Math.cos(Math.PI * e) - y * Math.sin(Math.PI * e), (x - 6) * Math.sin(Math.PI * e) + y * Math.cos(Math.PI * e)],
                    ([x, y]) => [x + e, y * Math.cos(Math.PI * e)],
                  ];
                  const draw = (pts, o) => s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('') + 'Z', 'stroke-linejoin': 'round', ...o });
                  const n = k === 0 ? 14 : 7;
                  for (let i = -1; i < n; i++) pats[k](i).forEach((f) => els.push(draw(f, { class: 'fl-blue', opacity: 0.35 })));
                  for (let i = -1; i < n; i++) pats[k](i).forEach((f) => els.push(draw(f.map(moves[k]), { fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2.5 })));
                  if (k === 1) els.push(s('line', { x1: plot.X(6), x2: plot.X(6), y1: plot.Y(-1.2), y2: plot.Y(1.2), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }));
                  if (k === 2) els.push(s('circle', { cx: plot.X(6), cy: plot.Y(0), r: 5, class: 'fl-ink' }));
                  if (k === 3) els.push(s('line', { x1: plot.X(-0.3), x2: plot.X(12.3), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }));
                  return els;
                },
                readout: (p) => ["**Traducción**: deslízate un paso", "**Reflexión**: invierte la línea discontinua del espejo", "**Rotación**: media vuelta alrededor del punto", "**Reflejo de deslizamiento**: gira la línea discontinua *y* desliza medio paso"][Math.floor(p.t / 3) % 4],
              },
              after: r`Cada patrón aterriza exactamente sobre sí mismo después de su propio tipo de movimiento (y, como cada patrón de borde, también después de un simple deslizamiento). El patrón de deslizamiento, como un rastro de huellas, no tiene ninguna línea de espejo simple, pero el movimiento **y** el deslizamiento funciona. Los patrones a lo largo de una franja solo pueden usar estos cuatro movimientos (con medias vueltas como únicas rotaciones), razón por la cual solo hay siete tipos de friso.`,
            },
            {
              type: 'mcq',
              title: "Huellas",
              prompt: r`Un rastro de huellas en la arena se alterna de izquierda, derecha, izquierda, derecha. ¿Qué simetría arrastra el rastro sobre sí mismo, moviendo cada huella a la siguiente?`,
              choices: [
                { t: "Un reflejo deslizante", ok: true },
                { t: "una traducción", why: "Un tobogán mueve una huella izquierda sobre otra izquierda, dos pasos por delante. Para llegar a la siguiente huella, también necesitas un giro." },
                { t: "una rotacion", why: "Una rotación haría que la huella señalara en otra dirección." },
              ],
              explain: r`Refleja una huella izquierda en la línea que pasa por el medio del sendero y se convierte en una huella derecha; deslícelo hacia adelante y aterrizará en la siguiente impresión. Esa combinación es un **reflejo deslizante**.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Siete frisos",
              body: r`Un **friso** es un patrón que se repite en una dirección, como un borde en una pared. Sorprendentemente, sólo hay **siete** tipos diferentes de simetría que puede tener un friso. Los apodos (de John Conway) describen huellas. Pasa por ellos.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.4, xmax: 12.4, ymin: -1.3, ymax: 1.3, grid: false, axes: false, maxWidth: 620,
                params: { k: { min: 0, max: 6, step: 1, value: 0, label: "friso", color: 'violet', format: (v) => FRIEZES[v][0] } },
                extra: ({ plot, p, s }) => {
                  const [, P, T] = FRIEZES[p.k], els = [s('line', { x1: plot.X(-0.4), x2: plot.X(12.4), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--line-2)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' })];
                  for (let c = -1; c * P < 13; c++) T.forEach((f, i) => els.push(s('path', { d: polyPath(plot, FLAG.map(([x, y]) => { const [u, v] = f(x, y); return [u + c * P, v]; })), class: i % 2 ? 'fl-coral-soft' : 'fl-blue-soft', stroke: i % 2 ? 'var(--coral)' : 'var(--blue)', 'stroke-width': 2 })));
                  return els;
                },
                readout: (p) => ({
                  hop: "Sólo traducción.",
                  step: "Reflejos de deslizamiento: gira a lo largo de la línea central y luego deslízate. (¡Huellas!)",
                  sidle: "Líneas de espejo verticales.",
                  'spinning hop': "Medias vueltas sobre puntos de la línea central.",
                  'spinning sidle': "Espejos verticales y reflejos deslizantes, por lo que también medias vueltas.",
                  jump: "Un espejo horizontal a lo largo de la línea central.",
                  'spinning jump': "Espejos horizontales y verticales, por lo que también medias vueltas.",
                })[FRIEZES[p.k][0]],
              },
              after: r`Cada friso del mundo, desde la cerámica griega hasta las barandillas de hierro fundido, es uno de estos siete. El mismo razonamiento en dos direcciones se da en los 17 grupos de papeles pintados.`,
            },
            {
              type: 'mcq',
              title: "Nombra ese friso",
              prompt: r`¿Qué simetría tiene el borde $\ldots\ \mathsf{N\ N\ N\ N}\ \ldots$ (letra N mayúscula, repetida) además de la traducción?`,
              choices: [
                { t: "Medias vueltas (salto giratorio)", ok: true },
                { t: "Un espejo vertical (lateral)", why: "Refleja una N de izquierda a derecha y obtendrás И, una letra diferente." },
                { t: "Un espejo horizontal (salto)", why: "Voltee una N boca abajo en un espejo horizontal y obtendrá И nuevamente." },
                { t: "Ninguno (salto)", why: "Voltee la página: N todavía dice N." },
              ],
              explain: r`Gire N al revés (media vuelta) y seguirá siendo N, pero cualquier espejo lo convierte en И. Entonces, una fila de N es un **salto giratorio**. Filas de otras letras dan otros frisos: A A A es un sidle, B B B es un salto, H H H un salto giratorio.`,
            },
            {
              type: 'numeric',
              title: "Grupos de fondos de pantalla",
              prompt: r`Hay 7 tipos de simetría de patrones de friso (unidireccionales). ¿Cuántos tipos de simetría de patrones de **papel tapiz** (bidireccionales) existen?`,
              answer: 17,
              explain: r`Hay exactamente **17** grupos de papel tapiz, probados por Evgraf Fedorov en 1891. Los 17 se pueden encontrar en los azulejos de la Alhambra de Granada (aunque los expertos todavía debaten sobre algunos).`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "La restricción cristalográfica",
              prompt: r`Un patrón periódico (repetitivo) puede tener simetría rotacional de orden 2, 3, 4 o 6. ¿Qué orden es **imposible**?`,
              cols: 2,
              choices: [
                { t: '5', ok: true },
                { t: '3', why: "Los mosaicos triangulares tienen simetría rotacional triple." },
                { t: '4', why: "Una cuadrícula cuadrada tiene simetría rotacional cuádruple." },
                { t: '6', why: "Un panal tiene simetría rotacional de 6 veces." },
              ],
              explain: r`Los centros de rotación en un patrón repetido forman una red. Si existieran dos centros quíntuples, rotar uno sobre el otro generaría centros **más cercanos** que el par más cercano, lo cual es una contradicción. Por tanto, sólo son posibles los pedidos 1, 2, 3, 4 y 6. Esta **restricción cristalográfica** es la razón por la que se pensaba que la simetría quíntuple era imposible en los cristales... hasta 1982.`,
            },
          ],
          recap: [
            "Simetrías de patrones: traslación, rotación, reflexión y reflexión de deslizamiento.",
            "Hay exactamente 17 grupos de simetría de papel tapiz.",
            "Los patrones periódicos sólo pueden tener simetría rotacional de orden 2, 3, 4 o 6.",
          ],
        },
        {
          id: 'aperiodic',
          title: "Nunca repetir",
          summary: "Los azulejos de penrose y el einstein",
          icon: 'star',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Mosaico de penrose",
              body: r`En 1974, Roger Penrose encontró dos formas de rombo, una gruesa y otra delgada, que forman mosaicos en el plano, pero **sólo de forma no periódica**: no importa cómo las coloques (siguiendo reglas de coincidencia), el patrón nunca se repite. Míralo crecer dividiendo repetidamente cada mosaico en otros más pequeños.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1, xmax: 1, ymin: -1, ymax: 1, grid: false, axes: false, maxWidth: 420,
                params: { k: { min: 1, max: 6, step: 1, value: 4, label: "subdivisiones", color: 'violet', format: (v) => `${v}` } },
                extra: ({ plot, p, s }) => {
                  const P = (z) => `${plot.X(z.re).toFixed(1)} ${plot.Y(z.im).toFixed(1)}`;
                  return penrose(p.k).map(([c, A, B, D]) => s('path', { d: `M${P(D)} L${P(A)} L${P(B)}`, class: c ? 'fl-blue-soft' : 'fl-coral-soft', stroke: 'var(--ink)', 'stroke-width': 1.2, 'stroke-linejoin': 'round' }));
                },
                readout: (p) => r`Medias baldosas ${penrose(p.k).length}. La proporción entre rombos gordos y delgados se acerca a $\varphi \approx 1.618$, la proporción áurea.`,
              },
              after: r`Los mosaicos de Penrose tienen una simetría quíntuple alrededor de puntos especiales, y cualquier parche finito aparece una y otra vez en todo el plano. Sin embargo, el mosaico en su conjunto nunca se repite. Debido a que la proporción de grasa a delgada es el irracional $\varphi$, ningún bloque repetido podría contenerlos en la proporción correcta.`,
            },
            {
              type: 'numeric',
              title: "Ángulos de penrose",
              prompt: r`El delgado rombo de Penrose tiene ángulos de $36°$ y $144°$. El rombo gordo también tiene ángulos que son múltiplos de $36°$. ¿Cuál es su ángulo menor?`,
              unit: '°',
              answer: 72,
              wrong: [{ v: 36, why: "Ese es el rombo delgado. ¡El gordo está más gordo!" }, { v: 108, why: r`$108°$ es su ángulo más grande: $72° + 108° = 180°$.` }],
              explain: r`$72°$ y $108°$. Todos los ángulos son múltiplos de $36° = \frac{360°}{10}$, razón por la cual aparece una simetría quíntuple (y diez veces) en todos los mosaicos de Penrose.`,
            },
            {
              type: 'mcq',
              title: "Cristales imposibles",
              prompt: r`En 1982, Dan Shechtman vio un cristal con una marcada simetría quíntuple en un microscopio electrónico. Muchos científicos dijeron que era imposible. ¿Qué fue?`,
              choices: [
                { t: "Un cuasicristal: átomos dispuestos en un patrón ordenado pero no repetitivo, como un mosaico 3D de Penrose", ok: true },
                { t: "Un error de medición", why: "Fue real. Shechtman ganó el Premio Nobel de Química en 2011 por este descubrimiento." },
                { t: "Un cristal ordinario visto en ángulo.", why: "Los cristales ordinarios se repiten y los patrones repetidos no pueden tener una simetría quíntuple." },
              ],
              explain: r`Los **cuasicristales** están ordenados sin ser periódicos, exactamente la laguna que habían revelado los mosaicos de Penrose. Shechtman enfrentó el ridículo durante años, pero fue reivindicado con el Premio Nobel de Química de 2011. Desde entonces también se han encontrado cuasicristales en un meteorito.`,
            },
            {
              type: 'numeric',
              title: "Gordo y delgado",
              prompt: r`En un gran mosaico de rombos de Penrose, la proporción entre rombos gruesos y rombos delgados se acerca a un famoso número irracional. ¿Cuál? (3 decimales).`,
              answer: (1 + Math.sqrt(5)) / 2,
              tol: 0.001,
              explain: r`La proporción tiende a la proporción áurea $\varphi \approx 1.618$. Como es irracional, el patrón nunca puede repetirse: cualquier mosaico repetido tendría una proporción racional.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué cinco están prohibidos?",
              prompt: r`Los mosaicos de Penrose tienen simetría quíntuple. ¿Por qué ningún mosaico **periódico** puede tener una simetría de rotación quíntuple?`,
              choices: [
                { t: r`En una red repetitiva, las rotaciones solo pueden ser de 2, 3, 4 o 6 veces (la restricción cristalográfica)`, ok: true },
                { t: r`Los pentágonos son demasiado pequeños.`, why: r`No se trata de tamaño: las simetrías de rotación de cualquier red son limitadas.` },
                { t: r`Puede, con los pentágonos correctos.`, why: r`Los pentágonos regulares no pueden formar mosaicos y ninguna celosía tiene una rotación de 5 veces.` },
              ],
              explain: r`Girar una red en $72°$ crearía puntos de red más juntos que el vector de red más corto, una contradicción. Los mosaicos de Penrose escapan al no repetirse nunca, y los cuasicristales reales (Premio Nobel, 2011) hacen lo mismo con los átomos.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Una ficha para gobernarlos a todos",
              prompt: r`Penrose necesitaba **dos** formas de mosaicos. Los matemáticos se preguntaron durante mucho tiempo: ¿existe una forma **única** (un "einstein", que en alemán significa "una piedra") que recubre el plano sólo de forma no periódica?`,
              choices: [
                { t: "Sí: el “sombrero”, descubierto en 2023 por un aficionado, David Smith, junto a tres matemáticos", ok: true },
                { t: "No: resultó imposible.", why: "Sucedió todo lo contrario: se encontró uno en 2023." },
                { t: "Aún desconocido", why: "La cuestión se resolvió en 2023." },
              ],
              explain: r`David Smith, un técnico de impresión jubilado y aficionado a las formas, encontró el "sombrero" de 13 lados en 2022, y con Joseph Myers, Craig Kaplan y Chaim Goodman-Strauss demostraron en 2023 que embaldosa el avión solo de forma aperiódica. El sombrero necesita que algunas de sus copias se reflejen, por lo que el equipo pronto encontró el "espectro", que funciona sin ningún reflejo.`,
            },
          ],
          recap: [
            "Los mosaicos de Penrose utilizan dos rombos y nunca se repiten, con simetría quíntuple.",
            "Los cuasicristales son materiales reales con orden similar al de Penrose (Premio Nobel 2011).",
            "En 2023, se demostró que el mosaico de un solo “sombrero” se colocaba en mosaico solo de forma aperiódica.",
          ],
        },
      ],
    },
    {
      title: "Formas que mosaico",
      summary: "Cualquier cuadrilátero, los trucos de Escher y los rompecabezas de mosaicos.",
      lessons: [
        {
          id: 'anyquad',
          title: "Cada mosaico de cuadrilátero",
          summary: "Incluso los torcidos",
          icon: 'grip',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Cualquier triangulo",
              prompt: "¿Todo triángulo, por muy desequilibrado que sea, recubre el plano con copias de sí mismo?",
              choices: [
                { t: "Sí: dos copias forman un paralelogramo y los paralelogramos forman un mosaico.", ok: true },
                { t: "Sólo triángulos equiláteros y rectángulos.", why: "Gira cualquier triángulo media vuelta alrededor del punto medio de un lado: las dos copias forman un paralelogramo." },
                { t: "Ningún triángulo excepto el equilátero.", why: "Cualquier triángulo más su copia media vuelta forma un paralelogramo, y filas de paralelogramos cubren el plano." },
              ],
              hint: "Toma dos copias y voltee una (media vuelta alrededor de la mitad de un lado). Encajarlos: ¿qué forma tienen? ¿Puede esa forma dar forma a un mosaico?",
              explain: r`Gira un triángulo $180°$ alrededor del punto medio de un lado: juntas las dos copias forman un paralelogramo y los paralelogramos se apilan en filas que llenan el plano. En cada esquina, cada uno de los tres ángulos del triángulo aparece dos veces: $2(a + b + c) = 360°$.`,
            },
            {
              type: 'interactive',
              title: "Cualquier cuadrilátero",
              body: r`Aquí un cuadrilátero se copia mediante medias vueltas alrededor de los puntos medios de sus lados. Arrastra las esquinas **C** y **D**. ¿Puedes hacer una forma que rompa el mosaico? Intenta hacer un **dardo**: un cuadrilátero con una abolladura, donde un ángulo es mayor que $180°$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3, xmax: 5, ymin: -2.4, ymax: 4, grid: false, axes: false, maxWidth: 520,
                params: {
                  cx: { min: 0.5, max: 3.5, step: 0.05, value: 2.7, slider: false },
                  cy: { min: 0.3, max: 2.6, step: 0.05, value: 1.9, slider: false },
                  dx: { min: -1.5, max: 2, step: 0.05, value: -0.5, slider: false },
                  dy: { min: 0.3, max: 2.6, step: 0.05, value: 1.2, slider: false },
                },
                extra: ({ plot, p, s }) => {
                  const Q = [[0, 0], [2, 0], [p.cx, p.cy], [p.dx, p.dy]];
                  if (!quadInfo(Q).simple) return [s('path', { d: polyPath(plot, Q), class: 'fl-coral-soft', stroke: 'var(--coral)', 'stroke-width': 3 })];
                  const Qp = Q.map(([x, y]) => [2 - x, -y]);
                  const ac = [p.cx, p.cy], bd = [p.dx - 2, p.dy];
                  const els = [];
                  for (let m = -5; m <= 5; m++) for (let n = -5; n <= 5; n++) {
                    const t = [m * ac[0] + n * bd[0], m * ac[1] + n * bd[1]];
                    if (Math.abs(t[0]) > 9 || Math.abs(t[1]) > 8) continue;
                    els.push(s('path', { d: polyPath(plot, Q.map(([x, y]) => [x + t[0], y + t[1]])), class: 'fl-blue-soft', stroke: 'var(--ink-3)', 'stroke-width': 1.5 }));
                    els.push(s('path', { d: polyPath(plot, Qp.map(([x, y]) => [x + t[0], y + t[1]])), class: 'fl-amber-soft', stroke: 'var(--ink-3)', 'stroke-width': 1.5 }));
                  }
                  els.push(s('path', { d: polyPath(plot, Q), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3.5 }));
                  [['A', 0, 0], ['B', 2, 0]].forEach(([t, x, y]) => els.push(s('text', { x: plot.X(x) - 14, y: plot.Y(y) + 18, class: 'lbl', text: t })));
                  return els;
                },
                points: [
                  { x: (p) => p.cx, y: (p) => p.cy, drag: { x: 'cx', y: 'cy' }, color: 'coral', label: 'C' },
                  { x: (p) => p.dx, y: (p) => p.dy, drag: { x: 'dx', y: 'dy' }, color: 'violet', label: 'D' },
                ],
                readout: (p) => { const q = quadInfo([[0, 0], [2, 0], [p.cx, p.cy], [p.dx, p.dy]]); return !q.simple ? "Los lados se cruzan: eso no es un cuadrilátero. Mueve una esquina hacia atrás." : q.convex ? "Un cuadrilátero convexo. Se teja." : "Un dardo, con una abolladura. **¡Aún sigue siendo mosaico!**"; },
                goal: (p) => { const q = quadInfo([[0, 0], [2, 0], [p.cx, p.cy], [p.dx, p.dy]]); return q.simple && !q.convex; },
                hint: "Arrastra D hacia la derecha y hacia abajo, hacia el centro de la forma, hasta que la esquina en D apunte hacia adentro.",
                solution: { cx: 2.4, cy: 2.2, dx: 1.4, dy: 0.9 },
              },
              explain: r`Todas las fichas de cuadrilátero, ¡dardos incluidos! El original y su copia a medio girar encajan y la pareja se desliza a lo largo de las dos direcciones diagonales para llenar el plano. En cada esquina del mosaico, los cuatro ángulos del cuadrilátero se encuentran una vez cada uno.`,
            },
            {
              type: 'numeric',
              title: "Por que funciona",
              prompt: r`Un cuadrilátero tiene los ángulos $70°$, $85°$ y $110°$. ¿Cuál es su cuarto ángulo?`,
              unit: '°',
              answer: 95,
              wrong: [{ v: 175, why: r`Los cuatro ángulos de un cuadrilátero suman $360°$, no $180°$ más algo.` }, { v: 265, why: "Esa es la suma de los tres ángulos dados." }],
              hint: "Dibuja una diagonal: divide el cuadrilátero en dos triángulos. Los ángulos de cada triángulo suman 180°, entonces, ¿a cuánto suman los cuatro ángulos?",
              explain: r`Un cuadrilátero se divide en dos triángulos a lo largo de una diagonal, por lo que sus ángulos suman $2 \times 180° = 360°$, quedando $95°$. Debido a que los cuatro ángulos dan exactamente una vuelta completa, una copia de cada uno encaja alrededor de cada esquina del mosaico, razón por la cual **cada** cuadrilátero funciona.`,
            },
            {
              type: 'explain',
              title: "La caza del Pentágono",
              body: r`Los pentágonos regulares no pueden formar mosaicos, pero algunos pentágonos convexos y torcidos sí pueden. ¿Cuales? La búsqueda duró un siglo:

- 1918: Karl Reinhardt funda 5 familias.
- 1968–1975: Richard Kershner encontró 3 más y afirmó que la lista estaba completa. Un artículo de *Scientific American* escrito por Martin Gardner llevó a un programador informático, Richard James, a encontrar un noveno.
- 1976–1977: **Marjorie Rice**, una ama de casa de San Diego sin formación matemática más allá de la escuela secundaria, leyó el mismo artículo y descubrió 4 nuevas familias inventando su propia notación en la mesa de su cocina.
- 1985 y 2015: dos más, el último encontrado mediante una búsqueda informática en la Universidad de Washington.
- 2017: Michaël Rao utilizó una prueba asistida por computadora para mostrar que la lista de **15** familias está completa.`,
            },
            {
              type: 'mcq',
              title: "Siete lados",
              prompt: "¿Puede un polígono convexo con 7 o más lados revestir el plano?",
              cols: 2,
              choices: [
                { t: 'No', ok: true },
                { t: "Sí, si está lo suficientemente torcido", why: "El desequilibrio ayudó a los pentágonos, pero para 7 o más lados el ángulo promedio es demasiado grande: en promedio, menos de 3 fichas podrían encontrarse en una esquina." },
              ],
              explain: r`Los ángulos de un heptágono convexo promedian $\frac{900°}{7} \approx 128.6°$, por lo que en promedio caben menos de 3 alrededor de una esquina, pero cada esquina necesita al menos 3. Un argumento de conteo cuidadoso (usando la fórmula de Euler) hace que esto sea riguroso. Los hexágonos convexos se encuentran exactamente en 3 familias (Reinhardt, 1918), los pentágonos en 15 y los cuadriláteros y triángulos siempre.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Esquinas del mosaico",
              body: r`En el mosaico cuadrilátero que exploraste, cada esquina del mosaico es un punto de encuentro de 4 mosaicos, y cada mosaico tiene 4 esquinas.`,
              prompt: r`En un parche grande con 1000 mosaicos, ¿aproximadamente cuántos puntos de esquina hay?`,
              answer: 1000,
              relTol: 0.02,
              wrong: [{ v: 4000, why: "Cada punto de esquina es compartido por 4 fichas, por lo que 4000 esquinas de fichas forman solo 1000 puntos." }, { v: 250, why: r`Esquinas de losetas $1000 \times 4$, divididas por 4 losetas por punto.` }],
              hint: "Cuenta las esquinas de los mosaicos de dos maneras: 4 por mosaico y 4 por punto de encuentro.",
              explain: r`Hay esquinas de mosaicos $1000 \times 4 = 4000$, y cada punto es compartido por 4 mosaicos, por lo que hay alrededor de 1000 puntos: uno por mosaico. (Bordes: cada mosaico tiene 4, cada uno compartido por 2, aproximadamente 2000). Entonces, $V - E + F \approx 1000 - 2000 + 1000$, que es pequeño en comparación con la cantidad de mosaicos (la fórmula de Euler dice que es exactamente 1 para un parche). El mismo tipo de conteo, aplicado a polígonos con 7 o más lados, muestra que no pueden formar mosaicos.`,
            },
          ],
          recap: [
            "Cada triángulo y cada cuadrilátero (incluso un dardo) forman mosaicos en el plano.",
            "Los ángulos de un cuadrilátero suman 360°, por lo que los cuatro se encuentran en cada esquina.",
            "Exactamente 15 familias de mosaicos de pentágonos convexos (terminados en 2017); ningún 7-gon convexo lo hace.",
          ],
        },
        {
          id: 'escher',
          title: "Los trucos de Escher",
          summary: "Diseña tu propio azulejo",
          icon: 'pencil',
          steps: [
            {
              type: 'interactive',
              kicker: "Para empezar",
              title: "Golpe y abolladura",
              body: r`Comience desde un mosaico cuadrado. Arrastra las dos manijas para sacar un bulto del borde inferior y del borde izquierdo. Todo lo que agregues a un lado se **elimina del lado opuesto**, por lo que los mosaicos aún encajan. Haga que ambas protuberancias sobresalgan al menos $0.2$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.5, xmax: 3.5, ymin: -0.5, ymax: 2.5, grid: false, axes: false, maxWidth: 520,
                params: {
                  bx: { min: 0.3, max: 0.7, step: 0.01, value: 0.5, slider: false },
                  by: { min: -0.3, max: 0.3, step: 0.01, value: 0.05, slider: false },
                  lx: { min: -0.3, max: 0.3, step: 0.01, value: 0.05, slider: false },
                  ly: { min: 0.3, max: 0.7, step: 0.01, value: 0.5, slider: false },
                },
                extra: ({ plot, p, s }) => {
                  const bottom = [[0, 0], [p.bx - 0.18, 0], [p.bx, p.by], [p.bx + 0.18, 0], [1, 0]];
                  const left = [[0, 0], [0, p.ly - 0.18], [p.lx, p.ly], [0, p.ly + 0.18], [0, 1]];
                  const tile = [...bottom, ...left.slice(1).map(([x, y]) => [x + 1, y]), ...bottom.slice(0, -1).reverse().map(([x, y]) => [x, y + 1]), ...left.slice(1, -1).reverse()];
                  const els = [];
                  for (let i = -1; i <= 4; i++) for (let j = -1; j <= 3; j++) els.push(s('path', { d: polyPath(plot, tile.map(([x, y]) => [x + i, y + j])), class: (i + j) % 2 ? 'fl-teal-soft' : 'fl-amber-soft', stroke: 'var(--ink)', 'stroke-width': i === 0 && j === 0 ? 3.5 : 1.5 }));
                  return els;
                },
                points: [
                  { x: (p) => p.bx, y: (p) => p.by, drag: { x: 'bx', y: 'by' }, color: 'coral' },
                  { x: (p) => p.lx, y: (p) => p.ly, drag: { x: 'lx', y: 'ly' }, color: 'violet' },
                ],
                goal: (p) => Math.abs(p.by) >= 0.2 && Math.abs(p.lx) >= 0.2,
                hint: "Arrastra el mango de coral hacia abajo (o arriba) y el mango violeta hacia la izquierda (o hacia la derecha).",
                solution: { bx: 0.5, by: -0.25, lx: -0.25, ly: 0.5 },
              },
              explain: r`Un bulto en el borde inferior es una abolladura en el borde superior de la loseta de abajo, por lo que los vecinos se unen como piezas de un rompecabezas. Este **truco de traducción** (copias de diapositivas sin girarlas) funciona con cualquier curva: reemplaza un par de lados opuestos con la misma curva ondulada y el mosaico seguirá cubriendo el plano.`,
            },
            {
              type: 'mcq',
              title: "Lados opuestos",
              prompt: "Cambia el borde superior de un mosaico cuadrado en una curva ondulada y desea que los mosaicos encajen simplemente deslizándolos (sin girar). ¿Cuál debe ser el borde inferior?",
              choices: [
                { t: "La misma curva ondulada, desplazada una baldosa hacia abajo.", ok: true },
                { t: "La imagen especular de la curva.", why: "Una curva reflejada sólo encajaría en un vecino invertido. Las copias deslizantes necesitan bordes idénticos." },
                { t: "una linea recta", why: "Luego, el borde superior ondulado dejaría espacios contra la parte inferior recta de la loseta de arriba." },
                { t: "Cualquier curva con la misma longitud.", why: "Los dos bordes deben coincidir punto por punto, por lo que deben ser curvas idénticas." },
              ],
              explain: r`El borde superior de un mosaico **es** el borde inferior del mosaico de arriba. Entonces, para copias deslizantes, los bordes opuestos deben ser idénticos, solo desplazados. Así realizó Escher sus teselados de pájaros, peces y lagartos: partiendo de un paralelogramo o hexágono y deformando pares de aristas opuestas entre sí.`,
            },
            {
              type: 'explain',
              title: "Trucos de giro",
              body: r`Deslizarse no es la única manera. Algunos de los diseños de Escher utilizan rotaciones:

- **Bordes de media vuelta.** Reemplace un solo borde con una curva en forma de S que se ve igual después de media vuelta alrededor del punto medio del borde. El vecino al otro lado de ese borde es una copia a medias vuelta. Dado que cada cuadrilátero se mosaico dando media vuelta alrededor de los puntos medios de sus bordes, cualquier cuadrilátero con bordes en forma de S también se mosaico.
- **Rotaciones en las esquinas.** Deforma un borde de un hexágono, luego rota la misma curva $120°$ alrededor de una esquina hacia el siguiente borde. Luego, tres fichas giran alrededor de esa esquina, como en los lagartos de Escher.

El matemático alemán Heinrich Heesch clasificó las 28 formas en que una sola baldosa asimétrica puede cubrir el plano mediante estos movimientos, sin reflejos. Escher estudió las mismas ideas a través de su medio hermano, un geólogo que le envió artículos sobre cristalografía.`,
            },
            {
              type: 'mcq',
              title: "¿Cuántas lagartijas?",
              prompt: r`En el famoso mosaico de lagartos de Escher, cada lagarto es un hexágono deformado, y tres lagartos se encuentran cabeza con cabeza en ciertos puntos, girando alrededor de ellos. ¿Qué rotación lleva a un lagarto al siguiente alrededor de ese punto?`,
              cols: 2,
              choices: [
                { t: r`$120°$`, ok: true },
                { t: r`$90°$`, why: r`Tres lagartos comparten el turno completo: $360° / 3$.` },
                { t: r`$60°$`, why: r`En eso cabrían 6 lagartos alrededor de la punta, no 3.` },
                { t: r`$180°$`, why: "Medias vueltas intercambian dos fichas. Tres fichas alrededor de un punto necesitan un tercio de vuelta." },
              ],
              explain: r`Tres mosaicos alrededor de un punto comparten $360°$, por lo que cada uno es un turno $120°$ del siguiente. Esa es una simetría rotacional triple, uno de los órdenes (2, 3, 4, 6) permitidos en un patrón repetitivo.`,
            },
            {
              type: 'mcq',
              title: "¿Qué forma de base?",
              prompt: r`Los diseños más simples de Escher modifican un polígono haciendo coincidir protuberancias y abolladuras en lados opuestos, luego loseta usando **solo traducciones**. ¿Qué polígonos regulares funcionan como forma inicial?`,
              choices: [
                { t: r`Cuadrados y hexágonos`, ok: true },
                { t: r`Triangulos y cuadrados`, why: r`Los triángulos necesitan rotaciones (o reflejos) para formar mosaicos; Las traslaciones de un triángulo dejan espacios.` },
                { t: r`Cualquier polígono regular`, why: r`Los pentágonos no pueden formar mosaicos en absoluto y los triángulos necesitan rotaciones.` },
              ],
              explain: r`Un mosaico que se mosaico solo por traslación debe ser un paralelogramo (deformado) o un hexágono con simetría central. Los diseños basados ​​en triángulos, como algunos de los reptiles de Escher, utilizan rotaciones alrededor de las esquinas de las baldosas.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "El área nunca cambia",
              body: r`Comienzas con una losa cuadrada de 1 m² de área y usas el truco de traducción para empujar un bulto de 0,15 m² de área fuera del borde inferior y un bulto de 0,08 m² de área fuera del borde izquierdo.`,
              prompt: "¿Cuál es el área de la losa nueva, en m²?",
              unit: 'm²',
              answer: 1,
              tol: 0.001,
              wrong: [{ v: 1.23, tol: 0.005, why: "Cada golpe viene con una abolladura a juego en el borde opuesto." }, { v: 0.77, tol: 0.005, why: "Las protuberancias añaden área y las abolladuras coincidentes eliminan exactamente la misma cantidad." }],
              explain: r`Sigue siendo exactamente 1 m²: cada protuberancia añadida en un lado coincide con una abolladura idéntica en el lado opuesto. Debe ser así, porque las nuevas baldosas cubren el plano con el mismo número de baldosas por metro cuadrado que los antiguos cuadrados (una por celda de la celosía).`,
            },
          ],
          recap: [
            "Truco de traducción: deforma un par de aristas opuestas con la misma curva.",
            "Trucos de rotación: curvas en S sobre los puntos medios de los bordes o curvas giradas alrededor de las esquinas.",
            "Una losa hecha de esta manera mantiene el área de la celda de la celosía original.",
          ],
        },
        {
          id: 'dominoes',
          title: "Rompecabezas de mosaicos",
          summary: "Dominó, colorear y contar.",
          icon: 'question',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "El tablero de ajedrez mutilado",
              body: r`Un tablero de ajedrez tiene 64 casillas y 32 fichas de dominó (cada una de las cuales cubre 2 casillas) pueden cubrirlo. Ahora corta dos cuadrados de esquinas opuestas, dejando 62.`,
              prompt: "¿Pueden 31 fichas de dominó cubrir los 62 cuadrados restantes?",
              choices: [
                { t: "No: las esquinas eliminadas son del mismo color.", ok: true },
                { t: "Sí: 62 es par", why: "Incluso es necesario pero no suficiente. Piensa en los colores de los cuadrados." },
                { t: "Sólo si las fichas de dominó pueden superponerse al borde", why: "Incluso entonces, el recuento de colores lo descarta: cuente los cuadrados blancos y negros." },
              ],
              hint: "Colorea el tablero como si fuera un tablero de ajedrez. Cada ficha de dominó cubre un cuadrado oscuro y otro claro. ¿De qué color son las dos esquinas eliminadas?",
              explain: r`Las esquinas opuestas tienen el mismo color, por lo que el tablero ahora tiene 32 casillas de un color y 30 del otro. Cada ficha de dominó cubre un cuadrado negro y uno blanco, por lo que 31 fichas cubren 31 de cada uno. ¡Imposible! Argumentos para colorear como este resuelven muchos acertijos de mosaico en una línea.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Contando mosaicos de dominó",
              body: r`¿De cuántas maneras puede el dominó formar mosaicos en una tira de 2 cuadrados de alto y $n$ de largo? Cada mosaico comienza con una ficha de dominó vertical o con dos fichas de dominó planas apiladas. Cambia $n$ y cuenta.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 30, ymin: 0, ymax: 17, grid: false, axes: false, height: 400,
                params: { n: { min: 1, max: 6, step: 1, value: 5, label: "longitud sustantivo, femenino—", color: 'teal' } },
                extra: ({ plot, p, s }) => {
                  const all = dominoTilings(p.n), u = Math.min(1.35, 8.6 / p.n), els = [];
                  all.forEach((t, k) => {
                    const ox = 0.6 + (k % 3) * 9.8, oy = 16.2 - Math.floor(k / 3) * 3.3 - 2 * u;
                    let x = 0;
                    const box = (x0, y0, w, h, cls) => els.push(s('rect', { x: plot.X(ox + x0 * u), y: plot.Y(oy + (y0 + h) * u), width: plot.X(w * u) - plot.X(0) - 3, height: plot.Y(0) - plot.Y(h * u) - 3, rx: 3, class: cls, stroke: 'var(--ink-3)', 'stroke-width': 1 }));
                    for (const c of t) {
                      if (c === 'V') { box(x, 0, 1, 2, 'fl-blue-soft'); x += 1; } else { box(x, 1, 2, 1, 'fl-coral-soft'); box(x, 0, 2, 1, 'fl-coral-soft'); x += 2; }
                    }
                  });
                  return els;
                },
                readout: (p) => `**${dominoTilings(p.n).length}** mosaicos de una tira 2 × ${p.n}`,
              },
              after: r`Las cuentas van $1, 2, 3, 5, 8, 13, \dots$: ¡los **números de Fibonacci**! Una tira de longitud $n$ comienza con una ficha de dominó vertical (dejando la longitud $n - 1$) o dos planas (dejando $n - 2$), por lo que $T_n = T_{n-1} + T_{n-2}$.`,
            },
            {
              type: 'numeric',
              title: "Una tira más larga",
              prompt: r`¿Cuántos mosaicos de dominó tiene una tira $2 \times 12$?`,
              answer: 233,
              wrong: [{ v: 144, why: r`Comprueba el inicio: $T_1 = 1$, $T_2 = 2$, $T_3 = 3$, $T_4 = 5$,… por lo que $T_{12}$ está uno más adelante.` }, { v: 377, why: "Un paso demasiado lejos. Listarlos: 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233." }],
              hint: r`Continúe $1, 2, 3, 5, 8, 13, \dots$ hasta llegar a $n = 12$.`,
              explain: r`$1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233$: hay 233 teselas. Contar mosaicos de tableros más grandes es mucho más difícil. Un tablero de ajedrez $8 \times 8$ tiene mosaicos de dominó $12{,}988{,}816$, un número encontrado en 1961 por Kasteleyn y Temperley y Fisher, físicos que estudiaban moléculas en superficies.`,
            },
            {
              type: 'mcq',
              title: "Trominós en forma de L",
              body: r`Un L-tromino es una forma de L de 3 cuadrados. Toma un tablero $2^n \times 2^n$ (4 × 4, 8 × 8, 16 × 16,…) y elimine **cualquier** cuadrado.`,
              prompt: "¿El resto siempre se puede revestir con trominós en L?",
              choices: [
                { t: "Sí, dondequiera que esté el cuadrado que falta", ok: true },
                { t: "Sólo si falta un cuadrado de esquina", why: "Prueba la inducción: divide el tablero en cuatro cuartos y coloca un trominó en el centro." },
                { t: "No: el número de cuadrados no es múltiplo de 3", why: r`$4^n - 1$ es siempre múltiplo de 3: $15, 63, 255, \dots$` },
              ],
              explain: r`Prueba por inducción: dividir el tablero en cuatro cuartos. El cuadrado que falta se encuentra en un cuarto. Coloque un tromino en el centro cubriendo un cuadrado de cada uno de los otros tres cuartos. Ahora cada cuarto es un tablero más pequeño al que le falta un cuadrado, y el mismo truco funciona hasta $2 \times 2$. (Salomón Golomb, 1954.)`,
            },
            {
              type: 'mcq',
              title: "Un corte diferente",
              prompt: r`Retire un cuadrado de **esquina** de un tablero de 5 × 5, dejando 24 cuadrados. ¿Podría estar formado por 12 fichas de dominó?`,
              choices: [
                { t: r`Sí: el recuento de colores se equilibra (12 y 12) y existe un mosaico`, ok: true },
                { t: r`No: los colores no pueden equilibrarse`, why: r`Un tablero de 5×5 tiene 13 casillas del color de la esquina y 12 del otro; quitando una esquina quedan 12 y 12.` },
                { t: r`No: 24 no es múltiplo de 4`, why: r`Cada dominó cubre 2 cuadrados, por lo que para 24 cuadrados se necesitan 12 fichas de dominó; Eso funciona.` },
              ],
              explain: r`El argumento de coloración solo descarta los mosaicos **fuera**; aquí no es así, y es fácil encontrar un mosaico (cubra un bloque de 4 × 5, luego la tira restante de 1 × 4). Eliminar un cuadrado del color minoritario lo haría imposible.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Tres filas de alto",
              body: r`Un tablero $3 \times n$ solo puede estar formado por fichas de dominó cuando $n$ es par (tiene casillas $3n$). Un tablero $3 \times 2$ tiene 3 mosaicos: tres fichas de dominó planas apiladas, o una ficha de dominó plana con dos fichas verticales al lado, en la parte superior o inferior.`,
              prompt: r`¿Cuántos mosaicos de dominó tiene un tablero $3 \times 4$?`,
              answer: 11,
              wrong: [{ v: 9, why: r`$3 \times 3 = 9$ cuenta los mosaicos que se dividen por la mitad en dos mitades $3 \times 2$. Dos mosaicos más tienen fichas de dominó planas a horcajadas en el medio.` }, { v: 6, why: "Cuenta los mosaicos que se dividen en dos mitades de 3 × 2 (3 × 3 = 9), luego busque los que no se divida." }],
              hint: r`Mosaicos que se dividen en dos mitades $3 \times 2$: $3 \times 3 = 9$. Luego busque los mosaicos sin una separación clara en el medio.`,
              explain: r`9 mosaicos divididos en dos mitades $3 \times 2$ ($3 \times 3$). No se pueden dividir dos más: dos fichas de dominó planas apiladas se encuentran a horcajadas en el medio, con una ficha de dominó vertical en cada extremo al lado de ellas y dos fichas de dominó planas llenando la fila restante (en la parte superior o inferior). Total 11. Los conteos para $3 \times 2, 3 \times 4, 3 \times 6, \dots$ van $3, 11, 41, 153$, cada uno aproximadamente $3.7$ veces el anterior.`,
            },
          ],
          recap: [
            "Argumentos para colorear: cada ficha cubre un cuadrado negro y otro blanco.",
            "Los mosaicos de dominó de una tira de 2 × n se cuentan mediante los números de Fibonacci.",
            "Cualquier tablero de 2ⁿ × 2ⁿ menos una loseta cuadrada con trominós en L (prueba por inducción).",
          ],
        },
      ],
    },
  ],
};
