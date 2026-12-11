import { espectroMolecular } from '../topics/figuras-quimica-relatividad.js';
import { fix, sig } from '../lib/svg.js';
import { r, FS, pick } from './_chem.js';

// ---------- NMR: peaks [shift δ, hydrogens, neighbours] → a spectrum (x axis runs right-to-left) ----------
const binom = (n, k) => { let v = 1; for (let i = 1; i <= k; i++) v = (v * (n - k + i)) / i; return v; };
function nmrY(d, peaks) {
  let y = 0;
  for (const [c, nH, nb] of peaks) {
    const lines = nb + 1, tot = 2 ** nb;
    for (let k = 0; k < lines; k++) {
      const pos = c + (k - nb / 2) * 0.11, h = (nH * binom(nb, k)) / tot;
      y += h / (1 + ((d - pos) / 0.016) ** 2);
    }
  }
  return y;
}
function nmr(peaks, { ymax, height = 260, extraCurves = [], params, goal, solution, readout, labels, from = 6, to = 0 } = {}) {
  const top = ymax || Math.max(...peaks.map(([, nH, nb]) => nH / 2 ** nb * binom(nb, Math.floor(nb / 2)))) * 1.25;
  return {
    kind: 'graph', xmin: -from, xmax: -to, ymin: 0, ymax: top, grid: false, height, padL: 24,
    axes: { xticks: from - to > 4 ? 1 : 0.5, yticks: 0, xlabel: "desplazamiento δ (ppm)", yAt: 0, xAt: -from, xfmt: (v) => fix(-v, from - to > 4 ? 0 : 1) },
    params, goal, solution, readout,
    curves: [{ f: (x, p) => nmrY(-x, typeof peaks === 'function' ? peaks(p) : peaks), color: 'blue', n: 1200 }, ...extraCurves],
    extra: labels ? ({ plot, s }) => labels.map(([d, y, t]) => s('text', { x: plot.X(-d), y: plot.Y(y), 'text-anchor': 'middle', class: 'lbl halo-text', style: FS(13), text: t })) : undefined,
  };
}

// ---------- IR: dips [wavenumber, depth, width] (x axis runs from 4000 down to 500) ----------
function ir(dips, { height = 260 } = {}) {
  return {
    kind: 'graph', xmin: -4000, xmax: -500, ymin: 0, ymax: 105, grid: false, height, padL: 52,
    axes: { xticks: 500, yticks: 50, xlabel: "número de onda (cm⁻¹)", ylabel: "transmitancia (%)", yAt: 0, xAt: -4000, xfmt: (v) => String(-v) },
    curves: [{ f: (x) => 100 - dips.reduce((t, [c, d, w]) => t + d / (1 + ((-x - c) / w) ** 2), 0), color: 'violet', n: 900 }],
  };
}
const IR_ETHANOL = [[3350, 70, 140], [2970, 55, 30], [2900, 30, 25], [1450, 25, 20], [1050, 70, 25], [880, 30, 15]];
const IR_ACETONE = [[3005, 15, 20], [2920, 12, 20], [1715, 90, 18], [1420, 35, 20], [1360, 50, 15], [1220, 60, 20]];
const IR_HEXANE = [[2960, 80, 18], [2930, 80, 18], [2870, 60, 15], [1465, 40, 15], [1380, 25, 12], [725, 20, 10]];
const IR_ACID = [[3000, 60, 300], [1710, 90, 20], [1410, 30, 20], [1290, 50, 20], [940, 30, 30]];

// ---------- mass spectra: isotope patterns from n Cl and n Br ----------
function pattern(nCl, nBr) {
  let dist = [1];
  const conv = (a, b) => { const out = new Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => { out[i + j] += x * y; })); return out; };
  for (let i = 0; i < nCl; i++) dist = conv(dist, [0.758, 0, 0.242]);
  for (let i = 0; i < nBr; i++) dist = conv(dist, [0.507, 0, 0.493]);
  const mx = Math.max(...dist);
  return dist.map((v) => v / mx);
}
function isotopes(target) {
  const want = pattern(...target);
  return {
    kind: 'graph', xmin: -1, xmax: 9, ymin: 0, ymax: 1.15, grid: false, height: 280, padB: 50,
    axes: { xticks: 0, yticks: 0.5, ylabel: "altura relativa", yAt: 0, xAt: -1 },
    params: {
      cl: { min: 0, max: 3, step: 1, value: 0, label: "átomos de cloro", color: 'teal' },
      br: { min: 0, max: 2, step: 1, value: 0, label: "átomos de bromo", color: 'pink' },
    },
    under: ({ plot, s }) => want.map((v, k) => (v > 0.005 ? s('rect', { x: plot.X(k - 0.38), y: plot.Y(v), width: plot.X(0.76) - plot.X(0), height: plot.Y(0) - plot.Y(v), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2, 'stroke-dasharray': '5 4' }) : null)),
    extra: ({ plot, p, s }) => {
      const got = pattern(p.cl, p.br), out = [];
      got.forEach((v, k) => { if (v > 0.005) out.push(s('rect', { x: plot.X(k - 0.22), y: plot.Y(v), width: plot.X(0.44) - plot.X(0), height: plot.Y(0) - plot.Y(v), rx: 3, fill: 'var(--blue)' })); });
      for (let k = 0; k <= 8; k += 2) out.push(s('text', { x: plot.X(k), y: plot.bottom + 22, 'text-anchor': 'middle', class: 'lbl', style: FS(14), text: k ? `M+${k}` : 'M' }));
      return out;
    },
    readout: (p) => `azul: tu molécula · discontinuo: el espectro medido`,
    goal: (p) => (p.cl === target[0] && p.br === target[1] ? true : { ok: false, msg: "Las barras azules aún no coinciden con las discontinuas. Primero cuenta los picos y luego compara sus alturas." }),
    solution: { cl: target[0], br: target[1] },
  };
}

// ---------- Beer–Lambert ----------
const EPS = 11000; // L/(mol·cm), a typical dye at its peak
const cuvette = (plot, s, A) => {
  const tr = 10 ** -A;
  return [
    s('rect', { x: plot.X(1), y: plot.Y(4), width: plot.X(2) - plot.X(0), height: plot.Y(0.6) - plot.Y(4), rx: 4, fill: '#2f5bd3', 'fill-opacity': Math.min(0.92, 1 - tr * 0.92), stroke: 'var(--ink)', 'stroke-width': 2 }),
    s('line', { x1: plot.X(0), x2: plot.X(1), y1: plot.Y(2.3), y2: plot.Y(2.3), stroke: 'var(--amber)', 'stroke-width': 10 }),
    s('line', { x1: plot.X(3), x2: plot.X(5.5), y1: plot.Y(2.3), y2: plot.Y(2.3), stroke: 'var(--amber)', 'stroke-width': 10, 'stroke-opacity': tr }),
    s('circle', { cx: plot.X(6.2), cy: plot.Y(2.3), r: 20, fill: 'var(--card)', stroke: 'var(--ink)', 'stroke-width': 2.5 }),
    s('text', { x: plot.X(6.2), y: plot.Y(2.3) - 30, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-2);${FS(12)}`, text: 'detector' }),
  ];
};

// propan-2-ol with every H drawn, laid out by hand (a skeleton layout crowds the CH hydrogen between the
// two methyls). Atom order matches SMILES CC(C)O with hydrogens after: C0 C1 C2 O3, H4–6 on C0, H7 on C1,
// H8–10 on C2, H11 on O.
const PROPANOL = {
  atoms: [['C', 195, 186], ['C', 300, 186], ['C', 405, 186], ['O', 300, 118], ['H', 195, 118], ['H', 127, 186], ['H', 195, 254], ['H', 300, 254], ['H', 405, 118], ['H', 473, 186], ['H', 405, 254], ['H', 300, 52]],
  bonds: [[0, 1, 1], [1, 2, 1], [1, 3, 1], [0, 4, 1], [0, 5, 1], [0, 6, 1], [1, 7, 1], [2, 8, 1], [2, 9, 1], [2, 10, 1], [3, 11, 1]],
};

// ---------- identical slabs of solution, each letting through the same fraction (A = 0.20 each) ----------
const SLAB_T = 10 ** -0.2; // 63% of the light gets through each slab
const slabN = (t) => Math.min(5, Math.floor(Math.max(0, t) / 1.3));

// ---------- carbon dioxide's three ways to vibrate, and what each does to the dipole ----------
// each mode: displacements of [O, C, O] in x and y per unit of the oscillation, plus the oscillation rate
// (each rate is a whole number of cycles in 6 s, the animation's length, so the loop is seamless)
const CO2_MODES = [
  { name: "estiramiento simétrico", dx: [-1, 0, 1], dy: [0, 0, 0], w: Math.PI, note: "~1340 cm⁻¹ · sin absorción de infrarrojos" },
  { name: "estiramiento asimétrico", dx: [1, -1.1, 1], dy: [0, 0, 0], w: (4 * Math.PI) / 3, note: "2349 cm⁻¹ · absorbe" },
  { name: "doblar", dx: [0, 0, 0], dy: [1, -1.1, 1], w: (2 * Math.PI) / 3, note: "667 cm⁻¹ · absorbe" },
];

// ---------- time of flight: ions from acetone get the same push; the light ones arrive first ----------
// [m/z, label, share of the ions (roughly as in acetone's spectrum), colour]
const TOF_IONS = [[15, 'CH₃⁺', 0.2, 'var(--teal)'], [43, 'CH₃CO⁺', 0.5, 'var(--coral)'], [58, '(CH₃)₂CO⁺', 0.3, 'var(--blue)']];
const TOF_PULSE = 3.0; // seconds between pulses
// every pulse sends one of each ion; flight time grows as √(m/z)
const tofTime = (m) => 0.3 * Math.sqrt(m);

// ---------- why a CH2 next to a CH3 is a 1:3:3:1 quartet: the 8 ways three neighbours can point ----------
const SPLIT_COMBOS = Array.from({ length: 8 }, (_, k) => [0, 1, 2].map((b) => ((k >> b) & 1 ? 1 : -1)));
const SPLIT_STEP = 1.1; // seconds per combination

export default {
  id: 'spectroscopy',
  subject: 'physics',
  title: "Espectroscopia",
  level: "Avanzado",
  cover: 'spectroscopy',
  tagline: "Cómo ven los químicos las moléculas: absorción de luz, infrarrojos, espectros de masas y acertijos de RMN.",
  description: r`Nadie puede observar una molécula, pero los químicos rutinariamente elaboran estructuras de compuestos que nunca han visto. Hacen brillar luz de todo tipo a través de ellos y leen las pistas. Mide las concentraciones con la ley de Beer-Lambert, trate los enlaces como resortes que absorben infrarrojos, pese las moléculas y lea el cloro y el bromo de sus patrones isotópicos, luego domine la RMN: coloree hidrógenos equivalentes, prediga patrones de división y combine toda la evidencia para resolver estructuras desconocidas.`,
  prereq: "Química orgánica, y Luz y óptica",
  chapters: [
    {
      title: "Luz y Materia",
      summary: "Absorber y medir.",
      lessons: [
        {
          id: 'light',
          title: "Las moléculas se encuentran con la luz",
          summary: "Cada región sondea algo diferente",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "Una escalera de energías",
              widget: espectroMolecular,
              body: r`La luz viene en fotones de energía $E = hc/\lambda$. Las moléculas absorben un fotón sólo si coincide con la energía de algún cambio que pueden realizar, y diferentes regiones del espectro coinciden con diferentes cambios:
- La luz **ultravioleta y visible** eleva **electrones** a orbitales superiores (color),
- **infrarrojos** hace que **los enlaces vibren** (estirándose y flexionándose),
- **las microondas** hacen que las moléculas **roten**,
- **ondas de radio**, en un imán fuerte, invierten **espines nucleares** (RMN).

Por mol de fotones, $E \approx 119{,}600 / \lambda$ kJ/mol con $\lambda$ en nanómetros.`,
            },
            {
              type: 'numeric',
              title: "Luz verde",
              prompt: r`¿Cuál es la energía de un mol de fotones de 500 nm, en kJ/mol?`,
              hint: r`Un fotón: $E = \frac{hc}{\lambda} = \frac{6.63 \times 10^{-34} \times 3 \times 10^8}{500 \times 10^{-9}}$ J. Multiplica por $6.022 \times 10^{23}$ para un mol, luego divide por 1000 para kJ.`,
              unit: 'kJ/mol',
              answer: 239,
              tol: 1,
              explain: r`$119{,}600 / 500 = 239$ kJ/mol, comparable a la energía de un enlace químico débil. Es por eso que la luz visible y ultravioleta pueden impulsar la química: fotosíntesis, visión, quemaduras solares.`,
            },
            {
              type: 'mcq',
              title: "¿Qué luz para qué trabajo?",
              prompt: "Para saber qué tipos de enlaces (O–H, C=O...) contiene una molécula, ¿qué región es más útil?",
              choices: [
                { t: "infrarrojos", ok: true },
                { t: 'Radio', why: "Las ondas de radio en RMN informan sobre entornos de hidrógeno (o carbono), no directamente sobre los tipos de enlaces." },
                { t: "rayos x", why: "Los rayos X eliminan los electrones internos; Bueno para estructuras cristalinas, no para detectar rápidamente tipos de enlaces." },
              ],
              explain: r`Cada tipo de enlace vibra a su propia frecuencia característica, por lo que un espectro infrarrojo es una lista de verificación de grupos funcionales.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un fotón infrarrojo",
              prompt: r`Un enlace C=O absorbe infrarrojos a una longitud de onda de aproximadamente 5800 nm. ¿Cuál es la energía por mol de esos fotones, en kJ/mol (un decimal)?`,
              hint: r`La energía va como $\frac{1}{\lambda}$. La luz de 500 nm da 239 kJ/mol, por lo que 5800 nm da $239 \times \frac{500}{5800}$.`,
              unit: 'kJ/mol',
              answer: 20.6,
              tol: 0.2,
              explain: r`$119{,}600 / 5800 \approx 20.6$ kJ/mol, más de diez veces menos que la luz visible: suficiente para hacer vibrar un enlace, pero ni mucho menos lo suficiente como para romperlo.`,
            },
          ],
          recap: [
            "E = hc/λ; aproximadamente 119.600/λ(nm) kJ/mol.",
            "UV/visible: electrones; infrarrojos: vibraciones; microondas: rotación; radio + imán: espines nucleares.",
          ],
        },
        {
          id: 'beer',
          title: "Medición de la concentración",
          summary: "La ley de Beer-Lambert",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              title: "Más oscuro significa más",
              body: r`La luz brilla a través de una solución coloreada y una parte se absorbe. La **absorbancia** $A = \log_{10}(I_0/I)$ es proporcional a la concentración $c$ y la longitud del camino $l$:
$$A = \varepsilon\,c\,l$$
donde $\varepsilon$, la absortividad molar, es una propiedad de la sustancia a esa longitud de onda. Cada unidad de absorbancia corta la luz diez veces.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 7, ymin: 0, ymax: 4.6, grid: false, axes: false, height: 200,
                params: { c: { min: 0, max: 200, step: 5, value: 50, label: "Concentración", color: 'blue', format: (v) => `${v} µM` } },
                extra: ({ plot, p, s }) => cuvette(plot, s, (EPS * p.c * 1e-6)),
                readout: (p) => { const A = EPS * p.c * 1e-6; return `A = ${fix(A, 2)} · ${fix(100 * 10 ** -A, 1)}% de la luz pasa`; },
              },
            },
            { /*chemanim:spectroscopy.beer*/
              type: 'explain',
              kicker: "Explora",
              title: "Cortar la cubeta",
              body: r`Piensa en una muestra gruesa como una pila de rodajas finas idénticas. Cada rebanada absorbe la **misma fracción** de la luz que le llega (aquí el 37%), no la misma cantidad. Observa el haz a medida que se agregan las rodajas.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5.6, grid: false, axes: false, height: 290,
                animate: { param: 't', speed: 1, max: 7.2, loop: false },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [], n = slabN(p.t);
                  const yb = 3.5, x0 = 2.3, w = 1.1;
                  // the beam: full width and brightness entering, dimming after each slab
                  let I = 1;
                  out.push(s('rect', { x: X(0.3), y: Y(yb + 0.45), width: X(x0) - X(0.3), height: Y(yb - 0.45) - Y(yb + 0.45), fill: 'var(--amber)', opacity: 0.85 }));
                  for (let k = 0; k < 5; k++) {
                    const xa = x0 + k * w, on = k < n;
                    out.push(s('rect', { x: X(xa + 0.1), y: Y(yb + 0.9), width: X(w - 0.2) - X(0), height: Y(yb - 0.9) - Y(yb + 0.9), rx: 4, fill: on ? 'var(--violet)' : 'none', 'fill-opacity': 0.3, stroke: on ? 'var(--violet)' : 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': on ? null : '4 4' }));
                    if (on) I *= SLAB_T;
                    out.push(s('rect', { x: X(xa + w), y: Y(yb + 0.45), width: X(k === 4 ? 9.7 : xa + 2 * w) - X(xa + w), height: Y(yb - 0.45) - Y(yb + 0.45), fill: 'var(--amber)', opacity: 0.85 * I }));
                    // remaining light just after this slab, as a bar underneath
                    if (on) {
                      const bx = xa + w * 0.5, bh = 2.0 * I;
                      out.push(s('rect', { x: X(bx - 0.28), y: Y(0.55 + bh), width: X(0.56) - X(0), height: Y(0.55) - Y(0.55 + bh), fill: 'var(--amber)' }));
                      out.push(s('text', { x: X(bx), y: Y(0.55 + bh) - 5, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-2);${FS(11)}`, text: `${fix(100 * I, 0)}%` }));
                    }
                  }
                  out.push(s('rect', { x: X(1.3 - 0.28), y: Y(2.55), width: X(0.56) - X(0), height: Y(0.55) - Y(2.55), fill: 'var(--amber)' }));
                  out.push(s('text', { x: X(1.3), y: Y(2.55) - 5, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-2);${FS(11)}`, text: '100%' }));
                  out.push(s('line', { x1: X(0.6), x2: X(9.4), y1: Y(0.55), y2: Y(0.55), stroke: 'var(--axis)', 'stroke-width': 1.5 }));
                  return out;
                },
                readout: (p) => {
                  const n = slabN(p.t);
                  return `cortes: ${n} · paso de luz: ${fix(100 * SLAB_T ** n, 0)}% · absorbancia A = ${fix(0.2 * n, 2)}`;
                },
              },
              after: r`La luz de la izquierda va 100% → 63% → 40% → 25% → 16% → 10%: cada rebanada la multiplica por el mismo 0,63, por lo que la intensidad cae **exponencial** con el espesor. Tomar un logaritmo convierte esa multiplicación repetida en suma: cada rebanada suma 0,20 a la absorbancia. Es por eso que $A = \log_{10}(I_0/I)$ crece en línea recta con la longitud del camino y con la concentración (el doble de moléculas por corte es como dos cortes).`,
            },
            {
              type: 'interactive',
              title: "Alcanza una absorbancia de 0,50",
              prompt: r`Los espectrómetros son más precisos para absorbancias de alrededor de 0,2 a 1. Diluir el colorante ($\varepsilon = 11{,}000$ L/(mol·cm), cubeta de 1 cm) de modo que $A = 0.50$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 7, ymin: 0, ymax: 4.6, grid: false, axes: false, height: 200,
                params: { c: { min: 0, max: 200, step: 0.5, value: 150, label: "Concentración", color: 'blue', format: (v) => `${fix(v, 1)} µM` } },
                extra: ({ plot, p, s }) => cuvette(plot, s, EPS * p.c * 1e-6),
                readout: (p) => `A = **${fix(EPS * p.c * 1e-6, 3)}**`,
                goal: (p) => (Math.abs(EPS * p.c * 1e-6 - 0.5) <= 0.006 ? true : { ok: false, msg: EPS * p.c * 1e-6 > 0.5 ? "Todavía demasiado oscuro: diluir más." : "Demasiado pálido ahora." }),
                solution: { c: 45.5 },
              },
              explain: r`$c = A/(\varepsilon l) = 0.50 / 11{,}000 = 4.5 \times 10^{-5}$ M, aproximadamente 45 µM. En esa concentración, pasa $10^{-0.5} = 32\%$ de la luz.`,
            },
            {
              type: 'numeric',
              title: "Absorbancia de 2",
              prompt: r`¿Qué porcentaje de la luz atraviesa una muestra con absorbancia 2,0?`,
              hint: r`$A = \log_{10}\frac{I_0}{I} = 2$ significa $\frac{I_0}{I} = 100$.`,
              unit: '%',
              answer: 1,
              tol: 0.01,
              wrong: [{ v: 50, why: "La absorbancia es logarítmica: A = 2 significa un factor de 10² menos luz." }],
              explain: r`$10^{-2} = 1\%$. Con absorbancias altas, llega tan poca luz al detector que las mediciones se vuelven poco confiables, razón por la cual las muestras se diluyen.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Leer un desconocido",
              prompt: r`Se midió una línea de calibración con estándares conocidos. Una muestra desconocida tiene $A = 0.62$. Deslízate a lo largo de la línea para encontrar su concentración.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 100, ymin: 0, ymax: 1.2, height: 300, grid: false,
                axes: { xticks: 20, yticks: 0.2, xlabel: "concentración (μM)", ylabel: "absorbancia", yAt: 0, xAt: 0 },
                params: { c: { min: 0, max: 100, step: 0.5, value: 20, label: "Concentración", format: (v) => `${fix(v, 1)} µM` } },
                curves: [{ f: (x) => 0.011 * x, color: 'blue' }, { f: () => 0.62, color: 'muted', dash: true }],
                under: ({ plot, s }) => [10, 25, 40, 60, 80].map((x) => s('circle', { cx: plot.X(x), cy: plot.Y(0.011 * x + (x % 20 === 0 ? 0.008 : -0.006)), r: 5, fill: 'var(--ink-3)' })),
                points: [{ x: (p) => p.c, y: (p) => 0.011 * p.c, color: 'coral' }],
                readout: (p) => `${fix(p.c, 1)} µM → A = ${fix(0.011 * p.c, 3)}`,
                goal: (p) => (Math.abs(0.011 * p.c - 0.62) <= 0.008 ? true : { ok: false, msg: "Haga coincidir la absorbancia con 0,62." }),
                solution: { c: 56.5 },
              },
              explain: r`$0.62 / 0.011 \approx 56$ µM. Una línea de calibración creada a partir de estándares incluye automáticamente $\varepsilon$, la longitud del recorrido y cualquier peculiaridad del instrumento. Así se miden diariamente la glucosa en sangre, los contaminantes del agua y las concentraciones de proteínas.`,
            },
          ],
          recap: [
            'A = log(I₀/I) = εcl.',
            "Cada unidad de A corta la luz diez veces.",
            "Las líneas de calibración convierten la absorbancia en concentración.",
          ],
        },
        {
          id: 'ir',
          title: "Enlaces como resortes",
          summary: "Espectroscopia infrarroja",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Enlaces vibrantes",
              body: r`Un enlace se comporta como un resorte entre dos bolas. Su frecuencia de vibración aumenta con la rigidez del resorte $k$ y disminuye con las masas:
$$\tilde\nu \propto \sqrt{\frac{k}{\mu}}, \qquad \mu = \frac{m_1 m_2}{m_1 + m_2}$$
Los enlaces ligeros con hidrógeno (C – H, O – H, N – H) vibran más rápido, cerca de 3000 cm⁻¹; Los dobles enlaces rígidos como C=O se encuentran alrededor de 1700 cm⁻¹. Los espectros infrarrojos se trazan con el número de onda decreciente hacia la derecha y las absorciones como caídas.`,
              widget: ir(IR_HEXANE),
              after: r`Hexano: sólo C – H se estira (2850–2960) y se dobla (alrededor de 1460 y 1380). Sin O–H, sin C=O.`,
            },
            { /*chemanim:spectroscopy.ir*/
              type: 'explain',
              kicker: "Explora",
              title: "¿Qué vibraciones absorben?",
              body: r`Una vibración sólo puede absorber la luz infrarroja si hace que el **dipolo** de la molécula se balancee hacia adelante y hacia atrás: el campo eléctrico oscilante de la luz necesita algo eléctrico para empujar. El dióxido de carbono no tiene dipolo en reposo. Observa sus tres tipos de vibración y la flecha que muestra el dipolo en cada instante.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 6.3, grid: false, axes: false, height: 340,
                animate: { param: 't', speed: 1, max: 6, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [];
                  CO2_MODES.forEach((m, i) => {
                    const yc = 5.2 - i * 2.05, q = Math.sin(m.w * p.t), amp = 0.22;
                    const xs = [4.6, 5.6, 6.6].map((x, k) => x + m.dx[k] * amp * q), ys = [0, 1, 2].map((k) => yc + m.dy[k] * amp * 1.4 * q);
                    out.push(s('text', { x: X(0.2), y: Y(yc) - 2, class: 'lbl', style: `fill:var(--ink);${FS(12)}`, text: m.name }));
                    out.push(s('text', { x: X(0.2), y: Y(yc) + 14, class: 'lbl', style: `fill:${i ? 'var(--success)' : 'var(--ink-3)'};${FS(11)}`, text: m.note }));
                    for (const k of [0, 2]) {
                      out.push(s('line', { x1: X(xs[1]), y1: Y(ys[1]) - 3, x2: X(xs[k]), y2: Y(ys[k]) - 3, stroke: 'var(--ink)', 'stroke-width': 2.5, 'stroke-opacity': 0.7 }));
                      out.push(s('line', { x1: X(xs[1]), y1: Y(ys[1]) + 3, x2: X(xs[k]), y2: Y(ys[k]) + 3, stroke: 'var(--ink)', 'stroke-width': 2.5, 'stroke-opacity': 0.7 }));
                    }
                    xs.forEach((x, k) => out.push(s('circle', { cx: X(x), cy: Y(ys[k]), r: k === 1 ? 11 : 13, fill: k === 1 ? 'var(--ink-2)' : 'var(--coral)' })));
                    // the dipole: C carries δ+, each O δ−; its size follows how far the charges' centre moves
                    const mx = (xs[0] + xs[2]) / 2 - xs[1], my = (ys[0] + ys[2]) / 2 - ys[1];
                    const ax = 8.7, ay = yc, sc = 2.6;
                    out.push(s('circle', { cx: X(ax), cy: Y(ay), r: 3, fill: 'var(--ink-3)' }));
                    if (Math.hypot(mx, my) > 0.01) out.push(s('line', { x1: X(ax), y1: Y(ay), x2: X(ax + sc * mx), y2: Y(ay + sc * my), stroke: 'var(--violet)', 'stroke-width': 4, 'stroke-linecap': 'round' }));
                    out.push(s('text', { x: X(ax), y: Y(ay - 0.62), 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--violet);${FS(11)}`, text: i ? "oscilaciones dipolares" : "dipolo: siempre cero" }));
                  });
                  return out;
                },
              },
              after: r`En el tramo simétrico, ambos oxígenos entran y salen juntos, por lo que la molécula permanece perfectamente equilibrada: nunca aparece ningún dipolo y esta vibración es invisible al infrarrojo. Tanto el estiramiento asimétrico como la curvatura desplazan los oxígenos negativos en relación con el carbono positivo, por lo que el dipolo oscila y la molécula absorbe. La curva, a 667 cm⁻¹ (longitud de onda 15 µm), cae en la parte del infrarrojo donde la Tierra cálida irradia fuertemente: es la razón principal por la que el dióxido de carbono es un gas de efecto invernadero, mientras que $\mathrm{N_2}$ y $\mathrm{O_2}$, sin dipolo que oscilar, no lo son.`,
            },
            {
              type: 'numeric',
              title: "Hidrógeno pesado",
              prompt: r`Un estiramiento C-H absorbe a 2900 cm⁻¹. Reemplazar H con deuterio (masa 2) cambia $\mu$ de $12 \times 1/13$ a $12 \times 2/14$, con el mismo resorte. ¿Dónde absorbe C – D (cm⁻¹)?`,
              hint: r`La frecuencia es $\frac{1}{\sqrt\mu}$: multiplica 2900 por $\sqrt{\frac{12/13}{24/14}}$.`,
              unit: "centímetros⁻¹",
              answer: 2128,
              relTol: 0.01,
              wrong: [{ v: 1450, why: "Duplicar la masa de H no duplica μ, y la frecuencia es la raíz cuadrada." }],
              explain: r`$\mu_H = 0.923$, $\mu_D = 1.714$. $2900 \times \sqrt{0.923/1.714} \approx 2128$ cm⁻¹. Los químicos utilizan etiquetas de deuterio para demostrar qué hidrógenos se mueven en una reacción.`,
            },
            {
              type: 'mcq',
              title: "Leer un espectro",
              prompt: "¿Qué compuesto dio este espectro?",
              widget: ir(IR_ETHANOL),
              choices: [
                { t: "etanol", ok: true },
                { t: "acetona", why: "La acetona mostraría una fuerte caída de C=O cerca de 1715; no hay ninguno aquí." },
                { t: "hexano", why: "El hexano no tiene O–H: no hay banda ancha a 3300." },
              ],
              explain: r`La banda ancha y profunda alrededor de 3300 es un tramo O-H, ampliado por enlaces de hidrógeno; la banda fuerte cerca de 1050 es C – O. Sin C=O. Un alcohol: etanol.`,
            },
            {
              type: 'mcq',
              title: "Otro desconocido",
              prompt: "¿Y éste?",
              widget: ir(IR_ACETONE),
              choices: [
                { t: "acetona", ok: true },
                { t: "etanol", why: "No hay una banda O-H amplia cerca de 3300." },
                { t: "ácido acético", why: "Un ácido mostraría una banda O-H muy amplia (2500-3300), así como C=O." },
              ],
              explain: r`Una caída enorme y pronunciada a 1715 cm⁻¹: una cetona C=O. Sin O-H. Acetona. La banda C=O es el punto de referencia más fuerte y útil en los espectros infrarrojos.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Ambos a la vez",
              prompt: "Una banda muy amplia de 2500 a 3300 cm⁻¹ más una fuerte caída en 1710. ¿Qué grupo funcional?",
              widget: ir(IR_ACID),
              choices: [
                { t: "un ácido carboxílico", ok: true },
                { t: "un alcohol", why: "Un alcohol no tiene C=O." },
                { t: "una cetona", why: "Una cetona no tiene O-H." },
              ],
              explain: r`C=O más un O–H enormemente ampliado (los ácidos se emparejan a través de dos enlaces de hidrógeno) significa –COOH. Así es como distinguirías el ácido acético del vinagre de la acetona o el etanol en segundos.`,
            },
          ],
          recap: [
            "ν̃ ∝ √(k/μ): los enlaces rígidos y los átomos ligeros vibran más rápido.",
            "Puntos de referencia: O–H amplio ~3300, C–H ~2900, C=O sostenido ~1700, C–O ~1050.",
          ],
        },
        {
          id: 'mass',
          title: "Pesaje de moléculas",
          summary: "Espectrometría de masas",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Volar y ordenar",
              body: r`Un **espectrómetro de masas** extrae un electrón de las moléculas, generando iones positivos, y los clasifica según la relación masa-carga, $m/z$. El pico más pesado suele ser el **ion molecular**, $\mathrm{M^+}$: la masa de toda la molécula. Los picos más claros son **fragmentos**: pedazos en los que se rompió.

Los elementos también vienen como **isótopos**. El cloro es 76% $^{35}$Cl y 24% $^{37}$Cl (aproximadamente 3:1); El bromo es aproximadamente 50:50 $^{79}$Br y $^{81}$Br. Así, las moléculas que los contienen muestran grupos reveladores de picos separados por dos unidades de masa.`,
            },
            { /*chemanim:spectroscopy.mass*/
              type: 'explain',
              kicker: "Explora",
              title: "Una carrera por un tubo",
              body: r`En un espectrómetro de masas de **tiempo de vuelo**, una explosión de iones recibe exactamente el mismo impulso eléctrico. La misma energía significa que los iones ligeros vuelan más rápido (½mv² es fijo), por lo que llegan primero al detector. Aquí hay tres iones hechos de acetona.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 6, grid: false, axes: false, height: 320,
                animate: { param: 't', speed: 1, max: 18, loop: false, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [], t = p.t;
                  const x0 = 0.9, x1 = 9.2, yt = 4.6;
                  out.push(s('rect', { x: X(x0), y: Y(yt + 0.7), width: X(x1) - X(x0), height: Y(yt - 0.7) - Y(yt + 0.7), rx: 10, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2 }));
                  out.push(s('rect', { x: X(x1 - 0.1), y: Y(yt + 0.7), width: X(0.35) - X(0), height: Y(yt - 0.7) - Y(yt + 0.7), fill: 'var(--ink-2)' }));
                  out.push(s('text', { x: X(x0), y: Y(yt + 0.7) - 6, class: 'lbl', style: `fill:var(--ink-2);${FS(11)}`, text: "empujar" }));
                  out.push(s('text', { x: X(x1 + 0.1), y: Y(yt + 0.7) - 6, 'text-anchor': 'end', class: 'lbl', style: `fill:var(--ink-2);${FS(11)}`, text: 'detector' }));
                  const u = t % TOF_PULSE, pulses = Math.floor(t / TOF_PULSE);
                  TOF_IONS.forEach(([m, name, , col], k) => {
                    const f = u / tofTime(m);
                    if (f < 1) {
                      const x = x0 + 0.2 + (x1 - x0 - 0.3) * f, y = yt + (k - 1) * 0.42;
                      out.push(s('circle', { cx: X(x), cy: Y(y), r: 4 + 0.12 * m, fill: col, opacity: 0.85 }));
                      out.push(s('text', { x: X(x), y: Y(y) + 4, 'text-anchor': 'middle', class: 'lbl', style: `fill:#fff;${FS(9)}`, text: String(m) }));
                    }
                  });
                  // the record: signal against arrival time, building up pulse by pulse
                  const gx0 = 0.9, gx1 = 9.2, gy0 = 0.6, gy1 = 3.0, tmax = tofTime(64);
                  const GX = (tt) => gx0 + ((gx1 - gx0) * tt) / tmax;
                  out.push(s('path', { d: `M${X(gx0)} ${Y(gy1)}V${Y(gy0)}H${X(gx1)}`, fill: 'none', stroke: 'var(--axis)', 'stroke-width': 1.5 }));
                  out.push(s('text', { x: X(gx1), y: Y(gy0) + 16, 'text-anchor': 'end', class: 'lbl', style: `fill:var(--ink-2);${FS(11)}`, text: "hora de llegada →" }));
                  TOF_IONS.forEach(([m, name, share, col]) => {
                    const arrived = pulses + (u >= tofTime(m) ? 1 : 0), h = Math.min(1, arrived / 6) * share * (gy1 - gy0) * 1.9;
                    if (arrived > 0) {
                      out.push(s('rect', { x: X(GX(tofTime(m))) - 4, y: Y(gy0 + h), width: 8, height: Y(gy0) - Y(gy0 + h), fill: col }));
                      out.push(s('text', { x: X(GX(tofTime(m))), y: Y(gy0 + h) - 5, 'text-anchor': 'middle', class: 'lbl', style: `fill:${col};${FS(11)}`, text: `${name} ${m}` }));
                    }
                  });
                  return out;
                },
                readout: () => "El tiempo de vuelo crece con √(m/z): mide el tiempo y tendrás la masa.",
              },
              after: r`Debido a que ½mv² es el mismo para cada ion, su velocidad es $1/\sqrt{m}$ y el tiempo de vuelo es $\sqrt{m/z}$. Entonces, los tiempos se convierten directamente en masas: aquí el ion metilo (15), el ion acetilo (43, el pico más alto, el **pico base**) y la molécula completa (58, el ion molecular). Las alturas registran cuántos iones de cada masa llegaron. Cada ráfaga tarda sólo microsegundos, por lo que un instrumento real puede registrar miles de espectros por segundo.`,
            },
            {
              type: 'interactive',
              title: "Un halógeno",
              prompt: r`Las barras discontinuas muestran un grupo de iones moleculares medido. ¿Cuántos átomos de cloro y bromo contiene la molécula?`,
              widget: isotopes([1, 0]),
              explain: r`Dos picos, M y M+2, en una proporción 3:1: un átomo de cloro (75% con $^{35}$Cl, 25% con $^{37}$Cl).`,
            },
            {
              type: 'interactive',
              title: "Un grupo más duro",
              prompt: r`Ahora este grupo: M, M+2 y M+4.`,
              widget: isotopes([1, 1]),
              explain: r`Un cloro y un bromo: M (ambos isótopos ligeros), M+2 (uno pesado), M+4 (ambos pesados), en aproximadamente 3: 4: 1. Dos bromos darían 1: 2: 1, dos cloros 9: 6: 1.`,
            },
            {
              type: 'numeric',
              title: "Perder un metilo",
              prompt: r`La acetona ($\mathrm{CH_3COCH_3}$, M = 58) muestra un pico de fragmento alto en m/z 43. ¿Qué masa se perdió?`,
              answer: 15,
              wrong: [{ v: 43, why: "Ese es el fragmento que queda. ¿Qué se rompió?" }],
              explain: r`$58 - 43 = 15$: un grupo metilo ($\mathrm{CH_3}$). El ion $\mathrm{CH_3CO^+}$ restante es especialmente estable, por lo que es el pico más grande (el **pico base**).`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Dos de algo",
              prompt: r`Identifique los halógenos en este grupo.`,
              widget: isotopes([0, 2]),
              explain: r`Tres picos en 1:2:1: dos átomos de bromo, como lanzar al aire dos monedas (79 u 81 cada una). El mismo patrón binomial aparece en la división por RMN, más adelante en este curso.`,
            },
          ],
          recap: [
            "La espectrometría de masas clasifica los iones por m/z; M⁺ da la masa molar.",
            "Un Cl: M : M+2 = 3 : 1. Un Br: 1 : 1. Dos Br: 1 : 2 : 1.",
            "Los fragmentos revelan piezas de la estructura.",
          ],
        },
      ],
    },
    {
      title: "RMN",
      summary: "Escuchando núcleos de hidrógeno.",
      lessons: [
        {
          id: 'nmr-env',
          title: "Ambientes de hidrógeno",
          summary: "Una señal por tipo de H",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Imanes dentro de moléculas",
              body: r`Los núcleos de hidrógeno son pequeños imanes. En un fuerte campo magnético, absorben ondas de radio a una frecuencia que depende muy ligeramente de los electrones que los rodean. Por lo tanto, la **resonancia magnética nuclear** (RMN, la misma física que un escáner de resonancia magnética) proporciona una señal para cada **conjunto de hidrógenos equivalentes**: hidrógenos en entornos idénticos.

Los hidrógenos son equivalentes si una simetría de la molécula (o rotación libre, como en un grupo $\mathrm{CH_3}$) los intercambia.`,
            },
            {
              type: 'interactive',
              title: "Color etanol",
              prompt: r`Toca cada hidrógeno para colorearlo. Dé el mismo color a los hidrógenos equivalentes y a diferentes ambientes, diferentes colores.`,
              widget: pick({ smiles: 'CCO', explicitH: true, pick: 'H', colors: 3, h: 250, bond: 78, answer: [[3, 4, 5], [6, 7], [8]], splitMsg: "Los hidrógenos de un carbono son equivalentes: se intercambian a medida que el grupo gira.", mergeMsg: "Los hidrógenos en diferentes átomos aquí se encuentran en diferentes ambientes." }),
              explain: r`Tres entornos: $\mathrm{CH_3}$ (3 H), $\mathrm{CH_2}$ (2 H) y OH (1 H), por lo que el etanol da tres señales de RMN.`,
            },
            {
              type: 'interactive',
              title: "La simetría ayuda",
              prompt: r`Ahora propan-2-ol, $\mathrm{(CH_3)_2CHOH}$. Colorea los hidrógenos por ambiente.`,
              widget: pick({ ...PROPANOL, pick: 'H', colors: 3, h: 300, answer: [[4, 5, 6, 8, 9, 10], [7], [11]], splitMsg: "Ambos grupos metilo se encuentran en el mismo carbono en posiciones idénticas: los seis hidrógenos son equivalentes.", mergeMsg: "El CH, el OH y los metilos son tres ambientes diferentes." }),
              explain: r`Los dos grupos metilo se intercambian por la simetría especular de la molécula, por lo que los seis hidrógenos metílicos son equivalentes. Tres señales, en una proporción de 6:1:1.`,
            },
            {
              type: 'numeric',
              title: "Benceno",
              prompt: r`¿Cuántas señales de RMN da el benceno, $\mathrm{C_6H_6}$?`,
              answer: 1,
              wrong: [{ v: 6, why: "Los seis hidrógenos son equivalentes por la simetría del anillo." }],
              explain: r`Uno: la simetría séxtuple hace que cada hidrógeno sea idéntico.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Acetato de metilo",
              prompt: r`¿Cuántas señales da el acetato de metilo, $\mathrm{CH_3COOCH_3}$?`,
              answer: 2,
              wrong: [{ v: 1, why: "Los dos grupos metilo están en lugares diferentes: uno en el carbono junto al C=O y otro en el oxígeno." }],
              explain: r`Dos: el $\mathrm{CH_3}$ sobre el carbono carbonilo y el $\mathrm{CH_3}$ sobre el oxígeno. Se parecen pero tienen vecinos diferentes, por lo que resuenan en frecuencias diferentes.`,
            },
          ],
          recap: [
            "Una señal de RMN por conjunto de hidrógenos equivalentes.",
            "La simetría y la rotación libre hacen que los hidrógenos sean equivalentes.",
          ],
        },
        {
          id: 'nmr-shift',
          title: "Cambio e integración",
          summary: "Donde y que grande",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "La escala δ",
              body: r`Los electrones alrededor de un núcleo lo protegen del imán. Un vecino electronegativo aleja los electrones, **desprotegiendo** el hidrógeno, por lo que resuena con un **desplazamiento químico** más alto, $\delta$, medido en partes por millón (ppm) y representado aumentando hacia la **izquierda**:
- C–H casi nada especial: 0,9–1,5
- C–H junto a C=O: alrededor de 2,1
- C–H junto a O (como en C–O–C o C–OH): 3,3–4,1
- O–H: entre 1 y 5, a menudo amplio
- anillo de benceno H: aproximadamente 7,3; aldehído H: alrededor de 9,7

El **área** debajo de cada señal (su **integral**) es proporcional al número de hidrógenos.`,
              widget: nmr([[3.7, 3, 0], [2.1, 3, 0]], { labels: [[3.7, 3.4, 'OCH₃'], [2.1, 3.4, 'C(=O)CH₃']], ymax: 3.9 }),
              after: r`Acetato de metilo: dos singletes de igual tamaño (3 H cada uno), en 2,1 (junto a C=O) y 3,7 (junto a O).`,
            },
            {
              type: 'mcq',
              title: "¿Cuál está más a la izquierda?",
              prompt: r`En clorometano ($\mathrm{CH_3Cl}$) y metano ($\mathrm{CH_4}$), ¿cuyos hidrógenos aparecen en el δ superior?`,
              choices: [
                { t: "Clorometano: el cloro aleja los electrones (desprotege)", ok: true },
                { t: "metano", why: "Los hidrógenos del metano están bien protegidos: δ ≈ 0,2." },
              ],
              explain: r`$\mathrm{CH_3Cl}$ aparece en aproximadamente 3,1 ppm, el metano en 0,2. Cuanto más electronegativo es el vecino, más a la izquierda.`,
            },
            {
              type: 'numeric',
              title: "Integrales",
              prompt: r`Un compuesto muestra dos señales con integrales en la proporción 1:3. Tiene 8 hidrógenos en total. ¿Cuántos hidrógenos representa la señal más grande?`,
              hint: r`Divide los 8 hidrógenos en la proporción 1: 3, es decir, en cuartos.`,
              answer: 6,
              wrong: [{ v: 3, why: "La proporción es 1: 3, pero hay 8 hidrógenos: aumente la escala." }],
              explain: r`$8 \times 3/4 = 6$ y $8 \times 1/4 = 2$. Las integrales dan razones; la fórmula establece la escala.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Coincidir con el espectro",
              prompt: r`Un compuesto $\mathrm{C_2H_4O_2}$ muestra solo dos señales de RMN: un singlete de 2,1 ppm (3 H) y un singlete amplio de 11,5 ppm (1 H). ¿Qué compuesto es?`,
              choices: [
                { t: "Ácido acético, CH₃COOH", ok: true },
                { t: "Formiato de metilo, HCOOCH₃", why: "El formiato de metilo tendría un CH₃ junto a O (aproximadamente 3,8) y un H en C=O (aproximadamente 8)." },
              ],
              explain: r`Un metilo junto a C=O (2.1) y un O–H ácido muy desprotegido (10-12 ppm): ácido acético.`,
            },
          ],
          recap: [
            "Desplazamiento químico δ: los vecinos electronegativos mueven las señales hacia la izquierda (δ más alto).",
            "Las integrales son proporcionales al número de hidrógenos.",
          ],
        },
        {
          id: 'nmr-split',
          title: "Patrones de división",
          summary: "La regla n+1",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              title: "Los imanes de los vecinos",
              body: r`Cada hidrógeno siente los pequeños imanes de hidrógeno en el carbono **vecino**. Cada vecino puede apuntar a favor o en contra del campo, y cada combinación cambia ligeramente la señal. Una señal con hidrógenos vecinos equivalentes a $n$ se divide en líneas $n + 1$, con alturas del **triángulo de Pascal**: 1:1, 1:2:1, 1:3:3:1...

Es exactamente como lanzar monedas $n$: los resultados intermedios tienen más formas de ocurrir.`,
              widget: nmr((p) => [[3, 1, p.n]], { params: { n: { min: 0, max: 6, step: 1, value: 3, label: "Vecinos", control: 'buttons' } }, ymax: 1.1, from: 4, to: 2, readout: (p) => `Línea ${p.n + 1}${p.n ? 's' : ''}: ${Array.from({ length: p.n + 1 }, (_, k) => binom(p.n, k)).join(' : ')} · ${["camiseta", "doblete", "triplete", "cuarteto", "quinteto", "sexteto", "septeto"][p.n]}` }),
            },
            { /*chemanim:spectroscopy.nmr-split*/
              type: 'explain',
              kicker: "Explora",
              title: "Lanza tres monedas",
              body: r`Los protones $\mathrm{CH_2}$ del bromoetano tienen tres vecinos, los protones $\mathrm{CH_3}$. El pequeño imán de cada vecino apunta con el campo ( ↑ ) o contra él ( ↓ ), empujando ligeramente la señal $\mathrm{CH_2}$ en una dirección u otra. En una muestra de miles de millones de moléculas, todas las combinaciones ocurren con la misma frecuencia.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 6, grid: false, axes: false, height: 320,
                animate: { param: 't', speed: 1, max: 8 * SPLIT_STEP + 1.5, loop: false },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [], t = p.t;
                  const shown = Math.min(8, Math.floor(t / SPLIT_STEP) + 1), cur = SPLIT_COMBOS[Math.min(7, Math.floor(t / SPLIT_STEP))];
                  // the current combination of the three neighbours
                  cur.forEach((d, b) => {
                    const x = 3.6 + b * 1.4;
                    out.push(s('circle', { cx: X(x), cy: Y(4.9), r: 18, fill: 'var(--card)', stroke: d > 0 ? 'var(--blue)' : 'var(--coral)', 'stroke-width': 2.5 }));
                    out.push(s('text', { x: X(x), y: Y(4.9) + 7, 'text-anchor': 'middle', class: 'lbl', style: `fill:${d > 0 ? 'var(--blue)' : 'var(--coral)'};${FS(20)}`, text: d > 0 ? '↑' : '↓' }));
                  });
                  out.push(s('text', { x: X(1.2), y: Y(4.9) + 5, class: 'lbl', style: `fill:var(--ink-2);${FS(12)}`, text: "Vecinos de CH₃:" }));
                  // tally: each combination adds a block at (number up − number down)
                  const count = { '-3': 0, '-1': 0, '1': 0, '3': 0 };
                  for (let k = 0; k < shown; k++) count[SPLIT_COMBOS[k].reduce((a, b) => a + b, 0)]++;
                  const base = 0.9, bh = 0.62;
                  for (const [sum, n] of Object.entries(count)) {
                    const x = 5 + Number(sum) * 1.15;
                    for (let j = 0; j < n; j++) {
                      const isNew = j === n - 1 && Number(sum) === cur.reduce((a, b) => a + b, 0) && (t % SPLIT_STEP) < 0.5 && shown <= 8 && t < 8 * SPLIT_STEP;
                      out.push(s('rect', { x: X(x - 0.45), y: Y(base + (j + 1) * bh), width: X(0.9) - X(0), height: Y(0) - Y(bh) - 2, rx: 4, fill: isNew ? 'var(--amber)' : 'var(--violet)', opacity: 0.85 }));
                    }
                    out.push(s('text', { x: X(x), y: Y(base) + 16, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-2);${FS(12)}`, text: { '-3': '0 up', '-1': '1 up', 1: '2 up', 3: '3 up' }[sum] }));
                  }
                  out.push(s('line', { x1: X(0.9), x2: X(9.1), y1: Y(base), y2: Y(base), stroke: 'var(--axis)', 'stroke-width': 1.5 }));
                  return out;
                },
                readout: (p) => {
                  const shown = Math.min(8, Math.floor(p.t / SPLIT_STEP) + 1);
                  return shown < 8 ? `combinación ${shown} de 8` : "Las 8 combinaciones: cuatro líneas en proporción 1 : 3 : 3 : 1, un cuarteto";
                },
              },
              after: r`Sólo importa el **número** de vecinos que señalan, no cuáles. Hay una manera de tener los tres arriba, tres maneras de tener dos arriba, tres maneras de tener uno arriba y una manera de no tener ninguno: 1: 3: 3: 1, la fila del triángulo de Pascal para tres monedas. Con vecinos $n$ hay totales posibles $n + 1$, por lo tanto líneas $n + 1$. La señal $\mathrm{CH_3}$, con los dos protones $\mathrm{CH_2}$ como vecinos, obtiene 1: 2: 1: un triplete.`,
            },
            {
              type: 'interactive',
              title: "El grupo etilo",
              prompt: r`El bromoetano, $\mathrm{CH_3CH_2Br}$, tiene una señal $\mathrm{CH_2}$ en 3,4 y una señal $\mathrm{CH_3}$ en 1,7. Establezca el número de vecinos que ve cada uno para que coincida con el espectro medido (discontinuo).`,
              widget: nmr((p) => [[3.4, 2, p.a], [1.7, 3, p.b]], {
                params: { a: { min: 0, max: 4, step: 1, value: 0, label: "Vecinos de CH₂", color: 'blue' }, b: { min: 0, max: 4, step: 1, value: 0, label: "Vecinos de CH₃", color: 'teal' } },
                extraCurves: [{ f: (x) => nmrY(-x, [[3.4, 2, 3], [1.7, 3, 2]]), color: 'muted', dash: true, n: 1200 }],
                ymax: 3.3, from: 4.2, to: 1,
                readout: (p) => `CH₂: ${p.a + 1} línea${p.a ? 's' : ''} · CH₃: ${p.b + 1} línea${p.b ? 's' : ''}`,
                goal: (p) => (p.a === 3 && p.b === 2 ? true : { ok: false, msg: "Cuente los hidrógenos del carbono vecino de cada grupo." }),
                solution: { a: 3, b: 2 },
              }),
              explain: r`El $\mathrm{CH_2}$ está al lado de un $\mathrm{CH_3}$ (3 vecinos) → **cuarteto**; el $\mathrm{CH_3}$ está al lado de un $\mathrm{CH_2}$ (2 vecinos) → **triplete**. Un cuarteto más un triplete, de 2:3 de área, es la huella digital de un grupo etilo.`,
            },
            {
              type: 'mcq',
              title: "Isopropilo",
              prompt: r`En 2-bromopropano, $\mathrm{(CH_3)_2CHBr}$, ¿cómo se divide la señal CH?`,
              choices: [
                { t: "En 7 líneas (un septeto): seis H vecinas", ok: true },
                { t: "en 4 lineas", why: "Ambos grupos metilo son vecinos: 3 + 3 = 6 hidrógenos equivalentes." },
                { t: "En absoluto", why: "Tiene seis hidrógenos vecinos." },
              ],
              explain: r`Seis vecinos equivalentes → 7 líneas (1:6:15:20:15:6:1); la señal de metilo (un vecino) es un doblete. Doblete + septeto: la huella dactilar del isopropilo.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Sin vecinos",
              prompt: r`¿Por qué ambas señales de acetato de metilo, $\mathrm{CH_3COOCH_3}$, son singletes?`,
              choices: [
                { t: "Ninguno de los metilo tiene hidrógenos en el átomo vecino (carbono C=O u O)", ok: true },
                { t: "Los grupos metilo nunca se dividen", why: "El metilo en un grupo etilo es un triplete." },
                { t: "Los dos metilos se cancelan entre sí.", why: "Están demasiado separados para afectarse mutuamente; son sus vecinos inmediatos los que importan." },
              ],
              explain: r`La división proviene de hidrógenos en el carbono **adyacente** (a tres enlaces de distancia). Aquí ambos metilos están unidos a átomos sin hidrógenos, por lo que cada señal es una sola línea.`,
            },
          ],
          recap: [
            "n líneas vecinas equivalentes H → n + 1, alturas del triángulo de Pascal.",
            "Etilo: cuarteto + triplete. Isopropilo: septeto + doblete.",
          ],
        },
        {
          id: 'solve',
          title: "Resuelve la estructura",
          summary: "Juntando las pistas",
          icon: 'trophy',
          steps: [
            {
              type: 'explain',
              title: "El método de un detective",
              body: r`1. **Fórmula** (a partir de análisis y espectrometría de masas): cuente el grado de insaturación (consulte Química Orgánica).
2. **Infrarrojos**: qué grupos funcionales están presentes (¿O–H? C=O?).
3. **RMN**: cuántos entornos de hidrógeno, cuántos H hay en cada uno (integrales), cómo son vecinos entre sí (división), junto a qué están (desplazamiento).
4. Reúne las piezas y comprueba cada pista.`,
            },
            {
              type: 'mcq',
              title: "Caso 1",
              prompt: r`$\mathrm{C_3H_6O}$. IR: banda fuerte y nítida a 1715 cm⁻¹, nada cerca de 3300. RMN: un solo singlete a 2,1 ppm. ¿Qué es?`,
              widget: nmr([[2.1, 6, 0]], { ymax: 7 }),
              choices: [
                { t: "Acetona, CH₃COCH₃", ok: true },
                { t: 'Propanal, CH₃CH₂CHO', why: "Un aldehído mostraría un H cercano a 9,7 ppm y se dividiría." },
                { t: "Prop-2-en-1-ol (un alcohol con C=C)", why: "No hay banda O-H y la RMN sería compleja." },
              ],
              explain: r`C=O (1715), sin O–H; los seis hidrógenos son equivalentes, junto a C=O (2.1), sin vecinos que los divida: dos metilos en un carbonilo. Acetona.`,
            },
            {
              type: 'mcq',
              title: "Caso 2",
              prompt: r`$\mathrm{C_2H_6O}$. IR: banda ancha a 3350 cm⁻¹. RMN: triplete (3 H) en 1,2, cuarteto (2 H) en 3,7, singlete ancho (1 H) en 2,6. ¿Qué es?`,
              widget: nmr([[1.2, 3, 2], [3.7, 2, 3], [2.6, 1, 0]], { ymax: 1.6 }),
              choices: [
                { t: "etanol", ok: true },
                { t: "Éter dimetílico", why: "El dimetiléter tiene un entorno (un singlete, 6 H) y ningún O – H." },
              ],
              explain: r`O – H en el IR; un grupo etilo (triplete + cuarteto) con su $\mathrm{CH_2}$ desprotegido por oxígeno (3.7); un H. $\mathrm{CH_3CH_2OH}$ intercambiable.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Caso 3",
              prompt: r`$\mathrm{C_4H_8O_2}$. IR: banda fuerte a 1740 cm⁻¹, sin O–H. RMN: triplete (3 H) a 1,25, singlete (3 H) a 2,05, cuarteto (2 H) a 4,1. ¿Qué es?`,
              widget: nmr([[1.25, 3, 2], [2.05, 3, 0], [4.1, 2, 3]], { ymax: 3.4 }),
              choices: [
                { t: "Acetato de etilo, CH₃COOCH₂CH₃", ok: true },
                { t: "Propanoato de metilo, CH₃CH₂COOCH₃", why: "Su etil CH₂ se situaría junto a C=O (aproximadamente 2,3, cuarteto) y su OCH₃ sería un singlete cerca de 3,7." },
                { t: "ácido butanoico", why: "Un ácido mostraría un O – H amplio en ambos espectros." },
              ],
              explain: r`Un éster C=O (1740); un etilo cuyo $\mathrm{CH_2}$ está en oxígeno (cuarteto en 4,1); un metilo aislado junto a C=O (singlete en 2,05). El acetato de etilo, el olor a gota de pera de Organic Chemistry, ahora se identifica únicamente a partir de su espectro.`,
            },
          ],
          recap: [
            "Fórmula → insaturación; IR → grupos funcionales; RMN → el mapa del hidrógeno.",
            "Cada pista debe encajar en la estructura final.",
          ],
        },
      ],
    },
  ],
};
