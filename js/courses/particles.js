import { sig } from '../lib/svg.js';

const r = String.raw;

const SM = {
  kind: 'figure', w: 600, h: 330, label: "El modelo estándar de la física de partículas",
  draw: ({ s }) => {
    const cells = [
      ['u', 'up', '+2/3', 0, 0, 'coral'], ['c', "encanto", '+2/3', 1, 0, 'coral'], ['t', "arriba", '+2/3', 2, 0, 'coral'],
      ['d', 'down', '−1/3', 0, 1, 'coral'], ['s', "extraño", '−1/3', 1, 1, 'coral'], ['b', "abajo", '−1/3', 2, 1, 'coral'],
      ['e', "electrón", '−1', 0, 2, 'blue'], ['μ', "muón", '−1', 1, 2, 'blue'], ['τ', "Tau", '−1', 2, 2, 'blue'],
      ['νₑ', 'e-neutrino', '0', 0, 3, 'blue'], ['ν_μ', 'μ-neutrino', '0', 1, 3, 'blue'], ['ν_τ', 'τ-neutrino', '0', 2, 3, 'blue'],
      ['g', "gluón", '0', 3.3, 0, 'teal'], ['γ', "fotones", '0', 3.3, 1, 'teal'], ['Z', "bosón Z", '0', 3.3, 2, 'teal'], ['W', "bosón W", '±1', 3.3, 3, 'teal'],
      ['H', 'Higgs', '0', 4.55, 1.5, 'amber'],
    ];
    const els = [];
    for (const [sym, name, q, cx, cy, col] of cells) {
      const x = 12 + cx * 104, y = 20 + cy * 74;
      els.push(s('rect', { x, y, width: 96, height: 66, rx: 10, class: `fl-${col}-soft`, stroke: `var(--${col})`, 'stroke-width': 2 }));
      els.push(s('text', { x: x + 48, y: y + 34, 'text-anchor': 'middle', style: 'font-size:24px;font-weight:800;font-family:var(--font-display);font-style:italic;fill:var(--ink)', text: sym.replace('_', '') }));
      els.push(s('text', { x: x + 48, y: y + 54, 'text-anchor': 'middle', class: 'tick', style: 'font-size:max(calc(10.5px * var(--fs, 1)), var(--fmin, 0px))', text: name }));
      els.push(s('text', { x: x + 90, y: y + 15, 'text-anchor': 'end', class: 'tick', style: 'font-size:max(calc(10px * var(--fs, 1)), var(--fmin, 0px))', text: q }));
    }
    return els;
  },
};

// quark builder: charges and the baryons you can make from u, d, s
const QUARKS = ['u', 'd', 's'];
const QCHARGE = { u: 2 / 3, d: -1 / 3, s: -1 / 3 };
const BARYONS = { duu: "protón", ddu: "neutrón", uuu: 'Δ⁺⁺', ddd: 'Δ⁻', suu: 'Σ⁺', dds: 'Σ⁻', dsu: 'Λ⁰ (or Σ⁰)', ssu: 'Ξ⁰', dss: 'Ξ⁻', sss: 'Ω⁻' };
const baryon = (q) => BARYONS[[...q].sort().join('')] || '';
const fracCharge = (x) => { const t = Math.round(x * 3); return t % 3 === 0 ? `${t / 3 > 0 ? '+' : ''}${t / 3}` : `${t > 0 ? '+' : '−'}${Math.abs(t)}/3`; };
// masses in eV (neutrino: rough upper scale)
const MASSES = [['neutrino', 0.05], ["electrón", 0.511e6], ["arriba quark", 2.2e6], ["quark abajo", 4.7e6], ["quark extraño", 95e6], ["muón", 105.7e6], ["protón (no fundamental)", 938.3e6], ["encanto quark", 1.27e9], ["Tau", 1.777e9], ["quark inferior", 4.18e9], ["bosón W", 80.4e9], ["bosón Z", 91.2e9], ["bosón de Higgs", 125.1e9], ["quark superior", 172.7e9]];
const eV = (m) => (m < 1e3 ? `${m} eV` : m < 1e6 ? `${(m / 1e3).toFixed(1)} keV` : m < 1e9 ? `${(m / 1e6).toFixed(1)} MeV` : `${(m / 1e9).toFixed(1)} GeV`);
// Higgs search toy model: expected events per 1 GeV bin of diphoton mass, for data amount L
const higgsBg = (m) => 900 * Math.exp(-(m - 100) / 30) / 8;
const higgsSig = (m) => (30 / (2 * Math.sqrt(2 * Math.PI))) * Math.exp(-((m - 125) ** 2) / 8);
const noise = (i, seed) => { let a = (i * 2654435761 + seed * 97) >>> 0; const u = () => { a = (a * 1664525 + 1013904223) >>> 0; return (a + 0.5) / 4294967296; }; return Math.sqrt(-2 * Math.log(u())) * Math.cos(2 * Math.PI * u()); };
const higgsZ = (L) => { let S = 0, B = 0; for (let m = 121; m <= 129; m++) { S += higgsSig(m) * L; B += higgsBg(m) * L; } return S / Math.sqrt(B); };

// tracks in a magnetic field (pointing into the page): radius r = p/(qB) shrinks as each particle loses energy in the liquid.
// With r falling linearly with path length s, from r0 to 0 over L, the heading turns by (L/r0)·ln(1/(1 − s/L)).
const PAIR_TRACKS = (() => {
  const make = (sign, r0, L) => {
    const pts = [[0, 0]];
    let x = 0, y = 0;
    for (let i = 1; i <= 900; i++) {
      const sv = (0.985 * L * i) / 900, th = sign * (L / r0) * Math.log(1 / (1 - sv / L)), ds = (0.985 * L) / 900;
      x += ds * Math.cos(th); y += ds * Math.sin(th);
      pts.push([x, y]);
    }
    return pts;
  };
  return { minus: make(1, 3.2, 9), plus: make(-1, 2.4, 7) };
})();

export default {
  id: 'particles',
  subject: 'physics',
  title: "Física de partículas",
  level: "Avanzado",
  cover: 'particles',
  tagline: "Quarks, leptones, fuerzas, antimateria, colisionadores y la búsqueda del Higgs.",
  description: r`Acérquese al protón para encontrar quarks, conozca el elenco completo del Modelo Estándar, compare las cuatro fuerzas fundamentales y descubra la antimateria, que se aniquila al entrar en contacto con la materia en un destello de energía pura. Luego vea por qué los colisionadores chocan y busque el bosón de Higgs en un histograma.`,
  prereq: "Física nuclear, y Relatividad especial",
  chapters: [
    {
      title: "Los bloques de construcción",
      summary: "Quarks, leptones y el modelo estándar.",
      lessons: [
        {
          id: 'quarks',
          title: "Dentro del protón",
          summary: 'Quarks',
          icon: 'atom',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Más pequeño aún",
              body: r`A finales de la década de 1960, los físicos de Stanford dispararon electrones muy rápidos contra protones, de la misma manera que Rutherford había disparado partículas alfa contra el oro. Algunos electrones rebotaron bruscamente, como si hubieran golpeado pequeños puntos duros **dentro** del protón.`,
              prompt: "Los átomos contienen núcleos y los núcleos contienen protones y neutrones. ¿Son fundamentales los protones (hechos de nada más pequeño)?",
              choices: [
                { t: "No: cada uno está formado por tres quarks.", ok: true },
                { t: "Sí, son las partículas más pequeñas.", why: "Los experimentos realizados a finales de la década de 1960, que dispararon electrones a protones, revelaron partículas puntuales en su interior: los quarks." },
              ],
              explain: r`Los protones y los neutrones están formados cada uno de tres **quarks**, unidos por la fuerza fuerte. Hasta donde sabemos, los electrones y los quarks son verdaderamente fundamentales, sin partes más pequeñas.`,
            },
            {
              type: 'explain',
              title: "Quarks arriba y abajo",
              body: r`La materia ordinaria necesita sólo dos tipos de quarks:
- el quark **arriba**, con carga $+\tfrac23$,
- el quark **abajo**, con carga $-\tfrac13$

(en unidades de carga del protón). Un protón es **uud**: $\tfrac23 + \tfrac23 - \tfrac13 = +1$. Un neutrón es **udd**: $\tfrac23 - \tfrac13 - \tfrac13 = 0$.

Los quarks nunca se encuentran solos. Siempre están confinados dentro de partículas compuestas. Intenta sacar uno y la energía que pones crea nuevos pares quark-antiquark.`,
            },
            {
              type: 'numeric',
              title: "Una partícula extraña",
              prompt: r`La partícula $\Delta^{++}$ está formada por tres quarks up (uuu). ¿Cuál es su cargo?`,
              answer: 2,
              wrong: [{ v: 1, why: r`Cada quark up tiene carga $+\tfrac23$: $3 \times \tfrac23$.` }],
              explain: r`$3 \times \tfrac23 = +2$. Eso es el doble de la carga del protón, de ahí el "++".`,
            },
            {
              type: 'interactive',
              title: "Construir un barión",
              body: r`Las partículas formadas por tres quarks son **bariones**. Añade el quark **extraño** (carga $-\tfrac13$, más pesado que arriba y abajo) a su kit de herramientas y construya un barión **neutral** que contenga al menos un quark extraño.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 9, ymin: -0.5, ymax: 3.9, grid: false, axes: false, height: 260,
                params: Object.fromEntries([0, 1, 2].map((k) => [`q${k}`, { min: 0, max: 2, step: 1, value: [0, 0, 1][k], label: `quark ${k + 1}`, color: ['coral', 'blue', 'teal'][k], format: (v) => QUARKS[v] }])),
                extra: ({ plot, p, s }) => { const q = [p.q0, p.q1, p.q2].map((v) => QUARKS[v]); const cols = ['coral', 'blue', 'teal'], els = [s('circle', { cx: plot.X(4.5), cy: plot.Y(1.7), r: plot.Y(0) - plot.Y(1.95), fill: 'var(--surface-2)', stroke: 'var(--ink-3)', 'stroke-width': 2 })]; q.forEach((x, i) => { const a = (i * 2 * Math.PI) / 3 - Math.PI / 2, k = (plot.Y(0) - plot.Y(1)) / (plot.X(1) - plot.X(0)), cx = 4.5 + 1.1 * k * Math.cos(a), cy = 1.7 - 1.1 * Math.sin(a); els.push(s('circle', { cx: plot.X(cx), cy: plot.Y(cy), r: 30, class: `fl-${cols[i]}-soft`, stroke: `var(--${cols[i]})`, 'stroke-width': 2 }), s('text', { x: plot.X(cx), y: plot.Y(cy) + 8, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:22px;font-weight:700;font-style:italic', text: x })); }); return els; },
                readout: (p) => { const q = [p.q0, p.q1, p.q2].map((v) => QUARKS[v]), c = q.reduce((a, x) => a + QCHARGE[x], 0), nm = baryon(q.join('')); return `${q.join('')}: carga **${fracCharge(c)}**${nm ? ` · este es el **${nm}**` : ''}`; },
                goal: (p) => { const q = [p.q0, p.q1, p.q2].map((v) => QUARKS[v]); return q.includes('s') && Math.abs(q.reduce((a, x) => a + QCHARGE[x], 0)) < 1e-9; },
                hint: "Arriba tiene +2/3; abajo y extraño tienen −1/3 cada uno. Necesitas los cargos para cancelar.",
                solution: { q0: 0, q1: 1, q2: 2 },
              },
              explain: r`**uds** ($+\tfrac23 - \tfrac13 - \tfrac13 = 0$) es el $\Lambda^0$ (o su hermano el $\Sigma^0$), y **uss** es el $\Xi^0$. En la década de 1950, los físicos encontraron docenas de estas partículas "extrañas" en los rayos cósmicos. El "Octuple Way" de Murray Gell-Mann (1961) los organizó en patrones claros y predijo una partícula faltante, la $\Omega^-$, encontrada exactamente como se predijo en 1964. Ese mismo año, Gell-Mann explicó los patrones con quarks, y la $\Omega^-$ resultó ser **sss**.`,
            },
            {
              type: 'numeric',
              title: "Un quark y un antiquark",
              prompt: r`Las partículas formadas por un quark y un **antiquark** son **mesones**. Un antiquark tiene la carga opuesta a su quark. ¿Cuál es la carga del pión $\pi^+$, formado por un quark arriba y un quark anti-abajo ($u\bar d$)?`,
              answer: 1,
              wrong: [{ v: 1 / 3, tol: 0.01, why: r`El anti-down tiene carga $+\tfrac13$, no $-\tfrac13$: $\tfrac23 + \tfrac13$.` }, { v: -1, why: "Ambas partes son positivas aquí." }],
              explain: r`$+\tfrac23 + \tfrac13 = +1$. Los piones son los mesones más ligeros; llevan la fuerza fuerte residual que une a los protones y neutrones dentro de los núcleos.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Desintegración beta, más profunda",
              prompt: "En la desintegración beta, un neutrón (udd) se convierte en un protón (uud). ¿Qué sucede a nivel de quarks?",
              choices: [
                { t: "Un quark down se convierte en un quark up, emitiendo un electrón y un antineutrino.", ok: true },
                { t: "Se añade un quark up desde el exterior.", why: "Nada viene de afuera. Un quark cambia de tipo." },
                { t: "El neutrón se divide en quarks separados", why: "Los quarks nunca se liberan solos. Un quark cambia de sabor." },
              ],
              explain: r`A través de la **fuerza débil**, un quark abajo ($-\tfrac13$) se convierte en un quark arriba ($+\tfrac23$), y la diferencia de carga se convierte en un electrón (con un antineutrino). La fuerza débil es la única fuerza que puede cambiar el tipo de quark ("sabor").`,
            },
          ],
          recap: [
            "Los protones (uud) y los neutrones (udd) están formados por quarks arriba y abajo.",
            "Arriba: +2/3, abajo: −1/3. Los quarks siempre están confinados dentro de partículas compuestas.",
            "La fuerza débil puede cambiar el sabor de un quark, como ocurre en la desintegración beta.",
          ],
        },
        {
          id: 'standard-model',
          title: "El modelo estándar",
          summary: "El elenco completo",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "La tabla de partículas",
              body: r`Todo lo que sabemos se construye a partir de un pequeño conjunto de partículas: el **Modelo Estándar**.`,
              widget: SM,
              after: r`- **{coral:Quarks}** (6): sienten la fuerza fuerte y forman protones y neutrones.
- **{blue:Leptons}** (6): el electrón y sus primos más pesados ​​(muón, tau), más tres **neutrinos** casi sin masa.
- **{teal:Portadores de fuerza}**: el gluón (fuerza fuerte), el fotón (electromagnetismo) y W y Z (fuerza débil).
- El **{amber:Higgs bosón}**, vinculado a cómo las partículas adquieren masa. Fue descubierto en el CERN en 2012.`,
            },
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Tres generaciones",
              prompt: "Cada fila de partículas de materia (como electrón → muón → tau) se vuelve más pesada de izquierda a derecha. ¿De qué está hecha la materia cotidiana?",
              choices: [
                { t: "Sólo la primera columna, la más ligera: arriba, abajo, electrones (y neutrinos electrónicos)", ok: true },
                { t: "Las tres columnas por igual", why: "Las versiones más pesadas son inestables. Se desintegran en pequeñas fracciones de segundo y se convierten en partículas más ligeras." },
              ],
              explain: r`La segunda y tercera "generación" son copias más pesadas que se descomponen rápidamente. Se producen en aceleradores de partículas y colisiones de rayos cósmicos. Por qué la naturaleza tiene exactamente tres generaciones sigue siendo un misterio.`,
            },
            {
              type: 'mcq',
              title: "Partículas fantasma",
              prompt: "Alrededor de 60 mil millones de neutrinos del Sol pasan por cada centímetro cuadrado de tu piel cada segundo. ¿Por qué no te das cuenta?",
              choices: [
                { t: "No tienen carga y apenas interactúan: casi todos pasan directamente por la Tierra", ok: true },
                { t: "Los detiene tu piel", why: "Pasan a través de ti y de toda la Tierra, casi sin verse afectados." },
                { t: "Solo existen de noche.", why: "Vienen directamente a través de la Tierra, por lo que el día y la noche son lo mismo." },
              ],
              explain: r`Los neutrinos sólo sienten la fuerza débil (y la gravedad), por lo que interactúan extraordinariamente raramente. Normalmente, un neutrino podría atravesar años luz de plomo. Detectarlos requiere enormes detectores y paciencia.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una enorme variedad de masas",
              body: r`Las partículas fundamentales tienen masas tremendamente diferentes. Aquí están en escala logarítmica (cada paso es 10 veces más pesado).`,
              widget: {
                kind: 'graph', xmin: -2, xmax: 12, ymin: 0, ymax: 3, grid: false, height: 200, padR: 48, axes: { xlabel: "masa (eV, escala logarítmica)", xlabelBelow: 'edge', xAt: -2, xticks: 2, yticks: 0, xfmt: (v) => `10${String(v).replace('-', '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])}`, yAt: 0.5 },
                params: { k: { min: 0, max: MASSES.length - 1, step: 1, value: 1, label: "partícula", color: 'violet', format: (v) => MASSES[v][0] } },
                extra: ({ plot, p, s }) => MASSES.map(([nm, m], i) => s('circle', { cx: plot.X(Math.log10(m)), cy: plot.Y(1.2 + (i % 3) * 0.5), r: i === p.k ? 9 : 5, class: i === p.k ? 'fl-coral' : nm.includes('quark') ? 'fl-coral-soft' : nm.includes('boson') ? 'fl-teal' : 'fl-blue', stroke: 'var(--ink-3)' })),
                readout: (p) => `${MASSES[p.k][0]}: **${p.k === 0 ? "menos de 0,1 eV" : eV(MASSES[p.k][1])}**`,
              },
              after: r`Desde los neutrinos (menos de 0,1 eV) hasta el quark superior (173 GeV), abarca más de 12 potencias de diez. En el modelo estándar, estas masas provienen de la fuerza con la que cada partícula interactúa con el **campo de Higgs**, pero nadie sabe por qué las fuerzas son las que son. (La mayor parte de la masa de un protón no proviene en absoluto de las masas de sus quarks, sino de la energía de los gluones que los unen).`,
            },
            {
              type: 'numeric',
              title: "Top versus electrón",
              prompt: r`La masa del quark top es de aproximadamente 172,7 GeV y la del electrón es de 0,511 MeV. ¿Cuántas veces más pesado es el quark top? (A 2 cifras significativas.)`,
              hint: r`Pon ambos en MeV: 172,7 GeV $= 172{,}700$ MeV. Divide por 0,511.`,
              unit: '×',
              answer: 172.7e9 / 0.511e6,
              relTol: 0.02,
              wrong: [{ v: 172.7 / 0.511, relTol: 0.02, why: "Primero convierta GeV a MeV: 172,7 GeV = 172.700 MeV." }],
              explain: r`$\frac{172{,}700}{0.511} \approx 338{,}000$: un solo quark top pesa aproximadamente tanto como un átomo de oro. Se desintegra en aproximadamente $5 \times 10^{-25}$ s, demasiado rápido incluso para formar hadrones.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Qué falta?",
              prompt: "¿Cuál de estos NO explica el modelo estándar?",
              choices: [
                { t: "Gravedad y materia oscura", ok: true },
                { t: "¿Por qué los átomos tienen electrones?", why: "Los electrones y el electromagnetismo son partes centrales del modelo estándar." },
                { t: "Cómo funciona la fusión del Sol", why: "La fusión involucra las fuerzas fuertes y débiles, ambas en el modelo estándar." },
              ],
              explain: r`El modelo estándar tiene un éxito espectacular, pero deja de lado la gravedad y no tiene ninguna partícula que pueda ser **materia oscura** (que parece pesar más que la materia ordinaria en una proporción de cinco a uno). Encontrar lo que hay más allá es una de las mayores misiones de la física.`,
            },
          ],
          recap: [
            "Modelo estándar: 6 quarks, 6 leptones, los portadores de fuerza y ​​el bosón de Higgs.",
            "La materia cotidiana utiliza sólo quarks arriba y abajo y electrones.",
            "El modelo estándar no incluye la gravedad ni la materia oscura.",
          ],
        },
      ],
    },
    {
      title: "Fuerzas y antimateria",
      summary: "Cómo interactúan las partículas.",
      lessons: [
        {
          id: 'four-forces',
          title: "Las cuatro fuerzas",
          summary: "Fuerte, electromagnética, débil, gravedad.",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Cuatro fuerzas fundamentales",
              body: r`| fuerza | Fuerza relativa | Rango | que hace |
|---|---|---|---|
| fuerte | 1 | ~10⁻¹⁵ m | une quarks y núcleos |
| electromagnético | ~1/137 | infinito | átomos, química, luz |
| Débil | ~10⁻⁶ | ~10⁻¹⁸ m | desintegración radiactiva, fusión |
| gravedad | ~10⁻³⁹ | infinito | planetas, estrellas, galaxias |

Cada fuerza que hayas sentido alguna vez (fricción, tensión, empujón) es electromagnetismo entre átomos, aparte de la gravedad.`,
            },
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "El más débil gana",
              prompt: "La gravedad es, con diferencia, la fuerza más débil. ¿Por qué domina el movimiento de planetas y galaxias?",
              choices: [
                { t: "Siempre atrae y tiene un alcance infinito, mientras que los objetos grandes son eléctricamente neutros.", ok: true },
                { t: "Se vuelve más fuerte a grandes distancias.", why: "Al igual que el electromagnetismo, se debilita como 1/r². Lo que importa es que nunca se cancela." },
                { t: "Las otras fuerzas no existen en el espacio.", why: "Existen en todas partes. Pero las fuerzas fuertes y débiles son de corto alcance y las cargas eléctricas se anulan." },
              ],
              explain: r`Las fuerzas fuertes y débiles sólo atraviesan un núcleo. El electromagnetismo tiene un alcance infinito, pero las cargas positivas y negativas se cancelan en la materia. La gravedad siempre suma, por lo que con suficiente masa gana.`,
            },
            {
              type: 'numeric',
              title: "Electricidad versus gravedad",
              prompt: r`Dos protones se repelen eléctricamente con la fuerza $\frac{ke^2}{r^2}$ y se atraen gravitacionalmente con $\frac{Gm_p^2}{r^2}$. La proporción no depende de la distancia. Usando $ke^2 = 2.31 \times 10^{-28}$ N·m² y $Gm_p^2 = 1.87 \times 10^{-64}$ N·m², ¿qué es? (Da la potencia de diez, redondeada).`,
              lhs: r`ratio $\approx 10^{\,?}$`,
              answer: 36,
              wrong: [{ v: 92, why: "Divide, no multipliques: 10⁻²⁸ ÷ 10⁻⁶⁴." }, { v: -36, why: "La fuerza eléctrica es la mayor, por lo que la relación es una potencia positiva enorme." }],
              explain: r`$\frac{2.31 \times 10^{-28}}{1.87 \times 10^{-64}} \approx 1.2 \times 10^{36}$. La gravedad es absurdamente débil: un imán de nevera que sostiene un clip vence la atracción gravitacional de toda la Tierra. Por qué la gravedad es tan débil (el "problema de la jerarquía") es una cuestión abierta.`,
            },
            {
              type: 'mcq',
              title: "Partículas mensajeras",
              prompt: "En el modelo estándar, ¿cómo se repelen dos electrones?",
              choices: [
                { t: "Intercambiando fotones (virtuales)", ok: true },
                { t: "Intercambiando gluones", why: "Los gluones transportan la fuerza fuerte entre los quarks. Los electrones no sienten la fuerza fuerte." },
                { t: "A través del contacto directo", why: "No hay \"contacto\" a nivel de partículas. Las fuerzas son transportadas por partículas intercambiadas." },
              ],
              explain: r`En la teoría cuántica de campos, las fuerzas provienen del intercambio de partículas portadoras de fuerzas: fotones para el electromagnetismo, gluones para la fuerza fuerte y bosones W y Z para la fuerza débil. Las pesadas W y Z son la razón por la que la fuerza débil tiene un alcance tan corto.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "¿Qué fuerza gana?",
              body: r`Compara la energía potencial entre dos protones a partir de la repulsión eléctrica ($1.44\ \text{MeV-fm} / r$) y de un modelo simple de la fuerza nuclear ($50\ \text{MeV-fm} \times e^{-r/1.4\,\text{fm}} / r$). La gravedad está fuera de serie, 36 potencias de diez por debajo de la fuerza eléctrica. Desliza la distancia.`,
              widget: {
                kind: 'graph', xmin: -1, xmax: 2, ymin: -5, ymax: 3, grid: false, height: 280, axes: { xlabel: "distancia (potencias de 10 fm)", ylabel: "energía (potencias de 10 MeV)", xticks: 0.5, yticks: 1, xAt: -1, yAt: -5 },
                params: { L: { min: -1, max: 2, step: 0.01, value: 0, label: "distancia", color: 'coral', format: (v) => `${(10 ** v).toFixed(2)} fm` } },
                curves: [{ f: (x) => Math.log10(1.44 / 10 ** x), color: 'blue', width: 3 }, { f: (x) => Math.log10((50 * Math.exp(-(10 ** x) / 1.4)) / 10 ** x), color: 'coral', width: 3 }],
                extra: ({ plot, p, s }) => [s('line', { x1: plot.X(p.L), x2: plot.X(p.L), y1: plot.Y(-5), y2: plot.Y(3), stroke: 'var(--ink-3)', 'stroke-dasharray': '4 4' })],
                readout: (p) => { const r = 10 ** p.L, em = 1.44 / r, nu = (50 * Math.exp(-r / 1.4)) / r; return `eléctrico (azul) **${em.toPrecision(3)} MeV** · nuclear (coral) **${nu.toPrecision(3)} MeV** · ${nu > em ? "la fuerza nuclear gana" : "la fuerza eléctrica gana"}`; },
              },
              after: r`Dentro de un núcleo (unas pocas fm), la fuerza nuclear es mucho más fuerte y une a los protones a pesar de su repulsión. Pero muere exponencialmente, por lo que más allá de aproximadamente 5 fm la fuerza eléctrica toma el control. Ese corto alcance es la razón por la que los núcleos grandes, con muchos protones que se repelen entre sí, se vuelven inestables.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Rango de masa",
              prompt: r`Una fuerza llevada por una partícula de masa $m$ tiene un rango de aproximadamente $\frac{\hbar c}{mc^2}$, con $\hbar c = 197$ MeV·fm. En 1935, Hideki Yukawa observó que la fuerza nuclear alcanza aproximadamente 1,4 fm y predijo que una nueva partícula la transportaría. ¿Qué masa implica eso, en MeV? (10 MeV más cercano).`,
              unit: 'MeV',
              answer: 197.3 / 1.4,
              tol: 6,
              wrong: [{ v: 197.3 * 1.4, tol: 6, why: r`La masa y el alcance están inversamente relacionados: $mc^2 = \frac{\hbar c}{\text{alcance}}$.` }],
              explain: r`$\frac{197}{1.4} \approx 140$ MeV. El **pión**, de 140 MeV, se encontró en los rayos cósmicos en 1947, y Yukawa ganó el Premio Nobel en 1949. El mismo razonamiento explica el pequeño alcance de la fuerza débil: la masa de 80 GeV del bosón W da aproximadamente $2.5 \times 10^{-18}$ m.`,
            },
          ],
          recap: [
            "Cuatro fuerzas: fuerte, electromagnética, débil y la gravedad, en fuerza decreciente.",
            "La gravedad domina las grandes escalas porque siempre atrae y nunca anula.",
            "Las fuerzas son transportadas por partículas intercambiadas: gluones, fotones, W y Z.",
          ],
        },
        {
          id: 'antimatter',
          title: "Antimateria",
          summary: "Partículas de espejo",
          icon: 'sparkle',
          steps: [
            {
              type: 'mcq',
              kicker: "Para empezar",
              title: "Un electrón espejo",
              body: r`En 1928, la ecuación de Paul Dirac para el electrón predijo una partícula gemela con la misma masa pero con carga opuesta. En 1932, Carl Anderson lo encontró en los rayos cósmicos.`,
              prompt: "¿Cómo se llama esta partícula?",
              hint: "Debe tener exactamente la masa del electrón pero con carga positiva. El protón también es positivo, pero es aproximadamente 1836 veces más pesado que un electrón.",
              cols: 2,
              choices: [
                { t: "el positrón", ok: true },
                { t: "el protón", why: "El protón también es positivo, pero es aproximadamente 1836 veces más pesado que un electrón. La antipartícula del electrón tiene exactamente la misma masa." },
                { t: "el neutrón", why: "El neutrón no tiene carga." },
              ],
              explain: r`El **positrón** ($e^+$) es el gemelo de antimateria del electrón. Cada partícula tiene una antipartícula con carga opuesta: antiprotones, antineutrones, antiquarks, etc.`,
            },
            {
              type: 'numeric',
              title: "Aniquilación",
              body: r`Cuando un electrón se encuentra con un positrón, se **aniquilan**: ambos se desvanecen, convirtiendo su masa por completo en energía (dos fotones de rayos gamma). Cada uno tiene una energía en reposo de $mc^2 = 0.511$ MeV.`,
              prompt: "¿Cuánta energía se libera cuando un electrón y un positrón (ambos casi en reposo) se aniquilan?",
              unit: 'MeV',
              answer: 1.022,
              tol: 0.002,
              wrong: [{ v: 0.511, tol: 0.001, why: "Ambas partículas se convierten en energía: 2 × 0,511." }],
              explain: r`$2 \times 0.511 = 1.022$ MeV, compartido entre dos fotones gamma de 0,511 MeV cada uno, volando en direcciones opuestas. **Las exploraciones PET** en los hospitales detectan exactamente estos pares de fotones para mapear la actividad en el cuerpo.`,
            },
            {
              type: 'numeric',
              title: "Haciendo antiprotones",
              prompt: r`La energía también puede convertirse en materia: **producción de pares**. Los antiprotones se forman en pares con protones ordinarios. La energía en reposo de un protón es 938,3 MeV. ¿Cuál es la energía mínima necesaria para crear un par protón-antiprotón, en MeV? (1 decimal).`,
              unit: 'MeV',
              answer: 2 * 938.3,
              tol: 0.5,
              wrong: [{ v: 938.3, tol: 0.5, why: "Debe crear dos partículas: un protón y un antiprotón." }],
              hint: "La producción de pares es algo que se hace al revés. La energía debe suministrar al menos la energía restante de ambas partículas nuevas.",
              explain: r`Al menos $2 \times 938.3 = 1876.6$ MeV, disponible en el marco del centro de masa: $E = mc^2$ corre hacia atrás. Disparar un protón a un objetivo estacionario desperdicia la mayor parte de la energía en movimiento, por lo que el Bevatron en Berkeley se construyó con haces de 6,2 GeV y en 1955 produjo los primeros antiprotones.`,
            },
            { /*anim:particles*/
              type: 'explain',
              kicker: "Explora",
              title: "Un par de nada más que luz.",
              body: r`Un rayo gamma de alta energía (discontinuo: al estar descargado no deja rastro) entra en una cámara de burbujas con un campo magnético apuntando hacia la página. Cerca de un núcleo se convierte en un {coral:electron} y un {blue:positron}. Observa sus huellas.`,
              widget: {
                kind: 'graph', equal: true, xmin: -6.5, xmax: 6.5, ymin: -4.6, ymax: 4.6, grid: false, axes: false, maxWidth: 520,
                animate: { param: 't', speed: 1, max: 9, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const t = p.t, els = [], P = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join('');
                  const gx = Math.min(0, -6.5 + 6.5 * (t / 1.2));
                  els.push(s('line', { x1: plot.X(-6.5), y1: plot.Y(0), x2: plot.X(gx), y2: plot.Y(0), stroke: 'var(--ink-3)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }));
                  if (t > 1.2) {
                    const f = Math.min(1, (t - 1.2) / 5.5), n = Math.max(2, Math.floor(900 * f * (2 - f)));
                    els.push(s('path', { d: P(PAIR_TRACKS.minus.slice(0, n).map(([x, y]) => [x, -y])), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 2.2 }));
                    els.push(s('path', { d: P(PAIR_TRACKS.plus.slice(0, Math.floor(n * 0.95)).map(([x, y]) => [x, -y])), fill: 'none', stroke: 'var(--blue)', 'stroke-width': 2.2 }));
                    els.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: 4, class: 'fl-ink' }));
                  }
                  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) els.push(s('path', { d: `M${plot.X(-5.5 + 3.6 * i) - 4} ${plot.Y(-3.4 + 3.4 * j) - 4}l8 8m0 -8l-8 8`, stroke: 'var(--line-2)', 'stroke-width': 1.5 }));
                  return els;
                },
                readout: (p) => (p.t < 1.2 ? "un rayo gamma, invisible en la cámara" : "dos pistas, curvadas en direcciones opuestas y apretándose a medida que desaceleran"),
              },
              after: r`Las dos partículas tienen cargas opuestas, por lo que el campo las dobla en direcciones **opuestas** (la intensidad depende del impulso de cada una). A medida que atraviesan el líquido, pierden energía y una partícula más lenta se curva con más fuerza, por lo que cada pista se enrolla formando una espiral. Huellas curvas como estas fueron la evidencia de que la antimateria es real: Carl Anderson detectó el primer positrón en 1932, y pares como este fueron fotografiados el año siguiente. La energía de la luz se ha convertido en masa, $E = mc^2$ funciona en reversa, lo que necesita un rayo gamma de al menos $2 \times 0.511$ MeV.`,
            },
            {
              type: 'mcq',
              title: "Almacenamiento de antimateria",
              prompt: r`En el CERN, los científicos producen antihidrógeno (un positrón que orbita alrededor de un antiprotón) y lo conservan durante minutos. ¿Cómo pueden almacenar antimateria sin que toque nada?`,
              choices: [
                { t: "Lo atrapan en el vacío con campos magnéticos, que mantienen los átomos alejados de las paredes.", ok: true },
                { t: "En un frasco de vidrio especial a prueba de antimateria.", why: "Cualquier material está hecho de materia: el contacto significa aniquilación." },
                { t: "Lo congelan solido", why: "La congelación no detiene la aniquilación al contacto. Se debe evitar que toque nada." },
              ],
              explain: r`Las antipartículas cargadas pueden ser mantenidas por campos eléctricos y magnéticos en un vacío ultra-alto; el antihidrógeno neutro está sostenido por su pequeño momento magnético en una "botella magnética". Experimentos en 2023 mostraron que el antihidrógeno cae **down** bajo la gravedad, al igual que la materia ordinaria.`,
            },
            {
              type: 'interactive',
              title: "Una pizca de antimateria",
              body: r`Cuando la materia se encuentra con la antimateria, toda la masa se convierte en energía: $E = mc^2$. La bomba de Hiroshima liberó unos 63 TJ ($6.3 \times 10^{13}$ J). Encuentra la masa **total** (materia más antimateria) que liberaría la misma.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2, ymin: 0, ymax: 180, grid: false, height: 260, axes: { xlabel: "masa aniquilada (gramos)", ylabel: "energía (TJ)", xticks: 0.25, yticks: 30 },
                params: { m: { min: 0.01, max: 2, step: 0.01, value: 0.3, label: "masa", color: 'violet', format: (v) => `${v.toFixed(2)} g` } },
                curves: [{ f: (x) => (x / 1000) * 9e16 / 1e12, color: 'violet', width: 3 }, { f: () => 63, color: 'coral', dash: true }],
                points: [{ x: (p) => p.m, y: (p) => (p.m / 1000) * 9e16 / 1e12, color: 'violet' }],
                readout: (p) => `${p.m.toFixed(2)} g → **${((p.m / 1000) * 9e16 / 1e12).toFixed(1)} TJ** (${((p.m / 1000) * 9e16 / 6.3e13).toFixed(2)} Hiroshima)`,
                goal: (p) => Math.abs(p.m - 0.7) < 0.006,
                hint: "m = E / c² = 6,3 × 10¹³ / 9 × 10¹⁶ kg.",
                solution: { m: 0.7 },
              },
              explain: r`$m = \frac{6.3 \times 10^{13}}{9 \times 10^{16}} \approx 7 \times 10^{-4}$ kg: **0,7 gramos**, menos que un clip. La propia bomba convirtió sólo aproximadamente los mismos 0,7 g de la masa de uranio en energía. El CERN ha producido sólo nanogramos de antihidrógeno en total, por lo que las bombas y motores de antimateria siguen siendo ficción.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿A dónde fue?",
              prompt: "El Big Bang debería haber producido cantidades iguales de materia y antimateria. ¿Qué implica la existencia de nuestro universo?",
              choices: [
                { t: "Algún pequeño desequilibrio favoreció la materia, que es uno de los grandes enigmas sin resolver de la física", ok: true },
                { t: "La antimateria se esconde en galaxias lejanas", why: "Los astrónomos no ven señales de radiación de aniquilación que marcaría los límites entre las regiones de materia y antimateria." },
                { t: "Nada: cantidades iguales es exactamente lo que vemos", why: "Nuestro universo está compuesto abrumadoramente de materia." },
              ],
              explain: r`Si la materia y la antimateria se hubieran formado en cantidades perfectamente iguales, se habrían aniquilado, dejando sólo luz. Aproximadamente una partícula de materia adicional por cada mil millones de pares sobrevivió para formar todo lo que vemos. Aún se desconoce por qué sucedió eso.`,
            },
          ],
          recap: [
            "Cada partícula tiene una antipartícula con la misma masa y carga opuesta.",
            r`La aniquilación convierte toda la masa en energía: $e^+e^- \to$ dos fotones de 0,511 MeV.`,
            "Aún no se ha resuelto por qué el universo está hecho de materia y no de antimateria.",
          ],
        },
      ],
    },
    {
      title: "Descubriendo partículas",
      summary: "Colliders y cómo se encontró el Higgs.",
      lessons: [
        {
          id: 'colliders',
          title: "Colisiones de partículas",
          summary: "¿Por qué chocan los colisionadores?",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Energía que puedes utilizar",
              body: r`Para crear una nueva partícula pesada, se necesita suficiente energía en el **marco del centro de masa**: el marco donde el impulso total es cero. Dispara un rayo de energía $E$ a un protón estacionario y la mayor parte de la energía se destina a mover los escombros hacia adelante, no a formar nuevas partículas. La energía utilizable es sólo aproximadamente
$$E_{\text{cm}} \approx \sqrt{2 E\, m_p c^2}$$
Chocan dos rayos de frente, cada uno de energía $E$, y **todos** son utilizables: $E_{\text{cm}} = 2E$.`,
            },
            {
              type: 'interactive',
              title: "¿Objetivo fijo o colisionador?",
              body: r`El LHC colisiona protones de 6,8 TeV cada uno, para obtener 13,6 TeV de energía utilizable. ¿Qué energía debería tener un rayo disparado contra un objetivo **estacionario** para obtener la misma energía utilizable? (El control deslizante es logarítmico, en TeV).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 6, ymin: 0, ymax: 16, grid: false, height: 280, axes: { xlabel: "energía del haz de objetivo fijo (TeV, escala logarítmica)", ylabel: "energía utilizable (TeV)", xticks: 1, yticks: 4, xfmt: (v) => `10${'⁰¹²³⁴⁵⁶'[v]}` },
                params: { e: { min: 0, max: 6, step: 0.01, value: 2, label: "energía del haz", color: 'coral', format: (v) => `${sig(10 ** v, 3, true)} TeV` } },
                curves: [{ f: (x) => Math.sqrt(2 * 10 ** x * 0.000938), color: 'violet', width: 3 }, { f: () => 13.6, color: 'teal', dash: true }],
                points: [{ x: (p) => p.e, y: (p) => Math.sqrt(2 * 10 ** p.e * 0.000938), color: 'coral' }],
                readout: (p) => `haz ${sig(10 ** p.e, 3, true)} TeV en un objetivo fijo → energía utilizable **${Math.sqrt(2 * 10 ** p.e * 0.000938).toFixed(2)} TeV**`,
                goal: (p) => Math.abs(Math.sqrt(2 * 10 ** p.e * 0.000938) - 13.6) < 0.2,
                hint: r`Resuelva $\sqrt{2E \times 0.000938\ \text{TeV}} = 13.6$ TeV.`,
                solution: { e: 4.99 },
              },
              explain: r`Aproximadamente **100.000 TeV**, más de 14.000 veces la energía del haz del LHC. Debido a que la energía utilizable crece sólo como la raíz cuadrada de la energía del rayo para un objetivo fijo, cada máquina moderna de frontera energética choca los rayos de frente.`,
            },
            {
              type: 'numeric',
              title: "Doblando la viga",
              prompt: r`Un campo magnético $B$ dobla una partícula de momento $p$ en un círculo de radio $r = \frac{p}{eB}$. Para un protón de 6,8 TeV, $p/e \approx 2.27 \times 10^{4}$ T·m. Con los imanes de 8,3 T del LHC, ¿cuál es el radio de curvatura, en km? (2 decimales.)`,
              unit: 'km',
              answer: 2.27e4 / 8.3 / 1000,
              tol: 0.03,
              wrong: [{ v: 2.27e4 / 8.3, tol: 20, why: "Eso está en metros. Convertir a km." }],
              hint: r`$r = \frac{2.27 \times 10^4}{8.3}$ m.`,
              explain: r`$r \approx 2.7$ km. El anillo de 27 km del LHC no es sólo imanes: también tiene secciones rectas para experimentos y aceleración, por lo que el radio del anillo (4,3 km) es mayor que el radio de curvatura.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué protones y no electrones?",
              prompt: r`Las partículas que se mueven en círculo irradian energía (**radiación sincrotrón**), y con la misma energía la pérdida crece como $(1/m)^4$. ¿Por qué el LHC utiliza protones en lugar de electrones?`,
              choices: [
                { t: "Un protón es 1836 veces más pesado, por lo que irradia aproximadamente 10¹³ veces menos energía con la misma energía del haz.", ok: true },
                { t: "Los protones son más fáciles de encontrar.", why: "Ambos son fáciles de obtener. El problema es la pérdida de energía en un anillo." },
                { t: "Los electrones no se pueden acelerar", why: "Los electrones se aceleran fácilmente, pero a altas energías en un anillo irradian casi todo." },
              ],
              explain: r`$1836^4 \approx 1.1 \times 10^{13}$. El colisionador LEP, que utilizó el mismo túnel para electrones antes del LHC, alcanzó un máximo de aproximadamente 0,1 TeV por haz debido a esta pérdida. Es probable que los futuros colisionadores de electrones sean lineales o anillos mucho más grandes.`,
            },
            {
              type: 'numeric',
              title: "Vueltas por segundo",
              prompt: r`El anillo del LHC tiene 26,66 km de diámetro y sus protones viajan al 99,999999% de la velocidad de la luz ($3.00 \times 10^8$ m/s). ¿Cuántas vueltas completa cada protón por segundo? (10 más cercano.)`,
              hint: r`Los protones viajan esencialmente a $3.00 \times 10^8$ m/s. Dividir por la longitud del anillo, 26.660 m.`,
              unit: "vueltas/s",
              answer: 3e8 / 26660,
              tol: 15,
              wrong: [{ v: 11.25, tol: 0.1, why: "Convierta el anillo a metros: 26,66 km son 26.660 m." }],
              explain: r`$\frac{3.00 \times 10^8}{26{,}660} \approx 11{,}250$ da vueltas cada segundo. Un rayo puede circular durante diez horas o más, cubriendo más de diez mil millones de kilómetros, más que la distancia hasta Neptuno y viceversa.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Colisiones desordenadas",
              prompt: r`Las colisiones electrón-positrón son "limpias", mientras que las colisiones protón-protón son desordenadas. ¿Por qué?`,
              choices: [
                { t: "Los protones son bolsas de quarks y gluones; cada colisión es en realidad entre dos de esos constituyentes, que transportan partes desconocidas de la energía", ok: true },
                { t: "Los protones son más grandes, por eso chocan con más frecuencia.", why: "El tamaño no es el problema principal. Es que los protones tienen estructura interna." },
                { t: "Los protones tienen más carga.", why: "Tienen la misma magnitud de carga que los electrones." },
              ],
              explain: r`Los electrones son fundamentales, por lo que una colisión electrón-positrón utiliza toda la energía del haz de una manera conocida. En una colisión de protones, normalmente sólo participa un quark o gluón de cada protón, transportando una fracción aleatoria de la energía, mientras que el resto de los protones esparcen escombros por todas partes. Los protones dan energías más altas; Los electrones dan precisión.`,
            },
          ],
          recap: [
            r`Los colisionadores superaron objetivos fijos: $E_{\text{cm}} = 2E$ frente a aproximadamente $\sqrt{2Emc^2}$.`,
            r`Los imanes doblan vigas en círculos de radio $p/eB$.`,
            "Los protones irradian mucho menos que los electrones en los anillos; Los electrones dan colisiones más limpias.",
          ],
        },
        {
          id: 'higgs',
          title: "Encontrar el Higgs",
          summary: "Golpes, fondos y cinco sigma.",
          icon: 'sparkle',
          steps: [
            {
              type: 'explain',
              title: "Reconstruyendo una partícula",
              body: r`El bosón de Higgs se desintegra casi instantáneamente, por lo que nunca se ve directamente. En cambio, los físicos observan sus productos de desintegración. En un raro canal, se desintegra en **dos fotones**. A partir de sus energías $E_1, E_2$ y el ángulo $\theta$ entre ellas, calculan la **masa invariante**
$$m c^2 = \sqrt{2E_1E_2\,(1 - \cos\theta)}$$
que es igual a la masa de lo que los produjo. Todos los pares de fotones de Higgs dan el mismo valor; los pares de otros procesos dan una distribución suave.`,
            },
            {
              type: 'numeric',
              title: "Espalda con espalda",
              prompt: r`Dos fotones de 62,5 GeV cada uno salen disparados en direcciones exactamente opuestas ($\theta = 180°$). ¿Qué masa invariante dan?`,
              hint: r`Utiliza $mc^2 = \sqrt{2E_1E_2(1 - \cos\theta)}$ de la diapositiva anterior, con $\cos 180° = -1$.`,
              unit: 'GeV',
              answer: 125,
              tol: 0.5,
              wrong: [{ v: 62.5, why: r`Con $\cos\theta = -1$: $\sqrt{2 \times 62.5 \times 62.5 \times 2}$.` }, { v: 88.4, tol: 0.5, why: r`$1 - \cos 180° = 2$, no 1.` }],
              explain: r`$\sqrt{2 \times 62.5^2 \times 2} = 2 \times 62.5 = 125$ GeV: exactamente lo que daría un Higgs en reposo. En colisiones reales, el Higgs se mueve, por lo que los fotones no están espalda con espalda, pero la masa invariante siempre resulta la misma.`,
            },
            {
              type: 'interactive',
              title: "Buscando un golpe",
              body: r`Aquí hay un histograma simulado de masas invariantes de dos fotones. La mayoría de los pares provienen de procesos ordinarios (un fondo descendente); un Higgs añade un pequeño aumento a 125 GeV. Recopile más datos hasta que el aumento alcance **5 desviaciones estándar** (5σ), el umbral de descubrimiento.`,
              widget: {
                kind: 'graph', xmin: 100, xmax: 160, ymin: 0, ymax: 1.25, grid: false, height: 300, axes: { xlabel: "masa de dos fotones (GeV)", ylabel: "eventos (escalados)", xticks: 10, yticks: 2 },
                params: { L: { min: 1, max: 40, step: 1, value: 4, label: "cantidad de datos", color: 'violet', format: (v) => `Unidades ${v}` } },
                extra: ({ plot, p, s }) => { const els = [], peak = (higgsBg(100) + 0) * p.L * 1.15; for (let m = 100; m < 160; m++) { const mu = (higgsBg(m + 0.5) + higgsSig(m + 0.5)) * p.L, n = Math.max(0, mu + Math.sqrt(mu) * noise(m, p.L)); els.push(s('rect', { x: plot.X(m) + 1, y: plot.Y(n / peak), width: plot.X(1) - plot.X(0) - 2, height: plot.Y(0) - plot.Y(n / peak), class: m >= 121 && m <= 128 ? 'fl-coral' : 'fl-blue', opacity: 0.85 })); } let d = ''; for (let m = 100; m <= 160; m += 0.5) d += `${m === 100 ? 'M' : 'L'}${plot.X(m).toFixed(1)} ${plot.Y((higgsBg(m) * p.L) / peak).toFixed(1)}`; els.push(s('path', { d, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2, 'stroke-dasharray': '6 4' })); return els; },
                readout: (p) => `importancia de la señal en la ventana de 121–129 GeV: **${higgsZ(p.L).toFixed(1)}σ**${higgsZ(p.L) >= 5 ? " · descubrimiento!" : ''}`,
                goal: (p) => higgsZ(p.L) >= 5,
                hint: "La importancia crece como la raíz cuadrada de la cantidad de datos.",
                solution: { L: 26 },
              },
              explain: r`El aumento se destaca una vez que la importancia alcanza 5σ: con 4 veces los datos, la señal crece 4 veces pero la oscilación aleatoria del fondo solo se duplica, por lo que la importancia se duplica. El 4 de julio de 2012, los experimentos ATLAS y CMS anunciaron exactamente esto: un nuevo bosón cercano a los 125 GeV. Peter Higgs y François Englert, que lo predijeron en 1964, ganaron el Premio Nobel en 2013.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué cinco sigma?",
              prompt: r`Un resultado de 5σ significa que, si realmente no hubiera ninguna partícula nueva, una fluctuación de fondo tan grande ocurriría por casualidad sólo una vez cada 3,5 millones de intentos. ¿Por qué los físicos de partículas exigen un listón tan alto?`,
              choices: [
                { t: "Buscan en muchos rangos de masas y canales, por lo que se esperan pequeñas casualidades en alguna parte; y los últimos 3σ “descubrimientos” han desaparecido con más datos", ok: true },
                { t: "Porque 5 es el estándar en toda la ciencia", why: "La mayoría de los campos utilizan umbrales mucho más bajos, como p <0,05 (aproximadamente 2σ)." },
                { t: "Para que los experimentos duren más tiempo", why: "El umbral protege contra falsos descubrimientos." },
              ],
              explain: r`Mirar a través de un amplio rango de masas es como probar muchas hipótesis a la vez (el "efecto de mirar a otra parte" del problema de las comparaciones múltiples). Varios golpes de 3σ, como el famoso exceso de dos fotones de 750 GeV en 2015, se desvanecieron con más datos. Cinco sigma hace que las falsas alarmas sean raras.`,
            },
            {
              type: 'numeric',
              title: "No espalda con espalda",
              prompt: r`Un Higgs en movimiento se desintegra en fotones de 100 GeV y 50 GeV, con un ángulo entre ellos $\cos\theta = -0.5625$. Usando $mc^2 = \sqrt{2E_1E_2(1 - \cos\theta)}$, ¿cuál es la masa invariante, en GeV?`,
              unit: 'GeV',
              answer: Math.sqrt(2 * 100 * 50 * 1.5625),
              tol: 0.5,
              wrong: [{ v: 150, tol: 0.5, why: r`Simplemente agregar las energías ignora el ángulo entre los fotones. Utilice la fórmula: $\sqrt{2 \times 100 \times 50 \times 1.5625}$.` }],
              explain: r`$\sqrt{10{,}000 \times 1.5625} = \sqrt{15{,}625} = 125$ GeV. Los fotones tienen energías desiguales y no están espalda con espalda, porque el Higgs se estaba moviendo, pero la masa invariante sale igual. Eso es lo que permite a los físicos acumular desintegraciones de los bosones de Higgs que se mueven en todas direcciones formando un solo golpe.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Duplicando la importancia",
              prompt: r`Un análisis ve un aumento de 2,5σ. La importancia crece a medida que $\sqrt{\text{datos}}$. ¿Cuántas veces más datos se necesitan para alcanzar 5σ?`,
              hint: r`El significado es $\sqrt{\text{datos}}$. Duplicarlo de 2,5σ a 5σ necesita $\sqrt{\text{datos}}$ dos veces más grande.`,
              unit: '×',
              answer: 4,
              wrong: [{ v: 2, why: r`Duplicar la importancia necesita $2^2$ multiplicar los datos.` }],
              explain: r`$\left(\frac{5}{2.5}\right)^2 = 4$ multiplica los datos. Por eso los descubrimientos suelen tardar años después de los primeros indicios: cada paso hacia la certeza cuesta cuadráticamente más colisiones.`,
            },
          ],
          recap: [
            "La masa invariante de los productos de desintegración revela la masa de la partícula original.",
            "Las señales aparecen como protuberancias sobre un fondo liso; la importancia crece a medida que √ (datos).",
            "La física de partículas requiere 5σ antes de afirmar un descubrimiento.",
          ],
        },
        {
          id: 'tracks',
          title: "Cómo se interpretan las trazas de partículas",
          summary: "Momento de la curvatura",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Doblado por un imán",
              body: r`Los detectores de partículas se encuentran dentro de potentes imanes. Una partícula cargada que cruza un campo magnético $B$ se curva en un círculo, y cuanto más rápida (más impulso) es, más recto es su camino. Para una partícula con una unidad de carga,
$$p = 0.3\,B\,r,$$
con impulso $p$ en GeV/$c$, campo $B$ en tesla y radio $r$ en metros. Las partículas positivas y negativas se curvan en direcciones **opuestas**, por lo que la pista también revela el signo de la carga.`,
            },
            {
              type: 'numeric',
              title: "Una curva suave",
              prompt: r`En un campo de 2 T, una pista se curva con un radio de 1 m. ¿Cuál es el momento de la partícula, en GeV/$c$?`,
              hint: r`$p = 0.3\,B\,r = 0.3 \times 2 \times 1$ GeV/$c$.`,
              unit: 'GeV/c',
              answer: 0.6,
              tol: 0.001,
              explain: r`$p = 0.3 \times 2 \times 1 = 0.6$ GeV/$c$.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Dentro del detector",
              prompt: r`El detector CMS del CERN tiene un campo de 4 T. Las huellas comienzan en el punto de colisión (centro). Encuentra el momento de una partícula cuya trayectoria se curva con un radio **2 m**.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.4, xmax: 1.4, ymin: -1.4, ymax: 1.4, grid: false, axes: false, maxWidth: 360, pad: 6,
                params: { p: { min: 0.2, max: 20, step: 0.1, value: 1, label: "impulso", color: 'coral', format: (v) => `${v.toFixed(1)} GeV/c` } },
                extra: ({ plot, p, s }) => { const out = [s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(1.2) - plot.X(0), fill: 'none', stroke: 'var(--line-2)', 'stroke-width': 2 })]; for (const rr of [0.3, 0.6, 0.9]) out.push(s('circle', { cx: plot.X(0), cy: plot.Y(0), r: plot.X(rr) - plot.X(0), fill: 'none', stroke: 'var(--line)', 'stroke-dasharray': '3 5' })); const arc = (pp, ang, sgn, col, w) => { const R = pp / (0.3 * 4), pts = []; for (let i = 0; i <= 200; i++) { const t = (i / 200) * Math.min(Math.PI, 2.4 / R); const x = R * Math.sin(t), y = sgn * R * (1 - Math.cos(t)); const X = x * Math.cos(ang) - y * Math.sin(ang), Y = x * Math.sin(ang) + y * Math.cos(ang); if (Math.hypot(X, Y) > 1.2) break; pts.push([X, Y]); } return s('path', { d: pts.map(([x, y], i) => `${i ? 'L' : 'M'}${plot.X(x).toFixed(1)} ${plot.Y(y).toFixed(1)}`).join(''), fill: 'none', stroke: col, 'stroke-width': w }); }; [[0.5, 1.2, 1], [1.5, 2.6, -1], [8, 4.0, 1], [0.8, 5.2, -1]].forEach(([pp, a, sg]) => out.push(arc(pp, a, sg, 'var(--ink-3)', 1.3))); out.push(arc(p.p, 0.3, 1, 'var(--coral)', 3)); return out; },
                readout: (p) => `radio de curvatura **${(p.p / (0.3 * 4)).toFixed(2)} m** (el seguidor llega a 1,2 m del centro)`,
                goal: (p) => Math.abs(p.p - 2.4) < 0.05,
                hint: 'p = 0.3 × 4 × 2.',
                solution: { p: 2.4 },
              },
              explain: r`$p = 0.3 \times 4 \times 2 = 2.4$ GeV/$c$. Un muón de 100 GeV se curvaría con un radio de 83 m, apenas doblándose dentro del detector, por lo que los físicos miden pequeñas desviaciones de una línea recta con sensores de silicio con una precisión de aproximadamente 10 µm.`,
            },
            {
              type: 'mcq',
              title: "Rizos opuestos",
              prompt: r`Del mismo punto salen dos pistas con la misma curvatura, pero una gira en el sentido de las agujas del reloj y la otra en el sentido contrario a las agujas del reloj. ¿Qué puedes concluir?`,
              choices: [
                { t: "Tienen el mismo impulso y cargas opuestas, por ejemplo un electrón y un positrón.", ok: true },
                { t: "Tienen diferentes masas", why: "La curvatura depende del impulso y la carga, no directamente de la masa." },
                { t: "Uno retrocede en el tiempo", why: "Una idea divertida de los diagramas de Feynman, pero la lectura sencilla es de cargas opuestas." },
              ],
              explain: r`La fuerza magnética $q\,\mathbf v \times \mathbf B$ invierte la dirección con el signo de $q$. Carl Anderson descubrió el positrón en 1932 exactamente a partir de una pista de este tipo: un "electrón" que se curvaba en sentido contrario.`,
            },
            {
              type: 'numeric',
              title: "¿Qué tan torcida es una vía rápida?",
              prompt: r`Una pista de 8,33 m de radio cruza 1 m del detector. La **sagita** (qué tan lejos sobresale la mitad del arco de una línea recta) es aproximadamente $\frac{L^2}{8r}$. ¿Cuántos centímetros es eso? (1 decimal).`,
              unit: 'cm',
              answer: (1 / (8 * 8.33)) * 100,
              tol: 0.05,
              explain: r`$\frac{1^2}{8 \times 8.33} \approx 0.015$ m $= 1.5$ cm. Un mayor impulso significa una sagita más pequeña, por lo que la precisión de las mediciones del impulso disminuye a medida que el impulso aumenta.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Por qué imanes tan fuertes?",
              prompt: r`CMS utiliza un imán superconductor de 4 T (unas 100.000 veces el campo de la Tierra) y un rastreador de gran tamaño. ¿Por qué?`,
              choices: [
                { t: "En momentos muy altos, las pistas son casi rectas; un campo potente y un brazo de palanca largo hacen que la pequeña curvatura sea mensurable", ok: true },
                { t: "Para acelerar las partículas", why: "Los campos magnéticos doblan las partículas pero no cambian su velocidad." },
                { t: "Para detener las partículas", why: "Los calorímetros detienen las partículas; el imán curva sus trayectorias para medir el impulso." },
              ],
              explain: r`Sagitario escala como $\frac{BL^2}{p}$: duplicar el campo lo duplica y duplicar el tamaño del rastreador lo cuadriplica. Es por eso que detectores como CMS (Compact Muon Solenoid) y ATLAS están construidos alrededor de enormes imanes.`,
            },
          ],
          recap: [
            r`Una vía cargada curva con $p = 0.3\,B\,r$ (GeV/$c$, tesla, metros).`,
            "La dirección del rizo da el signo de la carga.",
            "Las partículas rápidas se doblan poco; Los campos fuertes y los grandes rastreadores los miden.",
          ],
        },
      ],
    },
  ],
};
