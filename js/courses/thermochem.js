import { fix } from '../lib/svg.js';
import { chem } from '../lib/chem.js';
import { r, FS, bars } from './_chem.js';

// ---------- Hess's law cards ----------
// cards: [{ l: {species: n}, r: {species: n}, dH }], target: { l, r }. Each card can be used reversed and/or scaled.
const MULTS = [-2, -1, -0.5, 0, 0.5, 1, 2];
const coefText = (c) => ({ 1: '', 0.5: '½', 1.5: '3/2', 2.5: '5/2', 0.25: '¼' }[c] ?? String(+c.toFixed(2)));
const side = (o) => Object.entries(o).filter(([, n]) => n > 1e-9).map(([k, n]) => `${coefText(n)}${n === 1 ? '' : ' '}${chem(k)}`.trim()).join(' + ') || '∅';
function eqText(l, rr, m = 1) {
  const sc = (o) => Object.fromEntries(Object.entries(o).map(([k, n]) => [k, n * Math.abs(m)]));
  return m < 0 ? `${side(sc(rr))}  →  ${side(sc(l))}` : `${side(sc(l))}  →  ${side(sc(rr))}`;
}
function netOf(cards, ms) {
  const net = {};
  cards.forEach((c, i) => {
    for (const [k, n] of Object.entries(c.r)) net[k] = (net[k] || 0) + n * ms[i];
    for (const [k, n] of Object.entries(c.l)) net[k] = (net[k] || 0) - n * ms[i];
  });
  for (const k of Object.keys(net)) if (Math.abs(net[k]) < 1e-9) delete net[k];
  return net;
}
function hess(cards, target, solution, { note } = {}) {
  const params = {};
  cards.forEach((c, i) => { params['c' + i] = { min: 0, max: 6, step: 1, value: 3, label: `Tarjeta ${'ABCD'[i]}`, color: ['blue', 'coral', 'teal', 'violet'][i], control: 'buttons', format: (v) => ['−2', '−1', '−½', "apagado", '×½', '×1', '×2'][v] }; });
  const want = netOf([target], [1]);
  const ms = (p) => cards.map((_, i) => MULTS[p['c' + i]]);
  const rows = cards.length;
  return {
    kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: rows + 2.6, grid: false, axes: false, height: 80 + rows * 62 + 140, stackSliders: true,
    params,
    extra: ({ plot, p, s }) => {
      const m = ms(p), out = [];
      cards.forEach((c, i) => {
        const y = plot.Y(rows + 2.6 - 0.6 - i), on = m[i] !== 0;
        const col = ['var(--blue)', 'var(--coral)', 'var(--teal)', 'var(--violet)'][i];
        out.push(s('rect', { x: plot.X(0.05), y: y - 25, width: plot.X(9.95) - plot.X(0.05), height: 46, rx: 12, fill: on ? 'var(--card)' : 'none', stroke: col, 'stroke-width': on ? 2.5 : 1.5, 'stroke-dasharray': on ? null : '5 5', opacity: on ? 1 : 0.55 }));
        out.push(s('text', { x: plot.X(0.3), y: y + 5, class: 'lbl', style: `fill:${col};${FS(18)}`, text: 'ABCD'[i] }));
        out.push(s('text', { x: plot.X(0.8), y: y + 5, class: 'lbl', style: `opacity:${on ? 1 : 0.55};${FS(18)}`, text: eqText(c.l, c.r, on ? m[i] : 1) }));
        out.push(s('text', { x: plot.X(9.75), y: y + 5, 'text-anchor': 'end', class: 'lbl', style: `opacity:${on ? 1 : 0.55};${FS(18)}`, text: `${on && c.dH * m[i] > 0 ? '+' : ''}${fix(on ? c.dH * m[i] : c.dH, 1)} kJ` }));
      });
      const net = netOf(cards, m), dH = cards.reduce((t, c, i) => t + c.dH * m[i], 0);
      const L = Object.fromEntries(Object.entries(net).filter(([, n]) => n < 0).map(([k, n]) => [k, -n])), R = Object.fromEntries(Object.entries(net).filter(([, n]) => n > 0));
      const yS = plot.Y(1.55);
      out.push(s('line', { x1: plot.X(0.05), x2: plot.X(9.95), y1: yS - 34, y2: yS - 34, stroke: 'var(--ink-3)', 'stroke-width': 2 }));
      const sum = Object.keys(net).length ? `${side(L)}  →  ${side(R)}` : "nada todavía";
      // a long sum (cards at ×2 or −2) gets a full-width line of its own, under the label and kJ total
      const long = sum.length > 30, yT = long ? yS - 8 : yS + 5;
      out.push(s('text', { x: plot.X(0.3), y: yT, class: 'lbl', style: `fill:var(--ink-2);${FS(15)}`, text: "suma" }));
      out.push(s('text', { x: plot.X(long ? 0.3 : 1.3), y: long ? yS + 20 : yS + 5, class: 'lbl', style: FS(18), text: sum }));
      out.push(s('text', { x: plot.X(9.75), y: yT, 'text-anchor': 'end', class: 'lbl', style: FS(18), text: `${dH > 0 ? '+' : ''}${fix(dH, 1)} kJ` }));
      out.push(s('text', { x: plot.X(0.3), y: plot.Y(0.55) + 5, class: 'lbl', style: `fill:var(--success);${FS(15)}`, text: "objetivo" }));
      out.push(s('text', { x: plot.X(1.3), y: plot.Y(0.55) + 5, class: 'lbl', style: `fill:var(--success);${FS(18)}`, text: eqText(target.l, target.r) }));
      return out;
    },
    readout: (p) => {
      const net = netOf(cards, ms(p));
      const extra = Object.keys({ ...net, ...want }).filter((k) => Math.abs((net[k] || 0) - (want[k] || 0)) > 1e-9);
      return extra.length ? `Aún por cancelar o arreglar: ${extra.map((k) => chem(k)).join(', ')}` : `coincide con el objetivo ✓ · ΔH = ${fix(cards.reduce((t, c, i) => t + c.dH * ms(p)[i], 0), 1)} kJ`;
    },
    goal: (p) => {
      const net = netOf(cards, ms(p));
      const bad = Object.keys({ ...net, ...want }).filter((k) => Math.abs((net[k] || 0) - (want[k] || 0)) > 1e-9);
      return bad.length ? { ok: false, msg: note || `La suma aún no coincide con el objetivo: mira ${bad.map((k) => chem(k)).join(', ')}.` } : true;
    },
    solution: Object.fromEntries(solution.map((m, i) => ['c' + i, MULTS.indexOf(m)])),
  };
}

// ---------- bond enthalpies (average, kJ/mol) ----------
const BE = { 'C–H': 413, 'O=O': 498, 'C=O': 799, 'O–H': 463 };
function bondLadder() {
  const keys = ['C–H', 'O=O', 'C=O', 'O–H'], want = [4, 2, 2, 4];
  const params = {};
  keys.forEach((k, i) => { params['b' + i] = { min: 0, max: 4, step: 1, value: 0, label: `${i < 2 ? "romper" : "hacer"} ${k}`, color: i < 2 ? 'coral' : 'blue', control: 'buttons' }; });
  return {
    kind: 'graph', xmin: 0, xmax: 10, ymin: -1500, ymax: 3800, grid: false, height: 400, padL: 64, clipExtra: true,
    axes: { xticks: 0, yticks: 1000, ylabel: "energía (kJ)", xAt: 0, yAt: -1500 },
    params, stackSliders: true,
    extra: ({ plot, p, s }) => {
      const brk = p.b0 * BE['C–H'] + p.b1 * BE['O=O'], mk = p.b2 * BE['C=O'] + p.b3 * BE['O–H'];
      const lvl = (x0, x1, y, col, t) => [s('line', { x1: plot.X(x0), x2: plot.X(x1), y1: plot.Y(y), y2: plot.Y(y), stroke: col, 'stroke-width': 5, 'stroke-linecap': 'round' }), s('text', { x: plot.X((x0 + x1) / 2), y: plot.Y(y) - 9, 'text-anchor': 'middle', class: 'lbl halo-text', style: FS(13), text: t })];
      const out = [...lvl(0.6, 3, 0, 'var(--ink)', 'CH₄ + 2O₂'), ...lvl(3.8, 6.2, brk, 'var(--coral)', "átomos separados"), ...lvl(7, 9.4, brk - mk, 'var(--blue)', 'CO₂ + 2H₂O')];
      if (brk > 0) out.push(s('path', { d: `M${plot.X(3.4)} ${plot.Y(0)}V${plot.Y(brk) + 6}`, stroke: 'var(--coral)', 'stroke-width': 3, 'marker-end': 'url(#arrow-coral)' }));
      if (mk > 0) out.push(s('path', { d: `M${plot.X(6.6)} ${plot.Y(brk)}V${plot.Y(brk - mk) - 6}`, stroke: 'var(--blue)', 'stroke-width': 3, 'marker-end': 'url(#arrow-blue)' }));
      return out;
    },
    readout: (p) => {
      const brk = p.b0 * BE['C–H'] + p.b1 * BE['O=O'], mk = p.b2 * BE['C=O'] + p.b3 * BE['O–H'];
      return `roto: +${brk} kJ · hecho: −${mk} kJ · ΔH ≈ ${brk - mk > 0 ? '+' : ''}${brk - mk} kJ`;
    },
    goal: (p) => {
      const got = [p.b0, p.b1, p.b2, p.b3];
      if (got[0] !== 4) return { ok: false, msg: "Cuente los enlaces C-H en una molécula de metano." };
      if (got[1] !== 2) return { ok: false, msg: "¿Cuántas moléculas de O₂ necesita un metano? Cada uno tiene un O=O." };
      if (got[2] !== 2) return { ok: false, msg: "Cada CO₂ tiene dos enlaces C=O y se forma un CO₂." };
      if (got[3] !== 4) return { ok: false, msg: "Se forman dos moléculas de agua, con dos enlaces O-H cada una." };
      return got.every((v, i) => v === want[i]);
    },
    solution: { b0: 4, b1: 2, b2: 2, b3: 4 },
  };
}

// ---------- ΔG = ΔH − TΔS ----------
function gibbsPlot({ H0 = -50, S0 = -100, goal, solution, fixed = false } = {}) {
  return {
    kind: 'graph', xmin: 0, xmax: 1500, ymin: -300, ymax: 300, height: 340, grid: false, padL: 60,
    axes: { xticks: 300, yticks: 100, xlabel: "temperatura (k)", ylabel: 'ΔG (kJ)', yAt: 0, xAt: 0, xticksBelow: true, xlabelBelow: 'edge' },
    params: {
      H: { min: -200, max: 200, step: 10, value: H0, label: 'ΔH', color: 'coral', format: (v) => `${v > 0 ? '+' : ''}${v} kJ`, slider: !fixed },
      S: { min: -300, max: 300, step: 10, value: S0, label: 'ΔS', color: 'blue', format: (v) => `${v > 0 ? '+' : ''}${v} J/K`, slider: !fixed },
    },
    under: ({ plot, s }) => [s('rect', { x: plot.left, y: plot.Y(0), width: plot.right - plot.left, height: plot.Y(-300) - plot.Y(0), fill: 'var(--success)', 'fill-opacity': 0.08 }), s('text', { x: plot.right - 8, y: plot.Y(-300) - 10, 'text-anchor': 'end', class: 'lbl', style: `fill:var(--success);${FS(13)}`, text: "ΔG < 0: va solo" })],
    curves: [{ f: (T, p) => p.H - (T * p.S) / 1000, color: 'violet' }],
    readout: (p) => {
      const cross = p.S !== 0 ? (1000 * p.H) / p.S : null;
      const spont = (T) => p.H - (T * p.S) / 1000 < 0;
      const where = spont(1) && spont(1500) ? "a cada temperatura" : !spont(1) && !spont(1500) ? "sin temperatura" : spont(1) ? `debajo de ${fix(cross, 0)} K` : `por encima de ${fix(cross, 0)} K`;
      return `espontáneo **${where}**`;
    },
    goal, solution,
  };
}

// ---------- Ellingham lines: ΔG per mole of O2 ----------
const ELL = {
  co: { H: -221.0, S: 178.8, name: '2C + O₂ → 2CO', color: 'ink' },
  zno: { H: -701.0, S: -201.0, name: '2Zn + O₂ → 2ZnO', color: 'teal' },
  fe: { H: -549.5, S: -183.3, name: '⁴⁄₃Fe + O₂ → ⅔Fe₂O₃', color: 'coral' },
  al: { H: -1117.1, S: -208.4, name: '⁴⁄₃Al + O₂ → ⅔Al₂O₃', color: 'violet' },
};
const gE = (k, T) => ELL[k].H - (T * ELL[k].S) / 1000;

// ---------- free expansion: 40 molecules, a divider pulled out, and nobody comes back ----------
let SPREAD = null;
const spreadSim = () => {
  if (SPREAD) return SPREAD;
  let seed = 17;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const DT = 0.02, STEPS = 1000, x0 = 0.5, x1 = 6.5, y0 = 0.5, y1 = 5.3, xm = 3.5, OPEN = 1.5, r = 0.1;
  const ps = [];
  for (let k = 0; k < 40; k++) {
    const a = rnd() * 6.283;
    ps.push({ x: x0 + r + rnd() * (xm - x0 - 2 * r), y: y0 + r + rnd() * (y1 - y0 - 2 * r), vx: 1.7 * Math.cos(a), vy: 1.7 * Math.sin(a) });
  }
  const frames = [], left = [];
  for (let k = 0; k <= STEPS; k++) {
    const t = k * DT, closed = t < OPEN;
    for (const q of ps) {
      const ox = q.x;
      q.x += q.vx * DT; q.y += q.vy * DT;
      if (q.x < x0 + r) { q.x = 2 * (x0 + r) - q.x; q.vx = -q.vx; }
      if (q.x > x1 - r) { q.x = 2 * (x1 - r) - q.x; q.vx = -q.vx; }
      if (q.y < y0 + r) { q.y = 2 * (y0 + r) - q.y; q.vy = -q.vy; }
      if (q.y > y1 - r) { q.y = 2 * (y1 - r) - q.y; q.vy = -q.vy; }
      if (closed && ox <= xm - r && q.x > xm - r) { q.x = 2 * (xm - r) - q.x; q.vx = -q.vx; }
    }
    frames.push(ps.map((q) => [q.x, q.y]));
    left.push(ps.filter((q) => q.x < xm).length);
  }
  SPREAD = { DT, STEPS, frames, left, x0, x1, y0, y1, xm, OPEN };
  return SPREAD;
};
const spreadK = (t) => { const v = spreadSim(); return Math.max(0, Math.min(v.STEPS, Math.round(t / v.DT))); };

export default {
  id: 'thermochem',
  subject: 'physics',
  title: "Termoquímica",
  level: "Intermedio",
  cover: 'thermochem',
  tagline: "De dónde proviene el calor de reacción, la ley de Hess desconcierta, la entropía y la energía libre.",
  description: r`Cada reacción emite calor o lo absorbe. Mídelo con un calorímetro, predícelo sumando los enlaces que se rompen y forman, y resuelve los acertijos de la ley de Hess volteando y escalando reacciones conocidas hasta que sumen una que no puedas medir directamente. Luego encuentre la entropía y la energía libre de Gibbs, la cantidad que decide si una reacción se llevará a cabo, y utilícela para encontrar la temperatura a la que el hielo se derrite, la piedra caliza se convierte en cal y el carbono puede extraer un metal de su mineral.`,
  prereq: "Reacciones químicas, y Calor y termodinámica",
  chapters: [
    {
      title: "Calor de reacción",
      summary: "Medir y predecir ΔH.",
      lessons: [
        {
          id: 'enthalpy',
          title: "Calentar dentro, calentar fuera",
          summary: "Exotérmica y endotérmica.",
          icon: 'flame',
          steps: [
            {
              type: 'explain',
              title: "Compresas calientes y compresas frías.",
              body: r`Una reacción que desprende calor es **exotérmica**; uno que absorbe calor es ** endotérmico **. Los químicos miden el calor a presión constante como el **cambio de entalpía**, $\Delta H$, contado desde el punto de vista de la reacción:
- exotérmico: los productos químicos pierden energía, por lo que $\Delta H < 0$,
- endotérmico: los químicos ganan energía, por lo que $\Delta H > 0$.

Por ejemplo, $\mathrm{CH_4 + 2O_2 \to CO_2 + 2H_2O(l)}$ tiene $\Delta H = -890$ kJ: cada mol de metano quemado libera 890 kJ.`,
              widget: bars([["quemando metano", -890, 'coral'], ["calentador de manos\n(hierro oxidado)", -824, 'coral'], ["fotosíntesis\n(por CO₂)", 467, 'blue'], ["compresa fría\n(por mol NH₄NO₃)", 26, 'blue']], { ymin: -1000, ymax: 600, yticks: 250, ylabel: 'ΔH (kJ)', height: 300, labelSize: 12 }),
              after: r`Los calentadores de manos oxidan rápidamente el polvo de hierro: $\mathrm{4Fe + 3O_2 \to 2Fe_2O_3}$ libera 824 kJ por mol de $\mathrm{Fe_2O_3}$. La fotosíntesis se realiza en sentido contrario a la quema de azúcar, por lo que tiene que absorber energía de la luz solar.`,
            },
            {
              type: 'mcq',
              title: "La compresa fria",
              prompt: "Una compresa fría se congela cuando el nitrato de amonio se disuelve en el agua de su interior. ¿Cuál es el signo de ΔH para disolverse?",
              choices: [
                { t: "Positivo: endotérmico", ok: true },
                { t: "Negativo: exotérmico", why: "La compresa se enfría: al disolverse se absorbe calor del agua y de la mano." },
                { t: "Cero", why: "Si no hubiera calor involucrado, la temperatura no cambiaría." },
              ],
              explain: r`La disolución absorbe el calor de su entorno (el agua, luego el tobillo torcido), por lo que los químicos ganan energía: $\Delta H > 0$.`,
            },
            {
              type: 'numeric',
              title: "Gas ardiente",
              prompt: r`¿Cuánto calor se libera al quemar 8,0 g de metano ($M = 16$ g/mol)? ($\Delta H = -890$ kJ por mol.)`,
              unit: 'kJ',
              answer: 445,
              tol: 1,
              wrong: [{ v: 890, why: "8 g son sólo medio mol." }, { v: 7120, why: "Divide por la masa molar, no multiplique." }],
              explain: r`$8.0 / 16 = 0.50$ mol y $0.50 \times 890 = 445$ kJ, suficientes para llevar a ebullición aproximadamente 1,3 litros de agua desde la temperatura ambiente.`,
            },
            {
              type: 'numeric',
              title: "¿Por mol de qué?",
              prompt: r`$\mathrm{2H_2 + O_2 \to 2H_2O(l)}$ tiene $\Delta H = -572$ kJ. ¿Qué es $\Delta H$ para producir **un** mol de agua líquida de esta manera?`,
              unit: 'kJ',
              answer: -286,
              tol: 0.5,
              wrong: [{ v: 286, why: "Reducir a la mitad la reacción no cambia el signo: sigue siendo exotérmica." }, { v: -572, why: "Eso es por dos moles de agua, como está escrito." }],
              explain: r`$\Delta H$ escala con las cantidades: la mitad de la reacción, la mitad del calor. Escribiendo $\mathrm{H_2 + \tfrac12 O_2 \to H_2O(l)}$, $\Delta H = -286$ kJ. Las fracciones de una molécula parecen extrañas, pero solo significan fracciones de un mol.`,
            },
            {
              type: 'mcq',
              title: "¿Vapor o agua?",
              prompt: r`Hacer un mol de agua **líquida** a partir de hidrógeno y oxígeno libera 286 kJ; hacer un mol de **vapor** libera solo 242 kJ. ¿A dónde se fueron los otros 44 kJ?`,
              choices: [
                { t: "Es el calor necesario para evaporar el agua.", ok: true },
                { t: "Se pierde por la fricción.", why: "No hay fricción en una reacción; la diferencia es una diferencia de energía real entre el vapor y el líquido." },
                { t: "El vapor se forma más lentamente.", why: "La velocidad no afecta a ΔH." },
              ],
              explain: r`El vapor contiene 44 kJ/mol más de energía que el agua líquida: la energía necesaria para separar las moléculas. Por eso los estados importan y los químicos los etiquetan: (s), (l), (g), (aq).`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Combustible para cohetes",
              prompt: r`Los motores principales del transbordador espacial quemaron hidrógeno para convertirlo en vapor. ¿Cuánto calor se obtiene de 1,0 kg de hidrógeno ($M = 2.0$ g/mol), formando $\mathrm{H_2O(g)}$ a 242 kJ por mol de hidrógeno? Responde en MJ.`,
              unit: 'MJ',
              answer: 121,
              tol: 1,
              explain: r`$1000 / 2.0 = 500$ mol, $\times 242$ kJ = 121.000 kJ = 121 MJ por kilogramo, casi tres veces más que la gasolina (unos 46 MJ/kg). Por eso el hidrógeno es el combustible elegido para las etapas de cohetes más exigentes.`,
            },
          ],
          recap: [
            "Exotérmico: ΔH < 0 (calentamiento). Endotérmico: ΔH > 0 (entrada de calor).",
            "ΔH escala con cantidades y depende de los estados.",
          ],
        },
        {
          id: 'calorimetry',
          title: "Medición del calor",
          summary: "Calorímetros y q = mcΔT",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "Deja que el agua haga la medición.",
              body: r`Para medir el calor de una reacción, colóquela en agua y observe la temperatura. El calor que calienta el agua es
$$q = m\,c\,\Delta T$$
siendo $m$ la masa de agua, $c = 4.18$ J/(g·°C) su calor específico y $\Delta T$ el aumento de temperatura. Un simple **calorímetro de taza de café** (dos tazas de poliestireno encajadas y un termómetro) es sorprendentemente preciso.`,
            },
            {
              type: 'interactive',
              title: "Mezclar ácido y álcali.",
              prompt: r`Se mezclan 50 ml de ácido clorhídrico 1,0 M con 50 ml de hidróxido de sodio 1,0 M en un calorímetro de taza de café en la marca de 60 segundos. Mueve la línea discontinua a la temperatura más alta alcanzada después de mezclar.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 300, ymin: 18, ymax: 30, height: 320, grid: false,
                axes: { xticks: 60, yticks: 2, xlabel: "tiempo(s)", ylabel: "temperatura (°C)", yAt: 18, xAt: 0 },
                params: { T: { min: 20, max: 30, step: 0.1, value: 20, label: "tu lectura", format: (v) => `${fix(v, 1)} °C` } },
                curves: [{ f: (x) => (x < 60 ? 20 : 20 + 6.8 * (1 - Math.exp(-(x - 60) / 8)) - 0.002 * (x - 60)), color: 'coral', n: 300 }, { f: (x, p) => p.T, color: 'muted', dash: true }],
                readout: (p) => `aumento de temperatura: **${fix(p.T - 20, 1)} °C**`,
                goal: (p) => (Math.abs(p.T - 26.8) <= 0.25 ? true : { ok: false, msg: "Lea la parte superior de la curva justo después de mezclar (antes de que se enfríe lentamente)." }),
                solution: { T: 26.8 },
              },
              explain: r`La temperatura salta de 20,0 °C a aproximadamente 26,7 °C, luego desciende lentamente a medida que se escapa el calor. Extrapolando el enfriamiento lento al momento de la mezcla se corrige esa fuga y se obtiene un aumento de 6,8 °C.`,
            },
            {
              type: 'numeric',
              title: "Calor de neutralización",
              prompt: r`Los 100 g de solución se calentaron 6,8 °C. Usando $c = 4.18$ J/(g·°C), ¿cuánto calor (en J) liberó la reacción?`,
              unit: 'J',
              answer: 2842,
              relTol: 0.01,
              explain: r`$q = 100 \times 4.18 \times 6.8 \approx 2840$ J.`,
            },
            {
              type: 'numeric',
              title: "Por mol",
              prompt: r`Esto provino de la reacción de 0,050 moles de ácido con 0,050 moles de álcali. ¿Cuál es $\Delta H$ para la neutralización, en kJ por mol de agua formada?`,
              unit: 'kJ/mol',
              answer: -56.8,
              relTol: 0.02,
              wrong: [{ v: 56.8, why: "Se emitió calor, por lo que ΔH es negativo." }, { v: -2.84, why: "Dividir por los moles: 2,84 kJ ÷ 0,050 mol." }],
              explain: r`$2.84 \text{ kJ} \div 0.050 \text{ mol} = 57$ kJ/mol liberado, por lo que $\Delta H \approx -57$ kJ/mol. Cada ácido fuerte con cada álcali fuerte da aproximadamente el mismo valor, porque la reacción es siempre la misma: $\mathrm{H^+ + OH^- \to H_2O}$.`,
            },
            {
              type: 'numeric',
              title: "Quemando un maní",
              prompt: r`Se quema 0,50 g de maní bajo una lata que contiene 100 g de agua, que se calienta 25 °C. ¿Cuánta energía le dio cada gramo de maní al agua, en kJ/g?`,
              unit: 'kJ/g',
              answer: 20.9,
              relTol: 0.02,
              explain: r`$q = 100 \times 4.18 \times 25 = 10{,}450$ J $= 10.45$ kJ a partir de 0,50 g: unos 21 kJ/g. Las tablas de alimentos dicen alrededor de 24 kJ/g para el maní; el resto del calor se escapó al aire. **Los calorímetros de bomba** profesionales sellan la muestra en oxígeno dentro de una lata de acero sumergida en agua, por lo que casi nada se escapa.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Un calorímetro descuidado",
              prompt: "Alguien usa una taza de metal en lugar de poliestireno. Su ΔH medido será:",
              choices: [
                { t: "Demasiado pequeño porque el calor se escapa a través del metal.", ok: true },
                { t: "Demasiado grande en tamaño", why: "La pérdida de calor significa un menor aumento de temperatura, por lo que una q medida menor." },
                { t: "No afectado", why: "El metal disipa el calor rápidamente, por lo que el agua se calienta menos." },
              ],
              explain: r`El calor que se escapa hace que $\Delta T$ sea más pequeño de lo que debería ser, por lo que el calor calculado (y $|\Delta H|$) resulta demasiado pequeño. El aislamiento importa.`,
            },
          ],
          recap: [
            "q = m c ΔT, con c = 4,18 J/(g·°C) para el agua.",
            "Divide q por los moles que reaccionaron para obtener ΔH por mol; Calentar significa ΔH < 0.",
          ],
        },
        {
          id: 'bonds',
          title: "Entalpías de enlace",
          summary: "Romper costos, hacer que pague",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Un libro de energía",
              body: r`Imagina una reacción en dos pasos: primero romper todos los enlaces de los reactivos (esto **cuesta** energía), luego unir los átomos en productos (esto **libera** energía). Usando **entalpías de enlace** promedio,
$$\Delta H \approx \sum(\text{enlaces rotos}) - \sum(\text{enlaces formados})$$
Si los nuevos enlaces son más fuertes que los antiguos, sale más energía de la que entra: exotérmico.`,
              widget: bars([['C–H', 413, 'muted'], ['O=O', 498, 'muted'], ["C=O\n(en CO₂)", 799, 'muted'], ['O–H', 463, 'muted'], ['H–H', 436, 'muted'], ["Cl-Cl", 243, 'muted'], ['H–Cl', 432, 'muted']], { ymax: 900, yticks: 300, ylabel: "entalpía de enlace (kJ/mol)", height: 280, labelSize: 12 }),
            },
            {
              type: 'interactive',
              title: "Quemando metano, enlace a enlace",
              prompt: r`Para $\mathrm{CH_4 + 2O_2 \to CO_2 + 2H_2O}$, establezca cuántos de cada enlace se rompen y se forman.`,
              widget: bondLadder(),
              explain: r`Divide 4 C–H y 2 O=O: $4(413) + 2(498) = 2648$ kJ adentro. Haga 2 C=O y 4 O–H: $2(799) + 4(463) = 3450$ kJ afuera. $\Delta H \approx 2648 - 3450 = -802$ kJ, cercano a los −802 kJ medidos para formar vapor.`,
            },
            {
              type: 'numeric',
              title: "Cloruro de hidrógeno",
              widget: bars([['C–H', 413, 'muted'], ['O=O', 498, 'muted'], ["C=O\n(en CO₂)", 799, 'muted'], ['O–H', 463, 'muted'], ['H–H', 436, 'muted'], ["Cl-Cl", 243, 'muted'], ['H–Cl', 432, 'muted']], { ymax: 900, yticks: 300, ylabel: "entalpía de enlace (kJ/mol)", height: 280, labelSize: 12 }),
              prompt: r`Utiliza la tabla para estimar $\Delta H$ para $\mathrm{H_2 + Cl_2 \to 2HCl}$.`,
              unit: 'kJ',
              answer: -185,
              tol: 1,
              wrong: [{ v: -253, why: "Se forman dos enlaces H-Cl, no uno." }, { v: 185, why: "Los vínculos creados (864) superan a los vínculos rotos (679): exotérmicos, por lo tanto negativos." }],
              explain: r`Roto: $436 + 243 = 679$ kJ. Fabricado: $2 \times 432 = 864$ kJ. $\Delta H \approx 679 - 864 = -185$ kJ. Una mezcla de hidrógeno y cloro explota cuando se ilumina con una luz brillante.`,
            },
            {
              type: 'mcq',
              title: "Sólo una estimación",
              prompt: "¿Por qué los cálculos de entalpía de enlace sólo dan respuestas aproximadas?",
              choices: [
                { t: "Los valores son promedios; La fuerza de un enlace depende un poco del resto de la molécula.", ok: true },
                { t: "Los enlaces no tienen ninguna energía fija.", why: "Son bastante consistentes, pero no perfectamente idénticas entre moléculas." },
                { t: "La energía no se conserva en las reacciones.", why: "La energía siempre se conserva; los promedios son la aproximación." },
              ],
              explain: r`Un enlace C-H en metano no es exactamente lo mismo que uno en benceno. Los promedios de muchas moléculas suelen estar dentro de un pequeño porcentaje, lo suficientemente bueno como para realizar estimaciones. Para obtener valores precisos, utilice entalpías de formación medidas (próximas lecciones).`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Por qué los combustibles se queman calientes?",
              prompt: r`Al formar un enlace C=O se libera 799 kJ/mol; romper un enlace O=O cuesta 498. En la combustión, ¿cuánta más energía se libera al formar los **dos** enlaces C=O de $\mathrm{CO_2}$ que la que se gasta rompiendo **un** enlace O=O?`,
              unit: 'kJ',
              answer: 1100,
              tol: 1,
              explain: r`$2 \times 799 - 498 = 1100$ kJ. Los enlaces muy fuertes en $\mathrm{CO_2}$ y $\mathrm{H_2O}$ son de donde proviene la energía de combustión: el doble enlace del oxígeno es relativamente débil. El combustible no está "lleno de energía" sino que sus productos son muy estables.`,
            },
          ],
          recap: [
            "ΔH ≈ enlaces rotos − enlaces formados (entalpías de enlace promedio).",
            "Los fuertes enlaces en los productos hacen que la reacción sea exotérmica.",
          ],
        },
      ],
    },
    {
      title: "Ley de Hess",
      summary: "Sumar reacciones como ecuaciones.",
      lessons: [
        {
          id: 'hess',
          title: "Ley de Hess",
          summary: "La ruta no importa",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Cualquier ruta, mismo total",
              body: r`Germain Hess descubrió en 1840 que el calor de una reacción es el mismo ya sea que ocurra en un paso o en varios. La entalpía es como la altitud: camina desde el valle hasta la cima por cualquier camino y subes a la misma altura.

Entonces las reacciones se pueden **agregar como ecuaciones**. Invierte una reacción y su $\Delta H$ cambia de signo; multiplíquelo por un número y $\Delta H$ también se multiplica. Las especies que aparecen en ambos lados se cancelan.

En los siguientes acertijos, cada tarjeta se puede apagar, usar como está escrita (×1), escalada (×½, ×2) o invertida (las opciones negativas).`,
            },
            {
              type: 'interactive',
              title: "Monóxido de carbono",
              prompt: r`La quema de carbón siempre produce algo de $\mathrm{CO_2}$, por lo que el calor de $\mathrm{C + \tfrac12 O_2 \to CO}$ no se puede medir directamente. Combina las cartas A y B para hacerlo.`,
              widget: hess([{ l: { C: 1, O2: 1 }, r: { CO2: 1 }, dH: -393.5 }, { l: { CO: 1, O2: 0.5 }, r: { CO2: 1 }, dH: -283.0 }], { l: { C: 1, O2: 0.5 }, r: { CO: 1 } }, [1, -1]),
              explain: r`Utiliza A hacia adelante y B **al revés**: $\mathrm{C + O_2 \to CO_2}$ y luego $\mathrm{CO_2 \to CO + \tfrac12 O_2}$. El $\mathrm{CO_2}$ se cancela y la mitad del oxígeno se cancela, dejando a $\mathrm{C + \tfrac12 O_2 \to CO}$ con $\Delta H = -393.5 + 283.0 = -110.5$ kJ.`,
            },
            {
              type: 'numeric',
              title: "Invertirlo",
              prompt: r`La formación de agua es $\mathrm{H_2 + \tfrac12 O_2 \to H_2O(l)}$, $\Delta H = -285.8$ kJ. ¿Cuál es $\Delta H$ para dividir un mol de agua líquida en hidrógeno y oxígeno?`,
              unit: 'kJ',
              answer: 285.8,
              tol: 0.05,
              wrong: [{ v: -285.8, why: "Revertir una reacción invierte el signo de ΔH." }],
              explain: r`$+285.8$ kJ: lo que sale por un lado debe volver a entrar por el camino de vuelta. Un electrolizador tiene que suministrar esta cantidad en total (al menos 237 kJ en forma de electricidad; el resto puede llegar en forma de calor).`,
            },
            {
              type: 'interactive',
              title: "Metano desde cero",
              prompt: r`Nadie puede producir metano simplemente mezclando carbono e hidrógeno, pero los datos de combustión son fáciles de medir. Combina las cartas para dar $\mathrm{C + 2H_2 \to CH_4}$.`,
              widget: hess([{ l: { C: 1, O2: 1 }, r: { CO2: 1 }, dH: -393.5 }, { l: { H2: 1, O2: 0.5 }, r: { 'H2O(l)': 1 }, dH: -285.8 }, { l: { CH4: 1, O2: 2 }, r: { CO2: 1, 'H2O(l)': 2 }, dH: -890.3 }], { l: { C: 1, H2: 2 }, r: { CH4: 1 } }, [1, 2, -1]),
              explain: r`A ×1, B ×2 y C invertidas: $-393.5 + 2(-285.8) + 890.3 = -74.8$ kJ. Todo el $\mathrm{CO_2}$, agua y oxígeno se cancelan. Así es como se encuentran la mayoría de las entalpías de formación: quemar cosas y luego usar la ley de Hess.`,
            },
            {
              type: 'numeric',
              title: "Lee tu respuesta",
              prompt: r`De ese acertijo, ¿qué es $\Delta H$ para $\mathrm{C + 2H_2 \to CH_4}$?`,
              unit: 'kJ',
              answer: -74.8,
              tol: 0.15,
              explain: r`$-74.8$ kJ por mol, la **entalpía de formación** de metano.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Los diamantes no son para siempre",
              prompt: r`La quema de diamante y la quema de grafito dan $\mathrm{CO_2}$, pero liberan calores ligeramente diferentes. Encuentra $\Delta H$ para convertir diamantes en grafito.`,
              widget: hess([{ l: { 'C(diamante)': 1, O2: 1 }, r: { CO2: 1 }, dH: -395.4 }, { l: { 'C(grafito)': 1, O2: 1 }, r: { CO2: 1 }, dH: -393.5 }], { l: { 'C(diamante)': 1 }, r: { 'C(grafito)': 1 } }, [1, -1]),
              explain: r`$-395.4 + 393.5 = -1.9$ kJ: el diamante es ligeramente **menos** estable que el grafito, por lo que, en principio, cada diamante se convierte en grafito. En la práctica, la velocidad a temperatura ambiente es tan pequeña que no se notaría ningún cambio en miles de millones de años: una reacción puede ser cuesta abajo y aun así nunca ponerse en marcha.`,
            },
          ],
          recap: [
            "Las reacciones se suman como ecuaciones; también lo hacen sus valores de ΔH.",
            "Invertir → voltear el letrero; multiplicar → multiplicar ΔH.",
          ],
        },
        {
          id: 'formation',
          title: "Entalpías de formación",
          summary: "Una tabla para cada reacción",
          icon: 'book',
          steps: [
            {
              type: 'explain',
              title: "Medición desde el nivel del mar",
              body: r`La **entalpía de formación estándar**, $\Delta H_f^\circ$, es $\Delta H$ para producir un mol de un compuesto a partir de sus elementos en sus estados estándar (como $\mathrm{O_2(g)}$, C como grafito). Los elementos en sí son el "nivel del mar": su $\Delta H_f^\circ = 0$.

Con una tabla de entalpías de formación, la ley de Hess da cualquier reacción:
$$\Delta H^\circ = \sum \Delta H_f^\circ(\text{productos}) - \sum \Delta H_f^\circ(\text{reactivos})$$`,
              widget: bars([['O₂', 0, 'muted'], ['CH₄', -74.8, 'blue'], ['C₂H₅OH(l)', -277.7, 'blue'], ['H₂O(l)', -285.8, 'blue'], ['CO₂', -393.5, 'blue'], ['Fe₂O₃', -824.2, 'coral'], ['Al₂O₃', -1675.7, 'coral']], { ymin: -1800, ymax: 100, yticks: 400, ylabel: 'ΔHf° (kJ/mol)', height: 300, labelSize: 12 }),
            },
            {
              type: 'mcq',
              title: "¿Por qué cero?",
              prompt: r`¿Por qué $\Delta H_f^\circ$ de $\mathrm{O_2(g)}$ es cero?`,
              choices: [
                { t: "Formar O₂ a partir de O₂ no supone ningún cambio", ok: true },
                { t: "El oxígeno no tiene energía.", why: "El oxígeno tiene mucha energía; el cero es sólo el punto de referencia." },
                { t: "no ha sido medido", why: "Es cero por definición: el elemento en su estado estándar es la línea de partida." },
              ],
              explain: r`"Formar" un elemento a partir de sí mismo no cambia nada. Elegir elementos como cero es como medir alturas desde el nivel del mar: sólo importan las diferencias.`,
            },
            {
              type: 'numeric',
              title: "Quemando etanol",
              widget: bars([['O₂', 0, 'muted'], ['CH₄', -74.8, 'blue'], ['C₂H₅OH(l)', -277.7, 'blue'], ['H₂O(l)', -285.8, 'blue'], ['CO₂', -393.5, 'blue'], ['Fe₂O₃', -824.2, 'coral'], ['Al₂O₃', -1675.7, 'coral']], { ymin: -1800, ymax: 100, yticks: 400, ylabel: 'ΔHf° (kJ/mol)', height: 300, labelSize: 12 }),
              prompt: r`Utiliza la tabla: ¿$\Delta H^\circ$ para $\mathrm{C_2H_5OH(l) + 3O_2 \to 2CO_2 + 3H_2O(l)}$?`,
              unit: 'kJ',
              answer: -1366.7,
              tol: 1,
              wrong: [{ v: -1922.1, why: "Resta los reactivos: el −277,7 del etanol cuenta en tu contra, así que suma 277,7." }, { v: -401.6, why: "Multiplicar por los coeficientes: 2 CO₂ y 3 H₂O." }],
              explain: r`Productos: $2(-393.5) + 3(-285.8) = -1644.4$. Reactivos: $-277.7 + 0$. Diferencia: $-1644.4 - (-277.7) = -1366.7$ kJ por mol de etanol.`,
            },
            {
              type: 'numeric',
              title: "Termita",
              prompt: r`La reacción de termita suelda líneas ferroviarias: $\mathrm{2Al + Fe_2O_3 \to Al_2O_3 + 2Fe}$. ¿Qué es $\Delta H^\circ$?`,
              unit: 'kJ',
              answer: -851.5,
              tol: 1,
              wrong: [{ v: -2499.9, why: "Fe₂O₃ es un reactivo: restar su valor." }],
              explain: r`$-1675.7 - (-824.2) = -851.5$ kJ. El óxido de aluminio es mucho más estable que el óxido de hierro, que el aluminio capta el oxígeno y libera suficiente calor para fundir el hierro, que se derrama a unos 2500 °C.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El óxido más estable.",
              widget: bars([['O₂', 0, 'muted'], ['CH₄', -74.8, 'blue'], ['C₂H₅OH(l)', -277.7, 'blue'], ['H₂O(l)', -285.8, 'blue'], ['CO₂', -393.5, 'blue'], ['Fe₂O₃', -824.2, 'coral'], ['Al₂O₃', -1675.7, 'coral']], { ymin: -1800, ymax: 100, yticks: 400, ylabel: 'ΔHf° (kJ/mol)', height: 300, labelSize: 12 }),
              prompt: "Usando la tabla, ¿qué metal debería ser mejor para separar el oxígeno del otro?",
              choices: [
                { t: "Aluminio: su óxido tiene el ΔHf° más negativo (también por mol de O)", ok: true },
                { t: "Hierro: es el metal más fuerte", why: "La resistencia mecánica no tiene nada que ver con eso. Compara las entalpías de formación." },
              ],
              explain: r`Por átomo de oxígeno, $\mathrm{Al_2O_3}$ es $-1675.7/3 = -559$ kJ y $\mathrm{Fe_2O_3}$ es $-824.2/3 = -275$ kJ. El oxígeno se mueve hacia donde está más retenido. (Estrictamente, es la energía libre la que decide cuál nos encontraremos a continuación, pero aquí domina la entalpía).`,
            },
          ],
          recap: [
            "ΔHf°: un mol de elementos; los elementos son cero.",
            "ΔH° = Σ productos − Σ reactivos (multiplicados por coeficientes).",
          ],
        },
      ],
    },
    {
      title: "¿Irá?",
      summary: "Entropía y energía libre.",
      lessons: [
        {
          id: 'entropy',
          title: "Entropía en química",
          summary: "Contando los caminos",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "No sólo cuesta abajo",
              body: r`Si sólo importara la energía, las reacciones endotérmicas nunca ocurrirían por sí solas. Sin embargo, una compresa fría se disuelve y el hielo se derrite en una habitación cálida. El otro ingrediente es la **entropía**, $S$: aproximadamente, la cantidad de formas en que se pueden organizar las partículas y su energía. Las cosas que se dejan en paz derivan hacia más arreglos.

Reglas generales: los gases tienen mucha más entropía que los líquidos, y los líquidos más que los sólidos; la disolución y la mezcla suelen aumentar la entropía; y una reacción que produce **más moléculas de gas** de las que utiliza gana entropía.`,
              widget: bars([['diamond\nC(s)', 2.4, 'muted'], ["hierro\nFe(s)", 27.3, 'muted'], ['water\nH₂O(l)', 70.0, 'blue'], ['steam\nH₂O(g)', 188.8, 'coral'], ['CO₂(g)', 213.8, 'coral']], { ymax: 250, yticks: 50, ylabel: 'S° (J/(mol·K))', height: 280, labelSize: 12 }),
            },
            { /*chemanim:thermochem.entropy*/
              type: 'explain',
              kicker: "Explora",
              title: "¿Por qué se propagan los gases?",
              body: r`En la mitad izquierda de una caja hay cuarenta moléculas de gas encerradas. Luego se retira el divisor. Nada los empuja hacia la derecha y ninguna energía cambia. Mira cuántos se quedan a la izquierda.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5.8, grid: false, axes: false, height: 290,
                animate: { param: 't', speed: 1, max: 20, loop: false },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [], v = spreadSim(), k = spreadK(p.t);
                  out.push(s('rect', { x: X(v.x0), y: Y(v.y1), width: X(v.x1) - X(v.x0), height: Y(v.y0) - Y(v.y1), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2.5, rx: 4 }));
                  if (p.t < v.OPEN) out.push(s('line', { x1: X(v.xm), x2: X(v.xm), y1: Y(v.y0), y2: Y(v.y1), stroke: 'var(--ink-2)', 'stroke-width': 4 }));
                  else out.push(s('line', { x1: X(v.xm), x2: X(v.xm), y1: Y(v.y0), y2: Y(v.y1), stroke: 'var(--ink-3)', 'stroke-width': 1.2, 'stroke-dasharray': '3 5' }));
                  for (const [x, y] of v.frames[k]) out.push(s('circle', { cx: X(x), cy: Y(y), r: 4.5, fill: x < v.xm ? 'var(--blue)' : 'var(--coral)' }));
                  // molecules on the left against time
                  const gx0 = 7.1, gx1 = 9.8, gy0 = 0.9, gy1 = 4.7;
                  const GX = (t) => gx0 + ((gx1 - gx0) * t) / 20, GY = (n) => gy0 + ((gy1 - gy0) * n) / 40;
                  out.push(s('path', { d: `M${X(gx0)} ${Y(gy1)}V${Y(gy0)}H${X(gx1)}`, fill: 'none', stroke: 'var(--axis)', 'stroke-width': 1.5 }));
                  out.push(s('line', { x1: X(gx0), x2: X(gx1), y1: Y(GY(20)), y2: Y(GY(20)), stroke: 'var(--ink-3)', 'stroke-width': 1.2, 'stroke-dasharray': '4 4' }));
                  for (const [n, txt] of [[40, '40'], [20, '20'], [0, '0']]) out.push(s('text', { x: X(gx0) - 5, y: Y(GY(n)) + 4, 'text-anchor': 'end', class: 'lbl', style: `fill:var(--ink-3);${FS(11)}`, text: txt }));
                  let d = '';
                  for (let j = 0; j <= k; j += 5) d += `${d ? 'L' : 'M'}${X(GX(j * v.DT)).toFixed(1)} ${Y(GY(v.left[j])).toFixed(1)}`;
                  out.push(s('path', { d, fill: 'none', stroke: 'var(--blue)', 'stroke-width': 2.5 }));
                  out.push(s('text', { x: X(gx0), y: Y(gy1) - 9, class: 'lbl', style: `fill:var(--ink-2);${FS(12)}`, text: "a la izquierda" }));
                  out.push(s('text', { x: X(gx1), y: Y(gy0) + 17, 'text-anchor': 'end', class: 'lbl', style: `fill:var(--ink-2);${FS(12)}`, text: "tiempo →" }));
                  return out;
                },
                readout: (p) => {
                  const v = spreadSim(), n = v.left[spreadK(p.t)];
                  return `mitad izquierda: ${n} · mitad derecha: ${40 - n}`;
                },
              },
              after: r`Una vez que desaparece el divisor, es igualmente probable que cada molécula esté en cualquiera de las mitades, y la cuenta se establece alrededor de 20 cada una, parpadeando un poco. ¿Por qué nunca los 40 vuelven a la izquierda? Hay exactamente **una** forma de elegir los 40 para que estén a la izquierda, pero hay aproximadamente $1.4 \times 10^{11}$ formas de dividirlos en 20 y 20. La probabilidad de encontrar los 40 a la izquierda en un momento dado es 1 en $2^{40}$, aproximadamente una en un billón. Con las moléculas $10^{23}$ esto simplemente nunca sucede. La entropía crece porque los estados dispersos superan ampliamente a los ordenados.`,
            },
            {
              type: 'mcq',
              title: "¿Más o menos?",
              prompt: r`¿$\mathrm{N_2(g) + 3H_2(g) \to 2NH_3(g)}$ aumenta o disminuye la entropía?`,
              choices: [
                { t: "Disminución: cuatro moléculas de gas se convierten en dos", ok: true },
                { t: "Aumento: el amoníaco es una molécula más grande", why: "Menos moléculas de gas significa menos formas de organizar las cosas." },
                { t: "Sin cambios: todo sigue siendo un gas", why: "El número de moléculas de gas se reduce a la mitad." },
              ],
              explain: r`Cuatro moles de gas se convierten en dos, por lo que la entropía disminuye. Esto resulta muy importante para el proceso de Haber (ver Equilibrio químico).`,
            },
            {
              type: 'numeric',
              title: "Calcular ΔS°",
              prompt: r`Entropías estándar: $\mathrm{N_2}$ 191,6, $\mathrm{H_2}$ 130,7, $\mathrm{NH_3}$ 192,8 J/(mol·K). ¿Qué es $\Delta S^\circ$ para $\mathrm{N_2 + 3H_2 \to 2NH_3}$?`,
              unit: 'J/K',
              answer: -198.1,
              tol: 0.3,
              wrong: [{ v: -129.5, why: "Multiplica H₂ por 3 y NH₃ por 2." }],
              explain: r`$2(192.8) - [191.6 + 3(130.7)] = 385.6 - 583.7 = -198.1$ J/K. Negativo, como se predice al contar las moléculas de gas.`,
            },
            {
              type: 'order',
              title: "Clasificación por entropía",
              prompt: "Póngalos en orden de entropía por mol, el más bajo primero.",
              items: ["Hielo", "agua liquida", "vapor", "Vapor calentado a 500 °C."],
              explain: r`Sólido <líquido <gas, y un gas más caliente tiene su energía aún distribuida en más formas. Tanto la fusión como la ebullición son grandes ganancias de entropía.`,
            },
            {
              type: 'multi',
              kicker: "Reto",
              title: "La entropía aumenta",
              prompt: "¿En cuál de estos aumenta la entropía de las sustancias químicas?",
              choices: [
                { t: r`$\mathrm{CaCO_3(s) \to CaO(s) + CO_2(g)}$`, ok: true },
                { t: "Azúcar disolviéndose en té", ok: true },
                { t: "Sublimación con hielo seco", ok: true },
                { t: "Congelación de agua", why: "De líquido a sólido: menos arreglos, la entropía cae." },
                { t: r`$\mathrm{2H_2(g) + O_2(g) \to 2H_2O(l)}$`, why: "Tres moléculas de gas se convierten en dos de líquido: una gran gota." },
              ],
              explain: r`Hacer gas a partir de un sólido, disolver y sublimar todo lo extendido. Congelar y condensar gases en líquidos hace lo contrario. (Cuando el agua se congela, la entropía del entorno sigue aumentando debido al calor liberado: en general, la segunda ley nunca se infringe).`,
            },
          ],
          recap: [
            "Entropía: número de arreglos. Gas ≫ líquido > sólido.",
            "Se producen más moléculas de gas → aumenta la entropía.",
          ],
        },
        {
          id: 'gibbs',
          title: "Energía libre de Gibbs",
          summary: "El número decisivo",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Energía versus expansión",
              body: r`Josiah Willard Gibbs combinó los dos en un solo número. Una reacción se produce por sí sola (es **espontánea**) cuando
$$\Delta G = \Delta H - T\Delta S < 0$$
con $T$ en kelvin. Dar calor ayuda ($\Delta H < 0$); ganar entropía ayuda ($\Delta S > 0$), y el término de entropía cuenta más cuanto más calor hace. Cambia las señales y observe dónde la línea cruza hacia el verde.`,
              widget: gibbsPlot({ H0: 100, S0: 200 }),
            },
            {
              type: 'interactive',
              title: "Solo cuando hace calor",
              prompt: r`Configura $\Delta H$ y $\Delta S$ para que la reacción sea espontánea solo **por encima** de 500 K.`,
              widget: gibbsPlot({ H0: -50, S0: -100, goal: (p) => (p.H > 0 && p.S > 0 && Math.abs((1000 * p.H) / p.S - 500) < 1 ? true : p.H > 0 && p.S > 0 ? { ok: false, msg: `Señales correctas, pero el cruce está en ${fix((1000 * p.H) / p.S, 0)} K.` } : { ok: false, msg: "Para ganar sólo a alta temperatura, la reacción debe ser frenada por ΔH y favorecida por ΔS." }), solution: { H: 100, S: 200 } }),
              explain: r`Endotérmico ($\Delta H > 0$) pero creciente de entropía ($\Delta S > 0$), con $T = \Delta H / \Delta S = 500$ K, por ejemplo $\Delta H = +100$ kJ y $\Delta S = +200$ J/K. A baja temperatura gana el coste del calor; a alta temperatura, el término $T\Delta S$ toma el control.`,
            },
            {
              type: 'numeric',
              title: "Donde el hielo se derrite",
              prompt: r`Para derretir hielo, $\Delta H = +6.01$ kJ/mol y $\Delta S = +22.0$ J/(mol·K). ¿A qué temperatura está $\Delta G = 0$?`,
              unit: 'K',
              answer: 273,
              tol: 1,
              wrong: [{ v: 0.273, why: "Primero convierta kJ a J: 6010 ÷ 22,0." }],
              explain: r`$T = \Delta H / \Delta S = 6010 / 22.0 = 273$ K, que es 0 °C. Encima $\Delta G < 0$ y el hielo se derrite; debajo el agua se congela. La ecuación de Gibbs predice el punto de fusión.`,
            },
            {
              type: 'numeric',
              title: "Hacer cal",
              prompt: r`Calentar piedra caliza produce cal viva: $\mathrm{CaCO_3 \to CaO + CO_2}$, con $\Delta H = +178$ kJ y $\Delta S = +161$ J/K. ¿A partir de qué temperatura (en °C) se vuelve espontáneo?`,
              unit: '°C',
              answer: 833,
              tol: 4,
              wrong: [{ v: 1106, why: "Eso está en kelvin; restar 273." }],
              explain: r`$T = 178{,}000 / 161 = 1106$ K $= 833$ °C. Los hornos de cal funcionan a unos 900 °C, justo por encima de esta temperatura, y la gente lleva quemando cal desde hace miles de años.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Nunca por si solo",
              prompt: "¿Qué combinación nunca puede ser espontánea a ninguna temperatura?",
              choices: [
                { t: "ΔH > 0 y ΔS < 0", ok: true },
                { t: "ΔH < 0 y ΔS > 0", why: "Ambos términos ayudan: aquel es espontáneo a cualquier temperatura." },
                { t: "ΔH > 0 y ΔS > 0", why: "Éste va a alta temperatura." },
                { t: "ΔH < 0 y ΔS < 0", why: "Éste va a baja temperatura." },
              ],
              explain: r`Con $\Delta H > 0$ y $\Delta S < 0$, ambos términos en $\Delta H - T\Delta S$ son positivos a cualquier temperatura. Esta reacción sólo se produce si algo más la impulsa, que es el tema de la siguiente lección.`,
            },
          ],
          recap: [
            "ΔG = ΔH − TΔS; espontáneo cuando ΔG < 0.",
            "Temperatura de cruce T = ΔH / ΔS.",
          ],
        },
        {
          id: 'coupling',
          title: "Conducir cuesta arriba",
          summary: "Reacciones acopladas y fundición.",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Combínalo con un ganador",
              body: r`Una reacción con $\Delta G > 0$ no se ejecutará por sí sola, pero se puede **acoplar** a una con un $\Delta G$ negativo grande, de modo que el total sea negativo. Las energías libres se suman, al igual que las entalpías.

Tus células hacen esto constantemente. Unir fosfato a glucosa cuesta $+13.8$ kJ/mol. La división del ATP libera $-30.5$ kJ/mol. Una enzima hace que ambas cosas ocurran juntas, como una sola reacción.`,
            },
            {
              type: 'numeric',
              title: "La ATP paga la factura",
              prompt: r`¿Cuál es $\Delta G$ para la reacción acoplada (glucosa + ATP → glucosa-6-fosfato + ADP)?`,
              unit: 'kJ/mol',
              answer: -16.7,
              tol: 0.05,
              explain: r`$13.8 + (-30.5) = -16.7$ kJ/mol: negativo, así es el par. El ATP es la moneda universal de la célula para compensar reacciones cuesta arriba.`,
            },
            {
              type: 'explain',
              title: "Sacar metales de las rocas",
              body: r`La mayoría de los metales se encuentran como óxidos. El carbono puede eliminar el oxígeno, pero sólo cuando la reacción acoplada tiene $\Delta G < 0$. Un **diagrama de Ellingham** representa $\Delta G$ (por mol de $\mathrm{O_2}$) frente a la temperatura de cada óxido; El carbono gana dondequiera que se encuentre su línea **debajo** de la del metal.

La línea del carbono tiene una pendiente **hacia abajo** porque $\mathrm{2C + O_2 \to 2CO}$ produce más gas (la entropía aumenta), mientras que los óxidos metálicos tienen una pendiente ascendente (el gas se agota).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2000, ymin: -1200, ymax: 0, height: 360, grid: false, padL: 64,
                axes: { xticks: 500, yticks: 200, xlabel: "temperatura (k)", ylabel: "ΔG (kJ por mol de O₂)", yAt: -1200, xAt: 0 },
                curves: [{ f: (T) => gE('co', T), color: 'ink', width: 4 }, { f: (T) => gE('fe', T), color: 'coral' }, { f: (T) => gE('zno', T), color: 'teal' }, { f: (T) => gE('al', T), color: 'violet' }],
                extra: ({ plot, s }) => [['co', 1700], ['fe', 1650], ['zno', 400], ['al', 300]].map(([k, T]) => s('text', { x: plot.X(T), y: plot.Y(gE(k, T)) - 10, 'text-anchor': 'middle', class: 'lbl halo-text', style: `fill:var(--${k === 'co' ? 'ink' : ELL[k].color});${FS(13)}`, text: ELL[k].name })),
              },
              after: r`La línea del aluminio está muy por debajo de la del carbono a cualquier temperatura que pueda alcanzar un horno, razón por la cual el aluminio se fabrica mediante electrólisis (consulte Electroquímica y baterías).`,
            },
            {
              type: 'interactive',
              title: "Fundición de zinc",
              prompt: r`Deslice la temperatura del horno al punto más bajo donde el carbono pueda reducir el óxido de zinc.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2000, ymin: -800, ymax: 0, height: 340, grid: false, padL: 64,
                axes: { xticks: 500, yticks: 200, xlabel: "temperatura (k)", ylabel: "ΔG (kJ por mol de O₂)", yAt: -800, xAt: 0 },
                params: { T: { min: 300, max: 2000, step: 5, value: 600, label: "horno", format: (v) => `${v} K` } },
                curves: [{ f: (T) => gE('co', T), color: 'ink', width: 4 }, { f: (T) => gE('zno', T), color: 'teal' }, { param: { x: (t, p) => p.T, y: (t) => t, t0: -800, t1: 0 }, color: 'muted', dash: true }],
                readout: (p) => { const d = gE('co', p.T) - gE('zno', p.T); return `ΔG para 2ZnO + 2C → 2Zn + 2CO: **${d > 0 ? '+' : ''}${fix(d, 0)} kJ** · ${d < 0 ? "el carbono gana" : "ninguna reacción"}`; },
                goal: (p) => { const d = gE('co', p.T) - gE('zno', p.T); return d < 0 && gE('co', p.T - 5) - gE('zno', p.T - 5) >= 0 ? true : { ok: false, msg: d >= 0 ? "La línea del carbono todavía está por encima de la del zinc: más caliente." : "Eso funciona, pero no es la temperatura más baja la que funciona." }; },
                solution: { T: 1265 },
              },
              explain: r`Las líneas se cruzan cerca de 1264 K (aproximadamente 990 °C). Por encima de eso, $\mathrm{2ZnO + 2C \to 2Zn + 2CO}$ tiene $\Delta G < 0$. Esta sencilla imagen ignora la ebullición del zinc a 907 °C, lo que cambia un poco la pendiente, pero las fundiciones de zinc reales funcionan a aproximadamente 1000 °C y más.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Edad de hierro",
              prompt: r`Para óxido de hierro, $\Delta G = -549.5 + 0.1833\,T$ kJ por mol $\mathrm{O_2}$; para carbono, $\Delta G = -221.0 - 0.1788\,T$. ¿A qué temperatura (en K) se cruzan las líneas?`,
              unit: 'K',
              answer: 907,
              tol: 3,
              explain: r`Póngalos iguales: $-549.5 + 0.1833T = -221.0 - 0.1788T$, por lo que $0.3621T = 328.5$ y $T \approx 907$ K (634 °C). Los fuegos de carbón alcanzan esa facilidad, lo que explica en parte por qué la gente fundía hierro hace 3.000 años, mucho antes que el aluminio.`,
            },
          ],
          recap: [
            "Las energías libres añaden: una gran reacción cuesta abajo puede impulsar una cuesta arriba.",
            "La hidrólisis de ATP impulsa reacciones cuesta arriba en las células.",
            "El carbono reduce un óxido donde su línea Ellingham se encuentra debajo de la del metal.",
          ],
        },
      ],
    },
  ],
};
