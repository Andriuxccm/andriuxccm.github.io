import { fix } from '../lib/svg.js';
import { shape3d } from '../lib/chem.js';
import { r, FS, view, pick } from './_chem.js';

// a VSEPR model with sliders for bonded atoms (n) and lone pairs (l)
const lab = ({ center = 'X', label = 'A', ligand = 'H', n = 4, l = 0, nMin = 1, nMax = 6, lMax = 3, fixN = false, fixL = false, ...o } = {}) => ({
  kind: 'mol3d', h: 300,
  vsepr: { center, ligand, label: center === 'X' ? label : undefined },
  params: {
    n: { min: nMin, max: nMax, step: 1, value: n, label: "átomos unidos", slider: !fixN, control: 'buttons' },
    l: { min: 0, max: lMax, step: 1, value: l, label: "parejas solitarias", slider: !fixL, color: 'teal', control: 'buttons' },
  },
  ...o,
});
// a fixed molecule built from a centre, its ligands and lone pairs
const fixed = (center, ligands, lone = 0, o = {}) => ({ kind: 'mol3d', h: 280, ...shape3d({ center, ligands, lone }), ...o });

// ---------- s + p hybrid in cross-section ----------
const MIX = [0, 0.25, 1 / 3, 0.5, 1];
const MIXNAME = ["puro p", 'sp³', 'sp²', 'sp', "puro"];
function hybridPaths(plot, fs) {
  const pos = [], neg = [];
  for (let k = 0; k <= 360; k++) {
    const th = (k * Math.PI) / 180;
    const psi = Math.sqrt(fs) + Math.sqrt(1 - fs) * Math.sqrt(3) * Math.cos(th);
    const rr = Math.abs(psi);
    const pt = `${plot.X(rr * Math.cos(th))} ${plot.Y(rr * Math.sin(th))}`;
    (psi >= 0 ? pos : neg).push(pt);
  }
  return [pos, neg];
}

// ---------- molecular-orbital diagrams for second-row pairs ----------
const MOLS = [['B₂', 6], ['C₂', 8], ['N₂', 10], ['O₂', 12], ['F₂', 14], ['Ne₂', 16]];
// levels in energy order: [name, boxes, bonding?]; up to N₂ the π2p pair sits below σ2p
const levels = (light) => [['σ2s', 1, true], ['σ*2s', 1, false], ...(light ? [['π2p', 2, true], ['σ2p', 1, true]] : [['σ2p', 1, true], ['π2p', 2, true]]), ['π*2p', 2, false], ['σ*2p', 1, false]];
function fillMO(n, light) {
  let left = n;
  return levels(light).map(([name, boxes, bond]) => {
    const take = Math.max(0, Math.min(2 * boxes, left));
    left -= take;
    // Hund's rule: one electron in each box of a pair before any pairs up
    const occ = boxes === 1 ? [take] : take <= 2 ? [Math.min(1, take), Math.max(0, take - 1)] : [2, take - 2];
    return { name, boxes, bond, occ, e: take };
  });
}
const moInfo = (n, light) => {
  const f = fillMO(n, light);
  const b = f.filter((x) => x.bond).reduce((t, x) => t + x.e, 0), a = f.filter((x) => !x.bond).reduce((t, x) => t + x.e, 0);
  return { f, order: (b - a) / 2, unpaired: f.reduce((t, x) => t + x.occ.filter((o) => o === 1).length, 0) };
};
function moFigure({ withCharge = false, goal, solution, mol = 3 } = {}) {
  const params = { m: { min: 0, max: 5, step: 1, value: mol, label: "Molécula", format: (v) => MOLS[v][0] } };
  if (withCharge) params.q = { min: -1, max: 1, step: 1, value: 0, label: "Cargar", color: 'coral', format: (v) => (v > 0 ? '+1' : v < 0 ? '−1' : '0') };
  const count = (p) => MOLS[p.m][1] - (p.q || 0);
  return {
    kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 10, grid: false, axes: false, height: 380,
    params,
    extra: ({ plot, s, p }) => {
      const light = p.m <= 2, { f } = moInfo(count(p), light);
      const Y = light ? [0.8, 2.1, 4.3, 5.6, 7.3, 9.0] : [0.8, 2.1, 4.0, 5.3, 7.3, 9.0];
      const out = [s('text', { x: plot.X(9.7), y: plot.Y(9.6), 'text-anchor': 'end', class: 'lbl', style: `fill:var(--ink-3);${FS(13)}`, text: "energía ↑" })];
      f.forEach((lv, k) => {
        const xs = lv.boxes === 1 ? [5] : [4, 6];
        const col = lv.bond ? 'var(--blue)' : 'var(--coral)';
        out.push(s('text', { x: plot.X(1.2), y: plot.Y(Y[k]) + 6, class: 'lbl', style: `fill:${col};${FS(16)}`, text: lv.name }));
        xs.forEach((x, j) => {
          out.push(s('line', { x1: plot.X(x - 0.75), x2: plot.X(x + 0.75), y1: plot.Y(Y[k]), y2: plot.Y(Y[k]), stroke: col, 'stroke-width': 4, 'stroke-linecap': 'round' }));
          const o = lv.occ[j];
          if (o >= 1) out.push(s('text', { x: plot.X(x - (o === 2 ? 0.25 : 0)), y: plot.Y(Y[k]) - 6, 'text-anchor': 'middle', class: 'lbl', style: FS(24), text: '↑' }));
          if (o === 2) out.push(s('text', { x: plot.X(x + 0.25), y: plot.Y(Y[k]) - 6, 'text-anchor': 'middle', class: 'lbl', style: FS(24), text: '↓' }));
        });
      });
      return out;
    },
    readout: (p) => {
      const n = count(p), { order, unpaired } = moInfo(n, p.m <= 2);
      const name = MOLS[p.m][0] + (p.q ? (p.q > 0 ? '⁺' : '⁻') : '');
      return `**${name}**: ${n} electrones de valencia · orden de enlace **${fix(order, 1)}** · ${unpaired ? `${unpaired} desemparejado (atraído por imanes)` : "todos emparejados"}`;
    },
    goal, solution,
  };
}

// ---------- two 1s waves meeting: in step (bonding) and out of step (antibonding) ----------
const MO_SM = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const moSep = (t) => 6.4 - 4.8 * MO_SM(t / 3.2);

// ---------- polar molecules turn in an electric field; non-polar ones don't ----------
const FIELD_SM = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const FIELD_MOLS = (() => {
  let seed = 23;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const out = [];
  for (const box of [0, 1]) for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
    out.push({ box, x: (box ? 5.55 : 0.55) + 0.55 + i * 1.0 + (rnd() - 0.5) * 0.3, y: 1.35 + j * 1.15 + (rnd() - 0.5) * 0.25, a0: (rnd() - 0.5) * 360, w: 1.3 + rnd() * 1.6, ph: rnd() * 6.28 });
  }
  return out;
})();

export default {
  id: 'shapes',
  subject: 'physics',
  title: "Geometría molecular",
  level: "Intermedio",
  cover: 'shapes',
  tagline: "Convierte moléculas en 3D: dominios de electrones, pares libres, polaridad, orbitales híbridos y orbitales moleculares.",
  description: r`Una estructura de Lewis dice qué átomos están unidos, pero las moléculas son tridimensionales y sus formas deciden casi todo: por qué el agua es un líquido, por qué el dióxido de carbono es un gas, cómo un fármaco se adapta a su objetivo. Construye formas a partir de pares de electrones repelentes y gírelos con el dedo, observe cómo los pares solitarios comprimen los ángulos de enlace, sume dipolos de enlace para ver si una molécula es polar, mezcle orbitales para formar híbridos y complete diagramas de orbitales moleculares para descubrir por qué el oxígeno líquido se adhiere a un imán.`,
  prereq: "Enlaces químicos",
  chapters: [
    {
      title: "Dominios de electrones",
      summary: "Parejas que se separan.",
      lessons: [
        {
          id: 'domains',
          title: "Separándose",
          summary: "La idea de la REEPR",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Los pares de electrones mantienen su distancia.",
              body: r`Los pares de electrones se repelen entre sí, por lo que los grupos de electrones alrededor de un átomo central se separan **lo más lejos posible**. Esta idea tiene un nombre torpe, **VSEPR** (repulsión de pares de electrones de la capa de valencia), y predice sorprendentemente bien las formas moleculares.

Cada enlace cuenta como un **dominio electrónico**, ya sea simple, doble o triple, al igual que cada par solitario. Cambia el número de átomos unidos y arrastra el modelo para girarlo.`,
              widget: lab({ n: 4, fixL: true, nMin: 2, spin: true }),
            },
            {
              type: 'mcq',
              title: "Dióxido de carbono",
              prompt: r`En O=C=O el carbono tiene dos dobles enlaces y ningún par solitario. ¿Qué forma tiene la molécula?`,
              choices: [
                { t: "Recto (lineal), 180°", ok: true },
                { t: "Doblado, como el agua", why: "El oxígeno del agua tiene dos pares libres y dos enlaces. El carbono aquí no tiene pares solitarios." },
                { t: 'Triangular, 120°', why: "Un doble enlace cuenta como un dominio, no dos: el carbono tiene sólo dos dominios." },
              ],
              explain: r`Dos dominios se separan lo más posible en lados opuestos: **lineal**. Un doble enlace contiene más electrones que uno simple, pero todos se encuentran entre los mismos dos átomos, por lo que cuentan como un dominio.`,
            },
            {
              type: 'interactive',
              title: "Golpea 120°",
              prompt: r`Coloque el modelo de manera que los enlaces estén separados 120° y todos en un plano.`,
              widget: lab({ n: 2, fixL: true, nMin: 2, goal: (st) => (st.n === 3 ? true : { ok: false, msg: st.n < 3 ? "Dos enlaces están separados por 180°. Añade otro." : "Con tantos enlaces no pueden estar todos separados a 120°: pruebe con menos." }), solution: { params: { n: 3 } } }),
              explain: r`Tres dominios se extienden en un triángulo plano, **plano trigonal**, a 120° de distancia, como la molécula de trifluoruro de boro $\mathrm{BF_3}$ o el carbono del formaldehído.`,
            },
            {
              type: 'numeric',
              title: "El ángulo tetraédrico",
              prompt: r`Los cuatro enlaces del metano apuntan a las esquinas de un tetraedro. Usando el modelo con cuatro átomos unidos, ¿cuál es el ángulo H–C–H, en grados, con una cifra decimal?`,
              widget: lab({ center: 'C', ligand: 'H', n: 4, fixN: true, fixL: true, spin: true }),
              unit: '°',
              answer: 109.5,
              tol: 0.15,
              wrong: [{ v: 90, why: "Sería un cuadrado plano. En 3D, los enlaces pueden separarse más de 90°." }, { v: 120, why: "Sólo tres enlaces encajan a 120° y sólo en un plano." }],
              explain: r`$109.5°$ (exactamente $\cos^{-1}(-\tfrac13)$). Cuatro enlaces en un cuadrado plano estarían separados sólo 90°; entrar en tres dimensiones les permite extenderse mucho más. Esta forma es la base de casi toda la química orgánica.`,
            },
            {
              type: 'explain',
              title: "Seis alrededor de la una",
              body: r`El hexafluoruro de azufre tiene seis enlaces y ningún par solitario. Seis dominios apuntan a las esquinas de un **octaedro**: arriba, abajo y cuatro alrededor del medio, cada par vecino a 90°.`,
              widget: lab({ center: 'S', ligand: 'F', n: 6, fixN: true, fixL: true, spin: true, readout: false, h: 290 }),
            },
            {
              type: 'mcq',
              title: "¿Por qué no un cuadrado?",
              prompt: "¿Por qué el metano no es un cuadrado plano, con sus hidrógenos a 90° entre sí?",
              choices: [
                { t: "En 3D, los cuatro pares pueden estar más separados (109,5°), lo que reduce su repulsión.", ok: true },
                { t: "Los átomos de carbono son redondos, por lo que los enlaces deben apuntar en todas direcciones.", why: "La forma proviene de los pares de electrones que se repelen, no del contorno del átomo." },
                { t: "Los átomos de hidrógeno se atraen entre sí.", why: "No lo hacen; los pares enlazantes se repelen." },
              ],
              explain: r`La repulsión disminuye rápidamente con la distancia, por lo que las parejas se instalan donde están más alejadas. En un cuadrado plano, los pares más cercanos están separados por 90°; en un tetraedro, cada par está separado por 109,5°.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Dos tipos de ángulo",
              prompt: r`En la mayoría de las formas, todos los ángulos de enlace son iguales. Encuentra la forma (sin pares libres) que tiene **dos ángulos de enlace diferentes** entre enlaces vecinos.`,
              widget: lab({ n: 2, fixL: true, nMin: 2, goal: (st) => (st.n === 5 ? true : { ok: false, msg: "En esta forma, cada par vecino está separado por el mismo ángulo. Sigue buscando." }), solution: { params: { n: 5 } } }),
              explain: r`Cinco dominios forman una **bipirámide trigonal**: tres enlaces alrededor del medio separados 120° (las posiciones **ecuatoriales**) y dos en el eje a 90° de ellos (las posiciones **axiales**). No hay manera de poner cinco puntos en una esfera todos igualmente separados.`,
            },
          ],
          recap: [
            "Los dominios electrónicos (enlaces de cualquier orden y pares solitarios) se extienden lo más posible.",
            "2 → lineal 180°, 3 → trigonal plano 120°, 4 → tetraédrico 109,5°, 5 → bipirámide trigonal, 6 → octaédrico 90°.",
          ],
        },
        {
          id: 'lone',
          title: "Los pares de electrones no enlazantes ocupan espacio",
          summary: "Amoníaco, agua y ángulos exprimidos.",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              title: "Invisible pero voluminoso",
              body: r`Los pares solitarios también cuentan como dominios de electrones, pero no podemos "verlos" en la forma de la molécula: la **forma** lleva el nombre de dónde están los átomos. Un par solitario está sostenido por un solo núcleo, por lo que se extiende más que un par de enlace y aprieta los enlaces un poco más juntos.

Los pares solitarios se dibujan como lóbulos verde azulado discontinuos. Añade un par no enlazante y observa cómo cambia el ángulo entre los enlaces.`,
              widget: lab({ n: 3, l: 0, nMax: 4, lMax: 2, spin: true }),
            },
            {
              type: 'interactive',
              title: "Amoníaco",
              prompt: r`El nitrógeno del amoníaco tiene tres enlaces y un par libre. Configura el modelo.`,
              widget: lab({ center: 'N', ligand: 'H', n: 4, l: 0, nMax: 4, lMax: 2, goal: (st) => (st.n === 3 && st.l === 1 ? true : { ok: false, msg: "El nitrógeno tiene cinco electrones de valencia: tres forman enlaces y dos forman un par solitario." }), solution: { params: { n: 3, l: 1 } } }),
              explain: r`Cuatro dominios todavía apuntan aproximadamente a las esquinas de un tetraedro, pero sólo tres contienen átomos. La forma es una **pirámide trigonal**: nitrógeno en la parte superior, tres hidrógenos debajo, como un trípode achaparrado.`,
            },
            {
              type: 'numeric',
              title: "Un ángulo comprimido",
              prompt: r`En el modelo del amoníaco, ¿cuál es el ángulo H–N–H? (Grado entero más cercano).`,
              widget: lab({ center: 'N', ligand: 'H', n: 3, l: 1, fixN: true, fixL: true, spin: true }),
              unit: '°',
              answer: 107,
              tol: 1,
              wrong: [{ v: 109.5, why: "Esto sería cierto si el par solitario no fuera mayor que un par enlazante. Lea el modelo." }],
              explain: r`Aproximadamente 107°: medido en amoníaco real, 106,8°. El grueso par solitario empuja los tres enlaces N-H 2,5° más cerca que el ángulo tetraédrico perfecto.`,
            },
            {
              type: 'interactive',
              title: "Agua",
              prompt: r`Ahora configura el agua: oxígeno con dos enlaces y dos pares libres. Luego gíralo para ver su forma.`,
              widget: lab({ center: 'O', ligand: 'H', n: 4, l: 0, nMax: 4, lMax: 2, goal: (st) => (st.n === 2 && st.l === 2 ? true : { ok: false, msg: "El oxígeno tiene seis electrones de valencia: dos en los enlaces y cuatro en dos pares libres." }), solution: { params: { n: 2, l: 2 } } }),
              explain: r`Dos pares solitarios se aprietan aún más fuerte: el ángulo H-O-H es de aproximadamente 104,5°. La forma está **doblada**. La curvatura del agua es la razón por la que es polar y eso, a su vez, está detrás de su alto punto de ebullición y su talento para disolver cosas.`,
            },
            {
              type: 'mcq',
              title: "Agua versus dióxido de carbono",
              prompt: r`Tanto $\mathrm{CO_2}$ como $\mathrm{H_2O}$ tienen un átomo central con dos enlaces. ¿Por qué uno está recto y el otro doblado?`,
              choices: [
                { t: "El oxígeno en el agua también tiene dos pares libres; El carbono en CO₂ no tiene ninguno.", ok: true },
                { t: "Los átomos de hidrógeno son más ligeros, por lo que se doblan más fácilmente.", why: "La forma proviene de los dominios de los electrones, no de la masa de los átomos." },
                { t: "Los enlaces dobles son más rígidos que los enlaces simples.", why: "La rigidez no determina el ángulo; el número de dominios lo hace." },
              ],
              explain: r`El oxígeno del agua tiene **cuatro** dominios (disposición tetraédrica, dos de ellos pares solitarios invisibles), por lo que los dos enlaces están separados por aproximadamente 104,5°. El carbono en $\mathrm{CO_2}$ tiene sólo dos dominios, en lados opuestos.`,
            },
            {
              type: 'order',
              title: "Clasifica los ángulos",
              prompt: "Ordene estas moléculas por ángulo de enlace, el más grande primero.",
              items: [r`$\mathrm{CH_4}$ (sin pares solitarios)`, r`$\mathrm{NH_3}$ (un par solitario)`, r`$\mathrm{H_2O}$ (dos pares solitarios)`],
              explain: r`109,5°, 107°, 104,5°. Cada par solitario adicional aprieta un poco más los vínculos.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Dióxido de azufre",
              prompt: r`En $\mathrm{SO_2}$ (dibujado O=S–O con cargas), el azufre tiene dos átomos unidos y un par libre. Establece el modelo y observa su forma.`,
              widget: lab({ center: 'S', ligand: 'O', n: 4, l: 0, nMax: 4, lMax: 2, goal: (st) => (st.n === 2 && st.l === 1 ? true : { ok: false, msg: "Cuente los dominios del azufre: dos enlaces (cualquiera que sea su orden) más un par solitario." }), solution: { params: { n: 2, l: 1 } } }),
              explain: r`Tres dominios en un triángulo con uno de ellos un par solitario: **doblado**, con un ángulo un poco por debajo de 120° (119° en $\mathrm{SO_2}$ real). Mismo nombre que la forma del agua, pero de diferente número de dominios.`,
            },
          ],
          recap: [
            "La forma recibe su nombre de los átomos; los pares solitarios todavía ocupan espacio.",
            "Los pares solitarios comprimen los ángulos de enlace: CH₄ 109,5°, NH₃ 107°, H₂O 104,5°.",
          ],
        },
        {
          id: 'bigger',
          title: "Cinco y seis dominios",
          summary: "Balancines, T y cuadrados",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Dos tipos de asiento",
              body: r`En una bipirámide trigonal las cinco posiciones no son iguales. Una posición **axial** (superior o inferior) tiene tres vecinos a 90°; una posición **ecuatorial** (alrededor del medio) tiene solo dos a 90° y dos más alejadas a 120°.

Un par solitario, al ser voluminoso, ocupa el asiento **ecuatorial** más espacioso. El tetrafluoruro de azufre, $\mathrm{SF_4}$, tiene cuatro enlaces y un par libre, lo que le da esta forma de **balancín**.`,
              widget: lab({ center: 'S', ligand: 'F', n: 4, l: 1, fixN: true, fixL: true, spin: true }),
            },
            {
              type: 'interactive',
              title: "Elige un asiento",
              prompt: r`Aquí hay cinco dominios en torno al fósforo. Toca el átomo cuyo lugar ocuparía un par solitario si se intercambiara un enlace por un par solitario.`,
              widget: { kind: 'mol3d', h: 290, mode: 'pick', ...shape3d({ center: 'P', ligands: ['Cl', 'Cl', 'Cl', 'Cl', 'Cl'] }), goal: (st) => (st.picked.length === 1 && [1, 2, 3].includes(st.picked[0]) ? true : st.picked.length !== 1 ? { ok: false, msg: "Toque solo un átomo." } : { ok: false, msg: "Esa es una posición axial: tiene tres vecinos a 90°. Gira el modelo para encontrar uno más espacioso." }), pick: { answer: [1] } },
              explain: r`Cualquiera de los tres átomos **ecuatoriales**. A partir de ahí, un par solitario tiene sólo dos vecinos a 90°, en lugar de tres desde una posición axial. Menos vecinos cercanos, menos repulsión.`,
            },
            {
              type: 'numeric',
              title: "Vecinos cercanos",
              prompt: r`En una bipirámide trigonal, ¿cuántas de las otras cuatro posiciones están a 90° de una posición **axial**?`,
              answer: 3,
              wrong: [{ v: 2, why: "Ésa es la cuenta para una posición ecuatorial." }, { v: 4, why: "La posición axial opuesta está a 180° de distancia." }],
              explain: r`Tres: todas las posiciones ecuatoriales. La otra posición axial es recta, a 180° de distancia.`,
            },
            {
              type: 'interactive',
              title: "Hacer una T",
              prompt: r`El trifluoruro de cloro, $\mathrm{ClF_3}$, tiene forma de T. Encuentra la combinación de enlaces y pares libres que da una T.`,
              widget: lab({ center: 'Cl', ligand: 'F', n: 4, l: 0, nMin: 2, lMax: 3, goal: (st) => (st.shape === 'T-shaped' ? true : { ok: false, msg: `Ese es ${st.shape || "no es una forma que se ajuste"}. Pensemos en cinco dominios, con dos de los tres asientos ecuatoriales ocupados por parejas solitarias.` }), solution: { params: { n: 3, l: 2 } } }),
              explain: r`Tres enlaces y dos pares libres: cinco dominios, con ambos pares libres ecuatoriales. Lo que queda es un flúor ecuatorial y dos axiales: un T. El cloro tiene siete electrones de valencia, tres en enlaces y cuatro en dos pares libres.`,
            },
            {
              type: 'mcq',
              title: "Un compuesto de gas noble",
              prompt: r`El xenón, un gas "noble", forma $\mathrm{XeF_4}$: cuatro enlaces y dos pares libres. ¿Qué forma?`,
              choices: [
                { t: "plano cuadrado", ok: true },
                { t: "tetraédrico", why: "El tetraédrico tiene cuatro dominios en total. El xenón tiene seis." },
                { t: "balancín", why: "El balancín consta de cuatro enlaces y un par solitario (cinco dominios)." },
              ],
              explain: r`Seis dominios forman un octaedro, y los dos pares solitarios van **opuestos** entre sí (180° de separación, en la medida de lo posible). Los cuatro flúor que quedan forman un cuadrado plano alrededor del xenón.`,
              widget: lab({ center: 'Xe', ligand: 'F', n: 4, l: 2, fixN: true, fixL: true, readout: false, h: 260 }),
            },
            {
              type: 'interactive',
              title: "Directo de nuevo",
              prompt: r`El difluoruro de xenón, $\mathrm{XeF_2}$, es perfectamente recto, aunque el xenón tiene tres pares libres. Muestra cómo.`,
              widget: lab({ center: 'Xe', ligand: 'F', n: 4, l: 0, nMin: 2, lMax: 3, goal: (st) => (st.n === 2 && st.l === 3 ? true : { ok: false, msg: "El xenón tiene aquí dos enlaces. ¿Cuántos pares libres hacen que la molécula sea recta?" }), solution: { params: { n: 2, l: 3 } } }),
              explain: r`Dos enlaces más tres pares libres forman cinco dominios. Los tres pares solitarios ocupan los tres asientos ecuatoriales, dejando los dos flúor en el eje: **lineal**, 180°.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Por qué no plano?",
              prompt: r`$\mathrm{ClF_3}$ tiene tres flúor. ¿Por qué no es un triángulo plano como $\mathrm{BF_3}$?`,
              choices: [
                { t: "El cloro también tiene dos pares libres, lo que forma cinco dominios, no tres.", ok: true },
                { t: "Los átomos de flúor se repelen más que los del cloro.", why: "Los flúor son los mismos; la diferencia son los pares solitarios del átomo central." },
                { t: "El cloro es demasiado pequeño para un triángulo.", why: "El cloro es más grande que el boro. Se trata del número de dominios electrónicos." },
              ],
              explain: r`El boro en $\mathrm{BF_3}$ tiene tres dominios, por lo que es plano trigonal. El cloro tiene cinco (tres enlaces, dos pares libres), dispuestos como una bipirámide trigonal, por lo que sus tres flúor forman una T. Siempre cuente primero todos los dominios y luego nombre la forma de los átomos.`,
            },
          ],
          recap: [
            "Bipirámide trigonal: los pares solitarios se vuelven ecuatoriales (menos vecinos de 90°).",
            "Balancín (4+1), forma de T (3+2), lineal (2+3); familia octaédrica: pirámide cuadrada (5+1), plana cuadrada (4+2).",
          ],
        },
      ],
    },
    {
      title: "Polaridad",
      summary: "Distribución desigual y cuándo se cancela.",
      lessons: [
        {
          id: 'polar-bonds',
          title: "Enlaces polares",
          summary: "Tira y afloja para la pareja compartida",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Compartir desigual",
              body: r`Los átomos se diferencian en la fuerza con la que tiran de un par compartido: su **electronegatividad**. El flúor atrae con más fuerza (3,98), luego el oxígeno (3,44), el nitrógeno y el cloro (aproximadamente 3,0), el carbono (2,55), el hidrógeno (2,20) y los metales mucho menos.

Cuando los dos átomos de un enlace difieren, el par compartido se encuentra más cerca del átomo más codicioso. Ese extremo se vuelve ligeramente negativo ($\delta^-$), el otro ligeramente positivo ($\delta^+$): un **enlace polar**. Desliza la diferencia y observa cómo se mueven los electrones compartidos.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5, grid: false, axes: false, height: 230,
                params: { d: { min: 0, max: 2.5, step: 0.1, value: 1.2, label: "diferencia", color: 'coral' } },
                under: ({ plot, p, s }) => {
                  const shift = Math.min(2.2, p.d * 1.0);
                  return [s('ellipse', { cx: plot.X(5 + shift), cy: plot.Y(2.5), rx: plot.X(2.6 - shift * 0.35) - plot.X(0), ry: 52 - shift * 6, fill: 'var(--blue)', 'fill-opacity': 0.22, stroke: 'var(--blue)', 'stroke-opacity': 0.5, 'stroke-width': 2 })];
                },
                extra: ({ plot, p, s }) => [
                  s('circle', { cx: plot.X(3.5), cy: plot.Y(2.5), r: 24, fill: 'var(--card)', stroke: 'var(--ink-3)', 'stroke-width': 3 }),
                  s('circle', { cx: plot.X(6.5), cy: plot.Y(2.5), r: 24, fill: 'var(--coral-soft)', stroke: 'var(--coral)', 'stroke-width': 3 }),
                  s('text', { x: plot.X(3.5), y: plot.Y(2.5) + 6, 'text-anchor': 'middle', class: 'lbl', style: FS(17), text: 'A' }),
                  s('text', { x: plot.X(6.5), y: plot.Y(2.5) + 6, 'text-anchor': 'middle', class: 'lbl', style: FS(17), text: 'B' }),
                  s('text', { x: plot.X(3.5), y: plot.Y(4.3), 'text-anchor': 'middle', class: 'lbl', style: `opacity:${Math.min(1, p.d / 0.5)};${FS(18)}`, text: p.d >= 1.8 ? '+' : 'δ+' }),
                  s('text', { x: plot.X(6.5), y: plot.Y(4.3), 'text-anchor': 'middle', class: 'lbl', style: `opacity:${Math.min(1, p.d / 0.5)};${FS(18)}`, text: p.d >= 1.8 ? '−' : 'δ−' }),
                ],
                readout: (p) => `diferencia de electronegatividad ${fix(p.d, 1)} · ${p.d < 0.4 ? "**no polar** covalente: compartido casi por igual" : p.d < 1.8 ? "**polar** covalente: compartido de manera desigual" : "mayormente **iónico**: el par casi se ha movido"}`,
              },
              after: r`Estos límites (0,4 y aproximadamente 1,8) son reglas generales: unir tonos suavemente desde el intercambio equitativo hasta la transferencia completa.`,
            },
            {
              type: 'mcq',
              title: "Más polar",
              prompt: "¿Qué enlace es el más polar?",
              choices: [
                { t: 'H–F', ok: true },
                { t: "H-Cl", why: "El cloro (3,16) es menos electronegativo que el flúor (3,98)." },
                { t: 'H–Br', why: "El bromo (2,96) extrae menos que el flúor o el cloro." },
                { t: 'H–I', why: "El yodo (2,66) es apenas más electronegativo que el hidrógeno (2,20)." },
              ],
              explain: r`H–F: la diferencia es $3.98 - 2.20 = 1.78$, la mayor de las cuatro. La electronegatividad disminuye al descender por la columna de halógeno, por lo que los enlaces se vuelven menos polares de F a I.`,
            },
            {
              type: 'numeric',
              title: "El enlace O-H",
              prompt: r`La electronegatividad del oxígeno es 3,44 y la del hidrógeno 2,20. ¿Cuál es la diferencia?`,
              answer: 1.24,
              tol: 0.005,
              explain: r`$3.44 - 2.20 = 1.24$: un enlace fuertemente polar, con el extremo oxígeno negativo. Cada enlace O-H en agua, alcoholes y azúcares lleva esta carga dividida.`,
            },
            {
              type: 'explain',
              title: "Dipolos de enlace como flechas",
              body: r`Un enlace polar es un pequeño **dipolo**: un par de cargas separadas. Los químicos lo dibujan como una flecha a lo largo del enlace que apunta hacia el extremo negativo y su longitud muestra cuán polar es el enlace. En el caso del cloruro de hidrógeno, la flecha apunta al cloro.`,
              widget: { kind: 'mol3d', h: 220, atoms: [['H', -0.65, 0, 0], ['Cl', 0.65, 0, 0]], bonds: [[0, 1, 1]], dipoles: true, turn: [0, 0], scale: 110, readout: false },
            },
            {
              type: 'mcq',
              title: "Carbono e hidrógeno",
              prompt: r`¿Es polar el enlace C-H? (C 2,55, H 2,20)`,
              choices: [
                { t: "Apenas: la diferencia es sólo 0,35", ok: true },
                { t: "Fuertemente: el carbono es mucho más electronegativo", why: "Una diferencia de 0,35 es pequeña: menos que la regla general de 0,4." },
                { t: "es iónico", why: "El carbono y el hidrógeno comparten electrones casi por igual." },
              ],
              explain: r`$2.55 - 2.20 = 0.35$, reparto casi equitativo. Por eso los hidrocarburos como el aceite, la cera y la gasolina no son polares y no se mezclan con el agua.`,
            },
            {
              type: 'order',
              kicker: "Reto",
              title: "De menos a más polar",
              prompt: "Ordene estos enlaces de menor a mayor polaridad. (Electronegatividades: H 2,20, C 2,55, N 3,04, O 3,44, F 3,98.)",
              items: ['C–H', 'N–H', 'O–H', 'F–H'],
              explain: r`Diferencias 0,35, 0,84, 1,24, 1,78. Avanzando a lo largo de la segunda fila, los átomos atraen con más fuerza a los electrones, por lo que los enlaces con el hidrógeno se vuelven cada vez más polares.`,
            },
          ],
          recap: [
            "Electronegatividad: con qué fuerza un átomo atrae un par compartido (F > O > N ≈ Cl > C > H).",
            "Mayor diferencia → más enlace polar; muy grande → iónico.",
            "Las flechas del dipolo de enlace apuntan al extremo negativo.",
          ],
        },
        {
          id: 'polar-molecules',
          title: "¿Polar o no polar?",
          summary: "Cuando los dipolos de enlace se cancelan",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Agregando flechas",
              body: r`La polaridad general de una molécula es la **suma** de sus dipolos de enlace, agregados como flechas. En el dióxido de carbono, cada enlace C=O es polar, pero las dos flechas apuntan en direcciones opuestas y se cancelan exactamente: $\mathrm{CO_2}$ no es polar. Gíralo para comprobarlo.`,
              widget: lab({ center: 'C', ligand: 'O', n: 2, fixN: true, fixL: true, dipoles: true, vsepr: { center: 'C', ligand: 'O', order: 2 }, spin: true }),
              after: r`La flecha violeta, cuando la hay, es el dipolo neto de la molécula.`,
            },
            {
              type: 'explain',
              title: "El agua no cancela",
              body: r`Los dos dipolos O – H del agua apuntan hacia el oxígeno. Debido a que la molécula está doblada, no se cancelan: se suman a un dipolo neto que apunta desde los hidrógenos al oxígeno. El agua es fuertemente **polar**.`,
              widget: lab({ center: 'O', ligand: 'H', n: 2, l: 2, fixN: true, fixL: true, dipoles: true }),
            },
            { /*chemanim:shapes.polar-molecules*/
              type: 'explain',
              kicker: "Explora",
              title: "Encender un campo",
              body: r`Coloque moléculas entre dos placas cargadas. Una molécula polar tiene un extremo positivo y un extremo negativo, por lo que el campo la tuerce; uno no polar no tiene nada que agarrar. Izquierda: agua. Derecha: dióxido de carbono, cuyos dipolos de enlace se cancelan.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5.6, grid: false, axes: false, height: 280,
                animate: { param: 't', speed: 1, max: 9, loop: false },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [], u = (X(1) - X(0));
                  const on = FIELD_SM((p.t - 2) / 1.6);
                  for (const box of [0, 1]) {
                    const x0 = box ? 5.4 : 0.4, x1 = box ? 9.6 : 4.6;
                    out.push(s('text', { x: X((x0 + x1) / 2), y: Y(0.12), 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-2);${FS(13)}`, text: box ? "CO₂ (no polar)" : 'H₂O (polar)' }));
                    // plates: + on top, − below once the field is on
                    out.push(s('rect', { x: X(x0), y: Y(5.05), width: X(x1) - X(x0), height: 18, rx: 5, fill: on > 0.5 ? 'var(--coral)' : 'var(--ink-3)', opacity: 0.35 + 0.65 * on }));
                    out.push(s('rect', { x: X(x0), y: Y(0.55) - 18, width: X(x1) - X(x0), height: 18, rx: 5, fill: on > 0.5 ? 'var(--blue)' : 'var(--ink-3)', opacity: 0.35 + 0.65 * on }));
                    if (on > 0.5) for (let k = 0; k < 4; k++) {
                      const xx = x0 + 0.5 + k * ((x1 - x0 - 1) / 3);
                      out.push(s('text', { x: X(xx), y: Y(5.05) + 14, 'text-anchor': 'middle', class: 'lbl', style: `fill:#fff;${FS(15)}`, text: '+' }));
                      out.push(s('text', { x: X(xx), y: Y(0.55) - 4, 'text-anchor': 'middle', class: 'lbl', style: `fill:#fff;${FS(15)}`, text: '−' }));
                    }
                  }
                  for (const m of FIELD_MOLS) {
                    const jig = 22 * Math.sin(m.w * p.t + m.ph);
                    // water's dipole (from the H side to O) swings towards the + plate; CO2 keeps tumbling at random
                    const ang = m.box ? m.a0 + 25 * p.t * (m.w - 2) + jig : 90 + (m.a0 + jig) * (1 - 0.85 * on);
                    const a = (ang * Math.PI) / 180, cx = X(m.x), cy = Y(m.y);
                    if (m.box) {
                      // O=C=O along the direction a
                      const dx = Math.cos(a) * 0.25 * u, dy = -Math.sin(a) * 0.25 * u;
                      out.push(s('line', { x1: cx - dx, y1: cy - dy, x2: cx + dx, y2: cy + dy, stroke: 'var(--ink)', 'stroke-opacity': 0.6, 'stroke-width': 3 }));
                      out.push(s('circle', { cx: cx - dx, cy: cy - dy, r: 6.5, fill: 'var(--coral)' }));
                      out.push(s('circle', { cx: cx + dx, cy: cy + dy, r: 6.5, fill: 'var(--coral)' }));
                      out.push(s('circle', { cx, cy, r: 6, fill: 'var(--ink-2)' }));
                    } else {
                      // O at the head of the dipole, the two H's behind it, 104.5° apart
                      const ox = cx + Math.cos(a) * 0.1 * u, oy = cy - Math.sin(a) * 0.1 * u;
                      for (const sd of [-1, 1]) {
                        const b = a + Math.PI + sd * 0.912;
                        const hx = ox + Math.cos(b) * 0.3 * u, hy = oy - Math.sin(b) * 0.3 * u;
                        out.push(s('line', { x1: ox, y1: oy, x2: hx, y2: hy, stroke: 'var(--ink)', 'stroke-opacity': 0.6, 'stroke-width': 3 }));
                        out.push(s('circle', { cx: hx, cy: hy, r: 5, fill: 'var(--card)', stroke: 'var(--ink-3)', 'stroke-width': 1.5 }));
                      }
                      out.push(s('circle', { cx: ox, cy: oy, r: 8, fill: 'var(--coral)' }));
                    }
                  }
                  return out;
                },
                readout: (p) => (p.t < 2 ? "Campo apagado: cada molécula apunta en una dirección diferente." : p.t < 3.6 ? "Campo encendido: las placas se cargan…" : "El agua se alinea, O hacia +; El CO₂ sigue cayendo."),
              },
              after: r`Cada molécula de agua dirige su oxígeno (el extremo negativo) hacia la placa positiva, mientras el calor sigue empujándola. $\mathrm{CO_2}$ tiene dos enlaces polares pero ningún dipolo neto, por lo que el campo no tiene nada que girar. Un horno de microondas utiliza exactamente esto: su campo cambia de dirección aproximadamente 2.450 millones de veces por segundo, las moléculas de agua de los alimentos siguen intentando seguirlo y sus empujones calientan los alimentos.`,
            },
            {
              type: 'interactive',
              title: "Enlaces polares, molécula apolar.",
              prompt: r`Cada enlace C-Cl aquí es polar. Encuentra una forma con **al menos tres** cloros cuyos dipolos de enlace se cancelen por completo.`,
              widget: lab({ center: 'C', ligand: 'Cl', n: 3, l: 1, nMin: 2, lMax: 2, dipoles: true, goal: (st) => (st.n + st.l > 6 ? { ok: false, msg: "Demasiados dominios." } : st.n >= 3 && st.dipole < 0.05 ? true : st.n < 3 ? { ok: false, msg: "Utiliza al menos tres cloros." } : { ok: false, msg: "Todavía hay una flecha dipolo violeta: la forma no es lo suficientemente simétrica." }), solution: { params: { n: 4, l: 0 } } }),
              explain: r`Muchos trabajos: plano trigonal (3 + 0), tetraédrico (4 + 0, como $\mathrm{CCl_4}$), plano cuadrado (4 + 2), bipirámide trigonal y octaedro. Lo que comparten es **simetría**: enlaces idénticos dispuestos uniformemente en todas direcciones se cancelan.`,
            },
            {
              type: 'mcq',
              title: "Intercambiar un átomo",
              prompt: r`El tetracloruro de carbono, $\mathrm{CCl_4}$, no es polar. ¿Qué pasa con el cloroformo, $\mathrm{CHCl_3}$, con un cloro reemplazado por hidrógeno?`,
              widget: { kind: 'mol3d', h: 250, ...shape3d({ center: 'C', ligands: ['H', 'Cl', 'Cl', 'Cl'] }), dipoles: true, spin: true },
              choices: [
                { t: "Polar: los enlaces ya no son todos iguales, por eso no se cancelan", ok: true },
                { t: "No polar: sigue siendo tetraédrico", why: "La forma es (casi) la misma, pero el dipolo C-H es mucho más pequeño que los dipolo C-Cl, por lo que ya no se equilibran." },
              ],
              explain: r`Misma forma, diferentes enlaces. Los tres dipolos C-Cl ya no están equilibrados por un cuarto, por lo que hay un dipolo neto apuntando hacia los cloros. El cloroformo es polar.`,
            },
            {
              type: 'interactive',
              title: "Hazlo polar",
              prompt: r`Con exactamente tres átomos unidos, encuentra una forma que **sea** polar.`,
              widget: lab({ center: 'N', ligand: 'F', n: 3, l: 0, fixN: true, lMax: 2, dipoles: true, goal: (st) => (st.dipole > 0.05 ? true : { ok: false, msg: "Todavía simétrico. Intente agregar pares solitarios." }), solution: { params: { l: 1 } } }),
              explain: r`Añade un par libre: tres enlaces más un par libre forman una pirámide trigonal, como $\mathrm{NF_3}$ o amoníaco. Los tres enlaces se inclinan todos de la misma manera, por lo que sus dipolos se suman. (Con dos pares solitarios se obtiene una forma de T, también polar).`,
            },
            {
              type: 'mcq',
              title: "Gemelos espejo",
              prompt: "Estas dos moléculas tienen los mismos átomos y enlaces, pero los cloros están colocados de manera diferente alrededor de un doble enlace rígido C=C. ¿Cuál es polar?",
              widget: view(null, { atoms: [['C', 110, 110], ['C', 190, 110], ['Cl', 60, 45], ['Cl', 240, 45], ['H', 60, 175], ['H', 240, 175], ['C', 410, 110], ['C', 490, 110], ['Cl', 360, 45], ['H', 540, 45], ['H', 360, 175], ['Cl', 540, 175]], bonds: [[0, 1, 2], [0, 2, 1], [1, 3, 1], [0, 4, 1], [1, 5, 1], [6, 7, 2], [6, 8, 1], [7, 9, 1], [6, 10, 1], [7, 11, 1]], lonePairs: false, h: 220, extra: ({ s }) => [s('text', { x: 150, y: 212, 'text-anchor': 'middle', class: 'lbl', style: FS(15), text: "cis (mismo lado)" }), s('text', { x: 450, y: 212, 'text-anchor': 'middle', class: 'lbl', style: FS(15), text: "trans (opuesto)" })] }),
              choices: [
                { t: "el cis", ok: true },
                { t: "la trans", why: "En la molécula trans, los dos dipolos C-Cl apuntan en direcciones opuestas y se cancelan." },
                { t: "ambos", why: "Uno de ellos es lo suficientemente simétrico como para que los dipolos se cancelen." },
              ],
              explain: r`En *cis*-1,2-dicloroeteno ambos cloros están del mismo lado, por lo que sus dipolos se suman; en *trans* apuntan en direcciones opuestas y se cancelan. Misma fórmula, diferente forma, diferentes propiedades: cis hierve a 60 °C, trans a 48 °C.`,
            },
            {
              type: 'multi',
              kicker: "Reto",
              title: "Ordenarlos",
              prompt: "¿Cuáles de estas moléculas son polares?",
              choices: [
                { t: r`$\mathrm{H_2O}$ (doblado)`, ok: true },
                { t: r`$\mathrm{NH_3}$ (piramidal trigonal)`, ok: true },
                { t: r`$\mathrm{SO_2}$ (doblado)`, ok: true },
                { t: r`$\mathrm{CH_2Cl_2}$ (tetraédrico, dos tipos de enlace)`, ok: true },
                { t: r`$\mathrm{CO_2}$ (lineal)`, why: "Dos dipolos iguales en direcciones opuestas se cancelan." },
                { t: r`$\mathrm{BF_3}$ (plano trigonal)`, why: "Tres dipolos iguales a 120° se cancelan." },
                { t: r`$\mathrm{SF_6}$ (octaédrico)`, why: "Se cancelan seis dipolos iguales en pares opuestos." },
              ],
              explain: r`Una molécula es apolar cuando enlaces idénticos están dispuestos simétricamente (lineal, plano trigonal, tetraédrico, octaédrico con átomos totalmente idénticos). Los pares solitarios en el átomo central, o una mezcla de diferentes átomos a su alrededor, suelen dejar un dipolo neto.`,
            },
          ],
          recap: [
            "Polaridad neta = suma de dipolos de enlace como flechas.",
            "Las formas simétricas con enlaces idénticos no son polares (CO₂, BF₃, CCl₄, SF₆).",
            "Los pares libres o sustituyentes mixtos suelen hacer que una molécula sea polar.",
          ],
        },
      ],
    },
    {
      title: "Orbitales",
      summary: "De qué están hechos los enlaces.",
      lessons: [
        {
          id: 'hybrid',
          title: "Orbitales híbridos",
          summary: "Mezclando s y p",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Un enigma sobre el carbono",
              body: r`Los electrones de valencia del carbono viven en un orbital **s** redondo y tres orbitales **p** en forma de mancuerna a 90° entre sí. Sin embargo, los cuatro enlaces del metano son idénticos y están separados por 109,5°. ¿Cómo?

Los orbitales **se mezclan** formando **híbridos**: uno s más tres p forman cuatro híbridos $\mathrm{sp^3}$ idénticos que apuntan a las esquinas de un tetraedro. Cada híbrido está torcido, con un gran lóbulo en un lado que se extiende para superponerse con un compañero. Aquí hay un corte a través de un orbital a medida que cambia la proporción s:`,
              widget: {
                kind: 'graph', xmin: -2.6, xmax: 2.9, ymin: -2, ymax: 2, grid: false, axes: false, height: 260, equal: true,
                params: { k: { min: 0, max: 4, step: 1, value: 1, label: "orbitales", format: (v) => MIXNAME[v] } },
                extra: ({ plot, p, s }) => {
                  const [pos, neg] = hybridPaths(plot, MIX[p.k]);
                  const out = [];
                  if (pos.length > 1) out.push(s('path', { d: 'M' + pos.join('L') + 'Z', fill: 'var(--blue)', 'fill-opacity': 0.28, stroke: 'var(--blue)', 'stroke-width': 3 }));
                  if (neg.length > 1) out.push(s('path', { d: 'M' + neg.join('L') + 'Z', fill: 'var(--coral)', 'fill-opacity': 0.28, stroke: 'var(--coral)', 'stroke-width': 3 }));
                  out.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 5, fill: 'var(--ink)' }));
                  return out;
                },
                readout: (p) => `**${MIXNAME[p.k]}** · Carácter ${Math.round(MIX[p.k] * 100)}% s · los dos colores son los dos signos de la onda`,
              },
            },
            {
              type: 'mcq',
              title: "Contar los dominios",
              prompt: "¿Cómo saber qué híbrido utiliza un átomo?",
              choices: [
                { t: "Cuenta sus dominios electrónicos: 4 → sp³, 3 → sp², 2 → sp", ok: true },
                { t: "Cuenta sólo sus átomos unidos.", why: "Los pares solitarios también necesitan orbitales híbridos: el N del amoníaco tiene tres átomos pero cuatro dominios (sp³)." },
                { t: "Siempre es sp³ para el carbono.", why: "El carbono en eteno (tres dominios) es sp² y en etino (dos) es sp." },
              ],
              explain: r`Un híbrido por dominio: cuatro dominios necesitan cuatro híbridos (uno s + tres p = $\mathrm{sp^3}$); tres necesitan tres ($\mathrm{sp^2}$, dejando un orbital p sin mezclar); dos necesitan dos (sp, dejando dos orbitales p).`,
            },
            {
              type: 'numeric',
              title: "¿Cuánto cuesta?",
              prompt: r`Un híbrido $\mathrm{sp^2}$ está formado por un orbital s y dos orbitales p. ¿Qué porcentaje de él es carácter? (Un decimal.)`,
              unit: '%',
              answer: 33.3,
              tol: 0.06,
              wrong: [{ v: 50, why: "Eso es sp (uno s, uno p)." }, { v: 25, why: "Eso es sp³ (una s, tres p)." }],
              explain: r`Una parte en tres partes en total: $\tfrac13 \approx 33.3\%$. Un carácter más s acerca los electrones al núcleo, por lo que los carbonos sp son ligeramente más electronegativos que los $\mathrm{sp^3}$.`,
            },
            {
              type: 'mcq',
              title: "Nitrógeno de amoníaco",
              prompt: r`¿Qué hibridación tiene el nitrógeno en $\mathrm{NH_3}$?`,
              choices: [
                { t: r`$\mathrm{sp^3}$`, ok: true },
                { t: r`$\mathrm{sp^2}$`, why: "Tres átomos unidos, pero el par solitario es un cuarto dominio." },
                { t: 'sp', why: "El nitrógeno aquí tiene cuatro dominios." },
              ],
              explain: r`Cuatro dominios (tres enlaces N-H y un par solitario) significan cuatro híbridos $\mathrm{sp^3}$, uno de ellos con el par solitario. Por eso los ángulos son casi tetraédricos.`,
            },
            {
              type: 'interactive',
              title: "Color por híbrido",
              prompt: r`Toca cada átomo de carbono para darle un color. Asigna el mismo color a los carbonos con la misma hibridación y colores distintos a los demás.`,
              widget: pick({ smiles: 'CC#CC=C', colors: 3, h: 240, bond: 80, splitMsg: "Dos carbonos con el mismo número de dominios tienen colores diferentes.", mergeMsg: "Dos tipos diferentes de carbono comparten un color. Cuente los dominios de cada carbono." , answer: [[0], [1, 2], [3, 4]] }),
              explain: r`El carbono $\mathrm{CH_3}$ tiene cuatro enlaces simples: $\mathrm{sp^3}$. Los dos carbonos del triple enlace tienen cada uno dos dominios: sp. Los dos carbonos del doble enlace tienen tres cada uno: $\mathrm{sp^2}$.`,
            },
            {
              type: 'explain',
              title: "Orbitales p sobrantes",
              body: r`A un carbono $\mathrm{sp^2}$ le sobra un orbital p, situado en ángulo recto con sus tres híbridos. En el eteno, los orbitales p sobrantes de los dos carbonos se encuentran uno al lado del otro y se superponen por encima y por debajo de la molécula: el segundo enlace del C=C. Por eso el eteno es completamente plano.`,
              widget: { kind: 'mol3d', h: 240, atoms: [['C', -0.67, 0, 0], ['C', 0.67, 0, 0], ['H', -1.25, 0.93, 0], ['H', -1.25, -0.93, 0], ['H', 1.25, 0.93, 0], ['H', 1.25, -0.93, 0]], bonds: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]], turn: [-25, 35], spin: true, readout: false, h: 270, scale: 88 },
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Acetona",
              prompt: r`La acetona (quitaesmalte) es $\mathrm{(CH_3)_2C{=}O}$. ¿Cuántos de sus tres carbonos son $\mathrm{sp^3}$?`,
              answer: 2,
              wrong: [{ v: 3, why: "El carbono medio tiene un doble enlace con el oxígeno: tres dominios." }, { v: 1, why: "Ambos carbonos metilo ($\\mathrm{CH_3}$) tienen cuatro enlaces simples." }],
              explain: r`Los dos carbonos $\mathrm{CH_3}$ son $\mathrm{sp^3}$; el carbono central, con tres dominios (dos C–C y uno C=O), es $\mathrm{sp^2}$, por lo que el extremo C=O de la acetona es plano.`,
            },
          ],
          recap: [
            "Híbridos: uno por dominio electrónico (4 → sp³, 3 → sp², 2 → sp).",
            "Los orbitales p sobrantes forman enlaces π.",
          ],
        },
        {
          id: 'sigma-pi',
          title: "Enlaces sigma y pi",
          summary: "De frente y lado a lado",
          icon: 'link',
          steps: [
            {
              type: 'explain',
              title: "Dos formas de superponerse",
              body: r`Un enlace **σ (sigma)** se forma cuando los orbitales se superponen **de frente**, a lo largo de la línea entre los dos núcleos. Cada enlace simple es un enlace σ.

Un enlace **π (pi)** se forma cuando dos orbitales p paralelos se superponen **uno al lado del otro**, por encima y por debajo de esa línea. Un doble enlace es un σ más un π; un triple enlace es un σ más dos π.`,
            },
            {
              type: 'numeric',
              title: "Cuenta σ en eteno",
              prompt: r`¿Cuántos enlaces σ hay en el eteno, $\mathrm{H_2C{=}CH_2}$?`,
              unit: "enlaces σ",
              answer: 5,
              wrong: [{ v: 6, why: "El doble enlace contiene sólo un enlace σ; su segundo enlace es π." }, { v: 4, why: "No olvides la parte σ del doble enlace C=C." }],
              explain: r`Cuatro enlaces C–H más la parte σ de C=C: cinco enlaces σ y un enlace π.`,
            },
            {
              type: 'numeric',
              title: "Cuenta π en HCN",
              prompt: r`¿Cuántos enlaces π hay en el cianuro de hidrógeno, H – C≡N?`,
              unit: "enlaces π",
              answer: 2,
              wrong: [{ v: 3, why: "Uno de los tres del triple enlace es un enlace σ." }],
              explain: r`Un triple enlace es un σ + dos π, los dos enlaces π en ángulo recto entre sí. El enlace C-H es únicamente σ.`,
            },
            {
              type: 'interactive',
              title: "Torcer un doble enlace",
              prompt: r`El enlace π necesita que los dos orbitales p permanezcan paralelos. Gira un extremo del eteno hasta que el enlace π se rompa por completo.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5, grid: false, axes: false, height: 250,
                params: { a: { min: 0, max: 90, step: 5, value: 0, label: "giro", format: (v) => `${v}°` } },
                extra: ({ plot, p, s }) => {
                  const c = Math.cos((p.a * Math.PI) / 180), out = [];
                  const lobe = (x, k, sign) => s('ellipse', { cx: plot.X(x), cy: plot.Y(2.5) - sign * 42 * k, rx: 22 + 12 * (1 - k), ry: 40 * k + 14 * (1 - k), fill: sign > 0 ? 'var(--blue)' : 'var(--coral)', 'fill-opacity': 0.25, stroke: sign > 0 ? 'var(--blue)' : 'var(--coral)', 'stroke-width': 2.5 });
                  out.push(s('line', { x1: plot.X(3.6), x2: plot.X(6.4), y1: plot.Y(2.5), y2: plot.Y(2.5), stroke: 'var(--ink-2)', 'stroke-width': 8, 'stroke-linecap': 'round' }));
                  out.push(lobe(3.6, 1, 1), lobe(3.6, 1, -1), lobe(6.4, Math.abs(c), 1), lobe(6.4, Math.abs(c), -1));
                  if (c > 0.05) out.push(s('rect', { x: plot.X(3.9), y: plot.Y(2.5) - 92, width: plot.X(6.1) - plot.X(3.9), height: 20, rx: 10, fill: 'var(--violet)', 'fill-opacity': 0.35 * c }), s('rect', { x: plot.X(3.9), y: plot.Y(2.5) + 72, width: plot.X(6.1) - plot.X(3.9), height: 20, rx: 10, fill: 'var(--violet)', 'fill-opacity': 0.35 * c }));
                  out.push(s('circle', { cx: plot.X(3.6), cy: plot.Y(2.5), r: 17, fill: 'var(--ink)' }), s('circle', { cx: plot.X(6.4), cy: plot.Y(2.5), r: 17, fill: 'var(--ink)' }));
                  return out;
                },
                readout: (p) => `superposición de lado a lado: **${fix(100 * Math.cos((p.a * Math.PI) / 180), 0)}%**${p.a === 90 ? " · el enlace π se rompe" : ''}`,
                goal: (p) => (p.a === 90 ? true : { ok: false, msg: "Todavía hay cierta superposición. Sigue girando." }),
                solution: { a: 90 },
              },
              explain: r`A 90°, los orbitales p forman ángulos rectos y no se superponen en absoluto: el enlace π desaparece. Eso cuesta alrededor de 270 kJ/mol, mucho más que el suministro de calor diario, por lo que los dobles enlaces no se tuercen. Esta es la razón por la que los isómeros *cis* y *trans* no se convierten entre sí.`,
            },
            {
              type: 'mcq',
              title: "¿Libre para girar?",
              prompt: "Los dos extremos del etano (enlace simple C-C) giran libremente, pero los del eteno (C=C) no. ¿Por qué?",
              choices: [
                { t: "Un enlace σ se superpone igual sin importar cómo gire; un enlace π necesita los orbitales p paralelos", ok: true },
                { t: "Los dobles enlaces son el doble de largos.", why: "Los dobles enlaces son más cortos, no más largos." },
                { t: "Los átomos de hidrógeno bloquean el doble enlace.", why: "Es la superposición π, no los hidrógenos, la que resiste la torsión." },
              ],
              explain: r`Un enlace σ es simétrico alrededor del eje del enlace, como un eje, por lo que girar no cambia la superposición. Un enlace π es como dos tablas planas pegadas una al lado de la otra: gira una y se separan.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Enlaces σ del vinagre",
              prompt: r`Cuenta los enlaces σ en el ácido acético, $\mathrm{CH_3{-}C({=}O){-}O{-}H}$.`,
              unit: "enlaces σ",
              answer: 7,
              wrong: [{ v: 8, why: "El doble enlace C=O aporta sólo un enlace σ." }, { v: 6, why: "Cuenta: tres C – H, C – C, C = O (parte σ), C – O y O – H." }],
              explain: r`Tres C–H, un C–C, la parte σ de C=O, un C–O y un O–H: 7 enlaces σ, más 1 enlace π.`,
            },
          ],
          recap: [
            "σ: superposición frontal (cada enlace); π: superposición p de lado a lado.",
            "Doble = σ + π, triple = σ + 2π.",
            "Los enlaces π detienen la rotación: la razón por la que existen los isómeros cis/trans.",
          ],
        },
        {
          id: 'mo',
          title: "Orbitales moleculares",
          summary: "¿Por qué el oxígeno es magnético?",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Orbitales que pertenecen a toda la molécula.",
              body: r`Cuando dos átomos se unen, sus orbitales atómicos se combinan en **orbitales moleculares** repartidos por ambos. Dos ondas pueden sumarse en paso (un orbital **enlazante**, de menor energía, electrones entre los núcleos) o fuera de paso (un orbital **antienlazante**, marcado *, de mayor energía, electrones empujados hacia afuera).

Los electrones llenan primero los orbitales más bajos, dos por orbital. El **orden de enlace** es
$$\text{orden de enlace} = \frac{\text{electrones enlazantes} - \text{electrones antienlazantes}}{2}$$
Para $\mathrm{H_2}$: dos electrones en σ1s y ninguno en σ*1s, orden de enlace 1.`,
            },
            { /*chemanim:shapes.mo*/
              type: 'explain',
              kicker: "Explora",
              title: "Olas al paso, olas fuera del paso",
              body: r`Un electrón en un átomo se comporta como una onda, con su punto máximo en su núcleo. Si se juntan dos átomos de hidrógeno, sus ondas 1s se superponen. Se pueden combinar de dos formas: **sumando** o **restando**. El área sombreada muestra dónde es probable que estén los electrones (la onda al cuadrado).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 6.6, grid: false, axes: false, height: 340,
                animate: { param: 't', speed: 0.8, max: 5, loop: false },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [];
                  const d = moSep(p.t), xa = -d / 2, xb = d / 2, XX = (x) => 5 + x;
                  const wA = (x) => Math.exp(-Math.abs(x - xa)), wB = (x) => Math.exp(-Math.abs(x - xb));
                  const panel = (y0, sign, col, name) => {
                    const f = (x) => wA(x) + sign * wB(x);
                    let dens = `M${X(XX(-4.6)).toFixed(1)} ${Y(y0).toFixed(1)}`, line = '', fa = '', fb = '';
                    for (let x = -4.6; x <= 4.61; x += 0.04) {
                      const px = X(XX(x)).toFixed(1);
                      dens += `L${px} ${Y(y0 + 0.62 * f(x) ** 2).toFixed(1)}`;
                      line += `${line ? 'L' : 'M'}${px} ${Y(y0 + 1.25 * f(x)).toFixed(1)}`;
                      fa += `${fa ? 'L' : 'M'}${px} ${Y(y0 + 1.25 * wA(x)).toFixed(1)}`;
                      fb += `${fb ? 'L' : 'M'}${px} ${Y(y0 + 1.25 * sign * wB(x)).toFixed(1)}`;
                    }
                    dens += `L${X(XX(4.6)).toFixed(1)} ${Y(y0).toFixed(1)}Z`;
                    out.push(s('path', { d: dens, fill: col, stroke: 'none', opacity: 0.22 }));
                    out.push(s('line', { x1: X(0.4), x2: X(9.6), y1: Y(y0), y2: Y(y0), stroke: 'var(--axis)', 'stroke-width': 1.2 }));
                    out.push(s('path', { d: fa, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }));
                    out.push(s('path', { d: fb, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }));
                    out.push(s('path', { d: line, fill: 'none', stroke: col, 'stroke-width': 3 }));
                    for (const xn of [xa, xb]) out.push(s('circle', { cx: X(XX(xn)), cy: Y(y0), r: 5, fill: 'var(--ink)' }));
                    out.push(s('text', { x: X(0.4), y: Y(y0 + 1.55), class: 'lbl', style: `fill:${col};${FS(13)}`, text: name }));
                  };
                  panel(4.1, 1, 'var(--blue)', "añadido: enlace σ");
                  panel(1.45, -1, 'var(--coral)', "restado: antienlazante σ*");
                  if (p.t > 3.2) {
                    // the node of the antibonding orbital
                    out.push(s('line', { x1: X(5), x2: X(5), y1: Y(0.3), y2: Y(2.6), stroke: 'var(--coral)', 'stroke-width': 1.5, 'stroke-dasharray': '3 4' }));
                    out.push(s('text', { x: X(5.15), y: Y(0.2), class: 'lbl', style: `fill:var(--coral);${FS(12)}`, text: "nodo" }));
                  }
                  return out;
                },
                readout: (p) => (p.t < 1.2 ? "Muy separados: las dos olas apenas se tocan." : p.t < 3.2 ? "Superpuestas: las ondas comienzan a sumarse (arriba) o anularse (abajo)." : "Unido: la densidad se acumula entre los núcleos o desaparece allí."),
              },
              after: r`En el orbital {blue:bonding}, las dos ondas se refuerzan entre sí entre los núcleos, por lo que los electrones pasan tiempo donde **ambos** núcleos tiran de ellos: ese pegamento reduce la energía. En el orbital {coral:antibonding} las ondas se cancelan exactamente a la mitad, dejando un **nodo** sin ninguna densidad electrónica; sus electrones se sientan en el exterior y separan los átomos. Un electrón en σ* deshace aproximadamente a uno en σ, razón por la cual contarlos da el orden de los enlaces.`,
            },
            {
              type: 'numeric',
              title: "Sin molécula de helio",
              prompt: r`Dos átomos de helio aportan cuatro electrones: dos van a σ1s y dos a σ*1s. ¿Cuál es el orden de enlace de $\mathrm{He_2}$?`,
              answer: 0,
              wrong: [{ v: 2, why: "Resta los electrones antienlazantes: (2 − 2) ÷ 2." }, { v: 1, why: "Los dos electrones antienlazantes anulan a los dos electrones enlazantes." }],
              explain: r`$(2 - 2) \div 2 = 0$: sin enlace, por lo que el helio es un gas de átomos individuales. Las estructuras de Lewis no pueden explicar esto fácilmente; los orbitales pueden.`,
            },
            {
              type: 'explain',
              title: "La segunda fila",
              body: r`Para los pares de átomos de la segunda fila, los orbitales de valencia son 2s y 2p, lo que da la escalera siguiente (enlace azul, antienlazamiento coral). En pares degenerados (π y π*), los electrones van uno por orbital antes de emparejarse (regla de Hund). Hasta $\mathrm{N_2}$ el par π2p se encuentra por debajo de σ2p; de $\mathrm{O_2}$ en los intercambios de órdenes.`,
              widget: moFigure({ mol: 2 }),
            },
            {
              type: 'numeric',
              title: "Orden de enlace de O₂",
              prompt: r`Aquí está el diagrama de $\mathrm{O_2}$, con sus 12 electrones de valencia. ¿Cuál es su orden de enlace?`,
              widget: moFigure({ mol: 3 }),
              answer: 2,
              wrong: [{ v: 3, why: "Cuenta los dos electrones en π*2p como antienlazantes." }],
              explain: r`Enlace: 2 (σ2s) + 2 (σ2p) + 4 (π2p) = 8; antienlazante: 2 (σ*2s) + 2 (π*2p) = 4. $(8 - 4) \div 2 = 2$, un doble enlace que coincide con la estructura de Lewis O=O.`,
            },
            {
              type: 'mcq',
              title: "Oxígeno líquido en un imán.",
              prompt: "Vierta oxígeno líquido entre los polos de un imán fuerte y quedará suspendido allí, mientras que el nitrógeno líquido fluye directamente a través de él. ¿Por qué?",
              choices: [
                { t: "O₂ tiene dos electrones desapareados en sus orbitales π*; N₂ no tiene ninguno", ok: true },
                { t: "Los átomos de oxígeno contienen hierro.", why: "No hay hierro involucrado: son los electrones de la propia molécula de O₂." },
                { t: "El oxígeno es más denso que el nitrógeno.", why: "La densidad no hace que algo se adhiera a un imán." },
              ],
              explain: r`La regla de Hund coloca los dos últimos electrones de O₂ en orbitales π* **separados**, no apareados. Los electrones desapareados actúan como pequeños imanes, por lo que el oxígeno es **paramagnético**. La estructura de Lewis O=O, con cada electrón pareado, se equivoca: uno de los triunfos de la teoría de los orbitales moleculares.`,
            },
            {
              type: 'numeric',
              title: "El triple enlace",
              prompt: r`Aquí está $\mathrm{N_2}$, con 10 electrones de valencia. ¿Cuál es su orden de enlace?`,
              widget: moFigure({ mol: 2 }),
              answer: 3,
              wrong: [{ v: 2, why: "Comprueba qué orbitales contienen los 10 electrones de valencia del nitrógeno: ninguno está en π*." }],
              explain: r`Enlace 8 (σ2s, π2p ×4, σ2p), antienlazante 2 (σ*2s): $(8 - 2) \div 2 = 3$, el famoso triple enlace N≡N.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Dos y medio",
              prompt: r`Los órdenes de enlace no tienen por qué ser números enteros. Encuentra una molécula o ion con orden de enlace exactamente 2,5.`,
              widget: moFigure({ withCharge: true, mol: 3, goal: (p) => { const n = MOLS[p.m][1] - (p.q || 0); return moInfo(n, p.m <= 2).order === 2.5 ? true : { ok: false, msg: "Aún no 2,5. Intente quitar o agregar un electrón de una molécula con orden de enlace 2 o 3." }; }, solution: { m: 3, q: 1 } }),
              explain: r`$\mathrm{O_2^+}$ (quita un electrón π* de $\mathrm{O_2}$), $\mathrm{N_2^+}$ (quita un electrón de enlace de $\mathrm{N_2}$) y $\mathrm{N_2^-}$ (añade uno a π*) todos tienen orden de enlace 2,5. Sacar un electrón de un orbital antienlazante hace que el enlace sea **más fuerte**: $\mathrm{O_2^+}$ tiene un enlace más corto que $\mathrm{O_2}$.`,
            },
          ],
          recap: [
            "Los orbitales enlazantes reducen la energía; antienlazante (*) elevarlo.",
            "Orden de enlace = (electrones enlazantes - antienlazantes) ÷ 2.",
            "El O₂ tiene dos electrones π* desapareados: es paramagnético.",
          ],
        },
      ],
    },
  ],
};
