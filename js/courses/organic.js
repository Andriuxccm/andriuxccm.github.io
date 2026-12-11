import { neighbours } from '../lib/chem.js';
import { r, FS, build, view, pick, bars } from './_chem.js';

// carbon-only builder (hydrogens fill in automatically)
const skel = (o) => build({ implicitH: true, h: 320, ...o });
// do the picked atoms form one unbranched chain (a path) in the molecule?
function isPath(atoms, bonds, sel) {
  if (!sel.length) return false;
  const set = new Set(sel), m = { atoms, bonds };
  const deg = sel.map((i) => neighbours(m, i).filter((j) => set.has(j)).length);
  if (sel.length === 1) return true;
  if (deg.filter((d) => d === 1).length !== 2 || deg.some((d) => d > 2 || d === 0)) return false;
  const seen = new Set([sel[0]]), st = [sel[0]];
  while (st.length) { const u = st.pop(); for (const v of neighbours(m, u)) if (set.has(v) && !seen.has(v)) { seen.add(v); st.push(v); } }
  return seen.size === sel.length;
}

// ---------- hexane: the full structure fading into its skeletal formula ----------
const SKEL_SM = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const SKEL_C = [0, 1, 2, 3, 4, 5].map((i) => [1.6 + 1.36 * i, i % 2 ? 3.45 : 2.55]);
// hydrogens: two on each middle carbon (pointing away from the chain), three on each end
const SKEL_H = (() => {
  const hs = [];
  SKEL_C.forEach(([x, y], i) => {
    const out = i % 2 ? 1 : -1;
    const dirs = i === 0 ? [[-0.95, 0.2], [-0.55, -0.8], [0.3, -0.92]] : i === 5 ? [[0.95, -0.2], [0.55, 0.8], [-0.3, 0.92]] : [[-0.45, 0.78 * out], [0.45, 0.78 * out]];
    for (const [dx, dy] of dirs) hs.push([x, y, x + dx * 0.95, y + dy * 0.95]);
  });
  return hs;
})();

// ---------- addition polymerisation: ethene units open their double bonds and link up ----------
const POLY_SM = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const polyJoin = (i, t) => POLY_SM((t - 0.6 - 0.75 * i) / 0.7); // unit i opens up and joins the chain

export default {
  id: 'organic',
  subject: 'physics',
  title: "Química orgánica",
  level: "Intermedio",
  cover: 'organic',
  tagline: "Esqueletos de carbono, búsquedas de isómeros, nombres, grupos funcionales, anillos y benceno.",
  description: r`El carbono puede unirse a sí mismo formando cadenas, ramas y anillos, y ese talento produce millones de compuestos, desde gasolina hasta perfumes y ADN. Construye esqueletos de carbono en la pantalla, lee la taquigrafía de líneas en zig-zag del químico y luego busca cada isómero de una fórmula mientras el constructor te atrapa dibujando la misma molécula dos veces. Aprenda a nombrar lo que construye, reconozca los grupos funcionales que dan personalidad a las moléculas, cuente anillos y dobles enlaces a partir de una sola fórmula y conozca el benceno, el anillo que rompió las reglas.`,
  prereq: "Enlaces químicos",
  chapters: [
    {
      title: "Esqueletos de carbono",
      summary: "Cadenas, taquigrafía e isómeros.",
      lessons: [
        {
          id: 'carbon',
          title: "Los cuatro enlaces del carbono",
          summary: "Por qué el carbono lo construye todo",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Un elemento que se vincula consigo mismo.",
              body: r`El carbono forma cuatro enlaces, y los enlaces carbono-carbono son fuertes y estables. De modo que los átomos de carbono pueden unirse formando cadenas de miles de átomos de largo, ramificarse, cerrarse en anillos y transportar otros átomos a lo largo del camino. **Química orgánica** es la química de los compuestos de carbono: se conocen más de 100 millones.

Para que los dibujos sean legibles, el siguiente constructor completa los hidrógenos automáticamente: cada carbono muestra cuántos lleva ($\mathrm{CH_3}$, $\mathrm{CH_2}$...). Toca **+ C** para agregar un carbono; con un carbono seleccionado, el nuevo se une a él.`,
            },
            {
              type: 'interactive',
              title: "Propano",
              prompt: r`Construir propano: tres carbones seguidos.`,
              widget: skel({ palette: { C: 3 }, target: 'CCC' }),
              explain: r`$\mathrm{CH_3{-}CH_2{-}CH_3}$ o $\mathrm{C_3H_8}$. Los carbonos finales tienen tres hidrógenos cada uno, el del medio dos. Escrito así es una **fórmula condensada**: $\mathrm{CH_3CH_2CH_3}$.`,
            },
            {
              type: 'explain',
              title: "Los alcanos",
              body: r`Las cadenas de carbonos unidas por enlaces simples, con hidrógenos en todas partes, son **alcanos**: metano ($\mathrm{CH_4}$), etano, propano, butano, pentano, hexano... Cada carbono adicional añade un $\mathrm{CH_2}$, por lo que la fórmula siempre es
$$\mathrm{C}_n\mathrm{H}_{2n+2}$$
Los nombres después del butano provienen de los números griegos: pent-5, hex-6, hept-7, oct-8.`,
            },
            {
              type: 'numeric',
              title: "Octano",
              prompt: r`El octanaje, que da nombre al octanaje de la gasolina, tiene 8 carbonos. ¿Cuántos hidrógenos?`,
              answer: 18,
              wrong: [{ v: 16, why: "No olvides los dos extra: 2n + 2." }, { v: 32, why: "Cada carbono de la cadena tiene sólo dos o tres hidrógenos, no cuatro." }],
              explain: r`$2 \times 8 + 2 = 18$: $\mathrm{C_8H_{18}}$. Cada carbono interior lleva dos hidrógenos y los dos extremos llevan uno extra cada uno.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué no silicona?",
              prompt: "El silicio está justo debajo del carbono y también forma cuatro enlaces. ¿Por qué no existe una química basada en el silicio tan rica como la del carbono?",
              choices: [
                { t: "Los enlaces Si-Si son débiles y el silicio prefiere unirse al oxígeno, por lo que las cadenas largas de silicio se deshacen", ok: true },
                { t: "El silicio es demasiado raro", why: "El silicio es el segundo elemento más común en la corteza terrestre." },
                { t: "El silicio no puede formar ningún enlace.", why: "Se forma en abundancia, pero sobre todo con oxígeno (arena, cuarzo, rocas)." },
              ],
              explain: r`Un enlace C-C (348 kJ/mol) es casi tan fuerte como un enlace C-O, por lo que las cadenas de carbono sobreviven en el aire y el agua. El Si-Si (alrededor de 226 kJ/mol) es mucho más débil que el Si-O (alrededor de 450), por lo que las cadenas de silicio se convierten fácilmente en sílice: roca, no vida.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Una sucursal",
              prompt: r`Construye una molécula de cuatro carbonos en la que un carbono esté unido a **tres** otros carbonos.`,
              widget: skel({ palette: { C: 4 }, target: 'CC(C)C', wrongIsomer: "Esa es una cadena recta. Haga que un carbono sea el centro con otros tres a su alrededor." }),
              explain: r`Este es el isobutano, $\mathrm{CH(CH_3)_3}$, fórmula $\mathrm{C_4H_{10}}$: la misma fórmula que el butano de cadena lineal, pero una molécula diferente. Se utiliza como refrigerante y en latas de aerosol. Misma fórmula, estructura diferente: las próximas lecciones exploran exactamente eso.`,
            },
          ],
          recap: [
            "El carbono forma 4 enlaces y se une fuertemente a sí mismo: cadenas, ramas, anillos.",
            "Alcanos: CₙH₂ₙ₊₂.",
          ],
        },
        {
          id: 'skeletal',
          title: "Fórmulas esqueléticas",
          summary: "La taquigrafía del químico",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              title: "Solo el esqueleto",
              body: r`Los químicos dibujan moléculas orgánicas como **fórmulas esqueléticas**: líneas en zigzag donde cada esquina y cada extremo de línea es un carbono, y los hidrógenos del carbono no se dibujan en absoluto (usted los resuelve: cada carbono tiene suficiente para formar cuatro enlaces). Otros átomos (O, N, Cl...) están escritos con sus hidrógenos.

Aquí está el hexano con cada carbono y sus hidrógenos escritos:`,
              widget: view('CCCCCC', { h: 150, bond: 66 }),
              after: r`Cada carbono aquí está escrito con sus hidrógenos. A continuación, la misma molécula en taquigrafía.`,
            },
            {
              type: 'explain',
              title: "Hexano, la forma abreviada",
              body: r`Seis esquinas y extremos, es decir, seis carbonos. Los hidrógenos están implicados.`,
              widget: view('CCCCCC', { h: 140, style: 'skeletal', bond: 66 }),
            },
            { /*chemanim:organic.skeletal*/
              type: 'explain',
              kicker: "Explora",
              title: "Del dibujo completo al esqueleto",
              body: r`Los dos dibujos de hexano son la misma molécula. Observa cómo uno se convierte en el otro: primero se van los hidrógenos del carbono, luego las etiquetas C y lo que queda es el esqueleto.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0.6, ymax: 5.4, grid: false, axes: false, height: 250,
                animate: { param: 't', speed: 0.8, max: 4.6, loop: false },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [], t = p.t;
                  const hGone = SKEL_SM((t - 0.8) / 1.2), cGone = SKEL_SM((t - 2.4) / 1.0);
                  // C–H bonds shrink towards their carbon as they fade
                  for (const [cx, cy, hx, hy] of SKEL_H) {
                    const k = 1 - 0.6 * hGone, x = cx + (hx - cx) * k, y = cy + (hy - cy) * k;
                    if (hGone < 1) {
                      out.push(s('line', { x1: X(cx), y1: Y(cy), x2: X(x), y2: Y(y), stroke: 'var(--ink)', 'stroke-opacity': 0.6 * (1 - hGone), 'stroke-width': 2.5 }));
                      out.push(s('circle', { cx: X(x), cy: Y(y), r: 10, fill: 'var(--card)', stroke: 'var(--ink-3)', 'stroke-width': 1.5, opacity: 1 - hGone }));
                      out.push(s('text', { x: X(x), y: Y(y) + 4.5, 'text-anchor': 'middle', class: 'lbl', style: `opacity:${1 - hGone};${FS(11)}`, text: 'H' }));
                    }
                  }
                  let d = '';
                  SKEL_C.forEach(([x, y], i) => (d += `${i ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(y).toFixed(1)}`));
                  out.push(s('path', { d, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2.5 + 1.5 * cGone, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
                  for (const [x, y] of SKEL_C) {
                    if (cGone >= 1) continue;
                    out.push(s('circle', { cx: X(x), cy: Y(y), r: 15 * (1 - 0.6 * cGone), fill: 'var(--ink)', opacity: 1 - cGone }));
                    out.push(s('text', { x: X(x), y: Y(y) + 5, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--card);opacity:${1 - cGone};${FS(13)}`, text: 'C' }));
                  }
                  return out;
                },
                readout: (p) => (p.t < 0.8 ? "C₆H₁₄ con cada átomo extraído: 20 átomos, 19 enlaces." : p.t < 2.4 ? "Los hidrógenos sobre el carbono están implícitos: cada carbono forma cuatro enlaces." : "Los carbonos también están implícitos: cada esquina y final de línea es uno."),
              },
              after: r`Nada se pierde: a partir del esqueleto se puede reconstruir cada átomo. Cuenta las esquinas y los extremos (6 carbonos), luego dé a cada carbono suficientes hidrógenos para formar cuatro enlaces (3 en cada extremo, 2 en cada esquina: 14). Los químicos dibujan esqueletos porque una molécula con cincuenta átomos sigue siendo legible.`,
            },
            {
              type: 'numeric',
              title: "Contar los carbonos",
              prompt: r`¿Cuántos átomos de carbono hay en esta molécula?`,
              widget: view('CC(C)CC(C)C', { h: 190, style: 'skeletal', bond: 64 }),
              answer: 7,
              wrong: [{ v: 5, why: "Cuenta también los extremos de las ramas: cada extremo de línea es un carbono." }],
              explain: r`Cinco a lo largo del zig-zag principal más dos extremos de ramal: siete. Este es 2,4-dimetilpentano, $\mathrm{C_7H_{16}}$.`,
            },
            {
              type: 'interactive',
              title: "Encuentra los grupos CH₂",
              prompt: r`Aprovecha cada carbono que transporte exactamente **dos** hidrógenos. (Un carbono con dos carbonos vecinos tiene dos hidrógenos).`,
              widget: pick({ smiles: 'CC(C)CCCC', style: 'skeletal', bond: 66, h: 220, answer: [3, 4, 5], extraMsg: "El final de una línea tiene tres H y el punto de bifurcación tiene solo una.", missMsg: "Algunas esquinas del CH₂ aún están sin marcar." }),
              explain: r`Las tres esquinas en el medio de la cadena larga son $\mathrm{CH_2}$. Los tres extremos de la línea son $\mathrm{CH_3}$, y el punto de bifurcación, con tres vecinos de carbono, es un $\mathrm{CH}$.`,
            },
            {
              type: 'numeric',
              title: "Hidrógenos ocultos",
              prompt: r`¿Cuántos átomos de hidrógeno tiene esta molécula en total?`,
              widget: view('OCC1CCCCC1', { h: 200, style: 'skeletal', bond: 60 }),
              answer: 14,
              wrong: [{ v: 13, why: "No olvides la H escrita en el oxígeno." }, { v: 16, why: "El carbono del anillo con la cadena lateral tiene solo un hidrógeno." }],
              explain: r`El anillo tiene cinco $\mathrm{CH_2}$ (10 H) y un CH (1 H); la cadena lateral es $\mathrm{CH_2}$ (2 H) y OH (1 H): 14 en total. Ciclohexilmetanol, $\mathrm{C_7H_{14}O}$.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Igual o diferente?",
              prompt: "¿Son estos dos dibujos la misma molécula?",
              widget: view(null, { style: 'skeletal', h: 180, atoms: [['C', 60, 115], ['C', 120, 80], ['C', 180, 115], ['C', 240, 80], ['C', 360, 70], ['C', 385, 130], ['C', 450, 130], ['C', 475, 70]], bonds: [[0, 1, 1], [1, 2, 1], [2, 3, 1], [4, 5, 1], [5, 6, 1], [6, 7, 1]], extra: ({ s }) => [s('text', { x: 150, y: 168, 'text-anchor': 'middle', class: 'lbl', style: FS(15), text: 'A' }), s('text', { x: 418, y: 168, 'text-anchor': 'middle', class: 'lbl', style: FS(15), text: 'B' })] }),
              choices: [
                { t: "Sí: se puede dibujar un zig-zag doblándose en cualquier dirección; solo importan las conexiones", ok: true },
                { t: "No: se doblan en diferentes direcciones", why: "Las curvas de un dibujo esquelético son sólo una convención; la molécula gira libremente alrededor de enlaces simples." },
              ],
              explain: r`Ambos son butano: cuatro carbonos seguidos. Un dibujo esquelético registra qué átomos están unidos, no una forma fija: los enlaces simples giran libremente, por lo que la molécula real se flexiona entre ambas imágenes y muchas más.`,
            },
          ],
          recap: [
            "Fórmula esquelética: las esquinas y los extremos de las líneas son carbonos; Los hidrógenos C – H están implícitos.",
            "H sobre carbono = 4 − (enlaces a otros átomos).",
          ],
        },
        {
          id: 'isomers',
          title: "Isómeros",
          summary: "Misma fórmula, diferente molécula",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Mismos átomos, diferente disposición.",
              body: r`Las moléculas con la misma fórmula pero con estructuras diferentes son **isómeros**. Se trata de sustancias realmente diferentes: el butano hierve a -0,5 °C y el isobutano a -12 °C.

En las búsquedas a continuación, construye una molécula y toca **Guardar ésta**. El constructor sabe cuando dos dibujos son secretamente la misma molécula (una cadena doblada de manera diferente, o la misma rama dibujada en el otro lado) y no lo cuenta dos veces.`,
            },
            {
              type: 'interactive',
              title: "Ambos butanos",
              prompt: r`Encuentra ambos isómeros de $\mathrm{C_4H_{10}}$.`,
              widget: skel({ palette: { C: 4 }, formula: 'C4H10', find: { n: 2, solutions: ['CCCC', 'CC(C)C'] } }),
              explain: r`Butano (recto) e isobutano (metilpropano, ramificado). No hay un tercero: cualquier otro dibujo de cuatro carbonos es uno de estos dos.`,
            },
            {
              type: 'interactive',
              title: "Pentanos",
              prompt: r`Ahora encuentre **todos** los isómeros de $\mathrm{C_5H_{12}}$.`,
              widget: skel({ palette: { C: 5 }, formula: 'C5H12', find: { n: 3, solutions: ['CCCCC', 'CC(C)CC', 'CC(C)(C)C'] } }),
              explain: r`Tres: pentano (una cadena lineal), 2-metilbutano (una rama) y 2,2-dimetilpropano (neopentano, un carbono rodeado por cuatro metilos). Al poner un metilo en el tercer carbono del butano se obtiene nuevamente 2-metilbutano, recién extraído del otro extremo.`,
            },
            {
              type: 'mcq',
              title: "Un duplicado tentador",
              prompt: "¿Es el “3-metilbutano” un isómero diferente del 2-metilbutano?",
              choices: [
                { t: "No: cuenta desde el otro extremo y es 2-metilbutano.", ok: true },
                { t: "Sí: el metilo está en un carbono diferente.", why: "El carbono 3 de un extremo es el carbono 2 del otro extremo de una cadena de cuatro carbonos." },
              ],
              explain: r`Es por eso que las reglas de nomenclatura dicen que el número desde el final da los números más bajos: una estructura, un nombre.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Los cinco hexanos",
              prompt: r`$\mathrm{C_6H_{14}}$ tiene cinco isómeros. Encuéntralos a todos.`,
              widget: skel({ palette: { C: 6 }, formula: 'C6H14', h: 340, find: { n: 5, solutions: ['CCCCCC', 'CC(C)CCC', 'CCC(C)CC', 'CC(C)C(C)C', 'CC(C)(C)CC'] } }),
              explain: r`hexano; 2-metilpentano; 3-metilpentano; 2,3-dimetilbutano; y 2,2-dimetilbutano. El recuento crece rápidamente: 9 heptanos, 18 octanos, 75 decanos y más de 366.000 isómeros de $\mathrm{C_{20}H_{42}}$.`,
            },
            {
              type: 'explain',
              title: "Una explosión de posibilidades",
              body: r`El número de isómeros de alcanos crece casi exponencialmente con el número de carbonos:`,
              widget: bars([['C4', 2, 'blue'], ['C5', 3, 'blue'], ['C6', 5, 'blue'], ['C7', 9, 'blue'], ['C8', 18, 'blue'], ['C9', 35, 'blue'], ['C10', 75, 'blue']], { ymax: 80, yticks: 20, ylabel: "isómeros estructurales", height: 270 }),
              after: r`Contarlos es un famoso enigma: Arthur Cayley lo abordó con "árboles" matemáticos en 1875, y el teorema de conteo de George Pólya (1937) finalmente proporcionó un método general.`,
            },
          ],
          recap: [
            "Isómeros: misma fórmula, diferente estructura, diferentes propiedades.",
            "Isómeros butano 2, pentano 3, hexano 5; el conteo crece rápidamente.",
          ],
        },
        {
          id: 'naming',
          title: "Nombrar moléculas",
          summary: "Un nombre por estructura",
          icon: 'book',
          steps: [
            {
              type: 'explain',
              title: "Las reglas",
              body: r`Los nombres IUPAC dan a cada estructura exactamente un nombre:
1. Encuentra la **cadena más larga** de carbonos; da el nombre del padre (pentano, hexano...).
2. **Numerar** la cadena desde el extremo más cercano a una rama.
3. Nombra cada rama (metilo $\mathrm{CH_3}$, etilo $\mathrm{C_2H_5}$) con su posición: 2-metilpentano.
4. Las ramificaciones repetidas obtienen di-, tri-: 2,3-dimetilbutano.`,
            },
            {
              type: 'interactive',
              title: "Encuentra la cadena más larga",
              prompt: r`Toca los carbonos de la cadena continua **más larga**. (No tiene que ser el horizontal).`,
              widget: pick({ smiles: 'CC(CC)C(C)C', style: 'skeletal', bond: 70, h: 240, answer: [3, 2, 1, 4, 5], goal: (st) => { const ok = isPath(st.atoms, st.bonds, st.sel); return st.sel.length === 5 && ok ? true : !ok ? { ok: false, msg: "Elige carbonos que formen una cadena continua, sin ramas." } : { ok: false, msg: `Esa cadena tiene carbonos ${st.sel.length}. Hay uno más largo.` }; } }),
              explain: r`Cinco carbonos: a través del grupo etilo y a través. Entonces, el padre es **pentano** y la molécula es 2,3-dimetilpentano, no "2-etil-3-metilbutano", que sigue una cadena más corta.`,
            },
            {
              type: 'interactive',
              title: "Construir a partir de un nombre",
              prompt: r`Construye **2-metilbutano**.`,
              widget: skel({ palette: { C: 5 }, target: 'CC(C)CC', wrongIsomer: "Fórmula correcta, disposición incorrecta: una cadena de cuatro carbonos con un metilo en el carbono 2." }),
              explain: r`Cadena de butano (4 carbonos) con un metilo en el carbono 2. También llamado isopentano, es un componente de la gasolina.`,
            },
            {
              type: 'mcq',
              title: "Nómbralo",
              prompt: "¿Cuál es el nombre correcto de esta molécula?",
              widget: view('CCC(C)(C)C', { h: 180, style: 'skeletal', bond: 66 }),
              choices: [
                { t: "2,2-dimetilbutano", ok: true },
                { t: "3,3-dimetilbutano", why: "Número desde el extremo más cercano a las ramas: eso da 2, no 3." },
                { t: "2-etil-2-metilpropano", why: "La cadena más larga tiene cuatro carbonos (a través del grupo etilo)." },
                { t: "hexano", why: "El hexano es el isómero de cadena lineal." },
              ],
              explain: r`Cadena más larga: cuatro carbonos (butano). Ambos metilos se encuentran en el carbono 2 cuando se numeran desde el extremo más cercano: 2,2-dimetilbutano, uno de los cinco hexanos.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Un nombre más largo",
              prompt: r`Construye **3-etil-2-metilpentano**.`,
              widget: skel({ palette: { C: 8 }, target: 'CCC(CC)C(C)C', h: 340, wrongIsomer: "Cadena de cinco carbonos; un metilo en el carbono 2 y un etilo (dos carbonos) en el carbono 3." }),
              explain: r`Cadena de cinco carbonos; metilo en C2; etilo ($\mathrm{CH_2CH_3}$) en C3. Fórmula $\mathrm{C_8H_{18}}$: es uno de los 18 isómeros del octano.`,
            },
          ],
          recap: [
            "Padre = cadena más larga; número desde el extremo más cercano a una sucursal.",
            "Ramas denominadas metilo, etilo...; di-/tri- para repeticiones.",
          ],
        },
      ],
    },
    {
      title: "Personalidades",
      summary: "Grupos funcionales, anillos y benceno.",
      lessons: [
        {
          id: 'functional',
          title: "Grupos funcionales",
          summary: "Donde ocurre la química",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Las partes de trabajo",
              body: r`El esqueleto de hidrocarburos es mayoritariamente inerte. La acción ocurre en **grupos funcionales**, pequeños grupos de átomos que se comportan de la misma manera sin importar el esqueleto en el que se asienten:

| grupo | parece | ejemplo |
|---|---|---|
| alcohol | C-OH | etanol (bebidas) |
| éter | C–O–C | éter dietílico (antiguo anestésico) |
| aldehído | C(=O)H en un extremo de la cadena | etanal |
| cetona | C(=O) cadena media | acetona (quitaesmalte de uñas) |
| ácido carboxílico | C(=O)OH | ácido acético (vinagre) |
| éster | C(=O)O–C | etanoato de etilo (gotas de pera) |
| amina | C–N | metilamina (olor a pescado) |`,
            },
            {
              type: 'interactive',
              title: "¿Alcohol o ácido?",
              prompt: r`El ácido láctico (de la leche agria y de los músculos cansados) tiene dos grupos OH. Aprovecha el oxígeno que pertenece al grupo **alcohol**, no al ácido.`,
              widget: pick({ smiles: 'CC(O)C(=O)O', style: 'skeletal', bond: 72, h: 230, pick: (i, a) => a.el === 'O', answer: [2], extraMsg: "Ese oxígeno es parte del grupo del ácido carboxílico C(=O)OH.", missMsg: "Encuentra el OH en un carbono sin oxígeno con doble enlace." }),
              explain: r`El OH en el carbono del medio es un alcohol: ese carbono no tiene C=O. Los otros dos oxígenos forman juntos el grupo ácido –COOH. El ácido láctico es un **hidroxiácido**, tanto un alcohol como un ácido.`,
            },
            {
              type: 'interactive',
              title: "Tres isómeros, dos familias",
              prompt: r`$\mathrm{C_3H_8O}$ tiene tres isómeros. Encuéntralos a todos.`,
              widget: skel({ palette: { C: 3, O: 1 }, formula: 'C3H8O', find: { n: 3, solutions: ['CCCO', 'CC(C)O', 'CCOC'] } }),
              explain: r`Propan-1-ol y propan-2-ol (alcoholes, OH al final o en el medio) y metoxietano (un éter, oxígeno en la cadena). Misma fórmula, dos familias: los alcoholes hierven cerca de 90 °C, el éter a 7 °C, porque sólo los alcoholes pueden formar enlaces de hidrógeno.`,
            },
            {
              type: 'mcq',
              title: "Nombra el grupo",
              prompt: "¿Qué grupo funcional contiene esta molécula (un componente del sabor a plátano)?",
              widget: view('CC(=O)OCCC(C)C', { h: 190, style: 'skeletal', bond: 60 }),
              choices: [
                { t: "un éster", ok: true },
                { t: "una cetona", why: "El carbono C=O de una cetona está unido a dos carbonos. Éste también está unido a una O." },
                { t: "un ácido carboxílico", why: "Un ácido tiene C(=O)OH. Aquí el O está unido a otro carbono, no al H." },
                { t: "un éter", why: "Hay un C–O–C, pero está unido a un C=O: juntos, eso es un éster." },
              ],
              explain: r`C(=O)–O–C es un **éster**: acetato de isoamilo, olor a plátano y gotas de pera. Los ésteres están formados por un ácido y un alcohol y son responsables de muchos olores frutales.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Gotas de pera",
              prompt: r`Construir etanoato de etilo (acetato de etilo), $\mathrm{C_4H_8O_2}$: un grupo acetilo $\mathrm{CH_3C(=O)}$– unido mediante oxígeno a un grupo etilo.`,
              widget: skel({ palette: { C: 4, O: 2 }, target: 'CCOC(C)=O', h: 330 }),
              explain: r`$\mathrm{CH_3C(=O)OCH_2CH_3}$. Toca un vínculo dos veces para duplicarlo. El acetato de etilo es el disolvente de muchos quitaesmaltes y huele a gotas de pera.`,
            },
          ],
          recap: [
            "Los grupos funcionales (OH, C=O, COOH, COOR, NH₂...) transmiten la química de una molécula.",
            "Los isómeros pueden pertenecer a diferentes familias (alcohol vs éter).",
          ],
        },
        {
          id: 'unsaturation',
          title: "Anillos y dobles enlaces",
          summary: "Leer una fórmula para estructura oculta.",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Hidrogenos faltantes",
              body: r`Un alcano con carbonos $n$ tiene hidrógenos $2n + 2$: está **saturado**. Cada anillo o doble enlace elimina dos hidrógenos (un triple enlace, cuatro). Entonces, solo con una fórmula puedes contar el **grado de insaturación**:
$$\text{DoU} = \frac{2C + 2 - H}{2}$$
(Los halógenos cuentan como H; el oxígeno no los cambia). Cada unidad es un anillo o un doble enlace.`,
            },
            {
              type: 'numeric',
              title: "La fórmula del benceno",
              prompt: r`El benceno es $\mathrm{C_6H_6}$. ¿Cuál es su grado de insaturación?`,
              answer: 4,
              wrong: [{ v: 3, why: r`$(2 \times 6 + 2 - 6)/2 = 4$.` }],
              explain: r`$(14 - 6)/2 = 4$: un anillo más tres dobles enlaces. Antes de que nadie conociera su estructura, este número les dijo a los químicos que el benceno debía estar muy insaturado, lo que hacía que su falta de reactividad fuera aún más desconcertante.`,
            },
            {
              type: 'interactive',
              title: "Cinco formas de perder dos hidrógenos",
              prompt: r`$\mathrm{C_4H_8}$ tiene un grado de insaturación: un doble enlace **o** un anillo. Encuentra los cinco isómeros estructurales. (Toca un enlace nuevamente para duplicarlo; une una cadena hasta su inicio para formar un anillo).`,
              widget: skel({ palette: { C: 4 }, formula: 'C4H8', h: 340, find: { n: 5, solutions: ['C=CCC', 'CC=CC', 'C=C(C)C', 'C1CCC1', 'CC1CC1'] } }),
              explain: r`Tres alquenos (but-1-eno, but-2-eno, 2-metilpropeno) y dos anillos (ciclobutano, metilciclopropano). El but-2-eno también viene en formas cis y trans que no se pueden interconvertir, pero esos son **estereoisómeros**, el tema de la estereoquímica.`,
            },
            {
              type: 'mcq',
              title: "Prueba de agua con bromo",
              prompt: "El agua de naranja bromo se agita con un hidrocarburo desconocido y se vuelve incolora. ¿Qué sugiere eso?",
              choices: [
                { t: "El hidrocarburo tiene un doble enlace C=C.", ok: true },
                { t: "es un alcano", why: "Los alcanos no reaccionan con el agua con bromo en la oscuridad." },
                { t: "Contiene un anillo", why: "Los anillos simples (como el ciclohexano) no decoloran el agua con bromo; un doble enlace lo hace." },
              ],
              explain: r`El bromo se agrega a través de un doble enlace ($\mathrm{C{=}C + Br_2 \to CBr{-}CBr}$), utilizando el $\mathrm{Br_2}$ naranja. Es una prueba rápida clásica de insaturación y distingue un alqueno de un anillo con la misma fórmula.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Lee la fórmula",
              prompt: r`La vitamina C es $\mathrm{C_6H_8O_6}$. ¿Cuántos anillos más dobles enlaces tiene?`,
              answer: 3,
              wrong: [{ v: 6, why: "El oxígeno no cuenta: use solo C y H." }],
              explain: r`$(2 \times 6 + 2 - 8)/2 = 3$. De hecho, el ácido ascórbico tiene un anillo, un C=C y un C=O.`,
            },
          ],
          recap: [
            "DoU = (2C + 2 − H)/2; cada anillo o doble enlace cuenta 1 (triple 2).",
            "Los halógenos cuentan como H; Se ignora el oxígeno.",
          ],
        },
        {
          id: 'benzene',
          title: "Benceno",
          summary: "Un anillo con un secreto",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "El sueño de Kekulé",
              body: r`En 1865, August Kekulé propuso que el benceno es un anillo de seis carbonos con enlaces simples y dobles alternos (más tarde dijo que la idea se le ocurrió mientras soñaba despierto con una serpiente que se mordía la cola). Pero eso predice dos longitudes diferentes de enlaces C-C, y los seis enlaces resultan ser idénticos: 140 pm, entre simple (154) y doble (134).

Al igual que con el ozono (ver Enlaces químicos), la molécula real es una mezcla de los dos dibujos: los seis electrones π están distribuidos uniformemente por todo el anillo. Los químicos suelen dibujar un círculo dentro del hexágono.`,
              widget: view('C1=CC=CC=C1', { h: 200, style: 'skeletal', bond: 70 }),
            },
            {
              type: 'numeric',
              title: "Estabilidad adicional",
              prompt: r`Agregar hidrógeno a un C=C en ciclohexeno libera 120 kJ/mol. Tres dobles enlaces aislados liberarían tres veces más. En realidad, el benceno libera sólo 208 kJ/mol cuando está completamente hidrogenado. ¿Cuánto más estable es el benceno de lo esperado, en kJ/mol?`,
              unit: 'kJ/mol',
              answer: 152,
              tol: 1,
              wrong: [{ v: 360, why: "Ese es el valor esperado. Resta lo que realmente libera el benceno." }],
              explain: r`$3 \times 120 - 208 = 152$ kJ/mol de **energía de resonancia (aromática)**. Es por eso que el benceno ignora el agua con bromo: agregarlo a través de un doble enlace sacrificaría esta estabilidad.`,
            },
            {
              type: 'interactive',
              title: "Tres diclorobencenos",
              prompt: r`Pon dos cloros en el anillo de benceno de todas las formas posibles. (Selecciona un anillo de carbón, luego toque + Cl. Usa Eliminar en un cloro para moverlo).`,
              widget: build({ smiles: 'C1=CC=CC=C1', implicitH: true, keepStart: true, palette: { Cl: 2 }, formula: 'C6H4Cl2', bond: 70, h: 320, find: { n: 3, solutions: ['ClC1=CC=CC=C1Cl', 'ClC1=CC=CC(Cl)=C1', 'ClC1=CC=C(Cl)C=C1'] } }),
              explain: r`Vecinos (**orto**, 1,2), uno aparte (**meta**, 1,3) y opuestos (**para**, 1,4). Cualquier otra ubicación es una de estas rotadas o volteadas. El paradiclorobenceno es el olor de las bolas de naftalina pasadas de moda.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué sólo un isómero 1,2?",
              prompt: "Con los enlaces alternos de Kekulé, debería haber dos 1,2-diclorobencenos diferentes: Cl–C=C–Cl y Cl–C–C–Cl. Sólo existe uno. ¿Por qué?",
              choices: [
                { t: "Los seis enlaces de anillo son iguales, por lo que no hay diferencia.", ok: true },
                { t: "Uno de ellos es inestable y se desmorona.", why: "Ninguno de los dos existió nunca como un compuesto separado." },
                { t: "Los cloros se repelen", why: "El número de isómeros tiene que ver con la estructura, no con la repulsión." },
              ],
              explain: r`Los electrones π se comparten por igual alrededor del anillo, por lo que no hay un lado "doble" o "único" donde se asienten los cloros. Contar isómeros como este fue una evidencia histórica de que todos los enlaces del benceno son iguales.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Anillos por todas partes",
              prompt: "¿Cuál de estos contiene un anillo de tipo benceno (aromático)?",
              choices: [
                { t: "aspirina", ok: true },
                { t: "etanol", why: "El etanol es una cadena de dos carbonos." },
                { t: "ciclohexano", why: "El ciclohexano es un anillo de enlaces simples: no comparte electrones π." },
              ],
              explain: r`La aspirina está formada por un anillo de benceno, al igual que el paracetamol, muchos colorantes, el TNT, los aminoácidos fenilalanina y tirosina y las bases del ADN (anillos aromáticos que contienen nitrógeno).`,
            },
          ],
          recap: [
            "Benceno: seis enlaces iguales, electrones π repartidos por el anillo.",
            "Estabilidad aromática ≈ 150 kJ/mol; El benceno resiste la adición.",
            "Bencenos disustituidos: orto (1,2), meta (1,3), párrafo (1,4).",
          ],
        },
        {
          id: 'making',
          title: "Hacer moléculas",
          summary: "Adición y esterificación.",
          icon: 'flame',
          steps: [
            {
              type: 'explain',
              title: "Unirse e intercambiar",
              body: r`Dos de las formas más comunes en que reaccionan las moléculas orgánicas:
- **Adición**: una pequeña molécula se suma a través de un doble enlace C=C, que se vuelve simple. Eteno + bromo → 1,2-dibromoetano; eteno + agua (con un catalizador ácido) → etanol.
- **Condensación**: dos moléculas se unen y desprenden una pequeña, normalmente agua. Un ácido carboxílico + un alcohol → un **éster** + agua.`,
            },
            {
              type: 'interactive',
              title: "Agregar bromo",
              prompt: r`El eteno ($\mathrm{CH_2{=}CH_2}$) reacciona con el bromo ($\mathrm{Br_2}$). Construye el producto, 1,2-dibromoetano.`,
              widget: skel({ palette: { C: 2, Br: 2 }, target: 'BrCCBr', h: 300 }),
              explain: r`$\mathrm{BrCH_2{-}CH_2Br}$. El doble enlace se abre y cada carbono gana un bromo. No se pierden átomos: las reacciones de adición tienen un 100% de "economía atómica".`,
            },
            {
              type: 'numeric',
              title: "¿Qué se desprende?",
              prompt: r`El ácido acético ($\mathrm{C_2H_4O_2}$) y el etanol ($\mathrm{C_2H_6O}$) se combinan en acetato de etilo ($\mathrm{C_4H_8O_2}$) más una pequeña molécula. ¿Cuál es la masa molar de esa molécula? (H = 1, C = 12, O = 16.)`,
              unit: 'g/mol',
              answer: 18,
              wrong: [{ v: 88, why: "Eso es el propio acetato de etilo." }],
              explain: r`$\mathrm{C_2H_4O_2 + C_2H_6O = C_4H_{10}O_3}$; quitamos $\mathrm{C_4H_8O_2}$ y queda $\mathrm{H_2O}$: 18 g/mol. La esterificación es una condensación.`,
            },
            {
              type: 'interactive',
              title: "Hidratar eteno",
              prompt: r`Eteno más agua (con un catalizador ácido) da un alcohol. Constrúyelo.`,
              widget: skel({ palette: { C: 2, O: 1 }, target: 'CCO', h: 300 }),
              explain: r`Etanol: H se suma a un carbono y OH al otro. Gran parte del etanol industrial (no para beber) se elabora de esta manera a partir del eteno obtenido del petróleo; El etanol combustible proviene principalmente de la fermentación del azúcar.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Plástico de un doble enlace.",
              prompt: "El polietileno (polietileno) está hecho de moléculas de eteno. ¿Qué tipo de reacción los une?",
              choices: [
                { t: "Además: cada doble enlace se abre y se une a la siguiente molécula.", ok: true },
                { t: "Condensación, liberación de agua.", why: "El eteno no tiene grupos OH o COOH de los que perder agua." },
                { t: "Combustión", why: "La combustión lo convertiría en CO₂ y agua." },
              ],
              explain: r`Miles de unidades de eteno se suman de punta a punta: $n\,\mathrm{CH_2{=}CH_2} \to (\mathrm{{-}CH_2{-}CH_2{-}})_n$. Los poliésteres y los nailon, por otro lado, se fabrican por condensación, liberando agua en cada eslabón.`,
            },
            { /*chemanim:organic.making*/
              type: 'explain',
              kicker: "Explora",
              title: "Una cadena crece",
              body: r`Cinco moléculas de eteno, cada una con un doble enlace C=C. En el reactor, un extremo de la cadena en crecimiento ataca a la siguiente molécula: uno de los dos enlaces entre sus carbonos se abre y los electrones que libera forman un nuevo enlace con la cadena.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0.8, ymax: 4.8, grid: false, axes: false, height: 230,
                animate: { param: 't', speed: 0.8, max: 5.4, loop: false },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [], t = p.t, y = 2.8;
                  // carbon positions: start as separate pairs, finish evenly spaced along one chain
                  const cx = (j) => {
                    const i = Math.floor(j / 2), f = polyJoin(i, t), start = 1.25 + 1.9 * i + (j % 2 ? 0.36 : -0.36), end = 1.05 + 0.88 * j;
                    return start + (end - start) * f;
                  };
                  const bonds = [], atoms = [];
                  for (let i = 0; i < 5; i++) {
                    const a = cx(2 * i), b = cx(2 * i + 1), f = polyJoin(i, t);
                    bonds.push([a, y, b, y, 1]);
                    if (f < 0.5) bonds.push([a, y + 0.16, b, y + 0.16, 1 - 2 * f]);
                    if (i > 0) {
                      const g = polyJoin(i, t);
                      if (g > 0.4) bonds.push([cx(2 * i - 1), y, cx(2 * i), y, Math.min(1, (g - 0.4) / 0.4)]);
                    }
                    for (const c of [a, b]) {
                      atoms.push([c, y, 'C']);
                      for (const dy of [0.75, -0.75]) { bonds.push([c, y, c, y + dy, 1]); atoms.push([c, y + dy, 'H']); }
                    }
                  }
                  for (const [x1, y1, x2, y2, op] of bonds) out.push(s('line', { x1: X(x1), y1: Y(y1), x2: X(x2), y2: Y(y2), stroke: 'var(--ink)', 'stroke-opacity': 0.75 * op, 'stroke-width': 3 }));
                  for (const [x, yy, el] of atoms) {
                    const c = el === 'C';
                    out.push(s('circle', { cx: X(x), cy: Y(yy), r: c ? 13 : 9, fill: c ? 'var(--ink)' : 'var(--card)', stroke: c ? 'var(--ink)' : 'var(--ink-3)', 'stroke-width': 1.5 }));
                    out.push(s('text', { x: X(x), y: Y(yy) + (c ? 4.5 : 4), 'text-anchor': 'middle', class: 'lbl', style: `fill:${c ? 'var(--card)' : 'var(--ink)'};${FS(c ? 12 : 10)}`, text: el }));
                  }
                  if (polyJoin(4, t) > 0.95) for (const [x0, x1] of [[cx(0) - 0.25, cx(0) - 0.85], [cx(9) + 0.25, cx(9) + 0.85]]) {
                    out.push(s('line', { x1: X(x0), y1: Y(y), x2: X(x1), y2: Y(y), stroke: 'var(--ink)', 'stroke-opacity': 0.6, 'stroke-width': 3, 'stroke-dasharray': '4 4' }));
                  }
                  return out;
                },
                readout: (p) => {
                  const n = [0, 1, 2, 3, 4].filter((i) => polyJoin(i, p.t) > 0.5).length;
                  return n === 0 ? "Cinco moléculas de eteno separadas, CH₂=CH₂." : n < 5 ? `${n} de 5 unidades unidas a la cadena.` : "Una cadena, cada enlace C-C simple: polietileno, (–CH₂–CH₂–)ₙ.";
                },
              },
              after: r`No se pierde ni se gana ningún átomo: la cadena tiene exactamente los átomos del eteno del que se formó, sólo que reorganizados en enlaces simples. Una molécula de polietileno real lo repite decenas de miles de veces. Si se cambia un hidrógeno del eteno por otra cosa, el mismo truco produce otros plásticos: el Cl da PVC, un anillo de benceno da poliestireno.`,
            },
          ],
          recap: [
            "Además: a través de C=C, no se pierde nada.",
            "Condensación: dos moléculas se unen liberando agua (ácido + alcohol → éster).",
          ],
        },
      ],
    },
  ],
};
