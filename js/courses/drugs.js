import { fix, sig } from '../lib/svg.js';
import { r, FS, pick, bars } from './_chem.js';

const RT = (8.314 * 310) / 1000; // kJ/mol at body temperature

// ---------- a binding pocket with three sites; the drug has three positions to decorate ----------
const GROUPS = ['H', 'OH', 'CH₃', 'Cl', 'NH₃⁺', 'COO⁻'];
// contribution of each group (kJ/mol) at site A (H-bond acceptor), B (oily pocket), C (positive lysine)
const SCORE = [
  { H: 0, OH: -12, 'CH₃': 0, Cl: 2, 'NH₃⁺': -10, 'COO⁻': 6 },
  { H: 0, OH: 4, 'CH₃': -8, Cl: -10, 'NH₃⁺': 12, 'COO⁻': 12 },
  { H: 0, OH: -4, 'CH₃': 2, Cl: 0, 'NH₃⁺': 15, 'COO⁻': -18 },
];
const SITE = [["Aceptor de puentes de hidrógeno", 'var(--coral)', 'C=O'], ["cavidad hidrófoba", 'var(--amber)', ''], ["carga positiva", 'var(--blue)', '+']];
const dG = (p) => -12 + SCORE[0][GROUPS[p.a]] + SCORE[1][GROUPS[p.b]] + SCORE[2][GROUPS[p.c]];
const kd = (g) => Math.exp((g * 1) / RT); // mol/L
const kdText = (K) => (K < 1e-6 ? `${sig(K * 1e9, 2)} nM` : K < 1e-3 ? `${sig(K * 1e6, 2)} µM` : `${sig(K * 1e3, 2)} mM`);
function pocket({ goal, solution, a = 0, b = 0, c = 0 } = {}) {
  return {
    kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 6, grid: false, axes: false, height: 300, stackSliders: true,
    params: {
      a: { min: 0, max: 5, step: 1, value: a, label: "Posición 1", color: 'coral', format: (v) => GROUPS[v] },
      b: { min: 0, max: 5, step: 1, value: b, label: "Posición 2", color: 'amber', format: (v) => GROUPS[v] },
      c: { min: 0, max: 5, step: 1, value: c, label: "Posición 3", color: 'blue', format: (v) => GROUPS[v] },
    },
    extra: ({ plot, p, s }) => {
      const out = [];
      // the pocket: a U-shaped protein wall with three coloured sites
      out.push(s('path', { d: `M${plot.X(1)} ${plot.Y(5.6)}V${plot.Y(0.6)}H${plot.X(9)}V${plot.Y(5.6)}`, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 26, 'stroke-linejoin': 'round', 'stroke-opacity': 0.35 }));
      const sites = [[1, 4.2], [5, 0.6], [9, 4.2]];
      sites.forEach(([x, y], k) => {
        out.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 20, style: `fill:${SITE[k][1]}`, 'fill-opacity': 0.85 }));
        if (SITE[k][2]) out.push(s('text', { x: plot.X(x), y: plot.Y(y) + 5, 'text-anchor': 'middle', style: `fill:#fff;font-weight:700;${FS(13)}`, text: SITE[k][2] }));
      });
      // the drug: a ring with three arms
      const cx = plot.X(5), cy = plot.Y(3.4), R = 34;
      out.push(s('path', { d: Array.from({ length: 6 }, (_, k) => `${k ? 'L' : 'M'}${cx + R * Math.cos((k * Math.PI) / 3)} ${cy + R * Math.sin((k * Math.PI) / 3)}`).join('') + 'Z', fill: 'var(--card)', stroke: 'var(--ink)', 'stroke-width': 3.5 }));
      const arms = [[2.3, 4.0], [5, 1.8], [7.7, 4.0]];
      ['a', 'b', 'c'].forEach((k, i) => {
        const [x, y] = arms[i], g = GROUPS[p[k]], sc = SCORE[i][g];
        out.push(s('line', { x1: cx, y1: cy, x2: plot.X(x), y2: plot.Y(y), stroke: 'var(--ink)', 'stroke-width': 3.5 }));
        out.push(s('rect', { x: plot.X(x) - 30, y: plot.Y(y) - 16, width: 60, height: 32, rx: 16, fill: sc < 0 ? 'var(--success-tint)' : sc > 0 ? 'var(--error-tint)' : 'var(--card)', stroke: sc < 0 ? 'var(--success)' : sc > 0 ? 'var(--error)' : 'var(--line-2)', 'stroke-width': 2 }));
        out.push(s('text', { x: plot.X(x), y: plot.Y(y) + 6, 'text-anchor': 'middle', class: 'lbl', style: FS(15), text: g }));
      });
      return out;
    },
    readout: (p) => { const g = dG(p); return `energía de enlace ΔG = **${fix(g, 0)} kJ/mol** · Kd ≈ ${kdText(kd(g))}`; },
    goal, solution,
  };
}

// ---------- receptor occupancy and dose-response ----------
const occ = (L, Kd) => L / (L + Kd);
const hill = (dose, ec50, n = 1, top = 100) => top / (1 + (ec50 / dose) ** n);

// ---------- repeated dosing: one compartment, IV bolus ----------
const HALF = 6, VOL = 40; // hours, litres
function conc(t, D, tau) {
  const k = Math.LN2 / HALF;
  let c = 0;
  for (let t0 = 0; t0 <= t + 1e-9; t0 += tau) c += (D / VOL) * Math.exp(-k * (t - t0));
  return c;
}
function inWindow(D, tau) {
  for (let t = 24; t <= 72; t += 0.25) { const c = conc(t, D, tau); if (c < 5 || c > 15) return false; }
  return true;
}

// ---------- repeated doses: each one decays on its own, and the blood level is their sum ----------
// the same drug as the next slide: 250 mg every 6 h into 40 L, half-life 6 h
const STACK_C0 = 250 / 40, STACK_TAU = 6, STACK_N = 8;
const stackOne = (t, k) => (t >= k * STACK_TAU ? STACK_C0 * 0.5 ** ((t - k * STACK_TAU) / 6) : 0);
const stackSum = (t) => { let c = 0; for (let k = 0; k < STACK_N; k++) c += stackOne(t, k); return c; };
const STACK_COLS = ['var(--blue)', 'var(--coral)', 'var(--teal)', 'var(--violet)', 'var(--amber)', 'var(--pink)', 'var(--blue)', 'var(--coral)'];

// ---------- drug molecules binding and leaving: at [L] = Kd each receptor is occupied half the time ----------
// each receptor flips between empty and occupied after random waits (mean 1.6 s each way, as when [L] = Kd)
let BIND = null;
const bindSim = () => {
  if (BIND) return BIND;
  let seed = 61;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const T = 40, flips = [];
  for (let i = 0; i < 12; i++) {
    const f = [];
    let t = -rnd() * 1.6, on = rnd() < 0.5;
    while (t < T) { t += -1.6 * Math.log(1 - rnd() * 0.999); f.push(t); }
    flips.push({ on0: on, f });
  }
  // the fraction occupied, sampled every 0.05 s, for the running average
  const occ = [];
  for (let k = 0; k <= T / 0.05; k++) {
    const t = k * 0.05;
    occ.push(flips.filter((r) => (r.f.filter((x) => x <= t).length % 2 === 0) === r.on0).length / 12);
  }
  BIND = { flips, occ, T };
  return BIND;
};
const bindOn = (r, t) => (r.f.filter((x) => x <= t).length % 2 === 0) === r.on0;
const bindLast = (r, t) => { let last = -1e9; for (const x of r.f) if (x <= t) last = x; return last; };

export default {
  id: 'drugs',
  subject: 'physics',
  title: "Diseño de fármacos",
  level: "Avanzado",
  cover: 'drugs',
  tagline: "Cómo se fabrican los medicamentos: bolsillos vinculantes, afinidad, curvas de dosis, entrada al cuerpo y horarios de dosificación.",
  description: r`Un medicamento es una molécula formada para adaptarse a una proteína particular, con suficiente fuerza para cambiar lo que hace, y luego tiene que sobrevivir el viaje a través del cuerpo. Decore un fármaco para que quepa en un bolsillo de unión, convierta las energías de unión en constantes de disociación, lea curvas de dosis-respuesta, utilice las reglas de Lipinski para juzgar si una pastilla puede absorberse, diseñe un programa de dosificación que mantenga un fármaco en su ventana terapéutica y siga las grandes probabilidades desde un éxito en el laboratorio hasta un medicamento en el estante.

Este curso es sólo para aprendizaje, no para asesoramiento médico.`,
  prereq: "Las moléculas de la vida, y Ácidos, bases y disoluciones tampón",
  chapters: [
    {
      title: "Encontrar una persona adecuada",
      summary: "Vinculación y afinidad.",
      lessons: [
        {
          id: 'binding',
          title: "Cerradura y llave",
          summary: "A juego con un bolsillo",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Un bolsillo en una proteína.",
              body: r`La mayoría de los fármacos actúan uniéndose a una proteína (una enzima, un receptor, un canal iónico) y cambiando su comportamiento. La proteína tiene un **bolsillo de unión** repleto de características químicas: lugares que pueden aceptar un enlace de hidrógeno, parches aceitosos, grupos cargados. Un buen fármaco presenta la característica complementaria en cada punto: un donante de enlace H opuesto a un aceptor, algo aceitoso en la zona aceitosa, una carga opuesta enfrentada a una carga.

Cada buena combinación reduce la **energía libre vinculante** $\Delta G$; cada choque lo plantea. Los colores del medicamento muestran si cada grupo ayuda (verde) o perjudica (rojo).`,
              widget: pocket({ a: 2, b: 1, c: 0 }),
            },
            {
              type: 'interactive',
              title: "Diseñar una carpeta",
              prompt: r`Elige un grupo para cada posición de modo que el fármaco se una con $\Delta G$ de −45 kJ/mol o mejor.`,
              widget: pocket({ goal: (p) => (dG(p) <= -45 ? true : { ok: false, msg: `ΔG es ${fix(dG(p), 0)} kJ/mol. Haga coincidir cada sitio: algo con enlace de hidrógeno, algo aceitoso, algo negativo.` }), solution: { a: 1, b: 3, c: 5 } }),
              explain: r`El OH dona un enlace de hidrógeno al aceptor, el Cl llena la bolsa aceitosa y el carboxilato (COO⁻) se empareja con la lisina positiva: $\Delta G = -52$ kJ/mol, una constante de disociación de aproximadamente 2 nM. Los químicos medicinales crean y prueban cientos de variaciones como estas.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué no cargar en todas partes?",
              prompt: "¿Por qué poner un grupo cargado (NH₃⁺) en la bolsa aceitosa empeora la unión?",
              choices: [
                { t: "Las cargas están rodeadas de agua; despojarlo para entrar en una bolsa aceitosa cuesta energía que nada compensa", ok: true },
                { t: "Los grupos cargados son demasiado grandes", why: "El tamaño no es el problema; es la pérdida de agua alrededor de la carga." },
                { t: "El bolsillo repele a todos los grupos.", why: "La bolsa da la bienvenida a grupos aceitosos como Cl y CH₃." },
              ],
              explain: r`Antes de unirse, cada parte del fármaco está rodeada de agua. Una carga ama el agua (está fuertemente **solvatada**); enterrarlo en una bolsa aceitosa lo pierde sin recibir nada a cambio. Esta penalización de **desolvatación** es la razón por la que el diseño de fármacos es sutil.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Ajusta inducido",
              prompt: "Los bolsillos de encuadernación reales no son cerraduras rígidas. ¿Qué significa \"ajuste inducido\"?",
              choices: [
                { t: "La proteína cambia un poco de forma a medida que el fármaco se une y la envuelve.", ok: true },
                { t: "El fármaco obliga a la proteína a desplegarse por completo.", why: "La proteína permanece plegada; simplemente se ajusta." },
                { t: "Las fármacos cambian sus átomos para adaptarse.", why: "Los átomos y enlaces del fármaco siguen siendo los mismos." },
              ],
              explain: r`La idea de Daniel Koshland de 1958: ambos socios son flexibles. El diseño de fármacos moderno ejecuta simulaciones por computadora de la proteína flexible, no solo una instantánea congelada.`,
            },
          ],
          recap: [
            "Las fármacos unen los bolsillos haciendo coincidir los enlaces H, las manchas aceitosas y las cargas.",
            "Cada partido reduce ΔG; los desajustes y la desolvatación lo elevan.",
          ],
        },
        {
          id: 'affinity',
          title: "Fuerza de unión",
          summary: "Kd y ocupación",
          icon: 'link',
          steps: [
            {
              type: 'explain',
              title: "¿Qué tan apretado?",
              body: r`Para un fármaco L que se une a una proteína P, la **constante de disociación** $K_d = [\mathrm P][\mathrm L]/[\mathrm{PL}]$ es la concentración del fármaco a la que **la mitad** de las moléculas de proteína están ocupadas. Un $K_d$ más pequeño significa una unión más ajustada. La fracción ocupada es
$$\theta = \frac{[\mathrm L]}{[\mathrm L] + K_d}$$
y la energía libre de enlace es $\Delta G = RT\ln K_d$ (con $K_d$ en mol/L).`,
            },
            { /*chemanim:drugs.affinity*/
              type: 'explain',
              kicker: "Explora",
              title: "Nunca quieto",
              body: r`Doce receptores en una célula, bañados en un fármaco en una concentración exactamente igual a su $K_d$. La unión no es permanente: cada molécula de fármaco permanece en su bolsillo por un tiempo, luego se suelta y llega otra.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5.4, grid: false, axes: false, height: 280,
                animate: { param: 't', speed: 1, max: 40, loop: false },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [], t = p.t, v = bindSim();
                  // membrane with pockets
                  out.push(s('rect', { x: X(0.2), y: Y(1.5), width: X(9.8) - X(0.2), height: Y(0.5) - Y(1.5), fill: 'var(--amber)', opacity: 0.25 }));
                  // free drug molecules drifting in the solution (their number stays fixed: the concentration is held constant)
                  for (let k = 0; k < 10; k++) {
                    const x = 0.6 + ((k * 0.97 + 0.23 * t * (1 + (k % 3) * 0.3)) % 8.8), y = 2.9 + 1.7 * (0.5 + 0.5 * Math.sin(0.8 * t + k * 1.9));
                    out.push(s('circle', { cx: X(x), cy: Y(y), r: 7, fill: 'var(--violet)', opacity: 0.75 }));
                  }
                  v.flips.forEach((r, i) => {
                    const x = 0.75 + i * 0.77, on = bindOn(r, t), since = t - bindLast(r, t);
                    out.push(s('path', { d: `M${X(x - 0.3)} ${Y(1.5)}V${Y(1.0)}H${X(x + 0.3)}V${Y(1.5)}`, fill: 'var(--card)', stroke: 'var(--ink-3)', 'stroke-width': 2 }));
                    // a molecule arriving, sitting in the pocket, or leaving
                    const slide = Math.min(1, since / 0.35);
                    const y = on ? 2.4 - (2.4 - 1.25) * slide : 1.25 + (2.4 - 1.25) * slide;
                    if (on || slide < 1) out.push(s('circle', { cx: X(x), cy: Y(y), r: 7, fill: 'var(--violet)', opacity: on ? 1 : 1 - slide }));
                  });
                  return out;
                },
                readout: (p) => {
                  const v = bindSim(), k = Math.min(v.occ.length - 1, Math.round(p.t / 0.05)), now = v.occ[k];
                  const avg = v.occ.slice(0, k + 1).reduce((a, b) => a + b, 0) / (k + 1);
                  return `ocupado ahora: ${Math.round(now * 12)} de 12 · promedio hasta ahora: ${fix(100 * avg, 0)}%`;
                },
              },
              after: r`En cualquier instante se ocupa un conjunto diferente de receptores, pero en promedio a lo largo del tiempo cada uno se llena la mitad del tiempo: $\theta = [\mathrm L]/([\mathrm L] + K_d) = 1/2$. Eso es lo que significa $K_d$. Una carpeta más apretada tampoco dura para siempre; en general se suelta con menos frecuencia, por lo que alcanza la misma media ocupación en una concentración menor. Los químicos medicinales ahora también ajustan ese **tiempo de residencia** directamente, porque un fármaco que permanece unido por más tiempo puede seguir funcionando después de que su nivel en sangre baje.`,
            },
            {
              type: 'interactive',
              title: "Noventa por ciento ocupado",
              prompt: r`Un fármaco tiene $K_d = 10$ nM. Encuentra la concentración que ocupa el 90% de los receptores.`,
              widget: {
                kind: 'graph', xmin: -1, xmax: 3, ymin: 0, ymax: 1, height: 300, grid: false,
                axes: { xticks: 1, yticks: 0.25, xlabel: "fármaco (nM)", ylabel: "receptores ocupados", yAt: 0, xAt: -1, xfmt: (v) => sig(10 ** v, 1, true), yfmt: (v) => `${Math.round(v * 100)}%` },
                params: { l: { min: -1, max: 3, step: 0.02, value: 0, label: "fármaco", format: (v) => `${sig(10 ** v, 2, true)} nM` } },
                curves: [{ f: (x) => occ(10 ** x, 10), color: 'violet' }, { f: () => 0.9, color: 'muted', dash: true }],
                points: [{ x: (p) => p.l, y: (p) => occ(10 ** p.l, 10), color: 'coral' }],
                readout: (p) => `${fix(100 * occ(10 ** p.l, 10), 1)}% ocupado`,
                goal: (p) => (Math.abs(occ(10 ** p.l, 10) - 0.9) <= 0.006 ? true : { ok: false, msg: occ(10 ** p.l, 10) < 0.9 ? "Más droga." : "Menos droga: ya pasaste el 90%." }),
                solution: { l: 1.96 },
              },
              explain: r`$\theta = 0.9$ significa $[\mathrm L] = 9K_d = 90$ nM. Pasar del 50% al 90% de ocupación requiere nueve veces más concentración; El 99% necesitaría 99 veces. Los rendimientos decrecientes están incluidos en la vinculación.`,
            },
            {
              type: 'numeric',
              title: "Diez veces más apretado",
              prompt: r`A temperatura corporal, $RT = 2.58$ kJ/mol. ¿Cuánto más negativo debe ser $\Delta G$ para que un fármaco se una diez veces más fuerte (un $K_d$ diez veces más pequeño)? (kJ/mol, un decimal).`,
              hint: r`$K_d = e^{\Delta G / RT}$. Hacer que $K_d$ sea diez veces más pequeño significa que $\Delta G$ cae en $RT \ln 10 = 2.58 \times 2.303$.`,
              unit: 'kJ/mol',
              answer: 5.9,
              tol: 0.1,
              explain: r`$\Delta G$ cambia en $RT \ln 10 = 2.58 \times 2.303 \approx 5.9$ kJ/mol. Un enlace de hidrógeno extra bueno puede valer aproximadamente eso, razón por la cual un solo átomo puede cambiar su potencia diez veces.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "De energía a Kd",
              prompt: r`Un fármaco se une con $\Delta G = -46$ kJ/mol. Usando $K_d = e^{\Delta G / RT}$ con $RT = 2.58$ kJ/mol, ¿qué es $K_d$ en nanomolar? (Número entero más cercano).`,
              hint: r`$K_d = e^{-46/2.58}$ da molar (M). 1 M $= 10^9$ nM.`,
              unit: 'nM',
              answer: 18,
              tol: 1.5,
              explain: r`$e^{-46/2.58} = e^{-17.8} \approx 1.8 \times 10^{-8}$ M $\approx 18$ nM: potencia típica de un fármaco moderno.`,
            },
          ],
          recap: [
            "Kd: concentración a media ocupación; más pequeño es más apretado.",
            "θ = [L]/([L] + Kd); El 90% necesita 9 × Kd.",
            "Cada 10× en Kd ≈ 5,9 kJ/mol en ΔG a 37 °C.",
          ],
        },
        {
          id: 'dose',
          title: "Dosis-Respuesta",
          summary: "Potencia y eficacia",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              title: "Una curva en forma de S",
              body: r`Grafique el efecto de un fármaco frente al **logaritmo** de su dosis y normalmente obtendrá una curva en forma de S. Dos números lo describen:
- **potencia**: el $\mathrm{EC_{50}}$, la dosis que da la mitad del efecto máximo (más a la izquierda = más potente),
- **eficacia**: la altura de la meseta, el mayor efecto que el fármaco puede producir.`,
              widget: {
                kind: 'graph', xmin: -1, xmax: 3, ymin: 0, ymax: 110, height: 300, grid: false,
                axes: { xticks: 1, yticks: 25, xlabel: "dosis (mg)", ylabel: "efecto (%)", yAt: 0, xAt: -1, xfmt: (v) => sig(10 ** v, 1, true) },
                curves: [{ f: (x) => hill(10 ** x, 1), color: 'blue' }, { f: (x) => hill(10 ** x, 30), color: 'coral' }, { f: (x) => hill(10 ** x, 3, 1, 55), color: 'teal' }],
                extra: ({ plot, s }) => [s('text', { x: plot.X(-0.6), y: plot.Y(85), class: 'lbl halo-text', style: `fill:var(--blue);${FS(13)}`, text: 'A' }), s('text', { x: plot.X(2.4), y: plot.Y(75), class: 'lbl halo-text', style: `fill:var(--coral);${FS(13)}`, text: 'B' }), s('text', { x: plot.X(2.4), y: plot.Y(45), class: 'lbl halo-text', style: `fill:var(--teal);${FS(13)}`, text: 'C' })],
              },
            },
            {
              type: 'mcq',
              title: "Mas potente",
              widget: {
                kind: 'graph', xmin: -1, xmax: 3, ymin: 0, ymax: 110, height: 300, grid: false,
                axes: { xticks: 1, yticks: 25, xlabel: "dosis (mg)", ylabel: "efecto (%)", yAt: 0, xAt: -1, xfmt: (v) => sig(10 ** v, 1, true) },
                curves: [{ f: (x) => hill(10 ** x, 1), color: 'blue' }, { f: (x) => hill(10 ** x, 30), color: 'coral' }, { f: (x) => hill(10 ** x, 3, 1, 55), color: 'teal' }],
                extra: ({ plot, s }) => [s('text', { x: plot.X(-0.6), y: plot.Y(85), class: 'lbl halo-text', style: `fill:var(--blue);${FS(13)}`, text: 'A' }), s('text', { x: plot.X(2.4), y: plot.Y(75), class: 'lbl halo-text', style: `fill:var(--coral);${FS(13)}`, text: 'B' }), s('text', { x: plot.X(2.4), y: plot.Y(45), class: 'lbl halo-text', style: `fill:var(--teal);${FS(13)}`, text: 'C' })],
              },
              prompt: "¿Qué fármaco del cuadro es el más potente?",
              choices: [
                { t: 'A', ok: true },
                { t: 'B', why: "B necesita aproximadamente 30 veces más medicamento para lograr el mismo efecto." },
                { t: 'C', why: "La EC₅₀ de C es de 3 mg y su efecto máximo es menor." },
              ],
              explain: r`A alcanza la mitad de su máximo con sólo 1 mg. B es menos potente pero igual de eficaz una vez que la dosis es lo suficientemente alta. C es un **agonista parcial**: incluso una dosis enorme proporciona sólo el 55%.`,
            },
            {
              type: 'interactive',
              title: "Leer la CE₅₀",
              prompt: r`Deslice la dosis para encontrar el $\mathrm{EC_{50}}$ del fármaco B: la dosis que produce un efecto del 50 %.`,
              widget: {
                kind: 'graph', xmin: -1, xmax: 3, ymin: 0, ymax: 110, height: 300, grid: false,
                axes: { xticks: 1, yticks: 25, xlabel: "dosis (mg)", ylabel: "efecto (%)", yAt: 0, xAt: -1, xfmt: (v) => sig(10 ** v, 1, true) },
                params: { d: { min: -1, max: 3, step: 0.02, value: 0, label: "dosis", format: (v) => `${sig(10 ** v, 2, true)} mg` } },
                curves: [{ f: (x) => hill(10 ** x, 30), color: 'coral' }, { f: () => 50, color: 'muted', dash: true }],
                points: [{ x: (p) => p.d, y: (p) => hill(10 ** p.d, 30), color: 'coral' }],
                readout: (p) => `efecto ${fix(hill(10 ** p.d, 30), 1)}%`,
                goal: (p) => (Math.abs(hill(10 ** p.d, 30) - 50) <= 1.2 ? true : { ok: false, msg: "Consigue el efecto al 50%." }),
                solution: { d: 1.48 },
              },
              explain: r`Unos 30 mg. En un eje logarítmico, la curva es simétrica con respecto al $\mathrm{EC_{50}}$, por lo que es el punto más fácil de leer con precisión.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El margen de seguridad",
              prompt: "La ED₅₀ (dosis efectiva para la mitad de los pacientes) de un fármaco es de 10 mg y su TD₅₀ (dosis tóxica para la mitad de los pacientes) es de 1000 mg. Un segundo fármaco tiene ED₅₀ 10 mg y TD₅₀ 30 mg. ¿Cuál preferirías tomar, en igualdad de condiciones?",
              choices: [
                { t: "El primero: su índice terapéutico (TD₅₀/ED₅₀) es 100, versus 3", ok: true },
                { t: "El segundo: es igual de potente", why: "Son igualmente potentes; la diferencia es qué tan cerca está la dosis tóxica." },
              ],
              explain: r`El **índice terapéutico** mide el margen de seguridad. Los medicamentos con índices pequeños (como la warfarina o la digoxina) necesitan un control cuidadoso de los niveles en sangre.`,
            },
          ],
          recap: [
            "La dosis-respuesta en una escala logarítmica tiene forma de S.",
            "Potencia = EC₅₀ (menor es más potente); eficacia = efecto máximo.",
            "Índice terapéutico = TD₅₀ / ED₅₀.",
          ],
        },
      ],
    },
    {
      title: "En el cuerpo",
      summary: "Absorción, vida media, dosificación.",
      lessons: [
        {
          id: 'lipinski',
          title: "Entrar",
          summary: "La regla de cinco de Lipinski",
          icon: 'flag',
          steps: [
            {
              type: 'explain',
              title: "La regla de cinco",
              body: r`Una pastilla debe disolverse en el intestino y luego deslizarse a través de las membranas aceitosas de la pared intestinal. Christopher Lipinski (1997) observó que la mayoría de los fármacos orales obedecen a cuatro límites, todos ellos múltiplos de cinco:
- masa molar inferior a **500** g/mol,
- **logP** (cuánto prefiere el petróleo al agua, escala logarítmica) por debajo de **5**,
- no más de **5** donantes de enlaces de hidrógeno (OH y NH),
- no más de **10** aceptores de enlaces de hidrógeno (átomos de N y O).

Demasiado grande, demasiado grasosa o demasiado polar, y una molécula normalmente no se absorbe bien.`,
            },
            {
              type: 'interactive',
              title: "Cuenta los donantes",
              prompt: r`Paracetamol (acetaminofeno). Aprovecha cada **donante** de enlace de hidrógeno (un N u O que lleva hidrógeno).`,
              widget: pick({ smiles: 'CC(=O)NC1=CC=C(O)C=C1', style: 'skeletal', bond: 56, h: 220, pick: (i, a) => a.el === 'N' || a.el === 'O', answer: [3, 8], extraMsg: "El oxígeno C=O no tiene hidrógeno: es un aceptor, no un donante.", missMsg: "Hay otro N – H u O – H." }),
              explain: r`El N –H de la amida y el fenol O –H: dos donantes. Con tres aceptores N/O y una masa molar de 151, el paracetamol pasa cómodamente todas las reglas de Lipinski y se absorbe en una hora.`,
            },
            {
              type: 'multi',
              title: "Rompedores de reglas",
              prompt: "¿Cuál de ellas infringe al menos una de las reglas de Lipinski?",
              choices: [
                { t: "Una molécula de masa molar 820 g/mol.", ok: true },
                { t: "Una molécula con 7 grupos OH.", ok: true },
                { t: "Una molécula con logP de 7", ok: true },
                { t: "Aspirina (180 g/mol, 1 donante, 4 aceptores, logP 1,2)", why: "La aspirina pasa todas las reglas." },
              ],
              explain: r`El tamaño, demasiados donantes y demasiada untuosidad rompen una regla. (Algunos medicamentos importantes, como muchos antibióticos y la ciclosporina, los rompen de todos modos y utilizan otras vías o trucos: las reglas son pautas).`,
            },
            {
              type: 'numeric',
              title: "Aspirina en el estómago",
              prompt: r`La aspirina es un ácido débil (pKa 3,5). En el ácido del estómago (pH 1,5), ¿qué porcentaje se encuentra en la forma neutra y no ionizada que cruza las membranas? (Fracción neutral $= 1/(1 + 10^{\mathrm{pH} - \mathrm pK_a})$; un decimal).`,
              unit: '%',
              answer: 99,
              tol: 0.1,
              explain: r`$1/(1 + 10^{-2}) = 0.990$: 99% neutral, por lo que la aspirina se absorbe parcialmente en el estómago. En el intestino delgado (pH alrededor de 6,5) está mayoritariamente ionizado, pero su enorme superficie aún deja pasar una gran cantidad (ver Ácidos, bases y tampones).`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "fármacos cerebrales",
              prompt: "Los medicamentos para el cerebro también deben cruzar la barrera hematoencefálica, una capa de células herméticamente sellada. ¿Qué propiedad ayuda más?",
              choices: [
                { t: "Pequeño, bastante aceitoso y con pocos donantes de enlaces de hidrógeno.", ok: true },
                { t: "Muchos grupos cargados", why: "Las cargas mantienen a las moléculas alejadas de las membranas aceitosas." },
                { t: "tamaño muy grande", why: "Las moléculas grandes generalmente no pueden cruzarse; los anticuerpos, por ejemplo, apenas ingresan al cerebro." },
              ],
              explain: r`Los fármacos penetrantes del cerebro tienden a tener una masa molar inferior a aproximadamente 450, pocos donantes y un logP moderado: versiones más estrictas de las reglas de Lipinski. Ésa es en parte la razón por la que muchos fármacos cerebrales prometedores fracasan.`,
            },
          ],
          recap: [
            "Lipinski: MW < 500, logP < 5, ≤ 5 donantes, ≤ 10 aceptores.",
            "El neutro forma membranas cruzadas; El pH establece cuánto es neutro.",
          ],
        },
        {
          id: 'pk',
          title: "Vida media y dosificación",
          summary: "Quedarse en la ventana",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "Abajo a la mitad",
              body: r`Después de una dosis, el cuerpo elimina el fármaco a un ritmo proporcional a su cantidad: su concentración cae exponencialmente, reduciéndose a la mitad cada **vida media**. Un fármaco funciona cuando su nivel en sangre está dentro de la **ventana terapéutica**: lo suficientemente alto para actuar, lo suficientemente bajo para evitar la toxicidad.

Las dosis repetidas se acumulan hasta que cada dosis reemplaza lo que se eliminó desde la última: **estado estable**, que se alcanza después de aproximadamente cuatro o cinco vidas medias.`,
            },
            { /*chemanim:drugs.pk*/
              type: 'explain',
              kicker: "Explora",
              title: "Las dosis se acumulan",
              body: r`Medicamento con vida media de 6 horas, una dosis cada 6 horas. Cada curva de color es lo que haría una dosis única por sí sola: saltar hacia arriba y luego reducirse a la mitad cada 6 horas. La curva negra es el nivel en sangre, simplemente la **suma** de todos ellos.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 48, ymin: 0, ymax: 14, height: 300, grid: false,
                axes: { xticks: 6, yticks: 2, xlabel: "tiempo (horas)", ylabel: "nivel en sangre (mg/L)", yAt: 0, xAt: 0 },
                animate: { param: 't', speed: 4, max: 48, loop: false },
                extra: ({ plot, p, s }) => {
                  const out = [], tEnd = Math.min(48, p.t);
                  for (let k = 0; k < STACK_N; k++) {
                    if (k * STACK_TAU > tEnd) break;
                    let d = '';
                    for (let t = k * STACK_TAU; t <= tEnd + 1e-9; t += 0.25) d += `${d ? 'L' : 'M'}${plot.X(t).toFixed(1)} ${plot.Y(stackOne(t, k)).toFixed(1)}`;
                    out.push(s('path', { d: `M${plot.X(k * STACK_TAU).toFixed(1)} ${plot.Y(0).toFixed(1)}` + d.replace(/^M/, 'L'), fill: 'none', stroke: STACK_COLS[k], 'stroke-width': 2, 'stroke-opacity': 0.7 }));
                  }
                  let d = '';
                  for (let t = 0; t <= tEnd + 1e-9; t += 0.1) d += `${d ? 'L' : 'M'}${plot.X(t).toFixed(1)} ${plot.Y(stackSum(t)).toFixed(1)}`;
                  out.push(s('path', { d, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3 }));
                  for (const [lv, txt] of [[12.5, "pico constante 12,5"], [6.25, "valle constante 6.25"]]) {
                    out.push(s('line', { x1: plot.X(0), x2: plot.X(48), y1: plot.Y(lv), y2: plot.Y(lv), stroke: 'var(--ink-3)', 'stroke-width': 1.2, 'stroke-dasharray': '4 5' }));
                    out.push(s('text', { x: plot.X(47.5), y: plot.Y(lv) - 5, 'text-anchor': 'end', class: 'lbl halo-text', style: `fill:var(--ink-2);${FS(11)}`, text: txt }));
                  }
                  return out;
                },
                readout: (p) => {
                  const t = Math.min(48, p.t);
                  return `${fix(t, 0)} h · dosis hasta el momento: ${Math.min(STACK_N, Math.floor(t / STACK_TAU + 1e-9) + 1)} · nivel en sangre ${fix(stackSum(t), 1)} mg/L`;
                },
              },
              after: r`Cada dosis deja una cola que sigue ahí cuando llega la siguiente, por lo que los mínimos suben: 3,1, 4,7, 5,5, 5,9, 6,1… mg/L, acercándose a 6,25. El estado de equilibrio se alcanza no porque el cuerpo cambie sino porque las colas se suman hasta un nivel en el que **cada nueva dosis reemplaza exactamente lo que se eliminó** desde la última. Dado que cada cola reduce a la mitad cada vida media, el ascenso es del 50%, 75%, 88%, 94%, 97% del camino después de una a cinco vidas medias: de ahí la regla general.`,
            },
            {
              type: 'interactive',
              title: "Diseñar el horario",
              prompt: r`Este fármaco tiene una vida media de 6 horas. Elige una dosis y un intervalo de dosificación que mantengan el nivel en sangre entre 5 y 15 mg/L (sombreado) desde el día 2 en adelante.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 72, ymin: 0, ymax: 30, height: 320, grid: false, stackSliders: true,
                axes: { xticks: 12, yticks: 5, xlabel: "tiempo (horas)", ylabel: "nivel en sangre (mg/L)", yAt: 0, xAt: 0 },
                params: {
                  D: { min: 50, max: 600, step: 25, value: 500, label: "dosis", color: 'coral', format: (v) => `${v} mg` },
                  tau: { min: 4, max: 24, step: 2, value: 12, label: "cada", format: (v) => `${v} h` },
                },
                under: ({ plot, s }) => [s('rect', { x: plot.left, y: plot.Y(15), width: plot.right - plot.left, height: plot.Y(5) - plot.Y(15), fill: 'var(--success)', 'fill-opacity': 0.1 })],
                curves: [{ f: (t, p) => conc(t, p.D, p.tau), color: 'blue', n: 720 }],
                readout: (p) => (inWindow(p.D, p.tau) ? "Dentro de la ventana desde el día 2 ✓" : "Sale de la ventana en algún momento después de 24 h."),
                goal: (p) => (inWindow(p.D, p.tau) ? true : { ok: false, msg: "El nivel oscila fuera de la banda sombreada. Dosis más pequeñas, más a menudo, producen oscilaciones más pequeñas." }),
                solution: { D: 250, tau: 6 },
              },
              explain: r`Con dosis cada vida media (6 h), cada dosis duplica el mínimo: a partir de 250 mg el nivel oscila entre aproximadamente 6,3 y 12,5 mg/L. Aquí es imposible realizar intervalos largos: a las doce horas el nivel cae a un cuarto, más que el rango triple de la ventana. Es por eso que los medicamentos de vida media corta vienen en formas de liberación lenta.`,
            },
            {
              type: 'numeric',
              title: "Lavado",
              prompt: r`¿Qué porcentaje de un fármaco le quedan cinco vidas medias después de la última dosis? (Un decimal.)`,
              hint: r`Cada vida media reduce a la mitad lo que queda: $\left(\frac12\right)^5$, como porcentaje.`,
              unit: '%',
              answer: 3.1,
              tol: 0.05,
              explain: r`$0.5^5 = 0.031$: alrededor del 3%. "Cinco vidas medias" es la regla general habitual para que un fármaco desaparezca esencialmente y para que un nuevo régimen de dosificación alcance un estado estable.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Una dosis de carga",
              prompt: "Un fármaco con una vida media de 24 horas tardaría cuatro o cinco días en alcanzar el estado estable. ¿Cómo consiguen los médicos que funcione desde el primer día?",
              choices: [
                { t: "Administre una primera dosis mayor (una dosis de carga) y luego dosis de mantenimiento más pequeñas.", ok: true },
                { t: "Administre la dosis normal con más frecuencia para siempre.", why: "Eso sobrepasaría la ventana una vez que se alcance el estado estable." },
                { t: "No se puede hacer nada", why: "Una dosis de carga salta directamente al nivel de estado estacionario." },
              ],
              explain: r`Una dosis de carga llena el cuerpo hasta el nivel objetivo de inmediato; las dosis de mantenimiento reemplazan sólo lo que se elimina. Se utiliza para medicamentos como la digoxina y algunos antibióticos.`,
            },
          ],
          recap: [
            "Los niveles del fármaco caen a la mitad en cada semivida.",
            "Estado estacionario después de aproximadamente 4 a 5 vidas medias; intervalos más cortos dan oscilaciones más pequeñas.",
            "Las dosis de carga alcanzan rápidamente el nivel objetivo.",
          ],
        },
        {
          id: 'inhibitors',
          title: "Enzimas bloqueadoras",
          summary: "Inhibidores como medicamentos.",
          icon: 'hand',
          steps: [
            {
              type: 'explain',
              title: "Atascar la máquina",
              body: r`Muchos medicamentos son **inhibidores** de enzimas. Un inhibidor **competitivo** se parece al sustrato y ocupa el sitio activo; puede ser superado por una gran cantidad de sustrato, por lo que plantea el aparente $K_m$:
$$K_m^{\text{aparente}} = K_m\left(1 + \frac{[\mathrm I]}{K_i}\right)$$
donde $K_i$ es la constante de disociación del inhibidor. Las estatinas (colesterol), los inhibidores de la ECA (presión arterial) y muchos antivirales funcionan de esta manera. Otros se unen **irreversiblemente**, formando un enlace covalente: la aspirina y la penicilina.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 20, ymin: 0, ymax: 11, height: 300, grid: false,
                axes: { xticks: 5, yticks: 2, xlabel: "sustrato (mM)", ylabel: "tarifa", yAt: 0, xAt: 0 },
                params: { I: { min: 0, max: 40, step: 1, value: 10, label: "inhibidor", color: 'coral', format: (v) => `${v} nM` } },
                curves: [{ f: (x) => (10 * x) / (2 + x), color: 'muted', dash: true }, { f: (x, p) => (10 * x) / (2 * (1 + p.I / 5) + x), color: 'coral' }],
                readout: (p) => `Km aparente = ${fix(2 * (1 + p.I / 5), 1)} mM (Ki = 5 nM) · Vmax sin cambios`,
              },
            },
            {
              type: 'numeric',
              title: "¿Cuánto inhibidor?",
              prompt: r`Una enzima tiene $K_m = 2$ mM. Un inhibidor competitivo tiene $K_i = 5$ nM. ¿Qué concentración de inhibidor (nM) hace que el $K_m$ aparente sea diez veces más grande?`,
              hint: r`Aparente $K_m = K_m\left(1 + \frac{[\mathrm I]}{K_i}\right)$. Diez veces más grande significa $1 + \frac{[\mathrm I]}{5} = 10$.`,
              unit: 'nM',
              answer: 45,
              tol: 0.5,
              wrong: [{ v: 50, why: r`$1 + [I]/K_i = 10$ significa $[I] = 9K_i$.` }],
              explain: r`$1 + [\mathrm I]/5 = 10$ da $[\mathrm I] = 45$ nM. A niveles normales de sustrato, la enzima funciona a una pequeña fracción de su velocidad no inhibida.`,
            },
            {
              type: 'mcq',
              title: "El truco de la aspirina",
              prompt: "La aspirina transfiere su grupo acetilo a una serina en el sitio activo de la enzima COX. ¿Por qué una dosis baja protege contra los coágulos de sangre durante días?",
              choices: [
                { t: "La enzima queda permanentemente desactivada; las plaquetas, que no pueden producir nuevas proteínas, permanecen bloqueadas durante toda su vida", ok: true },
                { t: "La aspirina permanece en la sangre durante días.", why: "La aspirina se elimina en cuestión de horas." },
                { t: "La aspirina diluye la sangre como el agua.", why: "Funciona bloqueando una enzima, no diluyendo nada." },
              ],
              explain: r`La inhibición covalente irreversible dura más que el fármaco. Las plaquetas no tienen núcleo, por lo que no pueden reemplazar la COX acetilada; el efecto dura hasta que las plaquetas bloqueadas son reemplazadas por otras nuevas, durante 7 a 10 días.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Penicilina",
              prompt: "La penicilina mata las bacterias pero es inofensiva para nosotros. ¿Por qué?",
              choices: [
                { t: "Bloquea una enzima que construye paredes celulares bacterianas, que las células humanas no tienen.", ok: true },
                { t: "Las células humanas son demasiado grandes para que entre.", why: "La selectividad proviene del objetivo, no del tamaño." },
                { t: "Sólo funciona en el intestino.", why: "La penicilina actúa en todo el cuerpo." },
              ],
              explain: r`El anillo tenso de cuatro miembros de la penicilina imita parte del bloque de construcción de la pared celular y acila la transpeptidasa bacteriana de forma irreversible. No existe tal enzima en las células humanas: un objetivo farmacológico perfecto. Las bacterias se defienden con enzimas (β-lactamasas) que destruyen el anillo, una ruta hacia la resistencia a los antibióticos.`,
            },
          ],
          recap: [
            "Los inhibidores competitivos aumentan el Km aparente: Km(1 + [I]/Ki).",
            "Los inhibidores irreversibles (covalentes) como la aspirina y la penicilina duran más que el fármaco.",
            "Existen buenos objetivos en el patógeno pero no en nosotros.",
          ],
        },
        {
          id: 'discovery',
          title: "Del golpe a la medicina",
          summary: "Las largas probabilidades",
          icon: 'trophy',
          steps: [
            {
              type: 'explain',
              title: "Un embudo",
              body: r`Descubrir un fármaco suele tardar entre 10 y 15 años: examinar cientos de miles de compuestos en busca de un **resultado**, mejorarlo hasta convertirlo en un **principal** fabricando y probando análogos, luego probar el candidato en células, animales y, finalmente, en personas (fases clínicas I, II y III). La mayoría de los candidatos fracasan en el camino:`,
              widget: bars([['phase I\n→ II', 52, 'blue'], ["fase II\n→III", 29, 'violet'], ["fase III\n→ presentación", 58, 'teal'], ['filing\n→ approval', 91, 'green']], { ymax: 100, yticks: 25, ylabel: "probabilidad de aprobar (%)", height: 280, unit: '%', labelSize: 12 }),
              after: r`Tasas de éxito típicas para cada paso (promedios de toda la industria durante la última década; varían mucho según la enfermedad).`,
            },
            {
              type: 'numeric',
              title: "Multiplica las probabilidades",
              widget: bars([['phase I\n→ II', 52, 'blue'], ["fase II\n→III", 29, 'violet'], ["fase III\n→ presentación", 58, 'teal'], ['filing\n→ approval', 91, 'green']], { ymax: 100, yticks: 25, ylabel: "probabilidad de aprobar (%)", height: 280, unit: '%', labelSize: 12 }),
              prompt: r`Utilizando el cuadro, ¿cuál es la probabilidad de que un medicamento que ingresa a la fase I finalmente sea aprobado? (Porcentaje, un decimal.)`,
              unit: '%',
              answer: 8,
              tol: 0.3,
              wrong: [{ v: 57.5, why: "Multiplica las probabilidades; no los promedies." }],
              explain: r`$0.52 \times 0.29 \times 0.58 \times 0.91 \approx 0.080$: alrededor del 8%, aproximadamente uno de cada doce. La fase II, en la que un fármaco primero tiene que demostrar que realmente funciona en los pacientes, es el mayor obstáculo.`,
            },
            {
              type: 'mcq',
              title: "Estructura-actividad",
              prompt: "Se probaron análogos de plomo: reemplazando CH₃ por Cl mejoró la potencia 8 veces; con Br, 10×; con I, 2×; con OH, fue 50 veces peor. ¿Qué sugiere eso sobre esa parte del bolsillo?",
              choices: [
                { t: "Es una bolsa aceitosa de tamaño limitado: las halógenas medianas encajan mejor", ok: true },
                { t: "Quiere un enlace de hidrógeno", why: "El OH, el único grupo con enlaces H, fue con diferencia el peor." },
                { t: "esta cargado positivamente", why: "Ninguno de estos grupos está acusado; la tendencia sigue el tamaño y la untuosidad." },
              ],
              explain: r`Los grupos oleosos más grandes ayudan hasta que crecen demasiado (yodo). El OH polar es penalizado. La lectura de estas **relaciones estructura-actividad** les indica a los químicos la forma de un bolsillo que no pueden ver.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Por qué tan caro?",
              prompt: "Las estimaciones del costo de llevar un nuevo medicamento al mercado a menudo superan los mil millones de dólares. ¿Cuál es la razón más importante?",
              choices: [
                { t: "Pagar por todos los candidatos que fracasaron en el camino", ok: true },
                { t: "El costo de los químicos en la pastilla final.", why: "Fabricar el medicamento en sí suele ser barato; la investigación no lo es." },
                { t: "Publicidad", why: "Los costos de marketing son grandes, pero estas estimaciones son de investigación y desarrollo." },
              ],
              explain: r`Dado que sólo 1 de cada 12 candidatos clínicos tiene éxito (y muchos más fracasan antes de la clínica), cada éxito debe cubrir los fracasos. Una mejor predicción de qué moléculas funcionarán, a través de la biología estructural, la predicción de estructuras basada en inteligencia artificial y una química más inteligente, es la gran esperanza para abaratar los medicamentos.`,
            },
          ],
          recap: [
            "Acertar → liderar → candidato → fases I-III → aprobación.",
            "Sólo ~8% de los medicamentos que entran en ensayos están aprobados.",
            "Las relaciones estructura-actividad trazan un bolsillo invisible.",
          ],
        },
      ],
    },
  ],
};
