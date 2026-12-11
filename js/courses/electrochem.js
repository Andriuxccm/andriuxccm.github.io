import { fix } from '../lib/svg.js';
import { r, FS } from './_chem.js';

// standard reduction potentials (V) for M^n+ + n e- → M
const METALS = [
  ['Mg', -2.37, 2, '#9aa3ad'],
  ['Zn', -0.76, 2, '#8c9aa6'],
  ['Fe', -0.44, 2, '#6b6f73'],
  ['Pb', -0.13, 2, '#5d6470'],
  ['Cu', 0.34, 2, '#c8743f'],
  ['Ag', 0.8, 1, '#c9ccd1'],
];
const ion = (i) => `${METALS[i][0]}${METALS[i][2] === 1 ? '⁺' : '²⁺'}`;
const F = 96485;

// ---------- a galvanic cell: two beakers, a salt bridge, a voltmeter ----------
function cell({ a0 = 1, c0 = 1, fixed = false, conc = false, goal, solution, readout } = {}) {
  const params = {
    a: { min: 0, max: 5, step: 1, value: a0, label: "metal izquierdo", format: (v) => METALS[v][0], slider: !fixed },
    c: { min: 0, max: 5, step: 1, value: c0, label: "metal derecho", color: 'coral', format: (v) => METALS[v][0], slider: !fixed },
  };
  if (conc) {
    params.la = { min: -3, max: 0, step: 0.1, value: 0, label: "iones izquierdos", color: 'teal', format: (v) => `${fix(10 ** v, 3)} M` };
    params.lc = { min: -3, max: 0, step: 0.1, value: 0, label: "iones derechos", color: 'teal', format: (v) => `${fix(10 ** v, 3)} M` };
  }
  const volts = (p) => {
    const E0 = METALS[p.c][1] - METALS[p.a][1];
    if (!conc) return E0;
    const n = 2; // both ions in the concentration examples are 2+
    return E0 - (0.0592 / n) * ((p.la ?? 0) - (p.lc ?? 0));
  };
  return {
    kind: 'graph', xmin: 0, xmax: 10, ymin: -0.8, ymax: 6, grid: false, axes: false, height: 330,
    params, stackSliders: conc,
    animate: { param: 't', speed: 1, max: 600, autoplay: true, controls: false },
    extra: ({ plot, p, s }) => {
      const V = volts(p), out = [];
      const beaker = (x0, metal, label) => {
        const L = plot.X(x0), R = plot.X(x0 + 3), T = plot.Y(3.2), B = plot.Y(0.3);
        out.push(s('rect', { x: L, y: plot.Y(2.4), width: R - L, height: B - plot.Y(2.4), fill: 'var(--blue)', 'fill-opacity': 0.12 }));
        out.push(s('path', { d: `M${L} ${T}V${B}H${R}V${T}`, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3 }));
        out.push(s('rect', { x: plot.X(x0 + 1.2), y: plot.Y(4.4), width: plot.X(0.6) - plot.X(0), height: plot.Y(0.9) - plot.Y(4.4), rx: 3, style: `fill:${METALS[metal][3]}`, stroke: 'var(--ink-2)', 'stroke-width': 1.5 }));
        out.push(s('text', { x: plot.X(x0 + 1.5), y: plot.Y(-0.4), 'text-anchor': 'middle', class: 'lbl', style: FS(14), text: label }));
      };
      beaker(0.5, p.a, `${METALS[p.a][0]} en ${ion(p.a)}`);
      beaker(6.5, p.c, `${METALS[p.c][0]} en ${ion(p.c)}`);
      // salt bridge
      out.push(s('path', { d: `M${plot.X(2.9)} ${plot.Y(1.6)}V${plot.Y(3.7)}H${plot.X(7.1)}V${plot.Y(1.6)}`, fill: 'none', stroke: 'var(--teal)', 'stroke-opacity': 0.45, 'stroke-width': 14, 'stroke-linejoin': 'round' }));
      out.push(s('text', { x: plot.X(5), y: plot.Y(3.7) + 28, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--teal);${FS(12)}`, text: "puente de sal" }));
      // wire and meter
      const wy = plot.Y(5.4);
      out.push(s('path', { d: `M${plot.X(2)} ${plot.Y(4.4)}V${wy}H${plot.X(8)}V${plot.Y(4.4)}`, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2.5 }));
      // electrons drift from the metal that is oxidised (lower potential) to the other
      if (Math.abs(V) > 0.005) {
        const pathPts = [[plot.X(2), plot.Y(4.4)], [plot.X(2), wy], [plot.X(8), wy], [plot.X(8), plot.Y(4.4)]];
        const lens = [wy - plot.Y(4.4), plot.X(8) - plot.X(2), plot.Y(4.4) - wy].map(Math.abs), tot = lens.reduce((a, b) => a + b, 0);
        for (let k = 0; k < 9; k++) {
          let d = ((((p.t * 60 * Math.min(1, Math.abs(V)) + (k * tot) / 9) % tot) + tot) % tot);
          if (V < 0) d = tot - d;
          let seg = 0;
          while (seg < 2 && d > lens[seg]) { d -= lens[seg]; seg++; }
          const [x1, y1] = pathPts[seg], [x2, y2] = pathPts[seg + 1], f = d / lens[seg];
          out.push(s('circle', { cx: x1 + (x2 - x1) * f, cy: y1 + (y2 - y1) * f, r: 5, fill: 'var(--blue)' }));
        }
      }
      out.push(s('rect', { x: plot.X(4.1), y: wy - 22, width: plot.X(1.8) - plot.X(0), height: 44, rx: 10, fill: 'var(--card)', stroke: 'var(--ink)', 'stroke-width': 2.5 }));
      out.push(s('text', { x: plot.X(5), y: wy + 7, 'text-anchor': 'middle', class: 'lbl', style: FS(17), text: `${V < 0 ? '−' : ''}${fix(Math.abs(V), 2)} V` }));
      return out;
    },
    readout: readout || ((p) => {
      const V = volts(p);
      if (p.a === p.c && !conc) return "Mismo metal en ambos lados: sin voltaje.";
      const neg = V < 0 ? p.c : p.a, pos = V < 0 ? p.a : p.c;
      return `${METALS[neg][0]} se oxida (-), ${ion(pos)} se reduce (+) · voltaje de la celda **${fix(Math.abs(V), 2)} V**`;
    }),
    goal, solution,
  };
}

// ---------- balancing a half-equation: MnO4- + x H+ + y e- → Mn2+ + z H2O ----------
function permanganate() {
  return {
    kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 4, grid: false, axes: false, height: 220, stackSliders: true,
    params: {
      x: { min: 0, max: 10, step: 1, value: 1, label: 'H⁺', color: 'blue' },
      y: { min: 0, max: 8, step: 1, value: 1, label: "electrones", color: 'violet' },
      z: { min: 0, max: 6, step: 1, value: 1, label: 'H₂O', color: 'teal' },
    },
    extra: ({ plot, p, s }) => {
      const rows = [['O', 4, p.z], ['H', p.x, 2 * p.z], ["cargar", -1 + p.x - p.y, 2]];
      const out = [s('text', { x: plot.X(5), y: plot.Y(3.3), 'text-anchor': 'middle', class: 'lbl', style: FS(19), text: `MnO₄⁻ + ${p.x} H⁺ + ${p.y} e⁻ → Mn²⁺ + ${p.z} H₂O` })];
      rows.forEach(([n, L, R], k) => {
        const ok = L === R, y = plot.Y(2.2 - k * 0.75);
        out.push(s('text', { x: plot.X(3.2), y, 'text-anchor': 'end', class: 'lbl', style: FS(15), text: n }));
        out.push(s('text', { x: plot.X(4.4), y, 'text-anchor': 'middle', class: 'lbl', style: FS(15), text: `${L > 0 && n === 'charge' ? '+' : ''}${L}` }));
        out.push(s('text', { x: plot.X(5.4), y, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(${ok ? '--success' : '--error'});${FS(15)}`, text: ok ? '=' : '≠' }));
        out.push(s('text', { x: plot.X(6.4), y, 'text-anchor': 'middle', class: 'lbl', style: FS(15), text: `${R > 0 && n === 'charge' ? '+' : ''}${R}` }));
      });
      return out;
    },
    readout: (p) => (p.z === 4 && p.x === 8 && p.y === 5 ? "Oxígeno, hidrógeno y carga todo el equilibrio ✓" : "Equilibre el oxígeno con el agua, el hidrógeno con el H⁺ y luego cárguelo con electrones."),
    goal: (p) => {
      if (p.z !== 4) return { ok: false, msg: "Cuatro oxígenos de la izquierda deben terminar en moléculas de agua." };
      if (p.x !== 2 * p.z) return { ok: false, msg: "Cuente los hidrógenos: cada agua necesita dos, todos de H⁺." };
      if (-1 + p.x - p.y !== 2) return { ok: false, msg: "Ahora equilibra la carga con electrones: el lado derecho es +2." };
      return true;
    },
    solution: { x: 8, y: 5, z: 4 },
  };
}

// ---------- the reactivity series in a test tube ----------
function displacement({ goal, solution, m0 = 1, s0 = 4 } = {}) {
  return {
    kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5, grid: false, axes: false, height: 240,
    params: {
      m: { min: 0, max: 5, step: 1, value: m0, label: "tira metálica", format: (v) => METALS[v][0] },
      sol: { min: 0, max: 5, step: 1, value: s0, label: "Solución de", color: 'teal', format: (v) => ion(v) },
    },
    extra: ({ plot, p, s }) => {
      const react = METALS[p.sol][1] > METALS[p.m][1];
      const x0 = plot.X(4.2), x1 = plot.X(5.8), top = plot.Y(4.7), bot = plot.Y(0.4), mid = plot.Y(3.2);
      const tint = p.sol === 4 ? '#7fb2e5' : 'var(--blue)';
      const out = [s('path', { d: `M${x0} ${mid}V${bot - 24}A${(x1 - x0) / 2} ${(x1 - x0) / 2} 0 0 0 ${x1} ${bot - 24}V${mid}Z`, style: `fill:${tint}`, 'fill-opacity': p.sol === 4 ? 0.6 : 0.14 })];
      out.push(s('rect', { x: plot.X(4.75), y: plot.Y(4.9), width: plot.X(0.5) - plot.X(0), height: plot.Y(0.9) - plot.Y(4.9), rx: 3, style: `fill:${METALS[p.m][3]}` }));
      if (react) for (let k = 0; k < 14; k++) out.push(s('circle', { cx: plot.X(4.75) + ((k * 41) % 100) / 100 * (plot.X(0.5) - plot.X(0)), cy: plot.Y(1.0 + ((k * 23) % 100) / 100 * 2.1), r: 4 + (k % 3), style: `fill:${METALS[p.sol][3]}`, stroke: 'var(--ink-3)', 'stroke-width': 0.8 }));
      out.push(s('path', { d: `M${x0} ${top}V${bot - 24}A${(x1 - x0) / 2} ${(x1 - x0) / 2} 0 0 0 ${x1} ${bot - 24}V${top}`, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3 }));
      return out;
    },
    readout: (p) => (p.m === p.sol ? "Un metal en solución de sus propios iones: no pasa nada." : METALS[p.sol][1] > METALS[p.m][1] ? `**Reacción:** ${METALS[p.m][0]} se disuelve y ${METALS[p.sol][0]} cubre la tira` : "**Sin reacción**"),
    goal, solution,
  };
}

// ---------- a Hofmann voltameter: every 4 electrons make 2 H2 at the − electrode and 1 O2 at the + one ----------
const hofN = (t) => 4 * Math.floor(Math.max(0, t - 0.5) * 3); // electrons passed (counted in molecules' worth)

// ---------- Evans's water drop: iron dissolves under the oxygen-poor middle, oxygen is used at the airy rim ----------
const DROP_SM = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const dropTop = (x) => 1.3 + 2.4 * Math.sqrt(Math.max(0, 1 - ((x - 5) / 3.6) ** 2)); // the drop's surface

// ---------- a proton-exchange-membrane fuel cell: protons through the membrane, electrons round the circuit ----------
// a point a fraction f of the way along a polyline
const fcAlong = (pts, f) => {
  const segs = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1])), tot = segs.reduce((a, b) => a + b, 0);
  let d = f * tot, i = 0;
  while (i < segs.length - 1 && d > segs[i]) { d -= segs[i]; i++; }
  const g = d / segs[i];
  return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * g, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * g];
};

export default {
  id: 'electrochem',
  subject: 'physics',
  title: "Electroquímica y baterías",
  level: "Intermedio",
  cover: 'electrochem',
  tagline: "Redox, la serie de reactividad, celdas que puedes construir, electrólisis, baterías y óxido.",
  description: r`Siempre que los electrones se mueven de una sustancia a otra, puedes hacer que realicen trabajo en el camino. Realiza un seguimiento de los electrones con números de oxidación y equilibre semiecuaciones, compita con los metales entre sí, luego construya celdas galvánicas a partir de pares de metales y lea su voltaje, apílelas en baterías y observe cómo la concentración cambia el voltaje. Ejecute el proceso al revés para recubrir cobre y fabricar aluminio, mirar dentro de una celda de iones de litio y salvar el casco de un barco de la oxidación.`,
  prereq: "Reacciones químicas, y Electricidad y circuitos",
  chapters: [
    {
      title: "Electrones en movimiento",
      summary: "Redox y reactividad.",
      lessons: [
        {
          id: 'redox',
          title: "Transferencia de electrones",
          summary: "Oxidación y reducción.",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Perdiendo y ganando",
              body: r`Coloque una tira de zinc en una solución de sulfato de cobre azul y se volverá negra con el cobre mientras el azul se desvanece:
$$\mathrm{Zn + Cu^{2+} \to Zn^{2+} + Cu}$$
Dos electrones pasan de cada átomo de zinc a un ion de cobre. La pérdida de electrones es **oxidación**; ganarlos es **reducción**. Siempre ocurren juntas, por eso se denominan reacciones **redox**. Una ayuda para la memoria: **Plataforma petrolera**, la oxidación es pérdida, la reducción es ganancia.`,
            },
            {
              type: 'mcq',
              title: "¿Quién está oxidado?",
              prompt: r`En $\mathrm{Zn + Cu^{2+} \to Zn^{2+} + Cu}$, ¿qué especie se oxida?`,
              choices: [
                { t: "zinc", ok: true },
                { t: r`$\mathrm{Cu^{2+}}$`, why: "Los iones de cobre ganan electrones: eso es reducción." },
                { t: "ambos", why: "Uno pierde, el otro gana." },
              ],
              explain: r`El zinc pierde dos electrones (oxidado) y los iones de cobre los ganan (reducidos). El zinc es el **agente reductor** (provoca la reducción), $\mathrm{Cu^{2+}}$ el **agente oxidante**.`,
            },
            {
              type: 'explain',
              title: "Números de oxidación",
              body: r`En el caso de las moléculas, los químicos rastrean los electrones con **números de oxidación**: suponen que cada enlace es iónico, dando los electrones compartidos al átomo más electronegativo. Reglas generales:
- elementos libres: 0; iones simples: su carga,
- el oxígeno suele ser −2, el hidrógeno +1 (con no metales),
- los números suman el cargo total.

Un aumento en el número de oxidación es oxidación; una disminución es una reducción.`,
            },
            {
              type: 'numeric',
              title: "Manganeso en permanganato",
              prompt: r`¿Cuál es el número de oxidación del manganeso en el ion permanganato, $\mathrm{MnO_4^-}$?`,
              answer: 7,
              wrong: [{ v: -7, why: "Cuatro oxígenos dan -8; el ion es −1 en total, por lo que Mn debe ser +7." }, { v: 8, why: "El total debe ser −1, no 0." }],
              explain: r`$x + 4(-2) = -1$, entonces $x = +7$, el estado de oxidación más alto del manganeso. Por eso el permanganato es un agente oxidante tan potente: el manganeso tiene hambre de electrones.`,
            },
            {
              type: 'interactive',
              title: "Equilibrar una media ecuación",
              prompt: r`En ácido, el permanganato morado se reduce a $\mathrm{Mn^{2+}}$ incoloro. Equilibra la semiecuación: primero oxígeno (con agua), luego hidrógeno (con $\mathrm{H^+}$), luego carga (con electrones).`,
              widget: permanganate(),
              explain: r`$\mathrm{MnO_4^- + 8H^+ + 5e^- \to Mn^{2+} + 4H_2O}$. Cinco electrones: el manganeso va de +7 a +2. Este color púrpura que desaparece es un útil indicador incorporado en las valoraciones.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Azufre en ácido sulfúrico",
              prompt: r`¿Cuál es el número de oxidación del azufre en $\mathrm{H_2SO_4}$?`,
              answer: 6,
              wrong: [{ v: -2, why: "Eso es azufre en H₂S. Aquí está unido a cuatro oxígenos." }],
              explain: r`$2(+1) + x + 4(-2) = 0$, entonces $x = +6$. El azufre varía desde -2 en el sulfuro de hidrógeno hasta +6 aquí: los números de oxidación registran la cantidad de electrones de un átomo que se ha extraído.`,
            },
          ],
          recap: [
            "La oxidación es pérdida de electrones, la reducción es ganancia (OIL RIG); ellos vienen juntos.",
            "Los números de oxidación siguen a los electrones; se suman al cargo total.",
            "Equilibre las semiecuaciones: O con H₂O, H con H⁺, cargue con e⁻.",
          ],
        },
        {
          id: 'activity',
          title: "La serie de reactividad",
          summary: "¿Qué metal gana los electrones?",
          icon: 'trophy',
          steps: [
            {
              type: 'explain',
              title: "Una clasificación de metales",
              body: r`Pon un metal en una solución de iones de otro metal. Si el metal de la tira cede electrones más fácilmente, se disuelve y el otro metal sale de la solución. Prueba algunos pares:`,
              widget: displacement({}),
            },
            {
              type: 'interactive',
              title: "Cristales de plata",
              prompt: r`Elige una tira y una solución que hagan crecer cristales de **plata** en la tira.`,
              widget: displacement({ m0: 4, s0: 1, goal: (p) => (p.sol === 5 && p.m !== 5 ? true : { ok: false, msg: p.sol !== 5 ? "Para cultivar plata, la solución debe contener iones de plata." : "Una tira de plata en iones de plata no hace nada." }), solution: { m: 4, sol: 5 } }),
              explain: r`Cualquier metal más reactivo que la plata, en solución de nitrato de plata. Del alambre de cobre en nitrato de plata crece un hermoso "árbol de plata" de cristales mientras la solución se vuelve azul con $\mathrm{Cu^{2+}}$.`,
            },
            {
              type: 'order',
              title: "Construir la serie",
              prompt: "Observaciones: el zinc desplaza al hierro; el hierro desplaza al cobre; el cobre desplaza a la plata; El magnesio desplaza al zinc. Ordene primero los metales más reactivos.",
              items: ["magnesio", "zinc", "hierro", "Cobre", "Plata"],
              explain: r`Cada metal desplaza a los que están debajo de él. El mismo orden aparece en todas partes: el magnesio arde brillantemente, el hierro se oxida, el cobre se empaña lentamente, la plata apenas y el oro nada.`,
            },
            {
              type: 'mcq',
              title: "Monedas en vinagre",
              prompt: "¿Qué metal burbujearía, desprendiendo hidrógeno, en un ácido diluido?",
              choices: [
                { t: "zinc", ok: true },
                { t: "Cobre", why: "El cobre está por debajo del hidrógeno en la serie: no puede empujar al H⁺ para que se convierta en H₂." },
                { t: "Plata", why: "La plata es incluso menos reactiva que el cobre." },
              ],
              explain: r`Los metales por encima del hidrógeno en la serie (Mg, Zn, Fe, Pb apenas) ceden electrones a $\mathrm{H^+}$, produciendo hidrógeno gaseoso. El cobre, la plata y el oro no lo hacen, razón por la cual se han utilizado para monedas y joyas durante milenios.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Almacenamiento de una solución",
              prompt: "Necesita almacenar una solución de sulfato de cobre (II). ¿Qué contenedor deberías evitar?",
              choices: [
                { t: "Un balde galvanizado (recubierto de zinc)", ok: true },
                { t: "una botella de vidrio", why: "El vidrio no reacciona con los iones de cobre." },
                { t: "Una jarra plateada", why: "La plata es menos reactiva que el cobre, por lo que los iones de cobre no pueden absorber sus electrones." },
              ],
              explain: r`El zinc desplazaría al cobre, disolvería el revestimiento del cubo y ensuciaría la solución. Los agricultores alguna vez aprendieron esto de la manera más difícil mezclando aerosoles de sulfato de cobre en tanques galvanizados.`,
            },
          ],
          recap: [
            "Un metal más reactivo desplaza de la solución a uno menos reactivo.",
            "Serie: Mg > Zn > Fe > Pb > (H) > Cu > Ag.",
          ],
        },
      ],
    },
    {
      title: "Celdas y Baterías",
      summary: "Electrones que sí funcionan.",
      lessons: [
        {
          id: 'cells',
          title: "Celdas Galvánicas",
          summary: "Dividir una reacción redox en dos.",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Separar las mitades",
              body: r`Si el zinc se encuentra directamente con los iones de cobre, la transferencia de electrones simplemente genera calor. Coloque las dos mitades en **vasos de precipitados separados** unidos por un alambre y un **puente de sal**, y los electrones deben viajar a través del alambre, donde pueden encender una bombilla. Esa es una **celda galvánica**.

El metal que se oxida es el electrodo **negativo** (ánodo); aquel donde se reducen los iones es el electrodo **positivo** (cátodo). El puente de sal permite que los iones se desplacen para mantener ambos vasos eléctricamente neutros.`,
              widget: cell({ a0: 1, c0: 4, fixed: true }),
            },
            {
              type: 'interactive',
              title: "Construye la celda Daniell",
              prompt: r`La célula de John Daniell de 1836 impulsó los primeros telégrafos. Construye una celda que indique **1,10 V**.`,
              widget: cell({ a0: 0, c0: 0, goal: (p) => (Math.abs(METALS[p.c][1] - METALS[p.a][1] - 1.1) < 0.005 ? true : Math.abs(Math.abs(METALS[p.c][1] - METALS[p.a][1]) - 1.1) < 0.005 ? { ok: false, msg: "Par correcto, pero el medidor lee al revés: intercambie los lados para que el derecho sea positivo." } : { ok: false, msg: "No 1,10 V. Pruebe zinc con cobre." }), solution: { a: 1, c: 4 } }),
              explain: r`Zinc a la izquierda (oxidado) y cobre a la derecha (reducido): $0.34 - (-0.76) = 1.10$ V.`,
            },
            {
              type: 'interactive',
              title: "Tensión máxima",
              prompt: r`Usando estos metales, construya la celda con el voltaje **más alto**.`,
              widget: cell({ a0: 2, c0: 3, goal: (p) => (p.a === 0 && p.c === 5 ? true : { ok: false, msg: "Empareje el metal que cede electrones con más entusiasmo con el ion que más los desea." }), solution: { a: 0, c: 5 } }),
              explain: r`Magnesio (más ansioso por perder electrones) con iones de plata (más ansiosos por ganar): $0.80 - (-2.37) = 3.17$ V. Cuanto más separados estén dos metales en la serie, mayor será el voltaje.`,
            },
            {
              type: 'mcq',
              title: "Sin el puente",
              prompt: "¿Qué pasa si quitas el puente de sal?",
              choices: [
                { t: "La corriente se detiene casi de inmediato.", ok: true },
                { t: "El voltaje se duplica", why: "Sin un camino para los iones, la carga se acumula en cada vaso y bloquea el flujo." },
                { t: "Nada cambia", why: "El circuito tiene que estar completo, incluso a través de las soluciones." },
              ],
              explain: r`Los electrones que abandonan el lado del zinc dejarían su vaso con carga positiva y el vaso de cobre con carga negativa. En una pequeña fracción de segundo, esa carga detendría el flujo de más electrones. Los iones del puente anulan la acumulación.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Hacia dónde van los electrones?",
              prompt: "En una celda hecha de hierro y cobre, ¿en qué dirección fluyen los electrones a través del alambre?",
              choices: [
                { t: "Del hierro al cobre", ok: true },
                { t: "Del cobre al hierro", why: "El hierro tiene el potencial más negativo: es el que se oxida." },
              ],
              explain: r`El hierro ($-0.44$ V) se oxida y empuja los electrones a través del cable hacia el lado del cobre, donde se reduce $\mathrm{Cu^{2+}}$. La celda da $0.34 - (-0.44) = 0.78$ V.`,
            },
          ],
          recap: [
            "Celda galvánica: oxidación y reducción en mitades separadas, electrones a través de un alambre.",
            "Electrodo negativo = metal oxidado; El puente salino transporta iones.",
            "Voltaje de la celda = E (derecha, reducida) - E (izquierda, oxidada).",
          ],
        },
        {
          id: 'potentials',
          title: "Potenciales estándar",
          summary: "Una tabla que predice voltajes.",
          icon: 'book',
          steps: [
            {
              type: 'explain',
              title: "Medido contra hidrógeno",
              body: r`Cada media celda tiene un **potencial de reducción estándar** $E^\circ$, medido contra un electrodo de hidrógeno ajustado a 0 V (iones de 1 M, 1 atm, 25 °C). Cuanto más positivo, más quiere el ion electrones:

| half-reaction | $E^\circ$ (V) |
|---|---|
| $\mathrm{Li^+ + e^- \to Li}$ | −3.04 |
| $\mathrm{Mg^{2+} + 2e^- \to Mg}$ | −2.37 |
| $\mathrm{Zn^{2+} + 2e^- \to Zn}$ | −0.76 |
| $\mathrm{Fe^{2+} + 2e^- \to Fe}$ | −0.44 |
| $\mathrm{2H^+ + 2e^- \to H_2}$ | 0.00 |
| $\mathrm{Cu^{2+} + 2e^- \to Cu}$ | +0.34 |
| $\mathrm{Ag^+ + e^- \to Ag}$ | +0.80 |
| $\mathrm{O_2 + 4H^+ + 4e^- \to 2H_2O}$ | +1.23 |

El voltaje de una celda es $E^\circ_{\text{celda}} = E^\circ_{\text{cátodo}} - E^\circ_{\text{ánodo}}$.`,
            },
            {
              type: 'numeric',
              title: "Zinc-plata",
              prompt: r`¿Qué voltaje proporciona una pila de zinc y plata (química de pilas de botón)?`,
              unit: 'V',
              answer: 1.56,
              tol: 0.005,
              wrong: [{ v: 0.04, why: r`Resta el ánodo del cátodo: $0.80 - (-0.76)$.` }, { v: 2.36, why: "No multiplique por 2 los dos iones de plata: E° no escala con las cantidades." }],
              explain: r`$0.80 - (-0.76) = 1.56$ V. Tenga en cuenta que no duplica el potencial de la plata aunque se necesitan dos $\mathrm{Ag^+}$ por zinc: un potencial es energía **por electrón**, por lo que no depende de cuántos reaccionan.`,
            },
            {
              type: 'interactive',
              title: "Apilarlos",
              prompt: r`Un LED blanco necesita alrededor de 3,0 V. ¿Cuántas celdas de zinc y cobre (de 1,10 V cada una) en serie lo iluminarán?`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 4, grid: false, axes: false, height: 200,
                params: { n: { min: 1, max: 6, step: 1, value: 1, label: "Celdas en serie", control: 'buttons' } },
                extra: ({ plot, p, s }) => {
                  const out = [], on = 1.1 * p.n >= 3;
                  for (let k = 0; k < p.n; k++) {
                    const x = plot.X(0.6 + k * 1.15);
                    out.push(s('rect', { x, y: plot.Y(2.6), width: plot.X(0.9) - plot.X(0), height: plot.Y(1.0) - plot.Y(2.6), rx: 6, fill: 'var(--amber-soft)', stroke: 'var(--amber)', 'stroke-width': 2.5 }));
                    out.push(s('text', { x: x + (plot.X(0.45) - plot.X(0)), y: plot.Y(1.8) + 5, 'text-anchor': 'middle', class: 'lbl', style: FS(13), text: '1.1 V' }));
                  }
                  out.push(s('circle', { cx: plot.X(8.6), cy: plot.Y(1.8), r: 26, fill: on ? 'var(--amber)' : 'var(--card)', stroke: 'var(--ink)', 'stroke-width': 2.5 }));
                  if (on) out.push(s('circle', { cx: plot.X(8.6), cy: plot.Y(1.8), r: 42, fill: 'var(--amber)', 'fill-opacity': 0.25 }));
                  return out;
                },
                readout: (p) => `${p.n} × 1,10 V = **${fix(1.1 * p.n, 2)} V** · LED ${1.1 * p.n >= 3 ? "iluminado" : 'dark'}`,
                goal: (p) => (1.1 * p.n >= 3 && 1.1 * (p.n - 1) < 3 ? true : { ok: false, msg: 1.1 * p.n < 3 ? "Aún no hay suficiente voltaje." : "Eso lo enciende, pero podrías usar menos." }),
                solution: { n: 3 },
              },
              explain: r`Tres celdas dan 3,30 V. Los voltajes se suman en serie, lo que es todo lo que originalmente significaba "batería": una batería de celdas, como una batería de cañones. Una batería de 9 V tiene seis celdas de 1,5 V.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué litio?",
              prompt: "¿Por qué el litio es tan atractivo para las baterías?",
              choices: [
                { t: "Tiene el potencial más negativo y es el metal más ligero.", ok: true },
                { t: "es el metal mas barato", why: "El litio no es especialmente barato. Su química es lo que lo hace valioso." },
                { t: "No reacciona con nada", why: "El litio reacciona vigorosamente, incluso con el agua: ese afán da el voltaje." },
              ],
              explain: r`A −3,04 V, el litio proporciona los mayores voltajes y a 6,9 g/mol almacena una gran cantidad de carga por gramo: alta densidad de energía.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Energía de una célula",
              prompt: r`La energía que entrega una celda es $\Delta G = -nFE$. Para la celda Daniell ($n = 2$, $E = 1.10$ V, $F = 96{,}485$ C/mol), ¿cuál es $\Delta G$ por mol de zinc, en kJ?`,
              unit: 'kJ',
              answer: -212,
              tol: 1,
              wrong: [{ v: 212, why: "Una celda que funciona sola tiene ΔG < 0." }, { v: -106, why: "Dos electrones por zinc: n = 2." }],
              explain: r`$-2 \times 96{,}485 \times 1.10 = -212{,}000$ J $\approx -212$ kJ. Un voltaje de celda positivo significa un $\Delta G$ negativo: la reacción es espontánea (ver Termoquímica).`,
            },
          ],
          recap: [
            "E°celda = E°cátodo − E°ánodo; positivo significa espontáneo.",
            "Los voltajes se suman en serie.",
            'ΔG = −nFE.',
          ],
        },
        {
          id: 'nernst',
          title: "La concentración importa",
          summary: "La ecuación de Nernst",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              title: "Fuera de estándar",
              body: r`$E^\circ$ es para iones de 1 M. En otras concentraciones, el voltaje cambia, siguiendo la **ecuación de Nernst** (a 25 °C):
$$E = E^\circ - \frac{0.0592}{n}\log_{10} Q$$
Para el celular Daniell $Q = [\mathrm{Zn^{2+}}]/[\mathrm{Cu^{2+}}]$. Más iones de cobre (el reactivo) aumentan el voltaje; más iones de zinc (el producto) lo tiran hacia abajo.`,
              widget: cell({ a0: 1, c0: 4, fixed: true, conc: true }),
            },
            {
              type: 'numeric',
              title: "Se está acabando el cobre",
              prompt: r`Una celda Daniell tiene $[\mathrm{Zn^{2+}}] = 1.0$ M y $[\mathrm{Cu^{2+}}] = 0.010$ M. ¿Cuál es su voltaje? (Dos decimales).`,
              unit: 'V',
              answer: 1.04,
              tol: 0.005,
              wrong: [{ v: 1.16, why: r`$Q = 1.0/0.010 = 100$ y $\log 100 = 2$: restar, ya que Q > 1.` }],
              explain: r`$E = 1.10 - (0.0592/2)\log 100 = 1.10 - 0.059 = 1.04$ V. A medida que funciona una batería, los productos se acumulan y los reactivos se agotan, por lo que $Q$ crece y el voltaje cae.`,
            },
            {
              type: 'interactive',
              title: "Exprime más voltios",
              prompt: r`Ajusta las concentraciones para que la celda lea al menos 1,17 V.`,
              widget: cell({ a0: 1, c0: 4, fixed: true, conc: true, goal: (p) => (1.1 - 0.0296 * (p.la - p.lc) >= 1.17 - 1e-9 ? true : { ok: false, msg: "Disminuya la concentración de iones de zinc o aumente la de iones de cobre." }), solution: { la: -3, lc: 0 } }),
              explain: r`Diluir el lado del zinc y mantener el cobre concentrado hace que $Q$ sea pequeño, por lo que $\log Q$ es negativo y $E$ se eleva por encima de 1,10 V: con 0,001 M de iones de zinc y 1 M de iones de cobre, $E = 1.10 + 0.089 = 1.19$ V. El efecto es real pero modesto: las concentraciones cambian los voltajes en decenas de milivoltios, no en voltios.`,
            },
            {
              type: 'mcq',
              title: "Una batería descargada",
              prompt: "¿Qué es cierto de una celda que se ha quedado completamente plana?",
              choices: [
                { t: "Su reacción ha alcanzado el equilibrio: Q = K y E = 0", ok: true },
                { t: "Se ha quedado sin todos sus electrones.", why: "Los electrones nunca se agotan; la reacción simplemente ha dejado de ser impulsada." },
                { t: "Su E° se ha vuelto cero", why: "E° es fijo; es E el que cae a cero." },
              ],
              explain: r`Una batería es una reacción alejada del equilibrio. La descarga lo mueve hacia el equilibrio, y cuando llega allí, $\Delta G = 0$ y el voltaje es cero.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Los nervios corren en Nernst",
              prompt: r`Una celda de concentración tiene el mismo metal en ambos lados; sólo difieren las concentraciones de iones. Las células nerviosas funcionan así con el potasio ($n = 1$): aproximadamente 140 mM en el interior y 5 mM en el exterior. Usando $E = 0.0615\log_{10}(c_{\text{salida}}/c_{\text{in}})$ a temperatura corporal, ¿cuál es el voltaje, en mV?`,
              unit: 'mV',
              answer: -89,
              tol: 2,
              wrong: [{ v: 89, why: "La concentración exterior es menor, por lo que el logaritmo es negativo." }],
              explain: r`$0.0615 \times \log_{10}(5/140) = 0.0615 \times (-1.447) = -0.089$ V, aproximadamente −89 mV, cerca del potencial de una neurona en reposo (aproximadamente −70 mV, ya que también se filtra un poco de sodio). Cada pensamiento que tienes funciona con células de concentración.`,
            },
          ],
          recap: [
            "E = E° − (0,0592/n) log Q a 25 °C.",
            "El voltaje cae a medida que se acumulan productos; cero en equilibrio.",
            "Celdas de concentración: misma química, diferentes concentraciones.",
          ],
        },
      ],
    },
    {
      title: "Electrones en el trabajo",
      summary: "Electrólisis, baterías y óxido.",
      lessons: [
        {
          id: 'electrolysis',
          title: "Electrólisis",
          summary: "Impulsar las reacciones al revés",
          icon: 'flame',
          steps: [
            {
              type: 'explain',
              title: "Empujando cuesta arriba",
              body: r`Una fuente de alimentación puede empujar los electrones en el sentido "incorrecto", forzando una reacción no espontánea: **electrólisis**. Divide el agua en hidrógeno y oxígeno, coloca metales sobre objetos y produce aluminio y cloro.

Michael Faraday descubrió que la cantidad de producto está determinada por el **cargo** transferido. Un mol de electrones es $F = 96{,}485$ culombios (la **constante de Faraday**), por lo que
$$\text{moles de metal} = \frac{I\,t}{n\,F}$$
con $I$ en amperios, $t$ en segundos y $n$ los electrones por ion.`,
            },
            {
              type: 'interactive',
              title: "Placa un gramo de cobre.",
              prompt: r`Elige una corriente y un tiempo que depositen **1,00 g** de cobre ($M = 63.55$ g/mol, $\mathrm{Cu^{2+}}$, por lo tanto $n = 2$), dentro del 2%.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 2, grid: false, axes: false, height: 150, stackSliders: true,
                params: {
                  I: { min: 0.5, max: 5, step: 0.1, value: 1, label: "Actual", color: 'amber', format: (v) => `${fix(v, 1)} A` },
                  t: { min: 1, max: 90, step: 1, value: 10, label: "tiempo", format: (v) => `${v} min` },
                },
                extra: ({ plot, p, s }) => {
                  const g = (p.I * p.t * 60 * 63.55) / (2 * F), w = Math.min(1, g / 2);
                  return [
                    s('rect', { x: plot.X(1), y: plot.Y(1.4), width: plot.X(8) - plot.X(0), height: 30, rx: 8, fill: 'var(--surface-2)' }),
                    s('rect', { x: plot.X(1), y: plot.Y(1.4), width: (plot.X(8) - plot.X(0)) * w, height: 30, rx: 8, style: 'fill:#c8743f' }),
                    s('line', { x1: plot.X(1 + 4), x2: plot.X(1 + 4), y1: plot.Y(1.4) - 8, y2: plot.Y(1.4) + 38, stroke: 'var(--ink)', 'stroke-width': 2, 'stroke-dasharray': '4 4' }),
                    s('text', { x: plot.X(5), y: plot.Y(1.4) - 14, 'text-anchor': 'middle', class: 'lbl', style: FS(13), text: '1 g' }),
                  ];
                },
                readout: (p) => `carga ${fix(p.I * p.t * 60, 0)} C · cobreado **${fix((p.I * p.t * 60 * 63.55) / (2 * F), 3)} g**`,
                goal: (p) => { const g = (p.I * p.t * 60 * 63.55) / (2 * F); return Math.abs(g - 1) <= 0.02 ? true : { ok: false, msg: g < 1 ? "Aún no hay suficiente cobre: más corriente o más tiempo." : "Demasiado cobre: ​​menos corriente o menos tiempo." }; },
                solution: { I: 1, t: 51 },
              },
              explain: r`Necesita $1.00/63.55 = 0.0157$ mol de cobre, lo que requiere $2 \times 0.0157 = 0.0315$ mol de electrones $= 3040$ C. Por ejemplo, 1,0 A durante aproximadamente 51 minutos, o 2,5 A durante 20 minutos. Sólo importa el producto $I \times t$.`,
            },
            {
              type: 'numeric',
              title: "Hacer aluminio",
              prompt: r`El aluminio se fabrica electrolizando óxido de aluminio fundido ($\mathrm{Al^{3+}}$, $n = 3$; $M = 26.98$ g/mol). ¿Cuántos culombios se necesitan para 1,00 kg de aluminio? (Como 1.2e7.)`,
              unit: 'C',
              answer: 1.073e7,
              relTol: 0.02,
              wrong: [{ v: 3.58e6, why: "Tres electrones por cada ion de aluminio: multiplicar por 3." }],
              explain: r`$1000/26.98 = 37.1$ mol de Al, × 3 = 111 mol de electrones, × 96,485 = $1.07 \times 10^7$ C. A aproximadamente 4,5 V, eso es 48 MJ, aproximadamente 13 kWh por kilogramo: por qué las fundiciones de aluminio se construyen junto a energía hidroeléctrica barata y por qué reciclar una lata ahorra el 95% de la energía.`,
            },
            {
              type: 'mcq',
              title: "Dividir el agua",
              prompt: "En la electrólisis del agua, ¿qué gas se acumula en el electrodo negativo?",
              choices: [
                { t: "Hidrógeno", ok: true },
                { t: "Oxígeno", why: "El electrodo negativo suministra electrones: allí se produce la reducción." },
              ],
              explain: r`En el electrodo negativo, $\mathrm{H^+}$ (o agua) se reduce a $\mathrm{H_2}$; en el positivo el agua se oxida a $\mathrm{O_2}$. Burbujea el doble de hidrógeno que de oxígeno, igualando a $\mathrm{2H_2O \to 2H_2 + O_2}$.`,
            },
            { /*chemanim:electrochem.electrolysis*/
              type: 'explain',
              kicker: "Explora",
              title: "Cuenta las burbujas",
              body: r`Aparato de Hofmann: dos tubos cerrados de agua ligeramente acidificada, unidos por su parte inferior, con un electrodo en cada uno. Encienda la corriente y el gas se acumula en la parte superior de cada tubo, empujando el agua hacia abajo.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 6.2, grid: false, axes: false, height: 320,
                animate: { param: 't', speed: 1, max: 10.5, loop: false },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [], t = p.t, n = hofN(t);
                  const tubes = [[2.6, 'H₂', 'var(--blue)', n / 2, '−', '4H₂O + 4e⁻ → 2H₂ + 4OH⁻'], [7.4, 'O₂', 'var(--coral)', n / 4, '+', '2H₂O → O₂ + 4H⁺ + 4e⁻']];
                  const top = 5.6, bot = 1.6, perMol = 0.045;
                  // the shared reservoir at the bottom
                  out.push(s('rect', { x: X(2.1), y: Y(1.6), width: X(7.9) - X(2.1), height: Y(0.9) - Y(1.6), fill: 'var(--blue)', opacity: 0.3 }));
                  out.push(s('path', { d: `M${X(2.1)} ${Y(1.6)}V${Y(0.9)}H${X(7.9)}V${Y(1.6)}`, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2.5 }));
                  for (const [x, gas, col, mol, sign, eq] of tubes) {
                    const gasH = mol * perMol, water = top - gasH;
                    out.push(s('rect', { x: X(x - 0.5), y: Y(water), width: X(x + 0.5) - X(x - 0.5), height: Y(bot) - Y(water), fill: 'var(--blue)', opacity: 0.3 }));
                    if (gasH > 0) out.push(s('rect', { x: X(x - 0.5), y: Y(top), width: X(x + 0.5) - X(x - 0.5), height: Y(water) - Y(top), fill: 'var(--card)' }));
                    out.push(s('path', { d: `M${X(x - 0.5)} ${Y(1.6)}V${Y(top)}H${X(x + 0.5)}V${Y(1.6)}`, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2.5 }));
                    // electrode and its rising bubbles (the − side bubbles twice as fast)
                    out.push(s('rect', { x: X(x - 0.12), y: Y(2.3), width: X(0.24) - X(0), height: Y(1.6) - Y(2.3), fill: 'var(--ink-2)' }));
                    out.push(s('text', { x: X(x), y: Y(0.4), 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-2);${FS(16)}`, text: sign }));
                    if (t > 0.5) {
                      const nb = gas === 'H₂' ? 6 : 3;
                      for (let k = 0; k < nb; k++) {
                        const f = (t * 0.8 + k / nb) % 1, y = 2.4 + f * (water - 2.4);
                        if (y < water - 0.05) out.push(s('circle', { cx: X(x + 0.22 * Math.sin(k * 2.3 + 6 * f)), cy: Y(y), r: 3.5, fill: 'none', stroke: col, 'stroke-width': 1.5 }));
                      }
                    }
                    out.push(s('text', { x: X(x), y: Y(top) - 8, 'text-anchor': 'middle', class: 'lbl', style: `fill:${col};${FS(15)}`, text: gas }));
                    out.push(s('text', { x: X(x + (x < 5 ? -0.65 : 0.65)), y: Y(3.6), 'text-anchor': x < 5 ? 'end' : 'start', class: 'lbl', style: `fill:var(--ink-2);${FS(11)}`, text: eq.split(' → ')[0] + ' →' }));
                    out.push(s('text', { x: X(x + (x < 5 ? -0.65 : 0.65)), y: Y(3.6) + 16, 'text-anchor': x < 5 ? 'end' : 'start', class: 'lbl', style: `fill:var(--ink-2);${FS(11)}`, text: eq.split(' → ')[1] }));
                  }
                  return out;
                },
                readout: (p) => {
                  const n = hofN(p.t);
                  return `electrones pasados: ${n} · Moléculas de H₂: ${n / 2} · Moléculas de O₂: ${n / 4}`;
                },
              },
              after: r`Cada molécula $\mathrm{O_2}$ necesita que le quiten cuatro electrones, mientras que cada $\mathrm{H_2}$ necesita que le den sólo dos. Entonces, la misma corriente produce **el doble** de moléculas de hidrógeno que de oxígeno, y dado que números iguales de moléculas de gas ocupan volúmenes iguales, el tubo de hidrógeno se llena dos veces más rápido. Los volúmenes 2:1 fueron una de las primeras pistas de que el agua es $\mathrm{H_2O}$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Chapado en plata",
              prompt: r`Se recubre una cuchara con plata ($\mathrm{Ag^+}$, $n = 1$, $M = 107.9$ g/mol) a 0,50 A durante 30 minutos. ¿Cuántos gramos de plata se depositan?`,
              unit: 'g',
              answer: 1.006,
              relTol: 0.02,
              explain: r`$0.50 \times 1800 = 900$ C $= 0.00933$ mol de electrones $= 0.00933$ mol Ag $\times 107.9 = 1.01$ g. La plata necesita sólo un electrón por átomo, por lo que produce más masa por culombio que el cobre.`,
            },
          ],
          recap: [
            "La electrólisis utiliza energía eléctrica para impulsar el proceso redox no espontáneo.",
            "Moles depositados = It / (nF), F = 96,485 C/mol.",
          ],
        },
        {
          id: 'batteries',
          title: "Dentro de una batería",
          summary: "Iones de litio y amigos",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "La mecedora",
              body: r`Una celda de iones de litio transporta iones de litio entre dos materiales en capas: grafito por un lado y un óxido metálico como $\mathrm{LiCoO_2}$ por el otro. Al descargarse, los iones de litio abandonan el grafito y se introducen en el óxido a través del electrolito, mientras que los electrones recorren el circuito exterior para realizar trabajo. La carga los empuja a todos hacia atrás. Nada se disuelve ni se placas, por eso estas células duran miles de ciclos.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 6, grid: false, axes: false, height: 280,
                params: { mode: { min: 0, max: 1, step: 1, value: 0, label: "Modo", format: (v) => (v ? "cargando" : "descargando") } },
                animate: { param: 't', speed: 1, max: 600, autoplay: true, controls: false },
                extra: ({ plot, p, s }) => {
                  const out = [];
                  for (let k = 0; k < 6; k++) out.push(s('line', { x1: plot.X(0.6), x2: plot.X(3), y1: plot.Y(0.8 + k * 0.7), y2: plot.Y(0.8 + k * 0.7), stroke: 'var(--ink)', 'stroke-width': 4, 'stroke-opacity': 0.7 }));
                  for (let k = 0; k < 6; k++) out.push(s('line', { x1: plot.X(7), x2: plot.X(9.4), y1: plot.Y(0.8 + k * 0.7), y2: plot.Y(0.8 + k * 0.7), stroke: 'var(--coral)', 'stroke-width': 4, 'stroke-opacity': 0.7 }));
                  out.push(s('text', { x: plot.X(1.8), y: plot.Y(0.25), 'text-anchor': 'middle', class: 'lbl', style: FS(13), text: "grafito (-)" }));
                  out.push(s('text', { x: plot.X(8.2), y: plot.Y(0.25), 'text-anchor': 'middle', class: 'lbl', style: FS(13), text: "óxido metálico (+)" }));
                  out.push(s('path', { d: `M${plot.X(1.8)} ${plot.Y(4.7)}V${plot.Y(5.6)}H${plot.X(8.2)}V${plot.Y(4.7)}`, fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 2.5 }));
                  const dir = p.mode ? -1 : 1;
                  for (let k = 0; k < 8; k++) {
                    const f = (((p.t * 0.12 + k / 8) % 1) + 1) % 1, ff = dir > 0 ? f : 1 - f;
                    out.push(s('circle', { cx: plot.X(3.2 + ff * 3.6), cy: plot.Y(1.1 + ((k * 37) % 7) * 0.5), r: 9, fill: 'var(--violet)' }));
                    out.push(s('text', { x: plot.X(3.2 + ff * 3.6), y: plot.Y(1.1 + ((k * 37) % 7) * 0.5) + 4, 'text-anchor': 'middle', style: `fill:#fff;font-weight:700;${FS(9)}`, text: 'Li⁺' }));
                    const g = (((p.t * 0.2 + k / 8) % 1) + 1) % 1, gg = dir > 0 ? g : 1 - g;
                    out.push(s('circle', { cx: plot.X(1.8 + gg * 6.4), cy: plot.Y(5.6), r: 5, fill: 'var(--blue)' }));
                  }
                  return out;
                },
                readout: (p) => (p.mode ? "Carga: el cargador devuelve el Li⁺ al grafito y los electrones al lado del grafito." : "Descarga: Li⁺ se mueve dentro de la celda, los electrones se mueven a través de su teléfono."),
              },
            },
            {
              type: 'numeric',
              title: "Una bateria de telefono",
              prompt: r`La batería de un teléfono tiene una potencia nominal de 4000 mAh a 3,85 V. ¿Cuánta energía almacena, en vatios-hora?`,
              unit: 'Wh',
              answer: 15.4,
              tol: 0.05,
              wrong: [{ v: 15400, why: "Primero convierta mAh a Ah: 4000 mAh = 4,0 Ah." }],
              explain: r`$4.0 \text{ Ah} \times 3.85 \text{ V} = 15.4$ Wh $\approx 55$ kJ, aproximadamente la energía de una cucharadita de azúcar. Los teléfonos son notablemente eficientes.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué recargable?",
              prompt: "¿Por qué las celdas de iones de litio se pueden recargar miles de veces, mientras que una celda básica de zinc y carbono no?",
              choices: [
                { t: "Los iones de litio entran y salen de las capas sólidas sin reconstruir los electrodos", ok: true },
                { t: "El litio nunca reacciona", why: "El litio es muy reactivo; el truco es que sus iones sólo se mueven entre las estructuras del huésped." },
                { t: "Las células de zinc-carbono tienen muy pocos electrones", why: "El problema es que sus electrodos se disuelven y cambian de forma de forma irreversible." },
              ],
              explain: r`En una celda de zinc-carbono, el zinc se disuelve mientras funciona; Rechazar la corriente no la reconstruye claramente. La intercalación (deslizar iones en capas) es suave y reversible, lo que le valió a Goodenough, Whittingham y Yoshino el Premio Nobel de Química de 2019.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un coche electrico",
              prompt: r`Un coche eléctrico tiene una batería de 60 kWh y consume unos 0,16 kWh por kilómetro. ¿Cuánto puede recorrer aproximadamente en kilómetros con una carga completa?`,
              unit: 'km',
              answer: 375,
              tol: 5,
              explain: r`$60 / 0.16 = 375$ km. La misma batería contiene 60 kWh = 216 MJ, aproximadamente la energía contenida en 6 litros de gasolina, pero los motores eléctricos convierten alrededor del 90% en movimiento, frente a aproximadamente el 30% de un motor.`,
            },
          ],
          recap: [
            "Li-ion: Li⁺ se desplaza entre el grafito y un óxido metálico.",
            "Energía (Wh) = capacidad (Ah) × voltaje (V).",
          ],
        },
        {
          id: 'corrosion',
          title: "Óxido y protección",
          summary: "Luchando contra una célula no deseada",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "El óxido es una batería diminuta",
              body: r`La oxidación es electroquímica. En una superficie de acero húmeda, el hierro se oxida en un punto ($\mathrm{Fe \to Fe^{2+} + 2e^-}$), los electrones viajan a través del metal y en otro punto el oxígeno se reduce ($\mathrm{O_2 + 2H_2O + 4e^- \to 4OH^-}$). Los iones se encuentran y, con más oxígeno, forman óxido. El agua salada conduce bien los iones, por lo que acelera la oxidación: los coches se pudren más rápido en las carreteras con sal.`,
            },
            { /*chemanim:electrochem.corrosion*/
              type: 'explain',
              kicker: "Explora",
              title: "Una gota de acero",
              body: r`Una gota de agua salada sobre una plancha limpia, vista desde un lado. El oxígeno del aire se disuelve en la gota, pero llega al borde fino mucho más fácilmente que al centro profundo. Observa dónde se disuelve realmente el hierro.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5.5, grid: false, axes: false, height: 320,
                animate: { param: 't', speed: 1, max: 16, loop: false },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [], t = p.t;
                  const grow = DROP_SM(t / 14), pit = 0.35 * grow;
                  // the drop
                  let d = `M${X(1.4)} ${Y(1.3)}`;
                  for (let x = 1.4; x <= 8.61; x += 0.1) d += `L${X(x).toFixed(1)} ${Y(dropTop(x)).toFixed(1)}`;
                  out.push(s('path', { d: d + 'Z', fill: 'var(--blue)', opacity: 0.16, stroke: 'var(--blue)', 'stroke-opacity': 0.5, 'stroke-width': 1.5 }));
                  // iron, with a pit growing under the middle
                  let fe = `M${X(0.3)} ${Y(1.3)}`;
                  for (let x = 0.3; x <= 9.71; x += 0.1) fe += `L${X(x).toFixed(1)} ${Y(1.3 - pit * Math.exp(-(((x - 5) / 0.8) ** 2))).toFixed(1)}`;
                  fe += `L${X(9.7)} ${Y(0.2)}H${X(0.3)}Z`;
                  out.push(s('path', { d: fe, fill: 'var(--ink-3)', opacity: 0.55 }));
                  out.push(s('text', { x: X(0.5), y: Y(0.5), class: 'lbl halo-text', style: `fill:var(--ink);${FS(13)}`, text: "hierro" }));
                  // oxygen entering near the rims
                  for (let k = 0; k < 6; k++) {
                    const side = k % 2 ? 1 : -1, f = (t * 0.45 + k / 6) % 1, x = 5 + side * (2.9 + 0.35 * Math.sin(k * 1.7)), y = 4.4 - f * 3.0;
                    if (y > 1.45) {
                      out.push(s('circle', { cx: X(x - 0.07), cy: Y(y), r: 4, fill: 'var(--coral)' }));
                      out.push(s('circle', { cx: X(x + 0.07), cy: Y(y), r: 4, fill: 'var(--coral)' }));
                    }
                  }
                  // electrons flow through the iron from the middle to the rims
                  for (let k = 0; k < 8; k++) {
                    const side = k % 2 ? 1 : -1, f = (t * 0.7 + k / 8) % 1;
                    out.push(s('circle', { cx: X(5 + side * (0.4 + 2.6 * f)), cy: Y(0.95), r: 4, fill: 'var(--blue)' }));
                  }
                  // Fe2+ drifting out from the pit, OH− drifting in from the rims; rust where they meet
                  for (let k = 0; k < 6; k++) {
                    const side = k % 2 ? 1 : -1, f = (t * 0.35 + k / 6) % 1;
                    out.push(s('circle', { cx: X(5 + side * (0.3 + 1.5 * f)), cy: Y(1.75 + 0.35 * Math.sin(k)), r: 5, fill: 'var(--violet)' }));
                    out.push(s('circle', { cx: X(5 + side * (3.1 - 1.2 * f)), cy: Y(1.6 + 0.25 * Math.cos(k)), r: 5, fill: 'var(--teal)' }));
                  }
                  for (const side of [-1, 1]) for (let k = 0; k < 5; k++) {
                    const r = 0.08 + 0.05 * grow * (k % 3);
                    if (grow * 5 > k) out.push(s('circle', { cx: X(5 + side * (1.6 + 0.2 * k)), cy: Y(1.4 + 0.07 * (k % 2)), r: r * (X(1) - X(0)), style: 'fill:#b5651d', opacity: 0.85 }));
                  }
                  out.push(s('text', { x: X(5), y: Y(5.2), 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-2);${FS(12)}`, text: "medio (poco O₂): el hierro se disuelve, el ánodo" }));
                  out.push(s('text', { x: X(5), y: Y(5.2) + 17, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--coral);${FS(12)}`, text: "bordes (mucho O₂): se utiliza O₂, el cátodo" }));
                  return out;
                },
                readout: (p) => (p.t < 4 ? "Azul: electrones que fluyen a través del hierro desde el centro hacia los bordes. Pares rojos: O₂." : "Violeta: Fe²⁺ saliendo del hoyo. Verde: OH⁻ desde los bordes. Se forma óxido en el lugar donde se encuentran."),
              },
              after: r`Ulick Evans demostró esto en la década de 1920 con una caída del indicador: el centro se vuelve azul (el hierro se disuelve), el borde se vuelve rosado (se forma hidróxido) y aparece un anillo marrón de óxido en el medio. La sorpresa es que el hierro se disuelve donde el oxígeno es **escaso**, porque la parte rica en oxígeno se convierte en el cátodo. Es por eso que el acero se oxida peor en las grietas, debajo de ampollas de pintura y debajo de la tierra, donde el aire no puede llegar.`,
            },
            {
              type: 'interactive',
              title: "Proteger el casco",
              prompt: r`El casco de un barco de acero se puede proteger atornillando un bloque de otro metal que **en su lugar** se corroe. Elige un metal que proteja el hierro.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5, grid: false, axes: false, height: 220,
                params: { m: { min: 0, max: 5, step: 1, value: 4, label: "bloque de", format: (v) => METALS[v][0] } },
                extra: ({ plot, p, s }) => {
                  const prot = METALS[p.m][1] < METALS[2][1];
                  return [
                    s('rect', { x: 0, y: plot.Y(2.4), width: 600, height: plot.Y(0) - plot.Y(2.4), fill: 'var(--blue)', 'fill-opacity': 0.12 }),
                    s('path', { d: `M${plot.X(0.8)} ${plot.Y(3.6)}H${plot.X(9.2)}L${plot.X(8.4)} ${plot.Y(1.2)}H${plot.X(1.6)}Z`, fill: 'var(--surface-2)', stroke: 'var(--ink)', 'stroke-width': 3 }),
                    s('rect', { x: plot.X(4.4), y: plot.Y(1.2), width: plot.X(1.2) - plot.X(0), height: 18, rx: 4, style: `fill:${METALS[p.m][3]}`, stroke: 'var(--ink-2)' }),
                    ...(prot ? [] : [0, 1, 2, 3, 4].map((k) => s('circle', { cx: plot.X(2 + k * 1.4), cy: plot.Y(1.9 + (k % 2) * 0.5), r: 7, fill: '#a0522d', 'fill-opacity': 0.85 }))),
                  ];
                },
                readout: (p) => (p.m === 2 ? "Un bloque de hierro simplemente se oxida junto con el casco." : METALS[p.m][1] < METALS[2][1] ? `**${METALS[p.m][0]}** se oxida en lugar de hierro: el casco está protegido` : `**${METALS[p.m][0]}** es menos reactivo que el hierro: hace que el casco se oxide **más rápido**`),
                goal: (p) => (METALS[p.m][1] < METALS[2][1] ? true : { ok: false, msg: "El bloque debe ceder electrones más fácilmente que el hierro." }),
                solution: { m: 1 },
              },
              explain: r`Zinc o magnesio: ambos se encuentran encima del hierro en la serie, por lo que se convierten en el ánodo de la pequeña célula y se disuelven, alimentando electrones al hierro y manteniéndolo como metal. Estos **ánodos de sacrificio** se reemplazan cada pocos años. Un bloque de cobre convertiría el hierro en ánodo y aceleraría la oxidación.`,
            },
            {
              type: 'mcq',
              title: "Galvanizado versus estañado",
              prompt: "El acero se recubre con zinc (galvanizado) o con estaño (latas de comida). Una vez rayado, ¿cuál se oxida más rápido?",
              choices: [
                { t: "Acero estañado: el estaño es menos reactivo, por lo que el hierro expuesto se convierte en ánodo.", ok: true },
                { t: "Acero galvanizado", why: "El zinc es más reactivo que el hierro, por lo que sigue protegiendo el rasguño con sacrificio." },
                { t: "Se oxidan por igual", why: "El lugar del metal revestido en la serie marca la diferencia desde un principio." },
              ],
              explain: r`El zinc protege incluso donde se raya; El estaño sólo protege mientras está intacto y, con un rasguño, en realidad acelera la corrosión del hierro. Por eso las latas abolladas se oxidan en la abolladura.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Señora libertad",
              prompt: "La piel de cobre de la Estatua de la Libertad originalmente estaba sostenida sobre un marco de hierro, con solo una capa de amianto empapada en goma laca entre ellas. ¿Qué salió mal durante un siglo?",
              choices: [
                { t: "Cuando falló el aislamiento, la estructura de hierro se corroyó gravemente, actuando como ánodo del cobre.", ok: true },
                { t: "El cobre se oxidó", why: "El cobre es el metal menos reactivo aquí; fue el hierro el que sufrió." },
                { t: "Nada: el cobre protege el hierro", why: "El cobre está por debajo del hierro en la serie, por lo que hace que el hierro se corroa más rápido." },
              ],
              explain: r`El hierro en contacto con el cobre en el aire salado del mar es el ánodo de una celda galvánica. En la década de 1980, gran parte de la armadura de hierro se había corroído y fue reemplazada por acero inoxidable durante la restauración de 1986. La capa verde del cobre (pátina) en realidad protege el cobre.`,
            },
          ],
          recap: [
            "La oxidación es una célula galvánica: el hierro se oxida, el oxígeno se reduce.",
            "Los ánodos de sacrificio (Zn, Mg) corroen en lugar del hierro.",
            "Un metal menos reactivo que toca el hierro hace que el hierro se oxide más rápido.",
          ],
        },
        {
          id: 'fuelcells',
          title: "Pilas de combustible",
          summary: "Quemando hidrógeno sin llama",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "Combustión dividida en dos.",
              body: r`Una **pila de combustible** es una celda galvánica cuyos reactivos se suministran de forma continua. En una pila de combustible de hidrógeno, el hidrógeno se oxida en un electrodo ($\mathrm{H_2 \to 2H^+ + 2e^-}$) y el oxígeno se reduce en el otro ($\mathrm{O_2 + 4H^+ + 4e^- \to 2H_2O}$). El único escape es el agua.`,
            },
            { /*chemanim:electrochem.fuelcells*/
              type: 'explain',
              kicker: "Explora",
              title: "Dentro de una pila de combustible",
              body: r`En la pila de combustible de un coche, el hidrógeno y el oxígeno nunca se encuentran directamente. Se mantienen separados por una delgada **membrana** de plástico que deja pasar los protones pero no los electrones, por lo que los electrones tienen que tomar el camino más largo, a través del motor (en este caso, una bombilla).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 6, grid: false, axes: false, height: 320,
                animate: { param: 't', speed: 1, max: 4, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [], t = p.t;
                  // chambers, electrodes and the membrane
                  out.push(s('rect', { x: X(0.4), y: Y(4.0), width: X(9.6) - X(0.4), height: Y(0.5) - Y(4.0), rx: 8, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2.5 }));
                  out.push(s('rect', { x: X(4.6), y: Y(4.0), width: X(5.4) - X(4.6), height: Y(0.5) - Y(4.0), fill: 'var(--amber)', opacity: 0.3 }));
                  for (const x of [3.7, 6.3]) out.push(s('rect', { x: X(x - 0.15), y: Y(4.0), width: X(0.3) - X(0), height: Y(0.5) - Y(4.0), fill: 'var(--ink-2)', opacity: 0.8 }));
                  out.push(s('text', { x: X(5), y: Y(0.12), 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-2);${FS(12)}`, text: "membrana" }));
                  out.push(s('text', { x: X(2.3), y: Y(0.12), 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--blue);${FS(12)}`, text: "H₂ en" }));
                  out.push(s('text', { x: X(7.7), y: Y(0.12), 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--coral);${FS(12)}`, text: "Entrada de O₂, salida de agua" }));
                  // the outer circuit with a bulb
                  const wire = [[3.7, 4.0], [3.7, 5.3], [6.3, 5.3], [6.3, 4.0]];
                  out.push(s('path', { d: `M${X(3.7)} ${Y(4.0)}V${Y(5.3)}H${X(6.3)}V${Y(4.0)}`, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2.5 }));
                  out.push(s('circle', { cx: X(5), cy: Y(5.3), r: 15, fill: 'var(--amber)', opacity: 0.55 + 0.25 * Math.sin(t * 4 * Math.PI) ** 2, stroke: 'var(--warn)', 'stroke-width': 2 }));
                  for (let k = 0; k < 6; k++) {
                    const [x, y] = fcAlong(wire, (t * 0.5 + k / 6) % 1);
                    out.push(s('circle', { cx: X(x), cy: Y(y), r: 4.5, fill: 'var(--blue)' }));
                  }
                  // hydrogen molecules drift to the anode and split
                  for (let k = 0; k < 5; k++) {
                    const f = (t * 0.25 + k / 5) % 1, x = 0.8 + 2.6 * f, y = 1.0 + ((k * 0.61) % 1) * 2.6;
                    out.push(s('circle', { cx: X(x - 0.09), cy: Y(y), r: 5.5, fill: 'var(--blue-soft)', stroke: 'var(--blue)', 'stroke-width': 1.5 }));
                    out.push(s('circle', { cx: X(x + 0.09), cy: Y(y), r: 5.5, fill: 'var(--blue-soft)', stroke: 'var(--blue)', 'stroke-width': 1.5 }));
                  }
                  // protons cross the membrane
                  for (let k = 0; k < 7; k++) {
                    const f = (t * 0.5 + k / 7) % 1, x = 3.95 + 2.1 * f, y = 0.9 + ((k * 0.43) % 1) * 2.8;
                    out.push(s('text', { x: X(x), y: Y(y) + 4, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--coral);${FS(12)}`, text: 'H⁺' }));
                  }
                  // oxygen in on the right, water leaving lower down
                  for (let k = 0; k < 4; k++) {
                    const f = (t * 0.25 + k / 4) % 1, x = 9.3 - 2.7 * f, y = 2.6 + ((k * 0.57) % 1) * 1.1;
                    out.push(s('circle', { cx: X(x - 0.09), cy: Y(y), r: 5.5, fill: 'var(--coral)' }));
                    out.push(s('circle', { cx: X(x + 0.09), cy: Y(y), r: 5.5, fill: 'var(--coral)' }));
                    const g = (t * 0.25 + k / 4 + 0.5) % 1, wx = 6.65 + 2.7 * g, wy = 0.9 + ((k * 0.37) % 1) * 1.1;
                    out.push(s('circle', { cx: X(wx), cy: Y(wy), r: 6, fill: 'var(--coral)' }));
                    out.push(s('circle', { cx: X(wx - 0.13), cy: Y(wy - 0.12), r: 3.5, fill: 'var(--card)', stroke: 'var(--ink-3)', 'stroke-width': 1 }));
                    out.push(s('circle', { cx: X(wx + 0.13), cy: Y(wy - 0.12), r: 3.5, fill: 'var(--card)', stroke: 'var(--ink-3)', 'stroke-width': 1 }));
                  }
                  return out;
                },
              },
              after: r`En el electrodo izquierdo, cada $\mathrm{H_2}$ se divide en dos protones y dos electrones. Los {coral:protones} atraviesan la membrana; los electrones {blue:} no pueden, por lo que fluyen alrededor del circuito exterior y encienden la bombilla en el camino. En el electrodo derecho todos se encuentran con el oxígeno y producen agua. Es la misma reacción que quemar hidrógeno, pero se divide en dos mitades con un cable en el medio, por lo que la energía sale como electricidad en lugar de una llama.`,
            },
            {
              type: 'numeric',
              title: "Su voltaje",
              prompt: r`Usando la tabla ($E^\circ$ = +1,23 V para $\mathrm{O_2}$/$\mathrm{H_2O}$ y 0,00 V para $\mathrm{H^+}$/$\mathrm{H_2}$), ¿cuál es el voltaje estándar de una pila de combustible de hidrógeno?`,
              unit: 'V',
              answer: 1.23,
              tol: 0.005,
              explain: r`$1.23 - 0.00 = 1.23$ V. Las celdas reales entregan alrededor de 0,7 V bajo carga, por lo que se apilan en serie por cientos.`,
            },
            {
              type: 'numeric',
              title: "Mejor que un motor térmico",
              prompt: r`Para $\mathrm{H_2 + \tfrac12 O_2 \to H_2O(l)}$, $\Delta H = -286$ kJ y $\Delta G = -237$ kJ. Lo mejor que puede hacer una pila de combustible es convertir todo el $\Delta G$ en trabajo eléctrico. ¿Cuál es su máxima eficiencia, como porcentaje de $\Delta H$?`,
              unit: '%',
              answer: 83,
              tol: 1,
              explain: r`$237 / 286 \approx 83\%$. Un motor térmico que quema el mismo hidrógeno está limitado por la eficiencia de Carnot, normalmente muy por debajo del 50%, porque primero debe convertir la energía en calor (ver Calor y termodinámica).`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿De dónde viene el hidrógeno?",
              prompt: "La mayor parte del hidrógeno actual se produce a partir de gas natural, liberando CO₂. ¿Qué hace que un vehículo de pila de combustible sea realmente bajo en carbono?",
              choices: [
                { t: "Fabricar hidrógeno mediante electrólisis alimentado con electricidad renovable", ok: true },
                { t: "La pila de combustible absorbe CO₂", why: "Las pilas de combustible no capturan CO₂; se trata de cómo se produjo el hidrógeno." },
                { t: "Usando una celda de combustible más grande", why: "El tamaño no cambia el origen del hidrógeno." },
              ],
              explain: r`Una pila de combustible es tan limpia como su hidrógeno. La electrólisis con energía eólica o solar ("hidrógeno verde") cierra el círculo: agua → hidrógeno + oxígeno → agua, con la luz solar haciendo el empuje.`,
            },
          ],
          recap: [
            "Pilas de combustible: pilas galvánicas alimentadas continuamente; H₂/O₂ da 1,23 V.",
            "Eficiencia máxima ΔG/ΔH ≈ 83% para hidrógeno.",
          ],
        },
      ],
    },
  ],
};
