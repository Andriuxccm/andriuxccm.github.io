import { fix } from '../lib/svg.js';
import * as Dw from '../lib/draw.js';

const r = String.raw;
const FS = (px) => `font-size:max(calc(${px}px * var(--fs, 1)), var(--fmin, 0px))`;
const R_GAS = 8.314; // J/(mol·K)
const gcd = (a, b) => (b ? gcd(b, a % b) : a);

// ---------- balancing equations ----------
const EL = { H: 'fl-muted', C: 'fl-ink', O: 'fl-coral', N: 'fl-blue' };
const SUB = (t) => t.replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[d]);
// species: [formula, {element: count}]; eq: { left: [...], right: [...] }
function balanceWidget(eq, sol, { hint } = {}) {
  const all = [...eq.left, ...eq.right];
  const els = [...new Set(all.flatMap(([, a]) => Object.keys(a)))];
  const params = {};
  all.forEach(([f], i) => { params['c' + i] = { min: 1, max: 8, step: 1, value: 1, label: SUB(f), color: i < eq.left.length ? 'blue' : 'coral' }; });
  const count = (p, side, el) => (side === 'L' ? eq.left : eq.right).reduce((t, [, a], i) => t + (a[el] || 0) * p['c' + (side === 'L' ? i : i + eq.left.length)], 0);
  const text = (p) => {
    const part = (list, off) => list.map(([f], i) => `${p['c' + (i + off)] === 1 ? '' : p['c' + (i + off)] + ' '}${SUB(f)}`).join(' + ');
    return `${part(eq.left, 0)}  →  ${part(eq.right, eq.left.length)}`;
  };
  const rows = els.length;
  return {
    kind: 'graph', xmin: 0, xmax: 30, ymin: 0, ymax: 2.6 + rows * 2.2, grid: false, axes: false, height: 120 + rows * 70,
    params,
    extra: ({ plot, p, s }) => {
      const out = [s('text', { x: plot.X(15), y: plot.Y(1.2 + rows * 2.2) + 8, 'text-anchor': 'middle', class: 'lbl', style: FS(24), text: text(p) })];
      els.forEach((el, k) => {
        const y = 0.4 + (rows - 1 - k) * 2.2;
        const L = count(p, 'L', el), Rr = count(p, 'R', el), ok = L === Rr;
        const dots = (n, x0) => Array.from({ length: n }, (_, i) => s('circle', { cx: plot.X(x0 + (i % 12) * 1.02), cy: plot.Y(y + 1.35 - Math.floor(i / 12) * 0.9), r: 7, class: EL[el], stroke: 'var(--card)', 'stroke-width': 1.5 }));
        out.push(s('text', { x: plot.X(0.3), y: plot.Y(y + 0.9) + 6, class: 'lbl', style: FS(17), text: el }));
        out.push(...dots(Math.min(L, 24), 2), ...dots(Math.min(Rr, 24), 16.5));
        out.push(s('text', { x: plot.X(14.9), y: plot.Y(y + 0.9) + 6, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(${ok ? '--success' : '--error'});${FS(17)}`, text: ok ? '=' : '≠' }));
      });
      return out;
    },
    readout: (p) => {
      const tally = els.map((el) => `${el}: ${count(p, 'L', el)} | ${count(p, 'R', el)}`).join(' · ');
      const bad = els.filter((el) => count(p, 'L', el) !== count(p, 'R', el));
      return `${tally} · ${bad.length ? `desequilibrado: ${bad.join(', ')}` : "cada elemento se equilibra ✓"}`;
    },
    goal: (p) => {
      if (els.some((el) => count(p, 'L', el) !== count(p, 'R', el))) return { ok: false, msg: hint || "Algún elemento todavía tiene diferente número de átomos en los dos lados." };
      const g = all.reduce((acc, _, i) => gcd(acc, p['c' + i]), 0);
      return g === 1 ? true : { ok: false, msg: "Se equilibra, pero cada número comparte un factor común. Utilice los números enteros más pequeños." };
    },
    solution: Object.fromEntries(sol.map((v, i) => ['c' + i, v])),
  };
}
const WATER = { left: [['H2', { H: 2 }], ['O2', { O: 2 }]], right: [['H2O', { H: 2, O: 1 }]] };
const METHANE = { left: [['CH4', { C: 1, H: 4 }], ['O2', { O: 2 }]], right: [['CO2', { C: 1, O: 2 }], ['H2O', { H: 2, O: 1 }]] };
const PROPANE = { left: [['C3H8', { C: 3, H: 8 }], ['O2', { O: 2 }]], right: [['CO2', { C: 1, O: 2 }], ['H2O', { H: 2, O: 1 }]] };

// ---------- bars for amounts ----------
function bars({ plot, s }, items, max) {
  // items: [label, value, color]
  const n = items.length, w = 10 / n;
  return items.flatMap(([lab, v, col], i) => {
    const x = i * w + w * 0.2, bw = w * 0.6, ht = Math.max(0, v);
    return [
      s('rect', { x: plot.X(x), y: plot.Y(ht), width: plot.X(x + bw) - plot.X(x), height: Math.max(0, plot.Y(0) - plot.Y(ht)), rx: 4, class: `fl-${col}` }),
      s('text', { x: plot.X(x + bw / 2), y: plot.Y(ht) - 8, 'text-anchor': 'middle', class: 'lbl halo-text', style: FS(15), text: fix(v, 1) }),
      s('text', { x: plot.X(x + bw / 2), y: plot.Y(0) + 20, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-2);${FS(14)}`, text: lab }),
    ];
  });
}

// ---------- energy distributions ----------
function erfc(x) {
  const t = 1 / (1 + 0.3275911 * x);
  return t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp(-x * x);
}
// fraction of molecules (3D Maxwell–Boltzmann) with energy above Ea (kJ/mol) at T
const above = (Ea, T) => { const x = (Ea * 1000) / (R_GAS * T); return erfc(Math.sqrt(x)) + 2 * Math.sqrt(x / Math.PI) * Math.exp(-x); };
const mb = (E, T) => { const kT = (R_GAS * T) / 1000; return (2 / Math.sqrt(Math.PI)) * Math.sqrt(E) * kT ** -1.5 * Math.exp(-E / kT); };
const arr = (Ea, T1, T2) => Math.exp(((Ea * 1000) / R_GAS) * (1 / T1 - 1 / T2));

// energy profile: reactants at 0, products at dH, hump of height Ea above reactants
function profile(x, Ea, dH) {
  const base = dH / (1 + Math.exp(-(x - 5) * 1.6));
  return base + (Ea - dH / 2) * Math.exp(-((x - 5) ** 2) / 1.6);
}

// ---------- titration: 25 mL of 0.1 M HCl, base of concentration cb added ----------
function titrationPH(V, cb = 0.1) {
  const na = 0.1 * 0.025, nb = (cb * V) / 1000, Vt = (25 + V) / 1000;
  const d = (na - nb) / Vt, Kw = 1e-14;
  const H = (d + Math.sqrt(d * d + 4 * Kw)) / 2;
  return -Math.log10(H);
}

// ---------- equilibrium A ⇌ B ----------
// starting from all A (amount 1); extra A added at time t0
function eqAB(t, kf, kb, add = 0, t0 = 20) {
  const k = kf + kb, Aeq = kb / k;
  const A1 = (tt) => Aeq + (1 - Aeq) * Math.exp(-k * tt);
  if (!add || t < t0) { const a = A1(t); return [a, 1 - a]; }
  const a0 = A1(t0) + add, tot = 1 + add, Aeq2 = tot * Aeq;
  const a = Aeq2 + (a0 - Aeq2) * Math.exp(-k * (t - t0));
  return [a, tot - a];
}

// 120 molecules flipping between A and B: each A turns into B with rate 0.2 per second, each B back with rate 0.1
const EQUIL = (() => {
  let a = 31337;
  const rnd = () => (a = (a * 16807) % 2147483647) / 2147483647, N = 120, steps = 300, dt = 0.1;
  let st = new Array(N).fill(0), pos = Array.from({ length: N }, () => [rnd(), rnd()]);
  const frames = [];
  for (let k = 0; k <= steps; k++) {
    frames.push({ st: st.slice(), pos: pos.map((q) => q.slice()), nB: st.reduce((x, y) => x + y, 0) });
    const prev = st.slice();
    st = st.map((v) => (v === 0 ? (rnd() < 0.2 * dt ? 1 : 0) : rnd() < 0.1 * dt ? 0 : 1));
    frames[k].flip = st.map((v, i) => v !== prev[i]);
    pos = pos.map(([x, y]) => [Math.min(0.98, Math.max(0.02, x + 0.04 * (rnd() - 0.5))), Math.min(0.98, Math.max(0.02, y + 0.04 * (rnd() - 0.5)))]);
  }
  return frames;
})();

export default {
  id: 'reactions',
  subject: 'physics',
  title: "Reacciones químicas",
  level: "Intermedio",
  cover: 'reactions',
  tagline: "Equilibrio de ecuaciones, moles, velocidades de reacción, catalizadores, equilibrio y pH.",
  description: r`En una reacción química los átomos se intercambian con socios, pero ninguno se forma ni se pierde. Equilibre ecuaciones contando átomos, pese moléculas por mol, encuentre qué ingrediente se agota primero, observe cómo las moléculas chocan en una caja para ver por qué el calor y los catalizadores aceleran las reacciones y explore reacciones que se desarrollan en ambos sentidos, terminando con la escala logarítmica de pH y una titulación.`,
  prereq: "Razones y porcentajes, y Calor y termodinámica",
  chapters: [
    {
      title: "Contando átomos",
      summary: "Ecuaciones, moles y recetas.",
      lessons: [
        {
          id: 'balancing',
          title: "Equilibrio de ecuaciones",
          summary: "Ningún átomo creado o destruido",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Los átomos cambian de pareja.",
              body: r`Cuando el hidrógeno se quema, las moléculas de hidrógeno ($\mathrm{H_2}$) y las moléculas de oxígeno ($\mathrm{O_2}$) se convierten en agua ($\mathrm{H_2O}$). Una **ecuación química** registra esto:
$$\mathrm{H_2 + O_2 \to H_2O} \quad \text{(todavía sin ajustar)}$$
En una reacción, los átomos se reorganizan pero nunca se crean ni se destruyen. En la década de 1780, Antoine Lavoisier demostró, pesando cuidadosamente, que la masa total no cambia. Entonces, ambos lados deben contener los **mismos átomos**, y balanceamos una ecuación eligiendo cuántas moléculas de cada molécula participan: los números al frente, llamados **coeficientes**.`,
            },
            {
              type: 'interactive',
              title: "Hacer agua",
              prompt: r`Elige los coeficientes para que cada tipo de átomo se equilibre. Cada punto es un átomo: {coral:oxígeno} e hidrógeno gris.`,
              widget: balanceWidget(WATER, [2, 1, 2], { hint: "Cuenta primero los átomos de oxígeno: el O₂ trae dos, pero cada molécula de agua toma solo uno." }),
              explain: r`$\mathrm{2H_2 + O_2 \to 2H_2O}$. Un $\mathrm{O_2}$ tiene dos átomos de oxígeno, suficientes para **dos** moléculas de agua, que necesitan cuatro átomos de hidrógeno: dos moléculas de $\mathrm{H_2}$. Arregle un elemento a la vez y luego vuelva a verificar los demás.`,
            },
            {
              type: 'mcq',
              title: "Un atajo tentador",
              prompt: r`¿Por qué no podemos equilibrar la ecuación simplemente escribiendo $\mathrm{H_2 + O_2 \to H_2O_2}$?`,
              choices: [
                { t: r`$\mathrm{H_2O_2}$ es una sustancia diferente (peróxido de hidrógeno), no agua`, ok: true },
                { t: "No equilibra el hidrógeno.", why: "Sí equilibra: 2 H y 2 O en cada lado. El problema es lo que significa la fórmula." },
                { t: "Los subíndices solo pueden ser 1 o 2.", why: r`Muchas moléculas tienen subíndices más grandes, como $\mathrm{C_6H_{12}O_6}$ (glucosa).` },
              ],
              explain: r`Los números pequeños (subscripts) dicen lo que una molécula **is**; cambiarlas cambia la sustancia. $\mathrm{H_2O_2}$ es una lejía, muy diferente al agua. Para equilibrar, sólo puede cambiar los coeficientes: cómo **muchos** de cada molécula.`,
            },
            {
              type: 'interactive',
              title: "Quemando metano",
              prompt: r`El gas natural es principalmente metano, $\mathrm{CH_4}$. Equilibre su combustión en oxígeno: el carbono se muestra en puntos oscuros.`,
              widget: balanceWidget(METHANE, [1, 2, 1, 2], { hint: "Primero el carbono, luego el hidrógeno y por último el oxígeno (aparece en dos productos)." }),
              explain: r`$\mathrm{CH_4 + 2O_2 \to CO_2 + 2H_2O}$. Un carbono va a un $\mathrm{CO_2}$; cuatro hidrógenos forman dos aguas. Luego cuenta el oxígeno de la derecha: átomos $2 + 2 = 4$, que son dos moléculas $\mathrm{O_2}$. Dejar para el final el elemento que aparece en varios lugares ahorra muchos idas y venidas.`,
            },
            {
              type: 'numeric',
              title: "Cuenta el oxigeno",
              prompt: r`¿Cuántos átomos de oxígeno hay en $\mathrm{2CO_2 + 3H_2O}$?`,
              unit: "átomos",
              answer: 7,
              wrong: [{ v: 5, why: r`El coeficiente multiplica toda la molécula: $2 \times 2 = 4$ oxígeno en el $\mathrm{CO_2}$ y $3 \times 1 = 3$ en el agua.` }, { v: 3, why: "No olvide el oxígeno en el dióxido de carbono." }],
              explain: r`$2\,\mathrm{CO_2}$ contiene átomos de oxígeno $2 \times 2 = 4$ y $3\,\mathrm{H_2O}$ contiene $3 \times 1 = 3$: siete en total. Un coeficiente multiplica cada átomo de la molécula que le sigue.`,
            },
            {
              type: 'numeric',
              title: "La masa se conserva",
              prompt: r`16 g de metano se queman completamente en 64 g de oxígeno, produciendo 44 g de dióxido de carbono y algo de agua. ¿Cuánta agua?`,
              unit: 'g',
              answer: 36,
              wrong: [{ v: 80, why: "Esa es la masa total de reactivos. Una parte pasó al dióxido de carbono." }, { v: 20, why: r`Resta del total: $(16 + 64) - 44$.` }],
              explain: r`La masa total permanece igual: $16 + 64 = 80$ g de reactivos, por lo tanto $80 - 44 = 36$ g de agua. (Es difícil de ver en la vida cotidiana porque los gases se escapan: la combustión parece destruir la materia, pero los productos simplemente se alejan flotando).`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Propano",
              prompt: r`Las estufas de camping queman propano, $\mathrm{C_3H_8}$. Equilibre su combustión en oxígeno.`,
              widget: balanceWidget(PROPANE, [1, 5, 3, 4], { hint: "Tres carbonos necesitan tres CO₂; ocho hidrógenos necesitan cuatro H₂O. Luego cuenta el oxígeno." }),
              explain: r`$$\mathrm{C_3H_8 + 5O_2 \to 3CO_2 + 4H_2O}$$
A la derecha hay átomos de oxígeno $3 \times 2 + 4 \times 1 = 10$, que son cinco moléculas $\mathrm{O_2}$. Para quemar una molécula de propano se necesitan cinco moléculas de oxígeno, razón por la cual las estufas necesitan mucho aire.`,
            },
          ],
          recap: [
            "Las reacciones reorganizan los átomos: cada elemento debe equilibrarse.",
            "Cambia los coeficientes (cuántos), nunca los subíndices (qué).",
            "La masa total se conserva.",
          ],
        },
        {
          id: 'moles',
          title: "El mol y la masa molar",
          summary: "Contar pesando",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Contar partículas mediante la masa",
              body: r`Los átomos son demasiado pequeños para contarlos uno por uno, por lo que los químicos los cuentan **pesándolos**, de la misma manera que un banco cuenta monedas pesando bolsas con ellas.

La unidad de conteo es el **mol**: partículas $6.022 \times 10^{23}$ (**número de Avogadro**). Se elige de manera que un mol de átomos pese, en gramos, el mismo número que la masa relativa del átomo:
- hidrógeno H: 1, carbono C: 12, nitrógeno N: 14, oxígeno O: 16 (al número entero más cercano).

Entonces, 12 g de carbono contienen un mol de átomos y un mol de agua, $\mathrm{H_2O}$, pesa $1 + 1 + 16 = 18$ g. Esa es la **masa molar**: 18 g/mol.`,
            },
            {
              type: 'numeric',
              title: "Masa molar",
              prompt: r`¿Cuál es la masa molar del dióxido de carbono, $\mathrm{CO_2}$?`,
              unit: 'g/mol',
              answer: 44,
              wrong: [{ v: 28, why: "Eso cuenta sólo un oxígeno. El CO₂ tiene dos: 12 + 16 + 16." }, { v: 30, why: "El carbono es 12 y cada oxígeno 16: 12 + 2 × 16." }],
              explain: r`$12 + 2 \times 16 = 44$ g/mol. Entonces, 44 g de dióxido de carbono contienen moléculas $6.022 \times 10^{23}$.`,
            },
            {
              type: 'interactive',
              title: "Números iguales",
              prompt: r`Un matraz contiene 64 g de oxígeno gaseoso, $\mathrm{O_2}$ (masa molar 32 g/mol). Pese la cantidad de agua que contiene **la misma cantidad de moléculas**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 4.6, grid: false, axes: false, height: 260,
                params: { g: { min: 0, max: 72, step: 2, value: 10, label: "agua", color: 'blue', format: (v) => `${v} g` } },
                extra: (ctx) => bars(ctx, [['O₂ (moles)', 2, 'coral'], ['H₂O (moles)', ctx.p.g / 18, 'blue']], 3),
                readout: (p) => `oxígeno: 64 g ÷ 32 = **2,0 mol** · agua: ${p.g} g ÷ 18 = **${fix(p.g / 18, 1)} mol**`,
                goal: (p) => p.g === 36,
                solution: { g: 36 },
                hint: "Primero encuentra cuántos moles de oxígeno hay. Cada mol de agua pesa 18 g.",
              },
              explain: r`64 g de $\mathrm{O_2}$ son $64 \div 32 = 2$ mol. Dos moles de agua pesan $2 \times 18 = 36$ g. Moles iguales significan números iguales de moléculas, aunque las masas difieran: cada molécula de agua es más ligera que una molécula de oxígeno.`,
            },
            {
              type: 'numeric',
              title: "¿Cuántos moles?",
              prompt: r`¿Cuántos moles de agua hay en 90 g de agua?`,
              unit: 'mol',
              answer: 5,
              wrong: [{ v: 1620, why: "Divide la masa por la masa molar, no multipliques." }, { v: 0.2, why: r`Ese es $18 \div 90$. Moles $=$ masa $\div$ masa molar $= 90 \div 18$.` }],
              explain: r`$90 \div 18 = 5$ moles. La regla es $\text{moles} = \dfrac{\text{masa}}{\text{masa molar}}$.`,
            },
            {
              type: 'mcq',
              title: "Moléculas ligeras",
              prompt: r`¿Qué contiene más moléculas: 1 g de gas hidrógeno ($\mathrm{H_2}$, 2 g/mol) o 1 g de oxígeno gaseoso ($\mathrm{O_2}$, 32 g/mol)?`,
              choices: [
                { t: "El hidrógeno, por un factor de 16", ok: true },
                { t: "Contienen el mismo numero", why: "Masas iguales no son números iguales: cada molécula de hidrógeno es mucho más ligera." },
                { t: "El oxígeno, por un factor de 16.", why: "Moléculas más pesadas significan menos en la misma masa." },
              ],
              explain: r`1 g de $\mathrm{H_2}$ es $\frac12$ mol; 1 g de $\mathrm{O_2}$ es $\frac{1}{32}$ mol. Desde $\frac{1}{2} \div \frac{1}{32} = 16$, el hidrógeno tiene 16 veces más moléculas.`,
            },
            {
              type: 'numeric',
              title: "Un gramo de agua",
              prompt: r`¿Aproximadamente cuántas moléculas hay en **1 g** de agua? (Responda como 3.3e22, que significa $3.3 \times 10^{22}$).`,
              answer: 6.022e23 / 18,
              relTol: 0.02,
              wrong: [{ v: 6.022e23, tol: 1.5e22, why: "Es un mole entero que pesa 18 g. Un gramo es un dieciocho de eso." }, { v: 1.08e25, tol: 3e23, why: "Divide por 18, no multipliques." }],
              explain: r`Moléculas $\frac{1}{18}$ mol $\times 6.022 \times 10^{23} \approx 3.3 \times 10^{22}$: treinta mil billones de billones, en una sola gota de agua.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Átomos en un diamante",
              prompt: r`Un diamante de un quilate pesa 0,2 gy es carbono puro (12 g/mol). ¿Aproximadamente cuántos átomos de carbono contiene? (Responda como 1e22.)`,
              answer: (0.2 / 12) * 6.022e23,
              relTol: 0.02,
              wrong: [{ v: 0.2 / 12, tol: 0.0005, why: "Esa es la cantidad de moles. Multiplica por el número de Avogadro." }, { v: 0.2 * 6.022e23, tol: 3e21, why: "Primero divide la masa por 12 g/mol para obtener moles." }],
              explain: r`$0.2 \div 12 \approx 0.0167$ mol y átomos $0.0167 \times 6.022 \times 10^{23} \approx 1.0 \times 10^{22}$. Diez mil billones de billones de átomos, cada uno de los cuales comparte electrones con cuatro vecinos en una rígida red tridimensional.`,
            },
          ],
          recap: [
            "Un mol son 6.022 × 10²³ partículas.",
            "Masa molar en g/mol = suma de las masas relativas de los átomos (H 1, C 12, O 16).",
            "moles = masa ÷ masa molar; moles iguales significan números iguales.",
          ],
        },
        {
          id: 'recipes',
          title: "Recetas y sobras",
          summary: "Reactivos limitantes",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Una ecuación es una receta.",
              body: r`Una ecuación balanceada es una receta en **moles**:
$$\mathrm{2H_2 + O_2 \to 2H_2O}$$
dice "2 moles de hidrógeno más 1 mol de oxígeno forman 2 moles de agua". La relación es $2 : 1 : 2$, sean cuales sean las cantidades: 10 moles de $\mathrm{H_2}$ necesitan 5 moles de $\mathrm{O_2}$ y producen 10 moles de agua.

Funciona igual que una receta de sándwich: 2 rebanadas de pan + 1 rebanada de queso → 1 sándwich. Con 10 rebanadas de pan y 3 de queso, haces solo 3 sándwiches: el queso **se acaba primero** y limita la cantidad que puedes hacer.`,
            },
            {
              type: 'interactive',
              title: "No sobra nada",
              prompt: r`Un tanque contiene 3 moles de oxígeno. ¿Cuánto hidrógeno se debe agregar para que **ambos** se agoten por completo?`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 9, grid: false, axes: false, height: 280,
                params: { h: { min: 0, max: 10, step: 0.5, value: 2, label: 'H₂', color: 'blue', format: (v) => `${fix(v, 1)} mol` } },
                extra: (ctx) => {
                  const o = 3, ext = Math.min(ctx.p.h / 2, o);
                  return bars(ctx, [["H₂ restante", ctx.p.h - 2 * ext, 'blue'], ["O₂ restante", o - ext, 'coral'], ["H₂O hecho", 2 * ext, 'teal']], 9);
                },
                readout: (p) => { const ext = Math.min(p.h / 2, 3); return `agua producida: **${fix(2 * ext, 1)} mol** · sobrante: ${fix(p.h - 2 * ext, 1)} mol H₂, ${fix(3 - ext, 1)} mol O₂`; },
                goal: (p) => p.h === 6,
                solution: { h: 6 },
                hint: "La receta utiliza hidrógeno y oxígeno en una proporción de 2:1.",
              },
              explain: r`3 moles de $\mathrm{O_2}$ necesitan $2 \times 3 = 6$ moles de $\mathrm{H_2}$ y se obtienen 6 moles de agua (108 g). Menos hidrógeno deja oxígeno; más sale hidrógeno.`,
            },
            {
              type: 'numeric',
              title: "Gramos de agua",
              prompt: r`4 g de hidrógeno ($\mathrm{H_2}$, 2 g/mol) arden en abundante oxígeno. ¿Cuántos gramos de agua se forman?`,
              unit: 'g',
              answer: 36,
              wrong: [{ v: 4, why: "El agua también contiene el oxígeno que se combina con el hidrógeno." }, { v: 18, why: r`4 g de $\mathrm{H_2}$ son 2 moles, lo que da 2 moles de agua: $2 \times 18$ g.` }, { v: 72, why: r`La receta da un $\mathrm{H_2O}$ por $\mathrm{H_2}$, no dos.` }],
              explain: r`Convierta gramos a moles, use la receta, vuelva a convertir: $4 \div 2 = 2$ mol $\mathrm{H_2}$ → 2 mol $\mathrm{H_2O}$ → $2 \times 18 = 36$ g. Haz siempre el paso de la receta en moles, nunca en gramos.`,
            },
            {
              type: 'numeric',
              title: "¿Cuál se acaba?",
              prompt: r`Reaccionan 5 moles de $\mathrm{H_2}$ y 3 moles de $\mathrm{O_2}$. ¿Cuántos moles de agua se forman?`,
              unit: 'mol',
              answer: 5,
              wrong: [{ v: 6, why: r`3 moles de $\mathrm{O_2}$ necesitarían 6 moles de $\mathrm{H_2}$, pero solo quedan 5. El hidrógeno se acaba primero.` }, { v: 8, why: "Los reactivos se combinan en una proporción fija; no puedes simplemente sumar las cantidades." }, { v: 3, why: r`El oxígeno no es el límite aquí: 5 moles de $\mathrm{H_2}$ utilizan solo 2,5 moles de $\mathrm{O_2}$.` }],
              explain: r`5 moles de $\mathrm{H_2}$ necesitan sólo 2,5 moles de $\mathrm{O_2}$, que tenemos. Entonces, el hidrógeno es el **reactivo limitante**: produce 5 moles de agua y sobran 0,5 moles de oxígeno.`,
            },
            {
              type: 'mcq',
              title: "Los abuelos pueden engañarte",
              prompt: r`Se generan 10 g de hidrógeno y 10 g de oxígeno. ¿Cuál se acaba primero?`,
              choices: [
                { t: "el oxigeno", ok: true },
                { t: "el hidrogeno", why: r`10 g de $\mathrm{H_2}$ son 5 moles, una cantidad enorme; 10 g de $\mathrm{O_2}$ son sólo 0,31 moles.` },
                { t: "Ninguno de los dos: masas iguales se consumen juntas", why: "La receta está en moles, y masas iguales de estos dos gases son números de moléculas muy diferentes." },
              ],
              explain: r`$10 \div 32 \approx 0.31$ mol de $\mathrm{O_2}$ puede consumir solo $0.63$ mol de $\mathrm{H_2}$, dejando la mayor parte de los 5 moles de hidrógeno sin reaccionar. Comparar masas directamente es el error clásico: convertir siempre primero a moles.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Rendimiento porcentual",
              prompt: r`Calentar piedra caliza, $\mathrm{CaCO_3 \to CaO + CO_2}$ (masas molares 100 y 56 g/mol), debería convertir 50 g de piedra caliza en 28 g de cal viva, $\mathrm{CaO}$. Un horno produce 25,2 g. ¿Qué porcentaje del monto esperado es ese?`,
              unit: '%',
              answer: 90,
              wrong: [{ v: 50.4, tol: 0.1, why: "Compárese con los 28 g esperados de cal viva, no con los 50 g de piedra caliza." }, { v: 10, why: "Así de corto se quedó. El rendimiento es la fracción obtenida." }],
              explain: r`50 g son 0,5 moles de $\mathrm{CaCO_3}$, lo que debería dar 0,5 moles de $\mathrm{CaO}$: $0.5 \times 56 = 28$ g. El **rendimiento porcentual** es $\frac{25.2}{28} = 90\%$. Las reacciones reales se quedan cortas debido a reacciones incompletas, reacciones secundarias y pérdidas en la recogida del producto.`,
            },
          ],
          recap: [
            "Las ecuaciones balanceadas son recetas en moles.",
            "Convierta gramos → moles, aplique la proporción y vuelva a convertir.",
            "El reactivo limitante se agota primero y fija la cantidad de producto que se forma.",
          ],
        },
      ],
    },
    {
      title: "¿Qué tan rápido?",
      summary: "Colisiones, temperatura y catalizadores.",
      lessons: [
        {
          id: 'rates',
          title: "Tasas de reacción",
          summary: "Las colisiones generan reacciones.",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Moléculas en una caja",
              body: r`Las moléculas de {blue:A} y {coral:B} corren alrededor de una caja. Cuando un A golpea a un B con suficiente fuerza, reaccionan: $\mathrm{A + B \to C + D}$ (violeta y verde azulado). La gráfica muestra cuántos A quedan. Cambia la **concentración**: cuántos pares comparten la caja.`,
              widget: { kind: 'reactor', params: { n: { min: 8, max: 40, step: 4, value: 24, label: "pares", color: 'blue' } } },
              after: r`Cada vez que cambia una configuración, la última ejecución permanece en el gráfico como una línea discontinua para comparar. Las moléculas más pobladas chocan con más frecuencia, por lo que la reacción comienza más rápido. A medida que se agotan los reactivos, las colisiones entre A y B se vuelven más raras y la reacción se ralentiza: la curva se aplana.`,
            },
            {
              type: 'mcq',
              title: "Por qué ayuda el hacinamiento",
              prompt: "¿Por qué una solución más concentrada suele reaccionar más rápido?",
              choices: [
                { t: "Las moléculas reactivas chocan entre sí con mayor frecuencia.", ok: true },
                { t: "Cada molécula se mueve más rápido.", why: "La velocidad depende de la temperatura, no de la concentración." },
                { t: "Cada colisión es más enérgica", why: "Las energías de colisión también dependen de la temperatura. La concentración cambia la frecuencia con la que se encuentran las moléculas." },
              ],
              explain: r`Duplicar la concentración de A duplica el número de moléculas de A con las que puede chocar una molécula de B por segundo, por lo que la velocidad aproximadamente se duplica. Esta **teoría de la colisión** explica por qué los polvos se queman más rápido que los grumos (a mayor superficie, más colisiones) y por qué ayuda la agitación.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Tasas y vidas medias",
              body: r`La **velocidad** de una reacción es la rapidez con la que cambia la concentración. Para muchas reacciones en las que una sustancia se descompone, la velocidad es proporcional a la cantidad que queda, lo que da como resultado una decadencia exponencial:
$$[A] = [A]_0\, e^{-kt}$$
donde $k$ es la **constante de velocidad**. Cambia $k$ y observe los marcadores de vida media.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 60, ymin: 0, ymax: 1.05, grid: false, height: 300, axes: { xlabel: "tiempo(s)", ylabel: '[A] / [A]₀', xticks: 10, yticks: 0.25 },
                params: { k: { min: 0.02, max: 0.3, step: 0.01, value: 0.07, label: '$k$', color: 'coral', format: (v) => `${fix(v, 2)} s⁻¹` } },
                curves: [{ f: (x, p) => Math.exp(-p.k * x), color: 'blue', width: 3 }],
                extra: ({ plot, p, s }) => {
                  const th = Math.LN2 / p.k, els = [];
                  for (let i = 1; i <= 4 && i * th <= 60; i++) {
                    els.push(s('line', { x1: plot.X(i * th), x2: plot.X(i * th), y1: plot.Y(0), y2: plot.Y(0.5 ** i), stroke: 'var(--violet)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }));
                    els.push(s('circle', { cx: plot.X(i * th), cy: plot.Y(0.5 ** i), r: 5, class: 'fl-violet' }));
                  }
                  return els;
                },
                readout: (p) => `vida media $t_{1/2} = \\ln 2 / k = ${fix(Math.LN2 / p.k, 1)}$ s`,
              },
              after: r`Cada vida media reduce a la mitad lo que queda: después de una, permanece $\frac12$; después de las dos, $\frac14$; después de las tres, $\frac18$. La vida media de $t_{1/2} = \frac{\ln 2}{k}$ no depende de con qué cantidad se empieza, exactamente como la desintegración radiactiva.`,
            },
            {
              type: 'interactive',
              title: "Establecer la vida media",
              prompt: r`Elige la constante de velocidad $k$ para que la vida media sea **10 segundos**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 60, ymin: 0, ymax: 1.05, grid: false, height: 280, axes: { xlabel: "tiempo(s)", ylabel: '[A] / [A]₀', xticks: 10, yticks: 0.25 },
                params: { k: { min: 0.02, max: 0.3, step: 0.005, value: 0.15, label: '$k$', color: 'coral', format: (v) => `${fix(v, 3)} s⁻¹` } },
                curves: [{ f: (x, p) => Math.exp(-p.k * x), color: 'blue', width: 3 }],
                points: [{ x: () => 10, y: () => 0.5, color: 'green', r: 8 }],
                readout: (p) => `$t_{1/2} = ${fix(Math.LN2 / p.k, 1)}$ s`,
                goal: (p) => Math.abs(Math.LN2 / p.k - 10) < 0.3,
                solution: { k: 0.07 },
                hint: "Hacer que la curva pase por el punto verde: la mitad a la izquierda después de 10 s.",
              },
              explain: r`$k = \frac{\ln 2}{10} \approx 0.069\ \text{s}^{-1}$. Una constante de velocidad más pequeña significa una vida media más larga: ambas son inversamente proporcionales.`,
            },
            {
              type: 'numeric',
              title: "Tarifa promedio",
              prompt: r`La concentración de un reactivo cae de 0,80 mol/L a 0,50 mol/L en 15 s. ¿Cuál es la velocidad promedio de reacción durante ese tiempo, en mol/L por segundo?`,
              answer: 0.02,
              tol: 0.0005,
              wrong: [{ v: 0.3, tol: 0.001, why: "Ese es el cambio total. Dividir por los 15 segundos." }, { v: 0.0333, tol: 0.001, why: r`$0.50 \div 15$ usa el valor final. La tarifa utiliza el **cambio**: $0.30 \div 15$.` }],
              explain: r`$\frac{0.80 - 0.50}{15} = \frac{0.30}{15} = 0.02$ mol/L por segundo. Eso es un promedio: la velocidad es más rápida al principio (cuando hay más reactivo) y disminuye a medida que el reactivo se agota.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Blanqueador que se desvanece",
              prompt: r`Una solución de peróxido de hidrógeno (un blanqueador) se descompone y tiene una vida media de aproximadamente 6 meses en el estante. ¿Qué fracción del original queda después de 2 años?`,
              answer: 1 / 16,
              tol: 0.002,
              wrong: [{ v: 0.25, why: "2 años son 4 vidas medias de 6 meses, no 2." }, { v: 0.125, why: "Cuenta las vidas medias: 24 meses ÷ 6 = 4, por lo que la fracción es (1/2)⁴." }],
              explain: r`2 años es la vida media de $24 \div 6 = 4$: $\left(\frac12\right)^4 = \frac{1}{16} \approx 0.06$. Por eso las viejas botellas de peróxido apenas burbujean en un corte: ya casi no queda nada.`,
            },
          ],
          recap: [
            "Las reacciones ocurren a través de colisiones; Más concentración significa más colisiones.",
            "Muchas reacciones decaen exponencialmente: [A] = [A]₀e^(−kt).",
            "Vida media = ln 2 /k, independiente de la cantidad inicial.",
          ],
        },
        {
          id: 'heat',
          title: "Caliéntalo",
          summary: "Energía de activación y temperatura.",
          icon: 'flame',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Lo suficientemente difícil para reaccionar",
              body: r`La mayoría de las colisiones no provocan una reacción: las moléculas simplemente rebotan. Para reaccionar, deben chocar lo suficientemente fuerte como para empezar a romper los vínculos. La energía mínima necesaria es la **energía de activación**, $E_a$. En la caja, cambia la temperatura y la energía de activación.`,
              widget: {
                kind: 'reactor',
                params: {
                  T: { min: 200, max: 500, step: 25, value: 300, label: "temperatura", color: 'coral', format: (v) => `${v} K` },
                  Ea: { min: 30, max: 70, step: 5, value: 50, label: '$E_a$', color: 'violet', format: (v) => `${v} kJ/mol` },
                },
              },
              after: r`El calentamiento produce dos cosas: las moléculas chocan con más frecuencia (se mueven más rápido) y, mucho más importante, una mayor proporción de las colisiones transportan suficiente energía para vencer a $E_a$. Aumentar $E_a$ hace que las colisiones exitosas sean más raras. (Las energías en este cuadro están aumentadas para que puedas ver cómo sucede en segundos).`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Los pocos enérgicos",
              body: r`A cualquier temperatura, las moléculas comparten una variedad de energías. La curva muestra esa dispersión, y la cola sombreada más allá de $E_a$ es la fracción con suficiente energía para reaccionar.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 25, ymin: 0, ymax: 0.42, grid: false, height: 300, axes: { xlabel: "energía (kJ/mol)", ylabel: "proporción de moléculas", xticks: 5, yticks: 0.1, yfmt: () => '' },
                params: { T: { min: 200, max: 600, step: 10, value: 300, label: "temperatura", color: 'coral', format: (v) => `${v} K` } },
                under: ({ plot, p, s }) => {
                  let d = `M${plot.X(12)} ${plot.Y(0)}`;
                  for (let E = 12; E <= 25; E += 0.25) d += `L${plot.X(E).toFixed(1)} ${plot.Y(mb(E, p.T)).toFixed(1)}`;
                  return [s('path', { d: d + `L${plot.X(25)} ${plot.Y(0)}Z`, class: 'fl-coral', opacity: 0.45 })];
                },
                curves: [{ f: (x, p) => mb(Math.max(x, 1e-6), p.T), color: 'blue', width: 3, n: 300 }],
                extra: ({ plot, s }) => [s('line', { x1: plot.X(12), x2: plot.X(12), y1: plot.Y(0), y2: plot.Y(0.4), stroke: 'var(--violet)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }), s('text', { x: plot.X(12) + 6, y: plot.Y(0.37), class: 'lbl halo-text', style: `fill:var(--violet);${FS(15)}`, text: 'Eₐ' })],
                readout: (p) => `fracción por encima de $E_a$: **${fix(100 * above(12, p.T), 1)}%** (${fix(above(12, p.T) / above(12, 300), 2)}× el valor a 300 K)`,
              },
              after: r`A medida que aumenta la temperatura, la joroba se extiende a energías más altas y la cola más allá de $E_a$ engorda **mucho más rápido** de lo que crece la temperatura misma. Para reacciones típicas, con $E_a$ alrededor de 50 kJ/mol, la fracción aproximadamente **se duplica por cada 10 °C** cerca de la temperatura ambiente.`,
            },
            {
              type: 'numeric',
              title: "De 20°C a 40°C",
              prompt: r`La **ecuación de Arrhenius** dice que una constante de velocidad cambia con la temperatura como $k \propto e^{-E_a/RT}$, por lo tanto $\dfrac{k_2}{k_1} = e^{\frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)}$. Para $E_a = 50$ kJ/mol, ¿en qué factor aumenta la velocidad de 20 °C (293 K) a 40 °C (313 K)? ($R = 8.314$ J/(mol·K); 1 decimal.)`,
              answer: arr(50, 293, 313),
              tol: 0.06,
              wrong: [{ v: 2, why: "Eso es por 10 grados. Veinte grados son dos duplicaciones, aproximadamente." }, { v: 1.07, tol: 0.02, why: "Esa es la proporción de las temperaturas. La exponencial hace que la tasa sea mucho más sensible." }],
              hint: r`Trabajo en julios: $E_a = 50{,}000$ J/mol. $\frac{1}{293} - \frac{1}{313} \approx 0.000218$.`,
              explain: r`$\frac{50{,}000}{8.314} \times (0.003413 - 0.003195) \approx 6014 \times 0.000218 \approx 1.31$ y $e^{1.31} \approx 3.7$. Un aumento del 7% en la temperatura absoluta hace que la reacción sea casi cuatro veces más rápida.`,
            },
            {
              type: 'interactive',
              title: "Diez veces más rápido",
              prompt: r`Una reacción tiene $E_a = 60$ kJ/mol. Encuentra la temperatura a la que funciona **10 veces más rápido** que a 300 K.`,
              widget: {
                kind: 'graph', xmin: 280, xmax: 380, ymin: 0, ymax: 40, grid: false, height: 300, axes: { xlabel: "temperatura (k)", ylabel: "tasa ÷ tasa a 300 K", xticks: 20, yticks: 10, xAt: 280, yAt: 0 },
                params: { T: { min: 280, max: 380, step: 1, value: 310, label: "temperatura", color: 'coral', format: (v) => `${v} K` } },
                curves: [{ f: (x) => arr(60, 300, x), color: 'blue', width: 3 }, { f: () => 10, color: 'muted', dash: true }],
                points: [{ x: (p) => p.T, y: (p) => arr(60, 300, p.T), color: 'coral' }],
                readout: (p) => `en ${p.T} K la velocidad es **${fix(arr(60, 300, p.T), 2)}×** más rápida`,
                goal: (p) => Math.abs(arr(60, 300, p.T) - 10) < 0.35,
                solution: { T: 332 },
                hint: "Deslice hasta que el punto se encuentre con la línea discontinua en 10.",
              },
              explain: r`Aproximadamente **332 K** (59 °C): un aumento de sólo 32 grados hace que la reacción sea diez veces más rápida. Resolviendo exactamente: $\frac{1}{T} = \frac{1}{300} - \frac{R\ln 10}{E_a}$. La velocidad aumenta exponencialmente, razón por la cual los tiempos de cocción se acortan tanto a temperaturas más altas.`,
            },
            {
              type: 'numeric',
              title: "Por qué funcionan los frigoríficos",
              prompt: r`Supongamos que los alimentos se echan a perder a un ritmo que se reduce a la mitad por cada 10 °C de enfriamiento. ¿Aproximadamente cuántas veces más duran los alimentos en un frigorífico a 4°C que en una habitación a 20°C? (1 decimal).`,
              answer: 2 ** 1.6,
              tol: 0.06,
              wrong: [{ v: 3.2, tol: 0.05, why: "Una caída de 16 grados equivale a 1,6 reducciones a la mitad, no a 3,2: el factor es 2^1,6." }, { v: 5, why: "Eso trata a 20 ÷ 4 como factor. Las diferencias de temperatura actúan mediante potencias de 2." }],
              explain: r`Una caída de 16 °C equivale a reducciones a la mitad $1.6$: la tasa cae $2^{1.6} \approx 3.0$, por lo que los alimentos duran aproximadamente **3 veces** más. Siguiendo la misma regla, un congelador a $-18$ °C agregaría otras reducciones a la mitad de $2.2$ (aproximadamente 5 veces más lento nuevamente), y en realidad la congelación funciona aún mejor, porque el hielo detiene el crecimiento de la mayoría de los microbios.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Encender una cerilla",
              prompt: "Una cerilla no se enciende por sí sola, aunque al quemarse se libera mucha energía. ¿Por qué funciona golpearlo?",
              choices: [
                { t: "La fricción calienta un pequeño punto más allá de la energía de activación; Luego, la quema libera suficiente calor para mantenerse funcionando.", ok: true },
                { t: "Golpear aporta oxígeno a la cabeza del fósforo", why: "El oxígeno ya está en el aire (y en los productos químicos de la cabeza). Necesita una inyección de energía para empezar a reaccionar." },
                { t: "La fricción reduce la energía de activación.", why: "La fricción suministra energía; no cambia la barrera en sí. (Cambiar la barrera es lo que hacen los catalizadores, en la próxima lección)." },
              ],
              explain: r`La combustión tiene una alta energía de activación, por lo que a temperatura ambiente casi no se producen colisiones y la cerilla permanece segura en su caja. El golpe calienta una pequeña región lo suficiente como para empezar a reaccionar; el calor liberado eleva las moléculas vecinas por encima de la barrera y la reacción se propaga por sí sola: una **cadena** de autocalentamiento.`,
            },
          ],
          recap: [
            "Sólo reaccionan las colisiones con energía superior a Eₐ.",
            "El calentamiento engorda la cola de las altas energías: los precios aumentan exponencialmente (Arrhenius).",
            "Cerca de la temperatura ambiente, las tasas a menudo se duplican por cada 10 °C.",
          ],
        },
        {
          id: 'catalysts',
          title: "Catalizadores",
          summary: "Una colina más baja para escalar",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una colina de energía",
              body: r`Un **perfil energético** sigue una reacción de los reactivos (izquierda) a los productos (derecha). La colina intermedia es la energía de activación $E_a$: la disposición medio rota de alta energía en la cima es el **estado de transición**. La caída o subida general es la energía liberada o absorbida, $\Delta H$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: -70, ymax: 110, grid: false, height: 320, axes: { ylabel: "energía (kJ/mol)", yticks: 25, xticks: 0, xAt: 0, yAt: -70 },
                params: {
                  Ea: { min: 45, max: 100, step: 5, value: 70, label: '$E_a$', color: 'violet', format: (v) => `${v} kJ/mol` },
                  dH: { min: -60, max: 40, step: 5, value: -40, label: '$\\Delta H$', color: 'coral', format: (v) => `${v} kJ/mol` },
                },
                curves: [{ f: (x, p) => profile(x, p.Ea, p.dH), color: 'blue', width: 3.5 }, { f: () => 0, color: 'muted', dash: true, from: 0, to: 4 }],
                extra: ({ plot, p, s }) => [
                  s('text', { x: plot.X(0.3), y: plot.Y(0) - 10, class: 'lbl halo-text', style: FS(14), text: "reactivos" }),
                  s('text', { x: plot.X(9.7), y: plot.Y(p.dH) - 10, 'text-anchor': 'end', class: 'lbl halo-text', style: FS(14), text: "productos" }),
                ],
                readout: (p) => `$E_a = ${p.Ea}$ kJ/mol · $\\Delta H = ${p.dH}$ kJ/mol: **${p.dH < 0 ? "exotérmico (da calor)" : p.dH > 0 ? "endotérmico (toma calor)" : "termoneutral"}**`,
              },
              after: r`La quema de combustible es **exotérmica** ($\Delta H < 0$): los productos se asientan más abajo y la diferencia se manifiesta en forma de calor. Las compresas frías utilizan reacciones **endotérmicas**, que absorben el calor. De cualquier manera, la altura de la colina, no la profundidad del valle, determina la velocidad de la reacción.`,
            },
            {
              type: 'explain',
              title: "Catalizadores",
              body: r`Un **catalizador** acelera una reacción sin agotarse. Ofrece una ruta diferente, a menudo manteniendo las moléculas reactivas en su superficie en la posición correcta, con una **colina más baja**. Dado que la tasa depende exponencialmente de $E_a$, incluso una caída modesta tiene un efecto enorme.

Un catalizador no cambia las energías inicial o final, por lo que no cambia $\Delta H$ ni la cantidad de producto que eventualmente se puede obtener; simplemente llega más rápido (y acelera la reacción inversa igualmente).`,
            },
            {
              type: 'interactive',
              title: "Mil veces más rápido",
              prompt: r`Sin catalizador, $E_a = 80$ kJ/mol. Diseñe un catalizador que haga que la reacción sea al menos **1000 veces más rápida** a 300 K bajando la colina lo menos posible.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: -70, ymax: 100, grid: false, height: 300, axes: { ylabel: "energía (kJ/mol)", yticks: 25, xticks: 0, xAt: 0, yAt: -70 },
                params: { Ea: { min: 40, max: 80, step: 1, value: 75, label: "catalizado $E_a$", color: 'violet', format: (v) => `${v} kJ/mol` } },
                curves: [{ f: (x) => profile(x, 80, -40), color: 'muted', width: 2.5, dash: true }, { f: (x, p) => profile(x, p.Ea, -40), color: 'blue', width: 3.5 }],
                readout: (p) => `colina bajada en ${80 - p.Ea} kJ/mol: la reacción transcurre aproximadamente **${fix(Math.exp(((80 - p.Ea) * 1000) / (R_GAS * 300)), 0)}×** más rápido a 300 K`,
                goal: (p) => (Math.exp(((80 - p.Ea) * 1000) / (R_GAS * 300)) >= 1000 ? (p.Ea === 62 ? true : { ok: false, msg: "Eso es bastante rápido, pero has bajado la colina más de lo necesario. Encuentra la gota más pequeña que todavía da 1000×." }) : { ok: false, msg: "Todavía no es lo suficientemente rápido: baja más la colina." }),
                solution: { Ea: 62 },
              },
              explain: r`Reducir $E_a$ en $\Delta$ multiplica la tasa por $e^{\Delta/RT}$. Para 1000×: $\Delta = RT\ln 1000 = 8.314 \times 300 \times 6.91 \approx 17.2$ kJ/mol, por lo que $E_a$ debe caer a aproximadamente 62 kJ/mol. Una caída de tan sólo el 22% en la barrera supone una aceleración mil veces mayor.`,
            },
            {
              type: 'mcq',
              title: "Lo que un catalizador no puede hacer",
              prompt: "Se añade un catalizador a una reacción. ¿Cuál de estos cambia?",
              choices: [
                { t: "¿Qué tan rápido la reacción llega a su punto final?", ok: true },
                { t: "¿Cuánto calor emite la reacción en general?", why: "Los reactivos y productos tienen la misma energía con o sin catalizador, por lo que ΔH no cambia." },
                { t: "¿Cuánto producto queda una vez que todo se ha asentado?", why: "Un catalizador acelera las reacciones hacia adelante y hacia atrás por igual, por lo que el equilibrio final es el mismo, sólo que se alcanza antes." },
              ],
              explain: r`Sólo cambia la ruta y, por tanto, la velocidad. Los catalizadores están en todas partes: el platino y el rodio en el **convertidor catalítico** de un automóvil convierten el monóxido de carbono y los óxidos de nitrógeno venenosos en gases inofensivos en la fracción de segundo que el escape pasa dentro, y los catalizadores de hierro producen el amoníaco de los fertilizantes.`,
            },
            {
              type: 'numeric',
              title: "Enzimas",
              prompt: r`Las enzimas son los catalizadores del cuerpo. Supongamos que una enzima reduce la energía de activación de una reacción en 34 kJ/mol a temperatura corporal (310 K). ¿Aproximadamente en qué factor se acelera la reacción? (Responda como 5e5.)`,
              answer: Math.exp(34000 / (R_GAS * 310)),
              relTol: 0.06,
              wrong: [{ v: 34, why: r`La aceleración es exponencial: $e^{\Delta E_a / RT}$.` }, { v: 13.2, tol: 0.2, why: r`Ese es el exponente $\frac{34{,}000}{8.314 \times 310}$. Ahora lleva $e$ a esa potencia.` }],
              explain: r`$\frac{34{,}000}{8.314 \times 310} \approx 13.2$ y $e^{13.2} \approx 5 \times 10^5$: medio millón de veces más rápido. Las enzimas reales funcionan aún mejor, algunas aceleran las reacciones en factores de $10^{10}$ o más, que es lo que hace que la química de la vida sea lo suficientemente rápida a la temperatura corporal.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Yendo hacia atrás",
              widget: {
                kind: 'figure', h: 250, label: "Perfil energético: productos 30 kJ/mol por encima de los reactivos, colina 90 kJ/mol por encima de los reactivos", maxWidth: 500,
                draw: () => {
                  const Y = (e) => 200 - e * 1.7, path = [...Array(81)].map((_, i) => { const x = 80 + i * 5.5, t = i / 80; const e = t < 0.5 ? 90 * Math.sin(Math.PI * t) ** 2 : 30 + 60 * Math.sin(Math.PI * t) ** 2; return [x, Y(t < 0.15 ? 0 : t > 0.85 ? 30 : e)]; });
                  return [Dw.curve(path, { width: 3.5 }), Dw.seg([60, Y(0)], [300, Y(0)], { color: 'ink-3', width: 1.5, dash: '5 5' }), Dw.seg([300, Y(30)], [560, Y(30)], { color: 'ink-3', width: 1.5, dash: '5 5' }), Dw.seg([200, Y(90)], [480, Y(90)], { color: 'ink-3', width: 1.5, dash: '5 5' }),
                    Dw.label(110, Y(0) + 24, "reactivos", { size: 14 }), Dw.label(495, Y(30) + 24, "productos", { size: 14 }),
                    Dw.pointer(150, Y(0) - 2, 150, Y(90) + 2, 'coral', 3), Dw.label(142, Y(45), "adelante: 90", { size: 13, anchor: 'end', color: 'coral' }),
                    Dw.pointer(560, Y(0), 560, Y(30) + 2, 'teal', 3), Dw.label(566, Y(15) + 5, '+30', { size: 13, anchor: 'start', color: 'teal' }), Dw.seg([480, Y(0)], [560, Y(0)], { color: 'ink-3', width: 1.5, dash: '5 5' }),
                    Dw.pointer(470, Y(30) - 2, 470, Y(90) + 2, 'violet', 3), Dw.label(478, Y(60), "¿al revés: ?", { size: 13, anchor: 'start', color: 'violet' }), Dw.label(300, 234, 'kJ/mol', { size: 12, color: 'ink-3' })];
                },
              },
              prompt: r`Una reacción es **endotérmica**: sus productos se encuentran a 30 kJ/mol **por encima** de sus reactivos y la energía de activación directa es de 90 kJ/mol. ¿Cuál es la energía de activación de la reacción **inversa** (los productos regresan a los reactivos)?`,
              unit: 'kJ/mol',
              answer: 60,
              wrong: [{ v: 120, why: "Los productos comienzan más arriba, por lo que su ascenso a la cima de la colina es más corto, no más largo." }, { v: 90, why: "La colina es la misma, pero la reacción inversa comienza desde el nivel de los productos, 30 kJ/mol más alto." }],
              explain: r`La cima de la colina está $90$ kJ/mol por encima de los reactivos, y los productos comienzan $30$ por encima de los reactivos, por lo que suben sólo $90 - 30 = 60$ kJ/mol. Las barreras de avance y retroceso siempre se diferencian por $\Delta H$: $E_{a,\text{directa}} - E_{a,\text{inversa}} = \Delta H$.`,
            },
          ],
          recap: [
            "Perfiles energéticos: reactivos, colina (Eₐ) en el estado de transición, productos (ΔH).",
            "Los catalizadores proporcionan una colina más baja; las tasas aumentan en e^(ΔEₐ/RT).",
            "Los catalizadores no cambian ΔH ni el equilibrio final, sólo la velocidad.",
          ],
        },
      ],
    },
    {
      title: "Saldo",
      summary: "Equilibrio, ácidos y bases.",
      lessons: [
        {
          id: 'equilibrium',
          title: "Equilibrio",
          summary: "Reacciones que van en ambos sentidos",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Adelante y atrás",
              body: r`Muchas reacciones pueden ocurrir en ambas direcciones: $\mathrm{A \rightleftharpoons B}$. A se convierte en B a una velocidad $k_f[\mathrm{A}]$, y B vuelve a convertirse en A a una velocidad $k_b[\mathrm{B}]$. Comience con A puro y cambie las dos constantes de velocidad.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 40, ymin: 0, ymax: 1.05, grid: false, height: 300, axes: { xlabel: "tiempo(s)", ylabel: "fracción", xticks: 10, yticks: 0.25 },
                params: {
                  kf: { min: 0.02, max: 0.4, step: 0.02, value: 0.2, label: '$k_f$', color: 'blue', format: (v) => fix(v, 2) },
                  kb: { min: 0.02, max: 0.4, step: 0.02, value: 0.1, label: '$k_b$', color: 'coral', format: (v) => fix(v, 2) },
                },
                curves: [{ f: (x, p) => eqAB(x, p.kf, p.kb)[0], color: 'blue', width: 3 }, { f: (x, p) => eqAB(x, p.kf, p.kb)[1], color: 'coral', width: 3 }],
                extra: ({ plot, s }) => [s('text', { x: plot.X(1), y: plot.Y(0.93), class: 'lbl halo-text', style: `fill:var(--blue);${FS(14)}`, text: 'A' }), s('text', { x: plot.X(1), y: plot.Y(0.1), class: 'lbl halo-text', style: `fill:var(--coral);${FS(14)}`, text: 'B' })],
                readout: (p) => `en equilibrio: A **${fix((100 * p.kb) / (p.kf + p.kb), 0)}%**, B **${fix((100 * p.kf) / (p.kf + p.kb), 0)}%** · $K = k_f / k_b = ${fix(p.kf / p.kb, 2)}$`,
              },
              after: r`Al principio B se forma rápidamente. Pero a medida que B aumenta, la reacción inversa se acelera, hasta que las dos velocidades son iguales: $k_f[\mathrm A] = k_b[\mathrm B]$. Entonces nada parece cambiar, aunque las moléculas siguen reaccionando en ambos sentidos. Esto es **equilibrio dinámico** y la relación $K = \frac{[\mathrm B]}{[\mathrm A]} = \frac{k_f}{k_b}$ es la **constante de equilibrio**.`,
            },
            { /*anim:reactions*/
              type: 'explain',
              kicker: "Explora",
              title: "Nunca en reposo",
              body: r`120 moléculas, todas {blue:A} para empezar. Cualquier A puede convertirse en {coral:B}, y cualquier B puede volver a convertirse en A (la probabilidad de que B se convierta en A es la mitad cada segundo). Un anillo parpadea en cada molécula que cambia.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2.3, ymin: -0.05, ymax: 1.05, grid: false, axes: false, height: 300,
                animate: { param: 't', speed: 1.5, max: 30, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const k = Math.min(299, Math.floor(p.t / 0.1)), f = EQUIL[k], els = [];
                  els.push(s('rect', { x: plot.X(0), y: plot.Y(1), width: plot.X(1) - plot.X(0), height: plot.Y(0) - plot.Y(1), fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2 }));
                  f.pos.forEach(([x, y], i) => {
                    els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 5, class: f.st[i] ? 'fl-coral' : 'fl-blue' }));
                    if (f.flip[i]) els.push(s('circle', { cx: plot.X(x), cy: plot.Y(y), r: 10, fill: 'none', stroke: 'var(--amber)', 'stroke-width': 2.5 }));
                  });
                  // the count of B against time
                  const X = (t) => plot.X(1.2 + (t / 30) * 1.05), Y = (n) => plot.Y(0.05 + (n / 120) * 0.9);
                  els.push(s('line', { x1: X(0), x2: X(30), y1: Y(80), y2: Y(80), stroke: 'var(--ink-3)', 'stroke-width': 1, 'stroke-dasharray': '4 5' }));
                  els.push(s('path', { d: EQUIL.slice(0, k + 1).map((q, i) => `${i ? 'L' : 'M'}${X(i * 0.1).toFixed(1)} ${Y(q.nB).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2.5 }));
                  els.push(s('path', { d: EQUIL.slice(0, k + 1).map((q, i) => `${i ? 'L' : 'M'}${X(i * 0.1).toFixed(1)} ${Y(120 - q.nB).toFixed(1)}`).join(''), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 2.5 }));
                  els.push(s('line', { x1: X(0), x2: X(30), y1: Y(0), y2: Y(0), stroke: 'var(--axis)', 'stroke-width': 1.2 }));
                  els.push(s('text', { x: X(30), y: Y(80) - 6, 'text-anchor': 'end', class: 'tick', text: "80 de 120" }));
                  return els;
                },
                readout: (p) => { const k = Math.min(299, Math.floor(p.t / 0.1)), lo = Math.max(0, k - 10); let ab = 0, ba = 0; for (let j = lo; j < k; j++) EQUIL[j].flip.forEach((fl, i) => { if (fl) { if (EQUIL[j].st[i]) ba++; else ab++; } }); return `{coral:B: ${EQUIL[k].nB}} · {blue:A: ${120 - EQUIL[k].nB}} · cambios en el último segundo: ${ab} A→B, ${ba} B→A`; },
              },
              after: r`Después de un tiempo las cuentas se estabilizan en torno a 80 B y 40 A, y se quedan allí. Pero las moléculas no han dejado de reaccionar: en cada segundo, aproximadamente tantas moléculas A se convierten en B como moléculas B vuelven a convertirse en A. En el **equilibrio dinámico** las tasas de avance y retroceso son iguales: $0.2 \times 40 = 0.1 \times 80$.`,
            },
            {
              type: 'interactive',
              title: "Tres cuartos B",
              prompt: r`Con $k_f = 0.3$, elija $k_b$ para que en equilibrio **75%** del material sea B.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 40, ymin: 0, ymax: 1.05, grid: false, height: 280, axes: { xlabel: "tiempo(s)", ylabel: "fracción", xticks: 10, yticks: 0.25 },
                params: { kb: { min: 0.02, max: 0.4, step: 0.02, value: 0.3, label: '$k_b$', color: 'coral', format: (v) => fix(v, 2) } },
                curves: [{ f: (x, p) => eqAB(x, 0.3, p.kb)[0], color: 'blue', width: 3 }, { f: (x, p) => eqAB(x, 0.3, p.kb)[1], color: 'coral', width: 3 }, { f: () => 0.75, color: 'muted', dash: true }],
                readout: (p) => `B en equilibrio: **${fix((100 * 0.3) / (0.3 + p.kb), 1)}%**`,
                goal: (p) => Math.abs(0.3 / (0.3 + p.kb) - 0.75) < 1e-6,
                solution: { kb: 0.1 },
                hint: r`75% B y 25% A significa $K = 3$, entonces $k_b = k_f / 3$.`,
              },
              explain: r`$\frac{[\mathrm B]}{[\mathrm A]} = \frac{75}{25} = 3 = \frac{k_f}{k_b}$, entonces $k_b = 0.1$. Observa que las curvas también se asientan más rápido cuando ambas constantes de velocidad son mayores: la velocidad de aproximación depende de $k_f + k_b$, el equilibrio de su relación.`,
            },
            {
              type: 'numeric',
              title: "Una constante de equilibrio",
              prompt: r`En equilibrio, una mezcla contiene $[\mathrm B] = 0.60$ mol/L y $[\mathrm A] = 0.20$ mol/L, para $\mathrm{A \rightleftharpoons B}$. ¿Qué es $K$?`,
              answer: 3,
              wrong: [{ v: 0.333, tol: 0.002, why: r`$K$ pone el producto en la cima: $\frac{[\mathrm B]}{[\mathrm A]}$.` }, { v: 0.4, tol: 0.001, why: "K es una razón, no una diferencia." }],
              explain: r`$K = \frac{0.60}{0.20} = 3$. Un $K$ grande significa que los productos son los preferidos; uno pequeño, los reactivos.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Perturbando el equilibrio",
              body: r`En $t = 20$ s, de repente se agrega A adicional. Mira cómo responde la mezcla.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 50, ymin: 0, ymax: 1.6, grid: false, height: 300, axes: { xlabel: "tiempo(s)", ylabel: "cantidad", xticks: 10, yticks: 0.5 },
                params: { add: { min: 0, max: 0.8, step: 0.1, value: 0.5, label: "un añadido", color: 'blue', format: (v) => fix(v, 1) } },
                curves: [{ f: (x, p) => eqAB(x, 0.2, 0.1, p.add)[0], color: 'blue', width: 3, n: 400 }, { f: (x, p) => eqAB(x, 0.2, 0.1, p.add)[1], color: 'coral', width: 3, n: 400 }],
                readout: (p) => `nuevo equilibrio: A ${fix(eqAB(50, 0.2, 0.1, p.add)[0], 2)}, B ${fix(eqAB(50, 0.2, 0.1, p.add)[1], 2)} (antes: A 0,33, B 0,67)`,
              },
              after: r`El A adicional hace que la reacción hacia adelante sea más rápida que la hacia atrás, por lo que parte del A agregado se convierte en B, hasta que la proporción vuelve a $K = 2$. Este es el **principio de Le Chatelier**: un sistema en equilibrio se desplaza para deshacer parcialmente una perturbación.`,
            },
            {
              type: 'mcq',
              title: "Quitar el producto",
              prompt: r`En un equilibrio $\mathrm{A \rightleftharpoons B}$, un químico sigue eliminando B a medida que se forma. ¿Qué ocurre?`,
              choices: [
                { t: "Más A sigue convirtiéndose en B, por lo que la reacción puede llegar casi a su fin.", ok: true },
                { t: "La reacción se detiene porque se altera el equilibrio.", why: "Al alterar el equilibrio, el sistema se desplaza para restaurarlo: en este caso, produciendo más B." },
                { t: "B comienza a convertirse en A más rápido", why: "Con menos B presente, la reacción inversa se ralentiza, no se acelera." },
              ],
              explain: r`Eliminar B ralentiza la reacción hacia atrás, por lo que gana la reacción hacia adelante, y el sistema sigue intentando reconstruir B. La industria utiliza este truco constantemente: extrae el producto (hirviéndolo o dejando escapar un gas) y una reacción con un $K$ desfavorable todavía da un buen rendimiento.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Exprimir amoníaco",
              prompt: r`Los fertilizantes se elaboran a partir de amoníaco mediante el proceso Haber: $\mathrm{N_2 + 3H_2 \rightleftharpoons 2NH_3}$, todos los gases. Al aumentar la presión se obtiene más amoníaco. ¿Por qué?`,
              choices: [
                { t: "La reacción directa convierte 4 moléculas de gas en 2, lo que alivia parcialmente la presión adicional.", ok: true },
                { t: "La presión reduce la energía de activación.", why: "La presión cambia el grado de concentración de las moléculas, no la altura de la colina de energía." },
                { t: "Las moléculas de amoníaco son más pesadas.", why: "La misa aquí no importa. Lo que importa es el número de moléculas de gas en cada lado." },
              ],
              explain: r`Menos moléculas de gas ejercen menos presión, por lo que el equilibrio se desplaza hacia el lado con menos moléculas: de $1 + 3 = 4$ a la izquierda a $2$ a la derecha. Las plantas de Haber funcionan a unas 200 veces la presión atmosférica, con un catalizador de hierro para hacerlo más rápido. Aproximadamente la mitad de los átomos de nitrógeno de su cuerpo pasaron por esta reacción.`,
            },
          ],
          recap: [
            "Las reacciones reversibles se establecen cuando las tasas hacia adelante y hacia atrás son iguales.",
            "K = [productos]/[reactivos] = k_f/k_b en equilibrio.",
            "Le Chatelier: un equilibrio se desplaza para deshacer parcialmente una perturbación.",
          ],
        },
        {
          id: 'ph',
          title: "Ácidos, bases y pH",
          summary: "Una escala logarítmica",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              title: "Contando iones de hidrógeno",
              body: r`Los ácidos liberan iones de hidrógeno, $\mathrm{H^+}$, en el agua; las bases los absorben. La concentración de $\mathrm{H^+}$ varía en un lapso enorme, desde aproximadamente 1 mol/L en ácido fuerte hasta $10^{-14}$ mol/L en álcali fuerte, por lo que los químicos usan una escala logarítmica:
$$\mathrm{pH} = -\log_{10}[\mathrm{H^+}]$$
El agua pura tiene $[\mathrm{H^+}] = 10^{-7}$ mol/L: pH 7, **neutral**. Un pH más bajo significa más ácido (el jugo de limón es aproximadamente 2); más alto significa más alcalino (el jabón tiene aproximadamente 10).`,
            },
            {
              type: 'numeric',
              title: "De la concentración al pH",
              prompt: r`Una solución tiene $[\mathrm{H^+}] = 0.001$ mol/L. ¿Cuál es su pH?`,
              answer: 3,
              wrong: [{ v: -3, why: r`El signo menos en la definición hace que el pH sea positivo: $-\log_{10}(10^{-3}) = 3$.` }, { v: 0.001, why: "Toma el logaritmo negativo de la concentración." }],
              explain: r`$0.001 = 10^{-3}$, entonces $\mathrm{pH} = -(-3) = 3$. Cada paso hacia abajo en la escala de pH significa diez veces más $\mathrm{H^+}$.`,
            },
            {
              type: 'numeric',
              title: "¿Cuánto más ácido?",
              prompt: r`¿Cuántas veces más $\mathrm{H^+}$ tiene una solución de pH 3 que una de pH 6?`,
              answer: 1000,
              wrong: [{ v: 2, why: "El pH es logarítmico: cada unidad es un factor de 10, por lo que 3 unidades son 10 × 10 × 10." }, { v: 3, why: "Cada unidad de pH multiplica la concentración por 10." }],
              explain: r`3 unidades de pH = $10^3 = 1000$ veces más $\mathrm{H^+}$. Al igual que los decibeles y las magnitudes de los terremotos, el pH convierte la multiplicación en suma.`,
            },
            {
              type: 'interactive',
              title: "Diluirlo",
              prompt: r`Tienes 10 ml de un ácido fuerte a pH 1. ¿Cuánta agua debes agregar para elevar el pH a **3**?`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 14, grid: false, height: 220, axes: false,
                params: { w: { min: 0, max: 2000, step: 10, value: 90, label: "agua agregada", color: 'blue', format: (v) => `${v} mL` } },
                extra: ({ plot, p, s }) => {
                  const ph = 1 + Math.log10((10 + p.w) / 10);
                  const els = [];
                  for (let i = 0; i <= 14; i++) {
                    const hue = i < 7 ? `rgb(${230},${70 + i * 25},${60})` : i === 7 ? 'rgb(90,190,90)' : `rgb(${60},${120 + (14 - i) * 10},${150 + (i - 7) * 14})`;
                    els.push(s('rect', { x: plot.X(0.3 + i * (9.4 / 15)), y: plot.Y(9), width: plot.X(9.4 / 15) - plot.X(0) - 2, height: plot.Y(5) - plot.Y(9), fill: hue, rx: 3 }));
                    els.push(s('text', { x: plot.X(0.3 + (i + 0.5) * (9.4 / 15)), y: plot.Y(3.2), 'text-anchor': 'middle', class: 'tick', text: String(i) }));
                  }
                  const xm = plot.X(0.3 + (ph + 0.5) * (9.4 / 15));
                  els.push(s('path', { d: `M${xm} ${plot.Y(9.4)} l-9 -16 h18 Z`, class: 'fl-ink' }));
                  return els;
                },
                readout: (p) => `volumen total ${10 + p.w} mL: el ácido se diluye ${fix((10 + p.w) / 10, 0)}× · **pH ${fix(1 + Math.log10((10 + p.w) / 10), 2)}**`,
                goal: (p) => Math.abs(1 + Math.log10((10 + p.w) / 10) - 3) < 0.02,
                solution: { w: 990 },
                hint: "Aumentar el pH a 2 significa diluir el H⁺ cien veces más.",
              },
              explain: r`Pasar de pH 1 a pH 3 necesita que la concentración de $\mathrm{H^+}$ se reduzca en $10^2 = 100$, por lo que el volumen total debe convertirse en $100 \times 10 = 1000$ mL: agregue **990 mL** de agua. ¡Para subirlo a pH 5 necesitarías 100 litros!`,
            },
            {
              type: 'mcq',
              title: "Diluyendo para siempre",
              prompt: "Una gota de ácido a pH 5 se diluye un millón de veces. ¿Cuál es el pH del resultado?",
              choices: [
                { t: "Poco menos de 7", ok: true },
                { t: '11', why: r`Diluir un ácido nunca puede volverlo alcalino. El agua misma proporciona $10^{-7}$ mol/L de $\mathrm{H^+}$, que toma el relevo.` },
                { t: '5', why: "La dilución reduce la concentración de H⁺, por lo que el pH aumenta." },
              ],
              explain: r`El propio $\mathrm{H^+}$ del ácido caería a $10^{-11}$ mol/L, muy por debajo del $10^{-7}$ mol/L que suministran las propias moléculas del agua al dividirse en $\mathrm{H^+}$ y $\mathrm{OH^-}$. Entonces el pH se acerca a 7 desde abajo y se detiene. Una fórmula utilizada fuera del rango en el que se cumplen sus suposiciones da tonterías como "pH 11".`,
            },
            {
              type: 'interactive',
              title: "Una titulación",
              prompt: r`Se neutralizan lentamente 25 ml de ácido clorhídrico de 0,1 mol/l con hidróxido de sodio de 0,1 mol/l. Encuentra el volumen de álcali en el **punto de equivalencia**, donde el ácido y la base se cancelan exactamente (pH 7).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 50, ymin: 0, ymax: 14, grid: false, height: 320, axes: { xlabel: "NaOH añadido (mL)", ylabel: 'pH', xticks: 10, yticks: 2 },
                params: { V: { min: 0, max: 50, step: 0.5, value: 15, label: "NaOH agregado", color: 'blue', format: (v) => `${fix(v, 1)} mL` } },
                curves: [{ f: (x) => titrationPH(x), color: 'violet', width: 3, n: 600 }, { f: () => 7, color: 'muted', dash: true }],
                points: [{ x: (p) => p.V, y: (p) => titrationPH(p.V), color: 'coral' }],
                readout: (p) => `después de ${fix(p.V, 1)} mL: **pH ${fix(titrationPH(p.V), 2)}**`,
                goal: (p) => Math.abs(p.V - 25) < 1e-6,
                solution: { V: 25 },
                hint: "Busca la mitad del salto empinado.",
              },
              explain: r`25 ml de ácido de 0,1 mol/l contienen 0,0025 moles de $\mathrm{H^+}$; el mismo volumen de 0,1 mol/L de álcali suministra 0,0025 moles de $\mathrm{OH^-}$, y $\mathrm{H^+ + OH^- \to H_2O}$ los cancela exactamente. El pH apenas se mueve durante la mayor parte de la titulación, luego salta de aproximadamente 3 a 11 dentro de una fracción de mililitro a cada lado del punto de equivalencia. Ese salto es lo que detecta el cambio de color de un indicador.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Álcali más fuerte",
              prompt: r`Los mismos 25 ml de ácido de 0,1 mol/l se titulan con **0,2** mol/l de hidróxido de sodio. ¿Cuántos ml se necesitan para llegar al punto de equivalencia?`,
              unit: 'mL',
              answer: 12.5,
              wrong: [{ v: 50, why: "Un álcali más concentrado necesita menos volumen, no más." }, { v: 25, why: "Cada mililitro ahora contiene el doble de hidróxido." }],
              explain: r`El ácido tiene $0.1 \times 0.025 = 0.0025$ mol de $\mathrm{H^+}$. A 0,2 mol/L, el álcali suministra eso en $\frac{0.0025}{0.2} = 0.0125$ L $= 12.5$ mL. Las valoraciones son la forma en que los químicos miden concentraciones desconocidas: el volumen en el salto revela cuánto ácido había allí.`,
            },
          ],
          recap: [
            "pH = −log₁₀[H⁺]; 7 es neutro, el más bajo es ácido y el más alto es alcalino.",
            "Cada unidad de pH es un factor de 10 en la concentración de H⁺.",
            "En el punto de equivalencia de una titulación, el ácido y la base se cancelan exactamente.",
          ],
        },
      ],
    },
  ],
};
