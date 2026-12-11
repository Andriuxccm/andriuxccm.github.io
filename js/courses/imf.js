import { fix, sig } from '../lib/svg.js';
import { r, FS, view, pick, bars } from './_chem.js';

// ---------- phase diagrams (temperature in °C, pressure on a log scale in atm) ----------
const K = 273.15;
const SUBST = {
  water: { tp: [0.01, 0.00604], bp: [100, 1], cp: [374, 218], subB: 6140, melt: -0.0074, name: "agua", solid: 'ice' },
  co2: { tp: [-56.6, 5.11], bp: null, cp: [31.0, 72.8], subB: 3140, melt: 0.02, name: "dióxido de carbono", solid: "hielo seco" },
};
// vapour pressure of the liquid (through the triple point, the normal boiling point if there is one, and the critical point)
function vap(S, Tc) {
  const t = Tc + K, [t0, p0] = S.tp, [tc, pc] = S.cp;
  if (S.bp && Tc <= S.bp[0]) { const B = Math.log(S.bp[1] / p0) / (1 / (t0 + K) - 1 / (S.bp[0] + K)); return p0 * Math.exp(B * (1 / (t0 + K) - 1 / t)); }
  const [ta, pa] = S.bp ? S.bp : S.tp;
  const B = Math.log(pc / pa) / (1 / (ta + K) - 1 / (tc + K));
  return pa * Math.exp(B * (1 / (ta + K) - 1 / t));
}
const subl = (S, Tc) => S.tp[1] * Math.exp(S.subB * (1 / (S.tp[0] + K) - 1 / (Tc + K)));
const meltT = (S, P) => S.tp[0] + S.melt * (P - S.tp[1]);
function phaseOf(S, Tc, P) {
  if (Tc > S.cp[0] && P > S.cp[1]) return "fluido supercrítico";
  if (Tc < meltT(S, P)) return P > (Tc < S.tp[0] ? subl(S, Tc) : 0) ? "sólido" : 'gas';
  if (Tc > S.cp[0]) return 'gas';
  return P > vap(S, Tc) ? "líquido" : 'gas';
}
function phaseDiagram(key, { T0, lp0, xmin, xmax, ymin, ymax, xticks, goal, solution, readout } = {}) {
  const S = SUBST[key];
  return {
    kind: 'graph', xmin, xmax, ymin, ymax, height: 380, padL: 66, grid: false,
    axes: { xticks, yticks: 1, xlabel: "temperatura (°C)", ylabel: "presión (atm)", yAt: ymin, xAt: xmin, yfmt: (v) => sig(10 ** v, 1, true) },
    params: { T: { min: xmin, max: xmax, step: 1, value: T0, slider: false }, lp: { min: ymin, max: ymax, step: 0.05, value: lp0, slider: false } },
    curves: [
      { f: (x) => Math.log10(subl(S, x)), from: xmin, to: S.tp[0], color: 'ink' },
      { f: (x) => Math.log10(vap(S, x)), from: S.tp[0], to: S.cp[0], color: 'ink' },
      { param: { x: (t) => meltT(S, 10 ** t), y: (t) => t, t0: Math.log10(S.tp[1]), t1: ymax }, color: 'ink' },
      { f: () => 0, color: 'muted', dash: true },
    ],
    under: ({ plot, s }) => [
      s('text', { x: plot.X((xmin + S.tp[0]) / 2), y: plot.Y(ymax - (ymax - ymin) * 0.3), 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--blue);${FS(16)}`, text: "SÓLIDO" }),
      s('text', { x: plot.X(S.tp[0] + (S.cp[0] - S.tp[0]) * 0.4), y: plot.Y(ymax - (ymax - ymin) * 0.12), 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--teal);${FS(16)}`, text: "LÍQUIDO" }),
      s('text', { x: plot.X(S.tp[0] + (xmax - S.tp[0]) * 0.6), y: plot.Y(ymin + (ymax - ymin) * 0.14), 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--coral);${FS(16)}`, text: 'GAS' }),
    ],
    extra: ({ plot, s }) => [
      s('circle', { cx: plot.X(S.tp[0]), cy: plot.Y(Math.log10(S.tp[1])), r: 5, fill: 'var(--ink)' }),
      s('circle', { cx: plot.X(S.cp[0]), cy: plot.Y(Math.log10(S.cp[1])), r: 5, fill: 'var(--ink)' }),
      s('text', { x: plot.X(S.tp[0]) + 8, y: plot.Y(Math.log10(S.tp[1])) + 18, class: 'lbl halo-text', style: `fill:var(--ink-2);${FS(12)}`, text: "punto triple" }),
      s('text', { x: plot.X(S.cp[0]) - 6, y: plot.Y(Math.log10(S.cp[1])) - 10, 'text-anchor': 'end', class: 'lbl halo-text', style: `fill:var(--ink-2);${FS(12)}`, text: "punto crítico" }),
    ],
    points: [{ x: (p) => p.T, y: (p) => p.lp, color: 'violet', drag: { x: 'T', y: 'lp' }, ariaLabel: "Temperatura y presión" }],
    readout: readout || ((p) => `${fix(p.T, 0)} °C, ${sig(10 ** p.lp, 2, true)} atmósfera: **${phaseOf(S, p.T, 10 ** p.lp)}**`),
    goal, solution,
  };
}

// ---------- vapour pressure and boiling ----------
const VAPB = 5209;
const boilAt = (P) => 1 / (1 / 373.15 - Math.log(P) / VAPB) - K;

// ---------- thin-layer chromatography: three dyes of different polarity ----------
const DYES = [["amarillo", 0.25, 'amber'], ['pink', 0.5, 'pink'], ['blue', 0.75, 'blue']];
const rf = (pol, sv) => 1 / (1 + Math.exp(6 * (pol - sv)));

// ---------- distillation: equilibrium stages with relative volatility 2.4 ----------
const ALPHA = 2.4;
const yOf = (x) => (ALPHA * x) / (1 + (ALPHA - 1) * x);
const stages = (x0, n) => { const xs = [x0]; for (let i = 0; i < n; i++) xs.push(yOf(xs[xs.length - 1])); return xs; };

// ---------- London forces: two electron clouds that flicker in step ----------
// how far each cloud has slid sideways (left atom, then the right one, which follows it a moment later)
// frequencies are whole multiples of 2π/12, so the motion repeats exactly every 12 s (the animation's length)
const lonL = (t) => 0.55 * Math.sin(((2 * Math.PI) / 12) * 4 * t) + 0.35 * Math.sin(((2 * Math.PI) / 12) * 7 * t + 1) + 0.22 * Math.sin(((2 * Math.PI) / 12) * 11 * t + 2);
const lonR = (t) => 0.85 * lonL(t - 0.15);

// ---------- a closed flask: molecules escape at a steady rate and return at a rate that grows ----------
// precomputed once (seeded), then played back frame by frame
let VAP = null;
const vapSim = () => {
  if (VAP) return VAP;
  let seed = 5;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const DT = 0.02, STEPS = 1100, x0 = 0.6, x1 = 5.4, yS = 1.3, yT = 5.1, RATE = 4;
  let gas = [], frames = [], escT = [], retT = [], next = 0.1;
  for (let k = 0; k <= STEPS; k++) {
    const t = k * DT;
    if (t >= next) {
      next += 1 / RATE;
      const a = 0.35 + rnd() * 2.44;
      gas.push({ x: x0 + 0.2 + rnd() * (x1 - x0 - 0.4), y: yS + 0.02, vx: 1.6 * Math.cos(a), vy: 1.6 * Math.sin(a) });
      escT.push(t);
    }
    const keep = [];
    for (const g of gas) {
      g.x += g.vx * DT; g.y += g.vy * DT;
      if (g.x < x0 + 0.08) { g.x = 2 * (x0 + 0.08) - g.x; g.vx = -g.vx; }
      if (g.x > x1 - 0.08) { g.x = 2 * (x1 - 0.08) - g.x; g.vx = -g.vx; }
      if (g.y > yT - 0.08) { g.y = 2 * (yT - 0.08) - g.y; g.vy = -g.vy; }
      if (g.y <= yS) { retT.push(t); continue; } // hit the surface: back into the liquid
      keep.push(g);
    }
    gas = keep;
    frames.push(gas.map((g) => [g.x, g.y]));
  }
  VAP = { DT, STEPS, frames, escT, retT, x0, x1, yS, yT };
  return VAP;
};
const vapFrame = (t) => { const v = vapSim(); return Math.max(0, Math.min(v.STEPS, Math.round(t / v.DT))); };
const vapRate = (list, t) => list.filter((q) => q <= t && q > t - 5).length / Math.min(5, Math.max(t, 1));

// ---------- salt dissolving: water molecules turn the right way round each ion and carry it off ----------
const DIS_SM = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const DISSOLVE = (() => {
  let seed = 31;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const ions = [];
  for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) ions.push({ x: 2.6 + i * 0.95, y: 0.75 + j * 0.95, na: (i + j) % 2 === 0, leave: null });
  // the exposed ions (top row and the ends) leave one after another
  const order = [[0, 2], [5, 2], [2, 2], [3, 2], [0, 1], [5, 1], [1, 2], [4, 2]];
  order.forEach(([i, j], k) => {
    const ion = ions.find((q) => Math.abs(q.x - (2.6 + i * 0.95)) < 1e-6 && Math.abs(q.y - (0.75 + j * 0.95)) < 1e-6);
    ion.leave = 0.8 + k * 1.15;
    [ion.tx, ion.ty] = [[0.8, 3.95], [2.0, 5.35], [3.2, 3.95], [4.4, 5.35], [5.6, 3.95], [6.8, 5.35], [8.0, 3.95], [9.2, 5.35]][k];
    ion.spin = rnd() * 6.28;
  });
  return { ions };
})();

// ---------- osmosis: water crosses a membrane both ways, more often into the sugar side, until the height pushes back ----------
const OSM_H = (t) => 1.7 * (1 - Math.exp(-t / 3.2)); // height difference between the two sides
const OSMOSIS = (() => {
  let seed = 41;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const water = [];
  for (const side of [0, 1]) for (let k = 0; k < 26; k++) water.push({ side, u: rnd(), v: rnd(), ph: rnd() * 6.28, w: 0.8 + rnd() * 1.4 });
  const sugar = [];
  for (let k = 0; k < 9; k++) sugar.push({ u: 0.17 + (k % 3) * 0.33 + 0.1 * (rnd() - 0.5), v: 0.17 + Math.floor(k / 3) * 0.33 + 0.1 * (rnd() - 0.5), ph: rnd() * 6.28 });
  // crossings: into the sugar side at a steady rate; back out at a rate that catches up as the height grows
  const cross = [];
  for (let t = 0.2; t < 16; t += 0.42) cross.push({ t: t + 0.2 * rnd(), dir: 1, y: rnd() });
  for (let t = 0.3; t < 16; t += 0.42) if (rnd() < 0.3 + 0.7 * OSM_H(t) / 1.7) cross.push({ t: t + 0.2 * rnd(), dir: -1, y: rnd() });
  return { water, sugar, cross };
})();

export default {
  id: 'imf',
  subject: 'physics',
  title: "Fuerzas intermoleculares",
  level: "Intermedio",
  cover: 'imf',
  tagline: "Por qué el agua hierve a 100 °C, el aceite y el agua no se mezclan y cómo los químicos separan las mezclas.",
  description: r`Las moléculas se atraen entre sí, débil pero constantemente, y esas atracciones deciden si una sustancia es gas, líquido o sólido a temperatura ambiente. Juegue al detective del punto de ebullición con fuerzas de dispersión, dipolos y enlaces de hidrógeno, dirija un punto alrededor de los diagramas de fases del agua y el dióxido de carbono, vea por qué la sal derrite el hielo y termine separando mezclas usted mismo: ajuste un solvente para separar los tintes en una placa de cromatografía y cuente las etapas que necesita un alambique para purificar un líquido.`,
  prereq: "Geometría molecular",
  chapters: [
    {
      title: "Moléculas pegajosas",
      summary: "Tres tipos de atracción.",
      lessons: [
        {
          id: 'forces',
          title: "Moléculas pegajosas",
          summary: "Atracciones entre vecinos",
          icon: 'link',
          steps: [
            {
              type: 'explain',
              title: "Entre, no dentro",
              body: r`Los enlaces covalentes **dentro** de una molécula son fuertes: cientos de kJ por mol. Las atracciones **entre** moléculas, llamadas **fuerzas intermoleculares**, son típicamente de diez a cien veces más débiles. Sin embargo, deciden si una sustancia es un gas, un líquido o un sólido, porque la ebullición y el derretido sólo separan las ****moléculas; no se rompe moléculas.

Hay tres tipos principales, del más débil al más fuerte:
- **Fuerzas de dispersión de London** entre todas las moléculas,
- **fuerzas dipolo-dipolo** entre moléculas polares,
- **enlaces de hidrógeno**, una atracción dipolar especialmente fuerte que involucra H sobre N, O o F.`,
            },
            {
              type: 'mcq',
              title: "¿Qué se rompe cuando el agua hierve?",
              prompt: "Cuando el agua hierve, ¿qué les sucede a las moléculas?",
              choices: [
                { t: "Se separan unos de otros; cada H₂O permanece intacto", ok: true },
                { t: "Los enlaces O-H se rompen, dando hidrógeno y oxígeno gaseosos.", why: "Eso requiere mucha más energía (electrólisis). El vapor sigue siendo H₂O." },
                { t: "Las moléculas se hacen más grandes.", why: "Las moléculas no cambian; sólo crecen las brechas entre ellos." },
              ],
              explain: r`Las burbujas en el agua hirviendo son vapor de agua, formadas por moléculas enteras de $\mathrm{H_2O}$. La ebullición supera sólo las fuerzas **entre** moléculas.`,
            },
            {
              type: 'explain',
              title: "Una señal de fuerza",
              body: r`El punto de ebullición es un buen indicador de la fuerza con la que se unen las moléculas. Estas cuatro moléculas tienen aproximadamente el mismo tamaño, pero sus puntos de ebullición superan los 140 °C:`,
              widget: bars([['propane\nnon-polar', -42, 'muted'], ["éter dimetílico\npolares", -24, 'violet'], ['ethanol\nH-bonds', 78, 'blue'], ['water\nH-bonds', 100, 'blue']], { ymin: -60, ymax: 120, yticks: 30, ylabel: "punto de ebullición (°C)", height: 300, labelSize: 12 }),
              after: r`El propano ($\mathrm{C_3H_8}$, 44 g/mol) no es polar; el dimetil éter ($\mathrm{CH_3OCH_3}$, 46 g/mol) es polar; El etanol ($\mathrm{C_2H_5OH}$, 46 g/mol) tiene los mismos átomos que el dimetiléter pero un grupo O-H que puede formar enlaces de hidrógeno. El agua es aún más pequeña, pero cada molécula puede formar hasta cuatro enlaces de hidrógeno.`,
            },
            {
              type: 'mcq',
              title: "Misma fórmula, diferentes puntos de ebullición",
              prompt: r`Tanto el etanol como el dimetiléter son $\mathrm{C_2H_6O}$. ¿Por qué el etanol hierve unos 100 °C más?`,
              choices: [
                { t: "El etanol tiene un grupo O-H, por lo que sus moléculas forman enlaces de hidrógeno entre sí.", ok: true },
                { t: "El etanol es más pesado.", why: "Tienen exactamente los mismos átomos, por lo tanto la misma masa." },
                { t: "El dimetil éter no es polar.", why: "El éter dimetílico es polar (doblado C – O – C), solo que sin O – H." },
              ],
              explain: r`En el etanol, el H del oxígeno puede unirse a un par solitario del oxígeno de una molécula vecina. Todos los hidrógenos del éter dimetílico están en el carbono, que no es lo suficientemente electronegativo, por lo que sólo tiene fuerzas dipolo-dipolo más débiles.`,
            },
            {
              type: 'order',
              title: "Clasifica las fuerzas",
              prompt: "Coloque estas interacciones en orden de fortaleza típica, primero las más débiles.",
              items: ["Dispersión de Londres entre dos moléculas pequeñas.", "Atracción dipolo-dipolo", "enlace de hidrógeno", "Enlace covalente dentro de una molécula."],
              explain: r`Energías típicas: dispersión entre moléculas pequeñas unos pocos kJ/mol, dipolo-dipolo unos cuantos más, enlaces de hidrógeno de unos 20 kJ/mol y enlaces covalentes de 200 a 1 000 kJ/mol. (La dispersión crece con el tamaño: entre moléculas largas puede vencer a las demás).`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Cuánto más débil?",
              prompt: r`El agua hirviendo requiere 41 kJ/mol. Para romper todos los enlaces O-H en un mol de agua se necesitan unos 930 kJ. ¿Cuántas veces más energía es eso?`,
              answer: 22.7,
              relTol: 0.03,
              wrong: [{ v: 0.044, why: "Dividir el mayor por el menor: 930 ÷ 41." }],
              explain: r`$930 \div 41 \approx 23$. Por eso el agua se evapora con el sol, pero necesita una corriente eléctrica o un horno a miles de grados para descomponerse en hidrógeno y oxígeno.`,
            },
          ],
          recap: [
            "Las fuerzas intermoleculares son mucho más débiles que los enlaces, pero establecen puntos de ebullición y fusión.",
            "Dispersión (todas las moléculas) < dipolo-dipolo (polar) < enlaces de hidrógeno (H sobre N, O, F).",
          ],
        },
        {
          id: 'dispersion',
          title: "Fuerzas de Londres",
          summary: "Incluso las moléculas no polares se adhieren",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Dipolos parpadeantes",
              body: r`Incluso las moléculas no polares se atraen. La nube de electrones de una molécula siempre está chapoteando, por lo que en cualquier instante un lado puede ser ligeramente negativo. Ese dipolo momentáneo empuja los electrones de un vecino, creando un dipolo coincidente, y los dos se atraen. Estas **fuerzas de dispersión de London** (según Fritz London, 1930) actúan entre todos los átomos y moléculas.

Las moléculas más grandes tienen nubes de electrones más grandes y flexibles y más superficie para tocar, por lo que las fuerzas crecen con el tamaño:`,
              widget: bars([['CH₄', -162, 'teal'], ['C₂H₆', -89, 'teal'], ['C₃H₈', -42, 'teal'], ['C₄H₁₀', -0.5, 'teal'], ['C₅H₁₂', 36, 'teal'], ['C₆H₁₄', 69, 'teal'], ['C₇H₁₆', 98, 'teal'], ['C₈H₁₈', 126, 'teal']], { ymin: -180, ymax: 150, yticks: 60, ylabel: "punto de ebullición (°C)", height: 320, labelSize: 12 }),
              after: r`Los alcanos de cadena lineal del metano al octano. Los cuatro primeros son gases a temperatura ambiente (gas combustible, combustible para encendedores); pentano a octano son líquidos (gasolina).`,
            },
            { /*chemanim:imf.dispersion*/
              type: 'explain',
              kicker: "Explora",
              title: "Nubes que parpadean juntas",
              body: r`Dos átomos vecinos, cada uno de ellos un núcleo dentro de una nube de electrones. Cada nube se tambalea al azar, por lo que, en promedio, ningún átomo tiene dipolo. Pero observemos la de la derecha: cada vez que la nube de la izquierda se desliza hacia ella, sus propios electrones son rechazados.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 6.2, grid: false, axes: false, height: 320,
                animate: { param: 't', speed: 1, max: 12, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [], t = p.t, u = X(1) - X(0);
                  const atoms = [[2.9, lonL(t), 'var(--blue)'], [7.1, lonR(t), 'var(--coral)']];
                  for (const [x, d, col] of atoms) {
                    out.push(s('circle', { cx: X(x + d * 0.4), cy: Y(4.3), r: 1.1 * Math.min(u, Y(0) - Y(1)), fill: col, opacity: 0.22 }));
                    out.push(s('circle', { cx: X(x + d * 0.4), cy: Y(4.3), r: 1.1 * Math.min(u, Y(0) - Y(1)), fill: 'none', stroke: col, 'stroke-width': 2, 'stroke-dasharray': '5 5' }));
                    out.push(s('circle', { cx: X(x), cy: Y(4.3), r: 6, fill: 'var(--ink)' }));
                    if (Math.abs(d) > 0.2) {
                      const side = d > 0 ? 1 : -1;
                      out.push(s('text', { x: X(x + side * 1.8), y: Y(4.3) + 6, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink);${FS(16)}`, text: 'δ−' }));
                      out.push(s('text', { x: X(x - side * 1.8), y: Y(4.3) + 6, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink);${FS(16)}`, text: 'δ+' }));
                    }
                  }
                  // the last few seconds of both wobbles: they move together
                  const x0 = 0.8, x1 = 9.2, span = 5, yc = 1.45;
                  out.push(s('line', { x1: X(x0), x2: X(x1), y1: Y(yc), y2: Y(yc), stroke: 'var(--axis)', 'stroke-width': 1.2 }));
                  for (const [f, col] of [[lonL, 'var(--blue)'], [lonR, 'var(--coral)']]) {
                    let d = '';
                    for (let k = 0; k <= 160; k++) {
                      const tt = t - span + (span * k) / 160;
                      d += `${k ? 'L' : 'M'}${X(x0 + ((x1 - x0) * k) / 160).toFixed(1)} ${Y(yc + 0.85 * f(tt)).toFixed(1)}`;
                    }
                    out.push(s('path', { d, fill: 'none', stroke: col, 'stroke-width': 2.5 }));
                  }
                  out.push(s('text', { x: X(x0), y: Y(2.75), class: 'lbl', style: `fill:var(--ink-2);${FS(12)}`, text: "hasta dónde se ha deslizado cada nube →, durante los últimos segundos" }));
                  return out;
                },
              },
              after: r`Las dos huellas suben y bajan juntas. Debido a que la segunda nube siempre sigue a la primera, los lados opuestos son casi siempre $\delta-$ al lado de $\delta+$, por lo que los átomos se atraen casi en todo instante, aunque el promedio del dipolo de cada átomo sea cero. Esa correlación es la fuerza de Londres. Una nube más grande y flexible se tambalea aún más, razón por la cual la fuerza crece con el tamaño.`,
            },
            {
              type: 'numeric',
              title: "Lee la tendencia",
              widget: bars([['CH₄', -162, 'teal'], ['C₂H₆', -89, 'teal'], ['C₃H₈', -42, 'teal'], ['C₄H₁₀', -0.5, 'teal'], ['C₅H₁₂', 36, 'teal'], ['C₆H₁₄', 69, 'teal'], ['C₇H₁₆', 98, 'teal'], ['C₈H₁₈', 126, 'teal']], { ymin: -180, ymax: 150, yticks: 60, ylabel: "punto de ebullición (°C)", height: 320, labelSize: 12 }),
              prompt: r`Según el gráfico, ¿aproximadamente cuánto aumenta el punto de ebullición por cada $\mathrm{CH_2}$ adicional entre pentano y octano? (°C por carbono)`,
              unit: '°C',
              answer: 30,
              tol: 3,
              explain: r`De 36 °C a 126 °C en tres pasos: unos 30 °C por carbono. Los saltos se reducen lentamente a medida que las cadenas se alargan (la temperatura entre metano y etano es de 73 °C).`,
            },
            {
              type: 'mcq',
              title: "Sucursales",
              prompt: r`El pentano (una cadena lineal) hierve a 36 °C. El neopentano, con la misma fórmula $\mathrm{C_5H_{12}}$ pero con forma de bola compacta, hierve a:`,
              widget: view('CC(C)(C)C', { h: 170, style: 'skeletal', bond: 60 }),
              choices: [
                { t: "9,5 °C: inferior", ok: true },
                { t: "36°C: lo mismo", why: "Los mismos átomos, pero la forma cambia en cuánta superficie toca a sus vecinos." },
                { t: "60 °C: superior", why: "Una molécula compacta toca menos a sus vecinas, no más." },
              ],
              explain: r`Una molécula en forma de bola toca a sus vecinas en un área menor que una cadena larga, por lo que las fuerzas de dispersión son más débiles y hierve a sólo 9,5 °C. Piense en cómo los espaguetis se enredan pero las canicas se separan.`,
            },
            {
              type: 'explain',
              title: "Halógenos",
              body: r`En el grupo de los halógenos las moléculas se hacen más grandes y tienen más electrones: el flúor y el cloro son gases a temperatura ambiente, el bromo es un líquido y el yodo un sólido. Todos son no polares, por lo que esto es únicamente dispersión.`,
              widget: bars([['F₂', -188, 'teal'], ['Cl₂', -34, 'teal'], ['Br₂', 59, 'coral'], ['I₂', 184, 'violet']], { ymin: -200, ymax: 220, yticks: 100, ylabel: "punto de ebullición (°C)", height: 280 }),
            },
            {
              type: 'mcq',
              title: "Gecos",
              prompt: "Un gecko puede colgar de un techo de cristal por un dedo del pie. Cada dedo tiene millones de pequeños pelos que se dividen en miles de millones de puntas. ¿Qué lo detiene?",
              choices: [
                { t: "Fuerzas de dispersión entre las puntas del cabello y el cristal.", ok: true },
                { t: "Ventosas", why: "Los geckos se pegan igual de bien en el vacío." },
                { t: "un pegamento pegajoso", why: "Las patas de Gecko están secas y no dejan residuos." },
              ],
              explain: r`Cada punta se encuentra a un nanómetro de la superficie y las fuerzas de dispersión de miles de millones de puntas suman lo suficiente para sostener al animal. Los ingenieros han copiado la idea de los adhesivos secos reutilizables.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Predecir nonano",
              prompt: r`Utilizando la tendencia de 30 grados por carbono del octano (126 °C), prediga el punto de ebullición del nonano, $\mathrm{C_9H_{20}}$.`,
              unit: '°C',
              answer: 156,
              tol: 6,
              explain: r`$126 + 30 = 156$°C; el valor medido es 151 °C. Tendencias como esta permiten a los químicos estimar las propiedades de moléculas que aún no han creado y son la base para separar el petróleo crudo en fracciones según el punto de ebullición.`,
            },
          ],
          recap: [
            "Las fuerzas de dispersión provienen de dipolos fugaces y actúan entre todas las moléculas.",
            "Moléculas más grandes y formas más largas y rectas → dispersión más fuerte → punto de ebullición más alto.",
          ],
        },
        {
          id: 'hbonds',
          title: "Enlaces de hidrógeno",
          summary: "¿Por qué el agua es tan extraña?",
          icon: 'link',
          steps: [
            {
              type: 'explain',
              title: "Un protón desnudo",
              body: r`Cuando el hidrógeno se une a un átomo muy electronegativo (N, O o F), los electrones del enlace se alejan tanto que el hidrógeno es casi un protón desnudo. Se siente fuertemente atraído por un par solitario en un N, O o F cercano. Esa atracción es un **enlace de hidrógeno**: aproximadamente una décima parte de la fuerza de un enlace covalente, pero mucho más fuerte que otras fuerzas intermoleculares.

La molécula que ofrece H es el **donante**; el que ofrece el par solitario es el **aceptador**.`,
            },
            {
              type: 'interactive',
              title: "Encontrar el donante",
              prompt: r`En etanol, toque el átomo de hidrógeno que se puede donar en un enlace de hidrógeno.`,
              widget: pick({ smiles: 'CCO', explicitH: true, pick: 'H', h: 240, bond: 76, answer: [8], extraMsg: "Ese hidrógeno está sobre el carbono. El carbono no es lo suficientemente electronegativo como para dejarlo desnudo.", missMsg: "Busque el hidrógeno unido al oxígeno." }),
              explain: r`Sólo el H sobre oxígeno. Los cinco hidrógenos del carbono comparten sus electrones casi por igual (C-H es apenas polar), por lo que no pueden formar enlaces de hidrógeno. Los dos pares libres del oxígeno hacen que el etanol también sea un aceptor.`,
            },
            {
              type: 'explain',
              title: "El agua rompe el patrón",
              body: r`Al bajar de un grupo, los puntos de ebullición de los hidruros normalmente aumentan con el tamaño (más dispersión). El agua debe hervir alrededor de -80 °C para adaptarse a su grupo. En cambio, hierve a 100 °C.`,
              widget: bars([['H₂O', 100, 'blue'], ['H₂S', -60, 'muted'], ['H₂Se', -41, 'muted'], ['H₂Te', -2, 'muted']], { ymin: -80, ymax: 120, yticks: 40, ylabel: "punto de ebullición (°C)", height: 280 }),
              after: r`Lo mismo ocurre en otros grupos: el HF y el amoníaco también hierven mucho más que sus primos más pesados. Sin los enlaces de hidrógeno no habría agua líquida en la Tierra ni vida tal como la conocemos.`,
            },
            {
              type: 'numeric',
              title: "Cuatro por molécula",
              prompt: r`Una molécula de agua tiene dos hidrógenos que puede donar y dos pares solitarios que puede aceptar. En el hielo, ¿cuántos enlaces de hidrógeno forma cada molécula?`,
              unit: "enlaces de hidrógeno",
              answer: 4,
              wrong: [{ v: 2, why: "Cuenta tanto lo que dona (2) como lo que acepta (2)." }],
              explain: r`Cuatro: dos como donante, dos como aceptor, apuntando a las esquinas de un tetraedro. Cada enlace es compartido por dos moléculas, por lo que hay dos enlaces de hidrógeno por molécula en total.`,
            },
            {
              type: 'mcq',
              title: "Hielo flotante",
              prompt: "Casi todos los sólidos se hunden en su propio líquido. ¿Por qué el hielo flota sobre el agua?",
              choices: [
                { t: "Los enlaces de hidrógeno bloquean el hielo en una estructura abierta que ocupa más espacio que el líquido", ok: true },
                { t: "El hielo contiene burbujas de aire atrapadas.", why: "Incluso el hielo sin burbujas flota: es aproximadamente un 9% menos denso que el agua líquida." },
                { t: "Las cosas frías siempre suben", why: "El agua líquida fría cerca de 0 °C es en realidad un poco menos densa que a 4 °C, pero los sólidos generalmente se hunden." },
              ],
              explain: r`En el hielo, cada molécula se mantiene en ángulos tetraédricos con respecto a otras cuatro, formando una red hexagonal abierta con mucho espacio vacío. Cuando el hielo se derrite, la estructura colapsa parcialmente y las moléculas se apiñan. Por eso los lagos se congelan de arriba hacia abajo y los peces sobreviven el invierno bajo el hielo.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Donantes y aceptantes",
              prompt: r`En el ácido acético, aproveche cada átomo que pueda **aceptar** un enlace de hidrógeno (uno con un par libre en N, O o F).`,
              widget: pick({ smiles: 'CC(=O)O', h: 230, bond: 80, pick: "pesado", answer: [2, 3], extraMsg: "Carbon no tiene pares solitarios que ofrecer.", missMsg: "Ambos oxígenos tienen pares libres." }),
              explain: r`Ambos oxígenos aceptan y el OH dona hidrógeno. Así, las moléculas de ácido acético se emparejan cara a cara con dos enlaces de hidrógeno, incluso en el vapor: un "dímero" que se comporta como una molécula más grande.`,
            },
          ],
          recap: [
            "Enlaces de hidrógeno: H sobre N, O o F atraídos por un par solitario sobre N, O o F.",
            "Le dan al agua su alto punto de ebullición y hacen que el hielo flote.",
          ],
        },
      ],
    },
    {
      title: "Estados de la materia",
      summary: "Sólido, líquido, gaseoso y intermedio.",
      lessons: [
        {
          id: 'phases',
          title: "Diagramas de fase",
          summary: "Un mapa de sólidos, líquidos y gases.",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Un mapa para una sustancia.",
              body: r`Un **diagrama de fases** muestra en qué estado se encuentra una sustancia a cada temperatura y presión. Las líneas son donde conviven dos estados: fundir, hervir o sublimar. En el **punto triple** los tres coexisten; más allá del **punto crítico**, el líquido y el gas se fusionan en un solo fluido.

Arrastra el punto alrededor del diagrama del agua. El eje de presión es logarítmico y la línea discontinua es 1 atmósfera.`,
              widget: phaseDiagram('water', { T0: 25, lp0: 0, xmin: -80, xmax: 400, ymin: -3.5, ymax: 3.5, xticks: 100 }),
            },
            {
              type: 'mcq',
              title: "Subiendo una montaña",
              prompt: "En una montaña alta la presión del aire es menor. Siguiendo la línea de ebullición del agua, ¿qué sucede con el punto de ebullición?",
              choices: [
                { t: "cae", ok: true },
                { t: "se levanta", why: "La línea de ebullición se inclina hacia la derecha: la presión más baja la encuentra a una temperatura más baja." },
                { t: "Se mantiene a 100°C.", why: "100 °C es el punto de ebullición sólo a 1 atmósfera." },
              ],
              explain: r`Menor presión, menor punto de ebullición. En la cima del Everest (aproximadamente 0,33 atm), el agua hierve a aproximadamente 71 °C, demasiado fría para cocinar la pasta adecuadamente. Una olla a presión hace lo contrario.`,
            },
            {
              type: 'numeric',
              title: "Olla a presión",
              prompt: r`Una olla a presión aumenta la presión a aproximadamente 2 atm. Arrastra el punto hasta la línea de ebullición a 2 atm: ¿a qué temperatura hierve el agua? (Grado más cercano).`,
              widget: phaseDiagram('water', { T0: 100, lp0: 0, xmin: -80, xmax: 400, ymin: -3.5, ymax: 3.5, xticks: 100 }),
              unit: '°C',
              answer: 121,
              tol: 3,
              explain: r`Alrededor de 120°C. Los alimentos se cocinan mucho más rápido a 120 °C que a 100 °C, que es el objetivo de una olla a presión (y de los autoclaves que esterilizan instrumentos quirúrgicos).`,
            },
            {
              type: 'interactive',
              title: "Liofilización",
              prompt: r`El café liofilizado se elabora convirtiendo el hielo **directamente en vapor**, sin derretirse. Coloque el punto donde el hielo se sublima: en la región sólida, por debajo de la presión del punto triple.`,
              widget: phaseDiagram('water', { T0: 25, lp0: 0, xmin: -80, xmax: 400, ymin: -3.5, ymax: 3.5, xticks: 100, goal: (p) => (phaseOf(SUBST.water, p.T, 10 ** p.lp) === "sólido" && 10 ** p.lp < 0.00604 ? true : { ok: false, msg: "El punto debe estar en la región sólida y por debajo del punto triple (aproximadamente 0,006 atm)." }), solution: { T: -20, lp: -2.6 } }),
              explain: r`Por debajo de 0,006 atm, el hielo que se calienta lo lleva directamente a través de la línea de sublimación hasta convertirse en vapor. Los liofilizadores enfrían los alimentos y bombean el aire para que el hielo se sublime, dejando intacta la estructura de los alimentos.`,
            },
            {
              type: 'explain',
              title: "La línea del agua hacia atrás",
              body: r`Mira de cerca la línea entre el hielo y el agua líquida: se inclina ligeramente hacia la **izquierda**. Exprimir el hielo puede derretirlo, porque el agua líquida es más densa que el hielo. Para casi todas las demás sustancias, la línea de fusión se inclina hacia la derecha.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Dióxido de carbono líquido",
              prompt: r`El hielo seco nunca se derrite en el congelador: a 1 atm se sublima a -78 °C. Encuentra condiciones en las que el dióxido de carbono sea **líquido**.`,
              widget: phaseDiagram('co2', { T0: -78, lp0: 0, xmin: -120, xmax: 60, ymin: -1, ymax: 3, xticks: 30, goal: (p) => (phaseOf(SUBST.co2, p.T, 10 ** p.lp) === "líquido" ? true : { ok: false, msg: "El CO₂ líquido necesita más que su presión de punto triple (5,1 atm)." }), solution: { T: 0, lp: 1.7 } }),
              explain: r`El punto triple del dióxido de carbono está a 5,1 atm, por lo que a presión normal no hay ningún líquido. Si lo apretamos por encima de 5,1 atm (un extintor lo mantiene a unas 60 atm) y entre -57 °C y 31 °C es líquido. Por encima de 31 °C y 73 atm se vuelve supercrítico, utilizado para descafeinar el café.`,
            },
          ],
          recap: [
            "Las líneas son donde coexisten dos fases; el punto triple es donde lo hacen los tres.",
            "Menor presión → menor punto de ebullición.",
            "El CO₂ no tiene líquido por debajo de 5,1 atm; La línea de deshielo del agua se inclina hacia atrás.",
          ],
        },
        {
          id: 'vapour',
          title: "Presión de vapor y ebullición",
          summary: "Moléculas que escapan",
          icon: 'flame',
          steps: [
            {
              type: 'explain',
              title: "Moléculas escapando",
              body: r`A cualquier temperatura, unas pocas moléculas en la superficie de un líquido tienen suficiente energía para liberarse. En un recipiente cerrado se genera una **presión de vapor**, que aumenta bruscamente con la temperatura. Un líquido **hierve** cuando su presión de vapor es igual a la presión del aire sobre él: entonces se pueden formar burbujas de vapor en su interior.

Cambia la presión del aire y observe dónde cae el punto de ebullición.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 130, ymin: 0, ymax: 2.2, height: 330, grid: false,
                axes: { xticks: 20, yticks: 0.5, xlabel: "temperatura (°C)", ylabel: "presión (atm)", yAt: 0, xAt: 0 },
                params: { P: { min: 0.2, max: 2, step: 0.01, value: 1, label: "Presión de aire", format: (v) => `${fix(v, 2)} atm` } },
                curves: [{ f: (x) => Math.exp(VAPB * (1 / 373.15 - 1 / (x + K))), color: 'blue' }, { f: (x, p) => p.P, color: 'muted', dash: true }],
                points: [{ x: (p) => boilAt(p.P), y: (p) => p.P, color: 'coral' }],
                readout: (p) => `el agua hierve a **${fix(boilAt(p.P), 1)} °C** bajo ${fix(p.P, 2)} atm`,
              },
            },
            { /*chemanim:imf.vapour*/
              type: 'explain',
              kicker: "Explora",
              title: "Una balanza en un matraz cerrado.",
              body: r`Agua en un matraz sellado, con un espacio vacío encima. Las moléculas escapan de la superficie a un ritmo constante. Cualquier molécula de vapor que vuelve a golpear la superficie es recapturada, y cuanto más vapor hay, más a menudo sucede.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5.6, grid: false, axes: false, height: 290,
                animate: { param: 't', speed: 1.5, max: 22, loop: false },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [], v = vapSim(), k = vapFrame(p.t);
                  // flask, liquid, vapour molecules
                  out.push(s('rect', { x: X(v.x0), y: Y(v.yS), width: X(v.x1) - X(v.x0), height: Y(0.3) - Y(v.yS), fill: 'var(--blue)', opacity: 0.3 }));
                  out.push(s('rect', { x: X(v.x0), y: Y(v.yT), width: X(v.x1) - X(v.x0), height: Y(0.3) - Y(v.yT), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2.5, rx: 6 }));
                  for (const [x, y] of v.frames[k]) out.push(s('circle', { cx: X(x), cy: Y(y), r: 4.5, fill: 'var(--blue)' }));
                  // molecules in the vapour against time
                  const gx0 = 6.3, gx1 = 9.7, gy0 = 1.0, gy1 = 4.6, NMAX = 45;
                  const GX = (t) => gx0 + ((gx1 - gx0) * t) / 22, GY = (n) => gy0 + ((gy1 - gy0) * n) / NMAX;
                  out.push(s('path', { d: `M${X(gx0)} ${Y(gy1)}V${Y(gy0)}H${X(gx1)}`, fill: 'none', stroke: 'var(--axis)', 'stroke-width': 1.5 }));
                  let d = '';
                  for (let j = 0; j <= k; j += 5) d += `${d ? 'L' : 'M'}${X(GX(j * v.DT)).toFixed(1)} ${Y(GY(v.frames[j].length)).toFixed(1)}`;
                  out.push(s('path', { d, fill: 'none', stroke: 'var(--blue)', 'stroke-width': 2.5 }));
                  out.push(s('text', { x: X(gx0), y: Y(gy1) - 8, class: 'lbl', style: `fill:var(--ink-2);${FS(12)}`, text: "moléculas en el vapor" }));
                  out.push(s('text', { x: X(gx1), y: Y(gy0) + 18, 'text-anchor': 'end', class: 'lbl', style: `fill:var(--ink-2);${FS(12)}`, text: "tiempo →" }));
                  return out;
                },
                readout: (p) => {
                  const v = vapSim();
                  return `escapando: ${fix(vapRate(v.escT, p.t), 1)} por segundo · regresando: ${fix(vapRate(v.retT, p.t), 1)} por segundo`;
                },
              },
              after: r`Al principio no vuelve nada, por lo que el vapor se acumula. A medida que se llena, más moléculas aterrizan en la superficie cada segundo, hasta que las cerillas que regresan se escapan. A partir de entonces, la cantidad de vapor se mantiene aproximadamente constante aunque las moléculas nunca dejan de intercambiarse: un **equilibrio dinámico**. La presión de ese vapor es la **presión de vapor** del líquido. Calienta el líquido y más moléculas escapan cada segundo, por lo que el equilibrio se estabiliza a una presión más alta.`,
            },
            {
              type: 'interactive',
              title: "Té del everest",
              prompt: r`Ajusta la presión para que el agua hierva a 70 °C.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 130, ymin: 0, ymax: 2.2, height: 330, grid: false,
                axes: { xticks: 20, yticks: 0.5, xlabel: "temperatura (°C)", ylabel: "presión (atm)", yAt: 0, xAt: 0 },
                params: { P: { min: 0.2, max: 2, step: 0.01, value: 1, label: "Presión de aire", format: (v) => `${fix(v, 2)} atm` } },
                curves: [{ f: (x) => Math.exp(VAPB * (1 / 373.15 - 1 / (x + K))), color: 'blue' }, { f: (x, p) => p.P, color: 'muted', dash: true }],
                points: [{ x: (p) => boilAt(p.P), y: (p) => p.P, color: 'coral' }],
                readout: (p) => `hierve a **${fix(boilAt(p.P), 1)} °C**`,
                goal: (p) => (Math.abs(boilAt(p.P) - 70) <= 0.6 ? true : { ok: false, msg: boilAt(p.P) > 70 ? "Todavía demasiado caliente: bajar la presión." : "Demasiado frío: sube un poco la presión." }),
                solution: { P: 0.3 },
              },
              explain: r`Alrededor de 0,3 atm, cerca de la presión en la cima del Everest. El té que se prepara allí nunca supera los 70 °C.`,
            },
            {
              type: 'mcq',
              title: "Evaporar sin hervir",
              prompt: "Un charco se seca en un día de 20 °C, muy por debajo de los 100 °C. ¿Cómo?",
              choices: [
                { t: "Las moléculas más rápidas escapan de la superficie; Esta evaporación ocurre a cualquier temperatura.", ok: true },
                { t: "El sol calienta el charco a 100 °C.", why: "Los charcos también se secan en días nublados y nunca alcanzan los 100 °C." },
                { t: "El agua sólo penetra en el suelo.", why: "Los charcos sobre vidrio o plástico también se secan." },
              ],
              explain: r`Las moléculas tienen una gran variedad de energías y en la superficie algunas siempre tienen suficiente para escapar. La ebullición es simplemente la temperatura a la que el escape se vuelve tan vigoroso que también se forma vapor dentro del líquido.`,
            },
            {
              type: 'mcq',
              title: "¿Cuál se evapora más rápido?",
              prompt: "A temperatura ambiente, ¿cuál de estos líquidos tiene la presión de vapor más alta?",
              choices: [
                { t: "Acetona (hierve a 56 °C)", ok: true },
                { t: "Agua (hierve a 100 °C)", why: "Un punto de ebullición más alto significa una presión de vapor más baja a cualquier temperatura determinada." },
                { t: "Glicerol (hierve a 290 °C)", why: "El glicerol tiene tres grupos OH y apenas se evapora." },
              ],
              explain: r`Fuerzas intermoleculares más débiles → las moléculas escapan más fácilmente → mayor presión de vapor → menor punto de ebullición. El quitaesmalte (acetona) desaparece en segundos; el glicerol permanece durante semanas.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Sudando",
              prompt: r`El agua que se evapora requiere 2,4 kJ por gramo a temperatura corporal. ¿Cuántos kJ pierde tu cuerpo al sudar 500 g de agua durante un entrenamiento?`,
              unit: 'kJ',
              answer: 1200,
              tol: 1,
              explain: r`$500 \times 2.4 = 1200$ kJ, aproximadamente lo que quema una persona de 60 kg en una hora de ejercicio intenso. Las moléculas que se escapan se llevan las más energéticas, por lo que la evaporación se enfría.`,
            },
          ],
          recap: [
            "La presión de vapor aumenta bruscamente con la temperatura.",
            "Ebullición: presión de vapor = presión exterior.",
            "Fuerzas intermoleculares más débiles → mayor presión de vapor, menor punto de ebullición.",
          ],
        },
      ],
    },
    {
      title: "Mezclas",
      summary: "Disolver y volver a desarmar.",
      lessons: [
        {
          id: 'dissolving',
          title: "Como se disuelve como",
          summary: "¿Por qué el aceite y el agua no se mezclan?",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Intercambio de socios",
              body: r`Disolver significa reemplazar los contactos entre moléculas similares por contactos entre moléculas diferentes. Si los nuevos contactos son tan fuertes como los antiguos, las cosas se mezclan; si no, no lo hacen. De ahí la regla **lo similar se disuelve como**: lo polar disuelve lo polar, lo no polar disuelve lo no polar.

El petróleo no se disuelve en agua porque las moléculas de agua tendrían que renunciar a sus fuertes enlaces de hidrógeno entre sí para dejar espacio a las moléculas de aceite que no pueden volver a formar enlaces de hidrógeno.`,
            },
            {
              type: 'mcq',
              title: "Eliminación de manchas",
              prompt: "Una mancha de grasa no se elimina con agua. ¿Qué líquido es más probable que lo disuelva?",
              choices: [
                { t: "Hexano (un hidrocarburo no polar)", ok: true },
                { t: "agua salada", why: "Incluso más polar que el agua corriente: peor para la grasa." },
                { t: "Vinagre", why: "Principalmente agua, por lo que sigue siendo polar." },
              ],
              explain: r`La grasa son cadenas largas no polares, por lo que un disolvente no polar como el hexano se mezcla libremente con ella. Precisamente por esta razón se utilizan disolventes no polares en la limpieza en seco.`,
            },
            {
              type: 'explain',
              title: "Un tira y afloja dentro de una molécula",
              body: r`Los alcoholes tienen una cabeza OH polar y una cola de carbono apolar. A medida que la cola crece, la molécula se comporta cada vez más como aceite:`,
              widget: bars([['methanol\nC1', 100, 'blue'], ['ethanol\nC2', 100, 'blue'], ['propanol\nC3', 100, 'blue'], ['butanol\nC4', 7.7, 'violet'], ['pentanol\nC5', 2.2, 'violet'], ['hexanol\nC6', 0.59, 'violet']], { ymax: 110, yticks: 25, ylabel: "se disuelve (g por 100 g de agua)", height: 300, fmt: (v) => (v >= 100 ? 'all' : fix(v, v < 1 ? 2 : 1)), labelSize: 12 }),
              after: r`Los tres primeros se mezclan con agua en cualquier proporción ("todos"). A partir de cuatro carbonos, gana la cola.`,
            },
            {
              type: 'explain',
              title: "Jabón: ambos a la vez",
              body: r`Una molécula de jabón tiene una cabeza cargada que ama el agua y una cola larga y grasosa. En el agua, las moléculas de jabón se reúnen en pequeñas bolas llamadas **micelas**, con las colas hacia adentro y las cabezas hacia afuera. La grasa se disuelve en el núcleo aceitoso y toda la bola se lava con agua.`,
              widget: {
                kind: 'graph', xmin: -5, xmax: 5, ymin: -3, ymax: 3, grid: false, axes: false, height: 260, equal: true,
                extra: ({ plot, s }) => {
                  const out = [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1.1) - plot.X(0), fill: 'var(--amber-soft)', stroke: 'var(--amber)', 'stroke-width': 2 })];
                  for (let k = 0; k < 16; k++) {
                    const a = (k / 16) * 2 * Math.PI, c = Math.cos(a), sn = Math.sin(a);
                    let d = `M${plot.X(2.35 * c)} ${plot.Y(2.35 * sn)}`;
                    for (let j = 1; j <= 6; j++) { const rr = 2.35 - j * 0.2, w = (j % 2 ? 0.08 : -0.08); d += `L${plot.X(rr * c - w * sn)} ${plot.Y(rr * sn + w * c)}`; }
                    out.push(s('path', { d, fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 3, 'stroke-linejoin': 'round' }));
                    out.push(s('circle', { cx: plot.X(2.5 * c), cy: plot.Y(2.5 * sn), r: 9, fill: 'var(--blue)' }));
                  }
                  out.push(s('text', { x: plot.X(0), y: plot.Y(0) + 5, 'text-anchor': 'middle', class: 'lbl', style: FS(13), text: "grasa" }));
                  return out;
                },
              },
            },
            { /*chemanim:imf.dissolving*/
              type: 'explain',
              kicker: "Explora",
              title: "El agua desarma un cristal.",
              body: r`La sal es una pila de iones $\mathrm{Na^+}$ y $\mathrm{Cl^-}$ sostenidos por fuertes atracciones. El agua aún puede disolverlo, porque cada molécula de agua es un pequeño dipolo: el oxígeno es ligeramente negativo, el hidrógeno ligeramente positivo. Observa cómo giran las moléculas de agua a medida que se apiñan alrededor de cada ion.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 6.3, grid: false, axes: false, height: 310,
                animate: { param: 't', speed: 0.9, max: 13, loop: false },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), u = X(1) - X(0), out = [], t = p.t;
                  // a water molecule: O at (x, y), its two H's on the far side from direction a (a points from the H's to O)
                  const water = (x, y, a, op = 1) => {
                    const els = [];
                    for (const sd of [-1, 1]) {
                      const b = a + Math.PI + sd * 0.912, hx = x + Math.cos(b) * 0.24, hy = y + Math.sin(b) * 0.24;
                      els.push(s('line', { x1: X(x), y1: Y(y), x2: X(hx), y2: Y(hy), stroke: 'var(--ink)', 'stroke-opacity': 0.5, 'stroke-width': 2.5, opacity: op }));
                      els.push(s('circle', { cx: X(hx), cy: Y(hy), r: 0.075 * u, fill: 'var(--card)', stroke: 'var(--ink-3)', 'stroke-width': 1.3, opacity: op }));
                    }
                    els.push(s('circle', { cx: X(x), cy: Y(y), r: 0.13 * u, fill: 'var(--coral)', opacity: op }));
                    return els;
                  };
                  for (const ion of DISSOLVE.ions) {
                    let x = ion.x, y = ion.y, shell = 0;
                    if (ion.leave != null) {
                      shell = DIS_SM((t - ion.leave + 0.6) / 0.6);
                      const go = DIS_SM((t - ion.leave) / 2.2);
                      x = ion.x + (ion.tx - ion.x) * go + 0.08 * go * Math.sin(1.3 * t + ion.spin);
                      y = ion.y + (ion.ty - ion.y) * go;
                    }
                    // hydration shell: oxygen inwards for Na+, a hydrogen inwards for Cl−
                    if (shell > 0) for (let k = 0; k < 4; k++) {
                      const g = ion.spin + (k * Math.PI) / 2 + 0.2 * Math.sin(t + k), dist = ion.na ? 0.42 : 0.56;
                      const wx = x + Math.cos(g) * dist * (2 - shell), wy = y + Math.sin(g) * dist * (2 - shell);
                      const toIon = Math.atan2(y - wy, x - wx);
                      out.push(...water(wx, wy, ion.na ? toIon : toIon - 2.23, shell));
                    }
                    out.push(s('circle', { cx: X(x), cy: Y(y), r: (ion.na ? 0.22 : 0.33) * u, fill: ion.na ? 'var(--violet-soft)' : 'var(--teal-soft)', stroke: ion.na ? 'var(--violet)' : 'var(--teal)', 'stroke-width': 2.2 }));
                    out.push(s('text', { x: X(x), y: Y(y) + 4, 'text-anchor': 'middle', class: 'lbl', style: FS(ion.na ? 10 : 11), text: ion.na ? '+' : '−' }));
                  }
                  return out;
                },
                readout: (p) => (p.t < 0.8 ? "Violeta: Na⁺. Verde: Cl⁻. El agua (O roja, H blanca) se acerca." : "Los extremos de oxígeno miran hacia cada Na⁺; los extremos del hidrógeno miran hacia cada Cl⁻."),
              },
              after: r`Cada ion que sale cambia a sus vecinos en el cristal por una capa de moléculas de agua, todas en la dirección correcta: los extremos negativos del oxígeno apuntan a {violet:sodio}, los puntos positivos de hidrógeno a {teal:cloruro}. Esas pequeñas atracciones juntas casi pagan por romper el cristal. El petróleo no tiene dipolos que ofrecer, razón por la cual la sal no se disuelve en él.`,
            },
            {
              type: 'multi',
              kicker: "Reto",
              title: "¿Se disolverá en agua?",
              prompt: "¿Cuál de estos se disuelve bien en agua?",
              choices: [
                { t: "Sal de mesa (iónica)", ok: true },
                { t: "Azúcar (muchos grupos OH)", ok: true },
                { t: "etanol", ok: true },
                { t: "Cera de vela (cadenas largas de hidrocarburos)", why: "La cera no es polar: al igual que el aceite, no se mezcla con agua." },
                { t: "Yodo, I₂", why: "I₂ es apolar; se disuelve sólo ligeramente en agua (mejor en alcohol o hexano)." },
              ],
              explain: r`La polaridad del agua le permite rodear iones (el extremo negativo del oxígeno hacia $\mathrm{Na^+}$, los hidrógenos hacia $\mathrm{Cl^-}$) y formar enlaces de hidrógeno con el azúcar y el etanol. La cera y el yodo no tienen nada que pueda agarrar el agua.`,
            },
          ],
          recap: [
            "Lo similar se disuelve como: polar con polar, no polar con no polar.",
            "Las largas colas no polares hacen que las moléculas sean menos solubles en agua.",
            "El jabón une a ambos con una cabeza polar y una cola grasienta.",
          ],
        },
        {
          id: 'colligative',
          title: "Sal sobre hielo",
          summary: "Las partículas disueltas cambian la ebullición y la congelación.",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "Contando partículas",
              body: r`Disuelva algo en agua y se congela a una temperatura más baja y hierve a una más alta. Sorprendentemente, el tamaño del cambio depende sólo de **cuántas** partículas disueltas hay, no de qué son. Para el agua,
$$\Delta T_{\text{congelación}} = 1.86\ ^\circ\text{C} \times m \times i$$
donde $m$ son moles de soluto por kilogramo de agua y $i$ es el número de partículas en las que se divide cada unidad: 1 para el azúcar, 2 para NaCl ($\mathrm{Na^+}$ y $\mathrm{Cl^-}$), 3 para $\mathrm{CaCl_2}$.`,
            },
            {
              type: 'numeric',
              title: "Agua salada",
              prompt: r`Se disuelven 58,5 g de sal (1 mol de NaCl) en 1 kg de agua. ¿En cuántos grados baja su punto de congelación?`,
              unit: '°C',
              answer: 3.72,
              tol: 0.02,
              wrong: [{ v: 1.86, why: r`El NaCl se divide en dos iones, por lo que $i = 2$.` }],
              explain: r`$1.86 \times 1 \times 2 = 3.72$ °C: el agua ahora se congela a aproximadamente −3,7 °C. (El agua salada real se desvía un poco porque los iones se adhieren).`,
            },
            {
              type: 'interactive',
              title: "Deshielo de la carretera",
              prompt: r`El cloruro de calcio ($i = 3$) se utiliza para descongelar carreteras en lugares muy fríos. ¿Cuántos moles por kg de agua bajan el punto de congelación a -20 °C?`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 5, ymin: -30, ymax: 2, height: 300, grid: false,
                axes: { xticks: 1, yticks: 10, xlabel: "moles por kg de agua", ylabel: "punto de congelación (°C)", yAt: -30, xAt: 0 },
                params: { m: { min: 0, max: 5, step: 0.05, value: 1, label: "Cloruro de calcio", format: (v) => `${fix(v, 2)} mol/kg` } },
                curves: [{ f: (x) => -1.86 * 3 * x, color: 'blue' }, { f: () => -20, color: 'muted', dash: true }],
                points: [{ x: (p) => p.m, y: (p) => -1.86 * 3 * p.m, color: 'coral' }],
                readout: (p) => `se congela a **${fix(-1.86 * 3 * p.m, 1)} °C**`,
                goal: (p) => (Math.abs(-5.58 * p.m + 20) <= 0.5 ? true : { ok: false, msg: -5.58 * p.m > -20 ? "Aún no está lo suficientemente frío: agregue más." : "Eso es más de lo que necesitas." }),
                solution: { m: 3.6 },
              },
              explain: r`$20 \div (1.86 \times 3) \approx 3.6$ mol/kg. El cloruro de calcio produce más por mol que el NaCl porque cada unidad libera tres iones y, al disolverlo, también se desprende calor.`,
            },
            {
              type: 'mcq',
              title: "Anticongelante",
              prompt: "El anticongelante para automóviles (etilenglicol) también eleva el punto de ebullición del refrigerante. ¿Por qué es eso útil?",
              choices: [
                { t: "El motor puede funcionar más caliente sin que el refrigerante se desborde.", ok: true },
                { t: "Hace que el motor use menos combustible directamente.", why: "Protege el sistema de refrigeración; no arde." },
                { t: "Detiene la evaporación del agua en la tapa del radiador.", why: "El principal beneficio es una gama de líquidos más amplia: menor congelación y mayor ebullición." },
              ],
              explain: r`Las partículas disueltas amplían el rango de líquido en ambos extremos: dificultan que las moléculas de agua se alineen formando hielo y que escapen en forma de vapor.`,
            },
            {
              type: 'explain',
              title: "Ósmosis",
              body: r`Las partículas también atraen agua a través de las membranas. Si una membrana deja pasar el agua pero no las partículas disueltas, el agua fluye hacia el lado con más partículas, generando una **presión osmótica**:
$$\Pi = i\,c\,R\,T$$
Por eso los pepinos salados se arrugan hasta convertirse en pepinillos, por qué beber agua de mar te deshidrata y por qué los goteos hospitalarios deben coincidir con la concentración de partículas de la sangre.`,
            },
            { /*chemanim:imf.colligative*/
              type: 'explain',
              kicker: "Explora",
              title: "Agua a través de una membrana.",
              body: r`Agua pura a la izquierda, solución de azúcar a la derecha, separadas por una membrana con poros lo suficientemente grandes para las moléculas de agua pero demasiado pequeños para el azúcar. Las moléculas de agua se cruzan en ambas direcciones, pero el azúcar disuelto hace que el agua sea menos propensa a salirse de su lado (el mismo efecto que reduce su presión de vapor y su punto de congelación), por lo que cruzan más hacia adentro que hacia afuera.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 6, grid: false, axes: false, height: 300,
                animate: { param: 't', speed: 1, max: 16, loop: false },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), u = X(1) - X(0), out = [], t = p.t, h = OSM_H(t);
                  const lv = [3 - h / 2, 3 + h / 2], xs = [[0.6, 4.85], [5.15, 9.4]];
                  for (const side of [0, 1]) out.push(s('rect', { x: X(xs[side][0]), y: Y(lv[side]), width: X(xs[side][1]) - X(xs[side][0]), height: Y(0.3) - Y(lv[side]), fill: 'var(--blue)', opacity: 0.16 }));
                  out.push(s('path', { d: `M${X(0.6)} ${Y(5.7)}V${Y(0.3)}H${X(9.4)}V${Y(5.7)}`, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2.5 }));
                  out.push(s('line', { x1: X(5), x2: X(5), y1: Y(5.7), y2: Y(0.3), stroke: 'var(--ink-2)', 'stroke-width': 3, 'stroke-dasharray': '7 5' }));
                  const place = (side, a, b, pad) => [xs[side][0] + pad + a * (xs[side][1] - xs[side][0] - 2 * pad), 0.3 + pad + b * (lv[side] - 0.3 - 2 * pad)];
                  for (const w of OSMOSIS.water) {
                    const [x, y] = place(w.side, (w.u + 0.04 * Math.sin(w.w * t + w.ph) + 1) % 1, (w.v + 0.04 * Math.cos(w.w * t)) % 1, 0.12);
                    out.push(s('circle', { cx: X(x), cy: Y(y), r: 0.07 * u, fill: 'var(--blue)', opacity: 0.8 }));
                  }
                  for (const q of OSMOSIS.sugar) {
                    const [x, y] = place(1, q.u + 0.05 * Math.sin(1.1 * t + q.ph), q.v + 0.05 * Math.cos(0.9 * t + q.ph), 0.25);
                    out.push(s('circle', { cx: X(x), cy: Y(y), r: 0.17 * u, fill: 'var(--amber)', stroke: 'var(--warn)', 'stroke-width': 1.5 }));
                  }
                  // molecules passing through the membrane right now
                  for (const c of OSMOSIS.cross) {
                    const f = (t - c.t) / 0.8;
                    if (f < 0 || f > 1) continue;
                    const x = c.dir > 0 ? 4.3 + 1.4 * f : 5.7 - 1.4 * f, y = 0.6 + c.y * (Math.min(lv[0], lv[1]) - 0.9);
                    out.push(s('circle', { cx: X(x), cy: Y(y), r: 0.1 * u, fill: 'var(--blue)', stroke: 'var(--card)', 'stroke-width': 1.5 }));
                  }
                  out.push(s('text', { x: X(2.7), y: Y(5.6) + 12, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-2);${FS(13)}`, text: "agua pura" }));
                  out.push(s('text', { x: X(7.3), y: Y(5.6) + 12, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-2);${FS(13)}`, text: "solución de azúcar" }));
                  if (h > 0.4) {
                    out.push(s('line', { x1: X(9.7), x2: X(9.7), y1: Y(lv[0]), y2: Y(lv[1]), stroke: 'var(--coral)', 'stroke-width': 2.5 }));
                    out.push(s('line', { x1: X(4.85), x2: X(9.85), y1: Y(lv[0]), y2: Y(lv[0]), stroke: 'var(--coral)', 'stroke-width': 1.2, 'stroke-dasharray': '3 4' }));
                  }
                  return out;
                },
                readout: (p) => (p.t < 0.6 ? "Ambos lados comienzan al mismo nivel." : p.t < 9 ? "Por el lado del azúcar pasa más agua de la que regresa: su nivel sube." : "La altura extra empuja hacia atrás; ahora el agua cruza por igual en ambos sentidos."),
              },
              after: r`El agua sigue fluyendo hacia el lado del azúcar hasta que el peso de la columna adicional (la barra de coral {coral:) empuja el agua hacia atrás a través de la membrana tan rápido como llega. La presión necesaria para detener el flujo es la **presión osmótica**, $\Pi = icRT$. Tenga en cuenta que depende sólo de cuántas partículas disueltas hay, no de cuáles son: por eso pertenece a la caída del punto de congelación.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "La presión en tus células.",
              prompt: r`La sangre tiene alrededor de 0,30 moles de partículas disueltas por litro. ¿A qué presión osmótica corresponde eso a una temperatura corporal de 310 K? (Utilice $R = 0.0821$ L·atm/(mol·K).)`,
              unit: "cajero automático",
              answer: 7.64,
              relTol: 0.02,
              explain: r`$\Pi = 0.30 \times 0.0821 \times 310 \approx 7.6$ atm, la presión bajo casi 80 m de agua. Los glóbulos rojos puestos en agua pura se hinchan y estallan a causa de ello.`,
            },
          ],
          recap: [
            "La caída del punto de congelación y el aumento del punto de ebullición dependen del número de partículas disueltas.",
            "ΔT_f = 1,86 °C × m × i para agua.",
            "La presión osmótica Π = icRT atrae el agua hacia más partículas.",
          ],
        },
        {
          id: 'chromatography',
          title: "Cromatografía",
          summary: "Una carrera en plato",
          icon: 'play',
          steps: [
            {
              type: 'explain',
              title: "Una carrera en plato",
              body: r`En **cromatografía en capa fina** se coloca una mancha de mezcla cerca del fondo de una placa recubierta con sílice polar y un disolvente sube por la placa. Cada compuesto se extrae de dos maneras: se adhiere a la placa polar y se disuelve en el disolvente en movimiento. Los compuestos menos polares se pegan menos y viajan más lejos. La distancia recorrida dividida por la distancia que llegó el disolvente es el $R_f$ del compuesto.

Aquí se utilizan tres tintes en un disolvente bastante apolar. Pulsa reproducir.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 10, grid: false, axes: false, height: 300,
                params: { sv: { min: 0, max: 1, step: 0.05, value: 0.3, slider: false } },
                animate: { param: 't', speed: 0.35, max: 1, loop: false },
                under: ({ plot, s }) => [s('rect', { x: plot.X(2), y: plot.Y(9.6), width: plot.X(8) - plot.X(2), height: plot.Y(0.4) - plot.Y(9.6), rx: 6, fill: 'var(--card)', stroke: 'var(--line-2)', 'stroke-width': 2 })],
                extra: ({ plot, p, s }) => tlc(plot, p, s),
                readout: (p) => (p.t < 1 ? "El disolvente está subiendo..." : DYES.map(([n, pol]) => `${n} ${fix(rf(pol, p.sv), 2)}`).join(' · ') + " (Valores Rf)"),
              },
            },
            {
              type: 'mcq',
              title: "¿Quién gana la carrera?",
              prompt: "En esa carrera el tinte amarillo llegó más lejos. ¿Qué te dice eso?",
              choices: [
                { t: "El amarillo es el menos polar de los tres.", ok: true },
                { t: "El amarillo es el más polar.", why: "Los compuestos polares se adhieren a la placa polar y se quedan atrás." },
                { t: "El amarillo es el más pesado.", why: "Aquí la carrera se decide por la polaridad, no por la masa." },
              ],
              explain: r`La sílice polar agarra moléculas polares. El tinte menos polar pasa la mayor parte del tiempo disuelto en el disolvente en movimiento, por lo que corre más lejos.`,
            },
            {
              type: 'interactive',
              title: "Sintonice el solvente",
              prompt: r`Un disolvente demasiado débil deja todo cerca del principio; un disolvente demasiado fuerte arrastra todo hacia arriba. Elige una polaridad de disolvente que separe claramente los tres tintes (cada $R_f$ entre 0,1 y 0,9, y al menos 0,2 de diferencia). Ejecútelo para comprobarlo.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 10, grid: false, axes: false, height: 300,
                params: { sv: { min: 0, max: 1, step: 0.05, value: 0.05, label: "Polaridad solvente", color: 'teal', format: (v) => `${fix(v * 100, 0)}% acetato de etilo` } },
                animate: { param: 't', speed: 0.5, max: 1, loop: false },
                under: ({ plot, s }) => [s('rect', { x: plot.X(2), y: plot.Y(9.6), width: plot.X(8) - plot.X(2), height: plot.Y(0.4) - plot.Y(9.6), rx: 6, fill: 'var(--card)', stroke: 'var(--line-2)', 'stroke-width': 2 })],
                extra: ({ plot, p, s }) => tlc(plot, p, s),
                readout: (p) => (p.t < 1 ? "Elige un solvente, luego presione Reproducir para ejecutar la placa." : DYES.map(([n, pol]) => `${n} ${fix(rf(pol, p.sv), 2)}`).join(' · ') + ' (Rf)'),
                goal: (p) => {
                  const v = DYES.map(([, pol]) => rf(pol, p.sv));
                  if (v.some((x) => x < 0.1)) return { ok: false, msg: "Algún tinte apenas sale de la línea de salida. Haz que el disolvente sea más polar." };
                  if (v.some((x) => x > 0.9)) return { ok: false, msg: "Algunos tintes corren con el frente del solvente. Hacer que el solvente sea menos polar." };
                  if (Math.abs(v[0] - v[1]) < 0.2 || Math.abs(v[1] - v[2]) < 0.2) return { ok: false, msg: "Dos puntos todavía están demasiado juntos." };
                  return true;
                },
                solution: { sv: 0.5 },
              },
              explain: r`Entre un 40% y un 60% de acetato de etilo en hexano se esparcen los tres tintes sobre la placa. Los químicos eligen los disolventes de esta manera todos los días para comprobar las reacciones y planificar cómo purificar sus productos.`,
            },
            {
              type: 'numeric',
              title: "Medir un Rf",
              prompt: r`En una placa, el frente del disolvente se movió 8,0 cm y una mancha se movió 2,0 cm. ¿Cuál es el $R_f$ del spot?`,
              answer: 0.25,
              tol: 0.005,
              wrong: [{ v: 4, why: r`$R_f$ es la distancia del punto dividida por la del solvente, por lo que siempre está entre 0 y 1.` }],
              explain: r`$2.0 \div 8.0 = 0.25$. Debido a que $R_f$ es una relación, permanece igual sin importar lo lejos que se recorra la placa, por lo que puede identificar un compuesto (en un solvente determinado).`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Es puro?",
              prompt: "Un químico examina una placa TLC de un producto y ve dos puntos. ¿Qué sugiere eso?",
              choices: [
                { t: "El producto es una mezcla de al menos dos compuestos.", ok: true },
                { t: "El producto es puro", why: "Un compuesto puro da una mancha." },
                { t: "El disolvente era demasiado polar.", why: "Un disolvente demasiado polar juntaría todo en un lugar cerca de la parte superior, en lugar de dividirlo." },
              ],
              explain: r`Un compuesto, un lugar. Dos manchas significan al menos dos sustancias, quizás restos de material de partida. Luego se utilizan versiones más grandes de la misma raza (cromatografía en columna) para separarlas.`,
            },
          ],
          recap: [
            "Los compuestos se dividen entre una placa polar y un disolvente en movimiento.",
            "Menos polar → viaja más lejos → mayor Rf.",
            "Elige el disolvente para esparcir manchas entre Rf 0,1 y 0,9.",
          ],
        },
        {
          id: 'distillation',
          title: "Destilación",
          summary: "Separación por punto de ebullición",
          icon: 'flame',
          steps: [
            {
              type: 'explain',
              title: "Más rico en vapor",
              body: r`Cuando hierve una mezcla de dos líquidos, el vapor es más rico en el que hierve más bajo (es más volátil). Condensa ese vapor y tendrás un líquido más rico; Hervir de nuevo y se enriquece aún más. Cada hervido y condensado es una **etapa de equilibrio**.

La curva muestra la composición del vapor frente a la composición del líquido para una mezcla como benceno y tolueno; La escalera parte de una mezcla inicial del 30% a través de etapas sucesivas.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 1, height: 360, equal: true, grid: false,
                axes: { xticks: 0.2, yticks: 0.2, xlabel: "en el liquido", ylabel: "en el vapor", yAt: 0, xAt: 0, xfmt: (v) => `${Math.round(v * 100)}%`, yfmt: (v) => `${Math.round(v * 100)}%` },
                params: { n: { min: 1, max: 7, step: 1, value: 1, label: "Etapas", control: 'buttons' } },
                curves: [{ f: (x) => yOf(x), color: 'blue' }, { f: (x) => x, color: 'muted', dash: true }],
                extra: ({ plot, p, s }) => staircase(plot, s, p.n),
                readout: (p) => `después de la etapa ${p.n}${p.n > 1 ? 's' : ''}: **${fix(100 * stages(0.3, p.n)[p.n], 1)}%** del líquido más volátil`,
              },
            },
            {
              type: 'interactive',
              title: "Noventa y cinco por ciento",
              prompt: r`¿Cuál es el menor número de etapas que llevan la mezcla del 30% a al menos un 95% de pureza?`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 1, height: 360, equal: true, grid: false,
                axes: { xticks: 0.2, yticks: 0.2, xlabel: "en el liquido", ylabel: "en el vapor", yAt: 0, xAt: 0, xfmt: (v) => `${Math.round(v * 100)}%`, yfmt: (v) => `${Math.round(v * 100)}%` },
                params: { n: { min: 1, max: 7, step: 1, value: 1, label: "Etapas", control: 'buttons' } },
                curves: [{ f: (x) => yOf(x), color: 'blue' }, { f: (x) => x, color: 'muted', dash: true }],
                extra: ({ plot, p, s }) => staircase(plot, s, p.n),
                readout: (p) => `después de la etapa ${p.n}${p.n > 1 ? 's' : ''}: **${fix(100 * stages(0.3, p.n)[p.n], 1)}%**`,
                goal: (p) => { const v = stages(0.3, p.n)[p.n]; return v >= 0.95 && stages(0.3, p.n - 1)[p.n - 1] < 0.95 ? true : { ok: false, msg: v < 0.95 ? "Aún no es lo suficientemente puro." : "Eso funciona, pero bastarían menos etapas." }; },
                solution: { n: 5 },
              },
              explain: r`Cinco etapas: 30% → 51% → 71% → 86% → 93% → 97%. Una **columna de fraccionamiento** repleta de perlas de vidrio o bandejas proporciona muchas etapas en un tubo alto, con el vapor condensado y rehirviendo hasta arriba. Las refinerías de petróleo utilizan columnas de decenas de metros de altura.`,
            },
            {
              type: 'mcq',
              title: "Cerca de los puntos de ebullición",
              prompt: "Dos líquidos hierven a 98°C y 100°C. En comparación con los líquidos que hierven a 60 °C y 100 °C, para separarlos se necesita:",
              choices: [
                { t: "Muchas más etapas", ok: true },
                { t: "Menos etapas", why: "Con puntos de ebullición cercanos, el vapor es sólo ligeramente más rico en cada etapa." },
                { t: "el mismo numero", why: "Cuanto mayor es la diferencia en la volatilidad, menos etapas se necesitan." },
              ],
              explain: r`Cuando los puntos de ebullición están cerca, la curva de vapor abraza la diagonal y cada etapa gana muy poco. Separar tales mezclas puede requerir cientos de etapas o un método completamente diferente.`,
            },
            {
              type: 'explain',
              title: "Un límite: los azeótropos",
              body: r`La destilación de vino o cerveza produce bebidas espirituosas más fuertes, pero ninguna cantidad de destilación supera el 95,6% de etanol. En esa composición, el vapor tiene exactamente la misma composición que el líquido, un **azeotropo**, y la curva cruza la diagonal. El etanol puro se obtiene mediante otros trucos, como secar el azeótropo con tamices moleculares.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Qué tan fuerte es el espíritu?",
              prompt: r`Un destilador recoge 600 ml de líquido de un lavado que contenía 60 ml de etanol. Si todo el etanol terminó en el líquido recolectado, ¿qué porcentaje es etanol?`,
              unit: '%',
              answer: 10,
              tol: 0.1,
              explain: r`$60 \div 600 = 10\%$. No muy fuerte: recolectar menos (solo el vapor temprano y más rico) y volver a destilar da un espíritu mucho más fuerte, que en la práctica es solo la escalera hacia arriba.`,
            },
          ],
          recap: [
            "Cada etapa de hervir y condensar enriquece el líquido más volátil.",
            "Los puntos de ebullición cercanos necesitan muchas etapas: columnas de fraccionamiento.",
            "Los azeótropos (como el etanol al 95,6%) no pueden ser superados sólo por la destilación.",
          ],
        },
      ],
    },
  ],
};

function tlc(plot, p, s) {
  const front = Math.min(1, p.t || 0) * 8.2;
  const out = [s('line', { x1: plot.X(2.2), x2: plot.X(7.8), y1: plot.Y(1.2), y2: plot.Y(1.2), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' })];
  out.push(s('rect', { x: plot.X(2), y: plot.Y(1.2 + front), width: plot.X(8) - plot.X(2), height: plot.Y(0.4) - plot.Y(1.2 + front), fill: 'var(--teal)', 'fill-opacity': 0.12 }));
  out.push(s('line', { x1: plot.X(2), x2: plot.X(8), y1: plot.Y(1.2 + front), y2: plot.Y(1.2 + front), stroke: 'var(--teal)', 'stroke-width': 2 }));
  DYES.forEach(([, pol, col], i) => {
    const y = 1.2 + rf(pol, p.sv) * front;
    out.push(s('ellipse', { cx: plot.X(3.5 + i * 1.5), cy: plot.Y(y), rx: 13, ry: 9, class: `fl-${col}`, 'fill-opacity': 0.9 }));
  });
  out.push(s('text', { x: plot.X(8.3), y: plot.Y(1.2 + front) + 5, class: 'lbl', style: `fill:var(--teal);${FS(13)}`, text: "frente solvente" }));
  return out;
}

function staircase(plot, s, n) {
  const xs = stages(0.3, n), out = [];
  let d = `M${plot.X(xs[0])} ${plot.Y(xs[0])}`;
  for (let i = 0; i < n; i++) d += `L${plot.X(xs[i])} ${plot.Y(xs[i + 1])}L${plot.X(xs[i + 1])} ${plot.Y(xs[i + 1])}`;
  out.push(s('path', { d, fill: 'none', stroke: 'var(--coral)', 'stroke-width': 3, 'stroke-linejoin': 'round' }));
  out.push(s('circle', { cx: plot.X(xs[n]), cy: plot.Y(xs[n]), r: 6, fill: 'var(--coral)' }));
  return out;
}
