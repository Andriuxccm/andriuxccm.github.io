import { fix } from '../lib/svg.js';

const r = String.raw;
// live readouts keep a fixed d decimals, so they never change length (DESIGN.md, Live numbers)
const f2 = (v, d = 2) => fix(v, d);
const f3 = (v) => fix(v, 3);

const choose = (n, k) => {
  let c = 1;
  for (let i = 1; i <= k; i++) c = (c * (n - k + i)) / i;
  return c;
};
const binom = (n, p, k) => choose(n, k) * p ** k * (1 - p) ** (n - k);
const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
const poisson = (l, k) => (l ** k * Math.exp(-l)) / fact(k);

// bar chart drawn inside a graph widget with unit height; heights are scaled to the tallest bar
function bars(plot, s, probs, { color = 'blue', mark = null, highlight = null } = {}) {
  const max = Math.max(...probs);
  const N = probs.length;
  const step = (plot.xmax - plot.xmin) / (N + 1);
  const X = (k) => plot.X(plot.xmin + (k + 1) * step);
  const tick = N <= 16 ? 1 : 5;
  const els = [s('line', { x1: X(-0.6), x2: X(N - 0.4), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink)', 'stroke-width': 2 })];
  const w = Math.min(34, (X(1) - X(0)) * 0.78);
  probs.forEach((q, k) => {
    const hgt = plot.Y(0) - plot.Y(q / max);
    els.push(s('rect', { x: X(k) - w / 2, y: plot.Y(0) - hgt, width: w, height: Math.max(0, hgt), rx: Math.min(4, w / 4), class: highlight != null && highlight(k) ? 'fl-coral' : `fl-${color}` }));
    if (k % tick === 0) els.push(s('text', { x: X(k), y: plot.Y(0) + 18, 'text-anchor': 'middle', class: 'tick', text: String(k) }));
  });
  if (mark != null) els.push(s('line', { x1: X(mark), x2: X(mark), y1: plot.Y(0), y2: plot.Y(1.05), stroke: 'var(--coral)', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }));
  return els;
}

// small deterministic random generator for the bus simulation
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const H = (n) => { let h = 0; for (let i = 1; i <= n; i++) h += 1 / i; return h; };
// random draws for the simulations, fixed by a seed so pictures don't flicker
const uniforms = (seed, n) => { const u = rng(seed * 7919 + 13); return Array.from({ length: n }, u); };
const couponRun = (n, seed) => { const u = rng(seed * 104729 + n), seen = new Set(), draws = []; while (seen.size < n && draws.length < 2000) { const c = Math.floor(u() * n); draws.push([c, !seen.has(c)]); seen.add(c); } return draws; };
const records = (vals) => { let best = -Infinity; return vals.map((v) => (v > best ? ((best = v), true) : false)); };

const binPois = (t) => Math.max(4, Math.round(3 * 100 ** Math.min(1, Math.max(0, (t - 1) / 9)))); // n from 4 to 300
const binomPmf = (n, p, k) => { if (k > n) return 0; let lg = 0; for (let i = 1; i <= k; i++) lg += Math.log((n - k + i) / i); return Math.exp(lg + k * Math.log(p) + (n - k) * Math.log(1 - p)); };
const poisPmf = (lam, k) => { let v = Math.exp(-lam); for (let i = 1; i <= k; i++) v *= lam / i; return v; };

export default {
  id: 'distributions',
  subject: 'math',
  title: "Distribuciones de probabilidad",
  level: "Avanzado",
  cover: 'distributions',
  tagline: "Binomio, Poisson, tiempos de espera, coleccionistas y discos: las formas del azar.",
  description: r`Aleatorio no significa informe. Conozca las distribuciones que describen los lanzamientos de monedas, eventos raros y tiempos de espera, vea por qué los eventos aleatorios se agrupan, por qué la espera media es más corta que la media, cuántos paquetes se necesitan para llenar un álbum de pegatinas y cómo mil lanzamientos de monedas se vuelven predecibles.`,
  prereq: "Probabilidad",
  chapters: [
    {
      title: "Contando éxitos",
      summary: "Variables aleatorias y el binomio.",
      lessons: [
        {
          id: 'random-variables',
          title: "Variables aleatorias",
          summary: "Media y dispersión de un número aleatorio.",
          icon: 'grip',
          steps: [
            {
              type: 'explain',
              title: "Un número decidido por casualidad",
              body: r`Una **variable aleatoria** es un número cuyo valor depende del azar, como el número de caras en 3 lanzamientos. Su **distribución** enumera cada valor posible con su probabilidad:

| cabezas | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| probabilidad | 1/8 | 3/8 | 3/8 | 1/8 |

Dos resúmenes son los más importantes:
- la **media** (valor esperado): $\mu = \sum x\,P(x)$, el promedio de largo plazo;
- la **varianza**: $\sigma^2 = \sum (x - \mu)^2 P(x)$, la distancia promedio al cuadrado de la media. Su raíz cuadrada $\sigma$ es la **desviación estándar**.`,
            },
            {
              type: 'numeric',
              title: "La media",
              body: r`La distribución del número de caras en 3 lanzamientos:

| cabezas | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| probabilidad | 1/8 | 3/8 | 3/8 | 1/8 |`,
              prompt: r`Usando la tabla, ¿cuál es el número medio de caras en 3 lanzamientos?`,
              lhs: r`$\mu =$`,
              answer: 1.5,
              wrong: [{ v: 2, why: r`$0 \cdot \frac18 + 1 \cdot \frac38 + 2 \cdot \frac38 + 3 \cdot \frac18 = \frac{12}{8}$.` }, { v: 1, why: r`Pondere cada valor según su probabilidad: $\frac{0 + 3 + 6 + 3}{8}$.` }],
              explain: r`$\mu = \dfrac{0 \cdot 1 + 1 \cdot 3 + 2 \cdot 3 + 3 \cdot 1}{8} = \dfrac{12}{8} = 1.5$. Como puedes adivinar: la mitad de 3 lanzamientos.`,
            },
            {
              type: 'numeric',
              title: "La varianza",
              prompt: r`Ahora calcule la varianza $\sigma^2 = \sum (x - 1.5)^2 P(x)$.`,
              hint: r`Las distancias al cuadrado de 1,5 son $2.25$ (para 0 y 3) y $0.25$ (para 1 y 2). Entonces $\sigma^2 = 2.25 \cdot \frac18 + 0.25 \cdot \frac38 + 0.25 \cdot \frac38 + 2.25 \cdot \frac18$.`,
              lhs: r`$\sigma^2 =$`,
              answer: 0.75,
              wrong: [{ v: 1.5, why: r`Cuadre las distancias: $(0 - 1.5)^2 = 2.25$, $(1 - 1.5)^2 = 0.25$, etc., luego pondere según la probabilidad.` }, { v: 0.87, tol: 0.01, why: r`Esa es $\sigma$, la desviación estándar. La variación es $\sigma^2$.` }],
              explain: r`$\sigma^2 = 2.25 \cdot \tfrac18 + 0.25 \cdot \tfrac38 + 0.25 \cdot \tfrac38 + 2.25 \cdot \tfrac18 = \dfrac{2.25 + 0.75 + 0.75 + 2.25}{8} = 0.75$. Entonces $\sigma \approx 0.87$ se dirige.`,
            },
            {
              type: 'interactive',
              title: "El punto de equilibrio",
              body: r`La media es el **punto de equilibrio** de una distribución: coloque pesos en un balancín en 0, 1, 2 y 3, y se equilibrará en $\mu$. Establezca los pesos para hacer una distribución con la media $1.5$ y la varianza **más grande posible**.`,
              widget: {
                kind: 'graph', xmin: -0.7, xmax: 3.7, ymin: -0.28, ymax: 1.05, grid: false, axes: false, height: 300,
                params: Object.fromEntries([1, 3, 3, 1].map((v, k) => [`w${k}`, { min: 0, max: 6, step: 1, value: v, label: `peso en ${k}`, color: ['blue', 'teal', 'violet', 'coral'][k] }])),
                extra: ({ plot, p, s }) => {
                  const w = [p.w0, p.w1, p.w2, p.w3], tot = w.reduce((a, b) => a + b, 0) || 1, P = w.map((x) => x / tot), mu = P.reduce((a, q, k) => a + q * k, 0);
                  const els = [s('line', { x1: plot.X(-0.4), x2: plot.X(3.4), y1: plot.Y(0), y2: plot.Y(0), stroke: 'var(--ink)', 'stroke-width': 4, 'stroke-linecap': 'round' })];
                  P.forEach((q, k) => { els.push(s('rect', { x: plot.X(k) - 22, y: plot.Y(q), width: 44, height: plot.Y(0) - plot.Y(q), rx: 5, class: `fl-${['blue', 'teal', 'violet', 'coral'][k]}` })); els.push(s('text', { x: plot.X(k), y: plot.Y(q) - 8, 'text-anchor': 'middle', class: 'lbl', style: 'font-size:max(calc(14px * var(--fs, 1)), var(--fmin, 0px))', text: q.toFixed(2) })); });
                  els.push(s('path', { d: `M${plot.X(mu)} ${plot.Y(0) + 3}l-16 28h32Z`, class: 'fl-amber' }));
                  return els;
                },
                readout: (p) => { const w = [p.w0, p.w1, p.w2, p.w3], tot = w.reduce((a, b) => a + b, 0) || 1, P = w.map((x) => x / tot), mu = P.reduce((a, q, k) => a + q * k, 0), v = P.reduce((a, q, k) => a + q * (k - mu) ** 2, 0); return `media $\\mu = ${mu.toFixed(2)}$ (pivote ámbar), varianza $\\sigma^2 = ${v.toFixed(2)}$`; },
                goal: (p) => { const w = [p.w0, p.w1, p.w2, p.w3], tot = w.reduce((a, b) => a + b, 0); if (!tot) return false; const P = w.map((x) => x / tot), mu = P.reduce((a, q, k) => a + q * k, 0), v = P.reduce((a, q, k) => a + q * (k - mu) ** 2, 0); return Math.abs(mu - 1.5) < 1e-9 && v > 2.25 - 1e-9; },
                hint: "La varianza mide la distancia desde la media. Empuje todo el peso lo más lejos posible de 1,5, manteniendo el balancín equilibrado.",
                solution: { w0: 3, w1: 0, w2: 0, w3: 3 },
              },
              explain: r`Pon todo el peso en los extremos, la mitad en 0 y la mitad en 3: la media sigue siendo 1,5, pero cada valor está a 1,5 de distancia, por lo que $\sigma^2 = 1.5^2 = 2.25$. Dos distribuciones pueden compartir una media y aún así ser completamente diferentes, razón por la cual también necesitamos una medida de dispersión.`,
            },
            {
              type: 'numeric',
              title: "Linealidad de expectativa",
              body: r`Un hecho poderoso: la media de una **suma** es la suma de las medias, $E[X + Y] = E[X] + E[Y]$, **incluso cuando $X$ y $Y$ dependen uno del otro**.`,
              prompt: r`Se colocan diez cartas en sus diez sobres con dirección de forma completamente aleatoria. En promedio, ¿cuántas cartas terminan en el sobre correcto?`,
              answer: 1,
              wrong: [{ v: 0, why: "Algunas letras suelen caer correctamente por casualidad." }, { v: 0.1, why: r`Esa es la oportunidad para **una** letra. Suma las posibilidades de los diez.` }, { v: 5, why: r`Cada carta tiene sólo una probabilidad $\frac{1}{10}$ de aterrizar en su propio sobre.` }],
              hint: r`Sea $X_i = 1$ si la letra $i$ está en el sobre correcto (probabilidad $\frac1{10}$), en caso contrario 0. El número correcto es $X_1 + \cdots + X_{10}$.`,
              explain: r`Cada letra tiene una probabilidad $\frac1{10}$ de ser correcta, por lo que el número esperado es $10 \times \frac1{10} = 1$. Los acontecimientos dependen unos de otros (si nueve son correctos, también lo es el décimo), pero a la linealidad no le importa. Sorprendentemente, la respuesta es 1 para **cualquier** número de letras.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Aumentando las apuestas",
              prompt: r`Ganas \$10 por cada cara en 3 lanzamientos. El número de cabezas tiene desviación estándar $\sigma \approx 0.866$. ¿Cuál es la desviación estándar de tus ganancias, en dólares?`,
              hint: r`Multiplicar un número aleatorio por 10 también multiplica su dispersión por 10.`,
              unit: "dolares",
              answer: 10 * Math.sqrt(0.75),
              tol: 0.02,
              wrong: [{ v: 75, why: r`Esa es la variación de las ganancias: $10^2 \times 0.75$. Saca la raíz cuadrada.` }, { v: 7.5, why: r`Multiplicar por 10 multiplica la varianza por $10^2$ y la desviación estándar por 10: $10 \times 0.866$.` }],
              explain: r`Escalar una variable aleatoria por $a$ escala su desviación estándar por $|a|$ y su varianza por $a^2$: $10 \times 0.866 \approx \$8.66$. Agregar una constante (por ejemplo, una tarifa de entrada \$5) desplaza la media pero deja el diferencial sin cambios.`,
            },
          ],
          recap: [
            "Una variable aleatoria es un número decidido al azar. Su distribución da la probabilidad de cada valor.",
            r`Significa $\mu = \sum xP(x)$.`,
            r`Variación $\sigma^2 = \sum (x - \mu)^2 P(x)$. La desviación estándar es $\sigma$.`,
          ],
        },
        {
          id: 'binomial',
          title: "La distribución binomial",
          summary: "Éxitos en ensayos repetidos.",
          icon: 'layers',
          steps: [
            {
              type: 'explain',
              title: "n ensayos, probabilidad p",
              body: r`Repita un experimento $n$ veces de forma independiente, cada una con una probabilidad de éxito $p$. El número de éxitos $X$ tiene una **distribución binomial**:
$$P(X = k) = \binom{n}{k} p^k (1 - p)^{n - k}$$
$\binom nk$ cuenta los **ordenes** (qué pruebas tienen éxito) y $p^k(1 - p)^{n - k}$ es la probabilidad de cualquiera de ellos. Su media es $np$ y su desviación estándar es $\sqrt{np(1 - p)}$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Formas del binomio",
              body: r`Cambia el número de intentos y la probabilidad de éxito. La línea discontinua marca la media, $np$.`,
              widget: {
                kind: 'graph', xmin: -1, xmax: 31, ymin: -0.14, ymax: 1.08, grid: false, axes: false, height: 300,
                params: {
                  n: { min: 1, max: 30, step: 1, value: 10, label: '$n$', color: 'blue', format: (v) => `${v}` },
                  p: { min: 0.05, max: 0.95, step: 0.05, value: 0.5, label: '$p$', color: 'coral', format: (v) => v.toFixed(2) },
                },
                extra: ({ plot, p, s }) => bars(plot, s, Array.from({ length: p.n + 1 }, (_, k) => binom(p.n, p.p, k)), { mark: p.n * p.p }),
                readout: (p) => r`significa $np = ${f2(p.n * p.p)}$, $\;\sigma = \sqrt{np(1-p)} = ${f2(Math.sqrt(p.n * p.p * (1 - p.p)))}$`,
              },
              after: r`Con $p = 0.5$ las barras son simétricas. Un pequeño $p$ los acumula cerca de 0, con una larga cola a la derecha. A medida que $n$ crece, la forma se suaviza hasta formar una curva de campana.`,
            },
            {
              type: 'numeric',
              title: "Cinco caras de diez",
              prompt: r`Lanza una moneda justa 10 veces. ¿Cuál es la probabilidad de que salga **exactamente** 5 caras? (3 decimales).`,
              hint: r`$P = \binom{10}{5} \cdot \frac{1}{2^{10}}$ y $\binom{10}{5} = 252$.`,
              answer: 252 / 1024,
              tol: 0.0015,
              wrong: [{ v: 0.5, why: r`5 caras es el resultado más probable, pero está lejos de ser seguro: $\binom{10}{5}\left(\frac12\right)^{10}$.` }, { v: 0.000977, tol: 0.0001, why: r`Esa es una secuencia particular, $\left(\frac12\right)^{10}$. Multiplica por el número de pedidos, $\binom{10}{5} = 252$.` }],
              explain: r`$\binom{10}{5}\left(\tfrac12\right)^{10} = \dfrac{252}{1024} \approx 0.246$. Incluso el resultado **más probable** ocurre menos de una cuarta parte de las veces.`,
            },
            {
              type: 'interactive',
              title: "En la cola",
              body: r`Lanza una moneda justa 20 veces. Las barras de coral muestran resultados de **al menos** cabezas $k$. Encuentra el $k$ más pequeño para el cual obtener al menos caras $k$ tiene una probabilidad **inferior al 5%**.`,
              widget: {
                kind: 'graph', xmin: -1, xmax: 21, ymin: -0.14, ymax: 1.08, grid: false, axes: false, height: 300,
                params: { k: { min: 10, max: 20, step: 1, value: 12, label: '$k$', color: 'coral' } },
                extra: ({ plot, p, s }) => bars(plot, s, Array.from({ length: 21 }, (_, j) => binom(20, 0.5, j)), { highlight: (j) => j >= p.k }),
                readout: (p) => { let t = 0; for (let j = p.k; j <= 20; j++) t += binom(20, 0.5, j); return `$P(X \\ge ${p.k}) = ${(100 * t).toFixed(2)}\\%$`; },
                goal: (p) => p.k === 15,
                hint: "Prueba k = 14 y k = 15 y compárelo con el 5%.",
                solution: { k: 15 },
              },
              explain: r`$P(X \ge 14) \approx 5.8\%$ pero $P(X \ge 15) \approx 2.1\%$, entonces $k = 15$. Una moneda justa da 15 o más caras en 20 lanzamientos sólo una vez cada 50 intentos. Así es exactamente como una **prueba de hipótesis** decide cuando un resultado es "demasiado sorprendente" como para achacarlo al azar.`,
            },
            {
              type: 'mcq',
              title: "¿Es binomial?",
              prompt: r`El binomio necesita un número fijo de ensayos independientes, cada uno con la misma probabilidad de éxito. ¿Cuál de estos **no** es un binomio?`,
              choices: [
                { t: "El número de ases en 5 cartas repartidas en una baraja.", ok: true },
                { t: "El número de seises en 5 tiradas de un dado.", why: "Cinco tiradas independientes, cada una con probabilidad 1/6: binomial." },
                { t: "El número de pacientes (de 100) que reciben ayuda de un medicamento que funciona para el 30% de las personas.", why: "Si los pacientes responden de forma independiente, esto es binomial con n = 100, p = 0,3." },
              ],
              explain: r`Las cartas se reparten **sin reemplazo**: después de que aparece un as, es menos probable que la siguiente carta sea uno, por lo que las pruebas no son independientes. (Ese recuento sigue la distribución **hipergeométrica**). Cuando el mazo es enorme en comparación con la muestra, la diferencia se vuelve insignificante, razón por la cual las encuestas de 1.000 personas entre millones pueden utilizar el binomio.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Piezas defectuosas",
              prompt: r`Cada una de las piezas de una fábrica está defectuosa con una probabilidad de 0,02, de forma independiente. En una caja de 50, ¿cuál es la probabilidad de que **ninguno** esté defectuoso? (3 decimales).`,
              hint: r`Cada parte está bien con probabilidad $0.98$. Los 50 bien: $0.98^{50}$.`,
              answer: 0.98 ** 50,
              tol: 0.0015,
              wrong: [{ v: 0.02, why: r`Cada uno de los 50 debe estar bien: $0.98^{50}$.` }, { v: 0, why: r`No es tan improbable: $0.98^{50} \approx 0.36$.` }, { v: 1, why: r`Con 50 piezas, la posibilidad de que al menos una esté defectuosa aumenta. Calcula $0.98^{50}$.` }],
              explain: r`$P(X = 0) = 0.98^{50} \approx 0.364$. Así, casi dos tercios de las cajas contienen al menos un defecto, a pesar de que cada pieza es 98% fiable. Los pequeños riesgos se acumulan a lo largo de muchos ensayos.`,
            },
          ],
          recap: [
            r`Binomio: $P(X = k) = \binom nk p^k(1-p)^{n-k}$.`,
            r`Media $np$, desviación estándar $\sqrt{np(1 - p)}$.`,
            r`La probabilidad de que no haya éxito es $(1-p)^n$: los pequeños riesgos se acumulan.`,
          ],
        },
      ],
    },
    {
      title: "Eventos raros y espera",
      summary: "Conteos de Poisson y tiempos de espera.",
      lessons: [
        {
          id: 'poisson',
          title: "Sucesos poco frecuentes",
          summary: "La distribución de Poisson",
          icon: 'bolt',
          steps: [
            {
              type: 'explain',
              title: "Muchas posibilidades, cada una pequeña",
              body: r`Algunos eventos tienen innumerables posibilidades de ocurrir, cada uno de ellos muy improbable: llamadas a un servicio de asistencia técnica en una hora, errores tipográficos en una página, desintegraciones radiactivas en un segundo. Si ocurren de forma independiente a una tasa promedio de $\lambda$ por intervalo, el recuento $X$ en un intervalo sigue una **distribución de Poisson**:
$$P(X = k) = \frac{\lambda^k e^{-\lambda}}{k!}$$
Es el límite de un binomio con $n$ enorme y $p$ diminuto, manteniéndose $np = \lambda$. Tanto su media como su varianza son iguales a $\lambda$.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "La forma de Poisson",
              body: r`Ajustar la tasa promedio $\lambda$.`,
              widget: {
                kind: 'graph', xmin: -1, xmax: 21, ymin: -0.14, ymax: 1.08, grid: false, axes: false, height: 300,
                params: { l: { min: 0.5, max: 12, step: 0.5, value: 2, label: r`$\lambda$`, color: 'violet', format: (v) => f2(v, 1) } },
                extra: ({ plot, p, s }) => bars(plot, s, Array.from({ length: 21 }, (_, k) => poisson(p.l, k)), { color: 'violet', mark: p.l, highlight: (k) => k === 0 }),
                readout: (p) => r`$P(X = 0) = e^{-${f2(p.l, 1)}} = ${f3(Math.exp(-p.l))}$ (barra de coral), $\;$ significa $= \lambda = ${f2(p.l, 1)}$`,
              },
              after: r`Para $\lambda$ pequeño, el recuento más probable es 0 o 1. Para $\lambda$ más grande, la distribución se extiende y se parece cada vez más a una curva de campana.`,
            },
            { /*anim:distributions*/
              type: 'explain',
              kicker: "Explora",
              title: "Más posibilidades, cada vez más raras",
              body: r`Divide una hora en espacios cortos $n$ y deje que llegue una llamada a cada espacio con probabilidad $3/n$, por lo que hay 3 llamadas por hora en promedio. Las {blue:bars} muestran la posibilidad de llamadas $k$ (una distribución binomial). Los {coral:dots} son la distribución de Poisson con $\lambda = 3$. Mira crecer el $n$.`,
              widget: {
                kind: 'graph', xmin: -0.7, xmax: 10.7, ymin: -0.03, ymax: 0.44, grid: false, height: 320, axes: { xticks: 1, yticks: 0.1 },
                animate: { param: 't', speed: 1, max: 13, autoplay: true },
                extra: ({ plot, p, s }) => {
                  const n = binPois(p.t), els = [];
                  for (let k = 0; k <= 10; k++) {
                    const b = binomPmf(n, 3 / n, k);
                    els.push(s('rect', { x: plot.X(k - 0.35), y: plot.Y(b), width: plot.X(0.7) - plot.X(0), height: plot.Y(0) - plot.Y(b), class: 'fl-blue', opacity: 0.7 }));
                    els.push(s('circle', { cx: plot.X(k), cy: plot.Y(poisPmf(3, k)), r: 5.5, class: 'fl-coral' }));
                  }
                  return els;
                },
                readout: (p) => { const n = binPois(p.t); let d = 0; for (let k = 0; k <= 12; k++) d = Math.max(d, Math.abs(binomPmf(n, 3 / n, k) - poisPmf(3, k))); return `Ranuras $n = ${n}$, cada una con posibilidades ${fix(3 / n, 4)} · mayor diferencia con Poisson: ${fix(d, 4)}`; },
              },
              after: r`Con pocos slots el binomio es demasiado estrecho: como máximo cabe una llamada en cada slot. A medida que las ranuras se hacen más cortas y cada oportunidad es más rara, las barras se asientan en los puntos de Poisson y la brecha se reduce aproximadamente como $1/n$. Es por eso que la distribución de Poisson aparece siempre que hay muchas posibilidades independientes, cada una de ellas muy pequeña: es el límite del binomio, y sólo queda para recordar el $\lambda = np$ promedio.`,
            },
            {
              type: 'numeric',
              title: "Una hora tranquila",
              prompt: r`Un servicio de asistencia recibe un promedio de 3 llamadas por hora, al azar. Cuál es la probabilidad de una hora con **no** llamadas? (3 decimales.)`,
              hint: r`Poisson con $\lambda = 3$: $P(0) = \frac{\lambda^0 e^{-\lambda}}{0!} = e^{-3}$.`,
              answer: Math.exp(-3),
              tol: 0.0015,
              wrong: [{ v: 0, why: r`Las horas de silencio suceden: $P(0) = e^{-3}$.` }, { v: 0.333, tol: 0.002, why: r`No es $\frac13$. Utilice $P(0) = \frac{\lambda^0 e^{-\lambda}}{0!} = e^{-3}$.` }],
              explain: r`$P(0) = e^{-3} \approx 0.050$: aproximadamente una hora cada 20 es completamente tranquila, por pura casualidad.`,
            },
            {
              type: 'numeric',
              title: "Errores tipográficos",
              prompt: r`Un tipógrafo comete un promedio de 2 errores tipográficos por página, al azar. ¿Cuál es la probabilidad de que una página tenga **al menos 2** errores tipográficos? (3 decimales).`,
              answer: 1 - 3 * Math.exp(-2),
              tol: 0.0015,
              wrong: [{ v: 2 * Math.exp(-2), tol: 0.002, why: r`Ese es $P(X = 1)$. Quieres $1 - P(0) - P(1)$.` }, { v: 0.5, why: r`Utiliza la fórmula de Poisson: $1 - e^{-2} - 2e^{-2}$.` }],
              hint: r`$P(X \ge 2) = 1 - P(X = 0) - P(X = 1)$.`,
              explain: r`$1 - e^{-2} - 2e^{-2} = 1 - 3e^{-2} \approx 0.594$. Las preguntas de "al menos" suelen ser más fáciles mediante el complemento.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Los sucesos aleatorios también se agrupan",
              body: r`Distribuye puntos completamente al azar sobre una cuadrícula $12 \times 12$. Cada celda obtiene un número de puntos de Poisson, con puntos $\lambda = $ ÷ 144. Cuenta las celdas vacías (sombreadas) y compárelas con la predicción $144\,e^{-\lambda}$.`,
              widget: {
                kind: 'graph', equal: true, xmin: -0.2, xmax: 12.2, ymin: -0.2, ymax: 12.2, grid: false, axes: false, maxWidth: 420,
                params: { N: { min: 40, max: 400, step: 5, value: 135, label: "puntos", color: 'violet' }, seed: { min: 1, max: 30, step: 1, value: 1, label: "nueva dispersión", color: 'blue', format: (v) => `#${v}` } },
                extra: ({ plot, p, s }) => {
                  const u = uniforms(p.seed, 2 * p.N), cnt = new Array(144).fill(0), els = [];
                  for (let i = 0; i < p.N; i++) cnt[Math.floor(u[2 * i] * 12) + 12 * Math.floor(u[2 * i + 1] * 12)]++;
                  cnt.forEach((c, i) => els.push(s('rect', { x: plot.X(i % 12), y: plot.Y(Math.floor(i / 12) + 1), width: plot.X(1) - plot.X(0), height: plot.Y(0) - plot.Y(1), class: c ? 'fl-card' : 'fl-amber-soft', stroke: 'var(--line)', 'stroke-width': 1 })));
                  let d = '';
                  for (let i = 0; i < p.N; i++) d += `M${plot.X(12 * u[2 * i]).toFixed(1)} ${plot.Y(12 * u[2 * i + 1]).toFixed(1)}h0`;
                  els.push(s('path', { d, stroke: 'var(--violet)', 'stroke-width': 6, 'stroke-linecap': 'round' }));
                  return els;
                },
                readout: (p) => { const u = uniforms(p.seed, 2 * p.N), cnt = new Array(144).fill(0); for (let i = 0; i < p.N; i++) cnt[Math.floor(u[2 * i] * 12) + 12 * Math.floor(u[2 * i + 1] * 12)]++; return `celdas vacías: **${cnt.filter((c) => !c).length}** · Predicción de Poisson: $144e^{-${(p.N / 144).toFixed(2)}} \\approx ${(144 * Math.exp(-p.N / 144)).toFixed(1)}$ · más en una celda: ${Math.max(...cnt)}`; },
              },
              after: r`Incluso con aproximadamente un punto por celda, más de un tercio de las celdas están vacías, mientras que otras contienen tres o cuatro. La dispersión aleatoria **parece** agrupada. En 1946, R. D. Clarke dividió el sur de Londres en 576 cuadrados y contó los impactos de las bombas voladoras V-1: 229 cuadrados quedaron intactos, frente a una predicción de Poisson de 227. Los aparentes grupos eran pura casualidad, no objetivos.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Pateado por caballos",
              prompt: r`Un conjunto de datos famoso: en el ejército prusiano del siglo XIX, las muertes por patadas a caballos promediaban alrededor de 0,7 por cuerpo de ejército por año. ¿Qué fracción de años-cuerpo esperaría tener **exactamente una** muerte? (2 decimales.)`,
              hint: r`Poisson con $\lambda = 0.7$: $P(1) = \lambda e^{-\lambda} = 0.7\,e^{-0.7}$.`,
              answer: 0.7 * Math.exp(-0.7),
              tol: 0.006,
              wrong: [{ v: 0.5, tol: 0.01, why: r`Eso es $e^{-0.7}$, la probabilidad de **cero** muertes. Por un lado: $\lambda e^{-\lambda}$.` }, { v: 0.7, why: r`La media es 0,7, pero $P(X = 1) = 0.7e^{-0.7}$.` }],
              explain: r`$P(1) = 0.7\,e^{-0.7} \approx 0.35$. Ladislaus Bortkiewicz demostró en 1898 que los registros reales coincidían notablemente bien con las predicciones de Poisson. Se convirtió en el ejemplo clásico de la "ley de los pequeños números".`,
            },
          ],
          recap: [
            r`Poisson: $P(X = k) = \dfrac{\lambda^k e^{-\lambda}}{k!}$, para eventos independientes raros a tasa $\lambda$.`,
            r`La media y la varianza son ambas $\lambda$.`,
            r`$P(\text{ninguno}) = e^{-\lambda}$.`,
          ],
        },
        {
          id: 'waiting',
          title: "Tiempos de espera",
          summary: "Esperas geométricas y exponenciales.",
          icon: 'clock',
          steps: [
            {
              type: 'explain',
              kicker: "Explora",
              title: "La distribución geométrica",
              body: r`Continúe intentando algo con probabilidad de éxito $p$ hasta que funcione por primera vez. El número de intentos de $X$ sigue una **distribución geométrica**: necesitas fallos de $k - 1$ y luego un éxito, así que
$$P(X = k) = (1 - p)^{k - 1}\,p$$
Cambia $p$ y mira las barras. La línea discontinua marca la media.`,
              widget: {
                kind: 'graph', xmin: -1, xmax: 31, ymin: -0.14, ymax: 1.08, grid: false, axes: false, height: 300,
                params: { p: { min: 0.05, max: 0.6, step: 0.01, value: 1 / 6, label: '$p$', color: 'blue', format: (v) => v.toFixed(2) } },
                extra: ({ plot, p, s }) => bars(plot, s, Array.from({ length: 30 }, (_, j) => (j === 0 ? 0 : (1 - p.p) ** (j - 1) * p.p)), { mark: 1 / p.p > 29 ? null : 1 / p.p, highlight: (j) => j === 1 }),
                readout: (p) => r`lo más probable: éxito en el **primer** intento (coral, ${(100 * p.p).toFixed(0)}%) $\;\cdot\;$ significa $1/p = ${f2(1 / p.p)}$ intentos`,
              },
              after: r`La barra más alta es **siempre** el primer intento, pero la espera promedio es $1/p$ (6 tiradas para un seis), porque la larga cola de rachas desafortunadas empuja la media hacia la derecha.`,
            },
            {
              type: 'numeric',
              title: "A la tercera va la vencida",
              prompt: r`¿Cuál es la probabilidad de que tus **primeros** seis salgan exactamente en el tercer lanzamiento? (3 decimales).`,
              hint: r`Dos fallos, luego seis: $\frac56 \times \frac56 \times \frac16$.`,
              answer: 25 / 216,
              tol: 0.0015,
              wrong: [{ v: 1 / 6, tol: 0.002, why: "Ésa es la probabilidad de que el tercer lanzamiento sea un seis. Los dos primeros tampoco deben ser seis." }, { v: 1 / 216, tol: 0.0005, why: r`Son tres seises seguidos. Necesitas dos que no sean seis, luego un seis: $\left(\frac56\right)^2 \frac16$.` }],
              explain: r`$\left(\tfrac56\right)^2 \times \tfrac16 = \tfrac{25}{216} \approx 0.116$. Cada fallo adicional multiplica la probabilidad por otro $\frac56$, motivo por el cual las barras se encogen geométricamente, y de ahí viene el nombre.`,
            },
            {
              type: 'mcq',
              title: "Sin memoria",
              prompt: r`Has tirado 10 veces sin un seis. En promedio, ¿cuántos rollos **más** hasta que consigas uno?`,
              cols: 2,
              choices: [
                { t: '6', ok: true },
                { t: "Menos de 6: un seis es “debido”", why: "El dado no tiene memoria. Las tiradas pasadas no cambian las futuras. Ésta es la falacia del jugador." },
                { t: "Más de 6: este dado parece desafortunado", why: "Para un dado justo, cada tirada sigue siendo 1 entre 6, independientemente de la historia." },
              ],
              explain: r`Cada tirada es independiente, por lo que el futuro parece exactamente igual que al principio: todavía 6 tiradas más en promedio. La distribución geométrica es **sin memoria** y es la única distribución discreta que lo es.`,
            },
            {
              type: 'interactive',
              title: "Esperando en tiempo continuo",
              body: r`Ahora dejemos que los eventos sucedan en cualquier instante, al azar, en promedio cada 10 minutos (como llamadas que llegan o autobuses sin horario). La espera $T$ tiene una **distribución exponencial**, con densidad $\tfrac1{10}e^{-t/10}$; la probabilidad es el **área** debajo de la curva. Encuentra el tiempo $t$ en el cual la mitad de todas las esperas hayan terminado.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 40, ymin: 0, ymax: 0.11, grid: false, height: 300, padL: 52, axes: { xlabel: "espera (minutos)", ylabel: "densidad", xticks: 10, yticks: 0.05, yfmt: (v) => v.toFixed(2) },
                params: { t: { min: 0, max: 40, step: 0.1, value: 3, label: '$t$', color: 'coral', format: (v) => `${v.toFixed(1)} min` } },
                curves: [{ f: (x) => Math.exp(-x / 10) / 10, color: 'blue', width: 3 }],
                extra: ({ plot, p, s }) => { let d = `M${plot.X(0)} ${plot.Y(0)}`; for (let i = 0; i <= 60; i++) { const x = (p.t * i) / 60; d += `L${plot.X(x).toFixed(1)} ${plot.Y(Math.exp(-x / 10) / 10).toFixed(1)}`; } d += `L${plot.X(p.t)} ${plot.Y(0)}Z`; return [s('path', { d, class: 'fl-coral-soft', stroke: 'var(--coral)', 'stroke-width': 2 }), s('line', { x1: plot.X(10), x2: plot.X(10), y1: plot.Y(0), y2: plot.Y(0.1), stroke: 'var(--ink-3)', 'stroke-width': 2, 'stroke-dasharray': '6 5' })]; },
                readout: (p) => r`$P(T \le ${p.t.toFixed(1)}) = 1 - e^{-${p.t.toFixed(1)}/10} = ${(100 * (1 - Math.exp(-p.t / 10))).toFixed(1)}\%$ $\;\cdot\;$ línea discontinua: la media, 10 min`,
                goal: (p) => Math.abs(1 - Math.exp(-p.t / 10) - 0.5) < 0.004,
                hint: r`Resuelva $1 - e^{-t/10} = \frac12$ o deslícese hasta que el área sea del 50%.`,
                solution: { t: 6.9 },
              },
              explain: r`$e^{-t/10} = \frac12$ le da minutos a $t = 10 \ln 2 \approx 6.9$. Entonces, la espera **mediana** es de solo 6,9 minutos, aunque la **media** es 10.`,
            },
            {
              type: 'mcq',
              title: "Mediana versus media",
              prompt: r`¿Por qué la espera media (6,9 min) es más corta que la espera media (10 min)?`,
              choices: [
                { t: "Ocasionalmente, esperas muy largas elevan la media, pero apenas mueven la mediana", ok: true },
                { t: "El cálculo es aproximado.", why: r`Ambas son exactas: la mediana es $10\ln 2$ y la media es 10.` },
                { t: "Las esperas cortas se cuentan dos veces.", why: "Cada espera cuenta una vez. Mira la forma: una larga cola se extiende hacia la derecha." },
              ],
              explain: r`La exponencial tiene una larga cola derecha: unas cuantas esperas de 30 o 40 minutos hacen subir la media. La mayoría de la gente espera menos que el promedio. Lo mismo ocurre con los ingresos, los precios de la vivienda y el tamaño de las ciudades, allí donde aparece una larga cola derecha.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Vidas medias",
              prompt: r`La desintegración radiactiva tampoco tiene memoria: cada átomo tiene un 50% de posibilidades de desintegrarse en sus primeros 5 años, y si sobrevive, el mismo 50% de posibilidades en los siguientes 5. ¿Cuál es la probabilidad de que un átomo sobreviva **15** años?`,
              hint: r`15 años son 3 tramos de 5 años, cada uno sobrevivió con probabilidad $\frac12$.`,
              answer: 0.125,
              tol: 0.001,
              wrong: [{ v: 0.5, why: "Eso es por 5 años. Quince años son tres vidas medias." }, { v: 0, why: "La supervivencia se vuelve menos probable, pero nunca imposible." }, { v: 0.167, tol: 0.002, why: r`Se reduce a la mitad tres veces: $\frac12 \times \frac12 \times \frac12$.` }],
              explain: r`Tres vidas medias: $\left(\tfrac12\right)^3 = \tfrac18 = 0.125$. La vida útil de cada átomo es exponencial y la vida media es su mediana, $\ln 2$ multiplicada por la vida media. Con miles de millones de átomos, las fracciones se vuelven precisas, razón por la cual la datación radiactiva funciona.`,
            },
          ],
          recap: [
            r`Geométrico: $P(X = k) = (1-p)^{k-1}p$, con intentos medios $1/p$.`,
            "Los acontecimientos aleatorios independientes no tienen memoria: el pasado no los hace “debidos”.",
            r`Esperas exponenciales: la mediana ($\ln 2$ × media) es más corta que la media.`,
          ],
        },
        {
          id: 'large-numbers',
          title: "Aleatoriedad predecible",
          summary: "Cuando la oportunidad se convierte en certeza",
          icon: 'target',
          steps: [
            {
              type: 'explain',
              title: "El diferencial crece más lentamente que la media",
              body: r`Lanza una moneda $n$ veces. El número de cabezas tiene media $\tfrac n2$ y desviación estándar $\tfrac{\sqrt n}{2}$. La media crece como $n$, pero el diferencial sólo crece como $\sqrt n$. Así que la **fracción** de cabezas se aprieta cada vez más cerca de $\tfrac12$. Esta es la **ley de los grandes números**.

Para $n$ grande, el binomio está muy cerca de una curva normal (de campana), por lo que aproximadamente el 95 % de los resultados se encuentran dentro de 2 desviaciones estándar de la media.`,
            },
            {
              type: 'numeric',
              title: "Mil vueltas",
              prompt: r`¿Cuál es la desviación estándar del número de caras en 1000 lanzamientos de moneda justos? (1 decimal).`,
              hint: r`Desviación estándar $= \frac{\sqrt n}{2}$ con $n = 1000$.`,
              lhs: r`$\sigma =$`,
              answer: Math.sqrt(250),
              tol: 0.06,
              wrong: [{ v: 250, why: r`Esa es la variación, $np(1-p)$. Saca la raíz cuadrada.` }, { v: 500, why: "Esa es la media. La extensión es mucho menor." }, { v: 31.6, tol: 0.1, why: r`$\sqrt{1000} \approx 31.6$, pero necesitas $\sqrt{np(1-p)} = \sqrt{250}$.` }],
              explain: r`$\sigma = \sqrt{1000 \times 0.5 \times 0.5} = \sqrt{250} \approx 15.8$. Así que el 95% de las veces el recuento arroja entre 468 y 532 cabezas: una fracción entre el 46,8% y el 53,2%.`,
            },
            {
              type: 'interactive',
              title: "Atrapar una moneda ligeramente sesgada",
              body: r`Una moneda sale cara el 51% de las veces. ¿Cuántos lanzamientos hay antes de que puedas distinguirla de una moneda justa? Las curvas muestran la probable **fracción de caras** de cada moneda. Aumente $n$ hasta que sus centros estén separados por al menos **4 desviaciones estándar** (para que las campanas apenas se superpongan).`,
              widget: {
                kind: 'graph', xmin: 0.4, xmax: 0.6, ymin: 0, ymax: 1.1, grid: false, height: 280, axes: { xlabel: "fracción de cabezas", xticks: 0.05, yticks: 2, xfmt: (v) => `${Math.round(v * 100)}%` },
                params: { e: { min: 1, max: 5, step: 0.25, value: 2, label: "voltea", color: 'violet', format: (v) => `${Math.round(10 ** v).toLocaleString('es-ES')}` } },
                curves: [
                  { f: (x, p) => Math.exp(-(((x - 0.5) / (0.5 / Math.sqrt(10 ** p.e))) ** 2) / 2), color: 'blue', width: 3, n: 400 },
                  { f: (x, p) => Math.exp(-(((x - 0.51) / (0.5 / Math.sqrt(10 ** p.e))) ** 2) / 2), color: 'coral', width: 3, n: 400 },
                ],
                readout: (p) => { const n = Math.round(10 ** p.e), sd = 0.5 / Math.sqrt(n); return `${n.toLocaleString('es-ES')} voltea: extiende $\\sigma = ${(100 * sd).toFixed(2)}\\%$, centra las desviaciones estándar de ${(0.01 / sd).toFixed(1)}`; },
                goal: (p) => 0.01 / (0.5 / Math.sqrt(10 ** p.e)) >= 4 - 1e-9,
                hint: r`El diferencial de la fracción es $0.5/\sqrt n$. Necesitas $0.01 \ge 4 \times 0.5/\sqrt n$.`,
                solution: { e: 4.75 },
              },
              explain: r`Exactamente, necesitas $\sqrt n \ge 200$, por lo que $n \ge 40{,}000$ voltea (el control deslizante salta de 31,623 a 56,234). Debido a que la extensión se reduce solo como $1/\sqrt n$, detectar un efecto de la mitad del tamaño requiere **cuatro** veces más lanzamientos. Por eso los ensayos médicos para efectos pequeños necesitan decenas de miles de pacientes.`,
            },
            {
              type: 'numeric',
              title: "La casa siempre gana",
              prompt: r`En una ruleta europea, una apuesta \$1 al rojo gana \$1 con probabilidad $\frac{18}{37}$ y pierde \$1 en caso contrario. Con más de un millón de apuestas de este tipo, el casino espera ganar alrededor de \$27.000, y la desviación estándar de su total es de aproximadamente \$1.000. ¿Cuántas desviaciones estándar por encima de cero es su beneficio esperado?`,
              answer: 27,
              relTol: 0.03,
              wrong: [{ v: 0.027, tol: 0.001, why: "Esa es la ventaja por apuesta. Divide la ganancia esperada por la desviación estándar." }],
              explain: r`Desviaciones estándar $\frac{27{,}000}{1{,}000} = 27$: que el casino pierda dinero en más de un millón de apuestas es esencialmente imposible. El beneficio esperado crece como $n$ mientras que la incertidumbre crece sólo como $\sqrt n$, por lo que una pequeña ventaja, repetida lo suficiente, se convierte en un ingreso casi seguro. Las compañías de seguros se basan en la misma ley.`,
            },
            {
              type: 'numeric',
              title: "Diez mil lanzamientos",
              prompt: r`El número de caras en los lanzamientos justos $n$ tiene una desviación estándar $\frac{\sqrt n}{2}$. ¿Cuánto cuestan 10.000 lanzamientos?`,
              answer: 50,
              explain: r`$\frac{100}{2} = 50$. Por lo tanto, normalmente se ven entre 4.900 y 5.100 cabezas: el recuento varía en 50, mientras que la proporción se mantiene dentro del 0,5% de la mitad.`,
            },
            {
              type: 'mcq',
              kicker: "Reto",
              title: "Moneda sospechosa",
              prompt: r`Una moneda sale cara 600 veces en 1000 lanzamientos. ¿Es plausiblemente justo?`,
              choices: [
                { t: "Muy improbable: 600 es más de 6 desviaciones estándar por encima de 500", ok: true },
                { t: "Sí: el 60% está cerca del 50%", why: r`Para 1.000 lanzamientos, la extensión es sólo de unas 16 caras. 100 cabezas adicionales equivalen a más de 6 desviaciones estándar.` },
                { t: "No hay manera de saberlo", why: r`El binomio nos dice exactamente cuán inusual es esto: desviaciones estándar $\frac{600 - 500}{15.8} \approx 6.3$.` },
              ],
              explain: r`$\dfrac{600 - 500}{15.8} \approx 6.3\sigma$. Para una moneda justa, una desviación tan grande tiene una probabilidad de alrededor de uno entre unos pocos miles de millones. Con 10 lanzamientos, 6 caras no serían nada inusual; con 1000 lanzamientos, el 60% es evidencia abrumadora de sesgo. Las muestras más grandes revelan efectos más pequeños.`,
            },
          ],
          recap: [
            r`Para lanzamientos de moneda $n$: media $n/2$, desviación estándar $\sqrt n / 2$.`,
            "Se establece la fracción de éxitos (ley de los grandes números).",
            "Las muestras grandes hacen detectables incluso los sesgos más pequeños.",
          ],
        },
      ],
    },
    {
      title: "Coleccionistas y discos",
      summary: "Dos sorprendentes juegos de espera.",
      lessons: [
        {
          id: 'coupons',
          title: "Colecciónalos todos",
          summary: "El problema del cobrador de cupones",
          icon: 'star',
          steps: [
            {
              type: 'explain',
              title: "El álbum de pegatinas",
              body: r`Cada caja de cereales contiene uno de los juguetes diferentes $n$, cada uno igualmente probable. ¿Cuántas cajas necesitas comprar, en promedio, para recoger todo el set?

Este es el **problema del cobrador de cupones**. El primer juguete es siempre nuevo; el último es el asesino. Veamos cuánto tiempo lleva.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Comprar cajas",
              body: r`Cada punto es una caja: su altura muestra qué juguete estaba dentro. **Los puntos de coral** son juguetes nuevos; los puntos grises son repeticiones. Cambia la cantidad de juguetes y prueba diferentes carreras.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 90, ymin: -0.6, ymax: 12.5, grid: false, height: 300, axes: { xlabel: "cajas compradas", ylabel: "juguete", xticks: 10, yticks: 2 },
                params: { n: { min: 2, max: 12, step: 1, value: 8, label: "tipos de juguete", color: 'violet' }, seed: { min: 1, max: 30, step: 1, value: 1, label: "nueva carrera", color: 'blue', format: (v) => `#${v}` } },
                extra: ({ plot, p, s }) => {
                  const D = couponRun(p.n, p.seed); let rep = '';
                  const els = [];
                  D.forEach(([c, isNew], i) => { if (i + 1 > 90) return; if (isNew) els.push(s('circle', { cx: plot.X(i + 1), cy: plot.Y(c + 0.5), r: 6, class: 'fl-coral' })); else rep += `M${plot.X(i + 1).toFixed(1)} ${plot.Y(c + 0.5).toFixed(1)}h0`; });
                  els.unshift(s('path', { d: rep, stroke: 'var(--ink-3)', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0.5 }));
                  if (D.length <= 90) els.push(s('line', { x1: plot.X(D.length), x2: plot.X(D.length), y1: plot.Y(0), y2: plot.Y(12.5), stroke: 'var(--coral)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }));
                  return els;
                },
                readout: (p) => `Esta ejecución: **${couponRun(p.n, p.seed).length}** cajas para recopilar todos los ${p.n} · promedio de muchas ejecuciones: **${(p.n * H(p.n)).toFixed(1)}**`,
              },
              after: r`Los juguetes nuevos llegan rápidamente al principio, luego los espacios entre los puntos de coral se hacen cada vez más largos. La mayoría de las cajas se compran buscando uno o dos últimos juguetes.`,
            },
            {
              type: 'numeric',
              title: "El ultimo juguete",
              prompt: r`Hay 6 juguetes y ya tienes 5. Cada casilla tiene una probabilidad $\frac16$ de contener la que falta. En promedio, ¿cuántas cajas más necesitas?`,
              unit: "cajas",
              answer: 6,
              wrong: [{ v: 1, why: "Sólo 1 caja de cada 6 contiene el juguete que falta." }, { v: 3, why: r`La espera promedio para tener una oportunidad de $p$ es $1/p$ intentos, no la mitad.` }],
              explain: r`Es una espera geométrica con $p = \frac16$: **6** casillas en promedio, lo mismo que esperar un seis. En general, con $k$ de los juguetes $n$ ya recolectados, una caja es nueva con probabilidad $\frac{n - k}{n}$, por lo que se espera en promedio cajas $\frac{n}{n - k}$ para la siguiente nueva.`,
            },
            {
              type: 'numeric',
              title: "Sumando las etapas",
              prompt: r`Suma las esperas promedio para las seis etapas, $\frac66 + \frac65 + \frac64 + \frac63 + \frac62 + \frac61$. ¿Cuántas cajas, en promedio, se necesitan para recolectar los 6 juguetes? (1 decimal).`,
              unit: "cajas",
              answer: 6 * H(6),
              tol: 0.06,
              wrong: [{ v: 6, why: "Esa es sólo la última etapa. Añade las esperas para las seis etapas." }, { v: 21, why: r`Eso agrega $1 + 2 + \cdots + 6$. Las etapas son $\frac6{6-k}$: 1, 1.2, 1.5, 2, 3, 6.` }],
              hint: r`$1 + 1.2 + 1.5 + 2 + 3 + 6$.`,
              explain: r`Cajas $1 + 1.2 + 1.5 + 2 + 3 + 6 = 14.7$. En general, la respuesta es $n\left(1 + \frac12 + \frac13 + \cdots + \frac1n\right) = n H_n$, donde $H_n$ es el **número armónico**. Aquí la linealidad de las expectativas hace el trabajo: la espera total es la suma de las esperas de las etapas.`,
            },
            {
              type: 'mcq',
              title: "El doble del álbum",
              prompt: r`El álbum A tiene 50 pegatinas y el álbum B tiene 100 (una pegatina aleatoria por paquete). ¿Cómo se compara el número promedio de paquetes?`,
              choices: [
                { t: "B necesita un poco más del doble de paquetes que A", ok: true },
                { t: "B toma exactamente el doble", why: r`$nH_n$ no es proporcional a $n$: $H_n$ también crece, lentamente.` },
                { t: "B toma cuatro veces más", why: r`Crece como $n \ln n$, que es mucho más lento que $n^2$.` },
              ],
              explain: r`$50 H_{50} \approx 225$ y $100 H_{100} \approx 519$, una proporción de aproximadamente 2,3. Desde $H_n \approx \ln n + 0.577$, el costo crece como $n \ln n$: un poco más rápido que el tamaño del álbum. Los verdaderos coleccionistas intercambian duplicados, lo que ayuda enormemente.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Cien pegatinas",
              prompt: r`Utiliza $H_n \approx \ln n + 0.577$ para estimar el número promedio de paquetes de una sola calcomanía necesarios para llenar un álbum de 100 calcomanías. ($\ln 100 \approx 4.605$.)`,
              hint: r`El número medio de paquetes es $n \times H_n$, siendo $H_{100} \approx 4.605 + 0.577$.`,
              unit: "paquetes",
              answer: 100 * H(100),
              relTol: 0.01,
              wrong: [{ v: 100, why: "Eso sólo funcionaría si ningún paquete se repitiera." }, { v: 460.5, relTol: 0.01, why: r`No te olvides del $0.577$: $100 \times (4.605 + 0.577)$.` }],
              explain: r`Paquetes $100 \times (4.605 + 0.577) \approx 518$ (el valor exacto es 518,7). Más de la mitad de ellos se compran después de tener 90 pegatinas: los últimos 10 toman paquetes $100\left(\frac1{10} + \frac19 + \cdots + 1\right) \approx 293$ en promedio.`,
            },
          ],
          recap: [
            r`Con $k$ de $n$ recopilados, el siguiente elemento nuevo requiere intentos de $\frac{n}{n-k}$ en promedio.`,
            r`Recopilar todos los $n$ requiere, en promedio, intentos de $nH_n \approx n(\ln n + 0.577)$.`,
            "Los últimos elementos requieren la mayor parte del esfuerzo.",
          ],
        },
        {
          id: 'records',
          title: "Rompe récords",
          summary: "¿Con qué frecuencia caen los récords?",
          icon: 'trophy',
          steps: [
            {
              type: 'explain',
              title: "¿Es un récord?",
              body: r`Un valor es un **récord** si es mayor que todos los valores anteriores: el año más caluroso hasta el momento, la mayor inundación, la vuelta más rápida. Si los valores son aleatorios e independientes, todos extraídos de la misma distribución, ¿con qué frecuencia deberían ocurrir los registros?

Hay un hermoso argumento de simetría. Entre los primeros valores de $k$, es igualmente probable que cada uno sea el más grande. Entonces, el valor $k$-ésimo es un registro con probabilidad exactamente $\frac1k$, **cualquiera que sea la distribución**.`,
            },
            {
              type: 'numeric',
              title: "El décimo año",
              prompt: r`Los niveles máximos de inundación anual de un río son aleatorios e independientes sin tendencia. ¿Cuál es la probabilidad de que el año 10 establezca un nuevo récord?`,
              hint: r`Sin tendencia, es igualmente probable que cada uno de los primeros 10 años sea el más alto hasta el momento.`,
              answer: 0.1,
              tol: 0.001,
              wrong: [{ v: 0.5, why: "Es igualmente probable que cada uno de los primeros 10 años sea el más grande." }, { v: 0.9, why: "Esa es la posibilidad de que **no** sea un récord." }],
              explain: r`$\frac{1}{10}$: es igualmente probable que el mayor de los primeros diez años sea cualquiera de ellos. Los registros son cada vez más raros, pero nunca desaparecen por completo.`,
            },
            {
              type: 'explain',
              kicker: "Explora",
              title: "Viendo caer los récords",
              body: r`Cada punto es un valor aleatorio; los puntos de coral son récords y la escalera de ámbar es la mejor hasta ahora. Cambia cuántos valores hay y pruebe nuevas ejecuciones.`,
              widget: {
                kind: 'graph', xmin: 0, xmax: 1.01, ymin: 0, ymax: 1.04, grid: false, height: 280, axes: { xlabel: "tiempo", xticks: 5, yticks: 2 },
                params: { n: { min: 10, max: 200, step: 5, value: 100, label: "valores", color: 'violet' }, seed: { min: 1, max: 30, step: 1, value: 1, label: "nueva carrera", color: 'blue', format: (v) => `#${v}` } },
                extra: ({ plot, p, s }) => {
                  const v = uniforms(p.seed, p.n), rec = records(v); let d = '', stair = '', best = 0;
                  const els = [];
                  v.forEach((y, i) => { if (rec[i]) { stair += `${i ? `L${plot.X((i + 1) / p.n).toFixed(1)} ${plot.Y(best).toFixed(1)}` : `M${plot.X(1 / p.n).toFixed(1)} ${plot.Y(y).toFixed(1)}`}L${plot.X((i + 1) / p.n).toFixed(1)} ${plot.Y(y).toFixed(1)}`; best = y; els.push(s('circle', { cx: plot.X((i + 1) / p.n), cy: plot.Y(y), r: 6, class: 'fl-coral' })); } else d += `M${plot.X((i + 1) / p.n).toFixed(1)} ${plot.Y(y).toFixed(1)}h0`; });
                  stair += `L${plot.X(1).toFixed(1)} ${plot.Y(best).toFixed(1)}`;
                  return [s('path', { d, stroke: 'var(--ink-3)', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.5 }), s('path', { d: stair, fill: 'none', stroke: 'var(--amber)', 'stroke-width': 2.5 }), ...els];
                },
                readout: (p) => `registros en esta ejecución: **${records(uniforms(p.seed, p.n)).filter(Boolean).length}** · promedio: $H_{${p.n}} = ${H(p.n).toFixed(2)}$`,
              },
              after: r`Los discos aparecen densos y rápidos al principio y luego se secan. La suma de las posibilidades $1 + \frac12 + \frac13 + \cdots + \frac1n$ da el número medio de registros: nuevamente el número armónico $H_n$, que sólo crece como $\ln n$.`,
            },
            {
              type: 'numeric',
              title: "Un siglo de récords",
              prompt: r`Sin tendencia, ¿cuántos años récord se esperarían en 100 años de datos? Utilice $H_n \approx \ln n + 0.577$ ($\ln 100 \approx 4.6$). (1 decimal).`,
              hint: r`El número esperado de registros es $1 + \frac12 + \cdots + \frac1{100} = H_{100} \approx \ln 100 + 0.577$.`,
              unit: "registros",
              answer: H(100),
              tol: 0.1,
              wrong: [{ v: 1, why: "El primer año siempre es un récord, pero los años posteriores también pueden serlo." }, { v: 10, why: r`Las posibilidades se reducen como $\frac1k$, por lo que el total crece sólo como $\ln n$.` }],
              explain: r`Registros $H_{100} \approx 4.6 + 0.58 \approx 5.2$. Se esperan alrededor de 3 de ellos en los primeros 10 años ($H_{10} \approx 2.9$), y sólo alrededor de 2,3 en los 90 años posteriores.`,
            },
            {
              type: 'mcq',
              title: "Demasiados registros",
              prompt: r`Sin tendencia, el año 175 de una serie de temperaturas tendría sólo una probabilidad de 1 entre 175 de ser el más caluroso hasta el momento. Los récords de temperatura global comenzaron alrededor de 1850, y tanto 2023 como 2024 establecieron nuevos récords. ¿Qué sugiere eso?`,
              choices: [
                { t: "Los valores no son extracciones aleatorias de una distribución inmutable: hay una tendencia ascendente", ok: true },
                { t: "Nada: los registros suceden al azar", why: r`Los registros aleatorios tan tardíos deberían ser raros (alrededor de $\frac1{175}$ cada uno). Los registros consecutivos apuntan a algo más.` },
                { t: "Los termómetros se han vuelto menos precisos", why: "El ruido de medición haría que los registros fueran aleatorios y no más frecuentes cerca del final." },
              ],
              explain: r`La regla $\frac1k$ es la base para un mundo **sin** cambios. Muchos más registros que $H_n$, agrupados al final de la serie, son una huella estadística de una tendencia. Los científicos del clima utilizan exactamente esta comparación como una línea de evidencia del calentamiento.`,
            },
            {
              type: 'numeric',
              kicker: "Reto",
              title: "Diez registros",
              prompt: r`Sin tendencia, ¿cuántos valores necesitas aproximadamente antes de esperar **10** registros? Usa $H_n \approx \ln n + 0.577$ y resuelve $\ln n + 0.577 = 10$.`,
              answer: Math.exp(10 - 0.5772156649),
              relTol: 0.05,
              wrong: [{ v: Math.exp(10), relTol: 0.05, why: r`Resta primero el 0,577: $n = e^{9.423}$.` }, { v: 1024, why: "Los registros crecen como ln n, no como log base 2." }],
              hint: r`$n = e^{10 - 0.577} = e^{9.42}$.`,
              explain: r`$n = e^{9.42} \approx 12{,}400$. Cinco registros toman alrededor de 80 valores, pero diez toman más de doce mil: cada registro adicional necesita aproximadamente $e \approx 2.7$ veces más valores. Los registros son logarítmicamente raros.`,
            },
          ],
          recap: [
            r`Para valores aleatorios e independientes, el $k$-ésimo es un registro con probabilidad $\frac1k$.`,
            r`Registros esperados en valores $n$: $H_n \approx \ln n + 0.577$.`,
            "Muchos más registros que este, especialmente los recientes, apuntan a una tendencia.",
          ],
        },
      ],
    },
  ],
};
