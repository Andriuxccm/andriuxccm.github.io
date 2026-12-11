import { sig } from '../lib/svg.js';

const r = String.raw;

// semi-empirical (liquid-drop) binding energy in MeV for mass number A and proton number Z
const semf = (A, Z) => { const N = A - Z; const d = Z % 2 === 0 && N % 2 === 0 ? 11.18 / Math.sqrt(A) : Z % 2 === 1 && N % 2 === 1 ? -11.18 / Math.sqrt(A) : 0; return 15.75 * A - 17.8 * A ** (2 / 3) - (0.711 * Z * (Z - 1)) / A ** (1 / 3) - (23.7 * (A - 2 * Z) ** 2) / A + d; };
const bestZ = (A) => { let bz = 1, bb = -Infinity; for (let Z = 1; Z < A; Z++) { const b = semf(A, Z); if (b > bb) { bb = b; bz = Z; } } return bz; };
const VALLEY = Array.from({ length: 251 }, (_, A) => (A < 2 ? NaN : semf(A, bestZ(A)) / A));
const ELEM = "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Padre Ra Ac Th Pa U".split(' ');
// moderation: average logarithmic energy loss per collision with a nucleus of mass number A
const xi = (A) => (A === 1 ? 1 : 1 + ((A - 1) ** 2 / (2 * A)) * Math.log((A - 1) / (A + 1)));
const MODS = [["agua (hidrógeno)", 1], ["agua pesada (deuterio)", 2], ["grafito (carbono)", 12], ['uranium-238 itself', 238]];

// the uranium-238 series: [symbol, mass number A, atomic number Z, how it decays, half-life]
const U_CHAIN = [['U', 238, 92, 'α', "4.500 millones de años"], ['Th', 234, 90, 'β', '24 days'], ['Pa', 234, 91, 'β', '1.2 minutes'], ['U', 234, 92, 'α', '245,000 years'], ['Th', 230, 90, 'α', '75,000 years'], ['Ra', 226, 88, 'α', '1,600 years'], ['Rn', 222, 86, 'α', '3.8 days'], ['Po', 218, 84, 'α', '3.1 minutes'], ['Pb', 214, 82, 'β', '27 minutes'], ['Bi', 214, 83, 'β', '20 minutes'], ['Po', 214, 84, 'α', '164 microseconds'], ['Pb', 210, 82, 'β', '22 years'], ['Bi', 210, 83, 'β', '5.0 days'], ['Po', 210, 84, 'α', '138 days'], ['Pb', 206, 82, '', "estable"]];
const uStep = (t) => Math.min(14, Math.floor(t / 1.1));

// two lumps of uranium, radius 0.9 and 3 (same material). A neutron travels in a straight line and causes a fission after 2 units on
// average; each fission frees 2 or 3 new neutrons in random directions. Neutrons that leave the lump are lost.
let CHAIN = null;
const chainRun = () => {
  if (CHAIN) return CHAIN;
  const run = (R, seed) => {
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    let ns = Array.from({ length: 4 }, () => { const a = 2 * Math.PI * rnd(); return { x: 0, y: 0, ux: Math.cos(a), uy: Math.sin(a) }; });
    const frames = [], flashes = [];
    let fissions = 0;
    for (let k = 0; k <= 500; k++) {
      if (k % 2 === 0) frames.push({ ns: ns.map((n) => [n.x, n.y]), fissions, nflash: flashes.length });
      const next = [];
      for (const n of ns) {
        n.x += 1.5 * 0.02 * n.ux; n.y += 1.5 * 0.02 * n.uy;
        if (n.x * n.x + n.y * n.y > R * R) continue;
        if (rnd() < 0.015) {
          fissions++; flashes.push([n.x, n.y, k]);
          const kids = rnd() < 0.5 ? 2 : 3;
          for (let j = 0; j < kids && ns.length + next.length < 400; j++) { const a = 2 * Math.PI * rnd(); next.push({ x: n.x, y: n.y, ux: Math.cos(a), uy: Math.sin(a) }); }
        } else next.push(n);
      }
      ns = next;
    }
    return { frames, flashes };
  };
  const runs = [run(0.9, 5), run(3, 23)];
  // stop the picture once the big lump has 240 neutrons in flight (a real one would keep multiplying)
  const stop = runs[1].frames.findIndex((f) => f.ns.length >= 240);
  return (CHAIN = { runs, stop: stop < 0 ? 250 : stop });
};
const chainFrame = (t) => Math.min(chainRun().stop, Math.floor(t * 25));

export default {
  id: 'nuclear',
  subject: 'physics',
  title: "Física nuclear",
  level: "Avanzado",
  cover: 'nuclear',
  tagline: "El núcleo atómico, la radiactividad, la energía de enlace, la fisión, la fusión y la seguridad radiológica.",
  description: r`Descubra el núcleo diminuto y denso en el corazón de cada átomo, los tres tipos de radiación, la aleatoriedad de las vidas medias que nos permite datar huesos antiguos, cómo dividir o unir núcleos libera una enorme energía, cómo los reactores mantienen estable una reacción en cadena y cómo nos protegemos de la radiación.`,
  prereq: "Relatividad especial (para E = mc²)",
  chapters: [
    {
      title: "El núcleo y la radiación",
      summary: "Qué hay dentro y qué sale.",
      lessons: [
        {
          id: 'nucleus',
          title: "Dentro del átomo",
          summary: "Rutherford y el núcleo",
          icon: 'atom',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Balas y papel de seda",
              body: r`Alrededor de 1909, el equipo de Ernest Rutherford disparó partículas alfa (pequeñas, rápidas y cargadas positivamente) contra una lámina muy fina de lámina de oro. La mayoría pasó directamente, pero aproximadamente 1 de cada 8.000 se recuperó bruscamente.`,
              prompt: "¿Qué reveló esto?",
              hint: "La mayoría de las partículas alfa pasaron directamente a través de ellas, por lo que el átomo debe ser mayoritariamente un espacio vacío. Pero algunos rebotaron, por lo que algo en su interior debe ser muy pequeño, muy denso y cargado positivamente.",
              choices: [
                { t: "La carga positiva y la masa de un átomo están empaquetadas en un núcleo pequeño y denso.", ok: true },
                { t: "Los átomos de oro son completamente sólidos.", why: "Entonces casi todas las partículas alfa habrían rebotado. La mayoría pasó directamente: los átomos son en su mayor parte espacio vacío." },
                { t: "Las partículas alfa no son fiables", why: "Los raros y bruscos rebotes fueron la clave: algo pequeño y muy denso se interponía en el camino." },
              ],
              explain: r`Rutherford dijo que era "como si dispararas un proyectil de 15 pulgadas contra un trozo de papel de seda y éste volviera y te golpeara". Los raros rebotes significaron que la carga positiva del átomo se concentra en un pequeño **núcleo**, aproximadamente 100.000 veces más pequeño que el átomo mismo.`,
            },
            {
              type: 'explain',
              title: "Protones, neutrones, isótopos.",
              body: r`El núcleo contiene **protones** (carga positiva) y **neutrones** (sin carga), llamados juntos **nucleones**.

- El **número atómico** $Z$ (número de protones) decide el elemento.
- El **número de masa** $A$ = protones + neutrones.

Escribimos un núcleo como $ {}^{A}_{Z}\text{X}$, por ejemplo $ {}^{12}_{6}\text{C}$. Los átomos de un mismo elemento con distinto número de neutrones son **isótopos**: el carbono-12 tiene 6 neutrones, mientras que el carbono-14 tiene 8.

Si un átomo fuera del tamaño de un estadio de fútbol, ​​su núcleo sería un guisante en el centro, pero contiene más del 99,9% de la masa del átomo.`,
            },
            {
              type: 'numeric',
              title: "Contar los neutrones",
              prompt: r`¿Cuántos neutrones hay en el uranio-238, $ {}^{238}_{92}\text{U}$?`,
              answer: 146,
              wrong: [{ v: 92, why: "Ésa es la cantidad de protones. Neutrones = A − Z." }, { v: 330, why: "Resta, no sumes: 238 − 92." }],
              explain: r`Neutrones $= A - Z = 238 - 92 = 146$.`,
            },
            {
              type: 'mcq',
              title: "¿Qué lo mantiene unido?",
              prompt: "Los protones se repelen eléctricamente entre sí y están increíblemente juntos en el núcleo. ¿Qué impide que el núcleo se separe?",
              choices: [
                { t: "La fuerza nuclear fuerte, que es muy poderosa pero actúa sólo en distancias pequeñas.", ok: true },
                { t: "gravedad", why: "La gravedad entre los protones es aproximadamente 10³⁶ veces más débil que su repulsión eléctrica. Es demasiado débil." },
                { t: "los electrones", why: "Los electrones están lejos, fuera del núcleo." },
              ],
              explain: r`La **fuerza nuclear fuerte** atrae los nucleones entre sí. A distancias nucleares (alrededor de $10^{-15}$ m), supera la repulsión eléctrica, pero se desvanece hasta casi desaparecer a unos pocos anchos de nucleones de distancia. Los neutrones ayudan, añadiendo "pegamento" de fuerza fuerte sin añadir repulsión.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "La sorpresa de Rutherford",
              body: r`Las partículas alfa se disparan hacia un núcleo de oro (el punto), cada una con un desplazamiento lateral diferente. El núcleo los repele con una fuerza eléctrica que crece como $1/r^2$. Cambia su energía y observa los caminos.`,
              widget: {
                kind: 'graph', equal: true, xmin: -10, xmax: 10, ymin: -6.5, ymax: 6.5, grid: false, axes: false, maxWidth: 560,
                params: { E: { min: 0.3, max: 3, step: 0.1, value: 1, label: "energía alfa", color: 'coral', format: (v) => v.toFixed(1) } },
                extra: ({ plot, p, s }) => { const dmin = 0.6 / p.E, out = [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 6, class: 'fl-amber' })]; for (let b = -6; b <= 6.01; b += 0.5) { let x = -10, y = b + 0.0001, vx = 1, vy = 0; const acc = (x, y) => { const r3 = Math.pow(x * x + y * y, 1.5); return [(dmin / 2) * x / r3, (dmin / 2) * y / r3]; }; let d = `M${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`; for (let k = 0; k < 4000; k++) { const dt = Math.min(0.02, 0.02 * Math.hypot(x, y)); let [ax, ay] = acc(x, y); vx += (ax * dt) / 2; vy += (ay * dt) / 2; x += vx * dt; y += vy * dt; [ax, ay] = acc(x, y); vx += (ax * dt) / 2; vy += (ay * dt) / 2; if (k % 4 === 0) d += `L${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`; if (Math.abs(x) > 10.5 || Math.abs(y) > 7) break; } out.push(s('path', { d, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 1.4, opacity: 0.8 })); } return out; },
                readout: (p) => `De frente, un alfa se acerca a **${(0.6 / p.E).toFixed(2)}** unidades del núcleo antes de rebotar hacia atrás · los caminos que pasan cerca se desvían bruscamente`,
              },
              after: r`La mayoría de los alfa pasan lejos del núcleo y apenas se doblan; los pocos que apuntaban casi directamente hacia él giran y regresan. El átomo extendido del "pudín de ciruelas" de Thomson nunca podría hacer eso. En 1911, Rutherford concluyó que la carga positiva está contenida en un núcleo diminuto, unas 100.000 veces más pequeño que el átomo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Qué tan pequeño es un núcleo?",
              prompt: r`Un núcleo con nucleones $A$ tiene un radio de aproximadamente femtómetros $1.2\,A^{1/3}$ ($1\ \text{fm} = 10^{-15}$ m). ¿Cuál es el radio de un núcleo de oro-197, en fm? (1 decimal).`,
              unit: 'fm',
              answer: 1.2 * 197 ** (1 / 3),
              tol: 0.06,
              wrong: [{ v: 1.2 * 197, tol: 1, why: r`Primero saque la raíz cúbica de 197: $197^{1/3} \approx 5.8$.` }],
              explain: r`$1.2 \times 197^{1/3} \approx 1.2 \times 5.82 \approx 7.0$ fm. Un átomo de oro tiene aproximadamente 0,14 nm $= 140{,}000$ fm de radio, unas **20.000 veces** más grande. Desde $r \propto A^{1/3}$, el volumen es proporcional a $A$: cada núcleo tiene aproximadamente la misma densidad, $2 \times 10^{17}$ kg/m³, como una gota de líquido incompresible.`,
            },
          ],
          recap: [
            "Los átomos son en su mayor parte espacio vacío alrededor de un núcleo diminuto y denso (Rutherford).",
            "Z = protones (decide el elemento), A = protones + neutrones. Los isótopos difieren en el número de neutrones.",
            "La fuerza nuclear fuerte mantiene unido el núcleo contra la repulsión eléctrica.",
          ],
        },
        {
          id: 'radiation',
          title: "Desintegración radiactiva",
          summary: "Alfa, beta, gamma",
          icon: 'bolt',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Detener la radiación",
              body: r`Los átomos radiactivos emiten tres tipos principales de radiación. Las partículas **alfa** son pesadas (dos protones y dos neutrones) con carga +2. Las partículas **Beta** son electrones: unas 7.000 veces más ligeras y con carga −1. **Los rayos gamma** son luz en sí misma (fotones de alta energía), sin masa ni carga. Cuanto más pesada y cargada es la radiación, más fuerte choca contra los átomos que encuentra en su camino y antes se detiene.`,
              prompt: "¿Qué tipo de radiación detiene una sola hoja de papel?",
              cols: 2,
              choices: [
                { t: "Alfa", ok: true },
                { t: 'Beta', why: "Las partículas beta atraviesan el papel, pero son detenidas por unos pocos milímetros de aluminio." },
                { t: "gama", why: "Los rayos gamma necesitan plomo grueso u hormigón para reducirlos sustancialmente." },
              ],
              explain: r`Las partículas alfa son pesadas y están muy cargadas, por lo que interactúan fuertemente con la materia y se detienen rápidamente: el papel o la piel las detiene. Las partículas beta llegan más lejos (detenidas por el aluminio). Los rayos gamma son los que más penetran (reducidos por el plomo o el hormigón).`,
            },
            {
              type: 'explain',
              title: "Tres tipos de decadencia",
              body: r`Los núcleos inestables liberan energía al **descomponerse**:

| Tipo | que se emite | Efecto sobre el núcleo |
|---|---|---|
| Alfa (α) | un núcleo de helio, $ {}^4_2\text{He}$ | $A$ cae en 4, $Z$ cae en 2 |
| Beta (β⁻) | un electrón (un neutrón se convierte en un protón) | $A$ sin cambios, $Z$ aumenta en 1 |
| Gama (γ) | un fotón de alta energía | sin cambios en $A$ o $Z$ |

En toda ecuación nuclear, tanto los números de masa como las cargas (números atómicos) deben equilibrarse.`,
            },
            {
              type: 'mcq',
              title: "Desintegración alfa del uranio",
              prompt: r`El uranio-238 ($ {}^{238}_{92}\text{U}$) sufre desintegración alfa. ¿En qué núcleo se convierte?`,
              choices: [
                { t: r`$ {}^{234}_{90}\text{Th}$ (torio-234)`, ok: true },
                { t: r`$ {}^{234}_{92}\text{U}$`, why: r`La desintegración alfa también elimina 2 protones, por lo que el elemento cambia: $Z = 92 - 2 = 90$.` },
                { t: r`$ {}^{236}_{90}\text{Th}$`, why: r`Una partícula alfa se lleva 4 nucleones, entonces $A = 238 - 4 = 234$.` },
                { t: r`$ {}^{238}_{93}\text{Np}$`, why: "Eso sería desintegración beta (Z aumenta en 1)." },
              ],
              explain: r`$$ {}^{238}_{92}\text{U} \to {}^{234}_{90}\text{Th} + {}^{4}_{2}\text{He}$$. Verificar: $238 = 234 + 4$ y $92 = 90 + 2$. ✓ El elemento 90 es torio.`,
            },
            {
              type: 'numeric',
              title: "Desintegración beta del carbono-14",
              prompt: r`El carbono-14 ($ {}^{14}_{6}\text{C}$) se desintegra por emisión beta. ¿Cuál es el número atómico Z del producto?`,
              hint: r`En la desintegración beta, un neutrón se convierte en un protón: el número másico permanece en 14 y $Z$ aumenta en 1.`,
              answer: 7,
              wrong: [{ v: 5, why: "En la desintegración beta un neutrono se convierte en un protón, así que Z va **up** por 1." }, { v: 6, why: "El elemento cambia: un neutrón se convierte en protón." }],
              explain: r`Un neutrón se convierte en un protón (emitiendo un electrón), entonces $Z = 6 + 1 = 7$: nitrógeno. $$ {}^{14}_{6}\text{C} \to {}^{14}_{7}\text{N} + e^-$$ (más un antineutrino casi indetectable).`,
            },
            { /*anim:nuclear*/
              type: 'explain',
              kicker: "Explora",
              title: "Del uranio al plomo",
              body: r`El uranio-238 no se desintegra sólo una vez. Cada núcleo está representado por sus neutrones $N$ (a lo ancho) y sus protones $Z$ (arriba), etiquetados con su elemento. Una desintegración {coral:alpha} elimina 2 protones y 2 neutrones (un paso hacia abajo y hacia la izquierda); una desintegración {blue:beta} convierte un neutrón en un protón (un paso hacia arriba y hacia la izquierda).`,
              widget: {
                kind: 'graph', equal: true, xmin: 122.5, xmax: 147, ymin: 80.6, ymax: 93.4, grid: false, axes: { xticks: 2, yticks: 2, xAt: 123, yAt: 81, xlabel: 'N', ylabel: 'Z' }, maxWidth: 640,
                animate: { param: 't', speed: 1, max: 20, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const k = uStep(p.t), els = [], w = plot.X(0.86) - plot.X(0);
                  for (let i = 0; i <= k; i++) {
                    const [sym, A, Z, mode] = U_CHAIN[i], N = A - Z;
                    if (i < k) {
                      const [, A2, Z2] = U_CHAIN[i + 1], N2 = A2 - Z2;
                      els.push(s('line', { x1: plot.X(N), y1: plot.Y(Z), x2: plot.X(N2), y2: plot.Y(Z2), stroke: mode === 'α' ? 'var(--coral)' : 'var(--blue)', 'stroke-width': 3, 'stroke-linecap': 'round' }));
                    }
                    els.push(s('rect', { x: plot.X(N) - w / 2, y: plot.Y(Z) - w / 2, width: w, height: w, rx: 3, class: i === k ? 'fl-amber' : 'fl-card', stroke: i === k ? 'var(--ink)' : 'var(--line-2)', 'stroke-width': i === k ? 2 : 1 }));
                    els.push(s('text', { x: plot.X(N), y: plot.Y(Z) + 4, 'text-anchor': 'middle', style: `font-size:max(${Math.max(10, w * 0.5).toFixed(1)}px, var(--fmin, 0px));font-weight:700;fill:var(--${i === k ? 'night' : 'ink'})`, text: sym })); // the mass number is in the readout
                  }
                  return els;
                },
                readout: (p) => { const k = uStep(p.t), [sym, A, , mode, hl] = U_CHAIN[k]; return k === 14 ? `**plomo-206** es estable: la cadena termina después de 8 desintegraciones alfa y 6 beta` : `**${sym}-${A}**: desintegración de ${mode === 'α' ? '{coral:alpha}' : '{blue:beta}'}, vida media de ${hl}`; },
              },
              after: r`Catorce desintegraciones llevan el uranio-238 a plomo-206 estable: 8 alfas (perdiendo nucleones $8 \times 4 = 32$, de 238 a 206) y 6 betas (que convierten 6 neutrones en protones, por lo que el recuento de protones cae en $16 - 6 = 10$, de 92 a 82). Las vidas medias van desde 164 microsegundos hasta 4.500 millones de años. El paso más lento marca el ritmo, por lo que las rocas viejas poco a poco se van llenando de plomo; comparar el uranio y el plomo de una roca nos dice su edad, que es como se data la Tierra en 4.500 millones de años.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Clasificación de radiación",
              body: r`Los rayos alfa, beta y gamma salen de una fuente a la izquierda. Un campo magnético dobla las partículas cargadas: las alfa positivas y pesadas sólo ligeramente; la beta ligera y negativa fuertemente hacia el otro lado; gamma (sin cargo) en absoluto. Luego se encuentran con un absorbente.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.5, xmax: 10, ymin: -4, ymax: 4, grid: false, axes: false, maxWidth: 540,
                params: { B: { min: 0, max: 1, step: 0.05, value: 0.5, label: "campo magnético", color: 'blue', format: (v) => v.toFixed(2) }, wall: { min: 0, max: 3, step: 1, value: 0, label: "absorbente", color: 'ink', format: (v) => ['none', "papel", "aluminio de 3mm", "5 cm de plomo"][v] } },
                extra: ({ plot, p, s }) => { const X = 6, rays = [['α', 0.04, 'coral', 1], ['β', -0.32, 'blue', 2], ['γ', 0, 'violet', 3]], out = [], labels = []; if (p.wall) out.push(s('rect', { x: plot.X(X), y: plot.Y(4), width: plot.X([0, 0.12, 0.35, 0.9][p.wall]) - plot.X(0), height: plot.Y(-4) - plot.Y(4), class: ['', 'fl-amber-soft', 'fl-muted', 'fl-ink'][p.wall], opacity: p.wall === 3 ? 0.6 : 0.9 })); for (const [n, kk, c, stop] of rays) { const k = kk * p.B, pts = []; for (let t = 0; t <= 10.5; t += 0.05) { const x = Math.abs(k) < 1e-6 ? t : Math.sin(k * t) / k, y = Math.abs(k) < 1e-6 ? 0 : (1 - Math.cos(k * t)) / k; if (x > 10 || Math.abs(y) > 3.9) break; const blocked = p.wall && x > X && stop < 3 && p.wall >= stop; if (blocked) break; pts.push([x, y]); } out.push(s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(''), fill: 'none', stroke: `var(--${c})`, 'stroke-width': 3, 'stroke-dasharray': stop === 3 && p.wall === 3 ? '3 6' : '' })); const [lx, ly] = pts[pts.length - 1]; labels.push({ x: plot.X(lx) + 8, y: plot.Y(ly) + 5, c, n }); } labels.sort((a, b) => a.y - b.y); for (let i = 1; i < labels.length; i++) if (Math.abs(labels[i].x - labels[i - 1].x) < 24) labels[i].y = Math.max(labels[i].y, labels[i - 1].y + 17); /* rays that end together get stacked labels */ for (const L of labels) out.push(s('text', { x: L.x, y: L.y, class: 'lbl', style: 'font-size:max(calc(15px * var(--fs, 1)), var(--fmin, 0px))', fill: `var(--${L.c})`, text: L.n })); out.push(s('rect', { x: plot.X(-0.5), y: plot.Y(0.4), width: plot.X(0.5) - plot.X(0), height: plot.Y(-0.4) - plot.Y(0.4), class: 'fl-ink' })); return out; },
                readout: (p) => ["nada en el camino: los tres llegan al final", "el papel se detiene **alfa**", "topes de aluminio **alfa y beta**", "el plomo detiene alfa y beta, y **debilita gamma** (discontinuo) sin detenerlo todo"][p.wall],
              },
              after: r`Las partículas alfa son grandes y están doblemente cargadas, por lo que pierden energía rápidamente y se detienen en una hoja de papel (o en la capa exterior muerta de la piel), pero son muy peligrosas si se ingieren. Las partículas beta atraviesan el papel, pero no unos pocos milímetros de metal. Los rayos gamma sólo se absorben gradualmente: cada pocos centímetros de plomo los reduce a la mitad.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Dentro versus afuera",
              prompt: "¿Cuál es más peligroso si se ingiere o se inhala, aunque es el más fácil de bloquear fuera del cuerpo?",
              cols: 2,
              choices: [
                { t: "Un emisor alfa", ok: true },
                { t: "Un emisor gamma", why: "Los rayos gamma atraviesan principalmente los tejidos. Las partículas alfa vierten toda su energía en una pequeña región, lo que resulta devastador para las células cercanas." },
              ],
              explain: r`Fuera del cuerpo, las partículas alfa son detenidas por la capa exterior muerta de la piel. En su interior, depositan toda su energía en un volumen muy pequeño de tejido vivo, provocando intensos daños. Es por eso que el gas radón inhalado es un peligro importante para la salud.`,
            },
          ],
          recap: [
            "Alfa (un núcleo de helio): detenido por papel. Beta (un electrón): detenido por el aluminio. Gamma: reducida por plomo.",
            "Desintegración alfa: A − 4, Z − 2. Desintegración beta⁻: Z + 1.",
            "Las ecuaciones nucleares deben equilibrarse tanto en A como en Z.",
          ],
        },
        {
          id: 'half-life',
          title: "Media vida",
          summary: "Aleatorio, pero predecible",
          icon: 'clock',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "¿Qué átomo sigue?",
              prompt: "En una muestra de átomos radiactivos, ¿puedes predecir qué átomo se desintegrará a continuación?",
              choices: [
                { t: "No: la desintegración de cada átomo es aleatoria, aunque el ritmo general es muy predecible.", ok: true },
                { t: "Sí: los más viejos se descomponen primero", why: "Los átomos no envejecen. Un núcleo que ha durado mil millones de años tiene exactamente la misma probabilidad de desintegrarse en el siguiente segundo que uno nuevo." },
              ],
              explain: r`Cada núcleo tiene una probabilidad fija de desintegrarse por segundo, independientemente de su historia. No se puede predecir ningún átomo en particular, pero con números enormes, la fracción que se desintegra cada segundo es extremadamente confiable.`,
            },
            {
              type: 'explain',
              kicker: "Experimento",
              title: "Míralos decaer",
              body: r`Cada átomo de forma independiente tiene un 50 % de posibilidades de desintegrarse en cada **vida media**. Pulsa **Iniciar**.`,
              widget: { kind: 'decay', N: 400, halfLife: 1, tmax: 5 },
              gate: true,
              after: r`Las desintegraciones individuales aleatorias se suman a una curva suave: después de cada vida media, quedan aproximadamente la mitad de los átomos restantes.
$$N = N_0 \left(\tfrac12\right)^{t/T_{1/2}}$$`,
            },
            {
              type: 'numeric',
              title: "Tres vidas medias",
              prompt: "¿Qué porcentaje de una muestra radiactiva queda después de 3 vidas medias?",
              unit: '%',
              answer: 12.5,
              wrong: [{ v: 0, why: "Se reduce a la mitad cada vez: 100 → 50 → 25 → 12,5. Nunca llega a cero." }, { v: 25, why: "Eso es después de 2 vidas medias." }],
              explain: r`$100\% \to 50\% \to 25\% \to 12.5\%$. Como fórmula: $(\tfrac12)^3 = \tfrac18$.`,
            },
            {
              type: 'numeric',
              title: "Datación por carbono",
              body: r`Los seres vivos mantienen un nivel constante de carbono-14. Después de la muerte, se desintegra con una vida media de unos 5.730 años.`,
              prompt: "Un hueso tiene el 25% del carbono 14 que se encuentra en los huesos vivos. ¿Cuántos años tiene aproximadamente?",
              hint: r`100% → 50% → 25% son dos vidas medias.`,
              unit: "años",
              answer: 11460,
              tol: 10,
              wrong: [{ v: 5730, why: "25% significa dos mitades: 100 → 50 → 25." }, { v: 4297.5, tol: 1, why: "Queda un 25% significa que han pasado dos vidas medias completas." }],
              explain: r`El 25% son dos vidas medias: $2 \times 5730 = 11{,}460$ años. Willard Libby desarrolló la datación por radiocarbono a finales de la década de 1940 y ganó el Premio Nobel por ello. Funciona para restos de hasta unos 50.000 años de antigüedad.`,
            },
            {
              type: 'numeric',
              title: "Encuentra la vida media",
              prompt: r`Un contador Geiger cerca de una muestra lee 800 cuentas por minuto. Un día (24 horas) después, indica 100. ¿Cuál es la vida media, en horas?`,
              hint: r`800 → 400 → 200 → 100 son tres reducciones a la mitad en 24 horas.`,
              unit: "horas",
              answer: 8,
              wrong: [{ v: 3, why: r`Ese es el número de vidas medias ($800 \to 400 \to 200 \to 100$). Divide 24 horas por ello.` }, { v: 12, why: r`Reducir a la mitad una vez dejaría 400, no 100. Cuenta las reducciones a la mitad: tres.` }],
              explain: r`$800 \to 400 \to 200 \to 100$ son tres reducciones a la mitad en 24 horas, por lo que $T_{1/2} = 8$ horas. Los isótopos médicos se eligen con vidas medias como ésta: lo suficientemente largas para hacer su trabajo, lo suficientemente cortas como para desaparecer del cuerpo en unos días. (El tecnecio-99m, el más utilizado, tiene 6 horas).`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Rocas de citas",
              prompt: "¿Por qué el carbono 14 no puede datar un fósil de dinosaurio de 100 millones de años?",
              choices: [
                { t: "Después de tantas vidas medias, prácticamente no queda carbono-14 para medir", ok: true },
                { t: "Los dinosaurios no tenían carbono.", why: "Lo hicieron, pero 100 millones de años son más de 17.000 vidas medias del carbono-14." },
              ],
              explain: r`100 millones de años son aproximadamente 17.500 vidas medias, lo que deja a $(\tfrac12)^{17500}$, efectivamente, nada. En cambio, los geólogos utilizan isótopos con vidas medias mucho más largas, como el uranio-238 (4.500 millones de años) y el potasio-40 (1.300 millones de años), para datar las rocas.`,
            },
          ],
          recap: [
            "Cada núcleo se desintegra al azar, pero las muestras grandes siguen una curva de vida media suave.",
            r`$N = N_0 (\tfrac12)^{t/T_{1/2}}$: después de la vida media de $n$, permanece $\frac{1}{2^n}$.`,
            "Relacione la vida media con la escala de tiempo: carbono-14 para arqueología, uranio para rocas.",
          ],
        },
      ],
    },
    {
      title: "Energía nuclear",
      summary: "Fisión y fusión.",
      lessons: [
        {
          id: 'binding',
          title: "Energía vinculante",
          summary: "Por qué tanto la fisión como la fusión liberan energía",
          icon: 'sparkle',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Masa faltante",
              body: r`Un núcleo de helio-4 contiene 2 protones y 2 neutrones. Pese el núcleo, luego pese 2 protones separados y 2 neutrones separados.`,
              prompt: "¿Cómo se comparan las masas?",
              hint: r`Para separar un núcleo se necesita energía, por lo que se liberó energía cuando se formó. El $E = mc^2$ de Einstein dice que la energía transporta masa. Si la energía salió del núcleo, ¿qué pasó con su masa?`,
              choices: [
                { t: "El núcleo pesa un poco menos que sus partes separadas.", ok: true },
                { t: "son exactamente iguales", why: "Sorprendentemente no. Al unir los nucleones se libera energía, y esa energía se lleva la masa." },
                { t: "El núcleo pesa más.", why: "Pesa menos: habría que añadir energía (masa) para separarlo." },
              ],
              explain: r`El núcleo es aproximadamente un 0,7% más ligero. Ese **defecto de masa** es la **energía de unión**, $E = \Delta m\, c^2$, liberada cuando se formó el núcleo y necesaria para separarlo nuevamente.`,
            },
            {
              type: 'numeric',
              title: "Pesando helio",
              prompt: r`Un protón tiene una masa de 1,007276 u, un neutrón de 1,008665 u y un núcleo de helio-4 de 4,001506 u. El defecto de masa multiplicado por 931,5 MeV/u es la energía de enlace. ¿Qué es para el helio-4? (1 decimal).`,
              unit: 'MeV',
              answer: (2 * 1.007276 + 2 * 1.008665 - 4.001506) * 931.494,
              tol: 0.1,
              wrong: [{ v: (2 * 1.007276 + 2 * 1.008665 - 4.001506), tol: 0.001, why: "Ese es el defecto masivo en ti. Multiplicar por 931,5 MeV por u." }],
              hint: r`$\Delta m = 2(1.007276) + 2(1.008665) - 4.001506$.`,
              explain: r`$\Delta m = 0.0304$ u, por lo que la energía de enlace es $0.0304 \times 931.5 \approx 28.3$ MeV, o aproximadamente 7,1 MeV por nucleón. Compárese: unir un electrón en hidrógeno requiere 13,6 **eV**, dos millones de veces menos.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "La curva de energía de enlace.",
              body: r`Trate un núcleo como una gota de líquido: cada nucleón está unido por sus vecinos (un término de **volumen**), los de la superficie no lo están tanto (un término de **superficie**), los protones se repelen entre sí (un término de **Coulomb**) y los núcleos prefieren números equilibrados de protones y neutrones (un término de **asimetría**). Este **modelo de gota de líquido** (Weizsäcker, 1935) predice la energía de enlace por nucleón del núcleo más estable para cada número de masa.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 250, ymin: 5, ymax: 9.5, grid: false, height: 280, axes: { xlabel: "número de masa A", ylabel: "MeV por nucleón", xticks: 50, yticks: 1 },
                params: { A: { min: 4, max: 240, step: 1, value: 56, label: "número de masa", color: 'violet', format: (v) => `${v} (${ELEM[bestZ(v) - 1] || '?'}-${v})` } },
                curves: [{ f: (x) => VALLEY[Math.round(x)], from: () => 4, color: 'violet', width: 3, n: 247 }],
                points: [{ x: (p) => p.A, y: (p) => VALLEY[p.A], color: 'coral' }],
                extra: ({ plot, s }) => [s('text', { x: plot.X(25), y: plot.Y(5.5), class: 'lbl', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--teal)', text: "← la fusión libera energía" }), s('text', { x: plot.X(140), y: plot.Y(6.3), class: 'lbl', style: 'font-size:max(calc(12px * var(--fs, 1)), var(--fmin, 0px))', fill: 'var(--coral)', text: "la fisión libera energía →" })],
                readout: (p) => `núcleo más estable con A = ${p.A}: **${ELEM[bestZ(p.A) - 1] || '?'}-${p.A}** · ${VALLEY[p.A].toFixed(2)} MeV por nucleón`,
              },
              after: r`La curva alcanza su punto máximo cerca de **hierro y níquel** (A ≈ 56–62). Los núcleos ligeros tienen demasiada superficie; los pesados ​​sufren la repulsión mutua de los protones. Avanzar hacia el pico libera energía, por lo que **fusionar** núcleos ligeros y **dividir** núcleos pesados ​​funcionan. (La fórmula omite casos especiales como el helio-4, que está inusualmente unido).`,
            },
            {
              type: 'interactive',
              title: "El valle de la estabilidad",
              body: r`Para núcleos con 56 nucleones, la energía de unión de la gota de líquido depende de cuántos protones haya. Encuentra la cantidad de protones que une más estrechamente un núcleo $A = 56$.`,
              widget: {
                kind: 'graph', xmin: 20, xmax: 32, ymin: 7.2, ymax: 9, grid: false, height: 260, padL: 52, axes: { xlabel: "protones Z", ylabel: "MeV por nucleón", xticks: 2, yticks: 0.2, yfmt: (v) => v.toFixed(1), xAt: 20 },
                params: { z: { min: 20, max: 32, step: 1, value: 22, label: "protones", color: 'coral', format: (v) => `${v} (${ELEM[v - 1]}-56)` } },
                extra: ({ plot, p, s }) => Array.from({ length: 13 }, (_, i) => { const Z = 20 + i, b = semf(56, Z) / 56; return s('circle', { cx: plot.X(Z), cy: plot.Y(b), r: Z === p.z ? 8 : 5, class: Z === p.z ? 'fl-coral' : 'fl-violet' }); }),
                readout: (p) => `${ELEM[p.z - 1]}-56 (protones ${p.z}, neutrones ${56 - p.z}): **${(semf(56, p.z) / 56).toFixed(3)} MeV** por nucleón`,
                goal: (p) => p.z === 26,
                hint: "Demasiados neutrones cuestan energía de asimetría; demasiados protones cuestan energía de Coulomb.",
                solution: { z: 26 },
              },
              explain: r`**26 protones**: hierro-56, la forma estable. Los núcleos de la izquierda tienen demasiados neutrones y sufren desintegración beta-menos (un neutrón se convierte en un protón); los de la derecha tienen demasiados protones y se desintegran en sentido contrario. Todos ellos ruedan "cuesta abajo" hacia el fondo de este **valle de estabilidad**. Los núcleos más pesados ​​necesitan cada vez más neutrones adicionales para diluir la repulsión de los protones.`,
            },
            {
              type: 'numeric',
              title: "La unión del hierro",
              prompt: r`El hierro-56 mantiene sus 56 nucleones con aproximadamente 8,8 MeV cada uno, el más estrechamente unido de todos. ¿Cuál es su energía de enlace total, en MeV? (10 más cercano.)`,
              unit: 'MeV',
              answer: 56 * 8.8,
              tol: 5,
              explain: r`$56 \times 8.8 \approx 490$ MeV: la energía necesaria para separar completamente un núcleo de hierro, equivalente a aproximadamente la mitad de la masa de un protón.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El fin de una estrella",
              prompt: "¿Por qué colapsa el núcleo de una estrella masiva una vez que ha fusionado elementos hasta formar hierro?",
              choices: [
                { t: "El hierro fundido absorbe energía en lugar de liberarla, por lo que el núcleo pierde la presión que lo sostiene.", ok: true },
                { t: "El hierro es demasiado pesado para que la gravedad lo sostenga.", why: "Es todo lo contrario: sin más energía de la fusión, gana la gravedad." },
                { t: "El hierro es radiactivo.", why: "El hierro-56 es muy estable. Ése es exactamente el problema: no se puede extraer más energía de él." },
              ],
              explain: r`El hierro se encuentra en la cima de la curva, por lo que fusionarlo (o dividirlo) cuesta energía. Sin ninguna fuente de energía, el núcleo no puede sostenerse por sí mismo y colapsa en menos de un segundo, provocando una supernova. Los elementos más pesados ​​que el hierro se producen principalmente en este tipo de explosiones y en colisiones de estrellas de neutrones.`,
            },
          ],
          recap: [
            "Un núcleo pesa menos que sus partes separadas. La diferencia es la energía de enlace (E = Δm c²).",
            "La energía de unión por nucleón alcanza su punto máximo cerca del hierro y el níquel; el modelo de la gota de líquido explica por qué.",
            "La fusión de núcleos ligeros o la división de núcleos pesados ​​se mueve hacia el hierro y libera energía.",
          ],
        },
        {
          id: 'fission-fusion',
          title: "Fisión y Fusión",
          summary: "Reactores y estrellas",
          icon: 'bolt',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Reacción en cadena",
              body: r`Cuando un núcleo de uranio-235 absorbe un neutrón, se divide en dos núcleos más pequeños y libera unos 2 o 3 neutrones más.`,
              prompt: "¿Qué pueden hacer esos neutrones liberados?",
              choices: [
                { t: "Dividir más núcleos de uranio, iniciando una reacción en cadena.", ok: true },
                { t: "Nada, solo se escapan.", why: "Algunos escapan, pero con suficiente uranio provocan más fisiones." },
              ],
              explain: r`Cada fisión puede desencadenar 2 o 3 más. En un reactor, las **barras de control** absorben los neutrones adicionales de modo que, en promedio, exactamente uno causa otra fisión: una reacción en cadena constante. `,
            },
            {
              type: 'interactive',
              title: "Crítico",
              body: r`Los neutrones de cada fisión provocan, en promedio, $k$ nuevas fisiones (el **factor de multiplicación**). A partir de 1.000 neutrones, el gráfico muestra el número en cada generación (escala logarítmica). Configura $k$ para que la reacción en cadena se desarrolle **constantemente**, como en un reactor de potencia.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 50, ymin: 0, ymax: 8, grid: false, height: 260, axes: { xlabel: "generación", ylabel: "neutrones", xticks: 10, yticks: 2, yfmt: (v) => `10${'⁰¹²³⁴⁵⁶⁷⁸⁹'[v] || ''}` },
                params: { k: { min: 0.8, max: 1.4, step: 0.01, value: 1.1, label: '$k$', color: 'coral', format: (v) => v.toFixed(2) } },
                curves: [{ f: (g, p) => Math.min(8.2, Math.max(-0.2, 3 + g * Math.log10(p.k))), color: 'violet', width: 3 }, { f: () => 3, color: 'muted', dash: true }],
                readout: (p) => `k = ${p.k.toFixed(2)}: ${p.k > 1.0001 ? "**supercrítico**: la reacción crece" : p.k < 0.9999 ? "**subcrítico**: la reacción se extingue" : "**crítico**: una reacción en cadena constante"} · después de 50 generaciones: neutrones ${(1000 * p.k ** 50).toExponential(1)}`,
                goal: (p) => Math.abs(p.k - 1) < 1e-9,
                hint: "Cada fisión debería conducir a exactamente una más.",
                solution: { k: 1 },
              },
              explain: r`Exactamente en $k = 1$, cada generación tiene el mismo tamaño: una potencia de salida constante. Los operadores del reactor mantienen $k$ en 1 con barras de control. Si menos neutrones continúan la cadena, la energía cae.`,
            },
            { /*anim2:nuclear*/
              type: 'explain',
              kicker: "Explora",
              title: "Demasiado pequeño, lo suficientemente grande",
              body: r`Dos trozos del mismo uranio, uno pequeño y otro grande, cada uno de los cuales comienza con cuatro neutrones perdidos (puntos negros). Un flash {amber:amber} es una división del núcleo, que libera 2 o 3 nuevos neutrones. Los neutrones que llegan al borde escapan y se pierden.`,
              widget: {
                kind: 'graph', equal: true, xmin: -5, xmax: 5.9, ymin: -3.3, ymax: 3.3, grid: false, axes: false, maxWidth: 600,
                animate: { param: 't', speed: 1, max: 12, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const C = chainRun().runs, k = chainFrame(p.t), els = [], R = (q) => plot.X(q) - plot.X(0);
                  [[-3.8, 0.9, C[0]], [2.7, 3, C[1]]].forEach(([cx, rad, run]) => {
                    els.push(s('circle', { cx: plot.X(cx), cy: plot.Y(0), r: R(rad), class: 'fl-teal-soft', stroke: 'var(--teal)', 'stroke-width': 2 }));
                    const f = run.frames[k];
                    // recent flashes fade out over 0.4 s
                    for (let i = 0; i < f.nflash; i++) {
                      const [x, y, born] = run.flashes[i], age = (2 * k - born) / 50;
                      if (age < 0.4) els.push(s('circle', { cx: plot.X(cx + x), cy: plot.Y(y), r: 9 * (1 - age), class: 'fl-amber', opacity: 1 - age / 0.4 }));
                    }
                    const d = f.ns.map(([x, y]) => `M${plot.X(cx + x).toFixed(1)} ${plot.Y(y).toFixed(1)}h0`).join('');
                    if (d) els.push(s('path', { d, stroke: 'var(--ink)', 'stroke-width': 4, 'stroke-linecap': 'round' }));
                  });
                  return els;
                },
                readout: (p) => { const C = chainRun().runs, k = chainFrame(p.t), a = C[0].frames[k], b = C[1].frames[k]; const pl = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`; return `bulto pequeño: ${pl(a.fissions, "fisión")}, ${pl(a.ns.length, "neutrón")} izquierda · bulto grande: ${pl(b.fissions, "fisión")}, ${pl(b.ns.length, "neutrón")}${k === chainRun().stop ? " y sigue multiplicándose" : ''}`; },
              },
              after: r`En el pequeño bulto, la mayoría de los neutrones alcanzan la superficie y escapan antes de chocar con algo, por lo que cada fisión produce menos de uno más en promedio ($k < 1$) y la reacción fracasa. En el gran bulto, un neutrón tiene que viajar mucho más lejos para salir, por lo que cada vez más causan fisiones: $k > 1$, y los números se multiplican generación tras generación. Esta ilustración muestra por qué las pérdidas de neutrones son importantes al estudiar un reactor.`,
            },
            {
              type: 'numeric',
              title: "Duplicando en cada paso",
              prompt: r`En un modelo de ramificación abstracto, cada punto da lugar a dos nuevos puntos en el siguiente paso. Comenzando con un punto, ¿después de cuántos pasos hay 1024 puntos?`,
              unit: "pasos",
              answer: 10,
              tol: 0,
              wrong: [{ v: 512, why: "Cada paso duplica el total anterior. Cuenta las duplicaciones." }],
              hint: r`Escribe 1.024 como una potencia de dos.`,
              explain: r`Después de diez duplicaciones, $2^{10} = 1024$. Cada generación contiene el doble de puntos que la anterior.`,
            },
            {
              type: 'numeric',
              title: "Energía por fisión",
              body: r`Una fisión del U-235 libera unos 200 MeV. Una reacción química (quemar un átomo de carbono) libera aproximadamente 4 eV.`,
              prompt: "¿Aproximadamente cuántas veces más energía libera una fisión que una reacción química? (1 MeV = 10⁶ eV.) Dé la respuesta en millones.",
              unit: "millones de veces",
              answer: 200e6 / 4 / 1e6,
              tol: 1,
              wrong: [{ v: 5e7, tol: 1e5, why: "Esa es la proporción bruta. La pregunta la pide en millones." }],
              explain: r`$\frac{2 \times 10^8 \text{ eV}}{4 \text{ eV}} = 5 \times 10^7$: alrededor de **50 millones** de veces más. Por eso el combustible de una central nuclear cabe en unos pocos camiones al año, mientras que en una central de carbón se queman millones de toneladas.`,
            },
            {
              type: 'explain',
              title: "Fusión: el poder de las estrellas",
              body: r`En el núcleo del Sol, los núcleos de hidrógeno se fusionan en helio a unos 15 millones de K. En la Tierra, los científicos están intentando fusionar isótopos de hidrógeno (deuterio y tritio) en reactores. Para ello se necesitan temperaturas superiores a **100 millones de K**, por lo que el combustible es un plasma retenido por campos magnéticos o comprimido por láseres.

La fusión ofrecería combustible abundante (deuterio del agua de mar) y ningún residuo de alto nivel de larga vida. Pero mantenerlo el tiempo suficiente para producir más energía de la que consume sigue siendo un gran desafío de ingeniería, y las plantas de energía aún se encuentran en la etapa experimental.`,
            },
            {
              type: 'numeric',
              title: "Deuterio más tritio",
              prompt: r`En la reacción D + T → He-4 + n, las masas son 2,014102 u, 3,016049 u, 4,002603 u y 1,008665 u (masas atómicas; los electrones se cancelan). Usando 931,5 MeV/u, ¿cuánta energía se libera? (1 decimal).`,
              hint: r`Masa antes menos masa después: $(2.014102 + 3.016049) - (4.002603 + 1.008665)$ u. Multiplica por 931,5.`,
              unit: 'MeV',
              answer: (2.014102 + 3.016049 - 4.002603 - 1.008665) * 931.494,
              tol: 0.1,
              wrong: [{ v: (2.014102 + 3.016049 - 4.002603 - 1.008665), tol: 0.001, why: "Ese es el defecto masivo en ti. Multiplica por 931,5." }],
              explain: r`$\Delta m = 0.0189$ u, liberando aproximadamente **17,6 MeV**, la mayor parte transportada por el neutrón (14,1 MeV). Por kilogramo de combustible, eso es aproximadamente cuatro veces más que la fisión y más de diez millones de veces más que la quema de carbón.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Más caliente que el sol",
              prompt: "¿Por qué los reactores de fusión en la Tierra necesitan temperaturas mucho más altas que las del núcleo del Sol?",
              choices: [
                { t: "El Sol tiene una presión y un tamaño (y tiempo) enormes, por lo que incluso los eventos de fusión raros se acumulan. Los reactores deben compensar esto con calor", ok: true },
                { t: "La gravedad de la Tierra es más fuerte.", why: "La gravedad del Sol es mucho más fuerte y esa presión aplastante es parte de lo que la ayuda." },
                { t: "Los reactores utilizan un tipo diferente de física.", why: "Es la misma física. La diferencia son las condiciones." },
              ],
              explain: r`El núcleo del Sol es increíblemente denso y vasto, por lo que, aunque ningún protón individual casi nunca se fusiona (depende de la construcción de túneles cuánticos), la producción total es enorme. Un reactor es pequeño y mucho menos denso, por lo que necesita temperaturas mucho más altas para conseguir suficientes fusiones por segundo.`,
            },
          ],
          recap: [
            "Fisión: los núcleos pesados ​​se dividen, liberando neutrones que pueden sostener una reacción en cadena.",
            "Las reacciones nucleares liberan millones de veces más energía por átomo que las químicas.",
            "La fusión alimenta a las estrellas. En la Tierra se necesitan más de 100 millones de K y todavía es experimental.",
          ],
        },
      ],
    },
    {
      title: "Vivir con radiación",
      summary: "Dosis y blindaje, y cómo se doman los reactores.",
      lessons: [
        {
          id: 'safety',
          title: "Radiación y seguridad",
          summary: "Dosis, distancia y blindaje",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              title: "Dosis de medición",
              body: r`El efecto biológico de la radiación se mide mediante la **dosis efectiva**, en sieverts (Sv). Las dosis diarias son pequeñas, por eso usamos milisieverts (mSv) y microsieverts (μSv):

| Fuente | dosis |
|---|---|
| Comer un plátano (potasio-40) | 0,1 µSv |
| Vuelo a través de los EE.UU. | alrededor de 40 µSv |
| Radiografía de tórax | alrededor de 0,02 mSv |
| Fondo natural, por año (promedio mundial) | alrededor de 2,4 mSv |
| Tomografía computarizada del tórax | alrededor de 7mSv |
| Nivel vinculado a un aumento mensurable en el riesgo de cáncer | alrededor de 100 mSv |`,
            },
            {
              type: 'numeric',
              title: "Un año de antecedentes",
              prompt: r`¿Cuántas radiografías de tórax (0,02 mSv cada una) suman un año de radiación natural de fondo (2,4 mSv)?`,
              unit: 'X-rays',
              answer: 120,
              wrong: [{ v: 12, why: '2.4 ÷ 0.02 = 120.' }, { v: 0.048, tol: 0.001, why: "Divide el fondo por la dosis de rayos X, no multiplique." }],
              explain: r`$\frac{2.4}{0.02} = 120$. La mayor parte del fondo proviene del gas radón que se filtra de las rocas, y partes más pequeñas de los rayos cósmicos, los alimentos (como el potasio-40 en los plátanos) y el suelo. Las exploraciones médicas son la mayor contribución hecha por el hombre.`,
            },
            {
              type: 'interactive',
              title: "Blindaje de plomo",
              body: r`Un escudo no detiene completamente los rayos gamma; Cada **capa de material de valor medio** reduce su intensidad a la mitad. Para esta fuente, la capa de plomo de valor medio es de 1 cm. ¿Qué tan grueso es un escudo que reduce la intensidad a **1%** o menos?`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 105, grid: false, height: 260, axes: { xlabel: "espesor del plomo (cm)", ylabel: "intensidad (%)", xticks: 1, yticks: 25 },
                params: { x: { min: 0, max: 10, step: 0.1, value: 2, label: "espesor", color: 'coral', format: (v) => `${v.toFixed(1)} cm` } },
                curves: [{ f: (x) => 100 * 2 ** -x, color: 'violet', width: 3 }, { f: () => 1, color: 'teal', dash: true }],
                points: [{ x: (p) => p.x, y: (p) => 100 * 2 ** -p.x, color: 'coral' }],
                readout: (p) => `${p.x.toFixed(1)} cm de plomo deja pasar **${sig(100 * 2 ** -p.x, 3)}%**`,
                goal: (p) => 100 * 2 ** -p.x <= 1 && p.x <= 6.75,
                hint: r`Necesitas $2^{-x} \le 0.01$: ¿cuántas divisiones hacen 1/100?`,
                solution: { x: 6.7 },
              },
              explain: r`Aproximadamente **6,7 cm**: $2^{-6.64} = \frac{1}{100}$. Siete mitades dan $\frac{1}{128}$. Las partículas alfa son detenidas por el papel y las beta por unos pocos milímetros de aluminio, pero las gammas sólo se desvanecen exponencialmente, razón por la cual los reactores y las salas de rayos X utilizan plomo espeso y hormigón.`,
            },
            {
              type: 'numeric',
              title: "La distancia es un escudo.",
              prompt: r`La radiación de una fuente pequeña se propaga como la luz, por lo que su intensidad cae como $\frac{1}{r^2}$. Un técnico se aleja de 1 ma 3 m de una fuente. ¿En qué factor disminuye su tasa de dosis?`,
              unit: '×',
              answer: 9,
              wrong: [{ v: 3, why: "La intensidad cae como el cuadrado de la distancia." }],
              explain: r`$3^2 = 9$ veces más bajo. **Tiempo, distancia y blindaje** son las tres reglas de la protección radiológica: pasar menos tiempo cerca de una fuente, permanecer más lejos y colocar material en el medio.`,
            },
            {
              type: 'mcq',
              title: "Grises y sieverts",
              prompt: r`La energía de radiación absorbida se mide en grises (julios por kg). Las dosis para la salud se expresan en **sieverts**. ¿Por qué la unidad diferente?`,
              choices: [
                { t: r`Sieverts pondera la dosis según el tipo de radiación y la sensibilidad del tejido.`, ok: true },
                { t: r`Los sieverts son simplemente grises más pequeños.`, why: r`Tienen la misma dimensión básica, pero los sieverts incluyen factores de ponderación.` },
                { t: r`Los grises son sólo para rayos X.`, why: r`Los grises se aplican a cualquier radiación; Los sieverts estiman el daño biológico.` },
              ],
              explain: r`Un gris de partículas alfa causa aproximadamente 20 veces más daño biológico que un gris de rayos gamma, y ​​algunos órganos son más sensibles que otros. El sievert incorpora estos factores para estimar el riesgo para la salud.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Tabletas de yodo",
              prompt: r`Después de que un accidente en un reactor libera yodo-131 radiactivo, es posible que se indique a las personas cercanas que tomen tabletas de yoduro de potasio. ¿Cómo ayudan las tabletas?`,
              choices: [
                { t: "Llenan la glándula tiroides con yodo común, por lo que absorbe poco del tipo radiactivo.", ok: true },
                { t: "Hacen que el yodo-131 se descomponga más rápido", why: "Nada químico cambia la velocidad de desintegración de un núcleo. Las tabletas actúan sobre el cuerpo, no sobre el isótopo." },
                { t: "Protegen el cuerpo de los rayos gamma.", why: "Una tableta no puede bloquear la radiación del exterior. Cambia lo que el cuerpo ingiere." },
              ],
              explain: r`La tiroides concentra yodo para producir hormonas y no puede distinguir el yodo-131 del yodo-127 estable. Primero satúrelo con el tipo estable y el yodo radiactivo saldrá del cuerpo. Con una vida media de 8 días, el yodo-131 desaparece en su mayor parte en un par de meses; Después de Chernobyl causó miles de cánceres de tiroides en niños que bebieron leche contaminada.`,
            },
          ],
          recap: [
            "Las dosis se miden en sieverts; El fondo natural es de aproximadamente 2,4 mSv por año.",
            "Cada capa de valor medio reduce a la mitad la intensidad gamma; la distancia corta la dosis como 1/r².",
            "La contaminación interna (emisores alfa, yodo-131) es la más peligrosa.",
          ],
        },
        {
          id: 'reactor',
          title: "Domar la reacción en cadena",
          summary: "Moderadores, neutrones retardados y control.",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Los neutrones lentos funcionan mejor",
              body: r`Los neutrones de fisión nacen rápidamente, aproximadamente a 2 MeV. Pero el uranio-235 tiene cientos de veces más probabilidades de absorber un neutrón **lento** (aproximadamente 0,025 eV, la energía del movimiento térmico a temperatura ambiente). Por lo tanto, la mayoría de los reactores rodean el combustible con un **moderador**: un material cuyos núcleos frenan los neutrones mediante colisiones, como una bola que rebota en otras bolas.`,
            },
            {
              type: 'interactive',
              title: "Elegir un moderador",
              body: r`Un neutrón pierde la mayor cantidad de energía en una colisión con algo de masa similar, como en una colisión frontal de dos bolas de billar. Elige un moderador para ver cuántas colisiones se necesitan para frenar un neutrón de 2 MeV a 0,025 eV. Encuentra el material que necesita **menos** colisiones.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 4, ymin: 0, ymax: 130, grid: false, height: 260, axes: { xlabel: "moderador", ylabel: "colisiones necesarias", xticks: 10, yticks: 25 },
                params: { m: { min: 0, max: 2, step: 1, value: 2, label: "moderador", color: 'violet', format: (v) => MODS[v][0] } },
                extra: ({ plot, p, s }) => [0, 1, 2].map((i) => { const n = Math.log(2e6 / 0.025) / xi(MODS[i][1]); return [s('rect', { x: plot.X(i + 0.6), y: plot.Y(n), width: plot.X(0.8) - plot.X(0), height: plot.Y(0) - plot.Y(n), rx: 4, class: i === p.m ? 'fl-coral' : 'fl-violet-soft' }), s('text', { x: plot.X(i + 1), y: plot.Y(n) - 8, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px))', text: MODS[i][0].split(' ')[0] })]; }),
                readout: (p) => { const A = MODS[p.m][1], n = Math.log(2e6 / 0.025) / xi(A); return `${MODS[p.m][0]}: acerca de **colisiones ${Math.round(n)}**`; },
                goal: (p) => p.m === 0,
                hint: "¿Qué núcleo tiene la misma masa que un neutrón?",
                solution: { m: 0 },
              },
              explain: r`El **hidrógeno** (en el agua corriente) sólo necesita unas 18 colisiones, porque un protón tiene casi la misma masa que un neutrón. El carbono (grafito) necesita alrededor de 115. Pero el hidrógeno también **absorbe** algunos neutrones, por lo que los reactores de agua ordinaria necesitan combustible enriquecido en U-235, mientras que los reactores de agua pesada (el deuterio absorbe muchos menos neutrones) pueden quemar uranio natural.`,
            },
            {
              type: 'numeric',
              title: "Física de la bola de billar",
              prompt: r`En una colisión elástica frontal, un neutrón (masa 1) que choca contra un núcleo de carbono (masa 12) en reposo mantiene una fracción $\left(\frac{A-1}{A+1}\right)^2$ de su energía. ¿Qué fracción se conserva después de un impacto frontal sobre el carbono? (3 decimales).`,
              answer: (11 / 13) ** 2,
              tol: 0.002,
              wrong: [{ v: 11 / 13, tol: 0.002, why: "Al cuadrado: la energía se expresa como la velocidad al cuadrado." }],
              explain: r`$\left(\frac{11}{13}\right)^2 \approx 0.716$: incluso un golpe directo solo elimina el 28% de la energía, y los golpes indirectos eliminan menos. Contra el hidrógeno ($A = 1$), una colisión frontal puede detener al neutrón.`,
            },
            {
              type: 'mcq',
              title: "Neutrones retardados",
              prompt: r`Los neutrones rápidos provocan la siguiente fisión en aproximadamente una diezmilésima de segundo en un reactor de potencia. Si todos los neutrones fueran rápidos, ¿por qué sería casi imposible controlar un reactor?`,
              choices: [
                { t: "La energía podría multiplicarse muchas veces en una fracción de segundo, mucho más rápido de lo que pueden moverse las barras de control.", ok: true },
                { t: "Los neutrones serían demasiado lentos para provocar la fisión.", why: "La velocidad de los neutrones no es el problema; la escala de tiempo del crecimiento es." },
                { t: "Las barras de control solo absorben neutrones retardados", why: "Las varillas absorben todos los neutrones. La cuestión es qué tan rápido puede cambiar la población." },
              ],
              explain: r`Aproximadamente el 0,65% de los neutrones de fisión se emiten segundos después por fragmentos de fisión en descomposición. Los reactores están diseñados para ser críticos sólo cuando se cuentan estos **neutrones retardados**, por lo que la energía cambia de segundos a minutos, lo suficientemente lento para las barras de control y los sistemas automáticos. Un reactor que se vuelve crítico sólo con neutrones rápidos ("rápido crítico"), como en Chernobyl en 1986, puede aumentar incontrolablemente.`,
            },
            {
              type: 'numeric',
              title: "Neutrones de sobra",
              prompt: r`Cada fisión de uranio libera alrededor de 2,4 neutrones. Para que se produzca una reacción en cadena constante, en promedio debe ocurrir exactamente 1 para provocar otra fisión. ¿Qué porcentaje de los neutrones deben perderse o absorberse en otra parte? (Número entero más cercano).`,
              hint: r`De los 2,4 neutrones, 1 debe provocar la siguiente fisión, por lo que se pierden $2.4 - 1 = 1.4$. ¿Como porcentaje de 2,4?`,
              unit: '%',
              answer: 1.4 / 2.4 * 100,
              tol: 0.6,
              explain: r`$\frac{1.4}{2.4} \approx 58\%$. Las barras de control absorben lo suficiente para mantener el factor de multiplicación exactamente en 1; sácalos un poco y la potencia aumenta, empújalos hacia adentro y cae.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Seguridad incorporada",
              prompt: r`En un reactor moderado por agua, si el núcleo se sobrecalienta y el agua hierve hasta convertirse en vapor, ¿qué sucede con la reacción en cadena?`,
              choices: [
                { t: "Se desacelera: el vapor es un mal moderador, por lo que se desaceleran menos neutrones lo suficiente como para causar fisión.", ok: true },
                { t: "Se acelera: más caliente significa más fisión", why: "En un diseño moderado por agua, la pérdida de moderador elimina los neutrones lentos y reduce la fisión." },
                { t: "Nada cambia", why: "El moderador es esencial para la reacción en cadena en estos reactores." },
              ],
              explain: r`Este **coeficiente de vacío negativo** es una característica de seguridad incorporada en la mayoría de los reactores moderados y refrigerados por agua: el sobrecalentamiento reduce automáticamente la energía. El diseño RBMK de Chernobyl, moderado por grafito, tenía un coeficiente de vacío **positivo** a baja potencia: las burbujas de vapor lo hacían más reactivo, lo que ayudó a convertir un accidente en un desastre.`,
            },
          ],
          recap: [
            "Los moderadores ralentizan los neutrones rápidos mediante colisiones; El hidrógeno funciona mejor por colisión.",
            "Los neutrones retardados (alrededor del 0,65%) hacen que los reactores sean controlables.",
            "Un coeficiente de vacío negativo hace que el sobrecalentamiento reduzca la potencia automáticamente.",
          ],
        },
      ],
    },
  ],
};
