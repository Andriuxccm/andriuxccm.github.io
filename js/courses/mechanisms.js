import { fix } from '../lib/svg.js';
import { r, FS, arrows, pick, view } from './_chem.js';

const ch3 = { h: 3 };

// ---------- mechanism drawings: [el, x, y, {q, lp, h}] ----------
// ammonia takes a proton
const NH3_H = {
  atoms: [['N', 200, 140, { lp: 1 }], ['H', 145, 175], ['H', 255, 175], ['H', 200, 205], ['H', 340, 70, { q: 1 }]],
  bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]],
  answer: [['lp:0', 'a:4']],
  product: { atoms: [['N', 210, 140, { q: 1, lp: 0 }], ['H', 155, 175], ['H', 265, 175], ['H', 210, 205], ['H', 210, 75]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]] },
};
// ammonia gives its lone pair to boron trifluoride
const NH3_BF3 = {
  atoms: [['N', 170, 130, { lp: 1 }], ['H', 115, 100], ['H', 115, 165], ['H', 170, 200], ['B', 340, 130], ['F', 340, 55, { lp: 3 }], ['F', 405, 170, { lp: 3 }], ['F', 275, 175, { lp: 3 }]],
  bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [4, 5, 1], [4, 6, 1], [4, 7, 1]],
  answer: [['lp:0', 'a:4']],
  product: { atoms: [['N', 190, 130, { q: 1, lp: 0 }], ['H', 135, 100], ['H', 135, 165], ['H', 190, 200], ['B', 290, 130, { q: -1 }], ['F', 300, 55, { lp: 3 }], ['F', 360, 165, { lp: 3 }], ['F', 270, 205, { lp: 3 }]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [4, 5, 1], [4, 6, 1], [4, 7, 1], [0, 4, 1]] },
};
// hydroxide + bromomethane (SN2)
const SN2 = {
  atoms: [['O', 110, 130, { q: -1, lp: 3 }], ['H', 60, 165], ['C', 255, 130], ['H', 240, 65], ['H', 215, 185], ['H', 290, 190], ['Br', 360, 130, { lp: 3 }]],
  bonds: [[0, 1, 1], [2, 3, 1], [2, 4, 1], [2, 5, 1], [2, 6, 1]],
  answer: [['lp:0', 'a:2'], ['b:2-6', 'a:6']],
  hints: { 'b:2-6>a:2': "Los electrones C-Br salen con el bromo, el átomo más electronegativo.", 'lp:6>a:2': "El bromo es el grupo saliente: quita electrones, no los da." },
  product: { atoms: [['O', 175, 130, { lp: 2 }], ['H', 125, 165], ['C', 255, 130], ['H', 285, 68], ['H', 300, 185], ['H', 225, 192], ['Br', 430, 130, { q: -1, lp: 4 }]], bonds: [[0, 1, 1], [2, 3, 1], [2, 4, 1], [2, 5, 1], [0, 2, 1]] },
};
// 2-bromo-2-methylpropane ionises (SN1 step 1)
const TBU = [['C', 240, 135], ['C', 175, 95, ch3], ['C', 175, 180, ch3], ['C', 260, 60, ch3]];
const SN1_A = {
  atoms: [...TBU, ['Br', 335, 150, { lp: 3 }]],
  bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]],
  answer: [['b:0-4', 'a:4']],
  hints: { 'b:0-4>a:0': "El bromo es más electronegativo: mantiene el par de enlace cuando sale." },
  product: { atoms: [['C', 240, 135, { q: 1 }], ['C', 175, 95, ch3], ['C', 175, 180, ch3], ['C', 260, 60, ch3], ['Br', 420, 150, { q: -1, lp: 4 }]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]] },
};
// water attacks the carbocation (SN1 step 2)
const SN1_B = {
  atoms: [['C', 240, 135, { q: 1 }], ['C', 175, 95, ch3], ['C', 175, 180, ch3], ['C', 260, 60, ch3], ['O', 380, 150, { lp: 2 }], ['H', 420, 105], ['H', 430, 195]],
  bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [4, 5, 1], [4, 6, 1]],
  answer: [['lp:4', 'a:0']],
  product: { atoms: [['C', 240, 135], ['C', 175, 95, ch3], ['C', 175, 180, ch3], ['C', 260, 60, ch3], ['O', 330, 150, { q: 1, lp: 1 }], ['H', 365, 100], ['H', 380, 195]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [4, 5, 1], [4, 6, 1], [0, 4, 1]] },
};
// hydroxide + bromoethane (E2): H and Br anti to each other
const E2 = {
  atoms: [['O', 90, 70, { q: -1, lp: 3 }], ['H', 45, 105], ['C', 245, 140], ['H', 205, 90], ['H', 200, 185], ['H', 265, 205], ['C', 345, 140], ['H', 375, 85], ['H', 330, 205], ['Br', 425, 190, { lp: 3 }]],
  bonds: [[0, 1, 1], [2, 3, 1], [2, 4, 1], [2, 5, 1], [2, 6, 1], [6, 7, 1], [6, 8, 1], [6, 9, 1]],
  answer: [['lp:0', 'a:3'], ['b:2-3', 'b:2-6'], ['b:6-9', 'a:9']],
  hints: { 'lp:0>a:6': "Eso sería sustitución (SN2). Aquí el hidróxido actúa como base: capta un protón.", 'lp:0>a:2': "El hidróxido actúa aquí como base: apunta al hidrógeno.", 'b:2-3>a:2': "Los electrones C-H no permanecen en un carbono: oscilan entre los carbonos para formar el nuevo enlace π." },
  product: { atoms: [['O', 120, 70, { lp: 2 }], ['H', 75, 105], ['C', 245, 140], ['H', 170, 80], ['H', 205, 195], ['H', 285, 200], ['C', 345, 140], ['H', 385, 90], ['H', 330, 205], ['Br', 480, 200, { q: -1, lp: 4 }]], bonds: [[0, 1, 1], [0, 3, 1], [2, 4, 1], [2, 5, 1], [2, 6, 2], [6, 7, 1], [6, 8, 1]] },
};
// HBr adds to propene, step 1: π bond takes the proton
const ADD_A = {
  atoms: [['C', 170, 165, { h: 2 }], ['C', 260, 125, { h: 1 }], ['C', 350, 165, ch3], ['H', 210, 50], ['Br', 300, 35, { lp: 3 }]],
  bonds: [[0, 1, 2], [1, 2, 1], [3, 4, 1]],
  answer: [['b:0-1', 'a:3'], ['b:3-4', 'a:4']],
  hints: { 'lp:4>a:0': "El bromo tiene que salir primero: los electrones π del alqueno atacan al hidrógeno." },
  product: { atoms: [['C', 170, 165, { h: 2 }], ['C', 260, 125, { h: 1, q: 1 }], ['C', 350, 165, ch3], ['H', 150, 95], ['Br', 400, 50, { q: -1, lp: 4 }]], bonds: [[0, 1, 1], [1, 2, 1], [0, 3, 1]] },
};
// step 2: bromide joins the carbocation
const ADD_B = {
  atoms: [['C', 170, 165, ch3], ['C', 260, 125, { h: 1, q: 1 }], ['C', 350, 165, ch3], ['Br', 330, 45, { q: -1, lp: 4 }]],
  bonds: [[0, 1, 1], [1, 2, 1]],
  answer: [['lp:3', 'a:1']],
  product: { atoms: [['C', 170, 165, ch3], ['C', 260, 125, { h: 1 }], ['C', 350, 165, ch3], ['Br', 260, 50, { lp: 3 }]], bonds: [[0, 1, 1], [1, 2, 1], [1, 3, 1]] },
};
// cyanide adds to acetone
const CYAN = {
  atoms: [['C', 100, 140, { q: -1, lp: 1 }], ['N', 30, 140, { lp: 1 }], ['C', 260, 140], ['O', 260, 60, { lp: 2 }], ['C', 330, 185, ch3], ['C', 190, 200, ch3]],
  bonds: [[0, 1, 3], [2, 3, 2], [2, 4, 1], [2, 5, 1]],
  answer: [['lp:0', 'a:2'], ['b:2-3', 'a:3']],
  hints: { 'b:2-3>a:2': "Los electrones π pasan al oxígeno, el átomo más electronegativo.", 'lp:1>a:2': "El cianuro ataca a través de su carbón cargado negativamente." },
  product: { atoms: [['C', 180, 150], ['N', 110, 150, { lp: 1 }], ['C', 260, 140], ['O', 260, 60, { q: -1, lp: 3 }], ['C', 330, 185, ch3], ['C', 260, 215, ch3]], bonds: [[0, 1, 3], [2, 3, 1], [2, 4, 1], [2, 5, 1], [0, 2, 1]] },
};

// ---------- SN2 umbrella flip ----------
function umbrella() {
  return {
    kind: 'graph', xmin: -5, xmax: 5, ymin: -2.2, ymax: 2.2, grid: false, axes: false, height: 240, equal: true,
    animate: { param: 't', speed: 0.25, max: 1, loop: false },
    extra: ({ plot, p, s }) => {
      const t = Math.min(1, p.t || 0), e = t * t * (3 - 2 * t);
      const lean = -0.55 + 1.1 * e, nu = -3.8 + 2.2 * e, lg = 1.6 + 2.2 * e;
      const H = [[lean, 1.2], [lean - 0.25, -0.9], [lean + 0.25, -0.75]];
      const out = [];
      const bond = (x1, y1, x2, y2, partial) => s('line', { x1: plot.X(x1), y1: plot.Y(y1), x2: plot.X(x2), y2: plot.Y(y2), stroke: 'var(--ink)', 'stroke-opacity': 0.75, 'stroke-width': 4, 'stroke-dasharray': partial ? '6 6' : null });
      out.push(bond(nu, 0, 0, 0, e < 0.98), bond(0, 0, lg, 0, e > 0.02));
      H.forEach(([x, y]) => out.push(bond(0, 0, x, y, false)));
      const atom = (x, y, rr, fill, ring, text) => [s('circle', { cx: plot.X(x), cy: plot.Y(y), r: rr, fill, stroke: ring, 'stroke-width': 3 }), s('text', { x: plot.X(x), y: plot.Y(y) + 6, 'text-anchor': 'middle', class: 'lbl', style: `fill:${fill === 'var(--ink)' ? 'var(--card)' : 'var(--ink)'};${FS(15)}`, text })];
      H.forEach(([x, y]) => out.push(...atom(x, y, 14, 'var(--card)', 'var(--ink-3)', 'H')));
      out.push(...atom(0, 0, 19, 'var(--ink)', 'var(--ink)', 'C'));
      out.push(...atom(nu, 0, 22, 'var(--coral-soft)', 'var(--coral)', 'HO'));
      out.push(...atom(lg, 0, 22, 'var(--pink-soft)', 'var(--pink)', 'Br'));
      return out;
    },
    readout: (p) => ((p.t || 0) < 0.05 ? "Pulsa play: el hidróxido se acerca por el lado opuesto al bromo." : (p.t || 0) < 0.6 ? "Estado de transición: formación de O – C, ruptura de C – Br, aplanamiento de los tres hidrógenos." : "Los hidrógenos han volteado como un paraguas al viento: inversión."),
  };
}

// ---------- synthesis planner ----------
const ROUTES = {
  'eteno': { 'agua con catalizador ácido': 'etanol', 'HBr': 'bromoetano', 'bromo': '1,2-dibromoetano' },
  'etanol': { 'HBr': 'bromoetano', 'dicromato, oxidación suave': 'etanal', 'dicromato a reflujo': 'ácido etanoico', 'ácido concentrado caliente': 'eteno' },
  'bromoetano': { 'NaOH acuoso': 'etanol', 'NaOH en etanol caliente': 'eteno' },
  'etanal': { 'dicromato a reflujo': 'ácido etanoico', 'NaBH₄': 'etanol' },
  'ácido etanoico': { 'etanol en medio ácido': 'etanoato de etilo', 'LiAlH₄': 'etanol' },
};
const REAGENTS = ['omitir', 'agua con catalizador ácido', 'HBr', 'NaOH acuoso', 'dicromato, oxidación suave', 'dicromato a reflujo', 'etanol en medio ácido'];
function planner(start, target, steps, solution) {
  const params = {};
  for (let k = 0; k < steps; k++) params['s' + k] = { min: 0, max: REAGENTS.length - 1, step: 1, value: 0, label: `Paso ${k + 1}`, format: (v) => REAGENTS[v], control: 'buttons' };
  const run = (p) => {
    const path = [start];
    for (let k = 0; k < steps; k++) {
      const rg = REAGENTS[p['s' + k]], cur = path[path.length - 1];
      if (rg === 'omitir' || cur === null) { path.push(cur); continue; }
      path.push(ROUTES[cur]?.[rg] ?? null);
    }
    return path;
  };
  return {
    kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: steps + 1.6, grid: false, axes: false, height: 90 + steps * 64, stackSliders: true,
    params,
    extra: ({ plot, p, s }) => {
      const path = run(p), out = [];
      path.forEach((c, k) => {
        const y = plot.Y(steps + 1.1 - k), done = c === target;
        out.push(s('rect', { x: plot.X(2.3), y: y - 20, width: plot.X(7.7) - plot.X(2.3), height: 40, rx: 12, fill: done ? 'var(--success-tint)' : c === null ? 'var(--error-tint)' : 'var(--card)', stroke: done ? 'var(--success)' : c === null ? 'var(--error)' : 'var(--line-2)', 'stroke-width': 2 }));
        out.push(s('text', { x: plot.X(5), y: y + 6, 'text-anchor': 'middle', class: 'lbl', style: FS(16), text: c === null ? "sin reacción / desorden" : c }));
        if (k > 0) out.push(s('text', { x: plot.X(2.1), y: y - 26, 'text-anchor': 'end', class: 'lbl', style: `fill:var(--ink-3);${FS(12)}`, text: REAGENTS[p['s' + (k - 1)]] === 'omitir' ? '' : REAGENTS[p['s' + (k - 1)]] }));
      });
      out.push(s('text', { x: plot.X(9.9), y: plot.Y(steps + 1.1) + 6, 'text-anchor': 'end', class: 'lbl', style: `fill:var(--success);${FS(13)}`, text: `objetivo: ${target}` }));
      return out;
    },
    readout: (p) => { const path = run(p), last = path[path.length - 1]; return last === target ? `**${target}** alcanzado ✓` : last === null ? "Se utilizó un reactivo en algo con lo que no reacciona." : `tienes **${last}**`; },
    goal: (p) => { const path = run(p); return path[path.length - 1] === target ? true : { ok: false, msg: path.includes(null) ? "Uno de esos reactivos no le hace nada útil al compuesto que tiene delante." : `Eso termina en ${path[path.length - 1]}, no en ${target}.` }; },
    solution,
  };
}

// ---------- SN1 energy profile: a high first hill, a valley for the carbocation, a low second hill ----------
// a smooth schematic curve through (reaction progress, energy) points
const SN1_PTS = [[0, 1.0], [2.2, 4.6], [4.4, 2.85], [5.9, 3.55], [8.2, 0.45], [9.6, 0.45]];
const sn1E = (x) => {
  let i = 0;
  while (i < SN1_PTS.length - 2 && x > SN1_PTS[i + 1][0]) i++;
  const [x0, y0] = SN1_PTS[i], [x1, y1] = SN1_PTS[i + 1], u = Math.max(0, Math.min(1, (x - x0) / (x1 - x0)));
  return y0 + (y1 - y0) * (u * u * (3 - 2 * u));
};
const sn1X = (t) => {
  // the dot waits in the valley: the carbocation lives long enough to meet a water molecule
  if (t < 3) return 0.3 + (4.4 - 0.3) * (t / 3);
  if (t < 4) return 4.4;
  return Math.min(9.4, 4.4 + (9.4 - 4.4) * ((t - 4) / 2.5));
};

export default {
  id: 'mechanisms',
  subject: 'physics',
  title: "Mecanismos de reacción",
  level: "Avanzado",
  cover: 'mechanisms',
  tagline: "Empujar electrones con flechas rizadas: sustitución, eliminación, suma y planificación de una síntesis.",
  description: r`Una ecuación balanceada dice lo que entra y lo que sale; un **mecanismo** dice cómo, un par de electrones a la vez. Dibuja tú mismo flechas rizadas, desde pares solitarios y enlaces hasta los átomos que los reciben, y observa cómo cada paso produce sus productos. Conozca a los nucleófilos y electrófilos, el SN2 de un solo paso con su giro de paraguas, los carbocationes de SN1, las eliminaciones que forman dobles enlaces, las adiciones que los rompen y los ataques al grupo carbonilo, luego encadenan reacciones para planificar una síntesis.`,
  prereq: "Química orgánica, y Ácidos, bases y disoluciones tampón",
  chapters: [
    {
      title: "Empujando electrones",
      summary: "La gramática de las flechas rizadas.",
      lessons: [
        {
          id: 'arrows',
          title: "Flechas rizadas",
          summary: "Los electrones se mueven en pares.",
          icon: 'right',
          steps: [
            {
              type: 'explain',
              title: "Las reglas",
              body: r`Una flecha rizada muestra **un par de electrones** en movimiento. Siempre comienza en los electrones, ya sea
- un **par solitario**, que se convierte en un nuevo enlace con el átomo al que apunta, o
- un **enlace**, cuyo par se mueve hacia uno de sus átomos (el enlace se rompe) o hacia un nuevo enlace cercano,

y termina donde va la pareja. Las flechas nunca comienzan en un átomo o en una carga positiva: los electrones se mueven, los núcleos las siguen.

En estos acertijos, toque dónde comienza el par (un par solitario o un enlace) y luego hacia dónde va (un átomo o un enlace). Toca una flecha para eliminarla.`,
            },
            {
              type: 'interactive',
              title: "Una flecha",
              prompt: r`El amoníaco capta un protón ($\mathrm{H^+}$). Dibuja la flecha.`,
              widget: arrows({ ...NH3_H, h: 250, hints: { 'lp:0>a:0': "Apunta la flecha al protón." } }),
              explain: r`Del par solitario del nitrógeno al protón: el par se convierte en el cuarto enlace N-H y la carga + pasa al nitrógeno, dando amonio, $\mathrm{NH_4^+}$.`,
            },
            {
              type: 'interactive',
              title: "Llenando un vacío",
              prompt: r`El boro en $\mathrm{BF_3}$ tiene sólo seis electrones. Dibuja la flecha para indicar que el amoníaco comparte su único par con el boro.`,
              widget: arrows({ ...NH3_BF3, h: 260 }),
              explain: r`El par solitario del nitrógeno forma un enlace N-B. Cuenta las cargas formales después: el nitrógeno (cuatro enlaces, ningún par solitario) es +1 y el boro (cuatro enlaces) es −1, aunque la molécula es neutra en general.`,
            },
            {
              type: 'mcq',
              title: "Donde comienzan las flechas",
              prompt: "¿Cuál de estos nunca puede ser el comienzo de una flecha rizada?",
              choices: [
                { t: "Una carga positiva sin electrones.", ok: true },
                { t: "un par solitario", why: "Las parejas solitarias son el punto de partida más común." },
                { t: "Un enlace π", why: "Los enlaces π son ricos en electrones y suelen atacar." },
                { t: "Un enlace σ", why: "Un enlace σ que se rompe envía a su par a alguna parte: la flecha comienza en el enlace." },
              ],
              explain: r`Una flecha muestra electrones en movimiento, por lo que debe comenzar donde están los electrones. Una carga positiva marca una escasez de electrones: las flechas terminan allí, nunca comienzan allí.`,
            },
            {
              type: 'explain',
              title: "Dos formas de romper un vínculo",
              body: r`Cuando un enlace se rompe y ambos electrones van a un átomo, es **heterolítico**: un fragmento termina positivo y el otro negativo. El átomo más electronegativo suele tomar el par. (Cuando cada átomo toma un electrón, dando radicales, los químicos usan flechas de media punta en forma de "anzuelo" en su lugar).`,
              widget: view(null, { atoms: [['C', 120, 110], ['C', 60, 70, ch3], ['C', 60, 150, ch3], ['C', 140, 40, ch3], ['Br', 210, 120, { lp: 3 }], ['C', 400, 110, { q: 1 }], ['C', 340, 70, ch3], ['C', 340, 150, ch3], ['C', 420, 40, ch3], ['Br', 540, 120, { q: -1, lp: 4 }]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [5, 6, 1], [5, 7, 1], [5, 8, 1]], h: 200, extra: ({ s }) => [s('text', { x: 285, y: 122, 'text-anchor': 'middle', class: 'lbl', style: FS(24), text: '→' })] }),
            },
          ],
          recap: [
            "Una flecha rizada = un par de electrones en movimiento, desde un par solitario o enlace hasta un átomo o enlace.",
            "Las flechas nunca comienzan en una carga positiva o en un orbital vacío.",
            "Heterólisis: ambos electrones pasan a un átomo, dando iones.",
          ],
        },
        {
          id: 'nucleophiles',
          title: "Nucleófilos y electrófilos",
          summary: "Los ricos en electrones se encuentran con los pobres en electrones",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Ricos y pobres",
              body: r`La mayoría de las reacciones son sitios ricos en electrones que atacan a los pobres en electrones:
- un **nucleófilo** ("amante del núcleo") tiene electrones para compartir: un par solitario, a menudo una carga negativa, o un enlace π. Ejemplos: $\mathrm{OH^-}$, $\mathrm{CN^-}$, $\mathrm{NH_3}$, $\mathrm{H_2O}$.
- un **electrófilo** ("amante de los electrones") quiere electrones: una carga positiva, un orbital vacío o un átomo formado $\delta^+$ por un vecino electronegativo, como el carbono en C–Br o C=O.

Las flechas rizadas casi siempre van del nucleófilo al electrófilo.`,
            },
            {
              type: 'interactive',
              title: "Detectar a los nucleófilos",
              prompt: r`Toca cada átomo aquí que pueda actuar como nucleófilo.`,
              widget: pick({ atoms: [['O', 70, 100], ['H', 30, 150], ['H', 115, 150], ['C', 225, 105], ['H', 225, 45], ['H', 180, 150], ['H', 270, 150], ['H', 225, 170], ['N', 385, 100], ['H', 340, 150], ['H', 430, 150], ['H', 385, 165], ['O', 525, 100, { q: -1 }], ['H', 565, 150]], bonds: [[0, 1, 1], [0, 2, 1], [3, 4, 1], [3, 5, 1], [3, 6, 1], [3, 7, 1], [8, 9, 1], [8, 10, 1], [8, 11, 1], [12, 13, 1]], h: 210, pick: "pesado", answer: [0, 8, 12], extraMsg: "El carbono del metano no tiene pares solitarios: nada que compartir.", missMsg: "Busque cada átomo con un par solitario." }),
              explain: r`El oxígeno del agua, el nitrógeno del amoníaco y el oxígeno del hidróxido tienen pares libres. El hidróxido, con su carga negativa, es el más fuerte de los tres; El metano no tiene pares libres y no es un nucleófilo.`,
            },
            {
              type: 'mcq',
              title: "El carbono electrófilo.",
              prompt: r`En el bromometano, $\mathrm{CH_3{-}Br}$, ¿a qué átomo ataca un nucleófilo?`,
              choices: [
                { t: "El carbono: es δ+ porque el bromo aleja los electrones", ok: true },
                { t: "El bromo: tiene pares solitarios", why: "Los pares libres hacen que el bromo sea rico en electrones; Los nucleófilos buscan átomos pobres en electrones." },
                { t: "un hidrógeno", why: "Los enlaces C-H son apenas polares. El carbón al lado del Br es el pobre." },
              ],
              explain: r`El bromo es más electronegativo que el carbono, lo que deja al carbono ligeramente positivo. El par solitario de un nucleófilo se dirige a ese carbono y el par C-Br sale con bromo.`,
            },
            {
              type: 'mcq',
              title: "Carbono carbonilo",
              prompt: "En un grupo C=O, ¿qué átomo es electrófilo?",
              choices: [
                { t: "Carbono", ok: true },
                { t: "Oxígeno", why: "El oxígeno atrae los electrones π hacia sí mismo: es el extremo δ−." },
              ],
              explain: r`El oxígeno acapara los electrones C=O, dejando al carbono $\delta^+$. Los nucleófilos atacan el carbono y el par π asciende hacia el oxígeno: el corazón de la química del carbonilo, que se explicará más adelante en este curso.`,
            },
            {
              type: 'multi',
              kicker: "Reto",
              title: "Ordenarlos",
              prompt: "¿Cuáles de estos son electrófilos?",
              choices: [
                { t: r`$\mathrm{H^+}$`, ok: true },
                { t: r`$\mathrm{BF_3}$`, ok: true },
                { t: r`$\mathrm{(CH_3)_3C^+}$, un carbocatión`, ok: true },
                { t: r`$\mathrm{CN^-}$`, why: "El cianuro está cargado negativamente con pares solitarios: un nucleófilo." },
                { t: r`$\mathrm{NH_3}$`, why: "El amoníaco comparte su único par: un nucleófilo (y una base)." },
              ],
              explain: r`Los electrófilos son pobres en electrones: un protón desnudo, un átomo con un orbital vacío (boro en $\mathrm{BF_3}$), un carbono con sólo seis electrones. Cada uno puede aceptar un par.`,
            },
          ],
          recap: [
            "Los nucleófilos comparten electrones (pares libres, carga negativa, enlaces π).",
            "Los electrófilos los aceptan (carga positiva, orbital vacío, átomos δ+).",
            "Las flechas van del nucleófilo al electrófilo.",
          ],
        },
      ],
    },
    {
      title: "Sustitución y Eliminación",
      summary: "Intercambiando grupos y formando dobles enlaces.",
      lessons: [
        {
          id: 'sn2',
          title: 'SN2',
          summary: "Un paso, desde atrás",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Intercambiar en un solo movimiento",
              body: r`En una **sustitución nucleófila**, un nucleófilo reemplaza un **grupo saliente** (como $\mathrm{Br^-}$) en el carbono. En la ruta **SN2** (Sustitución, Nucleófila, 2 especies en el paso lento), todo sucede en un solo paso concertado: el nuevo enlace se forma cuando el antiguo se rompe.`,
            },
            {
              type: 'interactive',
              title: "El hidróxido se encuentra con el bromometano.",
              prompt: r`Dibuja las dos flechas: el ataque del nucleófilo y la salida del grupo saliente.`,
              widget: arrows({ ...SN2, h: 260 }),
              explain: r`El par solitario del oxígeno forma el enlace O-C, mientras que el par C-Br sale con bromo, dando metanol y bromuro. Dos flechas, un paso.`,
            },
            {
              type: 'explain',
              title: "De adentro hacia afuera",
              body: r`El nucleófilo ataca desde el lado **opuesto** al grupo saliente, donde apuntan los orbitales antienlazantes C-Br. Cuando entra, los otros tres grupos se dan vuelta, como un paraguas que se da vuelta con el viento.`,
              widget: umbrella(),
              after: r`Si el carbono es un estereocentro, su configuración se **invierte**: normalmente R se convierte en S, aunque la letra puede permanecer igual si el nuevo grupo cambia las prioridades. Esta inversión de Walden es la firma de SN2.`,
            },
            {
              type: 'order',
              title: "La aglomeración lo ralentiza",
              prompt: "Ordene estos bromuros del más rápido al más lento en una reacción SN2.",
              items: [r`$\mathrm{CH_3Br}$ (metilo)`, r`$\mathrm{CH_3CH_2Br}$ (primario)`, r`$\mathrm{(CH_3)_2CHBr}$ (secundario)`, r`$\mathrm{(CH_3)_3CBr}$ (terciario)`],
              explain: r`El nucleófilo debe llegar a la parte posterior del carbono. Cada grupo metilo extra bloquea el camino; para los bromuros terciarios, SN2 es tan lento que otro mecanismo toma el control (SN1, próxima lección).`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Ley de tarifas",
              prompt: "En una reacción SN2, ¿qué sucede con la velocidad si se duplica la concentración del nucleófilo?",
              choices: [
                { t: "se duplica", ok: true },
                { t: "nada", why: "Tanto el nucleófilo como el bromuro están en un solo paso, por lo que ambas concentraciones son importantes." },
                { t: "Se cuadriplica", why: "Tasa = k[Nu][RBr]: duplicar una concentración duplica la tasa." },
              ],
              explain: r`Puntúa $= k[\mathrm{Nu^-}][\mathrm{RBr}]$: ambas especies se encuentran en el único paso. Ese "2" es el 2 en SN2.`,
            },
          ],
          recap: [
            "SN2: nucleófilo entra, grupo saliente fuera, en un solo paso.",
            "El ataque por la espalda invierte el estereocentro.",
            "Tasa = k[Nu][RX]; metilo > primario > secundario ≫ terciario.",
          ],
        },
        {
          id: 'sn1',
          title: "SN1 y carbocationes",
          summary: "Vete primero, luego ataca.",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Dos pasos",
              body: r`Un bromuro terciario abarrotado no puede ser atacado por detrás. En cambio, en un disolvente polar como el agua, el grupo saliente sale **primero**, dejando un **carbocatión** plano; luego ataca un nucleófilo. Este es **SN1** (solo una especie en el primer paso lento).`,
            },
            {
              type: 'interactive',
              title: "Paso 1: las hojas de bromuro",
              prompt: r`Dibuja la flecha para indicar la ruptura del enlace C-Br, manteniendo el bromo el par.`,
              widget: arrows({ ...SN1_A, h: 240 }),
              explain: r`El par C-Br se convierte en bromo, dejando un carbono con solo tres enlaces y una carga positiva: el **carbocatión** de terc-butilo. Este paso lento establece la tarifa: Tarifa $= k[\mathrm{RBr}]$.`,
            },
            {
              type: 'interactive',
              title: "Paso 2: ataques de agua",
              prompt: r`Una molécula de agua ataca al carbocatión. Dibuja la flecha.`,
              widget: arrows({ ...SN1_B, h: 240 }),
              explain: r`El par solitario del agua se une al carbocatión. El oxígeno, ahora con tres enlaces, lleva la carga +; un tercer paso (otra agua que le quita un protón) da el alcohol neutro, 2-metilpropan-2-ol.`,
            },
            { /*chemanim:mechanisms.sn1*/
              type: 'explain',
              kicker: "Explora",
              title: "Dos colinas para escalar",
              body: r`Coloque ambos pasos en un diagrama de energía. Cada paso tiene su propio **estado de transición** (la cima de una colina). Entre ellos se encuentra un valle: el carbocatión, un verdadero **intermedio** que existe por un momento antes de que el agua lo encuentre.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 6, grid: false, axes: false, height: 320,
                animate: { param: 't', speed: 0.8, max: 7, loop: false },
                extra: ({ plot, p, s }) => {
                  const X = (v) => plot.X(v), Y = (v) => plot.Y(v), out = [];
                  out.push(s('path', { d: `M${X(0.2)} ${Y(5.6)}V${Y(0.1)}H${X(9.8)}`, fill: 'none', stroke: 'var(--axis)', 'stroke-width': 1.5 }));
                  out.push(s('text', { x: X(0.35), y: Y(5.6) + 2, class: 'lbl', style: `fill:var(--ink-2);${FS(12)}`, text: "energía" }));
                  out.push(s('text', { x: X(9.8), y: Y(0.1) + 16, 'text-anchor': 'end', class: 'lbl', style: `fill:var(--ink-2);${FS(12)}`, text: "progreso de la reacción →" }));
                  let d = '';
                  for (let x = 0.3; x <= 9.41; x += 0.05) d += `${d ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(sn1E(x)).toFixed(1)}`;
                  out.push(s('path', { d, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 3 }));
                  // the climb for each step
                  out.push(s('line', { x1: X(1.1), x2: X(1.1), y1: Y(1.0), y2: Y(4.6), stroke: 'var(--coral)', 'stroke-width': 2, 'stroke-dasharray': '4 4' }));
                  out.push(s('line', { x1: X(0.9), x2: X(2.2), y1: Y(4.6), y2: Y(4.6), stroke: 'var(--coral)', 'stroke-width': 1.2, 'stroke-dasharray': '3 4' }));
                  out.push(s('text', { x: X(1.0), y: Y(2.8), 'text-anchor': 'end', class: 'lbl halo-text', style: `fill:var(--coral);${FS(11)}`, text: "lento" }));
                  out.push(s('line', { x1: X(5.2), x2: X(5.2), y1: Y(2.85), y2: Y(3.55), stroke: 'var(--teal)', 'stroke-width': 2, 'stroke-dasharray': '4 4' }));
                  out.push(s('text', { x: X(5.05), y: Y(3.2) + 4, 'text-anchor': 'end', class: 'lbl halo-text', style: `fill:var(--teal);${FS(11)}`, text: "rapido" }));
                  // what is in the flask at each stage
                  const lab = (x, y, txt, col) => out.push(s('text', { x: X(x), y: Y(y), 'text-anchor': 'middle', class: 'lbl halo-text', style: `fill:${col};${FS(12)}`, text: txt }));
                  lab(0.95, 0.45, '(CH₃)₃C–Br', 'var(--ink)');
                  lab(2.2, 5.05, '(CH₃)₃C···Br', 'var(--coral)');
                  lab(4.4, 2.3, '(CH₃)₃C⁺ + Br⁻', 'var(--ink)');
                  lab(5.9, 4.0, 'C···OH₂', 'var(--teal)');
                  lab(8.6, 0.95, '(CH₃)₃C–OH₂⁺', 'var(--ink)');
                  const x = sn1X(p.t);
                  out.push(s('circle', { cx: X(x), cy: Y(sn1E(x)), r: 8, fill: 'var(--amber)', stroke: 'var(--warn)', 'stroke-width': 2 }));
                  return out;
                },
                readout: (p) => {
                  const x = sn1X(p.t);
                  return x < 2.1 ? "Paso 1: el enlace C-Br se estira. La colina más alta: esto marca la tarifa." : x < 4.39 ? "En la parte superior: hojas de bromuro, se forma el carbocatión." : p.t < 4 ? "El intermedio: un carbocatión plano, a la espera de una molécula de agua." : x < 5.95 ? "Paso 2: ataques de agua sobre una pequeña colina." : "Producto, antes de que se pierda un protón final para producir el alcohol.";
                },
              },
              after: r`La tasa general la establece la colina **más alta** de la ruta, la primera: el enlace con el bromo se rompe sin que nada lo ayude. El agua sólo interviene después de esa colina, por lo que su concentración no aparece en la ley de velocidad, $\text{tasa} = k[\mathrm{RBr}]$. Cualquier cosa que estabilice el carbocatión baja la primera colina (y el valle), razón por la cual los haluros terciarios reaccionan de esta manera y los haluros de metilo no.`,
            },
            {
              type: 'order',
              title: "Estabilidad de los carbocationes",
              prompt: "Ordene estos carbocationes de mayor a menor estabilidad.",
              items: [r`terciario, $\mathrm{(CH_3)_3C^+}$`, r`secundaria, $\mathrm{(CH_3)_2CH^+}$`, r`primario, $\mathrm{CH_3CH_2^+}$`, r`metilo, $\mathrm{CH_3^+}$`],
              explain: r`Los grupos alquilo alimentan densidad electrónica al orbital vacío (mediante inducción e hiperconjugación), extendiendo la carga positiva. Más grupos alquilo, más estables: exactamente lo contrario del orden SN2.`,
            },
            {
              type: 'mcq',
              title: "Piso en el medio",
              prompt: "Una reacción SN1 comienza a partir de un único enantiómero de un bromuro quiral. ¿Cómo suele ser el producto?",
              choices: [
                { t: "Una mezcla casi 50:50 de ambos enantiómeros.", ok: true },
                { t: "Producto puro invertido", why: "Ese es SN2. Aquí el carbocatión es plano." },
                { t: "Producto puro con la misma configuración.", why: "El carbocatión plano olvida de qué lado estaba el bromo." },
              ],
              explain: r`El carbocatión es plano ($\mathrm{sp^2}$), por lo que el nucleófilo puede atacar ambas caras por igual: el producto es (casi) racémico. SN2 se invierte; SN1 se revuelve.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Qué mecanismo?",
              prompt: r`El 2-bromo-2-metilpropano reacciona con el agua. Duplicar la concentración de agua no cambia la tasa. ¿Qué te dice eso?`,
              choices: [
                { t: "Es SN1: el agua no está en el paso determinante de la tarifa", ok: true },
                { t: "es SN2", why: "En SN2 la concentración del nucleófilo aparece en la ley de velocidad." },
                { t: "El agua no está involucrada en absoluto.", why: "El agua termina en el producto; simplemente llega después del paso lento." },
              ],
              explain: r`Tarifa $= k[\mathrm{RBr}]$: sólo importa la ionización lenta. Una cinética como esta es la forma en que Hughes e Ingold desarrollaron mecanismos por primera vez en la década de 1930.`,
            },
          ],
          recap: [
            "SN1: abandona el grupo (lento), luego ataca el nucleófilo.",
            "Tasa = k[RX]; estabilidad de carbocatión terciario > secundario > primario > metilo.",
            "Carbocatión plano → producto racémico.",
          ],
        },
        {
          id: 'elimination',
          title: "Eliminación",
          summary: "Haciendo un doble enlace",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "En su lugar, extraiga un protón.",
              body: r`Un nucleófilo suele ser también una **base**. En lugar de atacar al carbono, puede extraer un protón del carbono **al lado** del que lleva el grupo saliente. Los electrones C-H entran para formar un doble enlace C=C y el grupo saliente sale: una **eliminación E2**, todo en un solo paso. Funciona mejor cuando el grupo H y el grupo saliente están en lados opuestos del enlace C-C.`,
            },
            {
              type: 'interactive',
              title: "Tres flechas",
              prompt: r`Dibuja la eliminación E2 del bromoetano mediante hidróxido: la base toma el protón, el par C-H forma el enlace π (apunte al enlace C-C) y el bromuro sale.`,
              widget: arrows({ ...E2, h: 260 }),
              explain: r`Tres flechas, un paso: el hidróxido elimina el protón (produciendo agua), el par C-H se convierte en el nuevo enlace π entre los carbonos y el par C-Br sale con bromuro. Producto: eteno.`,
            },
            {
              type: 'mcq',
              title: "¿Sustituir o eliminar?",
              prompt: "¿Qué condiciones favorecen la eliminación sobre la sustitución?",
              choices: [
                { t: "Una base fuerte y voluminosa, calor y un haluro abarrotado (terciario)", ok: true },
                { t: "Un pequeño nucleófilo, agua fría, un haluro de metilo.", why: "Aquellos favorecen la sustitución: los haluros de metilo ni siquiera pueden eliminar (sin carbono vecino)." },
                { t: "es aleatorio", why: "Las condiciones cambian fuertemente el equilibrio." },
              ],
              explain: r`Una base voluminosa no puede alcanzar el carbono para sustituirlo, pero puede capturar un hidrógeno externo; el calor favorece la eliminación porque produce más moléculas (entropía). Los químicos eligen las condiciones para navegar entre los dos.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El gobierno de Zaitsev",
              prompt: r`El 2-bromobutano puede perder H de cualquiera de los carbonos vecinos, dando but-1-eno o but-2-eno. Con hidróxido, ¿cuál es el producto principal?`,
              choices: [
                { t: "But-2-eno: el doble enlace más sustituido", ok: true },
                { t: "Pero-1-ene", why: "Las bases pequeñas favorecen al alqueno más estable y más sustituido." },
              ],
              explain: r`Los grupos alquilo estabilizan un doble enlace, por lo que se prefiere el alqueno más sustituido (but-2-eno), como señaló Alexander Zaitsev en 1875. Una base muy voluminosa puede revertir esto, agarrando los hidrógenos $\mathrm{CH_3}$ más expuestos.`,
            },
          ],
          recap: [
            "En una eliminación E2, la base capta un hidrógeno del carbono vecino. Al mismo tiempo se forma un doble enlace y se desprende el grupo saliente.",
            "Las bases voluminosas y el calor favorecen la eliminación; Zaitsev: alqueno más sustituido.",
          ],
        },
      ],
    },
    {
      title: "Moléculas de construcción",
      summary: "Adiciones, carbonilos y planificación.",
      lessons: [
        {
          id: 'addition',
          title: "Agregar dobles enlaces",
          summary: "Los electrones π como nucleófilos.",
          icon: 'link',
          steps: [
            {
              type: 'explain',
              title: "El enlace π ataca",
              body: r`Un enlace C=C π es una nube de electrones por encima y por debajo de la molécula, por lo que los alquenos actúan como **nucleófilos**. Con HBr, los electrones π agarran el protón, formando un carbocatión, que luego captura el bromuro: una **adición electrofílica**, en dos pasos.`,
            },
            {
              type: 'interactive',
              title: "Paso 1: toma el protón",
              prompt: r`El propeno se encuentra con HBr. Dibuja las flechas: el enlace π ataca al hidrógeno y el par H-Br sale con bromo. (El protón va al extremo $\mathrm{CH_2}$).`,
              widget: arrows({ ...ADD_A, h: 240 }),
              explain: r`Los electrones π forman un enlace C-H en el extremo $\mathrm{CH_2}$, dejando la carga positiva en el carbono medio, un carbocatión **secundario**, y el bromuro se separa.`,
            },
            {
              type: 'interactive',
              title: "Paso 2: se une bromuro",
              prompt: r`Termínalo: el bromuro ataca al carbocatión.`,
              widget: arrows({ ...ADD_B, h: 240 }),
              explain: r`Producto: 2-bromopropano. El bromo termina en el carbono medio.`,
            },
            {
              type: 'mcq',
              title: "La regla de Markovnikov",
              prompt: "¿Por qué el H va al extremo CH₂ y pone al Br en el medio?",
              choices: [
                { t: "Esa ruta proporciona el carbocatión más estable (secundario).", ok: true },
                { t: "El hidrógeno prefiere los extremos de las cadenas.", why: "Se trata del carbocatión que se forma, no de una preferencia por el hidrógeno." },
                { t: "El bromo es demasiado grande para el final.", why: "El tamaño no tiene nada que ver con eso; La estabilidad de los carbocationes decide." },
              ],
              explain: r`Agregar H al final da un carbocatión secundario; agregarlo al medio daría una primaria menos estable. La reacción transcurre a través del intermedio más estable. Vladimir Markovnikov estableció la regla en 1869, mucho antes de que nadie supiera por qué.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "El agua se suma de la misma manera.",
              prompt: r`¿El propeno más agua, con un catalizador ácido, da principalmente qué alcohol?`,
              choices: [
                { t: "Propan-2-ol (OH en el medio)", ok: true },
                { t: "Propan-1-ol (OH al final)", why: "El protón se suma primero, al extremo CH₂, poniendo el catión (y luego el OH) en el medio." },
              ],
              explain: r`Mismo mecanismo: $\mathrm{H^+}$ se suma para formar el carbocatión secundario, el agua lo ataca y se pierde un protón. Así es como la industria produce propan-2-ol (alcohol isopropílico).`,
            },
          ],
          recap: [
            "Los alquenos son nucleófilos: el enlace π ataca a los electrófilos.",
            "La adición de HX se realiza a través del carbocatión más estable (Markovnikov).",
          ],
        },
        {
          id: 'carbonyl',
          title: "Química del carbonilo",
          summary: "Atacando C=O",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "El vínculo más útil",
              body: r`El carbono C=O es electrófilo y sus electrones π pueden retirarse al oxígeno. Un nucleófilo se suma al carbono mientras el par π asciende hacia el oxígeno, formando un alcóxido ($\mathrm{O^-}$), que luego capta un protón. Esta **adición nucleofílica** es la forma en que los aldehídos y las cetonas reaccionan con los nucleófilos de cianuro, hidruro y carbono.`,
            },
            {
              type: 'interactive',
              title: "El cianuro se suma a la acetona.",
              prompt: r`Dibuja las dos flechas del cianuro que ataca el carbono carbonilo de la acetona.`,
              widget: arrows({ ...CYAN, h: 250 }),
              explain: r`El par solitario del carbono del cianuro forma el nuevo enlace C-C y el par C=O π pasa al oxígeno. Agregar un protón da una **cianohidrina**. Crear un nuevo enlace C-C como este alarga las cadenas de carbono, razón por la cual el cianuro es tan útil en síntesis. Las cianhidrinas también se encuentran en la naturaleza: las almendras amargas almacenan una, que libera cianuro de hidrógeno cuando se tritura la nuez.`,
            },
            {
              type: 'mcq',
              title: "Hidruro",
              prompt: r`El borohidruro de sodio, $\mathrm{NaBH_4}$, entrega un ion hidruro ($\mathrm{H^-}$, un núcleo de hidrógeno con dos electrones) a una cetona. ¿Qué se forma después de agregar ácido?`,
              choices: [
                { t: "un alcohol", ok: true },
                { t: "un ácido carboxílico", why: "Agregar hidruro es una reducción, no una oxidación." },
                { t: "un alqueno", why: "El C=O se convierte en C–O–H, no se forma C=C." },
              ],
              explain: r`$\mathrm{H^-}$ se suma al carbono carbonilo, el par π se convierte en oxígeno y la protonación da un alcohol: las cetonas dan alcoholes secundarios y los aldehídos, primarios.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Más rápido o más lento?",
              prompt: "Los aldehídos (R – CHO) reaccionan con los nucleófilos más rápido que las cetonas (R – CO – R). ¿Por qué?",
              choices: [
                { t: "El carbono carbonilo está menos poblado y menos estabilizado por grupos alquilo donadores de electrones.", ok: true },
                { t: "Los aldehídos contienen más oxígeno.", why: "Ambos tienen un C=O." },
                { t: "Las cetonas no tienen carbono δ+", why: "Ambos lo hacen; Las cetonas están simplemente más protegidas y son menos positivas." },
              ],
              explain: r`Dos grupos alquilo abarrotan el carbono de la cetona y empujan hacia él la densidad electrónica, convirtiéndola en un electrófilo más débil. Los aldehídos tienen una pequeña H en un lado.`,
            },
          ],
          recap: [
            "Los nucleófilos se añaden al carbono C=O; el par π se mueve a O.",
            "El cianuro alarga las cadenas; El hidruro se reduce a alcoholes.",
          ],
        },
        {
          id: 'synthesis',
          title: "Planificación de una síntesis",
          summary: "Encadenando reacciones",
          icon: 'flag',
          steps: [
            {
              type: 'explain',
              title: "Un mapa de reacciones",
              body: r`Cada reacción es un camino entre dos tipos de compuestos. Planificar una síntesis significa encontrar una ruta en este mapa desde lo que puedes comprar hasta lo que quieres:

| de | reactivo | da |
|---|---|---|
| alqueno | agua, catalizador ácido | alcohol |
| alqueno | HBr | bromoalcano |
| bromoalcano | NaOH en agua | alcohol (SN2) |
| alcohol primario | dicromato, suave (destilar) | aldehído |
| alcohol primario o aldehído | dicromato, reflujo | ácido carboxílico |
| ácido carboxílico | alcohol, catalizador ácido | éster |`,
            },
            {
              type: 'interactive',
              title: "Eteno a vinagre",
              prompt: r`Convierta eteno en ácido etanoico (ácido acético) en dos pasos.`,
              widget: planner("eteno", "ácido etanoico", 2, { s0: 1, s1: 5 }),
              explain: r`Hidratar eteno a etanol, luego oxidar completamente (el reflujo mantiene el aldehído intermedio en el matraz hasta que también se oxida).`,
            },
            {
              type: 'interactive',
              title: "¿Suave o completo?",
              prompt: r`Haga etanal (acetaldehído) a partir de bromoetano en dos pasos.`,
              widget: planner("bromoetano", "etanal", 2, { s0: 3, s1: 4 }),
              explain: r`SN2 con NaOH acuoso da etanol; La oxidación suave, que destila el aldehído de bajo punto de ebullición (20 °C) a medida que se forma, se detiene en el etanal antes de que pueda oxidarse más.`,
            },
            {
              type: 'interactive',
              kicker: "Reto",
              title: "Gotas de pera de eteno",
              prompt: r`Haga etanoato de etilo a partir de eteno, en tres pasos. (Supón que puede pedir prestado etanol adicional para el último paso).`,
              widget: planner("eteno", "etanoato de etilo", 3, { s0: 1, s1: 5, s2: 6 }),
              explain: r`Eteno → etanol (hidratación) → ácido etanoico (oxidación total) → etanoato de etilo (esterificación con etanol). Trabajar hacia atrás desde el objetivo (**retrosíntesis**), la estrategia que formalizó E. J. Corey y por la que ganó el Premio Nobel en 1990, suele ser la forma más rápida de planificar.`,
            },
          ],
          recap: [
            "Las reacciones se encadenan en rutas; planifique trabajando hacia atrás desde el objetivo.",
            "Los reactivos y las condiciones importan: oxidación suave versus oxidación por reflujo.",
          ],
        },
      ],
    },
  ],
};
