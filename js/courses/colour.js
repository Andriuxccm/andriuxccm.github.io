import { fix } from '../lib/svg.js';
import { r, FS, bars } from './_chem.js';

// ---------- colour from a spectrum ----------
// CIE 1931 colour-matching functions (multi-lobe Gaussian fits, Wyman, Sloan & Shirley 2013)
const gp = (l, m, s1, s2) => Math.exp(-0.5 * ((l - m) / (l < m ? s1 : s2)) ** 2);
const xb = (l) => 1.056 * gp(l, 599.8, 37.9, 31) + 0.362 * gp(l, 442, 16, 26.7) - 0.065 * gp(l, 501.1, 20.4, 26.2);
const yb = (l) => 0.821 * gp(l, 568.8, 46.9, 40.5) + 0.286 * gp(l, 530.9, 16.3, 31.1);
const zb = (l) => 1.217 * gp(l, 437, 11.8, 36) + 0.681 * gp(l, 459, 26, 13.8);
function toXYZ(spec) { let X = 0, Y = 0, Z = 0; for (let l = 380; l <= 730; l += 3) { const v = spec(l); X += v * xb(l); Y += v * yb(l); Z += v * zb(l); } return [X, Y, Z]; }
const linRGB = ([X, Y, Z]) => [3.2406 * X - 1.5372 * Y - 0.4986 * Z, -0.9689 * X + 1.8758 * Y + 0.0415 * Z, 0.0557 * X - 0.204 * Y + 1.057 * Z];
const WHITE = linRGB(toXYZ(() => 1));
const gam = (c) => { c = Math.max(0, Math.min(1, c)); return c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055; };
const css = (rgb) => `rgb(${rgb.map((c) => Math.round(gam(c) * 255)).join(',')})`;
// what white light looks like after passing through something with transmission T(λ)
const seen = (T) => linRGB(toXYZ(T)).map((c, i) => c / WHITE[i]);
// the hue of an emission spectrum (brightness normalised)
const glow = (E) => { const L = linRGB(toXYZ(E)); const m = Math.max(1e-9, ...L); return L.map((c) => Math.max(0, c) / m); };
const band = (c, w, A) => (l) => A * Math.exp(-0.5 * ((l - c) / w) ** 2);
const transmit = (...bands) => (l) => 10 ** -bands.reduce((t, b) => t + b(l), 0);

// a swatch: test tube or square of colour, with a caption
const swatch = (plot, s, x, y, rgb, label, w = 1.6, hh = 2.2) => [
  s('rect', { x: plot.X(x - w / 2), y: plot.Y(y + hh / 2), width: plot.X(w) - plot.X(0), height: plot.Y(0) - plot.Y(hh), rx: 12, style: `fill:${css(rgb)}`, stroke: 'var(--ink-3)', 'stroke-width': 2 }),
  label ? s('text', { x: plot.X(x), y: plot.Y(y - hh / 2) + 22, 'text-anchor': 'middle', class: 'lbl', style: FS(13), text: label }) : null,
];
// a rainbow strip across a wavelength axis
function rainbow(plot, s, y0, y1) {
  const out = [];
  for (let l = 380; l < 730; l += 5) out.push(s('rect', { x: plot.X(l), y: plot.Y(y1), width: plot.X(l + 5.5) - plot.X(l), height: plot.Y(y0) - plot.Y(y1), style: `fill:${css(glow((x) => Math.exp(-0.5 * ((x - l - 2.5) / 4) ** 2)))}` }));
  return out;
}

// ---------- conjugated polyenes: λmax against number of C=C (fit to measured values) ----------
const polyene = (k) => 544 - 380 * Math.exp(-(k - 1) / 6.9);

// ---------- flame emission lines [nm, relative strength] ----------
const LINES = {
  Na: [[589, 1]],
  Sr: [[606, 0.5], [636, 0.6], [662, 1], [682, 0.8]],
  Ba: [[513, 0.7], [524, 1], [532, 0.8]],
  Cu: [[428, 0.8], [435, 1], [444, 0.9], [452, 0.7]],
  Li: [[610, 0.1], [671, 1]],
};
const emission = (mix) => (l) => Object.entries(mix).reduce((t, [el, n]) => t + n * LINES[el].reduce((u, [c, a]) => u + a * Math.exp(-0.5 * ((l - c) / 3) ** 2), 0), 0);

// ---------- ligand-field colours of chromium(III) ----------
const LIGANDS = [['Cl⁻', 13600], ['H₂O', 17400], ['NH₃', 21500], ['CN⁻', 26600]];

// ---------- hydrogen's visible lines: jumps down to level 2 (E_n = −13.6/n² eV) ----------
const HLINES = { 3: 656, 4: 486, 5: 434, 6: 410 };
const H_SEQ = [3, 5, 4, 3, 6, 4, 3, 5]; // the jumps, in the order they happen
const hLineCol = (l) => css(glow((x) => Math.exp(-0.5 * ((x - l) / 4) ** 2)));
const H_CYCLE = 1.6; // seconds per excite-and-fall

// ---------- the π electrons as particles in a box: a longer chain, more levels, a smaller gap ----------
const boxK = (t) => Math.min(11, 1 + Math.floor(Math.max(0, t) / 0.9)); // conjugated C=C at time t

// ---------- a Jablonski diagram: absorb at 490 nm, slide down the vibrational ladder, emit at 515 nm ----------
const JAB_COL = (l) => css(glow((x) => Math.exp(-0.5 * ((x - l) / 4) ** 2)));

export default {
  id: 'colour',
  subject: 'physics',
  title: "La química del color",
  level: "Intermedio",
  cover: 'colour',
  tagline: "Por qué las zanahorias son naranjas y el cobre azul: absorción, llamas, tintes, metales, pigmentos y brillo.",
  description: r`El color es lo que queda de la luz blanca después de que las moléculas han tomado su parte. Cada muestra de este curso se calcula a partir de un espectro real, tal como lo vería tu ojo. Elige qué luz absorbe una solución y vea su color, mezcle sales para diseñar un fuego artificial, alargue una cadena de dobles enlaces hasta que se vuelva naranja zanahoria, intercambie las moléculas alrededor de un ion metálico para cambiar su color, mezcle pigmentos, haga que las moléculas brillen y descubra por qué arde la luz ultravioleta.`,
  prereq: "Enlaces químicos, y Luz y óptica",
  chapters: [
    {
      title: "Quitando la luz",
      summary: "Absorción y colores complementarios.",
      lessons: [
        {
          id: 'absorb',
          title: "Por qué las cosas tienen color",
          summary: "Lo que falta es lo que ves.",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              title: "Restando del blanco",
              body: r`La luz blanca contiene todas las longitudes de onda, desde el violeta (400 nm) hasta el rojo (700 nm). Una molécula que absorbe algunos de ellos deja el resto, y el resto es del color que ves. Absorbe el azul y lo que queda se ve amarillo anaranjado; Absorbe el naranja y lo que queda se ve azul. El color que ves es aproximadamente el **complemento** del color absorbido.

Mueve la banda de absorción y observe la solución.`,
              widget: {
                kind: 'graph', xmin: 380, xmax: 730, ymin: -0.5, ymax: 4, grid: false, height: 300, padL: 20,
                axes: { xticks: 50, yticks: 0, xlabel: "longitud de onda (nm)", yAt: -0.5, xAt: 380 },
                params: { c: { min: 400, max: 700, step: 5, value: 450, label: "Se absorbe en", color: 'violet', format: (v) => `${v} nm` } },
                under: ({ plot, s }) => rainbow(plot, s, -0.5, 0),
                curves: [{ f: (l, p) => 2.6 * Math.exp(-0.5 * ((l - p.c) / 30) ** 2), color: 'ink' }],
                extra: ({ plot, p, s }) => swatch(plot, s, 680, 2.6, seen(transmit(band(p.c, 30, 1.2))), "parece"),
                readout: (p) => `absorbe ${p.c} nm`,
              },
            },
            {
              type: 'interactive',
              title: "Hazlo azul",
              prompt: r`La solución de sulfato de cobre se ve azul. ¿Dónde debe absorber? Mueve la banda hasta que la solución se vea claramente azul.`,
              widget: {
                kind: 'graph', xmin: 380, xmax: 730, ymin: -0.5, ymax: 4, grid: false, height: 300, padL: 20,
                axes: { xticks: 50, yticks: 0, xlabel: "longitud de onda (nm)", yAt: -0.5, xAt: 380 },
                params: { c: { min: 400, max: 700, step: 5, value: 450, label: "Se absorbe en", color: 'violet', format: (v) => `${v} nm` } },
                under: ({ plot, s }) => rainbow(plot, s, -0.5, 0),
                curves: [{ f: (l, p) => 2.6 * Math.exp(-0.5 * ((l - p.c) / 30) ** 2), color: 'ink' }],
                extra: ({ plot, p, s }) => swatch(plot, s, 680, 2.6, seen(transmit(band(p.c, 30, 1.2))), "parece"),
                readout: (p) => `absorbe ${p.c} nm`,
                goal: (p) => (p.c >= 585 && p.c <= 640 ? true : { ok: false, msg: p.c < 585 ? "Aún no es azul. El azul es lo que queda cuando se quita el extremo rojo anaranjado." : "Demasiado dentro del rojo: parece verde cian." }),
                solution: { c: 610 },
              },
              explain: r`La luz naranja absorbente (alrededor de 600 nm) deja principalmente azul y verde, que parece azul. La banda del sulfato de cobre en realidad alcanza su punto máximo más lejos, cerca de 800 nm en el infrarrojo cercano, con una cola a través del rojo, razón por la cual es de un azul cielo más pálido.`,
            },
            {
              type: 'mcq',
              title: "Hojas verdes",
              prompt: "La clorofila se absorbe fuertemente en el azul (430 nm) y el rojo (660 nm). ¿Por qué las hojas se ven verdes?",
              choices: [
                { t: "Verde, en el medio, es la luz que sobra.", ok: true },
                { t: "La clorofila absorbe la luz verde.", why: "Si absorbiera el verde, faltaría el verde." },
                { t: "Las hojas emiten luz verde.", why: "Las hojas reflejan; no brillan (en luz visible)." },
              ],
              explain: r`Absorbe ambos extremos del espectro y queda el medio, el verde. Las plantas desperdician luz verde: una de las razones por las que la fotosíntesis es sólo un pequeño porcentaje de eficiencia.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Energía de un color",
              prompt: r`Un tinte absorbe a 600 nm. ¿Qué energía, en electronvoltios, lleva cada fotón absorbido? ($E \approx 1240 / \lambda$ eV con $\lambda$ en nm.)`,
              unit: 'eV',
              answer: 2.07,
              tol: 0.01,
              explain: r`$1240 / 600 = 2.07$ eV. La luz visible abarca entre 1,8 y 3,1 eV, el rango justo para elevar electrones entre orbitales moleculares que están muy juntos.`,
            },
          ],
          recap: [
            "Color = luz blanca menos la absorbida (aproximadamente el color complementario).",
            "mi (eV) ≈ 1240 / λ (nm).",
          ],
        },
        {
          id: 'flames',
          title: "Llamas y fuegos artificiales",
          summary: "Átomos que emiten",
          icon: 'flame',
          steps: [
            {
              type: 'explain',
              title: "Átomos excitados",
              body: r`Calienta una sal metálica en una llama y los electrones de sus átomos saltan a niveles más altos, luego retroceden, emitiendo luz en algunas longitudes de onda exactas: un **espectro lineal** que es una huella digital del elemento. La línea del sodio a 589 nm da a las farolas (y a la sopa quemada) su color amarillo anaranjado; el estroncio brilla en rojo, el bario en verde y el azul cobrizo.`,
              widget: bars([['Li', 671, 'coral'], ['Sr', 662, 'coral'], ['Na', 589, 'amber'], ['Ba', 524, 'teal'], ['Cu', 435, 'blue']], { ymax: 750, yticks: 150, ylabel: "longitud de onda principal (nm)", height: 260 }),
            },
            { /*chemanim:colour.flames*/
              type: 'explain',
              kicker: "Explora",
              title: "Un salto, un color",
              body: r`El hidrógeno, el átomo más simple, muestra claramente la idea. Su electrón sólo puede ubicarse en ciertos niveles. Una colisión en el gas caliente lo levanta; cuando vuelve al nivel 2, emite un fotón cuya energía es exactamente la brecha. Observa cómo se completa el espectro.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 6.2, grid: false, axes: false, height: 330,
                animate: { param: 't', speed: 1, max: H_SEQ.length * H_CYCLE, loop: false },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [], t = p.t;
                  const EY = (n) => 1.9 + 4.0 * (1 - 4 / (n * n)) * (n > 2 ? 1 : 0); // level 2 at the bottom of the ladder, 6 near the top
                  for (let n = 2; n <= 6; n++) {
                    out.push(s('line', { x1: X(0.8), x2: X(4.6), y1: Y(EY(n)), y2: Y(EY(n)), stroke: 'var(--ink-2)', 'stroke-width': 2 }));
                    if (n < 6) out.push(s('text', { x: X(0.6), y: Y(EY(n)) + 4, 'text-anchor': 'end', class: 'lbl', style: `fill:var(--ink-3);${FS(11)}`, text: `n=${n}` }));
                    else out.push(s('text', { x: X(4.75), y: Y(EY(n)) + 4, class: 'lbl', style: `fill:var(--ink-3);${FS(11)}`, text: 'n=6' }));
                  }
                  const i = Math.min(H_SEQ.length - 1, Math.floor(t / H_CYCLE)), u = t / H_CYCLE - i, n = H_SEQ[i], lx = 1.4 + (i % 4) * 0.9;
                  // up (a collision), wait, down (a photon)
                  let ey = EY(2);
                  if (u < 0.25) ey = EY(2) + (EY(n) - EY(2)) * (u / 0.25);
                  else if (u < 0.5) ey = EY(n);
                  else if (u < 0.7) ey = EY(n) + (EY(2) - EY(n)) * ((u - 0.5) / 0.2);
                  out.push(s('line', { x1: X(lx), x2: X(lx), y1: Y(EY(2)), y2: Y(EY(n)), stroke: u < 0.5 ? 'var(--ink-3)' : hLineCol(HLINES[n]), 'stroke-width': 2, 'stroke-dasharray': '4 4' }));
                  out.push(s('circle', { cx: X(lx), cy: Y(ey), r: 7, fill: 'var(--blue)' }));
                  if (u >= 0.6 && u < 1) {
                    // the photon flies off to the right as a wiggle
                    const x0 = 4.8 + (u - 0.6) * 9, col = hLineCol(HLINES[n]), y0 = (EY(n) + EY(2)) / 2;
                    let d = '';
                    for (let k = 0; k <= 30; k++) d += `${k ? 'L' : 'M'}${X(x0 + k * 0.04).toFixed(1)} ${Y(y0 + 0.18 * Math.sin(k * 0.9)).toFixed(1)}`;
                    out.push(s('path', { d, fill: 'none', stroke: col, 'stroke-width': 3 }));
                  }
                  // the spectrum: a line appears once that jump has happened
                  const SX = (l) => 0.9 + ((l - 380) / 350) * 8.4;
                  out.push(s('rect', { x: X(0.9), y: Y(1.2), width: X(9.3) - X(0.9), height: Y(0.5) - Y(1.2), fill: '#0b0d12', rx: 4 }));
                  const seenLines = new Set(H_SEQ.slice(0, i + (u >= 0.7 ? 1 : 0)));
                  for (const m of seenLines) {
                    const l = HLINES[m];
                    out.push(s('rect', { x: X(SX(l)) - 2.5, y: Y(1.2), width: 5, height: Y(0.5) - Y(1.2), style: `fill:${hLineCol(l)}` }));
                    out.push(s('text', { x: X(SX(l)), y: Y(0.5) + 15, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-2);${FS(11)}`, text: `${l}` }));
                  }
                  out.push(s('text', { x: X(9.3), y: Y(1.2) - 6, 'text-anchor': 'end', class: 'lbl', style: `fill:var(--ink-3);${FS(11)}`, text: "longitud de onda (nm) →" }));
                  return out;
                },
                readout: (p) => {
                  const i = Math.min(H_SEQ.length - 1, Math.floor(p.t / H_CYCLE)), n = H_SEQ[i];
                  return `Saltar del nivel ${n} al nivel 2: un fotón ${HLINES[n]} nm`;
                },
              },
              after: r`Por mucho tiempo que se mire, sólo aparecen cuatro líneas visibles: roja 656, cian 486, azul 434 y violeta 410 nm, porque en lo visible sólo caen cuatro espacios desde los niveles superiores hasta el nivel 2. Los saltos más grandes dan fotones más azules (las caídas hasta el nivel 1 dan ultravioleta). Cada elemento tiene su propia escalera de niveles, por lo que su propio conjunto de líneas: un código de barras que lo identifica en una llama, un fuego artificial o una estrella lejana.`,
            },
            {
              type: 'interactive',
              title: "Diseñar un fuego artificial",
              prompt: r`Mezcla sales para hacer un fuego artificial **morado**. (Cuidado: el amarillo del sodio lo inunda todo).`,
              widget: {
                kind: 'graph', xmin: 380, xmax: 730, ymin: -0.6, ymax: 4, grid: false, height: 320, padL: 20, stackSliders: true,
                axes: { xticks: 50, yticks: 0, xlabel: "longitud de onda (nm)", yAt: -0.6, xAt: 380 },
                params: {
                  Sr: { min: 0, max: 3, step: 1, value: 0, label: "Estroncio", color: 'coral' },
                  Ba: { min: 0, max: 3, step: 1, value: 1, label: "Bario", color: 'teal' },
                  Cu: { min: 0, max: 3, step: 1, value: 0, label: "Cobre", color: 'blue' },
                  Na: { min: 0, max: 3, step: 1, value: 1, label: "sodio", color: 'amber' },
                },
                under: ({ plot, s }) => rainbow(plot, s, -0.6, -0.1),
                curves: [{ f: (l, p) => 0.9 * emission({ Sr: p.Sr, Ba: p.Ba, Cu: p.Cu, Na: p.Na * 2 })(l), color: 'ink', n: 500 }],
                extra: ({ plot, p, s }) => { const tot = p.Sr + p.Ba + p.Cu + p.Na; return tot ? [s('circle', { cx: plot.X(660), cy: plot.Y(2.9), r: 34, style: `fill:${css(glow(emission({ Sr: p.Sr, Ba: p.Ba, Cu: p.Cu, Na: p.Na * 2 })))}`, stroke: 'var(--ink-3)', 'stroke-width': 2 })] : []; },
                readout: (p) => (p.Sr + p.Ba + p.Cu + p.Na ? "El círculo muestra el color mezclado." : "Agrega algunas sales."),
                goal: (p) => {
                  const [R, G, B] = glow(emission({ Sr: p.Sr, Ba: p.Ba, Cu: p.Cu, Na: p.Na * 2 }));
                  if (p.Sr + p.Ba + p.Cu + p.Na === 0) return { ok: false, msg: "Agrega algunas sales." };
                  return R > 0.55 && B > 0.55 && G < 0.3 ? true : { ok: false, msg: G >= 0.3 ? "Demasiado amarillo o verde en la mezcla." : "El morado necesita tanto rojo como azul." };
                },
                solution: { Sr: 2, Ba: 0, Cu: 2, Na: 0 },
              },
              explain: r`Estroncio (rojo) más cobre (azul), sin sodio ni bario. El violeta es el color más duro de los fuegos artificiales: los compuestos de cobre se descomponen con las llamas calientes y un rastro de contaminación por sodio hace que todo se vuelva amarillento.`,
            },
            {
              type: 'numeric',
              title: "El fotón de sodio",
              prompt: r`¿Cuál es la energía de un fotón de 589 nm en eV? (Dos decimales).`,
              unit: 'eV',
              answer: 2.11,
              tol: 0.01,
              explain: r`$1240 / 589 = 2.11$ eV: exactamente la brecha entre los niveles de sodio 3s y 3p.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Helio del sol",
              prompt: "En 1868, los astrónomos vieron una línea amarilla a 587,6 nm en la luz del sol que no coincidía con ningún elemento conocido. ¿Qué resultó ser?",
              choices: [
                { t: "Helio, descubierto en el Sol antes de ser encontrado en la Tierra", ok: true },
                { t: "sodio", why: "Las líneas del sodio están en 589,0 y 589,6 nm: cercanas, pero considerablemente diferentes." },
                { t: "Un fallo en el telescopio", why: "La línea era real y reproducible." },
              ],
              explain: r`El helio, que recibe su nombre del griego *helios*, Sol, se encontró en la Tierra recién en 1895. Los espectros lineales son tan exactos que identifican elementos en todo el universo.`,
            },
          ],
          recap: [
            "Los átomos calientes emiten líneas nítidas: huellas dactilares de elementos.",
            "Fuegos artificiales: rojo Sr, amarillo Na, verde Ba, azul Cu.",
          ],
        },
      ],
    },
    {
      title: "Moléculas con color",
      summary: "Tintes, metales y pigmentos.",
      lessons: [
        {
          id: 'conjugation',
          title: "Tintes conjugados",
          summary: "Cadenas más largas, longitudes de onda más largas",
          icon: 'link',
          steps: [
            {
              type: 'explain',
              title: "Electrones en una pista más larga",
              body: r`En una cadena de enlaces simples y dobles alternos (un sistema **conjugado**), los electrones π se distribuyen a lo largo de toda la cadena, como partículas en una caja. Una caja más larga significa niveles de energía más espaciados, por lo que la brecha entre el orbital más lleno y el más bajo vacío se reduce, y la molécula absorbe longitudes de onda **más largas**.

El eteno (un C=C) absorbe sólo en el ultravioleta lejano. Añade dobles enlaces y la absorción marcha hacia lo visible:`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 12, ymin: 150, ymax: 520, height: 300, grid: false,
                axes: { xticks: 1, yticks: 50, xlabel: "enlaces C=C conjugados", ylabel: "λ absorbido (nm)", yAt: 150, xAt: 0 },
                curves: [{ f: (k) => polyene(k), color: 'violet', from: 1, to: 11.5 }, { f: () => 400, color: 'muted', dash: true }],
                points: [[1, 165], [2, 217], [3, 258], [4, 290], [5, 334], [6, 364], [8, 410], [11, 452]].map(([k, v]) => ({ x: () => k, y: () => v, color: 'coral' })),
                extra: ({ plot, s }) => [s('text', { x: plot.X(0.3), y: plot.Y(400) - 8, class: 'lbl halo-text', style: `fill:var(--ink-3);${FS(13)}`, text: "la luz visible comienza" })],
              },
              after: r`Los puntos son valores medidos para polienos; la curva es un ajuste. Alrededor de ocho a diez dobles enlaces conjugados la absorción pasa a lo visible.`,
            },
            { /*chemanim:colour.conjugation*/
              type: 'explain',
              kicker: "Explora",
              title: "Estirar la caja",
              body: r`Cada doble enlace adicional alarga la caja y agrega dos electrones π más. Los niveles de energía de una partícula en una caja van como $n^2/L^2$: estira la caja y cada nivel cae y se amontona. Los electrones llenan los niveles de dos en dos. Observa el espacio entre el nivel superior lleno y el primero vacío.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 6.4, grid: false, axes: false, height: 340,
                animate: { param: 't', speed: 0.9, max: 10.5, loop: false },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [], k = boxK(p.t), N = 2 * k, L = N + 1;
                  // the chain: 2k carbons, alternating double and single bonds
                  const step = 8.6 / 22, x0 = 5 - (step * (N - 1)) / 2;
                  for (let j = 0; j < N - 1; j++) {
                    const xa = x0 + j * step, xb = xa + step, ya = 5.75 + (j % 2 ? 0.18 : -0.18), yb = 5.75 + (j % 2 ? -0.18 : 0.18);
                    out.push(s('line', { x1: X(xa), y1: Y(ya), x2: X(xb), y2: Y(yb), stroke: 'var(--ink)', 'stroke-width': 2.5 }));
                    if (j % 2 === 0) {
                      // the second line of a double bond: parallel, on the inside of the zig-zag, a little shorter
                      const px = X(xa), py = Y(ya), qx = X(xb), qy = Y(yb), len = Math.hypot(qx - px, qy - py), nx = (-(qy - py) / len) * 6, ny = ((qx - px) / len) * 6;
                      out.push(s('line', { x1: px + nx + (qx - px) * 0.15, y1: py + ny + (qy - py) * 0.15, x2: qx + nx - (qx - px) * 0.15, y2: qy + ny - (qy - py) * 0.15, stroke: 'var(--ink)', 'stroke-width': 2.5 }));
                    }
                  }
                  // the box and its levels (E ∝ n²/L²), scaled so ethene's first empty level sits near the top
                  const EY = (n) => 0.45 + (4.5 * (n * n) / (L * L)) / (4 / 9);
                  const bx0 = 5 - (step * N) / 2 - 0.1, bx1 = 5 + (step * N) / 2 + 0.1;
                  out.push(s('path', { d: `M${X(bx0)} ${Y(5.15)}V${Y(0.35)}H${X(bx1)}V${Y(5.15)}`, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2 }));
                  for (let n = 1; n <= k + 1; n++) {
                    const filled = n <= k, y = EY(n);
                    out.push(s('line', { x1: X(bx0 + 0.15), x2: X(bx1 - 0.15), y1: Y(y), y2: Y(y), stroke: filled ? 'var(--blue)' : 'var(--coral)', 'stroke-width': 2 }));
                    if (filled) for (const dx of [-0.12, 0.12]) out.push(s('circle', { cx: X(5 + dx), cy: Y(y), r: 3.5, fill: 'var(--blue)' }));
                  }
                  const yH = EY(k), yL = EY(k + 1);
                  out.push(s('line', { x1: X(bx1 + 0.35), x2: X(bx1 + 0.35), y1: Y(yH), y2: Y(yL), stroke: 'var(--violet)', 'stroke-width': 3 }));
                  out.push(s('text', { x: X(bx1 + 0.5), y: Y((yH + yL) / 2) + 5, class: 'lbl halo-text', style: `fill:var(--violet);${FS(13)}`, text: "brecha" }));
                  return out;
                },
                readout: (p) => {
                  const k = boxK(p.t);
                  return `${k} conjugado C=C · ${2 * k} electrones π · absorbe aproximadamente a ${fix(polyene(k), 0)} nm (medido)`;
                },
              },
              after: r`Dos cosas suceden a la vez a medida que la cadena crece: los niveles se hunden y se amontonan ($1/L^2$), y hay más electrones para llenarlos, por lo que el nivel superior lleno sube en la escalera. El efecto neto es una brecha cada vez menor entre el orbital lleno más alto y el orbital vacío más bajo, por lo que fotones más pequeños, de longitud de onda más larga, son suficientes para levantar un electrón. El cuadro simple exagera el efecto (las cadenas reales tienen longitudes de enlace alternas), por lo que las longitudes de onda citadas son medidas, pero la tendencia es exactamente correcta.`,
            },
            {
              type: 'interactive',
              title: "Naranja zanahoria",
              prompt: r`El β-caroteno, el pigmento de las zanahorias, absorbe la luz azul cerca de 450 nm. Alarga la cadena hasta que la molécula se vea naranja.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5, grid: false, axes: false, height: 230,
                params: { k: { min: 1, max: 12, step: 1, value: 3, label: 'C=C bonds', control: 'slider' } },
                extra: ({ plot, p, s }) => {
                  const out = [], n = 2 * p.k, dx = Math.min(0.5, 8.4 / n);
                  let d = `M${plot.X(0.8)} ${plot.Y(3.6)}`;
                  for (let i = 1; i <= n; i++) d += `L${plot.X(0.8 + i * dx)} ${plot.Y(i % 2 ? 4.2 : 3.6)}`;
                  out.push(s('path', { d, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3, 'stroke-linejoin': 'round' }));
                  for (let i = 0; i < n; i += 2) {
                    const x1 = 0.8 + i * dx, y1 = 3.6, x2 = 0.8 + (i + 1) * dx, y2 = 4.2, ox = 0.06, oy = -0.18;
                    out.push(s('line', { x1: plot.X(x1 + ox), y1: plot.Y(y1 + oy), x2: plot.X(x2 + ox), y2: plot.Y(y2 + oy), stroke: 'var(--ink)', 'stroke-width': 3 }));
                  }
                  out.push(...swatch(plot, s, 5, 1.4, seen(transmit(band(polyene(p.k), 35, 1.4))), null, 3.2, 1.6));
                  return out;
                },
                readout: (p) => `${p.k} conjugado C=C · absorbe a **${fix(polyene(p.k), 0)} nm**`,
                goal: (p) => (polyene(p.k) >= 440 && polyene(p.k) <= 470 ? true : { ok: false, msg: polyene(p.k) < 440 ? "Sigue absorbiendo demasiado hacia el ultravioleta: el color es demasiado pálido." : "Ahora se absorbe demasiado en el verde: se ve rojo." }),
                solution: { k: 11 },
              },
              explain: r`Once dobles enlaces conjugados: la cadena del β-caroteno absorbe la luz azul-violeta (aproximadamente 450 nm), dejando amarillo, naranja y rojo. El licopeno, el rojo de los tomates, tiene la misma longitud de cadena pero se absorbe un poco más hacia afuera.`,
            },
            {
              type: 'mcq',
              title: "Ver en color",
              prompt: "La retina, la molécula del ojo, absorbe la luz visible sólo cuando está unida a su proteína. Por sí solo absorbe a 380 nm. ¿Qué hace probablemente la vinculación?",
              choices: [
                { t: "Distribuye más los electrones π, desplazando la absorción a longitudes de onda más largas.", ok: true },
                { t: "Rompe la cadena conjugada", why: "Romper la conjugación impulsaría la absorción aún más hacia los rayos UV." },
                { t: "Hace que la retina emita luz.", why: "La visión se basa en la absorción, seguida de un cambio de forma." },
              ],
              explain: r`La retina se une a través de un nitrógeno que se carga positivamente, extendiendo la conjugación; Los alrededores de la proteína luego ajustan la absorción a 420 nm (conos azules), 530 (verde), 560 (rojo) o 500 nm (bastones). Misma molécula, cuatro colores.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Brecha cada vez menor",
              prompt: r`Usando $E \approx 1240/\lambda$ eV, ¿en cuánto (en eV) se reduce la brecha energética al pasar de butadieno (217 nm) a β-caroteno (452 nm)? (Dos decimales).`,
              unit: 'eV',
              answer: 2.97,
              tol: 0.02,
              explain: r`$1240/217 = 5.71$ eV; $1240/452 = 2.74$ eV. La brecha se reduce aproximadamente 2,97 eV, más de la mitad, a medida que la caja se hace más larga.`,
            },
          ],
          recap: [
            "Los electrones π conjugados se comportan como partículas en una caja.",
            "Conjugación más larga → espacio más pequeño → longitud de onda más larga absorbida.",
            "~10 C=C conjugados llegan a lo visible (zanahorias, tomates).",
          ],
        },
        {
          id: 'metals',
          title: "Colores de metales de transición",
          summary: "Dividiendo los orbitales d",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Los ligandos dividen los niveles.",
              body: r`Un ion de metal de transición en solución está rodeado por moléculas o iones llamados **ligandos** (agua, amoniaco, cloruro...). Sus electrones empujan los cinco orbitales d del metal de manera desigual, dividiéndolos en dos grupos separados por una energía $\Delta$. Un electrón que salta a través de ese espacio absorbe luz de longitud de onda $\lambda = hc/\Delta$ y el complejo adquiere color.

Diferentes ligandos dividen los niveles en diferentes cantidades (la **serie espectroquímica**): aproximadamente $\mathrm{I^- < Cl^- < H_2O < NH_3 < CN^-}$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5, grid: false, axes: false, height: 260,
                params: { L: { min: 0, max: 3, step: 1, value: 1, label: "ligando", format: (v) => LIGANDS[v][0] } },
                extra: ({ plot, p, s }) => {
                  const D = LIGANDS[p.L][1], lam = 1e7 / D, gap = 0.8 + (D - 12000) / 6000;
                  const out = [];
                  const lvl = (x, y, n) => { for (let k = 0; k < n; k++) out.push(s('line', { x1: plot.X(x + k * 0.8), x2: plot.X(x + k * 0.8 + 0.6), y1: plot.Y(y), y2: plot.Y(y), stroke: 'var(--ink)', 'stroke-width': 4 })); };
                  lvl(0.6, 1.0, 3); lvl(1.0, 1.0 + gap, 2);
                  out.push(s('path', { d: `M${plot.X(3.4)} ${plot.Y(1.0)}V${plot.Y(1.0 + gap) + 6}`, stroke: 'var(--violet)', 'stroke-width': 3, 'marker-end': 'url(#arrow-violet)' }));
                  out.push(s('text', { x: plot.X(3.6), y: plot.Y(1 + gap / 2) + 5, class: 'lbl', style: `fill:var(--violet);${FS(15)}`, text: 'Δ' }));
                  out.push(...swatch(plot, s, 7.4, 2.6, seen(transmit(band(lam, 45, 1.1))), `absorbe ${fix(lam, 0)} nm`, 2.6, 2.6));
                  return out;
                },
                readout: (p) => `[Cr(${LIGANDS[p.L][0]})₆]: Δ = ${LIGANDS[p.L][1].toLocaleString('es-ES')} cm⁻¹`,
              },
              after: r`Cromo (III) con seis de cada ligando. (Los espectros reales tienen dos bandas; se muestra una).`,
            },
            {
              type: 'interactive',
              title: "Hazlo amarillo",
              prompt: r`¿Qué ligando hace que el complejo de cromo absorba la luz azul (440–480 nm), de modo que luzca de color amarillo anaranjado?`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5, grid: false, axes: false, height: 200,
                params: { L: { min: 0, max: 3, step: 1, value: 1, label: "ligando", format: (v) => LIGANDS[v][0] } },
                extra: ({ plot, p, s }) => swatch(plot, s, 5, 2.6, seen(transmit(band(1e7 / LIGANDS[p.L][1], 45, 1.1))), `absorbe ${fix(1e7 / LIGANDS[p.L][1], 0)} nm`, 3, 2.6),
                readout: (p) => `con ${LIGANDS[p.L][0]}`,
                goal: (p) => { const lam = 1e7 / LIGANDS[p.L][1]; return lam >= 440 && lam <= 480 ? true : { ok: false, msg: lam > 480 ? "Absorber demasiado hacia el rojo: necesitas un ligando de campo más fuerte." : "Eso absorbe principalmente ultravioleta: demasiado pálido." }; },
                solution: { L: 2 },
              },
              explain: r`Amoníaco: $\Delta = 21{,}500$ cm⁻¹ significa $\lambda = 10^7/21{,}500 = 465$ nm, absorbiendo azul y dejando amarillo. Las sales $\mathrm{[Cr(NH_3)_6]^{3+}}$ son amarillas, mientras que $\mathrm{[Cr(H_2O)_6]^{3+}}$ es violeta.`,
            },
            {
              type: 'mcq',
              title: "Azul más profundo",
              prompt: "Añade amoníaco a una solución de sulfato de cobre de color azul pálido y se volverá azul real intenso. ¿Por qué?",
              choices: [
                { t: "El amoníaco reemplaza el agua alrededor del Cu²⁺, aumentando Δ y desplazando la absorción del infrarrojo cercano al naranja.", ok: true },
                { t: "El amoníaco es azul.", why: "La solución de amoníaco es incolora." },
                { t: "El cobre se oxida.", why: "Sigue siendo Cu²⁺; sólo cambian sus ligandos." },
              ],
              explain: r`$\mathrm{[Cu(H_2O)_6]^{2+}}$ absorbe principalmente más allá de 700 nm, por lo que es de un azul pálido. $\mathrm{[Cu(NH_3)_4(H_2O)_2]^{2+}}$ absorbe fuertemente cerca de 600 nm (naranja), lo que deja un azul intenso.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Zinc incoloro",
              prompt: r`Los compuestos de zinc (II) son blancos o incoloros, aunque el zinc está al lado del cobre. Zn²⁺ tiene un conjunto completo de diez electrones d. ¿Por qué no hay color?`,
              choices: [
                { t: "Cada orbital d está lleno, por lo que ningún electrón puede cruzar el espacio.", ok: true },
                { t: "El zinc no tiene orbitales d.", why: "Los tiene, todos llenos." },
                { t: "Los iones de zinc absorben todos los colores por igual.", why: "No absorben ninguna luz visible." },
              ],
              explain: r`Un salto d – d necesita un espacio vacío en el conjunto superior. Con $d^{10}$ (Zn²⁺) o $d^0$ (Sc³⁺, Ti⁴⁺) no hay dónde saltar, por lo que esos iones son incoloros. El dióxido de titanio, $d^0$, es el blanco brillante de la pintura.`,
            },
          ],
          recap: [
            "Los ligandos dividen los orbitales d del metal por Δ; Se absorbe λ = hc/Δ.",
            "Ligandos de campo más fuerte (NH₃, CN⁻) → Δ más grande → λ más corto absorbidos.",
            "Los iones d⁰ y d¹⁰ son incoloros.",
          ],
        },
        {
          id: 'pigments',
          title: "Mezcla de pigmentos",
          summary: "Color sustractivo",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              title: "Cada uno le da un mordisco",
              body: r`Mezclar pinturas es **sustractivo**: cada pigmento absorbe su propia parte del espectro, y solo la luz que escapa de todos ellos llega al ojo. Las transmisiones se multiplican. El amarillo (absorbe el azul) y el cian (absorbe el rojo) dejan solo el verde en el medio: es por eso que la pintura azul y amarilla produce verde.`,
            },
            {
              type: 'interactive',
              title: "Mezclar un verde",
              prompt: r`Mezcle pigmento amarillo y cian hasta que la pintura tenga un color verde claro.`,
              widget: {
                kind: 'graph', xmin: 380, xmax: 730, ymin: -0.6, ymax: 3, grid: false, height: 300, padL: 20, stackSliders: true,
                axes: { xticks: 50, yticks: 0, xlabel: "longitud de onda (nm)", yAt: -0.6, xAt: 380 },
                params: {
                  y: { min: 0, max: 2, step: 0.1, value: 0.2, label: "amarillo", color: 'amber' },
                  c: { min: 0, max: 2, step: 0.1, value: 1.4, label: "cian", color: 'teal' },
                },
                under: ({ plot, s }) => rainbow(plot, s, -0.6, -0.1),
                curves: [{ f: (l, p) => 2 * transmit(band(440, 35, p.y), band(640, 45, p.c))(l), color: 'ink' }],
                extra: ({ plot, p, s }) => swatch(plot, s, 680, 2.62, seen(transmit(band(440, 35, p.y), band(640, 45, p.c))), null, 70, 0.6),
                readout: () => "curva negra: luz que atraviesa ambos pigmentos",
                goal: (p) => { const [R, G, B] = seen(transmit(band(440, 35, p.y), band(640, 45, p.c))); return G > 0.35 && R < 0.5 * G && B < 0.5 * G ? true : { ok: false, msg: B >= 0.5 * G ? "Demasiado azul: más pigmento amarillo." : R >= 0.5 * G ? "Demasiado rojo pasando: más cian." : "Demasiado oscuro." }; },
                solution: { y: 1.2, c: 1.4 },
              },
              explain: r`Con suficiente de ambos, sólo sobrevive la mitad del espectro: el verde. Las impresoras mezclan tintas cian, magenta y amarilla según el mismo principio; cada tinta elimina un tercio del espectro.`,
            },
            {
              type: 'mcq',
              title: "Los tres",
              prompt: "¿Qué pasa si mezclas mucho pigmento cian, magenta y amarillo?",
              choices: [
                { t: "Casi negro: casi todas las longitudes de onda son absorbidas por una de ellas", ok: true },
                { t: "blanco", why: "Eso es mezclar luces de colores (aditivo). Los pigmentos se restan." },
                { t: "gris verdoso", why: "Magenta elimina el verde que de otro modo sobreviviría." },
              ],
              explain: r`Cada uno resta un tercio del espectro; juntos no dejan casi nada: un barro casi negro. (Las impresoras agregan tinta negra real, K en CMYK, para obtener negros nítidos).`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El primer azul sintético",
              prompt: "El azul de Prusia, el primer pigmento sintético moderno (Berlín, alrededor de 1706), es hierro (II) y hierro (III) unidos mediante cianuro. ¿De dónde viene su intenso color?",
              choices: [
                { t: "Un electrón que salta de Fe (II) a un Fe (III) vecino absorbe luz roja anaranjada", ok: true },
                { t: "Una larga cadena de carbonos conjugados.", why: "El azul de Prusia es inorgánico: no tiene cadenas de polieno." },
                { t: "Impurezas de cobre", why: "Es cianuro de hierro puro." },
              ],
              explain: r`Esta **transferencia de carga de intervalo** absorbe fuertemente alrededor de 700 nm, dando un azul profundo que es mucho más intenso que los colores d–d ordinarios. Antes, los pigmentos azules procedían del lapislázuli molido (ultramar), que valía más que el oro.`,
            },
          ],
          recap: [
            "Los pigmentos se restan: sus transmisiones se multiplican.",
            "Amarillo + cian → verde; C + M + Y → casi negro.",
          ],
        },
      ],
    },
    {
      title: "Luz apagada",
      summary: "Moléculas brillantes y rayos UV.",
      lessons: [
        {
          id: 'glow',
          title: "Moléculas brillantes",
          summary: "Fluorescencia y quimioluminiscencia.",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "En azul, verde",
              body: r`Algunas moléculas, después de absorber la luz, devuelven parte de la energía en forma de luz: **fluorescencia**. Siempre se pierde primero un poco de energía debido a las vibraciones, por lo que la luz emitida tiene una longitud de onda **más larga** que la luz absorbida (el **desplazamiento de Stokes**). La fluoresceína (en resaltadores y tintes de calco) absorbe el azul cerca de 490 nm y emite verde cerca de 515 nm.`,
              widget: {
                kind: 'graph', xmin: 380, xmax: 730, ymin: -0.5, ymax: 1.2, grid: false, height: 260, padL: 20,
                axes: { xticks: 50, yticks: 0, xlabel: "longitud de onda (nm)", yAt: -0.5, xAt: 380 },
                under: ({ plot, s }) => rainbow(plot, s, -0.5, -0.05),
                curves: [{ f: (l) => Math.exp(-0.5 * ((l - 490) / 18) ** 2), color: 'blue' }, { f: (l) => 0.85 * gp(l, 515, 14, 28), color: 'teal' }],
                extra: ({ plot, s }) => [s('text', { x: plot.X(455), y: plot.Y(1.05), 'text-anchor': 'middle', class: 'lbl halo-text', style: `fill:var(--blue);${FS(13)}`, text: "absorbido" }), s('text', { x: plot.X(570), y: plot.Y(0.75), 'text-anchor': 'middle', class: 'lbl halo-text', style: `fill:var(--teal);${FS(13)}`, text: "emitido" })],
              },
            },
            { /*chemanim:colour.glow*/
              type: 'explain',
              kicker: "Explora",
              title: "Donde va la energía",
              body: r`Cada nivel electrónico de una molécula viene con una escalera de niveles **vibratorios**: la molécula también puede estar temblando. Siga la fluoresceína a través de un ciclo de absorción y emisión de luz.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 6, grid: false, axes: false, height: 320,
                animate: { param: 't', speed: 1, max: 5, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [], u = (p.t % 5) / 5;
                  const S0 = 0.9, S1 = 4.0, vib = 0.18;
                  // the two electronic levels, each with its vibrational ladder
                  for (const [base, name] of [[S0, "estado fundamental"], [S1, "estado excitado"]]) {
                    for (let v = 0; v < 5; v++) out.push(s('line', { x1: X(2.2), x2: X(7.8), y1: Y(base + v * vib), y2: Y(base + v * vib), stroke: 'var(--ink-2)', 'stroke-width': v ? 1 : 2.5, 'stroke-opacity': v ? 0.5 : 1 }));
                    out.push(s('text', { x: X(2.05), y: Y(base) + 4, 'text-anchor': 'end', class: 'lbl', style: `fill:var(--ink-2);${FS(12)}`, text: name }));
                  }
                  const blue = JAB_COL(490), green = JAB_COL(515);
                  // phases: absorb (u 0–0.2), relax down the ladder (0.2–0.55), wait (0.55–0.65), emit (0.65–0.85), relax again (0.85–1)
                  let ex = 3.4, ey = S0;
                  if (u < 0.2) { ey = S0 + (S1 + 2 * vib - S0) * (u / 0.2); }
                  else if (u < 0.55) { const f = (u - 0.2) / 0.35; ex = 3.4 + 1.2 * f; ey = S1 + 2 * vib * (1 - Math.floor(f * 2.999) / 2); }
                  else if (u < 0.65) { ex = 4.6; ey = S1; }
                  else if (u < 0.85) { const f = (u - 0.65) / 0.2; ex = 4.6 + 1.0 * f; ey = S1 + (S0 + 2 * vib - S1) * f; }
                  else { const f = (u - 0.85) / 0.15; ex = 5.6; ey = S0 + 2 * vib * (1 - Math.floor(f * 2.999) / 2); }
                  // arrows already travelled
                  if (u >= 0.2) out.push(s('line', { x1: X(3.4), x2: X(3.4), y1: Y(S0), y2: Y(S1 + 2 * vib), stroke: blue, 'stroke-width': 4 }));
                  if (u >= 0.85) out.push(s('line', { x1: X(5.6), x2: X(5.6), y1: Y(S1), y2: Y(S0 + 2 * vib), stroke: green, 'stroke-width': 4 }));
                  out.push(s('circle', { cx: X(ex), cy: Y(ey), r: 7, fill: 'var(--ink)' }));
                  // incoming and outgoing photons
                  const wig = (xA, yA, col) => {
                    let d = '';
                    for (let k = 0; k <= 26; k++) d += `${k ? 'L' : 'M'}${X(xA + k * 0.045).toFixed(1)} ${Y(yA + 0.16 * Math.sin(k * 0.95)).toFixed(1)}`;
                    out.push(s('path', { d, fill: 'none', stroke: col, 'stroke-width': 3 }));
                  };
                  if (u < 0.2) wig(0.4 + 1.6 * (u / 0.2), 2.6, blue);
                  if (u >= 0.65 && u < 1) wig(6.3 + 2.3 * ((u - 0.65) / 0.35), 2.6, green);
                  out.push(s('text', { x: X(1.0), y: Y(3.2), 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--blue);${FS(12)}`, text: "en: 490 nm" }));
                  out.push(s('text', { x: X(8.9), y: Y(3.2), 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--success);${FS(12)}`, text: "salida: 515 nm" }));
                  return out;
                },
                readout: (p) => {
                  const u = (p.t % 5) / 5;
                  return u < 0.2 ? "Un fotón azul levanta un electrón y la molécula comienza a temblar." : u < 0.65 ? "En picosegundos, la sacudida se transmite en forma de calor." : u < 0.85 ? "Unos nanosegundos más tarde: un fotón verde, más pequeño que el azul." : "De nuevo en el estado fundamental, temblando un poco; ese calor también se va.";
                },
              },
              after: r`La flecha de absorción {blue:} es más larga que la {flecha de emisión}: parte de la energía se escapa en forma de vibración (calor) en ambos extremos, por lo que la luz que sale siempre tiene menos energía y una longitud de onda más larga que la luz que entra. Esa diferencia es el desplazamiento de Stokes (dibujado aquí mucho más grande que el 5% de la fluoresceína para que pueda ver los pasos). Es lo que hace que la fluorescencia sea tan útil: los filtros pueden bloquear la luz azul que entra y dejar pasar sólo el brillo verde que sale.`,
            },
            {
              type: 'numeric',
              title: "Energía perdida",
              prompt: r`La proteína verde fluorescente (GFP), procedente de medusas, en la forma utilizada en la mayoría de los laboratorios, absorbe a 488 nm y emite a 509 nm. ¿Qué porcentaje de la energía de cada fotón se pierde en forma de calor? (Un decimal.)`,
              unit: '%',
              answer: 4.1,
              tol: 0.1,
              explain: r`La energía es proporcional a $1/\lambda$, por lo que el fotón emitido tiene $488/509 = 0.959$ de la energía: se pierde el 4,1%. La GFP, que ahora se utiliza para iluminar células en millones de experimentos, ganó el Premio Nobel en 2008.`,
            },
            {
              type: 'mcq',
              title: "Invisible a visible",
              prompt: "¿Por qué las camisas blancas brillan azuladas bajo una lámpara ultravioleta y parecen “más blancas que el blanco” a la luz del día?",
              choices: [
                { t: "Los detergentes en polvo contienen blanqueadores ópticos que absorben los rayos UV y emiten fluorescencia azul.", ok: true },
                { t: "El propio algodón emite fluorescencia", why: "El algodón tiende a verse ligeramente amarillo; el abrillantador añade luz azul para cancelarlo." },
                { t: "La luz ultravioleta se refleja en azul.", why: "La reflexión no cambia la longitud de onda. La molécula absorbe y reemite." },
              ],
              explain: r`Los abrillantadores convierten el ultravioleta invisible en azul visible, lo que cancela el tinte amarillento de la tela y agrega luz adicional. Sale más luz que entra luz visible: "más blanca que el blanco".`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Luz sin luz",
              prompt: "Una barra luminosa brilla después de doblarla, sin que la luz brille sobre ella. ¿De dónde viene la energía?",
              choices: [
                { t: "Una reacción química deja una molécula de tinte excitada y emite luz: quimioluminiscencia", ok: true },
                { t: "Luz solar almacenada", why: "Brilla igual de bien directamente de un paquete oscuro." },
                { t: "Calor por flexión", why: "El palo se mantiene frío; la energía es química." },
              ],
              explain: r`Al doblarse se rompe un vial interior; El peróxido de hidrógeno reacciona con un éster de oxalato y la energía liberada pasa a un tinte fluorescente, que emite. Las luciérnagas hacen lo mismo con luciferina y una enzima.`,
            },
          ],
          recap: [
            "Fluorescencia: absorbe, pierde un poco de energía, emite en una longitud de onda más larga.",
            "Quimioluminiscencia: una reacción suministra la energía de excitación.",
          ],
        },
        {
          id: 'uv',
          title: "Protector solar y rayos UV",
          summary: "Cuando la luz rompe lazos",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "Fotones que rompen enlaces",
              body: r`Un fotón puede romper un enlace si lleva al menos la energía del enlace. Un enlace C-C requiere 348 kJ/mol; por fotón que corresponde a una longitud de onda de $119{,}600/348 \approx 344$ nm. Los rayos ultravioleta inferiores (UVB, 280 a 315 nm, y parte de los UVA, 315 a 400 nm) pueden dañar las moléculas de la piel, incluido el ADN.`,
            },
            {
              type: 'numeric',
              title: "Rompiendo O-H",
              prompt: r`Un enlace O-H tarda 463 kJ/mol en romperse. ¿Cuál es la longitud de onda más larga (nm) de luz que puede hacerlo, fotón a fotón?`,
              unit: 'nm',
              answer: 258,
              tol: 1,
              explain: r`$119{,}600 / 463 \approx 258$ nm: ultravioleta profundo (UVC). Afortunadamente, la capa de ozono absorbe casi todos los rayos UVC antes de llegar al suelo.`,
            },
            {
              type: 'interactive',
              title: "Formular un protector solar",
              prompt: r`Un protector solar utiliza dos absorbentes: uno para UVB (pico de 310 nm) y otro para UVA (pico de 357 nm). Añade suficiente de cada uno para reducir la transmisión por debajo del 10% tanto en 305 nm como en 360 nm.`,
              widget: {
                kind: 'graph', xmin: 280, xmax: 420, ymin: 0, ymax: 1.05, height: 300, grid: false, stackSliders: true,
                axes: { xticks: 20, yticks: 0.25, xlabel: "longitud de onda (nm)", ylabel: "UV pasando a través", yAt: 0, xAt: 280, yfmt: (v) => `${Math.round(v * 100)}%` },
                params: {
                  b: { min: 0, max: 2, step: 0.1, value: 0.3, label: "filtro UVB", color: 'violet' },
                  a: { min: 0, max: 2, step: 0.1, value: 0.3, label: "filtro UVA", color: 'blue' },
                },
                under: ({ plot, s }) => [s('rect', { x: plot.X(280), y: plot.Y(1.05), width: plot.X(315) - plot.X(280), height: plot.Y(0) - plot.Y(1.05), fill: 'var(--violet)', 'fill-opacity': 0.08 })],
                extra: ({ plot, s }) => [s('text', { x: plot.X(297), y: plot.Y(0.55), 'text-anchor': 'middle', class: 'lbl halo-text', style: `fill:var(--violet);${FS(13)}`, text: 'UVB' }), s('text', { x: plot.X(395), y: plot.Y(0.55), 'text-anchor': 'middle', class: 'lbl halo-text', style: `fill:var(--blue);${FS(13)}`, text: 'UVA' })],
                curves: [{ f: (l, p) => transmit(band(310, 14, p.b), band(357, 18, p.a))(l), color: 'ink' }, { f: () => 0.1, color: 'muted', dash: true }],
                readout: (p) => { const T = transmit(band(310, 14, p.b), band(357, 18, p.a)); return `hasta 305 nm: **${fix(100 * T(305), 1)}%** · a 360 nm: **${fix(100 * T(360), 1)}%**`; },
                goal: (p) => { const T = transmit(band(310, 14, p.b), band(357, 18, p.a)); return T(305) <= 0.1 && T(360) <= 0.1 ? true : { ok: false, msg: T(305) > 0.1 ? "Pasan demasiados rayos UVB." : "Pasan demasiados rayos UVA." }; },
                solution: { b: 1.2, a: 1.1 },
              },
              explain: r`Una absorbancia de aproximadamente 1 en cada longitud de onda deja pasar el 10%. Los protectores solares de "amplio espectro" necesitan un filtro UVA (como la avobenzona, una molécula conjugada que absorbe cerca de 357 nm), así como uno UVB. El factor de protección solar (SPF) mide únicamente los rayos UVB.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Por qué las moléculas sobreviven?",
              prompt: "Las moléculas de protector solar absorben los rayos UV durante todo el día. ¿Por qué no rompen sus propios vínculos?",
              choices: [
                { t: "Convierten la energía absorbida en calor muy rápidamente, antes de que se rompa cualquier enlace.", ok: true },
                { t: "Reflejan los rayos UV", why: "Los filtros orgánicos absorben; los minerales (óxido de zinc) también absorben en su mayoría." },
                { t: "Se rompen y se reemplazan al instante.", why: "Los buenos filtros sobreviven muchos ciclos de absorción; por eso hay que estabilizar algunos." },
              ],
              explain: r`Los mejores filtros sufren un cambio interno ultrarrápido (a menudo un salto de protón) que vierte la energía en forma de calor en menos de una billonésima de segundo. Aun así, algunos (como la avobenzona) se degradan lentamente, por lo que hay que volver a aplicar protector solar.`,
            },
          ],
          recap: [
            "λmax para romper un enlace = 119.600 / (energía del enlace en kJ/mol) nm.",
            "Los rayos UVB y UVA dañan la piel; Los protectores solares absorben ambos.",
            "Los buenos absorbentes convierten los rayos UV en calor inofensivo.",
          ],
        },
      ],
    },
  ],
};
