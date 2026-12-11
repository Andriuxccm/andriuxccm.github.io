import { fix } from '../lib/svg.js';

const r = String.raw;
const KB = 1.380649e-23, AMU = 1.6605e-27;
const GASES = [["helio", 4], ["nitrógeno", 28], ["dióxido de carbono", 44]];
const mb = (v, T, m) => {
  const a = m / (2 * KB * T);
  return 4 * Math.PI * (a / Math.PI) ** 1.5 * v * v * Math.exp(-a * v * v);
};

// Ehrenfest's model: each step, one randomly chosen molecule hops to the other side of the box
const ehrenfest = (N, seed, steps = 1500) => { let a = (seed * 2654435761) >>> 0; const u = () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }; let left = N; const out = [left]; for (let t = 0; t < steps; t++) { if (u() < left / N) left--; else left++; out.push(left); } return out; };
// Einstein solid: ln of the number of ways to share q quanta among N oscillators
const LF = (() => { const t = [0]; for (let i = 1; i <= 3000; i++) t.push(t[i - 1] + Math.log(i)); return t; })();
const lnOmega = (N, q) => LF[q + N - 1] - LF[q] - LF[N - 1];
const splitCurve = (NA, NB, q) => { const v = []; for (let a = 0; a <= q; a++) v.push(lnOmega(NA, a) + lnOmega(NB, q - a)); const m = Math.max(...v); return v.map((x) => Math.exp(x - m)); };
const solidT = (N, q) => 1 / Math.log((q + N) / (q + 1)); // temperature in units of (quantum)/k_B
// heat capacity of hydrogen gas, in units of R: translation + rotation (θ ≈ 85 K) + vibration (θ ≈ 6300 K)
const cvH2 = (T) => { const rot = 1 / (1 + Math.exp(-(T - 2.2 * 85) / 55)), x = 6300 / T, vib = x > 60 ? 0 : (x * x * Math.exp(x)) / (Math.exp(x) - 1) ** 2; return 1.5 + rot + vib; };

// 500 molecules each start with 4 energy units; at each swap a random molecule gives one unit (if it has one) to another random molecule.
// Frame f comes after 5f² swaps: slowly at first, then faster.
let SWAP_RUN = null;
const swapRun = () => {
  if (SWAP_RUN) return SWAP_RUN;
  let seed = 21;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const N = 500, E = new Array(N).fill(4), hists = [];
  const hist = () => { const h = new Array(21).fill(0); for (const e of E) h[Math.min(20, e)]++; return h; };
  hists.push(hist());
  for (let f = 0; f < 240; f++) {
    for (let k = 5 * f * f; k < 5 * (f + 1) * (f + 1); k++) { const a = Math.floor(rnd() * N), b = Math.floor(rnd() * N); if (a !== b && E[a] > 0) { E[a]--; E[b]++; } }
    hists.push(hist());
  }
  return (SWAP_RUN = hists);
};
const swapFrame = (t) => Math.min(240, Math.floor(Math.max(0, t - 0.8) * 12));

export default {
  id: 'statmech',
  subject: 'physics',
  title: "Mecánica estadística",
  level: "Avanzado",
  cover: 'statmech',
  tagline: "Cómo billones de moléculas dan temperatura, entropía, flujo de calor y transiciones de fase.",
  description: r`No se puede rastrear cada molécula en un vaso de agua, pero se puede predecir su comportamiento colectivo con una precisión asombrosa. Cuenta microestados, descubra por qué aumenta la entropía, conozca el factor de Boltzmann que gobierna todo, desde la química hasta las estrellas, explore las velocidades de las moléculas en el aire, vea por qué el calor fluye del calor al frío y observe cómo se forma un imán simulado a medida que se enfría.`,
  prereq: "Calor y termodinámica",
  chapters: [
    {
      title: "Contando",
      summary: "Microestados y entropía.",
      lessons: [
        {
          id: 'microstates',
          title: "Microestados y macroestados",
          summary: "¿Por qué gana el desorden?",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Dos niveles de descripción",
              body: r`Lanza 4 monedas. Un **microestado** enumera cada moneda (HTHH, por ejemplo). Un **macroestado** sólo dice cuántas cabezas hay. Los diferentes macroestados contienen diferentes números de microestados:

| cabezas | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Microestados | 1 | 4 | 6 | 4 | 1 |

Si todos los microestados son igualmente probables, el macroestado con **más** microestados es el más probable. Para un puñado de monedas la diferencia es modesta. Para billones de moléculas, se vuelve abrumador.`,
            },
            {
              type: 'numeric',
              title: "Cien monedas",
              prompt: r`Con 100 monedas, ¿cuántos microestados tienen **todas** cabezas?`,
              answer: 1,
              wrong: [{ v: 100, why: "Sólo hay una forma de que cada moneda salga cara." }, { v: 0, why: "Todas las cabezas son posibles: hay exactamente un microestado." }],
              explain: r`Exactamente **1**. Compara 50 caras y 50 colas: microestados $\binom{100}{50} \approx 10^{29}$. Incluso volteándolos mil millones de veces por segundo desde el Big Bang, nunca esperarías ver todas las cabezas. Lo que observamos son macroestados con una abrumadora cantidad de microestados.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Moléculas que encuentran su camino",
              body: r`Comience con cada molécula en la mitad izquierda de un cuadro. En cada paso, una molécula elegida al azar salta al otro lado (modelo de Paul y Tatiana Ehrenfest, 1907). Observa el número de la izquierda y cambia cuántas moléculas hay.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1500, ymin: 0, ymax: 1, grid: false, height: 280, axes: { xlabel: "pasos", ylabel: "fracción a la izquierda", xticks: 500, yticks: 0.25 },
                params: { N: { min: 10, max: 400, step: 10, value: 40, label: "moléculas", color: 'violet' }, seed: { min: 1, max: 30, step: 1, value: 1, label: "nueva carrera", color: 'blue', format: (v) => `#${v}` } },
                curves: [{ f: () => 0.5, color: 'muted', dash: true }],
                extra: ({ plot, p, s }) => { const w = ehrenfest(p.N, p.seed); return [s('path', { d: 'M' + w.map((v, i) => `${plot.X(i).toFixed(1)} ${plot.Y(v / p.N).toFixed(1)}`).join('L'), fill: 'none', stroke: 'var(--violet)', 'stroke-width': 2 })]; },
                readout: (p) => { const w = ehrenfest(p.N, p.seed).slice(1000); const m = w.reduce((a, b) => a + b, 0) / w.length; return `después del asentamiento: en promedio **${Math.round((100 * m) / p.N)}%** a la izquierda, oscilando aproximadamente ±${Math.round(50 / Math.sqrt(p.N))}%`; },
              },
              after: r`La fracción se desliza a la mitad y se queda ahí, tambaleándose. Las oscilaciones se reducen como $1/\sqrt N$: para 40 moléculas son obvias, para 400 son pequeñas y para $10^{23}$ son completamente invisibles. En principio, es posible volver a "todo a la izquierda", pero para las moléculas $N$ se necesitan alrededor de pasos $2^N$.`,
            },
            {
              type: 'explain',
              title: "La entropía de Boltzmann",
              body: r`Ludwig Boltzmann definió la **entropía** de un macroestado como
$$S = k_B \ln W$$
donde $W$ es su número de microestados y $k_B = 1.38 \times 10^{-23}$ J/K es **constante de Boltzmann**. (Esta fórmula está grabada en su lápida en Viena).

La segunda ley de la termodinámica ("aumentos de entropía") es entonces simplemente una probabilidad abrumadora: los sistemas vagan hacia los macroestados con la mayor cantidad de microestados, porque hay muchas más formas de estar allí.`,
            },
            {
              type: 'numeric',
              title: "Entropía de propagación",
              prompt: r`Cuando el gas se expande hasta alcanzar el doble de volumen, cada molécula tiene el doble de lugares donde estar, por lo que $W$ se multiplica por $2^N$ y la entropía aumenta en $\Delta S = k_B \ln 2^N = N k_B \ln 2$. Para un mol ($N k_B = R = 8.31$ J/K), ¿cuánto es $\Delta S$? (1 decimal).`,
              unit: 'J/K',
              answer: 8.314 * Math.LN2,
              tol: 0.06,
              wrong: [{ v: 8.31, tol: 0.05, why: r`Multiplica por $\ln 2 \approx 0.693$.` }, { v: 16.6, tol: 0.1, why: r`Es $R \ln 2$, no $2R$.` }],
              explain: r`$\Delta S = R \ln 2 \approx 5.8$ J/K. Esta respuesta estadística concuerda exactamente con la termodinámica ($\Delta S = \int dQ/T$ para una expansión isotérmica), que fue uno de los primeros grandes éxitos de la idea de Boltzmann.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Gas en una caja",
              prompt: r`Una caja tiene una partición con gas a la izquierda y vacío a la derecha. Retire la partición. ¿Por qué el gas nunca regresa por sí solo a la mitad izquierda?`,
              choices: [
                { t: "No está prohibido, sólo es astronómicamente improbable: cada molécula tiene ½ probabilidad de estar a la izquierda, por lo que todas N a la vez son (½)^N", ok: true },
                { t: "Una fuerza empuja a las moléculas a dispersarse.", why: "No se necesita ninguna fuerza especial. El movimiento aleatorio más el conteo lo hacen." },
                { t: "Las moléculas se repelen fuertemente", why: "Incluso un gas ideal sin fuerzas se propaga, puramente por probabilidad." },
              ],
              explain: r`Para las moléculas $N = 10^{23}$, la probabilidad de que todas estén a la izquierda a la vez es $\left(\tfrac12\right)^{10^{23}}$: un número tan pequeño que, escrito como decimal, comenzaría con aproximadamente $3 \times 10^{22}$ ceros después del punto decimal. Si escribieras un cero por segundo, necesitarías decenas de miles de veces la edad del universo para escribirlos todos. La irreversibilidad surge de la probabilidad.`,
            },
          ],
          recap: [
            "Un macroestado es una descripción aproximada que contiene muchos microestados.",
            r`Entropía $S = k_B \ln W$.`,
            "La segunda ley es la probabilidad abrumadora: los sistemas se mueven hacia macroestados con más microestados.",
          ],
        },
        {
          id: 'boltzmann',
          title: "El factor Boltzmann",
          summary: "Energía versus temperatura",
          icon: 'flame',
          steps: [
            {
              type: 'explain',
              title: "¿Qué probabilidad hay de que haya mucha energía?",
              body: r`En un sistema a temperatura $T$, la probabilidad de encontrar una molécula en un estado de energía $E$ es proporcional al **factor de Boltzmann**:
$$P(E) \propto e^{-E / k_B T}$$
Los estados de alta energía son exponencialmente raros, a menos que la temperatura sea alta. La comparación clave es $E$ versus la energía térmica $k_B T$. A temperatura ambiente (300 K), $k_B T \approx 0.026$ eV.`,
            },
            {
              type: 'numeric',
              title: "Proporción de población",
              prompt: r`Dos niveles de energía están separados por 0,1 eV. A temperatura ambiente ($k_B T \approx 0.025$ eV), ¿cuál es la proporción de moléculas en el nivel superior con respecto al nivel inferior? (3 decimales).`,
              hint: r`Relación $= e^{-\Delta E / k_BT} = e^{-0.1/0.025} = e^{-4}$.`,
              answer: Math.exp(-4),
              tol: 0.0006,
              wrong: [{ v: 0.25, why: r`Es exponencial: $e^{-0.1/0.025} = e^{-4}$, no $0.025/0.1$.` }, { v: 54.6, tol: 0.5, why: r`Ese es $e^{+4}$. El nivel superior está **menos** poblado: $e^{-4}$.` }],
              explain: r`$e^{-0.1/0.025} = e^{-4} \approx 0.018$: alrededor del 1,8% de los del nivel superior. Duplique la brecha a 0,2 eV y la relación caerá a $e^{-8} \approx 0.0003$. Esta sensibilidad exponencial es la razón por la que las reacciones químicas se aceleran tan dramáticamente cuando se calientan.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Llenando la escalera",
              body: r`Una molécula tiene niveles de energía equidistantes por $\varepsilon$, como los peldaños de una escalera. Las barras muestran qué fracción de moléculas se encuentran en cada peldaño. Cambia la temperatura, medida como $k_BT/\varepsilon$.`,
              widget: {
                kind: 'graph', xmin: -0.7, xmax: 10.7, ymin: 0, ymax: 1.05, grid: false, height: 260, axes: { xlabel: "peldaño", ylabel: "fracción", xticks: 1, yticks: 0.25 },
                params: { t: { min: 0.1, max: 5, step: 0.05, value: 1, label: '$k_BT / \\varepsilon$', color: 'coral', format: (v) => v.toFixed(2) } },
                extra: ({ plot, p, s }) => { const x = Math.exp(-1 / p.t); return Array.from({ length: 11 }, (_, n) => { const f = (1 - x) * x ** n; return s('rect', { x: plot.X(n - 0.35), y: plot.Y(f), width: plot.X(0.7) - plot.X(0), height: plot.Y(0) - plot.Y(f), rx: 3, class: 'fl-coral' }); }); },
                readout: (p) => { const x = Math.exp(-1 / p.t); return `peldaño de tierra: **${(100 * (1 - x)).toFixed(0)}%** · cada peldaño superior sostiene ${x.toFixed(2)}× el de abajo · energía promedio ${(x / (1 - x)).toFixed(2)} ε`; },
              },
              after: r`Cada peldaño contiene una fracción fija $e^{-\varepsilon/k_BT}$ del siguiente. Cuando $k_BT \ll \varepsilon$, casi todo se encuentra en el suelo; cuando $k_BT \gg \varepsilon$, muchos peldaños se llenan y la energía promedio se acerca a $k_BT$, el valor clásico.`,
            },
            { /*anim:statmech*/
              type: 'explain',
              kicker: "Explora",
              title: "Intercambiando energía al azar",
              body: r`500 moléculas comienzan con exactamente 4 unidades de energía cada una. Una y otra vez, una molécula aleatoria pasa una unidad a otra molécula aleatoria. Las {blue:bars} cuentan cuántas moléculas tienen cada cantidad de energía; los {coral:dots} son la predicción de Boltzmann.`,
              widget: {
                kind: 'graph', xmin: -0.7, xmax: 16.7, ymin: 0, ymax: 230, grid: false, height: 320, axes: { xticks: 2, yticks: 50, xlabel: "unidades de energía" }, clipExtra: true,
                animate: { param: 't', speed: 1, max: 24, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const h = swapRun()[swapFrame(p.t)], els = [];
                  for (let e = 0; e <= 16; e++) {
                    els.push(s('rect', { x: plot.X(e - 0.38), y: plot.Y(h[e]), width: plot.X(0.76) - plot.X(0), height: plot.Y(0) - plot.Y(h[e]), class: 'fl-blue', opacity: 0.7 }));
                    // geometric (discrete Boltzmann) distribution with mean 4: P(E) = (1/5)(4/5)^E
                    els.push(s('circle', { cx: plot.X(e), cy: plot.Y(500 * 0.2 * 0.8 ** e), r: 5, class: 'fl-coral' }));
                    if (h[e] > 230) els.push(s('text', { x: plot.X(e) + 10, y: plot.Y(215), class: 'halo-text', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));fill:var(--blue)', text: `${h[e]} ↑` }));
                  }
                  return els;
                },
                readout: (p) => { const k = swapFrame(p.t), h = swapRun()[k]; return `Intercambios ${(5 * k * k).toLocaleString('es-ES')} · Las moléculas ${h[0]} no tienen energía en absoluto · ${h.slice(10).reduce((a, b) => a + b, 0)} tiene 10 o más`; },
              },
              after: r`Nada en la regla favorece a ninguna molécula y la energía total nunca cambia, pero el comienzo justo (todos en 4) no dura. Los conteos se establecen en una exponencial decreciente: muchas moléculas con poca energía, unas pocas con mucha, y cada unidad adicional aproximadamente $\frac45$ es tan probable como la anterior. Esta es la distribución de Boltzmann, $P(E) \propto e^{-E/kT}$, y surge simplemente porque es la disposición que se puede realizar de más maneras, con diferencia.`,
            },
            {
              type: 'numeric',
              title: "Aire diluido",
              prompt: r`En la atmósfera, una molécula a la altura $h$ tiene energía extra $mgh$, por lo que la densidad del aire cae como $e^{-mgh/k_BT}$. Cae en un factor de $e$ sobre la **altura de escala** $H = \dfrac{k_BT}{mg}$. Para nitrógeno ($m = 4.65 \times 10^{-26}$ kg) a 290 K, con $g = 9.8$ m/s², ¿cuánto es $H$ en km? (1 decimal).`,
              unit: 'km',
              answer: (1.380649e-23 * 290) / (4.65e-26 * 9.8) / 1000,
              tol: 0.1,
              wrong: [{ v: (1.380649e-23 * 290) / (4.65e-26 * 9.8), relTol: 0.01, why: "Eso está en metros. Convertir a km." }],
              hint: r`$H = \dfrac{1.38 \times 10^{-23} \times 290}{4.65 \times 10^{-26} \times 9.8}$ m.`,
              explain: r`$H \approx 8.8$ km. Esta es aproximadamente la razón por la que la presión del aire en la cima del Everest (8,8 km) es sólo alrededor de un tercio de su valor al nivel del mar: el factor de Boltzmann en acción a escala planetaria. Las moléculas más ligeras tienen alturas de escala mayores.`,
            },
            {
              type: 'mcq',
              title: "Cocinar",
              prompt: r`Una regla química aproximada: muchas reacciones aproximadamente duplican su velocidad por cada 10 °C de aumento de temperatura. ¿Qué idea explica esto?`,
              choices: [
                { t: "Sólo reaccionan las moléculas con energía por encima de una barrera de activación, y el factor de Boltzmann para esa cola crece rápidamente con T", ok: true },
                { t: "Las moléculas se hacen más grandes cuando están calientes.", why: "Las moléculas no crecen de manera significativa. Una fracción mucho mayor de ellos tiene suficiente energía para reaccionar." },
                { t: "El número de moléculas se duplica.", why: "El número sigue siendo el mismo. La fracción de energía suficiente para reaccionar aumenta." },
              ],
              explain: r`Una reacción necesita que las moléculas choquen con al menos la **energía de activación** $E_a$. La fracción con tanta energía es como $e^{-E_a/k_B T}$. Para el $E_a$ típico (alrededor de 0,5 eV), un aumento de 10 °C cerca de la temperatura ambiente duplica aproximadamente esa fracción. Por eso los frigoríficos retardan el deterioro de los alimentos y la cocción lo acelera.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Diez grados más cálidos",
              prompt: r`Una reacción tiene energía de activación $E_a = 0.5$ eV, por lo que su velocidad es como $e^{-E_a/k_BT}$. ¿En qué factor aumenta la tasa de 300 K a 310 K? ($k_B = 8.62 \times 10^{-5}$ eV/K; 2 decimales.)`,
              unit: '×',
              answer: Math.exp((0.5 / 8.617333e-5) * (1 / 300 - 1 / 310)),
              tol: 0.02,
              wrong: [{ v: 310 / 300, tol: 0.01, why: "Esa es la proporción de temperaturas. La tasa depende exponencialmente de 1/T." }],
              hint: r`Relación $= \exp\!\left[\dfrac{E_a}{k_B}\left(\dfrac1{300} - \dfrac1{310}\right)\right]$ y $\dfrac{E_a}{k_B} \approx 5800$ K.`,
              explain: r`$\frac{E_a}{k_B} \approx 5800$ K y $\frac1{300} - \frac1{310} \approx 1.08 \times 10^{-4}$ K⁻¹, por lo que la relación es $e^{0.62} \approx 1.87$: casi el doble, tal como dice la regla general, a partir de un cambio de temperatura de solo el 3%.`,
            },
          ],
          recap: [
            r`Factor de Boltzmann: $P(E) \propto e^{-E/k_B T}$.`,
            r`A temperatura ambiente, $k_B T \approx 0.026$ eV.`,
            "La sensibilidad exponencial explica por qué las velocidades de reacción aumentan drásticamente con la temperatura.",
          ],
        },
      ],
    },
    {
      title: "Moléculas en movimiento",
      summary: "Velocidades y reparto de energía.",
      lessons: [
        {
          id: 'speeds',
          title: "Velocidades moleculares",
          summary: "La distribución de Maxwell-Boltzmann",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una variedad de velocidades",
              body: r`No todas las moléculas de un gas se mueven a la misma velocidad. James Clerk Maxwell (1860) y Boltzmann calcularon la distribución de velocidades. Cambia el gas y la temperatura.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 3500, ymin: 0, ymax: 0.0045, grid: 500, gridY: 0.001, height: 300, axes: { xlabel: "velocidad (m/s)", ylabel: "compartir", yfmt: () => '' },
                params: {
                  g: { min: 0, max: 2, step: 1, value: 1, label: 'gas', color: 'violet', format: (v) => GASES[v][0] },
                  T: { min: 100, max: 1000, step: 50, value: 300, label: "temperatura", color: 'coral', format: (v) => `${v} K` },
                },
                curves: [{ f: (v, p) => mb(v, p.T, GASES[p.g][1] * AMU), color: 'violet', width: 3 }],
                extra: ({ plot, p, s }) => {
                  const m = GASES[p.g][1] * AMU, vp = Math.sqrt((2 * KB * p.T) / m);
                  return [s('line', { x1: plot.X(vp), x2: plot.X(vp), y1: plot.Y(0), y2: plot.Y(mb(vp, p.T, m)), stroke: 'var(--coral)', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' })];
                },
                readout: (p) => {
                  const m = GASES[p.g][1] * AMU;
                  return r`velocidad más probable $\sqrt{2k_BT/m} = ${Math.round(Math.sqrt((2 * KB * p.T) / m))}$ m/s, $\;$ velocidad rms $\sqrt{3k_BT/m} = ${Math.round(Math.sqrt((3 * KB * p.T) / m))}$ m/s`;
                },
              },
              after: r`Los gases más calientes y las moléculas más ligeras se mueven más rápido: las velocidades aumentan como $\sqrt{T/m}$. Y siempre hay una larga cola de moléculas inusualmente rápidas. A temperatura ambiente, las moléculas de nitrógeno normalmente se mueven a unos 500 m/s, más rápido que la velocidad del sonido (que transportan estas mismas moléculas).`,
            },
            {
              type: 'numeric',
              title: "Helio versus nitrógeno",
              prompt: r`Un átomo de helio (masa 4) y una molécula de nitrógeno (masa 28) están a la misma temperatura. ¿Cuántas veces más rápida es la velocidad típica del helio? (2 decimales.)`,
              hint: r`La velocidad típica es $\frac{1}{\sqrt m}$, por lo que la relación es $\sqrt{\frac{28}{4}}$.`,
              unit: '×',
              answer: Math.sqrt(7),
              tol: 0.01,
              wrong: [{ v: 7, why: r`La velocidad es $1/\sqrt{m}$: la relación es $\sqrt{28/4}$, no $28/4$.` }, { v: 0.38, tol: 0.01, why: "El helio es más ligero, por lo que es más rápido: la proporción debe ser mayor que 1." }],
              explain: r`Velocidad $\propto 1/\sqrt{m}$, por lo que la relación es $\sqrt{28/4} = \sqrt7 \approx 2.65$. La misma temperatura significa la misma **energía cinética** promedio, $\tfrac12 mv^2$, por lo que las partículas más ligeras deben moverse más rápido.`,
            },
            {
              type: 'numeric',
              title: "¿Qué tan rápido es el aire?",
              prompt: r`La velocidad cuadrática media es $\sqrt{3k_BT/m}$. Para el nitrógeno ($m = 4.65 \times 10^{-26}$ kg) a 300 K, ¿qué es? (10 m/s más cercano).`,
              unit: 'm/s',
              answer: Math.sqrt((3 * 1.380649e-23 * 300) / 4.65e-26),
              tol: 6,
              wrong: [{ v: Math.sqrt((2 * 1.380649e-23 * 300) / 4.65e-26), tol: 6, why: r`Esa es la velocidad más probable, $\sqrt{2k_BT/m}$. Utilice el 3 para la velocidad rms.` }],
              explain: r`$\sqrt{\frac{3 \times 1.38 \times 10^{-23} \times 300}{4.65 \times 10^{-26}}} \approx 517$ m/s, unos 1.900 km/h. Cada molécula choca miles de millones de veces por segundo, por lo que nunca llega muy lejos en ninguna dirección.`,
            },
            {
              type: 'interactive',
              title: "Mismas velocidades, diferentes gases",
              body: r`Los átomos de helio son 7 veces más ligeros que las moléculas de nitrógeno. Enfríe el helio hasta que su distribución de velocidad (coral) coincida con la del nitrógeno a 300 K (violeta).`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 2500, ymin: 0, ymax: 0.0024, grid: false, height: 260, axes: { xlabel: "velocidad (m/s)", xticks: 500, yticks: 1 },
                params: { T: { min: 10, max: 300, step: 1, value: 300, label: "temperatura del helio", color: 'coral', format: (v) => `${v} K` } },
                curves: [{ f: (v) => mb(v, 300, 28 * AMU), color: 'violet', width: 3 }, { f: (v, p) => mb(v, p.T, 4 * AMU), color: 'coral', width: 3 }],
                readout: (p) => `velocidad más probable: helio **${Math.round(Math.sqrt((2 * KB * p.T) / (4 * AMU)))}** m/s · nitrógeno a 300 K **${Math.round(Math.sqrt((2 * KB * 300) / (28 * AMU)))}** m/s`,
                goal: (p) => Math.abs(p.T - 300 / 7) <= 1,
                hint: "La velocidad depende de T/m. La masa del helio es 1/7 de la del nitrógeno, por lo que necesita 1/7 de la temperatura.",
                solution: { T: 43 },
              },
              explain: r`Aproximadamente a **43 K** ($300/7$) las curvas coinciden: las distribuciones de velocidad dependen únicamente de $T/m$. El helio a temperatura ambiente es tan rápido como el nitrógeno a 2100 K.`,
            },
            {
              type: 'numeric',
              title: "Hidrógeno versus oxígeno",
              prompt: r`La velocidad molecular típica es proporcional a $\frac{1}{\sqrt m}$. A la misma temperatura, ¿cuántas veces más rápidas son las moléculas de hidrógeno (masa 2) que las moléculas de oxígeno (masa 32)?`,
              answer: 4,
              explain: r`$\sqrt{\frac{32}{2}} = 4$. La misma energía promedio, por lo que las moléculas más ligeras se mueven más rápido, lo suficientemente rápido como para que la Tierra pierda su hidrógeno en el espacio con el tiempo.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Perdiendo hidrógeno",
              prompt: r`La velocidad de escape de la Tierra es de 11,2 km/s y las moléculas de hidrógeno en la atmósfera superior se mueven a una velocidad típica de 2 a 3 km/s. Sin embargo, la Tierra ha perdido casi todo su hidrógeno libre. ¿Cómo?`,
              choices: [
                { t: "La cola rápida de la distribución: unas pocas moléculas siempre superan la velocidad de escape y, durante miles de millones de años, se escapan", ok: true },
                { t: "La gravedad del Sol extrae hidrógeno de la Tierra", why: "La atracción del Sol es similar para todos los gases. La pérdida proviene de la cola de alta velocidad de las moléculas ligeras." },
                { t: "El hidrógeno es destruido por un rayo.", why: "La química influye, pero el escape se debe a la cola de la distribución de velocidad." },
              ],
              explain: r`Sólo una pequeña fracción de las moléculas de hidrógeno supera los 11,2 km/s en cualquier momento, pero la cola se rellena continuamente con las colisiones. A lo largo del tiempo geológico, los gases ligeros como el hidrógeno y el helio se escapan, mientras que el nitrógeno y el oxígeno más pesados, que son mucho más lentos, permanecen. La Luna, con una gravedad más débil, no podía retener atmósfera alguna.`,
            },
          ],
          recap: [
            r`Las velocidades moleculares siguen la distribución de Maxwell-Boltzmann; escalan como $\sqrt{T/m}$.`,
            "A igual temperatura, las moléculas más ligeras se mueven más rápido.",
            "La rápida cola permite que los gases ligeros escapen de los planetas.",
          ],
        },
        {
          id: 'equipartition',
          title: "Compartir energía",
          summary: "Equipartición y capacidad calorífica.",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Acciones justas",
              body: r`El **teorema de equipartición** dice que en el equilibrio térmico, cada forma independiente en que una molécula puede almacenar energía como una cantidad al cuadrado (como $\tfrac12 mv_x^2$) obtiene, en promedio, la misma proporción: $\tfrac12 k_B T$.

Un átomo de helio puede moverse en 3 direcciones, por lo que su energía cinética promedio es $\tfrac32 k_B T$. Eso es lo que **es** la temperatura, a nivel molecular: una medida de energía promedio por grado de libertad.`,
            },
            {
              type: 'numeric',
              title: "Energía promedio",
              prompt: r`¿Cuál es la energía cinética promedio de un átomo de helio a 300 K? Dáselo en unidades de $10^{-21}$ J. ($k_B = 1.38 \times 10^{-23}$ J/K.)`,
              hint: r`Un átomo de helio tiene 3 partes de energía (que se mueven en $x$, $y$ y $z$), cada una $\frac12 k_BT$: entonces $\frac32 k_BT$.`,
              unit: r`$\times 10^{-21}$ J`,
              answer: 1.5 * 1.38e-23 * 300 / 1e-21,
              tol: 0.02,
              wrong: [{ v: 4.14, tol: 0.02, why: r`Ese es $k_B T$. La energía cinética promedio es $\tfrac32 k_B T$.` }, { v: 2.07, tol: 0.02, why: r`Ese es $\tfrac12 k_B T$, una sola dirección. El helio se mueve en tres direcciones.` }],
              explain: r`$\tfrac32 \times 1.38 \times 10^{-23} \times 300 \approx 6.2 \times 10^{-21}$ J. Pequeño para un átomo, pero un mol de helio contiene alrededor de 3,7 kJ de energía cinética térmica a temperatura ambiente.`,
            },
            {
              type: 'numeric',
              title: "Capacidad calorífica de un gas.",
              prompt: r`Un mol de helio tiene 3 partes de energía por átomo, por lo que su energía es $\tfrac32 RT$ y se necesitan $\tfrac32 R$ julios para calentarlo en 1 K. Una molécula diatómica como el nitrógeno también puede **girar** alrededor de dos ejes, agregando 2 partes más. ¿Cuál es la capacidad calorífica molar del nitrógeno (a volumen constante)? ($R = 8.31$ J/(mol·K); 1 decimal.)`,
              hint: r`3 partes para mover más 2 para rotar suman 5, por lo que el nitrógeno toma $\frac52 R$ por kelvin.`,
              unit: 'J/(mol·K)',
              answer: 2.5 * 8.314,
              tol: 0.1,
              wrong: [{ v: 1.5 * 8.314, tol: 0.1, why: "Ese es el valor del helio. Suma las 2 partes rotacionales: 5 mitades de R." }, { v: 3.5 * 8.314, tol: 0.1, why: "Eso incluye la vibración (2 acciones más), que se congela a temperatura ambiente." }],
              explain: r`$\tfrac52 R \approx 20.8$ J/(mol·K), mediciones coincidentes de nitrógeno y oxígeno a temperatura ambiente. Los sólidos tienen 3 partes cinéticas y 3 potenciales por átomo, lo que da $3R \approx 25$ J/(mol·K): la **ley de Dulong-Petit** (1819).`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "La escalera del hidrógeno",
              body: r`Mide la capacidad calorífica del gas hidrógeno desde muy frío hasta muy caliente. Desliza la temperatura (en escala logarítmica).`,
              widget: {
                kind: 'graph', xmin: 1, xmax: 4, ymin: 0, ymax: 4.2, grid: false, height: 280, axes: { xlabel: "temperatura (k)", ylabel: "capacidad calorífica (unidades de R)", xticks: 1, yticks: 0.5, xfmt: (v) => `${Math.round(10 ** v)}` },
                params: { lt: { min: 1, max: 4, step: 0.02, value: 2.48, label: "temperatura", color: 'coral', format: (v) => `${Math.round(10 ** v)} K` } },
                curves: [{ f: (x) => cvH2(10 ** x), color: 'violet', width: 3, n: 300 }, { f: () => 1.5, color: 'muted', dash: true }, { f: () => 2.5, color: 'muted', dash: true }, { f: () => 3.5, color: 'muted', dash: true }],
                points: [{ x: (p) => p.lt, y: (p) => cvH2(10 ** p.lt), color: 'coral' }],
                readout: (p) => { const c = cvH2(10 ** p.lt); return `${Math.round(10 ** p.lt)} K: capacidad calorífica **${c.toFixed(2)} R** · ` + (c < 1.8 ? "solo en movimiento (3 acciones)" : c < 2.7 ? "moviéndose y girando (5 acciones)" : "vibrando también (acercandose a las 7 acciones)"); },
              },
              after: r`La capacidad calorífica aumenta en **pasos**: $\tfrac32 R$ cuando solo está activa la traslación, $\tfrac52 R$ una vez que se activa la rotación (alrededor de 100-300 K) y hacia $\tfrac72 R$ cuando la vibración se activa por encima de unos pocos miles de kelvin. Cada movimiento se produce sólo cuando $k_BT$ es comparable a su paso de energía cuántica. (El hidrógeno real se disocia antes de llegar al último paso).`,
            },
            {
              type: 'numeric',
              title: "Energía en un mol de aire.",
              prompt: r`Las moléculas de nitrógeno tienen 5 partes de energía cada una (3 para moverse, 2 para girar), por lo que un mol contiene $\tfrac52 RT$ de energía térmica. ¿Cuánto es eso a 300 K, en kJ? ($R = 8.31$ J/(mol·K); 2 decimales.)`,
              unit: 'kJ',
              answer: 2.5 * 8.31 * 300 / 1000,
              tol: 0.01,
              wrong: [{ v: 3.74, tol: 0.01, why: r`Ese es $\tfrac32 RT$, sólo la parte móvil. El nitrógeno también gira, añadiendo 2 acciones más.` }],
              explain: r`$\tfrac52 \times 8.31 \times 300 \approx 6230$ J $= 6.23$ kJ para 28 gramos de nitrógeno, suficiente para levantar a una persona unos 9 metros. Una habitación llena de aire contiene varios megajulios de este movimiento molecular aleatorio, pero la segunda ley impide convertirlo en un trabajo útil sin un lugar más frío donde descargar el calor.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Una sorpresa cuántica",
              prompt: r`Clásicamente, los dos átomos de una molécula de nitrógeno también podían vibrar uno contra el otro, añadiendo cuotas de energía. Sin embargo, a temperatura ambiente, la capacidad calorífica del nitrógeno no muestra signos de vibración. ¿Por qué?`,
              choices: [
                { t: "La energía vibratoria está cuantificada, con pasos mucho mayores que k_BT a temperatura ambiente, por lo que las vibraciones permanecen \"congeladas\"", ok: true },
                { t: "Las moléculas de nitrógeno no pueden vibrar", why: "Pueden hacerlo, y lo hacen a altas temperaturas. A temperatura ambiente, no hay suficiente energía térmica para excitarlos." },
                { t: "La equipartición es simplemente incorrecta", why: "Funciona cuando los niveles de energía están muy espaciados en comparación con k_BT. El rompecabezas era una pista para la mecánica cuántica." },
              ],
              explain: r`Las vibraciones de $\text{N}_2$ necesitan alrededor de 0,29 eV por cuanto, más de 10 veces $k_B T$ a temperatura ambiente. Mediante el factor de Boltzmann apenas se excitan moléculas. Este fallo de la equipartición clásica fue una de las pistas, a finales del siglo XIX, de que la física clásica estaba incompleta.`,
            },
          ],
          recap: [
            r`Equipartición: cada grado de libertad cuadrático promedia $\tfrac12 k_B T$.`,
            r`Un átomo de gas monoatómico tiene energía cinética promedio $\tfrac32 k_B T$.`,
            "Los movimientos cuantificados con grandes pasos de energía se \"congelan\" a baja temperatura.",
          ],
        },
      ],
    },
    {
      title: "Comportamiento colectivo",
      summary: "Por qué fluye el calor y cómo se forman los imanes.",
      lessons: [
        {
          id: 'einstein',
          title: "Por qué fluye el calor",
          summary: "Dos sólidos de Einstein compartiendo energía",
          icon: 'flame',
          steps: [
            {
              type: 'explain',
              title: "El sólido de Einstein",
              body: r`En 1907, Einstein modeló un sólido como átomos $N$ que vibran de forma independiente, cada uno de los cuales es capaz de contener cualquier número entero de **cuantos** de energía. El número de formas de compartir cuantos $q$ entre osciladores $N$ es
$$\Omega(N, q) = \binom{q + N - 1}{q}$$
(piense en organizar los puntos $q$ y los divisores $N - 1$ en una fila).`,
            },
            {
              type: 'numeric',
              title: "Tres osciladores",
              prompt: r`¿De cuántas maneras se pueden compartir 2 cuantos entre 3 osciladores? (Enumérelos o utilice la fórmula).`,
              hint: r`O un oscilador contiene ambos cuantos (3 opciones), o dos osciladores diferentes contienen uno cada uno (3 opciones de par).`,
              answer: 6,
              wrong: [{ v: 3, why: "Ambos cuantos pueden ir al mismo oscilador (3 vías), o a dos diferentes (3 vías más)." }, { v: 9, why: r`Los cuantos son idénticos, por lo que el orden no importa: $\binom{4}{2}$.` }],
              explain: r`$\binom{4}{2} = 6$: (2,0,0), (0,2,0), (0,0,2), (1,1,0), (1,0,1), (0,1,1). Estos números crecen astronómicamente rápido: 100 osciladores que comparten 100 cuantos tienen aproximadamente microestados $10^{59}$.`,
            },
            {
              type: 'interactive',
              title: "Compartir entre dos sólidos",
              body: r`El sólido A (300 osciladores) y el sólido B (200 osciladores) se tocan y comparten 100 cuantos. La curva muestra cuántos microestados tiene cada división (en relación con los más probables). Mueve la división a la **más probable** y compare las temperaturas de los dos sólidos.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 100, ymin: 0, ymax: 1.08, grid: false, height: 280, axes: { xlabel: "cuantos en el sólido A", ylabel: "probabilidad relativa", xticks: 10, yticks: 0.25 },
                params: { qa: { min: 0, max: 100, step: 1, value: 20, label: "cuantos en A", color: 'coral' } },
                curves: [{ f: (x) => splitCurve(300, 200, 100)[Math.round(x)], color: 'violet', width: 3, n: 101 }],
                points: [{ x: (p) => p.qa, y: (p) => splitCurve(300, 200, 100)[p.qa], color: 'coral' }],
                readout: (p) => { const r = splitCurve(300, 200, 100)[p.qa]; return `esta división es ${r > 0.999 ? "**lo más probable**" : r < 1e-4 ? `menos de 1/10.000 de probabilidad como el mejor` : `${(100 * r).toFixed(1)}% tan probable como el mejor`} · temperatura de A **${solidT(300, p.qa).toFixed(3)}**, de B **${solidT(200, 100 - p.qa).toFixed(3)}**`; },
                goal: (p) => p.qa === 60,
                hint: "Encuentra el pico de la curva. A tiene 3/5 de los osciladores.",
                solution: { qa: 60 },
              },
              explain: r`El pico está en **60 cuantos en A**: la energía se divide en proporción al número de osciladores, y en esa división las dos temperaturas son iguales. Incluso con sólo 500 osciladores el pico es agudo; con los átomos $10^{23}$, cualquier división notablemente diferente es esencialmente imposible.`,
            },
            {
              type: 'mcq',
              title: "Caliente a frio",
              prompt: r`Comience con A con solo 20 cuantos (fríos) y B con 80 (calientes). ¿Por qué la energía fluye de B a A?`,
              choices: [
                { t: "Las divisiones con más energía en A tienen muchísimos más microestados, por lo que los intercambios aleatorios casi siempre se dirigen hacia ellos.", ok: true },
                { t: "El calor es un fluido que fluye cuesta abajo.", why: "Ésa era la vieja teoría \"calórica\". Aquí nada empuja la energía: simplemente vaga hacia donde están los microestados." },
                { t: "La energía se conserva, por lo que debe distribuirse uniformemente.", why: "La conservación mantiene fijo el total pero no dice nada sobre qué división se produce. Eso se decide contando." },
              ],
              explain: r`Los intercambios aleatorios de cuantos recorren todos los microestados por igual. Dado que las divisiones cercanas a 60:40 contienen abrumadoramente más microestados que 20:80, el sistema se desplaza allí y permanece. "El calor fluye de lo caliente a lo frío" es la segunda ley en acción: la entropía total $k_B \ln(\Omega_A \Omega_B)$ aumenta.`,
            },
            {
              type: 'explain',
              title: "Que temperatura es",
              body: r`La división más probable es aquella en la que al agregar un cuanto a A se obtienen exactamente tantos microestados (en términos logarítmicos) como se pierde al eliminarlo de B. Eso sugiere una definición:
$$\frac{1}{T} = \frac{\partial S}{\partial E}$$
**La temperatura mide qué tan poco crece la entropía de un sistema cuando le das energía.** Un objeto frío gana mucha entropía por cuanto, por lo que "quiere" energía; uno caliente gana poco, por lo que regala energía. La energía fluye hasta que los dos valores de $\partial S / \partial E$, y por tanto las temperaturas, son iguales. Las temperaturas en la lectura se calcularon exactamente de esta manera.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un socio más grande",
              prompt: r`El sólido A tiene 300 osciladores y el sólido B tiene 100. Comparten 400 cuantos. En la división más probable, ¿aproximadamente cuántos cuantos cabe en A?`,
              hint: r`En la división más probable, los cuantos se comparten en proporción al número de osciladores: A tiene $\frac{300}{400}$ de ellos.`,
              unit: "cuantos",
              answer: 300,
              tol: 3,
              wrong: [{ v: 200, why: "La energía no se divide por igual: se divide en proporción al número de osciladores." }, { v: 100, why: "A tiene tres veces más osciladores, por lo que contiene tres veces más energía." }],
              explain: r`En equilibrio, cada oscilador tiene aproximadamente la misma energía en promedio (nuevamente equipartición), por lo que A obtiene $\frac{300}{400}$ de los cuantos: aproximadamente **300**. Igual temperatura significa igual energía **por oscilador**, no igual energía total.`,
            },
          ],
          recap: [
            r`Formas de compartir cuantos $q$ entre osciladores $N$: $\binom{q+N-1}{q}$.`,
            "La energía fluye hacia la división con más microestados: donde las temperaturas son iguales.",
            r`La temperatura está definida por $1/T = \partial S / \partial E$.`,
          ],
        },
        {
          id: 'ising',
          title: "Imanes y transiciones de fase",
          summary: "El modelo de Ising",
          icon: 'atom',
          steps: [
            {
              type: 'explain',
              title: "Un imán de juguete",
              body: r`En el hierro, cada átomo actúa como un pequeño imán (un **giro**) que apunta hacia arriba o hacia abajo. Los giros vecinos ahorran energía al apuntar en la misma dirección, pero el calor los empuja al azar. Este es el **modelo Ising** (Ernst Ising, 1925).

Una computadora puede simularlo con la **regla de Metrópolis**: elige un giro al azar y considera darle la vuelta. Si el giro baja la energía, hazlo; si aumenta la energía en $\Delta E$, hazlo sólo con probabilidad $e^{-\Delta E/k_BT}$, el factor de Boltzmann.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Caliente y frio",
              body: r`Aquí hay 4.096 giros (coral arriba, azul abajo) que evolucionan según la regla de Metrópolis. La temperatura se mide en unidades donde los espines vecinos interactúan con la energía 1. Prueba con calor (4), cálido (2,3) y frío (1,5) y observe los parches.`,
              widget: { kind: 'ising', size: 64, T: 4, start: "aleatorio", speed: 2 },
              after: r`Caliente: un lío de sal y pimienta sin magnetización neta. Frío: los parches (**dominios**) crecen y se fusionan hasta que una dirección toma el control y el material se convierte en un imán por sí mismo. En el medio, cerca de $T \approx 2.27$, dominios de todos los tamaños aparecen y desaparecen.`,
            },
            {
              type: 'interactive',
              title: "Hacer un imán",
              body: r`Enfríe los giros por debajo de 2 y obtenga la magnetización por encima de $0.7$ (en cualquier dirección). Los dominios pueden tardar un poco en fusionarse.`,
              widget: {
                kind: 'ising', size: 64, T: 3.5, start: "aleatorio", speed: 3,
                goal: (s) => s.T < 2 && Math.abs(s.m) > 0.7,
                hint: "Baje la temperatura por debajo de 2 y espere, o comience desde todos los giros hacia arriba.",
                solution: { T: 1.6, start: 'up', sweeps: 5 },
              },
              explain: r`Por debajo de la temperatura crítica, los espines alineados ganan: la energía ahorrada al estar de acuerdo supera la entropía del desorden. La dirección que gana se decide por casualidad, un fenómeno llamado **ruptura espontánea de simetría**. Calienta un imán por encima de su **temperatura de Curie** (1043 K para el hierro) y el magnetismo desaparecerá.`,
            },
            {
              type: 'numeric',
              title: "El número de Onsager",
              prompt: r`En 1944, Lars Onsager resolvió exactamente el modelo 2D de Ising, un hito de la física. La temperatura crítica es $T_c = \dfrac{2}{\ln\left(1 + \sqrt 2\right)}$ en estas unidades. Calcúlelo. (3 decimales).`,
              lhs: r`$T_c =$`,
              answer: 2 / Math.log(1 + Math.SQRT2),
              tol: 0.002,
              wrong: [{ v: 1 / Math.log(1 + Math.SQRT2), tol: 0.002, why: "No olvides el 2 en el numerador." }],
              hint: r`$\ln(1 + \sqrt2) = \ln 2.414 \approx 0.881$.`,
              explain: r`$T_c = \frac{2}{0.8814} \approx 2.269$. Debajo, el modelo se magnetiza espontáneamente; por encima de él, no es así. La solución de Onsager demostró que reglas locales simples pueden producir una **transición de fase** brusca, algo que muchos físicos habían dudado.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Empujar con un campo",
              body: r`Ahora agregue un campo magnético externo. Comience en frío y magnetizado, luego empuje el campo hacia el otro lado. Entonces prueba lo mismo caliente.`,
              widget: { kind: 'ising', size: 64, T: 1.8, h: 0, field: true, start: 'up', speed: 2 },
              after: r`En frío, el imán resiste un campo opuesto débil y luego gira repentinamente cuando un dominio de la nueva dirección lo atraviesa: eso es la **histéresis**, la memoria que hace posible los imanes permanentes y el almacenamiento magnético de datos. En caliente, los giros simplemente siguen el campo, sin memoria alguna.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Universalidad",
              prompt: r`Cerca de su punto crítico, las fases líquida y gaseosa del agua se vuelven indistinguibles y aparecen fluctuaciones de densidad de todos los tamaños. Medidas con precisión, estas fluctuaciones escalan con los **mismos exponentes** que un imán Ising 3D. ¿Por qué?`,
              choices: [
                { t: "Cerca de un punto crítico sólo importan las características a gran escala (dimensión y simetría), no los detalles microscópicos.", ok: true },
                { t: "Las moléculas de agua son pequeños imanes.", why: "El magnetismo no desempeña ningún papel: una célula reticular, \"llena\" o \"vacía\" de moléculas, desempeña el papel de arriba o de abajo." },
                { t: "es una coincidencia", why: "Ocurre en muchos sistemas y fue explicado por el grupo de renormalización (Premio Nobel 1982)." },
              ],
              explain: r`Esto es **universalidad**: en un punto crítico, las fluctuaciones abarcan todas las escalas de longitud y los detalles microscópicos desaparecen. Los imanes, fluidos y aleaciones se clasifican en algunas clases de universalidad. Kenneth Wilson ganó el Premio Nobel en 1982 por explicar por qué, y es por eso que un modelo de juguete que gira en una cuadrícula se toma en serio en física.`,
            },
          ],
          recap: [
            "Modelo de Ising: los espines vecinos prefieren alinearse; la temperatura los aleatoriza.",
            r`Por debajo de $T_c \approx 2.27$ (2D), los espines se alinean espontáneamente: una transición de fase.`,
            "Cerca de los puntos críticos, sistemas muy diferentes se comportan de manera idéntica (universalidad).",
          ],
        },
        {
          id: 'landauer',
          title: "El costo del olvido",
          summary: "Principio de landauer",
          icon: 'flame',
          steps: [
            {
              type: 'explain',
              title: "La información es física.",
              body: r`En 1961, Rolf Landauer argumentó que **borrar** un poco de información, restablecer una celda de memoria a 0, sea lo que sea que contenía, debe liberar al menos
$$E = k_BT\ln 2$$
de calor al entorno. El borrado destruye la posibilidad de elegir entre dos estados, lo que reduce la entropía de la memoria en $k_B\ln 2$; la segunda ley exige que en otros lugares aparezca al menos tanta entropía como calor. Los experimentos realizados en 2012 confirmaron este límite utilizando una sola perla atrapada.`,
            },
            {
              type: 'numeric',
              title: "Un poco a temperatura ambiente",
              prompt: r`A 300 K, ¿qué es $k_BT\ln 2$? Da la respuesta en unidades de $10^{-21}$ J (2 decimales; $k_B = 1.38 \times 10^{-23}$ J/K).`,
              unit: r`$\times 10^{-21}$ J`,
              answer: (1.380649e-23 * 300 * Math.log(2)) / 1e-21,
              tol: 0.01,
              explain: r`$1.38 \times 10^{-23} \times 300 \times 0.693 \approx 2.87 \times 10^{-21}$ J: una cantidad extraordinariamente pequeña, aproximadamente una centésima parte de la energía de un solo fotón de luz visible.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Borrar con un presupuesto",
              prompt: r`Con 1 vatio de potencia, el límite de Landauer permite como máximo borrados de bits $\frac{1}{k_BT\ln 2}$ por segundo. Las computadoras más frías pueden borrar más por julio. Encuentra la temperatura a la que 1 W permite borrados $10^{21}$ por segundo.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 400, ymin: 0, ymax: 5, grid: false, height: 260, axes: { xlabel: "temperatura (k)", ylabel: "borrados por segundo por vatio (×10²¹)", xticks: 50, yticks: 1 },
                params: { T: { min: 20, max: 400, step: 0.5, value: 300, label: "temperatura", color: 'blue', format: (v) => `${fix(v, 1)} K` } },
                curves: [{ f: (x) => 1 / (1.380649e-23 * x * Math.log(2)) / 1e21, color: 'violet', width: 3, from: 20 }, { f: () => 1, color: 'teal', dash: true }],
                points: [{ x: (p) => p.T, y: (p) => Math.min(5, 1 / (1.380649e-23 * p.T * Math.log(2)) / 1e21), color: 'blue' }],
                readout: (p) => `energía mínima por bit **${(1.380649e-23 * p.T * Math.log(2) * 1e21).toFixed(2)} × 10⁻²¹ J** · hasta **${(1 / (1.380649e-23 * p.T * Math.log(2)) / 1e21).toFixed(2)} × 10²¹** borrados por julio`,
                goal: (p) => Math.abs(p.T - 104.5) < 0.6,
                hint: r`$T = \frac{1}{10^{21} \times k_B \ln 2}$.`,
                solution: { T: 104.5 },
              },
              explain: r`$T = \frac{1}{10^{21} \times 1.38 \times 10^{-23} \times 0.693} \approx 104$ K. El límite es proporcional a la temperatura, aunque refrigerar un ordenador también cuesta energía, por lo que en la práctica no hay nada gratis.`,
            },
            {
              type: 'mcq',
              title: "Exorcizando al demonio",
              prompt: r`Maxwell imaginó un pequeño "demonio" que abre una trampilla sólo para moléculas rápidas, clasificando un gas en mitades frías y calientes sin realizar trabajo, aparentemente violando la segunda ley. ¿Dónde dice el principio de Landauer que está el problema?`,
              choices: [
                { t: "El demonio debe registrar la velocidad de cada molécula y, finalmente, borrar su memoria, lo que libera al menos tanta entropía como la que eliminó.", ok: true },
                { t: "Abrir la puerta requiere mucha energía.", why: "En principio, la puerta puede ser sin fricción. El costo inevitable está en el manejo de la información." },
                { t: "Un demonio así es imposible de construir.", why: "En los laboratorios se han construido \"demonios\" microscópicos. La segunda ley sobrevive debido al costo de la información." },
              ],
              explain: r`Charles Bennett (1982) completó el argumento: la medición se puede hacer sin costo, pero una memoria finita debe eventualmente borrarse, y ese borrado paga la factura de la entropía. Información y termodinámica son dos caras de una misma moneda.`,
            },
            {
              type: 'numeric',
              title: "Fichas reales",
              prompt: r`Una operación lógica en un chip moderno disipa aproximadamente $10^{-17}$ J. ¿Aproximadamente cuántas veces es ese el límite de Landauer a 300 K? (A la centena más cercana).`,
              hint: r`El límite de Landauer a 300 K es aproximadamente $2.87 \times 10^{-21}$ J (lo resolvió anteriormente en esta lección). Divide $10^{-17}$ por él.`,
              answer: 1e-17 / (1.380649e-23 * 300 * Math.log(2)),
              relTol: 0.03,
              explain: r`$\frac{10^{-17}}{2.87 \times 10^{-21}} \approx 3{,}500$. Las computadoras todavía están miles de veces por encima del límite fundamental, por lo que queda mucha física antes de que la eficiencia choque contra la pared.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Computar gratis?",
              prompt: r`El límite de Landauer se aplica al **borrado** de información. ¿Qué sigue para las computadoras que nunca borran nada?`,
              choices: [
                { t: "La computación reversible podría, en principio, consumir arbitrariamente poca energía por operación.", ok: true },
                { t: "Violarían la segunda ley", why: "No: si no se destruye ninguna información, no es necesario desechar ninguna entropía en forma de calor." },
                { t: "Nada: cada operación cuesta kT ln 2", why: "Sólo las operaciones lógicamente irreversibles (que pierden información, como el borrado) conllevan un coste." },
              ],
              explain: r`Operaciones como AND pierden información (dos entradas, una salida), pero se pueden rehacer de una manera reversible que mantenga las entradas. Esta computación reversible, y la computación cuántica (que es reversible por naturaleza), podrían en principio eludir el costo de Landauer, al precio de realizar un seguimiento de una gran cantidad de bits basura.`,
            },
          ],
          recap: [
            r`Borrar un bit libera al menos $k_BT\ln 2 \approx 3 \times 10^{-21}$ J a temperatura ambiente.`,
            "El coste de la eliminación salva la segunda ley del demonio de Maxwell.",
            "Sólo las operaciones irreversibles deben pagarlo; Los chips actuales utilizan miles de veces más.",
          ],
        },
      ],
    },
  ],
};
