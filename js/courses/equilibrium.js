import { fix, sig } from '../lib/svg.js';
import { sup } from '../lib/chem.js';
import { r, FS } from './_chem.js';

// 10 to a power, for log-scale axes
const pow10 = (v) => `10${sup(String(Math.round(v)))}`;

// ---------- two tanks joined by pipes (A ⇌ B) ----------
const tankB = (t, kf, kb) => (kf / (kf + kb)) * (1 - Math.exp(-(kf + kb) * t));
function tanks({ kf = 0.3, kb = 0.3, sliders = true, goal, solution } = {}) {
  return {
    kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 6, grid: false, axes: false, height: 260,
    params: {
      kf: { min: 0.1, max: 0.9, step: 0.05, value: kf, label: "Tubería A → B", color: 'blue', slider: sliders },
      kb: { min: 0.1, max: 0.9, step: 0.05, value: kb, label: "B → Una tubería", color: 'coral', slider: sliders },
    },
    animate: { param: 't', speed: 1.4, max: 14, loop: false, autoplay: true },
    extra: ({ plot, p, s }) => {
      const b = tankB(p.t, p.kf, p.kb), a = 1 - b;
      const out = [];
      const tank = (x0, lvl, col, name) => {
        const top = plot.Y(5.2), bot = plot.Y(0.8), h = bot - top;
        out.push(s('rect', { x: plot.X(x0), y: bot - h * lvl, width: plot.X(x0 + 3) - plot.X(x0), height: h * lvl, fill: col, 'fill-opacity': 0.35 }));
        out.push(s('path', { d: `M${plot.X(x0)} ${top}V${bot}H${plot.X(x0 + 3)}V${top}`, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3 }));
        out.push(s('text', { x: plot.X(x0 + 1.5), y: plot.Y(0.25), 'text-anchor': 'middle', class: 'lbl', style: FS(15), text: `${name}: ${fix(lvl * 100, 0)}%` }));
      };
      tank(0.8, a, 'var(--blue)', 'A');
      tank(6.2, b, 'var(--coral)', 'B');
      const fA = p.kf * a, fB = p.kb * b, w = (f) => 2 + 14 * f;
      out.push(s('line', { x1: plot.X(3.9), x2: plot.X(6.0), y1: plot.Y(1.6), y2: plot.Y(1.6), stroke: 'var(--blue)', 'stroke-width': w(fA), 'marker-end': 'url(#arrow-blue)' }));
      out.push(s('line', { x1: plot.X(6.0), x2: plot.X(3.9), y1: plot.Y(2.6), y2: plot.Y(2.6), stroke: 'var(--coral)', 'stroke-width': w(fB), 'marker-end': 'url(#arrow-coral)' }));
      return out;
    },
    readout: (p) => {
      const b = tankB(p.t, p.kf, p.kb), a = 1 - b;
      return `caudal A→B ${fix(p.kf * a, 3)} · caudal B→A ${fix(p.kb * b, 3)} · relación B/A ${fix(b / Math.max(a, 1e-9), 2)}`;
    },
    goal, solution,
  };
}

// ---------- H2 + I2 ⇌ 2HI, K = 50 ----------
const KHI = 50;
const qHI = (h, i, hi) => (hi * hi) / Math.max(h * i, 1e-12);

// ---------- cobalt chloride: pink Co(H2O)6 2+ ⇌ blue CoCl4 2− (endothermic) ----------
const blueFrac = (Tc, cl) => { const k = 9.77e-4 * Math.exp(-6014 * (1 / (Tc + 273.15) - 1 / 293.15)); const x = k * cl ** 4; return x / (1 + x); };
function cobalt({ T0 = 20, cl0 = 4, fixT = false, fixCl = false, goal, solution } = {}) {
  return {
    kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5, grid: false, axes: false, height: 240,
    params: {
      T: { min: 0, max: 100, step: 5, value: T0, label: "Temperatura", color: 'coral', format: (v) => `${v} °C`, slider: !fixT },
      cl: { min: 1, max: 8, step: 0.5, value: cl0, label: "Cloruro", color: 'teal', format: (v) => `${fix(v, 1)} M`, slider: !fixCl },
    },
    extra: ({ plot, p, s }) => {
      const f = blueFrac(p.T, p.cl);
      const col = `color-mix(in srgb, #2f5bd3 ${fix(f * 100, 0)}%, #e98bb6)`;
      const x0 = plot.X(4.2), x1 = plot.X(5.8), top = plot.Y(4.7), bot = plot.Y(0.5);
      return [
        s('path', { d: `M${x0} ${top}V${bot - 30}A${(x1 - x0) / 2} ${(x1 - x0) / 2} 0 0 0 ${x1} ${bot - 30}V${top}`, style: `fill:${col}`, stroke: 'none' }),
        s('rect', { x: x0 - 1, y: top - 14, width: x1 - x0 + 2, height: plot.Y(3.9) - top + 14, fill: 'var(--surface)' }),
        s('path', { d: `M${x0} ${top - 14}V${bot - 30}A${(x1 - x0) / 2} ${(x1 - x0) / 2} 0 0 0 ${x1} ${bot - 30}V${top - 14}`, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3 }),
        s('text', { x: plot.X(2), y: plot.Y(2.5), 'text-anchor': 'middle', class: 'lbl', style: `fill:#c2577f;${FS(15)}`, text: "rosa Co(H₂O)₆²⁺" }),
        s('text', { x: plot.X(8), y: plot.Y(2.5), 'text-anchor': 'middle', class: 'lbl', style: `fill:var(--blue);${FS(15)}`, text: "azul CoCl₄²⁻" }),
      ];
    },
    readout: (p) => `${fix(blueFrac(p.T, p.cl) * 100, 0)}% del cobalto está en forma azul.`,
    goal, solution,
  };
}

// ---------- ammonia: N2 + 3H2 ⇌ 2NH3 (a model fitted to classic yield tables) ----------
function nh3Yield(Tc, P) {
  const k = Math.exp(106000 / (8.314 * (Tc + 273.15)) - 229 / 8.314);
  let lo = 0, hi = 0.999999;
  for (let i = 0; i < 60; i++) {
    const x = (lo + hi) / 2, n = 4 - 2 * x;
    const q = (2 * x / n) ** 2 / (((1 - x) / n) * ((3 * (1 - x)) / n) ** 3 * P * P);
    if (q < k) lo = x; else hi = x;
  }
  const x = (lo + hi) / 2;
  return (2 * x) / (4 - 2 * x);
}
const speed = (Tc) => 1 - Math.exp(-Math.exp((Tc - 400) / 40));

// ---------- solubility ----------
const KSP_AGCL = 1.8e-10;

// ---------- mystery ions ----------
const TESTS = ["nada todavía", "cloruro", "sulfato", "hidróxido"];
const RESULT = {
  'Ag+': [null, ['white', '#f2f2f2'], null, ["marrón", '#7b5a3c']],
  'Ba 2+': [null, null, ['white', '#f2f2f2'], null],
  'Cu 2+': [null, null, null, ["azul pálido", '#6fa8dc']],
  'Fe 3+': [null, null, null, ["marrón oxidado", '#a0522d']],
  'Pb 2+': [null, ['white', '#f2f2f2'], ['white', '#f2f2f2'], ['white', '#f2f2f2']],
};
const TINT = { 'Cu 2+': '#9cc3e6', 'Fe 3+': '#e8c27a' };
function mystery(ion) {
  return {
    kind: 'graph', xmin: 0, xmax: 10, ymin: 0, ymax: 5, grid: false, axes: false, height: 230,
    params: { r: { min: 0, max: 3, step: 1, value: 0, label: "Añadir", format: (v) => TESTS[v] } },
    extra: ({ plot, p, s }) => {
      const res = RESULT[ion][p.r], liquid = TINT[ion] || '#dfe9f3';
      const x0 = plot.X(4.3), x1 = plot.X(5.7), top = plot.Y(4.6), bot = plot.Y(0.5), mid = plot.Y(2.6);
      const out = [s('path', { d: `M${x0} ${mid}V${bot - 26}A${(x1 - x0) / 2} ${(x1 - x0) / 2} 0 0 0 ${x1} ${bot - 26}V${mid}Z`, style: `fill:${liquid}`, 'fill-opacity': 0.8 })];
      if (res) {
        for (let k = 0; k < 26; k++) out.push(s('circle', { cx: x0 + 8 + ((k * 37) % 100) / 100 * (x1 - x0 - 16), cy: bot - 10 - ((k * 53) % 100) / 100 * 40, r: 4.5, style: `fill:${res[1]}`, stroke: 'var(--ink-3)', 'stroke-width': 0.8 }));
      }
      out.push(s('path', { d: `M${x0} ${top}V${bot - 26}A${(x1 - x0) / 2} ${(x1 - x0) / 2} 0 0 0 ${x1} ${bot - 26}V${top}`, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3 }));
      return out;
    },
    readout: (p) => (p.r === 0 ? "Una solución transparente que contiene un ion metálico desconocido." : RESULT[ion][p.r] ? `añadiendo ${TESTS[p.r]}: se forma un **precipitado ${RESULT[ion][p.r][0]}**` : `agregando ${TESTS[p.r]}: **sin cambios**`),
    ready: true,
  };
}

// ---------- A ⇌ B with K = 2: add A, later remove B, and watch the mixture recover ----------
// each disturbance resets the start of an exponential approach (rate kf + kb) to the new equilibrium
const LC_EVENTS = [[0, 1, 2], [2.5, 2.5, 2], [10, 1.5, 1]]; // [time, A just after, B just after]
const lcConc = (t) => {
  let ev = LC_EVENTS[0];
  for (const e of LC_EVENTS) if (t >= e[0]) ev = e;
  const [t0, a0, b0] = ev, tot = a0 + b0, aeq = tot / 3, f = Math.exp(-0.75 * (t - t0));
  const a = aeq + (a0 - aeq) * f;
  return [a, tot - a];
};

export default {
  id: 'equilibrium',
  subject: 'physics',
  title: "Equilibrio químico",
  level: "Intermedio",
  cover: 'equilibrium',
  tagline: "Reacciones que se desarrollan en ambos sentidos: K y Q, mesas ICE, Le Chatelier, amoníaco y precipitados.",
  description: r`Muchas reacciones nunca terminan: se establecen en un equilibrio donde las reacciones hacia adelante y hacia atrás corren a la misma velocidad. Observa cómo se nivelan dos tanques, escriba y use constantes de equilibrio, prediga en qué dirección se moverá una mezcla y resuelva el punto de equilibrio arrastrándola a lo largo de una curva. Luego, impulse los equilibrios con calor y concentración, haga funcionar una planta de amoníaco contrarreloj y utilice la solubilidad para identificar iones misteriosos por los precipitados que forman.`,
  prereq: "Reacciones químicas",
  chapters: [
    {
      title: "El punto de equilibrio",
      summary: "K, Q y resolviendo el equilibrio.",
      lessons: [
        {
          id: 'dynamic',
          title: "Tráfico bidireccional",
          summary: "El equilibrio está ocupado, no quieto.",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Dos tanques",
              body: r`Imagina una reacción $\mathrm{A \rightleftharpoons B}$ como dos tanques unidos por dos tuberías. El agua fluye de A a B a una velocidad proporcional al nivel de A, y regresa de B a A a una velocidad proporcional al nivel de B. Las flechas muestran los dos flujos.`,
              widget: tanks({ kf: 0.4, kb: 0.2 }),
              after: r`Los niveles dejan de cambiar cuando los dos flujos son iguales, pero el agua sigue moviéndose en ambos sentidos. Eso es **equilibrio dinámico**: a nivel molecular las reacciones nunca se detienen, simplemente se equilibran.`,
            },
            {
              type: 'mcq',
              title: "En equilibrio",
              prompt: "Una vez que una mezcla de reacción ha alcanzado el equilibrio, ¿qué es cierto?",
              choices: [
                { t: "Las reacciones directas e inversas continúan a la misma velocidad", ok: true },
                { t: "Ambas reacciones han cesado.", why: "Las moléculas siguen reaccionando en ambos sentidos; sólo las cantidades globales dejan de cambiar." },
                { t: "Hay cantidades iguales de reactivos y productos.", why: "Las cantidades pueden ser muy desiguales. Son las tarifas las que son iguales." },
              ],
              explain: r`Tarifas iguales, no cantidades iguales. Los experimentos con trazadores con átomos radiactivos muestran que las moléculas cambian continuamente entre reactivo y producto, incluso cuando parece que no sucede nada.`,
            },
            {
              type: 'interactive',
              title: "Establecer el equilibrio",
              prompt: r`Elige los dos tamaños de tubería de manera que, en equilibrio, el tanque B termine conteniendo tres veces más que el tanque A.`,
              widget: tanks({ kf: 0.3, kb: 0.3, goal: (p) => (Math.abs(p.kf / p.kb - 3) < 0.01 ? true : { ok: false, msg: `En equilibrio B/A es igual a la relación de las tuberías: ahora mismo ${fix(p.kf / p.kb, 2)}.` }), solution: { kf: 0.6, kb: 0.2 } }),
              explain: r`En el equilibrio $k_f[\mathrm A] = k_b[\mathrm B]$, entonces $[\mathrm B]/[\mathrm A] = k_f / k_b$. Cualquier par con $k_f = 3k_b$ funciona (0,3 y 0,1, 0,6 y 0,2, 0,9 y 0,3). La relación de las constantes de velocidad es la **constante de equilibrio**, $K = 3$.`,
            },
            {
              type: 'numeric',
              title: "Tarifas a K",
              prompt: r`Para $\mathrm{A \rightleftharpoons B}$, la constante de velocidad directa es 0,50 por segundo y la inversa es 0,10 por segundo. ¿Qué es $K = [\mathrm B]/[\mathrm A]$ en equilibrio?`,
              answer: 5,
              tol: 0.01,
              wrong: [{ v: 0.2, why: "Eso es A sobre B. K coloca los productos en la cima." }],
              explain: r`$K = 0.50 / 0.10 = 5$: en equilibrio hay cinco veces más B que A, por lo que $\tfrac56$ del material es B.`,
            },
            {
              type: 'mcq',
              title: "Empezando desde el otro lado",
              prompt: "Si comienzas con el tanque B lleno y el A vacío (mismas tuberías), ¿dónde terminan los niveles?",
              choices: [
                { t: "Exactamente a los mismos niveles que antes.", ok: true },
                { t: "Con más en B, ya que empezó allí.", why: "El equilibrio final depende sólo de las tuberías, no de dónde se empieza." },
                { t: "Con niveles iguales", why: "Sólo si los dos tubos fueran del mismo tamaño." },
              ],
              explain: r`Se puede alcanzar el equilibrio desde cualquier lado y siempre alcanza la misma composición (para la misma cantidad total y temperatura). Esta es una prueba que utilizan los químicos para demostrar que una mezcla realmente está en equilibrio.`,
            },
          ],
          recap: [
            "Equilibrio dinámico: tipos de cambio directos e inversos iguales, ambos todavía en funcionamiento.",
            "Para A ⇌ B, K = [B]/[A] = k_forward / k_reverse.",
          ],
        },
        {
          id: 'k',
          title: "La constante de equilibrio",
          summary: "Escribir y leer K",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              title: "Productos sobre reactivos",
              body: r`Para una reacción general $a\mathrm{A} + b\mathrm{B} \rightleftharpoons c\mathrm{C} + d\mathrm{D}$, las concentraciones en equilibrio siempre satisfacen
$$K = \frac{[\mathrm C]^c\,[\mathrm D]^d}{[\mathrm A]^a\,[\mathrm B]^b}$$
la **ley de la acción de masas** (Guldberg y Waage, 1864). Los coeficientes se convierten en potencias; los productos van encima. $K$ depende sólo de la temperatura.

Los sólidos puros y los líquidos puros quedan fuera: su "concentración" no puede cambiar, por lo que se incorpora a $K$.`,
            },
            {
              type: 'mcq',
              title: "Escríbelo",
              prompt: r`¿Cuál es la constante de equilibrio para $\mathrm{N_2 + 3H_2 \rightleftharpoons 2NH_3}$?`,
              choices: [
                { t: r`$K = \dfrac{[\mathrm{NH_3}]^2}{[\mathrm{N_2}][\mathrm{H_2}]^3}$`, ok: true },
                { t: r`$K = \dfrac{2[\mathrm{NH_3}]}{[\mathrm{N_2}] \cdot 3[\mathrm{H_2}]}$`, why: "Los coeficientes se convierten en potencias, no en multiplicadores." },
                { t: r`$K = \dfrac{[\mathrm{N_2}][\mathrm{H_2}]^3}{[\mathrm{NH_3}]^2}$`, why: "Eso está al revés: los productos van arriba." },
              ],
              explain: r`El amoníaco, el producto, encima, al cuadrado porque se forman dos moléculas; nitrógeno e hidrógeno a continuación, con el hidrógeno en cubos.`,
            },
            {
              type: 'numeric',
              title: "De medidas",
              prompt: r`En equilibrio en $\mathrm{N_2O_4 \rightleftharpoons 2NO_2}$, un matraz contiene $[\mathrm{N_2O_4}] = 0.0244$ M y $[\mathrm{NO_2}] = 0.0120$ M. Calcula $K$.`,
              answer: 0.0059,
              relTol: 0.02,
              wrong: [{ v: 0.492, why: r`Cuadre la concentración de $\mathrm{NO_2}$: $0.0120^2 / 0.0244$.` }],
              explain: r`$K = 0.0120^2 / 0.0244 = 0.000144 / 0.0244 \approx 0.0059$.`,
            },
            {
              type: 'explain',
              title: "Lo que te dice el tamaño de K",
              body: r`Para un $\mathrm{A \rightleftharpoons B}$ simple, la fracción que termina como B es $K/(1+K)$. Desliza $K$ en doce potencias de diez:`,
              widget: {
                kind: 'graph', xmin: -6, xmax: 6, ymin: 0, ymax: 1, height: 280, grid: false,
                axes: { xticks: 2, yticks: 0.25, xlabel: 'K', ylabel: "fracción como producto", yAt: 0, xAt: -6, xfmt: pow10, yfmt: (v) => `${Math.round(v * 100)}%` },
                params: { lk: { min: -6, max: 6, step: 0.5, value: 0, label: 'K', format: (v) => sig(10 ** v, 2, true) } },
                curves: [{ f: (x) => 10 ** x / (1 + 10 ** x), color: 'violet' }],
                points: [{ x: (p) => p.lk, y: (p) => 10 ** p.lk / (1 + 10 ** p.lk), color: 'coral' }],
                readout: (p) => `K = ${sig(10 ** p.lk, 2, true)}: **${fix((100 * 10 ** p.lk) / (1 + 10 ** p.lk), 2)}%** productos`,
              },
              after: r`$K \gg 1$: prácticamente todos los productos, la reacción "llega a su fin". $K \ll 1$: casi ninguna reacción. Sólo cuando $K$ está entre 0,01 y 100, hay cantidades considerables de ambos.`,
            },
            {
              type: 'mcq',
              title: "Caen los sólidos",
              prompt: r`¿Qué es $K$ para $\mathrm{CaCO_3(s) \rightleftharpoons CaO(s) + CO_2(g)}$?`,
              choices: [
                { t: r`$K = [\mathrm{CO_2}]$`, ok: true },
                { t: r`$K = \dfrac{[\mathrm{CaO}][\mathrm{CO_2}]}{[\mathrm{CaCO_3}]}$`, why: "Los sólidos puros quedan fuera de K." },
                { t: r`$K = \dfrac{1}{[\mathrm{CO_2}]}$`, why: "El CO₂ es un producto, por lo que va encima." },
              ],
              explain: r`Sólo el gas cuenta. Entonces, a una temperatura dada, hay una presión particular de $\mathrm{CO_2}$ sobre la piedra caliza calentada, por mucho sólido que haya presente.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Dale la vuelta",
              prompt: r`$\mathrm{N_2O_4 \rightleftharpoons 2NO_2}$ tiene $K = 0.0059$. ¿Qué es $K$ para la reacción inversa, $\mathrm{2NO_2 \rightleftharpoons N_2O_4}$? (Número entero más cercano).`,
              answer: 169,
              tol: 2,
              wrong: [{ v: -0.0059, why: "Los valores de K nunca son negativos. La inversión requiere el recíproco." }],
              explain: r`Al invertir la reacción, se invierte la fracción: $K' = 1/K = 1/0.0059 \approx 169$.`,
            },
          ],
          recap: [
            "K = productos^coeficientes ÷ reactivos^coeficientes; omita sólidos y líquidos puros.",
            "Big K → principalmente productos; pequeño K → en su mayoría reactivos.",
            "Reacción inversa: K se convierte en 1/K.",
          ],
        },
        {
          id: 'q',
          title: "¿Hacia dónde irá?",
          summary: "El cociente de reacción",
          icon: 'right',
          steps: [
            {
              type: 'explain',
              title: "P: la misma fracción, en cualquier momento",
              body: r`El **cociente de reacción** $Q$ tiene la misma forma que $K$ pero usa las concentraciones actuales, en cualquier momento. Compararlo con $K$ dice en qué dirección se moverá la reacción:
- $Q < K$: muy pocos productos; la reacción sigue **adelante**.
- $Q > K$: demasiados productos; va **hacia atrás**.
- $Q = K$: ya en equilibrio.`,
            },
            {
              type: 'interactive',
              title: "Ya equilibrado",
              prompt: r`Para $\mathrm{H_2 + I_2 \rightleftharpoons 2HI}$, $K = 50$ a 450 °C. Elige una mezcla que **ya esté en equilibrio** ($Q$ dentro del 2 % de $K$).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 3, ymin: 0, ymax: 1.6, grid: false, height: 260, padB: 50,
                axes: { xticks: 0, yticks: 0.4, ylabel: "concentración (M)", yAt: 0 }, stackSliders: true,
                params: {
                  h: { min: 0.05, max: 1, step: 0.05, value: 0.2, label: 'H₂', color: 'blue', format: (v) => `${fix(v, 2)} M` },
                  i: { min: 0.05, max: 1, step: 0.05, value: 0.2, label: 'I₂', color: 'violet', format: (v) => `${fix(v, 2)} M` },
                  hi: { min: 0, max: 1.6, step: 0.01, value: 0.4, label: 'HI', color: 'coral', format: (v) => `${fix(v, 2)} M` },
                },
                under: ({ plot, p, s }) => [['h', 'blue'], ['i', 'violet'], ['hi', 'coral']].map(([k, c], j) => s('rect', { x: plot.X(j + 0.25), y: plot.Y(p[k]), width: plot.X(0.5) - plot.X(0), height: plot.Y(0) - plot.Y(p[k]), rx: 5, class: `fl-${c}` })),
                extra: ({ plot, s }) => ['H₂', 'I₂', 'HI'].map((t, j) => s('text', { x: plot.X(j + 0.5), y: plot.bottom + 22, 'text-anchor': 'middle', class: 'lbl', style: FS(15), text: t })),
                readout: (p) => { const q = qHI(p.h, p.i, p.hi); return `Q = ${sig(q, 3)} · ${Math.abs(q / KHI - 1) <= 0.02 ? "en equilibrio ✓" : q < KHI ? "Q < K: irá hacia adelante →" : "Q > K: irá hacia atrás ←"}`; },
                goal: (p) => (Math.abs(qHI(p.h, p.i, p.hi) / KHI - 1) <= 0.02 ? true : { ok: false, msg: "Q aún no tiene 50 años. Intente igualar H₂ e I₂ y ajuste HI." }),
                solution: { h: 0.2, i: 0.2, hi: 1.41 },
              },
              explain: r`Con $[\mathrm{H_2}] = [\mathrm{I_2}] = 0.2$ M, $Q = [\mathrm{HI}]^2 / 0.04 = 50$ necesita $[\mathrm{HI}] = \sqrt{2} \approx 1.41$ M. Hay infinitas mezclas en equilibrio; todos ellos comparten el mismo $K$.`,
            },
            {
              type: 'mcq',
              title: "Predecir la dirección",
              prompt: r`Un matraz tiene $[\mathrm{H_2}] = [\mathrm{I_2}] = 0.10$ M y $[\mathrm{HI}] = 1.0$ M a 450 °C ($K = 50$). ¿Hacia dónde va?`,
              choices: [
                { t: "Al revés: algunos HI se rompen", ok: true },
                { t: "Delanteros: más formularios HI", why: r`$Q = 1.0^2 / (0.10 \times 0.10) = 100$, más grande que $K$.` },
                { t: "En ninguna parte: está en equilibrio", why: "Calcula Q y compáralo con 50." },
              ],
              explain: r`$Q = 100 > K = 50$: hay demasiado HI, por lo que parte se divide nuevamente en $\mathrm{H_2}$ y $\mathrm{I_2}$ hasta que $Q$ cae a 50.`,
            },
            {
              type: 'numeric',
              title: "Calcular Q",
              prompt: r`Para $\mathrm{N_2O_4 \rightleftharpoons 2NO_2}$ ($K = 0.0059$), un matraz tiene 0,050 M $\mathrm{N_2O_4}$ y 0,030 M $\mathrm{NO_2}$. ¿Qué es $Q$?`,
              answer: 0.018,
              relTol: 0.02,
              explain: r`$Q = 0.030^2 / 0.050 = 0.018$, tres veces $K$, por lo que esta mezcla convertirá algo de $\mathrm{NO_2}$ (marrón) en $\mathrm{N_2O_4}$ (incoloro) y se volverá más pálido.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Matraz vacio",
              prompt: r`Se pone sólo HI en un matraz vacío a 450 °C. ¿Qué es $Q$ al principio y qué sucede?`,
              choices: [
                { t: "Q es infinito (no hay H₂ ni I₂ en la parte inferior), por lo que HI se descompone hasta Q = 50", ok: true },
                { t: "Q es cero, por lo que se forman más HI", why: "HI está encima de la fracción; con cero H₂ e I₂ el fondo es cero." },
                { t: "No pasa nada: no hay reactivos.", why: "Se produce la reacción inversa: HI es el \"reactivo\" de la dirección inversa." },
              ],
              explain: r`Sin nada debajo de la línea, $Q$ es efectivamente infinito y la reacción se ejecuta al revés. Todo equilibrio se puede alcanzar desde cualquier lado.`,
            },
          ],
          recap: [
            "Q tiene la forma de K con las concentraciones actuales.",
            "Q < K → hacia adelante; Q > K → al revés; Q = K → equilibrio.",
          ],
        },
        {
          id: 'ice',
          title: "Resolviendo el equilibrio",
          summary: "Mesas ICE y una curva para arrastrar",
          icon: 'pencil',
          steps: [
            {
              type: 'explain',
              title: "Inicial, Cambio, Equilibrio",
              body: r`Para encontrar la mezcla de equilibrio, rastrea una cantidad desconocida $x$ que reacciona. Para $\mathrm{H_2 + I_2 \rightleftharpoons 2HI}$ a partir de 1,0 M de cada $\mathrm{H_2}$ y $\mathrm{I_2}$:

| | $\mathrm{H_2}$ | $\mathrm{I_2}$ | $\mathrm{HI}$ |
|---|---|---|---|
| Inicial | 1.0 | 1.0 | 0 |
| Cambiar | $-x$ | $-x$ | $+2x$ |
| Equilibrio | $1.0 - x$ | $1.0 - x$ | $2x$ |

Luego coloque la fila inferior en $K$: $\dfrac{(2x)^2}{(1-x)^2} = 50$ y resuelva para $x$.`,
            },
            {
              type: 'interactive',
              title: "Encuentra x arrastrando",
              prompt: r`La curva violeta es $Q$ en función de $x$. Arrastra el punto hasta $Q = K = 50$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 100, height: 320, grid: false,
                axes: { xticks: 0.2, yticks: 25, xlabel: "x (M reaccionó)", ylabel: 'Q', yAt: 0, xAt: 0 },
                params: { x: { min: 0, max: 0.95, step: 0.005, value: 0.3, slider: false } },
                curves: [{ f: (x) => (2 * x) ** 2 / (1 - x) ** 2, color: 'violet', to: 0.92 }, { f: () => 50, color: 'muted', dash: true }],
                points: [{ x: (p) => p.x, y: (p) => (2 * p.x) ** 2 / (1 - p.x) ** 2, color: 'coral', drag: { fn: (x) => ({ x }) }, ariaLabel: 'x' }],
                readout: (p) => `x = ${fix(p.x, 3)} M · Q = ${fix(Math.min(9999, (2 * p.x) ** 2 / (1 - p.x) ** 2), 1)}`,
                goal: (p) => (Math.abs(p.x - 0.78) <= 0.006 ? true : { ok: false, msg: (2 * p.x) ** 2 / (1 - p.x) ** 2 < 50 ? "Q todavía está por debajo de 50: más deben reaccionar." : "Q está por encima de 50: reacciona menos que eso." }),
                solution: { x: 0.78 },
              },
              explain: r`Tomando raíces cuadradas: $2x/(1-x) = \sqrt{50} = 7.07$, entonces $x = 7.07/9.07 \approx 0.78$ M. Arrastrar a lo largo de la curva es exactamente lo que hace una computadora para resolver equilibrios más difíciles: buscar $x$ donde $Q = K$.`,
            },
            {
              type: 'numeric',
              title: "¿Cuánto Hola?",
              prompt: r`Usando $x = 0.78$ M, ¿cuál es la concentración de equilibrio de HI?`,
              unit: 'M',
              answer: 1.56,
              tol: 0.01,
              wrong: [{ v: 0.78, why: r`Dos formularios HI para cada $\mathrm{H_2}$ utilizado: $2x$.` }, { v: 0.22, why: r`Eso es lo que queda del $\mathrm{H_2}$ ($1 - x$).` }],
              explain: r`$[\mathrm{HI}] = 2x = 1.56$ M, quedando 0,22 M de cada $\mathrm{H_2}$ y $\mathrm{I_2}$. Verificar: $1.56^2 / 0.22^2 \approx 50$ ✓.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Una K más pequeña",
              prompt: r`Se sella 0,100 M $\mathrm{N_2O_4}$ en un matraz ($K = 0.0059$). Con $[\mathrm{NO_2}] = 2x$ y $[\mathrm{N_2O_4}] = 0.100 - x$, resuelve $4x^2/(0.100 - x) = 0.0059$. ¿Qué es $[\mathrm{NO_2}]$ en equilibrio? (M, tres decimales.)`,
              unit: 'M',
              answer: 0.0229,
              relTol: 0.03,
              wrong: [{ v: 0.0114, why: r`Ese es $x$; la concentración de $\mathrm{NO_2}$ es $2x$.` }],
              explain: r`El $4x^2 + 0.0059x - 0.00059 = 0$ cuadrático da $x \approx 0.0114$, por lo que $[\mathrm{NO_2}] = 2x \approx 0.023$ M: sólo alrededor del 11% del $\mathrm{N_2O_4}$ se ha dividido.`,
            },
          ],
          recap: [
            "ICE: Inicial, Cambio (en términos de x), Equilibrio.",
            "Sustituye en K y resuelve x (mediante álgebra o buscando Q = K).",
          ],
        },
      ],
    },
    {
      title: "Cambiando el equilibrio",
      summary: "Le Chatelier y la planta de amoníaco.",
      lessons: [
        {
          id: 'lechatelier',
          title: "El principio de Le Chatelier",
          summary: "Empújalo y empuja hacia atrás.",
          icon: 'hand',
          steps: [
            {
              type: 'explain',
              title: "Empujar y empujar hacia atrás",
              body: r`Henri Le Chatelier (1884): cuando se perturba un sistema en equilibrio, éste se desplaza en la dirección que deshace en parte la perturbación.

El cloruro de cobalto lo muestra en color. En agua, el cobalto es rosa $\mathrm{Co(H_2O)_6^{2+}}$; con mucho cloruro se vuelve azul $\mathrm{CoCl_4^{2-}}$:
$$\mathrm{Co(H_2O)_6^{2+} + 4Cl^- \rightleftharpoons CoCl_4^{2-} + 6H_2O} \qquad \Delta H > 0$$
Intenta cambiar la temperatura y la concentración de cloruro.`,
              widget: cobalt({}),
            },
            { /*chemanim:equilibrium.lechatelier*/
              type: 'explain',
              kicker: "Explora",
              title: "Molestarlo dos veces",
              body: r`Un equilibrio simple $\mathrm{A \rightleftharpoons B}$ con $K = [\mathrm B]/[\mathrm A] = 2$. Primero se vierte una dosis extra de A; luego se saca algo de B. Siga las dos concentraciones y la relación $Q = [\mathrm B]/[\mathrm A]$.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 17, ymin: 0, ymax: 3.6, grid: false, height: 290,
                axes: { xticks: 0, yticks: 1, ylabel: "concentración", xlabel: "tiempo" },
                animate: { param: 't', speed: 1.4, max: 17, loop: false },
                extra: ({ plot, p, s }) => {
                  const out = [], tEnd = Math.min(p.t, 17);
                  for (const [idx, col, name] of [[0, 'var(--blue)', 'A'], [1, 'var(--coral)', 'B']]) {
                    let d = '';
                    for (let t = 0; t <= tEnd + 1e-9; t += 0.05) d += `${d ? 'L' : 'M'}${plot.X(t).toFixed(1)} ${plot.Y(lcConc(t)[idx]).toFixed(1)}`;
                    out.push(s('path', { d, fill: 'none', stroke: col, 'stroke-width': 3 }));
                    out.push(s('text', { x: plot.X(0.8), y: plot.Y(idx ? 2.25 : 0.65), class: 'lbl halo-text', style: `fill:${col};${FS(14)}`, text: `[${name}]` }));
                  }
                  for (const [t0, txt] of [[2.5, 'add A'], [10, 'remove B']]) {
                    if (p.t < t0) continue;
                    out.push(s('line', { x1: plot.X(t0), x2: plot.X(t0), y1: plot.Y(0), y2: plot.Y(3.4), stroke: 'var(--ink-3)', 'stroke-width': 1.2, 'stroke-dasharray': '3 4' }));
                    out.push(s('text', { x: plot.X(t0) + 5, y: plot.Y(3.35), class: 'lbl halo-text', style: `fill:var(--ink-2);${FS(12)}`, text: txt }));
                  }
                  return out;
                },
                readout: (p) => {
                  const [a, b] = lcConc(Math.min(p.t, 17)), q = b / a;
                  return `Q = [B]/[A] = ${fix(q, 2)} · K = 2.00 · ${Math.abs(q - 2) < 0.02 ? "en equilibrio" : q < 2 ? "Q < K: moviéndose hacia B" : "Q > K: desplazándose hacia A"}`;
                },
              },
              after: r`Al agregar A, $Q$ cae por debajo de $K$, por lo que parte de A se convierte en B hasta que la proporción vuelve a 2: el A adicional se agota **parcialmente**, no completamente. Al eliminar B también se elimina $Q$, y nuevamente la mezcla se desplaza hacia B para reemplazar parte de lo que se tomó. En ambos casos el sistema termina en una **nueva** mezcla con el **mismo** $K$. Ése es el principio de Le Chatelier, visto como una proporción que encuentra su camino a casa.`,
            },
            {
              type: 'interactive',
              title: "Azul sin más sal",
              prompt: r`Manteniendo el cloruro fijo, la solución se vuelve claramente azul (al menos 80% de color azul).`,
              widget: cobalt({ fixCl: true, goal: (p) => (blueFrac(p.T, 4) >= 0.8 ? true : { ok: false, msg: "Aún no es lo suficientemente azul." }), solution: { T: 80 } }),
              explain: r`La reacción directa es **endotérmica**, por lo que agregar calor la empuja hacia adelante, consumiendo parte del calor agregado. Déjalo enfriar y volverá a ponerse rosado. Las antiguas "flores del clima" usaban esto: azul cuando estaba seca y cálida, rosa cuando estaba húmeda.`,
            },
            {
              type: 'interactive',
              title: "Azul a temperatura ambiente",
              prompt: r`Ahora mantenga la temperatura a 20 °C y vuelva la solución al menos un 70% azul.`,
              widget: cobalt({ fixT: true, cl0: 2, goal: (p) => (blueFrac(20, p.cl) >= 0.7 ? true : { ok: false, msg: "Agrega más cloruro." }), solution: { cl: 7.5 } }),
              explain: r`La adición de cloruro, un reactivo, empuja el equilibrio hacia adelante para consumir parte del mismo. Debido a que el cloruro aparece a la cuarta potencia en $K$, un pequeño aumento en la concentración hace una gran diferencia.`,
            },
            {
              type: 'mcq',
              title: "¿Qué cambia a K?",
              prompt: "¿Cuál de estos cambia el valor de la propia constante de equilibrio?",
              choices: [
                { t: "Cambiando la temperatura", ok: true },
                { t: "Añadiendo más reactivo", why: "La mezcla cambia, pero K permanece igual: Q cambia y el sistema se mueve hasta que Q = K nuevamente." },
                { t: "Comprimir una mezcla de gases", why: "La presión desplaza la mezcla (hacia menos moléculas de gas) pero deja K sin cambios." },
                { t: "Agregar un catalizador", why: "Un catalizador acelera en ambas direcciones por igual: el equilibrio se alcanza antes, en el mismo lugar." },
              ],
              explain: r`Sólo cambia la temperatura $K$. El $K$ de una reacción endotérmica crece con la temperatura; uno exotérmico se encoge. Todo lo demás desplaza la mezcla a una nueva posición con el **mismo** $K$.`,
            },
            {
              type: 'mcq',
              title: "Exprime el gas marrón.",
              prompt: r`Una jeringa mantiene el $\mathrm{NO_2}$ marrón en equilibrio con el $\mathrm{N_2O_4}$ ($\mathrm{2NO_2 \rightleftharpoons N_2O_4}$) incoloro. Empujas el émbolo con fuerza. Después del primer instante, ¿cómo cambia el color?`,
              choices: [
                { t: "Se desvanece: el equilibrio se desplaza hacia el N₂O₄, que tiene menos moléculas de gas", ok: true },
                { t: "Se oscurece aún más, de manera constante.", why: "Al apretar primero se concentra el gas marrón, pero luego el sistema responde." },
                { t: "No pasa nada después del primer instante.", why: "Una presión más alta favorece al lado con menos moléculas." },
              ],
              explain: r`El primer efecto es el oscurecimiento (las mismas moléculas en menos espacio); luego la mezcla se desplaza hacia el lado con menos moléculas, $\mathrm{N_2O_4}$, y el color se desvanece parcialmente, deshaciendo en parte la compresión.`,
            },
            {
              type: 'multi',
              kicker: "Reto",
              title: "Impulsando una reacción exotérmica.",
              prompt: r`Para $\mathrm{2SO_2(g) + O_2(g) \rightleftharpoons 2SO_3(g)}$, $\Delta H = -198$ kJ (un paso en la producción de ácido sulfúrico). ¿Qué cambios aumentan la cantidad de $\mathrm{SO_3}$ en equilibrio?`,
              choices: [
                { t: "Bajando la temperatura", ok: true },
                { t: "aumentando la presión", ok: true },
                { t: r`Añadiendo más $\mathrm{O_2}$`, ok: true },
                { t: r`Eliminando $\mathrm{SO_3}$ a medida que se forma`, ok: true },
                { t: "Agregar un catalizador", why: "Un catalizador hace que el equilibrio llegue más rápido, pero no lo mueve." },
              ],
              explain: r`El enfriamiento favorece la dirección de liberación de calor; la presión favorece menos moléculas de gas (3 → 2); $\mathrm{O_2}$ adicional o quitar $\mathrm{SO_3}$ lo empuja hacia adelante. El catalizador (óxido de vanadio) sigue siendo vital, porque a baja temperatura la reacción es terriblemente lenta.`,
            },
          ],
          recap: [
            "Se altera un equilibrio y éste se desplaza para deshacer parcialmente la perturbación.",
            "Sólo la temperatura cambia K; la concentración y la presión cambian la posición.",
            "Los catalizadores aceleran las cosas pero no mueven el equilibrio.",
          ],
        },
        {
          id: 'haber',
          title: "Hacer amoníaco",
          summary: "Rendimiento versus velocidad",
          icon: 'flame',
          steps: [
            {
              type: 'explain',
              title: "Pan del aire",
              body: r`Fritz Haber y Carl Bosch descubrieron cómo producir amoníaco a partir del nitrógeno del aire:
$$\mathrm{N_2 + 3H_2 \rightleftharpoons 2NH_3} \qquad \Delta H = -92 \text{ kJ}$$
Aproximadamente la mitad del nitrógeno del cuerpo pasa a través de una planta de amoníaco, como fertilizante. La química es un acto de equilibrio: Le Chatelier favorece la **baja temperatura** (exotérmica) y la **alta presión** (4 moléculas → 2). Pero a baja temperatura la reacción es demasiado lenta y la alta presión cuesta dinero.

Aquí está el rendimiento de equilibrio (un modelo ajustado a los datos clásicos):`,
              widget: {
                kind: 'graph', xmin: 300, xmax: 600, ymin: 0, ymax: 0.8, height: 320, grid: false,
                axes: { xticks: 50, yticks: 0.2, xlabel: "temperatura (°C)", ylabel: "amoníaco en equilibrio", yAt: 0, xAt: 300, yfmt: (v) => `${Math.round(v * 100)}%` },
                params: { P: { min: 50, max: 350, step: 10, value: 200, label: "Presión", format: (v) => `${v} atm` } },
                curves: [{ f: (T, p) => nh3Yield(T, p.P), color: 'blue' }],
                readout: (p) => `a 450 °C y ${p.P} atm: **${fix(100 * nh3Yield(450, p.P), 1)}%** amoniaco en equilibrio`,
              },
            },
            {
              type: 'interactive',
              title: "Ejecutar la planta",
              prompt: r`El catalizador solo funciona rápido cuando está caliente, por lo que el amoníaco producido por paso a través del reactor es (rendimiento de equilibrio) × (qué tan cerca llega el gas al equilibrio en el tiempo). Las bombas tienen una potencia nominal de 250 atm. Haga al menos **27%** de amoníaco por pasada.`,
              widget: {
                kind: 'graph', xmin: 300, xmax: 600, ymin: 0, ymax: 0.8, height: 320, grid: false,
                axes: { xticks: 50, yticks: 0.2, xlabel: "temperatura (°C)", ylabel: "amoniaco", yAt: 0, xAt: 300, yfmt: (v) => `${Math.round(v * 100)}%` },
                params: {
                  T: { min: 300, max: 600, step: 5, value: 350, label: "Temperatura", color: 'coral', format: (v) => `${v} °C` },
                  P: { min: 50, max: 250, step: 10, value: 100, label: "Presión", format: (v) => `${v} atm` },
                },
                curves: [{ f: (T, p) => nh3Yield(T, p.P), color: 'blue', dash: true }, { f: (T, p) => nh3Yield(T, p.P) * speed(T), color: 'violet' }],
                points: [{ x: (p) => p.T, y: (p) => nh3Yield(p.T, p.P) * speed(p.T), color: 'coral' }],
                readout: (p) => `equilibrio ${fix(100 * nh3Yield(p.T, p.P), 1)}% × alcanzado ${fix(100 * speed(p.T), 0)}% = **${fix(100 * nh3Yield(p.T, p.P) * speed(p.T), 1)}% por pasada**`,
                goal: (p) => (nh3Yield(p.T, p.P) * speed(p.T) >= 0.27 ? true : { ok: false, msg: speed(p.T) < 0.8 ? "Demasiado frío: el gas nunca se acerca al equilibrio." : nh3Yield(p.T, p.P) < 0.3 ? "Rápido, pero el rendimiento de equilibrio es bajo. Más presión, o no tan caliente." : "Cerca. Afina ambos." }),
                solution: { T: 430, P: 250 },
              },
              explain: r`Sólo funciona una ventana estrecha: alrededor de 420-450 °C a la presión más alta. Las plantas reales funcionan a aproximadamente 400-450 °C y 150-250 atm, obteniendo entre un 15 y un 25% por pasada, luego enfrían el gas para que el amoníaco se condense y envíe nuevamente el nitrógeno y el hidrógeno que no han reaccionado. El reciclaje permite que casi todo reaccione eventualmente.`,
            },
            {
              type: 'mcq',
              title: "El trabajo del catalizador",
              prompt: "¿Por qué es tan importante aquí un catalizador de hierro si no cambia el rendimiento de equilibrio?",
              choices: [
                { t: "Permite que la reacción alcance el equilibrio rápidamente a una temperatura más baja, donde el rendimiento es mayor.", ok: true },
                { t: "Desplaza el equilibrio hacia el amoníaco.", why: "Los catalizadores nunca modifican un equilibrio." },
                { t: "Absorbe el calor liberado", why: "El calor se elimina enfriando; El trabajo del catalizador es la velocidad." },
              ],
              explain: r`Sin un catalizador, se necesitarían temperaturas mucho más altas para conseguir velocidad, y en ese caso el rendimiento es mínimo. Un mejor catalizador mueve la curva de "velocidad" hacia la izquierda, abriendo la región de alto rendimiento y baja temperatura.`,
            },
            {
              type: 'numeric',
              title: "Reciclaje",
              prompt: r`Si el 20 % del gas reacciona en cada pasada y el gas que no ha reaccionado siempre se recicla, ¿qué fracción del gas original **aún no ha reaccionado** después de 5 pasadas? (Como porcentaje, número entero más cercano).`,
              unit: '%',
              answer: 33,
              tol: 1,
              wrong: [{ v: 0, why: "El 20% por pase es de lo que queda cada vez, no del monto original." }],
              explain: r`$0.8^5 = 0.328$, queda alrededor del 33%; después de 20 pasadas sólo queda alrededor del 1%. El reciclaje convierte un rendimiento mediocre por pasada en un rendimiento general excelente.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Por qué no dejarlo en frío?",
              prompt: "Le Chatelier dice que las bajas temperaturas producen más amoníaco en equilibrio. ¿Por qué no funcionar a 25 °C y esperar mucho tiempo?",
              choices: [
                { t: "Incluso con el catalizador, el equilibrio tardaría demasiado en alcanzarse.", ok: true },
                { t: "A 25 °C, K es menor que a 450 °C", why: "Para una reacción exotérmica, K es mayor a baja temperatura." },
                { t: "El amoníaco se descompone a temperatura ambiente.", why: "A temperatura ambiente el amoníaco es perfectamente estable." },
              ],
              explain: r`A 25 °C, el equilibrio se encuentra casi por completo del lado del amoníaco, pero el triple enlace del nitrógeno es tan fuerte que la reacción esencialmente no ocurre. Las bacterias fijadoras de nitrógeno lo gestionan a la temperatura del suelo con una enzima, la nitrogenasa, con un coste energético considerable.`,
            },
          ],
          recap: [
            "Proceso Haber: compromiso entre rendimiento (baja T, alta P) y velocidad (alta T).",
            "Los catalizadores alcanzan el equilibrio más rápidamente; El reciclaje aumenta el rendimiento general.",
          ],
        },
      ],
    },
    {
      title: "Solubilidad",
      summary: "Equilibrios con sólidos.",
      lessons: [
        {
          id: 'solubility',
          title: "Solubilidad y Ksp",
          summary: "Cuanto se disuelve",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Un sólido en equilibrio",
              body: r`Incluso las sales "insolubles" se disuelven un poco. Cuando ya no se disuelven más, el sólido y los iones están en equilibrio:
$$\mathrm{AgCl(s) \rightleftharpoons Ag^+(aq) + Cl^-(aq)} \qquad K_{sp} = [\mathrm{Ag^+}][\mathrm{Cl^-}] = 1.8 \times 10^{-10}$$
$K_{sp}$, el **producto de solubilidad**, omite el sólido como de costumbre. Si $s$ mol/L se disuelve, entonces $[\mathrm{Ag^+}] = [\mathrm{Cl^-}] = s$, entonces $s^2 = K_{sp}$.`,
            },
            {
              type: 'numeric',
              title: "¿Qué tan soluble es el cloruro de plata?",
              prompt: r`Calcula la solubilidad $s$ de AgCl en agua pura (mol/L). Escríbalo como 1.2e-5.`,
              unit: 'mol/L',
              answer: 1.34e-5,
              relTol: 0.02,
              wrong: [{ v: 9e-11, why: "Saque la raíz cuadrada de Ksp, no la parta a la mitad." }],
              explain: r`$s = \sqrt{1.8 \times 10^{-10}} = 1.34 \times 10^{-5}$ mol/L, aproximadamente 2 mg por litro. "Insoluble" en términos cotidianos, pero no cero.`,
            },
            {
              type: 'interactive',
              title: "El efecto del ion común",
              prompt: r`Agregar cloruro de otra fuente (como sal de mesa) expulsa la plata de la solución. ¿Cuánto cloruro hace que la plata disuelta sea inferior a $1 \times 10^{-7}$ mol/L?`,
              widget: {
                kind: 'graph', xmin: -5, xmax: 0, ymin: -10, ymax: -4, height: 320, grid: false, padL: 70,
                axes: { xticks: 1, yticks: 1, xlabel: "cloruro agregado (mol/L)", ylabel: "plata disuelta (mol/L)", yAt: -10, xAt: -5, xfmt: pow10, yfmt: pow10 },
                params: { lc: { min: -5, max: 0, step: 0.05, value: -4, label: "Cloruro", format: (v) => `${sig(10 ** v, 2)} M` } },
                curves: [{ f: (x) => Math.log10(KSP_AGCL / (10 ** x)), color: 'blue' }, { f: () => -7, color: 'muted', dash: true }],
                points: [{ x: (p) => p.lc, y: (p) => Math.log10(KSP_AGCL / 10 ** p.lc), color: 'coral' }],
                readout: (p) => `plata que queda disuelta: **${sig(KSP_AGCL / 10 ** p.lc, 2)} mol/L**`,
                goal: (p) => (KSP_AGCL / 10 ** p.lc <= 1e-7 ? true : { ok: false, msg: "Todavía hay demasiada plata en solución: agregue más cloruro." }),
                solution: { lc: -2.7 },
              },
              explain: r`$[\mathrm{Ag^+}] = K_{sp}/[\mathrm{Cl^-}]$, entonces necesitas $[\mathrm{Cl^-}] \geq 1.8 \times 10^{-10} / 10^{-7} = 1.8 \times 10^{-3}$ M. Los fotógrafos recuperaron plata de baños fijadores usados ​​de esta manera. (Ignorando el cloruro del propio AgCl, que es muy pequeño).`,
            },
            {
              type: 'numeric',
              title: "Dos iones por uno",
              prompt: r`Fluorita, $\mathrm{CaF_2}$, tiene $K_{sp} = 3.9 \times 10^{-11}$. Si $s$ se disuelve, $[\mathrm{Ca^{2+}}] = s$ y $[\mathrm{F^-}] = 2s$, entonces $K_{sp} = 4s^3$. Encuentra $s$ (mol/L, como 1.2e-4).`,
              unit: 'mol/L',
              answer: 2.14e-4,
              relTol: 0.02,
              wrong: [{ v: 6.24e-6, why: r`No saques raíz cuadrada: $s = (K_{sp}/4)^{1/3}$.` }],
              explain: r`$s = (3.9 \times 10^{-11} / 4)^{1/3} = 2.1 \times 10^{-4}$ mol/L. Observa que $\mathrm{CaF_2}$ tiene un $K_{sp}$ más pequeño que AgCl pero se disuelve más: solo puede comparar los valores de $K_{sp}$ directamente entre sales del mismo tipo de fórmula.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Precipitará?",
              prompt: r`Se mezclan volúmenes iguales de $2.0 \times 10^{-4}$ M $\mathrm{AgNO_3}$ y $2.0 \times 10^{-4}$ M NaCl. ¿Precipita AgCl?`,
              choices: [
                { t: "Sí: Q = 1,0 × 10⁻⁸, mayor que Ksp", ok: true },
                { t: "No: las concentraciones son minúsculas.", why: "Compara Q con Ksp; incluso concentraciones pequeñas pueden exceder 1,8 × 10⁻¹⁰." },
                { t: "Sí: Q = 4,0 × 10⁻⁸", why: "Mezclar volúmenes iguales reduce a la mitad cada concentración primero." },
              ],
              explain: r`Después de mezclar, cada ion es $1.0 \times 10^{-4}$ M, por lo que $Q = 1.0 \times 10^{-8} > K_{sp}$: se forma un precipitado blanco turbio hasta que $Q$ cae a $K_{sp}$.`,
            },
          ],
          recap: [
            "Ksp: la constante de equilibrio para una sal que se disuelve (el sólido queda fuera).",
            "Los iones comunes reducen la solubilidad.",
            "Q > Ksp → se forma precipitado.",
          ],
        },
        {
          id: 'precipitation',
          title: "Iones misteriosos",
          summary: "Trabajo de detective con precipitados.",
          icon: 'eye',
          steps: [
            {
              type: 'explain',
              title: "Pruebas por precipitado",
              body: r`Diferentes iones metálicos forman sales insolubles con diferentes compañeros, a menudo en colores reveladores. Agregar unas gotas de un reactivo y observar si hay un precipitado es una forma clásica de identificar un ion:

| ion | + cloruro | + sulfato | + hidróxido |
|---|---|---|---|
| $\mathrm{Ag^+}$ | blanco | ninguno | marrón |
| $\mathrm{Ba^{2+}}$ | ninguno | blanco | ninguno |
| $\mathrm{Cu^{2+}}$ | ninguno | ninguno | azul pálido |
| $\mathrm{Fe^{3+}}$ | ninguno | ninguno | marrón oxidado |
| $\mathrm{Pb^{2+}}$ | blanco | blanco | blanco |`,
            },
            {
              type: 'mcq',
              title: "Misterio uno",
              prompt: "Prueba cada reactivo con lo desconocido. ¿Qué ion es?",
              widget: mystery('Ba 2+'),
              choices: [
                { t: r`$\mathrm{Ba^{2+}}$`, ok: true },
                { t: r`$\mathrm{Pb^{2+}}$`, why: "El plomo también precipitaría con cloruro e hidróxido." },
                { t: r`$\mathrm{Ag^+}$`, why: "La plata precipitaría con el cloruro." },
                { t: r`$\mathrm{Cu^{2+}}$`, why: "El cobre daría un precipitado azul con hidróxido." },
              ],
              explain: r`Sólo el sulfato dio un precipitado: sulfato de bario. $\mathrm{BaSO_4}$ es tan insoluble ($K_{sp} \approx 10^{-10}$) que es seguro tragarlo: la "harina de bario" que muestra el intestino en las radiografías.`,
            },
            {
              type: 'mcq',
              title: "Misterio dos",
              prompt: "Una nueva incógnita. ¿Qué ion es?",
              widget: mystery('Fe 3+'),
              choices: [
                { t: r`$\mathrm{Fe^{3+}}$`, ok: true },
                { t: r`$\mathrm{Cu^{2+}}$`, why: "El hidróxido de cobre es de color azul pálido, no marrón." },
                { t: r`$\mathrm{Ag^+}$`, why: "La plata también da un precipitado blanco con cloruro." },
                { t: r`$\mathrm{Ba^{2+}}$`, why: "El bario no aporta nada con el hidróxido." },
              ],
              explain: r`Un precipitado de color marrón oxidado con hidróxido y nada más: hidróxido de hierro (III), esencialmente óxido. El tinte amarillento de la solución también fue una pista.`,
            },
            {
              type: 'mcq',
              title: "Misterio tres",
              prompt: "Uno más. ¿Qué ion es?",
              widget: mystery('Ag+'),
              choices: [
                { t: r`$\mathrm{Ag^+}$`, ok: true },
                { t: r`$\mathrm{Pb^{2+}}$`, why: "El plomo también precipita con sulfato y su hidróxido es blanco." },
                { t: r`$\mathrm{Fe^{3+}}$`, why: "El hierro no aporta nada con el cloruro." },
              ],
              explain: r`Blanco con cloruro, nada con sulfato, marrón con hidróxido (óxido de plata). El precipitado blanco de cloruro de plata se oscurece con la luz del sol a medida que se forma plata: la química detrás de la fotografía en blanco y negro.`,
            },
            {
              type: 'order',
              title: "Separar una mezcla",
              prompt: r`Una solución contiene tanto $\mathrm{Ag^+}$ como $\mathrm{Cu^{2+}}$. Coloca los escalones en orden para separarlos.`,
              items: ["Añadir cloruro: precipita el cloruro de plata.", "Filtrar el sólido blanco (cloruro de plata)", "Añade hidróxido a lo que pasó por el filtro.", "Filtrar el sólido azul (hidróxido de cobre)"],
              explain: r`El cloruro elimina la plata pero deja el cobre en solución; luego el hidróxido atrapa el cobre. La elección de reactivos que eliminen un ión a la vez es la base del **análisis cualitativo** clásico.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Agua dura",
              prompt: r`El jabón forma una espuma con el agua "dura". El agua dura contiene $\mathrm{Ca^{2+}}$ y $\mathrm{Mg^{2+}}$. El bicarbonato de sodio ($\mathrm{Na_2CO_3}$) lo suaviza. ¿Cómo?`,
              choices: [
                { t: "El carbonato precipita el calcio y el magnesio como carbonatos insolubles.", ok: true },
                { t: "Los iones de sodio anulan la carga de calcio.", why: "Los iones de sodio son espectadores; el carbonato hace el trabajo." },
                { t: "Hace que el jabón sea más soluble.", why: "Elimina los iones que hacen que el jabón sea insoluble." },
              ],
              explain: r`$\mathrm{Ca^{2+} + CO_3^{2-} \to CaCO_3(s)}$. Con el calcio encerrado como tiza, no puede agarrar el jabón. La misma tiza se acumula como cal en las teteras.`,
            },
          ],
          recap: [
            "Los precipitados característicos identifican los iones.",
            "Separe los iones precipitándolos uno a la vez.",
          ],
        },
      ],
    },
  ],
};
