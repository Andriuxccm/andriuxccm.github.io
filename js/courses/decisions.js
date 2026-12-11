import { sig } from '../lib/svg.js';
const r = String.raw;

// optimal stopping (secretary problem), n = 100 candidates
const N = 100;
const pBest = (rr) => {
  if (rr === 1) return 1 / N;
  let s = 0;
  for (let i = rr; i <= N; i++) s += 1 / (i - 1);
  return ((rr - 1) / N) * s;
};
const P_MAX = Math.max(...Array.from({ length: N }, (_, i) => pBest(i + 1)));

// Kelly: even-money bet won with probability 0.6
const growth = (f) => 0.6 * Math.log(1 + f) + 0.4 * Math.log(1 - f);

// value of perfect information for the umbrella decision (cost 1 to carry, 10 to get wet)
const evpi = (q) => Math.min(1, 10 * q) - q;
// explore-then-commit with two arms (60% and 50%), testing n pulls of each, T pulls in total
const Phi = (z) => {
  // standard normal CDF (Abramowitz–Stegun approximation)
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp((-z * z) / 2);
  const pr = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z > 0 ? 1 - pr : pr;
};
const etc = (n, T = 1000) => (n === 0 ? 0.55 * T : 1.1 * n + (T - 2 * n) * (0.5 + 0.1 * Phi((0.1 * Math.sqrt(n)) / Math.sqrt(0.49))));
const ETC_MAX = Math.max(...Array.from({ length: 300 }, (_, n) => etc(n)));

// 300 flips of the 60% coin (fixed, so every strategy sees the same luck)
const KELLY_FLIPS = (() => { let a = 20240611; const out = []; for (let i = 0; i < 300; i++) { a = (a * 1103515245 + 12345) % 2147483648; out.push(a / 2147483648 < 0.6); } return out; })();
const KELLY_F = [[0.1, 'teal'], [0.2, 'blue'], [0.4, 'amber'], [0.6, 'coral']];
const kellyPath = (f, n) => { let w = Math.log10(100); const pts = [w]; for (let i = 0; i < n; i++) { w += Math.log10(KELLY_FLIPS[i] ? 1 + f : 1 - f); pts.push(w); } return pts; };

export default {
  id: 'decisions',
  subject: 'math',
  title: "Decisiones en condiciones de incertidumbre",
  level: "Intermedio",
  cover: 'decisions',
  tagline: "Valor esperado, una paradoja que lo rompió, seguros, apuestas, paradas, el valor de la información y explorar versus explotar.",
  description: r`¿Cómo debería elegir cuando los resultados son inciertos? Comience con el valor esperado, vea cómo la paradoja de San Petersburgo expuso sus límites, descubra la utilidad y por qué el seguro puede ser racional, encuentre la fracción de apuestas que hace crecer la riqueza más rápidamente, aprenda la famosa regla del 37% para saber cuándo dejar de buscar, determine cuánto vale un pronóstico y equilibre la exploración con la explotación.`,
  prereq: "Probabilidad",
  chapters: [
    {
      title: "Valor esperado y sus límites",
      summary: "Promedios, paradojas y utilidad.",
      lessons: [
        {
          id: 'ev',
          title: "Valor esperado",
          summary: "El promedio de largo plazo",
          icon: 'sigma',
          steps: [
            {
              type: 'explain',
              title: "Resultados de pesaje",
              body: r`Si una apuesta paga $x_1, x_2, \dots$ con probabilidades $p_1, p_2, \dots$, su **valor esperado** es
$$E = p_1 x_1 + p_2 x_2 + \cdots$$
No es lo que obtendrás en una sola jugada. Es el promedio al que te acercarías si jugaras muchas, muchas veces. Un juego es **justo** cuando su valor esperado, después de pagar por jugar, es cero.`,
            },
            {
              type: 'numeric',
              title: "Un juego de dados",
              prompt: r`Tiras un dado justo y ganas £6 si muestra un seis, y nada en caso contrario. ¿Cuál es el valor esperado de un rollo, en libras?`,
              unit: '£',
              answer: 1,
              wrong: [{ v: 6, why: "Sólo ganas £6 una vez de cada seis. Multiplica por la probabilidad." }, { v: 3.5, why: "Ese es el número promedio del dado, no las ganancias promedio." }],
              explain: r`$\frac16 \times 6 + \frac56 \times 0 = 1$. Por lo tanto, pagar £1 para jugar haría que el juego fuera exactamente justo.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Ponle precio a un juego limpio",
              prompt: r`Una ruleta paga £20 con una probabilidad del 10%, £5 con una probabilidad del 30% y nada más. Establece el precio del boleto para que el juego sea exactamente **justo**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 6, ymin: -6, ymax: 6, grid: 1, gridY: 2, height: 260, axes: { xlabel: "precio del billete (£)", ylabel: "tu beneficio promedio" },
                params: { c: { min: 0, max: 6, step: 0.25, value: 1, slider: false } },
                curves: [{ f: (c) => 3.5 - c, color: 'violet', width: 3 }],
                points: [{ x: (p) => p.c, y: (p) => 3.5 - p.c, drag: { x: 'c' }, color: 'coral' }],
                readout: (p) => r`$E = 0.1 \times 20 + 0.3 \times 5 - ${p.c.toFixed(2)} = ${(3.5 - p.c).toFixed(2)}$ por jugada`,
                goal: (p) => Math.abs(p.c - 3.5) < 1e-9,
                hint: r`Las ganancias esperadas son $0.1 \times 20 + 0.3 \times 5$. El precio justo es igual a eso.`,
                solution: { c: 3.5 },
              },
              explain: r`Ganancias esperadas $= 2 + 1.5 = £3.50$, por lo que un boleto de £3,50 hace que el juego sea justo. Cobre más y la casa obtendrá ganancias a largo plazo, que es exactamente como funcionan los casinos y las loterías.`,
            },
            {
              type: 'numeric',
              title: "Ruleta",
              prompt: r`Una ruleta europea tiene 37 casillas: 18 rojas, 18 negras y un cero verde. Apuestas 1€ al rojo: gana 1€ si es rojo, pierde 1€ en caso contrario. ¿Cuál es su beneficio esperado por apuesta, en peniques? (1 decimal).`,
              unit: 'p',
              answer: (100 * (18 - 19)) / 37,
              tol: 0.06,
              wrong: [{ v: 0, why: "El cero verde indica las probabilidades: 18 formas de ganar, 19 de perder." }],
              explain: r`$\frac{18}{37}(+1) + \frac{19}{37}(-1) = -\frac{1}{37} \approx -2.7$p. Una pequeña ventaja, pero sobre millones de apuestas garantiza las ganancias del casino. Esa única bolsa verde es la **ventaja de la casa**.`,
            },
            {
              type: 'numeric',
              title: "Un billete de lotería",
              prompt: r`Un billete de lotería de £2 gana £1.000.000 con una probabilidad de 1 entre 14 millones y £10 con una probabilidad de 1 entre 57 (ignore los demás premios). ¿Cuál es su valor esperado, en peniques? (El centavo más cercano).`,
              unit: 'p',
              answer: Math.round(100 * (1e6 / 14e6 + 10 / 57)),
              tol: 1,
              wrong: [{ v: 7, tol: 1, why: "Incluye también el premio de £10: 10/57 de libra." }],
              explain: r`$\frac{1{,}000{,}000}{14{,}000{,}000} + \frac{10}{57} \approx 0.071 + 0.175 = £0.25$: pagas £2 por aproximadamente 25p del valor esperado. La gente compra boletos de todos modos para el sueño, que es el tipo de valor esperado que el dinero no captura.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "¿Maximizar siempre el EV?",
              prompt: r`Se le ofrece una opción: £1 millón con seguridad, o lanzar una moneda al aire por £3 millones o nada. El cambio tiene un valor esperado más alto (£ 1,5 millones). ¿Es irracional quedarse con el millón seguro?`,
              choices: [
                { t: "No: el primer millón cambiaría tu vida mucho más que los dos siguientes, por lo que el dinero esperado no lo es todo.", ok: true },
                { t: "Sí: siempre debes maximizar el valor esperado", why: "Eso ignora cuánto te importa cada libra. Las siguientes lecciones muestran por qué lo seguro puede ser la elección más inteligente." },
                { t: "Sí, porque la moneda es justa.", why: "La justicia no lo resuelve. La pregunta es cuánto valen para usted los resultados, no sólo en libras." },
              ],
              explain: r`La mayoría de la gente acepta el millón seguro, y con razón. Para una apuesta única que cambia la vida, el valor esperado por sí solo no es una buena guía. Los matemáticos se dieron cuenta de esto hace más de 280 años, motivados por un extraño enigma.`,
            },
          ],
          recap: [
            r`Valor esperado $E = \sum p_i x_i$: el promedio de largo plazo.`,
            "Un juego limpio tiene cero ganancias esperadas; Los casinos incorporan una pequeña ventaja para la casa.",
            "Para decisiones importantes y únicas, el dinero esperado no es toda la historia.",
          ],
        },
        {
          id: 'petersburg',
          title: "La paradoja de San Petersburgo",
          summary: "¿Un juego infinitamente valioso?",
          icon: 'question',
          steps: [
            {
              type: 'explain',
              title: "Doblar el bote",
              body: r`Un casino ofrece un juego: lanzar una moneda hasta que salga cara. Si sale la primera cara en el flip $k$, ganas $£2^k$. Las caras inmediatamente pagan £2; la primera cara en el lanzamiento 2 paga £4; la vuelta 3 paga £8; etcétera.

¿Cuánto pagarías por jugar? Nicolaus Bernoulli planteó este enigma en 1713, y su primo Daniel publicó un famoso análisis del mismo en 1738, en la revista de la Academia de San Petersburgo.`,
            },
            {
              type: 'numeric',
              title: "Un término",
              prompt: r`¿Cuál es la probabilidad de que salga la primera cara en el turno 3 y cuánto se paga por eso? Indique la **contribución** al valor esperado, probabilidad × pago, en libras.`,
              unit: '£',
              answer: 1,
              wrong: [{ v: 8, why: r`Ese es el pago. Multiplica por la probabilidad $\frac18$.` }, { v: 0.125, tol: 0.001, why: "Esa es la probabilidad. Multiplica por el pago de £8." }],
              explain: r`Probabilidad $\left(\frac12\right)^3 = \frac18$, pago £8: contribución £1. Y cada dos números lanzados también aportan exactamente £1.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Una suma interminable",
              body: r`Dado que cada lanzamiento posible aporta £1, el valor esperado es $1 + 1 + 1 + \cdots$: **infinito**. Sin embargo, casi nadie pagaría más de £10 o £20 por jugar. Supongamos que el casino solo puede pagar hasta un límite. Vea cómo el valor esperado depende de su banco.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 40, ymin: 0, ymax: 42, grid: 5, gridY: 10, height: 260, axes: { xlabel: 'n', ylabel: "valor esperado (£)" },
                params: { n: { min: 1, max: 40, step: 1, value: 10, label: "pago máximo", color: 'violet', format: (v) => `£${(2 ** v).toLocaleString('es-ES')}` } },
                curves: [{ f: (x) => x, color: 'violet', width: 3 }],
                points: [{ x: (p) => p.n, y: (p) => p.n, color: 'coral' }],
                readout: (p) => `Con un pago máximo de £${(2 ** p.n).toLocaleString('es-ES')}, el juego vale aproximadamente **£${p.n}**.`,
              },
              after: r`Un banco de un millón de libras (alrededor de $2^{20}$) hace que el juego valga unas £20; un billón de libras (alrededor de $2^{40}$), sólo alrededor de £40. El valor esperado infinito proviene enteramente de pagos absurdamente improbables y astronómicamente grandes que ningún casino real podría aceptar.`,
            },
            {
              type: 'numeric',
              title: "Un casino multimillonario",
              prompt: r`Un casino con mil millones de libras puede pagar como máximo alrededor de $£2^{n}$, donde $2^n \approx 10^9$. ¿Qué es $n$, al número entero más cercano? (Eso es aproximadamente lo que vale el juego).`,
              answer: 30,
              tol: 0.5,
              wrong: [{ v: 9, why: r`Esa es la potencia de 10. Necesitas la potencia de 2: $\log_2 10^9 \approx 29.9$.` }],
              explain: r`$2^{30} \approx 1.07 \times 10^9$, entonces $n \approx 30$: incluso un casino de mil millones de libras hace que el juego valga sólo unas £30.`,
            },
            {
              type: 'numeric',
              title: "¿Más de £64?",
              prompt: r`En el juego de San Petersburgo, ¿cuál es la probabilidad de ganar **más de £64**? (4 decimales.)`,
              answer: 1 / 64,
              tol: 0.0001,
              wrong: [{ v: 1 / 32, tol: 0.0001, why: r`Para ganar £64 se necesita la primera cara en el lanzamiento 6. Más de £64 se necesitan los primeros 6 lanzamientos y todas las cruces: $\left(\frac12\right)^6$.` }],
              explain: r`Más de £64 significa que los primeros seis lanzamientos son todos cruz: $\left(\frac12\right)^6 = \frac{1}{64} \approx 0.0156$. Entonces, el 98,4% de las veces ganas £64 o menos, razón por la cual nadie pagaría una fortuna por jugar.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "La resolución de Bernoulli",
              prompt: r`Daniel Bernoulli argumentó que el **valor** del dinero para una persona crece más lentamente que la cantidad: £100 adicionales significan más para una persona pobre que para una rica. Si el valor crece como el logaritmo de la riqueza, ¿qué pasa con el juego?`,
              choices: [
                { t: "Su valor esperado (en utilidad) se vuelve finito y modesto, coincidiendo con la renuencia de la gente a pagar mucho.", ok: true },
                { t: "Sigue siendo infinitamente valioso", why: r`Con la utilidad logarítmica, los enormes pagos suman sólo alrededor de $\log 2^k \propto k$ cada uno, ponderados por $2^{-k}$: la suma converge.` },
                { t: "Se vuelve inútil", why: "No es inútil: siempre ganas al menos £2. Su valor se vuelve finito y razonable." },
              ],
              explain: r`Con utilidad logarítmica, los términos se convierten en $\frac{k \log 2}{2^k}$, que suman un pequeño número finito. Para alguien con ahorros modestos, el juego vale sólo unas pocas libras. Este fue el nacimiento de la **teoría de la utilidad**.`,
            },
          ],
          recap: [
            "El juego de San Petersburgo tiene un valor esperado infinito, pero vale poco para cualquiera.",
            "Cualquier límite real a los pagos hace que su valor sea modesto (alrededor de £30 para un banco de £1.000 millones).",
            "Bernoulli lo resolvió con utilidad: el valor del dinero crece más lentamente que su cantidad.",
          ],
        },
        {
          id: 'utility',
          title: "Utilidad y riesgo",
          summary: "Por qué el seguro tiene sentido",
          icon: 'hand',
          steps: [
            {
              type: 'explain',
              title: "Rendimientos decrecientes",
              body: r`Una **función de utilidad** $u(w)$ mide cuánto vale para usted un nivel de riqueza $w$. Bernoulli sugirió $u(w) = \log w$: cada **duplicación** de riqueza añade la misma cantidad de felicidad.

Con una utilidad curva, una apuesta arriesgada vale menos para usted que su valor esperado. La cantidad segura que valorarías por igual se llama **equivalente de certeza**.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Encuentra el equivalente de certeza",
              prompt: r`Tienes £100. Lanzar una moneda al aire te dejará con £100 (no pierdes nada) o £300 (ganas £200): riqueza esperada £200. Con $u(w) = \log w$, encuentre la riqueza **segura** que valoraría exactamente tanto como la apuesta.`,
              widget: {
                kind: 'graph', xmin: 50, xmax: 350, ymin: 3.8, ymax: 6, grid: 50, gridY: 0.5, height: 280, padL: 48, axes: { xlabel: "riqueza (£)", ylabel: "utilidad", xAt: 50, yAt: 3.8, yfmt: (v) => v.toFixed(1) },
                params: { w: { min: 100, max: 300, step: 1, value: 200, slider: false } },
                curves: [{ f: (w) => Math.log(w), color: 'violet', width: 3 }, { f: () => (Math.log(100) + Math.log(300)) / 2, color: 'coral', dash: true, width: 2 }],
                points: [{ x: (p) => p.w, y: (p) => Math.log(p.w), drag: { x: 'w' }, color: 'teal' }],
                extra: ({ plot, s }) => [
                  s('line', { x1: plot.X(100), y1: plot.Y(Math.log(100)), x2: plot.X(300), y2: plot.Y(Math.log(300)), stroke: 'var(--ink-3)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }),
                  s('circle', { cx: plot.X(200), cy: plot.Y((Math.log(100) + Math.log(300)) / 2), r: 5, class: 'fl-coral' }),
                ],
                readout: (p) => r`$u(${p.w}) = ${Math.log(p.w).toFixed(3)}$; $\;$ utilidad esperada del juego $= ${((Math.log(100) + Math.log(300)) / 2).toFixed(3)}$`,
                goal: (p) => Math.abs(p.w - Math.sqrt(30000)) < 0.6,
                hint: r`Necesitas $\log w = \frac{\log 100 + \log 300}{2}$, entonces $w = \sqrt{100 \times 300}$.`,
                solution: { w: 173 },
              },
              explain: r`$w = \sqrt{100 \times 300} \approx £173$: la media **geométrica**. Cambiarías la apuesta (esperada £ 200) por £ 173 seguras. La brecha de £27 es la **prima de riesgo**: lo que renunciarías para evitar la incertidumbre. En el gráfico, la cuerda entre los dos resultados se encuentra debajo de la curva; eso es lo que hace la curvatura.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué comprar un seguro?",
              prompt: r`Las compañías de seguros obtienen ganancias, por lo que para los clientes el seguro tiene un valor esperado negativo. ¿Por qué sigue siendo sensato comprarlo?`,
              choices: [
                { t: "Perder su casa perjudicaría mucho más que las pequeñas primas constantes, porque la utilidad es curva.", ok: true },
                { t: "El seguro realmente tiene un valor esperado positivo para los clientes", why: "En promedio, los clientes pagan más de lo que reciben; así es como sobreviven las aseguradoras." },
                { t: "No es sensato; es un sesgo cognitivo", why: "Es racional para las personas con aversión al riesgo. Una pérdida catastrófica cuesta mucha más utilidad que muchas primas pequeñas." },
              ],
              explain: r`Cambiar una pequeña pérdida segura (la prima) por protección contra una pérdida enorme y ruinosa aumenta su **utilidad esperada**, aunque reduzca su riqueza esperada. La aseguradora, que agrupa a miles de clientes, casi no enfrenta ningún riesgo.`,
            },
            {
              type: 'numeric',
              title: "Seguro de precios",
              prompt: r`Tiene una riqueza de £ 100 000, incluida una casa de £ 90 000 con un 1% de posibilidades de quemarse. Con $u(w) = \ln w$, lo máximo que pagaría por un seguro a todo riesgo hace que $\ln(100{,}000 - \text{prima})$ iguale su utilidad esperada. Esa prima máxima es $100{,}000\left(1 - 0.1^{0.01}\right)$. ¿Qué es? (El más cercano es £10.)`,
              unit: '£',
              answer: 2280,
              tol: 10,
              wrong: [{ v: 900, tol: 10, why: "Esa es la pérdida esperada (1% de £90.000). Una persona reacia al riesgo pagará más que eso." }],
              explain: r`$100{,}000 \times (1 - 0.97724) \approx £2{,}280$, más del doble de la pérdida esperada de £900. Cualquier prima entre £900 y £2280 beneficia tanto a usted (en utilidad) como a la aseguradora (en dinero). Esa brecha es la razón por la que existe la industria de seguros.`,
            },
            {
              type: 'numeric',
              title: "Una utilidad de raíz cuadrada",
              prompt: r`Con la utilidad $u(x) = \sqrt x$, una apuesta de 50-50 entre £100 y £0 ha esperado la utilidad $\frac12 \times 10 + \frac12 \times 0 = 5$. ¿Qué cantidad segura da la misma utilidad (el equivalente de certeza), en libras?`,
              unit: '£',
              answer: 25,
              explain: r`$\sqrt{CE} = 5$, entonces $CE = £25$, la mitad del valor esperado de la apuesta de £50. La diferencia de £25 es la prima de riesgo que esta persona pagaría para evitar la incertidumbre.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Las pérdidas son mayores",
              prompt: r`Los psicólogos Daniel Kahneman y Amos Tversky descubrieron que la mayoría de las personas rechazan un lanzamiento de moneda que gana £150 o pierde £100, a pesar de su valor esperado positivo. ¿Qué revela esto?`,
              choices: [
                { t: "Aversión a las pérdidas: las pérdidas se sienten aproximadamente dos veces más dolorosas que las ganancias iguales se sienten bien.", ok: true },
                { t: "La gente no puede calcular los valores esperados.", why: "La mayoría de la gente puede ver que la apuesta es favorable. Lo rechazan porque perder £100 les parece peor que ganar £150 les sienta bien." },
                { t: "La gente siempre busca riesgos", why: "Aquí están evitando riesgos. Curiosamente, las personas a menudo buscan riesgos para evitar una pérdida segura." },
              ],
              explain: r`Su **teoría de las perspectivas** (1979) mide los resultados como ganancias y pérdidas en relación con un punto de referencia, ponderando las pérdidas aproximadamente el doble. Kahneman recibió el Premio Nobel de Economía en 2002 por este trabajo (Tversky había muerto en 1996).`,
            },
          ],
          recap: [
            r`Las funciones de utilidad como $\log w$ capturan rendimientos decrecientes.`,
            "La certeza equivalente de una apuesta es menor que su valor esperado para las personas con aversión al riesgo.",
            "Los seguros intercambian una pequeña pérdida cierta por protección contra la ruina; la gente también siente más pérdidas que ganancias.",
          ],
        },
      ],
    },
    {
      title: "Estrategias",
      summary: "Apostar y parar.",
      lessons: [
        {
          id: 'kelly',
          title: "El criterio de Kelly",
          summary: "Cuanto apostar",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Una moneda favorable",
              body: r`Ha encontrado una moneda sesgada que sale cara el 60% de las veces, y alguien hará apuestas iguales sobre ella, una y otra vez. Cada vez que apuesta una fracción $f$ de su dinero actual: gane y crecerá en un factor $(1 + f)$, pierda y se reducirá en $(1 - f)$.

Apuesta muy poco y crecerás lentamente. Apuesta todo y una cruz te aniquila. ¿Qué fracción es mejor?`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Maximizar el crecimiento",
              prompt: r`En muchas apuestas, su dinero crece en un factor $e^{g}$ por apuesta en promedio, donde $g(f) = 0.6\ln(1 + f) + 0.4\ln(1 - f)$. Arrastra para encontrar la fracción $f$ que hace que $g$ sea lo más grande posible.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 0.6, ymin: -0.06, ymax: 0.03, grid: 0.1, gridY: 0.01, height: 280, padL: 56, axes: { xlabel: "apuesta fraccionaria cada vez", ylabel: "tasa de crecimiento", xfmt: (v) => `${Math.round(v * 100)}%`, yfmt: (v) => v.toFixed(2) },
                params: { f: { min: 0, max: 0.6, step: 0.01, value: 0.4, slider: false } },
                curves: [{ f: (f) => growth(f), color: 'violet', width: 3 }],
                points: [{ x: (p) => p.f, y: (p) => growth(p.f), drag: { x: 'f' }, color: 'coral' }],
                readout: (p) => {
                  const g = growth(p.f);
                  return g > 0 ? r`apuestas $${Math.round(p.f * 100)}\%$: crecimiento $${(100 * (Math.exp(g) - 1)).toFixed(2)}\%$ por apuesta en promedio` : r`apostar $${Math.round(p.f * 100)}\%$: su dinero **se reduce** con el tiempo, a pesar de la moneda favorable`;
                },
                goal: (p) => Math.abs(p.f - 0.2) < 0.005,
                hint: "El pico es donde la curva es plana. Para apuestas de dinero par, es de 2p − 1.",
                solution: { f: 0.2 },
              },
              explain: r`El pico está en $f = 0.2$: apuesta **20%** de tu dinero cada vez, creciendo aproximadamente un 2% por apuesta en promedio. Este es el **criterio de Kelly**, publicado por John Kelly en los Laboratorios Bell en 1956, basándose en la teoría de la información de Claude Shannon. Tenga en cuenta que apostar un 40% o más hace que su dinero se reduzca a largo plazo, aunque todas las apuestas sean favorables.`,
            },
            {
              type: 'explain',
              title: "La fórmula de Kelly",
              body: r`Para una apuesta que paga $b$ multiplicado por su apuesta si gana (probabilidad $p$) y pierde su apuesta en caso contrario ($q = 1 - p$), la fracción que maximiza el crecimiento es
$$f^* = p - \frac{q}{b}$$
Para nuestra moneda, $b = 1$: $f^* = 0.6 - 0.4 = 0.2$ ✓. Si la ventaja es cero o negativa, $f^* \le 0$: no apuestes en absoluto.`,
            },
            { /*anim:decisions*/
              type: 'explain',
              kicker: "Explora",
              title: "Misma suerte, diferentes apuestas",
              body: r`Cuatro jugadores comienzan con £100 y apuestan en los **mismos** 300 lanzamientos de la moneda del 60%. Sólo se diferencian en la fracción que apuestan cada vez: {teal:10%}, {blue:20% (Kelly)}, {amber:40%} y {coral:60%}. La escala vertical es logarítmica: cada línea de cuadrícula es diez veces la siguiente.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 300, ymin: -2, ymax: 6, grid: 50, gridY: 1, height: 320, padL: 64, clipExtra: true,
                axes: { xlabel: "voltea", ylabel: "dinero (£)", xticks: 50, yticks: 2, yAt: -2, yfmt: (v) => ({ '-2': '£0.01', 0: '£1', 2: '£100', 4: '£10k', 6: '£1m' })[v] ?? '' },
                animate: { param: 't', speed: 40, max: 330, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const n = Math.min(300, Math.floor(p.t));
                  return KELLY_F.map(([f, col]) => {
                    const pts = kellyPath(f, n);
                    return s('path', { d: pts.map((w, i) => `${i ? 'L' : 'M'}${plot.X(i).toFixed(1)} ${plot.Y(Math.max(-3, w)).toFixed(1)}`).join(''), fill: 'none', stroke: `var(--${col})`, 'stroke-width': f === 0.2 ? 3.5 : 2.5, 'stroke-linejoin': 'round' });
                  });
                },
                readout: (p) => { const n = Math.min(300, Math.floor(p.t)); return `después de que ${n} voltea: ` + KELLY_F.map(([f, col]) => { const w = 10 ** kellyPath(f, n)[n]; return `{${col}:${w >= 1 ? '£' + sig(w, 2, true) : w >= 0.01 ? Math.round(w * 100) + 'p' : "menos de 1p"}}`; }).join(' · '); },
              },
              after: r`Apostar más parece más audaz, pero las pérdidas duelen más de lo que ayudan las victorias: una apuesta del 60 % convierte £100 en £160 con una ganancia, pero en £40 con una pérdida, y una victoria seguida de una pérdida deja solo £64. La fracción Kelly crece más rápidamente a largo plazo; apostar dos veces a Kelly (40%) tiene una tasa de crecimiento de aproximadamente cero; cualquier cosa por encima de eso se hunde hacia la ruina, **aunque cada apuesta tenga un valor esperado positivo**.`,
            },
            {
              type: 'numeric',
              title: "Mejores probabilidades",
              prompt: r`Una apuesta paga 2 a 1 ($b = 2$) y ganas con probabilidad del 40%. ¿Qué fracción de tu dinero debería apostar Kelly? (Como decimal.)`,
              answer: 0.4 - 0.6 / 2,
              tol: 0.001,
              wrong: [{ v: 0.4, why: r`Utiliza $f^* = p - \frac{q}{b} = 0.4 - \frac{0.6}{2}$.` }, { v: -0.2, tol: 0.001, why: r`Eso usa $b = 1$. Aquí el pago es 2 a 1: $0.4 - \frac{0.6}{2}$.` }],
              explain: r`$f^* = 0.4 - \frac{0.6}{2} = 0.1$: apuesta el 10% cada vez. Aunque pierdas la mayoría de las apuestas, el pago 2 a 1 te da una ventaja.`,
            },
            {
              type: 'numeric',
              title: "Media kelly",
              prompt: r`Muchos profesionales apuestan **la mitad** de la fracción de Kelly. Para la moneda del 60%, eso es $f = 0.1$. La tasa de crecimiento allí es $g(0.1) \approx 0.0150$, en comparación con $0.0201$ con Kelly completo. ¿Qué porcentaje de la tasa de crecimiento total de Kelly conserva la mitad de Kelly? (Porcentaje entero más cercano).`,
              unit: '%',
              answer: Math.round((100 * growth(0.1)) / growth(0.2)),
              tol: 1,
              wrong: [{ v: 50, why: "La curva de crecimiento es plana cerca de su pico, por lo que al reducir la apuesta a la mitad se pierde mucho menos de la mitad del crecimiento." }],
              explain: r`$\frac{0.0150}{0.0201} \approx 75\%$ del crecimiento, con sólo la mitad del tamaño de las oscilaciones. Cerca de la cima de una curva suave, los pequeños movimientos cuestan poco: un tema recurrente en la optimización.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Tiempo de duplicación",
              prompt: r`En la fracción Kelly para la moneda del 60%, la tasa de crecimiento es $g \approx 0.0201$ por apuesta, por lo que su dinero crece como $e^{0.0201 n}$. ¿Aproximadamente cuántas apuestas se necesitan para duplicar su dinero? (Número entero más cercano).`,
              hint: r`Duplicar significa $e^{0.0201 n} = 2$. Toma el tronco natural de ambos lados: $0.0201\,n = \ln 2 \approx 0.693$.`,
              unit: "apuestas",
              answer: Math.round(Math.log(2) / growth(0.2)),
              tol: 1,
              wrong: [{ v: 50, why: r`Resuelve $e^{0.0201 n} = 2$: $n = \frac{\ln 2}{0.0201}$.` }],
              explain: r`Apuestas $n = \frac{\ln 2}{0.0201} \approx 34$. Los jugadores e inversores profesionales que utilizan las ideas de Kelly suelen apostar sólo una fracción de la cantidad de Kelly, intercambiando un poco de crecimiento por oscilaciones mucho más pequeñas, ya que en realidad las verdaderas probabilidades nunca se conocen con exactitud.`,
            },
          ],
          recap: [
            "Las apuestas repetidas se componen, por lo tanto, maximice la tasa de crecimiento promedio, no el valor esperado por apuesta.",
            r`Fracción de Kelly: $f^* = p - q/b$.`,
            "Apostar en exceso, incluso con ventaja, puede hacer que su dinero se reduzca.",
          ],
        },
        {
          id: 'stopping',
          title: "Cuando dejar de buscar",
          summary: "La regla del 37%",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "Eligiendo lo mejor",
              body: r`Estás entrevistando a 100 candidatos para un puesto de trabajo, en orden aleatorio. Después de cada entrevista deberás decidir en el acto: contratar o rechazar para siempre. Puede comparar a cada candidato con los que ha visto, pero no con los futuros. ¿Cómo maximizar sus posibilidades de contratar a los mejores?

Una estrategia natural: **mira** a los primeros candidatos $r - 1$ sin contratar a nadie, luego **salta** al primer candidato que sea mejor que todos ellos.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "Mira, luego salta",
              prompt: r`La curva muestra la probabilidad de terminar con el mejor candidato para cada opción de cuántos rechazar primero. Encuentra el límite que ofrezca la **mayor** probabilidad.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 100, ymin: 0, ymax: 0.45, grid: 10, gridY: 0.1, height: 280, padL: 48, axes: { xlabel: "candidatos rechazados antes de saltar", ylabel: "P(mejor)", yfmt: (v) => `${Math.round(v * 100)}%` },
                params: { k: { min: 0, max: 99, step: 1, value: 10, slider: false } },
                curves: [{ f: (k) => pBest(Math.max(1, Math.min(N, Math.round(k) + 1))), color: 'violet', width: 3 }],
                points: [{ x: (p) => p.k, y: (p) => pBest(p.k + 1), drag: { x: 'k' }, color: 'coral' }],
                readout: (p) => `Rechace el primer **${p.k}**, luego tome el siguiente récord: posibilidad de obtener el mejor = **${(100 * pBest(p.k + 1)).toFixed(2)}%**`,
                goal: (p) => pBest(p.k + 1) >= P_MAX - 0.0005,
                hint: "Busca la parte superior de la curva, a poco más de un tercio del camino.",
                solution: { k: 37 },
              },
              explain: r`El mejor límite es rechazar los primeros **37** (aproximadamente $\frac{1}{e} \approx 37\%$), lo que da un 37% de posibilidades de elegir a los mejores, una probabilidad sorprendentemente alta considerando 100 candidatos. A medida que crece el número de candidatos, tanto la mejor fracción de corte como la probabilidad de éxito se aproximan a $\frac1e$.`,
            },
            {
              type: 'mcq',
              title: "¿Por qué no saltar antes?",
              prompt: r`¿Por qué es malo empezar a contratar después de rechazar solo a los primeros 5 candidatos?`,
              choices: [
                { t: "No has visto lo suficiente para saber cómo es lo “bueno”, por lo que es probable que te conformes con alguien simplemente mejor que un comienzo débil.", ok: true },
                { t: "Porque el mejor candidato siempre está en la segunda mitad.", why: "Es igualmente probable que el mejor candidato esté en cualquier lugar. Saltar demasiado pronto significa que el listón está demasiado bajo." },
                { t: "No está mal: antes siempre es mejor", why: "Demasiado pronto se pone el listón bajo; demasiado tarde se corre el riesgo de haber rechazado ya lo mejor. Lo óptimo está en el medio." },
              ],
              explain: r`Mira demasiado brevemente y su punto de referencia será débil; Si miras demasiado, probablemente lo mejor ya haya pasado. La regla del 37% equilibra ambas cosas. Las mismas matemáticas se aplican a la búsqueda de piso, a las plazas de aparcamiento y, de forma algo menos romántica, a las citas.`,
            },
            {
              type: 'numeric',
              title: "Solo tres",
              prompt: r`Con sólo 3 candidatos, la mejor estrategia es rechazar al primero y luego elegir al primero mejor que todos hasta el momento. ¿Cuál es la posibilidad de obtener lo mejor? (Como decimal.)`,
              answer: 0.5,
              wrong: [{ v: 1 / 3, tol: 0.002, why: "Eso es elegir al azar. La estrategia funciona mejor." }],
              hint: "Enumere los 6 pedidos de los candidatos clasificados 1 (mejor), 2, 3 y compruebe cuáles terminan con los mejores contratados.",
              explain: r`De las 6 órdenes igualmente probables (enumerando clasificaciones, siendo 1 la mejor), la estrategia tiene éxito en 3: (2,1,3), (2,3,1) y (3,1,2). Falla cuando lo mejor es lo primero, y con (3,2,1), donde se conforma con el rango 2. Entonces, la probabilidad es $\frac12$, versus $\frac13$ para elegir al azar.`,
            },
            {
              type: 'numeric',
              title: "Diez candidatos",
              prompt: r`Con 10 candidatos vistos uno a la vez, la mejor estrategia es rechazar a los primeros y luego elegir al primero mejor que todos. El mejor número para rechazar para $n = 10$ es…`,
              answer: 3,
              explain: r`Rechazar 3 da aproximadamente un 40% de posibilidades de elegir el mejor de los diez. Para $n$ grande, la regla tiende a "rechazar el primer 37%" y la tasa de éxito es $\frac1e \approx 37\%$.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Caza plana",
              prompt: r`Tienes 30 días para encontrar piso, viendo uno por día, y debes aceptar o rechazar cada uno de ellos en el acto. Usando la regla del 37%, ¿después de cuántos días aproximadamente debería comenzar a estar dispuesto a aceptar? (El día completo más cercano).`,
              unit: "dias",
              answer: Math.round(30 / Math.E),
              tol: 0.6,
              wrong: [{ v: 15, why: "La mitad del tiempo es una mirada demasiado larga. Utilizar 37%: 30/e." }],
              explain: r`$\frac{30}{e} \approx 11$ días: mira durante unos 11 días, luego toma el primer piso mejor que todo lo que has visto. (La vida real añade complicaciones, como que otros tomen pisos o segundas oportunidades, que cambian la regla óptima, pero la idea de una fase deliberada de "mirada" se mantiene).`,
            },
          ],
          recap: [
            "En una parada óptima, primero busque establecer un punto de referencia y luego opte por la primera opción que lo supere.",
            r`El mejor límite es aproximadamente $1/e \approx 37\%$ de las opciones.`,
            "Ofrece aproximadamente un 37% de posibilidades de elegir lo mejor.",
          ],
        },
      ],
    },
    {
      title: "Información y aprendizaje",
      summary: "Qué vale el conocimiento y cómo adquirirlo.",
      lessons: [
        {
          id: 'information',
          title: "El valor de la información",
          summary: "¿Cuánto vale un pronóstico?",
          icon: 'bulb',
          steps: [
            {
              type: 'explain',
              title: "Llevar o no llevar",
              body: r`Cada mañana decides si llevar paraguas. Llevar uno es una molestia y te cuesta 1 "unidad" de molestia; empaparse cuesta 10. Si la probabilidad de lluvia es $q$:
- **carry**: cuesta 1, pase lo que pase;
- **no llevar**: costo esperado $10q$.

Entonces lleve cuando $10q > 1$, es decir, cuando $q > 0.1$. La decisión cambia en un **umbral**.`,
            },
            {
              type: 'numeric',
              title: "Un umbral diferente",
              prompt: r`Si empaparse cuesta 4 unidades en lugar de 10, ¿a partir de qué probabilidad de lluvia deberías llevar el paraguas? (Como decimal.)`,
              answer: 0.25,
              wrong: [{ v: 4, why: r`Llevar cuando $4q > 1$.` }, { v: 0.1, why: "Fue por un costo de 10." }],
              explain: r`Llevar cuando $4q > 1$, entonces $q > 0.25$. El umbral es la relación de costos: cuanto más barato sea el mal resultado, más probable será que se produzca antes de actuar.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "¿Cuándo vale más un pronóstico?",
              prompt: r`Un pronóstico perfecto le diría cada mañana si lloverá, por lo que solo lo llevaría cuando fuera necesario: costo esperado $q \times 1$. Su valor es cuánto reduce el costo esperado. Encuentra la probabilidad de lluvia en la que el pronóstico es **más valioso**.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1, ymin: 0, ymax: 1, grid: 0.1, gridY: 0.1, height: 270, axes: { xlabel: "probabilidad de lluvia q", ylabel: "valor de un pronóstico perfecto", xfmt: (v) => v.toFixed(1), yfmt: (v) => v.toFixed(1) },
                params: { q: { min: 0, max: 1, step: 0.01, value: 0.5, slider: false } },
                curves: [{ f: (q) => evpi(q), color: 'violet', width: 3 }],
                points: [{ x: (p) => p.q, y: (p) => evpi(p.q), drag: { x: 'q' }, color: 'coral' }],
                readout: (p) => r`$q = ${p.q.toFixed(2)}$: sin previsión $${Math.min(1, 10 * p.q).toFixed(2)}$, con previsión $${p.q.toFixed(2)}$, valor $${evpi(p.q).toFixed(2)}$`,
                goal: (p) => Math.abs(p.q - 0.1) < 0.001,
                hint: "Busca el pico: se encuentra exactamente donde estaba más indeciso sobre qué hacer.",
                solution: { q: 0.1 },
              },
              explain: r`El valor alcanza su punto máximo en $q = 0.1$, el **umbral**, donde vale 0,9 unidades por día. Cuando la lluvia es casi segura, o casi imposible, ya sabes qué hacer y la previsión añade poco. La información vale más cuando podría **cambiar su decisión**.`,
            },
            {
              type: 'mcq',
              title: "Información que no cambia nada",
              prompt: r`Un médico prescribirá el mismo tratamiento independientemente de lo que muestre una prueba en particular. ¿Cuál es el valor de decisión de hacer la prueba?`,
              choices: [
                { t: "Cero: si ningún resultado posible cambiaría la decisión, la prueba no puede mejorar el resultado.", ok: true },
                { t: "Positivo: más información siempre es valiosa", why: "La información sólo tiene valor de decisión si puede cambiar lo que haces." },
                { t: "Depende de qué tan precisa sea la prueba.", why: "Incluso una prueba perfecta no puede ayudar si cada resultado conduce a la misma acción." },
              ],
              explain: r`La información tiene valor para una decisión sólo a través de las opciones que podría cambiar. (Es posible que valga la pena realizar una prueba por otras razones, como tranquilidad o investigación, pero no por esta decisión). Este principio ayuda a los médicos, empresas e ingenieros a evitar pagar por pruebas que no pueden importar.`,
            },
            {
              type: 'numeric',
              title: "Vale la pena un pronóstico perfecto",
              prompt: r`Llevar un paraguas te cuesta 1 (en molestias). Mojarse cuesta 10. La lluvia tiene probabilidad 0,2. Sin previsión siempre llevas (coste esperado 1, mejor que $0.2 \times 10 = 2$). Con un pronóstico perfecto, usted lleva solo cuando lloverá (coste esperado $0.2 \times 1$). ¿Cuánto vale el pronóstico perfecto?`,
              answer: 0.8,
              tol: 0.001,
              explain: r`$1 - 0.2 = 0.8$: el **valor esperado de información perfecta**. Ningún pronóstico, por bueno que sea, vale más que éste para usted.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "¿Deberíamos encuestar primero?",
              prompt: r`Perforar un pozo cuesta £30 millones y se encuentra petróleo por valor de £100 millones con una probabilidad de 0,4. Un estudio geológico perfecto revelaría de antemano si hay petróleo. ¿Cuánto es lo máximo que debería pagar la empresa por la encuesta, en millones de libras esterlinas?`,
              unit: '£m',
              answer: 18,
              wrong: [{ v: 10, why: "Ésa es la ganancia esperada de perforar sin el estudio. Compárelo con el beneficio esperado con información perfecta." }, { v: 28, why: "Esa es la ganancia esperada **con** la encuesta. Resta lo que esperarías sin él." }],
              hint: "Sin el estudio, calcule el beneficio esperado de la perforación. Con él, sólo se perfora cuando hay petróleo.",
              explain: r`Sin el estudio: perforación, beneficio esperado $0.4 \times 100 - 30 = £10$m. Con él: perforar sólo si hay petróleo, $0.4 \times (100 - 30) = £28$m. El estudio vale hasta $28 - 10 = £18$m, porque ahorra los £30 millones desperdiciados en pozos secos el 60% del tiempo.`,
            },
          ],
          recap: [
            "Las decisiones cambian en un umbral establecido por la relación de costos.",
            "El valor de la información es la mejora en el resultado esperado que permite.",
            "La información vale más cuando estás cerca del umbral, y nada si no puede cambiar tu elección.",
          ],
        },
        {
          id: 'bandits',
          title: "¿Explorar o explotar?",
          summary: "Aprende mientras eliges",
          icon: 'star',
          steps: [
            {
              type: 'explain',
              title: "Dos máquinas tragamonedas",
              body: r`Dos máquinas tragamonedas (bandidos mancos) pagan con probabilidades desconocidas. Cada tirón es a la vez una oportunidad de ganar y una oportunidad de **aprender** qué máquina es mejor. ¿Deberías seguir probando ambos (**explorar**) o quedarte con el que luce mejor hasta ahora (**explotar**)?

Este problema de **bandidos de múltiples brazos** ​​describe ensayos clínicos, pruebas A/B de sitios web, elección de restaurantes y cómo los animales se alimentan.`,
            },
            {
              type: 'mcq',
              title: "Pura codicia",
              prompt: r`Tiras de cada máquina una vez. La máquina A paga, la máquina B no. ¿Es prudente tocar A para siempre a partir de ahora?`,
              choices: [
                { t: "No: un tirón de cada uno no te dice casi nada y es posible que estés abandonando la mejor máquina.", ok: true },
                { t: "Sí: A es claramente mejor", why: "Un solo tirón es una evidencia débil. Incluso una máquina peor a menudo da sus frutos en cualquier intento." },
                { t: "Sí, porque B está roto.", why: "Las máquinas pagan con cierta probabilidad; un error no significa que B nunca pague." },
              ],
              explain: r`Las estrategias codiciosas pueden centrarse en una mala elección después de un comienzo afortunado y nunca descubrir el error. Es esencial algo de exploración, pero cada intento de exploración de la peor máquina tiene un coste.`,
            },
            {
              type: 'interactive',
              kicker: "Pruébalo",
              title: "¿Cuánto tiempo para probar?",
              prompt: r`Una máquina paga el 60% del tiempo, la otra el 50%, pero no sabes cuál es cuál. Tienes 1000 tirones: prueba cada máquina $n$ veces y luego comprométete con la que funcionó mejor. Arrastra para encontrar el $n$ que maximice sus ganancias totales esperadas.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 300, ymin: 540, ymax: 600, grid: 50, gridY: 10, height: 270, padL: 48, axes: { xlabel: "tiradas de prueba por máquina (n)", ylabel: "victorias esperadas", yAt: 540 },
                params: { n: { min: 0, max: 300, step: 1, value: 10, slider: false } },
                curves: [{ f: (n) => etc(Math.round(n)), color: 'violet', width: 3 }, { f: () => 600, color: 'ink', dash: true, width: 1 }],
                points: [{ x: (p) => p.n, y: (p) => etc(p.n), drag: { x: 'n' }, color: 'coral' }],
                readout: (p) => r`$n = ${p.n}$: ganancias esperadas $${etc(p.n).toFixed(1)}$ de 1000 $\;$ (conociendo la respuesta de antemano: 600)`,
                goal: (p) => etc(p.n) >= ETC_MAX - 0.3,
                hint: "Muy pocas pruebas corren el riesgo de comprometerse con la máquina equivocada; Demasiados desperdicios atraen al peor.",
                solution: { n: 99 },
              },
              explain: r`Aproximadamente cada prueba $n = 100$ (cualquier valor entre aproximadamente 80 y 120 es casi tan bueno) da alrededor de 584 victorias esperadas, en comparación con 550 para elegir al azar y 600 con conocimiento perfecto. La curva es plana cerca de la parte superior, por lo que lo que importa es tener aproximadamente la razón.`,
            },
            {
              type: 'numeric',
              title: "Arrepentimiento",
              prompt: r`El **arrepentimiento** de una estrategia es que resulta mucho peor que jugar siempre con la mejor máquina. Más de 1000 tirones, ¿cuál es el arrepentimiento esperado de la mejor estrategia de probar y luego confirmar (alrededor de 584 victorias)?`,
              unit: "gana",
              answer: 16,
              tol: 0.6,
              wrong: [{ v: 584, why: "Ese es el total esperado. El arrepentimiento es el déficit del 600 ideal." }],
              explain: r`Gana $600 - 584 = 16$: el precio de no saber qué máquina es mejor. Las estrategias más inteligentes que se adaptan sobre la marcha funcionan aún mejor.`,
            },
            {
              type: 'mcq',
              title: "Optimismo",
              prompt: r`Una estrategia moderna y popular, el "límite superior de confianza" (UCB), siempre elige la máquina cuya tasa de pago **podría ser plausible** ser más alta, dados los datos hasta el momento. ¿Por qué funciona bien?`,
              choices: [
                { t: "Las máquinas que rara vez se prueban tienen una gran incertidumbre, por lo que se exploran; Una vez que se acumula la evidencia, gana el verdaderamente mejor.", ok: true },
                { t: "Siempre elige la máquina con el promedio más alto hasta el momento.", why: "Esa es la estrategia codiciosa. UCB suma un plus a la incertidumbre." },
                { t: "Se escoge al azar", why: "UCB es determinista: favorece opciones con alto potencial." },
              ],
              explain: r`"Optimismo ante la incertidumbre": una máquina que apenas has probado puede ser excelente, por lo que obtiene una bonificación que se reduce a medida que aprendes. Los algoritmos de estilo UCB hacen que el arrepentimiento crezca sólo logarítmicamente con el número de extracciones y se utilizan en publicidad en línea y sistemas de recomendación.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Un presupuesto mayor",
              prompt: r`Con 10.000 tirones en lugar de 1.000, la mejor duración de prueba es aproximadamente 275 por máquina. En comparación con el caso de 1000 extracción (alrededor de 100 cada uno), la fase de prueba es...`,
              choices: [
                { t: "Más tiempo en total, pero una fracción mucho menor del presupuesto (5,5% en lugar de 20%)", ok: true },
                { t: "La misma fracción del presupuesto.", why: "2 × 275 = 550 es el 5,5% de 10.000, mientras que 2 × 100 es el 20% de 1.000." },
                { t: "más corto", why: "Más tirones justifican más pruebas, ya que la recompensa de hacerlo bien dura más." },
              ],
              explain: r`Con un horizonte más largo, hacer la elección correcta vale más, por lo que se prueban más, pero la certeza estadística crece como $\sqrt{n}$, por lo que se necesita relativamente menos. La misma lógica dice: explora más cuando eres joven o nuevo en una ciudad, y explota más más adelante.`,
            },
          ],
          recap: [
            "Cada elección puede generar recompensas o recopilar información: explorar versus explotar.",
            "La prueba y luego la confirmación necesita una duración de prueba equilibrada; lo óptimo es plano.",
            "Las estrategias adaptativas como la UCB utilizan el optimismo ante opciones inciertas.",
          ],
        },
      ],
    },
  ],
};
