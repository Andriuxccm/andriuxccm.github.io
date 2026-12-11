import { fix } from '../lib/svg.js';

const r = String.raw;
// live readouts keep a fixed number of decimals, so they never change length (DESIGN.md, Live numbers)
const f2 = (v) => fix(v, 2);
const f3 = (v) => fix(v, 3);

// deterministic pseudo-random normal samples (Box–Muller on a simple generator)
function normals(n, seed) {
  let a = seed >>> 0;
  const u = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return (((t ^ (t >>> 14)) >>> 0) + 0.5) / 4294967297;
  };
  const out = [];
  for (let i = 0; i < n; i++) out.push(Math.sqrt(-2 * Math.log(u())) * Math.cos(2 * Math.PI * u()));
  return out;
}
// standard normal CDF (Abramowitz–Stegun approximation of erf)
const erf = (x) => { const t = 1 / (1 + 0.3275911 * Math.abs(x)), y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x >= 0 ? y : -y; };
const Phi = (z) => 0.5 * (1 + erf(z / Math.SQRT2));
const phi = (z) => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
const power = (n, d) => 1 - Phi(1.645 - d * Math.sqrt(n));
// Beta(a, b) density for whole-number a, b
const LF = (() => { const t = [0]; for (let i = 1; i <= 400; i++) t.push(t[i - 1] + Math.log(i)); return t; })();
const betaPdf = (x, a, b) => (x <= 0 || x >= 1 ? 0 : Math.exp((a - 1) * Math.log(x) + (b - 1) * Math.log(1 - x) + LF[a + b - 1] - LF[a - 1] - LF[b - 1]));
const Z = { 80: 1.2816, 90: 1.6449, 95: 1.96, 99: 2.5758 };
const LEVELS = [80, 90, 95, 99];
const SKILL = normals(160, 11), LUCK1 = normals(160, 23), LUCK2 = normals(160, 37);

// 20 A/A tests (no real difference): after each batch of visitors, the running z-score is (sum of n standard normal steps)/√n
let PEEK_RUNS = null;
const peekRuns = () => {
  if (PEEK_RUNS) return PEEK_RUNS;
  let seed = 9;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd());
  const runs = [];
  for (let r = 0; r < 20; r++) { let S = 0; const z = []; for (let n = 1; n <= 100; n++) { S += gauss(); z.push(S / Math.sqrt(n)); } runs.push(z); }
  return (PEEK_RUNS = runs);
};
const peekN = (t) => Math.min(100, Math.max(1, Math.floor(t * 8)));

export default {
  id: 'inference',
  subject: 'math',
  title: "Inferencia estadística",
  level: "Avanzado",
  cover: 'inference',
  tagline: "Valores p, potencia, falsos descubrimientos, intervalos de confianza y actualización bayesiana.",
  description: r`¿Cómo deciden los científicos si un efecto es real o simplemente suerte? Aprenda cómo funcionan las pruebas de hipótesis y los valores p, por qué probar muchas cosas a la vez garantiza falsas alarmas, por qué los resultados extremos tienden a ser seguidos por resultados normales, cómo las empresas ejecutan pruebas A/B, qué promete realmente un intervalo de confianza y cómo los bayesianos actualizan sus creencias a medida que llegan los datos.`,
  prereq: "Distribuciones de probabilidad",
  chapters: [
    {
      title: "Ideas de prueba",
      summary: "¿Es real o es suerte?",
      lessons: [
        {
          id: 'hypothesis',
          title: "Pruebas de hipótesis",
          summary: "¿Será casualidad?",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "Inocente hasta que se demuestre lo contrario",
              body: r`Un amigo afirma que su moneda está sesgada. Le das la vuelta 10 veces y obtienes 9 caras. ¿Es parcial o simplemente suerte?

Una **prueba de hipótesis** comienza asumiendo la explicación aburrida, la **hipótesis nula** $H_0$: "la moneda es justa". Luego pregunte: si $H_0$ fuera cierto, ¿qué tan sorprendente sería este resultado?

El **valor p** es la probabilidad, suponiendo $H_0$, de un resultado **al menos tan extremo** como el observado.`,
            },
            {
              type: 'numeric',
              title: "Calcular un valor p",
              prompt: r`Para una moneda justa, ¿cuál es la probabilidad de obtener **9 o más** caras en 10 lanzamientos? (3 decimales).`,
              hint: r`Cuenta los resultados: exactamente 9 caras pueden ocurrir de 10 maneras, y 10 caras de 1 manera, de $2^{10} = 1024$ resultados igualmente probables.`,
              lhs: r`$p =$`,
              answer: 11 / 1024,
              tol: 0.0006,
              wrong: [{ v: 10 / 1024, tol: 0.0003, why: r`Incluye también 10 cabezas: resultados $\binom{10}{9} + \binom{10}{10} = 11$.` }, { v: 0.9, why: r`Esa es la proporción de cabezas. El valor p es una probabilidad: $\frac{11}{1024}$.` }],
              explain: r`$P(9) + P(10) = \dfrac{\binom{10}{9} + \binom{10}{10}}{2^{10}} = \dfrac{10 + 1}{1024} \approx 0.011$. Una moneda justa haría esto sólo aproximadamente el 1% de las veces, lo que es una evidencia bastante sólida en contra de $H_0$.`,
            },
            {
              type: 'explain',
              title: "Significación estadística",
              body: r`Los científicos suelen elegir un umbral de antemano, normalmente $\alpha = 0.05$. Si $p < \alpha$, el resultado se denomina **estadísticamente significativo** y $H_0$ se rechaza.

Son posibles dos tipos de errores:
- **Falso positivo** (error tipo I): rechazando $H_0$ cuando en realidad es cierto. Con $\alpha = 0.05$, esto sucede el 5% de las veces cuando no hay ningún efecto real.
- **Falso negativo** (error tipo II): falta de un efecto real, a menudo porque la muestra era demasiado pequeña.`,
            },
            {
              type: 'numeric',
              title: "De dos caras",
              prompt: r`El amigo sólo dijo que la moneda estaba "sesgada", no en qué dirección. Entonces, 1 cara o menos habría sido tan sorprendente como 9 o más. ¿Cuál es el valor p **de dos caras** para 9 caras en 10 lanzamientos? (3 decimales).`,
              hint: r`Por simetría, 1 cara o menos es exactamente tan probable como 9 o más. Duplica el valor p unilateral que calculaste dos diapositivas atrás: $\frac{11}{1024} \approx 0.0107$.`,
              lhs: r`$p =$`,
              answer: 22 / 1024,
              tol: 0.0006,
              wrong: [{ v: 11 / 1024, tol: 0.0006, why: "Esa es sólo una cola. Suma los resultados igualmente extremos en la otra dirección: 0 o 1 cara." }],
              explain: r`$\frac{11 + 11}{1024} \approx 0.021$. Una prueba bilateral cuenta los extremos en ambas direcciones, por lo que su valor p es el doble del unilateral aquí. Decide qué prueba estás haciendo **antes** de mirar los datos.`,
            },
            {
              type: 'interactive',
              title: "Potencia",
              body: r`Un nuevo método de enseñanza realmente eleva las puntuaciones en desviaciones estándar $0.3$. La curva azul muestra la estadística de prueba si **no** hubiera efecto; la curva coralina lo muestra con el efecto real. Los resultados más allá de la línea discontinua cuentan como significativos ($\alpha = 0.05$). El área sombreada de coral es el **poder** de la prueba: la posibilidad de detectar el efecto. Elige un tamaño de muestra que proporcione al menos un **80 %** de potencia.`,
              widget: {
                kind: 'graph', xmin: -4, xmax: 8, ymin: 0, ymax: 0.45, grid: false, height: 280, axes: { xlabel: "estadística de prueba", xticks: 2, yticks: 1 },
                params: { n: { min: 5, max: 200, step: 1, value: 25, label: "tamaño de la muestra", color: 'violet' } },
                curves: [{ f: (x) => phi(x), color: 'blue', width: 2.5 }, { f: (x, p) => phi(x - 0.3 * Math.sqrt(p.n)), color: 'coral', width: 2.5 }],
                extra: ({ plot, p, s }) => { const m = 0.3 * Math.sqrt(p.n); let d = `M${plot.X(1.645)} ${plot.Y(0)}`; for (let i = 0; i <= 80; i++) { const x = 1.645 + (6.355 * i) / 80; d += `L${plot.X(x).toFixed(1)} ${plot.Y(phi(x - m)).toFixed(1)}`; } d += `L${plot.X(8)} ${plot.Y(0)}Z`; return [s('path', { d, class: 'fl-coral-soft' }), s('line', { x1: plot.X(1.645), x2: plot.X(1.645), y1: plot.Y(0), y2: plot.Y(0.43), stroke: 'var(--ink)', 'stroke-width': 2, 'stroke-dasharray': '6 5' })]; },
                readout: (p) => `poder con estudiantes ${p.n}: **${(100 * power(p.n, 0.3)).toFixed(0)}%** · posibilidad de perder el efecto: ${(100 - 100 * power(p.n, 0.3)).toFixed(0)}%`,
                goal: (p) => power(p.n, 0.3) >= 0.8,
                hint: "Las muestras más grandes empujan la curva de coral hacia la derecha, alejándola de la curva nula.",
                solution: { n: 70 },
              },
              explain: r`Se necesitan alrededor de **69** estudiantes. Con 25, el estudio pasaría por alto un efecto real en más de la mitad de las veces, y un resultado no significativo significaría muy poco. Los investigadores calculan el poder **antes** de un experimento para elegir un tamaño de muestra; Los estudios con poca potencia son una de las principales causas de que la ciencia no sea confiable.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Qué significa p?",
              prompt: r`Un ensayo de drogas encuentra $p = 0.03$. ¿Qué afirmación es correcta?`,
              choices: [
                { t: "Si el medicamento no tuviera ningún efecto, los resultados al menos tan extremos ocurrirían aproximadamente el 3% de las veces.", ok: true },
                { t: "Hay un 3% de posibilidades de que el medicamento no funcione", why: "Esta es la mala interpretación más común. El valor p no supone ningún efecto y pregunta qué tan sorprendentes son los datos. No es la probabilidad de que la hipótesis sea cierta." },
                { t: "Hay un 97% de posibilidades de que el medicamento funcione", why: "Un valor p no puede indicar la probabilidad de que el fármaco funcione. Eso necesita información previa (teorema de Bayes)." },
                { t: "La droga tiene un gran efecto.", why: "Un efecto pequeño aún puede dar un valor p pequeño con una muestra lo suficientemente grande. p mide sorpresa, no tamaño." },
              ],
              explain: r`El valor p es $P(\text{datos así de extremos} \mid H_0)$, no $P(H_0 \mid \text{datos})$. Confundir los dos es como confundir "la probabilidad de que una moneda justa dé 9 caras" con "la probabilidad de que la moneda sea justa, dadas 9 caras". El segundo necesita saber qué tan comunes son las monedas sesgadas: nuevamente el teorema de Bayes.`,
            },
          ],
          recap: [
            "Supón la hipótesis nula y luego pregunte qué tan sorprendentes son los datos.",
            "Valor p: la probabilidad de resultados al menos tan extremos si H₀ es verdadero.",
            "Una p pequeña es evidencia en contra de H₀, pero no es la probabilidad de que H₀ sea verdadera.",
          ],
        },
        {
          id: 'multiple',
          title: "Comparaciones múltiples",
          summary: "Prueba lo suficiente y algo será \"significativo\"",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "El problema de las gominolas",
              body: r`Los investigadores prueban si las gominolas causan acné. Sin enlace ($p > 0.05$). Así que prueban cada uno de los 20 colores por separado y ¡el verde resulta "significativo"! Supongamos que ningún color tiene ningún efecto real. ¿Qué probabilidad hay de al menos un falso positivo entre las pruebas de $k$ en $\alpha = 0.05$?`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 60, ymin: 0, ymax: 1, grid: 10, gridY: 0.25, height: 300, axes: { xlabel: "número de pruebas", ylabel: "P(al menos un falso positivo)" },
                params: { k: { min: 1, max: 60, step: 1, value: 20, label: "pruebas", color: 'coral', format: (v) => `${v}` } },
                curves: [{ f: (x) => 1 - 0.95 ** x, color: 'coral' }],
                points: [{ x: (p) => p.k, y: (p) => 1 - 0.95 ** p.k, color: 'coral' }],
                readout: (p) => r`$1 - 0.95^{${p.k}} = ${f3(1 - 0.95 ** p.k)}$`,
              },
              after: r`Con 20 pruebas independientes, existe una probabilidad $1 - 0.95^{20} \approx 64\%$ de que se produzca al menos un falso positivo, incluso cuando no sucede nada. Informe sólo el "éxito" y obtendrá un titular engañoso: "¡Gominolas verdes relacionadas con el acné!"`,
            },
            {
              type: 'numeric',
              title: 'Bonferroni',
              prompt: r`Una solución simple, la **corrección de Bonferroni**, divide $\alpha$ por el número de pruebas. Con 20 pruebas y un $\alpha = 0.05$ general, ¿qué umbral debería utilizar cada prueba?`,
              answer: 0.0025,
              tol: 0.00005,
              wrong: [{ v: 0.05, why: "Ese es el umbral no corregido. Dividir por el número de pruebas." }, { v: 1, why: r`Divide 0,05 entre 20, en lugar de multiplicar.` }],
              explain: r`$0.05 / 20 = 0.0025$. Entonces, la probabilidad de **cualquier** falso positivo en las 20 pruebas es como máximo de alrededor del 5%. El precio: los efectos reales pero pequeños se vuelven más difíciles de detectar.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "¿Cuántos hallazgos son ciertos?",
              body: r`Imagina 1000 hipótesis probadas por un campo de la ciencia, cada una en $\alpha = 0.05$. Sólo algunas son ciertas. Cada cuadrado es una hipótesis: **verde azulado** = efecto verdadero encontrado, **coral** = falso positivo, azul pálido = efecto verdadero perdido, gris = no se encontró nada correctamente. Ajustar la proporción de hipótesis verdaderas y el poder de los estudios.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.5, xmax: 40, ymin: -0.5, ymax: 25, grid: false, axes: false, maxWidth: 520,
                params: { pi: { min: 0.01, max: 0.5, step: 0.01, value: 0.1, label: "hipótesis verdaderas", color: 'teal', format: (v) => `${Math.round(v * 100)}%` }, pw: { min: 0.2, max: 0.95, step: 0.05, value: 0.8, label: "potencia", color: 'violet', format: (v) => `${Math.round(v * 100)}%` } },
                extra: ({ plot, p, s }) => { const T = Math.round(1000 * p.pi), TP = Math.round(T * p.pw), FP = Math.round((1000 - T) * 0.05), w = plot.X(0.84) - plot.X(0); const els = []; for (let i = 0; i < 1000; i++) { const cls = i < TP ? 'fl-teal' : i < T ? 'fl-blue-soft' : i < T + FP ? 'fl-coral' : 'fl-card'; els.push(s('rect', { x: plot.X(i % 40), y: plot.Y(24 - Math.floor(i / 40)) - w, width: w, height: w, rx: 2, class: cls, stroke: cls === 'fl-card' ? 'var(--line-2)' : 'none' })); } return els; },
                readout: (p) => { const T = Math.round(1000 * p.pi), TP = Math.round(T * p.pw), FP = Math.round((1000 - T) * 0.05); return `resultados significativos: ${TP + FP} · de estos, **${Math.round((100 * TP) / (TP + FP))}%** son reales`; },
              },
              after: r`Cuando las hipótesis verdaderas son raras, los falsos positivos pueden superar en número a los descubrimientos reales, incluso aunque todas las pruebas se realicen correctamente. Este es el argumento del famoso artículo de John Ioannidis de 2005 "Por qué la mayoría de los hallazgos de investigación publicados son falsos": las bajas probabilidades previas, el bajo poder estadístico y los análisis flexibles juntos hacen que muchos hallazgos "significativos" sean erróneos.`,
            },
            {
              type: 'numeric',
              title: "Contar los descubrimientos",
              prompt: r`De 1.000 hipótesis, 100 son verdaderas. Los estudios tienen un 80% de potencia y utilizan $\alpha = 0.05$. ¿Qué fracción de los resultados significativos son efectos reales? (2 decimales.)`,
              answer: 0.64,
              tol: 0.006,
              wrong: [{ v: 0.95, why: r`Ese es $1 - \alpha$. Recuento: 80 verdaderos positivos y falsos positivos $0.05 \times 900 = 45$.` }, { v: 0.8, why: "Ese es el poder. Algunos resultados significativos también provienen de las 900 hipótesis falsas." }],
              hint: r`Verdaderos aspectos positivos: $0.8 \times 100$. Falsos positivos: $0.05 \times 900$.`,
              explain: r`$80$ verdaderos positivos y $45$ falsos positivos: $\frac{80}{125} = 0.64$. Más de un tercio de los "descubrimientos" son falsos, aunque cada prueba tiene sólo una tasa de falsos positivos del 5%. Es la misma lógica de tasa base que un examen médico para una enfermedad rara.`,
            },
            {
              type: 'numeric',
              title: "Después de la corrección",
              prompt: r`Con el umbral de Bonferroni de $0.0025$ para cada una de las 20 pruebas independientes de efectos que no existen, ¿cuál es la probabilidad de que se produzca al menos un falso positivo? (Porcentaje, 1 decimal).`,
              hint: r`Cada prueba permanece clara con probabilidad $1 - 0.0025 = 0.9975$. Los 20 claros: $0.9975^{20}$. Al menos un falso positivo es 1 menos eso.`,
              unit: '%',
              answer: (1 - Math.pow(0.9975, 20)) * 100,
              tol: 0.05,
              wrong: [{ v: 64.2, tol: 0.5, why: r`Eso sin la corrección, usando $0.95^{20}$. Ahora cada prueba pasa con probabilidad $0.9975$.` }],
              explain: r`$1 - 0.9975^{20} \approx 4.9\%$, poco menos del 5 % que queríamos para toda la familia de pruebas, frente al 64 % sin la corrección.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Torturando los datos",
              prompt: r`Un investigador prueba muchos análisis (diferentes subgrupos, resultados y límites) y publica solo el que tiene $p < 0.05$. ¿Cuál es el problema?`,
              choices: [
                { t: "El valor p informado es engañoso porque se hicieron muchas comparaciones ocultas (\"p-hacking\")", ok: true },
                { t: "Nada: p < 0,05 es significativo", why: "El umbral supone una prueba planificada. Muchos intentos no reportados inflan enormemente la tasa de falsos positivos." },
                { t: "La muestra es demasiado grande.", why: "El problema es la presentación de informes selectivos, no el tamaño de la muestra." },
              ],
              explain: r`Este **p-hacking** ayudó a provocar la "crisis de replicación", donde muchos hallazgos publicados fallaron cuando otros laboratorios los repitieron. Los remedios incluyen **registrar previamente** el plan de análisis antes de recopilar datos, corregir comparaciones múltiples y publicar resultados negativos también.`,
            },
          ],
          recap: [
            r`Con pruebas independientes $k$ en $\alpha = 0.05$: $P(\text{falso positivo}) = 1 - 0.95^k$.`,
            r`Bonferroni: utilice $\alpha / k$ para cada prueba.`,
            "Las comparaciones ocultas (p-hacking) hacen que los hallazgos parezcan más sólidos de lo que son.",
          ],
        },
      ],
    },
    {
      title: "Trampas y herramientas",
      summary: "Regresión a la media y pruebas A/B.",
      lessons: [
        {
          id: 'regression',
          title: "Regresión a la media",
          summary: "Por qué los extremos no duran",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "Habilidad más suerte",
              body: r`160 estudiantes toman dos pruebas. Cada puntuación es **habilidad** (la misma ambas veces) más **suerte** (diferente cada vez). Cada punto es un estudiante. Ajusta en qué medida las puntuaciones dependen de la habilidad y no de la suerte. Los puntos de coral son el 10% superior en la prueba 1.`,
              widget: {
                kind: 'graph', equal: true, xmin: -3.6, xmax: 3.6, ymin: -3.6, ymax: 3.6, grid: 1, axes: { xlabel: "prueba 1", ylabel: "prueba 2" }, maxWidth: 460,
                params: { w: { min: 0.1, max: 0.95, step: 0.05, value: 0.5, label: "compartir habilidades", color: 'blue', format: (v) => `${Math.round(v * 100)}%` } },
                curves: [{ f: (x) => x, color: 'ink', dash: true }, { f: (x, p) => p.w * x, color: 'coral' }],
                extra: ({ plot, p, s }) => {
                  const a = Math.sqrt(p.w), b = Math.sqrt(1 - p.w);
                  const t1 = SKILL.map((k, i) => a * k + b * LUCK1[i]);
                  const cut = t1.slice().sort((x, y) => y - x)[15];
                  return SKILL.map((k, i) => {
                    const x = t1[i], y = a * k + b * LUCK2[i];
                    return s('circle', { cx: plot.X(x), cy: plot.Y(y), r: x >= cut ? 6 : 4, class: x >= cut ? 'fl-coral' : 'fl-blue', opacity: x >= cut ? 0.95 : 0.55 });
                  });
                },
                readout: (p) => {
                  const a = Math.sqrt(p.w), b = Math.sqrt(1 - p.w);
                  const t1 = SKILL.map((k, i) => a * k + b * LUCK1[i]);
                  const idx = t1.map((x, i) => [x, i]).sort((x, y) => y[0] - x[0]).slice(0, 16).map(([, i]) => i);
                  const m1 = idx.reduce((s, i) => s + t1[i], 0) / 16, m2 = idx.reduce((s, i) => s + a * SKILL[i] + b * LUCK2[i], 0) / 16;
                  return r`10% superior en la prueba 1: promedio $${f2(m1)}$ → en la prueba 2: promedio $${f2(m2)}$ (puntuaciones en unidades estándar)`;
                },
              },
              after: r`Los puntajes más altos en la prueba 1 todavía obtienen buenos resultados en la prueba 2, pero **menos** extremadamente: su promedio vuelve a caer hacia el medio. Eran en parte hábiles y en parte **afortunados**, y la suerte no se repite. Cuanto menos dependa el resultado de la habilidad, más fuerte será esta **regresión a la media**. La línea de coral, con pendiente menor que 1, muestra la tendencia.`,
            },
            {
              type: 'mcq',
              title: "El maleficio de la portada",
              prompt: r`Los atletas que aparecen en la portada de una revista deportiva famosa suelen tener peores resultados después. Los fanáticos hablan de una "maldición". ¿Cuál es la explicación probable?`,
              choices: [
                { t: "Llegaron a la portada tras una racha excepcional, que en parte fue suerte; la próxima temporada regresa a su nivel habitual", ok: true },
                { t: "La fama los vuelve perezosos", why: "Es posible en casos individuales, pero se espera que el patrón se mantenga incluso sin ningún cambio en los atletas." },
                { t: "La revista elige malos deportistas.", why: "Selecciona a los atletas en su mejor momento, y ese es exactamente el punto." },
              ],
              explain: r`Ser elegido para la portada selecciona a personas en un momento **inusualmente** bueno. Incluso sin ninguna maldición, sus próximos resultados tenderán a estar más cerca del promedio. La regresión a los tontos malos en todas partes: tratamientos que "funcionan" en pacientes que llegaron en su peor momento, o castigos que parecen "funcionar" después de un desempeño inusualmente malo.`,
            },
            {
              type: 'numeric',
              title: "¿Qué tan atrás?",
              prompt: r`Cuando dos pruebas se miden en unidades estándar, la mejor predicción para la prueba 2 es $r$ multiplicada por la puntuación de la prueba 1, donde $r$ es la correlación entre ellas. Si es $r = 0.5$, ¿qué puntuación de la prueba 2 predice para un estudiante que obtuvo una puntuación de desviaciones estándar de $2$ superior al promedio en la prueba 1?`,
              answer: 1,
              tol: 0.01,
              wrong: [{ v: 2, why: "Eso ignora la suerte en la prueba 1. Multiplica por r = 0,5." }, { v: 0, why: "El alumno es parcialmente hábil, por lo que deberá mantenerse por encima de la media: 0,5×2." }],
              explain: r`Desviación estándar $0.5 \times 2 = 1$ por encima del promedio: a mitad de camino de regreso a la media. Esa es la pendiente de la línea de coral en el diagrama de dispersión. Con $r = 1$ (sin suerte) no hay regresión; con $r = 0$ (pura suerte) la mejor suposición es el promedio.`,
            },
            {
              type: 'mcq',
              title: "El rompecabezas de Galton",
              prompt: r`Francis Galton descubrió en 1886 que los padres muy altos tienden a tener hijos altos, pero menos altos. ¿Eso significa que, a lo largo de generaciones, todos acabaremos teniendo la misma altura?`,
              choices: [
                { t: "No: algunos hijos de padres promedio son inusualmente altos, por lo que la distribución general sigue siendo la misma", ok: true },
                { t: "Sí: las alturas convergen al promedio.", why: "Si fuera así, la extensión de las alturas se reduciría con cada generación, y no es así." },
                { t: "Sí, a menos que los padres se casen con personas de estatura similar.", why: "La regresión ocurre incluso entonces. Es un efecto estadístico, no una fuerza biológica." },
              ],
              explain: r`La regresión funciona en **ambas direcciones**: los niños extremos también tienden a tener padres menos extremos. Los extremos siguen siendo producidos por nuevas combinaciones de genes y suerte, por lo que la distribución se mantiene estable. La regresión a la media describe la **correlación imperfecta** entre dos mediciones, no una fuerza que empuja a todos hacia el medio.`,
            },
            {
              type: 'numeric',
              title: "Sobre todo suerte",
              prompt: r`Las puntuaciones de un golfista de una ronda a la siguiente se correlacionan sólo débilmente con $r = 0.3$. Después de una ronda con 3 desviaciones estándar mejores que su promedio, ¿cuántas desviaciones estándar predices mejor para la siguiente ronda?`,
              answer: 0.9,
              tol: 0.01,
              wrong: [{ v: 3, why: r`Eso supone que la gran ronda fue todo habilidad. Con $r = 0.3$, la mayor parte fue suerte.` }],
              explain: r`$0.3 \times 3 = 0.9$: la mayor parte del camino de regreso al promedio. Cuanto más débil es la correlación, más destacable es la suerte y más difícilmente retrocede. Un golfista que dispara una ronda récord debería esperar una próxima ronda buena, pero normal.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Alabanza y culpa",
              prompt: r`Un instructor de vuelo observa que después de elogiar el excelente aterrizaje de un alumno, el siguiente suele ser peor, mientras que después de criticar un mal aterrizaje, el siguiente suele mejorar. ¿Qué deberían concluir?`,
              choices: [
                { t: "Probablemente nada de elogios o críticas: a los aterrizajes extremos, naturalmente, les siguen otros más normales.", ok: true },
                { t: "La crítica funciona mejor que el elogio", why: "Esa conclusión ignora la regresión a la media: el patrón aparecería incluso si la retroalimentación no tuviera ningún efecto." },
                { t: "Los elogios hacen que los alumnos se sientan demasiado confiados", why: "Quizás, pero esta evidencia no puede demostrarlo. La regresión a la media por sí sola predice el mismo patrón." },
              ],
              explain: r`Daniel Kahneman describió exactamente esta historia a partir de su trabajo con instructores de vuelo. Los aterrizajes inusualmente buenos y malos implican mucha suerte, por lo que el siguiente aterrizaje tiende a ser más común **independientemente** de la retroalimentación. Para saber si la retroalimentación ayuda, necesita una comparación controlada.`,
            },
          ],
          recap: [
            "Cuando los resultados combinan habilidad y suerte, los resultados extremos tienden a ser seguidos por otros menos extremos.",
            "Esta regresión a la media crea “maldiciones” y curas ilusorias.",
            "Se necesitan comparaciones controladas para distinguir los efectos reales de la regresión.",
          ],
        },
        {
          id: 'ab-testing',
          title: "Pruebas A/B",
          summary: "Experimentos a escala",
          icon: 'check',
          steps: [
            {
              type: 'explain',
              title: "Experimentos aleatorios",
              body: r`Un sitio web quiere saber si un botón verde "Comprar" vende más que uno azul. En una **prueba A/B**, a cada visitante se le muestra aleatoriamente la versión A o B. La aleatorización equilibra todo lo demás (edad, dispositivo, estado de ánimo) entre los grupos, en promedio, por lo que cualquier diferencia clara debe provenir del botón.

Pero el ritmo de ventas de cada grupo es en sí mismo ruidoso. Para una tasa $p$ medida en visitantes $n$, el error aleatorio típico, llamado **error estándar**, es
$$SE = \sqrt{\frac{p(1 - p)}{n}}$$`,
            },
            {
              type: 'numeric',
              title: "¿Qué tan preciso?",
              prompt: r`La versión A se muestra a 900 visitantes y el 10% de ellos compra. ¿Cuál es el error estándar de esa estimación del 10%? (Délo como decimal.)`,
              hint: r`El error estándar de una proporción es $\sqrt{\frac{p(1 - p)}{n}} = \sqrt{\frac{0.1 \times 0.9}{900}}$.`,
              lhs: r`$SE =$`,
              answer: 0.01,
              tol: 0.0003,
              wrong: [{ v: 0.0001, tol: 0.00002, why: r`Saca la raíz cuadrada: $\sqrt{0.09/900} = \sqrt{0.0001}$.` }, { v: 0.1, why: r`Ese es el propio $p$. $SE = \sqrt{\frac{0.1 \times 0.9}{900}}$.` }],
              explain: r`$SE = \sqrt{\dfrac{0.1 \times 0.9}{900}} = \sqrt{0.0001} = 0.01$, o 1 punto porcentual. Entonces, un resultado de "10%" es en realidad "aproximadamente $10\% \pm 2\%$" (dos errores estándar).`,
            },
            {
              type: 'mcq',
              title: "¿B es mejor?",
              prompt: r`Con 900 visitantes cada uno, A vende al 10,0% y B al 11,0%. Cada uno tiene un error estándar de aproximadamente 1 punto porcentual. ¿Debería la empresa concluir que B es mejor?`,
              choices: [
                { t: "Todavía no: una diferencia de 1 punto está dentro de lo que podría producir un ruido aleatorio", ok: true },
                { t: "Sí: el 11% es superior al 10%", why: "Con tanto ruido, una diferencia de 1 punto fácilmente podría ser suerte. El error estándar de la diferencia es de aproximadamente 1,4 puntos." },
                { t: "Sí, B es un 10% mejor", why: "B parece un 10% mejor en términos relativos, pero el ruido de medición es demasiado grande para estar seguro." },
              ],
              explain: r`La diferencia entre dos estimaciones independientes tiene un error estándar de aproximadamente $\sqrt{1^2 + 1^2} \approx 1.4$ puntos, por lo que una diferencia de 1 punto es menor que un error estándar, algo totalmente plausible por casualidad. Para detectar una mejora de 1 punto de manera confiable, necesitaría aproximadamente diez veces más visitantes. Las grandes empresas tecnológicas realizan miles de pruebas de este tipo, con muestras muy grandes, precisamente porque los efectos reales suelen ser pequeños.`,
            },
            {
              type: 'interactive',
              title: "¿Cuántos visitantes?",
              body: r`Supongamos que B realmente vende al 11% y A al 10%. Las curvas muestran las tasas medidas probables para cada versión. Aumente el número de visitantes por versión hasta que la **diferencia** medida sea al menos **2 errores estándar** desde cero, de modo que una mejora real de 1 punto normalmente resulte significativa.`,
              widget: {
                kind: 'graph', xmin: 0.06, xmax: 0.15, ymin: 0, ymax: 1.1, grid: false, height: 260, axes: { xlabel: "tasa de ventas medida", xticks: 0.01, yticks: 2, xfmt: (v) => `${Math.round(v * 100)}%` },
                params: { e: { min: 2.5, max: 4.5, step: 0.05, value: 2.95, label: "visitantes cada uno", color: 'violet', format: (v) => `${Math.round(10 ** v).toLocaleString('es-ES')}` } },
                curves: [
                  { f: (x, p) => Math.exp(-(((x - 0.1) / Math.sqrt(0.09 / 10 ** p.e)) ** 2) / 2), color: 'blue', width: 3, n: 400 },
                  { f: (x, p) => Math.exp(-(((x - 0.11) / Math.sqrt(0.0979 / 10 ** p.e)) ** 2) / 2), color: 'coral', width: 3, n: 400 },
                ],
                readout: (p) => { const n = Math.round(10 ** p.e), se = Math.sqrt((0.09 + 0.0979) / n); return `Visitantes ${n.toLocaleString('es-ES')} cada uno: SE de la diferencia **${(100 * se).toFixed(2)}** puntos · una diferencia de 1 punto es **${(0.01 / se).toFixed(1)}** SE`; },
                goal: (p) => 0.01 / Math.sqrt((0.09 + 0.0979) / Math.round(10 ** p.e)) >= 2,
                hint: "El error estándar se reduce como 1/√n. Lo necesita aproximadamente 3 veces menos que para 900 visitantes.",
                solution: { e: 3.9 },
              },
              explain: r`Se necesitan aproximadamente **7500 visitantes por versión**, aproximadamente ocho veces más que antes. Una diferencia de 1 punto necesita un error estándar de aproximadamente 0,5 puntos y, desde $SE \propto 1/\sqrt n$, reducirla 2,8 veces cuesta $2.8^2 \approx 8$ veces los datos.`,
            },
            {
              type: 'numeric',
              title: "Una regla general",
              prompt: r`Una regla general para una prueba A/B con un 80 % de potencia y un 5 % de significancia: cada grupo necesita alrededor de $\frac{16\,p(1 - p)}{\delta^2}$ visitantes, donde $p$ es la tasa de referencia y $\delta$ la diferencia a detectar. Para $p = 0.1$ y $\delta = 0.01$, ¿cuántos por grupo?`,
              answer: 14400,
              explain: r`$\frac{16 \times 0.09}{0.0001} = 14{,}400$ por grupo. Detectar pequeñas mejoras requiere mucho tráfico; Reducir a la mitad el $\delta$ requeriría cuatro veces más.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Sin mirar",
              prompt: r`Un analista verifica la prueba A/B cada hora y la detiene tan pronto como $p < 0.05$. Si los dos botones son realmente idénticos, ¿qué pasa?`,
              choices: [
                { t: "La probabilidad de un falso positivo supera con creces el 5%, porque cada vistazo es otra oportunidad de dejarse engañar", ok: true },
                { t: "Nada: cada cheque utiliza el umbral correcto del 5%", why: "Cada mirada es una prueba separada. Detenerse en la primera “victoria” implica múltiples comparaciones disfrazadas." },
                { t: "Hace que los falsos positivos sean menos probables, porque se verifican más datos.", why: "Detenerse temprano ante una fluctuación afortunada las hace más probables." },
              ],
              explain: r`El valor p en ejecución deambula como un paseo aleatorio, y si se analizan suficientes veces, cae por debajo de 0,05 sorprendentemente a menudo: con cientos de miradas, la tasa de falsos positivos puede superar el 30%. Los remedios son fijar el tamaño de la muestra de antemano o utilizar métodos "secuenciales" diseñados para un seguimiento continuo.`,
            },
            { /*anim:inference*/
              type: 'explain',
              kicker: "Explora",
              title: "Echando un vistazo a veinte pruebas",
              body: r`Veinte pruebas A/A: ambas "versiones" son idénticas, por lo que no hay nada que encontrar. Después de cada lote de visitantes, el analista comprueba la estadística de prueba $z$. Dentro de la banda gris ($|z| < 1.96$) el resultado no es significativo. Una prueba se vuelve {coral:coral} la primera vez que sale de la banda, que es cuando un analista se detiene y declara un ganador.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 100, ymin: -3.6, ymax: 3.6, grid: false, height: 320, axes: { xticks: 20, yticks: 1, yAt: -3.6, xlabel: "cheques", ylabel: 'z' }, clipExtra: true,
                animate: { param: 't', speed: 1, max: 15, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const runs = peekRuns(), n = peekN(p.t), els = [];
                  els.push(s('rect', { x: plot.X(0), y: plot.Y(1.96), width: plot.X(100) - plot.X(0), height: plot.Y(-1.96) - plot.Y(1.96), class: 'fl-muted', opacity: 0.18 }));
                  for (const z of runs) {
                    const hit = z.slice(0, n).findIndex((v) => Math.abs(v) > 1.96);
                    els.push(s('path', { d: z.slice(0, n).map((v, i) => `${i ? 'L' : 'M'}${plot.X(i + 1).toFixed(1)} ${plot.Y(v).toFixed(1)}`).join(''), fill: 'none', stroke: hit >= 0 ? 'var(--coral)' : 'var(--blue)', 'stroke-width': hit >= 0 ? 2 : 1.6, opacity: hit >= 0 ? 0.9 : 0.55 }));
                    if (hit >= 0) els.push(s('circle', { cx: plot.X(hit + 1), cy: plot.Y(z[hit]), r: 4.5, class: 'fl-coral' }));
                  }
                  return els;
                },
                readout: (p) => { const runs = peekRuns(), n = peekN(p.t), k = runs.filter((z) => z.slice(0, n).some((v) => Math.abs(v) > 1.96)).length, last = runs.filter((z) => Math.abs(z[n - 1]) > 1.96).length; return `después de las comprobaciones ${n}: ${k} de 20 pruebas *en algún momento* parecían significativas · solo en esta comprobación: ${last} de 20`; },
              },
              after: r`En cualquier momento planificado, aproximadamente 1 prueba de cada 20 cruza la línea, como promete una tasa de falsos positivos del 5%. Pero el $z$ de cada prueba deambula como un paseo aleatorio, y con cien miradas, muchas de ellas se salen de la banda al menos una vez. Deténgase en el primer cruce y "encontrará" un ganador con mucha más frecuencia que el 5% de las veces. Las soluciones: decidir el tamaño de la muestra de antemano o utilizar métodos diseñados para miradas repetidas.`,
            },
          ],
          recap: [
            "La asignación aleatoria hace que los grupos sean comparables, por lo que las diferencias pueden atribuirse al cambio.",
            r`Error estándar de una tasa: $\sqrt{p(1-p)/n}$. Se encoge como $1/\sqrt n$.`,
            "Los efectos pequeños necesitan muestras grandes para diferenciarlos del ruido.",
          ],
        },
      ],
    },
    {
      title: "Estimando",
      summary: "Intervalos de confianza y actualización bayesiana.",
      lessons: [
        {
          id: 'confidence',
          title: "Intervalos de confianza",
          summary: "Lo que realmente significa \"95% de confianza\"",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Un rango, no un número",
              body: r`Una sola estimación, como "la media es 48,7", oculta lo incierta que es. En su lugar, un **intervalo de confianza** proporciona un rango. Si una muestra de tamaño $n$ tiene una media $\bar x$ y los valores individuales tienen una desviación estándar $\sigma$, entonces el intervalo de confianza del 95% para la media verdadera es
$$\bar x \pm 1.96\,\frac{\sigma}{\sqrt n}$$
El 1,96 proviene de la distribución normal: el 95% del área se encuentra dentro de 1,96 desviaciones estándar del centro.`,
            },
            {
              type: 'interactive',
              title: "Cuarenta intervalos",
              body: r`La media verdadera es 50 (línea discontinua), con $\sigma = 10$. Cada barra es el intervalo de confianza de una muestra aleatoria diferente. Las barras de coral **pierden** el verdadero significado. Explore el tamaño de la muestra y el nivel de confianza, luego establezca el nivel de modo que espere que solo se pierdan **2** de los 40 intervalos.`,
              widget: {
                kind: 'graph', xmin: 30, xmax: 70, ymin: -1, ymax: 41, grid: false, height: 380, axes: { xlabel: "valor", xticks: 5, yticks: 100 },
                params: {
                  n: { min: 4, max: 100, step: 1, value: 25, label: "tamaño de la muestra", color: 'blue' },
                  L: { min: 0, max: 3, step: 1, value: 0, label: "confianza", color: 'violet', format: (v) => `${LEVELS[v]}%` },
                  seed: { min: 1, max: 30, step: 1, value: 1, label: "nuevas muestras", color: 'teal', format: (v) => `#${v}` },
                },
                extra: ({ plot, p, s }) => { const se = 10 / Math.sqrt(p.n), z = Z[LEVELS[p.L]], m = normals(40, p.seed * 31 + 7); const els = [s('line', { x1: plot.X(50), x2: plot.X(50), y1: plot.Y(-0.5), y2: plot.Y(40.5), stroke: 'var(--ink)', 'stroke-width': 2, 'stroke-dasharray': '6 5' })]; m.forEach((g, i) => { const c = 50 + g * se, miss = Math.abs(c - 50) > z * se; els.push(s('line', { x1: plot.X(Math.max(30, c - z * se)), x2: plot.X(Math.min(70, c + z * se)), y1: plot.Y(i + 0.5), y2: plot.Y(i + 0.5), stroke: miss ? 'var(--coral)' : 'var(--blue)', 'stroke-width': 4, 'stroke-linecap': 'round' }), s('circle', { cx: plot.X(c), cy: plot.Y(i + 0.5), r: 3.5, class: 'fl-ink' })); }); return els; },
                readout: (p) => { const z = Z[LEVELS[p.L]], miss = normals(40, p.seed * 31 + 7).filter((g) => Math.abs(g) > z).length; return `${40 - miss} de 40 intervalos contiene la media verdadera · ${miss} falta · ancho ±${(z * 10 / Math.sqrt(p.n)).toFixed(1)}`; },
                goal: (p) => LEVELS[p.L] === 95,
                hint: "A 2 de 40 les falta el 5%.",
                solution: { L: 2 },
              },
              explain: r`Un intervalo del 95 % falla el 5 % de las veces: 2 de 40 en promedio (cualquier lote en particular puede mostrar 0 o 4). El aumento de la confianza amplía cada intervalo; aumentar $n$ los reduce. El tamaño de la muestra cambia el ancho, pero no la fracción que falta.`,
            },
            {
              type: 'mcq',
              title: "¿Qué significa 95%?",
              prompt: r`Un estudio informa un intervalo de confianza del 95% de 46 a 54 para un promedio. ¿Qué afirmación es correcta?`,
              choices: [
                { t: "El 95% de los intervalos elaborados de esta manera, a partir de muestras repetidas, contendrían el promedio real.", ok: true },
                { t: "Hay un 95% de posibilidades de que el verdadero promedio esté entre 46 y 54", why: "Sutil pero importante: el verdadero promedio es fijo y este intervalo lo contiene o no. El 95% describe el método." },
                { t: "El 95% de los valores individuales se encuentran entre 46 y 54.", why: "El intervalo es aproximadamente el **promedio**, que es mucho menos variable que los valores individuales." },
              ],
              explain: r`La confianza está en el **procedimiento**: como un lanzamiento de aro que aterriza alrededor de la clavija el 95% de las veces. Cualquier lanzamiento único suena o no. (Un **intervalo creíble** bayesiano, que se publicará en la próxima lección, permite la lectura del "95% de probabilidad", al precio de elegir una anterior).`,
            },
            {
              type: 'numeric',
              title: "Construir uno",
              prompt: r`Una muestra de 100 bombillas dura una media de 1.200 horas, siendo $\sigma = 150$ horas. ¿Cuál es el extremo **superior** del intervalo de confianza del 95 % para la vida útil promedio real?`,
              unit: "horas",
              answer: 1200 + 1.96 * 15,
              tol: 0.5,
              wrong: [{ v: 1200 + 1.96 * 150, tol: 1, why: r`Utiliza el error estándar $\sigma/\sqrt n = 150/10 = 15$, no el propio $\sigma$.` }, { v: 1215, tol: 0.5, why: r`Ese es un error estándar. Un intervalo del 95% sale 1,96 de ellos.` }],
              hint: r`$1200 + 1.96 \times \frac{150}{\sqrt{100}}$.`,
              explain: r`El error estándar es $\frac{150}{\sqrt{100}} = 15$ horas, por lo que el intervalo es $1200 \pm 29.4$: de aproximadamente 1171 a **1229** horas. Las bombillas individuales varían en cientos de horas, pero el promedio de 100 se reduce a aproximadamente 30.`,
            },
            {
              type: 'numeric',
              title: "Más confianza, más amplitud",
              prompt: r`Un intervalo del 95% utiliza errores estándar $\pm 1.96$; un intervalo del 99% utiliza $\pm 2.58$. ¿Cuántas veces más ancho es el intervalo del 99%? (2 decimales.)`,
              answer: 2.58 / 1.96,
              tol: 0.01,
              explain: r`$\frac{2.58}{1.96} \approx 1.32$: un tercio más ancho. Más confianza cuesta precisión, a menos que se recopilen más datos.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "La mitad del ancho",
              prompt: r`La empresa de bombillas quiere un intervalo la mitad de amplio (±15 horas en lugar de ±29,4). ¿Cuántas bombillas debe probar?`,
              hint: r`El ancho se reduce como $\frac{1}{\sqrt n}$. La mitad de ancho necesita $\sqrt n$ dos veces más grande, por lo que $n$ cuatro veces más grande.`,
              unit: "bombillas",
              answer: 400,
              wrong: [{ v: 200, why: r`El ancho se reduce como $1/\sqrt n$, por lo que reducirlo a la mitad necesita $2^2 = 4$ veces la muestra.` }, { v: 50, why: "Una muestra más pequeña da un intervalo **más amplio**." }],
              explain: r`Ancho $\propto 1/\sqrt n$, por lo que, para reducirlo a la mitad, se necesitan **4 veces** más: 400 bombillas. Cada dígito extra de precisión cuesta 100 veces los datos, razón por la cual las encuestas grandes sólo son un poco más precisas que las grandes.`,
            },
          ],
          recap: [
            r`Intervalo de confianza del 95% para una media: $\bar x \pm 1.96\,\sigma/\sqrt n$.`,
            "“95%” describe el método: el 95% de esos intervalos contienen la verdad.",
            "Reducir a la mitad el ancho requiere cuatro veces la muestra.",
          ],
        },
        {
          id: 'bayesian',
          title: "Actualización bayesiana",
          summary: "Aprender el sesgo de una moneda a partir de los datos",
          icon: 'bulb',
          steps: [
            {
              type: 'explain',
              title: "Creencias como distribuciones",
              body: r`Un bayesiano trata una cantidad desconocida, como la probabilidad de que una moneda salga cara $\theta$, como incierta y describe esa incertidumbre con una distribución de probabilidad. Comience con un **anterior** (lo que cree antes de los datos), luego use el teorema de Bayes para obtener el **posterior**:
$$\text{a posteriori} \propto \text{verosimilitud} \times \text{a priori}$$
Para una moneda con $h$ cara y $t$ cruz, la probabilidad es $\theta^h (1 - \theta)^t$. A partir de un plano anterior (todos los $\theta$ igualmente plausibles), el posterior es proporcional al propio $\theta^h (1 - \theta)^t$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Mira cómo se agudiza la creencia",
              body: r`Añade cara y cruz y observa la parte posterior. La **fuerza previa** agrega lanzamientos imaginarios (mitad cara, mitad cruz) para alguien que comienza confiado en que la moneda es más o menos justa. La banda sombreada tiene el 95% de creencia en el medio.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 10, grid: false, height: 300, axes: { xlabel: "θ, la probabilidad de que salga cara", xticks: 0.25, yticks: 20 },
                params: {
                  h: { min: 0, max: 60, step: 1, value: 7, label: "cabezas", color: 'coral' },
                  t: { min: 0, max: 60, step: 1, value: 3, label: "colas", color: 'blue' },
                  s: { min: 1, max: 30, step: 1, value: 1, label: "fuerza previa", color: 'violet', format: (v) => (v === 1 ? "plano" : `${2 * (v - 1)} giros imaginarios`) },
                },
                curves: [{ f: (x, p) => betaPdf(x, p.s, p.s), color: 'muted', dash: true, n: 300 }, { f: (x, p) => Math.min(10.5, betaPdf(x, p.h + p.s, p.t + p.s)), color: 'violet', width: 3, n: 400 }],
                extra: ({ plot, p, s }) => { const a = p.h + p.s, b = p.t + p.s, N = 400, cdf = [0]; for (let i = 1; i <= N; i++) cdf.push(cdf[i - 1] + betaPdf((i - 0.5) / N, a, b) / N); const tot = cdf[N]; const lo = cdf.findIndex((c) => c / tot >= 0.025) / N, hi = cdf.findIndex((c) => c / tot >= 0.975) / N; let d = `M${plot.X(lo)} ${plot.Y(0)}`; for (let i = 0; i <= 80; i++) { const x = lo + ((hi - lo) * i) / 80; d += `L${plot.X(x).toFixed(1)} ${plot.Y(Math.min(10, betaPdf(x, a, b))).toFixed(1)}`; } d += `L${plot.X(hi)} ${plot.Y(0)}Z`; return [s('path', { d, class: 'fl-violet-soft' })]; },
                readout: (p) => { const a = p.h + p.s, b = p.t + p.s, N = 400, cdf = [0]; for (let i = 1; i <= N; i++) cdf.push(cdf[i - 1] + betaPdf((i - 0.5) / N, a, b) / N); const tot = cdf[N], lo = cdf.findIndex((c) => c / tot >= 0.025) / N, hi = cdf.findIndex((c) => c / tot >= 0.975) / N; return `mejor estimación (media posterior) **${(a / (a + b)).toFixed(3)}** · Intervalo de credibilidad del 95 % de ${lo.toFixed(2)} a ${hi.toFixed(2)}`; },
              },
              after: r`Con un anterior plano, 7 caras y 3 colas dan una joroba ancha centrada cerca de 0,67. Añade más datos y se estrecha como $1/\sqrt n$. Un previo sólido mantiene la curva cerca de 0,5 al principio, pero suficientes datos abruman cualquier previo razonable.`,
            },
            {
              type: 'numeric',
              title: "Regla de sucesión",
              prompt: r`Con un previo plano, después de que $h$ salga cara en $n$, la probabilidad de que el **siguiente** lanzamiento sea cara es $\dfrac{h + 1}{n + 2}$. Una moneda de la que no sabes nada sale cara 10 de cada 10 veces. ¿Cuál es la probabilidad de que en el siguiente lanzamiento salga cara? (3 decimales).`,
              answer: 11 / 12,
              tol: 0.0015,
              wrong: [{ v: 1, why: "Diez caras hacen que las cruces sean improbables, pero no imposibles." }, { v: 0.5, why: "Eso ignora los datos. Utilice (h + 1)/(n + 2)." }],
              explain: r`$\frac{11}{12} \approx 0.917$. Esta es la **regla de sucesión** de Laplace (1814). Se comporta como si hubieras visto una cabeza y una cola extra antes de comenzar, por lo que nunca declara nada seguro a partir de datos finitos.`,
            },
            {
              type: 'mcq',
              title: "¿Saldrá el sol?",
              prompt: r`Laplace aplicó su regla a la salida del sol: dado que el sol ha salido todos los días durante 5.000 años, ¿cuál es la probabilidad de que salga mañana? Los críticos dijeron que la respuesta era una tontería. ¿Por qué?`,
              choices: [
                { t: "Sabemos mucho más sobre el sol que un recuento de amaneceres: un prior plano ignora la física", ok: true },
                { t: "La fórmula da exactamente 1", why: r`Da $\frac{n+1}{n+2}$, extremadamente cercano a 1 pero no igual.` },
                { t: "El razonamiento bayesiano no se puede utilizar para eventos físicos", why: "Puede. La objeción es a la elección del prior, no al teorema de Bayes." },
              ],
              explain: r`La regla supone un desconocimiento total ante los datos. Para el sol tenemos la astronomía, lo que hace que el amanecer de mañana sea mucho más seguro de lo que sugiere cualquier recuento del amanecer. Elegir un a priori que refleje un conocimiento real es a la vez la fuerza y ​​la controversia de la estadística bayesiana. (El propio Laplace señaló este punto).`,
            },
            {
              type: 'numeric',
              title: "Aún no hay éxitos",
              prompt: r`A partir de un previo uniforme, observas 0 éxitos en 10 intentos. Según la regla de sucesión de Laplace, la media posterior es $\frac{s + 1}{n + 2}$. ¿Qué es? (3 decimales).`,
              answer: 1 / 12,
              tol: 0.001,
              explain: r`$\frac{0 + 1}{10 + 2} = \frac{1}{12} \approx 0.083$. A diferencia de la estimación bruta $\frac{0}{10} = 0$, la respuesta bayesiana admite que el éxito aún es posible, pero improbable.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un escéptico confiado",
              prompt: r`El prior de un escéptico vale 50 caras imaginarias y 50 cruces imaginarias. Entonces la moneda da 70 caras y 30 cruces. Su media posterior es $\dfrac{50 + 70}{100 + 100}$. ¿Qué es?`,
              answer: 0.6,
              tol: 0.001,
              wrong: [{ v: 0.7, why: "Esos son solo los datos. La anterior opinión de los escépticos acerca la estimación a 0,5." }, { v: 0.5, why: "Los datos mueven la estimación. Calcula 120/200." }],
              explain: r`$\frac{120}{200} = 0.6$: a medio camino entre el 0,5 del anterior y el 0,7 del dato, porque el anterior y los datos tienen el mismo peso (100 volteos cada uno). Después de 10.000 lanzamientos reales al 70% de cara, la media posterior sería $\frac{7050}{10100} \approx 0.698$: los datos ganan.`,
            },
          ],
          recap: [
            "Posterior ∝ probabilidad × anterior.",
            r`Plano anterior: después de que $h$ se dirige a $n$ gira, $P(\text{siguiente cara}) = \frac{h+1}{n+2}$.`,
            "Los antecedentes actúan como datos imaginarios; suficientes datos reales los abruman.",
          ],
        },
        {
          id: 'bootstrap',
          title: "Remuestreo bootstrap",
          summary: "Remuestreo de sus propios datos",
          icon: 'reset',
          steps: [
            {
              type: 'explain',
              title: "Levantándose",
              body: r`Tienes una muestra, digamos los tiempos de viaje de 12 personas, y calculas su media. ¿Cuánto cambiaría eso si pudiera repetir la encuesta? Normalmente no puedes.

**bootstrap** (1979) de Bradley Efron responde con un truco: trate su muestra como un sustituto de la población y extraiga muchas muestras nuevas del mismo tamaño **a partir de sus propios datos, con reemplazo**. La dispersión de la estadística entre estas remuestras estima su incertidumbre. No se necesitan fórmulas y también funciona para medianas y otras estadísticas.`,
            },
            {
              type: 'numeric',
              title: "La fórmula clásica",
              prompt: r`Para la media existe una fórmula: el error estándar es $\frac{s}{\sqrt n}$. Una muestra de 36 tiene desviación estándar $s = 12$. ¿Cuál es el error estándar de su media?`,
              answer: 2,
              tol: 0.001,
              explain: r`$\frac{12}{\sqrt{36}} = 2$. El bootstrap debería dar aproximadamente lo mismo para una media, pero también funciona cuando no existe una fórmula simple.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Vuelva a muestrear los viajes diarios",
              body: r`El dato: 12 tiempos de desplazamiento (minutos) $12, 15, 9, 22, 30, 14, 18, 11, 25, 16, 40, 13$, con media 18,75. Cada remuestreo de arranque selecciona 12 valores al azar de estos, con reemplazo. Elige cuántas remuestras desea extraer y si desea realizar un seguimiento de la media o la mediana.`,
              widget: {
                kind: 'graph', xmin: 8, xmax: 32, ymin: 0, ymax: 0.3, grid: false, height: 250, axes: { xlabel: "estadística remuestreada (minutos)", xticks: 4, yticks: 10, yAt: 0, xAt: 8 },
                params: { B: { min: 20, max: 3000, step: 20, value: 200, label: "remuestreos", color: 'violet' }, med: { min: 0, max: 1, step: 1, value: 0, label: "estadística", color: 'ink', format: (v) => (v ? "mediana" : "significar") } },
                extra: ({ plot, p, s }) => { const D = [12, 15, 9, 22, 30, 14, 18, 11, 25, 16, 40, 13]; let a = 7; const u = () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }; const vals = []; for (let b = 0; b < p.B; b++) { const r = []; for (let i = 0; i < 12; i++) r.push(D[(u() * 12) | 0]); r.sort((x, y) => x - y); vals.push(p.med ? (r[5] + r[6]) / 2 : r.reduce((x, y) => x + y, 0) / 12); } const bins = new Array(48).fill(0); for (const v of vals) { const k = Math.floor((v - 8) * 2); if (k >= 0 && k < 48) bins[k]++; } return bins.map((c, k) => s('rect', { x: plot.X(8 + k / 2), y: plot.Y(c / p.B), width: plot.X(0.5) - plot.X(0) - 0.5, height: plot.Y(0) - plot.Y(c / p.B), class: 'fl-violet' })); },
                readout: (p) => { const D = [12, 15, 9, 22, 30, 14, 18, 11, 25, 16, 40, 13]; let a = 7; const u = () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }; const vals = []; for (let b = 0; b < p.B; b++) { const r = []; for (let i = 0; i < 12; i++) r.push(D[(u() * 12) | 0]); r.sort((x, y) => x - y); vals.push(p.med ? (r[5] + r[6]) / 2 : r.reduce((x, y) => x + y, 0) / 12); } const m = vals.reduce((x, y) => x + y, 0) / vals.length, sd = Math.sqrt(vals.reduce((x, y) => x + (y - m) ** 2, 0) / (vals.length - 1)); vals.sort((x, y) => x - y); return `Error estándar de arranque **${sd.toFixed(2)}** min${p.med ? '' : " (fórmula s/√n: 2,62)"} · medio 95%: ${vals[Math.floor(0.025 * vals.length)].toFixed(1)} a ${vals[Math.ceil(0.975 * vals.length) - 1].toFixed(1)}`; },
              },
              after: r`Con unos pocos miles de remuestreos, el error estándar de arranque de la media se sitúa cerca de los 2,6 minutos de la fórmula. Para la mediana, no existe una fórmula simple, pero el bootstrap funciona igual y el histograma grumoso muestra honestamente cómo la mediana salta entre los valores de los datos.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué con reemplazo?",
              prompt: r`¿Por qué se deben extraer muestras de arranque **con reemplazo**?`,
              choices: [
                { t: "Sin reemplazo, cada nueva muestra de tamaño 12 sería simplemente los datos originales en un orden diferente", ok: true },
                { t: "Hace el cálculo más rápido", why: "La velocidad no es la razón: sin reemplazo no habría variación alguna." },
                { t: "Para evitar repetir valores", why: "Lo contrario: el reemplazo permite que los valores se repitan, lo que crea la variación que necesitamos." },
              ],
              explain: r`El muestreo con imitaciones de reemplazo extrae personas nuevas de una población que "se parece" a su muestra. Algunos valores aparecen dos veces, otros no aparecen, y esa variación es la que estima la incertidumbre.`,
            },
            {
              type: 'numeric',
              title: "Un intervalo percentil",
              prompt: r`Calcula 1000 medias de arranque y las ordena. Para un intervalo del 95%, se toman los percentiles 2,5 y 97,5. ¿Qué posición en la lista ordenada da el extremo superior?`,
              answer: 975,
              tol: 0.5,
              explain: r`El percentil 97,5 de 1000 valores es el 975 (y el extremo inferior es el 25). El 95% medio de las medias remuestreadas forma el intervalo.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Un tercio de la incertidumbre",
              prompt: r`El error estándar se reduce como $\frac{1}{\sqrt n}$. Una encuesta realizada a 36 personas da un intervalo demasiado amplio. ¿Cuántas personas necesitarías para reducir el error estándar a **un tercio** de su valor?`,
              hint: r`El error estándar se reduce como $\frac{1}{\sqrt n}$. Un tercio de su tamaño necesita un $\sqrt n$ tres veces más grande, por lo que un $n$ nueve veces más grande.`,
              answer: 324,
              wrong: [{ v: 108, why: r`Triplicar $n$ solo divide el error estándar por $\sqrt3$. Necesitas que $\sqrt n$ se triplique.` }],
              explain: r`Cortar $\frac{s}{\sqrt n}$ a un tercio necesita que $\sqrt n$ se triplique, por lo que $n$ debe ser 9 veces más grande: $9 \times 36 = 324$. La precisión es cara: cada decimal adicional cuesta 100 veces los datos.`,
            },
          ],
          recap: [
            "El bootstrap vuelve a muestrear sus propios datos, con reemplazo, muchas veces.",
            "La dispersión de la estadística remuestreada estima su error estándar.",
            "Funciona para medianas y otras estadísticas sin una fórmula sencilla.",
          ],
        },
      ],
    },
  ],
};
