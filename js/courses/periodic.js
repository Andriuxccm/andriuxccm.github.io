import * as Dw from '../lib/draw.js';
const r = String.raw;
const SYM = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr'.split(' ');
const NAME = "hidrógeno helio litio berilio boro carbono nitrógeno oxígeno flúor neón sodio magnesio aluminio silicio fósforo azufre cloro argón potasio calcio escandio titanio vanadio cromo manganeso hierro cobalto níquel cobre zinc galio germanio arsénico selenio bromo criptón".split(' ');
const SUB = [['1s', 1], ['2s', 1], ['2p', 3], ['3s', 1], ['3p', 3], ['4s', 1], ['3d', 5], ['4p', 3]]; // [label, boxes]
// first ionisation energies (eV), Z = 1..20
const IE = [13.6, 24.59, 5.39, 9.32, 8.3, 11.26, 14.53, 13.62, 17.42, 21.56, 5.14, 7.65, 5.99, 8.15, 10.49, 10.36, 12.97, 15.76, 4.34, 6.11];
const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const sup = (n) => String(n).split('').map((d) => SUPS[d]).join('');
const fill = (z) => {
  let left = z;
  return SUB.map(([lab, boxes]) => {
    const n = Math.min(left, 2 * boxes);
    left -= n;
    return [lab, boxes, n];
  });
};
const config = (z) => fill(z).filter(([, , n]) => n > 0).map(([lab, , n]) => `${lab}${sup(n)}`).join(' ');

// calculated atomic radii (pm), Z = 1..20 (Clementi et al.)
const RADIUS = [53, 31, 167, 112, 87, 67, 56, 48, 42, 38, 190, 145, 118, 111, 98, 88, 79, 71, 243, 194];
// orbital shapes: angular part along a slice through the z-axis (θ from the z-axis)
const ORBITALS = [
  ['s', () => 1],
  ['p (pz)', (t) => Math.cos(t)],
  ['d (dz²)', (t) => (3 * Math.cos(t) ** 2 - 1) / 2],
  ['d (dxz)', (t) => Math.sin(2 * t)],
  ['f (fz³)', (t) => (5 * Math.cos(t) ** 3 - 3 * Math.cos(t)) / 2],
];
// Pauling electronegativities for Z = 1..20 (noble gases have none)
const EN = { H: 2.2, Li: 0.98, Be: 1.57, B: 2.04, C: 2.55, N: 3.04, O: 3.44, F: 3.98, Na: 0.93, Mg: 1.31, Al: 1.61, Si: 1.9, P: 2.19, S: 2.58, Cl: 3.16, K: 0.82, Ca: 1.0 };
const ENL = Object.keys(EN);
const bondType = (d) => (d < 0.4 ? "covalente no polar" : d <= 1.7 ? "covalente polar" : "mayormente iónico");
// element symbols up to 118, for the heavy-element lesson
const ALL = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' ');

const PT_SYM = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' ');
// where each element sits: [column 1–18 or f-block column, row, block, subshell]; the f-block is drawn as two separate rows underneath
const PT_POS = (() => {
  const ends = [2, 10, 18, 36, 54, 86, 118], out = [];
  for (let Z = 1; Z <= 118; Z++) {
    const p = ends.findIndex((e) => Z <= e) + 1, k = Z - (p > 1 ? ends[p - 2] : 0);
    let col, row = p, block;
    if (p === 1) { col = k === 1 ? 1 : 18; block = 's'; }
    else if (p <= 3) { col = k <= 2 ? k : k + 10; block = k <= 2 ? 's' : 'p'; }
    else if (p <= 5) { col = k; block = k <= 2 ? 's' : k <= 12 ? 'd' : 'p'; }
    else if (k <= 2) { col = k; block = 's'; }
    else if (k <= 16) { col = k + 1; row = p + 2.6; block = 'f'; }
    else { col = k - 14; block = k <= 26 ? 'd' : 'p'; }
    const n = block === 's' || block === 'p' ? p : block === 'd' ? p - 1 : p - 2;
    out.push([col, row, block, `${n}${block}`]);
  }
  return out;
})();
const PT_COL = { s: 'coral', p: 'blue', d: 'amber', f: 'teal' };
const ptZ = (t) => Math.min(118, Math.max(1, Math.floor(t * 9)));

export default {
  id: 'periodic',
  subject: 'physics',
  title: "Los átomos y la tabla periódica",
  level: "Avanzado",
  cover: 'periodic',
  tagline: "Cómo las reglas cuánticas para los electrones construyen la tabla periódica, explican los enlaces e incluso hacen que el oro sea dorado.",
  description: r`Mendeleev ordenó los elementos según sus propiedades y predijo aquellas que nadie había encontrado todavía. Medio siglo después, la mecánica cuántica explicó por qué funciona su mesa. Aprenda los números cuánticos y el principio de exclusión de Pauli, llene capas de electrones elemento por elemento, utilícelos para explicar los patrones de reactividad, tamaño y energía de ionización, prediga qué enlaces son iónicos y descubra por qué la relatividad hace que el oro sea dorado.`,
  prereq: "Física cuántica",
  chapters: [
    {
      title: "Construyendo átomos",
      summary: "Capas, subcapas y el principio de exclusión.",
      lessons: [
        {
          id: 'mendeleev',
          title: "La mesa de Mendeleev",
          summary: "Patrones antes de explicaciones.",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Un arreglo audaz",
              body: r`En 1869, Dmitri Mendeleev ordenó los 63 elementos conocidos en orden de peso atómico, comenzando una nueva fila cada vez que las propiedades comenzaban a repetirse, de modo que elementos similares (como el litio, el sodio y el potasio) se alinearan en columnas.

Cuando el patrón lo exigía, dejó **espacios** y predijo las propiedades de los elementos faltantes. A uno lo llamó "eka-aluminio": por debajo del aluminio, con un peso atómico de alrededor de 68 y una densidad de alrededor de 6 g/cm³.`,
            },
            {
              type: 'mcq',
              title: "La predicción",
              prompt: r`En 1875, Paul-Émile Lecoq de Boisbaudran descubrió el galio, con un peso atómico de aproximadamente 69,7 y (después de volver a medir) una densidad de 5,9 g/cm³. ¿Por qué fue este un triunfo tan grande para Mendeleev?`,
              choices: [
                { t: "Coincidió con su eka-aluminio predicho, mostrando que la tabla capturó patrones subyacentes reales.", ok: true },
                { t: "Se demostró que los átomos contienen electrones.", why: "Los electrones fueron descubiertos en 1897. El galio confirmó el patrón de la tabla, no el electrón." },
                { t: "Demostró que los pesos atómicos son siempre números enteros.", why: "El peso atómico del galio es aproximadamente 69,7, no un número entero." },
              ],
              explain: r`Las predicciones exitosas (galio en 1875, escandio en 1879, germanio en 1886) convencieron a los químicos de que la tabla periódica reflejaba algo profundo. Nadie sabía todavía qué. En 1913, Henry Moseley demostró que el verdadero orden es por **número atómico**, el número de protones, lo que solucionó algunas anomalías en el orden de peso de Mendeleev.`,
            },
            {
              type: 'numeric',
              title: "Prediciendo el germanio",
              prompt: r`Mendeleev estimó las propiedades del "eka-silicio" faltante promediando sus cuatro vecinos en la tabla: silicio (28,1) arriba, estaño (118,7) abajo, galio (69,7) a la izquierda y arsénico (74,9) a la derecha. ¿Qué peso atómico da ese promedio? (1 decimal).`,
              answer: (28.09 + 118.71 + 69.72 + 74.92) / 4,
              tol: 0.15,
              wrong: [{ v: (28.09 + 118.71) / 2, tol: 0.2, why: "Promedie los cuatro vecinos, no solo los de arriba y los de abajo." }],
              explain: r`$\frac{28.1 + 118.7 + 69.7 + 74.9}{4} \approx 72.9$. El germanio, descubierto en 1886, tiene un peso atómico de 72,6. Mendeleev había predicho 72, junto con su densidad (5,5 g/cm³; real 5,3) y las fórmulas de sus compuestos.`,
            },
            {
              type: 'interactive',
              title: "Radiografías de Moseley",
              body: r`En 1913, Henry Moseley disparó electrones contra objetivos metálicos y midió los rayos X que emitían. La línea más fuerte tiene energía cercana a $10.2\ \text{eV} \times (Z - 1)^2$, donde $Z$ es el número de protones. Un objetivo de cobre emite rayos X de 8,0 keV. Encuentra el número atómico del cobre.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 50, ymin: 0, ymax: 25, grid: false, height: 280, axes: { xlabel: "número atómico Z", ylabel: "Energía de rayos X (keV)", xticks: 10, yticks: 5 },
                params: { z: { min: 2, max: 50, step: 1, value: 20, label: 'Z', color: 'violet', format: (v) => `${v} (${ALL[v - 1]})` } },
                curves: [{ f: (x) => (0.0102 * (x - 1) ** 2), color: 'violet', width: 3 }, { f: () => 8.0, color: 'teal', dash: true }],
                points: [{ x: (p) => p.z, y: (p) => 0.0102 * (p.z - 1) ** 2, color: 'coral' }],
                readout: (p) => `${ALL[p.z - 1]} (Z = ${p.z}): rayos X previstos **${(0.0102 * (p.z - 1) ** 2).toFixed(2)} keV**`,
                goal: (p) => p.z === 29,
                hint: r`Resuelve $10.2\,(Z - 1)^2 = 8000$.`,
                solution: { z: 29 },
              },
              explain: r`$Z = 29$. Trazar $\sqrt{E}$ frente a $Z$ da una línea recta, por lo que Moseley podría leer el número atómico de cada elemento directamente y detectar **espacios** en $Z = 43, 61, 72$ y $75$: elementos aún no descubiertos (tecnecio, prometio, hafnio y renio). Moseley fue asesinado en Gallipoli en 1915, cuando tenía 27 años.`,
            },
            {
              type: 'numeric',
              title: "La ley de moseley",
              prompt: r`Moseley descubrió que la frecuencia de rayos X característica de un elemento es proporcional a $(Z - 1)^2$. ¿Cuántas veces mayor es la frecuencia del zinc ($Z = 30$) que del calcio ($Z = 20$)? (2 decimales.)`,
              hint: r`$\frac{(30 - 1)^2}{(20 - 1)^2} = \frac{29^2}{19^2}$.`,
              answer: (29 / 19) ** 2,
              tol: 0.01,
              explain: r`$\left(\frac{29}{19}\right)^2 \approx 2.33$. El trazado de estas frecuencias reveló que el número atómico, no la masa atómica, ordena la tabla y expuso espacios para elementos no descubiertos.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Fuera de servicio",
              prompt: r`El argón (peso atómico 39,9) viene **antes** del potasio (39,1) en la tabla periódica, aunque es más pesado. ¿Por qué es ese el orden correcto?`,
              choices: [
                { t: "Los elementos están ordenados por número atómico: el argón tiene 18 protones y el potasio 19", ok: true },
                { t: "Es un error que nadie ha corregido", why: "Es deliberado. El argón es un gas noble como el neón y el criptón; El potasio es un metal alcalino como el sodio." },
                { t: "El peso del argón se midió incorrectamente", why: "Los pesos son correctos. El isótopo común del argón (argón-40) tiene neutrones adicionales, que añaden peso pero no cambian la química." },
              ],
              explain: r`La química depende del número de protones (y por tanto de electrones), no del peso. El argón es pesado por su número atómico porque su isótopo común transporta 22 neutrones. Los números atómicos de Moseley sitúan al argón con los gases nobles y al potasio con los metales alcalinos, exactamente donde sus propiedades dicen que pertenecen.`,
            },
          ],
          recap: [
            "Mendeleev (1869) dispuso los elementos de manera que las propiedades se repitieran periódicamente.",
            "Dejó lagunas y predijo correctamente elementos como el galio y el germanio.",
            "El verdadero orden es por número atómico (Moseley, 1913).",
          ],
        },
        {
          id: 'shells',
          title: "Conchas y subcapas",
          summary: "Números cuánticos y Pauli",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Una dirección para cada electrón.",
              body: r`La mecánica cuántica le da a cada electrón de un átomo un conjunto de **números cuánticos**:

- $n = 1, 2, 3, \dots$: la **capa** (aproximadamente, energía y distancia del núcleo).
- $\ell = 0, 1, \dots, n - 1$: la **subcapa**, denominada s, p, d, f para $\ell = 0, 1, 2, 3$.
- $m_\ell$ de $-\ell$ a $+\ell$: uno de los **orbitales** $2\ell + 1$ en la subcapa.
- Giro: arriba o abajo.

En 1925, Wolfgang Pauli estableció el **principio de exclusión**: no hay dos electrones en un átomo que puedan compartir los cuatro números cuánticos. Entonces, cada orbital contiene como máximo **2** electrones (giro hacia arriba y hacia abajo), y una subcapa contiene $2(2\ell + 1)$: 2 para s, 6 para p, 10 para d, 14 para f.`,
            },
            {
              type: 'numeric',
              title: "Capacidad de la carcasa",
              prompt: r`¿Cuántos electrones puede contener en total la capa $n = 3$? (Tiene subcapas $\ell = 0, 1, 2$).`,
              hint: r`Cada orbital contiene 2 electrones. La subcapa s tiene 1 orbital, p tiene 3, d tiene 5.`,
              unit: "electrones",
              answer: 18,
              wrong: [{ v: 8, why: r`Eso es solo s + p. El shell $n = 3$ también tiene un subshell d ($\ell = 2$) con espacio para 10.` }, { v: 9, why: r`Hay 9 orbitales, pero cada uno contiene 2 electrones.` }],
              explain: r`$2 + 6 + 10 = 18$. En general, la capa $n$ contiene electrones $2n^2$: 2, 8, 18, 32,…`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Formas orbitales",
              body: r`Los orbitales de cada subcapa tienen formas características. Aquí hay un corte de cada uno (la distancia desde el centro muestra la probabilidad de que el electrón se encuentre en esa dirección; los colores muestran el signo de la onda).`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.2, xmax: 1.2, ymin: -1.2, ymax: 1.2, grid: false, axes: false, maxWidth: 360,
                params: { k: { min: 0, max: 4, step: 1, value: 1, label: 'orbital', color: 'violet', format: (v) => ORBITALS[v][0] } },
                extra: ({ plot, p, s }) => { const f = ORBITALS[p.k][1], N = 360, pos = [], neg = []; let mx = 0; for (let i = 0; i <= N; i++) mx = Math.max(mx, Math.abs(f((2 * Math.PI * i) / N))); for (let i = 0; i <= N; i++) { const t = (2 * Math.PI * i) / N, v = f(t) / mx, r = v * v, pt = `${plot.X(r * Math.sin(t)).toFixed(1)} ${plot.Y(r * Math.cos(t)).toFixed(1)}`; (v >= 0 ? pos : neg).push(pt); } const path = (arr) => (arr.length ? 'M' + arr.join('L') : ''); return [s('line', { x1: plot.X(0), x2: plot.X(0), y1: plot.Y(-1.15), y2: plot.Y(1.15), stroke: 'var(--ink-3)', 'stroke-dasharray': '4 4' }), s('text', { x: plot.X(0.05), y: plot.Y(1.1), class: 'tick', text: 'z' }), s('path', { d: path(pos), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 3 }), s('path', { d: path(neg), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 3 }), s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 4, class: 'fl-ink' })]; },
                readout: (p) => ["s: una esfera, igual en todas las direcciones (1 orbital por subcapa)", "p: dos lóbulos a lo largo de un eje (3 orbitales: a lo largo de x, y y z)", "d: aquí una mancuerna con un anillo (uno de los 5 orbitales d)", "d: cuatro lóbulos entre los ejes (uno de 5 orbitales d)", "f: aún más lóbulos (uno de los 7 orbitales f)"][p.k],
              },
              after: r`Un $\ell$ más alto significa más "nodos" angulares (direcciones donde nunca se encuentra el electrón) y más orbitales por subcapa: $2\ell + 1$. Estas formas deciden cómo se unen los átomos: los cuatro enlaces del carbono apuntan hacia las esquinas de un tetraedro debido a cómo se mezclan sus orbitales s y p.`,
            },
            {
              type: 'numeric',
              title: "Contando orbitales",
              prompt: r`¿Cuántos orbitales hay en la capa $n = 4$ (subcapas s, p, d y f)?`,
              hint: r`s tiene 1 orbital, p tiene 3, d tiene 5, f tiene 7. Súmalos.`,
              unit: "orbitales",
              answer: 16,
              wrong: [{ v: 32, why: "Esa es la cantidad de electrones (2 por orbital)." }, { v: 4, why: r`Cada subcapa tiene orbitales $2\ell + 1$: 1 + 3 + 5 + 7.` }],
              explain: r`Orbitales $1 + 3 + 5 + 7 = 16 = n^2$, que contienen electrones $2n^2 = 32$. La subcapa 4f llena los lantánidos, la larga fila de metales de tierras raras generalmente impresa debajo de la tabla principal.`,
            },
            {
              type: 'mcq',
              title: "La regla de los perros",
              prompt: r`El carbono tiene dos electrones en su subcapa 2p, que tiene tres orbitales. ¿Cómo se organizan?`,
              choices: [
                { t: r`En dos orbitales diferentes con espines paralelos`, ok: true },
                { t: r`Emparejados en el mismo orbital`, why: r`Los electrones se repelen entre sí, por lo que primero se distribuyen en orbitales separados.` },
                { t: r`Uno en 2p y uno en 3s`, why: r`La subcapa 2p tiene mucho espacio para ambos.` },
              ],
              explain: r`Regla de Hund: los electrones ocupan orbitales vacíos de una subcapa individualmente, con espines paralelos, antes de emparejarse. Eso deja al carbono con dos electrones desapareados, listos para formar enlaces, y hace que los átomos de oxígeno (con dos electrones 2p desapareados) sean débilmente magnéticos.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Sin Pauli",
              prompt: r`Supongamos que el principio de exclusión no existiera, por lo que cualquier número de electrones podría compartir un orbital. ¿Cómo serían los átomos?`,
              choices: [
                { t: "Todos los electrones se agruparían en unos, cada elemento se comportaría de la misma manera y no existiría la química tal como la conocemos.", ok: true },
                { t: "Los átomos serían mucho más grandes.", why: "Sin Pauli, todos los electrones caerían al orbital más pequeño y más bajo: los átomos serían más pequeños." },
                { t: "nada cambiaría", why: "Toda la estructura de la tabla periódica proviene de la fuerza de los electrones hacia capas superiores." },
              ],
              explain: r`Es el principio de Pauli el que fuerza a los electrones a entrar en capas sucesivamente superiores, dando a cada elemento su propia disposición exterior y, por tanto, su propia química. Freeman Dyson demostró que sin él, la materia ni siquiera podría ser estable en masa: colapsaría.`,
            },
          ],
          recap: [
            "Los electrones tienen números cuánticos n, ℓ, mℓ y espín.",
            "Exclusión de Pauli: como máximo 2 electrones por orbital.",
            r`Las subcapas contienen 2 (s), 6 (p), 10 (d), 14 (f); shell $n$ contiene $2n^2$.`,
          ],
        },
        {
          id: 'filling',
          title: "Orden de llenado",
          summary: "Construyendo la tabla elemento por elemento",
          icon: 'up',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Sumando electrones uno por uno.",
              body: r`Los electrones llenan primero las subcapas de menor energía. El orden no es simplemente capa por capa: **4s se llena antes que 3d**, porque el orbital 4s penetra más cerca del núcleo. Dentro de una subcapa, los electrones se distribuyen uno por orbital antes de emparejarse (regla de Hund). Cambia el número atómico.`,
              widget: {
                kind: 'graph', xmin: 0.3, xmax: 7.6, ymin: -0.5, ymax: 8, grid: false, axes: false, height: 400,
                params: { z: { min: 1, max: 36, step: 1, value: 11, label: "número atómico", color: 'violet', format: (v) => `${v}: ${NAME[v - 1]} (${SYM[v - 1]})` } },
                extra: ({ plot, p, s }) => {
                  const els = [];
                  fill(p.z).forEach(([lab, boxes, n], row) => {
                    const y = row + 0.2;
                    els.push(s('text', { x: plot.X(1.2), y: plot.Y(y) + 6, class: 'lbl', 'text-anchor': 'end', text: lab }));
                    for (let b = 0; b < boxes; b++) {
                      const x0 = 1.6 + b * 1.1;
                      els.push(s('rect', { x: plot.X(x0), y: plot.Y(y + 0.38), width: plot.X(x0 + 0.9) - plot.X(x0), height: plot.Y(y - 0.38) - plot.Y(y + 0.38), rx: 4, class: 'fl-card', stroke: 'var(--line-2)', 'stroke-width': 2 }));
                      const up = n > b, down = n > boxes + b;
                      if (up) els.push(s('text', { x: plot.X(x0 + (down ? 0.28 : 0.45)), y: plot.Y(y) + 7, class: 'lbl', 'text-anchor': 'middle', style: 'fill: var(--blue)', text: '↑' }));
                      if (down) els.push(s('text', { x: plot.X(x0 + 0.62), y: plot.Y(y) + 7, class: 'lbl', 'text-anchor': 'middle', style: 'fill: var(--coral)', text: '↓' }));
                    }
                  });
                  els.push(s('text', { x: plot.X(7.5), y: plot.Y(7.6), class: 'tick', 'text-anchor': 'end', text: "mayor energía ↑" }));
                  return els;
                },
                readout: (p) => `${SYM[p.z - 1]}: ${config(p.z)}${p.z === 24 ? " (en realidad 3d⁵ 4s¹)" : p.z === 29 ? " (en realidad 3d¹⁰ 4s¹)" : ''}`,
              },
              after: r`El sodio (11) tiene un solo electrón en 3s más allá de un núcleo de neón completo, al igual que el litio (2s¹) y el potasio (4s¹). Por eso forman una familia: la química la deciden los electrones más externos. (Los átomos reales tienen algunas excepciones, como el cromo y el cobre, donde una subcapa d semillena o completa es especialmente estable).`,
            },
            {
              type: 'numeric',
              title: "Duración del período",
              prompt: r`La cuarta fila de la tabla periódica llena los subniveles 4s, 3d y 4p. ¿Cuántos elementos contiene?`,
              hint: r`4s tiene 2 electrones, 3d tiene 10 y 4p tiene 6. Se agrega un elemento por electrón.`,
              unit: "elementos",
              answer: 18,
              wrong: [{ v: 8, why: "Eso es solo 4s y 4p. La subcapa 3d (10 electrones) también está llena en esta fila." }, { v: 32, why: "Esa es la longitud de las filas 6 y 7, que también llenan una subcapa f." }],
              explain: r`$2 + 10 + 6 = 18$: del potasio al criptón. Los diez elementos 3D (escandio a zinc) son la primera fila de **metales de transición**. Las filas tienen longitudes 2, 8, 8, 18, 18, 32, 32: exactamente lo que predice el relleno de subcapa.`,
            },
            { /*anim:periodic*/
              type: 'explain',
              kicker: "Explora",
              title: "La mesa se construye sola.",
              body: r`Añade electrones uno a la vez, en el orden de llenado anterior, y asigne a cada elemento nuevo un cuadrado en la fila que se está llenando. Coloréalo según el subnivel en el que el orden de llenado dice que va su electrón más nuevo: {coral:s}, {blue:p}, {amber:d} o {teal:f}.`,
              widget: {
                kind: 'graph', equal: true, xmin: 0.4, xmax: 18.6, ymin: -10.2, ymax: -0.4, grid: false, axes: false, maxWidth: 680,
                animate: { param: 't', speed: 1, max: 16, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const Zn = ptZ(p.t), w = plot.X(0.92) - plot.X(0), els = [];
                  for (let Z = 1; Z <= 118; Z++) {
                    const [c, r, b] = PT_POS[Z - 1], x = plot.X(c - 0.46), y = plot.Y(-r + 0.46);
                    if (Z > Zn) { els.push(s('rect', { x, y, width: w, height: w, rx: 2, fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 1 })); continue; }
                    els.push(s('rect', { x, y, width: w, height: w, rx: 2, class: `fl-${PT_COL[b]}`, opacity: Z === Zn ? 1 : 0.55, stroke: Z === Zn ? 'var(--ink)' : 'none', 'stroke-width': 2 }));
                    els.push(s('text', { x: x + w / 2, y: y + w / 2 + 3.5, 'text-anchor': 'middle', style: `font-size:max(${Math.max(7, w * 0.42).toFixed(1)}px, var(--fmin, 0px));font-weight:600;fill:var(--ink)`, text: PT_SYM[Z - 1] }));
                  }
                  return els;
                },
                readout: (p) => { const Z = ptZ(p.t), [, , b, sub] = PT_POS[Z - 1]; return `$Z = ${Z}$, **${PT_SYM[Z - 1]}**: el electrón más nuevo entra en {${PT_COL[b]}:${sub}} (por orden de llenado)`; },
              },
              after: r`La extraña forma de la mesa es simplemente el orden de llenado que se hace visible. Cada fila comienza una nueva subcapa $s$ y (después de la primera) termina cuando una subcapa $p$ está llena; las subcapas $d$ (10 electrones) abren el medio desde la fila 4, y las subcapas $f$ (14 electrones) harían que las filas 6 y 7 fueran demasiado anchas, por lo que generalmente se imprimen por separado debajo. Las longitudes de fila 2, 8, 8, 18, 18, 32, 32 provienen de subcapas que contienen 2, 6, 10 y 14 electrones. (Algunos elementos, como el cromo y el lantano, modifican ligeramente el orden, pero no la forma).`,
            },
            {
              type: 'numeric',
              title: "Electrones desapareados",
              prompt: r`El hierro (Z = 26) termina en $3d^6$. Siguiendo la regla de Hund (un electrón por orbital antes del emparejamiento), ¿cuántos electrones **no apareados** tiene en 3d?`,
              hint: r`3d tiene 5 orbitales. Pon un electrón en cada primero (5 no apareados); el sexto debe formar pareja con uno de ellos.`,
              unit: "electrones",
              answer: 4,
              wrong: [{ v: 6, why: "Cinco electrones van en uno por orbital; el sexto debe formar pareja con uno de ellos." }, { v: 2, why: "Sólo un orbital 3d termina con un par. Los otros cuatro tienen un electrón cada uno." }],
              explain: r`Cinco orbitales 3d toman un electrón cada uno; el sexto se empareja en uno de ellos, dejando **4 sin emparejar**. Sus espines alineados son la raíz del magnetismo del hierro.`,
            },
            {
              type: 'interactive',
              title: "Nombra ese elemento",
              body: r`Utiliza el diagrama de llenado nuevamente. Encuentra el elemento cuya configuración termina en $4s^2\,3d^{10}\,4p^5$: un electrón menos que una capa completa.`,
              widget: {
                kind: 'graph', xmin: 0.3, xmax: 7.6, ymin: -0.5, ymax: 8, grid: false, axes: false, height: 360,
                params: { z: { min: 1, max: 36, step: 1, value: 20, label: "número atómico", color: 'violet', format: (v) => `${v}: ${NAME[v - 1]} (${SYM[v - 1]})` } },
                extra: ({ plot, p, s }) => { const els = []; fill(p.z).forEach(([lab, boxes, n], row) => { const y = row + 0.2; els.push(s('text', { x: plot.X(1.2), y: plot.Y(y) + 6, class: 'lbl', 'text-anchor': 'end', text: lab })); for (let b = 0; b < boxes; b++) { const x0 = 1.6 + b * 1.1; els.push(s('rect', { x: plot.X(x0), y: plot.Y(y + 0.38), width: plot.X(x0 + 0.9) - plot.X(x0), height: plot.Y(y - 0.38) - plot.Y(y + 0.38), rx: 4, class: 'fl-card', stroke: 'var(--line-2)', 'stroke-width': 2 })); const up = n > b, down = n > boxes + b; if (up) els.push(s('text', { x: plot.X(x0 + (down ? 0.28 : 0.45)), y: plot.Y(y) + 7, class: 'lbl', 'text-anchor': 'middle', style: 'fill: var(--blue)', text: '↑' })); if (down) els.push(s('text', { x: plot.X(x0 + 0.62), y: plot.Y(y) + 7, class: 'lbl', 'text-anchor': 'middle', style: 'fill: var(--coral)', text: '↓' })); } }); return els; },
                readout: (p) => `${SYM[p.z - 1]}: ${config(p.z)}`,
                goal: (p) => p.z === 35,
                hint: "Cuenta: núcleo de argón (18), luego 2 + 10 + 5 más.",
                solution: { z: 35 },
              },
              explain: r`$18 + 2 + 10 + 5 = 35$: **bromo**. Al igual que el flúor y el cloro, le falta un electrón respecto a la capa de gas noble, por lo que capta electrones con avidez: los **halógenos** se encuentran entre los elementos más reactivos.`,
            },
            {
              type: 'numeric',
              title: "El cromo rompe la regla",
              prompt: r`El cromo ($Z = 24$) "debería" ser $[\text{Ar}]\,4s^2\,3d^4$, pero en realidad es $[\text{Ar}]\,4s^1\,3d^5$: un electrón se mueve de 4s a 3d para llenarlo hasta la mitad. ¿Cuántos electrones **desparejados** tiene el cromo?`,
              hint: r`$3d^5$: un electrón en cada uno de los 5 orbitales. Más el único electrón $4s^1$.`,
              answer: 6,
              wrong: [{ v: 4, why: r`Ese es el $3d^4$ "esperado" con un 4 emparejado. En la configuración real, 4s tiene un electrón y cada uno de los cinco orbitales 3d tiene uno.` }, { v: 5, why: r`No olvides el único electrón 4s, que tampoco está apareado.` }],
              explain: r`Cinco orbitales 3d con un electrón cada uno, más el único electrón 4s: **6** no apareados, todos con espines paralelos. Una subcapa d medio llena (o completa) es especialmente estable, razón por la cual el cromo y el cobre ($4s^1\,3d^{10}$) rompen el orden de llenado simple.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Dónde termina la mesa?",
              prompt: r`La fila 7 termina con oganesson (Z = 118), elaborado en 2002. Si se hiciera un elemento 119, ¿adónde iría?`,
              choices: [
                { t: "Al inicio de una nueva fila 8, en la columna de metales alcalinos, con un electrón en 8s", ok: true },
                { t: "Al final de la fila 7", why: "La fila 7 está llena en 118 (una configuración de gas noble). El siguiente electrón inicia una nueva capa." },
                { t: "En ninguna parte: la mesa no se puede ampliar", why: "En principio, nada prohíbe elementos más pesados; simplemente son extremadamente difíciles de fabricar y se descomponen rápidamente." },
              ],
              explain: r`Después de 118, la subcapa 8s se llena a continuación, por lo que el elemento 119 debería ser un metal alcalino debajo del francio. Los laboratorios están intentando lograrlo ahora. Más allá de eso, se predice que aparecerá una subcapa "g" ($\ell = 4$), aunque los efectos relativistas en átomos tan pesados ​​pueden desdibujar los patrones familiares.`,
            },
          ],
          recap: [
            "Los electrones llenan subcapas en orden energético: 1s 2s 2p 3s 3p 4s 3d 4p…",
            "Los elementos con la misma configuración exterior forman familias químicas.",
            "Las longitudes de fila 2, 8, 8, 18, 18, 32, 32 se derivan de las capacidades de las subcapas.",
          ],
        },
      ],
    },
    {
      title: "Tendencias periódicas",
      summary: "Explicando el comportamiento químico.",
      lessons: [
        {
          id: 'trends',
          title: "Energía de ionización",
          summary: "¿Con qué fuerza se mantienen los electrones?",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Sacando un electrón",
              body: r`La **primera energía de ionización** es la energía necesaria para eliminar el electrón más externo de un átomo. Resalte un elemento para ver su valor.`,
              widget: {
                kind: 'graph', xmin: 0.5, xmax: 20.5, ymin: 0, ymax: 27, grid: false, height: 300, padL: 48, axes: { xlabel: "número atómico", ylabel: 'eV', xticks: 1, yticks: 5, xfmt: (v) => ([2, 10, 18].includes(Math.round(v)) || Math.round(v) % 5 === 0 ? String(Math.round(v)) : ''), xAt: 0.5 },
                params: { z: { min: 1, max: 20, step: 1, value: 11, label: "elemento", color: 'violet', format: (v) => `${SYM[v - 1]} (${v})` } },
                extra: ({ plot, p, s }) => {
                  const els = [];
                  const d = IE.map((e, i) => `${i ? 'L' : 'M'}${plot.X(i + 1)} ${plot.Y(e)}`).join(' ');
                  els.push(s('path', { d, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2 }));
                  IE.forEach((e, i) => {
                    const noble = [2, 10, 18].includes(i + 1), alkali = [3, 11, 19].includes(i + 1);
                    els.push(s('circle', { cx: plot.X(i + 1), cy: plot.Y(e), r: i + 1 === p.z ? 9 : 5.5, class: noble ? 'fl-teal' : alkali ? 'fl-coral' : 'fl-blue', stroke: i + 1 === p.z ? 'var(--ink)' : 'none', 'stroke-width': 2.5 }));
                  });
                  return els;
                },
                readout: (p) => `${NAME[p.z - 1]}: **${IE[p.z - 1]} eV** · ${config(p.z)}`,
              },
              after: r`Dos patrones claros. A lo largo de una fila, la energía de ionización aumenta: más protones atraen a los electrones en la misma capa. Su punto máximo se encuentra en los **gases nobles** (verde azulado: helio, neón, argón), cuyas capas llenas los hacen famosos por no reaccionar. Luego se lanza hacia los **metales alcalinos** (coral: litio, sodio, potasio), cuyo único electrón externo se encuentra en una nueva capa más distante, protegido por los electrones del interior.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Tamaños atómicos",
              body: r`Aquí se calculan los radios atómicos para los primeros 20 elementos. Encuentra los patrones.`,
              widget: {
                kind: 'graph', xmin: 0.5, xmax: 20.5, ymin: 0, ymax: 260, grid: false, height: 300, padL: 48, axes: { xlabel: "número atómico", ylabel: "radio (pm)", xticks: 1, yticks: 50, xfmt: (v) => ([2, 10, 18].includes(Math.round(v)) || Math.round(v) % 5 === 0 ? String(Math.round(v)) : ''), xAt: 0.5 },
                params: { z: { min: 1, max: 20, step: 1, value: 11, label: "elemento", color: 'violet', format: (v) => `${SYM[v - 1]} (${v})` } },
                extra: ({ plot, p, s }) => { const els = [s('path', { d: RADIUS.map((r0, i) => `${i ? 'L' : 'M'}${plot.X(i + 1)} ${plot.Y(r0)}`).join(''), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2 })]; RADIUS.forEach((r0, i) => { const noble = [2, 10, 18].includes(i + 1), alkali = [3, 11, 19].includes(i + 1); els.push(s('circle', { cx: plot.X(i + 1), cy: plot.Y(r0), r: i + 1 === p.z ? 9 : 5.5, class: noble ? 'fl-teal' : alkali ? 'fl-coral' : 'fl-blue', stroke: i + 1 === p.z ? 'var(--ink)' : 'none', 'stroke-width': 2.5 })); }); return els; },
                readout: (p) => `${NAME[p.z - 1]}: radio **${RADIUS[p.z - 1]} pm** · energía de ionización ${IE[p.z - 1]} eV`,
              },
              after: r`El patrón refleja la energía de ionización, al revés. A lo largo de una fila, los átomos se **encogen**: más protones aprietan más la misma capa. A lo largo de una columna crecen, a medida que cada nuevo caparazón se asienta más hacia afuera. Los átomos grandes mantienen sus electrones externos sin apretarlos; los pequeños los sujetan con fuerza.`,
            },
            {
              type: 'numeric',
              title: "Ionizaciones sucesivas",
              prompt: r`Las tres primeras energías de ionización del magnesio son 7,6, 15,0 y 80,1 eV. El gran salto te indica cuándo empiezas a extraer electrones de una capa interna completa. ¿Cuántos electrones **externos** (de valencia) tiene el magnesio?`,
              unit: "electrones",
              answer: 2,
              wrong: [{ v: 3, why: "El tercer electrón es el caro: proviene de la capa interna completa. Sólo los dos primeros son electrones externos." }, { v: 1, why: "La segunda energía de ionización es sólo aproximadamente el doble que la primera: sigue siendo un electrón externo." }],
              explain: r`Quitar los dos primeros electrones es bastante barato; el tercero cuesta más de cinco veces más porque proviene del núcleo similar al neón. Entonces, el magnesio tiene **2** electrones de valencia, lo que coincide con su lugar en la columna 2 y su hábito de formar iones Mg²⁺.`,
            },
            {
              type: 'mcq',
              title: "Sal",
              prompt: r`El sodio (energía de ionización 5,1 eV) reacciona violentamente con el cloro, que fácilmente gana un electrón para completar su capa exterior. ¿Qué sucede en la reacción?`,
              choices: [
                { t: "Cada átomo de sodio cede su único electrón externo a un átomo de cloro, formando iones Na⁺ y Cl⁻ que se atraen entre sí.", ok: true },
                { t: "El sodio toma electrones del cloro.", why: "El sodio retiene débilmente su electrón exterior (baja energía de ionización) y lo desprende; el cloro lo gana." },
                { t: "Comparten todos sus electrones por igual.", why: "Este enlace es iónico: se transfiere un electrón, quedando iones con cargas opuestas." },
              ],
              explain: r`Ambos terminan con la disposición electrónica de un gas noble: Na⁺ como el neón, Cl⁻ como el argón. Los iones se organizan formando una red cristalina: la sal de mesa. La tabla periódica, basada en reglas cuánticas para los electrones, predice este comportamiento.`,
            },
            {
              type: 'numeric',
              title: "El único electrón del helio",
              prompt: r`La energía para eliminar el electrón del hidrógeno es 13,6 eV. Para un ion de un electrón con carga nuclear $Z$ es $13.6 Z^2$ eV. ¿Cuánta energía se necesita para eliminar el último electrón del helio ($Z = 2$)?`,
              unit: 'eV',
              answer: 54.4,
              tol: 0.01,
              explain: r`$13.6 \times 4 = 54.4$ eV. Sin ningún otro electrón que lo proteja, el electrón restante siente la doble carga completa y se ubica mucho más cerca del núcleo.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Un pequeño chapuzón",
              prompt: r`La energía de ionización generalmente aumenta en la fila 2, pero el oxígeno (13,6 eV) es ligeramente **inferior** que el nitrógeno (14,5 eV). ¿Por qué?`,
              choices: [
                { t: "El cuarto electrón p del oxígeno debe emparejarse en un orbital ya ocupado, y la repulsión facilita su eliminación.", ok: true },
                { t: "El oxígeno tiene menos protones que el nitrógeno.", why: "El oxígeno tiene 8 protones, el nitrógeno 7. La inmersión tiene que ver con el apareamiento de electrones." },
                { t: "El electrón externo del oxígeno está en una nueva capa.", why: "Ambos tienen sus electrones externos en el subnivel 2p." },
              ],
              explain: r`Los tres electrones 2p del nitrógeno ocupan un orbital cada uno (regla de Hund), una disposición estable medio llena. El cuarto electrón 2p del oxígeno tiene que compartir un orbital y la repulsión adicional hace que sea más fácil de eliminar. La misma caída aparece entre el fósforo y el azufre en la fila 3.`,
            },
          ],
          recap: [
            "La energía de ionización aumenta a lo largo de una fila y alcanza su punto máximo en los gases nobles.",
            "Los metales alcalinos tienen bajas energías de ionización: un electrón en una nueva capa.",
            "La transferencia de electrones entre el sodio y el cloro crea los iones de sal.",
          ],
        },
      ],
    },
    {
      title: "Química a partir de reglas cuánticas",
      summary: "Enlaces y la extraña química de los átomos pesados.",
      lessons: [
        {
          id: 'bonds',
          title: "Tira y afloja por los electrones",
          summary: "Electronegatividad y tipos de enlaces.",
          icon: 'hand',
          steps: [
            {
              type: 'explain',
              title: "¿Quién tira más fuerte?",
              body: r`Cuando dos átomos se unen, comparten un par de electrones. Pero el reparto rara vez es equitativo. La **electronegatividad**, una escala inventada por Linus Pauling en 1932, mide la fuerza con la que un átomo atrae los electrones compartidos: desde aproximadamente 0,8 (potasio) hasta 4,0 (flúor).

Los átomos pequeños, casi llenos, cerca de la parte superior derecha de la tabla, atraen con mayor fuerza; Los átomos grandes con electrones externos solitarios, a la izquierda, son los que tiran más débilmente. La **diferencia** decide el tipo de enlace.`,
            },
            {
              type: 'interactive',
              title: "Elige dos átomos",
              body: r`Elige dos elementos. La barra muestra dónde se encuentran los electrones compartidos: en el medio para compartirlos equitativamente, o atraídos hacia el átomo más hambriento. Encuentra un par cuyo enlace sea lo más iónico posible, con una diferencia de electronegatividad de **al menos 3**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 3, grid: false, axes: false, height: 180,
                params: { a: { min: 0, max: ENL.length - 1, step: 1, value: ENL.indexOf('H'), label: "átomo A", color: 'blue', format: (v) => `${ENL[v]} (${EN[ENL[v]]})` }, b: { min: 0, max: ENL.length - 1, step: 1, value: ENL.indexOf('O'), label: "átomo B", color: 'coral', format: (v) => `${ENL[v]} (${EN[ENL[v]]})` } },
                extra: ({ plot, p, s }) => { const A = EN[ENL[p.a]], B = EN[ENL[p.b]], d = B - A, share = Math.max(-1, Math.min(1, d / 3.2)); const cx = 5 + 2.6 * share; return [s('line', { x1: plot.X(2), x2: plot.X(8), y1: plot.Y(1.5), y2: plot.Y(1.5), stroke: 'var(--ink-3)', 'stroke-width': 4 }), s('circle', { cx: plot.X(2), cy: plot.Y(1.5), r: 26, class: 'fl-blue-soft', stroke: 'var(--blue)', 'stroke-width': 2 }), s('circle', { cx: plot.X(8), cy: plot.Y(1.5), r: 26, class: 'fl-coral-soft', stroke: 'var(--coral)', 'stroke-width': 2 }), s('ellipse', { cx: plot.X(cx), cy: plot.Y(1.5), rx: 22, ry: 12, class: 'fl-violet', opacity: 0.8 }), s('text', { x: plot.X(2), y: plot.Y(1.5) + 7, 'text-anchor': 'middle', class: 'lbl halo-text', style: 'font-size:20px;font-weight:700', text: ENL[p.a] }), s('text', { x: plot.X(8), y: plot.Y(1.5) + 7, 'text-anchor': 'middle', class: 'lbl halo-text', style: 'font-size:20px;font-weight:700', text: ENL[p.b] })]; },
                readout: (p) => { const d = Math.abs(EN[ENL[p.b]] - EN[ENL[p.a]]); return `diferencia **${d.toFixed(2)}** · ${bondType(d)}`; },
                goal: (p) => Math.abs(EN[ENL[p.b]] - EN[ENL[p.a]]) >= 3,
                hint: "Empareje el extractor más débil (extremo izquierdo de la tabla) con el más fuerte (flúor).",
                solution: { a: ENL.indexOf('K'), b: ENL.indexOf('F') },
              },
              explain: r`El potasio y el flúor difieren en 3,16 (el sodio y el flúor en 3,05): el flúor efectivamente toma el electrón, dejando iones K⁺ y F⁻. Una regla aproximada: una diferencia inferior a 0,4 es **covalente no polar** (como C–H o H–H), de 0,4 a aproximadamente 1,7 es **covalente polar** (como O–H), y más allá de eso, mayoritariamente **iónica**. Los enlaces forman un continuo, no cajas separadas.`,
            },
            {
              type: 'numeric',
              title: "El vínculo del agua",
              prompt: r`La electronegatividad del oxígeno es 3,44 y la del hidrógeno es 2,20. ¿Cuál es la diferencia? (2 decimales.)`,
              answer: 1.24,
              tol: 0.005,
              wrong: [{ v: 5.64, tol: 0.01, why: "Resta, no sumes." }],
              explain: r`$3.44 - 2.20 = 1.24$: un enlace covalente fuertemente **polar**. Cada enlace O-H deja el oxígeno ligeramente negativo y los hidrógenos ligeramente positivos.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué el agua es especial?",
              prompt: r`Los dos enlaces polares O-H del agua se encuentran en un ángulo de 104,5°, no en línea recta. ¿Por qué eso importa tanto?`,
              choices: [
                { t: "La forma doblada evita que las polaridades se cancelen, por lo que cada molécula tiene un extremo negativo y un extremo positivo.", ok: true },
                { t: "Hace que las moléculas de agua sean más pesadas.", why: "La forma no cambia la masa. Decide si las polaridades del enlace se cancelan." },
                { t: "No se pueden formar moléculas rectas", why: "El dióxido de carbono (O=C=O) es recto, por lo que sus dos enlaces polares se cancelan exactamente: en general, es no polar." },
              ],
              explain: r`Debido a que está doblada, el agua es una **molécula polar**. Los hidrógenos positivos de una molécula atraen el oxígeno negativo de otra (**enlaces de hidrógeno**), lo que le da al agua su punto de ebullición inusualmente alto, su tensión superficial y su poder para disolver sales. Sin ese ángulo, los océanos de la Tierra se evaporarían.`,
            },
            {
              type: 'numeric',
              title: "¿Iónico o covalente?",
              prompt: r`Electronegatividades: cloro 3,16, sodio 0,93. Una diferencia superior a aproximadamente 1,7 suele significar un enlace iónico. ¿Cuál es la diferencia para NaCl? (2 decimales.)`,
              answer: 3.16 - 0.93,
              tol: 0.01,
              explain: r`$3.16 - 0.93 = 2.23$: muy por encima de 1,7, por lo que el cloro esencialmente toma el electrón del sodio, formando iones $\text{Na}^+$ y $\text{Cl}^-$ unidos en un cristal.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El átomo más hambriento",
              prompt: r`¿Por qué el flúor es el elemento más electronegativo?`,
              choices: [
                { t: "Es pequeño, con una capa exterior casi completa cerca de un núcleo que está débilmente protegido.", ok: true },
                { t: "Tiene la mayor cantidad de protones.", why: "Muchos elementos tienen más protones. Lo que importa es la fuerza con la que se siente el núcleo en la capa exterior." },
                { t: "Tiene la mayor cantidad de electrones.", why: "Tiene sólo 9. Sus electrones externos se encuentran muy cerca del núcleo, con poca protección." },
              ],
              explain: r`La capa exterior del flúor es la segunda capa: cerca del núcleo, con sólo dos electrones internos protegiendo una carga de 9. Un electrón adicional completaría esa capa y sentiría una fuerte atracción. A lo largo de una fila, la electronegatividad aumenta con la carga nuclear; Por una columna, cae a medida que los proyectiles se mueven hacia afuera.`,
            },
          ],
          recap: [
            "La electronegatividad mide la atracción de un átomo sobre los electrones compartidos (0,8 a 4,0).",
            "Pequeñas diferencias dan enlaces covalentes, grandes diferencias iónicos.",
            "La forma polar curvada del agua le confiere enlaces de hidrógeno y propiedades notables.",
          ],
        },
        {
          id: 'heavy',
          title: "Por qué el oro es dorado",
          summary: "Relatividad dentro de los átomos pesados.",
          icon: 'star',
          steps: [
            {
              type: 'explain',
              title: "Electrones cercanos a la velocidad de la luz.",
              body: r`En un átomo pesado, los electrones más internos (1s) sienten la carga completa de un núcleo enorme y se mueven sorprendentemente rápido. Una estimación simple da su velocidad como
$$\frac{v}{c} \approx \frac{Z}{137}$$
donde $Z$ es el número atómico y 137 es la inversa de la **constante de estructura fina**. A esas velocidades, la relatividad especial importa: la masa efectiva de los electrones crece en $\gamma$ y sus orbitales se reducen.`,
            },
            {
              type: 'interactive',
              title: "¿Qué tan rápido?",
              body: r`Deslízate a través de los elementos. Encuentra el primer elemento cuyos electrones más internos se mueven a más de **la mitad de la velocidad de la luz**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 120, ymin: 0, ymax: 1, grid: false, height: 260, axes: { xlabel: "número atómico Z", ylabel: 'v / c', xticks: 20, yticks: 0.25 },
                params: { z: { min: 1, max: 118, step: 1, value: 47, label: "elemento", color: 'violet', format: (v) => `${v} (${ALL[v - 1]})` } },
                curves: [{ f: (x) => x / 137, color: 'violet', width: 3 }, { f: () => 0.5, color: 'teal', dash: true }],
                points: [{ x: (p) => p.z, y: (p) => p.z / 137, color: 'coral' }],
                readout: (p) => { const b = p.z / 137, g = 1 / Math.sqrt(1 - b * b); return `${ALL[p.z - 1]}: $v \\approx ${b.toFixed(3)}c$ · $\\gamma = ${g.toFixed(3)}$ · El orbital 1s se reduce aproximadamente **${(100 * (1 - 1 / g)).toFixed(0)}%**`; },
                goal: (p) => p.z === 69,
                hint: r`Necesitas $Z/137 > 0.5$.`,
                solution: { z: 69 },
              },
              explain: r`$Z = 69$ (tulio) es el primero con $Z/137 > \frac12$. Para el oro ($Z = 79$), $v \approx 0.58c$ y $\gamma \approx 1.22$, su orbital 1s es aproximadamente un 18% más pequeño de lo que predice la mecánica cuántica no relativista. Los orbitales exteriores se contraen junto con él.`,
            },
            {
              type: 'numeric',
              title: "El factor oro",
              prompt: r`Para oro, $v/c \approx 79/137 \approx 0.577$. ¿Qué es el factor de Lorentz $\gamma = 1/\sqrt{1 - (v/c)^2}$? (2 decimales.)`,
              lhs: r`$\gamma =$`,
              answer: 1 / Math.sqrt(1 - (79 / 137) ** 2),
              tol: 0.006,
              wrong: [{ v: 1 / (1 - (79 / 137) ** 2), tol: 0.01, why: "Saca la raíz cuadrada antes de invertir." }],
              explain: r`$\gamma = \frac{1}{\sqrt{1 - 0.333}} \approx 1.22$. Un aumento del 22% en la masa efectiva reduce el orbital en el mismo factor, suficiente para cambiar la química y el color del oro.`,
            },
            {
              type: 'mcq',
              title: "El color del oro",
              prompt: r`La plata y el oro se encuentran en la misma columna, pero la plata es blanca y el oro es amarillo. ¿Qué tiene que ver la relatividad con esto?`,
              choices: [
                { t: "Reduce el orbital 6s del oro y eleva su nivel 5d, reduciendo la brecha de energía para que el oro absorba la luz azul y refleje el resto.", ok: true },
                { t: "Los electrones del oro se mueven tan rápido que emiten luz amarilla", why: "El oro no brilla. Su color proviene de la luz que absorbe." },
                { t: "Nada: es por impurezas", why: "El oro puro es amarillo. Los cálculos sin relatividad predicen un oro plateado." },
              ],
              explain: r`En plata, la brecha entre la banda 4d llena y el nivel 5s es de aproximadamente 3,7 eV, en el ultravioleta, por lo que toda la luz visible se refleja: la plata parece blanca. En el oro, la relatividad reduce la brecha correspondiente a aproximadamente 2,4 eV, por lo que el oro absorbe la luz azul y refleja la amarilla y la roja. Sin la relatividad, el oro parecería plata.`,
            },
            {
              type: 'mcq',
              title: "Mercurio líquido",
              prompt: r`Mercurio (Z = 80) es el único metal líquido a temperatura ambiente. Los cálculos de 2013 confirmaron el motivo. ¿Qué es?`,
              choices: [
                { t: "La relatividad atrae fuertemente a sus dos electrones 6s, por lo que apenas participan en los enlaces entre átomos.", ok: true },
                { t: "Los átomos de mercurio son demasiado pesados para mantenerse unidos", why: "La pesadez no impide el vínculo. La cuestión es qué tan dispuestos están a compartir los electrones externos." },
                { t: "Mercurio siempre está un poco caliente.", why: "Su punto de fusión es −39 °C. La pregunta es por qué es tan bajo." },
              ],
              explain: r`La capa llena de 6s² de Mercurio, contraída y estabilizada por la relatividad, se comporta casi como una capa de gas noble, por lo que los enlaces entre los átomos de mercurio son débiles. Los cálculos que desconectan la relatividad predicen un punto de fusión unos 100 °C más alto: el mercurio sería un sólido a temperatura ambiente.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿El final de la mesa?",
              prompt: r`La estimación simple $v/c = Z/137$ alcanza la velocidad de la luz con algún número atómico. ¿Cuál?`,
              lhs: r`$Z =$`,
              answer: 137,
              wrong: [{ v: 118, why: "Ese es el elemento más pesado fabricado hasta ahora. La estimación alcanza v = c en Z = 137." }],
              explain: r`En $Z = 137$ la estimación ingenua da $v = c$, lo que llevó a especular que la tabla termina ahí (el elemento hipotético fue apodado "feynmanio"). La teoría relativista propiamente dicha (la ecuación de Dirac, con un núcleo de tamaño finito) lleva el límite real a alrededor de $Z \approx 170$. Nadie sabe hasta dónde puede llegar realmente la mesa.`,
            },
          ],
          recap: [
            r`Los electrones internos de los átomos pesados ​​se mueven aproximadamente a $Z/137$ de la velocidad de la luz.`,
            "La contracción relativista cambia la química: el oro es amarillo y el mercurio es líquido debido a ello.",
            r`La estimación simple se descompone cerca de $Z = 137$; Se desconoce el verdadero límite de la mesa.`,
          ],
        },
        {
          id: 'crystals',
          title: "Átomos en cristales",
          summary: "Celdas unitarias y densidad.",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Cajas repetidas",
              body: r`En un metal, los átomos se ubican en un patrón 3D regular construido repitiendo una pequeña caja, la **celda unitaria**. Tres patrones comunes:
- **cúbico simple**: un átomo en cada esquina de un cubo;
- **cúbico centrado en el cuerpo (BCC)**: esquinas más un átomo en el centro (hierro, cromo, tungsteno);
- **Cúbica centrada en las caras (FCC)**: esquinas más un átomo en el medio de cada cara (cobre, oro, aluminio).

Los átomos de las esquinas son compartidos por 8 celdas vecinas y los átomos de las caras, por 2, por lo que una celda BCC contiene átomos $8 \times \frac18 + 1 = 2$.`,
            },
            {
              type: 'numeric',
              title: "Contando átomos de FCC",
              widget: {
                kind: 'figure', h: 260, label: "Una celda unitaria cúbica centrada en las caras: un átomo en cada una de las 8 esquinas y uno en el medio de cada una de las 6 caras.", maxWidth: 560,
                draw: () => {
                  const o = [150, 236], s = 160, d = [70, -55], P = (x, y, z) => [o[0] + x * s + z * d[0], o[1] - y * s + z * d[1]];
                  const V = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]].map((v) => P(...v));
                  const E = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
                  const F = [[0.5, 0.5, 0], [0.5, 0.5, 1], [0, 0.5, 0.5], [1, 0.5, 0.5], [0.5, 0, 0.5], [0.5, 1, 0.5]].map((v) => P(...v));
                  return [...E.map(([a, b]) => Dw.seg(V[a], V[b], { color: 'ink-2', width: 2 })),
                    ...F.map((p) => Dw.circle(p, 12, { fill: 'teal', stroke: 'teal', soft: false })), ...V.map((p) => Dw.circle(p, 12, { fill: 'coral', stroke: 'coral', soft: false })),
                    Dw.label(592, 120, "átomo de esquina:", { size: 13, color: 'coral', anchor: 'end' }), Dw.label(592, 138, "compartido por 8 células", { size: 13, color: 'coral', anchor: 'end' }), Dw.label(592, 170, "átomo de cara:", { size: 13, color: 'teal', anchor: 'end' }), Dw.label(592, 188, "compartido por 2 células", { size: 13, color: 'teal', anchor: 'end' })];
                },
              },
              prompt: r`¿Cuántos átomos pertenecen a una celda unitaria cúbica centrada en las caras?`,
              hint: r`8 átomos de esquina, cada uno con $\frac18$ dentro de esta celda, más 6 átomos de cara, cada uno con $\frac12$ dentro.`,
              answer: 4,
              explain: r`$8 \times \frac18$ (esquinas) $+ 6 \times \frac12$ (caras) $= 1 + 3 = 4$.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Medir la celda de hierro.",
              prompt: r`El hierro es BCC, con una masa molar de 55,85 g/mol y su densidad es de 7,87 g/cm³. Cada celda contiene 2 átomos, por lo que la densidad es $= \frac{2 \times 55.85}{N_A\,a^3}$. Ajusta el lado de la celda $a$ hasta que la densidad coincida.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1, xmax: 2.6, ymin: -0.8, ymax: 2.3, grid: false, axes: false, maxWidth: 340, pad: 6,
                params: { a: { min: 200, max: 400, step: 0.1, value: 320, label: "lado de la celda a", color: 'violet', format: (v) => `${v.toFixed(1)} pm` } },
                extra: ({ plot, p, s }) => { const k = p.a / 300, P = (x, y, z) => [k * (x + 0.45 * z), k * (y + 0.35 * z)], C = []; for (const x of [0, 1]) for (const y of [0, 1]) for (const z of [0, 1]) C.push(P(x, y, z)); const E = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]], out = E.map(([i, j]) => s('line', { x1: plot.X(C[i][0]), y1: plot.Y(C[i][1]), x2: plot.X(C[j][0]), y2: plot.Y(C[j][1]), stroke: 'var(--ink-3)', 'stroke-width': 1.5 })); C.forEach(([x, y]) => out.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 9, class: 'fl-blue' }))); const c = P(0.5, 0.5, 0.5); out.push(s('circle', { cx: plot.X(c[0]), cy: plot.Y(c[1]), r: 11, class: 'fl-coral' })); return out; },
                readout: (p) => { const rho = (2 * 55.85) / (6.022e23 * (p.a * 1e-10) ** 3); return `volumen celular ${((p.a * 1e-10) ** 3 * 1e24).toFixed(4)} × 10⁻²⁴ cm³ · densidad **${rho.toFixed(2)} g/cm³**`; },
                goal: (p) => Math.abs((2 * 55.85) / (6.022e23 * (p.a * 1e-10) ** 3) - 7.87) < 0.025,
                hint: r`$a^3 = \frac{2 \times 55.85}{6.022 \times 10^{23} \times 7.87}$cm³; luego saca la raíz cúbica (1 pm = $10^{-10}$ cm).`,
                solution: { a: 286.7 },
              },
              explain: r`$a \approx 287$ pm, coincidiendo con las mediciones de rayos X (286,7 pm). En sentido contrario, así se determinó con precisión el número de Avogadro: se mide el tamaño de la célula mediante difracción de rayos X y la densidad en una balanza.`,
            },
            {
              type: 'numeric',
              title: "¿Qué tan lleno?",
              prompt: r`En BCC, los átomos (tratados como esferas en contacto) llenan $\frac{\pi\sqrt3}{8}$ del espacio. ¿Qué porcentaje es ese? (Número entero más cercano).`,
              unit: '%',
              answer: (Math.PI * Math.sqrt(3) / 8) * 100,
              tol: 0.6,
              explain: r`$\frac{\pi\sqrt3}{8} \approx 0.68$: 68%. A FCC le va mejor, un 74%, el envase de frutería, que es el más denso posible para esferas iguales.`,
            },
            {
              type: 'mcq',
              title: "Metales flexibles",
              prompt: r`Los metales FCC como el cobre, el oro y el aluminio suelen ser muy dúctiles (fácilmente transformados en alambre). ¿Por qué es importante la estructura cristalina?`,
              choices: [
                { t: "FCC tiene muchos planos muy compactos a lo largo de los cuales las capas de átomos pueden deslizarse entre sí.", ok: true },
                { t: "Los átomos de FCC son más suaves.", why: "Los átomos en sí no son blandos; la disposición proporciona planos de fácil deslizamiento." },
                { t: "Los metales FCC tienen menos átomos.", why: "En realidad, están más densamente poblados que BCC." },
              ],
              explain: r`Los metales se deforman cuando los planos de los átomos se deslizan unos sobre otros, ayudado por defectos llamados dislocaciones. FCC dispone de 12 sistemas de fácil deslizamiento en sus aviones compactos; Los metales BCC, como el hierro, suelen ser más rígidos y pueden volverse quebradizos con el frío.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Densidad del cobre",
              prompt: r`El cobre es FCC con un lado de celda de 361,5 pm y una masa molar de 63,55 g/mol. ¿Cuál es su densidad en g/cm³? (2 decimales; $N_A = 6.022 \times 10^{23}$.)`,
              hint: r`Densidad $= \frac{4 \times 63.55}{N_A\,a^3}$ con $a = 361.5$ pm $= 3.615 \times 10^{-8}$ cm, por lo que la respuesta sale en g/cm³.`,
              unit: "gramos/cm³",
              answer: (4 * 63.55) / (6.022e23 * (3.615e-8) ** 3),
              tol: 0.02,
              explain: r`$\frac{4 \times 63.55}{6.022 \times 10^{23} \times (3.615 \times 10^{-8})^3} \approx 8.94$ g/cm³, coincidiendo con los 8,96 g/cm³ medidos. Cuatro átomos por célula, un cubo de un tercio de nanómetro de ancho: eso es cobre.`,
            },
          ],
          recap: [
            "Los cristales repiten una celda unitaria: cúbica simple, BCC (2 átomos) o FCC (4 átomos).",
            r`La densidad $= \frac{nM}{N_A a^3}$ vincula el tamaño de la célula, la masa atómica y la densidad.`,
            "FCC ocupa el 74% del espacio y tiene muchos planos de deslizamiento, lo que hace que los metales sean dúctiles.",
          ],
        },
      ],
    },
  ],
};
