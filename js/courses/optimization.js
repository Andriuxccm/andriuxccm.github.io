import { fix } from '../lib/svg.js';

const r = String.raw;

// bakery: x loaves of bread, y cakes. Flour: 2x + y ≤ 100. Oven: x + 3y ≤ 150. Profit 3x + 5y.
const feasible = (x, y) => x >= 0 && y >= 0 && 2 * x + y <= 100 + 1e-9 && x + 3 * y <= 150 + 1e-9;
const REGION = [[0, 0], [50, 0], [30, 40], [0, 50]];
const CORNERS = [[0, 0], [50, 0], [30, 40], [0, 50]];

// diet: food A (x units): 2 protein, 1 vitamin, £3; food B (y units): 1 protein, 3 vitamin, £4. Need ≥ 8 protein, ≥ 9 vitamin.
const dietOK = (x, y) => x >= 0 && y >= 0 && 2 * x + y >= 8 - 1e-9 && x + 3 * y >= 9 - 1e-9;

// knapsack: [name, kg, value]
const ITEMS = [["tienda", 5, 60], ["estufa", 3, 50], ["cámara", 2, 40], ["libros", 4, 30], ["bocadillos", 1, 15]];
const pack = (b) => ITEMS.reduce((acc, it, i) => (b[i] ? { w: acc.w + it[1], v: acc.v + it[2] } : acc), { w: 0, v: 0 });

// assignment: cost[worker][job]
const COST = [[9, 2, 7], [6, 4, 3], [5, 8, 1]];
const PERMS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
const WORKERS = ["ana", "ben", "cleo"], JOBS = ["pintura", "cableado", "plomería"];
const assignCost = (k) => PERMS[k].reduce((t, j, w) => t + COST[w][j], 0);

// a 9-sided feasible region (tangent lines to the unit circle) and two routes to its best corner
const LP9 = Array.from({ length: 9 }, (_, i) => { const a = (2 * Math.PI * i) / 9 + 0.15; return [Math.cos(a), Math.sin(a)]; });
const LP_C = [Math.cos(0.5), Math.sin(0.5)];
const LP_VERTS = LP9.map((n, i) => {
  const m = LP9[(i + 1) % 9], det = n[0] * m[1] - n[1] * m[0];
  return [(m[1] - n[1]) / det, (n[0] - m[0]) / det];
});
// the simplex path: from the worst corner, step to a better neighbour each time (here, always the next corner round)
const LP_SIMPLEX = (() => {
  const val = (v) => v[0] * LP_C[0] + v[1] * LP_C[1];
  let i = LP_VERTS.reduce((b, v, k) => (val(v) < val(LP_VERTS[b]) ? k : b), 0);
  const path = [LP_VERTS[i]];
  for (;;) {
    const nb = [(i + 1) % 9, (i + 8) % 9].filter((k) => val(LP_VERTS[k]) > val(LP_VERTS[i]) + 1e-9).sort((p, q) => val(LP_VERTS[q]) - val(LP_VERTS[p]));
    if (!nb.length) break;
    i = nb[0];
    path.push(LP_VERTS[i]);
  }
  return path;
})();
// the interior route: the "central path", maximising c·x + μ Σ log(slack) as μ shrinks towards 0
const LP_CENTRAL = (() => {
  let x = [0, 0];
  const pts = [];
  for (let k = 0; k <= 60; k++) {
    const mu = 3 * 0.86 ** k;
    for (let it = 0; it < 30; it++) {
      let g = [LP_C[0], LP_C[1]], H = [0, 0, 0];
      for (const n of LP9) {
        const sl = 1 - n[0] * x[0] - n[1] * x[1];
        g[0] -= (mu * n[0]) / sl; g[1] -= (mu * n[1]) / sl;
        H[0] += (mu * n[0] * n[0]) / sl ** 2; H[1] += (mu * n[0] * n[1]) / sl ** 2; H[2] += (mu * n[1] * n[1]) / sl ** 2;
      }
      const det = H[0] * H[2] - H[1] * H[1];
      let d = [(H[2] * g[0] - H[1] * g[1]) / det, (H[0] * g[1] - H[1] * g[0]) / det], st = 1;
      while (LP9.some((n) => 1 - n[0] * (x[0] + st * d[0]) - n[1] * (x[1] + st * d[1]) <= 0)) st /= 2;
      x = [x[0] + st * d[0], x[1] + st * d[1]];
    }
    pts.push(x);
  }
  return pts;
})();

export default {
  id: 'optimization',
  subject: 'math',
  title: "Programación lineal",
  level: "Intermedio",
  cover: 'optimization',
  tagline: "Tomar la mejor decisión bajo limitaciones: rincones, costos, mochilas y asignaciones.",
  description: r`Las aerolíneas programan tripulaciones, las fábricas planifican la producción, los dietistas diseñan comidas: todos maximizan o minimizan algo sujeto a límites. Aprenda a dibujar restricciones como regiones, descubra por qué la mejor respuesta siempre está en una esquina, minimice los costos, encuentre el valor de un recurso adicional, vea el algoritmo que transformó la industria y resuelva los problemas de números enteros más difíciles de empaquetar y asignar.`,
  prereq: "Funciones y sus gráficas",
  chapters: [
    {
      title: "Restricciones y esquinas",
      summary: "Regiones factibles y planes óptimos.",
      lessons: [
        {
          id: 'feasible',
          title: "La región factible",
          summary: "Restricciones como formas",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Los límites de una panadería",
              body: r`Una panadería elabora $x$ hogazas de pan y $y$ pasteles todos los días.
- **Harina:** un pan necesita 2 kg y un bizcocho 1 kg, y son 100 kg: $2x + y \le 100$.
- **Tiempo de horno:** un pan necesita 1 hora y un bizcocho 3 horas, y son 150 horas-horno: $x + 3y \le 150$.
- Y por supuesto $x \ge 0$, $y \ge 0$.

Cada desigualdad permite un lado de una línea. Los puntos que satisfacen **todos** forman la **región factible**: cada plan de producción posible.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Dando forma a la región",
              body: r`Cambia la cantidad de harina y observe cómo cambia de forma la región factible (sombreada).`,
              widget: {
                kind: 'graph', equal: true, xmin: -5, xmax: 80, ymin: -5, ymax: 62, grid: 10, axes: { xlabel: "panes x", ylabel: "pasteles y" }, maxWidth: 520,
                params: { F: { min: 40, max: 160, step: 10, value: 100, label: "harina disponible", color: 'blue', format: (v) => `${v} kg` } },
                curves: [{ f: (x, p) => p.F - 2 * x, color: 'blue' }, { f: (x) => (150 - x) / 3, color: 'teal' }],
                extra: ({ plot, p, s }) => {
                  // region: polygon from clipping
                  const pts = [];
                  for (let x = 0; x <= 80; x += 0.5) pts.push([x, Math.min(p.F - 2 * x, (150 - x) / 3)]);
                  const poly = pts.filter(([, y]) => y >= 0);
                  if (!poly.length) return [];
                  const last = poly[poly.length - 1];
                  const xEnd = Math.min(p.F / 2, 150);
                  const d = `M${plot.X(0)} ${plot.Y(0)} ` + poly.map(([x, y]) => `L${plot.X(x)} ${plot.Y(y)}`).join(' ') + ` L${plot.X(Math.max(last[0], xEnd))} ${plot.Y(0)} Z`;
                  return [s('path', { d, class: 'fl-violet-soft', opacity: 0.8 })];
                },
                readout: (p) => (p.F <= 50 ? "Con tan poca harina, la línea de harina por sí sola da forma a la región." : p.F >= 300 ? '' : `La línea de harina (azul) y la línea del horno (verde azulado) se cruzan en $x = ${((3 * p.F - 150) / 5).toFixed(0)}$, $y = ${((300 - p.F) / 5).toFixed(0)}$.`),
              },
              after: r`Cada restricción corta parte del avión. Lo que queda es siempre un polígono **convexo**: dos planes posibles cualesquiera se pueden combinar en otro plan posible.`,
            },
            {
              type: 'mcq',
              title: "¿Posible o no?",
              prompt: r`¿Es factible hacer 40 panes y 30 tortas?`,
              cols: 2,
              choices: [
                { t: 'No', ok: true },
                { t: "si", why: r`Harina: $2(40) + 30 = 110 > 100$. No hay suficiente harina.` },
              ],
              explain: r`Harina necesaria: $2 \times 40 + 30 = 110$ kg, pero sólo hay 100 kg disponibles. (El tiempo del horno, $40 + 90 = 130$ horas, estaría bien). El plan rompe una restricción, por lo que se encuentra fuera de la región factible.`,
            },
            {
              type: 'numeric',
              title: "Todos los pasteles",
              prompt: r`Si la panadería no produce pan, ¿cuál es la mayor cantidad de pasteles que puede hacer?`,
              unit: "pasteles",
              answer: 50,
              wrong: [{ v: 100, why: "La harina permite hacer 100 pasteles, pero el tiempo de horno (3 horas cada uno, 150 horas) permite sólo 50." }],
              explain: r`La harina permitiría hacer 100 pasteles, pero el horno solo permite $\frac{150}{3} = 50$. La restricción **más estricta** gana: esa es la esquina $(0, 50)$.`,
            },
            {
              type: 'mcq',
              title: "Una regla redundante",
              prompt: r`La región de una panadería está definida por $x \ge 0$, $y \ge 0$ y $x + y \le 10$. Un gerente agrega la regla $x + y \le 20$. ¿Qué sucede con la región factible?`,
              choices: [
                { t: r`Nada: todo punto que satisface x + y ≤ 10 ya satisface x + y ≤ 20`, ok: true },
                { t: r`Duplica su tamaño`, why: r`Las restricciones sólo pueden reducir una región, nunca ampliarla.` },
                { t: r`se vuelve vacio`, why: r`La nueva regla es más débil que una existente, por lo que no elimina nada.` },
              ],
              explain: r`Una restricción implícita en las demás es **redundante**: su línea se encuentra completamente fuera de la región. Los problemas reales de planificación a menudo contienen muchas de estas limitaciones, y detectarlas reduce el problema.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Órdenes imposibles",
              prompt: r`Un cliente insiste en recibir al menos 60 panes **y** al menos 30 pasteles. ¿Qué sucede con la región factible?`,
              choices: [
                { t: "Se vuelve vacío: ningún plan cumple con todos los requisitos", ok: true },
                { t: "crece", why: "Agregar restricciones sólo puede reducir la región." },
                { t: "Nada cambia", why: r`Sólo para 60 panes se necesitan 120 kg de harina, más de los 100 kg disponibles.` },
              ],
              explain: r`60 panes necesitan $120$ kg de harina por sí solos, por lo que ningún plan funciona: el problema es **inviable**. Detectar la inviabilidad y qué restricciones chocan es un trabajo importante del software de optimización real.`,
            },
          ],
          recap: [
            "Cada restricción es una desigualdad: un lado de una línea.",
            "La región factible es donde se cumplen todas las restricciones; siempre es convexo.",
            "Demasiadas limitaciones pueden no dejar ningún plan viable en absoluto.",
          ],
        },
        {
          id: 'corners',
          title: "El mejor plan",
          summary: "Óptimo en una esquina",
          icon: 'target',
          steps: [
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Maximizar ganancias",
              prompt: r`Cada pan obtiene una ganancia \$3 y cada pastel \$5, por lo tanto una ganancia $= 3x + 5y$. Arrastra el plan por la región factible para obtener **la mayor ganancia**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -5, xmax: 80, ymin: -5, ymax: 62, grid: 10, axes: { xlabel: "panes x", ylabel: "pasteles y" }, maxWidth: 560,
                params: { x: { min: 0, max: 75, step: 1, value: 10, slider: false }, y: { min: 0, max: 60, step: 1, value: 10, slider: false } },
                curves: [
                  { f: (x) => 100 - 2 * x, color: 'blue' },
                  { f: (x) => (150 - x) / 3, color: 'teal' },
                  { f: (x, p) => (3 * p.x + 5 * p.y - 3 * x) / 5, color: 'coral', dash: true },
                ],
                under: ({ plot, s }) => [s('path', { d: REGION.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x)} ${plot.Y(y)}`).join('') + 'Z', class: 'fl-violet-soft', opacity: 0.8 })],
                points: [{ x: (p) => p.x, y: (p) => p.y, drag: { x: 'x', y: 'y' }, color: 'coral' }],
                readout: (p) => (feasible(p.x, p.y) ? r`plan: ${p.x} panes, ${p.y} pasteles $\;\Rightarrow\;$ ganancias $= 3(${p.x}) + 5(${p.y}) = \$${3 * p.x + 5 * p.y}$` : r`**No es factible**: ${2 * p.x + p.y > 100 ? "no hay suficiente harina" : ''}${2 * p.x + p.y > 100 && p.x + 3 * p.y > 150 ? " y " : ''}${p.x + 3 * p.y > 150 ? "no hay suficiente tiempo en el horno" : ''}`),
                goal: (p) => feasible(p.x, p.y) && 3 * p.x + 5 * p.y === 290,
                hint: "La línea discontinua muestra todos los planes con las mismas ganancias que el tuyo. Empújalo lo más arriba y hacia la derecha que puedas mientras sigues tocando la región.",
                solution: { x: 30, y: 40 },
              },
              explain: r`El mejor plan es **30 panes y 40 pasteles**, ganando \$290, en la esquina donde se cruzan las líneas de harina y horno. Cada punto de la línea discontinua obtiene el mismo beneficio. Deslizar la línea hacia afuera aumenta la ganancia y el último punto de la región que toca es una esquina.`,
            },
            {
              type: 'explain',
              title: "El principio de la esquina",
              body: r`Para un objetivo **lineal** (como $3x + 5y$) sobre una región delimitada por líneas rectas, el máximo (y el mínimo) siempre ocurre en una **esquina** (vértice) de la región factible. Entonces solo necesitas revisar las esquinas:

| Esquina | Beneficio $3x + 5y$ |
|---|---|
| (0, 0) | \$0 |
| (50, 0) | \$150 |
| (0, 50) | \$250 |
| (30, 40) | **\$290** |`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "¿Cuándo cambia la mejor esquina?",
              prompt: r`Aumentar el beneficio por barra. Encuentra el precio al que las esquinas $(30, 40)$ y $(50, 0)$ obtienen **exactamente la misma** ganancia.`,
              widget: {
                kind: 'graph', equal: true, xmin: -5, xmax: 80, ymin: -5, ymax: 62, grid: 10, axes: { xlabel: "panes x", ylabel: "pasteles y" }, maxWidth: 520,
                params: { pb: { min: 1, max: 15, step: 0.5, value: 4, label: "beneficio por barra", color: 'blue', format: (v) => `$${fix(v, 2)}` } },
                curves: [{ f: (x) => 100 - 2 * x, color: 'blue', width: 1.5 }, { f: (x) => (150 - x) / 3, color: 'teal', width: 1.5 }, { f: (x, p) => { const best = Math.max(...CORNERS.map(([cx, cy]) => p.pb * cx + 5 * cy)); return (best - p.pb * x) / 5; }, color: 'coral', dash: true }],
                under: ({ plot, s }) => [s('path', { d: REGION.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x)} ${plot.Y(y)}`).join('') + 'Z', class: 'fl-violet-soft', opacity: 0.8 })],
                extra: ({ plot, p, s }) => {
                  const vals = CORNERS.map(([cx, cy]) => p.pb * cx + 5 * cy), best = Math.max(...vals);
                  return [...CORNERS.map(([cx, cy], i) => s('circle', { cx: plot.X(cx), cy: plot.Y(cy), r: vals[i] === best ? 9 : 5, class: vals[i] === best ? 'fl-coral' : 'fl-ink' }))];
                },
                readout: (p) => r`$(30, 40)$: \$${fix(30 * p.pb + 200, 2)}$; $\;(50, 0)$: \$${fix(50 * p.pb, 2)}$`,
                goal: (p) => p.pb === 10,
                hint: "Ajusta 30p + 200 igual a 50p.",
                solution: { pb: 10 },
              },
              explain: r`$30p + 200 = 50p$ da $p = \$10$. A ese precio, las líneas de ganancias son paralelas a la línea de harina, por lo que **todos** los planes a lo largo de ese borde están empatados. Por encima de \$10, lo mejor es hacer solo pan; a continuación, gana el plan mixto. El plan óptimo sólo salta cuando los precios cruzan dichos umbrales.`,
            },
            {
              type: 'numeric',
              title: "Contando rincones",
              prompt: r`Una región factible está definida por $x \ge 0$, $y \ge 0$ y tres restricciones de línea recta más, cada una de las cuales corta una esquina de la región. ¿Como máximo cuantas esquinas puede tener?`,
              unit: "esquinas",
              answer: 5,
              wrong: [{ v: 3, why: r`Cuenta las cinco restricciones: los dos ejes también son aristas.` }],
              explain: r`Cada restricción puede contribuir como máximo a un borde del polígono, por lo que 5 restricciones dan como máximo 5 bordes y 5 esquinas. El principio de las esquinas significa que sólo es necesario comprobar esos pocos puntos, por grande que sea la región.`,
            },
            {
              type: 'numeric',
              title: "Prueba las esquinas",
              prompt: r`La región factible tiene las esquinas $(0, 0)$, $(4, 0)$, $(3, 2)$ y $(0, 3)$. ¿Cuál es el mayor valor del beneficio $3x + 2y$ en la región?`,
              answer: 13,
              wrong: [{ v: 12, why: r`Revisa cada rincón: $(3, 2)$ da $9 + 4 = 13$.` }],
              explain: r`Evalúe en cada esquina: $0$, $12$, $13$, $6$. Lo mejor es $13$ en $(3, 2)$. El principio de las esquinas garantiza que ningún punto interior funciona mejor.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Los precios cambian",
              prompt: r`La ganancia del pan aumenta a \$8 por barra (las tortas permanecen en \$5). Revisa las esquinas: ¿cuál es el nuevo beneficio máximo?`,
              unit: r`\$`,
              answer: 440,
              wrong: [{ v: 400, why: r`Revisa cada rincón: $(30, 40)$ da $8(30) + 5(40) = 440$, más que los 400 de $(50, 0)$.` }, { v: 250, why: "Ese es el rincón de los pasteles. El pan ahora es mucho más rentable." }],
              explain: r`Esquinas: $(50, 0) \to 400$; $(30, 40) \to 240 + 200 = 440$; $(0, 50) \to 250$. El máximo todavía está en $(30, 40)$: **\$440**, ya que no se ha alcanzado el umbral de \$10.`,
            },
          ],
          recap: [
            "Las líneas de igual beneficio son paralelas. Deslícelos hacia afuera para aumentar las ganancias.",
            "Un objetivo lineal se maximiza en una esquina de la región factible.",
            "El mejor rincón sólo cambia cuando los precios cruzan un umbral.",
          ],
        },
        {
          id: 'diet',
          title: "El problema de la dieta",
          summary: "Minimizar costos",
          icon: 'down',
          steps: [
            {
              type: 'explain',
              title: "Dieta saludable más barata",
              body: r`En 1945, el economista George Stigler preguntó: ¿cuál es la dieta más barata que cubre todas las necesidades nutricionales? Se convirtió en uno de los primeros grandes problemas de programación lineal.

Una versión pequeña: el alimento A cuesta £3 por unidad y aporta 2 g de proteína y 1 mg de vitamina; El alimento B cuesta £4 por unidad y proporciona 1 g de proteína y 3 mg de vitamina. Necesitas al menos 8 g de proteína y 9 mg de vitamina. Ahora las restricciones son "**al menos**" y **minimizamos** el costo.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Minimizar costo",
              prompt: r`Arrastra el plan (unidades de A hacia arriba, unidades de B hacia arriba) hasta la dieta más barata que cumpla ambos requisitos. La región factible está sombreada.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.5, xmax: 10, ymin: -0.5, ymax: 9, grid: 1, axes: { xlabel: "unidades de A", ylabel: "unidades de B" }, maxWidth: 480,
                params: { x: { min: 0, max: 10, step: 0.5, value: 6, slider: false }, y: { min: 0, max: 9, step: 0.5, value: 5, slider: false } },
                curves: [{ f: (x) => 8 - 2 * x, color: 'blue' }, { f: (x) => (9 - x) / 3, color: 'teal' }, { f: (x, p) => (3 * p.x + 4 * p.y - 3 * x) / 4, color: 'coral', dash: true }],
                under: ({ plot, s }) => [s('path', { d: [[0, 9], [0, 8], [3, 2], [9, 0], [10, 0], [10, 9]].map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x)} ${plot.Y(y)}`).join('') + 'Z', class: 'fl-violet-soft', opacity: 0.8 })],
                points: [{ x: (p) => p.x, y: (p) => p.y, drag: { x: 'x', y: 'y' }, color: 'coral' }],
                readout: (p) => (dietOK(p.x, p.y) ? r`costo $= 3(${fix(p.x, 1)}) + 4(${fix(p.y, 1)}) = £${fix(3 * p.x + 4 * p.y, 2)}$` : `**No es suficiente** ${2 * p.x + p.y < 8 ? "proteína" : ''}${2 * p.x + p.y < 8 && p.x + 3 * p.y < 9 ? " o " : ''}${p.x + 3 * p.y < 9 ? "vitamina" : ''}`),
                goal: (p) => dietOK(p.x, p.y) && 3 * p.x + 4 * p.y === 17,
                hint: "Deslice la línea de costo discontinua hacia el origen lo más que pueda mientras sigue tocando la región sombreada.",
                solution: { x: 3, y: 2 },
              },
              explain: r`La dieta más barata es **3 unidades de A y 2 de B**, que cuesta £17, en la esquina donde ambos requisitos se cumplen exactamente. Consulta las otras esquinas: todas las B, $(0, 8)$, cuesta £32; todo A, $(9, 0)$, cuesta £27. La mezcla gana.`,
            },
            {
              type: 'mcq',
              title: "Ilimitado hacia arriba",
              prompt: r`Esta región factible se extiende hasta el infinito (siempre se puede comer más). ¿Por qué eso no es un problema aquí?`,
              choices: [
                { t: "Estamos minimizando coste, y el punto más barato sigue estando en una esquina cerca del origen", ok: true },
                { t: "Porque la comida infinita es gratis", why: "Más comida cuesta más. Como queremos el mínimo, el otro lado de la región nunca importa." },
                { t: "Es un problema: no hay solución", why: "No hay un máximo, pero sí un mínimo, en un rincón." },
              ],
              explain: r`Una región ilimitada no tiene un costo **máximo**, pero aún así puede tener un costo **mínimo**. Si hubiéramos intentado maximizar, el problema sería "ilimitado": siempre mejorable. El problema original de Stigler tenía 77 alimentos y 9 nutrientes; El equipo de Jack Laderman lo resolvió a mano en 1947, utilizando calculadoras de escritorio, en aproximadamente 120 días-persona.`,
            },
            {
              type: 'mcq',
              title: "Requisitos imposibles",
              prompt: r`Un nutricionista añade al problema de la dieta un nuevo requisito: ninguna combinación de alimentos disponibles puede satisfacer a los demás. ¿Qué informa la programación lineal?`,
              choices: [
                { t: r`El problema es inviable: la región factible está vacía`, ok: true },
                { t: r`Elige la dieta más cercana de todos modos.`, why: r`La programación lineal simple no hace concesiones. Informa que ningún punto satisface todas las restricciones.` },
                { t: r`El costo se vuelve cero.`, why: r`Sin un punto factible, no hay ningún costo que minimizar.` },
              ],
              explain: r`Si las restricciones se contradicen entre sí, no hay región factible ni solución. Los solucionadores detectan esto e informan **inviable**; el modelador debe entonces flexibilizar un requisito. En 1945, George Stigler planteó por primera vez el problema de la dieta, resolviéndolo aproximadamente a mano.`,
            },
            {
              type: 'numeric',
              title: "Proteína con un presupuesto",
              prompt: r`El alimento A cuesta £2 por unidad y aporta 3 g de proteína; El alimento B cuesta £3 por unidad y da 6 g. ¿Cuál es la forma más económica de obtener exactamente 12 g de proteína (se permiten fracciones de unidades), en libras?`,
              unit: '£',
              answer: 6,
              tol: 0.001,
              explain: r`B da 2 g por libra, A solo 1,5 g por libra, así que use solo B: 2 unidades por £6. Todo A costaría £8. Con un solo requisito, el mejor plan utiliza el alimento con mejor valor por libra.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un aumento de precio",
              prompt: r`El precio del alimento B aumenta a £10 por unidad. Revisando las esquinas $(0, 8)$, $(3, 2)$ y $(9, 0)$, ¿cuál es el nuevo costo mínimo?`,
              unit: '£',
              answer: 27,
              wrong: [{ v: 29, why: r`$(3, 2)$ ahora cuesta $9 + 20 = 29$, pero el $(9, 0)$ de esquina totalmente A cuesta solo 27.` }],
              explain: r`$(0, 8) \to 80$; $(3, 2) \to 9 + 20 = 29$; $(9, 0) \to 27$. Ahora el plan más barato es **toda la comida A**: £27. Un cambio de precio lo suficientemente grande cambia el ángulo óptimo.`,
            },
          ],
          recap: [
            "Las restricciones \"al menos\" dan regiones que pueden ser ilimitadas.",
            "El costo mínimo todavía ocurre en una esquina.",
            "El problema de la dieta fue uno de los primeros grandes programas lineales.",
          ],
        },
        {
          id: 'shadow',
          title: "Precios sombra",
          summary: "¿Cuánto vale un kilogramo más?",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Valorar un recurso",
              body: r`La mejor ganancia de la panadería es \$290. Un proveedor ofrece harina extra. ¿Cuánto debería pagar el panadero por ello? No más que el beneficio extra que permite. Esa ganancia adicional por unidad de recurso se llama **precio sombra**.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Mas harina",
              prompt: r`Con más harina, se mueve el mejor rincón. Encuentra la cantidad de harina que permite a la panadería obtener una ganancia máxima de exactamente **\$306**.`,
              widget: {
                kind: 'graph', xmin: 90, xmax: 150, ymin: 270, ymax: 340, grid: 10, gridY: 10, height: 260, padL: 52, axes: { xlabel: "harina (kg)", ylabel: "mejor beneficio", xAt: 90, yAt: 270 },
                params: { F: { min: 90, max: 150, step: 5, value: 100, slider: false } },
                curves: [{ f: (F) => 0.8 * F + 210, color: 'violet', width: 3 }],
                points: [{ x: (p) => p.F, y: (p) => 0.8 * p.F + 210, drag: { x: 'F' }, color: 'coral' }],
                readout: (p) => r`harina ${p.F} kg: mejor plan $x = ${((3 * p.F - 150) / 5).toFixed(0)}$, $y = ${((300 - p.F) / 5).toFixed(0)}$, beneficio \$${(0.8 * p.F + 210).toFixed(0)}`,
                goal: (p) => p.F === 120,
                hint: "Cada kilogramo extra de harina aporta la misma cantidad de beneficio. Calcula cuánto en la gráfica.",
                solution: { F: 120 },
              },
              explain: r`Con 120 kg, el mejor plan es 42 panes y 36 pasteles, lo que genera \$306. La ganancia aumenta en \$16 por 20 kg: **\$0,80 por kilogramo**. Ése es el precio sombra de la harina. Si la harina cuesta menos de 80 céntimos adicionales por kilogramo, vale la pena comprar más.`,
            },
            {
              type: 'numeric',
              title: "Leer el precio sombra",
              prompt: r`Desde la línea, mejor beneficio $= 0.8F + 210$. ¿En cuántos dólares aumenta la mejor ganancia por cada kilogramo extra de harina?`,
              unit: r`\$`,
              answer: 0.8,
              tol: 0.001,
              wrong: [{ v: 3, why: "Un kilo de más no sólo produce más pan: el mejor plan reequilibra el pan y los pasteles." }],
              explain: r`\$0,80 por kg. Sorprendentemente, la harina extra hace que la panadería hornee **más pan y menos pasteles** (el tiempo en el horno aún es limitado), y la ganancia neta es de 80 centavos por kilogramo.`,
            },
            {
              type: 'numeric',
              title: "¿Vale la pena comprarlo?",
              prompt: r`El precio sombra de la harina en una panadería es de £2 por kg: cada kilogramo extra añade £2 al beneficio máximo (para pequeños cambios). Un proveedor ofrece 10 kg más a £1,50 el kg. ¿Cuánto gana la panadería al comprarlo?`,
              unit: '£',
              answer: 5,
              wrong: [{ v: 20, why: r`Esa es la ganancia extra antes de pagar la harina.` }],
              explain: r`La harina extra añade alrededor de $10 \times 2 = £20$ de ganancias y cuesta $10 \times 1.50 = £15$, una ganancia de **£5**. Los precios sombra les dicen a los administradores exactamente por qué recursos vale la pena pagar más y cuánto más.`,
            },
            {
              type: 'numeric',
              title: "Comprar con descuento",
              prompt: r`La harina tiene un precio sombra de £4 por kg: cada kilogramo extra añade £4 al mejor beneficio (dentro del rango relevante). Un proveedor ofrece 10 kg a £3 el kg. ¿En cuánto aumenta la ganancia su compra, en libras?`,
              unit: '£',
              answer: 10,
              tol: 0.001,
              explain: r`Cada kilogramo gana £4 y cuesta £3, una ganancia de £1, por lo que 10 kg suman **£10**. Si el precio fuera superior a £4, la compra perdería dinero: el precio sombra es lo máximo que vale la pena pagar.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Recursos no utilizados",
              prompt: r`Supongamos que el mejor plan deja 20 horas de horno sin utilizar. ¿Cuál sería el precio sombra del tiempo de horno?`,
              choices: [
                { t: "Cero: más tiempo en el horno no ayudaría, ya que parte ya está inactiva", ok: true },
                { t: "Lo mismo que la harina", why: "Los precios sombra están separados para cada recurso. La capacidad ociosa no tiene valor extra." },
                { t: "muy alto", why: "Si ya tienes tiempo libre en el horno, más no aporta nada." },
              ],
              explain: r`Una restricción que no es "estricta" en el nivel óptimo tiene un precio sombra de **cero**. Los precios sombra provienen del programa lineal **dual**, un problema especular sobre la valoración de recursos, descubierto por John von Neumann y desarrollado por Dantzig y otros. Guían decisiones reales sobre dónde invertir.`,
            },
          ],
          recap: [
            "Un precio sombra es el beneficio extra óptimo por unidad extra de un recurso.",
            r`Aquí la harina vale \$0,80 por kilo extra.`,
            "Los recursos sobrantes en el óptimo tienen un precio sombra de cero.",
          ],
        },
      ],
    },
    {
      title: "A escala",
      summary: "Algoritmos y problemas con números enteros.",
      lessons: [
        {
          id: 'simplex',
          title: "El método símplex",
          summary: "De esquina a esquina, cuesta arriba",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Miles de variables",
              body: r`Los problemas reales tienen miles de variables y restricciones: la región factible es una forma en miles de dimensiones con astronómicamente muchos vértices. Revisar cada rincón es inútil.

En 1947, George Dantzig inventó el **método simplex**: comenzar en una esquina, luego moverse repetidamente a lo largo de un borde hasta una esquina vecina con un mejor valor, hasta que ningún vecino sea mejor. Debido a que la región es convexa (no tiene abolladuras), una esquina sin un mejor vecino es la mejor en general.`,
            },
            {
              type: 'numeric',
              title: "Demasiados rincones",
              prompt: r`Un problema con 10 variables y 20 restricciones puede tener hasta $\binom{20}{10}$ esquinas. ¿Cuántos es eso?`,
              hint: r`$\binom{20}{10}$ ("20 elige 10") cuenta las formas de elegir 10 de las 20 restricciones. La tecla nCr de una calculadora da: 20 nCr 10. A mano es $\dfrac{20 \times 19 \times \dots \times 11}{10 \times 9 \times \dots \times 1}$.`,
              answer: 184756,
              wrong: [{ v: 200, why: r`$\binom{20}{10}$ es "20 elige 10", la cantidad de formas de elegir 10 restricciones entre 20.` }],
              explain: r`$\binom{20}{10} = 184{,}756$. Los problemas reales con miles de restricciones tienen más rincones que átomos en el universo; sin embargo, el método simplex normalmente visita sólo unas pocas veces más rincones que restricciones.`,
            },
            {
              type: 'mcq',
              title: "Por qué detenerse es seguro",
              prompt: r`¿Por qué el método simplex puede detenerse tan pronto como ningún rincón vecino mejora el beneficio?`,
              choices: [
                { t: "Para un objetivo lineal en una región convexa, la mejor esquina local es también la mejor esquina global.", ok: true },
                { t: "Porque ha revisado cada rincón", why: "Por lo general, visita sólo una pequeña fracción de las esquinas. La convexidad es lo que hace que detenerse sea seguro." },
                { t: "No puede: podría detenerse en un rincón peor", why: "Con un objetivo lineal y una región factible convexa, no hay picos falsos." },
              ],
              explain: r`En una región convexa, una función lineal no tiene picos falsos: si no puedes mejorar dando un paso hacia una esquina vecina, estás en la cima. Esto es muy diferente de los paisajes llenos de baches del curso de Cálculo Multivariable, donde el ascenso en gradiente puede quedarse atascado en una colina más baja.`,
            },
            {
              type: 'mcq',
              title: "Rápido en la práctica",
              prompt: r`En 1972, Klee y Minty construyeron ejemplos en los que el método simplex visita un número exponencial de esquinas. Sin embargo, sigue siendo uno de los algoritmos más utilizados en el mundo. ¿Por qué?`,
              choices: [
                { t: r`En problemas reales casi siempre termina en un pequeño número de pasos, y los casos malos son extremadamente artificiales.`, ok: true },
                { t: r`Las computadoras se volvieron lo suficientemente rápidas como para visitar cada rincón`, why: r`Exponencialmente, muchos rincones derrotarían a cualquier computadora. El método rara vez se acerca a eso.` },
                { t: r`Más tarde se demostró que los ejemplos de Klee y Minty estaban equivocados.`, why: r`Tienen razón. Simplemente casi nunca ocurren en la práctica.` },
              ],
              explain: r`El peor de los casos y el comportamiento típico pueden diferir enormemente. En 2001, Spielman y Teng explicaron por qué ("análisis suavizado"): pequeñas perturbaciones aleatorias hacen que los casos graves desaparezcan. Mientras tanto, los **métodos de punto interior** (Karmarkar, 1984) ofrecen un tiempo polinomial garantizado.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Caminando por las esquinas",
              body: r`Aquí está el método simplex para un pequeño problema: maximizar el beneficio $3x + 2y$ sobre la región sombreada. Avanza por él: cada paso se dirige a una esquina vecina con mayor beneficio.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.5, xmax: 7, ymin: -0.5, ymax: 6.5, grid: 1, maxWidth: 440, axes: { xticks: 1, yticks: 1 },
                params: { k: { min: 0, max: 2, step: 1, value: 0, label: "paso", color: 'violet' } },
                extra: ({ plot, p, s }) => { const poly = [[0, 0], [5, 0], [5, 2], [3, 4], [0, 5]], path = [[0, 0], [5, 0], [5, 2]]; const els = [s('path', { d: 'M' + poly.map(([x, y]) => `${plot.X(x)} ${plot.Y(y)}`).join('L') + 'Z', class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 2 })]; for (let i = 0; i < p.k; i++) els.push(s('line', { x1: plot.X(path[i][0]), y1: plot.Y(path[i][1]), x2: plot.X(path[i + 1][0]), y2: plot.Y(path[i + 1][1]), stroke: 'var(--coral)', 'stroke-width': 4 })); poly.forEach(([x, y]) => els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 5, class: 'fl-ink' }))); const [cx, cy] = path[p.k]; els.push(s('circle', { cx: plot.X(cx), cy: plot.Y(cy), r: 9, class: 'fl-coral' })); return els; },
                readout: (p) => { const path = [[0, 0], [5, 0], [5, 2]], [x, y] = path[p.k]; return `esquina (${x}, ${y}): beneficio **${3 * x + 2 * y}**${p.k === 2 ? " · ningún vecino es mejor: óptimo ✓" : ''}`; },
              },
              after: r`De $(0,0)$ el método pasa a $(5, 0)$ (beneficio 15), luego a $(5, 2)$ (beneficio 19). Sus vecinos, $(3, 4)$ con 17 y $(5, 0)$ con 15, son ambos peores, por lo que se detiene: para problemas lineales, una curva mejor que sus vecinos es la mejor de todas. Nunca tuvo que visitar $(0, 5)$ o $(3, 4)$.`,
            },
            { /*anim:optimization*/
              type: 'explain',
              kicker: "Explora",
              title: "Dos caminos hacia la cima",
              body: r`Una región factible con nueve esquinas y un beneficio que crece hacia la parte superior derecha (las líneas discontinuas son líneas de igual beneficio). El método {coral:simplex comienza en una esquina y camina a lo largo de los bordes, una esquina mejor a la vez. Un método de punto interior {blue: comienza en el medio y va directo a la respuesta.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.25, xmax: 1.25, ymin: -1.2, ymax: 1.2, grid: false, axes: false, maxWidth: 440,
                animate: { param: 't', speed: 0.8, max: 7.5, autoplay: true },
                under: ({ plot, s }) => {
                  const els = [s('path', { d: LP_VERTS.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('') + 'Z', class: 'fl-violet-soft', stroke: 'var(--violet)', 'stroke-width': 2 })];
                  for (let v = -1.2; v <= 1.2; v += 0.3) {
                    const px = -LP_C[1], py = LP_C[0];
                    els.push(s('line', { x1: plot.X(v * LP_C[0] - 2 * px), y1: plot.Y(v * LP_C[1] - 2 * py), x2: plot.X(v * LP_C[0] + 2 * px), y2: plot.Y(v * LP_C[1] + 2 * py), stroke: 'var(--ink-3)', 'stroke-width': 1, 'stroke-dasharray': '3 6', opacity: 0.6 }));
                  }
                  return els;
                },
                clipExtra: true,
                extra: ({ plot, p, s }) => {
                  const n = LP_SIMPLEX.length - 1, T = Math.min(p.t, 6), els = [];
                  // simplex: one edge per time unit (spread over 6 units)
                  const u = (T / 6) * n, k = Math.min(n - 1, Math.floor(u)), f = Math.min(1, u - k);
                  const sp = LP_SIMPLEX.slice(0, k + 1).concat([[LP_SIMPLEX[k][0] + (LP_SIMPLEX[k + 1][0] - LP_SIMPLEX[k][0]) * f, LP_SIMPLEX[k][1] + (LP_SIMPLEX[k + 1][1] - LP_SIMPLEX[k][1]) * f]]);
                  const line = (pts, col, w) => s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(''), fill: 'none', stroke: `var(--${col})`, 'stroke-width': w, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
                  els.push(line(sp, 'coral', 4));
                  LP_SIMPLEX.slice(0, k + 1).forEach(([x, y]) => els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 5, class: 'fl-coral' })));
                  // move along the central path at a steady speed (by length, not by μ)
                  const cum = [0];
                  for (let i = 1; i < LP_CENTRAL.length; i++) cum.push(cum[i - 1] + Math.hypot(LP_CENTRAL[i][0] - LP_CENTRAL[i - 1][0], LP_CENTRAL[i][1] - LP_CENTRAL[i - 1][1]));
                  const goal = (T / 6) * cum[cum.length - 1], ip = [LP_CENTRAL[0]];
                  for (let i = 1; i < LP_CENTRAL.length; i++) {
                    if (cum[i] <= goal) { ip.push(LP_CENTRAL[i]); continue; }
                    const w = (goal - cum[i - 1]) / (cum[i] - cum[i - 1]);
                    ip.push([LP_CENTRAL[i - 1][0] + (LP_CENTRAL[i][0] - LP_CENTRAL[i - 1][0]) * w, LP_CENTRAL[i - 1][1] + (LP_CENTRAL[i][1] - LP_CENTRAL[i - 1][1]) * w]);
                    break;
                  }
                  els.push(line(ip, 'blue', 3.5));
                  const [ex, ey] = sp[sp.length - 1], [bx, by] = ip[ip.length - 1];
                  els.push(s('circle', { cx: plot.X(ex), cy: plot.Y(ey), r: 8, class: 'fl-coral', stroke: 'var(--card)', 'stroke-width': 2 }));
                  els.push(s('circle', { cx: plot.X(bx), cy: plot.Y(by), r: 8, class: 'fl-blue', stroke: 'var(--card)', 'stroke-width': 2 }));
                  return els;
                },
                readout: (p) => { const n = LP_SIMPLEX.length - 1, k = Math.min(n, Math.floor((Math.min(p.t, 6) / 6) * n + 1e-9)); return `simplex: ${k} de ${n} aristas recorridas · camino interior: ${p.t >= 6 ? "llegó" : "cortando por el medio"}`; },
              },
              after: r`El método simplex sólo se aplica en las esquinas y aquí necesita cuatro escalones de borde. Con millones de curvas, suele ser rápido, pero su recorrido puede rodear los límites. Los métodos de puntos interiores siguen una curva suave, el **camino central**, que se mantiene alejado de las paredes hasta el final. Cada paso cuesta más trabajo, pero el número de pasos crece muy lentamente con el tamaño del problema.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Una ruta diferente",
              prompt: r`En 1984, Narendra Karmarkar publicó un método que atraviesa el **interior** de la región factible en lugar de caminar a lo largo de sus bordes. ¿Por qué podría ayudar eso?`,
              choices: [
                { t: "Se evitan largas caminatas alrededor del límite; Estos métodos de punto interior están garantizados rápidos en el peor de los casos.", ok: true },
                { t: "El interior contiene mejores soluciones que las esquinas.", why: "Lo óptimo todavía está en una esquina (o borde). Los métodos interiores simplemente se acercan a él por un atajo." },
                { t: "No ayuda; Los bordes siempre son más rápidos.", why: "Para algunos problemas cuidadosamente construidos, el método simplex requiere muchos pasos exponencialmente; Los métodos de punto interior nunca funcionan." },
              ],
              explain: r`El método simplex es rápido en la práctica, pero los ejemplos artificiales (Klee y Minty, 1972) lo obligan a visitar exponencialmente muchos rincones. **Métodos de punto interior** se ejecutan en tiempo polinómico incluso en el peor de los casos, y los solucionadores modernos utilizan ambos enfoques.`,
            },
          ],
          recap: [
            "El método simplex va de esquina a esquina mejor.",
            "La convexidad garantiza que el mejor rincón local es el mejor global.",
            "Los métodos de punto interior toman un atajo por el medio.",
          ],
        },
        {
          id: 'knapsack',
          title: "El problema de la mochila",
          summary: "Solo artículos enteros",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Tómalo o déjalo",
              body: r`La mochila de un excursionista tiene capacidad para 10 kg. Cada artículo tiene un peso y un valor (qué tan útil es). No se puede llevar media tienda: cada artículo está dentro o fuera. ¿Qué artículos dan más valor sin exceder el límite de peso?

Este es el **problema de la mochila**. Como las opciones son de todo o nada, el principio de la esquina ya no se aplica y el problema se vuelve mucho más difícil.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Empacar la mochila",
              prompt: r`Encienda los artículos para empacarlos: tienda de campaña (5 kg, valor 60), estufa (3 kg, 50), cámara (2 kg, 40), libros (4 kg, 30), bocadillos (1 kg, 15). Encuentra la carga más valiosa que pese como máximo 10 kg.`,
              widget: {
                kind: 'bits', n: 5, value: 0, labels: ITEMS.map((it) => it[0]), colors: ['coral', 'amber', 'blue', 'violet', 'teal'], maxWidth: 500,
                readout: (v, b) => {
                  const { w, v: val } = pack(b);
                  return `peso **${w} kg**${w > 10 ? " (¡demasiado pesado!)" : ''} · valor **${val}**`;
                },
                goal: (v, b) => { const { w, v: val } = pack(b); return w <= 10 && val === 150; },
                hint: "Prueba primero los tres elementos con los valores más altos por kilogramo y luego compruebe si una combinación diferente funciona mejor.",
                solution: 28,
              },
              explain: r`Tienda, estufa y cámara: exactamente 10 kg, valor **150**. Con solo combinaciones $2^5 = 32$ puedes comprobarlas todas, pero con 100 elementos hay $2^{100} \approx 10^{30}$, demasiados.`,
            },
            {
              type: 'mcq',
              title: "La trampa codiciosa",
              prompt: r`Una estrategia "codiciosa" empaqueta artículos en orden de valor por kilogramo (cámara 20, estufa 16,7, bocadillos 15, tienda de campaña 12, libros 7,5), agregando cada uno si cabe. ¿Qué consigue aquí?`,
              choices: [
                { t: "Valor 135 (cámara, estufa, snacks, libros): bueno, pero no el mejor", ok: true },
                { t: "El mejor valor posible, 150", why: "Después de la cámara, la estufa y los bocadillos (6 kg), la tienda ya no cabe, por lo que el codicioso se lleva los libros." },
                { t: "nada encaja", why: "Cabe mucho: la cámara, la estufa, la comida y los libros pesan exactamente 10 kg." },
              ],
              explain: r`Codicioso toma cámara, estufa y bocadillos (6 kg), luego no cabe la carpa (5 kg), así que agrega los libros: valor 135. Al tomar los pequeños bocadillos bloqueó la valiosa carpa. Las decisiones codiciosas son rápidas y a menudo decentes, pero no siempre óptimas.`,
            },
            {
              type: 'numeric',
              title: "Comprobando todo",
              prompt: r`Con 20 artículos, cada uno empacado o abandonado, ¿cuántas selecciones diferentes hay para verificar mediante fuerza bruta?`,
              unit: "selecciones",
              answer: 2 ** 20,
              wrong: [{ v: 400, why: r`Cada elemento duplica el número de opciones: $2 \times 2 \times \cdots$, no $20 \times 20$.` }, { v: 2432902008176640000, why: r`¡Son 20!, el número de **pedidos**. Cada elemento simplemente entra o sale: $2^{20}$.` }],
              explain: r`$2^{20} = 1{,}048{,}576$, alrededor de un millón: fácil para una computadora. Pero 100 elementos brindan selecciones $2^{100} \approx 10^{30}$, mucho más allá de cualquier computadora, razón por la cual los métodos inteligentes (programación dinámica, bifurcación y vinculación) son importantes.`,
            },
            {
              type: 'mcq',
              title: "Cortando el queso",
              prompt: r`En el problema de la mochila **fraccional**, puedes tomar parte de un artículo (como un bloque de queso). ¿Qué estrategia es óptima entonces?`,
              choices: [
                { t: r`Codicioso: toma los artículos en orden de valor por kilogramo, dividiendo el último`, ok: true },
                { t: r`Aún revisa cada subconjunto`, why: r`Con elementos divisibles, la elección codiciosa probablemente no tiene parangón.` },
                { t: r`Toma primero los artículos más valiosos.`, why: r`El valor por sí solo ignora el peso; El valor por kilogramo es lo que importa.` },
              ],
              explain: r`Permitir fracciones elimina el dilema del todo o nada que dificulta la mochila ordinaria. Se convierte en un programa lineal simple, que se resuelve instantáneamente clasificando.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Qué tan difícil?",
              prompt: r`¿Qué se sabe acerca de cómo resolver el problema de la mochila exactamente para muchos artículos?`,
              choices: [
                { t: "Es NP-difícil: ningún algoritmo conocido resuelve todos los casos rápidamente, aunque métodos inteligentes manejan tamaños realistas.", ok: true },
                { t: "Siempre se puede resolver instantáneamente ordenando", why: "Ordenar por densidad de valores da la respuesta codiciosa, que acabamos de ver puede ser incorrecta." },
                { t: "Se ha demostrado que es imposible de resolver.", why: "Es solucionable, pero potencialmente lento: verificar todas las combinaciones siempre funciona, eventualmente." },
              ],
              explain: r`Knapsack es uno de los 21 problemas NP completos clásicos de Richard Karp (1972). Sin embargo, un método de programación dinámica lo resuelve rápidamente cuando los pesos son números enteros pequeños y los solucionadores de ramificación y unión manejan miles de elementos. Aparece en la elaboración de presupuestos, carga de carga y corte de materiales.`,
            },
          ],
          recap: [
            "En el problema de la mochila, los artículos son todo o nada.",
            "Greedy (primero el mejor valor por kilogramo) es rápido pero puede perder el óptimo.",
            "La mochila exacta es NP-dura en general, aunque los métodos prácticos funcionan bien.",
          ],
        },
        {
          id: 'assignment',
          title: "Problemas de asignación",
          summary: "¿Quién hace qué trabajo?",
          icon: 'hand',
          steps: [
            {
              type: 'explain',
              title: "Emparejar trabajadores con puestos de trabajo",
              body: r`Tres trabajadores, tres trabajos y una tabla de cuántas horas necesita cada trabajador para cada trabajo:

| | pintura | cableado | plomería |
|---|---|---|---|
| ana | 9 | 2 | 7 |
| ben | 6 | 4 | 3 |
| cleo | 5 | 8 | 1 |

Cada trabajador obtiene exactamente un trabajo. ¿Qué tarea minimiza el total de horas?`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Encuentra la mejor tarea",
              prompt: r`Revise las seis tareas posibles y encuentre la que tenga el total más pequeño.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 4, grid: false, axes: false, height: 200,
                params: { k: { min: 0, max: 5, step: 1, value: 0, label: "tarea", color: 'violet', format: (v) => `#${v + 1}` } },
                extra: ({ plot, p, s }) => {
                  const els = [];
                  WORKERS.forEach((wk, w) => {
                    const y = 3.3 - w * 1.2, j = PERMS[p.k][w];
                    els.push(s('text', { x: plot.X(1.2), y: plot.Y(y) + 6, class: 'lbl', 'text-anchor': 'middle', text: wk }));
                    els.push(s('line', { x1: plot.X(2), x2: plot.X(6.6), y1: plot.Y(y), y2: plot.Y(3.3 - j * 1.2), stroke: 'var(--violet)', 'stroke-width': 3 }));
                    els.push(s('text', { x: plot.X(3.1), y: plot.Y(y + 0.24 * (3.3 - j * 1.2 - y)) - 6, class: 'tick halo-text', 'text-anchor': 'middle', text: `${COST[w][j]} h` })); // near the worker, so crossing lines never stack their labels
                  });
                  JOBS.forEach((jb, j) => els.push(s('text', { x: plot.X(8.2), y: plot.Y(3.3 - j * 1.2) + 6, class: 'lbl', 'text-anchor': 'middle', text: jb })));
                  return els;
                },
                readout: (p) => `total: **${assignCost(p.k)} horas**`,
                goal: (p) => assignCost(p.k) === 9,
                hint: "Observa que Ana es la más rápida en cableado y Cleo en plomería.",
                solution: { k: 2 },
              },
              explain: r`Ana → cableado (2), Ben → pintura (6), Cleo → fontanería (1): **9 horas**. Tenga en cuenta que Ben no consigue su mejor trabajo (plomería, 3 h); el óptimo general a veces exige que los individuos hagan concesiones.`,
            },
            {
              type: 'numeric',
              title: "¿Cuántas asignaciones?",
              prompt: r`Con 10 trabajadores y 10 trabajos, ¿cuántas asignaciones individuales diferentes hay?`,
              answer: 3628800,
              wrong: [{ v: 100, why: "El primer trabajador tiene 10 opciones, el siguiente 9, y así sucesivamente: ¡10!" }],
              explain: r`$10! = 3{,}628{,}800$. Con 30 trabajadores, $30! \approx 2.7 \times 10^{32}$: la fuerza bruta no tiene remedio. Sin embargo, el **método húngaro** (Kuhn, 1955, basado en el trabajo de Kőnig y Egerváry) resuelve problemas de asignación en tiempo polinomial.`,
            },
            {
              type: 'mcq',
              title: "El método húngaro",
              prompt: r`En 1955, Harold Kuhn publicó un algoritmo rápido para el problema de asignación, nombrándolo en honor a dos matemáticos húngaros cuyo trabajo se basó en él. Aproximadamente, ¿cómo crece su tiempo de ejecución con los trabajadores y empleos de $n$?`,
              choices: [
                { t: r`Como $n^3$: alrededor de un millón de pasos para 100 trabajadores`, ok: true },
                { t: r`Al igual que $n!$, el número de asignaciones`, why: r`Eso es fuerza bruta. El algoritmo evita verificar cada asignación.` },
                { t: r`Me gusta $2^n$`, why: r`Un crecimiento exponencial dejaría sin esperanza a 100 trabajadores. El método húngaro es polinómico.` },
              ],
              explain: r`Su tiempo de ejecución crece como $n^3$ (en su forma mejorada), por lo que asignar 100 trabajadores a 100 trabajos requiere alrededor de un millón de pasos, en comparación con las asignaciones $100! \approx 10^{158}$ para verificar por fuerza bruta. Se utiliza para programar, compartir viajes e incluso hacer coincidir pistas de partículas en experimentos de física.`,
            },
            {
              type: 'numeric',
              title: "Tiempo polinomial",
              prompt: r`El método húngaro requiere aproximadamente $n^3$ pasos para trabajadores $n$. ¿Aproximadamente cuántos pasos son para 100 trabajadores?`,
              answer: 1e6,
              relTol: 0.001,
              explain: r`Pasos $100^3 = 1{,}000{,}000$, una fracción de segundo, en comparación con las asignaciones $100! \approx 9 \times 10^{157}$ para verificar por fuerza bruta.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Fácil a pesar de los números enteros",
              prompt: r`Los problemas de asignación requieren números enteros (un trabajador no puede hacer la mitad de un trabajo), como una mochila. Sin embargo, son fáciles de resolver. ¿Por qué?`,
              choices: [
                { t: "Las esquinas de su programa lineal tienen automáticamente coordenadas de números enteros, por lo que los métodos LP ordinarios dan respuestas enteras.", ok: true },
                { t: "Son pequeños en la práctica.", why: "Son fáciles incluso cuando son enormes: la estructura de las restricciones es especial." },
                { t: "Porque siempre hay una solución codiciosa", why: "Los codiciosos también pueden fracasar aquí. La verdadera razón es la estructura especial de las restricciones." },
              ],
              explain: r`Las restricciones de un problema de asignación tienen una forma especial ("totalmente unimodular"), que garantiza que cada rincón de su región factible tenga coordenadas de números enteros. Entonces la programación lineal ordinaria lo resuelve exactamente. Detectar dicha estructura es una habilidad clave en la optimización.`,
            },
          ],
          recap: [
            "Los problemas de asignación relacionan a los trabajadores con los puestos de trabajo con un costo total mínimo.",
            "La fuerza bruta crece como n!, pero el método húngaro es rápido.",
            "Una estructura especial puede facilitar los problemas de números enteros.",
          ],
        },
      ],
    },
  ],
};
