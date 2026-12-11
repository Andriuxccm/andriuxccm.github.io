const r = String.raw;
const BENFORD = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => Math.log10(1 + 1 / d));
const lead = (k) => Math.floor(10 ** ((k * Math.LOG10E * Math.LN2) % 1)); // leading digit of 2^k
const counts = (n) => {
  const c = Array(10).fill(0);
  for (let k = 1; k <= n; k++) c[lead(k)]++;
  return c.slice(1).map((v) => v / n);
};
const DATA = [1, 2, 4, 8, 16, 32, 64].map((x) => [x, 3 * x ** 1.5]);

// harmonic numbers for Zipf coverage (vocabulary of 10,000 words)
const HARM = (() => { const h = [0]; for (let k = 1; k <= 10000; k++) h[k] = h[k - 1] + 1 / k; return h; })();
const coverage = (k) => HARM[k] / HARM[10000];
// Pareto: share of the total held by the top 20% for tail index a
const top20 = (a) => 0.2 ** (1 - 1 / a);
// seeded uniforms for running averages and urns
function seeded(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), a | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const U = (() => { const u = seeded(42); return Array.from({ length: 3000 }, () => u()); })();
const runCache = new Map();
const runningMean = (a) => {
  const key = a.toFixed(2);
  if (runCache.has(key)) return runCache.get(key);
  let sum = 0;
  const out = U.map((u, i) => { sum += (1 - u) ** (-1 / a); return sum / (i + 1); });
  runCache.set(key, out);
  return out;
};
const urnCache = new Map();
const polya = (seed) => {
  if (urnCache.has(seed)) return urnCache.get(seed);
  const u = seeded(seed * 977 + 3);
  let red = 1, blue = 1;
  const out = [0.5];
  for (let i = 0; i < 500; i++) { if (u() < red / (red + blue)) red++; else blue++; out.push(red / (red + blue)); }
  urnCache.set(seed, out);
  return out;
};

export default {
  id: 'powerlaws',
  subject: 'math',
  title: "Leyes de potencias y resultados estadísticos sorprendentes",
  level: "Intermedio",
  cover: 'powerlaws',
  tagline: "Por qué 1 es el primer dígito más común, por qué \"the\" gobierna el inglés y cuándo mienten los promedios.",
  description: r`Algunos de los patrones más extraños en los datos provienen de leyes de potencia y de invariancia de escala. Descubra la ley de los primeros dígitos de Benford, la ley de frecuencias de palabras de Zipf, cómo los diagramas log-log revelan leyes de poder ocultas, por qué los datos de cola pesada hacen que el promedio sea una guía traicionera y cómo "los ricos se hacen más ricos" crea leyes de poder.`,
  prereq: "Estadística",
  chapters: [
    {
      title: "Patrones extraños",
      summary: "Primeros dígitos y rangos de palabras.",
      lessons: [
        {
          id: 'benford',
          title: "Ley de Benford",
          summary: "El sorprendente primer dígito",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Potencias de dos",
              body: r`La ley de Benford predice que el primer dígito es $d$ con probabilidad $\log_{10}\!\left(1 + \frac1d\right)$. Los esquemas muestran estas predicciones; las barras muestran los primeros dígitos de $2^1, 2^2, \dots, 2^n$. Aumentar $n$.`,
              widget: {
                kind: 'graph', xmin: 0.3, xmax: 9.7, ymin: -0.04, ymax: 0.36, grid: false, axes: false, height: 260,
                params: { n: { min: 10, max: 1000, step: 10, value: 10, label: "potencias de 2", color: 'violet', format: (v) => `$2^1$ a $2^{${v}}$` } },
                extra: ({ plot, p, s }) => {
                  const c = counts(p.n), w = (plot.X(1) - plot.X(0)) * 0.34, els = [];
                  for (let d = 1; d <= 9; d++) {
                    els.push(s('rect', { x: plot.X(d) - w, y: plot.Y(c[d - 1]), width: 2 * w, height: plot.Y(0) - plot.Y(c[d - 1]), rx: 3, class: 'fl-violet', opacity: 0.85 }));
                    els.push(s('rect', { x: plot.X(d) - w, y: plot.Y(BENFORD[d - 1]), width: 2 * w, height: plot.Y(0) - plot.Y(BENFORD[d - 1]), rx: 3, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }));
                    els.push(s('text', { x: plot.X(d), y: plot.Y(0) + 18, class: 'lbl', 'text-anchor': 'middle', text: String(d) }));
                  }
                  return els;
                },
                readout: (p) => {
                  const c = counts(p.n);
                  return `primer dígito 1: **${(c[0] * 100).toFixed(1)}%** (Benford: 30,1%) · primer dígito 9: **${(c[8] * 100).toFixed(1)}%** (Benford: 4,6%)`;
                },
              },
              after: r`¿Por qué? La ley de Benford se aplica a cantidades distribuidas en muchos órdenes de magnitud, donde el logaritmo está distribuido uniformemente. En una escala logarítmica, el tramo de 1 a 2 ocupa $\log_{10} 2 \approx 30\%$ de cada factor de 10, mientras que de 9 a 10 ocupa sólo $\log_{10}\frac{10}{9} \approx 4.6\%$.`,
            },
            {
              type: 'mcq',
              title: "Poblaciones de la ciudad",
              prompt: r`Toma las poblaciones de todas las ciudades del mundo y observe el primer dígito de cada una (por ejemplo, 2754 → 2). ¿Aproximadamente qué fracción comienza con 1?`,
              choices: [
                { t: "Alrededor del 30%", ok: true },
                { t: "Alrededor del 11% (uno de cada nueve)", why: "Esto sería cierto si los nueve dígitos fueran igualmente probables. Sorprendentemente, no lo son." },
                { t: "Alrededor del 50%", why: "Es alto, pero no tan alto: alrededor del 30%." },
              ],
              explain: r`Aproximadamente el 30% de estos números comienzan con 1, y menos del 5% comienzan con 9. Este patrón, observado por Simon Newcomb en 1881 (a partir de páginas gastadas de libros de logaritmos) y por Frank Benford en 1938, se llama **ley de Benford**.`,
            },
            { /*anim:powerlaws*/
              type: 'explain',
              kicker: "Explora",
              title: "Alrededor del círculo del tronco",
              body: r`¿Por qué las potencias de 2 siguen la ley de Benford? Envuelve una escala logarítmica del 1 al 10 alrededor de un círculo. Cada dígito obtiene un arco: 1 obtiene el segmento de 1 a 2, que es $\log_{10} 2 \approx 30\%$ del revés, mientras que 9 obtiene solo $\log_{10}\tfrac{10}{9} \approx 5\%$. Duplicar un número lo mueve la misma distancia alrededor del círculo cada vez.`,
              widget: {
                kind: 'graph', equal: true, xmin: -1.25, xmax: 3.1, ymin: -1.25, ymax: 1.25, grid: false, axes: false, maxWidth: 560,
                animate: { param: 't', speed: 2.5, max: 105, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const n = Math.min(100, Math.floor(p.t)), L2 = Math.log10(2), els = [], cols = ['coral', 'blue', 'teal', 'amber', 'violet', 'pink', 'blue', 'teal', 'amber'];
                  const ang = (f) => Math.PI / 2 - 2 * Math.PI * f, P = (f, r) => [plot.X(r * Math.cos(ang(f))), plot.Y(r * Math.sin(ang(f)))];
                  for (let d = 1; d <= 9; d++) {
                    const f0 = Math.log10(d), f1 = Math.log10(d + 1), [x0, y0] = P(f0, 1), [x1, y1] = P(f1, 1), R = plot.X(1) - plot.X(0);
                    els.push(s('path', { d: `M${plot.X(0)} ${plot.Y(0)}L${x0} ${y0}A${R} ${R} 0 0 1 ${x1} ${y1}Z`, class: `fl-${cols[d - 1]}`, opacity: 0.25, stroke: 'var(--card)', 'stroke-width': 1.5 }));
                    const [tx, ty] = P((f0 + f1) / 2, 0.8);
                    els.push(s('text', { x: tx, y: ty + 5, 'text-anchor': 'middle', style: 'font-size:max(calc(13px * var(--fs, 1)), var(--fmin, 0px));font-weight:800', text: String(d) }));
                  }
                  // the last few jumps, then the current point
                  for (let k = Math.max(0, n - 6); k <= n; k++) { const [x, y] = P((k * L2) % 1, 1); els.push(s('circle', { cx: x, cy: y, r: k === n ? 8 : 4, class: 'fl-ink', opacity: k === n ? 1 : 0.25 + 0.1 * (k - n + 6) })); }
                  // tally of first digits so far, with Benford's prediction
                  const cnt = new Array(10).fill(0);
                  for (let k = 0; k <= n; k++) cnt[Math.floor(10 ** ((k * L2) % 1) + 1e-9)]++;
                  for (let d = 1; d <= 9; d++) {
                    const x = plot.X(1.45 + 0.17 * (d - 1)), w = plot.X(0.12) - plot.X(0), base = plot.Y(-1.0), sc = (plot.Y(0) - plot.Y(1.9)) / 0.4;
                    els.push(s('rect', { x, y: base - (cnt[d] / (n + 1)) * sc, width: w, height: (cnt[d] / (n + 1)) * sc, class: `fl-${cols[d - 1]}`, opacity: 0.8 }));
                    els.push(s('rect', { x: x - 2, y: base - Math.log10(1 + 1 / d) * sc - 1, width: w + 4, height: 2.5, class: 'fl-ink' }));
                    els.push(s('text', { x: x + w / 2, y: base + 16, 'text-anchor': 'middle', class: 'tick', text: String(d) }));
                  }
                  return els;
                },
                readout: (p) => { const n = Math.min(100, Math.floor(p.t)), f = (n * Math.log10(2)) % 1, e = Math.floor(n * Math.log10(2)); return `$2^{${n}} \\approx ${(10 ** f).toFixed(2)} \\times 10^{${e}}$ · primer dígito **${Math.floor(10 ** f + 1e-9)}** · barras: primeros dígitos hasta el momento (marcas negras: Benford)`; },
              },
              after: r`Cada duplicación añade $\log_{10} 2 \approx 0.301$ de turno. Como ese número es irracional, el punto nunca aterriza dos veces en el mismo lugar y se extiende uniformemente alrededor del círculo. Entonces, la proporción de potencias de 2 que comienzan con el dígito $d$ es justo el tamaño del arco de $d$, $\log_{10}\left(1 + \tfrac1d\right)$: exactamente la ley de Benford. Todo lo que crece al multiplicarse, como poblaciones, precios o saldos bancarios, gira alrededor del círculo logarítmico de la misma manera.`,
            },
            {
              type: 'numeric',
              title: "Dígito uno",
              prompt: r`Usando la fórmula de Benford, ¿cuál es la probabilidad de que el primer dígito sea 1? (En porcentaje, 1 decimal.)`,
              unit: '%',
              answer: 100 * Math.log10(2),
              tol: 0.06,
              wrong: [{ v: 11.1, tol: 0.1, why: "Eso es 1/9, para dígitos igualmente probables." }],
              explain: r`$\log_{10}(1 + 1) = \log_{10} 2 \approx 30.1\%$.`,
            },
            {
              type: 'mcq',
              title: "Cambiar las unidades",
              prompt: r`Una lista de longitudes de ríos sigue la ley de Benford en kilómetros. ¿Qué pasa si los conviertes todos a millas?`,
              choices: [
                { t: "Los primeros dígitos siguen la ley de Benford.", ok: true },
                { t: "El patrón está destruido", why: "Multiplicar todo por una constante desplaza todos los logaritmos por igual, por lo que una distribución logarítmica uniforme se mantiene uniforme." },
                { t: "Cada primer dígito se vuelve igualmente probable", why: "Cambiar las unidades no hace que los dígitos sean uniformes." },
              ],
              explain: r`La ley de Benford es la única ley de primer dígito que es **invariante de escala**: sobrevive a cualquier cambio de unidades. Ésa es una razón profunda por la que aparece tan ampliamente: a la naturaleza no le importa si medimos en kilómetros o en millas.`,
            },
            {
              type: 'mcq',
              title: "Atrapar a los estafadores",
              prompt: r`Los contadores forenses comprueban si los primeros dígitos de las declaraciones de gastos de una empresa siguen la ley de Benford. ¿Por qué los números inventados podrían no pasar la prueba?`,
              choices: [
                { t: "Las personas que inventan números \"que parecen aleatorios\" tienden a distribuir los primeros dígitos de manera demasiado uniforme", ok: true },
                { t: "Los números falsos siempre son redondos", why: "Los estafadores suelen evitar los números redondos. El sorteo es la distribución de los primeros dígitos." },
                { t: "La ley de Benford se aplica sólo a personas honestas.", why: "Es un patrón estadístico de datos que surgen naturalmente. Los datos inventados muchas veces no lo tienen." },
              ],
              explain: r`Los números inventados suelen tener muy pocos 1 y demasiados 5-9. El análisis de Benford es una herramienta de detección utilizada por las autoridades tributarias y los auditores, aunque no es una prueba por sí sola: algunos datos genuinos (precios fijados en £9,99, números con rangos fijos como las alturas) no siguen la ley.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Dígitos 1 a 3",
              prompt: r`¿Cuál es la probabilidad de que el primer dígito sea 1, 2 o 3? (Como porcentaje, el número entero más cercano. Pista: las probabilidades suman $\log_{10} 4$.)`,
              unit: '%',
              answer: Math.round(100 * Math.log10(4)),
              tol: 0.6,
              wrong: [{ v: 33, why: "Eso es 3/9, para dígitos uniformes." }],
              explain: r`$\log_{10}\frac21 + \log_{10}\frac32 + \log_{10}\frac43 = \log_{10} 4 \approx 60\%$. La mayoría de los números en la naturaleza comienzan con 1, 2 o 3.`,
            },
          ],
          recap: [
            r`Ley de Benford: el primer dígito $d$ aparece con probabilidad $\log_{10}(1 + 1/d)$.`,
            "Alrededor del 30% de estos números empiezan con 1, y menos del 5% con 9.",
            "Es válido para datos que abarcan muchos órdenes de magnitud y ayuda a detectar números inventados.",
          ],
        },
        {
          id: 'zipf',
          title: "Ley de Zipf",
          summary: "Frecuencia de tiempos de clasificación",
          icon: 'book',
          steps: [
            {
              type: 'explain',
              title: "Las palabras más comunes",
              body: r`Cuenta cada palabra en un gran texto en inglés y clasifíquelas: "la" primera, "de" la segunda "y" la tercera, etc. El lingüista George Zipf notó en las décadas de 1930 y 1940 que la frecuencia de una palabra es aproximadamente **inversamente proporcional a su rango**:
$$\text{frecuencia} \propto \frac{1}{\text{rango}}$$
La segunda palabra más común aparece aproximadamente la mitad de veces que la primera, la décima aproximadamente una décima parte de la frecuencia. "The" por sí solo representa aproximadamente entre el 5% y el 7% del inglés escrito.`,
            },
            {
              type: 'numeric',
              title: "Predecir un rango",
              prompt: r`En un texto de un millón de palabras, la palabra más común aparece 60.000 veces. Según la ley de Zipf, ¿aproximadamente cuántas veces aparece la vigésima palabra más común?`,
              unit: "veces",
              answer: 3000,
              wrong: [{ v: 59980, why: "La ley de Zipf divide por el rango: 60.000 ÷ 20." }, { v: 1200000, why: "Los rangos superiores son menos comunes: divide, no multipliques." }],
              explain: r`$60{,}000 / 20 = 3000$. El mismo patrón aparece en la población de las ciudades, las visitas a sitios web y el tamaño de las empresas: unos pocos gigantes y una larga cola de pequeñas.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "La mitad de todo el texto",
              prompt: r`Supongamos que un idioma tiene 10.000 palabras que siguen exactamente la ley de Zipf. ¿Cuántas de las palabras más comunes constituyen **la mitad** de todas las palabras de un texto típico? Arrastra para descubrirlo.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 300, ymin: 0, ymax: 0.8, grid: 50, gridY: 0.1, height: 260, axes: { xlabel: "número de palabras principales", ylabel: "compartir todo el texto", yfmt: (v) => `${Math.round(v * 100)}%` },
                params: { k: { min: 1, max: 300, step: 1, value: 10, slider: false } },
                curves: [{ f: (x) => coverage(Math.max(1, Math.round(x))), color: 'violet', width: 3 }, { f: () => 0.5, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.k, y: (p) => coverage(p.k), drag: { x: 'k' }, color: 'teal' }],
                readout: (p) => r`las palabras ${p.k} superiores forman $${(100 * coverage(p.k)).toFixed(1)}\%$ del texto`,
                goal: (p) => coverage(p.k) >= 0.5 && coverage(p.k - 1) < 0.5,
                hint: "La curva sube bruscamente al principio y luego muy lentamente.",
                solution: { k: 75 },
              },
              explain: r`Solo **75 palabras** (de 10 000) cubren la mitad de todo el texto, mientras que la otra mitad se distribuye en 9925 palabras más raras. Es por eso que los estudiantes aprenden rápidamente palabras comunes pero siguen encontrando palabras desconocidas durante años.`,
            },
            {
              type: 'numeric',
              title: "La décima palabra",
              prompt: r`Según la ley de Zipf, la palabra de rango $k$ aparece con una frecuencia proporcional a $\frac1k$. Si "the" (clasificación 1) constituye el 7% del texto en inglés, ¿con qué frecuencia aparece la décima palabra más común?`,
              unit: '%',
              answer: 0.7,
              tol: 0.01,
              explain: r`$\frac{7\%}{10} = 0.7\%$. La ley de Zipf se aplica sorprendentemente bien en todos los idiomas, para el tamaño de las ciudades y las visitas a sitios web, aunque se descompone en palabras muy raras.`,
            },
            {
              type: 'numeric',
              title: "Ciudades de un millón de habitantes",
              prompt: r`La ley de Zipf también describe aproximadamente el tamaño de las ciudades: la ciudad de rango $k$ tiene aproximadamente $\frac1k$ la población más grande. Si la ciudad más grande de un país tiene 6 millones de habitantes, ¿cuántas de sus ciudades tienen al menos 1 millón?`,
              unit: "ciudades",
              answer: 6,
              wrong: [{ v: 1, why: r`Cada rango divide la población de la ciudad más grande: el rango 2 tiene 3 millones, el rango 3 tiene 2 millones, y así sucesivamente.` }],
              explain: r`La ciudad de rango $k$ tiene $\frac{6}{k}$ millones de habitantes, lo que es al menos 1 millón para $k = 1, 2, \dots, 6$: **seis** ciudades. Duplicar el umbral a 2 millones reduce a la mitad la cuenta a tres. Ese adelgazamiento proporcional es la ley de potencia en acción.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Ciudades",
              prompt: r`La ley de Zipf también describe el tamaño de las ciudades en muchos países. Si la ciudad más grande tiene 8 millones de habitantes, ¿qué tamaño aproximadamente tiene la cuarta ciudad más grande?`,
              choices: [
                { t: "alrededor de 2 millones", ok: true },
                { t: "alrededor de 7 millones", why: "La ley de Zipf divide el mayor por el rango: 8 ÷ 4." },
                { t: "Alrededor de 0,5 millones", why: "Eso sería dividir por 16. Zipf divide por el rango, 4." },
              ],
              explain: r`$\frac{8}{4} = 2$ millones. Es sólo aproximado, y algunos países (como el Reino Unido, con Londres mucho más grande de lo esperado) se desvían, pero el patrón es notablemente común.`,
            },
          ],
          recap: [
            r`Ley de Zipf: frecuencia $\propto 1/\text{rango}$.`,
            "Describe la frecuencia de las palabras, el tamaño de las ciudades y muchas otras clasificaciones.",
            "Predominan unos pocos elementos, seguidos de una larga cola.",
          ],
        },
      ],
    },
    {
      title: "Leyes de poder",
      summary: "Líneas rectas en escamas de troncos y colas pesadas.",
      lessons: [
        {
          id: 'loglog',
          title: "Gráficos log-log",
          summary: "Revelando exponentes ocultos",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "Enderezando una ley de potencia",
              body: r`Una **ley de potencia** tiene la forma $y = C x^k$. Calcula logaritmos de ambos lados:
$$\log y = \log C + k \log x$$
Entonces, trazar $\log y$ contra $\log x$ da una **línea recta** con pendiente $k$. Así es como los científicos detectan las leyes de potencia en los datos: ponen ambos ejes en escalas logarítmicas y buscan una línea.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Ajustar la línea",
              prompt: r`Los puntos son datos trazados en ejes log-log (cada marca es un factor de 10 en el eje vertical y un factor de 2 en el horizontal). Ajusta $C$ y $k$ para que la línea $y = Cx^k$ pase por todos los puntos.`,
              widget: {
                kind: 'graph', xmin: -0.3, xmax: 6.3, ymin: -0.3, ymax: 3.6, grid: false, height: 300, padL: 52,
                axes: { xlabel: 'x', ylabel: 'y', xticks: 1, yticks: 1, xfmt: (v) => String(2 ** Math.round(v)), yfmt: (v) => String(10 ** Math.round(v)), xAt: -0.3, yAt: -0.3 },
                params: {
                  C: { min: 1, max: 6, step: 0.5, value: 1, label: r`$C$`, color: 'amber', format: (v) => v.toFixed(1) },
                  k: { min: 0.5, max: 2.5, step: 0.05, value: 1, label: r`$k$`, color: 'violet', format: (v) => v.toFixed(2) },
                },
                curves: [{ f: (lx, p) => Math.log10(p.C * (2 ** lx) ** p.k), color: 'violet', width: 3 }],
                extra: ({ plot, s }) => DATA.map(([x, y]) => s('circle', { cx: plot.X(Math.log2(x)), cy: plot.Y(Math.log10(y)), r: 6, class: 'fl-coral' })),
                readout: (p) => r`$y = ${p.C.toFixed(1)}\,x^{${p.k.toFixed(2)}}$`,
                goal: (p) => Math.abs(p.k - 1.5) < 0.01 && Math.abs(p.C - 3) < 0.01,
                hint: r`La pendiente establece $k$; la altura en $x = 1$ (donde $x^k = 1$) establece $C$. En $x = 1$ el punto de datos es $y = 3$.`,
                solution: { C: 3, k: 1.5 },
              },
              explain: r`$y = 3x^{1.5}$. En $x = 1$, $y = C$; la pendiente de la recta da el exponente. Ejemplos reales: la tercera ley de Kepler (período orbital $\propto$ distancia$^{1.5}$, el exponente aquí), tasa metabólica animal $\propto$ masa$^{0.75}$ y frecuencias de terremotos contra energía.`,
            },
            {
              type: 'numeric',
              title: "Leyendo el exponente",
              prompt: r`En una gráfica log-log, el período orbital de un planeta aumenta en un factor de aproximadamente 31,6 (es decir, $10^{1.5}$) cuando su distancia al Sol aumenta en un factor de 10. ¿Cuál es el exponente $k$ en el período $\propto$, distancia $^k$?`,
              answer: 1.5,
              tol: 0.01,
              wrong: [{ v: 3.16, tol: 0.01, why: r`El exponente es la pendiente en la escala logarítmica: $\log_{10} 31.6 / \log_{10} 10$.` }],
              explain: r`$k = \frac{\log 31.6}{\log 10} = 1.5$: tercera ley de Kepler, $T^2 \propto a^3$.`,
            },
            {
              type: 'mcq',
              title: "¿Potencia o exponencial?",
              prompt: r`En los ejes log-log, una ley de potencia es una línea recta. ¿Cómo se ve una curva **exponencial** como $y = 2^x$ en los mismos ejes?`,
              choices: [
                { t: "Se curva hacia arriba cada vez más pronunciadamente; los exponenciales son rectos sólo cuando el eje y es logarítmico", ok: true },
                { t: "Una línea recta también", why: "Su pendiente log-log sigue aumentando: los exponenciales superan todas las leyes potenciales." },
                { t: "una linea horizontal", why: "Crece, por lo que no puede ser horizontal." },
              ],
              explain: r`$\log y = x \log 2$ es lineal en $x$, no en $\log x$, por lo que está directamente en un gráfico **semilogarítmico**. Verificar qué gráfico endereza sus datos es una forma rápida de distinguir el crecimiento de la ley potencial del crecimiento exponencial.`,
            },
            {
              type: 'numeric',
              title: "Leer una pendiente",
              prompt: r`En una gráfica log-log, una línea recta con pendiente $-2$ significa $y \propto x^{-2}$. Si $x$ se duplica, ¿en qué factor cambia $y$? (Decimal.)`,
              answer: 0.25,
              tol: 0.001,
              explain: r`$2^{-2} = \frac14 = 0.25$. Tanto la intensidad de la luz como la gravedad disminuyen así con la distancia: la ley del cuadrado inverso es una ley potencial con exponente $-2$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Elefante y raton",
              prompt: r`La tasa metabólica escala como masa$^{0.75}$. Un elefante pesa unas 10.000 veces más que un ratón. ¿Cuántas veces mayor es su tasa metabólica?`,
              unit: '×',
              answer: 1000,
              relTol: 0.01,
              wrong: [{ v: 10000, why: "El exponente 0,75 hace que la tasa crezca más lentamente que la masa." }, { v: 7500, why: r`$10{,}000^{0.75} = (10^4)^{0.75} = 10^3$.` }],
              explain: r`$(10^4)^{0.75} = 10^3 = 1000$. Por kilogramo, el elefante quema energía 10 veces más lentamente que el ratón.`,
            },
          ],
          recap: [
            r`Una ley de potencia $y = Cx^k$ es una línea recta en ejes log-log.`,
            "La pendiente es el exponente k.",
            "La tercera ley de Kepler, el metabolismo y las estadísticas de terremotos siguen leyes de potencia.",
          ],
        },
        {
          id: 'tails',
          title: "Colas pesadas",
          summary: "Cuando el promedio engaña",
          icon: 'bolt',
          steps: [
            {
              type: 'numeric',
              title: "Un multimillonario entra a un café",
              prompt: r`Nueve personas en una cafetería ganan cada una 30.000 libras esterlinas al año. Entra una décima persona que gana £10.000.000. ¿Cuál es el ingreso **medio** ahora?`,
              unit: '£',
              answer: (9 * 30000 + 1e7) / 10,
              tol: 1,
              wrong: [{ v: 30000, why: "Esa es la mediana, que apenas se mueve. La media es el total dividido por 10." }],
              explain: r`$(9 \times 30{,}000 + 10{,}000{,}000) / 10 = £1{,}027{,}000$. La mediana sigue siendo de 30.000 libras esterlinas. En los datos de cola pesada, la media se aleja de lo que es típico.`,
            },
            {
              type: 'explain',
              title: "Distribuciones de cola pesada",
              body: r`Las alturas siguen una curva en forma de campana: nadie es 10 veces más alto que el promedio. Pero muchas cantidades siguen leyes de potencia en sus **colas**: riqueza, tamaño de las ciudades, ventas de libros, energías sísmicas, pérdidas de seguros, tráfico web. En tales distribuciones:

- Los valores extremos son raros pero no despreciables: dominan los totales. (El economista Vilfredo Pareto señaló alrededor de 1900 que alrededor del 20% de los italianos poseían alrededor del 80% de la tierra, el origen de la "regla 80/20".)
- El promedio de la muestra puede saltar enormemente cuando aparece un único valor enorme.
- La mediana suele ser una guía mucho mejor para el caso típico.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "La regla 80/20",
              prompt: r`En una distribución de Pareto con índice de cola $\alpha$, el 20% más rico tiene una participación $0.2^{1 - 1/\alpha}$ del total. Encuentra el $\alpha$ que proporciona la famosa división **80/20** de Pareto.`,
              widget: {
                kind: 'graph', xmin: 1, xmax: 3, ymin: 0.2, ymax: 1, grid: 0.25, gridY: 0.1, height: 260, axes: { xlabel: "índice de cola α", ylabel: "participación en manos del 20% superior", xAt: 1, yAt: 0.2, yfmt: (v) => `${Math.round(v * 100)}%` },
                params: { a: { min: 1.05, max: 3, step: 0.01, value: 2, slider: false } },
                curves: [{ f: (a) => top20(a), color: 'violet', width: 3 }, { f: () => 0.8, color: 'coral', dash: true, width: 1.5 }],
                points: [{ x: (p) => p.a, y: (p) => top20(p.a), drag: { x: 'a' }, color: 'teal' }],
                readout: (p) => r`$\alpha = ${p.a.toFixed(2)}$: el 20% superior posee $${(100 * top20(p.a)).toFixed(1)}\%$`,
                goal: (p) => Math.abs(top20(p.a) - 0.8) < 0.005,
                hint: "Un α más pequeño significa una cola más pesada y más desigualdad.",
                solution: { a: 1.16 },
              },
              explain: r`$\alpha \approx 1.16$. Las colas más pesadas ($\alpha$ más pequeñas) se concentran aún más en la parte superior; en $\alpha = 2$, el 20% superior posee "sólo" alrededor del 45%. Las distribuciones de riqueza real tienen $\alpha$ alrededor de 1,5 en muchos países.`,
            },
            {
              type: 'mcq',
              title: "Planificación para desastres",
              prompt: r`Los daños por inundaciones siguen una distribución muy variable. Una aseguradora fija los precios utilizando la pérdida promedio de los últimos 20 años, ninguno de los cuales tuvo una inundación verdaderamente extrema. ¿Cuál es el riesgo?`,
              choices: [
                { t: "El promedio subestima el riesgo real, porque los eventos extremos raros, ausentes en la muestra, dominan las pérdidas a largo plazo.", ok: true },
                { t: "Ninguno: 20 años de datos dan un promedio confiable", why: "Con colas pesadas, los extremos raros acarrean gran parte del total. Un historial corto puede fácilmente pasarlos por alto." },
                { t: "La media sobreestima el riesgo.", why: "Es todo lo contrario: los eventos extremos faltantes hacen que el promedio muestral sea demasiado bajo." },
              ],
              explain: r`En mundos de cola pesada, la historia puede subestimar gravemente el riesgo hasta que llega el acontecimiento "una vez en un siglo". Nassim Nicholas Taleb llamó a estos eventos **cisnes negros**. Los gestores de riesgos utilizan la teoría de valores extremos y pruebas de tensión en lugar de promedios simples.`,
            },
            {
              type: 'numeric',
              title: "Ochenta de ochenta",
              prompt: r`Si la riqueza sigue la regla 80/20 en todas las escalas, el 20% superior posee el 80% de la riqueza, y el 20% superior de **ese** grupo (el 4% superior en general) posee el 80% de su participación. ¿Qué porcentaje de toda la riqueza posee el 4% superior?`,
              unit: '%',
              answer: 64,
              tol: 0.5,
              explain: r`$0.8 \times 0.8 = 0.64$: 64%. Repitiendo la regla, el 0,8% superior posee el 51%. Una desigualdad autosemejante como ésta es un sello distintivo de las leyes de potencia.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Cada vez menos ricos",
              prompt: r`En una distribución de Pareto (ley de potencias) con exponente $\alpha = 1.5$, la fracción de personas que ganan más que $x$ cae como $x^{-1.5}$. Si el umbral se duplica, ¿en qué factor se reduce el número de personas que lo superan? (2 decimales.)`,
              unit: '×',
              answer: 2 ** 1.5,
              tol: 0.01,
              explain: r`$2^{1.5} \approx 2.83$. Por lo tanto, duplicar el umbral de ingresos sólo divide el número de personas por menos de 3: los ingresos muy altos son mucho más comunes de lo que predeciría una curva de campana. Esa es la firma de una cola pesada.`,
            },
          ],
          recap: [
            "En los datos de cola pesada, unos pocos valores extremos dominan los totales.",
            "La media puede ser tremendamente poco representativa; la mediana es más robusta.",
            "Los registros breves pueden subestimar gravemente el riesgo de que se produzcan extremos.",
          ],
        },
      ],
    },
    {
      title: "De dónde provienen las leyes de poder",
      summary: "Promedios rotos y crecimiento desbocado.",
      lessons: [
        {
          id: 'averages',
          title: "Cuando los promedios fallan",
          summary: "Se rompe la ley de los grandes números",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "Los promedios suelen estabilizarse",
              body: r`La ley de los grandes números dice que el promedio de muchas muestras independientes se reduce a la media verdadera. Pero necesita el verdadero medio para **existir**.

Para una distribución de Pareto con índice de cola $\alpha$, la media es $\frac{\alpha}{\alpha - 1}$ (multiplicada por el valor mínimo) cuando $\alpha > 1$. Cuando $\alpha \le 1$, la cola es tan pesada que la media es **infinita**.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Promedios corrientes",
              body: r`La curva muestra el promedio móvil de 3000 muestras aleatorias de una distribución de Pareto (valor mínimo 1). Cambiar el índice de cola.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 3000, ymin: 0, ymax: 20, grid: 500, gridY: 4, height: 270, axes: { xlabel: "número de muestras", ylabel: "promedio móvil" },
                params: { a: { min: 0.8, max: 3, step: 0.1, value: 3, label: "índice de cola α", color: 'violet', format: (v) => v.toFixed(1) } },
                curves: [{ f: (n, p) => runningMean(p.a)[Math.min(2999, Math.max(0, Math.round(n) - 1))], color: 'violet', width: 2.5 }, { f: (n, p) => (p.a > 1 ? p.a / (p.a - 1) : NaN), color: 'coral', dash: true, width: 1.5 }],
                readout: (p) => (p.a > 1 ? r`verdadera media $\frac{\alpha}{\alpha - 1} = ${(p.a / (p.a - 1)).toFixed(2)}$ (discontinua); después de 3000 muestras: $${runningMean(p.a)[2999].toFixed(2)}$` : `α ≤ 1: la media es infinita y el promedio móvil sigue aumentando (ahora ${runningMean(p.a)[2999].toFixed(1)})`),
              },
              after: r`En $\alpha = 3$ el promedio se estabiliza rápidamente. Cerca de $\alpha = 1.2$, se mueve hacia arriba cada vez que llega un valor gigante, y se estabiliza muy lentamente. Por debajo de 1 nunca se estabiliza: cada nuevo récord pesa más que todo lo anterior.`,
            },
            {
              type: 'numeric',
              title: "La verdadera media",
              prompt: r`Las poblaciones de ciudades superiores a 100.000 habitantes son aproximadamente Pareto con $\alpha = 2$. ¿Cuál es la población media de esas ciudades, en miles?`,
              unit: "mil",
              answer: 200,
              wrong: [{ v: 100, why: r`Ese es el mínimo. La media es $\frac{\alpha}{\alpha - 1} = 2$ veces el mínimo.` }],
              explain: r`$\frac{2}{2 - 1} \times 100{,}000 = 200{,}000$, a pesar de que la mayoría de estas ciudades están cerca del mínimo de 100.000. Unas pocas ciudades gigantes elevan el promedio.`,
            },
            {
              type: 'mcq',
              title: "¿Qué resumen?",
              prompt: r`Está informando sobre ventas de libros "típicas", que tienen una gran cola (algunos bestsellers venden millones). ¿Qué deberías reportar?`,
              choices: [
                { t: "La mediana, y quizás la proporción de ventas del 1% superior de libros.", ok: true },
                { t: "La media: utiliza todos los datos.", why: "Con una cola pesada, la media está dominada por un puñado de bestsellers." },
                { t: "el maximo", why: "Eso describe un caso atípico, no el libro típico." },
              ],
              explain: r`La mayoría de los libros venden sólo unos pocos cientos de copias, por lo que la mediana es pequeña, mientras que los más vendidos elevan mucho más la media. Informar ambos, además de cuán concentrado está el total, cuenta la verdadera historia.`,
            },
            {
              type: 'numeric',
              title: "Media versus mediana",
              prompt: r`99 personas tienen cada una 50.000 libras esterlinas y una persona tiene 10.000 millones de libras esterlinas. ¿Cuál es la riqueza media, en millones de libras? (2 decimales.)`,
              unit: "millones de libras esterlinas",
              answer: (99 * 50000 + 1e10) / 100 / 1e6,
              tol: 0.01,
              explain: r`$\frac{99 \times 50{,}000 + 10^{10}}{100} \approx £100.05$ millones, mientras que la mediana es £50.000. En datos de cola pesada, la media no describe a nadie; la mediana describe a la persona típica.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "No significa nada",
              prompt: r`La distribución de Cauchy es una curva en forma de campana con colas muy pesadas y sin medias. Si se calcula un promedio de 1.000 muestras de Cauchy, ¿qué tan extendido está el resultado en comparación con una sola muestra?`,
              choices: [
                { t: "Exactamente como está distribuido: promediar no ayuda en absoluto", ok: true },
                { t: "Aproximadamente √1000 veces más estrecho, como datos normales", why: "Esa regla necesita una varianza finita, de la que carecen los datos de Cauchy." },
                { t: "siempre da cero", why: "El promedio es tan descabellado como una muestra." },
              ],
              explain: r`Sorprendentemente, el promedio de las muestras de Cauchy $n$ tiene **exactamente** la misma distribución de Cauchy que una muestra. La reconfortante contracción $1/\sqrt n$ del teorema del límite central requiere una varianza finita; las colas pesadas lo rompen.`,
            },
          ],
          recap: [
            r`Media de Pareto: $\frac{\alpha}{\alpha - 1}$ multiplicado por el mínimo, infinito para $\alpha \le 1$.`,
            "Con colas pesadas, los promedios móviles se estabilizan lentamente o nunca.",
            "Utiliza medianas y medidas de concentración para datos de cola pesada.",
          ],
        },
        {
          id: 'richer',
          title: "Los ricos se hacen más ricos",
          summary: "Apego preferencial",
          icon: 'up',
          steps: [
            {
              type: 'explain',
              title: "El éxito genera éxito",
              body: r`¿Por qué son tan comunes las leyes de potencia? Un mecanismo famoso: **apego preferencial**. Las cosas que ya son grandes tienden a crecer más rápido: los sitios web populares atraen más enlaces, las grandes ciudades atraen a más inmigrantes, los artículos bien citados son citados más. El sociólogo Robert Merton lo llamó **efecto Matthew**.

Un modelo sencillo es la **urna de Pólya**: empieza con una bola roja y una azul. Saca una bola al azar repetidamente y luego vuelve a colocarla **con otra del mismo color**.`,
            },
            {
              type: 'numeric',
              title: "El primer sorteo",
              prompt: r`Comenzando con 1 rojo y 1 azul, dibujas rojo y agregas otro rojo. ¿Cuál es la probabilidad de que el próximo sorteo sea rojo?`,
              answer: 2 / 3,
              tol: 0.005,
              wrong: [{ v: 0.5, why: "La urna ahora tiene 2 rojas y 1 azul." }],
              explain: r`$\frac23$. La suerte temprana se refuerza: un sorteo hace que el siguiente tenga más probabilidades de seguir el mismo camino.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "¿Dónde se instala?",
              body: r`Cada tirada muestra la fracción de bolas rojas en 500 sorteos. Prueba diferentes carreras.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 500, ymin: 0, ymax: 1, grid: 100, gridY: 0.25, height: 260, axes: { xlabel: "dibuja", ylabel: "fracción roja", yfmt: (v) => `${Math.round(v * 100)}%` },
                params: { run: { min: 1, max: 10, step: 1, value: 1, label: "correr", color: 'coral' } },
                curves: [{ f: (n, p) => polya(p.run)[Math.min(500, Math.max(0, Math.round(n)))], color: 'coral', width: 2.5 }],
                readout: (p) => `ejecutar ${p.run}: se sitúa cerca de **${Math.round(100 * polya(p.run)[500])}%** rojo`,
              },
              after: r`Cada carrera se estabiliza, pero con un valor **diferente**, decidido principalmente por la suerte de los primeros sorteos. Sorprendentemente, es igualmente probable que la fracción final sea entre 0% y 100%. Pequeñas ventajas iniciales se aseguran.`,
            },
            {
              type: 'mcq',
              title: "Redes",
              prompt: r`En 1999, Albert-László Barabási y Réka Albert modelaron la web como páginas nuevas que enlazaban preferentemente con páginas que ya tenían muchos enlaces. ¿Qué distribución de recuentos de enlaces produce esto?`,
              choices: [
                { t: "Una ley de potencia: unos pocos centros con enormes cantidades de enlaces y una larga cola de páginas con pocos", ok: true },
                { t: "Una curva de campana centrada en el promedio.", why: "Sin preferencia, el número de enlaces se agruparía cerca del promedio. Con ello, surgen centros." },
                { t: "Cada página termina con la misma cantidad de enlaces.", why: "El apego preferencial amplifica las diferencias en lugar de igualarlas." },
              ],
              explain: r`Su modelo da una ley potencial con exponente 3 para el número de enlaces. Las redes "sin escala" como ésta son resistentes a fallos aleatorios, pero vulnerables a ataques a sus centros, lo que es importante para Internet, las rutas aéreas y la propagación de enfermedades.`,
            },
            {
              type: 'numeric',
              title: "La urna de Pólya",
              prompt: r`Una urna comienza con una bola roja y una azul. Cada vez que sacas una bola, la devuelves **con otra del mismo color**. Los dos primeros sorteos son rojos. ¿Cuál es la probabilidad de que el tercer sorteo también sea rojo? (Decimal.)`,
              answer: 0.75,
              tol: 0.001,
              wrong: [{ v: 2 / 3, tol: 0.002, why: "Esa fue la oportunidad antes de que se añadiera la segunda bola roja. Cuenta las bolas ahora." }],
              explain: r`Cada extracción roja agregó una bola roja, por lo que la urna ahora contiene 3 rojas y 1 azul: la probabilidad es $\frac34$. Bolas de nieve de la suerte temprana: la fracción de largo plazo del rojo se estabiliza, pero a un valor que depende de los primeros sorteos (¡es uniformemente aleatorio!).`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Ventaja acumulativa",
              prompt: r`Dos músicos igualmente talentosos empiezan con 100 y 110 fans. Cada mes, cada uno gana un 10% más de fans (crecimiento proporcional). Después de 24 meses, ¿cuántos fans más tiene el segundo que el primero? (Número entero más cercano; $1.1^{24} \approx 9.85$.)`,
              unit: 'fans',
              answer: Math.round(10 * 1.1 ** 24),
              tol: 1,
              wrong: [{ v: 10, why: "La brecha crece junto con todo lo demás bajo el crecimiento proporcional." }],
              explain: r`Ambos crecen en un factor de 9,85, por lo que la brecha de 10 fanáticos se convierte en aproximadamente **98**. El crecimiento proporcional convierte diferencias tempranas pequeñas y arbitrarias en grandes brechas absolutas: una gran parte de por qué el éxito puede parecer talento incluso cuando es en parte suerte.`,
            },
          ],
          recap: [
            "Apego preferencial: cuanto más tienes, más rápido creces.",
            "La urna de Pólya se establece en un límite aleatorio decidido por la suerte.",
            "Produce centros de leyes de potencia en las redes y ventajas acumulativas en la sociedad.",
          ],
        },
        {
          id: 'omori',
          title: "Réplicas y la ley de Omori",
          summary: "Una ley de potencia en el tiempo",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              title: "Temblor que lentamente se desvanece",
              body: r`Después de un gran terremoto vienen réplicas: muchas al principio, luego cada vez menos. En 1894, el sismólogo Fusakichi Omori notó que su tasa cae aproximadamente **uno a lo largo del tiempo** desde el shock principal:
$$n(t) = \frac{K}{t + c},$$
donde $t$ está en días, $K$ establece el nivel general y la pequeña constante $c$ (una fracción de día) evita que la tasa explote en $t = 0$. Es una ley potencial en el tiempo, con exponente cercano a $-1$.`,
            },
            {
              type: 'numeric',
              title: "Día diez",
              prompt: r`Ignorando el pequeño $c$, supongamos que hay alrededor de 100 réplicas el día 1. ¿Aproximadamente cuántas hay el día 10?`,
              answer: 10,
              explain: r`La tasa cae como $\frac1t$: diez veces más tarde, diez veces menos, aproximadamente **10**. El día 100, aproximadamente 1.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Partes iguales de una escala logarítmica",
              prompt: r`El número de réplicas entre los días $t_1$ y $t_2$ es $K\ln\frac{t_2 + c}{t_1 + c}$. Con el día $c = 0.1$, encuentre el día $T$ de modo que haya tantas réplicas entre el día 10 y el día $T$ como en los **primeros 10 días**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 3.5, ymin: 0, ymax: 1, grid: false, height: 260, axes: { xlabel: "días después del shock principal (escala logarítmica)", ylabel: "porcentaje de réplicas hasta el momento", xticks: 1, yticks: 0.25, xfmt: (v) => String(10 ** v) },
                params: { T: { min: 1.1, max: 3.4, step: 0.001, value: 2, label: 'T', color: 'coral', format: (v) => `día ${Math.round(10 ** v)}` } },
                curves: [{ f: (x) => Math.log((10 ** x + 0.1) / 0.1) / Math.log((10 ** 3.5 + 0.1) / 0.1), color: 'violet', width: 3, from: 0 }],
                under: ({ plot, p, s }) => { const N = (a, b) => Math.log((b + 0.1) / (a + 0.1)), tot = N(0, 10 ** 3.5), y1 = N(0, 10) / tot, y2 = N(0, 10 ** p.T) / tot; return [s('rect', { x: plot.X(0), y: plot.Y(y1), width: plot.X(1) - plot.X(0), height: plot.Y(0) - plot.Y(y1), class: 'fl-teal-soft', opacity: 0.7 }), s('rect', { x: plot.X(1), y: plot.Y(y2), width: plot.X(p.T) - plot.X(1), height: plot.Y(y1) - plot.Y(y2), class: 'fl-coral-soft', opacity: 0.7 })]; },
                readout: (p) => { const N = (a, b) => Math.log((b + 0.1) / (a + 0.1)), a = N(0, 10), b = N(10, 10 ** p.T); return `primeros 10 días (verde azulado): ${(100 * a).toFixed(0)} unidades · día 10 al día ${Math.round(10 ** p.T)} (coral): **${(100 * b).toFixed(0)}** unidades`; },
                goal: (p) => Math.abs(10 ** p.T - 1020) < 15,
                hint: r`Necesitas $\frac{T + 0.1}{10.1} = \frac{10.1}{0.1}$.`,
                solution: { T: 3.0086 },
              },
              explain: r`$T + 0.1 = \frac{10.1^2}{0.1}$, entonces $T \approx 1{,}020$ días: casi **tres años** para igualar lo sucedido en los primeros diez días. Las secuencias de réplicas de grandes terremotos se prolongan durante décadas; Es posible que aún se estén produciendo algunas réplicas de los terremotos de Nuevo Madrid de 1811-12.`,
            },
            {
              type: 'mcq',
              title: "¿Alguna vez se detiene?",
              prompt: r`Con una tasa de exactamente $\frac{K}{t}$, el número total de réplicas hasta el momento $T$ crece como $K \ln T$. ¿Qué significa eso para el largo plazo?`,
              choices: [
                { t: "El total sigue creciendo sin límite, pero cada vez más lentamente", ok: true },
                { t: "El total se estabiliza en un número fijo", why: r`$\ln T$ no tiene límite superior, aunque crece muy lentamente.` },
                { t: "Las réplicas cesan después de 1.000 días", why: "La tasa sigue cayendo pero nunca llega a cero." },
              ],
              explain: r`Cada factor de 10 en el tiempo suma el mismo número de réplicas: tantas desde el día 100 al 1.000 como desde el día 10 al 100. En la práctica, la secuencia se desvanece en el ritmo de fondo de los terremotos ordinarios.`,
            },
            {
              type: 'numeric',
              title: "Cuéntalos",
              prompt: r`Con $K = 200$ por día y $c$ insignificante, ¿aproximadamente cuántas réplicas ocurren entre el día 1 y el día 100?`,
              answer: 200 * Math.log(100),
              tol: 5,
              explain: r`$200 \ln 100 = 200 \times 4.61 \approx 921$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "La mayor réplica",
              prompt: r`La ley de Båth, otra regla empírica, dice que la réplica más grande suele ser aproximadamente 1,2 unidades de magnitud más pequeña que la réplica principal. ¿Qué magnitud esperaría de la réplica más grande de un terremoto de magnitud 7,0?`,
              answer: 5.8,
              tol: 0.01,
              explain: r`$7.0 - 1.2 = 5.8$. Sigue siendo un terremoto dañino y puede ocurrir días o meses después, razón por la cual los pronósticos de réplicas son importantes después de cualquier gran terremoto.`,
            },
          ],
          recap: [
            r`Ley de Omori: tasa de réplicas $n(t) = K/(t + c)$, una ley de potencia en el tiempo.`,
            "Cada factor de diez en el tiempo produce el mismo número de réplicas.",
            "Ley de Båth: la réplica más grande está aproximadamente 1,2 magnitudes por debajo del shock principal.",
          ],
        },
      ],
    },
  ],
};
