import { fix, sig } from '../lib/svg.js';
import { r, FS, arrows, pick } from './_chem.js';

const KW = 1e-14;
const PKA_ACETIC = 4.76;
// pH of a mixture: weak acid (total Ca, pKa) plus strong base Cb (Na+) plus strong acid Cs, from the charge balance
function phOf({ Ca = 0, pKa = 4.76, Cb = 0, Cs = 0 }) {
  const Ka = 10 ** -pKa;
  let lo = 0, hi = 14;
  for (let i = 0; i < 80; i++) {
    const ph = (lo + hi) / 2, H = 10 ** -ph;
    const f = H + Cb - (Ca * Ka) / (Ka + H) - KW / H - Cs; // positive → too acidic a guess, raise pH
    if (f > 0) lo = ph; else hi = ph;
  }
  return (lo + hi) / 2;
}
// 25 mL of 0.10 M acid titrated with 0.10 M NaOH
const titr = (V, pKa = PKA_ACETIC) => { const Vt = (25 + V) / 1000; return phOf({ Ca: (0.1 * 0.025) / Vt, pKa, Cb: (0.1 * V) / 1000 / Vt }); };

// ---------- indicator colours ----------
const mixc = (a, b, f) => `color-mix(in srgb, ${b} ${fix(Math.max(0, Math.min(1, f)) * 100, 0)}%, ${a})`;
const INDICATORS = [
  ["naranja de metilo", 3.7, '#d7301f', '#f2c12e'],
  ["azul de bromotimol", 7.1, '#e3c62a', '#2f5bd3'],
  ["fenolftaleína", 9.3, 'rgba(255,255,255,0.0)', '#d6338a'],
];
const indColour = ([, pk, a, b], ph) => mixc(a, b, 1 / (1 + 10 ** (pk - ph)));
// red cabbage: a rough colour scale through the pH range
const CABBAGE = [[1, '#c0143c'], [3, '#d6338a'], [5, '#8e3fa8'], [7, '#5b4fc4'], [8, '#2f6fd3'], [10, '#2aa36b'], [12, '#c9c62a'], [14, '#e8d23a']];
function cabbage(ph) {
  for (let i = 1; i < CABBAGE.length; i++) if (ph <= CABBAGE[i][0]) { const [x0, c0] = CABBAGE[i - 1], [x1, c1] = CABBAGE[i]; return mixc(c0, c1, (ph - x0) / (x1 - x0)); }
  return CABBAGE[CABBAGE.length - 1][1];
}
const tube = (plot, s, x, colour, label) => {
  const x0 = plot.X(x - 0.55), x1 = plot.X(x + 0.55), top = plot.Y(4.6), bot = plot.Y(0.9), mid = plot.Y(3.4);
  return [
    s('path', { d: `M${x0} ${mid}V${bot - 20}A${(x1 - x0) / 2} ${(x1 - x0) / 2} 0 0 0 ${x1} ${bot - 20}V${mid}Z`, style: `fill:${colour}` }),
    s('path', { d: `M${x0} ${top}V${bot - 20}A${(x1 - x0) / 2} ${(x1 - x0) / 2} 0 0 0 ${x1} ${bot - 20}V${top}`, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2.5 }),
    label ? s('text', { x: (x0 + x1) / 2, y: plot.Y(0.25), 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-2);${FS(12)}`, text: label }) : null,
  ];
};

// ---------- glycine's charge ----------
const glyCharge = (ph) => 1 / (1 + 10 ** (ph - 2.34)) - 1 / (1 + 10 ** (9.6 - ph));
// ---------- carbonate in seawater (pKa1 5.9, pKa2 9.0) ----------
function carb(ph) {
  const h = 10 ** -ph, k1 = 10 ** -5.9, k2 = 10 ** -9.0, d = h * h + k1 * h + k1 * k2;
  return [(h * h) / d, (k1 * h) / d, (k1 * k2) / d];
}

// a curly-arrow proton transfer: water takes the proton from HCl
const PT = {
  atoms: [['O', 160, 130, { lp: 2 }], ['H', 110, 190], ['H', 210, 190], ['H', 330, 130], ['Cl', 420, 130, { lp: 3 }]],
  bonds: [[0, 1, 1], [0, 2, 1], [3, 4, 1]],
  answer: [['lp:0', 'a:3'], ['b:3-4', 'a:4']],
  product: { atoms: [['O', 180, 130, { q: 1, lp: 1 }], ['H', 130, 190], ['H', 230, 190], ['H', 270, 85], ['Cl', 440, 130, { q: -1, lp: 4 }]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]] },
};

// ---------- the proton relay: an extra proton's charge hops along a chain of hydrogen-bonded water ----------
const RELAY_SM = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const RELAY_O = [0, 1, 2, 3, 4].map((k) => [1.15 + 1.92 * k, k % 2 ? 3.65 : 2.75]);
const relayHop = (k, t) => RELAY_SM((t - (1.2 + 1.1 * k)) / 0.55);

// ---------- the same acid dropped into water and into an acetate buffer (1 L each, 8 mmol HA + 8 mmol A−) ----------
const BUF_SM = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const BUF_DROPS = [1, 2.6, 4.2, 5.8]; // each drop is 1 mmol of strong acid
const BUF_SPOTS = (() => {
  const spots = [];
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) spots.push([5.9 + i * 1.0 + (j % 2) * 0.4, 0.9 + j * 0.85, (i + j) % 2 === 1]);
  return spots; // [x, y, starts as A−]
})();
// which A− each drop lands on
const BUF_TARGET = BUF_SPOTS.map((q, k) => k).filter((k) => BUF_SPOTS[k][2]).slice(0, 4);
const bufAdded = (t) => BUF_DROPS.filter((d) => t >= d + 0.9).length;

// ---------- 25 mL of 0.10 M acetic acid titrated with 0.10 M NaOH, solved exactly by charge balance ----------
const titPH = (vb) => {
  const Ka = 10 ** -4.76, Kw = 1e-14, V = 25 + vb, ct = (0.1 * 25) / V, na = (0.1 * vb) / V;
  let lo = 0, hi = 14;
  for (let k = 0; k < 60; k++) {
    const pH = (lo + hi) / 2, h = 10 ** -pH;
    const excess = na + h - (ct * Ka) / (Ka + h) - Kw / h; // positive: too many + charges, so the true pH is higher
    if (excess > 0) lo = pH; else hi = pH;
  }
  return (lo + hi) / 2;
};
const titV = (t) => Math.min(40, Math.max(0, (t - 0.5) * 3.2));

export default {
  id: 'acids',
  subject: 'physics',
  title: "Ácidos, bases y disoluciones tampón",
  level: "Intermedio",
  cover: 'acids',
  tagline: "Intercambios de protones, ácidos débiles, disoluciones tampón que mantienen estable el pH, indicadores y un océano acidificante.",
  description: r`Un ácido es un donante de protones y una base un aceptor de protones: dibuja el intercambio con flechas curvas y encuentra los pares conjugados. Luego vaya más allá de los ácidos fuertes: calcule el pH del vinagre, construya una disolución tampón que mantenga la sangre a un pH de 7,4, combata una corriente de ácido con capacidad amortiguadora, encuentre un pKa a partir de una curva de titulación, elija el indicador correcto, siga la carga de un aminoácido a medida que cambia el pH y vea qué le está haciendo el dióxido de carbono adicional al mar.`,
  prereq: "Reacciones químicas, y Equilibrio químico",
  chapters: [
    {
      title: "Intercambios de protones",
      summary: "Qué hace que un ácido sea ácido.",
      lessons: [
        {
          id: 'bronsted',
          title: "Intercambios de protones",
          summary: "Donantes y aceptantes",
          icon: 'link',
          steps: [
            {
              type: 'explain',
              title: "Pasando un protón",
              body: r`Un átomo de hidrógeno despojado de su electrón es un **protón** desnudo, $\mathrm{H^+}$. Brønsted y Lowry (1923) definieron los ácidos y las bases por lo que hacen con ellos:
- un **ácido** dona un protón,
- una **base** acepta uno, usando un par solitario.

Cuando el cloruro de hidrógeno se encuentra con el agua, el oxígeno del agua utiliza un par solitario para capturar el protón, y los electrones del enlace H-Cl se quedan atrás en el cloro. Los químicos dibujan esto con **flechas curvas**, cada una de las cuales muestra un par de electrones que se mueven desde donde está hacia donde va.`,
            },
            {
              type: 'interactive',
              title: "Dibuja el intercambio",
              prompt: r`Dibuja dos flechas curvas: toca un par libre (o un enlace) donde comienzan los electrones y luego el átomo hacia el que se mueven. Primero, el par solitario del oxígeno ataca al protón; en segundo lugar, los electrones del enlace H-Cl pasan al cloro.`,
              widget: arrows({ ...PT, h: 250, hints: { 'lp:4>a:3': "El cloro conserva sus electrones; es el oxígeno del agua el que atrapa el protón.", 'b:3-4>a:3': "Los electrones del enlace H-Cl salen con el cloro, no con el protón." } }),
              explain: r`$\mathrm{H_2O + HCl \to H_3O^+ + Cl^-}$. El oxígeno gana un tercer enlace y se vuelve positivo (el ion **hidronio**); el cloro sale con el par de enlaces como cloruro. Un "$\mathrm{H^+}$ libre" nunca flota realmente en el agua: siempre está unido a una molécula de agua.`,
            },
            { /*chemanim:acids.bronsted*/
              type: 'explain',
              kicker: "Explora",
              title: "Una carrera de relevos por los protones",
              body: r`En el agua, cada molécula está unida por enlaces de hidrógeno a sus vecinas. Comience con un ion hidronio en el extremo izquierdo de una cadena. Observa los hidrógenos entre los oxígenos: cada uno sólo se desplaza un corto tramo a lo largo de su enlace de hidrógeno.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0.8, ymax: 5.4, grid: false, axes: false, height: 250,
                animate: { param: 't', speed: 0.8, max: 7.5, loop: false },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [], t = p.t;
                  const atoms = [], bonds = [];
                  const addH = (x, y, ox, oy, solid) => { bonds.push([ox, oy, x, y, solid]); atoms.push([x, y, 'H']); };
                  RELAY_O.forEach(([ox, oy], k) => {
                    const up = k % 2 ? 1 : -1;
                    if (k === 0) { addH(ox - 0.45, oy + 0.48, ox, oy, true); addH(ox - 0.45, oy - 0.48, ox, oy, true); }
                    else if (k === 4) { addH(ox + 0.45, oy + 0.48, ox, oy, true); addH(ox + 0.45, oy - 0.48, ox, oy, true); }
                    else addH(ox, oy + up * 0.66, ox, oy, true);
                    if (k < 4) {
                      // the hydrogen between O(k) and O(k+1) slides across during hop k
                      const [nx, ny] = RELAY_O[k + 1], f = 0.35 + 0.3 * relayHop(k, t);
                      const hx = ox + (nx - ox) * f, hy = oy + (ny - oy) * f;
                      bonds.push([ox, oy, hx, hy, f < 0.5]);
                      bonds.push([nx, ny, hx, hy, f >= 0.5]);
                      atoms.push([hx, hy, 'H']);
                    }
                  });
                  for (const [x1, y1, x2, y2, solid] of bonds) out.push(s('line', { x1: X(x1), y1: Y(y1), x2: X(x2), y2: Y(y2), stroke: 'var(--ink)', 'stroke-opacity': solid ? 0.7 : 0.45, 'stroke-width': solid ? 4 : 2, 'stroke-dasharray': solid ? null : '3 4' }));
                  for (const [x, y] of atoms) {
                    out.push(s('circle', { cx: X(x), cy: Y(y), r: 10, fill: 'var(--card)', stroke: 'var(--ink-3)', 'stroke-width': 1.8 }));
                    out.push(s('text', { x: X(x), y: Y(y) + 4.5, 'text-anchor': 'middle', class: 'lbl', style: FS(11), text: 'H' }));
                  }
                  // which oxygen carries three hydrogens (and the + charge) right now
                  let at = 0;
                  for (let k = 0; k < 4; k++) if (relayHop(k, t) >= 0.5) at = k + 1;
                  RELAY_O.forEach(([ox, oy], k) => {
                    out.push(s('circle', { cx: X(ox), cy: Y(oy), r: 16, fill: k === at ? 'var(--coral)' : 'var(--coral-soft)', stroke: 'var(--coral)', 'stroke-width': 2 }));
                    out.push(s('text', { x: X(ox), y: Y(oy) + 5, 'text-anchor': 'middle', class: 'lbl', style: `fill:${k === at ? '#fff' : 'var(--ink)'};${FS(14)}`, text: 'O' }));
                  });
                  const [cx, cy] = RELAY_O[at];
                  out.push(s('text', { x: X(cx), y: Y(cy + (at % 2 ? -0.95 : 0.95)) + 5, 'text-anchor': 'middle', class: 'lbl halo-text', style: `fill:var(--coral);${FS(14)}`, text: 'H₃O⁺' }));
                  return out;
                },
                readout: (p) => (p.t < 1.2 ? "La molécula de la izquierda es H₃O⁺: tres hidrógenos y la carga +." : p.t < 5.8 ? "Cada hidrógeno salta un pequeño paso; la carga + corre a lo largo de la cadena." : "Ahora la molécula de la derecha es H₃O⁺. Ningún átomo viajó muy lejos."),
              },
              after: r`La carga positiva cruzó toda la cadena, pero cada hidrógeno se movió sólo alrededor de una décima de nanómetro, de un oxígeno al siguiente. Esta transferencia (el **mecanismo de Grotthuss**, propuesto en 1806) es la razón por la cual el ácido clorhídrico conduce la electricidad más de tres veces mejor que el agua salada de la misma concentración: $\mathrm{H^+}$ no tiene que empujar a través del agua, sino que pasa a lo largo de ella.`,
            },
            {
              type: 'explain',
              title: "Pares conjugados",
              body: r`Toda reacción ácido-base tiene dos pares que se diferencian en un protón. El HCl pierde un protón para convertirse en $\mathrm{Cl^-}$, su **base conjugada**; $\mathrm{H_2O}$ gana uno para convertirse en $\mathrm{H_3O^+}$, su **ácido conjugado**:
$$\underbrace{\mathrm{HCl}}_{\text{ácido}} + \underbrace{\mathrm{H_2O}}_{\text{base}} \to \underbrace{\mathrm{H_3O^+}}_{\text{ácido conj.}} + \underbrace{\mathrm{Cl^-}}_{\text{base conj.}}$$
Cuanto más fuerte es un ácido, más débil es su base conjugada: el cloruro casi no tiene necesidad de recuperar un protón.`,
            },
            {
              type: 'mcq',
              title: "Amoníaco como base",
              prompt: r`En $\mathrm{NH_3 + H_2O \rightleftharpoons NH_4^+ + OH^-}$, ¿cuál es el ácido conjugado del amoníaco?`,
              choices: [
                { t: r`$\mathrm{NH_4^+}$`, ok: true },
                { t: r`$\mathrm{OH^-}$`, why: "El hidróxido es la base conjugada del agua (el agua perdió un protón)." },
                { t: r`$\mathrm{H_2O}$`, why: "El agua es aquí el ácido: le da el protón al amoníaco." },
              ],
              explain: r`El amoníaco acepta un protón con su par solitario y se convierte en amonio. Aquí el agua actúa como **ácido**, mientras que con HCl actúa como base.`,
            },
            {
              type: 'mcq',
              title: "Ambos a la vez",
              prompt: "El agua puede ser un ácido o una base dependiendo de su pareja. ¿Qué implica eso para el agua pura?",
              choices: [
                { t: "Algunas moléculas de agua se pasan protones entre sí: H₂O + H₂O ⇌ H₃O⁺ + OH⁻", ok: true },
                { t: "El agua pura no contiene iones en absoluto.", why: "El agua pura conduce la electricidad muy ligeramente debido a esos pocos iones." },
                { t: "El agua siempre es neutra, por lo que no puede reaccionar consigo misma.", why: "Neutro significa cantidades iguales de H₃O⁺ y OH⁻, no ninguna." },
              ],
              explain: r`**Autoionización** del agua: $K_w = [\mathrm{H_3O^+}][\mathrm{OH^-}] = 1.0 \times 10^{-14}$ a 25 °C. En agua pura ambos son $10^{-7}$ M, por eso el pH neutro es 7.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Encuentra el protón ácido.",
              prompt: r`En el ácido acético, aprovecha el hidrógeno que se desprende cuando actúa como ácido.`,
              widget: pick({ smiles: 'CC(=O)O', explicitH: true, pick: 'H', h: 250, bond: 78, answer: [7], extraMsg: "Los hidrógenos del carbono son muy difíciles de eliminar.", missMsg: "Busque el hidrógeno sobre el oxígeno." }),
              explain: r`El H sobre el oxígeno. Su base conjugada, el acetato, distribuye la carga negativa sobre ambos oxígenos mediante resonancia (ver Enlace químico), lo que hace que la cesión de ese protón sea mucho más fácil. Los hidrógenos unidos al carbono permanecen ahí.`,
            },
          ],
          recap: [
            "Ácido: donante de protones. Base: aceptor de protones (utiliza un par solitario).",
            "Los pares conjugados difieren en un H⁺; ácido fuerte ↔ base conjugada débil.",
            "El agua es ambas cosas: Kw = [H₃O⁺][OH⁻] = 10⁻¹⁴.",
          ],
        },
        {
          id: 'strength',
          title: "Fuerte y débil",
          summary: "¿Cómo se ionizan completamente los ácidos?",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Todo o un poco",
              body: r`Un **ácido fuerte** (HCl, $\mathrm{HNO_3}$ y el primer protón de $\mathrm{H_2SO_4}$) cede prácticamente todos los protones al agua. Un **ácido débil** como el ácido acético sólo lo hace en parte: un equilibrio
$$\mathrm{HA + H_2O \rightleftharpoons H_3O^+ + A^-} \qquad K_a = \frac{[\mathrm{H_3O^+}][\mathrm{A^-}]}{[\mathrm{HA}]}$$
Los químicos suelen citar $\mathrm{p}K_a = -\log_{10} K_a$: cuanto **más pequeño** es el $\mathrm pK_a$, **más fuerte** el ácido. Deslícelo y observe una solución de 0,10 M:`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 3, ymin: 0, ymax: 0.1, grid: false, height: 280, padB: 50, padL: 58,
                axes: { xticks: 0, yticks: 0.025, ylabel: "concentración (M)", yAt: 0 },
                params: { pk: { min: -2, max: 10, step: 0.5, value: 4.5, label: 'pKa', format: (v) => fix(v, 1) } },
                under: ({ plot, p, s }) => {
                  const H = 10 ** -phOf({ Ca: 0.1, pKa: p.pk }), A = (0.1 * 10 ** -p.pk) / (10 ** -p.pk + H), HA = 0.1 - A;
                  return [[HA, 'blue'], [A, 'coral'], [H, 'violet']].map(([v, c], j) => s('rect', { x: plot.X(j + 0.25), y: plot.Y(v), width: plot.X(0.5) - plot.X(0), height: plot.Y(0) - plot.Y(v), rx: 5, class: `fl-${c}` }));
                },
                extra: ({ plot, s }) => ['HA', 'A⁻', 'H₃O⁺'].map((t, j) => s('text', { x: plot.X(j + 0.5), y: plot.bottom + 22, 'text-anchor': 'middle', class: 'lbl', style: FS(15), text: t })),
                readout: (p) => { const ph = phOf({ Ca: 0.1, pKa: p.pk }); const A = 10 ** -p.pk / (10 ** -p.pk + 10 ** -ph); return `${fix(A * 100, 1)}% ionizado · pH ${fix(ph, 2)}`; },
              },
            },
            {
              type: 'mcq',
              title: "¿Cuál es más fuerte?",
              prompt: "El ácido fórmico (en picaduras de hormigas) tiene pKa 3,75; El ácido acético (vinagre) tiene pKa 4,76. ¿Cuál es el ácido más fuerte?",
              choices: [
                { t: "ácido fórmico", ok: true },
                { t: "ácido acético", why: "Un pKa mayor significa un Ka menor: un ácido más débil." },
                { t: "Son igualmente fuertes", why: "Una unidad de pKa es un factor de 10 en Ka." },
              ],
              explain: r`$\mathrm pK_a$ inferior = más fuerte. Una diferencia de aproximadamente 1 unidad significa que el $K_a$ del ácido fórmico es aproximadamente diez veces mayor.`,
            },
            {
              type: 'numeric',
              title: "De pKa a Ka",
              prompt: r`El $\mathrm pK_a$ del ácido acético es 4,76. ¿Cuál es su $K_a$? (Escríbalo como 1.2e-5.)`,
              answer: 1.74e-5,
              relTol: 0.02,
              explain: r`$K_a = 10^{-4.76} = 1.74 \times 10^{-5}$.`,
            },
            {
              type: 'mcq',
              title: "Fuerte no está concentrado",
              prompt: "¿Qué afirmación es correcta?",
              choices: [
                { t: "Una solución diluida de un ácido fuerte puede ser menos ácida que un ácido débil concentrado.", ok: true },
                { t: "Los ácidos fuertes siempre son más ácidos que los ácidos débiles.", why: "La fuerza se refiere a la fracción ionizada; La concentración es la cantidad de ácido que hay." },
                { t: "\"Fuerte\" y \"concentrado\" significan lo mismo", why: "Fuerte = completamente ionizado. Concentrado = mucho ácido por litro." },
              ],
              explain: r`$10^{-5}$ M HCl tiene pH 5; El ácido acético 1 M tiene un pH de aproximadamente 2,4. "Fuerte" describe cuán completamente se ioniza el ácido, no cuánto hay.`,
            },
            {
              type: 'order',
              kicker: "Reto",
              title: "Clasificar los ácidos",
              prompt: "Ordene estos ácidos del más fuerte al más débil.",
              items: ["Ácido clorhídrico (pKa ≈ −6)", "Ácido fosfórico (pKa 2,1)", "Ácido acético (pKa 4,76)", "Ácido carbónico (pKa 6,35)", "Ión amonio (pKa 9,25)"],
              explain: r`El $\mathrm pK_a$ más pequeño primero. El ion amonio también es un ácido (muy débil): es el ácido conjugado del amoníaco.`,
            },
          ],
          recap: [
            "Los ácidos fuertes se ionizan completamente; Los ácidos débiles establecen un equilibrio con Ka.",
            "pKa = −log Ka: pKa más pequeño, ácido más fuerte.",
            "Fuerza ≠ concentración.",
          ],
        },
        {
          id: 'weak-ph',
          title: "El pH del vinagre",
          summary: "Calcular el pH ácido débil",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              title: "Una pequeña x",
              body: r`Para un ácido débil en la concentración $C$, deje que $x$ se ionice: $[\mathrm{H_3O^+}] = [\mathrm{A^-}] = x$ y $[\mathrm{HA}] = C - x$. entonces
$$K_a = \frac{x^2}{C - x} \approx \frac{x^2}{C} \quad\Rightarrow\quad x \approx \sqrt{K_a C}$$
La aproximación funciona cuando sólo un pequeño porcentaje se ioniza, lo que ocurre con la mayoría de los ácidos débiles.`,
            },
            {
              type: 'numeric',
              title: "Vinagre",
              prompt: r`El vinagre es aproximadamente 0,85 M de ácido acético ($K_a = 1.74 \times 10^{-5}$). Estima su pH (dos decimales).`,
              answer: 2.42,
              tol: 0.03,
              wrong: [{ v: 0.07, why: r`Ese es el pH si fuera un ácido fuerte a 0,85 M. Utilice $x = \sqrt{K_a C}$.` }],
              explain: r`$x = \sqrt{1.74 \times 10^{-5} \times 0.85} = 3.85 \times 10^{-3}$ M, entonces pH $= -\log(3.85 \times 10^{-3}) \approx 2.42$. Sólo el 0,45% del ácido está ionizado.`,
            },
            {
              type: 'explain',
              title: "Fuerte versus débil en un gráfico",
              body: r`Aquí se muestra el pH frente a la concentración de un ácido fuerte (HCl) y uno débil (ácido acético). Diluirlo diez veces aumenta el pH de un ácido fuerte en una unidad entera, pero el de un ácido débil en sólo media unidad aproximadamente, porque la dilución induce a que se ionice una mayor cantidad.`,
              widget: {
                kind: 'graph', xmin: -4, xmax: 0, ymin: 0, ymax: 5, height: 300, grid: false,
                axes: { xticks: 1, yticks: 1, xlabel: "concentración (M)", ylabel: 'pH', yAt: 0, xAt: -4, xfmt: (v) => sig(10 ** v, 1) },
                curves: [{ f: (x) => phOf({ Cs: 10 ** x }), color: 'coral' }, { f: (x) => phOf({ Ca: 10 ** x, pKa: PKA_ACETIC }), color: 'blue' }],
                extra: ({ plot, s }) => [s('text', { x: plot.X(-1.2), y: plot.Y(0.6), class: 'lbl halo-text', style: `fill:var(--coral);${FS(14)}`, text: "HCl (fuerte)" }), s('text', { x: plot.X(-3.6), y: plot.Y(4.4), class: 'lbl halo-text', style: `fill:var(--blue);${FS(14)}`, text: "ácido acético (débil)" })],
              },
            },
            {
              type: 'numeric',
              title: "Trabajar al revés",
              prompt: r`Una solución 0,10 M de un ácido débil tiene un pH de 3,00. Usando $K_a \approx x^2 / C$, ¿cuál es su $\mathrm pK_a$?`,
              answer: 5,
              tol: 0.05,
              wrong: [{ v: 3, why: "El pH y el pKa son cosas diferentes. Encuentra x = 10⁻³, luego Ka = x²/C." }],
              explain: r`$x = 10^{-3}$, entonces $K_a = (10^{-3})^2 / 0.10 = 10^{-5}$ y $\mathrm pK_a = 5.0$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una base débil",
              prompt: r`El amoníaco es una base débil: $\mathrm{NH_3 + H_2O \rightleftharpoons NH_4^+ + OH^-}$, $K_b = 1.8 \times 10^{-5}$. ¿Cuál es el pH del amoníaco 0,10 M? (Encuentra $[\mathrm{OH^-}]$ de la misma manera, entonces pH = 14 − pOH).`,
              answer: 11.13,
              tol: 0.03,
              wrong: [{ v: 2.87, why: "Ese es el pOH. Réstalo de 14." }],
              explain: r`$[\mathrm{OH^-}] = \sqrt{1.8 \times 10^{-6}} = 1.34 \times 10^{-3}$, pH $= 2.87$, pH $= 11.13$. Los limpiadores domésticos con amoníaco son más concentrados y tienen un pH de alrededor de 11,5.`,
            },
          ],
          recap: [
            "Ácido débil: [H₃O⁺] ≈ √(Ka·C).",
            "El pH de los ácidos débiles aumenta sólo ~0,5 por cada dilución diez veces mayor.",
            "Bases débiles: mismo método para [OH⁻], luego pH = 14 − pOH.",
          ],
        },
      ],
    },
    {
      title: "Disoluciones tampón",
      summary: "Mantener el pH estable.",
      lessons: [
        {
          id: 'buffers',
          title: "Disoluciones tampón",
          summary: "Un ácido débil y su compañero.",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Amortiguadores para pH",
              body: r`A **disolución tampón** es una mezcla de un ácido débil HA y su base conjugada $\mathrm{A^-}$. Añade ácido fuerte y $\mathrm{A^-}$ lo limpia; agregue una base fuerte y HA la neutraliza. De cualquier manera, el pH apenas se mueve. Al reorganizar $K_a$ se obtiene la **ecuación de Henderson-Hasselbalch**:
$$\mathrm{pH} = \mathrm pK_a + \log_{10}\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}$$
Con cantidades iguales de cada uno, pH = $\mathrm pK_a$.`,
            },
            { /*chemanim:acids.buffers*/
              type: 'explain',
              kicker: "Explora",
              title: "Mismo ácido, dos vasos.",
              body: r`Dos vasos de precipitados de un litro cada uno: a la izquierda agua pura, a la derecha un acetato disolución tampón (8 mmol de ácido acético HA y 8 mmol de acetato $\mathrm{A^-}$). Vierta el mismo ácido fuerte en ambos, 1 mmol a la vez.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5.6, grid: false, axes: false, height: 290,
                animate: { param: 't', speed: 0.7, max: 7.5, loop: false },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [], t = p.t;
                  for (const [x0, x1, name] of [[0.3, 4.6, "agua"], [5.4, 9.7, "disolución tampón"]]) {
                    out.push(s('rect', { x: X(x0), y: Y(4.2), width: X(x1) - X(x0), height: Y(0.4) - Y(4.2), fill: 'var(--blue)', opacity: 0.1 }));
                    out.push(s('path', { d: `M${X(x0)} ${Y(4.6)}V${Y(0.4)}H${X(x1)}V${Y(4.6)}`, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2.5 }));
                    out.push(s('text', { x: X((x0 + x1) / 2), y: Y(5.15), 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-2);${FS(13)}`, text: name }));
                  }
                  const pill = (x, y, txt, fill, stroke) => {
                    out.push(s('rect', { x: X(x) - 17, y: Y(y) - 11, width: 34, height: 22, rx: 11, fill, stroke, 'stroke-width': 1.8 }));
                    out.push(s('text', { x: X(x), y: Y(y) + 4.5, 'text-anchor': 'middle', class: 'lbl', style: FS(11), text: txt }));
                  };
                  // buffer: HA and A−; an A− that catches a drop becomes HA
                  BUF_SPOTS.forEach(([x, y, isA], k) => {
                    const di = BUF_TARGET.indexOf(k), caught = di >= 0 && t >= BUF_DROPS[di] + 0.9;
                    const jx = x + 0.06 * Math.sin(1.7 * t + k), jy = y + 0.05 * Math.cos(1.3 * t + 2 * k);
                    if (isA && !caught) pill(jx, jy, 'A⁻', 'var(--coral-soft)', 'var(--coral)');
                    else pill(jx, jy, 'HA', 'var(--blue-soft)', 'var(--blue)');
                  });
                  // the drops: falling, then either caught (buffer) or left free (water)
                  BUF_DROPS.forEach((d, i) => {
                    if (t < d) return;
                    const f = BUF_SM((t - d) / 0.9);
                    const [tx, ty] = BUF_SPOTS[BUF_TARGET[i]];
                    if (f < 1) pill(tx + 0.0, 5.0 + (ty + 0.35 - 5.0) * f, 'H⁺', 'var(--amber)', 'var(--warn)');
                    const wx = 0.9 + i * 1.05, wy = 5.0 + (1.2 + (i % 2) * 1.3 - 5.0) * f;
                    pill(wx + 0.08 * Math.sin(2 * t + i), wy, 'H⁺', 'var(--amber)', 'var(--warn)');
                  });
                  return out;
                },
                readout: (p) => {
                  const n = bufAdded(p.t);
                  const water = n ? -Math.log10(n * 1e-3) : 7, buf = 4.76 + Math.log10((8 - n) / (8 + n));
                  return `ácido añadido: ${n} mmol · pH del agua ${fix(water, 2)} · disolución tampón pH ${fix(buf, 2)}`;
                },
              },
              after: r`En el agua, cada gota de ácido permanece libre, por lo que 1 mmol eleva el pH de 7,00 a 3,00. En la disolución tampón, cada $\mathrm{H^+}$ es atrapado por un acetato y se convierte en ácido acético; sólo cambia la **proporción** $[\mathrm{A^-}]/[\mathrm{HA}]$, de 8:8 a 4:12, y el pH baja apenas de 4,76 a 4,28. El disolución tampón sigue funcionando hasta que se le acaba el acetato.`,
            },
            {
              type: 'numeric',
              title: "Un acetato disolución tampón",
              prompt: r`Una disolución tampón tiene acetato de sodio 0,20 M y ácido acético 0,10 M ($\mathrm pK_a$ 4,76). ¿Cuál es su pH?`,
              answer: 5.06,
              tol: 0.01,
              wrong: [{ v: 4.46, why: "La relación es base sobre ácido: log(0,20/0,10) = +0,30." }],
              explain: r`$4.76 + \log_{10}(0.20/0.10) = 4.76 + 0.30 = 5.06$.`,
            },
            {
              type: 'interactive',
              title: "Disolución tampón de sangre",
              prompt: r`La sangre está amortiguada por ácido carbónico y bicarbonato, con un $\mathrm pK_a$ efectivo de 6,1. Establezca la proporción de bicarbonato a ácido que proporcione un pH saludable de 7,40.`,
              widget: {
                kind: 'graph', xmin: -1, xmax: 2, ymin: 5, ymax: 8, height: 300, grid: false,
                axes: { xticks: 1, yticks: 0.5, xlabel: '[HCO₃⁻] ÷ [H₂CO₃]', ylabel: 'pH', yAt: 5, xAt: -1, xfmt: (v) => sig(10 ** v, 1) },
                params: { lr: { min: -1, max: 2, step: 0.01, value: 0, label: "proporción", format: (v) => `${fix(10 ** v, 1)} : 1` } },
                curves: [{ f: (x) => 6.1 + x, color: 'blue' }, { f: () => 7.4, color: 'muted', dash: true }],
                points: [{ x: (p) => p.lr, y: (p) => 6.1 + p.lr, color: 'coral' }],
                readout: (p) => `pH**${fix(6.1 + p.lr, 2)}**`,
                goal: (p) => (Math.abs(6.1 + p.lr - 7.4) <= 0.015 ? true : { ok: false, msg: 6.1 + p.lr < 7.4 ? "Demasiado ácido: más bicarbonato." : "Demasiado básico: menos bicarbonato." }),
                solution: { lr: 1.3 },
              },
              explain: r`$7.40 = 6.1 + \log r$ da $r = 10^{1.3} \approx 20$: veinte bicarbonatos por cada ácido carbónico. Tus pulmones sintonizan el ácido carbónico (al exhalar $\mathrm{CO_2}$) y tus riñones sintonizan el bicarbonato, manteniendo la sangre entre 7,35 y 7,45.`,
            },
            {
              type: 'mcq',
              title: "Elige una disolución tampón",
              prompt: "Para hacer una disolución tampón a pH 7,2 para un experimento de biología, ¿qué ácido débil deberías elegir?",
              choices: [
                { t: "Fosfato dihidrógeno, pKa 7,21", ok: true },
                { t: "Ácido acético, pKa 4,76", why: "Una disolución tampón funciona mejor dentro de aproximadamente 1 unidad de su pKa." },
                { t: "Amonio, pKa 9,25", why: "Demasiado lejos de 7,2: necesitarías una proporción extrema." },
              ],
              explain: r`Elige $\mathrm pK_a$ cerca del pH objetivo, de modo que las formas ácida y básica estén en cantidades similares y ambas estén listas para absorber una alteración. En los laboratorios de biología se emplean a menudo disoluciones tampón de fosfato.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Qué proporción?",
              prompt: r`¿Qué proporción $[\mathrm{A^-}]/[\mathrm{HA}]$ forma un acetato disolución tampón de pH 4,00? (Dos decimales).`,
              answer: 0.17,
              tol: 0.01,
              explain: r`$\log r = 4.00 - 4.76 = -0.76$, entonces $r = 10^{-0.76} \approx 0.17$: aproximadamente seis veces más ácido acético que acetato.`,
            },
          ],
          recap: [
            "disolución tampón = ácido débil + su base conjugada.",
            "pH = pKa + log([A⁻]/[HA]); elija pKa cerca del pH objetivo.",
          ],
        },
        {
          id: 'capacity',
          title: "Capacidad de una disolución tampón",
          summary: "¿Cuánto puede soportar una disolución tampón?",
          icon: 'trophy',
          steps: [
            {
              type: 'explain',
              title: "Agua y disolución tampón",
              body: r`Gotear ácido clorhídrico 0,10 M en 100 ml de agua pura y en 100 ml de una disolución tampón a pH 7,4. El pH del agua pura colapsa después de la primera gota; la disolución tampón apenas se mueve hasta que se le acaba la base.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 30, ymin: 1, ymax: 8, height: 320, grid: false,
                axes: { xticks: 5, yticks: 1, xlabel: "ácido añadido (mL)", ylabel: 'pH', yAt: 1, xAt: 0 },
                curves: [{ f: (v) => phOf({ Cs: (0.1 * v) / (100 + v) }), color: 'coral', n: 300 }, { f: (v) => bufPH(0.2, v), color: 'blue', n: 300 }],
                extra: ({ plot, s }) => [s('text', { x: plot.X(12), y: plot.Y(2.4), class: 'lbl halo-text', style: `fill:var(--coral);${FS(14)}`, text: "agua pura" }), s('text', { x: plot.X(3), y: plot.Y(7.65), class: 'lbl halo-text', style: `fill:var(--blue);${FS(14)}`, text: "0.20 M disolución tampón" })],
              },
            },
            {
              type: 'interactive',
              title: "Lo suficientemente fuerte",
              prompt: r`Su disolución tampón (pKa 7,4, ácido y base iguales) debe mantener 100 ml de solución dentro de 0,10 de pH 7,40 cuando se añaden 10 ml de ácido 0,10 M. Encuentra la disolución tampón **más débil** (de menor concentración) que sobreviva.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 15, ymin: 6, ymax: 8, height: 320, grid: false,
                axes: { xticks: 5, yticks: 0.5, xlabel: "ácido añadido (mL)", ylabel: 'pH', yAt: 6, xAt: 0 },
                params: { C: { min: 0.02, max: 0.4, step: 0.01, value: 0.05, label: "disolución tampón", color: 'blue', format: (v) => `${fix(v, 2)} M` } },
                curves: [{ f: (v, p) => bufPH(p.C, v), color: 'blue', n: 200 }, { f: () => 7.3, color: 'muted', dash: true }, { param: { x: () => 10, y: (t) => t, t0: 6, t1: 8 }, color: 'muted', dash: true }],
                points: [{ x: () => 10, y: (p) => bufPH(p.C, 10), color: 'coral' }],
                readout: (p) => `después de 10 ml: pH **${fix(bufPH(p.C, 10), 2)}**`,
                goal: (p) => (bufPH(p.C, 10) >= 7.3 && bufPH(p.C - 0.01, 10) < 7.3 ? true : { ok: false, msg: bufPH(p.C, 10) < 7.3 ? "El pH cae demasiado: se necesita un disolución tampón más fuerte." : "Éste sobrevive, pero uno más débil también lo haría." }),
                solution: { C: 0.18 },
              },
              explain: r`Aproximadamente 0,18 M. La **capacidad** de una disolución tampón crece con su concentración: 10 ml de ácido 0,10 M son 1 mmol de $\mathrm{H^+}$, y la disolución tampón necesita suficiente base para que la conversión de 1 mmol apenas cambie la proporción. Con 9 mmol de cada forma, la proporción va de 9:9 a 8:10, un cambio de pH de $\log(0.8) \approx -0.1$.`,
            },
            {
              type: 'mcq',
              title: "Cuando se agota la reserva",
              prompt: "Sigue agregando ácido a una disolución tampón. ¿Qué pasa finalmente?",
              choices: [
                { t: "Su forma básica se agota y el pH cae repentinamente.", ok: true },
                { t: "Mantiene el pH estable para siempre.", why: "Cada H⁺ consume un A⁻. Cuando la A⁻ desaparece, nada absorbe el ácido." },
                { t: "Se vuelve basico", why: "Agregar ácido solo puede hacerlo más ácido." },
              ],
              explain: r`Cada partícula de la base conjugada puede aceptar un protón. Si se agota esa reserva, el ácido que sigas añadiendo hará bajar el pH con mayor rapidez.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Contar los protones",
              prompt: r`Una disolución tampón contiene 5,0 mmol de acetato y 5,0 mmol de ácido acético. Se añaden 2,0 mmol de HCl. ¿Cuál es el nuevo pH? ($\mathrm pK_a$ 4,76; dos decimales).`,
              answer: 4.39,
              tol: 0.01,
              wrong: [{ v: 4.76, why: "El ácido añadido convierte 2,0 mmol de acetato en ácido acético." }],
              explain: r`Acetato: $5.0 - 2.0 = 3.0$ mmol; ácido acético: $5.0 + 2.0 = 7.0$ mmol. pH $= 4.76 + \log(3/7) = 4.76 - 0.37 = 4.39$. Los mismos 2,0 mmol en 100 ml de agua darían un pH de 1,7.`,
            },
          ],
          recap: [
            "Una disolución tampón amortigua los cambios de pH mientras dispone de las formas ácida y básica de su par conjugado.",
            "La capacidad crece con la concentración.",
            "Cantidades de seguimiento (mmol): el H⁺ agregado convierte el A⁻ en HA.",
          ],
        },
        {
          id: 'titration',
          title: "Titulación de un ácido débil",
          summary: "Lectura de pKa de una curva",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Una curva diferente",
              body: r`Valorar 25 ml de ácido acético 0,10 M con hidróxido de sodio 0,10 M. A diferencia de un ácido fuerte, la curva comienza más arriba, asciende suavemente a través de una larga **región disolución tampón** y luego salta al punto de equivalencia (25 ml), que se encuentra **por encima** de pH 7.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 40, ymin: 0, ymax: 14, height: 320, grid: false,
                axes: { xticks: 5, yticks: 2, xlabel: "NaOH añadido (mL)", ylabel: 'pH', yAt: 0, xAt: 0 },
                curves: [{ f: (v) => titr(v), color: 'blue', n: 400 }, { f: (v) => (v < 25 ? phOf({ Cs: (0.1 * (25 - v)) / (25 + v) }) : phOf({ Cb: (0.1 * (v - 25)) / (25 + v) })), color: 'muted', dash: true, n: 400 }],
                extra: ({ plot, s }) => [s('text', { x: plot.X(1), y: plot.Y(1.4), class: 'lbl halo-text', style: `fill:var(--ink-3);${FS(13)}`, text: "ácido fuerte (discontinuo)" })],
              },
            },
            { /*chemanim:acids.titration*/
              type: 'explain',
              kicker: "Explora",
              title: "Ejecute la titulación",
              body: r`El hidróxido de sodio gotea de la bureta a 25 ml de ácido acético 0,10 M, con unas gotas de fenolftaleína. Observa cómo se dibuja la curva de pH y las barras debajo: cuánto ácido sigue siendo HA y cuánto se ha convertido en acetato, $\mathrm{A^-}$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 6.2, grid: false, axes: false, height: 330,
                animate: { param: 't', speed: 1, max: 13.5, loop: false },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [], vb = titV(p.t), pH = titPH(vb);
                  // burette, a falling drop, the flask
                  out.push(s('rect', { x: X(1.3), y: Y(6.0), width: X(1.7) - X(1.3), height: Y(3.9) - Y(6.0), rx: 3, fill: 'var(--blue)', 'fill-opacity': 0.12 + 0.2 * (1 - vb / 40), stroke: 'var(--ink-3)', 'stroke-width': 2 }));
                  out.push(s('line', { x1: X(1.5), x2: X(1.5), y1: Y(3.9), y2: Y(3.6), stroke: 'var(--ink-3)', 'stroke-width': 3 }));
                  if (vb > 0 && vb < 40) {
                    const f = (p.t * 4) % 1;
                    out.push(s('circle', { cx: X(1.5), cy: Y(3.5 - 1.0 * f), r: 4, fill: 'var(--blue)', opacity: 0.8 }));
                  }
                  const pink = Math.max(0, Math.min(1, (pH - 8.2) / 1.6));
                  const fl = `M${X(1.15)} ${Y(2.45)}L${X(0.45)} ${Y(1.25)}Q${X(0.4)} ${Y(1.05)} ${X(0.65)} ${Y(1.05)}H${X(2.35)}Q${X(2.6)} ${Y(1.05)} ${X(2.55)} ${Y(1.25)}L${X(1.85)} ${Y(2.45)}`;
                  out.push(s('path', { d: `${fl}Z`, fill: 'var(--blue)', opacity: 0.12, stroke: 'none' }));
                  out.push(s('path', { d: `${fl}Z`, style: `fill:color-mix(in srgb, #e0429a ${fix(pink * 75, 0)}%, transparent)`, stroke: 'none' }));
                  out.push(s('path', { d: `${fl}M${X(1.15)} ${Y(2.45)}V${Y(2.85)}M${X(1.85)} ${Y(2.45)}V${Y(2.85)}`, fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 2.5 }));
                  // HA and A− amounts (mmol): 2.5 mmol in total
                  const nA = Math.min(2.5, 0.1 * vb), nHA = 2.5 - nA;
                  for (const [k, n, col, name] of [[0, nHA, 'var(--blue)', 'HA'], [1, nA, 'var(--coral)', 'A⁻']]) {
                    const y = 0.55 - k * 0.42;
                    out.push(s('rect', { x: X(0.75), y: Y(y + 0.13), width: (X(2.45) - X(0.75)) * (n / 2.5), height: Y(0) - Y(0.26), rx: 3, fill: col }));
                    out.push(s('text', { x: X(0.65), y: Y(y) + 4, 'text-anchor': 'end', class: 'lbl', style: `fill:${col};${FS(11)}`, text: name }));
                  }
                  // the curve so far
                  const gx0 = 3.6, gx1 = 9.7, gy0 = 0.6, gy1 = 5.8;
                  const GX = (v) => gx0 + ((gx1 - gx0) * v) / 40, GY = (ph) => gy0 + ((gy1 - gy0) * ph) / 14;
                  out.push(s('path', { d: `M${X(gx0)} ${Y(gy1)}V${Y(gy0)}H${X(gx1)}`, fill: 'none', stroke: 'var(--axis)', 'stroke-width': 1.5 }));
                  for (const ph of [4, 7, 10]) {
                    out.push(s('line', { x1: X(gx0), x2: X(gx1), y1: Y(GY(ph)), y2: Y(GY(ph)), stroke: 'var(--grid)', 'stroke-width': 1 }));
                    out.push(s('text', { x: X(gx0) - 5, y: Y(GY(ph)) + 4, 'text-anchor': 'end', class: 'lbl', style: `fill:var(--ink-3);${FS(11)}`, text: String(ph) }));
                  }
                  for (const v of [12.5, 25]) out.push(s('text', { x: X(GX(v)), y: Y(gy0) + 16, 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--ink-3);${FS(11)}`, text: `${v} mL` }));
                  let d = '';
                  for (let v = 0; v <= vb + 1e-9; v += 0.25) d += `${d ? 'L' : 'M'}${X(GX(v)).toFixed(1)} ${Y(GY(titPH(v))).toFixed(1)}`;
                  if (d) out.push(s('path', { d, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3 }));
                  if (vb >= 12.5) {
                    out.push(s('circle', { cx: X(GX(12.5)), cy: Y(GY(titPH(12.5))), r: 5.5, fill: 'var(--success)' }));
                    out.push(s('text', { x: X(GX(12.5)), y: Y(GY(titPH(12.5))) - 12, 'text-anchor': 'middle', class: 'lbl halo-text', style: `fill:var(--success);${FS(12)}`, text: 'pH = pKa' }));
                  }
                  out.push(s('text', { x: X(gx0), y: Y(gy1) - 6, class: 'lbl', style: `fill:var(--ink-2);${FS(12)}`, text: 'pH' }));
                  return out;
                },
                readout: (p) => {
                  const vb = titV(p.t);
                  return `NaOH añadido: ${fix(vb, 1)} mL · pH ${fix(titPH(vb), 2)}`;
                },
              },
              after: r`A través del largo tramo plano, el matraz contiene tanto {blue:HA} como {coral:$\mathrm{A^-}$}: es una disolución tampón, por lo que cada gota apenas mueve el pH. A mitad de camino, a 12,5 ml, las dos barras son iguales y pH = $\mathrm pK_a$ = 4,76. Cuando se acaba la barra de HA (25 ml), no queda nada para absorber el hidróxido, el pH aumenta y la fenolftaleína se vuelve rosa.`,
            },
            {
              type: 'interactive',
              title: "A mitad de camino",
              prompt: r`En el **punto de media equivalencia**, la mitad del ácido se ha convertido en acetato, por lo que $[\mathrm{A^-}] = [\mathrm{HA}]$ y pH = $\mathrm pK_a$. Arrastra a lo largo de la curva hasta ese punto.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 40, ymin: 0, ymax: 14, height: 320, grid: false,
                axes: { xticks: 5, yticks: 2, xlabel: "NaOH añadido (mL)", ylabel: 'pH', yAt: 0, xAt: 0 },
                params: { V: { min: 0, max: 40, step: 0.25, value: 3, slider: false } },
                curves: [{ f: (v) => titr(v), color: 'blue', n: 400 }],
                points: [{ x: (p) => p.V, y: (p) => titr(p.V), color: 'coral', drag: { fn: (x) => ({ V: x }) }, ariaLabel: "Volumen agregado" }],
                readout: (p) => `${fix(p.V, 2)} mL agregado · pH ${fix(titr(p.V), 2)}`,
                goal: (p) => (Math.abs(p.V - 12.5) <= 0.25 ? true : { ok: false, msg: "La equivalencia es de 25 ml: la mitad de eso." }),
                solution: { V: 12.5 },
              },
              explain: r`A 12,5 ml, el pH es 4,76: el $\mathrm pK_a$ del ácido acético, leído directamente en la curva. Así se miden los valores de $\mathrm pK_a$.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué por encima de 7?",
              prompt: "¿Por qué el pH en el punto de equivalencia es aproximadamente 8,7 y no 7?",
              choices: [
                { t: "Todo el ácido se ha convertido en acetato, una base débil que toma protones del agua.", ok: true },
                { t: "Se agregó demasiado NaOH", why: "En equivalencia se ha añadido exactamente lo suficiente." },
                { t: "El ácido acético es una base.", why: "Es la base conjugada, el acetato, la que hace que la solución sea básica." },
              ],
              explain: r`$\mathrm{CH_3COO^- + H_2O \rightleftharpoons CH_3COOH + OH^-}$. La solución de acetato de sodio es ligeramente básica. Es importante elegir un indicador que cambie de color cerca de pH 8,7 (próxima lección).`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un ácido desconocido",
              prompt: r`Un ácido débil desconocido necesita 18,0 ml de base para alcanzar la equivalencia. Al agregar 9,0 ml, el medidor de pH marca 3,86. ¿Cuál es el $\mathrm pK_a$ del ácido?`,
              answer: 3.86,
              tol: 0.01,
              explain: r`9,0 ml es la mitad de 18,0 ml, por lo que este es el punto de media equivalencia y pH = $\mathrm pK_a$ = 3,86, cercano al ácido láctico (3,86), el ácido de la leche agria.`,
            },
          ],
          recap: [
            "Titulación con ácido débil: región disolución tampón, luego un salto; equivalencia pH > 7.",
            "A la mitad de equivalencia, pH = pKa.",
          ],
        },
      ],
    },
    {
      title: "Ácidos en todas partes",
      summary: "Color, vida y océano.",
      lessons: [
        {
          id: 'indicators',
          title: "Indicadores",
          summary: "Moléculas que cambian de color.",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              title: "Un ácido que cambia de color.",
              body: r`Un **indicador** es en sí mismo un ácido débil cuya forma ácida HIn y forma básica $\mathrm{In^-}$ tienen colores diferentes. Cambia en un rango de aproximadamente 2 unidades de pH alrededor de su $\mathrm pK_a$. Desliza el pH:`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5, grid: false, axes: false, height: 260,
                params: { ph: { min: 1, max: 13, step: 0.1, value: 7, label: 'pH', format: (v) => fix(v, 1) } },
                extra: ({ plot, p, s }) => [
                  ...tube(plot, s, 2, indColour(INDICATORS[0], p.ph), "naranja de metilo"),
                  ...tube(plot, s, 5, indColour(INDICATORS[1], p.ph), "azul de bromotimol"),
                  ...tube(plot, s, 8, `color-mix(in srgb, #d6338a ${fix(100 / (1 + 10 ** (9.3 - p.ph)), 0)}%, #f6f4f2)`, "fenolftaleína"),
                ],
                readout: (p) => `pH ${fix(p.ph, 1)}`,
              },
            },
            {
              type: 'interactive',
              title: "Elige el indicador",
              prompt: r`Está valorando el ácido acético con hidróxido de sodio; el punto de equivalencia está en pH 8,7. Elige el indicador que cambia de color justo en el salto.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 40, ymin: 0, ymax: 14, height: 320, grid: false,
                axes: { xticks: 5, yticks: 2, xlabel: "NaOH añadido (mL)", ylabel: 'pH', yAt: 0, xAt: 0 },
                params: { k: { min: 0, max: 2, step: 1, value: 0, label: "Indicador", format: (v) => INDICATORS[v][0] } },
                under: ({ plot, p, s }) => { const pk = INDICATORS[p.k][1]; return [s('rect', { x: plot.left, y: plot.Y(pk + 1), width: plot.right - plot.left, height: plot.Y(pk - 1) - plot.Y(pk + 1), fill: 'var(--amber)', 'fill-opacity': 0.18 })]; },
                curves: [{ f: (v) => titr(v), color: 'blue', n: 400 }],
                readout: (p) => `${INDICATORS[p.k][0]} cambia entre pH ${fix(INDICATORS[p.k][1] - 1, 1)} y ${fix(INDICATORS[p.k][1] + 1, 1)} (sombreado)`,
                goal: (p) => (p.k === 2 ? true : { ok: false, msg: "Éste cambia de color mucho antes del punto de equivalencia, en la suave región disolución tampón." }),
                solution: { k: 2 },
              },
              explain: r`La fenolftaleína (incolora → rosa, pH 8,2–10) cambia exactamente en la parte más pronunciada de la curva. El naranja de metilo cambiaría temprano, en la región disolución tampón de suave pendiente, dando un punto final muy equivocado.`,
            },
            {
              type: 'explain',
              title: "Repollo rojo",
              body: r`El jugo de col lombarda contiene antocianinas, indicadores naturales que recorren todo un arco iris: rojo en ácido fuerte, púrpura casi neutro, azul, luego verde y amarillo en álcali fuerte.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5, grid: false, axes: false, height: 230,
                params: { ph: { min: 1, max: 13, step: 0.5, value: 7, label: 'pH', format: (v) => fix(v, 1) } },
                extra: ({ plot, p, s }) => tube(plot, s, 5, cabbage(p.ph), null),
                readout: (p) => `pH ${fix(p.ph, 1)}: ${p.ph < 3 ? "rojo (jugo de limón)" : p.ph < 6 ? "rosa a morado" : p.ph < 7.5 ? "violeta (agua pura)" : p.ph < 9 ? "azul (bicarbonato de sodio)" : p.ph < 11.5 ? 'green' : "amarillo (limpiador de desagües)"}`,
              },
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Ácido fuerte, base fuerte",
              prompt: "Para el HCl titulado con NaOH, el salto en la equivalencia va desde aproximadamente pH 4 a 10. ¿Qué indicadores funcionarían?",
              choices: [
                { t: "El naranja de metilo, el azul de bromotimol y la fenolftaleína cambian durante el salto.", ok: true },
                { t: "Sólo azul de bromotimol, ya que la equivalencia es exactamente pH 7", why: "El salto es tan pronunciado que cualquier cambio entre pH 4 y 10 cambia a una gota del punto final." },
                { t: "Ninguno de ellos", why: "Los tres cambian en la parte empinada o justo al lado, aproximadamente a una caída del punto final." },
              ],
              explain: r`Con un ácido fuerte y una base fuerte, una o dos gotas elevan el pH de aproximadamente 4 a 10, por lo que cualquier indicador que termine de cambiar en ese rango da el mismo punto final dentro de una gota (el naranja de metilo, que termina en 4,4, está justo en el borde). Los ácidos débiles son más exigentes.`,
            },
          ],
          recap: [
            "Los indicadores son ácidos débiles con formas ácidas y básicas de diferentes colores.",
            "Cambian alrededor de pKa ± 1.",
            "Elige uno cuyo rango se encuentre en el salto pronunciado de la titulación.",
          ],
        },
        {
          id: 'amino',
          title: "Moléculas cargadas de vida",
          summary: "Aminoácidos y pH.",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Dos grupos, dos valores de pKa",
              body: r`Los aminoácidos llevan un grupo ácido (–COOH, $\mathrm pK_a \approx 2.3$) y un grupo básico (–$\mathrm{NH_2}$, cuyo ácido conjugado tiene $\mathrm pK_a \approx 9.6$). A pH bajo, ambos están protonados (carga neta +1); a pH alto, ambos han perdido un protón (neto -1); en el medio hay un **zwitterion**, con un + y un − en la misma molécula.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 14, ymin: -1, ymax: 1, height: 300, grid: false,
                axes: { xticks: 2, yticks: 0.5, xlabel: 'pH', ylabel: "carga neta de glicina", yAt: -1, xAt: 0 },
                params: { ph: { min: 0, max: 14, step: 0.1, value: 7, label: 'pH', format: (v) => fix(v, 1) } },
                curves: [{ f: (x) => glyCharge(x), color: 'violet' }, { f: () => 0, color: 'muted', dash: true }],
                points: [{ x: (p) => p.ph, y: (p) => glyCharge(p.ph), color: 'coral' }],
                readout: (p) => `cargo neto **${fix(glyCharge(p.ph), 2)}**`,
              },
            },
            {
              type: 'interactive',
              title: "Sin cargo neto",
              prompt: r`Encuentra el pH al cual la glicina no tiene carga total (su **punto isoeléctrico**).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 14, ymin: -1, ymax: 1, height: 300, grid: false,
                axes: { xticks: 2, yticks: 0.5, xlabel: 'pH', ylabel: "carga neta", yAt: -1, xAt: 0 },
                params: { ph: { min: 0, max: 14, step: 0.01, value: 2, label: 'pH', format: (v) => fix(v, 2) } },
                curves: [{ f: (x) => glyCharge(x), color: 'violet' }, { f: () => 0, color: 'muted', dash: true }],
                points: [{ x: (p) => p.ph, y: (p) => glyCharge(p.ph), color: 'coral' }],
                readout: (p) => `pH ${fix(p.ph, 2)} · carga neta ${fix(glyCharge(p.ph), 3)}`,
                goal: (p) => (Math.abs(p.ph - 5.97) <= 0.3 ? true : { ok: false, msg: "Aún no es cero. La mitad plana de la curva es donde cruza el cero." }),
                solution: { ph: 5.97 },
              },
              explain: r`A medio camino entre los dos valores $\mathrm pK_a$: $(2.34 + 9.60)/2 = 5.97$. La curva es muy plana allí, por lo que la carga es esencialmente cero en un amplio rango, pero el punto isoeléctrico exacto es el promedio.`,
            },
            {
              type: 'mcq',
              title: "Clasificar proteínas",
              prompt: "En la electroforesis en gel, las proteínas se mueven a través de un gel bajo un campo eléctrico. A pH 8, ¿en qué dirección se mueve una proteína con punto isoeléctrico 5?",
              choices: [
                { t: "Hacia el electrodo positivo: por encima de su pI está cargado negativamente", ok: true },
                { t: "Hacia el electrodo negativo", why: "Por encima del punto isoeléctrico la molécula ha perdido protones: neto negativo." },
                { t: "no se mueve", why: "Sólo a pH = pI la carga neta es cero." },
              ],
              explain: r`A un pH superior a su pI, una proteína ha cedido protones y lleva una carga neta negativa, por lo que se desplaza hacia +. Separar proteínas por carga (y tamaño) de esta manera es un elemento básico de la bioquímica.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Fracción cargada",
              prompt: r`A pH 7,4, ¿qué fracción de los grupos amino de la glicina ($\mathrm pK_a$ 9,60) todavía están protonados ($\mathrm{NH_3^+}$)? Da un porcentaje con un decimal.`,
              unit: '%',
              answer: 99.4,
              tol: 0.1,
              explain: r`Fracción protonada $= 1/(1 + 10^{7.4 - 9.6}) = 1/(1 + 0.0063) \approx 99.4\%$. Dos unidades de pH por debajo del $\mathrm pK_a$, casi todos los grupos contienen su protón.`,
            },
          ],
          recap: [
            "Cada grupo ácido se protona por debajo de su pKa y se desprotona por encima.",
            "Los aminoácidos son zwitteriones cercanos al pH neutro; pI = promedio de los dos valores de pKa.",
          ],
        },
        {
          id: 'ocean',
          title: "Océanos ácidos",
          summary: "El dióxido de carbono y el mar",
          icon: 'sun',
          steps: [
            {
              type: 'explain',
              title: "Ácido carbónico",
              body: r`El dióxido de carbono se disuelve en agua y forma ácido carbónico, que puede perder un protón (dando bicarbonato) y luego otro (carbonato):
$$\mathrm{CO_2 + H_2O \rightleftharpoons H_2CO_3 \rightleftharpoons H^+ + HCO_3^- \rightleftharpoons 2H^+ + CO_3^{2-}}$$
En agua de mar, los dos valores $\mathrm pK_a$ son aproximadamente 5,9 y 9,0. Desliza el pH para ver qué forma domina.`,
              widget: {
                kind: 'graph', xmin: 4, xmax: 11, ymin: 0, ymax: 1, height: 300, grid: false,
                axes: { xticks: 1, yticks: 0.25, xlabel: 'pH', ylabel: "proporción de carbono disuelto", yAt: 0, xAt: 4, yfmt: (v) => `${Math.round(v * 100)}%` },
                params: { ph: { min: 4, max: 11, step: 0.05, value: 8.1, label: 'pH', format: (v) => fix(v, 2) } },
                curves: [{ f: (x) => carb(x)[0], color: 'muted' }, { f: (x) => carb(x)[1], color: 'blue' }, { f: (x) => carb(x)[2], color: 'coral' }, { param: { x: (t, p) => p.ph, y: (t) => t, t0: 0, t1: 1 }, color: 'ink', dash: true }],
                extra: ({ plot, s }) => [s('text', { x: plot.X(4.4), y: plot.Y(0.9), class: 'lbl halo-text', style: `fill:var(--ink-2);${FS(13)}`, text: 'CO₂' }), s('text', { x: plot.X(7.2), y: plot.Y(0.92), class: 'lbl halo-text', style: `fill:var(--blue);${FS(13)}`, text: 'HCO₃⁻' }), s('text', { x: plot.X(10.2), y: plot.Y(0.9), class: 'lbl halo-text', style: `fill:var(--coral);${FS(13)}`, text: 'CO₃²⁻' })],
                readout: (p) => { const [a, b, c] = carb(p.ph); return `CO₂ ${fix(a * 100, 1)}% · bicarbonato ${fix(b * 100, 1)}% · carbonato ${fix(c * 100, 1)}%`; },
              },
            },
            {
              type: 'numeric',
              title: "Un pequeño número, un gran cambio",
              prompt: r`Desde la época preindustrial, el pH promedio de la superficie del océano ha caído de aproximadamente 8,2 a 8,1. ¿En qué porcentaje ha aumentado la concentración de iones de hidrógeno?`,
              unit: '%',
              answer: 26,
              tol: 1,
              wrong: [{ v: 1.2, why: "El pH es logarítmico: una caída de 0,1 multiplica [H⁺] por 10^0,1." }, { v: 10, why: "Un cambio de 1 unidad de pH sería ×10; 0,1 unidades son 10^0,1." }],
              explain: r`$10^{0.1} = 1.26$: alrededor de un 26% más de $\mathrm{H^+}$. El océano ha absorbido aproximadamente una cuarta parte del $\mathrm{CO_2}$ que los humanos han emitido, lo que ha ralentizado el calentamiento pero ha cambiado la química del mar.`,
            },
            {
              type: 'interactive',
              title: "Carbonato para conchas",
              prompt: r`Los corales, las ostras y muchos plancton forman conchas de carbonato de calcio, por lo que necesitan iones de carbonato. Baje el pH de 8,2 a 7,8 y lea la proporción de carbonato en 7,8.`,
              widget: {
                kind: 'graph', xmin: 7, xmax: 9, ymin: 0, ymax: 0.2, height: 280, grid: false,
                axes: { xticks: 0.5, yticks: 0.05, xlabel: 'pH', ylabel: "proporción de carbonato", yAt: 0, xAt: 7, yfmt: (v) => `${Math.round(v * 100)}%` },
                params: { ph: { min: 7, max: 9, step: 0.05, value: 8.2, label: 'pH', format: (v) => fix(v, 2) } },
                curves: [{ f: (x) => carb(x)[2], color: 'coral' }],
                points: [{ x: (p) => p.ph, y: (p) => carb(p.ph)[2], color: 'coral' }],
                readout: (p) => `carbonato: **${fix(carb(p.ph)[2] * 100, 1)}%** de carbono disuelto`,
                goal: (p) => (Math.abs(p.ph - 7.8) < 0.01 ? true : { ok: false, msg: "Ajusta el pH en 7,80." }),
                solution: { ph: 7.8 },
              },
              explain: r`En este modelo simple, el carbonato cae desde aproximadamente el 14% del carbono disuelto a pH 8,2 hasta aproximadamente el 6% a 7,8, menos de la mitad. Extra $\mathrm{H^+}$ convierte el carbonato en bicarbonato, por lo que los constructores de conchas deben gastar más energía para agarrar lo que necesitan, y en las aguas más corrosivas sus conchas comienzan a disolverse.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Por qué la adición de CO₂ elimina el carbonato?",
              prompt: "Agregar CO₂ al agua de mar agrega ácido. ¿Por qué eso reduce el carbonato en lugar de aumentarlo?",
              choices: [
                { t: "El H⁺ liberado reacciona con carbonato para formar bicarbonato: CO₂ + H₂O + CO₃²⁻ → 2HCO₃⁻", ok: true },
                { t: "El CO₂ destruye los átomos de carbono.", why: "El carbono se conserva; se mueve entre formas." },
                { t: "El carbonato se evapora", why: "Los iones carbonato permanecen disueltos; se convierten, no se pierden en el aire." },
              ],
              explain: r`Cada $\mathrm{CO_2}$ que se disuelve efectivamente consume un ion carbonato y produce dos bicarbonatos. El carbono total disuelto aumenta, pero la proporción en la forma que necesitan los constructores de conchas disminuye.`,
            },
          ],
          recap: [
            "CO₂ ⇌ HCO₃⁻ ⇌ CO₃²⁻: la forma que domina depende del pH.",
            "Una caída de pH de 0,1 es un 26 % más de H⁺.",
            "La acidificación de los océanos convierte el carbonato en bicarbonato.",
          ],
        },
      ],
    },
  ],
};

// 100 mL of buffer (pKa 7.4, total concentration C, equal acid and base) after V mL of 0.10 M HCl
function bufPH(C, V) {
  const a = (0.1 * C) / 2, n = (0.1 * V) / 1000; // mol of each form; mol of acid added
  const Vt = (100 + V) / 1000;
  return phOf({ Ca: (2 * a) / Vt, pKa: 7.4, Cb: a / Vt, Cs: n / Vt });
}
